// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#pragma once
#include "melodee/model/note_fx.h"
#include <array>
#include <cstdint>

// A track's MIDI FX as they play: a list of the notes of one window, changed in place by the chain (model/note_fx.h).
// It knows nothing of EngineHost. Audio thread only; no allocation.
namespace melodee {

// A sequenced note's own sound (step SOUND and PLAY): the sample slot it plays in place of its pad's (-1 the pad's),
// the way it plays (StepPlay: Forward or Reverse, Random already turned into one of them) and the slice a SLICE RND
// takes (a draw, modulo the chop's slices).
struct StepSound { int32_t sample = -1; uint8_t play = 0; uint16_t pick = 0; bool own() const { return sample < 0 && !play; } };

struct NoteEvent {
    enum class Kind : uint8_t { Off, On, Slide, Pressure }; // at one frame in this order
    Kind kind = Kind::On;
    bool sound = true, midi = true, hand = false, glide = false;
    int32_t at = 0;          // frames from the window's first
    uint32_t id = 0;         // of the note: an off, slide or pressure carries its on's
    int16_t key = 0, from = -1; // from: a slide's old key
    uint8_t velocity = 100;  // On, Slide; Pressure: its value
    float accent = -1;       // as engine_note_on()'s
    StepSound step;
    uint32_t place = 0;      // a clip note's draw: its tick, key, pass and track mixed (step_hash()); 0 by hand
};

class NoteList {
public:
    static constexpr unsigned room = 1024;
    // False when full: the event is left out. An off still goes in then, in place of the last event that is not one:
    // a note that never starts is better than one that never ends.
    bool push(const NoteEvent& event);
    void sort(); // stable: at, then kind
    void clear() { count = 0; }
    NoteEvent* begin() { return events.data(); }
    NoteEvent* end() { return events.data() + count; }
    unsigned size() const { return count; }
private:
    std::array<NoteEvent, room> events {};
    unsigned count = 0;
};

struct NoteContext { double tick_frames, frame_rate; uint8_t root, scale; bool drums; unsigned track; };

class NoteChain {
public:
    void set(const NoteFxChain& chain);                 // a kind, order or bypass changed: silence() on the next run
    void set_value(unsigned slot, unsigned param, int value); // from the next note
    void silence() { silent = true; }                   // ends what sounds, drops what waits, on the next run's frame 0
    bool active() const { return fx.active(); }
    bool waiting() const { return sounding || held.size(); } // notes still to come or to end
    // In place: the list becomes what plays, in the order it plays. At one frame a key's off may follow its on there
    // (two notes that came to one key), so it is not to be sorted again. Events at `frames` or later are kept here
    // for the next run.
    void run(NoteList& list, unsigned frames, const NoteContext& context);
    uint32_t next_id() { if (!++last_id) ++last_id; return last_id; } // never 0
private:
    // The notes a slot has started: for each that came in, what it plays. One that plays nothing is not in it.
    struct Started { uint32_t source, id; int16_t key; };
    struct Table {
        static constexpr unsigned room = 256;
        std::array<Started, room> notes {};
        unsigned count = 0;
        Started* find(uint32_t source);
        void remove(Started* note) { *note = notes[--count]; }
    };
    struct Sounding { bool on = false; NoteEvent note; }; // the note as it started, on the key it has now

    bool arrives(const NoteEvent& event); // the chain's start; false: of a note it does not know, or no longer
    void enter(NoteEvent event, unsigned slot, NoteList& out, const NoteContext& context); // through the slots from `slot` on
    bool pass(unsigned slot, NoteEvent& event, const NoteContext& context);                // false: left out
    bool change(unsigned slot, NoteEvent& event, const NoteContext& context);              // a note's key and velocity; false: not played
    void finish(const NoteEvent& event, NoteList& out);
    void end_key(unsigned key, int32_t at, NoteList& out);

    NoteFxChain fx;
    // The notes that came in and whose off has not, playing or not (left out, its key taken, silenced): a slide of one
    // that does not play starts it again, so a tied line goes on. Key silenced_key: not heard of since a silence(),
    // the first to go when the table is full (a Stop may send no offs).
    static constexpr int16_t silenced_key = -1;
    Table arrived;
    std::array<Table, note_fx_slots> tables {};
    std::array<Sounding, 128> keys {}; // the chain's end: what sounds on each key
    unsigned sounding = 0;             // how many of them do
    NoteList held;                     // events past the window; during run(), all of them
    bool silent = false;
    uint32_t last_id = 0, draws = 0;   // draws: RANDOM's notes by hand so far
};

} // namespace melodee
