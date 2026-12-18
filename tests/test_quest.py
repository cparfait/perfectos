#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""MPC Quest in Perfect'OS (tools/quest.py, src/melodee/quest), against build/quest.

Anywhere: the translations are whole and fit the game's buffers, the cartridges have their licences, the kick, snare and hi-hat on pads 1 to 3, cartridge 03's sounds are the
generator's bit for bit, and no drum hit of Dirt-Samples is left. In the melodee-builder image (linux/arm64), also MPC
Quest's own core tests and build/melodee --quest-check: opened over a playing project, left, the project unchanged.
Runs: python3 tests/test_quest.py.
"""
import json
from pathlib import Path
import platform
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import quest
BUILD = ROOT / "build/quest"
SOURCE = ROOT / "build/deps/mpc-quest"
CARTRIDGES = ("01-day-one-beats", "02-chop-and-melody", "03-modern-grooves")
# The hits MPC Quest took from Dirt-Samples (its LICENSE.txt files).
OWN = ("hat_alt", "perc", "ride", "rim", "tom_hi", "tom_lo")
DIRT = {"01-day-one-beats": OWN, "02-chop-and-melody": OWN + ("kick", "snare", "hat_closed", "hat_open", "kick_808", "clap")}
LANGUAGES = ("fr", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt")
# The letters an exercise's text may have (src/core/types.h, less its end).
ROOM = {"title": 35, "subtitle": 47, "tip": 95, "scenario": 45, "what": 91, "when": 91, "label": 27, "cue": 43}
ON_DEVICE_IMAGE = platform.system() == "Linux" and platform.machine() == "aarch64"


def wavs(folder):
    return {p.name: p.read_bytes() for p in Path(folder).rglob("*.wav")}


class Translations(unittest.TestCase):
    def setUp(self):
        self.tables = {code: json.loads((ROOT / f"tools/quest_{code}.json").read_text(encoding="utf-8")) for code in LANGUAGES}

    def test_each_language_has_every_text(self):
        for code in LANGUAGES:
            for part in ("exercises", "screens"):
                self.assertEqual(set(self.tables["fr"][part]), set(self.tables[code][part]), f"{code} {part}")

    def test_a_key_label_fits_its_third_of_the_screen(self):
        letters = quest.glyphs()
        for code, table in self.tables.items():
            for english, text in table["screens"].items():
                width = len(quest.encoded(text, letters[code])) # in letters of six pixels
                if english[:3] in ("B1:", "B2:", "B3:") and "|" not in english and english != "B1: BACK TO HUB":
                    self.assertLessEqual(width, 17, f"{code}: {text}")

    @unittest.skipUnless(BUILD.is_dir(), "build/quest is missing: python3 tools/quest.py")
    def test_the_exercises_fit(self):
        def texts(value):
            for key, item in value.items() if isinstance(value, dict) else enumerate(value):
                if isinstance(item, (dict, list)):
                    yield from texts(item)
                elif key in ROOM:
                    yield key, item
        for path in BUILD.glob("cartridges/*/cartridge.*.json"):
            english = json.loads(path.with_name("cartridge.json").read_text(encoding="utf-8"))["lessons"]
            lessons = json.loads(path.read_text(encoding="latin-1"))["lessons"] # its bytes are the game's
            self.assertNotEqual(english, lessons, path)
            for key, text in texts(lessons):
                self.assertLessEqual(len(text.encode("latin-1")), ROOM[key], f"{path}: {text}")


@unittest.skipUnless(BUILD.is_dir() and SOURCE.is_dir(), "build/quest is missing: python3 tools/quest.py")
class Cartridges(unittest.TestCase):
    def test_each_has_its_licence(self):
        for name in CARTRIDGES:
            self.assertIn("mattaereal", (BUILD / "cartridges" / name / "LICENSE.txt").read_text(encoding="utf-8"))
        self.assertIn("MIT License", (BUILD / "LICENSE").read_text(encoding="utf-8"))

    def test_kick_snare_hat_are_on_pads_1_to_3(self):
        for name in CARTRIDGES:
            kit = json.loads((BUILD / "cartridges" / name / "cartridge.json").read_text(encoding="utf-8"))["kit"]
            first = {int(k["pad"]): json.dumps(k).lower() for k in kit if int(k["pad"]) < 3}
            for pad, word in enumerate(("kick", "snare", "hat")):
                self.assertIn(word, first[pad], name)

    def test_every_sound_a_cartridge_names_is_there(self):
        for name in CARTRIDGES:
            folder = BUILD / "cartridges" / name
            text = json.loads((folder / "cartridge.json").read_text(encoding="utf-8"))
            named = {str(v) for k in text["kit"] + text["backing_kit"] for v in k.values() if str(v).endswith(".wav")}
            self.assertTrue(named, name)
            for wav in named:
                self.assertTrue(list(folder.rglob(Path(wav).name)), f"{name}: {wav}")

    def test_no_dirt_samples_hit_is_left(self):
        for name, files in DIRT.items():
            ours, theirs = wavs(BUILD / "cartridges" / name), wavs(SOURCE / "cartridges" / name)
            for file in files:
                self.assertNotEqual(ours[file + ".wav"], theirs[file + ".wav"], f"{name}/{file}")

    def test_cartridge_03_is_the_generators(self):
        with tempfile.TemporaryDirectory() as temporary:
            copy = Path(temporary) / "mpc-quest"
            shutil.copytree(SOURCE, copy, ignore=shutil.ignore_patterns(".git", "docs", "web"))
            for path in (copy / "cartridges/03-modern-grooves").rglob("*.wav"):
                path.unlink()
            subprocess.run([sys.executable, "tools/gen_genre_packs.py"], cwd=copy, check=True, capture_output=True)
            made = wavs(copy / "cartridges/03-modern-grooves")
        self.assertTrue(made)
        self.assertEqual(made, wavs(BUILD / "cartridges/03-modern-grooves"))


@unittest.skipUnless(ON_DEVICE_IMAGE and BUILD.is_dir(), "needs the melodee-builder image (linux/arm64)")
class Runs(unittest.TestCase):
    def test_its_core_tests_pass(self):
        with tempfile.TemporaryDirectory() as temporary:
            program = Path(temporary) / "core"
            sources = sorted(str(p) for p in (BUILD / "src/core").glob("*.cpp"))
            subprocess.run(["g++", "-std=c++17", "-O2", "-w", str(BUILD / "tests/test_core.cpp"), *sources, "-o", str(program)],
                           cwd=BUILD, check=True)
            run = subprocess.run([str(program)], cwd=BUILD, capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout[-2000:] + run.stderr[-2000:])

    @unittest.skipUnless((ROOT / "build/melodee").is_file(), "build/melodee is missing: make")
    def test_the_project_is_as_it_was(self):
        with tempfile.TemporaryDirectory() as temporary:
            run = subprocess.run([str(ROOT / "build/melodee"), "--quest-check", temporary], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    @unittest.skipUnless((ROOT / "build/melodee").is_file(), "build/melodee is missing: make")
    def test_the_language_cards_stay_over_the_start_project(self):
        with tempfile.TemporaryDirectory() as temporary:
            run = subprocess.run([str(ROOT / "build/melodee"), "--start-check", temporary], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)


if __name__ == "__main__":
    unittest.main()
