# Overview

[Contents](../GUIDE.md) · Next: [Coming from the stock MPC Sample](coming-from-the-stock-mpc-sample.md)

Perfect'OS is a groovebox app for the MPC Sample. It runs from the microSD card
in place of the stock app. It changes nothing on the MPC itself.

Perfect'OS is a fork of Melodee 0.18.1, the groovebox app by Kerem Kilic
(Ellic Studio), under the same licence (AGPL-3.0). Everything Melodee does,
Perfect'OS does too. See [What Perfect'OS adds](#what-perfectos-adds) for
the rest.

A Perfect'OS **project** has:

- **16 tracks**, one for each pad. A new project has none: it opens on
  track 1 with the track types (see [Make a new track](tracks.md#make-a-new-track)).
  A track is one of these types:
  - **Kit** (SAMPLER): 128 pads in 8 banks (A–H), each pad playing a sample
    or a sampled instrument.
  - **Keygroup** (KEYGROUP): one sampled instrument, or one sample, played
    across the pads and keys.
  - **Plug-in** (PLUGIN): a VST3, LV2, CLAP or VST2 instrument from the card.
  - **MIDI**: notes, CCs and program changes sent to an external instrument.
  - **Audio**: a recording of the input in each clip.
- **128 clips per track**, in 8 banks (A–H) of 16. A clip holds notes
  and knob movements (Motion), up to 128 bars long. Each track plays one
  clip at a time and can change clip on its own.
- **128 scenes**. A scene keeps one clip for each track, or keeps the
  track off. Launch a scene to change all tracks at once.
- **A song**: an arrangement of clips on a timeline, one lane per
  track.
- **A mixer**: a level, pan and four sends per track, four buses (A–D) and
  the master. On a kit, each pad also has its own four sends.
- **Effects**: a six-slot chain on every track, bus and the master. A slot
  holds a built-in effect or a plug-in effect.
- **The Looper**: four audio loops (L1–L4) that follow the tempo.
- **Prints**: a track can be frozen. Its clips are rendered to audio on
  the card and play from there, which saves CPU (see
  [Freeze a track](tracks.md#freeze-a-track)).

Around the project:

- **The Menu**: hold the encoder on any page. It lists the page's jobs and
  the 16 places, opens the lessons and restarts on another OS (see
  [The Menu](basics.md#the-menu)).
- **Basic and Full**: Perfect'OS starts on Full, which shows every page in this
  guide. Basic shows the stock app's pages plus tracks, plug-ins, the mixer
  and Song (see [Basic and Full](settings.md#basic-and-full)).
- **Plug-ins** go in `PerfectOS/Plugins` on the card. The plug-in picker
  can also load one from any folder on the card (see
  [Plug-ins](plug-ins.md)).
- **The card**: everything Perfect'OS makes is in the `PerfectOS` folder, such
  as projects in `PerfectOS/Projects` and samples in `PerfectOS/Samples`. The
  only other folder Perfect'OS needs at the card's top is `autorun` (see
  [Files on the card](projects-and-files.md#files-on-the-card)).
- **The web page**: connect the MPC to a computer with USB-C and open
  **http://perfectos.local** while Perfect'OS runs. Its tabs are **Device**
  (the MPC's screen live, updates and plug-in zips), **Files** (the card's
  files, kits and expansions), **First steps** (the quickstart) and
  **Manual** (this guide). The page speaks thirteen languages (see
  [The web page](projects-and-files.md#the-web-page)).
- **Updates**: a release zip copied to the card, or sent from the web page,
  updates Perfect'OS (see [Update Perfect'OS](projects-and-files.md#update-perfectos)).

## What Perfect'OS adds

On top of Melodee 0.18.1, Perfect'OS adds:

- **Thirteen languages for the lessons**: English (the default), Français,
  Deutsch, Italiano, Español, Polski, Chinese, Japanese, Korean, Nederlands,
  Russian, Ukrainian and Português. You pick one at first start (see [Lesson
  language](basics.md#lesson-language) and [Language](settings.md#language)).
- **Voiced lessons**: nine courses on **LEARN**, spoken in your language,
  with the pads the voice names lit (see [Lessons](basics.md#lessons)).
- **MPC Quest**: eight practice games on **LEARN**'s last card, played on the
  pads (see [MPC Quest](basics.md#mpc-quest)).
- **Other OS**: restart the MPC on the card's boot menu, such as
  SampleBoot, to start another system (see [Other OS](basics.md#other-os)
  and [Exit](exit-and-troubleshooting.md#exit)).
- **SHIFT + Pad 16 everywhere**: it opens Project on every page, also in the
  sample browser and on an empty track (see
  [The Project page](projects-and-files.md#the-project-page)).
- **Auto sample onto pads**: sample a plug-in or an instrument with each
  note on its own pad of a new kit (see
  [Auto sample onto pads](instrument-and-midi-tracks.md#auto-sample-onto-pads)).
- **Kit tempo**: loading a kit sets the project's tempo to the kit's (see
  [Kit tempo](kits-and-sampling.md#kit-tempo)).
- **SD card access that ends by itself**: eject the card on the computer, or
  unplug the cable, and the MPC takes it back (see
  [SD card access](projects-and-files.md#sd-card-access)).
- **A richer web page**: thirteen languages, the version in the header, the
  MPC's screen live, whole kit folders, kit zips and MPC expansions sent in
  one go (see [The web page](projects-and-files.md#the-web-page)).
- **Eleven plug-ins and 128 instruments**, installed on the card for you:
  scratch, chords, synths, effects and the GeneralUser GS SoundFont (see
  [The plug-ins Perfect'OS comes with](plug-ins.md#the-plug-ins-perfectos-comes-with)).
- **Updates under a boot menu**: an update installs where Perfect'OS runs,
  at the card's top or under a boot menu (see
  [Updates and boot menus](projects-and-files.md#updates-and-boot-menus)).

---

[Contents](../GUIDE.md) · Next: [Coming from the stock MPC Sample](coming-from-the-stock-mpc-sample.md)
