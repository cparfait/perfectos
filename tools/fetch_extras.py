#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""The free plug-ins and instruments Perfect'OS ships, from their makers' own releases: build/ext/plugins/<name>.zip
(one plug-in folder each, as tools/make_release.py ships them) and build/ext/sounds. Each download is checked against
the SHA-256 below. THIRD_PARTY.md has the licences; every file of a release is kept, its licence among them.

Only the place of the files changes: one top folder a plug-in, and beside it, in that folder, what the release has
outside (INSTALL.txt, the source). hdslave's releases stay whole and unchanged, as their licence asks."""
import hashlib
import io
from pathlib import Path
import sys
import urllib.request
import zipfile

ROOT = Path(__file__).resolve().parents[1]
CACHE, PLUGINS, SOUNDS = (ROOT / "build/ext" / name for name in ("downloads", "plugins", "sounds"))
GITHUB = "https://github.com/"
HDSLAVE = "Melodee/Plugins/hdslave/"

# name of the zip made: (URL, SHA-256, the plug-in's folder, the folder in the release it is in; None: the same)
EXTRAS = {
    "SLIP": ("https://outside-audio.com/SLIP-1.3.0-mpc-sample.zip",
             "80a05c7513fbc22f4acf8eb5edd0571211a0025aa314ecde0837e04a5a68f423", "Unbranded - VST - SLIP", None),
    "Orbit": ("https://outside-audio.com/Orbit-1.1.0-mpc-sample.zip",
              "bb1ee0b4533c22120fab97d99f2287f3b059e6d6fbce33d2d349b4e832b2d031", "Unbranded - VST - Orbit", None),
    "Rhythm Slicer": (GITHUB + "mattaereal/awesome-mpc-sample/releases/download/rhythm-slicer-v2.0.0/rhythm-slicer-2.0.0-mpc.zip",
                      "f0238657e51e967191984841db87d012188f2f00bbc7ca11793364a4916ff251", "mattaereal - VST - Rhythm Slicer", None),
    "Loopsy": (GITHUB + "GreasyCratez/Loopsy/releases/download/v0.1.1/Loopsy-0.1.1-mpc-sdk.zip",
               "abf31a55bf8cf856e53730432e67ecf5c27ec2a5b6e95736e78a2d0e2cede847", "GreasyCratez - VST - Loopsy", None),
    "Melodee Poly": (GITHUB + "keremimo/mpc-vst-melodee-poly/releases/download/v1.0.0/Melodee-Poly-1.0.0-mpc-sample.zip",
                     "9893c7c10e1d7e7c1db836666efb0163988e35bb73afae0beeb8ebd698638671", "Ellic Studio - VST - Melodee Poly", None),
    "Melodee PD": (GITHUB + "keremimo/mpc-vst-melodee-pd/releases/download/v1.0.0/Melodee-PD-1.0.0-mpc-sample.zip",
                   "d5f023240789c29f7f5be39492080db6b3cb138d467ac26cf30bf3525fb7a7bd", "Ellic Studio - VST - Melodee PD", None),
    "Melodee Chip": (GITHUB + "keremimo/mpc-vst-melodee-chip/releases/download/v1.0.0/Melodee-Chip-1.0.0-mpc-sample.zip",
                     "3f3e43ed7306a6871c45d1eabcad5fd99327a4c570493d115f6442977c8312eb", "Ellic Studio - VST - Melodee Chip", None),
    "Neural Amp Modeler": (GITHUB + "keremimo/mpc-vst-neural-amp-modeler/releases/download/v0.8.0-mpc-sample/NeuralAmpModeler-0.8.0-mpc-sample.zip",
                           "93067900ca7f38951bb7edcb42f53e4991f78565705c6df05a36fc4dd6dbec6f", "Neural Amp Modeler", None),
    "hdslave MoonBass": (GITHUB + "hdslave/hdslave-MoonBass-Synth/releases/download/v0.2.2/hdslave-MoonBass-MPC-Sample-v0.2.2.zip",
                         "98c63b85eee7523573846e19d051f1e2cd02caf7bb0e7e6b6e175505ae88770b", "hdslave MoonBass", HDSLAVE),
    "hdslave TB-303": (GITHUB + "hdslave/hdslave-Slink-Synth/releases/download/v0.9.28/Slink-0.9.28-MPC-Sample.zip",
                       "76f264400f0a231995883836fb57697e4080a865319add5a76c9a826eaee54c4", "hdslave TB-303", HDSLAVE),
}
GENERALUSER = "https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/{commit}/{path}"


def fetch(url, digest):
    cached = CACHE / digest
    if not cached.is_file():
        CACHE.mkdir(parents=True, exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "fetch_extras"}), timeout=120) as answer:
            data = answer.read()
        if hashlib.sha256(data).hexdigest() != digest:
            raise SystemExit(f"{url}: SHA-256 {hashlib.sha256(data).hexdigest()}, not {digest}")
        cached.write_bytes(data)
    return cached.read_bytes()


def repack(data, folder, inside):
    """One top folder, sorted, one date: the same zip at each run."""
    return pack(unpack(data, folder, inside))


def unpack(data, folder, inside):
    """The release's files as {path in the zip made: bytes}, all in `folder`."""
    inside = folder + "/" if inside is None else inside
    out = {}
    with zipfile.ZipFile(io.BytesIO(data)) as release:
        for name in release.namelist():
            if name.endswith("/") or name.startswith("__MACOSX/"):
                continue
            where = folder + "/" + (name[len(inside):] if name.startswith(inside) else name)
            if where in out or ".." in where.split("/"):
                raise SystemExit(f"{folder}: {name} has no place of its own")
            out[where] = release.read(name)
    return out


def pack(out):
    """{path: bytes} as a zip: sorted, one date, the same bytes at each run."""
    made = io.BytesIO()
    with zipfile.ZipFile(made, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name in sorted(out):
            info = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr, info.create_system = 0o100644 << 16, 3
            archive.writestr(info, out[name])
    return made.getvalue()


def main():
    PLUGINS.mkdir(parents=True, exist_ok=True)
    for old in PLUGINS.glob("*.zip"):
        old.unlink()
    for name, (url, digest, folder, inside) in EXTRAS.items():
        made = repack(fetch(url, digest), folder, inside)
        (PLUGINS / f"{name}.zip").write_bytes(made)
        print(f"{name}: {len(made) // 1024} KiB")
    target = SOUNDS / "Instruments/GeneralUser GS"
    target.mkdir(parents=True, exist_ok=True)
    for path, digest, to in GENERALUSER_FILES:
        (target / to).write_bytes(fetch(GENERALUSER.format(commit=GENERALUSER_COMMIT, path=path), digest))
        print(f"GeneralUser GS: {to}")


GENERALUSER_COMMIT = "684543d5e5efaef08d02be50dcda8d552478fa60"
GENERALUSER_FILES = [
    ("GeneralUser-GS.sf2", "9575028c7a1f589f5770fccc8cff2734566af40cd26ed836944e9a5152688cfe", "GeneralUser GS.sf2"),
    ("documentation/LICENSE.txt", "7b32efefdf95ce38a043799f0659853ddc00fbaa14d8c50f0aca16b9b8b405be", "LICENSE.txt"),
]

if __name__ == "__main__":
    sys.exit(main())
