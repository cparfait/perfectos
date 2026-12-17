// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// --quest-check DIR: the app as the runtime drives it (surface, lights, render, draw), without its hardware. LEARN's last
// card opens MPC Quest over a playing project; it is played, left, and the project must be as it was. Screens in DIR.
#include "melodee/melodee_app.h"
#include "melodee/model/project_file.h"
#include "melodee/shell/lesson.h"
#include "melodee/tools.h"
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <memory>
#include <sstream>
#include <thread>

namespace melodee {

int quest_check(const char* folder) {
    namespace fs = std::filesystem;
    const fs::path out = fs::absolute(folder), card = out / "card/PerfectOS";
    std::error_code error;
    fs::remove_all(out / "card", error);
    fs::create_directories(card / "Projects");
    setenv("MELODEE_PROJECTS", (card / "Projects").c_str(), 1);
    setenv("PERFECTOS_QUEST", fs::absolute("build/quest/cartridges").c_str(), 0);

    auto session = std::make_unique<Session>();
    session->audio.rate.store(44100);
    auto made = std::make_unique<MelodeeApp>();
    MelodeeApp& app = *made;
    app.attach(*session);
    auto lights = std::make_unique<SurfaceLights>();
    AudioBlock input {}, output {};
    juce::Image picture(juce::Image::RGB, 320, 240, true);
    int failures = 0, peak = 0;
    auto check = [&](bool ok, const char* what) {
        std::printf("%s  %s\n", ok ? "ok  " : "FAIL", what);
        if (!ok) ++failures;
    };
    auto pump = [&](int ms) { // the runtime's threads in turn, for `ms`
        peak = 0;
        const auto until = std::chrono::steady_clock::now() + std::chrono::milliseconds(ms);
        do {
            app.render(input, output);
            for (int32_t s : output) peak = std::max(peak, int(std::abs(s / 65536)));
            app.lights(*lights, std::chrono::steady_clock::now());
            std::this_thread::sleep_for(std::chrono::milliseconds(2));
        } while (std::chrono::steady_clock::now() < until);
        juce::Graphics g(picture);
        app.draw(g);
    };
    auto wait = [&](auto done, int ms) {
        for (int spent = 0; !done() && spent < ms; spent += 20) pump(20);
        return done();
    };
    auto shot = [&](const char* name) {
        juce::Graphics g(picture);
        app.draw(g);
        juce::MemoryOutputStream png;
        juce::PNGImageFormat().writeImageToStream(picture, png);
        std::ofstream(out / (std::string(name) + ".png"), std::ios::binary).write(static_cast<const char*>(png.getData()), std::streamsize(png.getDataSize()));
    };
    auto key = [&](SurfaceButton b, bool down) {
        SurfaceEvent e;
        e.input.kind = SurfaceInput::Kind::Button; e.input.index = uint8_t(b); e.input.pressed = down;
        app.surface(e);
    };
    auto press = [&](SurfaceButton b) { key(b, true); pump(30); key(b, false); pump(400); };
    auto pad = [&](int n, bool down) {
        SurfaceEvent e;
        e.pad = n - 1;
        e.midi = {uint8_t(down ? 0x99 : 0x89), surface_pad_notes[size_t(n - 1)], uint8_t(down ? 110 : 0)};
        app.surface(e);
    };
    auto control = [&](SurfaceControl c, int value, int delta) {
        SurfaceEvent e;
        e.input.kind = SurfaceInput::Kind::Control; e.input.index = uint8_t(c); e.input.value = uint8_t(value); e.input.delta = delta;
        app.surface(e);
    };
    using B = SurfaceButton;

    control(SurfaceControl::MainVolume, 127, 0);
    app.boot_skip.store(true);
    pump(1500);
    // The open project: never saved, changed, playing.
    Project& project = app.shell.project();
    std::snprintf(project.name, sizeof project.name, "Mine");
    Event note;
    note.key = 60; note.velocity = 100;
    app.shell.patterns().at[0][0].add(note);
    app.shell.load_engine();
    auto& context = app.shell.context();
    context.dirty = true;
    press(B::Play);
    check(app.host.playing(), "the project plays");
    auto bytes = [&] { return save_project(app.shell.project(), app.shell.patterns()); };
    const auto before = bytes();
    const auto page = context.ui.page;
    const auto track = context.ui.track;
    const std::string path = context.project_path;

    context.ui.menu = menu_learn_view;
    context.ui.menu_row = 0;
    for (unsigned n = 0; n < learn_rows + 2; ++n) control(SurfaceControl::Wheel, 0, 1);
    check(context.ui.menu_row == learn_quest_row, "the wheel reaches LEARN's last card");
    pump(50);
    shot("1-learn");
    key(B::TopRight, true);
    check(app.quest.open(), "B3 opens MPC Quest");
    key(B::TopRight, false);
    check(wait([&] { return app.quest.ready(); }, 60000), "its cartridges are read");
    pump(100);
    check(!app.host.playing(), "the project is stopped");
    pump(2500); // its logo
    shot("2-hub");
    auto open_highway = [&] {
        press(B::TopRight); // the mode in hand (Beat Highway): its lessons
        shot("3-lessons");
        press(B::TopRight); // the first one
        press(B::TopRight); // go
    };
    open_highway();
    for (int n : {1, 2, 3}) { pad(n, true); pump(60); pad(n, false); pump(250); }
    check(peak > 300, "its pads sound");
    for (auto c : {SurfaceControl::K1, SurfaceControl::K2, SurfaceControl::K3, SurfaceControl::Fader}) control(c, 20, 0), control(c, 90, 0);
    pump(1500);
    shot("4-beat-highway");
    press(B::PadBank); press(B::PadBank); // its other layout and back: a setting to keep
    pump(2500);
    check(fs::is_regular_file(card / "Quest/progress.json"), "its progress is in PerfectOS/Quest");

    session->audio.rate.store(48000);
    pump(100);
    session->audio.rate.store(44100);

    pad(4, true);
    key(B::Shift, true);
    key(B::Stop, true);
    check(wait([&] { return !app.quest.open(); }, 10000), "SHIFT + STOP leaves it");
    key(B::Stop, false);
    key(B::Shift, false);
    pad(4, false);
    pump(200);
    shot("5-left");
    check(context.ui.menu == menu_learn_view && context.ui.menu_row == learn_quest_row, "LEARN is there again, on its card");
    check(!context.ui.shift, "no key is left held");
    press(B::TopLeft); press(B::TopLeft); // out of LEARN, out of the MENU
    check(context.ui.menu == menu_closed, "the MENU closes");
    check(bytes() == before, "the project is the same, byte for byte");
    check(context.dirty && context.project_path == path && context.ui.page == page && context.ui.track == track, "unsaved as before, on the same page and track");
    check(fs::is_empty(card / "Projects"), "nothing was written in Projects");
    pump(100);
    check(peak == 0, "nothing sounds on");
    press(B::Play);
    check(app.host.playing(), "the project plays again");
    press(B::Stop);

    // Again, and out with the Power key while it loads or plays.
    context.quest_wanted = true;
    control(SurfaceControl::Wheel, 0, 0);
    check(app.quest.open(), "it opens a second time");
    app.quest.leave();
    check(wait([&] { return !app.quest.open(); }, 60000), "and leaves");
    check(bytes() == before, "the project is still the same");

    // In each of the lessons' languages.
    for (unsigned n = 1; n < language_count; ++n) {
        context.ui.settings.language = uint8_t(n);
        context.quest_wanted = true;
        control(SurfaceControl::Wheel, 0, 0);
        wait([&] { return app.quest.ready(); }, 60000);
        pump(2500);
        shot((std::string("6-hub-") + language_codes[n]).c_str());
        press(B::TopRight);
        shot((std::string("7-lessons-") + language_codes[n]).c_str());
        app.quest.leave();
        check(wait([&] { return !app.quest.open(); }, 10000), language_names[n]);
    }
    std::printf(failures ? "quest: %d failed\n" : "quest ok\n", failures);
    return failures ? 1 : 0;
}

} // namespace melodee
