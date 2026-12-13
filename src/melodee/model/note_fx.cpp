// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#include "melodee/model/note_fx.h"
#include "melodee/engine/effect_info.h"
#include "melodee/model/limits.h"
#include "melodee/model/project.h"
#include "melodee/model/scales.h"
#include <algorithm>
#include <type_traits>

namespace melodee {
namespace {

constexpr NoteFxParam none {nullptr, 0, 0, 0};

constexpr int16_t scale_count = int16_t(std::tuple_size_v<std::decay_t<decltype(scales())>>);

// Built by the compiler: the audio thread reads it (NoteChain::set()).
constexpr std::array<NoteFxInfo, unsigned(NoteFxKind::Count)> table {{
    {"", {none, none, none, none, none, none}},
    {"STRUM", {{{"TIME", 0, 120, 18}, {"DIR", 0, 2, 0}, {"TILT", -100, 100, 0}, none, none, none}}},
    {"ECHO", {{{"TIME", 1, 13, 6}, {"REPEATS", 1, 8, 3}, {"DECAY", 0, 100, 30}, {"PITCH", -12, 12, 0}, {"GATE", 10, 100, 80}, none}}},
    {"SCALE", {{{"FIT", 0, 3, 0}, {"KEY", 0, 12, 0}, {"SCALE", 0, scale_count, 0}, {"TRANSPOSE", -24, 24, 0}, none, none}}},
    {"RANDOM", {{{"VELOCITY", 0, 100, 20}, {"CHANCE", 0, 100, 100}, {"OCTAVE", 0, 100, 0}, {"RANGE", 1, 3, 1}, none, none}}},
    {"PLUG-IN", {none, none, none, none, none, none}}, // its entry in params[0], not a value to edit
}};

std::string signed_text(int value) { return (value > 0 ? "+" : "") + std::to_string(value); }

} // namespace

const NoteFxInfo& note_fx_info(NoteFxKind kind) {
    return table[std::min<unsigned>(unsigned(kind), unsigned(NoteFxKind::Count) - 1)];
}

std::string note_fx_value(NoteFxKind kind, unsigned param, int value) {
    static const char* const directions[] {"Up", "Down", "Alternate"};
    static const char* const fits[] {"Nearest", "Up", "Down", "Drop"};
    switch (kind) {
    case NoteFxKind::Strum:
        if (param == 0) return std::to_string(value) + " ms";
        if (param == 1) return directions[std::clamp(value, 0, 2)];
        if (param == 2) return std::to_string(value) + "%";
        break;
    case NoteFxKind::Echo:
        if (param == 0) return delay_sync_name(value);
        if (param == 1) return std::to_string(value);
        if (param == 2 || param == 4) return std::to_string(value) + "%";
        if (param == 3) return signed_text(value);
        break;
    case NoteFxKind::Scale:
        if (param == 0) return fits[std::clamp(value, 0, 3)];
        if (param == 1) return value <= 0 ? "Project" : note_letter(unsigned(value - 1));
        if (param == 2) return value <= 0 ? "Project" : scales()[unsigned(value - 1) % scales().size()].name;
        if (param == 3) return signed_text(value);
        break;
    case NoteFxKind::Random:
        if (param <= 2) return std::to_string(value) + "%";
        if (param == 3) return std::to_string(value);
        break;
    default: break;
    }
    return "";
}

NoteFxSlot new_note_fx(NoteFxKind kind) {
    NoteFxSlot slot;
    if (unsigned(kind) >= unsigned(NoteFxKind::Count)) return slot;
    slot.kind = kind;
    const auto& info = note_fx_info(kind);
    for (unsigned n = 0; n < slot.params.size(); ++n) slot.params[n] = info.params[n].initial;
    return slot;
}

void clamp_note_fx(NoteFxSlot& slot) {
    if (slot.kind == NoteFxKind::Plugin) {
        slot.params[0] = int16_t(std::clamp<int>(slot.params[0], 0, int(max_plugins) - 1));
        for (unsigned n = 1; n < slot.params.size(); ++n) slot.params[n] = 0;
        return;
    }
    const auto& info = note_fx_info(slot.kind);
    for (unsigned n = 0; n < slot.params.size(); ++n) {
        const auto& p = info.params[n];
        slot.params[n] = p.label ? int16_t(std::clamp<int>(slot.params[n], p.low, p.high)) : int16_t(0);
    }
}

bool note_fx_takes(EngineKind engine) {
    return engine == EngineKind::Plugin || engine == EngineKind::Keygroup || engine == EngineKind::Midi;
}

} // namespace melodee
