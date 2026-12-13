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

// A slide carries the same sound, midi, hand, accent and step as its on: a note may start again from it.
struct NoteEvent {
    enum class Kind : uint8_t { Off, On, Slide, Pressure }; // at one frame in this order
    Kind kind = Kind::On;
    bool sound = true, midi = true, hand = false, glide = false;
    int32_t at = 0;          // frames from the window's first
    uint32_t id = 0;         // of the note: an off, slide or pressure carries its on's
    int16_t key = 0, from = -1; // from: a slide's old key
    int32_t tail = 0;        // a slide: the old key goes on by MIDI that many frames over the new one
    uint8_t velocity = 100;  // On, Slide; Pressure: its value
    float accent = -1;       // as engine_note_on()'s
    StepSound step;
    uint32_t place = 0;      // a clip note's draw: its tick, key, pass and track mixed (step_hash()); 0 by hand. ECHO gives each repeat its own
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
    // A kind, bypass or plug-in changed: restart(). Two slots of one kind that change places look like new values here:
    // whoever moves slots calls restart().
    void set(const NoteFxChain& chain);
    void set_value(unsigned slot, unsigned param, int value); // from the next note
    void restart() { silent = true; }                   // ends what sounds, drops what the effects hold back, on the next run's frame 0
    void silence() { silent = drop = true; }            // and the notes kept for a later window (a MIDI track's clip, read ahead)
    // The windows start `by` frames earlier from the next one on: what waits keeps its time. Notes by hand are timed
    // from the block, not from the window's time, and stay where they are.
    void shift(int32_t by);
    // From frame `from` of the next window on, a clip's notes (NoteEvent::place) make no sound, the repeats that wait
    // too, and go out by MIDI alone: the track's print has them. never: they sound.
    static constexpr int32_t never = INT32_MAX;
    void silence_clip(int32_t from) { clip_silent = from; }
    // The chain goes: what it plays ends, and the notes kept for later windows come out now, at their frames, past the
    // effects. silence() and a run after it, so that the chain forgets them.
    void leave(NoteList& list, const NoteContext& context);
    bool restarting() const { return silent; }
    bool active() const { return fx.active(); }
    const NoteFxChain& chain() const { return fx; }     // as set
    bool waiting() const { return sounding || held.size() || waits.count; } // notes still to come or to end
    // In place: the list becomes what plays, in the order it plays. At one frame a key's off may follow its on there
    // (two notes that came to one key), so it is not to be sorted again. Events at `frames` or later are kept here
    // for the next run.
    void run(NoteList& list, unsigned frames, const NoteContext& context);
    uint32_t next_id() { if (!++last_id) ++last_id; return last_id; } // never 0
private:
    // The notes a slot has started: for each that came in, what it plays. One that plays nothing is not in it.
    struct Started {
        uint32_t source, id;
        int16_t key;
        bool ended = false; // arrived: its off found no room in `held`
        int32_t delay = 0;  // STRUM: how late it started, and how late it ends
    };
    struct Table {
        static constexpr unsigned room = 256;
        std::array<Started, room> notes {};
        unsigned count = 0;
        Started* find(uint32_t source);
        void remove(Started* note) { *note = notes[--count]; }
    };
    struct Sounding { bool on = false; NoteEvent note; }; // the note as it started, on the key it has now

    // An event that goes on later, from `slot`. A repeat of ECHO's has the rest: its on makes its off and the next repeat.
    struct Waiting {
        NoteEvent event;
        uint8_t slot = 0, left = 0, decay = 0; // left: repeats after this one
        int8_t pitch = 0;
        bool more = false;                     // a repeat's off: one more waits, and its off takes this one's place
        int32_t step = 0, length = 0;          // frames; step 0: not a repeat
        uint8_t number = 1;                    // of the repeat, from 1
        uint32_t place = 0;                    // its source's
        uint32_t source = 0;                   // the first repeat: of this note, whose end may still make it shorter
    };
    struct Waits { // in time order, as a NoteList; only the numbers in `order` move
        static constexpr unsigned room = 256;
        std::array<Waiting, room> notes {};
        std::array<uint8_t, room> order {}; // the first `count` are in use, the rest free
        unsigned count = 0;
        Waits();
        Waiting& operator[](unsigned n) { return notes[order[n]]; }
        void push(const Waiting& waiting);
        Waiting pop(); // the first
    };
    struct Chord { // STRUM's, notes that came within 30 ms
        bool open = false, down = false, next_down = false; // next_down: Alternate's
        int32_t first = 0;  // its first note's frame from the window's first
        unsigned count = 0; // notes so far
    };
    struct Gathered { NoteEvent event; uint8_t slot = 0; };

    bool arrives(const NoteEvent& event); // the chain's start; false: of a note it does not know, or no longer
    void enter(NoteEvent event, unsigned slot, NoteList& out, const NoteContext& context); // through the slots from `slot` on
    bool pass(unsigned slot, NoteEvent& event, const NoteContext& context);                // false: left out
    bool strum(unsigned slot, NoteEvent& event);
    void strum_chord(unsigned slot, NoteList& out, const NoteContext& context); // the ons gathered on one frame
    void echo(unsigned slot, const NoteEvent& event, const NoteContext& context);
    Waiting next_waiting(); // takes the first out
    bool fits() const { return waits.count + owed + 2 <= Waits::room; } // an on and its off
    bool change(unsigned slot, NoteEvent& event, const NoteContext& context);              // a note's key and velocity; false: not played
    void finish(const NoteEvent& event, NoteList& out);
    // Ends the sound and the MIDI that play on a key, or one of them, whoever's they are.
    void end_key(unsigned key, bool sound, bool midi, int32_t at, NoteList& out);
    bool splits(unsigned key, bool sound, bool midi) const; // that leaves a note there its other half

    NoteFxChain fx;
    // The notes that came in and whose off has not, playing or not (left out, its key taken, silenced): a slide of one
    // that does not play starts it again, so a tied line goes on. Key silenced_key: not heard of since a silence(),
    // the first to go when the table is full (a Stop may send no offs).
    static constexpr int16_t silenced_key = -1;
    Table arrived;
    std::array<Table, note_fx_slots> tables {};
    // The chain's end: whose each key's sound is [0], and whose its MIDI [1]. Mostly one note's; a note of a frozen
    // track's clip goes out by MIDI alone and leaves the sound of one by hand on its key as it is.
    std::array<std::array<Sounding, 128>, 2> keys {};
    unsigned sounding = 0;             // how many notes have either
    NoteList held;                     // events past the window; during run(), all of them
    Waits waits;
    unsigned owed = 0; // places in it kept for the offs of ons that wait, or that STRUM started late
    std::array<Chord, note_fx_slots> chords {};
    std::array<Gathered, 256> gathered {}; // ons at one frame on their way into a STRUM: it needs them all for its order
    unsigned gathered_count = 0;
    bool silent = false, drop = false;
    int32_t clip_silent = never;
    uint32_t last_id = 0, draws = 0;   // draws: RANDOM's notes by hand so far
};

} // namespace melodee
