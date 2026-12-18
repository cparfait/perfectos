#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""MPC Quest (mattaereal, MIT) for Perfect'OS: its portable core and its cartridges, from a pinned commit, into build/quest.

  build/quest/src/core    src/core, its way out worded for Perfect'OS (LABELS), with accented letters (ACCENTS) and its
                          screens in the lessons' languages (screens()); src/platform (its own screen, audio and
                          MIDI drivers) is left out. The Makefile builds it, src/melodee/quest/quest.cpp runs it.
  build/quest/tests       its core tests, for tests/test_quest.py
  build/quest/cartridges  its three cartridges, each with a LICENSE.txt and, as cartridge.<code>.json, its exercises
                          in the lessons' other languages, in the core's bytes. tools/make_release.py ships them.

The translations are tools/quest_<code>.json: "exercises", the cartridges' texts, and "screens", the core's, each by its
English. What has none shows in English: the games', keys' and effects' names.
The core's letters are a byte each, six pixels wide: encoded() says which byte stands for which accented letter. A Chinese,
Japanese or Korean one is two bytes, so it takes twice the width (its pictures: tools/quest_glyphs.txt).

Cartridges 01 and 02 have drum hits taken from Dirt-Samples, which has no licence. Those hits are left out; new ones are
synthesized in their place by MPC Quest's own generator (tools/gen_genre_packs.py, MIT), at the level of the ones they
replace. Every sound of cartridge 03 is that generator's: running it gives its files bit for bit (tests/test_quest.py).
"""
import importlib.util
import json
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import wave

ROOT = Path(__file__).resolve().parents[1]
URL = "https://github.com/mattaereal/mpc-quest.git"
REVISION = "eba98b3"
REVISION_FULL = "eba98b3103ed545f5d69915990ce083bcd0f8b3e"

# What the core says of the launcher it was written for, in src/core: the file, the words, Perfect'OS's.
LABELS = [
    ("renderer.cpp", '"POWER / SHIFT+STOP: POWER & MPC APP MENU"', '"POWER / SHIFT+STOP: BACK TO PERFECT\'OS"'),
    ("renderer.cpp", '"POWER / MPC APP"', '"BACK TO PERFECT\'OS"'),
    ("renderer.cpp", '"B2:POWER MENU"', '"B2:PERFECT\'OS"'),
    ("engine.cpp", '"EXPORTED TO MPC SANDBOX! (WAV+XPM)"', '"SAVED ON THE CARD (WAV+XPM)"'),
]

# Its 5x7 font is ASCII: a byte over 0xA0 (Latin-1, with POLISH in the place of signs no text has) is drawn as the plain
# letter and its mark, which stands above it or, for a small letter, in the two rows over its body.
POLISH = "ĄĆĘŁŃŚŹŻąćęłńśźż" # from 0xA2
# Russian and Ukrainian have none of those: there the same bytes, from 0xA1, are these letters, one byte each.
CYRILLIC_LANGUAGES = ("ru", "uk")
CYRILLIC = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯЄІЇҐ" \
           "абвгдеёжзийклмнопрстуфхцчшщъыьэюяєіїґ"
# A letter: the Latin one it looks like, if any, then its dots from three rows above it, five bits a row.
CYRILLIC_GLYPHS = r"""static const struct { char latin; uint8_t rows[10]; } kCyrillic[] = {
    {'A', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // А
    {0, {0x00, 0x00, 0x00, 0x1F, 0x10, 0x10, 0x1E, 0x11, 0x11, 0x1E}}, // Б
    {'B', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // В
    {0, {0x00, 0x00, 0x00, 0x1F, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10}}, // Г
    {0, {0x00, 0x00, 0x00, 0x0E, 0x0A, 0x0A, 0x0A, 0x0A, 0x1F, 0x11}}, // Д
    {'E', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Е
    {'E', {0x00, 0x0A, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Ё
    {0, {0x00, 0x00, 0x00, 0x15, 0x15, 0x15, 0x0E, 0x15, 0x15, 0x15}}, // Ж
    {0, {0x00, 0x00, 0x00, 0x0E, 0x11, 0x01, 0x06, 0x01, 0x11, 0x0E}}, // З
    {0, {0x00, 0x00, 0x00, 0x11, 0x11, 0x13, 0x15, 0x19, 0x11, 0x11}}, // И
    {0, {0x0A, 0x04, 0x00, 0x11, 0x11, 0x13, 0x15, 0x19, 0x11, 0x11}}, // Й
    {'K', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // К
    {0, {0x00, 0x00, 0x00, 0x07, 0x09, 0x09, 0x09, 0x09, 0x09, 0x11}}, // Л
    {'M', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // М
    {'H', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Н
    {'O', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // О
    {0, {0x00, 0x00, 0x00, 0x1F, 0x11, 0x11, 0x11, 0x11, 0x11, 0x11}}, // П
    {'P', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Р
    {'C', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // С
    {'T', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Т
    {0, {0x00, 0x00, 0x00, 0x11, 0x11, 0x11, 0x0F, 0x01, 0x11, 0x0E}}, // У
    {0, {0x00, 0x00, 0x00, 0x04, 0x0E, 0x15, 0x15, 0x15, 0x0E, 0x04}}, // Ф
    {'X', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Х
    {0, {0x00, 0x00, 0x00, 0x12, 0x12, 0x12, 0x12, 0x12, 0x1F, 0x01}}, // Ц
    {0, {0x00, 0x00, 0x00, 0x11, 0x11, 0x11, 0x0F, 0x01, 0x01, 0x01}}, // Ч
    {0, {0x00, 0x00, 0x00, 0x15, 0x15, 0x15, 0x15, 0x15, 0x15, 0x1F}}, // Ш
    {0, {0x00, 0x00, 0x00, 0x15, 0x15, 0x15, 0x15, 0x15, 0x1F, 0x01}}, // Щ
    {0, {0x00, 0x00, 0x00, 0x18, 0x08, 0x08, 0x0E, 0x09, 0x09, 0x0E}}, // Ъ
    {0, {0x00, 0x00, 0x00, 0x11, 0x11, 0x11, 0x19, 0x15, 0x15, 0x19}}, // Ы
    {0, {0x00, 0x00, 0x00, 0x10, 0x10, 0x10, 0x1E, 0x11, 0x11, 0x1E}}, // Ь
    {0, {0x00, 0x00, 0x00, 0x0E, 0x11, 0x01, 0x07, 0x01, 0x11, 0x0E}}, // Э
    {0, {0x00, 0x00, 0x00, 0x12, 0x15, 0x15, 0x1D, 0x15, 0x15, 0x12}}, // Ю
    {0, {0x00, 0x00, 0x00, 0x0F, 0x11, 0x11, 0x0F, 0x05, 0x09, 0x11}}, // Я
    {0, {0x00, 0x00, 0x00, 0x0E, 0x11, 0x10, 0x1C, 0x10, 0x11, 0x0E}}, // Є
    {'I', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // І
    {'I', {0x00, 0x0A, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // Ї
    {0, {0x00, 0x00, 0x00, 0x01, 0x1F, 0x10, 0x10, 0x10, 0x10, 0x10}}, // Ґ
    {'a', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // а
    {0, {0x00, 0x00, 0x00, 0x03, 0x0C, 0x10, 0x1E, 0x11, 0x11, 0x0E}}, // б
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1E, 0x11, 0x1E, 0x11, 0x1E}}, // в
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1F, 0x10, 0x10, 0x10, 0x10}}, // г
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x0E, 0x0A, 0x0A, 0x1F, 0x11}}, // д
    {'e', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // е
    {'e', {0x00, 0x00, 0x00, 0x0A, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // ё
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x15, 0x15, 0x0E, 0x15, 0x15}}, // ж
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1E, 0x01, 0x06, 0x01, 0x1E}}, // з
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x11, 0x13, 0x15, 0x19, 0x11}}, // и
    {0, {0x00, 0x00, 0x0A, 0x04, 0x00, 0x11, 0x13, 0x15, 0x19, 0x11}}, // й
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x12, 0x14, 0x18, 0x14, 0x12}}, // к
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x07, 0x09, 0x09, 0x09, 0x11}}, // л
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x11, 0x1B, 0x15, 0x11, 0x11}}, // м
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x11, 0x11, 0x1F, 0x11, 0x11}}, // н
    {'o', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // о
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1F, 0x11, 0x11, 0x11, 0x11}}, // п
    {'p', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // р
    {'c', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // с
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1F, 0x04, 0x04, 0x04, 0x04}}, // т
    {'y', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // у
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x04, 0x0E, 0x15, 0x0E, 0x04}}, // ф
    {'x', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // х
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x12, 0x12, 0x12, 0x1F, 0x01}}, // ц
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x11, 0x11, 0x0F, 0x01, 0x01}}, // ч
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x15, 0x15, 0x15, 0x15, 0x1F}}, // ш
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x15, 0x15, 0x15, 0x1F, 0x01}}, // щ
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x18, 0x08, 0x0E, 0x09, 0x0E}}, // ъ
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x11, 0x11, 0x19, 0x15, 0x19}}, // ы
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x10, 0x10, 0x1E, 0x11, 0x1E}}, // ь
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x1E, 0x01, 0x0F, 0x01, 0x1E}}, // э
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x12, 0x15, 0x1D, 0x15, 0x12}}, // ю
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x0F, 0x11, 0x0F, 0x09, 0x11}}, // я
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x0E, 0x10, 0x1C, 0x10, 0x0E}}, // є
    {'i', {0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00}}, // і
    {0, {0x00, 0x00, 0x00, 0x0A, 0x00, 0x0C, 0x04, 0x04, 0x04, 0x0E}}, // ї
    {0, {0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x1F, 0x10, 0x10, 0x10}}, // ґ
};
"""
ACCENTS = r"""    void draw_accented(int x, int y, uint8_t c, uint32_t col, int scale) {
        auto dot = [&](int gx, int gy) { fill_rect(x + gx * scale, y + gy * scale, scale, scale, col); };
        if (cyrillic()) {
            const size_t n = size_t(c - 0xA1);
            if (n >= sizeof kCyrillic / sizeof *kCyrillic) { draw_char(x, y, '?', col, scale); return; }
            if (kCyrillic[n].latin) draw_char(x, y, kCyrillic[n].latin, col, scale);
            for (int gy = 0; gy < 10; ++gy)
                for (int gx = 0; gx < 5; ++gx)
                    if (kCyrillic[n].rows[gy] & (16 >> gx)) dot(gx, gy - 3);
            return;
        }
        if (c == 0xA1 || c == 0xBF) { // ! and ? upside down
            const uint8_t* glyph = kFont5x7[(c == 0xA1 ? '!' : '?') - 32];
            for (int gx = 0; gx < 5; ++gx)
                for (int gy = 0; gy < 7; ++gy)
                    if (glyph[gx] & (1u << gy)) dot(4 - gx, 6 - gy);
            return;
        }
        if (c >= 0xA2 && c < 0xB2) { // POLISH: o an ogonek, / a stroke, 2 an acute, . a dot
            const int n = c - 0xA2;
            const char letter = "ACELNSZZacelnszz"[n], mark = "o2o/222.o2o/222."[n];
            draw_char(x, y, letter, col, scale);
            const int top = n >= 8 ? 0 : -3;
            if (mark == 'o') { dot(3, 7); dot(4, 8); }
            else if (mark == '/') { const int at = n >= 8 ? 2 : 0; dot(at + 1, 2); dot(at - 1, 4); if (n < 8) dot(at + 2, 1); }
            else if (mark == '.') dot(2, n >= 8 ? 0 : -2);
            else { dot(3, top); dot(2, top + 1); }
            return;
        }
        if (c < 0xC0) { draw_char(x, y, '?', col, scale); return; }
        static const char plain[] = "AAAAAAACEEEEIIIIDNOOOOOxOUUUUYPBaaaaaaaceeeeiiiidnooooo/ouuuuypy";
        // 1 grave, 2 acute, 3 circumflex, 4 tilde, 5 two dots, 6 ring, 7 cedilla
        static const char marks[] = "1234560712351235041234500123520012345607123512350412345001235205";
        static const uint8_t rows[8][3] = {{0, 0, 0}, {4, 2, 0}, {1, 2, 0}, {2, 5, 0}, {5, 2, 0}, {5, 0, 0}, {2, 5, 2}, {0, 0, 0}};
        const int n = c - 0xC0, mark = marks[n] - '0';
        if (plain[n] == 'i') { // the mark in place of its dot
            for (int gy = 2; gy < 7; ++gy) dot(2, gy);
            dot(1, 2); dot(1, 6); dot(3, 6);
        } else draw_char(x, y, plain[n], col, scale);
        if (mark == 7) { dot(2, 7); dot(1, 8); return; }
        const int top = n >= 32 ? (mark == 6 ? -1 : 0) : mark == 5 ? -2 : -3;
        for (int row = 0; row < 3; ++row)
            for (int at = 0; at < 3; ++at)
                if (rows[mark][row] & (4 >> at)) dot(1 + at, top + row);
    }

