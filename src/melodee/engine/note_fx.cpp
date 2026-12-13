// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#include "melodee/engine/note_fx.h"
#include "melodee/engine/effect_info.h"
#include "melodee/model/limits.h"
#include "melodee/model/scales.h"
#include "melodee/model/step_order.h"
#include <algorithm>
#include <cmath>
#include <limits>
#include <numeric>

namespace melodee {
namespace {

using Kind = NoteEvent::Kind;

bool before(const NoteEvent& a, const NoteEvent& b) { return a.at != b.at ? a.at < b.at : a.kind < b.kind; }
bool midi_key(int key) { return key >= 0 && key < 128; }
// A slide of a note that does not play, left out or ended before its off: the note starts there.
void start_again(NoteEvent& slide) { slide.kind = Kind::On; slide.from = -1; slide.glide = false; }

// ECHO: a repeat softer by DECAY and moved by PITCH from the one before. False: not played, and none after it.
bool repeated(NoteEvent& note, int decay, int pitch) {
    const int velocity = note.velocity * (100 - decay) / 100, key = note.key + pitch;
    if (velocity < 1 || !midi_key(key)) return false;
    note.velocity = uint8_t(velocity);
    note.key = int16_t(key);
    return true;
}

// ECHO: the place of a repeat, for a draw of its own after it (RANDOM): the same each pass, 0 by hand as its note's.
// The slot is in it, so that two ECHOs' repeats differ too.
uint32_t repeat_place(uint32_t place, unsigned number, unsigned slot) {
    return place ? std::max(step_hash(place ^ step_hash(number * note_fx_slots + slot + 0x51ed270bu)), 1u) : 0;
}

// STRUM: how far from a chord's first note another one still joins it (before it too: DELAY turned, a jump).
int32_t chord_frames(const NoteContext& context) { return int32_t(std::lround(context.frame_rate * 0.030)); }

// SCALE: the key on the scale, -1 when FIT is Drop and it is not on it.
int fit_key(int key, int fit, unsigned root, unsigned mask) {
    auto on = [&](int k) { return (mask >> ((k - int(root)) % 12 + 12) % 12 & 1) != 0; };
    for (int d = 0; d < 12; ++d) { // every scale has its root
        if (fit != 1 && on(key - d)) return key - d; // Nearest looks down first: a tie goes down
        if (fit <= 1 && on(key + d)) return key + d;
        if (fit == 3) return -1;
    }
    return key;
}

} // namespace

bool NoteList::push(const NoteEvent& event) {
    if (count < room) { events[count++] = event; return true; }
    if (event.kind != Kind::Off) return false;
    for (unsigned n = count; n-- > 0;)
        if (events[n].kind != Kind::Off) { events[n] = event; return true; }
    return false;
}

void NoteList::sort() { // by insertion: it comes nearly in order, and std::stable_sort allocates
    for (unsigned n = 1; n < count; ++n) {
        if (!before(events[n], events[n - 1])) continue;
        const NoteEvent event = events[n];
        unsigned k = n;
        for (; k > 0 && before(event, events[k - 1]); --k) events[k] = events[k - 1];
        events[k] = event;
    }
}

NoteChain::Started* NoteChain::Table::find(uint32_t source) {
    for (unsigned n = 0; n < count; ++n) if (notes[n].source == source) return &notes[n];
    return nullptr;
}

NoteChain::Waits::Waits() { std::iota(order.begin(), order.end(), uint8_t(0)); }

void NoteChain::Waits::push(const Waiting& waiting) { // the caller has seen that it fits
    const uint8_t place = order[count];
    notes[place] = waiting;
    unsigned n = count++;
    for (; n > 0 && before(waiting.event, notes[order[n - 1]].event); --n) order[n] = order[n - 1];
    order[n] = place;
}

NoteChain::Waiting NoteChain::Waits::pop() {
    const uint8_t place = order[0];
    std::copy(order.begin() + 1, order.begin() + count, order.begin());
    order[--count] = place;
    return notes[place];
}

void NoteChain::set(const NoteFxChain& chain) {
    for (unsigned n = 0; n < note_fx_slots; ++n) {
        const auto &a = fx.slots[n], &b = chain.slots[n];
        if (a.kind != b.kind || a.bypass != b.bypass) restart();
        if (b.kind == NoteFxKind::Plugin && a.params[0] != b.params[0]) restart(); // another plug-in
    }
    fx = chain;
    for (auto& slot : fx.slots) clamp_note_fx(slot);
}

void NoteChain::set_value(unsigned slot, unsigned param, int value) {
    if (slot >= note_fx_slots || param >= fx.slots[slot].params.size()) return;
    NoteFxChain next = fx;
    using Limits = std::numeric_limits<int16_t>;
    next.slots[slot].params[param] = int16_t(std::clamp<int>(value, Limits::min(), Limits::max()));
    set(next);
}

void NoteChain::run(NoteList& list, unsigned frames, const NoteContext& context) {
    if (drop) { // but a note whose on or off was in it has begun or ended
        for (const auto& event : held) if (event.kind == Kind::On || event.kind == Kind::Off) arrives(event);
        held.clear();
    }
    if (silent) for (unsigned n = 0; n < arrived.count; ++n) arrived.notes[n].key = silenced_key;
    for (const auto& event : list) if (event.kind != Kind::Off) held.push(event);
    for (NoteEvent off : list) {
        if (off.kind != Kind::Off) continue;
        // A note that starts and ends on one frame (a tap inside a block): its off a frame later, as offs go first.
        // Its on may be one kept from before.
        for (const auto& on : held)
            if (on.kind == Kind::On && on.id == off.id) { off.at = std::max(off.at, on.at + 1); break; }
        if (held.push(off)) continue;
        if (Started* note = arrived.find(off.id)) note->ended = true; // nothing but offs there: it ends now
    }
    held.sort();
    list.clear();
    if (silent) {
        for (unsigned key = 0; key < 128; ++key) end_key(key, true, true, 0, list);
        for (auto& table : tables) table.count = 0;
        chords = {};
        waits.count = owed = 0;
        silent = drop = false;
    }
    for (unsigned n = arrived.count; n-- > 0;) {
        if (!arrived.notes[n].ended) continue;
        NoteEvent off;
        off.kind = Kind::Off;
        off.id = arrived.notes[n].source;
        if (arrives(off)) enter(off, 0, list, context);
    }
    // What comes in and what waits, by frame. At one frame and kind what waits goes first: a key is the new note's.
    NoteEvent* event = held.begin();
    for (;;) {
        const NoteEvent* in = event != held.end() && event->at < int32_t(frames) ? event : nullptr;
        const NoteEvent* late = waits.count && waits[0].event.at < int32_t(frames) ? &waits[0].event : nullptr;
        const NoteEvent* next = late && (!in || !before(*in, *late)) ? late : in;
        if (gathered_count && (!next || next->kind != Kind::On || next->at != gathered[0].event.at)) {
            for (unsigned slot = 0; slot < note_fx_slots; ++slot) strum_chord(slot, list, context); // may gather for a later one
            gathered_count = 0;
            continue;
        }
        if (!next) break;
        if (next == late) {
            const Waiting waiting = next_waiting();
            enter(waiting.event, waiting.slot, list, context);
        } else {
            if (arrives(*event)) enter(*event, 0, list, context);
            ++event;
        }
    }
    for (unsigned n = 0; n < waits.count; ++n) waits[n].event.at -= int32_t(frames);
    for (auto& chord : chords) {
        if (!chord.open) continue;
        chord.first -= int32_t(frames);
        chord.open = -chord.first <= chord_frames(context);
    }
    NoteEvent *const rest = event, *const last = held.end();
    held.clear();
    for (event = rest; event != last; ++event) { // down to the front of the same list
        NoteEvent later = *event;
        later.at -= int32_t(frames);
        held.push(later);
    }
}

void NoteChain::shift(int32_t by) {
    for (auto& event : held) if (!event.hand) event.at += by; // run() sorts it
    for (unsigned n = 0; n < waits.count; ++n) {
        const uint8_t place = waits.order[n];
        auto& event = waits.notes[place].event;
        if (!event.hand) event.at += by;
        unsigned k = n;
        for (; k > 0 && before(event, waits[k - 1].event); --k) waits.order[k] = waits.order[k - 1];
        waits.order[k] = place;
    }
    for (auto& chord : chords) chord.first += by;
}

void NoteChain::leave(NoteList& list, const NoteContext& context) {
    const NoteFxChain kept = fx;
    fx = {};
    restart();
    run(list, 1u << 30, context);
    fx = kept;
}

bool NoteChain::arrives(const NoteEvent& event) {
    Started* note = arrived.find(event.id);
    if (event.kind == Kind::On) {
        if (!note && arrived.count < Table::room) note = &arrived.notes[arrived.count++];
        for (unsigned n = 0; !note && n < arrived.count; ++n) if (arrived.notes[n].key == silenced_key) note = &arrived.notes[n];
        if (note) *note = {event.id, event.id, std::max<int16_t>(event.key, 0)}; // never silenced_key
    } else if (note && event.kind == Kind::Off) {
        arrived.remove(note);
    } else if (note && event.kind == Kind::Slide) {
        note->key = std::max<int16_t>(event.key, 0);
    }
    return note != nullptr;
}

void NoteChain::enter(NoteEvent event, unsigned slot, NoteList& out, const NoteContext& context) {
    for (; slot < note_fx_slots; ++slot) if (!pass(slot, event, context)) return;
    if (event.kind == Kind::On && event.place && event.at >= clip_silent) event.sound = false;
    finish(event, out);
}

bool NoteChain::pass(unsigned slot, NoteEvent& event, const NoteContext& context) {
    const auto& effect = fx.slots[slot];
    if (effect.bypass) return true;
    if (effect.kind == NoteFxKind::Strum) return strum(slot, event);
    if (effect.kind == NoteFxKind::Echo) { echo(slot, event, context); return true; }
    if (effect.kind != NoteFxKind::Scale && effect.kind != NoteFxKind::Random) return true;
    auto& table = tables[slot];
    Started* note = event.kind == Kind::On ? nullptr : table.find(event.id);
    if (!note && event.kind == Kind::Slide) start_again(event);
    if (event.kind == Kind::On) {
        const uint32_t source = event.id;
        if (table.count == Table::room || !change(slot, event, context)) return false; // its off is not known here then
        table.notes[table.count++] = {source, event.id, event.key};
        return true;
    }
    if (!note) return false;
    event.id = note->id;
    if (event.kind == Kind::Slide) {
        event.from = note->key;
        if (change(slot, event, context)) { note->key = event.key; return true; }
        event.kind = Kind::Off; // the note it goes to is left out: the one before it ends here, the next starts again
        event.from = -1;
    }
    event.key = note->key;
    if (event.kind == Kind::Off) table.remove(note);
    return true;
}

bool NoteChain::strum(unsigned slot, NoteEvent& event) {
    auto& table = tables[slot];
    Started* note = event.kind == Kind::On ? nullptr : table.find(event.id);
    if (!note && event.kind == Kind::Slide) start_again(event);
    if (event.kind == Kind::On) {
        if (gathered_count < gathered.size()) gathered[gathered_count++] = {event, uint8_t(slot)};
        return false;
    }
    if (!note) return false;
    event.id = note->id;
    Waiting* on = nullptr; // its on, when that still waits
    for (unsigned n = 0; note->delay && !on && n < waits.count; ++n)
        if (waits[n].event.id == note->id && waits[n].event.kind == Kind::On && waits[n].slot == slot + 1) on = &waits[n];
    if (event.kind == Kind::Off) {
        const int32_t delay = note->delay;
        table.remove(note);
        if (!delay) return true;
        event.at += delay;
        if (on) event.at = std::max(event.at, on->event.at + 1); // an effect before this one may end it where it starts
        --owed;
        Waiting off;
        off.event = event;
        off.slot = uint8_t(slot + 1);
        waits.push(off);
        return false;
    }
    if (on && event.kind == Kind::Slide) on->event.key = event.key; // it starts on the new key
    return !on;
}

void NoteChain::strum_chord(unsigned slot, NoteList& out, const NoteContext& context) {
    const auto& params = fx.slots[slot].params;
    std::array<uint8_t, 256> order; // of the notes in `gathered`
    static_assert(std::tuple_size_v<decltype(gathered)> == std::tuple_size_v<decltype(order)>);
    auto& chord = chords[slot];
    unsigned count = 0;
    for (unsigned n = 0; n < gathered_count; ++n) {
        if (gathered[n].slot != slot) continue;
        const NoteEvent& note = gathered[n].event;
        if (!count && (!chord.open || std::abs(note.at - chord.first) > chord_frames(context))) {
            const bool down = params[1] == 1 || (params[1] == 2 && chord.next_down);
            chord = {true, down, !down, note.at, 0};
        }
        unsigned k = count++;
        for (; k > 0; --k) { // stable: one key twice stays as it came
            const int16_t other = gathered[order[k - 1]].event.key;
            if (chord.down ? other >= note.key : other <= note.key) break;
            order[k] = order[k - 1];
        }
        order[k] = uint8_t(n);
    }
    if (!count) return;
    const int32_t apart = int32_t(std::lround(params[0] * context.frame_rate / 1000));
    const unsigned last = chord.count + count - 1; // the chord's last note so far
    for (unsigned k = 0; k < count; ++k) {
        NoteEvent note = gathered[order[k]].event;
        const unsigned place = chord.count + k;
        const int32_t at = std::max(note.at, chord.first + int32_t(place) * apart), delay = at - note.at;
        auto& table = tables[slot];
        if (table.count == Table::room || (delay && !fits())) continue; // left out, and its off is not known here then
        if (last) note.velocity = uint8_t(std::clamp(int(std::lround(note.velocity * (1 + params[2] / 100.0 * place / last))), 1, 127));
        // A late one is a note of its own: it may start again (a slide) while its off from before still waits.
        const uint32_t source = note.id;
        if (delay) note.id = next_id();
        Started started {source, note.id, note.key};
        started.delay = delay;
        table.notes[table.count++] = started;
        if (!delay) { enter(note, slot + 1, out, context); continue; }
        note.at = at;
        ++owed;
        Waiting on;
        on.event = note;
        on.slot = uint8_t(slot + 1);
        waits.push(on);
    }
    chord.count += count;
}

// The event itself passes. An on or slide leaves its first repeat waiting; the end of it, an off or the next slide,
// makes that shorter when it comes before it.
void NoteChain::echo(unsigned slot, const NoteEvent& event, const NoteContext& context) {
    if (event.kind == Kind::Pressure) return;
    for (unsigned n = 0; event.kind != Kind::On && n < waits.count; ++n) {
        Waiting& first = waits[n];
        if (first.source != event.id || first.slot != slot + 1) continue;
        first.length = std::clamp(event.at - (first.event.at - first.step), 1, first.length);
        first.source = 0;
        break;
    }
    if (event.kind == Kind::Off || !fits()) return;
    const auto& params = fx.slots[slot].params;
    Waiting repeat;
    repeat.event = event;
    start_again(repeat.event);
    if (!repeated(repeat.event, params[2], params[3])) return;
    const double time = delay_sync_quarters(params[0]) * ticks_per_quarter * context.tick_frames;
    repeat.step = int32_t(std::lround(std::clamp(time, 1.0, 1e8)));
    repeat.length = std::max(int32_t(int64_t(repeat.step) * params[4] / 100), 1);
    repeat.event.at += repeat.step;
    repeat.event.id = next_id();
    repeat.event.place = repeat_place(event.place, 1, slot + 1);
    repeat.slot = uint8_t(slot + 1);
    repeat.left = uint8_t(params[1] - 1);
    repeat.decay = uint8_t(params[2]);
    repeat.pitch = int8_t(params[3]);
    repeat.source = event.id;
    repeat.place = event.place;
    ++owed;
    waits.push(repeat);
}

// A repeat that starts puts its off and the next repeat in its own two places, so they always fit.
NoteChain::Waiting NoteChain::next_waiting() {
    const Waiting waiting = waits.pop();
    if (waiting.more) ++owed;
    if (!waiting.step) return waiting;
    Waiting next = waiting, off;
    next.event.at += next.step;
    next.event.id = next_id();
    next.event.place = repeat_place(next.place, ++next.number, next.slot);
    next.source = 0;
    off.more = next.left && repeated(next.event, next.decay, next.pitch);
    off.event = waiting.event;
    off.event.kind = Kind::Off;
    off.event.at += waiting.length;
    off.slot = waiting.slot;
    --owed;
    waits.push(off);
    if (off.more) { --next.left; waits.push(next); }
    return waiting;
}

bool NoteChain::change(unsigned slot, NoteEvent& event, const NoteContext& context) {
    const auto& params = fx.slots[slot].params;
    int key = event.key;
    if (fx.slots[slot].kind == NoteFxKind::Scale) {
        if (context.drums) return true;
        const unsigned root = params[1] ? unsigned(params[1]) - 1 : context.root;
        const unsigned scale = params[2] ? unsigned(params[2]) - 1 : context.scale;
        key = fit_key(key + params[3], params[0], root, scales()[scale % scales().size()].mask);
    } else {
        // A clip's note draws from where it is, so a song plays the same each time from the top; one by hand from a count.
        const uint32_t from = event.place ? event.place : step_hash(++draws ^ direction_seed(context.track, 0));
        const uint32_t seed = step_hash(from ^ step_hash(slot + 0x632be5abu));
        auto draw = [&](uint32_t n) { return step_hash(seed + n * 0x9e3779b9u); };
        if (event.kind == Kind::On) { // a slide changes its velocity only
            if (int(draw(1) % 100) >= params[1]) return false;
            if (int(draw(2) % 100) < params[2]) {
                const int octaves = 1 + int(draw(3) % uint32_t(std::max<int>(params[3], 1)));
                key += draw(4) & 1 ? 12 * octaves : -12 * octaves;
            }
        }
        // Up or down by as much as VELOCITY percent of the whole range.
        const double way = double(draw(5)) / double(std::numeric_limits<uint32_t>::max()) * 2 - 1;
        if (params[0]) event.velocity = uint8_t(std::clamp(event.velocity + int(std::lround(way * 127 * params[0] / 100)), 1, 127));
    }
    if (!midi_key(key)) return false;
    event.key = int16_t(key);
    return true;
}

// The list keeps room for the off of each note that sounds, so an off always fits: what starts a note is left out first.
void NoteChain::finish(const NoteEvent& event, NoteList& out) {
    if (event.kind == Kind::On) {
        if (!midi_key(event.key) || !(event.sound || event.midi)) return;
        const unsigned key = unsigned(event.key);
        if (out.size() + sounding + 2 + splits(key, event.sound, event.midi) > NoteList::room) return;
        end_key(key, event.sound, event.midi, event.at, out);
        if (event.sound) keys[0][key] = {true, event};
        if (event.midi) keys[1][key] = {true, event};
        ++sounding;
        out.push(event);
        return;
    }
    auto plays = [&](unsigned half, unsigned key) { return keys[half][key].on && keys[half][key].note.id == event.id; };
    unsigned key = 0;
    while (key < 128 && !plays(0, key) && !plays(1, key)) ++key;
    if (key == 128) { // it does not sound: another note took its key, or it was left out
        if (event.kind != Kind::Slide) return;
        NoteEvent again = event;
        start_again(again);
        return finish(again, out);
    }
    const bool sound = plays(0, key), midi = plays(1, key); // what it still has: another note may have taken one
    if (event.kind == Kind::Off || (event.kind == Kind::Slide && !midi_key(event.key))) { end_key(key, sound, midi, event.at, out); return; }
    NoteEvent played = event;
    played.sound = sound; played.midi = midi;
    if (event.kind == Kind::Pressure) {
        if (out.size() + sounding + 1 > NoteList::room) return;
        played.key = int16_t(key);
        played.sound &= event.sound; played.midi &= event.midi;
        if (played.sound || played.midi) out.push(played);
        return;
    }
    NoteEvent note = keys[sound ? 0 : 1][key].note;
    played.from = int16_t(key); // where it sounds, also after RANDOM moved it
    played.hand = note.hand;
    NoteEvent again = event; // what another note took starts again, as a whole note would
    start_again(again);
    again.sound = note.sound && !sound; again.midi = note.midi && !midi; again.hand = note.hand;
    const bool lost = again.sound || again.midi;
    const unsigned to = unsigned(event.key);
    const bool ends_sound = again.sound || (sound && to != key), ends_midi = again.midi || (midi && to != key);
    if (out.size() + sounding + 1 + lost + splits(to, ends_sound, ends_midi) > NoteList::room) return;
    end_key(to, ends_sound, ends_midi, event.at, out);
    note.key = event.key;
    if (sound) keys[0][key].on = false;
    if (midi) keys[1][key].on = false;
    if (note.sound) keys[0][to] = {true, note};
    if (note.midi) keys[1][to] = {true, note};
    out.push(played);
    if (lost) out.push(again);
}

bool NoteChain::splits(unsigned key, bool sound, bool midi) const {
    return sound != midi && keys[0][key].on && keys[1][key].on && keys[0][key].note.id == keys[1][key].note.id;
}

void NoteChain::end_key(unsigned key, bool sound, bool midi, int32_t at, NoteList& out) {
    const bool one = keys[0][key].on && keys[1][key].on && keys[0][key].note.id == keys[1][key].note.id;
    const bool ends[] {sound, midi};
    for (unsigned half : {0u, 1u}) {
        if (!ends[half] || !keys[half][key].on) continue;
        NoteEvent off = keys[half][key].note;
        off.kind = Kind::Off;
        off.at = at;
        off.sound = half == 0 || (one && sound); off.midi = half == 1 || (one && midi);
        keys[half][key].on = false;
        if (one && sound && midi) keys[1][key].on = false; // one off for both
        if (!one || (sound && midi)) --sounding;
        out.push(off);
    }
}

} // namespace melodee
