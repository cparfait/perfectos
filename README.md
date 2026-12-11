<h1 align="center"><img src="docs/images/perfectos-wordmark.png" alt="Perfect'OS" width="404"></h1>

<p align="center">A 16-track groovebox for the Akai MPC Sample, built on Melodee</p>

Perfect'OS runs on the MPC Sample in place of the stock app, from files on the
microSD card. Each pad is a track: a drum kit, a keygroup, a plug-in
instrument, a MIDI track for external gear, or an audio track. Tracks play
patterns, patterns make sequences and a song, and every track has a mixer
strip and an effect chain that takes plug-in effects.

Perfect'OS est un fork de **Melodee** par Kerem Kiliç (Ellic Studio) : il en
reprend le code et y ajoute son nom, son art et son son de démarrage, sa page
web, ses cours et ses outils (Beat-Train, Song to Kit). Rien n'est modifié sur
le MPC lui-même : tout vit sur la carte, et le dossier `autorun` retiré, l'app
d'origine redémarre comme avant.

Back up your card before you install Perfect'OS.

### Débuter / Getting started

- Install with the [quickstart](docs/QUICKSTART.md)
  ([français](docs/fr/QUICKSTART.md)).
- Débutant ? Suis le cours [Premiers pas](docs/fr/premiers-pas/README.md)
  (en français), module par module ; il est aussi sur l'appareil, avec une
  voix (Menu, **GO**, pad 16 **LEARN**).
- Keep the one-page sheet beside the MPC:
  [cheat sheet](docs/cheat-sheet.md) / [fiche mémo](docs/fr/fiche.md).

## Features

- **16 tracks**, one per pad. Hold **PAD BANK** and press a pad to select a
  track from any page.
- **VST3, LV2, CLAP and VST2 plug-in host**: load instruments and effects from
  the card. Melodee runs 64-bit ARM Linux builds, Open MPC plug-ins, and
  32-bit ARM plug-ins through a bridge. It loads each plug-in's presets, keeps
  its state in the project, plays drum machine plug-ins on pads, and
  compensates for plug-in latency.
- **Melodee synths**: three Open MPC instruments, Melodee Poly (analog-style
  polysynth), Melodee PD (phase distortion) and Melodee Chip (chip voice),
  each with factory presets.
- **Kits** of 128 pads in 8 banks, with the stock Sample mode pages (Trim,
  Mix, Amp Env, Tune, Play, Filter, Filt Env) plus Layers, Follow (tempo
  follow), Cloud (granular) and a kit filter (Shift on Filter). Each pad has
  its own effects, on Stage's FX, and sends to the four buses.
- **Sampling**: Chop (by hits, regions, beats, or by hand as the sample
  plays, up to 128 slices), Sample Record, Audio Recall, Resample and 16
  Levels. Samples load from WAV, MP3, FLAC, Ogg Vorbis and AIFF files; a
  sample longer than 10 seconds plays from the card, up to 6 hours.
- **Stems**: separate a pad's sample into drums, bass, music and vocals on
  four new pads, on the MPC itself.
- **Sampled instruments**: SFZ, MPC keygroup and drum programs (`.xpm`,
  `.xty`), MPC expansions (`.xpn`), Logic EXS24 (`.exs`), SoundFont (`.sf2`)
  and DecentSampler (`.dspreset`), streamed from the card. Stock MPC Sample
  projects (`.xpj`) open too.
- **Auto sampler**: samples a plug-in track, or an external instrument on a
  MIDI track, into an MPC keygroup program on a new keygroup track.
- **Audio tracks**: record the input into a pattern, as on the MPC 3. Each
  take has its level, start and end, fades, reverse and warp.
- **MIDI tracks** for external synths and drum machines over USB-C or the
  MIDI jacks, with program changes, CC knobs and SysEx.
- **Sequencing**: 128 patterns per track in 8 banks, up to 128 bars each. Step
  sequencer, piano roll, step entry, parameter locks, ratchets and trig
  conditions. Sequences, sequence chains and follow actions.
