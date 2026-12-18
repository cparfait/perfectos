# Improvements: known gaps, and why they matter

From a review on 2026-12-09 (static analysis, git, docs). Sizes and counts are
from that day. The points are ranked by risk.

## P1: engineering

1. **One monolithic test suite**: `tests/melodee.cpp` is 947 KB and 14,289
   lines, one sequential `main()` with no filter, and
   `tests/test_melodee.py` hard-codes the list of sources under test. Split it
   by area, add `--list` and `--filter`, and find the sources by themselves.
2. **No ASan/UBSan and no fuzzing**, though the app parses files it cannot
   trust (`.xpj`, `.xpm`, `.xty`, `.xpn`, SFZ, SF2, EXS, DecentSampler,
   WAV/MP3/FLAC/OGG/AIFF, `.mldp` projects). A job with
   `-fsanitize=address,undefined` on the test binary and three fuzzers
   (project, MPC program, SF2) would cover the most concrete risk.
3. **Recent features without tests**: `SongKit`, Beat-Train and
   `stems-engine.js` appear in no test.
4. **Pages without tests**: 60 files, about 13,900 lines. `--melodee-preview`
   already draws some 265 screens: comparing the PNGs with a reference would
   catch visual regressions almost for free.
5. **Reproducible builds**: the `debian:bookworm-slim` image is not pinned by
   digest, nor are the apt packages. Pin the image, lock the versions, and ship
   an SBOM with the release.
6. **Oversized files**: `src/melodee/tools.cpp` (4,331 lines),
   `src/melodee/shell/context.h` (1,005 lines, about 403 methods, included by
   61 files), `context.cpp` (2,717). Split them by area, starting with
   `tools.cpp` (command-line tools, low risk).
7. **Constants**: 142 hard-coded `44100`. The model is 44.1 kHz by design, so
   this is not a bug, but a named constant would prevent drift if a 48 kHz path
   appears.
8. **Full CI**: the `build` job (Docker, QEMU arm64) runs by hand or weekly.
   Make it daily once its build time is known.

## P2: product, docs, web

1. **Large and duplicated docs**: `MELODEE.md` is 230 KB, `MELODEE_PARITY.md`
   102 KB, `ROADMAP.md` 57 KB. The English and French guides can drift apart: a
   test checks that both have the same chapters, not that they say the same
   thing.
2. **Translation**: thirteen languages are offered, for the lessons, the pages' help
   and the web page with its manual (since 0.4.6). The interface is in English,
   and « Premiers pas » is in French only. No native speaker has read the
   German, Italian, Spanish, Polish, Chinese, Japanese and Korean texts yet.
3. **Web server security**: good defences are in place (`Host` check,
   `x-melodee` header, `Content-Length`, `nosniff`, `no-store`). Add
   `Content-Security-Policy` and `Referrer-Policy` in
   `core/src/melodee/web/web_server.cpp` (a change to make in the submodule).
4. **Web code**: 23 `innerHTML` in the JavaScript, with no lint and no
   end-to-end test. ESLint would point out the risky ones.
5. **Release size**: about 201 MB, of which 79 MB is the separation model and
   about 89 MB the lessons' voices. Optional packs fetched on demand would
   divide the zip by about three.
