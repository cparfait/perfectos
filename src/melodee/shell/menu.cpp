// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
// The MENU's jobs on the MIDI thread (shell/menu.h has its rules): opening it, its keys, the wheel and the pads,
// the sixteen places of GO and the cards of HERE. Every job calls what its printed key or shortcut calls.
#include "melodee/shell/menu.h"
#include "melodee/shell/input_choices.h"
#include "melodee/pages/pages.h"
#include "melodee/shell/ask.h"
#include "melodee/shell/card_access.h"
#include "melodee/shell/context.h"
#include "melodee/shell/lesson_jobs.h"
#include "melodee/shell/levels_keys.h"
#include "melodee/shell/mod_jobs.h"
#include "melodee/shell/page_help.h"
#include "melodee/shell/pad_bank.h"
#include "melodee/shell/project_store.h"
#include "melodee/shell/roll.h"
#include "melodee/shell/track_colours.h"
#include "melodee/shell/sample_library.h"
#include "melodee/shell/sample_mode.h"
#include "melodee/shell/stage_map.h"
#include "melodee/shell/track_copy.h"
#include <cstdio>
#include <filesystem>

namespace melodee {
namespace {

unsigned here_count(const Context& c) {
    std::array<MenuItem, menu_here_max> items {};
    return menu_here(c.project, c.ui, items);
}

// GO: a place opens as its own key opens it.
void go(Context& c, unsigned tile) {
    auto& ui = c.ui;
    const auto& track = c.track();
    if (!menu_tile_shown(ui, tile)) return; // a place Basic leaves out: its pad does nothing, the MENU stays
    if (ui.lesson) { if (tile % 16 == 15) lesson_leave(c, false); return; } // a lesson: LEAVE only
    if (tile % 16 == 15) { ui.menu = menu_learn_view; ui.menu_row = 0; return; } // LEARN: the lessons
    ui.menu = menu_closed;
    switch (tile % 16) {
    case 0: if (ui.page != PageId::Stage) c.open(PageId::Stage); break;
    case 1: { // Sample Select: a kit's or a keygroup's files, else the track's sounds (a plug-in track: the picker)
        bool files = track.sampled();
        c.open(files ? PageId::Samples : PageId::Sounds);
        if (files && c.library) c.library->rescan();
        break;
    }
    case 2: // Sample Record: a kit's Record page, an audio track's INPUT, any other track's PRINT sheet
        if (track.is_audio()) { stage_go(ui, 1, 0); if (ui.page != PageId::Stage) c.open(PageId::Stage); }
        else if (track.engine != EngineKind::Sampler && !note_take_track(track)) c.open_print_sheet();
        else if (ui.page != PageId::Record) c.open(PageId::Record);
        break;
    case 3: if (ui.page != PageId::Chop) chop_button(c); break; // Chop on the last pad's sample (it says why not)
    case 4: if (ui.page != seq_home(ui)) c.open(seq_home(ui)); break; // Sequences (Patterns while Sequences is Off), as Seq
    case 5: c.open(PageId::Roll); break;
    case 6: // Step Edit, as Shift + Seq
        if (ui.page == PageId::StepEdit) break;
        if (ui.page == PageId::Roll) roll_select(c.pattern(), ui, roll_lane(track)); // the note in focus is the event chosen
        c.open(PageId::StepEdit);
        break;
    case 7: c.open(PageId::Motion); break;
    case 8: c.open(PageId::Mixer); break;
    case 9: ask(c, UiState::Ask::OtherOs, 0); break; // OTHER OS: the boot menu, once asked (shell/ask.cpp)
    case 10: ui.fx_loop = -1; ui.fx_sub = -1; c.open(PageId::Rack); break; // the selected track's chain
    case 11: c.open(PageId::Looper); break;
    case 12: c.open(PageId::Song); break;
    case 13: // Project, as Shift + Pad 16
        if (ui.page == PageId::Project) break;
        ui.project_list = false; ui.sheet_open = false; ui.move_open = false; ui.project_pick = 0;
        c.open(PageId::Project);
        if (c.store) c.store->list(c.project_folder);
        ui.project_rows = 64; // until the list arrives
        break;
    case 14: // Settings, as Shift + Pad 8
        if (ui.page == PageId::SettingsPage) break;
        ui.settings_in = false; ui.settings_look = false;
        c.open(PageId::SettingsPage);
        break;
    default: break; // LEARN, above
    }
}

// HERE: a card does what its shortcut does.
void run(Context& c, MenuJob job) {
    using J = MenuJob;
    auto& ui = c.ui;
    ui.menu = menu_closed;
    const unsigned column = c.track().pattern % pattern_count; // the selected track's pattern
    const unsigned scene = c.project.scene % pattern_count;    // the sequence in hand
    switch (job) {
    case J::SequenceCapture: ui.scene_capture = true; break; // the next pad picks the sequence
    case J::SequenceName: c.name_scene(scene); break;
    case J::SequenceFollowAll: c.follow_to_column(); break;
    case J::SequenceLaunch: c.launch_scene(scene); break; // every track back on what the sequence keeps
    case J::SequenceClear: c.clear_scene(scene); break;
    case J::PatternDouble: c.double_length(); break;
    case J::PatternHalf: c.half_length(); break;
    case J::PatternClear: ask(c, UiState::Ask::ClearPattern, int(column)); break; // as Seq + Erase + pad (shell/ask.h: undo brings it back)
    case J::TrackName: c.name_track(ui.track); break;
    case J::TrackColour: track_colour_open(c); break;
    case J::SequenceColour: sequence_colour_open(c); break; // the sequence in hand's
    case J::TrackMove: start_track_pick(ui, true); break;  // then the track, then where
    case J::TrackCopy: start_track_pick(ui, false); break;
    case J::TrackClear: { // as Pad Bank + Erase + pad (shell/ask.h: undo brings it back)
        unsigned t = ui.track % track_count;
        if (ui.recording) c.notice(ui::Icon::Ban, "Not in take");
        else if (!track_clearable(c.project.tracks[t], c.patterns.at[t])) c.notice(ui::Icon::Ban, "Track " + std::to_string(t + 1) + " empty");
        else ask(c, UiState::Ask::ClearTrack, int(t));
        break;
    }
    case J::Looper: c.open(PageId::Looper); break;
    case J::Freeze: c.open_print_sheet(); break;
    case J::Stems: c.open_stems_sheet(); break;
    case J::Flatten: c.flatten_pad(); break;
    case J::SequenceToSong: song_insert_sequence(c, scene); break; // the sequence in hand, to place on Song (issue 129)
    case J::SongCopyPart: song_copy_part(c); break;
    case J::SongMoveClip: song_move_clip(c); break;
    case J::RollTrig: ui.trig_cards = !ui.trig_cards; break; // as B2 again on Roll
    case J::ModAdd: mod_add(c); break;
    case J::Chords: levels_chords_on_now(c); break; // as 16 Levels held + B2
    case J::ChordFile: // as 16 Levels held + B2 FILE, with Chords on
        levels_chords_on_now(c);
        if (levels_chords_on(c.track())) levels_key(c, 1);
        break;
    default: break;
    }
}

} // namespace

void menu_open(Context& c) {
    auto& ui = c.ui;
    if (ui.menu || ui.ask != UiState::Ask::None || ui.name.open() || ui.exit_open || ui.loading || card_owns_controls(ui) || ui.levels_sheet) return;
    ui.stop_copying(); // a copy or a move waiting for its pads gives way
    ui.scene_capture = false;
    ui.history = false; // the undo list gives way
    ui.menu = menu_go_view; // Perfect'OS: always GO, the places; B2 has HERE (the page's own list) and HELP
    ui.menu_row = 0;
    ui.menu_tile = uint8_t(menu_tile_of(ui.page));
    if (!menu_tile_shown(ui, ui.menu_tile)) ui.menu_tile = 0;
    if (ui.lesson) { ui.menu = menu_go_view; ui.menu_tile = 15; } // a lesson: GO, on LEAVE
}

void menu_start_next(Context& c) {
    auto& ui = c.ui;
    ui.menu = menu_closed; ui.menu_row = 0;
    if (c.resume_path.empty()) return;
    std::snprintf(ui.resume_name.data(), ui.resume_name.size(), "%s", std::filesystem::path(c.resume_path).stem().string().c_str());
    ui.menu = menu_resume_view; ui.resume_at = c.now;
}

bool menu_button(Context& c, SurfaceButton b) {
    using B = SurfaceButton;
    auto& ui = c.ui;
    if (!ui.menu) return false;
    if (ui.menu == menu_language_view || ui.menu == menu_start_language_view) {
        // The language cards: at the first start (then the ways in) and, while Settings::language_at_start, at each start
        // (then the page). B3 or Push picks the card in hand, B1 keeps the language; B2 turns the cards at start on or off.
        if (b == B::TopMiddle) {
            ui.settings.language_at_start = !ui.settings.language_at_start;
            if (c.store) c.store->save_settings(ui.settings.text());
        } else if (b == B::TopRight || b == B::WheelPush || b == B::TopLeft) {
            if (b != B::TopLeft) ui.settings.language = uint8_t(ui.menu_row % language_count);
            if (c.store) c.store->save_settings(ui.settings.text());
            if (ui.menu == menu_language_view) { ui.menu = menu_welcome_view; ui.menu_row = 0; }
            else menu_start_next(c);
        }
        return b != B::Play && b != B::Stop && b != B::Shift;
    }
    if (ui.menu == menu_resume_view) { // the last project: nothing is opened until asked. B1 SKIP stays on the empty one
        if (c.now - ui.resume_at < menu_read_ms && b != B::Play && b != B::Stop && b != B::Shift) return true; // the language's push, twice
        if (b == B::TopMiddle) {
            ui.settings.ask_project = !ui.settings.ask_project;
            if (c.store) c.store->save_settings(ui.settings.text());
        } else if (b == B::TopLeft) ui.menu = menu_closed;
        else if (b == B::TopRight || b == B::WheelPush) {
            const unsigned card = ui.menu_row % resume_cards;
            ui.menu = menu_closed;
            if (card == 0) { if (c.store) c.store->load(c.resume_path); }
            else if (card == 1) c.start_new_project();
            else c.open(PageId::Project);
        }
        return b != B::Play && b != B::Stop && b != B::Shift;
    }
    if (ui.menu == menu_welcome_view) { // Perfect'OS: the first start's ways in. B1 SKIP; B3 or Push takes the card in hand
        if (b == B::TopLeft) menu_start_next(c);
        else if (b == B::TopRight || b == B::WheelPush) {
            const unsigned way = ui.menu_row % 3;
            ui.menu = menu_closed;
            if (way == 0) c.open_demo();
            else if (way == 1) lesson_start(c, lesson_of_row(0));
            else c.notice(ui::Icon::Laptop, "Kit \xc2\xb7 perfectos.local"); // Song to Kit, on the web page
        }
        return b != B::Play && b != B::Stop && b != B::Shift;
    }
    if (ui.menu == menu_learn_view) { // LEARN: B1 back to GO, B3 or Push starts the lesson in hand
        if (b == B::TopLeft) ui.menu = menu_go_view;
        else if (b == B::TopMiddle) { // B2: the lessons' next language (Settings::language)
            ui.settings.language = uint8_t((ui.settings.language + 1) % language_count);
            if (c.store) c.store->save_settings(ui.settings.text());
        }
        else if (b == B::TopRight || b == B::WheelPush) {
            if (ui.menu_row % learn_rows == learn_quest_row) quest_start(c);
            else lesson_start(c, lesson_of_row(ui.menu_row));
        }
        else if (b != B::TopMiddle && b != B::Play && b != B::Stop && b != B::Shift) { ui.menu = menu_closed; return false; }
        return b != B::Play && b != B::Stop && b != B::Shift;
    }
    if (ui.lesson) { // a lesson: BACK, and Push on LEAVE
        if (b == B::TopLeft) ui.menu = menu_closed;
        else if (b == B::WheelPush) go(c, ui.menu_tile);
        return true;
    }
    switch (b) {
    case B::TopLeft: ui.menu = menu_closed; return true;                               // BACK
    case B::TopMiddle: // Perfect'OS: HERE, when the page lists something, and HELP (shell/page_help.h), in turn
        ui.menu = ui.menu == menu_go_view && here_count(c) ? menu_here_view : ui.menu == menu_help_view && here_count(c) ? menu_here_view : menu_help_view;
        if (ui.menu == menu_help_view && ui.menu_row >= help_cards) ui.menu_row = 0;
        return true;
    case B::TopRight: ui.menu = menu_go_view; return true;                             // GO
    case B::WheelPush:
        if (ui.menu == menu_go_view) { c.usage.menu_go(c.now, ui.menu_tile); go(c, ui.menu_tile); return true; }
        if (ui.menu == menu_help_view) { ui.menu = menu_closed; return true; } // HELP: read, then back to the page
        {
            std::array<MenuItem, menu_here_max> items {};
            unsigned n = menu_here(c.project, ui, items);
            if (n) { c.usage.menu_here(c.now, items[ui.menu_row % n].name); run(c, items[ui.menu_row % n].job); }
            else ui.menu = menu_closed;
        }
        return true;
    case B::Play: case B::Stop: case B::Shift: return false; // the transport and Shift, with the MENU left open
    default: ui.menu = menu_closed; return false;             // any other button: its own job, the MENU closed
    }
}

void menu_wheel(Context& c, int delta) {
    auto& ui = c.ui;
    if (ui.menu == menu_learn_view) { ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % learn_rows) + delta, 0, int(learn_rows) - 1)); return; }
    if (ui.menu == menu_language_view || ui.menu == menu_start_language_view) { ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % language_count) + delta, 0, int(language_count) - 1)); return; }
    if (ui.menu == menu_resume_view) { ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % resume_cards) + delta, 0, int(resume_cards) - 1)); return; }
    if (ui.menu == menu_welcome_view) { ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % 3) + delta, 0, 2)); return; }
    if (ui.menu == menu_help_view) { ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % help_cards) + delta, 0, int(help_cards) - 1)); return; }
    if (ui.menu == menu_go_view) { ui.menu_tile = uint8_t(menu_tile_turn(ui, ui.menu_tile, delta)); return; }
    unsigned n = here_count(c);
    if (n) ui.menu_row = uint8_t(std::clamp(int(ui.menu_row % n) + delta, 0, int(n) - 1));
}

void menu_pad(Context& c, unsigned pad) {
    if (c.ui.menu == menu_go_view) { c.usage.menu_go(c.now, pad); go(c, pad % 16); } // HERE: the pads wait
}

} // namespace melodee
