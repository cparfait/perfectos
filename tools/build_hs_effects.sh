#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# HenrySkillz D.S.B's HS Effects (MIT, github.com/Holla-Back-Entertainment/henryskillz-mpc-sample-mod-kit) as one
# CLAP for the MPC Sample: build/ext/hs-out/HS Effects.clap, which tools/make_release.py ships in
# autorun/perfectos/plugins. Its own check (check-clap) runs on it. Needs build/deps/clap (./build.sh fetches it).
set -eu
cd "$(dirname "$0")/.."
[ -d build/ext/hs-kit ] || git -c core.autocrlf=false clone --depth 1 --branch v0.9.0 https://github.com/Holla-Back-Entertainment/henryskillz-mpc-sample-mod-kit build/ext/hs-kit
mkdir -p build/ext/hs-out
docker run --rm --platform linux/arm64 -v "$PWD/build/ext/hs-kit:/w" -v "$PWD/build/deps/clap:/clap:ro" -v "$PWD/build/ext/hs-out:/out" -w /w/src melodee-builder sh -ec '
  F="clap/hs_clap.c"; for f in hs_ladspa.c hs_eq2.c hs_pump.c hs_heat.c hs_crush.c hs_bass_focus.c hs_tube_strip.c hs_bus.c hs_xsat.c hs_channel.c hs_saturator.c hs_air_exciter.c hs_env.c; do F="$F fx/$f"; done
  gcc -std=c11 -O2 -Wall -Wextra -Werror -shared -fPIC -fvisibility=hidden -D_GNU_SOURCE -I/clap/include -Ifx $F -o "/out/HS Effects.clap" -s -lm
  gcc -std=c11 -O2 -Wall -Wextra -D_GNU_SOURCE -I/clap/include clap/check-clap.c -o /out/check-clap -ldl -lm
  /out/check-clap "/out/HS Effects.clap" | tail -1'
