# Changelog — Perfect'OS

Perfect'OS is a fork of **Melodee by Kerem Kiliç (Ellic Studio)** for the Akai
MPC Sample. This file lists what Perfect'OS changed. What Melodee changed is
listed in [CHANGELOG.md](CHANGELOG.md), and those changes are Melodee's, not
Perfect'OS's (NOTICE, section 7(c)).

Each version is signed and shipped as `PerfectOS-MPC-Sample-<version>.zip`.
The MPC's updater reads three numbers; a fourth (`0.4.1.12`) is a hand-installed
fix, described in the release README. Versions follow Melodee's up to the fork
and then their own count: `0.4.1`, `0.4.1.1` … `0.4.1.12`, then `0.4.2`, `0.4.3`, `0.4.4`, `0.4.5`, `0.4.6`, `0.4.7`, `0.4.8`, `0.4.9`, `0.4.10`, `0.4.11`, `0.4.12`, `0.4.13`, `0.4.14`.

## 0.4.14 (not released yet)

- **Melodee 1.1.0 is in** (Perfect'OS was on 0.18.1). What it brings, in
  Melodee's own words, is in [CHANGELOG.md](CHANGELOG.md): **Get more**
  plug-ins, Schwung's modules, record to notes, a USB Ethernet adapter's or an
  iPhone's internet, two more pad loops, a plug-in effect's sidechain.
- **Get more, Schwung's modules and an iPhone's pairing are kept in
  `PerfectOS/`** on the card, beside your projects, not in `Melodee/`.
- **File sharing is off until you turn it on** (Settings > **SYSTEM** > **FILE
  SHARING**), as in Melodee: anyone on the connected computer could change
  every file on the card. It is off after this update too.
- **The boot sound** is played at the main volume last set, and lower: at full
  level it saturated the built-in speaker.
- **The new screens, the web page's Get more tab and the guide** speak the
  twelve other languages too.

## 0.4.13 (not released yet)

- **The pages are in the eleven other languages too:** German, Italian, Spanish,
  Polish, Chinese, Japanese, Korean, Dutch, Russian, Ukrainian and Portuguese.
  No native speaker has read them yet: tell us what reads badly.
- **The boot sound is heard:** it was asked for at 48 kHz, which the sampler
  refuses at that time of the start. It is played at 44.1 kHz now.

## 0.4.12 (not released yet)

- **The pages are in French too.** With French picked, the pages, menus,
  settings, questions and messages are in French, not only the lessons and the
  help. What is printed on the keys (**SHIFT**, **PAD BANK**) stays in English,
  and so do your own names.

## 0.4.11 (not released yet)

- **A press that skips the logo no longer answers the start's cards.** The
  language cards were up under it, so it picked the language unseen.
- **The logo stays until the card is read.** The empty project's page (DRUMS)
  no longer shows for a moment before the language cards.
- **A project left empty makes no file.** 0.4.10 saved one at each start, and
  offered it as the last project.

## 0.4.10 (not released yet)

- **The language cards stay up at start** until a key answers them. In 0.4.9
  they went away as soon as the last project had loaded.
- **The last project is offered at start, not opened**: continue it, start a
  new one or pick another. **B2** (**AT START**), or Settings > **SCREEN** >
  **Last project**, opens it without asking. A project set to **OPEN AT
  START** still opens by itself.

## 0.4.9 (not released yet)

- **The language cards at each start**, with each language's flag: push the
  encoder or **B3** picks, **B1** keeps the language. **B2** (**AT START**)
  hides them from the next start; Settings > **SCREEN** > **Language at
  start** brings them back.

## 0.4.8 (not released yet)

- **Four more languages on the MPC: Dutch, Russian, Ukrainian and
  Portuguese**, thirteen in all: the lessons and their voice, the first
  start, the course titles, **HELP** and MPC Quest. The manual, the
  quickstart and the cheat sheet of the web page are written in them too.
  The MPC's own pages stay in English.
- **The Menu opens on GO**, the places, every time. **B2** still shows HERE
  (what the page can do) and HELP.
- **Back on your page after a lesson or MPC Quest**, the Menu closed, in place
  of the LEARN list.
- **SLIP plays a WAV before you load it**: its browser plays the file it stops
  on, once, and stops on a folder or when it closes. It also finds a card with
  only Perfect'OS on it, and has a **PerfectOS samples** shortcut. This SLIP is
  Perfect'OS's modified build (`tools/slip`), not Outside Audio's own.
- **The SLIP steps in the manual** were wrong about the fader: turning to
  **Mod Wheel** keeps it; **B2** would let it go.

## 0.4.7 (not released yet)

- **MPC Quest on LEARN**: the last card opens eight practice games by
  mattaereal, full screen: timing, ear training, building a beat, chopping
  and more. The kick is on pad 1, the snare on pad 2, the hi-hat on pad 3.
  **SHIFT** + **STOP** or **POWER** comes back to LEARN, with the project as
  you left it. It speaks the lessons' nine languages. Scores are in
  `PerfectOS/Quest`, exported beats in `PerfectOS/Samples/Quest`.
- **The web page's languages in one list**, each with its flag and its name, in
  place of nine links across the top.
- **The web page in Dutch, Russian, Ukrainian and Portuguese** too, thirteen
  languages in all. The manual opens in English from these four, and the MPC
  itself does not speak them yet.

## 0.4.6 (2026-12-17)

- **Four more languages: Polish, Chinese, Japanese and Korean**, nine in all
  with English, French, German, Italian and Spanish. The lessons speak them
  with a woman's voice, and the first start, the course titles, the pages'
  help (**HELP**) and the web page are written in them. The MPC's own pages
  stay in English.
- **The French and English lessons have a new voice, Nina**, and say clip and
  scene like the screen.
- **Everything translated that was not**: **HELP** was in English and French
  only, and so were the manual, the quickstart and the cheat sheet of the web
  page. All nine languages have them now.
- **Melodee 0.18.1**: Melodee's lines 0.15 to 0.18, merged. In use, the
  changes you will notice are:
  - **Patterns are now clips, and sequences are now scenes**, on every page,
    in the messages and in the manual. Only the words change. The **SEQ** and
    **SEQ RECORD** buttons keep the names printed on the MPC.
  - **MIDI FX** on kits, plug-in, keygroup and MIDI tracks (**B2** on Stage):
    **STRUM**, **ECHO**, **SCALE**, **RANDOM** and MIDI FX plug-ins, up to
    four in a chain.
  - **Effects on the input**: **B2** (**FX**) on Record. A guitar or a
    microphone plays through up to six effects, recorded or not
    (**REC WET**). Knob FX on the input is now **SHIFT** + **B2**.
  - **Roll writes notes only with SEQ RECORD on.** With it off, the pads just
    play.
  - **Projects**: **STARRED** and **RECENT** lists, **FIND** by name, a
    folder to pick in **SAVE AS**, which now asks before it saves over a
    project. A project opens on the track it was saved on.
  - **Names are typed like on a phone**: one tap a letter, and the word is
    found.
  - **LOAD KIT opens on an empty kit too**, and a kit brings its send
    effects. A pad holds up to eight layers (four before).
  - **Song**: a whole scene placed at once (**INSERT INTO SONG**), a clip
    moved (**MOVE CLIP**), and the follow action **Return**.
  - **Track mutes and Flex Beat record to Motion**; the Looper takes foot
    pedals; **STEMS** makes only the parts you ask for.
  - **Seven more metronome sounds** (Settings > **SEQ**) and **Vivid** pad
    colours (Settings > **PADS**).
  - Settings and projects survive a crash or a power cut, and renaming a
    project no longer writes over another one.
  - Melodee 0.15 to 0.18's other fixes: see [CHANGELOG.md](CHANGELOG.md).
- **Projects of 0.4.5 open as before.** Going back, 0.4.5 opens a project of
  0.4.6 without its MIDI FX, its pad layers 5 to 8 and its Flex Beat lanes on
  Motion, and saving it there removes them.
- **A plug-in zip can hold `PerfectOS/Plugins` or `Melodee/Plugins`**: both
  install in the right place, a companion screen with them.
- **The courses say clip and scene**, in every language, and follow
  Record's new key and the new way to type a name.
- **Both guides up to date**: the English guide is Melodee's 0.18.1 one with
  Perfect'OS's names, and the French guide, its quick start, its cheat sheet
  and its glossary follow it.

## 0.4.5 (2026-12-17)

- **Ten more plug-ins on the card from the first start**: **SLIP** (scratch
  with the fader), **Orbit** (chords), **Rhythm Slicer**, **Loopsy**
  (looper), **Melodee Poly**, **PD** and **Chip**, hdslave **MoonBass** and
  **TB-303**, and **Neural Amp Modeler**. One you delete does not come back,
  and one you had already installed is not replaced.
- **GeneralUser GS** in `PerfectOS/Samples/Instruments`: the 128 General MIDI
  instruments and drum kits, to play without looking for sounds.
- **HS Effects 0.9.0**: a newer EQ, channel strip, bus compressor, tube strip
  and saturator.

## 0.4.4 (2026-12-12)

- **Beat-Train puts the MPC on the song's kit**: when a song starts, the MPC
  loads its kit (the open project saved first when it has a file; one never
  saved asks), and its pads go to the bank of the layout you picked: **A**
  for the kick on pad 1, **G** for the kick on pad 5. When the kit is
  already open, only the bank changes.
- **Beat-Train after a pause**: the notes no longer all count as missed
  when the song goes on (the song's clock no longer runs on through the
  pause), and the countdown is no longer drawn over **Pause**.

## 0.4.3 (2026-12-11)

- **Melodee 0.14.2**: Melodee's 0.14 line, merged. In use, the changes you
  will notice are:
  - **Messages are a symbol and up to three words**, on one line, and a job
    that runs (a print, Stems, a kit loading) shows as a grey pill in the
    header until it ends.
  - **Erases that undo brings back no longer ask**: a cleared pattern or
    track, erased notes, a removed effect, a replaced plug-in. **SHIFT** +
    **−** brings them back. Perfect'OS still asks before a loss undo can't
    bring back (a file deleted, unsaved changes, Looper audio, settings).
  - **The browser**: **PREVIEW** on **B2**, the card or the factory sounds
    on **B3**; in the trim view **K1** is **START** and **K2** **END**.
  - **Record is the input page**: **SHIFT** + **SAMPLE** opens it, the inputs
    drawn as sockets; **B2** is **INPUT FX**.
  - **Chop's TO PADS in one press** (hold **B3** for its sheet); **Save
    Sample** names itself; **LOAD KIT** on an empty kit loads it whole.
  - **A kit's FX on Stage** (**B3**: MIX, SENDS, FX, FILTER, FILT ENV); the
    kit filter is **SHIFT** on **FILTER**.
  - **Time Correct**: **K1** strength, **K2** grid; one swing per pattern,
    heard at any strength.
  - **Patterns are named A1 to H16** everywhere; with **SEQ** held each pad
    launches its pattern, and a held pad makes a chain.
  - **Roll**: hold pads then **SHIFT** to select their notes, **SHIFT** +
    **K1** (**NUDGE**) moves every marked note, a double **SHIFT** tap is
    **SELECT**.
  - **Autosave** is on the Project page (**SHIFT** + **B2**), and **B1**
    saves at once; File sharing and Reset are on Settings > **SYSTEM**.
  - **Audio tracks**: an empty pattern grows as you record; the Looper's
    **COMMIT** puts a loop into an audio track.
  - Melodee 0.14's fixes, among them a cleared track losing its mute, Stems
    missing buses fed by pads, and a removed plug-in effect coming back in
    the saved project.
- **The courses follow the new controls**, in the five languages: the
  browser's keys, Time Correct's knobs, Record as the input page, TO PADS in
  one press, the chain's **+** reached with **Plus**, and a pattern copied
  with **SEQ** + **SHIFT** + **ERASE**. These steps have their new voice in
  every language.
- **Perfect'OS's own messages** (Beat-Train, Song to Kit, the demo, a kit's
  tempo, Auto Sample to pads) take the new short form, and three of
  Melodee's own that ran to four words are shortened (*No room*, *SELECT:
  Push marks*, a full Roll mark's *(max)*).
- **Both guides up to date**: the English guide is Melodee's 0.14.2 one with
  Perfect'OS's names, the French guide and its first steps follow it, and
  the screenshots are drawn again by this build.

## 0.4.2 (2026-12-09)

- **Melodee 0.13.2**: the whole of Melodee's 0.13 line, merged. In use, the
  changes you will notice are:
  - **SYSTEM** is the new name of the **ABOUT** page; **USB HOST** makes the
    USB-C port a host for MIDI and audio devices, and **USB DEVICE** sets a
    device's out, level and input gain (Settings > **SYSTEM**).
  - **A time signature for each pattern**: **SHIFT** + **K2** on Patterns,
    with a tempo per pattern.
  - **Step entry keeps each pad's own values**: **K1**-**K3** set that pad's
    length, velocity and chance on its step.
  - **A project keeps its own copies of its samples**, in `<name> Samples`
    beside it, as the stock app does.
  - **Slice fade** (Settings > **PADS**): 2, 5, 10 or 20 ms where a slice or
    a trimmed sample is cut.
  - **Plug-ins can light the pads** (Sample Plugin SDK 0.2.0).
  - **CV/sync out clocks the SYNC OUT jack** again, as stock 1.3.0.12 does.
  - Melodee 0.13.2's fixes, among them instrument notes no longer cutting out
    in busy projects, Trim's knobs on samples up to 6 hours, big folders
    listing their programs past 4000 files, CLAP parameter names after a
    preset, and expanded `.xpn` files reinstalled only where they changed.
- **JUCE 9.0.7** (from 9.0.5) and **CLAP 1.2.11** (from 1.2.9), pinned and
  verified at build time.
- **The build image rebuilt** from the current Debian 12 packages.
- **Both guides up to date**: the English guide is Melodee's 0.13.2 one, and
  the French guide gains the SYSTEM page, USB host and devices, the time
  signature of a pattern, step entry per pad, a project's sample copies,
  slice fade, the tuner on a keygroup and the CV/sync clock.
- **A README of its own**: Perfect'OS's installation, updates, plug-ins,
  requirements and credits, instead of Melodee's.
- **Both changelogs in the zip**: Perfect'OS's changes and Melodee's, each
  named as its own (NOTICE, section 7(c)).
- **The page's messages name Perfect'OS**: a release, an update and an upload
  no longer talk about a "Melodee release".
- **The release README tells the truth**: no more "early version (0.1.0)", and
  Screen Mirror on firmware 1.4 is described as the network stream it is.

## 0.4.1.12 (2026-12-07)

- **A boot sound.** Perfect'OS plays its own sound as it starts, also when a
  boot menu such as SampleBoot starts it, and the sound is not cut by the
  opening project's loads.

## 0.4.1.11 (2026-12-06)

- **The boot sound plays whole.** It waited for the opening project's samples,
  so the project's loads no longer cut it.

## 0.4.1.10 (2026-12-06)

- **A boot sound.** First version with a sound at start.

## 0.4.1.9 (2026-12-06)

- **Beat-Train: the cover comes from the song file**, stacked notes are gone
  and softer snares keep their sound.

## 0.4.1.8 (2026-12-06)

- **Song to Kit: the kit's sounds sit at their level in the song**, and the
  page shows them as the MPC does.

## 0.4.1.7 (2026-12-06)

- **Beat-Train: kick on pad 1 is four columns**, with no bar drawn.
- **A kit or bank loaded from the browser opens the Sample page.**

## 0.4.1.6 (2026-12-06)

- **Beat-Train: a Cover button** gives a song its picture.

## 0.4.1.5 (2026-12-06)

- **Beat-Train: kick on pad 1 keeps the columns' colours.**

## 0.4.1.4 (2026-12-06)

- **Beat-Train: the screen follows the pads' order**, and STOP pauses.

## 0.4.1.3 (2026-12-06)

- **Beat-Train: kick on pad 1 by default**, and Beat-Train's layout as bank G.

## 0.4.1.2 (2026-12-06)

- **The docs are made for beginners**: a Premiers pas tab, the guide's screens
  drawn by Perfect'OS, search in the docs and a switch to fold the left column.
- **`PerfectOS.html`** in the zip opens the page when the MPC is plugged in,
  on Windows and macOS.
- **Four-number fixes** can be installed by hand with SampleBoot, and the
  release explains how.
- **The boot wipe** ends with the wordmark's S fully drawn.

## 0.4.1.1 (2026-12-05)

- **The release packer accepts a fourth version number**, for a fix between
  two three-number releases.

## 0.4.1 (2026-12-05)

First public release. It is Melodee 0.12.0 with Perfect'OS's name, art and
tools:

- **Perfect'OS's name and boot art**, its card folder (`PerfectOS`) and its
  address, `perfectos.local`; the stock app still starts on MPC APP.
- **Its web page**, served by the MPC over USB-C: the MPC's screen live,
  updates and plug-in zips, the card's files, and the guide.
- **Lessons on the device** in five languages, with a voice, and the
  Premiers pas course in French, on the page and on the MPC.
- **Song to Kit and Beat-Train** on the page: separate a song's stems into
  drums, bass, music and vocals, build a kit from them, and play the song's
  chart on the MPC's pads.
- **The demo song** "Le Cercle" by Cris Tof, with its kit, stems and
  Beat-Train song.
- **HS Effects**, a free effect plug-in by HenrySkillz D.S.B, shipped with the
  release.
- **MPC kits with their cover** in the browser, expansions installable from
  the page, and the card coming back by itself after an eject.
- **Female voices** beside the male ones, and lessons in five languages.
- **OTHER OS** on the GO menu for a boot menu, and Learn on new tracks.
- Fixes carried from Melodee 0.12.0 and the fork's own: card access after
  re-plug, spaces in the zip's paths so updates install, the kit loaded from
  the page naming its track, and the GO menu's OTHER OS on pad 10.
