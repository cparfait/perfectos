# Beat-Train

Previous: [Projects and files](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)

Beat-Train is a rhythm game on Perfect'OS's web page. The song plays on the
computer, the drum notes scroll down the screen, and you strike them on the
MPC's pads in time. Perfect'OS comes with a demo song, and the **Song → Kit**
tab makes a Beat-Train song from any song.

## Play

1. Connect the MPC to the computer over USB-C with Perfect'OS running, and
   open **perfectos.local**, **Beat-Train** tab.
2. Strike a few pads: the pad map lights up and the light says **Pads:
   connected**.
3. Pick a song in the list (with its cover when it has one), then **Play**.
   The page asks which pads you play on (see [The pads](#the-pads)): pick,
   three seconds of countdown, then go.
4. **STOP** on the MPC (or **Pause** on the page) pauses the game: the music
   and the notes stop. **STOP** or **PLAY** carries on.
5. **Stop** ends the game. At the end, **Play again** starts the same song,
   **Another song** goes back to the list.

Without the MPC the keyboard plays too: Space for the kick, D F J K for the
colours.

## The pads

Two layouts to choose from. The page asks at each **Play**, and the **Pad
layout** setting keeps it for next time:

| Pad | **Kick on pad 1** (at first) | **As in Beat-Train** |
|---|---|---|
| 1 | Kick | Snare |
| 2 | Snare | Hi-hat |
| 3 | Hi-hat | Tom |
| 4 | Cymbal | Cymbal |
| 5 | Tom | Kick |
| 8 | Floor tom | Floor tom |

The screen follows the layout you chose: its columns are in the pads'
order, each target with its pad's number under it. With **Kick on pad 1**
the screen has four columns, as pads 1 to 4: the kick (red), the snare
(yellow), the hi-hat (blue), then the cymbal and the toms (green, pads 4, 5
and 8). With **As in Beat-Train** the kick is an orange bar across the
screen. The other pads play no note.

The MPC also plays its pads' sounds during the game. When the song starts,
the MPC loads the song's kit on track 1 and puts its pads on the bank that
goes with your layout: **bank A** has the kick on pad 1, **bank G** is laid
out as Beat-Train. The open project is saved first; one never saved asks
before. When the kit is already open, only the bank changes. Or turn the MPC
down to hear only the computer.

## Settings

- **Difficulty**: Easy (at first), Medium, Hard or Expert, when the song has
  them.
- **Beginner: kick and snare only** (on at first): only the kick's and the
  snare's notes come down.
- **Scroll speed**: faster spreads the notes further apart.
- **Audio offset**: if your hits always land a little early or late, shift
  them here, in 5 ms steps.
- **Mute the song's drums**: the drum track (`drums.ogg`) goes quiet and you
  play the drums.
- **Pad sounds**: when the song has a `sounds` folder, the computer plays the
  right sound on each hit (see [Songs](#songs)).

## Scoring

Each hit is judged **Perfect** (within 45 ms), **Great** (90 ms) or **Good**
(150 ms). A note that goes by unstruck is a **Miss** and resets the streak.
Every 10 notes in a row the multiplier goes up, to x4. At the end the page
shows the accuracy and the count of each judgement. Each song's best score
stays in the browser and shows in the list.

At 80 % accuracy or more at the end of a song, the page offers the next
step: first **All the pads** (Beginner goes off), then **Next level**. A
press starts the song again at that level.

## The demo song

Perfect'OS comes with "Le Cercle" by Cris Tof, ready to play:

- its Beat-Train song, with its cover and its pad sounds;
- its four stems in `PerfectOS/Samples/Stems`;
- its kit, the **Le Cercle 91 BPM** bank in `PerfectOS/Samples/Banks`, to
  open with **LOAD KIT** (bank A kick on pad 1, bank B the stems, bank C the
  kit as sorted, banks D to F chops, bank G laid out as Beat-Train). Its
  cover shows on the MPC too.

They are copied to the card once, at the first start: delete them and they
stay deleted. The song is Cris Tof's work, all rights reserved, shared with
Perfect'OS with the author's permission.

## Make a song

The web page's **Song → Kit** tab (see
[From a song to a kit](projects-and-files.md#from-a-song-to-a-kit-on-the-web-page))
makes a Beat-Train song for each kit: the drum chart (4 levels) taken from
the drum track's hits, the four stems as its audio and a `sounds` folder with
the kit's main sounds. **Play in Beat-Train** opens the game on that song.
For a kit made before, **Make for Beat-Train** in the kit list makes it.

## Songs

Songs come from the card's `BeatTrain/Songs` folder, one folder a song, in
Clone Hero's open format:

- `song.ini`: the title, artist and offset;
- `notes.mid`: the chart, of which the game reads the **PART DRUMS** part;
- the audio files (`.ogg`, `.opus`, `.mp3` or `.wav`), `drums` for the drums;
- `album.jpg` or `album.png`: the cover shown in the list. A song's
  **Cover** button sets one from the computer: the picture is cut square and
  saved as `album.jpg`. **Song to Kit** takes the cover kept in the song's
  file (MP3, FLAC, Ogg, WAV) by itself;
- `sounds/`: one sound a colour, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, as Beat-Train and Trackyard keep them.

The same songs work in the BeatTrain system of the boot menu. To add songs,
copy their folder into `BeatTrain/Songs` (over SD card access or the web
page), then **Refresh**.

**Delete**, beside **Play**, removes the song's folder from the card once
you confirm. It cannot be undone.

Previous: [Projects and files](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)
