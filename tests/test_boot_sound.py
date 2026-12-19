# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
"""The boot sound is at the one rate the codec takes while the sampler starts."""
import pathlib
import unittest
import wave

ROOT = pathlib.Path(__file__).resolve().parents[1]


class BootSound(unittest.TestCase):
    def test_rate(self):
        with wave.open(str(ROOT / "release/boot.wav")) as sound:
            self.assertEqual(sound.getframerate(), 44100)
            self.assertEqual(sound.getsampwidth(), 2)
            self.assertGreater(sound.getnframes(), 44100)


if __name__ == "__main__":
    unittest.main()
