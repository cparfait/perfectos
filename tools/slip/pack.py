#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""SLIP for Perfect'OS (tools/slip/build.sh runs it).
  pack.py source <dir>  SLIP's source as its release ships it (Source/SLIP), from tools/fetch_extras.py's download, in <dir>
  pack.py zip <dir>     build/ext/plugins/SLIP.zip: the release's folder, with the patched source of <dir>, the plug-in
                        <dir>/build made of it (VST/*.so, version.xml, Plugin Skins) and its README and plugin.json"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import fetch_extras  # noqa: E402

URL, DIGEST, FOLDER, INSIDE = fetch_extras.EXTRAS["SLIP"]
SOURCE = f"{FOLDER}/Source/SLIP/"


def release():
    return fetch_extras.unpack(fetch_extras.fetch(URL, DIGEST), FOLDER, INSIDE)


def main(what, where):
    where = Path(where)
    files = release()
    if what == "source":
        for name, data in files.items():
            if name.startswith(SOURCE):
                (where / name[len(SOURCE):]).parent.mkdir(parents=True, exist_ok=True)
                (where / name[len(SOURCE):]).write_bytes(data)
        return 0
    built = where / "build" / FOLDER
    for name in [n for n in files if n.startswith(SOURCE) or n.startswith(f"{FOLDER}/Plugin Skins/")]:
        del files[name]
    for path in sorted(where.rglob("*")):  # the source as changed, without what the build left
        relative = path.relative_to(where).as_posix()
        if path.is_file() and not relative.startswith("build/"):
            files[SOURCE + relative] = path.read_bytes()
    for path in sorted(built.rglob("*")):
        if path.is_file():
            files[f"{FOLDER}/{path.relative_to(built).as_posix()}"] = path.read_bytes()
    for name in ("README.md", "plugin.json"):
        files[f"{FOLDER}/{name}"] = (where / name).read_bytes()
    made = fetch_extras.pack(files)
    (fetch_extras.PLUGINS / "SLIP.zip").write_bytes(made)
    print(f"SLIP (Perfect'OS): {len(made) // 1024} KiB")
    return 0


if __name__ == "__main__":
    sys.exit(main(*sys.argv[1:]))
