#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Check Perfect'OS's course files and make their voice with Piper.

    python3 courses/make_voice.py --check courses/fr/*.json
    python3 courses/make_voice.py courses/fr/premier-beat.json --model fr_FR-voice.onnx [--piper piper]

--check validates every course: the JSON, each step's control against the lesson
engine's names (src/melodee/shell/lesson.h, base/src/surface/controls.h), and that
every term a step names is in the language's docs/<language>/glossaire.md. It needs nothing else.

Without --check, each step's `voix` text is spoken by Piper into
build/voice/<language>/<course>/NN.wav, NN the step over the whole course from 01 (Piper's own
rate, mono); the release ships them in autorun/perfectos/lessons/. The voice model
is not part of the repository; pass the .onnx of a Piper voice whose licence fits.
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


def speak(path, model, piper, speaker=None):
    course = json.loads(Path(path).read_text(encoding="utf-8"))
    out = ROOT / "build/voice" / Path(path).parent.name / course["id"]
    out.mkdir(parents=True, exist_ok=True)
    # Numbered over the whole course from 01, as the engine counts its steps (tools/lesson_courses.py).
    for number, (_, _, step) in enumerate(steps(course), 1):
        wav = out / f"{number:02d}.wav"
        # Piper reads its text as the system's encoding unless told: on Windows an "é" came in as "Ã©" and was
        # spoken "A tilde copyright". Force UTF-8 on its side as on ours.
        env = dict(os.environ, PYTHONUTF8="1", PYTHONIOENCODING="utf-8")
        subprocess.run([piper, "--model", model, "--output_file", str(wav)] + (["--speaker", str(speaker)] if speaker is not None else []),
                       input=step["voix"].encode("utf-8"), check=True, env=env)
        print(wav.relative_to(ROOT))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("courses", nargs="+")
    parser.add_argument("--check", action="store_true", help="validate only")
    parser.add_argument("--model", help="a Piper voice (.onnx)")
    parser.add_argument("--piper", default="piper", help="the piper program")
    parser.add_argument("--speaker", type=int, help="the speaker of a voice with several (es_ES-sharvard: 1, the woman)")
    arguments = parser.parse_args()
    errors = check(arguments.courses)
    if errors:
        sys.exit(f"{errors} problem(s)")
    if arguments.check:
        return
    if not arguments.model:
        sys.exit("--model: the Piper voice to speak with")
    for path in arguments.courses:
        speak(path, arguments.model, arguments.piper, arguments.speaker)


if __name__ == "__main__":
    main()
