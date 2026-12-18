# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""The screen's words (src/melodee/ui/words): each table reads, and words_tables.cpp is the one made from them."""
import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("gen_words", ROOT / "tools/gen_words.py")
gen_words = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gen_words)


class WordTests(unittest.TestCase):
    def test_tables(self):
        made = (ROOT / "src/melodee/ui/words_tables.cpp").read_text(encoding="utf-8")
        paths = sorted((ROOT / "src/melodee/ui/words").glob("*.txt"))
        self.assertTrue(paths)
        for path in paths:
            with self.subTest(path.name):
                self.assertIn(path.stem, gen_words.CODES)
                words, errors = gen_words.read(path)
                self.assertEqual(errors, [])
                for english, word in words.items():
                    if english != word or english.endswith("*"):
                        self.assertIn(f"    {{{gen_words.quoted(english)}, {gen_words.quoted(word)}}},", made)


if __name__ == "__main__":
    unittest.main()
