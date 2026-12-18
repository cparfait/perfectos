# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""The docs the repository and the web page serve: their relative links resolve,
the files a script writes are the ones in the tree, and what ships with a
release says what the app does."""
import contextlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
import importlib.util
import subprocess
import unittest
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
# docs/fr/GUIDE.md is written by tools/guide_fr.py: its contents link
# guide/<chapter>.md and guide/glossaire.md the way the web page serves them
# (tools/web_bundle.py, page_of()); the markdown tree has chapters in
# docs/fr/guide/ and the glossary beside it. Its structure is checked below.
GENERATED_INDEX = DOCS / "fr/GUIDE.md"
LINK = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
HEADING = re.compile(r"^#{1,6}\s+(.*)$", re.MULTILINE)
SCHEME = ("http://", "https://", "mailto:", "#", "/")
# The docs link into the submodules (base/docs/APPS.md, sdk/melodee-screen):
# a checkout without `git submodule update --init` cannot check those, so they
# are skipped rather than reported as broken.
LANGUAGES = ("en", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt")  # beside French (shell/settings.h language_codes)
SUBMODULES = ("base", "core", "sdk")


def markdown_files():
    files = sorted(ROOT.glob("*.md")) + sorted(DOCS.rglob("*.md"))
    return [path for path in files if path != GENERATED_INDEX]


def link_targets(text):
    for match in LINK.finditer(text):
        target = match.group(1).strip()
        if target.startswith("<") and ">" in target:
            target = target[1:target.index(">")]
        else:
            target = target.split(" ")[0]
        yield unquote(target)


def anchor(text):
    """A heading's anchor, as GitHub and the web page make it (tools/web_bundle.py, slug())."""
    text = re.sub(r"<[^>]+>", "", text).strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return text.replace(" ", "-")


def anchors(path):
    seen, found = {}, set()
    for title in HEADING.findall(path.read_text(encoding="utf-8")):
        base = anchor(title)
        n = seen.get(base, 0)
        seen[base] = n + 1
        found.add(base if n == 0 else f"{base}-{n}")
    return found


def submodule_checked_out(name):
    path = ROOT / name
    return path.is_dir() and any(path.iterdir())


def submodule_link(path, target):
    relative = os.path.normpath(os.path.join(str(path.parent.relative_to(ROOT)), target))
    first = relative.split(os.sep)[0]
    return first in SUBMODULES and not submodule_checked_out(first)


