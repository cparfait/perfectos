// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
#include "melodee/engine/note_fx.h"
#include "melodee/model/scales.h"
#include "melodee/model/step_order.h"
#include <algorithm>
#include <cmath>
#include <limits>

namespace melodee {
namespace {

using Kind = NoteEvent::Kind;

bool before(const NoteEvent& a, const NoteEvent& b) { return a.at != b.at ? a.at < b.at : a.kind < b.kind; }
bool midi_key(int key) { return key >= 0 && key < 128; }
// A slide of a note that does not play, left out or ended before its off: the note starts there.
void start_again(NoteEvent& slide) { slide.kind = Kind::On; slide.from = -1; slide.glide = false; }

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

void NoteChain::set(const NoteFxChain& chain) {
    for (unsigned n = 0; n < note_fx_slots; ++n) {
        const auto &a = fx.slots[n], &b = chain.slots[n];
        if (a.kind != b.kind || a.bypass != b.bypass) silence();
        if (b.kind == NoteFxKind::Plugin && a.params[0] != b.params[0]) silence(); // another plug-in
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
    if (silent) { // what waits is dropped, but a note whose on or off was in it has begun or ended
        for (const auto& event : held) if (event.kind == Kind::On || event.kind == Kind::Off) arrives(event);
        for (unsigned n = 0; n < arrived.count; ++n) arrived.notes[n].key = silenced_key;
        held.clear();
    }
    for (const auto& event : list) held.push(event);
    // A note that starts and ends on one frame (a tap inside a block): its off a frame later, as offs go first.
    for (auto& off : held)
        if (off.kind == Kind::Off)
            for (const auto& on : held)
                if (on.kind == Kind::On && on.id == off.id) { off.at = std::max(off.at, on.at + 1); break; }
    held.sort();
    list.clear();
    if (silent) {
        for (unsigned key = 0; key < keys.size(); ++key) end_key(key, 0, list);
        for (auto& table : tables) table.count = 0;
        silent = false;
    }
    NoteEvent* event = held.begin();
    for (; event != held.end() && event->at < int32_t(frames); ++event)
        if (arrives(*event)) enter(*event, 0, list, context);
    NoteEvent *const rest = event, *const last = held.end();
    held.clear();
    for (event = rest; event != last; ++event) { // down to the front of the same list
        NoteEvent later = *event;
        later.at -= int32_t(frames);
        held.push(later);
    }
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
    finish(event, out);
}

bool NoteChain::pass(unsigned slot, NoteEvent& event, const NoteContext& context) {
    const auto& effect = fx.slots[slot];
    if (effect.bypass || (effect.kind != NoteFxKind::Scale && effect.kind != NoteFxKind::Random)) return true;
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

// The list keeps room for the off of each key that sounds, so an off always fits: what starts a note is left out first.
void NoteChain::finish(const NoteEvent& event, NoteList& out) {
    if (event.kind == Kind::On) {
        if (!midi_key(event.key) || out.size() + sounding + 2 > NoteList::room) return;
        end_key(unsigned(event.key), event.at, out);
        keys[size_t(event.key)] = {true, event};
        ++sounding;
        out.push(event);
        return;
    }
    unsigned key = 0;
    while (key < keys.size() && !(keys[key].on && keys[key].note.id == event.id)) ++key;
    if (key == keys.size()) { // it does not sound: another note took its key, or it was left out
        if (event.kind != Kind::Slide) return;
        NoteEvent again = event;
        start_again(again);
        return finish(again, out);
    }
    if (event.kind == Kind::Off || (event.kind == Kind::Slide && !midi_key(event.key))) { end_key(key, event.at, out); return; }
    if (out.size() + sounding + 1 > NoteList::room) return;
    NoteEvent played = event;
    const NoteEvent note = keys[key].note;
    if (event.kind == Kind::Slide) {
        played.from = int16_t(key); // where it sounds, also after RANDOM moved it
        played.sound = note.sound; played.midi = note.midi; played.hand = note.hand;
        if (unsigned(event.key) != key) {
            end_key(unsigned(event.key), event.at, out);
            keys[key].on = false;
            keys[size_t(event.key)] = {true, note};
            keys[size_t(event.key)].note.key = event.key;
        }
    } else {
        played.key = int16_t(key);
        played.sound &= note.sound; played.midi &= note.midi;
    }
    out.push(played);
}

void NoteChain::end_key(unsigned key, int32_t at, NoteList& out) {
    if (!keys[key].on) return;
    NoteEvent off = keys[key].note;
    off.kind = Kind::Off;
    off.at = at;
    out.push(off);
    keys[key].on = false;
    --sounding;
}

} // namespace melodee
