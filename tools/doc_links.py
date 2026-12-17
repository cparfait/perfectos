#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Put the links of a manual freshly translated from English right (docs/<language>/).

    python3 tools/doc_links.py de it es pl zh ja ko

A translation is written with its English file's links (docs/guide/song.md's, say). This turns each into one that
works from docs/<language>/: to the same chapter in that language, at the translated heading's anchor (the headings are
the same, in the same order), or one folder further up for what is not translated (images, the other documents). A link
already right stays, so it can run again.
"""
from pathlib import Path
import os
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def anchors(path):
    """The file's headings as GitHub anchors them, in order (web_bundle.slug)."""
    seen, out, code = {}, [], False
    for line in path.read_text(encoding="utf-8").split("\n"):
        code ^= line.startswith("```")
        m = None if code else re.match(r"#{1,6} +(.*)$", line)
        if m:
            text = re.sub(r"<[^>]+>|\*|`", "", re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", m.group(1))).strip().lower()
            base = re.sub(r"[^\w\- ]", "", text).replace(" ", "-")
            n = seen.get(base, 0)
            seen[base] = n + 1
            out.append(base if n == 0 else f"{base}-{n}")
    return out


def main(languages):
    wrong = 0
    for language in languages:
        home = DOCS / language
        for path in sorted(home.rglob("*.md")):
            english = DOCS / path.relative_to(home)

            def put(match):
                nonlocal wrong
                target = match.group(1)
                if re.match(r"[a-z]+:", target):
                    return match.group(0)
                file, _, anchor = target.partition("#")
                source = (english.parent / file).resolve() if file else english
                try:
                    own = home / source.relative_to(DOCS)
                except ValueError:
                    own = None
                if own is not None and own.is_file() and source.is_file():
                    if anchor:
                        there, here = anchors(source), anchors(own)
                        if anchor in there and len(there) == len(here):
                            anchor = here[there.index(anchor)]
                        elif anchor not in here:
                            print(f"{path.relative_to(ROOT)}: {target}: no such heading")
                            wrong += 1
                    goal = own
                elif source.exists():
                    goal = source
                elif (path.parent / file).exists():  # already right
                    return match.group(0)
                else:
                    print(f"{path.relative_to(ROOT)}: {target}: no such file")
                    wrong += 1
                    return match.group(0)
                link = "" if not file else Path(os.path.relpath(goal, path.parent)).as_posix()
                return "](" + link + ("#" + anchor if anchor else "") + ")"

            text = path.read_text(encoding="utf-8")
            new = re.sub(r"\]\(([^)\s]+)\)", put, text)
            if new != text:
                path.write_text(new, encoding="utf-8", newline="\n")
    return 1 if wrong else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