"""

# A letter of two bytes (tr.cpp's glyph()): the first 0x80 to 0x9F, the second 0xA0 to 0xFF, so half of one is never taken
# for another letter.
EASTERN = r"""    void draw_eastern(int x, int y, const uint8_t* shades, uint32_t col, int scale) {
        if (!shades) return;
        for (int n = 0; n < 144; ++n) {
            const int shade = (shades[n / 2] >> (n % 2 ? 0 : 4)) & 15;
            if (shade) blend_rect(x + n % 12 * scale, y + (n / 12 - 2) * scale, scale, scale, col, uint8_t(shade * 17));
        }
    }

"""
DRAW = ("""            draw_char(cx, y, s[i], col, scale);
            cx += 6 * scale;
""", """            if (is_lead(s[i])) { // two bytes, two letters' width; alone it was cut: nothing
                if (!s[i + 1] || i + 2 > max_chars) break;
                draw_eastern(cx, y, glyph(s + i), col, scale);
                cx += 12 * scale;
                ++i;
                continue;
            }
            draw_char(cx, y, s[i], col, scale);
            cx += 6 * scale;
""")
# Chinese and Japanese lines end anywhere but before a closing sign; Korean ones, as the others, at a space.
WRAP = ("""                size_t sp = end;
                while (sp > pos && s[sp] != ' ') --sp;
