# Audiospuren

Previous: [Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sequenzer](sequencing.md)

Eine Audiospur nimmt auf, was in die MPC Sample hineinkommt, so wie eine
Audiospur auf der MPC 3. Jede Aufnahme landet in dem Clip, in dem du sie
aufnimmst, und spielt überall dort, wo dieser Clip spielt: auf den Seiten der
Pads, auf **Clips** und im **Song**. Auf einer Audiospur spielen die Pads
nichts.

## Eine Audiospur anlegen

1. Wähl mit **PAD BANK** + Pad eine leere Spur. Stage zeigt die
   [Spurtypen](tracks.md#eine-neue-spur-anlegen). Ein neues Projekt öffnet sich auf
   Spur 1 mit den Spurtypen.
2. Dreh den Drehregler auf **Audio**, die letzte Karte, und drück ihn. Stage
   öffnet sich auf **INPUT**.

![Die Karte Audio](../../images/screens/stageemptyaudio.png)

Das Projekt muss einmal gespeichert worden sein, bevor du aufnimmst: Seine
Aufnahmen liegen neben ihm, im Ordner `<project> Audio`.

## Eingang

Drück auf einer Audiospur **SAMPLE RECORD** oder auf Stage **B2**, um **INPUT**
zu öffnen. Der Rahmen zeigt den aktuellen Clip, nummeriert nach seinen Takten,
und die Balken darunter zeigen den Pegel des Eingangs, links über rechts.

![INPUT](../../images/screens/stageaudioinput.png)

| Bedienelement | Aktion |
| --- | --- |
| **K1** (**SOURCE**) | Was die Spur aufnimmt: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L oder USB R. |
| **K2** (**MONITOR**) | **Auto**: Du hörst den Eingang, solange die Spur bereit ist oder aufnimmt. **On**: Du hörst ihn immer, auch beim Spielen oder Stoppen und während eine Spur gewählt ist, die keine Audiospur ist (die erste Audiospur, die auf On steht). **Off**: Du hörst ihn nie. |
| **K3** (**GAIN**) | Der Gain des Eingangs, −12 bis +24 dB (derselbe Gain wie in Input Config). |

Mit dem eingebauten Mikrofon als Quelle wird der Lautsprecher leise, solange du
das Mikrofon hörst, damit es nicht rückkoppelt. Die Kopfzeile zeigt dann
**SPEAKER OFF**. Steck Kopfhörer an, um dich zu hören.

Solange eine MIDI-Spur den anderen Eingang nutzt (die hinteren Eingänge für
Mic, das Mikrofon für Rear) oder ein Looper-Loop von dort aufnimmt oder
overdubbt, zeigt die Quelle **IN USE**, ist stumm und nimmt nicht auf.

### Die Effekte der Spur hören

Der Eingang, den du hörst, läuft durch die Spur, so wie ihre Aufnahmen: durch
die Effekte, den EQ und den Kompressor, den Pegel, das Pan und die Sends der
Spur. **MUTE** auf der Spur macht ihn ebenfalls stumm.

- Aufnahmen werden ohne die Effekte der Spur aufgenommen, du kannst die Effekte
  also später ändern.
- Effekte auf dem Input-Kanal des Mixers kommen vor denen der Spur. Steht dort
  **RECORD** auf **WET**, haben die Aufnahmen diese Effekte, und die Effekte der
  Spur kommen beim Abspielen der Aufnahme dazu.
- Ein Effekt mit Latenz auf der Spur verzögert den Eingang, den du hörst. Ein
  Effekt mit Latenz auf einer anderen Spur nicht. Einer auf einem Submix, auf den
  die Spur spielt, auf einem Bus oder auf dem Master schon.
- Eine USB-Quelle mit **USB-C in** auf **Direct** spielt ohne Effekte, mit
  Pegel und Pan der Spur. Stell es auf **Tracks** (Settings, **AUDIO**), um sie
  zu hören.

## Aufnehmen

1. Wähl den Clip, in den du aufnimmst. Ein leerer Clip ist **Free**: Die
   Aufnahme legt seine Länge fest (siehe [Freie Länge](#freie-länge)). Ein Clip
   mit einer Länge, die auf **Clips** (**K1**) eingestellt ist, oder mit einer
   Aufnahme nimmt einen Durchlauf dieser Länge auf. **INPUT** sagt, welcher:
   **RECORDS A1 BAR BY BAR** oder **RECORDS A1 ONCE**.
2. Drück **SEQ RECORD**. Der Chip des Clips wird rot: Die Spur ist bereit. Er
   zeigt **FREE** bei einem leeren Clip und **REPLACES**, wenn der Clip schon
   eine Aufnahme hat. Auf anderen Seiten zeigt die Kopfzeile ein rotes
   **FREE**, **1 PASS** oder **REPLACES TAKE**.
3. Drück **PLAY**. Nach dem Vorzähler (wenn Count-In an ist) beginnt die
   Aufnahme am Anfang des Clips. Bei einem Durchlauf: Am Ende des Durchlaufs
   hört die Aufnahme auf, **SEQ RECORD** geht aus, und der Clip spielt mit
   seiner neuen Aufnahme weiter.

![Bereit](../../images/screens/stageaudioarmed.png)

![Aufnahme läuft](../../images/screens/stageaudiorec.png)

- Drück **SEQ RECORD**, während der Clip spielt: Die Aufnahme beginnt, wenn der
  Clip das nächste Mal von vorn startet.
- Auf Song nimmt **SEQ RECORD** am Cursor in einen neuen Clip auf. Siehe
  [Im Song aufnehmen](song.md#audiospuren).
- Drück **STOP**, um eine Aufnahme vorzeitig zu beenden. Was aufgenommen wurde,
  bleibt erhalten.
- Die Aufnahme in einen Clip, der schon eine Aufnahme hat, ersetzt sie. Drück
  **SHIFT** + **−** (Rückgängig), um die alte Aufnahme zurückzuholen.

### Freie Länge

Ein leerer Audio-Clip wächst während der Aufnahme, wie ein Clip mit Noten
(siehe [Freie Länge](sequencing.md#freie-länge)).

1. Wähl einen leeren Clip und drück **SEQ RECORD**, dann **PLAY**. Die Aufnahme
   beginnt am Anfang des Clips, und der Clip wächst einen Takt nach dem anderen.
   Der Rahmen zeigt die bisherigen Takte und **BAR 3**.
2. Drück noch einmal **SEQ RECORD** oder **STOP**. Der Clip endet am Ende des
   Takts, der gerade spielt, und die Aufnahme mit ihm. Ein Hinweis nennt die
   Länge: **A1 · 3 BARS**.

![Eine Free-Aufnahme](../../images/screens/stageaudiofree.png)

- Wird im ersten Achtel eines Takts gedrückt, endet der Clip an der Taktgrenze,
  die eben vorbei ist. Die Aufnahme spielt bis zu dieser Grenze; was danach
  aufgenommen wurde, bleibt in der Datei, und **END** auf **CLIP** holt es
  zurück.
- Wenn andere Spuren Clips mit Noten spielen, übernimmt der Clip die Länge des
  längsten von ihnen und nimmt einen Durchlauf davon auf.
- Eine Aufnahme ohne aufgenommenen Inhalt lässt den Clip Free. Ein
  Rückgängig-Schritt entfernt die Aufnahme und macht den Clip wieder Free.

### Einen Looper-Loop aufnehmen

**COMMIT** auf dem Blatt des Loopers legt den Loop als Aufnahme in den aktuellen
Clip der gewählten Audiospur; das Blatt nennt ihn: **TO 13 · A1**. Der Clip
übernimmt die Länge des Loops in ganzen Takten, und der Loop spielt weiter. Ein
Loop kann nicht committet werden, solange er aufnimmt oder overdubbt.
**SHIFT** + **−** (Rückgängig) setzt den Clip zurück, wie er war. Siehe
[Looper](looper.md).

## Die Aufnahme bearbeiten

**B1** (**CLIP**) bearbeitet die Aufnahme des aktuellen Clips. Die Aufnahme
spielt immer vom Anfang ihres Clips; **START** und **END** legen fest, welchen
Teil der Aufnahme sie spielt. Dreh den Drehregler für feine Schritte.

![CLIP](../../images/screens/stageaudioclip.png)

| Seite | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (−60 bis +12 dB) |
| **FADES** (**B1** noch einmal) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** ein drittes Mal) | **WARP**: Off, Stretch oder Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** öffnet **FX**, wie bei anderen Spuren: **−** / **+** gehen durch die
Effekte, Drücken des Drehreglers bearbeitet einen, **MUTE** schaltet ihn aus
oder an und **ERASE** entfernt ihn (siehe
[Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md)). Pegel, Pan und
Sends der Spur liegen im [Mixer](mixer-and-effects.md#der-mixer).

## Clips und der Song

Eine Aufnahme gehört zu ihrem Clip. Kopierst du den Clip oder die ganze Spur,
kommt die Aufnahme mit. Im Song legst du den Clip wie jeden anderen auf die
Lane der Spur: Jeder Clip zeigt die Wellenform der Aufnahme und spielt sie bei
jedem Start des Clips.

![Aufnahmen im Song](../../images/screens/songaudio.png)

## Warp

Eine Aufnahme spielt mit der Geschwindigkeit, mit der sie aufgenommen wurde.
Damit sie dem Tempo folgt, schalte **WARP** ein (**B1** dreimal, **K1**), wie
Warp auf der MPC:

- **Stretch** spielt sie schneller oder langsamer und behält ihre Tonhöhe.
  **SEMI** und **FINE** verschieben ihre Tonhöhe, ohne ihre Länge zu ändern.
- **Repitch** spielt sie schneller oder langsamer, und ihre Tonhöhe wandert
  mit.

**BPM** ist das Tempo, mit dem die Aufnahme aufgenommen wurde. Perfect'OS setzt
es bei der Aufnahme; ändere es, wenn die Aufnahme zu einem anderen Tempo
gespielt wurde.

![WARP](../../images/screens/stageaudiowarp.png)

## Dateien

Jede Aufnahme ist eine 24-Bit-WAV-Datei mit der Samplerate, mit der Perfect'OS
läuft, benannt `Take 001.wav`, `Take 002.wav` und so weiter, in
`<project> Audio` neben dem Projekt. Eine `.peaks`-Datei neben jeder Aufnahme
enthält ihre Übersicht für das Display. **Save As** kopiert den Ordner mit dem
Projekt.

Wenn ein Projekt sich öffnet, werden Aufnahmedateien gelöscht, die kein Clip
mehr spielt (Aufnahmen, die du rückgängig gemacht oder überspielt hast).

Wenn du [zur MPC 3 exportierst](song.md#export), wird jede Audiospur zu einer
Audio-Spur der MPC 3 und die Aufnahme jedes Clips zu einer Audio-Region in
seiner Szene.

Wenn du ein MPC-3-Projekt öffnest, wird jede seiner Audio-Spuren zu einer
Audiospur: Die Region am Anfang jeder Szene wird zur Aufnahme dieses Clips, mit
Pegel, Fades, Warp und Tune. Ein Clip spielt eine Aufnahme von seinem Anfang an,
andere Regionen bleiben also draußen (der Hinweis nach dem Öffnen sagt das).
Bis du das Projekt speicherst, warten seine Aufnahmen in einem versteckten
Ordner neben den Projekten; das erste Speichern kopiert sie in den eigenen
Audio-Ordner des Projekts.

---

Previous: [Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sequenzer](sequencing.md)
