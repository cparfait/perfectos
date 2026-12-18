#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""The Chinese, Japanese and Korean letters Perfect'OS's screen needs (src/melodee/ui/fonts/perfect_*.ttf).

    python3 tools/gen_cjk_fonts.py            # write them (needs fontTools; fetches Noto Sans into build/cjk)
    python3 tools/gen_cjk_fonts.py --check    # every letter the screen can show is in them

None of the faces in Settings > SCREEN > Font has these scripts, and the whole Noto Sans families would weigh 30 MB.
These files hold only the letters of the first start's words (pages/menu_sheet.cpp), of HELP (shell/page_help.h), of the pages (ui/words/*.txt) and of the courses' titles on LEARN (courses/<language>/), with ASCII, at one weight. Run it again
after changing one of those. ui/paint.cpp sets a string with such letters in them, whatever the face chosen.
The sources are Adobe's and Google's, SIL OFL 1.1 (src/melodee/ui/fonts/perfect_cjk-OFL.txt), whose reserved name is
not used here.
"""
import hashlib
import json
from pathlib import Path
import sys
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "src/melodee/ui/fonts"
BASE = "https://raw.githubusercontent.com/google/fonts/5bb28733cec313b63fbd415b574b5ae35c8aa8b8/ofl/"
FACES = {  # language: the google/fonts path, its SHA-256
    "zh": ("notosanssc/NotoSansSC%5Bwght%5D.ttf", "a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da"),
    "ja": ("notosansjp/NotoSansJP%5Bwght%5D.ttf", "c2f3b4d463500a2ddcd3849cded1fceeb9fd6d1c32e6cbecd568453ba50fc68f"),
    "ko": ("notosanskr/NotoSansKR%5Bwght%5D.ttf", "194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252"),
}
WEIGHT = 600
SOURCES = ["src/melodee/pages/menu_sheet.cpp", "src/melodee/shell/settings.h", "src/melodee/shell/page_help.h"]


def eastern(c):  # as ui/paint.cpp's eastern()
    return 0x1100 <= c <= 0x11FF or 0x2E80 <= c <= 0xD7FF or 0xF900 <= c <= 0xFAFF or 0xFF00 <= c <= 0xFFEF


def hangul(c):
    return 0x1100 <= c <= 0x11FF or 0x3130 <= c <= 0x318F or 0xAC00 <= c <= 0xD7FF


def kana(c):
    return 0x3040 <= c <= 0x30FF


def letters(language):
    """The eastern letters `language`'s font must have."""
    found = set()
    words = [f"src/melodee/ui/words/{code}.txt" for code in ("zh", "ja", "ko")]
    for path in [*SOURCES, *words]:  # both Chinese and Japanese get every Han letter: a string's font is chosen by its letters
        found |= {ord(c) for c in (ROOT / path).read_text(encoding="utf-8") if eastern(ord(c))}
    for path in (ROOT / "courses" / language).glob("*.json"):
        found |= {ord(c) for c in json.loads(path.read_text(encoding="utf-8"))["titre"] if eastern(ord(c))}
    if language == "ko":
        return {c for c in found if hangul(c) or not (kana(c) or c in HAN)}
    return {c for c in found if not hangul(c) and (language == "ja" or not kana(c))}


HAN = range(0x3400, 0xA000)


def main():
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
    if "--check" in sys.argv:
        missing = 0
        for language in FACES:
            have = TTFont(FONTS / f"perfect_{language}.ttf").getBestCmap()
            lost = {c for c in letters(language) if c not in have}
            # A Han letter only one of the two countries uses: the other's font need not have it (paint.cpp picks).
            if language in ("zh", "ja"):
                other = TTFont(FONTS / f"perfect_{'ja' if language == 'zh' else 'zh'}.ttf").getBestCmap()
                lost = {c for c in lost if c not in other}
            if lost:
                print(f"perfect_{language}.ttf lacks {''.join(map(chr, sorted(lost)))}: run tools/gen_cjk_fonts.py")
                missing += len(lost)
        return 1 if missing else 0
    for language, (remote, digest) in FACES.items():
        path = ROOT / "build/cjk" / f"{language}.ttf"
        path.parent.mkdir(parents=True, exist_ok=True)
        if not path.is_file():
            path.write_bytes(urllib.request.urlopen(BASE + remote, timeout=120).read())
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise SystemExit(f"{path}: checksum mismatch")
        font = TTFont(path, recalcTimestamp=False)
        options = subset.Options()
        options.layout_features = []
        options.hinting = False
        options.notdef_outline = True
        cut = subset.Subsetter(options)
        cut.populate(unicodes=sorted(letters(language) | set(range(0x20, 0x7F)) | {0xB7}))
        cut.subset(font)
        font = instancer.instantiateVariableFont(font, {"wght": WEIGHT})
        name = f"Perfect {language.upper()}"
        for record in font["name"].names:
            if record.nameID in (1, 4, 16):
                record.string = name
            elif record.nameID in (3, 6):
                record.string = name.replace(" ", "")
        out = FONTS / f"perfect_{language}.ttf"
        font.save(out)
        print(f"wrote {out.relative_to(ROOT)}: {out.stat().st_size} bytes, {len(letters(language))} letters")
    return 0


if __name__ == "__main__":
    sys.exit(main())
