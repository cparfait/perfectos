// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// --start-check DIR: Perfect'OS started on a card with a project to reopen, without its hardware. The language cards
// must still be there once the project is in, at the first start and at each later one, until B2 turns them off.
#include "melodee/melodee_app.h"
#include "melodee/model/project_file.h"
#include "melodee/shell/menu.h"
#include "melodee/tools.h"
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <memory>
#include <sstream>
#include <thread>

namespace melodee {

int start_check(const char* folder) {
    namespace fs = std::filesystem;
    using B = SurfaceButton;
    const fs::path out = fs::absolute(folder), card = out / "card/PerfectOS", saved = card / "Projects/Mine.mld";
    std::error_code error;
    fs::remove_all(out / "card", error);
    fs::create_directories(card / "Projects");
    setenv("MELODEE_PROJECTS", (card / "Projects").c_str(), 1);

    auto project = std::make_unique<Project>();
    auto bank = std::make_unique<PatternBank>();
    std::snprintf(project->name, sizeof project->name, "Mine");
    {
        const auto bytes = save_project(*project, *bank);
        std::ofstream(saved, std::ios::binary).write(reinterpret_cast<const char*>(bytes.data()), std::streamsize(bytes.size()));
    }
    int failures = 0;
    auto check = [&](bool ok, const std::string& what) {
        std::printf("%s  %s\n", ok ? "ok  " : "FAIL", what.c_str());
        if (!ok) ++failures;
    };
    auto settings = [&](const std::string& lines) { std::ofstream(card / "settings") << "last=" << saved.string() << '\n' << lines; };
    auto settings_now = [&] { std::ifstream in(card / "settings"); std::stringstream text; text << in.rdbuf(); return text.str(); };

    // One start: the app as the runtime drives it, the store on its own thread as on the MPC.
    int slow = 0; // ms the card takes to be read, as on the MPC
    auto start_with = [&](const std::string& name, bool opens, auto then, auto before) { // `opens`: the last project, without asking
        auto session = std::make_unique<Session>();
        session->audio.rate.store(44100);
        auto app = std::make_unique<MelodeeApp>();
        app->attach(*session);
        auto lights = std::make_unique<SurfaceLights>();
        auto input = std::make_unique<AudioBlock>(), output = std::make_unique<AudioBlock>();
        std::atomic<bool> run {true};
        std::thread service([&] { std::this_thread::sleep_for(std::chrono::milliseconds(slow)); while (run) { app->store.service(Platform()); std::this_thread::sleep_for(std::chrono::milliseconds(10)); } });
        auto& c = app->shell.context();
        auto pump = [&](int ms) {
            const auto until = std::chrono::steady_clock::now() + std::chrono::milliseconds(ms);
            do {
                app->render(*input, *output);
                app->lights(*lights, std::chrono::steady_clock::now());
                std::this_thread::sleep_for(std::chrono::milliseconds(2));
            } while (std::chrono::steady_clock::now() < until);
        };
        juce::Image picture(juce::Image::RGB, 320, 240, true);
        auto draw = [&] { juce::Graphics g(picture); app->draw(g); };
        auto press = [&](B b) {
            SurfaceEvent e;
            e.input.kind = SurfaceInput::Kind::Button; e.input.index = uint8_t(b); e.input.pressed = true;
            app->surface(e); pump(30);
            e.input.pressed = false;
            app->surface(e); pump(300);
        };
        draw(); // the logo
        check(app->shell.start_pending(), name + ": the card is not read yet");
        before(*app, pump, draw);
        for (int spent = 0; opens && spent < 20000 && (c.project_path != saved.string() || c.ui.loading); spent += 50) pump(50);
        pump(1500);
        const auto menu = c.ui.menu;
        const auto language = c.ui.settings.language;
        if (menu_start_cards(menu) && !app->seen_at.load()) press(B::WheelPush); // over the logo: it goes, and nothing is answered
        else app->boot_skip.store(true);
        check(c.ui.menu == menu && c.ui.settings.language == language, name + ": a press on the logo answers nothing");
        for (int n = 0; n < 50; ++n) { draw(); pump(20); }
        check(opens ? c.project_path == saved.string() && !c.ui.loading : c.project_path.empty(), name + (opens ? ": the last project is in" : ": no project is opened"));
        then(c, press, pump);
        pump(1500); // the settings reach the card
        run = false;
        service.join();
    };
    auto start = [&](const std::string& name, bool opens, auto then) { start_with(name, opens, then, [](auto&, auto&, auto&) {}); };
    auto again = [&](Context& c, auto& pump) { c.switch_to(*project, *bank, saved.string()); pump(1500); }; // a load that lands late

    settings("language_asked=1\nlanguage=1\nask_project=0\n");
    start("a later start", true, [&](Context& c, auto& press, auto& pump) {
        check(c.ui.menu == menu_start_language_view && c.ui.menu_row == 1, "the language cards are up, on the language in use");
        again(c, pump);
        check(c.ui.menu == menu_start_language_view && c.ui.menu_row == 1, "a project loaded under them leaves them up");
        press(B::TopMiddle);
        check(c.ui.menu == menu_start_language_view && !c.ui.settings.language_at_start, "B2 hides them from the next start");
        c.ui.menu_row = 4;
        press(B::TopRight);
        check(c.ui.menu == menu_closed && c.ui.settings.language == 4, "B3 picks the card in hand, then the page");
        again(c, pump);
        check(c.ui.menu == menu_closed, "a project loaded later opens nothing");
    });
    check(settings_now().find("language_at_start=0") != std::string::npos, "the card keeps it");
    start("hidden", true, [&](Context& c, auto&, auto&) {
        check(c.ui.menu == menu_closed && c.ui.settings.language == 4, "no cards, the language kept");
    });
    settings("ask_project=0\n");
    start("the first start", true, [&](Context& c, auto& press, auto& pump) {
        check(c.ui.menu == menu_language_view, "the language cards are up");
        again(c, pump);
        check(c.ui.menu == menu_language_view, "a project loaded under them leaves them up");
        press(B::TopRight);
        again(c, pump);
        check(c.ui.menu == menu_welcome_view, "then WELCOME, which stays too");
        press(B::TopLeft);
        check(c.ui.menu == menu_closed, "B1 skips it");
    });
    settings("");
    start("the first start, asking", false, [&](Context& c, auto& press, auto& pump) {
        press(B::TopRight);
        press(B::TopLeft);
        pump(700);
        check(c.ui.menu == menu_resume_view && c.ui.resume_name.data() == std::string("Mine"), "after WELCOME, the last project is offered");
        press(B::TopRight);
        pump(3000);
        check(c.project_path == saved.string() && c.ui.menu == menu_closed, "B3 opens it");
    });
    settings("language_asked=1\n");
    start("the language, then the project", false, [&](Context& c, auto& press, auto& pump) {
        check(c.ui.menu == menu_start_language_view, "the language cards first");
        press(B::TopLeft);
        check(c.ui.menu == menu_resume_view, "then the last project is offered");
        press(B::WheelPush);
        check(c.ui.menu == menu_resume_view, "a second push too soon does not answer it");
        pump(700);
        press(B::TopLeft);
        check(c.ui.menu == menu_closed && c.project_path.empty(), "B1 stays on the empty one");
    });
    // The card read after the logo would have gone: no page before the cards, and no file made of the empty project.
    settings("language_asked=1\n");
    slow = 10000;
    start_with("a slow card", false, [&](Context& c, auto& press, auto& pump) {
        check(c.ui.menu == menu_start_language_view, "the language cards are up");
        pump(5000);
        press(B::TopLeft);
        pump(700);
        press(B::TopLeft);
        pump(5000);
        int files = 0;
        for (const auto& f : fs::directory_iterator(card / "Projects")) files += f.is_regular_file();
        check(files == 1 && c.project_path.empty() && !c.dirty, "the empty project makes no file");
    }, [&](auto& app, auto& pump, auto& draw) {
        const auto until = std::chrono::steady_clock::now() + std::chrono::milliseconds(6000); // the logo alone lasts 3.5 s
        while (std::chrono::steady_clock::now() < until) { draw(); pump(50); }
        check(app.shell.start_pending() && !app.seen_at.load(), "the logo stands while the card is read");
        for (int spent = 0; app.shell.start_pending() && spent < 14000; spent += 50) { draw(); pump(50); }
        check(menu_start_cards(app.shell.context().ui.menu), "the first page in view is the cards'");
    });
    slow = 0;
    check(settings_now().find("last=" + saved.string()) != std::string::npos, "the last project is still the last");
    settings("language_asked=1\nlanguage_at_start=0\n");
    start("the project alone", false, [&](Context& c, auto& press, auto&) {
        check(c.ui.menu == menu_resume_view && c.ui.menu_row == 0, "the last project is offered at once");
        press(B::TopMiddle);
        check(c.ui.menu == menu_resume_view && !c.ui.settings.ask_project, "B2 opens it without asking from the next start");
        c.ui.menu_row = 1;
        press(B::TopRight);
        check(c.ui.menu == menu_closed && c.project_path.empty(), "a new project");
    });
    check(settings_now().find("ask_project=0") != std::string::npos && settings_now().find("last=" + saved.string()) != std::string::npos, "the card keeps both the choice and the last project");
    start("not asked", true, [&](Context& c, auto&, auto&) { check(c.ui.menu == menu_closed, "no cards"); });
    settings("language_asked=1\nlanguage_at_start=0\nstart=" + saved.string() + '\n');
    start("OPEN AT START", true, [&](Context& c, auto&, auto&) { check(c.ui.menu == menu_closed, "its own choice: not asked"); });
    std::printf(failures ? "start: %d failed\n" : "start ok\n", failures);
    return failures ? 1 : 0;
}

} // namespace melodee
