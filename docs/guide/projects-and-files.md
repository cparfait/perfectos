# Projects and files

Previous: [MIDI and sync](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)

## The Project page

Press **SHIFT** + **Pad 16**. It works on every page, also in the sample
browser (where **SHIFT** + pad 1–15 loads a file onto the next empty pad)
and on an empty track's types.

![Project](../images/screens/project.png)

- **B1** (**SAVE AS**): save the project under a new name. The old file
  stays as it was.
- **B2** (**OPEN**): the list of projects.
- **B3** (**NEW**): start a new project (asks first). The question says
  whether the open project is saved first or its changes are lost.
  **B3** (**NEW**) starts it with no tracks and opens the track types on
  track 1. **B2** (**KIT**) starts it with one of the MPC's factory kits on
  track 1, so the pads play at once. **B1** cancels.

Or turn the encoder to pick one and push it.

### Saving

Perfect'OS saves the project in the background, as the stock app does. Three
seconds after you last used a control it writes the project to its file, as
long as nothing plays, records or prints. A new project gets a file of its
own the first time: **Project 1**, **Project 2** and so on.

- The Project page shows **SAVED**, or **UNSAVED** until the next save.
- While the sequencer plays, nothing is saved. Stop, and the save follows.
- An MPC project you open is not saved in the background. Press **B1**
  (**SAVE AS**) to give it a file of its own.
- The Exit screen saves before it powers off or leaves.
- Undo and redo are not saved with the project.
- To keep an earlier state, press **B1** (**SAVE AS**) before you go on.

To save only when you choose, turn **Autosave** off in
[Settings](settings.md) (**SEQ**). Then:

- **B1** reads **SAVE** and writes the project to its file. A project
  with no file yet still gets **SAVE AS**.
- **SHIFT** + **B1** (**SAVE AS**) saves it under a new name.
- To go back to what was last saved, open the list, push the open project
  and pick **REVERT** (**TO SAVED**). Push it again to confirm.
- **NEW**, **LOAD** of another project and the Exit screen don't save.
  While the project has changes they say **DISCARDS** (**LOAD**: **CHANGES
  LOST**), and **LOAD** asks once more.

The header shows **UNSAVED** in amber while the project has changes.

A sample's chop is saved in the sample's WAV file, as the MPC saves slices:
the slices, the chop type and the cuts made by hand. The chop comes back
with the sample in any project.

![The project list](../images/screens/projectlist.png)

In the list:

- Turn the encoder to move. **K1** jumps, **K2** sorts.
- Push the encoder or press **B3** to open a folder. **B1** goes back.
  At the top of `PerfectOS/Projects`, **B1** goes up to the card's own folders,
  so a project or kit anywhere on the card can be loaded. At the card's top,
  **B1** closes the list.
- **B2** switches between the card and the MPC's internal drive
  (**INTERNAL**). The internal drive holds the stock app's projects, its
  **Autosave**, and the factory **Demos** and **Kits**. It is read only:
  its projects have Load and Load kit.
- The list opens on the open project the first time, then where you left
  it. A project not yet saved on the card opens it at the card's top. Each
  drive keeps its own folder and row.
- Push the encoder or press **B3** on a project to open its sheet. Its jobs
  are cards. The open project has Save, Save as new, Rename, Duplicate,
  Move to folder, New folder here, Open at start and Delete. Another
  project has Load and **Load kit** (no patterns) first, which loads its
  first kit onto the selected track.
- Save (or Load) is picked when the sheet opens. Turn the encoder to pick
  another card and push it. **B1** closes the sheet. Delete says **PRESS
  AGAIN**: push once more to delete.
- **ERASE** on a project opens its sheet on Delete. Press **ERASE** again
  to delete it. **SHIFT** + **ERASE** duplicates it.

