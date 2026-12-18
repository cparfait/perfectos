#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Write src/melodee/shell/lesson_courses.h from Perfect'OS's courses (courses/fr/*.json).

    python3 tools/lesson_courses.py

Each course becomes one lesson of the engine (shell/lesson.h): its lessons' steps one after
the other, on one project, so a sample loaded early is still there to chop and separate. The
step's `geste` is the header's words, its `controle` the control. The spoken `voix` is not in
the binary: courses/make_voice.py makes one WAV a step, played from the card
(autorun/perfectos/lessons/<course>/<step>.wav, step counted from 01 over the whole course).
"""
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
COURSES = sorted((ROOT / "courses/fr").glob("*.json"))
LANGUAGES = ["en", "fr", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt"]  # Settings::language's order (shell/settings.h language_codes)
# courses/<language>: the same courses in other words (titles and voice), the same steps as courses/fr; a language
# without a course yet shows its English title.
OUT = ROOT / "src/melodee/shell/lesson_courses.h"
ORDER = []  # the order on LEARN: by id (00-bienvenue, 01-la-machine ...)
STATES = {"libre": "Free", "explication": "Talk", "slices>=4": "Slices", "stems_done": "Stems"}


def c_string(text):
    if not re.fullmatch(r"[ -~]*", text):
        raise SystemExit(f"{text!r}: the header's words must be plain ASCII")
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'


def c_utf8(text):
    # A UTF-8 string as C escapes, so the header stays ASCII.
    out = ""
    for byte in text.encode("utf-8"):
        ch = chr(byte)
        out += ch if 32 <= byte < 127 and ch not in '"\\' else f'\\x{byte:02x}" "'
    return '"' + out + '"'


def step_code(step):
    control = step["controle"]
    kind = control["type"]
    if not 0 < len(step["geste"]) <= 16:
        raise SystemExit(f"{step['geste']!r}: the header shows 1 to 16 characters")
    words = c_string(step["geste"])
    with_ = f"w(B::{control['avec']})" if "avec" in control else "-1"
    page = f"PageId::{control['page']}" if "page" in control else "PageId::Count"
    if kind in ("Wait", "Count", "Wheel", "Push"):
        ident = "0"
    elif kind == "Button":
        ident = f"b(B::{control['id']})"
    elif kind in ("Pad", "Knob"):
        ident = str(int(control["id"]))
    elif kind == "Etat":
        kind, ident = "State", f"uint8_t(LessonState::{STATES[control['quoi']]})"
    else:
        raise SystemExit(f"unknown control type {kind!r}")
    lit = sum(1 << (int(n) - 1) for n in step.get("pads", []))  # the pads the voice names, lit (shell/lesson.h)
    if any(not 1 <= int(n) <= 16 for n in step.get("pads", [])):
        raise SystemExit(f"{step['geste']!r}: pads are 1 to 16")
    return f"        {{{words}, K::{kind}, {ident}, {with_}, {page}, {lit:#06x}}},"


def main():
    courses = [json.loads(p.read_text(encoding="utf-8")) for p in COURSES]
    same = lambda c: [(s["geste"], s["controle"], s.get("pads")) for l in c["lecons"] for s in l["etapes"]]
    titles = {language: {} for language in LANGUAGES}
    for course in courses:
        titles["fr"][course["id"]] = course["titre"]
        for language in LANGUAGES:
            path = ROOT / "courses" / language / f"{course['id']}.json"
            if language == "fr" or not path.is_file():
                continue
            other = json.loads(path.read_text(encoding="utf-8"))
            if other["id"] != course["id"] or same(other) != same(course):
                raise SystemExit(f"courses/{language}/{course['id']}.json: its steps must be the French ones")
            titles[language][course["id"]] = other["titre"]
    english = {cid: {"titre": title} for cid, title in titles["en"].items()}
    courses.sort(key=lambda c: (ORDER.index(c["id"]) if c["id"] in ORDER else len(ORDER), c["id"]))
    lines = ["// SPDX-License-Identifier: AGPL-3.0-only",
             "// Perfect'OS's courses (courses/fr/*.json) as lessons of shell/lesson.h.",
             "// Written by tools/lesson_courses.py; run it again rather than editing this file.",
             "#pragma once",
             "// Included by shell/lesson.h, after LessonStep and Lesson.",
             "",
             "namespace melodee {",
             "",
             f"constexpr unsigned course_count = {len(courses)};",
             "",
             "inline const Lesson& course_at(unsigned n) {",
             "    using K = LessonKind;",
             "    using B = SurfaceButton;",
             "    constexpr auto b = [](B button) { return uint8_t(button); };",
             "    constexpr auto w = [](B button) { return int8_t(button); };"]
    for n, course in enumerate(courses):
        lines.append(f"    // {course['titre']}: " + ", ".join(lesson["titre"] for lesson in course["lecons"]) + ".")
        lines.append(f"    static const LessonStep c{n}[] {{")
        count = 0
        for lesson in course["lecons"]:
            for step in lesson["etapes"]:
                lines.append(step_code(step))
                count += 1
        if count > 255:
            raise SystemExit(f"{course['id']}: {count} steps, the engine counts to 255")
        lines.append("    };")
    lines.append("    static const Lesson courses[course_count] {")
    for n, course in enumerate(courses):
        name = english[course["id"]]["titre"].encode("ascii", "replace").decode()
        lines.append(f"        {{{c_string(name)}, {int(course['minutes'])}, c{n}, uint8_t(sizeof(c{n}) / sizeof(c{n}[0]))}},")
    lines += ["    };",
              "    return courses[n % course_count];",
              "}",
              "",
              "// A course's title on LEARN in the lessons' language (Settings::language), UTF-8.",
              "inline const char* course_title(unsigned n, unsigned language) {",
              "    static const char* const titles[%d][course_count] {" % len(LANGUAGES)]
    for language in LANGUAGES:
        lines.append("        {" + ", ".join(c_utf8(titles[language].get(c["id"], titles["en"][c["id"]])) for c in courses) + "},")
    lines += ["    };",
              "    return titles[language %% %d][n %% course_count];" % len(LANGUAGES),
              "}",
              "",
              "// The folder of the course's voice: autorun/perfectos/lessons/<en|fr>/<this>/<step>.wav.",
              "inline const char* course_id(unsigned n) {",
              "    static const char* const ids[course_count] {" + ", ".join(c_string(c["id"]) for c in courses) + "};",
              "    return ids[n % course_count];",
              "}",
              "",
              "} // namespace melodee",
              ""]
    OUT.write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print(f"wrote {OUT.relative_to(ROOT)}: {len(courses)} courses")


if __name__ == "__main__":
    main()
