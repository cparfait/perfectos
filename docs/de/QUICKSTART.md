# Perfect'OS Schnellstart

Diese Anleitung führt dich von der Release-Zip bis zu einem gespeicherten Beat
mit einem Kit und einem Plug-in-Instrument. Perfect'OS ist ein Fork von
Melodee 0.18.1 von Kerem Kilic (Ellic Studio) unter der AGPL-3.0. Zu jeder
Seite und jedem Bedienelement findest du mehr im [Benutzerhandbuch](GUIDE.md).

**Neu an der MPC?** Installiere mit Schritt 1, folge dann diesem Schnellstart
und leg den einseitigen [Spickzettel](cheat-sheet.md) neben das Gerät.

1. [Installieren](#1-installieren)
2. [Die Bedienelemente kennenlernen](#2-die-bedienelemente-kennenlernen)
3. [Eine Spur wählen](#3-eine-spur-wählen)
4. [Samples in ein Kit laden](#4-samples-in-ein-kit-laden)
5. [Ein Pad bearbeiten](#5-ein-pad-bearbeiten)
6. [Einen Beat aufnehmen](#6-einen-beat-aufnehmen)
7. [Ein Plug-in-Instrument hinzufügen](#7-ein-plug-in-instrument-hinzufügen)
8. [Das Projekt speichern](#8-das-projekt-speichern)
9. [Perfect'OS beenden](#9-perfectos-beenden)

## 1. Installieren

Du brauchst:

- Eine Akai MPC Sample mit der Firmware **1.3.0.12**, **1.4.0.7** oder
  **1.4.0.8**. Auf jeder anderen Firmware startet Perfect'OS nicht, und die
  Original-App läuft weiter.
- Bei Firmware 1.4: den **Developer Mode** eingeschaltet, in den Settings der
  Original-App auf der Seite **DEV ENHANCEMENTS (BETA)**.
- Eine microSD-Karte.
- Die Release-Zip `PerfectOS-MPC-Sample-<version>.zip`.

Die Zip enthält den Ordner `autorun` und die Datei `autorun.sh`. Die
`README.txt` und die Lizenzen liegen in `autorun/perfectos/`.

So installierst du Perfect'OS:

1. Sichere die Karte. Wenn sie auf oberster Ebene einen Ordner `autorun` hat,
   verschieb ihn an einen sicheren Ort. Der Ordner `autorun` von Perfect'OS
   ersetzt ihn.
2. Entpack die Release-Zip und kopier den Ordner `autorun` und die Datei
   `autorun.sh` auf die oberste Ebene der Karte. Die Karte enthält jetzt
   `autorun.sh`, `autorun/autorun.sh` und `autorun/perfectos/`. Ändere nichts
   darin und benenne nichts um: Die MPC startet kein Autorun, dessen Dateien
   verändert wurden.
3. Optional: Um Plug-ins zu nutzen, leg auf der Karte im Ordner `PerfectOS`
   einen Ordner namens `Plugins` an (`PerfectOS/Plugins`) und kopier deine
   Plug-ins hinein. Die Release-Zip eines Plug-ins darf unverändert hinein:
   Perfect'OS entpackt sie, wenn sich die Plug-in-Auswahl das nächste Mal
   öffnet. Was läuft, steht unter [Plug-ins](guide/plug-ins.md).
4. Steck die Karte in die MPC und schalte sie ein. Zuerst startet die
   Original-App. Bei Firmware 1.4 fragt sie, ob das Autorun-Skript der Karte
   laufen soll: Drück Yes. Ein paar Sekunden später startet Perfect'OS, mit
   einem neuen Projekt auf Spur 1.
5. Beim ersten Mal fragt Perfect'OS nach der Sprache der Lektionen:
   **English** (Standard), **Français**, **Deutsch**, **Italiano**,
   **Español**, **Polski**, **简体中文** (Chinesisch), **日本語** (Japanisch),
  **한국어** (Koreanisch), **Nederlands**, **Русский** (Russisch),
  **Українська** (Ukrainisch) oder **Português**. Dreh den Drehregler auf eine
  Sprache und drück ihn (**B1** behält Englisch). Danach öffnet sich
  **LEARN**, die Liste der Lektionen: Drück, um die erste zu starten, oder
  drück zweimal **B1**, um zu deinem Projekt zu gehen. Die Sprache kannst du
  später ändern (siehe [Sprache der
  Lektionen](guide/basics.md#sprache-der-lektionen)).

Perfect'OS ändert nichts an der MPC selbst. Damit es nicht mehr startet,
lösch den Ordner `autorun` und die Datei `autorun.sh` von der Karte.

Solange Perfect'OS läuft, verbind die MPC per USB-C mit einem Computer und öffne
**http://perfectos.local** in einem Browser. Die Seite installiert Plug-ins und
Updates, schiebt Dateien auf die Karte und von der Karte, und enthält diesen
Schnellstart und das Benutzerhandbuch. Wie du Perfect'OS später aktualisierst,
steht unter [Perfect'OS aktualisieren](guide/projects-and-files.md#perfectos-aktualisieren).

> **Wie geht es weiter?** Perfect'OS ist installiert. Mach mit Schritt 2 weiter und lies
> dann [Die Grundlagen](guide/basics.md) im Benutzerhandbuch. Auf der MPC
> führen dich die vertonten Lektionen (halte den Drehregler, **B3** **GO**,
> Pad 16 **LEARN**) durch jede Geste. Wenn du Französisch liest, führt dich der
> Anfängerkurs [Premiers pas](../fr/premiers-pas/README.md) Schritt für Schritt von
> den ersten Sounds bis zum fertigen Song.

## 2. Die Bedienelemente kennenlernen

Die aufgedruckten Tasten behalten ihre MPC-Bedeutung. Die Funktionen, die unter
den Pads stehen, sind **SHIFT** + Pad, wie in der Original-App. Die Grafik unten
zeigt, was jede Taste in Perfect'OS tut.

![Die Bedienelemente der MPC Sample in Perfect'OS](../images/guide/panel.png)

Jede Seite hat dasselbe Layout:

![Die Teile einer Perfect'OS-Seite](../images/guide/screen.png)

Diese Bedienelemente funktionieren auf jeder Seite gleich:

| Bedienelement | Aktion |
| --- | --- |
| **B1**, **B2**, **B3** | Wählen die Seite oder Aktion, die über der Taste steht. |
| **K1**, **K2**, **K3** | Stellen den Wert auf der Karte über dem Regler ein. |
| Drehregler (drehen) | Durch eine Liste gehen oder die umrahmte Karte fein einstellen. |
| Drehregler (drücken) | Das Element unter dem Cursor öffnen oder zur nächsten Karte gehen. |
| Drehregler (halten) | Öffnet das **Menu**: die Funktionen der Seite (**HERE**) und die 16 Orte (**GO**). |
| **SHIFT** + Drehregler drücken | Eine Seite zurück. |
| **SHIFT** + **−** / **+** | Rückgängig / Wiederholen. |

Perfect'OS startet auf **Full**, das jede Seite zeigt. **Basic** zeigt die Seiten
der Original-App plus Spuren, Plug-ins, den Mixer und Song. Zum Umschalten drück
**SHIFT** + **Pad 8** (Settings) und dreh **K1** (**FEATURES**). Siehe
[Basic und Full](guide/settings.md#basic-und-full).

Perfect'OS hat neun vertonte Lektionen unter **LEARN**: Eine Stimme erklärt
jeden Schritt in deiner Sprache, und die Pads, die sie nennt, leuchten auf. Dreh
den Drehregler nach links, um einen Schritt noch einmal zu hören. Um LEARN zu
öffnen, halte den Drehregler, drück **B3** (**GO**) und dann Pad 16, oder wähl
die Karte **Learn** auf einer leeren Spur. Siehe
[Lektionen](guide/basics.md#lektionen).

## 3. Eine Spur wählen

Perfect'OS hat 16 Spuren, eine pro Pad. Pad 1 (unten links) ist Spur 1.

Um eine Spur zu wählen, halte **PAD BANK** und drück ein Pad. Das geht auf jeder
Seite.

Ein neues Projekt hat keine Spuren. Es öffnet sich auf Spur 1 mit den Spurtypen,
du wählst also zuerst, was sie sein soll ([Schritt 4](#4-samples-in-ein-kit-laden)
macht daraus ein Kit). Die anderen Spuren bleiben leer, bis du wählst, was sie
sind (siehe [Schritt 7](#7-ein-plug-in-instrument-hinzufügen)).

Um die Spuren zu mischen, drück **PAD FX** und **KNOB FX** zusammen, um den
Mixer zu öffnen. Jede Spur ist ein Kanalzug; der gewählte leuchtet. Halte **+**,
um seine Karte zu sehen (seine Sends, den EQ oder den Kompressor), halte **−**,
um zu den Kanalzügen zurückzukehren. Drück ein Pad oder dreh den Drehregler, um
eine Spur zu wählen. Der Fader stellt ihren Pegel ein, **K1**–**K3** ihre Sends
A–C. Drück **B2** für ihren EQ und **B3** für ihren Kompressor (siehe
[Der Mixer](guide/mixer-and-effects.md#der-mixer)).

![Der Mixer](../images/screens/mixer.png)

## 4. Samples in ein Kit laden

Perfect'OS liest WAV (16, 24 oder 32 Bit), MP3, FLAC, Ogg Vorbis und AIFF
(jede Samplerate; ein WAV bis zu 6 Stunden) aus `PerfectOS/Samples` auf der
Karte oder von irgendwo sonst darauf. Es kann auch die internen Werks-Samples
der MPC lesen.

1. Wähl Spur 1 (halte **PAD BANK**, drück Pad 1). In einem neuen Projekt zeigt
   sie die Spurtypen.
2. Dreh den Drehregler auf **Drum** und drück ihn, dann drück ihn auf **Card**.
   Spur 1 ist jetzt ein Kit, und der Sample-Browser öffnet sich. Auf einer
   Spur, die schon ein Kit ist, drück **SAMPLE SELECT**, um den Browser zu
   öffnen.
3. Dreh den Drehregler, um durch die Liste zu gehen. Drück ihn, um einen Ordner
   zu öffnen. Drück **B1**, um aus einem Ordner zurückzugehen.
4. Drück **B2**, um zwischen der Karte (**CARD**) und den Werks-Samples der MPC
   (**INTERNAL**) umzuschalten.
5. Drück **B3**, um **PREVIEW** einzuschalten. Jede Datei spielt, sobald du zu
   ihr gehst. **PREVIEW** bleibt an, bis du es ausschaltest.
6. Schlag auf das Pad, auf das du laden willst, und drück dann den Drehregler
   auf einer Datei. Die Datei wird auf das Pad geladen, das du zuletzt
   geschlagen hast.

Um eine Datei auf das nächste leere Pad zu laden, halte **SHIFT** und drück ein
beliebiges Pad.

![Der Sample-Browser](../images/screens/samples.png)

Der Browser lädt auch SFZ, MPC-Programme und Expansions, EXS24-, SoundFont- und
DecentSampler-Instrumente auf ein Pad. Siehe
[Gesampelte Instrumente](guide/kits-and-sampling.md#gesampelte-instrumente).
Drück auf einem MPC-Kit, um **LOAD KIT** zu öffnen: Es lädt das ganze Kit oder
nur die Bänke, die du wählst. Siehe
[Samples laden](guide/kits-and-sampling.md#samples-laden).

## 5. Ein Pad bearbeiten

Drück **SAMPLE**, um **Stage** zu öffnen. Stage enthält die Schnellseiten der
gewählten Spur. Bei einem Kit sind das die Seiten des Original-Sample-Modus für
das Pad, das du zuletzt geschlagen hast.

![Stage bei einem Kit: TRIM](../images/screens/trim.png)

- **B1** schaltet durch **TRIM**, **LAYERS**, **TUNE** und **AMP ENV** (bei
  einem gesampelten Instrument: **ZONES**, **TUNE** und **AMP ENV**).
- **B2** schaltet durch **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** und
  **MIDI FX** (die des ganzen Kits).
- **B3** schaltet durch **MIX**, **SENDS**, **FX** (die eigenen Effekte des
  Pads), **FILTER** und **FILT ENV**. Auf **FILTER** halte **SHIFT** für den
  Kit-Filter.

Drück die Taste mit dem Balken noch einmal, um zu ihrer nächsten Seite zu gehen.
Die Punkte unter einer Taste sind ihre Seiten; der lange Punkt ist die offene.
Die anderen Zeichen auf den Tasten stehen unter
[Das Display](guide/basics.md#das-display).

In Basic hat ein Kit die sieben Seiten der Original-App, **FX** und
**MIDI FX**: **TRIM**, **TUNE** und **AMP ENV** auf **B1**, **PLAY** und
**MIDI FX** auf **B2**, und **MIX**, **FX**, **FILTER** und **FILT ENV** auf
**B3**. Full fügt die anderen Seiten hinzu.

Auf **TRIM** stell mit **K1** den Startpunkt ein, mit **K2** den Endpunkt und
mit **K3** den Loop-Punkt. Halte **SHIFT** und dreh an einem Regler, um an
dieser Stelle hineinzuzoomen.

Um ein Sample in Slices zu zerschneiden, drück **CHOP**. Siehe
[Chop](guide/kits-and-sampling.md#chop).

## 6. Einen Beat aufnehmen

1. Drück **SEQ**, um **Clips** zu öffnen. Wenn stattdessen Roll oder Motion
   aufgeht, drück **B1** (**CLIPS**). Die Clips der Bank A der gewählten Spur
   sind wie die Pads angeordnet: Pad 1 unten links ist **A1** (Bank A, Pad 1).
   Eine neue Spur steht auf **A1**. Auf Clips startet ein Pad seinen Clip auf
   der gewählten Spur. Es spielt nicht das Kit.
2. Stell mit **K1** die Länge des Clips in Takten ein, mit **K2** das Raster (Q)
   und mit **K3** den Swing des Clips der gewählten Spur (50 % ist gerade). Der
   Swing für alle Spuren ist **K2** auf der Tempo-Seite (halte **TAP TEMPO**).
   Ein neuer Clip ist **Free**: Lass **K1** auf **Free**, und die erste
   Aufnahme legt die Länge fest (siehe
   [Freie Länge](guide/sequencing.md#freie-länge)). Um diese Karten auf jeder
   Seite einzustellen, halte **SEQ** und dreh **K1**–**K3**.
3. Drück **SAMPLE**, um **Stage** zu öffnen. Die Pads spielen wieder das Kit.
4. Drück **SEQ RECORD**. Die Taste blinkt, und das Display zeigt, dass die
   Aufnahme bereit ist.
5. Drück **PLAY**. Die Aufnahme beginnt. Spiel auf den Pads.

   ![SEQ RECORD bereit](../images/screens/recarmed.png)

6. Drück **SEQ RECORD** noch einmal, um die Aufnahme zu beenden. Die Wiedergabe
   läuft weiter.
7. Drück **STOP**, um anzuhalten.

Jede Aufnahme ist ein Rückgängig-Schritt. Drück **SHIFT** + **−**, um sie
rückgängig zu machen.

Aufnahme-Optionen:

- **SHIFT** + **Pad 4**: den Vorzähler von einem Takt ein- oder ausschalten.
- **SHIFT** + **Pad 10**: **Rec Quantize** ein- oder ausschalten. Es ist
  zunächst an: Aufgenommene Noten landen auf dem Q des Clips.
- **SHIFT** + **TAP TEMPO**: das Metronom auf Off, On oder Rec stellen.

Um in einen anderen Clip aufzunehmen, halte **SEQ** und drück sein Pad, auf
jeder Seite. Während der Wiedergabe startet er, wenn der laufende Clip endet.

Szenen sind zunächst aus. Eine Szene hält einen Clip pro Spur, sodass ein Pad
alle Spuren wechselt. Wie du sie nutzt, steht unter
[Szenen](guide/sequencing.md#szenen).

Um die Noten zu bearbeiten, drück **SEQ**, dann **B2** (**ROLL**) für die
Piano Roll, oder drück **SHIFT** + **SEQ** für **Step Edit**. Im Step Edit
drück **SHIFT** + **B1** (**PADS**) für den Modus **STEPS**: Jedes Pad setzt
oder löscht einen Schritt des Takts. Bei einem Kit bearbeitet STEPS das Pad,
das du zuletzt geschlagen hast.

![Step Edit im Modus STEPS](../images/screens/stepeditsteps.png)

## 7. Ein Plug-in-Instrument hinzufügen

Perfect'OS lädt VST3-, LV2-, CLAP- und VST2-Instrumente, die für den ARM-Prozessor
der MPC gebaut sind, darunter die Synths Melodee Poly, Melodee PD und Melodee
Chip. Leg sie zuerst in den Ordner `PerfectOS/Plugins` auf der Karte (siehe
[Schritt 1](#1-installieren)). Die Melodee-Synths sind kostenlose Downloads; siehe
[Plug-ins](guide/plug-ins.md).

1. Halte **PAD BANK** und drück Pad 2, um Spur 2 zu wählen.
2. Die Spur ist leer, also öffnet Stage die Spurtypen, wie auf der MPC:
   **Drum** (ein leeres Kit, Samples von der Karte oder eine Aufnahme),
   **Keygroup** (ein Instrument, das über die Tasten gespielt wird), **Plugin**
   (ein Plug-in-Instrument), **MIDI** (ein externes Instrument an der MIDI-Out-
   Buchse oder per USB) und **Audio** (eine Aufnahme des Eingangs).

   ![Stage auf einer leeren Spur](../images/screens/stageemptysynth.png)

3. Dreh den Drehregler auf **Plugin** und drück ihn. Die Plug-in-Auswahl öffnet
   sich im Ordner `PerfectOS/Plugins`.
4. Dreh den Drehregler auf ein Plug-in und drück ihn, um es zu laden. Plug-ins,
   die auf der MPC nicht laufen können, sind abgedunkelt. Sobald es geladen
   ist, geht Perfect'OS zurück zur Seite, auf der du warst.

   ![Die Plug-in-Auswahl](../images/screens/plugins.png)

5. Drück **SAMPLE**, um Stage zu öffnen, und spiel auf den Pads. Um Tonart und
   Skala einzustellen, in denen die Pads spielen, halte **SAMPLE**, um **Keys**
   zu sehen, und dreh **K1** für den Grundton, **K2** für die Skala und **K3**
   für das Pad-Layout. Drück **−** / **+**, um die Oktave zu wechseln.

   ![Keys](../images/screens/keys.png)

6. Drück **SAMPLE** noch einmal für **PRESETS**, die erste Seite von **B1**. Dreh
   den Drehregler, um durch die Presets des Plug-ins zu gehen, oder drück ihn
   für die ganze Liste. **K1**–**K3** sind bei jedem Plug-in **FILTER**, **ECHO**
   und **SPACE**.

   ![Stage PRESETS auf einer Plug-in-Spur](../images/screens/stagepluginpresets.png)

7. Drück **B1** für **EDIT**, die nächste Seite: Die eigenen Parameter des
   Plug-ins liegen auf **K1**–**K3**, in Reihen zu drei. Dreh den Drehregler, um
   durch die Reihen zu gehen, und drück **−** / **+** für die Seite des
   Plug-ins davor oder danach.

   ![Stage EDIT: die Parameter eines Plug-ins](../images/screens/stagepluginedit.png)

Nimm die Plug-in-Spur genauso auf wie das Kit in
[Schritt 6](#6-einen-beat-aufnehmen).

## 8. Das Projekt speichern

Perfect'OS speichert das Projekt von selbst, drei Sekunden nachdem du zuletzt
ein Bedienelement benutzt hast, solange nichts spielt. Ein neues Projekt wird
als **Project 1**, **Project 2** und so weiter gespeichert. So gibst du ihm
einen eigenen Namen:

1. Drück **SHIFT** + **Pad 16**, um **Project** zu öffnen.
2. Drück **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS fragt nach einem Namen. Die Pads tippen wie Handytasten: Tipp jede
Taste so oft, wie du den Buchstaben brauchst, und Perfect'OS findet das Wort.
Pad 1 und 3 gehen durch die anderen Möglichkeiten, Pad 2 tippt ein Leerzeichen,
Pad 12 wechselt zu Ziffern und Pad 16 löscht. Dreh den Drehregler, um den
Cursor zu bewegen. Drück **B3** (**SAVE**) oder den Drehregler, um zu
speichern. Drück **B1**, um abzubrechen.

![Ein Projekt benennen](../images/screens/nameproject.png)

Projekte werden in `PerfectOS/Projects` auf der Karte gespeichert. Um ein
anderes Projekt zu öffnen, drück auf der Project-Seite **B2** (**OPEN**).

## 9. Perfect'OS beenden

Drück kurz **POWER**. Der Exit-Bildschirm öffnet sich:

- **B1** (**STAY**): zurück zu Perfect'OS.
- **B2** (**POWER OFF**): das Projekt speichern und die MPC ausschalten.
- **B3** (**MPC APP**): das Projekt speichern und zur Original-App zurückgehen,
  bis die MPC das nächste Mal eingeschaltet wird.
- **OTHER OS**: Dreh den Drehregler auf die Zeile unter den Tasten und drück
  ihn. Die MPC startet neu im Boot-Menü der Karte, etwa SampleBoot, um ein
  anderes System zu starten (siehe [Anderes OS](guide/basics.md#anderes-os)).

![Der Exit-Bildschirm](../images/screens/exitcard.png)

Wenn Perfect'OS wieder startet, öffnet es das Projekt, das du offen hattest.

## Nächste Schritte

- [Die Grundlagen](guide/basics.md): das Display, Navigation, gehaltene Tasten,
  das Menu, die Lektionen und Rückgängig.
- [Spickzettel](cheat-sheet.md): die Tasten und die wichtigsten Gesten auf einer
  druckbaren Seite.
- [Von der Original-MPC-Sample umsteigen](guide/coming-from-the-stock-mpc-sample.md):
  was gleich ist und was anders.
- [Sequencing](guide/sequencing.md): Clips, Szenen, Roll, Step Edit und
  Parameter-Locks.
- [Song](guide/song.md): Clips arrangieren und einen Mixdown oder ein MPC-3-Projekt
  exportieren.
- [Keygroup-Spuren](guide/instrument-and-midi-tracks.md#keygroup-spuren) und der
  Auto-Sampler, der ein Plug-in oder ein externes Instrument sampelt.
- [Audiospuren](guide/audio-tracks.md): den Eingang in einen Clip aufnehmen.
- [Akkordfolgen](guide/instrument-and-midi-tracks.md#akkordfolgen): halte
  **16 LEVELS** und drück **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): die Noten einer Spur
  arpeggieren, wiederholen oder zufällig verändern, oder sie in einer anderen
  Skala spielen.
- [Looper](guide/looper.md): drück **LOOP** und **16 LEVELS** zusammen (in
  Full).
- [Effekte](guide/mixer-and-effects.md): Effektketten, Knob FX und Pad FX.
- [Was Perfect'OS ergänzt](guide/overview.md#was-perfectos-ergänzt): was Perfect'OS
  zusätzlich zu Melodee bringt.
