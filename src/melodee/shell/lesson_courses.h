// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS's courses (courses/fr/*.json) as lessons of shell/lesson.h.
// Written by tools/lesson_courses.py; run it again rather than editing this file.
#pragma once
// Included by shell/lesson.h, after LessonStep and Lesson.

namespace melodee {

constexpr unsigned course_count = 9;

inline const Lesson& course_at(unsigned n) {
    using K = LessonKind;
    using B = SurfaceButton;
    constexpr auto b = [](B button) { return uint8_t(button); };
    constexpr auto w = [](B button) { return int8_t(button); };
    // Bienvenue: Les lecons, Le MPC et Perfect'OS, Premiers sons.
    static const LessonStep c0[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"TAP PAD 16", K::Pad, 15, -1, PageId::Count, 0x0000},
        {"PLAY FREELY", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0003},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
    };
    // La machine: Le tour des commandes, L'ecran et ses pages, Shift et annuler, Le Menu et la sortie.
    static const LessonStep c1[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PRESS B2", K::Button, b(B::TopMiddle), -1, PageId::Count, 0x0000},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"SHIFT + MINUS", K::Button, b(B::Minus), w(B::Shift), PageId::Count, 0x0000},
        {"SHIFT + PLUS", K::Button, b(B::Plus), w(B::Shift), PageId::Count, 0x0000},
        {"SHIFT + PAD 8", K::Pad, 7, w(B::Shift), PageId::Count, 0x0000},
        {"SHIFT + PAD 8", K::Pad, 7, w(B::Shift), PageId::Count, 0x0000},
        {"HOLD PAD BANK", K::Button, b(B::PadBank), -1, PageId::Count, 0x0000},
        {"OPEN THE MENU", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0xe001},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Count, 0x0000},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
    };
    // Jouer: Les pads, Les banques, Changer de kit, 16 Levels, Hauteur et volume.
    static const LessonStep c2[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"PLAY ALL PADS", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0002},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"HOLD SAMPLE", K::Button, b(B::Sample), -1, PageId::Count, 0x0000},
        {"PRESS PAD BANK", K::Button, b(B::PadBank), -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"SHIFT + PAD BANK", K::Button, b(B::PadBank), w(B::Shift), PageId::Count, 0x0000},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Samples, 0x0000},
        {"B3 THEN B2", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"OPEN A FOLDER", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH ON A KIT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"LOAD WHOLE KIT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Count, 0x0000},
        {"PLAY NEW KIT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"PRESS 16 LEVELS", K::Button, b(B::SixteenLevels), -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"TRY TUNE", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PRESS 16 LEVELS", K::Button, b(B::SixteenLevels), -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0001},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
    };
    // Enregistrer: Tempo et métronome, Enregistrer en boucle, Recaler et swinguer, Poser les notes une par une.
    static const LessonStep c3[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"HOLD TAP TEMPO", K::Button, b(B::TapTempo), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Stage, 0x0000},
        {"CLICK ON", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SEQ + K1", K::Knob, 0, w(B::Seq), PageId::Count, 0x0000},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"COUNT-IN", K::Count, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"TAP PAD 3", K::Pad, 2, -1, PageId::Count, 0x0000},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"ERASE + PAD", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0004},
        {"SHIFT + PAD 10", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0200},
        {"SHIFT + PAD 14", K::Pad, 13, w(B::Shift), PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"COMPARE WITH B3", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"TURN K3", K::Knob, 2, -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"SHIFT + PAD 14", K::Pad, 13, w(B::Shift), PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
        {"SHIFT + SEQ", K::Button, b(B::Seq), w(B::Shift), PageId::Count, 0x0000},
        {"TAP PAD 5", K::Pad, 4, -1, PageId::Count, 0x0000},
        {"SHIFT + B1", K::Button, b(B::TopLeft), w(B::Shift), PageId::Count, 0x0000},
        {"TAP, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
    };
    // Construire: Une piste par famille, Couplet et refrain, Couper et isoler, Le charley qui se coupe.
    static const LessonStep c4[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"RECORD A BEAT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0003},
        {"PAD BANK + PAD 2", K::Pad, 1, w(B::PadBank), PageId::Count, 0x0000},
        {"CHOOSE DRUM", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"CHOOSE CARD", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"FIND A FOLDER", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SHIFT + PAD", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"RECORD PERCS", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PRESS SEQ", K::Button, b(B::Seq), -1, PageId::Scenes, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"SHIFT + B2", K::Button, b(B::TopMiddle), w(B::Shift), PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"PRESS MINUS", K::Button, b(B::Minus), -1, PageId::Count, 0x0000},
        {"COPY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0003},
        {"RECORD CHORUS", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0002},
        {"PRESS SEQ", K::Button, b(B::Seq), -1, PageId::Scenes, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"PAD FX + KNOB FX", K::Button, b(B::KnobFx), w(B::PadFx), PageId::Mixer, 0x0000},
        {"PRESS MUTE", K::Button, b(B::Mute), -1, PageId::Count, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"SHIFT + PAD 1", K::Pad, 0, w(B::Shift), PageId::Count, 0x0000},
        {"SHIFT + MUTE", K::Button, b(B::Mute), w(B::Shift), PageId::Count, 0x0000},
        {"PRESS MUTE", K::Button, b(B::Mute), -1, PageId::Count, 0x0000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Stage, 0x0000},
        {"TAP PAD 3", K::Pad, 2, -1, PageId::Count, 0x0000},
        {"PRESS B2", K::Button, b(B::TopMiddle), -1, PageId::Count, 0x0000},
        {"TURN K2", K::Knob, 1, -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
    };
    // Sampler: Charger un sample, Garder la bonne partie, Enregistrer ton son, Découper en tranches, Un nouveau rythme.
    static const LessonStep c5[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 13", K::Pad, 12, -1, PageId::Count, 0x0000},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Samples, 0x0000},
        {"BROWSE", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"FIND THE LOOP", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH TO LOAD", K::Push, 0, -1, PageId::Count, 0x0000},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x1000},
        {"TURN K2", K::Knob, 1, -1, PageId::Count, 0x0000},
        {"SAMPLE RECORD", K::Button, b(B::SampleRecord), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"TURN K2", K::Knob, 1, -1, PageId::Count, 0x0000},
        {"TAP PAD 14", K::Pad, 13, -1, PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Stage, 0x0000},
        {"TAP PAD 13", K::Pad, 12, -1, PageId::Count, 0x0000},
        {"PRESS CHOP", K::Button, b(B::Chop), -1, PageId::Chop, 0x0000},
        {"TURN K3", K::Knob, 2, -1, PageId::Count, 0x0000},
        {"SHIFT + K3", K::Knob, 2, w(B::Shift), PageId::Count, 0x0000},
        {"PLAY THE SLICES", K::State, uint8_t(LessonState::Slices), -1, PageId::Count, 0x0000},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"SEQ + PAD 2", K::Pad, 1, w(B::Seq), PageId::Count, 0x0000},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"COUNT-IN", K::Count, 0, -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
    };
    // Stems: Charger une boucle, Séparer la boucle, Couper et isoler, Figer un pad, Rééchantillonner.
    static const LessonStep c6[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"TAP PAD 13", K::Pad, 12, -1, PageId::Count, 0x0000},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Samples, 0x0000},
        {"FIND THE LOOP", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH TO LOAD", K::Push, 0, -1, PageId::Count, 0x0000},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Count, 0x0000},
        {"SHIFT + B3", K::Button, b(B::TopRight), w(B::Shift), PageId::Stems, 0x0000},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count, 0x0000},
        {"SEPARATING", K::State, uint8_t(LessonState::Stems), -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"ALL 4, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PRESS MUTE", K::Button, b(B::Mute), -1, PageId::Count, 0x0000},
        {"MUTE, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"EXIT, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"SHIFT + KNOB FX", K::Button, b(B::KnobFx), w(B::Shift), PageId::Rack, 0x0000},
        {"B3 TO PAD CHAIN", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK DIRT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK DRIVE", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"TURN K1", K::Knob, 0, -1, PageId::Count, 0x0000},
        {"SHIFT + B1", K::Button, b(B::TopLeft), w(B::Shift), PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0400},
    };
    // Mixer: Un rythme à mixer, Volume et panoramique, Partager une réverb, Effet et master, Effets en direct.
    static const LessonStep c7[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"COUNT-IN", K::Count, 0, -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0007},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PAD FX + KNOB FX", K::Button, b(B::KnobFx), w(B::PadFx), PageId::Mixer, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"FADER, PLUS", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SHIFT + K1", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PRESS PAD BANK", K::Button, b(B::PadBank), -1, PageId::Count, 0x0000},
        {"TAP PAD 9", K::Pad, 8, -1, PageId::Count, 0x0000},
        {"B1, PLUS, PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK SPACE", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK REVERB", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SEND A, PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0001},
        {"B1, PLUS, PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK DIRT", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PICK DRIVE", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"MUTE, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"MASTER COMP", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x8000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Stage, 0x0000},
        {"PRESS KNOB FX", K::Button, b(B::KnobFx), -1, PageId::Count, 0x0000},
        {"PICK, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PAD FX, PUNCH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
    };
    // Faire un morceau: Jouer en direct, La page Song, Enregistrer, exporter, Sur l'ordinateur.
    static const LessonStep c8[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count, 0x0000},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"COUNT-IN", K::Count, 0, -1, PageId::Count, 0x0000},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0007},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count, 0x0000},
        {"PRESS SEQ", K::Button, b(B::Seq), -1, PageId::Scenes, 0x0000},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count, 0x0000},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
        {"SHIFT + PAD 12", K::Pad, 11, w(B::Shift), PageId::Count, 0x0000},
        {"SHIFT + B1", K::Button, b(B::TopLeft), w(B::Shift), PageId::Count, 0x0000},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count, 0x0000},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count, 0x0000},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count, 0x0000},
        {"EDIT, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count, 0x0000},
        {"SHIFT + PAD 16", K::Pad, 15, w(B::Shift), PageId::Count, 0x0000},
        {"PRESS SAMPLE", K::Button, b(B::Sample), -1, PageId::Stage, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO GO ON", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Talk), -1, PageId::Count, 0x0000},
    };
    static const Lesson courses[course_count] {
        {"Welcome", 5, c0, uint8_t(sizeof(c0) / sizeof(c0[0]))},
        {"The Machine", 12, c1, uint8_t(sizeof(c1) / sizeof(c1[0]))},
        {"Playing", 12, c2, uint8_t(sizeof(c2) / sizeof(c2[0]))},
        {"Record", 12, c3, uint8_t(sizeof(c3) / sizeof(c3[0]))},
        {"Build", 14, c4, uint8_t(sizeof(c4) / sizeof(c4[0]))},
        {"Sample", 15, c5, uint8_t(sizeof(c5) / sizeof(c5[0]))},
        {"Stems", 15, c6, uint8_t(sizeof(c6) / sizeof(c6[0]))},
        {"Mixer", 15, c7, uint8_t(sizeof(c7) / sizeof(c7[0]))},
        {"Make a song", 15, c8, uint8_t(sizeof(c8) / sizeof(c8[0]))},
    };
    return courses[n % course_count];
}

