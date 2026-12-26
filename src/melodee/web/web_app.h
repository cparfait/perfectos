// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#pragma once
#include "melodee/shell/song_kit.h"
#include "melodee/net/page_access.h"
#include "melodee/web/mdns.h"
#include "melodee/web/schwung_routes.h"
#include "melodee/web/web_server.h"
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <deque>
#include <cstdint>
#include <functional>
#include <mutex>
#include <optional>
#include <string>

// Melodee's web page (docs/MELODEE.md, "Web page"): http://192.168.155.1
// on a computer joined to the MPC by USB-C. Its pages, the quickstart and the
// user guide come from the bundle (web/web_bundle.h). The device page shows
// the version running, the card and the plug-ins, and takes two kinds of zip:
//
// - A Perfect'OS release zip. It goes to the card's top folder, as a card
//   update does, and the card is checked again at once: when it is a newer
//   signed release, the MPC asks INSTALL / LATER as for a zip copied there
//   (shell/update.h). Nothing installs without INSTALL pressed on the MPC.
//   One that is not a newer signed release is deleted again.
// - A plug-in zip (a release's -mpc-sample.zip). It goes to Melodee/Plugins
//   and is unzipped there at once (plugin/plugin_files.h, unzip_plugins());
//   an open picker lists it at once. One that will not unzip is
//   deleted again, with the reason. A plug-in listed there can be deleted
//   from the page too.
//
// The page's thread writes the card only while the base has it home; the
// service thread says so in publish().
//
// Where plug-ins and Schwung's modules are kept on the card (melodee-sample),
// a Get more tab too: its requests go to the store and the manager
// (schwung_routes.h); without a manager (melodee-move: Schwung has a page of
// its own there) the tab is in no menu.
namespace melodee::web {

// Port 80, which the stock web server gives up while Melodee runs (melodee_app.cpp); 8080 when it is held.
constexpr uint16_t port = 80, spare_port = 8080;

// What the page shows, from the service thread.
struct Facts {
    std::string version;                 // this build's
    std::string card;                    // the card's top folder while it is home; empty: no card or lent
    std::string offer_zip, offer_version; // the update the MPC is asking about, if any
    uint8_t phase = 0, error = 0;        // UpdatePhase, UpdateError (shell/update.h)
    uint64_t scans = 0;                  // counts card checks for updates
    uint64_t card_free = 0, card_total = 0; // bytes, as System reads them
    bool file_sharing = false;           // the SMB server serves the card (base drivers/file_share.h): offered by name
    bool card_lent = false;              // Perfect'OS: SD card access has the card on a computer (the pages say so)
    uint16_t mirror_port = 0;            // Screen Mirror's network stream listens there (base drivers/mirror_stream.h)
    bool stems_busy = false;             // Perfect'OS: a STEMS job runs on the MPC (Song to Kit waits for it)
    bool card_lent = false;              // the card is with the computer (base drivers/card_share.h), not only away
};

// Who asks, as only_from()'s rule answers: one the page answers; one refused; one refused for now, as the MPC checks
// whether it is the computer after all (net/usb_lease.h Peer::Checking): told to try again in a moment; or one on a
// network, answered once it gave the PIN the MPC shows (net/page_access.h).
enum class Asker { Yes, No, Checking, Pin };

// The rule with a network in it: while there is one (the USB-C port is a USB host, or a USB Ethernet adapter is online)
// everyone but the MPC itself is asked for the PIN, whatever the address: a home network can have the MPC's own range.
// Else the computer's cable decides, as `cable` says.
Asker asker_for(uint32_t peer, bool network, const std::function<Asker(uint32_t)>& cable);

class WebApp {
public:
    ~WebApp() { stop(); }
    bool start(std::string& error);
    void stop(); // a wait for the service thread's check ends at once
    // Service thread, every pass.
    void publish(const Facts& facts);
    bool take_rescan() { return rescan.exchange(false); } // an update zip came: check the card again now
    bool take_note(std::string& text);                    // "Installed Melodee Poly", for the header
    bool take_files_changed() { return files_changed.exchange(false); } // the page changed the card: look again
    // Perfect'OS: the screen on the page (GET /screen, a PNG). The screen thread draws one only while a page asks
    // (screen_wanted(), true for two seconds after a request) and hands it over with put_screen().
    bool screen_wanted(int64_t now_ms) const { return now_ms - screen_asked.load(std::memory_order_relaxed) < 2000; }
    void put_screen(std::string png) { std::lock_guard<std::mutex> held(screen_lock); screen_png.swap(png); }
    // Perfect'OS: GET /storage, what the MPC's storage service says of its volumes and SD card access's last word,
    // to see why the card is not found (shell/card_access.h). The service thread fills it when a page asks.
    bool storage_wanted() { return storage_asked.exchange(false); }
    void put_storage(std::string json) { std::lock_guard<std::mutex> held(screen_lock); storage_json.swap(json); }
    // Perfect'OS: the pads for the page's Beat-Train (GET /pads?since=N, beattrain.html). The MIDI thread hands each
    // pad hit over with the time it came in (CLOCK_MONOTONIC, microseconds); kept only while a page asked within 3 s.
    void pad_hit(int pad, int velocity, int64_t at_us);
    static constexpr int stop_button = 100, play_button = 101; // the MPC's STOP and PLAY, handed over as pads: pause, resume
    // A page plays Beat-Train now (it asked for the pads within 1.5 s): the MPC shows the lanes on its pads.
    bool pads_playing() const {
        const int64_t now = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::steady_clock::now().time_since_epoch()).count();
        return now - pads_asked.load(std::memory_order_relaxed) < 1500000;
    }

