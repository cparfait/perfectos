# Sources and attribution

## Project licence

Melodee: Copyright (C) 2026 Kerem Kilic (Ellic Studio), AGPL-3.0-only. The
full text is in `LICENSE`.

## Perfect'OS

Perfect'OS is a fork of Melodee by Kerem Kilic (Ellic Studio)
(https://github.com/keremimo/melodee-sample), under the same AGPL-3.0-only
licence. Everything below about Melodee's sources still holds for it.

## Boot art

Perfect'OS replaces Melodee's boot art with its own: the wordmark
(`src/melodee/ui/boot_logo.cpp`) and the ground behind it
(`src/melodee/ui/boot_backdrop.cpp`) are drawn by
`release/sampleboot/make_branding.py` and are under the AGPL like the rest
of this code. Melodee's own logo and the night city backdrop, which only
their authors may use, are not in this fork.

## Lesson voice

The lessons' spoken steps (made by `courses/make_voice.py` into `build/voice/`,
shipped in release zips as `autorun/perfectos/lessons/`) are synthetic:
Piper (GPL-3.0) for French, English, German, Italian, Spanish, Polish, Dutch,
Russian, Ukrainian and Portuguese (the English files are CC BY-NC-SA 4.0,
non-commercial); Kokoro (Apache-2.0) for Chinese and Japanese;
Supertonic 3 (Open RAIL-M) for Korean. The programs only make the files, and
neither they nor the voice models are in this repository. `courses/VOICE.txt`
names each voice, with its licence, and travels with the files as
`licenses/voice/README.txt`.

## sample-base