![A project's sheet](../images/screens/filesheetscroll.png)

While a project loads, a Loading sheet shows its progress. The audio fades
out and back in.

## Naming

The Name sheet opens when you save or rename a project, sample, sound, bank,
marker, sequence or track.

![The Name sheet](../images/screens/nameproject.png)

- The pads type like phone keys. Each pad shows the letter it types next.
  Pad 14 types a space, pad 15 switches to digits, pad 16 deletes.
- Turn the encoder to move the cursor. **K1** chooses a suggested name.
- **K2**, or **SHIFT** + encoder, changes the character under the cursor.
- **ERASE** deletes. **SHIFT** + **ERASE** clears the name.
- **B2** switches between capitals and lower case.
- **B3** (**SAVE**) or encoder push saves. **B1** cancels.

## MPC Sample projects

Perfect'OS opens stock MPC Sample projects (`.xpj`), wherever they are on the
card. When the card has the stock app's `MPC-Sample/Projects` folder, the
project list shows it as the **MPC Sample** folder. Press **B2**
(**INTERNAL**) for the projects on the MPC's internal drive, with the
factory demos and kits.

Their sheet has Load and Load kit. Load opens a copy. The stock project is
not changed. **SAVE AS** on the Project page makes a Perfect'OS project
(`.mldp`) that plays the samples from where they are.

- Each Drum track becomes a kit track. Each sequence becomes that numbered
  pattern, with its tempo. A sequence's name becomes its name on
  **Sequences** (a default name, such as *Sequence 01*, stays blank).
- The song becomes **Song** (see [Song](song.md)):
  - Each step becomes a clip on each track that has notes in its sequence.
    A track with no notes in that sequence gets no clip there.
  - A clip is as long as the sequence times its repeats. The steps follow
    one another from bar 1.
  - Each step has a marker with its sequence's name, or **SEQ** and its
    number.
  - When the sequences have their own tempos, the tempo lane changes the
    tempo where a step's tempo differs from the step before. With one
    global tempo, or **Ignore Tempo** on, the song has no tempo lane.
  - Perfect'OS has one song. When the project has more than one song with
    steps, the first opens. The message after loading says when something
    was left out.
- MPC 3 projects open the same way. Their Keygroup tracks become keygroup
  tracks, and their Audio tracks become audio tracks (see
  [Audio tracks](audio-tracks.md)).
- Carried over: pad regions, tune, volume, pan, play type, mono, mute
  group, envelope, loop, Warp, filter, and pads with several layers.
- Not carried over: Pad FX, insert effects and sends.

## A new card

A project plays its samples from where they are on the card. It keeps no
copies. To move to a new card, copy the folders from the old card to the new
one with the same names, for example `PerfectOS/Projects`, `PerfectOS/Samples`
and `PerfectOS/Plugins`. Projects and bank files then find their samples and
plug-ins at the same place on the new card.

## SD card access

Connect the MPC to a computer to copy files to and from the card, without
taking it out.

1. Connect the MPC to the computer with a USB-C cable.
2. Open the project list (**SHIFT** + **Pad 16**, **B2**) and push the
   encoder on **SD card access** at the top.
3. The card appears on the computer as a drive. Copy your files.
4. Eject the drive on the computer. The MPC takes the card back by itself
   (**Ejected on the computer**) and reads it again.

![SD card access](../images/screens/cardaccess.png)

Unplugging the USB-C cable also gives the card back to the MPC. You can
still press **B1** (**EJECT**) to take it back at once.

While the card is lent to the computer, the web page cannot reach it: its
**Files** tab and its uploads say the card is lent to the computer (SD card
access) instead of "no SD card".

## File sharing

While Perfect'OS runs, a computer connected with USB-C can also open the card
as a network drive. Perfect'OS keeps working and keeps the card.

1. Connect the MPC to the computer with a USB-C cable.
2. On a Mac, choose **PERFECTOS** under **Network** in the Finder sidebar,
   or choose **Go** > **Connect to Server** and enter
   **smb://perfectos.local**. On Windows, open `\\192.168.155.1` in File
   Explorer.
3. Connect as **Guest**, or enter any name with an empty password.
4. Open **SD Card**. Copy your files.
5. Eject **SD Card** on the computer when you are done.

File sharing is on until you turn it off in **SETTINGS** > **AUDIO** >
**File sharing**. While the computer has **SD Card** open, SD card access
does not start; eject it on the computer first. File sharing needs MPC
firmware 1.3.0.12; on firmware 1.4 it does not start.

While the card is mounted on the computer, the pads still play the selected
track, and **PLAY**, **STOP** and **MAIN VOLUME** still work. The other
controls wait. USB audio and USB MIDI keep working. If you press **B1**
before you eject the drive, the page shows **STILL MOUNTED**. Press **B1**
again and Perfect'OS asks whether to eject anyway.

## Files on the card

| Folder | Contents |
| --- | --- |
| `autorun/` | Perfect'OS itself. Do not change it. |
| `PerfectOS/Samples/` | Your samples. Perfect'OS writes `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (auto sampled programs) and `Stems/` (a sample's stems) here. |
| `PerfectOS/Projects/` | Projects (`.mldp`), and each project's `Loops`, `Prints` and `Audio` folders |
| `PerfectOS/Mixdowns/` | Song mixdowns |
| `PerfectOS/Stems/` | A song's stems |
| `PerfectOS/MIDI/` | Exported MIDI files |
| `PerfectOS/MPC 3/` | MPC 3 projects exported from Song |
| `PerfectOS/Ableton/` | Ableton Live Sets exported from Song, a folder each |
| `PerfectOS/Progressions/` | Chord progressions you make |
| `PerfectOS/Sounds/` | Sounds you save |
| `PerfectOS/Cache/` | Decoded instrument samples, and long MP3, FLAC, Ogg and AIFF samples as WAV. Safe to delete: Perfect'OS makes them again. |
| `PerfectOS/Plugins/` | VST3, LV2, CLAP and VST2 plug-ins |
| `PerfectOS/Plugin Data/` | Plug-in settings and presets |
| `PerfectOS/Crashes/` | Crash reports, one file a crash (see [Troubleshooting](exit-and-troubleshooting.md#troubleshooting)) |
| `PerfectOS/SysEx/` | `.syx` files for MIDI tracks |
| `PerfectOS/settings` | Perfect'OS's settings |

Perfect'OS makes no other folders at the top of the card. `Samples/` and
`SysEx/` there, where older versions kept them, are still read. Move what
is in `Samples/` into `PerfectOS/Samples`, and projects find their samples in
the new place.

## The web page

While Perfect'OS runs, connect the MPC to a computer with USB-C and open
**http://perfectos.local** (or **http://192.168.155.1**) in a browser. Its
header shows **Perfect'OS** and the version running while the MPC answers.
It has these tabs:

- **Device**: the MPC's screen, live (about six pictures a second), the
  version running, the card's free space and the plug-ins in
  `PerfectOS/Plugins`. Drop a Perfect'OS release zip on **Update** and press
  **Send** (see [Update Perfect'OS](#update-perfectos)), or a plug-in's
  `-mpc-sample.zip` on **Plug-ins** and press **Install** (see
  [What runs](plug-ins.md#what-runs)).
- **Files**: the folders on the card. Play audio files in the browser,
  download files, upload files (with **Upload** or by dropping them on the
  list), make folders (**Folder**) and delete files or folders. The browser
  asks before it deletes. An upload never replaces a file of the same name.
  The `autorun` folder is not shown. Whole kit folders, kit zips and MPC
  expansions go up in one go (see
  [Send a kit from the web page](#send-a-kit-from-the-web-page)).
- **First steps**, **Quickstart** and **Manual**: step-by-step pages (in
  French; in the other languages this tab opens the quickstart), the
  quickstart and this guide. They work without an internet connection.

The page speaks French, English, German, Italian and Spanish. Pick one with
**FR**, **EN**, **DE**, **IT** or **ES** at the top right; the browser
remembers it. The manual is in French and English: the German, Italian and
Spanish pages show this English guide.

For Screen Mirror in a browser or OBS, open **perfectos.local/mirror** (see
[Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
shows, as raw text, how the MPC sees its storage and the card; it helps when
SD card access finds no card.

Uploads wait while the card is on a computer with SD card access. When
Perfect'OS stops, the MPC's own web page comes back.

### Send a kit from the web page

On **Files**, open the folder the kit goes in (for example
**PerfectOS › Samples**), then:

- **Kit folder**: choose the kit's folder on the computer. It is made again
  as it is, subfolders too (`.xpm` programs, samples, an unzipped MPC
  expansion).
- Or drag the folder onto the file list.
- Or send the kit's **.zip**. The page asks to unzip it here; **Cancel**
  sends the zip as it is.
- Or send **MPC expansions** (`.xpn`), one or several at once. The page asks
  once, then installs each one here, in a folder of its name. **Cancel** sends the
  `.xpn` as it is. A protected (encrypted) expansion goes as it is: on the
  MPC, select it in the sample browser and push the encoder to install it
  (see [Expansions and covers](kits-and-sampling.md#expansions-and-covers)).

macOS's hidden files (`._…`, `__MACOSX`) are left out. On the MPC, the kit
then shows in the sample browser.

## Beat-Train on the web page

The web page's **Beat-Train** tab turns the MPC's pads into a rhythm-game
drum kit. The song plays on the computer, the notes scroll down the screen,
and you strike them on the pads in time.

1. Connect the MPC to the computer over USB-C with Perfect'OS running, and
   open **perfectos.local**, **Beat-Train** tab.
2. Strike a few pads: the pad map lights up and the light says **Pads:
   connected**.
3. Pick a song, then **Play**. Three seconds of countdown, then go.

**The demo song.** Perfect'OS comes with "Le Cercle" by Cris Tof, ready to
play: its Beat-Train song, its stems (`PerfectOS/Samples/Stems`) and its kit,
the **Le Cercle** bank to load with **LOAD KIT** (bank A laid out as
Beat-Train). They are copied to the card once, at the first start: delete them
and they stay deleted.

**The pads**, as in the Beat-Train app: pad 1 the snare (red), 2 the hi-hat
(yellow), 3 the tom (blue), 4 the cymbal (green), 5 the kick (the orange bar
across the screen), 8 the floor tom (green too). The other pads play no
note.

**Songs** come from the card's `BeatTrain/Songs` folder, one folder a song,
in the open `song.ini` + `notes.mid` + `.ogg` files format (Clone Hero's).
The same songs work in the BeatTrain system of the boot menu. The game reads
the **PART DRUMS** part of `notes.mid`.

**Settings:**

- **Difficulty**: Expert, Hard, Medium or Easy, when the song has them.
- **Scroll speed**: faster spreads the notes further apart.
- **Audio offset**: if your hits always land a little early or late, shift
  them here, in 5 ms steps.
- **Mute the song's drums**: `drums.ogg` goes quiet and you play the drums.
- **Pad sounds**: when the song has a `sounds` folder (one sound a colour:
  `kick`, `red`, `yellow`, `blue`, `orange`, `green`, as Beat-Train and
  Trackyard keep them), the computer plays the right sound on each hit.
- **Delete**, beside **Play**, removes the song's folder from the card once
  you confirm.

Each hit is judged **Perfect** (within 45 ms), **Great** (90 ms) or **Good**
(150 ms). A note that goes by unstruck is a **Miss** and resets the streak.
Every 10 notes in a row the multiplier goes up, to x4. Each song's best score
stays in the browser.

The MPC also plays its pads' sounds during the game: load the kit's bank (its
bank A is laid out as Beat-Train), or turn the MPC down to hear only the
computer. Without the MPC the keyboard plays too: Space for the kick, D F J K
for the colours.

## From a song to a kit on the web page

The web page's **Song → Kit** tab makes a song (MP3, WAV, FLAC, Ogg, AIFF
or M4A, 10 minutes at most) into its four stems and a 16-pad drum kit,
saved as a bank on the card.

1. Open **perfectos.local**, tab **Song → Kit**.
2. Choose the song and name the kit (else it takes the file's name).
3. **Separate on**: **this PC** (the default) or **the MPC**.
4. **Send and make the kit**. The bar shows how far it is.

**On this PC**, the browser separates the song with the computer's
processor: the same engine as the MPC's (Spleeter), but a few seconds per
minute of song. The first time, the page loads the separation model from the
card (78 MB) and keeps it. The four stems are sent to the MPC, which cuts the
kit. Keep the page open until the end.

**On the MPC**, the song goes to `PerfectOS/Samples/Imports` and the machine
separates it itself: about a minute per minute of song, three times that with
**Best quality**. You can close the page and keep playing meanwhile.

**What you get:**

- The four stems in `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` and
  `VOCALS`.
- The kit's sounds in `Samples/Song Kits/<name>`: the drum stem's hits,
  sorted by their sound: for each kind, first the sound the song uses most.
- A bank in `Samples/Banks`, named `<name> <tempo> BPM`: bank A is the kit
  laid out as Beat-Train (1 snare, 2 hi-hat, 3 tom, 4 cymbal, 5 kick, 6 a
  second snare, 7 open hat, 8 floor tom, 9-16 more variants), bank B the
  four stems on pads 1-4, bank C the same kit in the MPC's order (1-2 kicks,
  3-4 and 8 snares, 5-6 closed hats, 7 open hat), banks D, E and F 16 chops of the bass, the music and the
  vocals, bar by bar on the tempo (a near silent stem gets no bank). Open it
  from the sample browser's **Banks** folder like a bank you saved: the LOAD
  KIT sheet puts each bank in its place (A to F). The tempo in its name sets the
  project's.

The page shows the 16 pads: click them to hear each sound. **Download the kit
(.zip)** gets the kit's sounds onto the computer, and each stem has its own
download link. Kits made before are listed at the bottom of the page.

**Trim a kit sound.** Click a pad: its wave opens in the drum stem, around the
hit. Drag the green line (start) and the red line (end), hear it with **Play the
cut**, then **Save**: the MPC cuts the sound again from the drum stem and
replaces the file. On the MPC, load the bank again to hear the new sound.

**Beat-Train.** Each kit also makes a song in `BeatTrain/Songs/<name>`: its drum
chart (4 levels) from the drum stem's hits, the four stems as its audio, and
a `sounds` folder with the kit's sounds for each pad.
**Play in Beat-Train** opens the game's page. For a kit made before, **Make for
Beat-Train** in the list makes it.

**Delete a kit.** **Delete**, in the list, first shows everything that will leave
the card (the kit's sounds, its bank, its four stems and its Beat-Train song),
then deletes it once you confirm. It cannot be undone.

The MPC separates one thing at a time: while STEMS runs on the machine, the
page waits for it.

## Update Perfect'OS

1. Download the new release zip (`PerfectOS-MPC-Sample-<version>.zip`).
   Do not unzip it.
2. Copy the zip to the top level of the card, with **SD card access** or
   a card reader. Or send it from a browser: with the MPC connected to the
   computer by USB-C, open **http://perfectos.local** (or **http://192.168.155.1**), choose the zip
   under **Update** and press **Send**.
3. When playback is stopped, Perfect'OS asks **Update to <version>?**. Press
   **B3** (**INSTALL**). To keep this version for now, press **B1**
   (**LATER**). Perfect'OS asks again after SD card access or the next time
   it starts.
4. Perfect'OS saves the project, checks the zip, writes it to the card and
   restarts. The header then shows **Updated to <version>**. Perfect'OS
   deletes the zip from the card.

![Update question](../images/screens/updateask.png)

Perfect'OS only offers official releases newer than the one running. A
zip that was changed, or that did not come from Perfect'OS's releases page,
is ignored. If the update fails
(for example, the card is full), the screen shows the reason and nothing is
changed. Press **B1** to close it. The previous version stays on the card
in `autorun/perfectos.prev`.

Melodee 0.1.0 cannot update this way. To move from 0.1.0, install the new
version by hand, as in [Install](../../README.md#install).

### Updates and boot menus

An update installs where Perfect'OS runs from: at the card's top
(`autorun/perfectos`), or in a boot menu's folder such as SampleBoot's
(`autorun/mods/<name>/perfectos`). Under a boot menu, the menu's own
`autorun.sh` files are left alone. The steps are the same in both cases.

---

Previous: [MIDI and sync](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)
