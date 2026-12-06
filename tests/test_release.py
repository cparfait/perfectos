# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Kerem Kilic (Ellic Studio)
"""The release zip's autorun is signed, its files are checked and its boot
hands the melodee folder to the base's SD boot scripts. Its file list is
signed with the key in src/melodee/shell/update.h."""
import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import make_release  # noqa: E402


@unittest.skipUnless((ROOT / "build/deps/rubik/OFL.txt").is_file(), "dependencies not fetched")
class ReleaseTests(unittest.TestCase):
    def test_built_as_finds_the_version_alone(self):
        self.assertTrue(make_release.built_as(b"\x00v0.2.4\x00", "v0.2.4"))
        self.assertFalse(make_release.built_as(b"\x00v0.1.2\x00", "v0.2.4"))
        self.assertFalse(make_release.built_as(b"\x00v0.2.41\x00", "v0.2.4"))

    def collect(self):
        with tempfile.TemporaryDirectory() as temp:
            binary = Path(temp) / "melodee"
            binary.write_bytes(b"\x7fELF not really")
            stems = Path(temp) / "stems" # as tools/stems/build.py leaves it
            (stems / "licenses").mkdir(parents=True)
            (stems / "melodee-stems").write_bytes(b"\x7fELF nor this")
            (stems / "spleeter-4stems.f16").write_bytes(b"MLST and no weights")
            (stems / "licenses/README.txt").write_text("where its sources are\n")
            return make_release.collect(binary, "v0.1.0-alpha.1", "0123456789ab", stems)

    def test_autorun_is_signed_and_starts_the_perfectos_folder(self):
        files = self.collect()
        script, manifest = files["autorun/autorun.sh"].decode(), files["autorun/autorun.json"].decode()
        self.assertEqual(files["autorun/autorun.check"].decode(), make_release.base_device().autorun_check(manifest, script))
        self.assertIn('sd-boot.sh" "$D/perfectos"', script)
        self.assertTrue(script.startswith("#!/bin/sh\n"))

    def test_checksums_cover_what_sd_worker_copies(self):
        files = self.collect()
        listed = {}
        for line in files["autorun/perfectos/SHA256SUMS"].decode().splitlines():
            digest, name = line.split("  ")
            listed[name] = digest
        self.assertEqual(set(listed), {"sample-base", "restore-stock.sh", "sd-boot.sh", "sd-worker.sh", "sd-update.sh"})
        for name, digest in listed.items():
            self.assertEqual(hashlib.sha256(files["autorun/perfectos/" + name]).hexdigest(), digest)
        self.assertEqual(files["autorun/perfectos/app"], b"perfectos\n")

    def test_nothing_private_ships(self):
        for name, data in self.collect().items():
            make_release.scan(name, data)
        self.assertIn(b"v0.1.0-alpha.1", self.collect()["autorun/perfectos/README.txt"])

    def test_zip_is_the_autorun_folder_and_the_top_autorun(self):
        files = self.collect()
        self.assertEqual({name.split("/")[0] for name in files}, {"autorun", "autorun.sh"})
        # Firmware 1.4 runs only an autorun.sh at the card's top: it runs the folder's.
        self.assertEqual(files["autorun.sh"], (ROOT / "base/install/top-autorun.sh").read_bytes())
        self.assertIn("autorun/perfectos/licenses/LICENSE-AGPL-3.0.txt", files)
        # The computer's installers (release/computer): Windows and Mac, beside the README that says how.
        for name in ("README.txt", "windows/Install.cmd", "windows/open-perfectos.ps1", "mac/Install.command", "mac/open-perfectos.sh"):
            self.assertIn(f"autorun/perfectos/computer/{name}", files)
        self.assertNotIn(b"\r\n", files["autorun/perfectos/computer/mac/open-perfectos.sh"])
        self.assertIn(b"section 7", files["autorun/perfectos/licenses/NOTICE.txt"])
        self.assertIn(b"MIT License", files["autorun/perfectos/licenses/ellic-core-LICENSE.txt"])

    def test_the_stem_separator_ships_in_a_folder_of_its_own(self):
        files = self.collect()
        self.assertEqual(files["autorun/perfectos/stems/melodee-stems"], b"\x7fELF nor this") # where Melodee looks for it
        self.assertEqual(files["autorun/perfectos/stems/spleeter-4stems.f16"], b"MLST and no weights") # its model beside it
        self.assertIn("autorun/perfectos/licenses/stems/README.txt", files)
        self.assertNotIn("melodee-stems", files["autorun/perfectos/SHA256SUMS"].decode()) # not among what sd-worker.sh copies into RAM

    def test_release_list_covers_every_file_and_is_signed(self):
        try:
            tool = make_release.openssl()
        except RuntimeError:
            self.skipTest("no OpenSSL 3")
        files = self.collect()
        with tempfile.TemporaryDirectory() as temp:
            key, public = Path(temp) / "key.pem", Path(temp) / "public.pem"
            subprocess.run([tool, "genpkey", "-algorithm", "ed25519", "-out", str(key)], check=True, capture_output=True)
            subprocess.run([tool, "pkey", "-in", str(key), "-pubout", "-out", str(public)], check=True)
            # A key that does not match update.h is rejected.
            with self.assertRaises(RuntimeError) as raised:
                make_release.sign(dict(files), key)
            self.assertIn("update.h", str(raised.exception))
            with mock.patch.object(make_release, "public_key", return_value=public.read_text()):
                signed = make_release.sign(dict(files), key)
            listing = signed["autorun/perfectos/RELEASE.sha256"].decode().splitlines()
            # Every file but the top autorun.sh, which the update installer of earlier releases would refuse.
            self.assertEqual([line.split("  ")[1] for line in listing], sorted(set(files) - {"autorun.sh"}))
            self.assertTrue(all(line.split("  ")[1].startswith("autorun/") for line in listing))
            for line in listing:
                digest, name = line.split("  ")
                self.assertEqual(hashlib.sha256(files[name]).hexdigest(), digest)
            (Path(temp) / "list").write_bytes(signed["autorun/perfectos/RELEASE.sha256"])
            (Path(temp) / "list.sig").write_bytes(signed["autorun/perfectos/RELEASE.sha256.sig"])
            subprocess.run([tool, "pkeyutl", "-verify", "-pubin", "-inkey", str(public), "-rawin",
                            "-in", str(Path(temp) / "list"), "-sigfile", str(Path(temp) / "list.sig")],
                           check=True, capture_output=True)
        with self.assertRaises(RuntimeError) as raised:
            make_release.sign(dict(files), Path("/nonexistent/key.pem"))
        self.assertIn("openssl genpkey", str(raised.exception))

    def test_public_key_matches_update_h(self):
        key = make_release.public_key()
        self.assertTrue(key.startswith("-----BEGIN PUBLIC KEY-----\n") and key.endswith("-----END PUBLIC KEY-----\n"))
        self.assertEqual(len(key.splitlines()), 3)


if __name__ == "__main__":
    unittest.main()
