// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#include "melodee/web/web_app.h"
#include "melodee/web/card_files.h"
#include "melodee/web/web_bundle.h"
#include "melodee/plugin/plugin_files.h"
#include "melodee/shell/update.h"
#include "melodee/shell/sample_library.h"
#include <array>
#include <cctype>
#include <arpa/inet.h>
#include <fcntl.h>
#include <unistd.h>
#include <chrono>
#include <thread>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <vector>

namespace melodee::web {
namespace fs = std::filesystem;
namespace {
constexpr uint64_t update_limit = uint64_t(1) << 30;       // sd_update::zips_at() looks at nothing bigger
constexpr uint64_t plugin_limit = (uint64_t(4) << 30) - 1; // a FAT32 card's largest file
constexpr uint64_t room_margin = uint64_t(8) << 20;

Reply fail(int status, const std::string& words) { return {status, "application/json; charset=utf-8", "{\"error\":" + json_text(words) + "}"}; }

// The request's body into `path`, flushed to the card. False, with nothing left behind, when it stopped short.
bool receive(const Body& body, uint64_t length, const fs::path& path) {
    int fd = ::open(path.c_str(), O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
    if (fd < 0) return false;
    std::vector<char> buffer(256 * 1024);
    uint64_t written = 0;
    bool ok = true;
    while (ok && written < length) {
        long got = body(buffer.data(), buffer.size());
        if (got <= 0) { ok = false; break; }
        for (long at = 0; at < got;) {
            ssize_t n = ::write(fd, buffer.data() + at, size_t(got - at));
            if (n <= 0) { ok = false; break; }
            at += n;
        }
        written += uint64_t(got);
    }
    ok = ok && ::fsync(fd) == 0;
    ok = ::close(fd) == 0 && ok;
    std::error_code error;
    if (!ok) fs::remove(path, error);
    return ok;
}

// Room on the card for `length` bytes, kept back from the end.
bool room_for(const fs::path& folder, uint64_t length) {
    std::error_code error;
    auto space = fs::space(folder, error);
    return !error && space.available >= length + room_margin;
}

const char* phase_word(uint8_t phase) {
    switch (UpdatePhase(phase)) {
    case UpdatePhase::Saving: return "saving";
    case UpdatePhase::Checking: return "checking";
    case UpdatePhase::Writing: return "writing";
    case UpdatePhase::Starting: return "starting";
    case UpdatePhase::Failed: return "failed";
    default: return "none";
    }
}
} // namespace

bool WebApp::start(std::string& error) {
    {
        std::lock_guard<std::mutex> held(lock);
        closing = false;
    }
    auto serve = [this](const Request& request, const Body& body) { return handle(request, body); };
    if (!server.start(port, serve, error) && !server.start(spare_port, serve, error)) return false;
    std::string name_error; // without the name the page still opens at the address
    if (!mdns.start(name_error)) std::fprintf(stderr, "perfectos: %s not answered: %s\n", mdns_name, name_error.c_str());
    return true;
}

void WebApp::stop() {
    {
        std::lock_guard<std::mutex> held(lock);
        closing = true;
    }
    published.notify_all();
    mdns.stop();
    server.stop();
}

void WebApp::publish(const Facts& now) {
    {
        std::lock_guard<std::mutex> held(lock);
        facts = now;
    }
    if (song_kit.take_finished()) files_changed.store(true); // its stems, sounds and bank show in the browser
    mdns.share_files(now.file_sharing);
    published.notify_all();
}

bool WebApp::take_note(std::string& text) {
    std::lock_guard<std::mutex> held(lock);
    if (note.empty()) return false;
    text.swap(note);
    note.clear();
    return true;
}

namespace {
int64_t monotonic_us() {
    return std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::steady_clock::now().time_since_epoch()).count();
}
} // namespace

void WebApp::pad_hit(int pad, int velocity, int64_t at_us) {
    if (monotonic_us() - pads_asked.load(std::memory_order_relaxed) > 3000000) return; // no page plays: nothing kept
    {
        std::lock_guard<std::mutex> held(pads_lock);
        pad_hits.push_back({++pad_seq, pad, velocity, at_us});
        while (pad_hits.size() > 256) pad_hits.pop_front();
    }
    pads_came.notify_all();
}

// The hits after `since`, waiting up to 150 ms for one, with the MPC's clock now: the page sets its clock to it (the
// shortest round trip wins) and places each hit to the millisecond, however late the reply.
Reply WebApp::pads(const Request& request) {
    uint64_t since = 0;
    auto it = request.query.find("since");
    if (it != request.query.end()) since = std::strtoull(it->second.c_str(), nullptr, 10);
    pads_asked.store(monotonic_us(), std::memory_order_relaxed);
    std::unique_lock<std::mutex> held(pads_lock);
    if (since > pad_seq) since = 0; // Perfect'OS restarted: from the start
    pads_came.wait_for(held, std::chrono::milliseconds(150), [&] { return pad_seq > since; });
    std::string out = "{\"now\":" + std::to_string(monotonic_us()) + ",\"next\":" + std::to_string(pad_seq) + ",\"hits\":[";
    bool first = true;
    for (const auto& h : pad_hits) {
        if (h.seq <= since) continue;
        out += (first ? "[" : ",[") + std::to_string(h.pad) + "," + std::to_string(h.velocity) + "," + std::to_string(h.at_us) + "]";
        first = false;
    }
    return {200, "application/json; charset=utf-8", out + "]}"};
}

Facts WebApp::current() {
    std::lock_guard<std::mutex> held(lock);
    return facts;
}

void WebApp::only_from(std::function<Asker(uint32_t)> rule) {
    std::lock_guard<std::mutex> held(lock);
    allowed = std::move(rule);
}

Asker asker_for(uint32_t peer, bool network, const std::function<Asker(uint32_t)>& cable) {
    if ((ntohl(peer) >> 24) == 127) return Asker::Yes;
    return network ? Asker::Pin : cable(peer);
}

namespace {
const char* const pin_words = "Enter the PIN shown on the MPC";
const char* const wait_words = "Too many wrong PINs. Try again in a minute";

// The PIN's page. It carries its style and script: the bundle is behind the PIN. Colours as app.css has them.
const char* const pin_page = R"html(<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Perfect'OS</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #17141F; color: #F3EEF8; color-scheme: dark;
  font: 16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
form { width: min(340px, calc(100vw - 32px)); display: flex; flex-direction: column; gap: 14px; padding: 24px; background: #221E2C; border-radius: 14px; }
label { font-size: 18px; font-weight: 500; }
p { margin: 0; color: #9A93A8; font-size: 14px; }
input { width: 100%; padding: 12px; font: 500 30px/1.2 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .2em; text-align: center;
  color: inherit; background: #17141F; border: 1px solid #5A5468; border-radius: 10px; }
button { padding: 13px; font: inherit; font-weight: 600; color: #17141F; background: #FF7A5C; border: 0; border-radius: 10px; cursor: pointer; }
button:disabled { opacity: .5; cursor: default; }
:focus-visible { outline: 2px solid #BFE3FF; outline-offset: 2px; }
#say { min-height: 1.5em; color: #FFC145; }
</style></head><body>
<form id="form"><label for="pin">Enter the PIN shown on the MPC</label><p>Settings, SYSTEM, NETWORK</p>
<input id="pin" inputmode="numeric" autocomplete="off" pattern="[0-9]{6}" maxlength="6" required autofocus>
<button id="go">Open</button><p id="say" role="alert"></p></form>
<script>
const form = document.getElementById("form"), pin = document.getElementById("pin"), go = document.getElementById("go"), say = document.getElementById("say");
form.addEventListener("submit", async event => {
  event.preventDefault();
  go.disabled = true; say.textContent = "";
  try {
    const reply = await fetch("/pin", {method: "POST", headers: {"X-Melodee": "1"}, body: pin.value});
    if (reply.ok) { location.reload(); return; }
    const told = await reply.json().catch(() => ({}));
    say.textContent = reply.status === 401 ? "Wrong PIN" : told.error || "Failed";
  } catch (error) { say.textContent = "The MPC stopped answering"; }
  go.disabled = false; pin.select();
});
</script></body></html>
)html";
} // namespace

bool WebApp::ask_pin(const Request& request, const Body& body, Reply& reply) {
    net::PageAccess* pins = access.load();
    if (!pins) { reply = fail(403, "Only the computer joined to the MPC by its cable"); return true; }
    if (request.method == "POST" && request.path == "/pin") {
        char text[16];
        if (request.length == 0 || request.length > sizeof text) { reply = fail(400, pin_words); return true; }
        // Its few bytes come together; one that sends them slowly does not hold the page from the others for long.
        const auto end = std::chrono::steady_clock::now() + std::chrono::seconds(5);
        size_t have = 0;
        while (have < request.length) {
            const long got = body(text + have, size_t(request.length) - have);
            if (got <= 0 || (have += size_t(got), have < request.length && std::chrono::steady_clock::now() > end)) {
                reply = fail(400, pin_words);
                return true;
            }
        }
        std::string token;
        switch (pins->enter(std::string(text, have), token)) {
        case net::PageAccess::Entry::Wrong: reply = fail(401, pin_words); return true;
        case net::PageAccess::Entry::Wait: reply = fail(429, wait_words); return true;
        case net::PageAccess::Entry::In: break;
        }
        reply = {200, "application/json; charset=utf-8", "{}"};
        reply.cookie = "melodee=" + token + "; Path=/; HttpOnly; SameSite=Strict";
        return true;
    }
    const auto cookies = request.headers.find("cookie");
    if (cookies != request.headers.end() && pins->known(cookies->second)) return false;
    const bool page = request.method != "POST" && bundled(request.path).type.rfind("text/html", 0) == 0;
    reply = page ? Reply {401, "text/html; charset=utf-8", pin_page} : fail(401, pin_words);
    return true;
}

Reply WebApp::handle(const Request& request, const Body& body) {
    std::function<Asker(uint32_t)> rule;
    {
        std::lock_guard<std::mutex> held(lock);
        rule = allowed;
    }
    const Asker asker = rule ? rule(request.peer) : Asker::Yes;
    if (asker == Asker::Checking)
        return fail(403, "Checking that this is the computer joined to the MPC by its cable: try again in a moment");
    if (asker == Asker::Pin) {
        if (Reply reply; ask_pin(request, body, reply)) return reply;
    } else if (asker != Asker::Yes) return fail(403, "Only the computer joined to the MPC by its cable");
    const bool get = request.method == "GET" || request.method == "HEAD";
    // The PIN's page, open since before the cable was back: no PIN any more, so its Open gets on.
    if (request.method == "POST" && request.path == "/pin") return {200, "application/json; charset=utf-8", "{}"};
    if (Reply reply; modules_request(manager.load(), current().card_lent, request, body, reply)) return reply;
    if (Reply reply; store_request(plugin_store.load(), current().card_lent, request, reply)) return reply;
    if (get && request.path == "/status") return status();
    if (get && request.path == "/plugins") return plugins();
    if (get && request.path == "/storage") { // Perfect'OS: the card as the MPC sees it (web_app.h); a moment to fill
        storage_asked.store(true);
        for (int k = 0; k < 30; ++k) { // the service thread answers within a pass or two
            { std::lock_guard<std::mutex> held(screen_lock); if (!storage_json.empty()) { std::string out; out.swap(storage_json); return {200, "application/json; charset=utf-8", out}; } }
            std::this_thread::sleep_for(std::chrono::milliseconds(100));
        }
        return fail(503, "No answer yet: reload");
    }
    if (get && request.path == "/screen") { // Perfect'OS: the MPC's screen, the latest one drawn (screen_wanted())
        screen_asked.store(std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now().time_since_epoch()).count(),
                           std::memory_order_relaxed);
        std::lock_guard<std::mutex> held(screen_lock);
        if (screen_png.empty()) return fail(503, "The screen comes in a moment");
        return {200, "image/png", screen_png};
    }
    if (get && request.path == "/mirror") return mirror();
    if (get && request.path == "/pads") return pads(request); // Perfect'OS: Beat-Train on the page
    if (get && request.path == "/songkit/status") return song_kit_status(); // Perfect'OS: Song to Kit
    if (get && request.path == "/songkit/zip") return song_kit_zip(request);
    if (request.method == "POST" && request.path == "/songkit/start") return song_kit_start(request);
    if (request.method == "POST" && request.path == "/songkit/kit") return song_kit_from_stems(request);
    if (request.method == "POST" && request.path == "/songkit/recut") return song_kit_recut(request);
    if (get && request.path == "/songkit/files") return song_kit_files(request, false);
    if (request.method == "POST" && request.path == "/songkit/beattrain") return song_kit_chart(request);
    if (request.method == "POST" && request.path == "/songkit/delete") return song_kit_files(request, true);
    if (request.method == "POST" && request.path == "/songkit/load") return song_kit_load(request);
    if (request.method == "POST" && request.path == "/songkit/bank") return pad_bank(request);
    if (get && request.path == "/project") return project_state();
    if (request.method == "POST" && request.path.rfind("/project/", 0) == 0) return project_ask(request);
    if (get && request.path == "/stems/model") return stems_model();
    if (request.method == "POST" && request.path == "/songkit/stop") { song_kit.cancel(); return song_kit_status(); }
    if (request.method == "POST" && request.path == "/update") return upload_update(request, body);
    if (request.method == "POST" && request.path == "/plugin") return upload_plugin(request, body);
    if (request.method == "POST" && request.path == "/plugin/delete") return delete_plugin(request);
    if (get && request.path == "/list") return list_files(request);
    if (get && request.path == "/file") return send_file(request);
    if (request.method == "POST" && request.path == "/upload") return upload_file(request, body);
    if (request.method == "POST" && request.path == "/mkdir") return make_folder(request);
    if (request.method == "POST" && request.path == "/delete") return delete_entry(request);
    if (get)
        if (auto file = bundled(request.path)) return bundled_reply(file, manager.load() != nullptr);
    if (get && request.path == "/favicon.ico") return {204, "image/x-icon", ""}; // the page names its own icon
    return fail(404, "Not found");
}

Reply WebApp::status() {
    Facts f = current();
    std::string out = "{\"version\":" + json_text(f.version) + ",\"card\":" + (f.card.empty() ? "false" : "true")
        + ",\"offer\":" + (f.offer_version.empty() ? std::string("null") : json_text(f.offer_version))
        + ",\"phase\":" + json_text(phase_word(f.phase))
        + ",\"error\":" + json_text(update_error_text(UpdateError(f.error)))
        + ",\"card_free\":" + std::to_string(f.card_free) + ",\"card_total\":" + std::to_string(f.card_total) + "}";
    return {200, "application/json; charset=utf-8", out};
}

Reply WebApp::mirror() {
    const std::string head = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Screen Mirror</title>"
                             "<link rel=\"stylesheet\" href=\"/app.css\">";
    if (uint16_t at = current().mirror_port) {
        const std::string port = std::to_string(at);
        return {200, "text/html; charset=utf-8", head + "<script>location.replace('//' + location.hostname + ':" + port + "/')</script>"
                "</head><body><main><p><a href=\"http://192.168.155.1:" + port + "/\">Screen Mirror</a></p></main></body></html>"};
    }
    return {200, "text/html; charset=utf-8", head + "</head><body><main><p>Screen Mirror is off. On the MPC: Settings, SCREEN, "
            "Screen mirror On.</p></main></body></html>"};
}

Reply WebApp::plugins() {
    Facts f = current();
    if (f.card.empty()) return {200, "application/json; charset=utf-8", "{\"card\":false,\"plugins\":[]}"};
    std::string out = "{\"card\":true,\"plugins\":[";
    bool first = true;
    for (const auto& p : list_plugins(plugin_folder(f.card))) {
        out += first ? "" : ",";
        first = false;
        out += "{\"name\":" + json_text(p.name) + ",\"file\":" + json_text(fs::path(p.path).filename().string())
            + ",\"format\":" + json_text(p.fixed_rate ? "OPEN MPC" : format_tag(p.format))
            + ",\"folder\":" + (p.folder ? "true" : "false") + ",\"loadable\":" + (p.loadable() ? "true" : "false")
            + ",\"why\":" + json_text(p.why) + "}";
    }
    return {200, "application/json; charset=utf-8", out + "]}"};
}

Reply WebApp::upload_update(const Request& request, const Body& body) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC, or it is mounted on a computer"); // card-lent: the page words it
    if (update_running(f.phase)) return fail(409, "An update is installing");
    auto name = request.query.count("name") ? safe_name(request.query.at("name"), ".zip") : std::string();
    if (name.empty()) return fail(400, "Choose the Perfect'OS release .zip");
    if (request.length == 0) return fail(400, "The file is empty");
    if (request.length > update_limit) return fail(413, "Too big for a Perfect'OS release");
    const fs::path card = f.card;
    if (!room_for(card, request.length)) return fail(507, "The SD card is full");
    const fs::path temp = card / ".perfectos-upload.part";
    if (!receive(body, request.length, temp)) return fail(400, "The upload stopped before the end");
    const fs::path zip = card / name; // the same release sent again takes the place of the copy already there
    std::error_code error;
    fs::rename(temp, zip, error);
    if (error) { fs::remove(temp, error); return fail(500, "Could not write to the SD card"); }
    // The service thread checks the card again: wait for that check, at most 30 s (sd-update.sh's check reads every zip).
    std::unique_lock<std::mutex> held(lock);
    const uint64_t before = facts.scans;
    rescan.store(true);
    bool checked = published.wait_for(held, std::chrono::seconds(30), [&] { return facts.scans > before || closing; }) && !closing;
    Facts after = facts;
    held.unlock();
    if (checked && after.offer_zip == zip.string())
        return {200, "application/json; charset=utf-8", "{\"offered\":" + json_text(after.offer_version) + "}"};
    fs::remove(zip, error);
    if (!checked) return fail(500, "The MPC did not check the card");
    return fail(400, "Not a newer signed Perfect'OS release (this MPC runs " + after.version + ")");
}

Reply WebApp::upload_plugin(const Request& request, const Body& body) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC, or it is mounted on a computer"); // card-lent: the page words it
    auto name = request.query.count("name") ? safe_name(request.query.at("name"), ".zip") : std::string();
    if (name.empty()) return fail(400, "Choose a plug-in .zip");
    if (request.length == 0) return fail(400, "The file is empty");
    if (request.length > plugin_limit) return fail(413, "Too big for the SD card (4 GB at most)");
    const fs::path folder = plugin_folder(f.card);
    std::error_code error;
    fs::create_directories(folder, error);
    if (!room_for(folder, request.length)) return fail(507, "The SD card is full");
    const fs::path temp = folder / ".perfectos-upload.part"; // hidden: the picker and unzip_plugins() pass it by
    if (!receive(body, request.length, temp)) return fail(400, "The upload stopped before the end");
    const fs::path zip = free_path(folder, name);
    fs::rename(temp, zip, error);
    if (error) { fs::remove(temp, error); return fail(500, "Could not write to the SD card"); }
    auto placed = unzip_plugins(folder.string());
    if (fs::exists(zip, error)) { // it stayed: say why, as the picker would, and take it away again
        std::string why = "Won't unzip";
        for (const auto& p : list_plugins(folder.string()))
            if (p.path == zip.string() && !p.why.empty()) why = p.why;
        fs::remove(zip, error);
        return fail(why == "Card full" ? 507 : 400, why == "Card full" ? "The SD card is full" : "This zip will not unzip");
    }
    files_changed.store(true); // an open picker on the MPC lists it at once
    {
        std::lock_guard<std::mutex> held(lock);
        note = "Plug-in installed";
    }
    std::string out = "{\"installed\":[";
    for (size_t n = 0; n < placed.size(); ++n) out += (n ? "," : "") + json_text(placed[n]);
    return {200, "application/json; charset=utf-8", out + "]}"};
}

Reply WebApp::delete_plugin(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC, or it is mounted on a computer"); // card-lent: the page words it
    auto file = request.query.count("file") ? safe_name(request.query.at("file"), "") : std::string();
    if (file.empty()) return fail(400, "No such plug-in");
    const fs::path place = fs::path(plugin_folder(f.card)) / file; // one entry straight in PerfectOS/Plugins, no further
    std::error_code error;
    if (!fs::exists(fs::symlink_status(place, error))) return fail(404, "No such plug-in");
    fs::remove_all(place, error);
    if (error) return fail(500, "Could not delete it");
    ::sync();
    files_changed.store(true);
    {
        std::lock_guard<std::mutex> held(lock);
        note = "Plug-in removed";
    }
    return {200, "application/json; charset=utf-8", "{}"};
}

// ---- Files: the card's folders, read and changed from the page's Files tab ----

namespace {
std::string query_of(const Request& request, const char* key) {
    auto found = request.query.find(key);
    return found == request.query.end() ? std::string() : found->second;
}
} // namespace

Reply WebApp::list_files(const Request& request) {
    Facts f = current();
    const std::string rel = query_of(request, "path");
    fs::path folder;
    std::string why;
    if (!card_place(f.card, rel, folder, why)) return fail(f.card.empty() ? 409 : 404, why);
    std::error_code error;
    if (!fs::is_directory(folder, error)) return fail(404, "Not a folder");
    return {200, "application/json; charset=utf-8", "{\"path\":" + json_text(rel) + ",\"writable\":"
        + (card_writable(rel) ? "true" : "false") + ",\"entries\":" + folder_json(folder, rel.empty()) + "}"};
}

Reply WebApp::send_file(const Request& request) {
    Facts f = current();
    fs::path file;
    std::string why;
    if (!card_place(f.card, query_of(request, "path"), file, why)) return fail(f.card.empty() ? 409 : 404, why);
    Reply reply {200, file_type(file.filename().string()), {}, file.string(), {}};
    if (query_of(request, "save") == "1") reply.download = file.filename().string(); // else shown or played in place
    return reply;
}

Reply WebApp::upload_file(const Request& request, const Body& body) {
    Facts f = current();
    const std::string rel = query_of(request, "path");
    fs::path folder;
    std::string why;
    if (!card_place(f.card, rel, folder, why)) return fail(f.card.empty() ? 409 : 404, why);
    if (!card_writable(rel)) return fail(403, "This folder is read-only");
    auto name = safe_name(query_of(request, "name"), "");
    if (name.empty()) return fail(400, "Not a name the card takes");
    if (request.length > plugin_limit) return fail(413, "Too big for the SD card (4 GB at most)");
    std::error_code error;
    if (!fs::is_directory(folder, error)) return fail(404, "Not a folder");
    if (!room_for(folder, request.length)) return fail(507, "The SD card is full");
    const fs::path temp = folder / ".perfectos-upload.part";
    if (!receive(body, request.length, temp)) return fail(400, "The upload stopped before the end");
    const fs::path to = free_path(folder, name);
    fs::rename(temp, to, error);
    if (error) { fs::remove(temp, error); return fail(500, "Could not write to the SD card"); }
    files_changed.store(true);
    return {200, "application/json; charset=utf-8", "{\"name\":" + json_text(to.filename().string()) + "}"};
}

Reply WebApp::make_folder(const Request& request) {
    Facts f = current();
    const std::string rel = query_of(request, "path");
    fs::path folder;
    std::string why;
    if (!card_place(f.card, rel, folder, why)) return fail(f.card.empty() ? 409 : 404, why);
    if (!card_writable(rel)) return fail(403, "This folder is read-only");
    auto name = safe_name(query_of(request, "name"), "");
    if (name.empty()) return fail(400, "Not a name the card takes");
    std::error_code error;
    if (fs::exists(folder / name, error)) return fail(409, "Already there");
    if (!fs::create_directory(folder / name, error) || error) return fail(500, "Could not write to the SD card");
    files_changed.store(true);
    return {200, "application/json; charset=utf-8", "{\"name\":" + json_text(name) + "}"};
}

Reply WebApp::delete_entry(const Request& request) {
    Facts f = current();
    const std::string rel = query_of(request, "path");
    fs::path place;
    std::string why;
    if (!card_place(f.card, rel, place, why)) return fail(f.card.empty() ? 409 : 404, why);
    if (rel.empty() || !card_writable(rel) || rel == "PerfectOS") return fail(403, "This one stays"); // Perfect'OS's own folder too
    std::error_code error;
    if (!fs::exists(place, error)) return fail(404, "Not found");
    fs::remove_all(place, error);
    if (error) return fail(500, "Could not delete it");
    ::sync();
    files_changed.store(true);
    return {200, "application/json; charset=utf-8", "{}"};
}

} // namespace melodee::web

namespace melodee::web {

// Perfect'OS: Song to Kit (web_app.h).
Reply WebApp::song_kit_start(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    if (f.stems_busy) return fail(409, "STEMS is separating a sample on the MPC: wait for it");
    fs::path file;
    std::string why;
    if (!card_place(f.card, query_of(request, "path"), file, why)) return fail(404, why);
    if (!song_kit.start(file.string(), f.card, query_of(request, "name"), query_of(request, "best") == "1", why)) return fail(409, why);
    return song_kit_status();
}

Reply WebApp::song_kit_from_stems(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    std::array<std::string, 4> stems;
    const char* keys[4] = {"drums", "bass", "music", "vocals"};
    for (unsigned n = 0; n < 4; ++n) {
        fs::path file;
        std::string why;
        if (!card_place(f.card, query_of(request, keys[n]), file, why)) return fail(404, why);
        stems[n] = file.string();
    }
    std::string why;
    if (!song_kit.start_kit(stems, f.card, query_of(request, "name"), why)) return fail(409, why);
    return song_kit_status();
}

// The stems program's model (78 MB), for the page's own separator (stems-engine.js); the page keeps a copy.
Reply WebApp::stems_model() {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    const std::string program = melodee::SampleLibrary::stems_program(f.card);
    std::error_code error;
    const fs::path model = program.empty() ? fs::path() : fs::path(program).parent_path() / "spleeter-4stems.f16";
    if (model.empty() || !fs::is_regular_file(model, error)) return fail(404, "No stems model on the card");
    return {200, "application/octet-stream", {}, model.string(), {}};
}

Reply WebApp::song_kit_status() {
    const auto s = song_kit.status();
    std::string pads = "[", stems = "[";
    for (size_t n = 0; n < s.pads.size(); ++n) pads += (n ? "," : "") + json_text(s.pads[n]);
    for (size_t n = 0; n < s.stems.size(); ++n) stems += (n ? "," : "") + json_text(s.stems[n]);
    char fraction[16];
    std::snprintf(fraction, sizeof fraction, "%.3f", double(s.fraction));
    return {200, "application/json; charset=utf-8",
            std::string("{\"busy\":") + (s.busy ? "true" : "false") + ",\"phase\":" + json_text(s.phase) + ",\"fraction\":" + fraction
                + ",\"piece\":" + std::to_string(s.piece) + ",\"pieces\":" + std::to_string(s.pieces)
                + ",\"seconds_left\":" + std::to_string(s.seconds_left) + ",\"error\":" + json_text(s.error)
                + ",\"name\":" + json_text(s.name) + ",\"bank\":" + json_text(s.bank) + ",\"bpm\":" + std::to_string(s.bpm)
                + ",\"kit\":" + json_text(s.kit_folder) + ",\"beattrain\":" + json_text(s.beattrain)
                + ",\"pads\":" + pads + "],\"stems\":" + stems + "]}"};
}

Reply WebApp::song_kit_recut(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    const std::string rel = query_of(request, "path");
    if (rel.rfind("PerfectOS/Samples/Song Kits/", 0) != 0 || fs::path(rel).extension() != ".wav")
        return fail(403, "Only a Song Kit's sounds are cut here");
    fs::path target, source;
    std::string why;
    if (!card_place(f.card, rel, target, why)) return fail(404, why);
    if (!card_place(f.card, query_of(request, "source"), source, why)) return fail(404, why);
    std::error_code error;
    if (!fs::is_regular_file(target, error) || !fs::is_regular_file(source, error)) return fail(404, "Not found");
    const long from = std::atol(query_of(request, "from").c_str()), length = std::atol(query_of(request, "length").c_str());
    if (from < 0 || length <= 0) return fail(400, "No such part");
    if (auto failed = melodee::SongKit::recut(source.string(), uint32_t(from), uint32_t(length), target.string()); !failed.empty())
        return fail(500, failed);
    ::sync();
    files_changed.store(true);
    return {200, "application/json; charset=utf-8", "{}"};
}

Reply WebApp::song_kit_chart(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    std::string why;
    if (!song_kit.start_chart(f.card, query_of(request, "name"), why)) return fail(409, why);
    return song_kit_status();
}

void WebApp::put_project(const std::string& name, bool dirty, bool saved) {
    std::lock_guard<std::mutex> held(project_lock);
    project_name = name; project_dirty = dirty; project_saved = saved;
}

bool WebApp::take_kit_load(KitLoad& out) {
    std::lock_guard<std::mutex> held(project_lock);
    if (!kit_load) return false;
    out = std::move(*kit_load);
    kit_load.reset();
    return true;
}

Reply WebApp::project_state() {
    std::lock_guard<std::mutex> held(project_lock);
    return {200, "application/json; charset=utf-8", "{\"name\":" + json_text(project_name) + ",\"dirty\":" + (project_dirty ? "true" : "false") +
            ",\"saved\":" + (project_saved ? "true" : "false") + ",\"loading\":" + (kit_load ? "true" : "false") + "}"};
}

// The kit's bank file (Samples/Banks/<name> <tempo> BPM.mldb, the newest of its name) into a new project on the MPC.
namespace {
int bank_letter(const std::string& text) { // "A".."H" (or "a".."h"): 0..7; anything else -1
    if (text.size() != 1) return -1;
    const char c = char(std::toupper(static_cast<unsigned char>(text[0])));
    return c >= 'A' && c <= 'H' ? c - 'A' : -1;
}
} // namespace

Reply WebApp::song_kit_load(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    const std::string name = query_of(request, "name");
    std::string bank;
    fs::file_time_type newest {};
    std::error_code error;
    for (const auto& file : melodee::SongKit::kit_files(f.card, name))
        if (fs::path(file).extension() == ".mldb") {
            const auto when = fs::last_write_time(file, error);
            if (bank.empty() || (!error && when > newest)) { bank = file; newest = when; }
        }
    if (bank.empty()) return fail(404, "This kit has no bank on the card");
    {
        std::lock_guard<std::mutex> held(project_lock);
        kit_load = KitLoad {KitLoad::Kit, bank, name, query_of(request, "save") == "1", bank_letter(query_of(request, "bank"))};
    }
    return {200, "application/json; charset=utf-8", "{\"bank\":" + json_text(fs::path(bank).stem().string()) + "}"};
}

// Beat-Train: the pads on the bank its layout plays (A: kick on pad 1, G: kick on pad 5), the kit already open
Reply WebApp::pad_bank(const Request& request) {
    const int bank = bank_letter(query_of(request, "bank"));
    if (bank < 0) return fail(400, "bank is A to H");
    std::lock_guard<std::mutex> held(project_lock);
    if (!kit_load) kit_load = KitLoad {KitLoad::Bank, {}, {}, false, bank};
    else kit_load->pad_bank = bank; // a kit on its way: on that bank once loaded
    return {200, "application/json; charset=utf-8", "{\"bank\":\"" + std::string(1, char('A' + bank)) + "\"}"};
}

Reply WebApp::project_ask(const Request& request) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    KitLoad ask;
    ask.save = query_of(request, "save") == "1";
    if (request.path == "/project/new") ask.kind = KitLoad::New;
    else if (request.path == "/project/save") ask.kind = KitLoad::Save;
    else if (request.path == "/project/open") {
        fs::path file;
        std::string why;
        if (!card_place(f.card, query_of(request, "path"), file, why)) return fail(404, why);
        std::error_code error;
        if (file.extension() != ".mldp" || !fs::is_regular_file(file, error)) return fail(404, "Not a Perfect'OS project");
        ask.kind = KitLoad::Open;
        ask.bank = file.string();
        ask.name = file.stem().string();
    } else return fail(404, "Not found");
    std::lock_guard<std::mutex> held(project_lock);
    kit_load = std::move(ask);
    return {200, "application/json; charset=utf-8", "{\"asked\":true}"};
}

Reply WebApp::song_kit_files(const Request& request, bool remove) {
    Facts f = current();
    if (f.card.empty()) return fail(409, f.card_lent ? "card-lent" : "No SD card in the MPC");
    const std::string name = query_of(request, "name");
    const auto files = melodee::SongKit::kit_files(f.card, name);
    if (remove) {
        if (song_kit.busy()) return fail(409, "A song is being made into a kit: wait for it");
        if (files.empty()) return fail(404, "Not found");
        std::error_code error;
        for (const auto& file : files) {
            fs::remove_all(file, error);
            if (error) return fail(500, "Could not delete it");
        }
        ::sync();
        files_changed.store(true);
    }
    const std::string top = (fs::path(f.card) / "").string();
    std::string out = "{\"files\":[";
    for (size_t n = 0; n < files.size(); ++n)
        out += (n ? "," : "") + json_text(files[n].rfind(top, 0) == 0 ? files[n].substr(top.size()) : files[n]);
    return {200, "application/json; charset=utf-8", out + "]}"};
}

Reply WebApp::song_kit_zip(const Request& request) {
    Facts f = current();
    fs::path folder;
    std::string why;
    if (!card_place(f.card, query_of(request, "path"), folder, why)) return fail(f.card.empty() ? 409 : 404, why);
    std::error_code error;
    if (!fs::is_directory(folder, error)) return fail(404, "Not a folder");
    const fs::path zip = fs::path(f.card) / ".perfectos-kit.zip";
    if (auto failed = melodee::SongKit::zip_folder(folder.string(), zip.string()); !failed.empty()) return fail(500, failed);
    Reply reply {200, "application/zip", {}, zip.string(), {}};
    reply.download = folder.filename().string() + ".zip";
    return reply;
}

} // namespace melodee::web
