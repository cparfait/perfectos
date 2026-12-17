#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""The Chinese, Japanese and Korean letters of MPC Quest's screens (tools/quest_glyphs.txt), which tools/quest.py builds in.

    python3 tools/quest_glyphs.py            # write them (needs Pillow and the Noto Sans of tools/gen_cjk_fonts.py)
    python3 tools/quest_glyphs.py --check    # every letter of tools/quest_{zh,ja,ko}.json is there

Its font is 5x7 dots, too small for them: each is a picture of 12 x 12 pixels, 16 shades, from Noto Sans (SIL OFL 1.1,
src/melodee/ui/fonts/perfect_cjk-OFL.txt). A line a letter: the language, the letter, its 144 pixels in hexadecimal.
Run it again after changing one of those files.
"""
import hashlib
import json
from pathlib import Path
import sys
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
GLYPHS = ROOT / "tools/quest_glyphs.txt"
SIDE = 12


def eastern(c):
    return ord(c) >= 0x1100


def letters(language):
    tables = json.loads((ROOT / f"tools/quest_{language}.json").read_text(encoding="utf-8"))
    return sorted({c for table in tables.values() for text in table.values() for c in text if eastern(c)})


def read(path=GLYPHS):
    found = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        language, letter, pixels = line.split(" ")
        found.setdefault(language, {})[letter] = pixels
    return found


def main():
    if "--check" in sys.argv:
        have = read()
        lost = {code: "".join(c for c in letters(code) if c not in have.get(code, {})) for code in ("zh", "ja", "ko")}
        for code, text in lost.items():
            if text:
                print(f"tools/quest_glyphs.txt lacks {code} {text}: run tools/quest_glyphs.py")
        return int(any(lost.values()))
    from PIL import Image, ImageDraw, ImageFont
    from gen_cjk_fonts import BASE, FACES
    lines = []
    for code, (remote, digest) in FACES.items():
        path = ROOT / "build/cjk" / f"{code}.ttf"
        path.parent.mkdir(parents=True, exist_ok=True)
        if not path.is_file():
            path.write_bytes(urllib.request.urlopen(BASE + remote, timeout=120).read())
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise SystemExit(f"{path}: checksum mismatch")
        font = ImageFont.truetype(str(path), 11)
        font.set_variation_by_axes([500])
        for letter in letters(code):
            picture = Image.new("L", (SIDE, SIDE), 0)
            ImageDraw.Draw(picture).text((0, 10), letter, fill=255, font=font, anchor="ls")
            lines.append(f"{code} {letter} " + "".join(f"{min(15, (p * 5 // 4) // 16):x}" for p in picture.tobytes()))
    GLYPHS.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote {GLYPHS.relative_to(ROOT)}: {len(lines)} letters")
    return 0


if __name__ == "__main__":
    sys.exit(main())
