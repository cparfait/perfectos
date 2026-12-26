#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Kerem Kilic (Ellic Studio)
"""Make a Melodee release zip: one autorun folder and an autorun.sh beside
it, to unzip or copy to the top of the MPC Sample's microSD card. The
README, licences and source note ride inside it, in autorun/perfectos/.

At boot the stock app runs autorun/autorun.sh: firmware 1.3.0.12 by itself
(signed in autorun.check, the firmware's salted digest), firmware 1.4 once
asked, through the autorun.sh at the card's top (base/install/top-autorun.sh;
it needs Developer Mode). It hands autorun/perfectos/ to the base's SD boot
scripts (base/install/sd-boot.sh, sd-worker.sh): they check the stock
firmware and the files, copy Melodee into RAM, run its self-test and start
it in place of the stock app, which comes back on exit or any failure.

The zip is also an update file (base/docs/APPS.md, "Updates from the
card"): autorun/perfectos/RELEASE.sha256 lists the SHA-256 of every other
file, and RELEASE.sha256.sig is its Ed25519 signature, made with the key at
$MELODEE_SIGNING_KEY (default ~/.config/melodee/release-signing.pem). The
signature is checked against the public key in src/melodee/shell/update.h,
which Melodee uses to verify updates.

Run ./release.sh VERSION, which builds, strips and then calls this.
"""
import argparse
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from time import gmtime
import zipfile

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "base"
PACKAGE = "autorun/perfectos"
SETUP_LOG = "/run/melodee-sd.log"
SOURCE_URL = "https://github.com/keremimo/melodee-sample"
SIGNING_KEY = Path(os.environ.get("MELODEE_SIGNING_KEY", Path.home() / ".config/perfectos/release-signing.pem"))
LIST = f"{PACKAGE}/RELEASE.sha256"
# Firmware 1.4's autorun, at the card's top. Out of the signed list: the update installer of releases before it
# (base/install/sd-update.sh) refuses a listed path outside autorun/, and an update never needs it.
TOP = "autorun.sh"
# A fourth number (v0.4.1.1) is a fix between two releases. The MPC's updater (sd_update) reads only three:
# such a release is copied to the card by hand, never offered as an update.
VERSION = re.compile(r"v\d+\.\d+\.\d+(\.\d+)?(-[0-9A-Za-z.]+)?")
# Nothing personal or private may ship: home or temp paths, keys, tokens.
FORBIDDEN = (re.compile(rb"/Use" rb"rs/|/ho" rb"me/[a-z]|/private/tmp/|/var/folders/"),
             re.compile(rb"PRIVATE KEY|PuTTY-User-Key"),
             re.compile(rb"(ssh-(ed25519|rsa|dss)|ecdsa-sha2-nistp\d+) AAAA"),
             re.compile(rb"authorized_keys|known_hosts|id_ed25519|id_rsa|id_ecdsa|mpc_sample_client"),
             re.compile(rb"ghp_[A-Za-z0-9]{20}|github_pat_|gho_[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|sk-ant-"))


