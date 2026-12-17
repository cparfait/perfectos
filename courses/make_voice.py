#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Check Perfect'OS's course files and make their voice.

    python3 courses/make_voice.py --check courses/fr/*.json
    python3 courses/make_voice.py courses/fr/premier-beat.json --model fr_FR-voice.onnx [--piper piper]
    python3 courses/make_voice.py courses/ja/*.json --engine kokoro --voice jf_alpha
    python3 courses/make_voice.py courses/ko/*.json --engine supertonic --voice F1

--check validates every course: the JSON, each step's control against the lesson
engine's names (src/melodee/shell/lesson.h, base/src/surface/controls.h), and that
every term a step names is in the language's docs/<language>/glossaire.md. It needs nothing else.

Without --check, each step's `voix` text is spoken by Piper into
build/voice/<language>/<course>/NN.wav, NN the step over the whole course from 01 (Piper's own
rate, mono); the release ships them in autorun/perfectos/lessons/. The voice model
is not part of the repository; pass the .onnx of a Piper voice whose licence fits. Chinese and Japanese have no Piper voice
that may be shipped: --engine kokoro (pip install kokoro misaki[ja,zh] soundfile) speaks them, and --engine
supertonic (pip install supertonic soundfile) Korean.

courses/prononciation/<language>.json, where there is one, says how to spell the names printed on the MPC for that
voice ("Shift": "Szift"): whole words, the longest first, in one pass. The courses keep the real names.
"""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
TYPES = {"Wait", "Count", "Button", "Pad", "Knob", "Wheel", "Push", "Etat"}
STATES = {"libre", "explication", "slices>=4", "stems_done"}


def enum_names(path, enum):
    text = (ROOT / path).read_text(encoding="utf-8")
    body = re.search(r"enum class " + enum + r"\b[^{]*\{(.*?)\};", text, re.S).group(1)
    body = re.sub(r"//[^\n]*", "", body)
    return {name.strip() for name in body.split(",") if name.strip() and name.strip() != "Count"}


def glossary_terms(folder):
    # One glossary for the guide and the lessons: docs/<language>/glossaire.md (courses/fr -> docs/fr).
    # courses/en names the French glossary's terms too (the same steps): docs/fr/glossaire.md where docs/en has none.
    path = ROOT / "docs" / folder.name / "glossaire.md"
    text = (path if path.exists() else ROOT / "docs/fr/glossaire.md").read_text(encoding="utf-8")
    words = re.findall(r"^\*\*([^*]+)\*\*", text, re.M)
    slug = lambda w: re.sub(r"[^a-z0-9]+", "-", w.lower()
                            .translate(str.maketrans("àâäéèêëîïôöùûüç", "aaaeeeeiioouuuc"))).strip("-")
    terms = set()
    for word in words:
        terms.add(slug(word))
        terms.add(slug(word.split("(")[0]))
    return terms | {"mono-poly", "mute-solo", "enregistrement", "decompte", "velocite", "zero-crossing"}


def steps(course):
    for lesson in course["lecons"]:
        for n, step in enumerate(lesson["etapes"], 1):
            yield lesson["id"], n, step


def check(paths):
    buttons = enum_names("base/src/surface/controls.h", "SurfaceButton")
    pages = enum_names("src/melodee/shell/ui_state.h", "PageId")
    errors = 0
    for path in paths:
        path = Path(path)
        course = json.loads(path.read_text(encoding="utf-8"))
        terms = glossary_terms(path.parent)
        for lesson, n, step in steps(course):
            where = f"{path.name} {lesson} step {n}"
            control = step.get("controle", {})
            kind = control.get("type")
            problems = []
            if not step.get("geste") or not step.get("voix"):
                problems.append("needs geste and voix")
            if kind not in TYPES:
                problems.append(f"unknown type {kind!r}")
            if kind == "Button" and control.get("id") not in buttons:
                problems.append(f"unknown button {control.get('id')!r}")
            if kind == "Pad" and not 0 <= int(control.get("id", -1)) <= 15:
                problems.append("pad id must be 0-15")
            if kind == "Knob" and not 0 <= int(control.get("id", -1)) <= 2:
                problems.append("knob id must be 0-2")
            if kind == "Etat" and control.get("quoi") not in STATES:
                problems.append(f"unknown state {control.get('quoi')!r}")
            if "avec" in control and control["avec"] not in buttons:
                problems.append(f"unknown held button {control['avec']!r}")
            if "page" in control and control["page"] not in pages:
                problems.append(f"unknown page {control['page']!r}")
            for term in step.get("termes", []):
                if term not in terms:
                    problems.append(f"term {term!r} is not in glossaire.md")
            for problem in problems:
                print(f"{where}: {problem}")
            errors += len(problems)
        count = sum(1 for _ in steps(course))
        print(f"{path.name}: {len(course['lecons'])} lessons, {count} steps")
    return errors


def spoken(text, language):
    """`text` with the names the language's voice would misread spelled for it (courses/prononciation/)."""
    path = ROOT / "courses/prononciation" / f"{language}.json"
    if not path.is_file():
        return text
    names = json.loads(path.read_text(encoding="utf-8"))
    either = "|".join(re.escape(name) for name in sorted(names, key=len, reverse=True))
    # Whole words: "On" is not in "Once". A Latin letter next to a Chinese or Hangul one is still a word's edge.
    return re.sub(r"(?<![A-Za-zÀ-ɏ0-9])(?:%s)(?![A-Za-zÀ-ɏ0-9])" % either, lambda m: names[m.group(0)], text)


def piper_voice(arguments, language):
    try:  # piper1-gpl's Python package: the model loaded once; else the program, once a step
        import wave
        from piper import PiperVoice, SynthesisConfig
        voice, how = PiperVoice.load(arguments.model), SynthesisConfig(speaker_id=arguments.speaker)

        def say(text, wav):
            with wave.open(str(wav), "wb") as file:
                voice.synthesize_wav(text, file, syn_config=how)
        return say
    except ImportError:
        pass

    def say(text, wav):
        # Piper reads its text as the system's encoding unless told: on Windows an "é" came in as "Ã©" and was
        # spoken "A tilde copyright". Force UTF-8 on its side as on ours.
        env = dict(os.environ, PYTHONUTF8="1", PYTHONIOENCODING="utf-8")
        subprocess.run([arguments.piper, "--model", arguments.model, "--output_file", str(wav)]
                       + (["--speaker", str(arguments.speaker)] if arguments.speaker is not None else []),
                       input=text.encode("utf-8"), check=True, env=env)
    return say


def save(wav, sound, rate):
    """Writes the sound as loud as Piper's (a peak near full scale); 44.1 kHz is halved, half the room on the card."""
    import numpy
    import soundfile
    if rate == 44100:
        sound, rate = numpy.fft.irfft(numpy.fft.rfft(sound[:len(sound) // 2 * 2])[:len(sound) // 4 + 1], len(sound) // 2) / 2, 22050
    soundfile.write(wav, sound * (0.95 / max(abs(sound).max(), 1e-6)), rate, subtype="PCM_16")


def kokoro_voice(arguments, language):
    import numpy
    from kokoro import KPipeline
    # v1.1-zh says the English words inside Chinese (Seq Record, Stems) right; the first model garbles them
    model = "hexgrad/Kokoro-82M-v1.1-zh" if language == "zh" else "hexgrad/Kokoro-82M"
    english = KPipeline(lang_code="a", repo_id=model, model=False)  # the English words inside Chinese
    pipeline = KPipeline(lang_code={"zh": "z", "ja": "j"}[language], repo_id=model,
                         **({"en_callable": lambda word: next(english(word)).phonemes} if language == "zh" else {}))

    def say(text, wav):
        parts = []
        for sentence in re.split(r"(?<=[。！？])\s*", text):  # one at a time: a long text is cut short
            if sentence.strip():
                parts += [piece.audio.numpy() for piece in pipeline(sentence, voice=arguments.voice, speed=arguments.speed)]
                parts.append(numpy.zeros(4800, numpy.float32))  # 0.2 s at 24 kHz
        save(wav, numpy.concatenate(parts[:-1]), 24000)
    return say


def supertonic_voice(arguments, language):
    from supertonic import TTS
    engine = TTS(auto_download=True)
    style = engine.get_voice_style(voice_name=arguments.voice)

    def say(text, wav):
        sound, _ = engine.synthesize(text, voice_style=style, lang=language, total_steps=12, speed=arguments.speed)
        save(wav, sound.squeeze(), engine.sample_rate)
    return say


def speak(path, say, missing):
    course = json.loads(Path(path).read_text(encoding="utf-8"))
    language = Path(path).parent.name
    out = ROOT / "build/voice" / language / course["id"]
    out.mkdir(parents=True, exist_ok=True)
    # Numbered over the whole course from 01, as the engine counts its steps (tools/lesson_courses.py).
    for number, (_, _, step) in enumerate(steps(course), 1):
        wav = out / f"{number:02d}.wav"
        if missing and wav.is_file():
            continue
        say(spoken(step["voix"], language), wav)
        print(wav.relative_to(ROOT), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("courses", nargs="+")
    parser.add_argument("--check", action="store_true", help="validate only")
    parser.add_argument("--model", help="a Piper voice (.onnx)")
    parser.add_argument("--piper", default="piper", help="the piper program")
    parser.add_argument("--missing", action="store_true", help="only the steps that have no file yet")
    parser.add_argument("--engine", choices=("piper", "kokoro", "supertonic"), default="piper")
    parser.add_argument("--voice", help="the voice's name (kokoro, supertonic)")
    parser.add_argument("--speed", type=float, default=1.0, help="kokoro, supertonic")
    parser.add_argument("--speaker", type=int, help="the speaker of a voice with several (es_ES-sharvard: 1, the woman)")
    arguments = parser.parse_args()
    errors = check(arguments.courses)
    if errors:
        sys.exit(f"{errors} problem(s)")
    if arguments.check:
        return
    if not (arguments.model if arguments.engine == "piper" else arguments.voice):
        sys.exit("--model: the Piper voice to speak with; --voice with another --engine")
    make = {"piper": piper_voice, "kokoro": kokoro_voice, "supertonic": supertonic_voice}[arguments.engine]
    say = make(arguments, Path(arguments.courses[0]).parent.name)  # one language at a time
    for path in arguments.courses:
        speak(path, say, arguments.missing)


if __name__ == "__main__":
    main()