// A course's title on LEARN in the lessons' language (Settings::language), UTF-8.
inline const char* course_title(unsigned n, unsigned language) {
    static const char* const titles[13][course_count] {
        {"Welcome", "The Machine", "Playing", "Record", "Build", "Sample", "Stems", "Mixer", "Make a song"},
        {"Bienvenue", "La machine", "Jouer", "Enregistrer", "Construire", "Sampler", "Stems", "Mixer", "Faire un morceau"},
        {"Willkommen", "Der Sampler", "Spielen", "Aufnehmen", "Aufbauen", "Sampeln", "Stems", "Mixer", "Song bauen"},
        {"Benvenuto", "La macchina", "Suonare", "Registrare", "Costruire", "Campionare", "Stems", "Mixer", "Fare un brano"},
        {"Bienvenida", "El sampler", "Tocar", "Grabar", "Construir", "Samplear", "Stems", "Mezclar", "Hacer un tema"},
        {"Witaj", "Poznaj sampler", "Granie", "Nagrywanie", "Budowanie", "Samplowanie", "Stemy", "Miksowanie", "Zr\xc3" "\xb3" "b utw\xc3" "\xb3" "r"},
        {"\xe6" "\xac" "\xa2" "\xe8" "\xbf" "\x8e" "", "\xe8" "\xae" "\xa4" "\xe8" "\xaf" "\x86" "\xe6" "\x9c" "\xba" "\xe5" "\x99" "\xa8" "", "\xe6" "\xbc" "\x94" "\xe5" "\xa5" "\x8f" "", "\xe5" "\xbd" "\x95" "\xe5" "\x88" "\xb6" "", "\xe6" "\x90" "\xad" "\xe5" "\xbb" "\xba" "", "\xe9" "\x87" "\x87" "\xe6" "\xa0" "\xb7" "", "\xe5" "\x88" "\x86" "\xe8" "\xbd" "\xa8" "", "\xe6" "\xb7" "\xb7" "\xe9" "\x9f" "\xb3" "", "\xe5" "\x81" "\x9a" "\xe4" "\xb8" "\x80" "\xe9" "\xa6" "\x96" "\xe6" "\xad" "\x8c" ""},
        {"\xe3" "\x82" "\x88" "\xe3" "\x81" "\x86" "\xe3" "\x81" "\x93" "\xe3" "\x81" "\x9d" "", "\xe6" "\x9c" "\xac" "\xe4" "\xbd" "\x93" "\xe3" "\x82" "\x92" "\xe7" "\x9f" "\xa5" "\xe3" "\x82" "\x8d" "\xe3" "\x81" "\x86" "", "\xe6" "\xbc" "\x94" "\xe5" "\xa5" "\x8f" "\xe3" "\x81" "\x97" "\xe3" "\x82" "\x88" "\xe3" "\x81" "\x86" "", "\xe3" "\x83" "\x93" "\xe3" "\x83" "\xbc" "\xe3" "\x83" "\x88" "\xe3" "\x82" "\x92" "\xe9" "\x8c" "\xb2" "\xe9" "\x9f" "\xb3" "", "\xe3" "\x83" "\x93" "\xe3" "\x83" "\xbc" "\xe3" "\x83" "\x88" "\xe3" "\x82" "\x92" "\xe5" "\xb1" "\x95" "\xe9" "\x96" "\x8b" "", "\xe3" "\x82" "\xb5" "\xe3" "\x83" "\xb3" "\xe3" "\x83" "\x97" "\xe3" "\x83" "\xaa" "\xe3" "\x83" "\xb3" "\xe3" "\x82" "\xb0" "", "\xe3" "\x82" "\xb9" "\xe3" "\x83" "\x86" "\xe3" "\x83" "\xa0" "\xe5" "\x88" "\x86" "\xe9" "\x9b" "\xa2" "", "\xe3" "\x83" "\x9f" "\xe3" "\x83" "\x83" "\xe3" "\x82" "\xaf" "\xe3" "\x82" "\xb9" "", "\xe6" "\x9b" "\xb2" "\xe3" "\x82" "\x92" "\xe4" "\xbd" "\x9c" "\xe3" "\x82" "\x8d" "\xe3" "\x81" "\x86" ""},
        {"\xed" "\x99" "\x98" "\xec" "\x98" "\x81" "\xed" "\x95" "\xb4" "\xec" "\x9a" "\x94" "", "\xea" "\xb8" "\xb0" "\xea" "\xb8" "\xb0" " \xeb" "\x91" "\x98" "\xeb" "\x9f" "\xac" "\xeb" "\xb3" "\xb4" "\xea" "\xb8" "\xb0" "", "\xec" "\x97" "\xb0" "\xec" "\xa3" "\xbc" "\xed" "\x95" "\x98" "\xea" "\xb8" "\xb0" "", "\xeb" "\x85" "\xb9" "\xec" "\x9d" "\x8c" "\xed" "\x95" "\x98" "\xea" "\xb8" "\xb0" "", "\xea" "\xb5" "\xac" "\xec" "\x84" "\xb1" "\xed" "\x95" "\x98" "\xea" "\xb8" "\xb0" "", "\xec" "\x83" "\x98" "\xed" "\x94" "\x8c" "\xeb" "\xa7" "\x81" "", "\xec" "\x8a" "\xa4" "\xed" "\x85" "\x9c" "", "\xeb" "\xaf" "\xb9" "\xec" "\x8b" "\xb1" "", "\xea" "\xb3" "\xa1" " \xec" "\x99" "\x84" "\xec" "\x84" "\xb1" "\xed" "\x95" "\x98" "\xea" "\xb8" "\xb0" ""},
        {"Welkom", "De machine", "Spelen", "Opnemen", "Bouwen", "Samplen", "Stems", "Mixer", "Een nummer maken"},
        {"\xd0" "\x94" "\xd0" "\xbe" "\xd0" "\xb1" "\xd1" "\x80" "\xd0" "\xbe" " \xd0" "\xbf" "\xd0" "\xbe" "\xd0" "\xb6" "\xd0" "\xb0" "\xd0" "\xbb" "\xd0" "\xbe" "\xd0" "\xb2" "\xd0" "\xb0" "\xd1" "\x82" "\xd1" "\x8c" "", "\xd0" "\x9c" "\xd0" "\xb0" "\xd1" "\x88" "\xd0" "\xb8" "\xd0" "\xbd" "\xd0" "\xb0" "", "\xd0" "\x98" "\xd0" "\xb3" "\xd1" "\x80" "\xd0" "\xb0" "", "\xd0" "\x97" "\xd0" "\xb0" "\xd0" "\xbf" "\xd0" "\xb8" "\xd1" "\x81" "\xd1" "\x8c" "", "\xd0" "\xa1" "\xd0" "\xb1" "\xd0" "\xbe" "\xd1" "\x80" "\xd0" "\xba" "\xd0" "\xb0" "", "\xd0" "\xa1" "\xd1" "\x8d" "\xd0" "\xbc" "\xd0" "\xbf" "\xd0" "\xbb" "\xd1" "\x8b" "", "\xd0" "\xa1" "\xd1" "\x82" "\xd0" "\xb5" "\xd0" "\xbc" "\xd1" "\x8b" "", "\xd0" "\x9c" "\xd0" "\xb8" "\xd0" "\xba" "\xd1" "\x88" "\xd0" "\xb5" "\xd1" "\x80" "", "\xd0" "\x94" "\xd0" "\xb5" "\xd0" "\xbb" "\xd0" "\xb0" "\xd0" "\xb5" "\xd0" "\xbc" " \xd1" "\x82" "\xd1" "\x80" "\xd0" "\xb5" "\xd0" "\xba" ""},
        {"\xd0" "\x92" "\xd1" "\x96" "\xd1" "\x82" "\xd0" "\xb0" "\xd1" "\x94" "\xd0" "\xbc" "\xd0" "\xbe" "", "\xd0" "\x9c" "\xd0" "\xb0" "\xd1" "\x88" "\xd0" "\xb8" "\xd0" "\xbd" "\xd0" "\xb0" "", "\xd0" "\x93" "\xd1" "\x80" "\xd0" "\xb0" "", "\xd0" "\x97" "\xd0" "\xb0" "\xd0" "\xbf" "\xd0" "\xb8" "\xd1" "\x81" "", "\xd0" "\x97" "\xd0" "\xb1" "\xd0" "\xb8" "\xd1" "\x80" "\xd0" "\xb0" "\xd0" "\xbd" "\xd0" "\xbd" "\xd1" "\x8f" "", "\xd0" "\xa1" "\xd0" "\xb5" "\xd0" "\xbc" "\xd0" "\xbf" "\xd0" "\xbb" "\xd0" "\xb8" "", "\xd0" "\xa1" "\xd1" "\x82" "\xd0" "\xb5" "\xd0" "\xbc" "\xd0" "\xb8" "", "\xd0" "\x9c" "\xd1" "\x96" "\xd0" "\xba" "\xd1" "\x88" "\xd0" "\xb5" "\xd1" "\x80" "", "\xd0" "\xa1" "\xd1" "\x82" "\xd0" "\xb2" "\xd0" "\xbe" "\xd1" "\x80" "\xd0" "\xb5" "\xd0" "\xbd" "\xd0" "\xbd" "\xd1" "\x8f" " \xd1" "\x82" "\xd1" "\x80" "\xd0" "\xb5" "\xd0" "\xba" "\xd1" "\x83" ""},
        {"Bem-vindo", "A MPC", "Tocar", "Gravar", "Construir", "Sample", "Stems", "Mixer", "Fazer uma m\xc3" "\xba" "sica"},
    };
    return titles[language % 13][n % course_count];
}

// The folder of the course's voice: autorun/perfectos/lessons/<en|fr>/<this>/<step>.wav.
inline const char* course_id(unsigned n) {
    static const char* const ids[course_count] {"00-bienvenue", "01-la-machine", "02-jouer", "03-enregistrer", "04-construire", "05-sampler", "06-stems", "07-mixer", "08-morceau"};
    return ids[n % course_count];
}

} // namespace melodee
