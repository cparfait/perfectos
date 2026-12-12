// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
// The Project page's jobs from the MPC's project page (parity phase 10):
// New project asks first (B3 DO IT, B1 CANCEL), and Load Kit takes another
// project's kit (pads, samples, their effects; no patterns) onto the
// selected track as one undo; a bank file loads into one bank of it. Push on an MPC kit in the browser
// asks first (the LOAD KIT sheet): which of its filled banks go into which of the track's banks, or all of it;
// so does a bank file of several banks.
#include <cctype>
#include <cstdlib>
#include "melodee/model/card_folders.h"
#include "melodee/shell/app_profile.h"
#include "melodee/shell/ask.h"
#include "melodee/shell/card_access.h"
#include "melodee/shell/context.h"
#include "melodee/shell/lesson.h"
#include "melodee/shell/new_track.h"
#include "melodee/shell/project_kits.h"
#include "melodee/shell/project_store.h"
#include "melodee/shell/sample_library.h"
#include "melodee/shell/track_copy.h"
#include <cstdio>
#include <filesystem>
#include <memory>

namespace melodee {

void Context::ask_new_project() {
    // Autosave Off (issue 18): a project with a file is not saved first either, its changes are left behind (3)
    ask(*this, UiState::Ask::NewProject, !dirty ? 0 : project_path.empty() ? 2 : !saves_by_hand(ui.settings.autosave, project_path) ? 1 : 3);
}

void Context::start_new_project(bool kit) {
    if (saves_before_leaving(ui.settings.autosave, dirty, project_path)) save_project(); // Autosave Off: left as it was saved
    if (app_profile().stock_projects && app_profile().blank_project && store) { // the MPC's blank project, unsaved (app_profile.h)
        store->new_stock();
        notice(ui::Icon::Check, "New project");
        return;
    }
    // KIT: the MPC's factory kit on track 1 (shell/lesson.h), onto an empty kit while it loads. Not there (another
    // firmware): no tracks, as NEW.
    const bool factory = kit && store && std::filesystem::exists(factory_kit_path);
    new_project(factory);
    notice(ui::Icon::Check, "New project");
    if (factory) { open(PageId::Stage); load_kit_file(factory_kit_path, factory_kit_name); return; }
    offer_new_track(*this); // no tracks: the track types on track 1 at once
}

namespace {
// Perfect'OS: a kit loaded brings its tempo, so its demo plays at the speed it was made for: the BPM its name states
// ("Boom Bap 90", "Trap 140 BPM": a number from 60 to 200, the last one), else the tempo its project was saved at.
int name_tempo_tenths(const std::string& name) {
    int found = 0;
    for (size_t i = 0; i < name.size();) {
        if (!std::isdigit(static_cast<unsigned char>(name[i]))) { ++i; continue; }
        size_t j = i;
        while (j < name.size() && std::isdigit(static_cast<unsigned char>(name[j]))) ++j;
        const bool alone = (i == 0 || !std::isalpha(static_cast<unsigned char>(name[i - 1]))) && j - i <= 3;
        const int n = alone ? std::atoi(name.substr(i, j - i).c_str()) : 0;
        if (n >= 60 && n <= 200) found = n * 10;
        i = j;
    }
    return found;
}
int kit_tempo_tenths(const Project& from, const std::string& name) {
    if (const int found = name_tempo_tenths(name)) return found;
    const int saved = from.seq_tempo ? from.pattern_tempo[0] : from.tempo;
    return saved >= 300 && saved <= 3000 ? saved : 0;
}
void follow_kit_tempo(Context& c, const Project& from, const std::string& name) {
    const int tenths = kit_tempo_tenths(from, name);
    if (!tenths || tenths == int(c.tempo_now()) || c.ui.tempo_locked) return;
    c.set_tempo(tenths);
    c.notice(ui::Icon::Metro, std::to_string(tenths / 10) + " BPM"); // as the kit
}
} // namespace

// The name is not used: load_kit() names the kit by its file and gives it its tempo (Perfect'OS). The header's job
// pill shows the load while it runs (Context::job_tick).
void Context::load_kit_file(const std::string& path, const std::string&, bool ask) {
    if (!store) return;
    kit_from = path;
    kit_ask = ask;
    kit_held.reset();
    store->load(path); // lands in load_kit() instead of switching (shell/lights.cpp)
}

namespace {
// A kit with no pad filled: LOAD KIT has nothing there to replace, so it skips its sheet (D10-B).
bool kit_empty(const Track& t) {
    for (auto n : kit_bank_pads(t)) if (n) return false;
    return true;
}
} // namespace

void Context::load_kit(const Project& from, const std::string& name) {
    int k = kit_track(from);
    if (k < 0) { notice(ui::Icon::Ban, "No kit \xc2\xb7 " + notice_name(name)); return; }
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    if (kit_ask && track().engine == EngineKind::Sampler && kit_empty(track())) kit_ask = false; // an empty kit: as WHOLE KIT
    if (kit_ask && track().engine == EngineKind::Sampler) { // the LOAD KIT sheet: its filled banks, the bank in view gets the first
        kit_ask = false;
        kit_held = std::make_unique<Project>(from);
        banks_held.reset();
        auto& sheet = ui.kit_sheet;
        sheet = UiState::KitSheet {};
        std::snprintf(sheet.name, sizeof(sheet.name), "%s", name.c_str());
        sheet.pads = kit_bank_pads(from.tracks[unsigned(k)]);
        for (unsigned b = 0; b < sampler_banks; ++b)
            if (sheet.pads[b]) { sheet.into[track().bank % sampler_banks] = int8_t(b); break; }
        ui.sheet_open = true;
        ui.sheet_row = 0; // LOAD
        return;
    }
    kit_ask = false;
    std::string what = "Load kit " + notice_name(name); // the History's row and Undo's notice: the name one word
    Edit edit = begin_edit(what.c_str(), ui.track, -1, false);
    edit.motion_before.reset(); // the kit brings no motion
    edit.track_before = std::make_unique<TrackState>(track_state(*this, ui.track));
    auto next = std::make_unique<TrackState>(*edit.track_before);
    auto result = import_kit(from, unsigned(k), next->track, [&](const SampleRef& ref) { return sample_slot(ref.path, ref.name); });
    restore_track(*this, ui.track, *next);
    edit.track_after = std::move(next);
    edits.push(std::move(edit));
    if (result.missing) notice(ui::Icon::Wav, std::to_string(result.missing) + " pads skipped"); // no sample slot for them
    else notice(ui::Icon::Folder, notice_name(name));
    follow_kit_tempo(*this, from, name); // its demo at its own speed (Perfect'OS)
    if (ui.page == PageId::Project || ui.page == PageId::Samples) open(PageId::Stage); // the kit's sound (Sample held shows its pads)
}

// LOAD on the LOAD KIT sheet: each bank of the track given one of the kit's gets that bank's filled pads, as one undo;
// a bank file's banks replace theirs whole, as Load Bank does. `whole`: WHOLE KIT of a bank file, each of its banks
// into the bank it was saved from and the track's other banks emptied.
void Context::load_kit_banks(bool whole) {
    ui.sheet_open = false;
    std::unique_ptr<Project> from = std::move(kit_held);
    std::unique_ptr<BankSet> set = std::move(banks_held);
    auto into = ui.kit_sheet.into;
    if (whole) for (unsigned b = 0; b < sampler_banks; ++b) into[b] = ui.kit_sheet.pads[b] ? int8_t(b) : int8_t(-1);
    const std::string name = ui.kit_sheet.name;
    int k = from ? kit_track(*from) : -1;
    if (k < 0 && !set) return;
    if (track().engine != EngineKind::Sampler) { notice(ui::Icon::Ban, "Kit tracks only"); return; }
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    unsigned banks = 0, last = 0, first = sampler_banks;
    for (unsigned b = 0; b < sampler_banks; ++b) if (into[b] >= 0) { ++banks; last = b; first = std::min(first, b); }
    if (!banks) return;
    const std::string loaded = banks == 1 ? std::string("Bank ") + char('A' + last) : std::to_string(banks) + " banks";
    const std::string what = "Load " + loaded; // the History's row and Undo's notice, as Load Bank names its own
    Edit edit = begin_edit(what.c_str(), ui.track, -1, false);
    edit.motion_before.reset(); // a kit brings no motion
    edit.track_before = std::make_unique<TrackState>(track_state(*this, ui.track));
    auto next = std::make_unique<TrackState>(*edit.track_before);
    KitImport result;
    auto slot_for = [&](const SampleRef& ref) { return sample_slot(ref.path, ref.name); };
    if (set) result = import_banks(*set, into, whole, next->track, slot_for);
    else for (unsigned b = 0; b < sampler_banks; ++b) {
        if (into[b] < 0) continue;
        auto r = import_kit_bank(*from, unsigned(k), unsigned(into[b]), b, next->track, slot_for);
        result.pads += r.pads; result.missing += r.missing;
    }
    if (!bank_track_name.empty()) { next->track.set_name(bank_track_name.c_str()); next->track.named = true; bank_track_name.clear(); } // web_load_kit's
    next->track.bank = uint8_t(pad_bank_wanted >= 0 ? unsigned(pad_bank_wanted) : first); // the pads play the first bank loaded (a kit's drums are in A, its chops after), or Beat-Train's
    pad_bank_wanted = -1;
    restore_track(*this, ui.track, *next);
    edit.track_after = std::move(next);
    edits.push(std::move(edit));
    dirty = true;
    if (result.missing) notice(ui::Icon::Wav, std::to_string(result.missing) + " pads skipped"); // no sample slot for them
    else notice(ui::Icon::Folder, loaded + " \xc2\xb7 " + notice_name(name));
    if (from) follow_kit_tempo(*this, *from, name); // its demo at its own speed (a bank file has no project)
    if (ui.page == PageId::Samples) open(PageId::Stage); // Perfect'OS: loaded from the browser, the Sample page (Stage) to play it
}

void Context::web_load_kit(const std::string& bank_path, const std::string& name, bool save, int pad_bank) {
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    if (save && dirty) save_project();
    new_project(true); // an empty kit on track 1, for the bank on its way
    std::snprintf(project.name, sizeof(project.name), "%s", name.c_str());
    dirty = true;
    open(PageId::Stage);
    bank_whole = true;
    bank_track_name = name; // the kit track named after the kit, not "New Kit"
    pad_bank_wanted = pad_bank < int(sampler_banks) ? pad_bank : -1;
    load_bank_file(bank_path, name);
    // the tempo its bank's name states ("Le Cercle 91 BPM"), as a kit brings its own
    if (const int tenths = name_tempo_tenths(std::filesystem::path(bank_path).stem().string())) set_tempo(tenths);
}

void Context::web_project(int what, const std::string& path, bool save) {
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    if (what == 1) { save_project(); notice(ui::Icon::Save, notice_name(project.name)); return; }
    if (save && dirty) save_project();
    dirty = false; // not saved when asked so: left as it is on the card
    if (what == 0) { start_new_project(true); return; } // the factory kit on track 1, where there is one
    if (store && !path.empty()) { store->load(path); notice(ui::Icon::Folder, notice_name(std::filesystem::path(path).stem().string())); }
}

void Context::web_pad_bank(int bank) {
    if (bank < 0 || bank >= int(sampler_banks)) return;
    if (ui.track != 0) select_track(0); // the kit's track, as web_load_kit leaves it
    if (track().engine != EngineKind::Sampler) { notice(ui::Icon::Ban, "Kit tracks only"); return; }
    track().bank = uint8_t(bank);
    notice(ui::Icon::Pads, std::string("Bank ") + char('A' + bank));
}

void Context::open_demo() {
    const std::string top = library ? library->card() : std::string();
    const std::string bank = top.empty() ? std::string() : samples_folder(top) + "/Banks/Le Cercle 91 BPM.mldb";
    std::error_code error;
    if (bank.empty() || !std::filesystem::is_regular_file(bank, error)) { notice(ui::Icon::Card, "No demo"); return; }
    web_load_kit(bank, "Le Cercle", dirty && !project_path.empty());
    notice(ui::Icon::Pads, "Play pads 1-8");
}

// A bank's card on the LOAD KIT sheet: the kit's next filled bank into it, after the last one none.
void Context::kit_sheet_step(unsigned bank) {
    auto& sheet = ui.kit_sheet;
    bank %= sampler_banks;
    for (int b = sheet.into[bank] + 1; b < int(sampler_banks); ++b)
        if (sheet.pads[unsigned(b)]) { sheet.into[bank] = int8_t(b); return; }
    sheet.into[bank] = -1;
}

// A kit bank file (Push on one in the Samples browser): read on the service
// thread, then into the bank in view of the selected kit (files_landed()).
// The name is not used: files_landed() names the bank by its file. The header's job pill shows the read while it runs
// (Context::job_tick).
void Context::load_bank_file(const std::string& path, const std::string&) {
    if (!library) return;
    if (track().engine != EngineKind::Sampler) { notice(ui::Icon::Ban, "Kit tracks only"); return; }
    bank_from = path;
    library->read_bank(path);
}

// A bank file of several banks (Save Bank's SAVE with banks picked): the LOAD KIT sheet, each of its banks going into
// the bank it was saved from, as WHOLE KIT would put them. On an empty kit no sheet: loaded so at once (D10-B).
void Context::load_bank_set(std::unique_ptr<BankSet> set, const std::string& name) {
    if (track().engine != EngineKind::Sampler) { notice(ui::Icon::Ban, "Kit tracks only"); return; }
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    kit_held.reset();
    auto& sheet = ui.kit_sheet;
    sheet = UiState::KitSheet {};
    std::snprintf(sheet.name, sizeof(sheet.name), "%s", name.c_str());
    sheet.pads = bank_set_pads(*set);
    for (unsigned b = 0; b < sampler_banks; ++b) if (sheet.pads[b]) sheet.into[b] = int8_t(b);
    banks_held = std::move(set);
    if (kit_empty(track())) { load_kit_banks(true); return; }
    ui.sheet_open = true;
    ui.sheet_row = 0; // LOAD
}

void Context::load_bank(const BankFile& bank, const std::string& name) {
    auto& t = track();
    if (t.engine != EngineKind::Sampler) { notice(ui::Icon::Ban, "Kit tracks only"); return; }
    if (ui.recording) { notice(ui::Icon::Ban, "Not in take"); return; }
    unsigned into = t.bank % sampler_banks;
    std::string bank_name = std::string("Bank ") + char('A' + into), what = "Load " + bank_name; // the History's row and Undo's notice
    Edit edit = begin_edit(what.c_str(), ui.track, -1, false);
    edit.motion_before.reset(); // a bank brings no motion
    edit.track_before = std::make_unique<TrackState>(track_state(*this, ui.track));
    auto next = std::make_unique<TrackState>(*edit.track_before);
    auto result = import_bank(bank, into, next->track, [&](const SampleRef& ref) { return sample_slot(ref.path, ref.name); });
    restore_track(*this, ui.track, *next);
    edit.track_after = std::move(next);
    edits.push(std::move(edit));
    dirty = true;
    if (result.missing) notice(ui::Icon::Wav, std::to_string(result.missing) + " pads skipped"); // no sample slot for them
    else notice(ui::Icon::Folder, bank_name + " \xc2\xb7 " + notice_name(name));
    if (ui.page == PageId::Samples) open(PageId::Stage); // Perfect'OS: loaded from the browser, the Sample page (Stage) to play it
}

// SD card access (parity phase 10b): the service thread lends the card; the
// page shows how it goes and owns the controls until it is back.
void Context::card_access() {
    if (!card || card_away(ui.card)) return;
    ui.sheet_open = false; ui.move_open = false;
    card->request.store(uint8_t(CardRequest::Lend));
    open(PageId::CardAccess);
}

} // namespace melodee