The runtime, drivers, build and install scripts come from sample-base
(https://github.com/keremimo/sample-base), the `base/` submodule, under
AGPL-3.0-only. Its own `THIRD_PARTY.md` lists its sources.

## ellic-core

Melodee's engine, model and shared files come from ellic-core
(https://github.com/keremimo/ellic-core), the `core/` submodule: Copyright
(c) 2026 Kerem Kilic (Ellic Studio), MIT. Its licence is in release zips as
`licenses/ellic-core-LICENSE.txt`; its own `THIRD_PARTY.md` lists its
sources.

## JUCE

JUCE 9.0.5, Raw Material Software Limited, pinned commit
`d60b7a78030661574a615b586d9325ba7a7fa7dd`, used under AGPLv3 (JUCE also
offers a commercial licence). The base's `tools/dependencies.py` fetches it
into ignored `build/deps/JUCE`, whose `LICENSE.md` and `JUCE.spdx.json`
travel with it; release zips include `LICENSE.md`. Its MP3 decoder
(`JUCE_USE_MP3AUDIOFORMAT`, for an MPC expansion's previews) is on: JUCE's
own code, under the same licence; the MP3 patents ran out in 2017.

## Plug-in hosting

- The VST3 SDK, Steinberg Media Technologies GmbH, MIT licence, as bundled
  in JUCE (`juce_audio_processors_headless/format_types/VST3_SDK`); release
  zips include its `LICENSE.txt`.
- The CLAP headers, free-audio/clap 1.2.9, Alexandre Bique and the CLAP
  contributors, MIT licence (`build/deps/clap`, fetched by
  `src/melodee/dependencies.py`); release zips include its `LICENSE`.
- LV2: lilv, serd, sord and sratom (David Robillard) and the LV2 headers,
  ISC licence, as bundled in JUCE
  (`juce_audio_processors_headless/format_types/LV2_SDK`); release zips
  include their `COPYING` files.
- VST2: `src/melodee/plugin/vst2_abi.h` is Melodee's own description of the
  VST 2.4 binary interface, written from its public layout. No Steinberg
  VST2 SDK file is used.
- The GUI-library stubs (`tools/plugin_support/make_stubs.py`) are
  generated: functions returning 0 under the names Debian's libGL, libX11
  and others export. None of those libraries' code is copied.
- Libraries plug-ins use for sound and the MPC lacks
  (`tools/plugin_support/SURVEY.md`): Debian bookworm's aarch64 libsndfile
  (LGPL-2.1+) with libFLAC, libogg, libvorbis, libvorbisenc, libopus
  (BSD-style) and libmp3lame (LGPL-2.0+), libsamplerate (BSD-2-Clause)
  and FFTW 3 (GPL-2+), unchanged, in the same pack;
  their copyright files travel in `licenses/armhf-runtime/` too.
- The 32-bit bridge's runtime: Debian bookworm's armhf loader, glibc
  (LGPL-2.1+), libstdc++ and libgcc_s (GPL-3 with the GCC Runtime Library
  Exception), unchanged, packed into the binary by
  `tools/plugin_support/build.py`. Release zips carry their copyright
  files, the licence texts and the package versions in
  `licenses/armhf-runtime/`; the source is those Debian packages' source.
- Plug-ins themselves are not part of Melodee and none ship with it: each
  is the user's own, under its own licence.

## Lesson loops

`autorun/perfectos/lessons/loops/Lesson Drum Loop.wav` and `Lesson Stems Loop.wav` are synthesized from nothing
by `tools/make_lesson_loops.py` (drums, bass and chords drawn in code; the voice spoken by the Piper voice of the
lessons). They are dedicated to the public domain (CC0 1.0). Perfect'OS copies them into the card's
`PerfectOS/Samples` at start for the Sampler and Stems courses.

## Demo song

`autorun/perfectos/demo/` holds "Le Cercle" by Cris Tof (2026): its stems, the kit Song to Kit made from it and its
Beat-Train song. All rights reserved by the author; shared with Perfect'OS with permission and not covered by the
AGPL (`licenses/demo/README.txt`). Perfect'OS copies it to the card's top once at start.

## MPC Quest

LEARN's last card runs the portable core of MPC Quest by mattaereal, https://github.com/mattaereal/mpc-quest at commit
`eba98b3`, under the MIT License (Copyright (c) 2026 MPC Quest Contributors; `licenses/mpc-quest/LICENSE` in the
release). `tools/quest.py` fetches it. Only its `src/core` is compiled in, with four on-screen labels reworded for
Perfect'OS, accented letters and Chinese, Japanese and Korean ones added (from Noto Sans, `tools/quest_glyphs.txt`),
and its texts and the cartridges' translated by Perfect'OS (`tools/quest_<code>.json`); its own screen, audio and MIDI drivers are left out, and `src/melodee/quest/` connects it to Perfect'OS.
Not made or endorsed by mattaereal.

`autorun/perfectos/quest/cartridges/` holds its three cartridges, each with a `LICENSE.txt`:

| Sounds | Origin | Licence |
| --- | --- | --- |
| Electric piano chords in `01-day-one-beats` (`chord_1.wav` to `chord_4.wav`) | jRhodes3d by Jeff Learman, https://github.com/sfzinstruments/jlearman.jRhodes3d, cut and leveled by MPC Quest | CC BY 4.0 |
| Loops, backings, bass, leads and chords of `01-day-one-beats` and `02-chop-and-melody` | Synthesized by MPC Quest | CC BY 4.0, CC0 1.0 |
| All of `03-modern-grooves` | Synthesized by MPC Quest's `tools/gen_genre_packs.py`, which makes the same files bit for bit | CC BY 4.0 |
| Drum hits of `01-day-one-beats` and `02-chop-and-melody` | Synthesized by the same generator | MIT (the generator) |

MPC Quest took all twelve drum hits of `02-chop-and-melody` and six of `01-day-one-beats` (`hat_alt`, `perc`, `ride`,
`rim`, `tom_hi`, `tom_lo`) from Dirt-Samples, which has no licence. Perfect'OS does not ship those: `tools/quest.py`
replaces them with hits made by MPC Quest's generator.

CC BY 4.0: https://creativecommons.org/licenses/by/4.0/.

## HenrySkillz D.S.B effects

`autorun/perfectos/plugins/HS Effects.clap` is HenrySkillz D.S.B (Drums. Sample. Bass.)'s studio effects
(HS Saturator, HS Channel Strip, HS Bus Compressor, HS Pump, HS Heat, HS Para EQ, HS Crush, HS Bass Focus,
HS Tube Strip and more), by Henry Skillz, from
https://github.com/Holla-Back-Entertainment/henryskillz-mpc-sample-mod-kit, under the MIT License
(Copyright (c) 2026 Henry Skillz; `licenses/henryskillz/LICENSE` in the release). Built unchanged from its
`src/clap` and `src/fx` by `tools/build_hs_effects.sh`. Perfect'OS copies it into the card's
`PerfectOS/Plugins` at start. Not made or endorsed by Henry Skillz.

## Plug-ins and instruments shipped as their makers release them

`tools/fetch_extras.py` fetches these at pinned versions and checksums and puts each in one folder, with its licence,
notices and source where its release has them. `autorun/perfectos/plugins/*.zip` are unzipped into the card's
`PerfectOS/Plugins` once, `autorun/perfectos/sounds/` is copied into `PerfectOS/Samples` once. They are separate works
beside Perfect'OS, not linked into it, and each stays under its own licence. None of their makers makes or endorses
Perfect'OS.

| What | By | Licence | From |
| --- | --- | --- | --- |
| SLIP 1.3.0, Orbit 1.1.0 | Nick Chen (Outside Audio) | GPL-3.0-only, source in the zip; SLIP's fader tracker by Keebz, MIT. SLIP is shipped modified by Perfect'OS (2026-12-18: its browser plays the WAV it stops on, a Perfect'OS card is a card): `tools/slip/perfectos.patch`, built by `tools/slip/build.sh` with inMusic's MPC plug-in SDK (MIT); the changed source is in its zip, its README says so | https://outside-audio.com |
| Rhythm Slicer 2.0.0 | mattaereal | CC0-1.0 | https://github.com/mattaereal/awesome-mpc-sample |
| Loopsy 0.1.1 | GreasyCratez | MIT | https://github.com/GreasyCratez/Loopsy |
| Melodee Poly, PD, Chip 1.0.0 | Kerem Kilic (Ellic Studio) | AGPL-3.0, source at the link | https://github.com/keremimo/mpc-vst-melodee-poly, -pd, -chip |
| Neural Amp Modeler 0.8.0 | Steven Atkinson; MPC Sample build by Kerem Kilic | MIT | https://github.com/keremimo/mpc-vst-neural-amp-modeler |
| MoonBass 0.2.2, TB-MPC-3-P-0 (Slink) 0.9.28 | hdslave | hdslave Plug-in License 1.0: free, the whole unchanged release only, never sold | https://github.com/hdslave |
| GeneralUser GS 2.0.3 | S. Christian Collins | GeneralUser GS License 2.0 | https://github.com/mrbumpy409/GeneralUser-GS |

hdslave's licence forbids including these plug-ins in anything sold: a paid copy of Perfect'OS must leave them out.

## Schwung's modules

The module host (`src/melodee/schwung/`) runs the sound generators, audio
effects and MIDI effects of Schwung (https://github.com/charlesvestal/schwung,
Charles Vestal and contributors, MIT) as a plug-in kind. It came from
melodee-move, which gives it the Ableton Move as its device.

- Schwung's module ABI (the host table, the v2 plug-in table,
  `move_plugin_init_v2`, the audio and MIDI effect tables, `move_info_t` for
  `schwung_move_info()`) is declared field for field in `schwung_api.h`,
  `module_host.cpp` and the tests' stand-in modules (`tests/schwung/fake_*`),
  from Schwung's `src/host/plugin_api_v1.h`, `audio_fx_api_v2.h`,
  `midi_fx_api_v1.h` and `src/host/move_info.h` (MIT, Copyright (c)
  2025-2026 Charles Vestal): the interface a module is built against.
- How its Signal Chain plays a MIDI effect (each message through
  `process_midi`, Move's clock and transport among them, `tick` once a
  block: `src/modules/chain/dsp/chain_midi.c` and `chain_host.c`) is followed
  in `midi_fx.cpp`. No code is copied.
- How a host outside Schwung serves its modules (a complete host table,
  `schwung_move_info()` exported from the process, create and destroy off
  the audio thread) was learnt from Movy
  (https://github.com/DimaDake/schwung-movy, MIT): its `host/vtable.c`,
  `engine/crates/movy-dsp/src/host_vtable.rs`, `move_info.rs` and
  `docs/module-state-support.md`. No code is copied.
- A module's pages are Schwung's own screen code: its shadow UI's grid host
  and My Presets (`src/shadow/shadow_ui_param_pages.mjs`,
  `shadow_ui_presets.mjs`, `shadow_ui_settings.mjs`) and its shared
  libraries (`src/shared`), run by `host.js` (`schwung_pages.*`).
- Fetched: `src/melodee/dependencies.py` fetches Schwung v1.10.0 (commit
  `753ee1ab6c8b67743eabfe0a6583a5cd707d00aa`, checked against a pinned
  SHA-256) into ignored `build/deps/schwung/`: its `src/shared` and
  `src/shadow`, its `LICENSE`, and its screen font, drawn from Schwung's own
  table of it (`tools/param-pages/font5x7.json`). None of it is tracked here.
- The font: Schwung's `scripts/generate_font.py` says it is adapted from
  oled-font-5x7 (https://github.com/noopkat/oled-font-5x7, Copyright (c)
  2014 Suz Hinton, MIT). Its licence, as the npm package oled-font-5x7 1.0.3
  has it, is kept in `release/licenses/oled-font-5x7-LICENSE.txt`.
- Carried in the binary: on the MPC, Melodee's binary carries those files
  unchanged (`tools/schwung_pack.py`, `src/melodee/schwung/schwung_pack.S`)
  and unpacks them into RAM the first time a module wants them; melodee-move
  reads them from the Schwung installed on the Move. As two of them are
  read, `canvas_page.cpp` puts in three seams of Melodee's own (footers in
  the device's words, a page described as its controller describes it); the
  files stay as they are.
- Adapted: what Schwung's `src/shadow/shadow_ui.js` gives that code (its
  `ctx`, views, input routing, tick and draw order) is adapted from it in
  `host.js`; Schwung's screen, its shapes and font, is `schwung_display.*`,
  adapted from its `src/host/js_display.c`. Both say so at their top, with
  Schwung's copyright line.
- Release zips include Schwung's `LICENSE` as
  `licenses/Schwung-LICENSE.txt` and oled-font-5x7's as
  `licenses/oled-font-5x7-LICENSE.txt`.
- Schwung's canvas page contract (`canvas_overlay` and its hooks, the `ctx`
  a page draws and reads through, `handleBack`'s true, the entering push
  kept by the host) and its bitmap font's file format are written in
  `canvas_page.*` from Schwung's `docs/CANVAS_PAGES.md`,
  `src/host/js_display.c` and the pages Radio Garden and Webstream ship. No
  code is copied; the font is read at run time from Schwung's folder (on
  the MPC, the copy the binary carries, above).
- Installing modules from Schwung's catalog follows Schwung Manager
  (`schwung-manager/` at v1.10.0, MIT, Copyright (c) 2025-2026 Charles
  Vestal): `catalog.cpp` adapts its catalog, release.json and release
  metadata reading, version compare, update rule and host check
  (`main.go`, `module_channel.go`), `installer.cpp` its dependency
  order, dependents, kind folders, kept user state, version pin and
  file-by-file merge (`main.go`, `module_config.go`, `atomic_install.go`),
  and `manager.cpp` its catalog service (the copies kept, how old they are)
  and `installModuleWithDeps()` (`main.go`). Each says so at its top, with
  Schwung's copyright line. The archive
  reader (`archive.cpp`) is Melodee's own; `tests/schwung/catalog/` is cut
  from Schwung's `module-catalog.json` and the release metadata Schwung
  Manager reads.
- QuickJS 2025-04-26 (https://bellard.org/quickjs/, Fabrice Bellard and
  Charlie Gordon, MIT), the release Schwung builds (its
  `libs/quickjs/quickjs-2025-04-26`, file for file), runs those pages:
  `src/melodee/dependencies.py` fetches it into ignored `build/deps/quickjs/`
  against a pinned SHA-256; it is linked into the binary. Release zips
  include its `LICENSE` as `licenses/QuickJS-LICENSE.txt`.
- On the MPC, the catalog and modules come over HTTPS
  (`src/melodee/net/https.cpp`) through the MPC's own libcurl
  (`libcurl.so.4`, curl licence), opened at run time. Nothing of curl is
  shipped or linked: the option numbers and codes Melodee uses are declared
  from its public `curl.h`.

- Webstream's Python (`src/melodee/schwung/python.*`): installing
  Webstream fetches, on the MPC, python-build-standalone's cpython 3.13.18
  build (https://github.com/astral-sh/python-build-standalone, release
  20261215, checked against a pinned SHA-256) into the module's folder on
  the card. Fetched, not shipped: nothing of it is in Melodee's source,
  build or packages, and nothing of it is linked. CPython is under the PSF
  License Agreement; its `LICENSE.txt`, which also lists the licences of
  what CPython includes, stays with it on the card (in
  `lib/python313.zip`). python-build-standalone's build scripts are under
  the Mozilla Public License 2.0; its builds include third-party libraries
  under their own licences (OpenSSL under Apache 2.0, SQLite in the public
  domain, zlib, bzip2, xz, libffi, ncurses and others). The
  `sitecustomize.py` and the precompile script Melodee writes there are
  Melodee's own.

melodee-move's packages carry Schwung's, QuickJS's and oled-font-5x7's
licences too (`licenses/Schwung-LICENSE.txt`, `licenses/QuickJS-LICENSE.txt`,
`licenses/oled-font-5x7-LICENSE.txt`).

## Stem separator

Stems (`src/melodee/shell/stems.h`) runs a program of its own,
`melodee-stems`, with a model file beside it. Release zips carry both as
files beside Melodee (`autorun/perfectos/stems/`); neither is linked into
Melodee's binary. `tools/stems/build.py` builds them from sources
`src/melodee/dependencies.py` fetches into ignored `build/deps/` at pinned
commits and checksums:

- The program's driver, `tools/stems/stems_engine.c`, is Melodee's own
  (AGPL-3.0-only). It is linked with the network and STFT code of
  SpleeterRT, James Fung, GPL-3.0, commit
  `d818fb9ca826d31cb7dda60409f3f14e6e789597` of
  https://github.com/james34602/SpleeterRT, unchanged (`spleeter.c`,
  `gemm.c`, `im2col_dilated.c`, `codelet.c`, `stftFix.c`, `cpthread.c`), and
  with dr_wav (David Reid, public domain or MIT No Attribution), which
  SpleeterRT carries.
