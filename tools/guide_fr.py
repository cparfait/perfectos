#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Write docs/fr/GUIDE.md, the French guide's contents, from its chapters.

    python3 tools/guide_fr.py

The chapters are docs/fr/guide/<name>.md, in the English guide's order
(docs/GUIDE.md), then the glossary (docs/fr/glossaire.md). Each chapter's title
is its "# " heading and its sections its "## " headings, with the anchors the
web page gives them (tools/web_bundle.py, slug()). Run it after changing a
chapter's headings; tools/web_bundle.py builds the manual on perfectos.local from it.
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from web_bundle import slug  # noqa: E402  the same anchors as the page

FR = ROOT / "docs/fr"
INTRO = """# Guide de Perfect'OS

Ce guide explique toutes les pages, toutes les commandes et tous les réglages
de Perfect'OS sur l'Akai MPC Sample. Chaque chapitre commence par « En bref »,
pour comprendre en deux phrases à quoi il sert. Les détails pour aller plus
loin sont dans des encadrés : tu peux les sauter au début et y revenir plus tard.

Pas encore installé ? Commence par le [démarrage rapide](QUICKSTART.md). Tu
débutes ? Suis d'abord les [Premiers pas](premiers-pas/README.md) et garde la
[fiche mémo](fiche.md) sous la main : ce guide est la référence complète. Un mot
inconnu ? Le [glossaire](glossaire.md) l'explique simplement. Sur l'appareil, les
cours guidés (Menu, **GO**, pad 16 **LEARN**) te font faire chaque geste pas à pas.

Perfect'OS est un fork de Melodee par Kerem Kiliç (Ellic Studio).
"""


def headings(path):
    title, sections = None, []
    fence = False
    for line in path.read_text(encoding="utf-8").split("\n"):
        if line.startswith("```"):
            fence = not fence
        if fence:
            continue
        if line.startswith("# ") and title is None:
            title = line[2:].strip()
        elif line.startswith("## "):
            sections.append(line[3:].strip())
    return title or path.stem, sections


def main():
    order = re.findall(r"^\d+\. \[[^\]]+\]\(guide/([\w-]+)\.md\)", (ROOT / "docs/GUIDE.md").read_text(encoding="utf-8"), re.M)
    lines = [INTRO, "## Sommaire", ""]
    missing = []
    n = 0
    for name in order:
        path = FR / "guide" / (name + ".md")
        if not path.is_file():
            missing.append(name)
            continue
        n += 1
        title, sections = headings(path)
        lines.append(f"{n}. [{title}](guide/{name}.md)")
        lines += [f"   - [{s}](guide/{name}.md#{slug(s)})" for s in sections]
    glossary = FR / "glossaire.md"
    if glossary.is_file():
        n += 1
        # Listed as guide/glossaire.md so the web page's chapter list takes it; that file is docs/fr/glossaire.md.
        lines.append(f"{n}. [Glossaire](guide/glossaire.md)")
    (FR / "GUIDE.md").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote docs/fr/GUIDE.md: {n} chapters" + (f"; missing: {', '.join(missing)}" if missing else ""))


if __name__ == "__main__":
    main()