""", """                size_t sp = end;
                while (sp > pos && s[sp] != ' ' && !line_may_end(s, sp)) --sp;
                if (sp == pos) // one word longer than the line: cut, not inside a letter
                    end -= end > pos + 1 && is_lead(s[end - 1]);
""")
# Their lines stand further apart: the letters are ten pixels high, not seven.
PITCH = ("draw_text(x, y + line * 10, buf, col, 1);", "draw_text(x, y + line * (tall ? 12 : 10) - (tall && max_lines == 2), buf, col, 1);")

# The lessons' languages after English, in Settings::language_codes' order.
LANGUAGES = ("fr", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt")
TEXTS = ("title", "subtitle", "tip", "scenario", "what", "when", "label", "cue") # a cartridge's, the exercises'

ORIGIN = "From MPC Quest by mattaereal (https://github.com/mattaereal/mpc-quest), commit " + REVISION + ".\n"
SYNTH = ("synthesized from nothing by MPC Quest's generator, tools/gen_genre_packs.py (MIT License,\n"
         "  Copyright (c) 2026 MPC Quest Contributors)")
LICENCES = {
    "01-day-one-beats": ORIGIN + f"""
- Electric piano chords (chord_1.wav to chord_4.wav): based on jRhodes3d by Jeff Learman
  (https://github.com/sfzinstruments/jlearman.jRhodes3d), CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/). Cut and leveled by MPC Quest.
- Bass notes and cartridge.json: MPC Quest, CC0 1.0.
- loop_rhodes_88.wav: synthesized, MPC Quest, CC BY 4.0.
- Drums and the bg_*.wav backings: {SYNTH}.
  Perfect'OS made hat_alt, perc, ride, rim, tom_hi and tom_lo with it, in place of MPC Quest's,
  which came from Dirt-Samples (no licence).
""",
    "02-chop-and-melody": ORIGIN + f"""
- Loops, bass, lead and chords, and cartridge.json: synthesized, MPC Quest, CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/) / CC0 1.0.
- Drums: {SYNTH}.
  Perfect'OS made them with it, in place of MPC Quest's, which came from Dirt-Samples (no licence).
