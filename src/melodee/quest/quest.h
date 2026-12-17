// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
#pragma once
#include "runtime/app.h"
#include "surface/leds.h"
#include "surface/midi.h"
#include <juce_graphics/juce_graphics.h>
#include <array>
#include <atomic>
#include <cstdint>
#include <functional>
#include <mutex>
#include <string>
#include <thread>
#include <vector>

namespace mq { class Engine; }

// MPC Quest (mattaereal, MIT; tools/quest.py fetches its core) as a full-screen mode, LEARN's last card. While it is
// open it has the screen, the pads, the keys, K1-K3, the fader, the lights and the jacks; the project stays loaded
// behind it, stopped, and nothing of it is touched (MelodeeApp routes each hook here first).
//
// The game's engine is not thread-safe, so one thread owns it: it makes it, reads the cartridges and the progress,
// takes the controls from a queue, ticks it, draws it, saves, and frees it. Only its audio engine is also read by the
// audio thread, through the lock-free trigger queue it has for that.
namespace melodee {

class QuestMode {
public:
    // Where its files are. Empty: none (the game then plays its built-in lessons, or keeps no progress).
    struct Places {
        std::string cartridges; // the release's quest/cartridges
        std::string own;        // the card's PerfectOS folder: Quest/progress.json, and exports into Samples/Quest
        unsigned language = 0;  // the lessons': language_codes' order (shell/settings.h)
    };
    QuestMode();
    ~QuestMode();

    // MIDI thread. `places` is asked on the mode's own thread.
    void start(std::function<Places()> places);
    // MIDI thread: an event for the game. True: taken, the shell must not see it. A knob or the fader comes back as a
    // position (syncing), so the shell knows where it stands and changes nothing.
    bool surface(SurfaceEvent& event);
    void lights(SurfaceLights& lights) const; // MIDI thread, after the shell's own

    // Any thread.
    bool open() const { return state.load(std::memory_order_acquire) != State::Closed; }
    bool ready() const { return state.load(std::memory_order_acquire) == State::Playing; }
    void leave() { leaving.store(true); }

    // Audio thread: the game in place of `out` (interleaved stereo S32) at the device's rate. False: not open, `out` as it was.
    bool render(int32_t* out, unsigned frames, unsigned rate, float gain);

    // Screen thread: the game over the whole screen. False: not open, nothing drawn.
    bool draw(juce::Graphics& g);

private:
    enum class State : uint8_t { Closed, Loading, Playing, Leaving };
    struct Input { uint8_t kind = 0, index = 0, value = 0; int8_t delta = 0; }; // kind: 0 button, 1 pad, 2 pressure, 3 pot, 4 wheel
    void run(std::function<Places()> places);
    void take_inputs(mq::Engine& engine);
    void publish(mq::Engine& engine);
    void switch_cartridge(mq::Engine& engine, const std::string& folder, unsigned language);
    void read_sounds(mq::Engine& engine, const std::string& folder);
    void export_sounds(mq::Engine& engine, const std::string& own);
    void save(mq::Engine& engine, const std::string& own, bool last);

    std::thread worker;
    std::atomic<State> state {State::Closed};
    std::atomic<bool> leaving {false};
    MidiQueue<256, Input> inputs;

    // MIDI thread: what went down here, so that its release comes here too, or goes nowhere once the mode has closed.
    std::array<bool, size_t(SurfaceButton::Count)> keys_down {};
    std::array<bool, 16> pads_down {};

    // Worker to MIDI thread.
    std::array<std::atomic<uint32_t>, 16> pad_lights {};
    std::array<std::atomic<uint8_t>, size_t(SurfaceButton::Count)> key_lights {};

    // Worker to screen thread.
    std::mutex frame_lock;
    std::vector<uint32_t> frame; // 320 x 240, 0xffRRGGBB; empty: none yet

    // The audio thread says when it is in the engine, so that the worker frees it after.
    std::atomic<mq::Engine*> sounding {nullptr};
    std::atomic<bool> audio_inside {false}, fade_out {false};
    float level = 0; // audio thread: eases in and out, so that neither clicks
    std::array<float, 64 * 2> piece {}; // audio thread: the game's 44.1 kHz, read at the device's rate
    unsigned piece_at = 64;
    float step_at = 0, last_l = 0, last_r = 0, next_l = 0, next_r = 0;
};

// Where the release's cartridges are: $PERFECTOS_QUEST, else quest/cartridges in the card folder the app came from.
std::string quest_cartridges();

} // namespace melodee