    // Perfect'OS: a kit loaded from the page (POST /songkit/load) into a new project. The MIDI thread publishes the
    // project's state (GET /project: the page asks to save first when it has changes) and takes the load to do.
    // The same way, New project, Save and Open (POST /project/new, /project/save, /project/open?path=).
    struct KitLoad { enum Kind : uint8_t { Kit, New, Save, Open, Bank } kind = Kit; std::string bank, name; bool save = false; int pad_bank = -1; };
    void put_project(const std::string& name, bool dirty, bool saved);
    bool take_kit_load(KitLoad& out);
    // The Get more tab's manager and store, which outlive the page (MelodeeApp stops the page first); no manager: no tab.
    void use_manager(schwung::Manager* modules) { manager = modules; }
    void use_store(store::Store* plugins) { plugin_store = plugins; }
    // Any thread: who may ask (Request::peer, as the MPC's lease says: net/usb_lease.h may_ask()); anyone else is
    // refused (403) before any route, page or upload body. Unset (melodee-move, the tests): whoever reaches it.
    void only_from(std::function<Asker(uint32_t peer)> rule);
    // Any thread: the PIN and the sessions, for whom the rule answers Pin; it outlives the page. null: they are refused.
    void use_access(net::PageAccess* pins) { access = pins; }

private:
    Reply project_state();                        // GET /project
    Reply song_kit_load(const Request& request);  // POST /songkit/load?name=&save=0|1[&bank=A-H]
    Reply pad_bank(const Request& request);       // POST /songkit/bank?bank=A-H: the kit track's pads on that bank (Beat-Train)
    Reply project_ask(const Request& request);    // POST /project/new?save=, /project/save, /project/open?path=&save=
    std::mutex project_lock;
    std::string project_name;    // under project_lock
    bool project_dirty = false, project_saved = false; // under project_lock
    std::optional<KitLoad> kit_load; // under project_lock
    Reply handle(const Request& request, const Body& body);
    bool ask_pin(const Request& request, const Body& body, Reply& reply); // true: `reply` is the answer, no session yet
    Reply status();
    Reply plugins();
    Reply mirror(); // /mirror: on to Screen Mirror's own page at its port, or why there is none
    Reply upload_update(const Request& request, const Body& body);
    Reply upload_plugin(const Request& request, const Body& body);
    Reply delete_plugin(const Request& request); // ?file=<name in Melodee/Plugins>, bundle or folder and all
    Reply list_files(const Request& request);
    Reply send_file(const Request& request);
    Reply upload_file(const Request& request, const Body& body);
    Reply make_folder(const Request& request);
    Reply delete_entry(const Request& request);
    Facts current();
    Server server;
    Mdns mdns; // perfectos.local
    std::mutex lock;
    std::condition_variable published;
    Facts facts;
    std::string note;
    std::atomic<bool> rescan {false}, files_changed {false};
    std::atomic<int64_t> screen_asked {-100000};
    std::mutex screen_lock;
    std::string screen_png; // under screen_lock
    std::atomic<bool> storage_asked {false};
    std::string storage_json; // under screen_lock
    struct PadHit { uint64_t seq; int pad, velocity; int64_t at_us; };
    Reply pads(const Request& request);
    // Perfect'OS: Song to Kit (songkit.html, shell/song_kit.h): POST /songkit/start?path=&name=&best= starts a job on a
    // song on the card, GET /songkit/status says how far it is, POST /songkit/stop calls it off, GET /songkit/zip?path=<a
    // kit folder> hands the kit's sounds over as a zip.
    Reply song_kit_start(const Request& request);
    Reply song_kit_status();
    Reply song_kit_zip(const Request& request);
    Reply song_kit_from_stems(const Request& request); // POST /songkit/kit?drums=&bass=&music=&vocals=&name=
    Reply song_kit_chart(const Request& request);  // POST /songkit/beattrain?name=: a kit made before into Beat-Train
    Reply song_kit_recut(const Request& request);  // POST /songkit/recut?path=SOUND&source=WAV&from=&length=
    Reply song_kit_files(const Request& request, bool remove); // GET /songkit/files?name=, POST /songkit/delete?name=
    Reply stems_model();                                // GET /stems/model
    melodee::SongKit song_kit;
    std::atomic<int64_t> pads_asked {-100000000}; // microseconds, as at_us
    std::mutex pads_lock;
    std::condition_variable pads_came;
    std::deque<PadHit> pad_hits; // under pads_lock, the last 256
    uint64_t pad_seq = 0;        // under pads_lock
    std::atomic<schwung::Manager*> manager {nullptr};
    std::atomic<store::Store*> plugin_store {nullptr};
    std::atomic<net::PageAccess*> access {nullptr};
    std::function<Asker(uint32_t)> allowed; // under `lock`; empty: anyone
    bool closing = false; // under `lock`
};

} // namespace melodee::web
