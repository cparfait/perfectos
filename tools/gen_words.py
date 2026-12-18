# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""Makes src/melodee/ui/words_tables.cpp from src/melodee/ui/words/<code>.txt (the screen's words, ui/words.h).
Each line "English => word" also gives its capitals, made here: the MPC's C library knows no accented ones."""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "src/melodee/ui"
CODES = re.search(r'language_codes\[language_count\] \{(.*?)\}', (ROOT.parent / "shell/settings.h").read_text(encoding="utf-8")).group(1).replace('"', "").split(", ")


def read(path):
    words, errors = {}, []
    for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not line or line.startswith("# ") and " => " not in line or line.startswith("# --"):
            continue
        english, arrow, word = line.partition(" => ")
        if not arrow or not word:
            errors.append(f"{path.name}:{n}: no word: {line}")
        numbers = re.sub(r"\d+(\.\d+)*", "#", english)
        word = re.sub(r"\d+(\.\d+)*", "#", word) if numbers != english else word
        if numbers.count("#") < word.count("#") or (numbers.endswith("*") != word.endswith("*")) or (numbers.startswith("*") != word.startswith("*")):
            errors.append(f"{path.name}:{n}: its # or * differ: {line}")
        if numbers in words and words[numbers] != word:
            errors.append(f"{path.name}:{n}: twice: {english}")
        words.setdefault(numbers, word)
    for english, word in list(words.items()):
        words.setdefault(english.upper(), word.upper())
    return words, errors


def quoted(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    out = ["// SPDX-License-Identifier: AGPL-3.0-only", "// Copyright (C) 2026 Perfect'OS contributors",
           "// Made by tools/gen_words.py from ui/words/*.txt: edit those.", '#include "melodee/ui/words.h"', "", "namespace melodee::ui {", "namespace {"]
    cases, failed = [], []
    for index, code in enumerate(CODES):
        path = ROOT / "words" / f"{code}.txt"
        if not path.exists():
            continue
        words, errors = read(path)
        failed += errors
        out.append(f"const Word words_{code}[] {{")
        out += [f"    {{{quoted(a)}, {quoted(b)}}}," for a, b in sorted(words.items()) if a != b or a.endswith("*")]
        out.append("};")
        cases.append(f"    case {index}: return {{words_{code}, sizeof words_{code} / sizeof *words_{code}}};")
    out += ["}", "", "WordTable words_of(unsigned language) {", "    switch (language) {", *cases, "    default: return {nullptr, 0};", "    }", "}", "", "} // namespace melodee::ui", ""]
    if failed:
        sys.exit("\n".join(failed))
    (ROOT / "words_tables.cpp").write_text("\n".join(out), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
