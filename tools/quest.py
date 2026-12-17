#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""MPC Quest (mattaereal, MIT) for Perfect'OS: its portable core and its cartridges, from a pinned commit, into build/quest.

  build/quest/src/core    src/core, its way out worded for Perfect'OS (LABELS); src/platform (its own screen, audio and
                          MIDI drivers) is left out. The Makefile builds it, src/melodee/quest/quest.cpp runs it.
  build/quest/tests       its core tests, for tests/test_quest.py
  build/quest/cartridges  its three cartridges, each with a LICENSE.txt. tools/make_release.py ships them.

Cartridges 01 and 02 have drum hits taken from Dirt-Samples, which has no licence. Those hits are left out; new ones are
synthesized in their place by MPC Quest's own generator (tools/gen_genre_packs.py, MIT), at the level of the ones they
replace. Every sound of cartridge 03 is that generator's: running it gives its files bit for bit (tests/test_quest.py).
"""
import importlib.util
from pathlib import Path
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


def prepare(root=ROOT):
    clone, out = Path(root) / "build/deps/mpc-quest", Path(root) / "build/quest"
    stamp = REVISION_FULL + "\n" + Path(__file__).read_text(encoding="utf-8")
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
        if text.count(old) != 1:
            raise RuntimeError(f"MPC Quest's {name} changed: {old} found {text.count(old)} times")
        path.write_text(text.replace(old, new), encoding="utf-8", newline="\n")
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
