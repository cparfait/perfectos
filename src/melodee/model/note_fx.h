// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#pragma once
#include <array>
#include <cstdint>
#include <string>

// A track's MIDI FX: up to four effects that change or add the notes it plays, in order. They never change a clip.
// Kept in the project file's MIFX section (model/project_file.cpp).
namespace melodee {

enum class EngineKind : uint8_t; // model/project.h

constexpr unsigned note_fx_slots = 4;
// New kinds go on the end: project files keep the number.
enum class NoteFxKind : uint8_t { None, Strum, Echo, Scale, Random, Plugin, Count };

struct NoteFxSlot {
    NoteFxKind kind = NoteFxKind::None;
    bool bypass = false;
    std::array<int16_t, 6> params {}; // a Plugin slot keeps its entry of Project::plugins in params[0]
    bool used() const { return kind != NoteFxKind::None; }
};

struct NoteFxChain {
    std::array<NoteFxSlot, note_fx_slots> slots {};
    // The slots in use, counted to the first empty one.
    unsigned count() const {
        unsigned n = 0;
        while (n < note_fx_slots && slots[n].used()) ++n;
        return n;
    }
    // Whether it changes anything: one slot in use that is not bypassed.
    bool active() const {
        for (const auto& s : slots) if (s.used() && !s.bypass) return true;
        return false;
    }
};

struct NoteFxParam { const char* label; int16_t low, high, initial; }; // label null: the effect has none
struct NoteFxInfo { const char* name; std::array<NoteFxParam, 6> params; }; // 0-2 on K1-K3, 3-5 with Shift

const NoteFxInfo& note_fx_info(NoteFxKind kind);
// A value as the page shows it.
std::string note_fx_value(NoteFxKind kind, unsigned param, int value);
// A slot of that kind with its initial values.
NoteFxSlot new_note_fx(NoteFxKind kind);
// A slot as a file may have it: every value inside its range, a parameter the effect does not have 0.
void clamp_note_fx(NoteFxSlot& slot);
// The engines whose notes go through the chain (a kit and an audio track have none).
bool note_fx_takes(EngineKind engine);

} // namespace melodee