""",
    "03-modern-grooves": ORIGIN + f"""
- Cartridge: MPC Quest, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), as its cartridge.json says.
- Every sound: {SYNTH}.
""",
}


def drums(g):
    """The hits in place of Dirt-Samples', by file name: `g` is MPC Quest's generator."""
    own = {  # cartridge 01 has none of these from the generator
        "hat_alt": g.synth_hat(0.07, 0.020, 300.0, 0.66, seed=201),
        "perc": g.synth_cowbell_perc(0.18),
        "ride": g.synth_ride(0.50, seed=202),
        "rim": g.synth_rim(0.09, seed=203),
        "tom_hi": g.synth_tom(0.26, 225.0, 132.0),
        "tom_lo": g.synth_tom(0.30, 155.0, 84.0),
    }
    core = {  # as upgrade_cartridge_01() makes cartridge 01's
        "kick": g.synth_kick(0.36, 168.0, 49.0, 0.030, 0.120, 0.32, 1.12, seed=101),
        "snare": g.synth_snare(0.28, 196.0, 0.088, 0.64, 0.98, 1.45, seed=102),
        "hat_closed": g.synth_hat(0.085, 0.028, 325.0, 0.72, seed=103),
        "hat_open": g.synth_hat(0.34, 0.145, 325.0, 0.74, seed=104),
        "kick_808": g.synth_808_kick(0.66, 38.0, 1.10),
        "clap": g.synth_clap(0.28, 0.084, seed=105),
    }
    return {"01-day-one-beats": own, "02-chop-and-melody": {**own, **core}}


def peak(path):
    with wave.open(str(path)) as f:
        data = f.readframes(f.getnframes())
    return max(abs(v) for v in struct.unpack(f"<{len(data) // 2}h", data)) / 32768


def generator(clone):
    spec = importlib.util.spec_from_file_location("gen_genre_packs", clone / "tools/gen_genre_packs.py")
    module = importlib.util.module_from_spec(spec)
    kept, sys.dont_write_bytecode = sys.dont_write_bytecode, True
    try:
        spec.loader.exec_module(module)
    finally:
        sys.dont_write_bytecode = kept
    return module


def fetch(clone):
    if not clone.exists():
        clone.mkdir(parents=True)
        for args in (["init", "-q"], ["config", "core.autocrlf", "false"], ["remote", "add", "origin", URL],
                     ["fetch", "-q", "--depth", "1", "origin", REVISION_FULL],
                     ["-c", "advice.detachedHead=false", "checkout", "-q", "FETCH_HEAD"]):
            subprocess.run(["git", "-C", str(clone), *args], check=True)
        (clone / "PERFECTOS_REVISION").write_text(REVISION_FULL + "\n")
    # Read from the file, not from git: the build image sees the checkout as another user's.
    if (clone / "PERFECTOS_REVISION").read_text().strip() != REVISION_FULL:
        raise RuntimeError("MPC Quest revision mismatch; remove build/deps/mpc-quest and rebuild")


def translated(value, texts):
    """A cartridge's JSON, each of its TEXTS in the other language."""
    if isinstance(value, list):
        return [translated(v, texts) for v in value]
    if isinstance(value, dict):
        return {k: texts.get(v, v) if k in TEXTS and isinstance(v, str) else translated(v, texts) for k, v in value.items()}
    return value


