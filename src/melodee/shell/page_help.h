// SPDX-License-Identifier: AGPL-3.0-only
#pragma once
#include "melodee/shell/ui_state.h"
#include <array>
#include <cstdint>

// Perfect'OS: HELP, the page's four first things to know, for beginners. The MENU (the encoder held) shows it on B2,
// after HERE when the page has one (shell/menu.cpp, pages/menu_sheet.cpp). In the lessons' language: French its own,
// the others English (the lessons themselves speak five). Each line is a card: a name and what to do, short enough
// for the card. The gestures are those of the guide (docs/fr/premiers-pas).
namespace melodee {

struct HelpCard { const char* name; const char* line; };
constexpr unsigned help_cards = 4;
using PageHelp = std::array<HelpCard, help_cards>;

// `french`: the lessons' language is French (Settings::language 1). UTF-8.
inline const PageHelp& page_help(PageId page, bool french) {
    static const PageHelp stage[2] {
        {{{"Play", "STRIKE THE PADS"}, {"Banks", "PAD BANK: A TO H"}, {"Another kit", "SAMPLE SELECT"}, {"Record", "SEQ RECORD, PLAY"}}},
        {{{"Jouer", "FRAPPE LES PADS"}, {"Banques", "PAD BANK : A À H"}, {"Autre kit", "SAMPLE SELECT"}, {"Enregistrer", "SEQ RECORD, PLAY"}}}};
    static const PageHelp browser[2] {
        {{{"Browse", "TURN, THEN PUSH"}, {"Card or MPC", "B2: CARD, INTERNAL"}, {"Listen", "B3: PREVIEW"}, {"Close", "SAMPLE SELECT"}}},
        {{{"Parcourir", "TOURNE, POUSSE"}, {"Carte ou MPC", "B2 : CARTE, INTERNE"}, {"Écouter", "B3 : PREVIEW"}, {"Fermer", "SAMPLE SELECT"}}}};
    static const PageHelp record[2] {
        {{{"Input", "B2: INPUT CONFIG"}, {"Start", "K2 FREE, A PAD"}, {"Stop", "THE PAD, OR STOP"}, {"Back", "SHIFT + PUSH"}}},
        {{{"Entrée", "B2 : INPUT CONFIG"}, {"Démarrer", "K2 FREE, UN PAD"}, {"Arrêter", "LE PAD, OU STOP"}, {"Retour", "SHIFT + POUSSER"}}}};
    static const PageHelp chop[2] {
        {{{"Slices", "THE PADS PLAY THEM"}, {"Pick", "STRIKE A PAD"}, {"Record", "SEQ RECORD"}, {"Back", "CHOP: BACK TO TRIM"}}},
        {{{"Tranches", "LES PADS LES JOUENT"}, {"Choisir", "FRAPPE UN PAD"}, {"Enregistrer", "SEQ RECORD"}, {"Retour", "CHOP : VERS TRIM"}}}};
    static const PageHelp sequences[2] {
        {{{"Launch", "A SEQUENCE'S PAD"}, {"Capture", "SHIFT + B2"}, {"Patterns", "B1"}, {"Song", "SHIFT + PAD 12"}}},
        {{{"Lancer", "LE PAD D'UNE SÉQUENCE"}, {"Capturer", "SHIFT + B2"}, {"Patterns", "B1"}, {"Morceau", "SHIFT + PAD 12"}}}};
    static const PageHelp pattern[2] {
        {{{"Record", "SEQ RECORD, PLAY"}, {"Length", "SEQ + K1: BARS"}, {"Erase", "ERASE + THE PAD"}, {"Undo", "SHIFT + -"}}},
        {{{"Enregistrer", "SEQ RECORD, PLAY"}, {"Longueur", "SEQ + K1 : MESURES"}, {"Effacer", "ERASE + LE PAD"}, {"Annuler", "SHIFT + -"}}}};
    static const PageHelp mixer[2] {
        {{{"Tracks", "A PAD: ITS TRACK"}, {"Volume", "THE FADER"}, {"Effects", "PAD BANK, PAD 9"}, {"Mute", "MUTE, THEN A PAD"}}},
        {{{"Pistes", "UN PAD : SA PISTE"}, {"Volume", "LE FADER"}, {"Effets", "PAD BANK, PAD 9"}, {"Muet", "MUTE, PUIS UN PAD"}}}};
    static const PageHelp song[2] {
        {{{"Jams", "SHIFT + B1"}, {"Take", "B3: INTO THE SONG"}, {"Play", "BAR 1, THEN PLAY"}, {"Export", "B1: A WAV FILE"}}},
        {{{"Jams", "SHIFT + B1"}, {"Prendre", "B3 : DANS LE MORCEAU"}, {"Écouter", "MESURE 1, PLAY"}, {"Exporter", "B1 : UN FICHIER WAV"}}}};
    static const PageHelp project[2] {
        {{{"Save", "B1: SAVE AS"}, {"Open", "TURN, THEN PUSH"}, {"Lessons", "MENU, GO, PAD 16"}, {"Web page", "perfectos.local"}}},
        {{{"Enregistrer", "B1 : SAVE AS"}, {"Ouvrir", "TOURNE, POUSSE"}, {"Cours", "MENU, GO, PAD 16"}, {"Page web", "perfectos.local"}}}};
    static const PageHelp settings[2] {
        {{{"Pages", "TURN, THEN PUSH"}, {"Change", "K1, OR - / +"}, {"Back", "B1"}, {"Basic, Full", "FULL: EVERY PAGE"}}},
        {{{"Pages", "TOURNE, POUSSE"}, {"Régler", "K1, OU - / +"}, {"Retour", "B1"}, {"Basic, Full", "FULL : TOUT VOIR"}}}};
    static const PageHelp anywhere[2] {
        {{{"Menu", "HOLD THE ENCODER"}, {"Go", "MENU, B3: PAGES"}, {"Lessons", "MENU, GO, PAD 16"}, {"Undo", "SHIFT + -"}}},
        {{{"Menu", "MAINTIENS L'ENCODEUR"}, {"Aller", "MENU, B3 : PAGES"}, {"Cours", "MENU, GO, PAD 16"}, {"Annuler", "SHIFT + -"}}}};
    const unsigned l = french ? 1 : 0;
    switch (page) {
    case PageId::Stage: return stage[l];
    case PageId::Samples: case PageId::Sounds: case PageId::Plugins: return browser[l];
    case PageId::Record: return record[l];
    case PageId::Chop: return chop[l];
    case PageId::Scenes: return sequences[l];
    case PageId::Patterns: case PageId::Roll: case PageId::StepEdit: case PageId::Motion: return pattern[l];
    case PageId::Mixer: case PageId::Rack: case PageId::Bus: case PageId::Master: case PageId::PadFx: return mixer[l];
    case PageId::Song: return song[l];
    case PageId::Project: return project[l];
    case PageId::SettingsPage: return settings[l];
    default: return anywhere[l];
    }
}

} // namespace melodee