class DocsTests(unittest.TestCase):
    def test_relative_links_resolve(self):
        missing = []
        for path in markdown_files():
            for target in link_targets(path.read_text(encoding="utf-8")):
                if not target or target.startswith(SCHEME):
                    continue
                target = target.split("#")[0]
                if not target:
                    continue
                if (path.parent / target).exists() or submodule_link(path, target):
                    continue
                missing.append(f"{path.relative_to(ROOT)} -> {target}")
        self.assertEqual([], missing, "relative links that lead nowhere")

    def test_anchors_resolve(self):
        cache, missing = {}, []
        for path in markdown_files():
            for target in link_targets(path.read_text(encoding="utf-8")):
                if not target or target.startswith(SCHEME) or "#" not in target:
                    continue
                page, fragment = target.split("#", 1)
                if not fragment:
                    continue
                page_path = (path.parent / page) if page else path
                if not page_path.is_file():
                    continue  # the link test reports a missing page
                if page_path not in cache:
                    cache[page_path] = anchors(page_path)
                if fragment not in cache[page_path]:
                    missing.append(f"{path.relative_to(ROOT)} -> {target}")
        self.assertEqual([], missing, "anchors that no heading answers")

    def test_the_guide_has_the_same_chapters_in_both_languages(self):
        english = {path.name for path in (DOCS / "guide").glob("*.md")}
        french = {path.name for path in (DOCS / "fr/guide").glob("*.md")}
        self.assertEqual(sorted(english - french), [], "English chapters with no French one")
        self.assertEqual(sorted(french - english), [], "French chapters with no English one")

    def test_the_manual_is_whole_in_every_language(self):
        def shape(path):  # its headings' levels: a chapter left behind by its English one shows here
            return [len(m) for m in re.findall(r"^(#{1,6})\s", re.sub(r"^```.*?^```", "", path.read_text(encoding="utf-8"), flags=re.M | re.S), re.M)]

        sources = ["GUIDE.md", "QUICKSTART.md", "cheat-sheet.md"] + [f"guide/{path.name}" for path in sorted((DOCS / "guide").glob("*.md"))]
        for language in LANGUAGES[1:]:
            for name in sources:
                with self.subTest(language=language, file=name):
                    path = DOCS / language / name
                    self.assertTrue(path.is_file(), f"{path.relative_to(ROOT)} is missing")
                    self.assertEqual(shape(path), shape(DOCS / name))

    @unittest.skipUnless(importlib.util.find_spec("fontTools"), "needs fontTools")
    def test_the_screen_has_every_eastern_letter(self):
        result = subprocess.run([sys.executable, str(ROOT / "tools/gen_cjk_fonts.py"), "--check"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_the_generated_guide_index_lists_every_chapter(self):
        listed = re.findall(r"^\d+\. \[[^\]]+\]\(guide/([\w-]+)\.md\)", GENERATED_INDEX.read_text(encoding="utf-8"), re.M)
        chapters = sorted(path.stem for path in (DOCS / "fr/guide").glob("*.md"))
        expected = chapters + (["glossaire"] if (DOCS / "fr/glossaire.md").is_file() else [])
        self.assertEqual(sorted(listed), sorted(expected), "run python3 tools/guide_fr.py")

    def test_the_lessons_header_is_current(self):
        sys.path.insert(0, str(ROOT / "tools"))
        try:
            import lesson_courses
        finally:
            sys.path.pop(0)
        build = ROOT / "build"
        build.mkdir(exist_ok=True)
        temp = Path(tempfile.mkdtemp(dir=build))
        try:
            lesson_courses.OUT = temp / "lesson_courses.h"
            with contextlib.redirect_stdout(io.StringIO()):
                lesson_courses.main()
            generated = (temp / "lesson_courses.h").read_bytes()
        finally:
            shutil.rmtree(temp, ignore_errors=True)
        committed = (ROOT / "src/melodee/shell/lesson_courses.h").read_bytes()
        self.assertEqual(generated, committed, "run python3 tools/lesson_courses.py")

    def test_every_language_has_the_same_courses_and_steps(self):
        def shape(path):
            data = json.loads(path.read_text(encoding="utf-8"))
            return [(lesson.get("id"), [step.get("id") for step in lesson.get("etapes", [])])
                    for lesson in data.get("lecons", [])]

        reference = {path.name: shape(path) for path in sorted((ROOT / "courses/fr").glob("*.json"))}
        self.assertTrue(reference, "no course to check")
        for language in LANGUAGES:
            for name, expected in reference.items():
                with self.subTest(language=language, course=name):
                    path = ROOT / "courses" / language / name
                    self.assertTrue(path.is_file(), f"{path.relative_to(ROOT)} is missing")
                    self.assertEqual(shape(path), expected)


class ReleaseTextTests(unittest.TestCase):
    """What a release README says must be true of the app that ships beside it (NOTICE, 7(b) and 7(c))."""

    def setUp(self):
        self.release = (ROOT / "release/README.txt").read_text(encoding="utf-8")

    def test_no_stale_claim_left_in_the_shipped_readme(self):
        for stale in ("early version (0.1.0)", "Screen Mirror is not available", "four short lessons"):
            with self.subTest(stale=stale):
                self.assertNotIn(stale, self.release)

    def test_the_readme_names_the_address_and_the_changelog(self):
        self.assertIn("perfectos.local", self.release)
        self.assertIn("CHANGELOG-PERFECTOS.md", self.release)
        self.assertIn("{version}", self.release)

    def test_the_zip_carries_both_changelogs(self):
        make_release = (ROOT / "tools/make_release.py").read_text(encoding="utf-8")
        self.assertIn("CHANGELOG-PERFECTOS.md", make_release)
        self.assertIn('PACKAGE}/CHANGELOG.md', make_release)

    def test_the_fork_credits_melodee(self):
        # NOTICE, section 7(b): the credit line, in the project's own words.
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("Melodee by Kerem Kiliç (Ellic Studio)", readme)
        self.assertIn("AGPL-3.0-only", readme)
        third_party = (ROOT / "THIRD_PARTY.md").read_text(encoding="utf-8")
        self.assertIn("fork of Melodee", third_party)
        about = (ROOT / "src/melodee/pages/settings_page.cpp").read_text(encoding="utf-8")
        self.assertIn('"BASED ON", "Melodee by Kerem Kilic (Ellic Studio)"', about)


if __name__ == "__main__":
    unittest.main()
