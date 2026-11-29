// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS's courses (courses/fr/*.json) as lessons of shell/lesson.h.
// Written by tools/lesson_courses.py; run it again rather than editing this file.
#pragma once
// Included by shell/lesson.h, after LessonStep and Lesson.

namespace melodee {

constexpr unsigned course_count = 2;

inline const Lesson& course_at(unsigned n) {
    using K = LessonKind;
    using B = SurfaceButton;
    constexpr auto b = [](B button) { return uint8_t(button); };
    constexpr auto w = [](B button) { return int8_t(button); };
    // Premier beat: Jouer les pads, Enregistrer un rythme, Recaler sur le tempo, Le charley qui se coupe, Sauvegarder.
    static const LessonStep c0[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count},
        {"TAP PAD 3", K::Pad, 2, -1, PageId::Count},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count},
        {"COUNT-IN", K::Count, 0, -1, PageId::Count},
        {"TAP PAD 1", K::Pad, 0, -1, PageId::Count},
        {"TAP PAD 2", K::Pad, 1, -1, PageId::Count},
        {"PRESS SEQ RECORD", K::Button, b(B::SeqRecord), -1, PageId::Count},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count},
        {"SHIFT + PAD 10", K::Pad, 9, w(B::Shift), PageId::Count},
        {"PRESS PLAY", K::Button, b(B::Play), -1, PageId::Count},
        {"PRESS STOP", K::Button, b(B::Stop), -1, PageId::Count},
        {"TAP PAD 3", K::Pad, 2, -1, PageId::Count},
        {"PRESS B2", K::Button, b(B::TopMiddle), -1, PageId::Count},
        {"TURN K2", K::Knob, 1, -1, PageId::Count},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Free), -1, PageId::Count},
    };
    // Premiers samples: Charger un sample, Garder la bonne partie, Découper en tranches, Séparer en stems, Couper et isoler, Figer le résultat.
    static const LessonStep c1[] {
        {"LOADING KIT", K::Wait, 0, -1, PageId::Count},
        {"TAP PAD 13", K::Pad, 12, -1, PageId::Count},
        {"SAMPLE SELECT", K::Button, b(B::SampleSelect), -1, PageId::Samples},
        {"TURN THE WHEEL", K::Wheel, 0, -1, PageId::Count},
        {"PUSH TO LOAD", K::Push, 0, -1, PageId::Count},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Trim},
        {"TURN K1", K::Knob, 0, -1, PageId::Count},
        {"TURN K2", K::Knob, 1, -1, PageId::Count},
        {"PRESS CHOP", K::Button, b(B::Chop), -1, PageId::Chop},
        {"TURN K3", K::Knob, 2, -1, PageId::Count},
        {"SHIFT + K3", K::Knob, 2, w(B::Shift), PageId::Count},
        {"PLAY THE SLICES", K::State, uint8_t(LessonState::Slices), -1, PageId::Count},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count},
        {"TAP PAD 13", K::Pad, 12, -1, PageId::Count},
        {"PRESS B1", K::Button, b(B::TopLeft), -1, PageId::Trim},
        {"SHIFT + B3", K::Button, b(B::TopRight), w(B::Shift), PageId::Stems},
        {"PRESS B3", K::Button, b(B::TopRight), -1, PageId::Count},
        {"SEPARATING", K::State, uint8_t(LessonState::Stems), -1, PageId::Count},
        {"PLAY, THEN PUSH", K::State, uint8_t(LessonState::Free), -1, PageId::Count},
        {"PRESS MUTE", K::Button, b(B::Mute), -1, PageId::Count},
        {"SHIFT + PAD", K::Pad, 13, w(B::Shift), PageId::Count},
        {"PUSH TO FINISH", K::State, uint8_t(LessonState::Free), -1, PageId::Count},
    };
    static const Lesson courses[course_count] {
        {"Premier beat", 10, c0, uint8_t(sizeof(c0) / sizeof(c0[0]))},
        {"Premiers samples", 20, c1, uint8_t(sizeof(c1) / sizeof(c1[0]))},
    };
    return courses[n % course_count];
}

// The folder of the course's voice: autorun/perfectos/lessons/<this>/<step>.wav.
inline const char* course_id(unsigned n) {
    static const char* const ids[course_count] {"premier-beat", "premiers-samples"};
    return ids[n % course_count];
}

} // namespace melodee