- **Song**: an arrangement with a lane per track, markers and a tempo lane.
  Export a WAV mixdown, stems, a MIDI file, an MPC 3 project or an Ableton
  Live Set.
- **Looper**: four loops that follow the tempo, with overdub and undo.
- **Effects**: 41 effects. A six-slot chain on every track, four send buses
  and the master. Knob FX, Pad FX, Flex Beat and the master compressor work
  as on the stock app.
- **Freeze**: print a track to audio and play it from the card, or deep
  freeze it to unload its plug-ins too.
- **Sync**: MIDI clock and MTC in and out, and CV clock out.
- **The Menu**: hold the encoder on any page for the page's jobs with their
  shortcuts, and the 16 places laid out as the pads.
- **Basic and Full**: Basic shows the stock app's pages plus tracks,
  plug-ins, the mixer and Song; Full shows every page. A new install starts
  on Basic, and Settings > **FEATURES** switches to Full.
- **Web page**: connect the MPC to a computer by USB-C and open
  http://perfectos.local to install updates and plug-ins, manage the card's
  files, and read the guide. The MPC can also show up as a USB webcam with
  the screen (firmware 1.3), or stream it over the network (firmware 1.4).

## What Perfect'OS adds

- **Beat-Train**, on the web page: play a song's chart on the MPC's pads,
  with covers, a bank of sounds per song and a chart the page draws.
- **Song to Kit**: separate a song's stems in the browser or on the MPC, then
  build, trim and save a kit from them, plus a Beat-Train song for it.
- **Lessons on the device**, in five languages (English, French, German,
  Italian, Spanish), with a voice, and the **Premiers pas** course in French.
- **A boot sound and its own boot art**, Perfect'OS's wordmark and backdrop.
- **The Perfect'OS web page and manual**, served by the MPC at
  `perfectos.local` (French and English guides, search, the demo).
- **A demo song**, "Le Cercle" by Cris Tof, with its kit, stems and
  Beat-Train song.
- **HS Effects**, a small set of free plug-in effects built by HenrySkillz
  D.S.B and shipped with the release.

## Requirements

- Akai MPC Sample with firmware **1.3.0.12**, **1.4.0.7** or **1.4.0.8**. On
  any other firmware Perfect'OS does not start and the stock app keeps
  running.
- On firmware 1.4: **Developer Mode** on, in the stock app's Settings on the
  **DEV ENHANCEMENTS (BETA)** page.
- A microSD card.

## Install

1. Download `PerfectOS-MPC-Sample-<version>.zip` (the project's site,
   http://perfectos.cparfait.ovh, or wherever you got it).
2. Back up the card. If the card already has an `autorun` folder at its top
   level, move it somewhere safe.
3. Unzip it. The zip holds the `autorun` folder and an `autorun.sh` file.
   Copy both to the top level of the card. Do not edit or rename anything
   inside them.
4. Put the card in the MPC and switch it on. The stock app starts first. On
   firmware 1.4 it asks whether to run the card's autorun script: press Yes.

With a boot menu such as SampleBoot, copy only the `autorun` folder into
SampleBoot's `autorun/mods/` and give it a name.

Perfect'OS keeps everything it writes in the `PerfectOS` folder on the card:
`PerfectOS/Projects`, `PerfectOS/Samples`, `PerfectOS/Plugins`,
`PerfectOS/Crashes`. Coming from Melodee, rename the card's `Melodee` folder
to `PerfectOS` with the MPC off.

### Updates

Perfect'OS releases are signed with Perfect'OS's own key: it does not take
Melodee's updates, and Melodee does not take Perfect'OS's. Send an update's
zip through http://perfectos.local, **Update**, or install it by hand as
above.

The MPC's updater reads three numbers only. A version with four, such as
`0.4.1.12`, is a hand-installed fix (see the release README); the next
three-number release is offered as usual. Every release is listed in
[CHANGELOG-PERFECTOS.md](CHANGELOG-PERFECTOS.md).

## Plug-ins

Put plug-ins in `PerfectOS/Plugins` on the card, in any subfolders. Perfect'OS
loads VST3 bundles with a `Contents/aarch64-linux/` build, LV2 bundles
(`.lv2` folders), CLAP plug-ins (`.clap` files) and Open MPC plug-in folders
built for 64-bit ARM Linux, and VST2 `.so` files built for 64-bit or 32-bit
ARM. Plug-ins built only for Windows or macOS do not run on the MPC; the
picker shows them dimmed, with the reason.

The Melodee synths are Kerem Kiliç's, free downloads:
[Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest),
[Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) and
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest).