- OpenBLAS 0.3.28, the OpenBLAS project, BSD-3-Clause, commit
  `5ef8b1964658f9cb6a6324a06f6a1a022609b0c5`, linked in statically.
- The model, `spleeter-4stems.f16`: the 4-stem model of Spleeter, trained by
  Deezer, MIT licence, from
  https://github.com/deezer/spleeter/releases/download/v1.4.0/4stems.tar.gz
  (checked against a pinned SHA-256). `tools/stems/convert_model.py` lays
  its weights out as SpleeterRT's network code reads them, as 16-bit
  floats; the weights themselves are Deezer's.

The web page's Song to Kit can separate on the computer instead:
`src/melodee/web/static/stems-engine.js` is the same SpleeterRT network and
STFT code (same commit, unchanged) with Melodee's own driver
`tools/stems/wasm/stems_wasm.c` and matrix code `tools/stems/wasm/wasm_blas.c`
(both AGPL-3.0-only, in place of OpenBLAS), compiled to WebAssembly by
`tools/stems/wasm/build.sh` (Emscripten 4.0.10). The browser fetches the model
from the card, through the MPC (`/stems/model`); the page carries no weights.

Release zips carry the GPL, MIT and BSD texts and these addresses in
`licenses/stems/`. The idea of running Spleeter on a sampler this way
comes from Charles Vestal's Stems module for Schwung
(https://github.com/charlesvestal/schwung-stems, MIT); none of its code or
binaries is used.

## Guitar and piano note networks

Record to notes with SOUND on Guitar or Piano (`src/melodee/shell/note_program.h`)
runs a program of its own, `melodee-notes`, with a runtime and two model files
beside it. Release zips carry them as files beside Melodee
(`autorun/melodee/notes/`); none is linked into Melodee's binary.
`tools/notes/build.py` builds the program:

- The program, `tools/notes/notes_engine.cpp`, is Melodee's own
  (AGPL-3.0-only), on ellic-core's `engine/note_sections.cpp` (MIT).
- ONNX Runtime 1.20.1, Microsoft, MIT licence: the ready-made library from
  https://github.com/microsoft/onnxruntime/releases/tag/v1.20.1, checked
  against a pinned SHA-256, unchanged. It has no telemetry in it.
- The model, `guitar.onnx`: `guitar-fl.pth` by Xavier Riley, from
  https://huggingface.co/xavriley/midi-transcription-models, published
  there under the MIT licence, in the form of piano_transcription by
  Qiuqiang Kong and others (MIT). `tools/notes/convert_model.py` takes the
  part that finds where notes begin and turns its numbers into 8 bits; the
  trained weights are otherwise unchanged.
- The model, `piano.onnx`: `piano.pth` from the same place, under the same
  licence, made into 8 bits the same way. It is the piano network of
  piano_transcription by Qiuqiang Kong and others
  (https://arxiv.org/abs/2010.01815).

Release zips carry the MIT texts, ONNX Runtime's notices and these
addresses in `licenses/notes/`.

## An iPhone's internet

An iPhone in the USB hub (`src/melodee/net/iphone_tether.h`) is reached by two
programs of their own. Release zips carry them as files beside Melodee
(`autorun/melodee/iphone/`); none is linked into Melodee's binary.
`tools/iphone/build.py` builds both, from sources that
`src/melodee/dependencies.py` pins by commit and SHA-256, all unchanged:

- `usbmuxd`, https://github.com/libimobiledevice/usbmuxd, GPL 2.0 or 3.0 (used
  under 3.0). It uses the MPC's own OpenSSL 3.
- Linked into it: libimobiledevice, libusbmuxd, libplist and
  libimobiledevice-glue (https://github.com/libimobiledevice) and libusb
  (https://github.com/libusb/libusb), LGPL 2.1 or later.
- `iphone-link`, `tools/iphone/iphone_link.cpp`, Melodee's own
  (AGPL-3.0-only), written after how Linux's `ipheth` driver speaks to the
  phone. libusbmuxd, libimobiledevice-glue, libplist and libusb are linked
  into it.

Release zips carry the GPL and LGPL texts, and each source's address at the
commit built, in `licenses/iphone/`.

## Rubik

Melodee embeds Rubik, Copyright 2015 The Rubik Project Authors, under the
SIL Open Font License 1.1, from google/fonts commit
`5bb28733cec313b63fbd415b574b5ae35c8aa8b8` (`ofl/rubik/Rubik[wght].ttf`).
`src/melodee/dependencies.py` fetches it and its `OFL.txt` into ignored
`build/deps/rubik/` and checks both against pinned SHA-256 digests; the
font is not tracked here. Release zips include `OFL.txt`.

## Screen fonts

Settings > SCREEN > Font offers these, each under the SIL Open Font License
1.1, from the same google/fonts commit: Inter Tight (The Inter Project
Authors), Atkinson Hyperlegible Next (The Atkinson Hyperlegible Next Project
Authors), Space Grotesk (The Space Grotesk Project Authors), IBM Plex Sans
(IBM Corp., Reserved Font Name "Plex"; embedded unchanged), Manrope (The
Manrope Project Authors), VT323 (The VT323 Project Authors). National Park
(The National Park Project Authors), under the same licence and from the same
commit, is not offered there: the built-in MIDI FX's screens are set in it.
`src/melodee/dependencies.py` fetches each with its `OFL.txt` into ignored
`build/deps/fonts/` against pinned SHA-256 digests. Release zips include
each `OFL.txt`. Melodee Pixel is Melodee's own (`src/melodee/ui/fonts/`,
`tools/gen_pixel_font.py`).

Chinese, Japanese and Korean: `src/melodee/ui/fonts/perfect_zh.ttf`,
`perfect_ja.ttf` and `perfect_ko.ttf` are the few letters Perfect'OS shows,
cut by `tools/gen_cjk_fonts.py` from Noto Sans SC, JP and KR, Copyright
2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source',
under the SIL Open Font License 1.1, from the same google/fonts commit. They
are tracked here, with their licence (`perfect_cjk-OFL.txt`), which release
zips include.

## Engines

Melodee's sound engines, sequencer and effects are written for this
project. They follow what Melodee's engines do, but no Melodee firmware or
DSP source is compiled into the app, and its factory sounds are new.
