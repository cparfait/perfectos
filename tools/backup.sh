#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
# A copy of every repository of the project in backups/: one git bundle each,
# holding the commits and every ref (branches, tags), checked by git bundle
# verify before it is reported. A bundle restores with `git clone <bundle>`;
# it does not replace a remote, it covers a lost disk.
#
#     tools/backup.sh                 # backups/<repo>-<date>.bundle
#     BACKUP_DIR=/media/usb/perfectos tools/backup.sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd -P)
OUT=${BACKUP_DIR:-$ROOT/backups}
STAMP=${BACKUP_STAMP:-$(date +%Y%m%d-%H%M)}
mkdir -p "$OUT"

failed=0
for repo in . core base sdk/sample-plugin-sdk; do
    if [ ! -d "$ROOT/$repo" ]; then
        echo "skip $repo: no checkout (git submodule update --init)" >&2
        continue
    fi
    name=$(printf '%s' "$repo" | sed -e 's|^\.$|perfectos|' -e 's|/|-|g')
    out="$OUT/$name-$STAMP.bundle"
    git -C "$ROOT/$repo" bundle create "$out" --all >/dev/null 2>&1 || {
        echo "FAILED to write $out" >&2
        failed=1
        continue
    }
    if git -C "$ROOT/$repo" bundle verify "$out" >/dev/null 2>&1; then
        bytes=$(wc -c < "$out" | tr -d ' ')
        printf '%s  %s\n' "$(awk -v b="$bytes" 'BEGIN { printf "%6.1f MB", b / 1048576 }')" "$out"
    else
        echo "BROKEN: $out (git bundle verify failed)" >&2
        failed=1
    fi
done

[ "$failed" -eq 0 ] || exit 1
echo "backups verified in $OUT"
