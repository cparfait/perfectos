// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
// The MENU over the page (shell/menu.h), opened by holding the encoder: B1 BACK, B2 HERE, B3 GO.
// HERE: the page's jobs as cards two to a row (ui::card_sheet), each with its shortcut under its name; the
// wheel moves, Push does the lit one. GO: the sixteen places as the pads sit (pad 1 bottom left), each a glyph,
// its pad's number and its name, in four groups by colour (sound, sequence, mix, project); the tile the wheel
// is on is raised and its shortcut is on the foot line. A pad opens its place.
#include "melodee/pages/common.h"
#include "melodee/shell/menu.h"
#include "melodee/shell/page_help.h"
#include "melodee/ui/widgets.h"
#include "melodee/ui/pad_grid.h"

namespace melodee {
using namespace ui;

namespace {

Icon place_icon(unsigned tile) {
    static const Icon icons[16] {Icon::Wav, Icon::Folder, Icon::Rec, Icon::Scissors, Icon::Pattern, Icon::Note, Icon::Bars, Icon::Motion,
                                 Icon::Sliders, Icon::Route, Icon::Tone, Icon::Loop, Icon::Flag, Icon::Save, Icon::Gear, Icon::Metro};
    return icons[tile % 16];
}
Icon job_icon(MenuJob job) {
    using J = MenuJob;
    switch (job) {
    case J::SequenceCapture: return Icon::Copy;
    case J::SequenceName: case J::TrackName: return Icon::Keyboard;
    case J::SequenceFollowAll: return Icon::ArrowRight;
    case J::SequenceLaunch: return Icon::Play;
    case J::SequenceClear: case J::PatternClear: case J::TrackClear: return Icon::Trash;
    case J::PatternDouble: case J::ModAdd: return Icon::Plus;
    case J::Chords: return Icon::Chord;
    case J::ChordFile: return Icon::File;
    case J::PatternHalf: return Icon::Minus;
    case J::TrackMove: return Icon::Swap;
    case J::TrackCopy: return Icon::Copy;
    case J::TrackColour: case J::SequenceColour: return Icon::Pads;
    case J::RollTrig: return Icon::Knob; // the cards K1-K3 turn
    case J::Looper: return Icon::Loop;
    case J::Freeze: return Icon::Snow;
    case J::Stems: return Icon::Layers;
    case J::Flatten: return Icon::Wav;
    case J::SequenceToSong: return Icon::Flag; // as SONG on GO
    case J::SongCopyPart: return Icon::Copy;
    default: return Icon::None;
    }
}
// The four groups' colours: the first, third, fifth and second of the sixteen, as the pads are lit (shell/pad_lights.cpp).
juce::Colour group_colour(unsigned group) {
    static const unsigned tracks[4] {0, 2, 4, 1};
    return slot_colour(tracks[group % 4]);
}

} // namespace

void draw_menu(Paint& p, const Snapshot& s) {
    const auto& ui = s.ui;
    if (!ui.menu) return;
    std::array<MenuItem, menu_here_max> items {};
    unsigned n = menu_here(s.project, ui, items);
    bool here = ui.menu == menu_here_view && n;
    p.fill(0, zone::soft_y, zone::width, zone::soft_h, colour::bg);
    if (ui.menu == menu_language_view || ui.menu == menu_start_language_view) { // the first start, and each start: the language
        const bool first = ui.menu == menu_language_view;
        SoftKeys keys {{first ? "SKIP" : "BACK", "AT START", "PICK"}, 2, colour::text, {first ? KeyIcon::None : KeyIcon::Back, KeyIcon::None, KeyIcon::Check}};
        keys.toggles = 2; keys.lit = ui.settings.language_at_start ? 2 : 0; // B2: these cards at the next start, on or off
        soft_keys(p, keys);
        CardSheet m;
        m.chip = first ? "WELCOME" : "START"; m.title = "LANGUAGE";
        static const char* const own[language_count][2] { // each language in its own words, UTF-8
            {"English", "LESSONS IN ENGLISH"}, {"Fran\xc3\xa7" "ais", "LE\xc3\x87ONS EN FRAN\xc3\x87" "AIS"},
            {"Deutsch", "LEKTIONEN AUF DEUTSCH"}, {"Italiano", "LEZIONI IN ITALIANO"}, {"Espa\xc3\xb1" "ol", "LECCIONES EN ESPA\xc3\x91" "OL"},
            {"Polski", "LEKCJE PO POLSKU"}, {"简体中文", "中文课程"}, {"日本語", "日本語のレッスン"}, {"한국어", "한국어 레슨"},
            {"Nederlands", "LESSEN IN HET NEDERLANDS"}, {"Русский", "УРОКИ НА РУССКОМ"}, {"Українська", "УРОКИ УКРАЇНСЬКОЮ"}, {"Português", "LIÇÕES EM PORTUGUÊS"}};
        for (unsigned n = 0; n < language_count; ++n)
        {
            m.items[n] = card_item(Icon::Play, juce::String::fromUTF8(own[n][0]), juce::String::fromUTF8(own[n][1]), n == ui.settings.language % language_count);
            m.items[n].flag = int8_t(n);
        }
        m.detail = ui.settings.language_at_start ? "TURN, THEN PUSH" : "HIDDEN AT NEXT START"; m.detail_colour = ui.settings.language_at_start ? colour::mid : colour::sec;
        m.count = language_count; m.current = ui.menu_row % language_count;
        card_sheet(p, m);
        return;
    }
    if (ui.menu == menu_resume_view) { // a start: the last project, opened only if asked
        SoftKeys keys {{"SKIP", "AT START", "OK"}, 2, colour::text, {KeyIcon::Back, KeyIcon::None, KeyIcon::Check}};
        keys.toggles = 2; keys.lit = ui.settings.ask_project ? 2 : 0; // B2: asked at the next start, or opened at once
        soft_keys(p, keys);
        static const char* const ways[language_count][5] { // UTF-8: continue, new and its line, another and its line
            {"Continue", "New project", "START EMPTY", "Another project", "THE PROJECT LIST"},
            {"Continuer", "Nouveau projet", "PARTIR DE ZÉRO", "Autre projet", "LA LISTE DES PROJETS"},
            {"Weitermachen", "Neues Projekt", "LEER ANFANGEN", "Anderes Projekt", "DIE PROJEKTLISTE"},
            {"Continua", "Nuovo progetto", "PARTI DA ZERO", "Altro progetto", "L'ELENCO DEI PROGETTI"},
            {"Continuar", "Proyecto nuevo", "EMPEZAR DE CERO", "Otro proyecto", "LA LISTA DE PROYECTOS"},
            {"Kontynuuj", "Nowy projekt", "ZACZNIJ OD ZERA", "Inny projekt", "LISTA PROJEKTÓW"},
            {"继续", "新建工程", "从空白开始", "其他工程", "工程列表"},
            {"続ける", "新規プロジェクト", "空の状態から", "別のプロジェクト", "プロジェクト一覧"},
            {"계속하기", "새 프로젝트", "빈 상태로 시작", "다른 프로젝트", "프로젝트 목록"},
            {"Doorgaan", "Nieuw project", "LEEG BEGINNEN", "Ander project", "DE PROJECTLIJST"},
            {"Продолжить", "Новый проект", "НАЧАТЬ С НУЛЯ", "Другой проект", "СПИСОК ПРОЕКТОВ"},
            {"Продовжити", "Новий проєкт", "ПОЧАТИ З НУЛЯ", "Інший проєкт", "СПИСОК ПРОЄКТІВ"},
            {"Continuar", "Novo projeto", "COMEÇAR DO ZERO", "Outro projeto", "A LISTA DE PROJETOS"}};
        const auto& here = ways[ui.settings.language % language_count];
        CardSheet m;
        m.chip = "START"; m.title = "PROJECT";
        m.items[0] = card_item(Icon::Play, juce::String::fromUTF8(here[0]), juce::String::fromUTF8(ui.resume_name.data()));
        m.items[1] = card_item(Icon::Plus, juce::String::fromUTF8(here[1]), juce::String::fromUTF8(here[2]));
        m.items[2] = card_item(Icon::Folder, juce::String::fromUTF8(here[3]), juce::String::fromUTF8(here[4]));
        m.detail = ui.settings.ask_project ? "TURN, THEN PUSH" : "OPENS AT NEXT START"; m.detail_colour = ui.settings.ask_project ? colour::mid : colour::sec;
        m.count = resume_cards; m.current = ui.menu_row % resume_cards;
        card_sheet(p, m);
        return;
    }
    if (ui.menu == menu_welcome_view) { // Perfect'OS's first start: three ways in, in the lessons' language
        soft_keys(p, SoftKeys {{"SKIP", "", "OK"}, 2, colour::text, {KeyIcon::Back, KeyIcon::None, KeyIcon::Check}});
        CardSheet m;
        m.chip = "WELCOME"; m.title = "PERFECT'OS";
        static const char* const ways[language_count][3][2] { // UTF-8
            {{"Play the demo", "LE CERCLE, KIT ON THE PADS"}, {"First lesson", "THE BASICS, STEP BY STEP"}, {"Make a kit", "ON THE PC: perfectos.local"}},
            {{"Jouer la démo", "LE CERCLE, KIT SUR LES PADS"}, {"Premier cours", "LES BASES, PAS À PAS"}, {"Faire un kit", "SUR LE PC : perfectos.local"}},
            {{"Demo spielen", "LE CERCLE, KIT AUF DEN PADS"}, {"Erste Lektion", "DIE GRUNDLAGEN"}, {"Kit machen", "AM PC: perfectos.local"}},
            {{"Suona la demo", "LE CERCLE, KIT SUI PAD"}, {"Prima lezione", "LE BASI, PASSO PASSO"}, {"Fai un kit", "SUL PC: perfectos.local"}},
            {{"Toca la demo", "LE CERCLE, KIT EN LOS PADS"}, {"Primera clase", "LO BÁSICO, PASO A PASO"}, {"Haz un kit", "EN EL PC: perfectos.local"}},
            {{"Zagraj demo", "LE CERCLE NA PADACH"}, {"Pierwsza lekcja", "PODSTAWY"}, {"Zrób zestaw", "NA PC: perfectos.local"}},
            {{"播放演示", "LE CERCLE 鼓组"}, {"第一课", "一步一步学基础"}, {"制作鼓组", "在电脑上：perfectos.local"}},
            {{"デモを鳴らす", "LE CERCLE のキット"}, {"最初のレッスン", "基本を一歩ずつ"}, {"キットを作る", "PC で：perfectos.local"}},
            {{"데모 연주", "LE CERCLE 킷"}, {"첫 레슨", "기초를 차근차근"}, {"킷 만들기", "PC에서: perfectos.local"}},
            {{"Demo spelen", "LE CERCLE, KIT OP PADS"}, {"Eerste les", "DE BASIS, STAP VOOR STAP"}, {"Maak een kit", "OP DE PC: perfectos.local"}},
            {{"Играть демо", "LE CERCLE, КИТ НА ПЭДАХ"}, {"Первый урок", "ОСНОВЫ ШАГ ЗА ШАГОМ"}, {"Сделать кит", "НА ПК: perfectos.local"}},
            {{"Демо", "LE CERCLE, КІТ НА ПЕДАХ"}, {"Перший урок", "ОСНОВИ КРОК ЗА КРОКОМ"}, {"Створіть кіт", "НА ПК: perfectos.local"}},
            {{"Tocar a demo", "LE CERCLE, KIT NOS PADS"}, {"Primeira lição", "O BÁSICO, PASSO A PASSO"}, {"Fazer um kit", "NO PC: perfectos.local"}}};
        static const Icon icons[3] {Icon::Play, Icon::Check, Icon::Pads};
        const auto& here = ways[ui.settings.language % language_count];
        for (unsigned n = 0; n < 3; ++n) m.items[n] = card_item(icons[n], juce::String::fromUTF8(here[n][0]), juce::String::fromUTF8(here[n][1]));
        m.detail = "TURN, THEN PUSH"; m.detail_colour = colour::mid;
        m.count = 3; m.current = ui.menu_row % 3;
        card_sheet(p, m);
        return;
    }
    if (ui.menu == menu_learn_view) { // LEARN: the lessons as cards, a check on those done
        soft_keys(p, SoftKeys {{"BACK", juce::String(language_names[ui.settings.language % language_count]).toUpperCase(), "START"}, 2, colour::text, {KeyIcon::Back, KeyIcon::None, KeyIcon::Check}}); // B2: the language
        CardSheet m;
        m.chip = "LEARN"; m.title = "LESSONS";
        unsigned done = 0;
        for (unsigned k = 0; k < lesson_shown; ++k) { // Perfect'OS's courses (shell/lesson.h lesson_of_row())
            const Lesson& l = lesson_at(lesson_of_row(k));
            bool finished = ui.settings.lessons_done >> lesson_of_row(k) & 1;
            done += finished;
            m.items[k] = card_item(finished ? Icon::Check : Icon::Play, juce::String::fromUTF8(course_title(k, ui.settings.language)), finished ? juce::String("DONE") : juce::String(l.minutes) + " MIN");
        }
        m.items[learn_quest_row] = card_item(Icon::Pads, "MPC Quest", "8 GAMES"); // melodee/quest/quest.h
        m.count = learn_rows; m.current = ui.menu_row % learn_rows;
        m.detail = m.current == learn_quest_row ? juce::String("SHIFT + STOP: BACK") : juce::String(done) + " OF " + juce::String(lesson_shown) + " DONE";
        m.detail_colour = colour::mid;
        card_sheet(p, m);
        return;
    }
    if (ui.menu == menu_help_view && !ui.lesson) { // Perfect'OS: HELP, the page's first four things (shell/page_help.h)
        soft_keys(p, SoftKeys {{"BACK", n ? "HERE" : "HELP", "GO"}, 1, colour::text, {KeyIcon::Back, KeyIcon::None, KeyIcon::None}});
        const auto& help = page_help(ui.page, ui.settings.language);
        CardSheet m;
        m.chip = "HELP"; m.title = juce::String(menu_page_name(ui.page)).isEmpty() ? juce::String("PERFECT'OS") : juce::String(menu_page_name(ui.page));
        for (unsigned k = 0; k < help_cards; ++k) m.items[k] = card_item(Icon::Check, juce::String::fromUTF8(help[k].name), juce::String::fromUTF8(help[k].line));
        m.detail = "B2: HERE / HELP"; m.detail_colour = colour::mid;
        m.count = help_cards; m.current = ui.menu_row % help_cards;
        card_sheet(p, m);
        return;
    }
    SoftKeys keys {{"BACK", ui.lesson ? "" : here || !n ? "HELP" : "HERE", "GO"}, here ? -1 : 2, colour::text, {KeyIcon::Back, KeyIcon::None, KeyIcon::None}}; // B2: HERE, then HELP
    soft_keys(p, keys);
    if (here) {
        CardSheet m;
        m.chip = "MENU"; m.title = menu_page_name(ui.page);
        m.detail = "HERE"; m.detail_colour = colour::mid;
        for (unsigned k = 0; k < n; ++k) // a game controller has none of the MPC's shortcuts (melodee/console/): left out
            m.items[k] = card_item(job_icon(items[k].job), items[k].name, s.ui.console ? "" : items[k].key, false, items[k].danger);
        m.count = n; m.current = ui.menu_row % n;
        card_sheet(p, m);
        return;
    }
    p.fill(0, zone::header_y, zone::width, zone::height - zone::header_y, colour::bg);
    Header h = header_of(s); // the transport and the tempo as on every page; the MENU's own chips in place of the page's
    h.left.clear(); h.right.clear(); h.lead = 0;
    h.left.push_back(chip("MENU", colour::text)); // GO is lit on B3
    // What the tracks take of each audio block, all together, and the selected track's share (snow: frozen), as the
    // Tracks page showed them (docs/MIXER_PLAN.md step 6, decision 5).
    const float all = s.machine.render_load;
    h.left.push_back(pill(Icon::Chip, "CPU " + juce::String(int(std::lround(all * 100))) + " %", load_colour(all)));
    if (s.track().used()) {
        const auto& f = s.freeze[s.ui.track % track_count];
        const float load = s.machine.track_load[s.ui.track % track_count];
        h.right.push_back(pill(f.state == FreezeState::Deep ? Icon::DeepSnow : f.frozen() ? Icon::Snow : Icon::Chip,
                               "T" + juce::String(s.ui.track % track_count + 1) + juce::String::fromUTF8(" \xc2\xb7 ")
                                   + juce::String(int(std::lround(load * 100))) + " %",
                               f.frozen() ? colour::ice : load_colour(load)));
    }
    h.right.push_back(label(s.project.name));
    header(p, h);
    constexpr float gap = 4, tw = (zone::width - 2 * zone::pad - 3 * gap) / 4, th = 36, top = zone::picture_y + 2;
    const auto& places = menu_places();
    unsigned lit = ui.menu_tile % 16;
    constexpr PadGrid grid {zone::pad, top, tw, th, gap, gap};
    for (unsigned pad = 0; pad < 16; ++pad) { // pads 13-16 along the top, 1-4 along the bottom
        const PadCell at = grid.at(pad);
        const float x = at.x, y = at.y;
        auto c = group_colour(places[pad].group);
        bool on = pad == lit;
        if (!menu_tile_shown(ui, pad) || (ui.lesson && pad != 15)) { p.fill(x, y, tw, th, colour::quiet, 4); continue; } // Basic leaves it out, or a lesson runs: its pad stays empty
        p.fill(x, y, tw, th, on ? colour::raised : colour::panel, 4);
        const bool unsaved = places[pad].page == PageId::Project && s.dirty; // D6-B: changes not on the card yet
        if (on || unsaved) p.ring(x, y, tw, th, unsaved ? colour::amber : c, 4, 1.2f);
        icon(p, place_icon(pad), x + 5, y + 5, 12, c, 1.4f);
        if (unsaved) p.circle(x + 23, y + 11, 2.5f, colour::amber);
        p.text(juce::String(pad + 1), x + tw - 24, y + 3, 19, 13, plain(colour::dim, type::small, Weight::Medium), juce::Justification::centredRight);
        juce::String name(ui.lesson && pad == 15 ? "LEAVE" : places[pad].name); // a lesson: its way out
        p.text(name, x + 5, y + 20, tw - 8, 13, p.fit(name, caps_text(on ? colour::text : colour::sec), tw - 8, type::floor));
    }
    // The foot line: the lit place and how it opens without the MENU.
    float fy = top + 4 * (th + gap) + 2, fw = zone::width - 2 * zone::pad;
    p.fill(zone::pad, fy, fw, 20, colour::panel, 4);
    juce::String name(ui.lesson && lit == 15 ? "LEAVE THE LESSON" : places[lit].name);
    float nw = p.text(name, zone::pad + 6, fy + 3, fw - 12, 14, caps_text(colour::text));
    juce::String key = places[lit].key[0] && !s.ui.console ? juce::String::fromUTF8("\xc2\xb7 ") + places[lit].key : juce::String();
    if (lit == 15 && !ui.lesson) key = juce::String::fromUTF8("\xc2\xb7 ") + juce::String(lesson_shown) + " LESSONS";
    p.text(key, zone::pad + 6 + nw + 5, fy + 3, fw - 17 - nw, 14, p.fit(key, caps_text(colour::mid), fw - 17 - nw, type::floor));
}

} // namespace melodee
