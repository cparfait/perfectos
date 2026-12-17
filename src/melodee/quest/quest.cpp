// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// What reads the cartridges and writes the exports follows MPC Quest's own src/platform/mpc_ac50/main.cpp
// (MIT, Copyright (c) 2026 MPC Quest Contributors).
#include "melodee/quest/quest.h"
#include "melodee/shell/settings.h"
#include "melodee/shell/stems_find.h"
#include <core/engine.h>
#include <core/exporter.h>
#include <core/math_util.h>
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <fstream>
#include <iterator>
#include <memory>
#include <unistd.h>

namespace melodee {
namespace {
namespace fs = std::filesystem;
using Clock = std::chrono::steady_clock;
constexpr int screen_w = 320, screen_h = 240;
static_assert(mq::kScreenW == screen_w && mq::kScreenH == screen_h, "the game draws the MPC's screen");
static_assert(mq::kSampleRate == 44100, "render() reads it at this rate");

// SurfaceButton's order.
constexpr std::array<mq::Button, size_t(SurfaceButton::Count)> game_keys {{
    mq::Button::Sample, mq::Button::Seq, mq::Button::PadFx, mq::Button::KnobFx, mq::Button::Shift, mq::Button::PadBank,
    mq::Button::Erase, mq::Button::NoteRepeat, mq::Button::B1, mq::Button::B2, mq::Button::B3,
    mq::Button::Chop, mq::Button::Mute, mq::Button::Loop, mq::Button::SixteenLevels, mq::Button::SampleSelect,
    mq::Button::TapTempo, mq::Button::Minus, mq::Button::Plus, mq::Button::SampleRecord, mq::Button::SeqRecord,
    mq::Button::Stop, mq::Button::Play, mq::Button::WheelPush}};

std::vector<uint8_t> read_file(const fs::path& path) {
    std::error_code error;
    const auto size = fs::file_size(path, error);
    if (error || size == 0 || size > 8u * 1024 * 1024) return {};
    std::ifstream in(path, std::ios::binary);
    return {std::istreambuf_iterator<char>(in), {}};
}

// Whole or not at all: under another name until it is on the card.
bool write_file(const fs::path& path, const void* data, size_t size) {
    const std::string part = path.string() + ".part";
    std::FILE* file = std::fopen(part.c_str(), "wb");
    if (!file) return false;
    bool ok = std::fwrite(data, 1, size, file) == size;
    ok = std::fflush(file) == 0 && fsync(fileno(file)) == 0 && ok;
    ok = std::fclose(file) == 0 && ok;
    std::error_code error;
    if (ok) fs::rename(part, path, error);
    if (!ok || error) { fs::remove(part, error); return false; }
    return true;
}

const char* text_of(const std::vector<uint8_t>& bytes) { return reinterpret_cast<const char*>(bytes.data()); }

// A cartridge's JSON in the language (in the game's own bytes: tools/quest.py's encoded()), or in English when it has none,
// its accented letters made the game's, a byte each (Latin-1).
std::vector<uint8_t> read_cartridge(const fs::path& folder, unsigned language) {
    std::vector<uint8_t> json;
    if (language) json = read_file(folder / (std::string("cartridge.") + language_codes[language % language_count] + ".json"));
    if (!json.empty()) return json;
    json = read_file(folder / "cartridge.json");
    size_t size = 0;
    for (size_t n = 0; n < json.size(); ++n) {
        const bool pair = (json[n] == 0xc2 || json[n] == 0xc3) && n + 1 < json.size();
        json[size++] = pair ? uint8_t(json[n] << 6 | (json[n + 1] & 0x3f)) : json[n];
        n += pair;
    }
    json.resize(size);
    return json;
}

// The cartridges in `folder` (a folder each, with its cartridge.json), by name.
void find_cartridges(mq::Engine& engine, const std::string& folder, unsigned language) {
    engine.clear_cartridge_registry();
    std::error_code error;
    std::vector<fs::path> found;
    if (!folder.empty())
        for (auto it = fs::directory_iterator(folder, error); !error && it != fs::directory_iterator(); it.increment(error))
            if (fs::is_regular_file(it->path() / "cartridge.json")) found.push_back(it->path());
    std::sort(found.begin(), found.end());
    for (const auto& path : found) {
        const auto json = read_cartridge(path, language);
        mq::CartridgeInfo info {};
        if (json.empty() || !mq::parse_cartridge_header_json(text_of(json), json.size(), info)) continue;
        std::snprintf(info.slug, sizeof info.slug, "%s", path.filename().c_str());
        info.loaded_ok = true;
        engine.register_cartridge_info(info);
    }
}
} // namespace

std::string quest_cartridges() {
    if (const char* forced = std::getenv("PERFECTOS_QUEST"); forced && *forced) return forced;
    std::error_code error;
    const auto exe = fs::read_symlink("/proc/self/exe", error);
    const std::string sd = error ? std::string() : release_sd_folder(exe.parent_path());
    return sd.empty() ? std::string() : sd + "/quest/cartridges";
}

QuestMode::QuestMode() = default;
QuestMode::~QuestMode() {
    leave();
    if (worker.joinable()) worker.join();
}

void QuestMode::start(std::function<Places()> places) {
    if (open()) return;
    if (worker.joinable()) worker.join(); // the last one's, ended
    Input stale;
    while (inputs.pop(stale)) {}
    { std::lock_guard<std::mutex> guard(frame_lock); frame.clear(); }
    for (auto& light : pad_lights) light.store(0, std::memory_order_relaxed);
    for (auto& light : key_lights) light.store(0, std::memory_order_relaxed);
    leaving.store(false);
    state.store(State::Loading, std::memory_order_release);
    worker = std::thread([this, places = std::move(places)] { run(places); });
}

bool QuestMode::surface(SurfaceEvent& event) {
    const bool here = open(), playing = ready();
    if (event.syncing) return false; // where the controls stand: the shell's
    if (event.pad >= 0) {
        const unsigned kind = event.midi.status & 0xf0, pad = unsigned(event.pad) % 16;
        const bool down = kind == 0x90 && event.midi.value, up = kind == 0x80 || (kind == 0x90 && !event.midi.value);
        if (down && here) pads_down[pad] = true;
        else if (up && pads_down[pad]) pads_down[pad] = false;
        else if (up || !here) return false; // held since before: its release is the shell's
        if (playing && (down || up)) inputs.push({1, uint8_t(pad), down ? event.midi.value : uint8_t(0), 0});
        else if (playing && kind == 0xa0) inputs.push({2, uint8_t(pad), event.midi.value, 0});
        return true;
    }
    if (event.input.kind == SurfaceInput::Kind::Button) {
        bool& held = keys_down[event.input.index % keys_down.size()];
        if (event.input.pressed && here) held = true;
        else if (!event.input.pressed && held) held = false;
        else return false;
        if (playing) inputs.push({0, event.input.index, event.input.pressed, 0});
        return true;
    }
    if (!here || event.input.kind != SurfaceInput::Kind::Control || event.input.index == uint8_t(SurfaceControl::MainVolume)) return false;
    if (event.input.index == uint8_t(SurfaceControl::Wheel)) {
        if (playing) inputs.push({4, 0, 0, int8_t(std::clamp(event.input.delta, -64, 64))});
        return true;
    }
    if (playing) inputs.push({3, event.input.index, event.input.value, 0});
    event.syncing = true;
    return false;
}

void QuestMode::lights(SurfaceLights& lights) const {
    if (!open()) return;
    lights.all_off();
    for (unsigned n = 0; n < pad_lights.size(); ++n) {
        const uint32_t c = pad_lights[n].load(std::memory_order_relaxed);
        lights.pad(n, {uint8_t(c >> 16), uint8_t(c >> 8), uint8_t(c)});
    }
    for (unsigned n = 0; n < key_lights.size(); ++n) { // 0..255 to the light's steps, as MPC Quest's own surface does
        const uint8_t value = key_lights[n].load(std::memory_order_relaxed);
        const bool red = surface_button_lights[n] == ButtonLightKind::WhiteRed && value >= 210;
        lights.button(SurfaceButton(n), value == 0 ? ButtonLight::Off : value < 100 ? ButtonLight::Dim : red ? ButtonLight::RedFull : ButtonLight::Bright);
    }
}

bool QuestMode::render(int32_t* out, unsigned frames, unsigned rate, float gain) {
    if (!open()) return false;
    audio_inside.store(true); // before the pointer is read (both seq_cst): the worker looks the other way round
    if (mq::Engine* engine = sounding.load()) {
        const float ease = 1.0f / 441, step = 44100.0f / float(rate ? rate : 44100);
        for (unsigned n = 0; n < frames; ++n) {
            for (step_at += step; step_at >= 1; step_at -= 1) {
                if (piece_at >= 64) {
                    engine->audio().render(piece.data(), piece.data() + 64, 64);
                    piece_at = 0;
                }
                last_l = next_l; last_r = next_r;
                next_l = piece[piece_at]; next_r = piece[64 + piece_at];
                ++piece_at;
            }
            level = fade_out.load(std::memory_order_relaxed) ? std::max(0.0f, level - ease) : std::min(1.0f, level + ease);
            const float g = level * gain * 2147483520.0f;
            out[2 * n] = int32_t(std::clamp(last_l + (next_l - last_l) * step_at, -1.0f, 1.0f) * g);
            out[2 * n + 1] = int32_t(std::clamp(last_r + (next_r - last_r) * step_at, -1.0f, 1.0f) * g);
        }
    } else {
        std::fill(out, out + 2 * frames, 0); // loading, or leaving
        level = 0; piece_at = 64; step_at = 0;
        last_l = last_r = next_l = next_r = 0;
    }
    audio_inside.store(false);
    return true;
}

bool QuestMode::draw(juce::Graphics& g) {
    if (!open()) return false;
    g.fillAll(juce::Colours::black);
    juce::Image picture(juce::Image::ARGB, screen_w, screen_h, false);
    {
        std::lock_guard<std::mutex> guard(frame_lock);
        if (frame.empty()) return true;
        juce::Image::BitmapData rows(picture, juce::Image::BitmapData::writeOnly);
        for (int y = 0; y < screen_h; ++y)
            std::memcpy(rows.getLinePointer(y), frame.data() + y * screen_w, size_t(screen_w) * sizeof(uint32_t));
    }
    g.drawImageAt(picture, 0, 0);
    return true;
}

// ---- the mode's own thread

void QuestMode::take_inputs(mq::Engine& engine) {
    Input in;
    while (inputs.pop(in)) {
        switch (in.kind) {
        case 0: engine.on_button(game_keys[in.index % game_keys.size()], in.value != 0); break;
        case 1: engine.on_pad(in.index, in.value, in.value != 0); break;
        case 2: engine.on_aftertouch(in.index, in.value); break;
        case 3: engine.on_knob(mq::Knob(unsigned(mq::Knob::K1) + in.index - unsigned(SurfaceControl::K1)), in.value); break;
        default: engine.on_encoder(in.delta); break;
        }
        // Its menu of ways out (the stock app, a launcher, power) is Perfect'OS's: asking for it leaves the mode.
        if (engine.screen() == mq::Screen::PowerMenu || engine.quit_requested()) { leaving.store(true); return; }
    }
}

void QuestMode::publish(mq::Engine& engine) {
    uint8_t pads[mq::kNumPads][3], keys[size_t(mq::Button::Count)];
    engine.get_pad_leds_127(pads);
    engine.get_button_leds(keys);
    for (unsigned n = 0; n < pad_lights.size(); ++n)
        pad_lights[n].store(uint32_t(pads[n][0]) << 16 | uint32_t(pads[n][1]) << 8 | pads[n][2], std::memory_order_relaxed);
    for (unsigned n = 0; n < key_lights.size(); ++n) key_lights[n].store(keys[size_t(game_keys[n])], std::memory_order_relaxed);
    std::vector<uint32_t> next(size_t(screen_w) * screen_h);
    engine.render_frame(next.data());
    for (auto& pixel : next) pixel |= 0xff000000u;
    std::lock_guard<std::mutex> guard(frame_lock);
    frame.swap(next);
}

// The sounds of the engine's cartridge, from its folder. The audio thread is not in the sample pool meanwhile.
void QuestMode::read_sounds(mq::Engine& engine, const std::string& folder) {
    for (int slot = 0; slot < mq::kTotalSampleSlots; ++slot) {
        const char* name = engine.cartridge().pads[slot].sample_path;
        if (!name[0] || std::strstr(name, "..")) continue;
        const auto wav = read_file(fs::path(folder) / name);
        if (!wav.empty()) engine.load_pad_wav(slot, wav.data(), wav.size());
    }
    engine.finalize_kit_audio(); // a sound missing: its synthesized stand-in
}

void QuestMode::switch_cartridge(mq::Engine& engine, const std::string& folder, unsigned language) {
    const int wanted = engine.requested_cartridge_idx();
    engine.clear_cartridge_request();
    const mq::CartridgeInfo* info = engine.cartridge_info(wanted);
    const std::string from = info ? folder + "/" + info->slug : std::string();
    const auto json = info ? read_cartridge(from, language) : std::vector<uint8_t>();
    if (json.empty() || !engine.prepare_cartridge_json(text_of(json), json.size())) {
        engine.show_toast("SWITCH FAILED", "CANNOT READ CARTRIDGE", true, 3.0f);
        return;
    }
    // The audio thread steps out of the engine: a moment of silence while the pool is written.
    mq::Engine* const heard = sounding.exchange(nullptr);
    while (audio_inside.load()) usleep(200);
    engine.commit_prepared_cartridge();
    read_sounds(engine, from);
    engine.set_active_cartridge_index(wanted);
    sounding.store(heard);
    engine.show_toast("CARTRIDGE LOADED", engine.cartridge().title, false, 2.5f);
}

// What Beat Builder, Chop Lab and Scale Lab export: the mix, its sounds and an .xpm program of them, in a new folder of
// the card's PerfectOS/Samples/Quest, where Samples finds them.
void QuestMode::export_sounds(mq::Engine& engine, const std::string& own) {
    engine.clear_export_request();
    const auto& cartridge = engine.cartridge();
    const int at = engine.selected_lesson();
    if (own.empty() || at < 0 || at >= cartridge.lesson_count) { engine.notify_export_complete(false, "NO CARD"); return; }
    const mq::LessonDef& lesson = cartridge.lessons[at];
    char name[32];
    mq::sanitize_export_slug(lesson.id, name, sizeof name);
    const fs::path top = fs::path(own) / "Samples/Quest";
    std::error_code error;
    fs::create_directories(top, error);
    fs::path folder;
    for (unsigned n = 1; n <= 999 && folder.empty(); ++n) {
        char number[8];
        std::snprintf(number, sizeof number, "_%03u", n);
        const fs::path next = top / (std::string(name) + number);
        if (!fs::exists(next, error) && fs::create_directory(next, error)) folder = next;
        else if (error) break;
    }
    if (folder.empty()) { engine.notify_export_complete(false, "CANNOT WRITE ON THE CARD"); return; }
    std::vector<uint8_t> bytes(2560u * 1024);
    bool ok = true;
    auto put = [&](const std::string& end, size_t size, size_t empty) { // `empty`: no more than a header
        if (size > empty) ok = write_file(folder / (name + end), bytes.data(), size) && ok;
        return size > empty;
    };
    ok = put("_mix.wav", mq::export_project_wav(engine, 2, bytes.data(), bytes.size()), 44);
    ok = put(".xpm", mq::export_project_xpm(engine, name, reinterpret_cast<char*>(bytes.data()), 16384), 0) && ok;
    if (lesson.mode == mq::LessonMode::ScaleLab && lesson.sub_offset < cartridge.scale_pool_count) {
        put("_base.wav", mq::export_slice_or_pad_wav(engine, cartridge.scale_pool[lesson.sub_offset].base_slot, false, bytes.data(), bytes.size()), 44);
    } else {
        const bool chops = lesson.mode == mq::LessonMode::ChopLab;
        const int count = chops ? std::min<int>(engine.chop_lab().slice_count, 8) : mq::kNumPads;
        for (int n = 0; n < count; ++n)
            put((chops ? "_chop_" : "_pad_") + std::to_string(n + 1) + ".wav", mq::export_slice_or_pad_wav(engine, n, chops, bytes.data(), bytes.size()), 44);
    }
    engine.notify_export_complete(ok, ok ? ("Samples/Quest/" + folder.filename().string()).c_str() : "CANNOT WRITE ON THE CARD");
}

void QuestMode::save(mq::Engine& engine, const std::string& own, bool last) {
    static constexpr auto every = std::chrono::seconds(2); // a knob or a setting turned: one write, not thirty
    static Clock::time_point saved {};
    if (own.empty() || (!last && Clock::now() - saved < every) || !engine.consume_save_dirty()) return;
    saved = Clock::now();
    std::vector<char> text(24576);
    const size_t size = engine.export_save_json(text.data(), text.size());
    std::error_code error;
    fs::create_directories(fs::path(own) / "Quest", error);
    if (size) write_file(fs::path(own) / "Quest/progress.json", text.data(), size);
}

void QuestMode::run(std::function<Places()> places) {
    {
        const auto made = std::make_unique<mq::Engine>(); // 10 MB, its sample pool: only while the mode is open
        mq::Engine& engine = *made;
        const Places at = places ? places() : Places {};
        mq::set_language(at.language); // read by this thread alone
        engine.init();
        publish(engine); // its logo, while the sounds are read
        find_cartridges(engine, at.cartridges, at.language);
        if (const mq::CartridgeInfo* first = engine.cartridge_info(0)) {
            const std::string folder = at.cartridges + "/" + first->slug;
            const auto json = read_cartridge(folder, at.language);
            if (!json.empty() && engine.load_cartridge_json(text_of(json), json.size())) read_sounds(engine, folder);
        }
        if (!at.own.empty())
            if (const auto kept = read_file(fs::path(at.own) / "Quest/progress.json"); !kept.empty()) engine.load_save_json(text_of(kept), kept.size());
        fade_out.store(false);
        sounding.store(&engine);
        state.store(State::Playing, std::memory_order_release);

        auto ticked = Clock::now(), drawn = ticked - std::chrono::seconds(1);
        while (!leaving.load()) {
            take_inputs(engine);
            if (leaving.load()) break;
            const auto now = Clock::now();
            engine.tick(std::chrono::duration<float>(now - ticked).count());
            ticked = now;
            if (now - drawn >= std::chrono::milliseconds(33)) { drawn = now; publish(engine); }
            if (engine.requested_cartridge_idx() >= 0) { switch_cartridge(engine, at.cartridges, at.language); ticked = Clock::now(); }
            if (engine.export_requested()) { export_sounds(engine, at.own); ticked = Clock::now(); }
            save(engine, at.own, false);
            std::this_thread::sleep_for(std::chrono::milliseconds(2));
        }
        state.store(State::Leaving, std::memory_order_release);
        fade_out.store(true);
        save(engine, at.own, true);
        std::this_thread::sleep_for(std::chrono::milliseconds(20)); // the fade's 10 ms, and the blocks it falls in
        sounding.store(nullptr);
        while (audio_inside.load()) usleep(200);
    }
    state.store(State::Closed, std::memory_order_release);
}

} // namespace melodee