def base_device():
    spec = importlib.util.spec_from_file_location("sample_base_device", BASE / "device.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def autorun_script(version):
    return ("#!/bin/sh\n"
            f"# Perfect'OS {version} for the MPC Sample (based on Melodee): starts it from autorun/perfectos\n"
            "# once the stock app is up. Delete this autorun folder to uninstall.\n"
            'D=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)\n'
            "# The boot sound, when Perfect'OS is asked for (SampleBoot's menu, which has let the audio go): the card\n"
            "# runs nothing, so the program plays it from RAM, before the app takes the audio (sample-base --play).\n"
            'if [ -n "${SAMPLE_BASE_ASKED:-}" ] && [ -f "$D/perfectos/boot.wav" ] && ! pidof sample-base >/dev/null 2>&1 &&\n'
            '    ! systemctl is-active --quiet ac50.service 2>/dev/null; then\n'
            '    P=/run/perfectos-boot-sound; mkdir -p "$P" && cp "$D/perfectos/sample-base" "$P/play" && chmod 700 "$P/play" &&\n'
            '        "$P/play" --play "$D/perfectos/boot.wav" > /run/perfectos-boot-sound.log 2>&1; rm -rf "$P"\n'
            'fi\n'
            f'/bin/sh "$D/perfectos/sd-boot.sh" "$D/perfectos" > {SETUP_LOG} 2>&1 || true\n')


def autorun_manifest():
    script = {"path": "autorun.sh", "askQuestion": False, "message": "Start Perfect'OS?",
              "yesButtonText": "Start", "noButtonText": "Cancel"}
    return json.dumps({"value0": {"scripts": [script], "files": []}}, indent=2) + "\n"


def sums(files, prefix):
    return "".join(hashlib.sha256(data).hexdigest() + "  " + name[len(prefix):] + "\n"
                   for name, data in sorted(files.items()) if name.startswith(prefix) and name.count("/") == prefix.count("/"))


def readme(version, commit):
    text = (ROOT / "release/README.txt").read_text()
    return text.replace("{version}", version).replace("{commit}", commit).replace("{source}", SOURCE_URL).encode()


def perfectos_update_script():
    """install/sd-update.sh (the base's, unchanged in base/), made to update Perfect'OS where it runs from: the card
    folder the running app was copied from (sd-folder beside it, install/sd-worker.sh). At the card's top
    (autorun/perfectos) it works as the base's; started by a boot menu (SampleBoot: autorun/mods/<name>/perfectos,
    or another), it updates that folder and leaves the card's autorun.sh, .json and .check, the menu's, alone."""
    text = (BASE / "install" / "sd-update.sh").read_text(encoding="utf-8")
    loops = "    for name in autorun.json autorun.sh autorun.check; do\n"
    edits = [
        ("    TARGET=$AUTORUN/$PACKAGE\n",
         "    TARGET=$AUTORUN/$PACKAGE\n"
         "    # Perfect'OS: the folder it runs from (sd-folder beside this script), when a boot menu started it.\n"
         "    LOADER=\n"
         "    FROM=$(cat \"$(dirname \"$0\")/sd-folder\" 2>/dev/null || true)\n"
         "    case \"$FROM\" in\n"
         "        \"$CARD\"/autorun/*/*) [ \"$FROM\" = \"$TARGET\" ] || { TARGET=$FROM; LOADER=1; } ;;\n"
         "    esac\n"),
        ("    if [ -f \"$AUTORUN/autorun.sh\" ] && ! grep -qF",
         "    if [ -z \"$LOADER\" ] && [ -f \"$AUTORUN/autorun.sh\" ] && ! grep -qF"),
        (loops + "        [ ! -f \"$AUTORUN/$name\" ] || cp",
         "    [ -n \"$LOADER\" ] ||" + loops[3:] + "        [ ! -f \"$AUTORUN/$name\" ] || cp"),
        (loops + "        { cp \"$WORK/zip/autorun/$name\"",
         "    [ -n \"$LOADER\" ] ||" + loops[3:] + "        { cp \"$WORK/zip/autorun/$name\""),
        (loops + "        if [ -f \"$WORK/old-$name\" ]; then",
         "    [ -n \"$LOADER\" ] ||" + loops[3:] + "        if [ -f \"$WORK/old-$name\" ]; then"),
    ]
    for old, new in edits:
        if text.count(old) != 1:
            raise RuntimeError(f"install/sd-update.sh changed: {old.strip()[:60]!r} found {text.count(old)} times")
        text = text.replace(old, new)
    first, rest = text.split("\n", 1)  # the #! line stays first
    return first + "\n# Perfect'OS: made by tools/make_release.py from sample-base's install/sd-update.sh (see there).\n" + rest


NOTES_FILES = ("melodee-notes", "libonnxruntime.so.1", "guitar.onnx", "piano.onnx")
IPHONE_FILES = ("usbmuxd", "iphone-link")


def collect(binary, version, commit, stems=ROOT / "build/stems", notes=ROOT / "build/notes",
            iphone=ROOT / "build/iphone"):
    """Every file of the zip, as {path in zip: bytes}. `stems`: the stem separator as tools/stems/build.py leaves it;
    `notes`: the note program as tools/notes/build.py does; `iphone`: the iPhone's programs as tools/iphone/build.py does."""
    device = base_device()
    if not binary.is_file():
        raise RuntimeError(f"Missing {binary}; run ./release.sh")
    for name in ("melodee-stems", "spleeter-4stems.f16"):
        if not (stems / name).is_file():
            raise RuntimeError(f"Missing {stems / name}; run ./release.sh")
    for name in NOTES_FILES:
        if not (notes / name).is_file():
            raise RuntimeError(f"Missing {notes / name}; run ./release.sh")
    for name in IPHONE_FILES:
        if not (iphone / name).is_file():
            raise RuntimeError(f"Missing {iphone / name}; run ./release.sh")
    files = {f"{PACKAGE}/sample-base": binary.read_bytes()}
    for name in device.SD_FILES[1:]:
        files[f"{PACKAGE}/{name}"] = (BASE / "install" / name).read_bytes()
    files[f"{PACKAGE}/SHA256SUMS"] = sums(files, PACKAGE + "/").encode()
    files[f"{PACKAGE}/perfectos-update.sh"] = perfectos_update_script().encode() # updates where it runs from; in RELEASE.sha256, not SHA256SUMS (what sd-worker copies)
    files[f"{PACKAGE}/app"] = b"perfectos\n" # sd-worker.sh starts sample-base --app perfectos (src/main.cpp)
    files[f"{PACKAGE}/VERSION"] = f"{version} {commit}\n".encode()
    script, manifest = autorun_script(version), autorun_manifest()
    files["autorun/autorun.sh"] = script.encode()
    files["autorun/autorun.json"] = manifest.encode()
    files["autorun/autorun.check"] = device.autorun_check(manifest, script).encode()
    # Beside the files sd-worker.sh checks, so the zip unpacks to the one autorun folder.
    files[f"{PACKAGE}/README.txt"] = readme(version, commit)
    # What Perfect'OS changed, and Melodee's own list (NOTICE, section 7(c): each one's changes are its own).
    files[f"{PACKAGE}/CHANGELOG-PERFECTOS.md"] = (ROOT / "CHANGELOG-PERFECTOS.md").read_bytes()
    files[f"{PACKAGE}/CHANGELOG.md"] = (ROOT / "CHANGELOG.md").read_bytes()
    licenses = f"{PACKAGE}/licenses"
    files[f"{licenses}/LICENSE-AGPL-3.0.txt"] = (ROOT / "LICENSE").read_bytes()
    files[f"{licenses}/NOTICE.txt"] = (ROOT / "NOTICE").read_bytes() # the additional terms under section 7
    files[f"{licenses}/THIRD_PARTY.md"] = (ROOT / "THIRD_PARTY.md").read_bytes()
    files[f"{licenses}/ellic-core-LICENSE.txt"] = (ROOT / "core/LICENSE").read_bytes() # the core/ submodule, MIT
    files[f"{licenses}/Rubik-OFL.txt"] = (ROOT / "build/deps/rubik/OFL.txt").read_bytes()
    for face in sorted((ROOT / "build/deps/fonts").glob("*/OFL.txt")): # Settings > SCREEN > Font (src/melodee/dependencies.py FACES)
        files[f"{licenses}/fonts/{face.parent.name}-OFL.txt"] = face.read_bytes()
    files[f"{licenses}/fonts/perfect_cjk-OFL.txt"] = (ROOT / "src/melodee/ui/fonts/perfect_cjk-OFL.txt").read_bytes() # tools/gen_cjk_fonts.py
    files[f"{licenses}/JUCE-LICENSE.md"] = (ROOT / "build/deps/JUCE/LICENSE.md").read_bytes()
    # Plug-ins (docs/MELODEE.md): the VST3 SDK and LV2 libraries inside JUCE, the CLAP headers, and the armhf runtime inside the binary's support pack.
    files[f"{licenses}/VST3-SDK-LICENSE.txt"] = (ROOT / "build/deps/JUCE/modules/juce_audio_processors_headless/format_types/VST3_SDK/LICENSE.txt").read_bytes()
    files[f"{licenses}/CLAP-LICENSE.txt"] = (ROOT / "build/deps/clap/LICENSE").read_bytes()
    lv2_sdk = ROOT / "build/deps/JUCE/modules/juce_audio_processors_headless/format_types/LV2_SDK"
    for lib in ("lilv", "lv2", "serd", "sord", "sratom"):
        files[f"{licenses}/LV2-{lib}-COPYING.txt"] = (lv2_sdk / lib / "COPYING").read_bytes()
    for path in sorted((ROOT / "build/plugin-support/licenses").glob("*")):
        files[f"{licenses}/armhf-runtime/{path.name}"] = path.read_bytes()
    # Schwung's modules (src/melodee/schwung/): Schwung's screen code, packed into the binary (tools/schwung_pack.py),
    # and QuickJS, linked in, that runs it; both as src/melodee/dependencies.py fetched them at their pins.
    files[f"{licenses}/Schwung-LICENSE.txt"] = (ROOT / "build/deps/schwung/LICENSE").read_bytes()
    files[f"{licenses}/QuickJS-LICENSE.txt"] = (ROOT / "build/deps/quickjs/LICENSE").read_bytes()
    # Schwung's 5x7 font, adapted from oled-font-5x7 (MIT, Suz Hinton): its licence kept in release/licenses/.
    files[f"{licenses}/oled-font-5x7-LICENSE.txt"] = (ROOT / "release/licenses/oled-font-5x7-LICENSE.txt").read_bytes()
    # Stems (src/melodee/shell/stems.h): the separating program and its model stay on the card, in a folder of
    # their own; Melodee copies the program into RAM for a job. SpleeterRT, Deezer's Spleeter model and OpenBLAS:
    # their licences beside the others.
    files[f"{PACKAGE}/stems/melodee-stems"] = (stems / "melodee-stems").read_bytes()
    files[f"{PACKAGE}/stems/spleeter-4stems.f16"] = (stems / "spleeter-4stems.f16").read_bytes()
    for path in sorted((stems / "licenses").glob("*")):
        files[f"{licenses}/stems/{path.name}"] = path.read_bytes()
    # Record to notes on GUITAR and PIANO (src/melodee/shell/note_program.h): the same way.
    for name in NOTES_FILES:
        files[f"{PACKAGE}/notes/{name}"] = (notes / name).read_bytes()
    for path in sorted((notes / "licenses").glob("*")):
        files[f"{licenses}/notes/{path.name}"] = path.read_bytes()
    # An iPhone's internet (src/melodee/net/iphone_tether.h): the same way.
    for name in IPHONE_FILES:
        files[f"{PACKAGE}/iphone/{name}"] = (iphone / name).read_bytes()
    for path in sorted((iphone / "licenses").glob("*")):
        files[f"{licenses}/iphone/{path.name}"] = path.read_bytes()
    files[TOP] = (BASE / "install/top-autorun.sh").read_bytes()
    # The boot menus of loaders such as SampleBoot show these. The repository keeps source text only
    # (base/tools/check_private_files.py), so release/sampleboot/make_branding.py draws them here, with
    # the version's numbers. The firmware ignores them; RELEASE.sha256 lists them like every other file.
    drawn = ROOT / "build/sampleboot"
    drawn.mkdir(parents=True, exist_ok=True)
    numbers = re.match(r"v?(\d+\.\d+\.\d+(?:\.\d+)?)", version)
    subprocess.run([sys.executable, str(ROOT / "release/sampleboot/make_branding.py"),
                    numbers.group(1) if numbers else "0.0.0"], cwd=drawn, check=True, stdout=subprocess.DEVNULL)
    for name in ("sampleboot.png", "sampleboot.txt"):
        files[f"autorun/{name}"] = (drawn / name).read_bytes()
    # Plug-ins Perfect'OS ships (tools/build_hs_effects.sh): copied into the card's PerfectOS/Plugins at start
    # (plugin/plugin_rack.cpp install_shipped_plugins). HenrySkillz D.S.B's HS Effects, MIT.
    hs = ROOT / "build/ext/hs-out/HS Effects.clap"
    if hs.is_file():
        files[f"{PACKAGE}/plugins/HS_Effects.clap"] = hs.read_bytes() # sd-update.sh takes no spaces: "_" stands for one
        files[f"{PACKAGE}/licenses/henryskillz/LICENSE"] = (ROOT / "build/ext/hs-kit/LICENSE").read_bytes()
    # The other plug-ins and the instruments it ships (tools/fetch_extras.py, THIRD_PARTY.md): each zip is one plug-in
    # folder with its licence, unzipped into PerfectOS/Plugins once (plugin/plugin_files.cpp install_shipped); sounds/ is
    # copied into PerfectOS/Samples once (shell/sample_library.cpp).
    for path in sorted((ROOT / "build/ext/plugins").glob("*.zip")):
        files[f"{PACKAGE}/plugins/{path.name.replace(' ', '_')}"] = path.read_bytes()
    sounds = ROOT / "build/ext/sounds"
    for path in sorted(sounds.rglob("*")) if sounds.is_dir() else []:
        if path.is_file():
            files[f"{PACKAGE}/sounds/{path.relative_to(sounds).as_posix().replace(' ', '_')}"] = path.read_bytes()
    # MPC Quest's cartridges (tools/quest.py), read where they are (melodee/quest/quest.cpp), each with its LICENSE.txt.
    quest = ROOT / "build/quest"
    if quest.is_dir():
        for path in sorted((quest / "cartridges").rglob("*")):
            if path.is_file():
                files[f"{PACKAGE}/quest/cartridges/{path.relative_to(quest / 'cartridges').as_posix()}"] = path.read_bytes()
        files[f"{licenses}/mpc-quest/LICENSE"] = (quest / "LICENSE").read_bytes()
    # The courses' loops (tools/make_lesson_loops.py, CC0): copied into the card's PerfectOS/Samples at start.
    for loop in sorted((ROOT / "build/loops").glob("*.wav")):
        files[f"{PACKAGE}/lessons/loops/{loop.name.replace(' ', '_')}"] = loop.read_bytes() # copied back with spaces
    # The demo song, "Le Cercle" by Cris Tof (shared with permission, licenses/demo/README.txt): build/demo-card is a
    # card's top as Song to Kit leaves it (its stems, kit and Beat-Train song; long audio as Ogg), copied to the card's
    # top once at start (shell/sample_library.cpp).
    demo = ROOT / "build/demo-card"
    for path in sorted(demo.rglob("*")) if demo.is_dir() else []:
        relative = path.relative_to(demo).as_posix()
        if path.is_file() and not relative.startswith("autorun/"): # the separator mounted there to make it
            files[f"{PACKAGE}/demo/{relative.replace(' ', '_')}"] = path.read_bytes() # copied back with spaces
    if any(name.startswith(f"{PACKAGE}/demo/") for name in files):
        files[f"{PACKAGE}/licenses/demo/README.txt"] = (ROOT / "release/demo/README.txt").read_bytes()
    # Perfect'OS: the boot sound, heard once as the app starts (shell/sample_files.cpp, Context::browser_tick)
    files[f"{PACKAGE}/boot.wav"] = (ROOT / "release/boot.wav").read_bytes()
    # The courses' voice (courses/make_voice.py), where shell/lesson_jobs.cpp looks for it. None made: silent lessons.
    voice = ROOT / "build/voice"
    # build/voice/<language>/<course>/NN.wav, shipped as Ogg Vorbis (a tenth of the size; the MPC reads Ogg) where
    # ffmpeg is on the PATH, kept in build/voice-ogg; else as WAV.
    ffmpeg = shutil.which("ffmpeg")
    for wav in sorted(voice.glob("*/*/*.wav")) if voice.is_dir() else []:
        where = f"{PACKAGE}/lessons/{wav.parent.parent.name}/{wav.parent.name}/"
        if not ffmpeg:
            files[where + wav.name] = wav.read_bytes()
            continue
        ogg = ROOT / "build/voice-ogg" / wav.relative_to(voice).with_suffix(".ogg")
        if not ogg.is_file() or ogg.stat().st_mtime < wav.stat().st_mtime:
            ogg.parent.mkdir(parents=True, exist_ok=True)
            subprocess.run([ffmpeg, "-v", "error", "-y", "-i", str(wav), "-ac", "1", "-ar", "44100", "-c:a", "libvorbis", "-q:a", "4", str(ogg)], check=True)
        files[where + ogg.name] = ogg.read_bytes()
    if any(name.startswith(f"{PACKAGE}/lessons/") for name in files):
        files[f"{PACKAGE}/licenses/voice/README.txt"] = (ROOT / "courses/VOICE.txt").read_bytes()
    # For the computer, not the MPC: a double-click opens the sampler's page (the MPC plugged in over USB).
    files[f"{PACKAGE}/PerfectOS.html"] = (ROOT / "release/PerfectOS.html").read_bytes()
    assert all(name.startswith("autorun/") or name == TOP for name in files), "the zip is the autorun folder and its top autorun.sh"
    # sd-update.sh (path_ok) refuses a release with any other character in a path: no update would install.
    odd = [name for name in files if re.search(r"[^A-Za-z0-9._+/-]", name)]
    assert not odd, f"paths sd-update.sh refuses: {odd[:5]}"
    return files


def release_list(files):
    """RELEASE.sha256: the SHA-256 of every file in the zip except the list,
    its signature and the top autorun.sh, sorted by path."""
    return "".join(hashlib.sha256(files[name]).hexdigest() + "  " + name + "\n"
                   for name in sorted(files) if name not in (LIST, LIST + ".sig", TOP)).encode()


def public_key():
    """The public key from src/melodee/shell/update.h, as PEM text."""
    text = (ROOT / "src/melodee/shell/update.h").read_text()
    lines = re.findall(r'^\s*"([^"\n]*)\\n"', text, re.MULTILINE)
    begin, end = lines.index("-----BEGIN PUBLIC KEY-----"), lines.index("-----END PUBLIC KEY-----")
    return "\n".join(lines[begin:end + 1]) + "\n"


def openssl():
    """Path of an OpenSSL 3 binary (needed for Ed25519 with -rawin; macOS LibreSSL lacks it)."""
    for tool in (os.environ.get("OPENSSL"), "/opt/homebrew/opt/openssl@3/bin/openssl", "/usr/local/opt/openssl@3/bin/openssl", "openssl"):
        if not tool:
            continue
        try:
            version = subprocess.run([tool, "version"], capture_output=True, text=True).stdout
        except OSError:
            continue
        if version.startswith("OpenSSL 3"):
            return tool
    raise RuntimeError("Signing needs OpenSSL 3 (brew install openssl@3, or set OPENSSL)")


def sign(files, key=SIGNING_KEY):
    """Adds RELEASE.sha256 and its signature to `files`. Fails if the
    signature does not verify with the public key in update.h, because
    Melodee would reject that release as an update."""
    if not Path(key).is_file():
        raise RuntimeError(f"No signing key at {key}. Create one with\n"
                           f"  openssl genpkey -algorithm ed25519 -out {key}\n"
                           "and put its public key (openssl pkey -in KEY -pubout) in src/melodee/shell/update.h.\n"
                           "Back up the key: installed versions of Melodee only accept updates signed with it.")
    tool = openssl()
    listing = release_list(files)
    with tempfile.TemporaryDirectory() as temp:
        temp = Path(temp)
        (temp / "list").write_bytes(listing)
        (temp / "public.pem").write_text(public_key())
        subprocess.run([tool, "pkeyutl", "-sign", "-inkey", str(key), "-rawin",
                        "-in", str(temp / "list"), "-out", str(temp / "list.sig")], check=True)
        checked = subprocess.run([tool, "pkeyutl", "-verify", "-pubin", "-inkey", str(temp / "public.pem"), "-rawin",
                                  "-in", str(temp / "list"), "-sigfile", str(temp / "list.sig")], capture_output=True)
        if checked.returncode:
            raise RuntimeError(f"{key} does not match the public key in src/melodee/shell/update.h")
        files[LIST] = listing
        files[LIST + ".sig"] = (temp / "list.sig").read_bytes()
    return files


def scan(name, data):
    for pattern in FORBIDDEN:
        if pattern.search(data):
            raise RuntimeError(f"{name} contains {pattern.pattern.decode()!r}; refusing to package it")


def write_zip(files, output, timestamp):
    """A reproducible zip: sorted entries, one timestamp, fixed permissions."""
    date = gmtime(max(timestamp, 315532800 + 86400))[:6]  # zip dates start in 1980
    output.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name in sorted(files):
            info = zipfile.ZipInfo(name, date)
            info.compress_type = zipfile.ZIP_DEFLATED
            mode = 0o755 if name.endswith(".sh") or name.endswith("/sample-base") else 0o644
            info.external_attr = (0o100000 | mode) << 16
            info.create_system = 3
            archive.writestr(info, files[name])


def built_as(binary_bytes, version):
    """Whether the build to ship was made as `version` (MELODEE_VERSION, shell/update.cpp): a stale stripped copy
    (build/melodee.release left from an earlier ./release.sh) would ship an old app under a new version's name, and
    the MPC would go on reporting and offering the old one."""
    return re.search(rb"(?<![\w.])" + re.escape(version.encode()) + rb"(?![\w.])", binary_bytes) is not None


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("version", help="release version, such as v0.1.0-alpha.1")
    parser.add_argument("--binary", default=str(ROOT / "build/melodee.release"), help="stripped build to ship")
    parser.add_argument("--allow-dirty", action="store_true", help="package uncommitted changes (not for sending)")
    arguments = parser.parse_args()
    if not VERSION.fullmatch(arguments.version):
        raise SystemExit("Version must look like v0.1.0, v0.1.0.1 or v0.1.0-alpha.1")
    if git("status", "--porcelain") and not arguments.allow_dirty:
        raise SystemExit("Commit first: a release names the commit its source is at")
    commit = git("rev-parse", "--short=12", "HEAD")
    binary = Path(arguments.binary)
    if binary.is_file() and not built_as(binary.read_bytes(), arguments.version):
        raise SystemExit(f"{binary} was not built as {arguments.version}: run ./release.sh {arguments.version}")
    files = collect(Path(arguments.binary), arguments.version, commit)
    for name, data in files.items():
        scan(name, data)
    sign(files)
    output = ROOT / "dist" / f"PerfectOS-MPC-Sample-{arguments.version}.zip"
    write_zip(files, output, int(git("log", "-1", "--format=%ct")))
    digest = hashlib.sha256(output.read_bytes()).hexdigest()
    output.with_name(output.name + ".sha256").write_text(f"{digest}  {output.name}\n")
    print(f"Wrote {output} ({output.stat().st_size // 1024} KiB) at {commit}")
    print(f"SHA256: {digest}")


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, ValueError, OSError, subprocess.CalledProcessError) as error:
        raise SystemExit(str(error))