## Documentation

| Document | What it covers |
| --- | --- |
| [Quickstart](docs/QUICKSTART.md) ([fr](docs/fr/QUICKSTART.md)) | Install, first start, a first beat, saving |
| [Premiers pas](docs/fr/premiers-pas/README.md) | A beginners' course in French, module by module |
| [Cheat sheet](docs/cheat-sheet.md) ([fr](docs/fr/fiche.md)) | The buttons and the basic gestures on one page |
| [User guide](docs/GUIDE.md) ([fr](docs/fr/GUIDE.md)) | Every page and control |
| [Reference](docs/MELODEE.md) | The complete control reference, file formats and internals |
| [Changelog](CHANGELOG-PERFECTOS.md) | What each Perfect'OS release changed |
| [Fork notes](docs/FORK.md) | Remotes, submodules, backups, upstream merges |
| [Improvements](docs/IMPROVEMENTS.md) | Known gaps and the work planned for them |

## Build from source

Perfect'OS is built for linux/arm64 in a Docker image. You need Docker and
Python 3.

```sh
git clone --recurse-submodules https://github.com/<account>/perfectos.git
cd perfectos
./build.sh
```

`./build.sh` builds `build/melodee`, then runs the tests, a sound self-test,
a monkey test and the page previews. The version the Credits page shows comes
from `git describe`: tag each release.

| Path | Contents |
| --- | --- |
| `src/melodee/` | The app: pages, shell, design system, web page |
| `src/main.cpp` | Connects the app to the sample-base runtime |
| `base/` | [sample-base](https://github.com/keremimo/sample-base): drivers, runtime, build, install scripts |
| `core/` | [ellic-core](https://github.com/keremimo/ellic-core): engine, model, shared files |
| `sdk/sample-plugin-sdk` | The plug-in screen SDK |
| `tests/` | Engine, sequencer, shell and packaging tests |
| `tools/make_release.py`, `release/` | The SD card release zip |

Run a build on the MPC over SSH with `python3 device.py start`; `status`,
`ctl` and `screenshot` talk to the running app, `install-sd` starts it from
the card at every boot.

### Publish a release

```sh
./release.sh v0.4.3        # build, sign, dist/PerfectOS-MPC-Sample-v0.4.3.zip
git tag -a v0.4.3 -m "Perfect'OS 0.4.3"
```

Add the version's notes to [CHANGELOG-PERFECTOS.md](CHANGELOG-PERFECTOS.md)
before tagging; the file ships in the zip. Run `tools/backup.sh` after a
release (see [docs/FORK.md](docs/FORK.md)).

## Support

The project's site is http://perfectos.cparfait.ovh. Perfect'OS is free
software: Melodee's author, Kerem Kiliç (Ellic Studio), is supported on
[Ko-fi](https://ko-fi.com/keremimo).

## Credits and licence

Perfect'OS is a fork of **Melodee by Kerem Kiliç (Ellic Studio)**
(https://github.com/keremimo/melodee-sample), under the same
AGPL-3.0-only licence ([LICENSE](LICENSE), and the additional terms in
[NOTICE](NOTICE)). It uses JUCE under the AGPLv3, and the Rubik typeface and
the other screen fonts under the SIL Open Font License 1.1
([THIRD_PARTY.md](THIRD_PARTY.md)).

Perfect'OS replaces Melodee's boot art with its own and adds its own boot
sound; Melodee's logo and night-city backdrop are not in this fork. Melodee's
name, Ellic Studio's name and Melodee's art stay theirs.

Perfect'OS is not affiliated with or endorsed by inMusic or Akai
Professional. MPC and MPC Sample are trademarks of inMusic Brands.
