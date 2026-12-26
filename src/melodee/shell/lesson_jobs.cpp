// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#include "melodee/shell/lesson_jobs.h"
#include "melodee/shell/ask.h"
#include "melodee/engine/engine_host.h"
#include "melodee/engine/engine_info.h"
#include "melodee/shell/context.h"
#include "melodee/shell/menu.h"
#include "melodee/shell/project_kits.h"
#include "melodee/shell/project_store.h"
#include "melodee/shell/sample_library.h"
#include "melodee/shell/stems_find.h"
#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <memory>
#include <string>

namespace melodee {
namespace {

// Perfect'OS's courses speak each step: autorun/perfectos/lessons/<en|fr>/<course>/<step>.wav beside the app's folder on the
// card (courses/make_voice.py makes them), or under $PERFECTOS_LESSONS. Empty: no voice.
const std::string& voice_root() {
    static const std::string root = [] {
        if (const char* forced = std::getenv("PERFECTOS_LESSONS"); forced && *forced) return std::string(forced);
        std::error_code error;
        const auto exe = std::filesystem::read_symlink("/proc/self/exe", error);
        const std::string sd = error ? std::string() : release_sd_folder(exe.parent_path());
        return sd.empty() ? std::string() : sd + "/lessons";
    }();
    return root;
}

void voice_stop(Context& c) {
    if (c.lesson_voice_track >= 0) {
        Command stop {Command::Type::Audition, uint8_t(c.lesson_voice_track)};
        stop.pad.sample = no_sample;
        c.send(stop);
        c.lesson_voice_track = -1;
    }
    if (!c.lesson_voice.empty() && c.library) c.library->preview("");
    c.lesson_voice.clear();
}

// The step in hand's voice, read as the browser's preview is; Context::browser_tick plays it once it is read.
void voice_play(Context& c) {
    voice_stop(c);
    const char* folder = c.ui.lesson ? lesson_voice_folder(c.ui.lesson - 1u) : nullptr;
    if (!folder || voice_root().empty() || !c.library || !lesson_step(c.ui)) return;
    // lessons/<language>/<course>/NN.ogg (a release: Ogg, a tenth of the size), else NN.wav (courses/make_voice.py)
    char name[8];
    std::snprintf(name, sizeof(name), "%02u", unsigned(c.ui.lesson_step) + 1u);
    const std::string stem = voice_root() + "/" + language_codes[c.ui.settings.language % language_count] + "/" + folder + "/" + name;
    std::error_code error;
    std::string path = stem + ".ogg";
    if (!std::filesystem::is_regular_file(path, error)) path = stem + ".wav";
    if (!std::filesystem::is_regular_file(path, error)) return;
    c.lesson_voice = path;
    c.library->preview(path);
}

// What a lesson's project holds before its first step: for Sequences, two sequences of track 1 to switch between.
void lesson_patterns(unsigned lesson, PatternBank& bank) {
    if (lesson != 1) return;
    auto note = [&](unsigned pattern, unsigned sixteenth, unsigned pad, uint8_t velocity) {
        Event e;
        e.tick = sixteenth * sixteenth_ticks;
        e.key = uint8_t(sampler_first_note + pad);
        e.velocity = velocity;
        bank.at[0][pattern].add(e);
    };
    for (unsigned s : {0u, 8u}) note(0, s, 0, 110);              // sequence 1: pad 1 on beats 1 and 3, pad 2 on 2 and 4
    for (unsigned s : {4u, 12u}) note(0, s, 1, 100);
    for (unsigned s : {0u, 6u, 8u, 14u}) note(1, s, 0, 110);     // sequence 2: busier, pad 3 on every eighth
    for (unsigned s : {4u, 12u}) note(1, s, 1, 100);
    for (unsigned s = 0; s < 16; s += 2) note(1, s, 2, 80);
}

} // namespace

void lesson_start(Context& c, unsigned lesson, bool saved) {
    auto& ui = c.ui;
    ui.menu = menu_closed;
    if (!c.store) { c.notice(ui::Icon::Card, "No card"); return; }
    if (ui.recording || ui.rec_armed) { c.notice(ui::Icon::Ban, "Not in take"); return; }
    if (c.import_unsaved) { c.notice(ui::Icon::Ban, "Save first"); return; } // an MPC project just opened: no file of its own (Project, B1)
    if (!std::filesystem::exists(factory_kit_path)) { c.notice(ui::Icon::Ban, "No factory kits"); return; }
    if (c.host.playing()) c.stop();
    if (!saved) { // the open project to its file first, the lesson once it is there (its return opens that file)
        HeldLeave leave;
        leave.lesson = uint8_t(lesson % lesson_count + 1);
        if (!leave_saved(c, leave)) return; // held for that save (shell/ask.h); "Not saved" where it cannot be
    }
    const std::string back = c.project_path; // empty: a new project nothing was done to
    auto fresh = std::make_unique<Project>();
    auto bank = std::make_unique<PatternBank>();
    starting_project(*fresh, *bank);
    load_sound(fresh->tracks[0], EngineKind::Sampler, 0); // an empty kit until the factory kit lands on it
    std::snprintf(fresh->name, sizeof(fresh->name), "Lesson");
    lesson_patterns(lesson % lesson_count, *bank);
    if (lesson % lesson_count == 1) { // SEQ 1 keeps P1, SEQ 2 P2; the lesson is about them, so Settings > SEQ > Sequences goes On
        fresh->tracks[0].in_scene[0] = 1; fresh->tracks[0].in_scene[1] = 2;
        if (!ui.settings.sequences) { ui.settings.sequences = true; c.settings_save_at = std::max<uint32_t>(c.now, 1) + 1000; }
    }
    c.switch_to(*fresh, *bank, {});
    c.lesson_return = back;
    c.ui.lesson = uint8_t(lesson % lesson_count + 1);
    c.ui.lesson_step = 0; c.ui.lesson_pot = -1; c.ui.lesson_with = -1;
    c.ui.lesson_at = c.now;
    if (c.lesson_sequences_was < 0) { // the courses' sequences, launched at the next bar, whatever Settings says
        c.lesson_sequences_was = int8_t(c.ui.settings.sequences);
        c.lesson_launch_was = int8_t(c.ui.settings.launch_at_end);
    }
    c.ui.settings.sequences = true;
    c.ui.settings.launch_at_end = false;
    c.load_kit_file(factory_kit_path, factory_kit_name); // onto track 1; the first step waits for it
}

void quest_start(Context& c) {
    if (c.ui.recording || c.ui.rec_armed) { c.notice(ui::Icon::Ban, "Not in take"); return; }
    if (c.host.playing()) c.stop();
    c.quest_wanted = true; // MelodeeApp opens it
    c.ui.menu = menu_closed; // left, it is back on the page it was opened from, the MENU closed
}

void lesson_leave(Context& c, bool done) {
    auto& ui = c.ui;
    if (!ui.lesson) return;
    const unsigned lesson = (ui.lesson - 1u) % lesson_count;
    voice_stop(c);
    ui.lesson = 0; ui.lesson_step = 0; ui.lesson_with = -1;
    if (c.lesson_sequences_was >= 0) { // Settings as they were before the lesson
        ui.settings.sequences = c.lesson_sequences_was != 0;
        ui.settings.launch_at_end = c.lesson_launch_was != 0;
        c.lesson_sequences_was = c.lesson_launch_was = -1;
    }
    ui.menu = menu_closed;
    if (done) {
        ui.settings.lessons_done |= uint32_t(1u << lesson);
        if (c.store) c.store->save_settings(ui.settings.text());
    }
    if (c.host.playing()) c.stop();
    // A kit still on its way keeps its name in kit_from: it lands as a kit on the project open then, never as a project.
    const std::string back = c.lesson_return;
    c.lesson_return.clear();
    c.dirty = false; // the lesson's project is never saved
    if (!back.empty() && c.store) c.store->load(back); // the project open before, from its file
    else c.new_project();
    if (done) c.notice(ui::Icon::Check, notice_name(lesson_at(lesson).name) + " done");
    else c.notice(ui::Icon::Back, "Lesson left");
}

void lesson_replay(Context& c, uint32_t now) {
    if (!c.ui.lesson || (c.lesson_replay_at && now - c.lesson_replay_at < 800)) return; // one turn, one replay
    c.lesson_replay_at = now ? now : 1;
    voice_play(c);
}

void lesson_tick(Context& c, uint32_t now) {
    auto& ui = c.ui;
    if (!ui.lesson) return;
    if (lesson_finished(ui)) { // DONE shows a moment, then the project opens again
        if (now - ui.lesson_at >= lesson_done_ms) lesson_leave(c, true);
        return;
    }
    if (c.lesson_seen_at != ui.lesson_at) { // a new step: its voice, and where the results it waits for stand now
        c.lesson_seen_at = ui.lesson_at;
        c.lesson_stems_mark = c.stems_done_count;
        voice_play(c);
    }
    lesson_page(ui, now); // a step that opens a page: done once it is open
    const LessonStep* s = lesson_step(ui);
    if (s && s->kind == LessonKind::State) { // a course's step: play on until its result holds (Free: until Push)
        const auto state = LessonState(s->id);
        if ((state == LessonState::Slices && ui.slices.count >= 4)
            || (state == LessonState::Stems && c.stems_done_count != c.lesson_stems_mark)) lesson_next(ui, now);
        return;
    }
    if (s && s->kind == LessonKind::Count) { // the take has begun: playing, the count-in over (or off)
        if (now - ui.lesson_at >= lesson_count_ms && c.host.playing() && !c.host.count_in()) lesson_next(ui, now);
        return;
    }
    if (!s || s->kind != LessonKind::Wait) return;
    const bool loaded = !ui.loading && c.kit_from.empty() && c.samples_to_load >= sample_slots && kit_track(c.project) >= 0;
    if (loaded) lesson_next(ui, now);
    else if (now - ui.lesson_at >= lesson_wait_ms) {
        c.notice(ui::Icon::Warn, "No factory kits");
        c.kit_from.clear(); // it never came
        lesson_leave(c, false);
    }
}

} // namespace melodee
