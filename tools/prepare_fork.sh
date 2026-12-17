#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Perfect'OS contributors
# Point this repository, and the submodules that carry the fork's own commits,
# at a fork's own repositories, and add the `fork` remote. Nothing is pushed:
# the script prints what to push. See docs/FORK.md.
#
#     tools/prepare_fork.sh <account>                      # github.com/<account>
#     tools/prepare_fork.sh <account> --mirror-submodules   # also sdk/
#     tools/prepare_fork.sh <account> --host gitlab.com
set -eu

OWNER=
HOST=github.com
MIRROR=0
while [ "$#" -gt 0 ]; do
    case "$1" in
        --mirror-submodules) MIRROR=1 ;;
        --host)
            shift
            if [ "$#" -eq 0 ]; then
                echo "--host needs a value" >&2
                exit 2
            fi
            HOST=$1
            ;;
        -*)
            echo "unknown option: $1" >&2
            exit 2
            ;;
        *)
            if [ -z "$OWNER" ]; then
                OWNER=$1
            else
                echo "unexpected argument: $1" >&2
                exit 2
            fi
            ;;
    esac
    shift
done

if [ -z "$OWNER" ]; then
    echo "usage: tools/prepare_fork.sh ACCOUNT [--host HOST] [--mirror-submodules]" >&2
    exit 2
fi

ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd -P)
cd "$ROOT"
URL="https://$HOST/$OWNER"

# Absolute URLs: a relative one (../sample-base.git) resolves against the
# cloner's origin and breaks a third party's `git clone --recurse-submodules`.
# core/ carries the fork's own commits (Melodee 0.13.2's merge), and base/ its
# pinned JUCE 9.0.7, so both live in the fork's own repository, on its `core` and
# `base` branches: one repository to clone, none to mirror. The SDK stays on the upstream
# unless --mirror-submodules says the fork builds it too.
git config -f .gitmodules submodule.core.url "$URL/perfectos.git"
git config -f .gitmodules submodule.core.branch core
git config -f .gitmodules submodule.base.url "$URL/perfectos.git"
git config -f .gitmodules submodule.base.branch base
if [ "$MIRROR" -eq 1 ]; then
    git config -f .gitmodules submodule.sdk/sample-plugin-sdk.url "$URL/sample-plugin-sdk.git"
else
    git config -f .gitmodules submodule.sdk/sample-plugin-sdk.url "https://github.com/keremimo/sample-plugin-sdk.git"
fi

remote() {
    if git -C "$1" remote get-url fork >/dev/null 2>&1; then
        git -C "$1" remote set-url fork "$2"
    else
        git -C "$1" remote add fork "$2"
    fi
    printf 'fork -> %s (%s)\n' "$2" "$1"
}

remote . "$URL/perfectos.git"
remote core "$URL/perfectos.git"
remote base "$URL/perfectos.git"
if [ "$MIRROR" -eq 1 ]; then
    remote sdk/sample-plugin-sdk "$URL/sample-plugin-sdk.git"
fi

PUSH_EXTRA=
if [ "$MIRROR" -eq 1 ]; then
PUSH_EXTRA="
    git -C sdk/sample-plugin-sdk push -u fork main"
fi

cat <<EOF

Nothing was pushed. Commit the URLs, then push:

    git add .gitmodules
    git commit -m "build(fork): absolute submodule URLs and the fork remote"
    git -C core push fork perfectos:core
    git -C base push fork perfectos:base
    git push -u fork perfectos
    git push fork <the fork's own tags>     # not --tags: Melodee's are here too
$PUSH_EXTRA

Check it the way another person would:

    git clone --recurse-submodules $URL/perfectos.git /tmp/clone-test
EOF
