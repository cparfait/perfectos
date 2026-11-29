#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Make the loops Perfect'OS's courses load (05 Sampler, 06 Stems), drawn from nothing here, so they are free
to ship: build/loops/Lesson Drum Loop.wav (drums) and build/loops/Lesson Stems Loop.wav (drums, bass, chords and
a voice spoken by Piper, for Stems to separate). 90 BPM, four bars, 44.1 kHz stereo 16-bit. Released under CC0.

    python3 tools/make_lesson_loops.py --model fr_FR-tom-medium.onnx [--piper piper]

tools/make_release.py ships them in autorun/perfectos/lessons/loops; Perfect'OS copies them into the card's
PerfectOS/Samples at start (shell/sample_library.cpp).
"""
import argparse
import os
from pathlib import Path
import subprocess
import tempfile
import wave

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
RATE, BPM, BARS = 44100, 90, 4
BEAT = 60 / BPM
LENGTH = int(RATE * BEAT * 4 * BARS)
rng = np.random.default_rng(90)


def env(n, decay):
    return np.exp(-np.arange(n) / (decay * RATE))


def kick():
    n = int(0.45 * RATE)
    t = np.arange(n) / RATE
    freq = 45 + 75 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(freq) / RATE) * env(n, 0.18) * 0.95


def snare():
    n = int(0.3 * RATE)
    t = np.arange(n) / RATE
    noise = rng.standard_normal(n) * env(n, 0.07)
    tone = np.sin(2 * np.pi * 185 * t) * env(n, 0.05)
    return (noise * 0.45 + tone * 0.5) * 0.8


def hat(open_=False):
    n = int((0.25 if open_ else 0.05) * RATE)
    noise = rng.standard_normal(n)
    noise = np.diff(noise, prepend=0)  # brighter: a first difference as a high-pass
    return noise * env(n, 0.08 if open_ else 0.012) * 0.22


def place(track, sound, at):
    start = int(at * RATE)
    end = min(LENGTH, start + len(sound))
    if start < LENGTH:
        track[start:end] += sound[: end - start]


def drums():
    out = np.zeros(LENGTH)
    for bar in range(BARS):
        b = bar * 4 * BEAT
        for at in (0, 1.5, 2.5) if bar % 2 else (0, 2.5):
            place(out, kick(), b + at * BEAT)
        for at in (1, 3):
            place(out, snare(), b + at * BEAT)
        for eighth in range(8):
            place(out, hat(open_=eighth == 7 and bar % 2 == 1), b + eighth * BEAT / 2)
    return out


def note(freq, seconds, wave_="saw", decay=None):
    n = int(seconds * RATE)
    t = np.arange(n) / RATE
    if wave_ == "sine":
        tone = np.sin(2 * np.pi * freq * t)
    else:
        tone = sum(np.sin(2 * np.pi * freq * k * t) / k for k in range(1, 12))  # a soft saw
    fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.01 * RATE))
    return tone * fade * (env(n, decay) if decay else 1)


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / RATE)
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):  # one pole, twice
        acc = (1 - a) * v + a * acc
        y[i] = acc
    acc = 0.0
    for i, v in enumerate(y):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


CHORDS = [(57, (57, 60, 64)), (53, (53, 57, 60)), (48, (55, 60, 64)), (55, (55, 59, 62))]  # Am F C G


def midi(n):
    return 440 * 2 ** ((n - 69) / 12)


def bass_and_chords():
    bass = np.zeros(LENGTH)
    pad = np.zeros(LENGTH)
    for bar, (root, chord) in enumerate(CHORDS):
        b = bar * 4 * BEAT
        for at, length in ((0, 0.9), (1.5, 0.4), (2, 0.9), (3.5, 0.4)):
            place(bass, note(midi(root - 24), length * BEAT, "saw", 0.3) * 0.5, b + at * BEAT)
        for n in chord:
            place(pad, note(midi(n), 4 * BEAT, "saw") * 0.07, b)
    return lowpass(bass, 400), lowpass(pad, 1800)


def voice(model, piper):
    with tempfile.TemporaryDirectory() as folder:
        out = Path(folder) / "voice.wav"
        env_ = dict(os.environ, PYTHONUTF8="1", PYTHONIOENCODING="utf-8")
        subprocess.run([piper, "--model", model, "--output_file", str(out)], input="Perfect O.S. Sample, découpe et rejoue.".encode("utf-8"),
                       check=True, env=env_, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with wave.open(str(out)) as w:
            rate, frames = w.getframerate(), w.readframes(w.getnframes())
        x = np.frombuffer(frames, dtype=np.int16).astype(float) / 32768
        x = np.interp(np.arange(0, len(x), rate / RATE), np.arange(len(x)), x)  # to 44.1 kHz
    track = np.zeros(LENGTH)
    place(track, x * 0.9, 0.5 * BEAT)
    place(track, x * 0.9, 8.5 * BEAT)
    return track


def write(path, left, right=None):
    right = left if right is None else right
    peak = max(np.abs(left).max(), np.abs(right).max(), 1e-9)
    stereo = np.stack([left, right], axis=1) / peak * 0.89  # about -1 dBFS
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(RATE)
        w.writeframes((stereo * 32767).astype("<i2").tobytes())
    print(f"wrote {path.relative_to(ROOT)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--model", required=True, help="a Piper voice (.onnx) for the Stems loop's vocal")
    parser.add_argument("--piper", default="piper")
    args = parser.parse_args()
    out = ROOT / "build/loops"
    d = drums()
    write(out / "Lesson Drum Loop.wav", d)
    bass, pad = bass_and_chords()
    v = voice(args.model, args.piper)
    write(out / "Lesson Stems Loop.wav", d * 0.8 + bass + pad * 0.9 + v * 0.8, d * 0.8 + bass + pad * 1.1 + v * 0.8)


if __name__ == "__main__":
    main()