def replaced(text, old, new, what):
    if text.count(old) != 1:
        raise RuntimeError(f"MPC Quest's {what} changed: {old} found {text.count(old)} times")
    return text.replace(old, new)


def glyphs():
    """The letters of two bytes by language, in the order of their numbers."""
    found = {code: {} for code in LANGUAGES}
    for line in (ROOT / "tools/quest_glyphs.txt").read_text(encoding="utf-8").splitlines():
        code, letter, pixels = line.split(" ")
        found[code][letter] = pixels
    return found


def encoded(text, letters=()):
    """A text in the core's bytes; `letters`: the language's of two bytes."""
    numbers = {c: n for n, c in enumerate(letters)}
    out = bytearray()
    for c in text:
        if c in POLISH:
            out.append(0xA2 + POLISH.index(c))
        elif c in CYRILLIC:
            out.append(0xA1 + CYRILLIC.index(c))
        elif c in numbers:
            out += bytes((0x80 + numbers[c] // 96, 0xA0 + numbers[c] % 96))
        elif ord(c) < 127 or c in "¡¿" or 0xC0 <= ord(c) <= 0xFF:
            out.append(ord(c))
        else:
            raise RuntimeError(f"MPC Quest has no letter {c} ({text}): run tools/quest_glyphs.py")
    return bytes(out)


def screens(core, tables, letters):
    """The core's own texts by language: tr() looks a text up as it is drawn (renderer.cpp's Canvas), and the pieces a
    longer one is made of as they are put together."""
    keys = sorted(tables[LANGUAGES[0]], key=encoded)
    for code in LANGUAGES:
        if sorted(tables[code], key=encoded) != keys:
            raise RuntimeError(f"tools/quest_{code}.json has other screens than quest_{LANGUAGES[0]}.json")

    def literal(text, code="fr"):
        return '"' + "".join(chr(b) if 32 <= b < 127 and chr(b) not in '"\\?' else f"\\{b:03o}" for b in encoded(text, letters[code])) + '"'
    rows = "".join("    {" + ", ".join([literal(k)] + [literal(tables[c][k], c) for c in LANGUAGES]) + "},\n" for k in keys)
    pictures = ""
    for code in LANGUAGES:
        if not letters[code]:
            continue
        if len(letters[code]) > 32 * 96:
            raise RuntimeError(f"MPC Quest: too many letters in {code}")
        pictures += f"static const Glyph glyphs_{code}[] = {{\n" + "".join(
            f"    {{{0 if c in '，。、！？：；）」ー・々ぁぃぅぇぉっゃゅょァィゥェォッャュョ' else 2 if 0xAC00 <= ord(c) < 0xD7A4 else 1}, {{"
            + ", ".join("0x" + pixels[n:n + 2] for n in range(0, 144, 2)) + "}},\n" for c, pixels in letters[code].items()) + "};\n"
    sets = ", ".join(f"{{glyphs_{c}, sizeof glyphs_{c} / sizeof *glyphs_{c}}}" if letters[c] else "{nullptr, 0}" for c in LANGUAGES)
    (core / "tr.cpp").write_text(f"""// Made by tools/quest.py from tools/quest_<code>.json and tools/quest_glyphs.txt, in the bytes of its encoded().
#include "math_util.h"
#include <cstring>
namespace mq {{
static const char* const rows[][{len(LANGUAGES) + 1}] = {{
{rows}}};
static unsigned language = 0;

// Before it a line may: 0 not end, 1 end, 2 end at a space alone.
struct Glyph {{ uint8_t ends; uint8_t shades[72]; }};
{pictures}static const struct {{ const Glyph* glyphs; size_t count; }} sets[] = {{{{nullptr, 0}}, {sets}}};
static const Glyph* find(const char* s) {{
    const uint8_t a = uint8_t(s[0]), b = uint8_t(s[1]);
    const size_t n = size_t(a - 0x80) * 96 + (b - 0xA0);
    return is_lead(s[0]) && b >= 0xA0 && n < sets[language].count ? sets[language].glyphs + n : nullptr;
}}
const uint8_t* glyph(const char* s) {{ const Glyph* g = find(s); return g ? g->shades : nullptr; }}
bool line_may_end(const char* s, size_t at) {{
    if (!at || is_lead(s[at - 1])) return false; // inside a letter
    const Glyph* next = find(s + at);
    const Glyph* last = at > 1 ? find(s + at - 2) : nullptr;
    if (next) return next->ends == 1;
    return last && last->ends < 2 && uint8_t(s[at]) > ' ' && !std::strchr(".,:;!?)", s[at]);
}}

bool cyrillic() {{ return {" || ".join(f"language == {LANGUAGES.index(c) + 1}" for c in CYRILLIC_LANGUAGES)}; }}
void set_language(unsigned n) {{ language = n <= {len(LANGUAGES)} ? n : 0; }}
const char* tr(const char* text) {{
    if (!language || !text || !*text) return text;
    size_t low = 0, high = sizeof rows / sizeof *rows;
    while (low < high) {{
        const size_t at = (low + high) / 2;
        const int way = std::strcmp(text, rows[at][0]);
        if (!way) return rows[at][language];
        if (way < 0) high = at; else low = at + 1;
    }}
    return text;
}}
}} // namespace mq
""", encoding="utf-8", newline="\n")
    path = core / "math_util.h"
    path.write_text(replaced(path.read_text(encoding="utf-8"), "inline size_t str_len(const char* s) {",
                             "// tools/quest.py's tr.cpp: a text in the language set (0 English).\nvoid set_language(unsigned n);\n"
                             "bool cyrillic(); // the language set has that alphabet\n"
                             "const char* tr(const char* text);\n"
                             "// A Chinese, Japanese or Korean letter is two bytes: its 12 x 12 shades, and where a line may end.\n"
                             "inline bool is_lead(char c) { return uint8_t(c) >= 0x80 && uint8_t(c) < 0xA0; }\n"
                             "const uint8_t* glyph(const char* s);\nbool line_may_end(const char* s, size_t at);\n\ninline size_t str_len(const char* s) {", "math_util.h"),
                    encoding="utf-8", newline="\n")
    for name in ("renderer.cpp", "engine.cpp"):
        path = core / name
        text = path.read_text(encoding="utf-8")

        def piece(m):
            key = m.group(1)
            whole = key == key.strip() and not key.endswith((":", "(", "K", "+"))
            return f'tr("{key}")' if key in tables["fr"] and not (whole and name == "engine.cpp") else m.group(0)

        def begun(m): # char x[12] = "BAR "; with room for a longer word
            return f'{m.group(1)}char {m.group(2)}[{m.group(3)} + 16]; str_copy({m.group(2)}, sizeof({m.group(2)}), tr("{m.group(4)}"));' if m.group(4) in tables["fr"] else m.group(0)
        text = re.sub(r'(?m)^( +)char (\w+)\[(\d+)\] = "([^"\\\n]*)";', begun, text)
        text = re.sub(r'(?m)^ *(?:if \([^;"]*\) |else )?str_(?:append|copy)\(.*$', lambda m: re.sub(r'(?<!tr\()"([^"\\\n]*)"', piece, m.group(0)), text)
        if name == "renderer.cpp":
            text = replaced(text, "    void draw_char(int x, int y, char c, uint32_t col, int scale = 1) {\n",
                            EASTERN + ACCENTS + "    void draw_char(int x, int y, char c, uint32_t col, int scale = 1) {\n"
                            "        if (uint8_t(c) > 0xA0) { draw_accented(x, y, uint8_t(c), col, scale); return; }\n", name)
            text = replaced(text, "class Canvas {\n", CYRILLIC_GLYPHS + "\nclass Canvas {\n", name)
            text = replaced(text, "        int line = 0;\n        size_t pos = 0;\n", "        int line = 0;\n        size_t pos = 0;\n"
                            "        bool tall = false;\n        for (const char* c = s; *c; ++c) tall |= is_lead(*c);\n", name)
            for line in ("        if (!s || !*s) return 0;\n", "        if (!s) return;\n        int cx = x;\n",
                         "        if (!s || max_cols <= 0) return;\n"):
                text = replaced(text, line, "        s = tr(s);\n" + line, name)
            for old, new in (DRAW, WRAP, PITCH):
                text = replaced(text, old, new, name)
        path.write_text(text, encoding="utf-8", newline="\n")


def prepare(root=ROOT):
    clone, out = Path(root) / "build/deps/mpc-quest", Path(root) / "build/quest"
    stamp = REVISION_FULL + "\n" + Path(__file__).read_text(encoding="utf-8")
    languages = {code: (Path(root) / f"tools/quest_{code}.json").read_text(encoding="utf-8") for code in LANGUAGES}
    stamp += "".join(languages.values()) + (ROOT / "tools/quest_glyphs.txt").read_text(encoding="utf-8")
    if (out / "stamp").is_file() and (out / "stamp").read_text(encoding="utf-8") == stamp:
        return
    fetch(clone)
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(clone / "src/core", out / "src/core")
    shutil.copytree(clone / "tests", out / "tests")
    shutil.copytree(clone / "cartridges", out / "cartridges")
    shutil.copy(clone / "LICENSE", out / "LICENSE")
    for name, old, new in LABELS:
        path = out / "src/core" / name
        text = path.read_text(encoding="utf-8")
        path.write_text(replaced(text, old, new, name), encoding="utf-8", newline="\n")
    languages = {code: json.loads(text) for code, text in languages.items()}
    letters = glyphs()
    screens(out / "src/core", {code: texts["screens"] for code, texts in languages.items()}, letters)
    for path in sorted((out / "cartridges").glob("*/cartridge.json")):
        cartridge = json.loads(path.read_text(encoding="utf-8"))
        for code, texts in languages.items():
            text = json.dumps(translated(cartridge, texts["exercises"]), ensure_ascii=False, indent=1) + "\n"
            path.with_name(f"cartridge.{code}.json").write_bytes(b"\n".join(encoded(line, letters[code]) for line in text.split("\n")))
    g = generator(clone)
    for cartridge, hits in drums(g).items():
        for name, samples in hits.items():
            path = out / "cartridges" / cartridge / "kits" / (name + ".wav")
            g.write_wav_mono(path, samples, target_peak=peak(path))
    for cartridge, text in LICENCES.items():
        (out / "cartridges" / cartridge / "LICENSE.txt").write_text(text, encoding="utf-8", newline="\n")
    (out / "stamp").write_text(stamp, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    prepare()
