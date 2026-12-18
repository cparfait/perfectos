#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# SLIP (Outside Audio, GPL-3.0-only) as Perfect'OS ships it: its release's source with tools/slip/perfectos.patch (the
# WAV browser plays the file it stops on; a Perfect'OS card is a card), built with inMusic's MPC plug-in SDK (MIT) at
# the commit SLIP's BUILD.txt names and Zig 0.17.1, checked by tools/slip/preview_check.cpp, then packed over
# build/ext/plugins/SLIP.zip. Run it after tools/fetch_extras.py, which makes that zip from the release as it is.
# PYTHON: the computer's Python 3 (default python3). Needs docker and the melodee-builder image.
set -eu
cd "$(dirname "$0")/../.."
PY=${PYTHON:-python3}
W=build/ext/slip
SDK=build/ext/mpc-plugin-builder-sdk
ZIG=build/ext/zig-arm64
rm -rf "$W" && mkdir -p "$W"
"$PY" tools/slip/pack.py source "$W"
patch -p1 -s --no-backup-if-mismatch -d "$W" < tools/slip/perfectos.patch
[ -d "$SDK" ] || git -c core.autocrlf=false clone -q https://github.com/inmusic-software/mpc-plugin-builder-sdk "$SDK"
git -C "$SDK" -c advice.detachedHead=false checkout -q c2a720c87dd68cec2d95fe0382099f9b279c3707
if [ ! -d "$ZIG/ziglang" ]; then # Zig for the container (linux/arm64), as pip ships it
    "$PY" -m pip download -q ziglang==0.17.1 --platform manylinux_2_17_aarch64 --only-binary=:all: --no-deps -d build/ext/zigwheel
    "$PY" -c "import glob, sys, zipfile; zipfile.ZipFile(glob.glob('build/ext/zigwheel/ziglang-0.17.1-*.whl')[0]).extractall(sys.argv[1])" "$ZIG"
fi
MSYS_NO_PATHCONV=1 docker run --rm --platform linux/arm64 -v "$PWD:/r" -w /r melodee-builder sh -ec '
  printf "#!/bin/sh\nexec env PYTHONPATH=/r/'"$ZIG"' python3 -m ziglang \"\$@\"\n" > /tmp/zig && chmod +x /tmp/zig
  PATH=/tmp:$PATH python3 '"$SDK"'/tools/build.py /r/'"$W"' | tail -4
  card=/tmp/card; mkdir -p $card/PerfectOS/Plugins $card/PerfectOS/Samples
  python3 -c "
import math, struct, sys, wave
for name, hz in ((\"a\", 440), (\"b\", 660)):
    with wave.open(sys.argv[1] + \"/\" + name + \".wav\", \"wb\") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100)
        w.writeframes(b\"\".join(struct.pack(\"<hh\", v, v) for v in (int(12000 * math.sin(2 * math.pi * hz * n / 44100)) for n in range(44100))))
" $card/PerfectOS/Samples
  g++ -std=c++17 -O1 -I'"$SDK"'/framework -I'"$W"'/src tools/slip/preview_check.cpp -o /tmp/preview_check -ldl -pthread
  /tmp/preview_check /r/'"$W"'/build/native/slip.so $card'
"$PY" tools/slip/pack.py zip "$W"
