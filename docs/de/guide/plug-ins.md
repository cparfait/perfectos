# Plug-ins

Previous: [Kits und Sampling](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md)

Perfect'OS hostet Plug-ins im Format VST3, LV2, CLAP und VST2, Instrumente und
Effekte. CLAP- und 64-Bit-VST2-Plug-ins können auch [MIDI FX](#midi-fx-plug-ins)
sein.

## Was läuft

Leg Plug-ins in `PerfectOS/Plugins` auf der Karte (der Ordner `Plugins` im
Ordner `PerfectOS` auf der obersten Ebene), in beliebigen Unterordnern.
Frühere Versionen lasen einen Ordner `Plugins` auf der obersten Ebene der
Karte: Verschiebe seinen Inhalt nach `PerfectOS/Plugins`. Projekte, die mit
einer früheren Version gesichert wurden, finden ihre Plug-ins dort.

Die Plug-in-Auswahl öffnet sich auf `PerfectOS/Plugins` (der Kopf zeigt
**PLUGINS**) und danach auf dem Ordner und der Zeile, auf denen du sie
verlassen hast. Drück **B1** (**BACK**), um einen Ordner nach oben zu gehen,
bis ganz nach oben auf die Karte, um ein Plug-in zu laden, das irgendwo sonst
auf der Karte liegt. Ganz oben auf der Karte zeigt der Kopf **CARD**, und
**B1** heißt **CANCEL**.

Perfect'OS lädt Plug-ins, die für den ARM-Prozessor des MPC gebaut sind:

- VST3-Bundles mit einem Build in `Contents/aarch64-linux/`.
- LV2-Bundles (`.lv2`-Ordner), gebaut für 64-Bit-ARM-Linux (aarch64).
- CLAP-Plug-ins (`.clap`-Dateien), gebaut für 64-Bit-ARM-Linux (aarch64).
  Surge XT braucht seinen Datenordner: Leg `SurgeXTData` (den Ordner
  `resources/data` aus dem Quellcode von Surge XT, in derselben Version) neben
  `Surge XT.clap`. Ohne ihn hat Surge XT keine Presets und Wavetables.
- MPC-Plug-in-Ordner, benannt `Maker - VST - Name`: der Ordner einer
  `-mpc-sdk.zip` (das Plug-in-Format von Akai, mit einer `plugin.json`) oder
  ein [Open MPC](https://open-mpc.github.io)-Ordner (eine VST2-`.so` mit einer
  `plugin-meta.xml`). Perfect'OS öffnet den 64-Bit-Build, wenn der Ordner einen
  hat, sonst den 32-Bit-Build. Die Daten des Plug-ins (Samples, Skins,
  Presets) werden von der Karte gelesen. Plug-ins im Ordner `VST2 Plugins`
  oben auf der Karte, wo MPC Sample 1.4 sie liest, laden auch: Drück **B1**
  (**BACK**) bis nach oben auf die Karte und öffne `VST2 Plugins`.
- VST2-`.so`-Dateien für 64-Bit-ARM (aarch64) oder 32-Bit-ARM (armv7).
  32-Bit-Plug-ins laufen in einem eigenen Bridge-Prozess. Wenn eines abstürzt,
  stoppt nur die Bridge.

Die meisten kommerziellen Plug-ins haben keinen Linux-ARM-Build. Die Auswahl
zeigt Plug-ins, die nicht laufen können, abgedunkelt, mit dem Grund.

Perfect'OS bringt die Bibliotheken mit, die Plug-ins oft brauchen, neben ihren
eigenen Dateien: libsndfile, libsamplerate und FFTW. Ein Plug-in, das eine
andere Bibliothek braucht, zeigt beim Öffnen **MISSING LIBRARY**.

Die Melodee-Synths sind Open-MPC-Plug-ins:

| Plug-in | Sound |
| --- | --- |
| **Melodee Poly** | Zwei Oszillatoren mit Sync und Rauschen, vierpoliger Ladder-Filter, zwei Hüllkurven, LFO, Poly Mod, Glide, Unisono, Drift. Acht Stimmen. |
| **Melodee PD** | Phase Distortion mit acht Wellenformen, zwei Linien, DCW- und DCA-Hüllkurven. Acht Stimmen. |
| **Melodee Chip** | Chip-Stimme mit Ring und Sync, Pulsbreiten-LFO, Crush und einem Multimode-Filter. Sechs Stimmen. |

Jedes hat Werks-Presets, Pad-Druck und eine eigene Mod-Matrix. Sie sind
kostenlose Downloads: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) und
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). Lade von jedem Release die
`-mpc-sample.zip` herunter und kopiere sie nach `PerfectOS/Plugins`. Wenn sich
die Plug-in-Auswahl das nächste Mal öffnet, entpackt Perfect'OS sie, löscht die
Zip und listet den Plug-in-Ordner auf (zum Beispiel
`Ellic Studio - VST - Melodee Poly`). Eine Zip, die sich nicht entpacken lässt,
bleibt abgedunkelt mit **Won't unzip** (oder **Card full**, wenn die Karte
keinen Platz dafür hat). Zips in anderen Ordnern der Karte bleiben, wie sie
sind. Andere MPC-Plug-in-Releases installierst du genauso: Kopiere ihre
`-mpc-sdk.zip` nach `PerfectOS/Plugins`.

Um ein Plug-in zu installieren, ohne die Karte umzustecken, verbinde den MPC
per USB-C mit einem Computer und öffne **http://perfectos.local** (oder
**http://192.168.155.1**), während Perfect'OS läuft. Zieh auf **Device** die
`-mpc-sample.zip` auf **Plug-ins** und drück **Install**. Perfect'OS entpackt
sie nach `PerfectOS/Plugins`, und der Kopf zeigt **Plug-in installed**. Eine
offene Plug-in-Auswahl listet es sofort auf. Um eines zu entfernen, drück den
Löschknopf in seiner Zeile unter **Installed**. Dieselbe Seite aktualisiert
Perfect'OS: Zieh die Release-Zip auf **Update**, drück **Send** und drück dann
**INSTALL** am MPC. Ihre Tabs **First steps** und **Manual** enthalten diese
Anleitung.

Eine neue Version eines Plug-ins, das eine Spur nutzt, übernimmt von selbst.
Kopiere sie über die alte Datei auf der Karte (von dieser Seite, über den
Kartenzugriff oder auf jedem anderen Weg), und einen Moment nach dem Ende des
Kopierens öffnet Perfect'OS sie neu, mit dem Sound, den sie hatte. Der Kopf
zeigt den Namen des Plug-ins und **RELOADED**. Diese Spur ist still, während
das Plug-in öffnet. Perfect'OS achtet nur auf die eigene Datei des Plug-ins
(die Bibliothek eines Bundles), nicht auf die Ordner daneben: Wähle das
Plug-in nach Änderungen daran noch einmal mit **SAMPLE SELECT**.

## Plug-in-Instrumente

1. Wähle mit **PAD BANK** + Pad eine leere Spur. Stage zeigt die Spurtypen.
   Ein neues Projekt öffnet sich auf Spur 1 mit den Spurtypen.
2. Dreh den Drehregler auf **Plugin** und drück ihn. Die Plug-in-Auswahl
   öffnet sich.
3. Dreh den Drehregler zu einem Plug-in und drück, um es zu laden.

![The plug-in picker](../../images/screens/plugins.png)

Die Auswahl versieht jedes Plug-in mit seinem Format (VST3, LV2, CLAP, VST2,
ARMV7) und zeigt eine Tastatur bei Instrumenten oder Schieberegler bei
Effekten. Ein Häkchen markiert das geladene Plug-in. Ein Bundle mit vielen
Plug-ins erscheint als eine Zeile mit einer Zahl; drück, um es zu öffnen.
**K1** springt durch die Liste.

**ERASE** löscht das Plug-in oder den Ordner unter dem Cursor von der Karte.
Perfect'OS fragt zuerst (**B3 DELETE**, **B1 CANCEL**), und Undo bringt es
nicht zurück. Ein Plug-in, das das offene Projekt nutzt, wird nicht gelöscht.
Um ein Plug-in mit seinen Daten zu entfernen (Surge XT mit seinen Patches),
lösche seinen Ordner. In der Liste der MIDI FX nimmt **ERASE** auf einer Zeile
mit Pin das Plug-in nur aus der Liste (siehe
[MIDI-FX-Plug-ins](#midi-fx-plug-ins)).

**Stopped Perfect'OS** auf einer Zeile: Perfect'OS ist gestoppt, während die
Auswahl dieses Plug-in ansah. Die Auswahl öffnet es nicht von selbst wieder.
Ein Druck lädt es weiterhin. Wenn es sich öffnet, erscheint die Zeile wie
zuvor.

![A bundle of plug-ins, opened](../../images/screens/pluginsbundle.png)

Um das Plug-in einer Spur zu wechseln, drück **SAMPLE SELECT** auf der Spur.

Auf der Seite **PRESETS** von Stage sind **K1**–**K3** bei jedem Plug-in
**FILTER**, **ECHO** und **SPACE** (siehe
[Stage auf einer Plug-in-Spur](instrument-and-midi-tracks.md#stage-auf-einer-plug-in-spur)).

**EDIT**: Sobald du ein Plug-in wählst, öffnet Stage auf **EDIT**, der letzten
Seite unter **B1**. Ein Plug-in, das einen eigenen Bildschirm zeichnet, zeigt
ihn auf **PANEL**, der ersten Seite unter **B1**, und Stage wechselt dorthin,
sobald das Plug-in offen ist (siehe
[Der eigene Bildschirm eines Plug-ins](#der-eigene-bildschirm-eines-plug-ins)).

![EDIT: a plug-in's parameters](../../images/screens/pluginedit.png)

- Die Seite zeigt die Parameter des Plug-ins in Dreierreihen, jeden über
  seinem Regler: **K1**, **K2**, **K3**. Die Reihe, die die Regler gerade
  drehen, ist angehoben, in ihren Farben. Ein Regler, der den Wert seines
  Parameters noch nicht erreicht hat, erscheint blass, mit einem weißen Punkt
  dort, wo der Regler steht.
- Die Parameter des Plug-ins kommen in Seiten, die oben links benannt sind; die
  Punkte rechts zeigen, welche Seite offen ist. Die Seiten sind die des
  Plug-ins (die Skin-Tabs eines Open-MPC-Plug-ins, die Seiten eines
  CLAP-Plug-ins), dann seine Parametergruppen.
- Dreh den Drehregler, um zur nächsten Dreierreihe zu gehen. Drück **−** /
  **+**, um zur Seite davor oder danach zu gehen.
- Eine Seite mit einer Hüllkurve (Attack, Decay, Sustain, Release) oder einem
  Filter (Cutoff und Resonanz) zeichnet sie über der Reihe.
- Eine Seitendatei legt die Seiten von Hand fest: welche Parameter, ihre
  Reihenfolge, kürzere Namen und ein Bild. Leg sie in `PerfectOS/Plugin Pages/`
  auf der Karte ab; manche Plug-ins bringen ihre eigene mit, und Perfect'OS hat
  eine für Neural Amp Modeler. Das Format steht in
  [Plug-in-Seitendateien](../../PLUGIN_PAGES.md).
- Eine Seitendatei kann einen Skin mitbringen: die eigene Grafik des Herstellers
  für die Seite, mit Reglern und Schiebern, die sich mit den Werten drehen. Auf
  den Bedienelementen, die **K1**–**K3** drehen, zeigt ein weißer Punkt, wo ein
  Regler steht, bis er den Wert erreicht. Settings > SCREEN > **Plug-in
  screens** schaltet Skins und die eigenen Bildschirme der Plug-ins für jedes
  Plug-in aus.
- **SHIFT** + Drehregler schaltet den zuletzt gedrehten Parameter um einen
  seiner eigenen Werte weiter.
- **ERASE** + ein Regler setzt seinen Parameter auf den Standard des Plug-ins
  zurück.
- Halte **SHIFT** auf **PRESETS**, **PANEL** oder **EDIT** für die eigenen
  Tasten des Plug-ins. **SHIFT** + **B1** (**PLUG-INS**) öffnet die Auswahl,
  wie **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) öffnet die Presets
  des Plug-ins, wenn es welche hat. Wenn du in der Auswahl ein anderes Plug-in
  wählst, ersetzt es sofort das in Benutzung, auf einer Spur oder in einem
  Effekt-Slot. **SHIFT** + **−** (Undo) bringt das alte mit seinen
  Einstellungen zurück.
- Jedes Plug-in hört Play und Stop von Perfect'OS, das Tempo und die Stelle im
  Song, sodass sein eigener Sequenzer nur spielt, solange Perfect'OS spielt.
  **SHIFT** + **B3** (**TRANSPORT**) legt fest, ob das Plug-in Play und Stop
  hört. Sein Licht ist standardmäßig an. Schalte es bei einem Plug-in mit
  eigenem Sequenzer oder Arpeggiator aus, damit nur die Noten der Spur es
  spielen. Es folgt weiterhin dem Tempo.

**Presets**: Dreh den Drehregler zu einem Preset und drück, um es zu laden. Die
Seite bleibt offen, sodass du ein Preset nach dem anderen spielen kannst.
**K1**–**K3** stellen weiterhin die drei Parameter ein, die auf **EDIT**
stehen. **B1** geht zurück. Drück den Drehregler auf der Seite **PRESETS** von
Stage oder drück **SHIFT** + **B2**, um dieselbe Liste zu öffnen. Jedes Laden
eines Presets ist ein Undo-Schritt: **SHIFT** + **−** (Undo) bringt den Sound
davor zurück, mit den von Hand gemachten Änderungen, nachdem das Plug-in
wieder geöffnet hat.

![Plug-in presets](../../images/screens/pluginpresets.png)

Ein Plug-in, das seine Presets in Ordnern hält (die meisten CLAP-Plug-ins),
listet zuerst die Ordner auf, jeden mit der Anzahl seiner Presets. Drück, um
einen Ordner zu öffnen; **B1** geht wieder hinaus. Ein Häkchen markiert das
geladene Preset und den Ordner, in dem es liegt. Die Liste öffnet sich im
Ordner des zuletzt gewählten Presets.

![Presets in folders](../../images/screens/pluginpresetfolders.png)

LV2-Plug-ins listen ihre Presets auch. Die eigenen Preset-Dateien eines
MPC-Plug-in-Ordners (die `.xpl`-Dateien in seinem Ordner `Presets`) erscheinen
hinter den Programmen des Plug-ins, in einem Ordner **Presets**, oder ganz oben,
wenn das Plug-in keine eigenen Programme hat. Eine Preset-Datei mit demselben
Namen wie eines der Programme des Plug-ins wird nicht doppelt aufgelistet. Die
Presets eines CLAP-Plug-ins und die Preset-Dateien eines MPC-Plug-ins
erscheinen einen Moment nach dem Laden; bis dahin sagt die Seite **LOOKING**.
Beim ersten Mal liest Perfect'OS jede Preset-Datei, was bei einem Plug-in mit
Tausenden eine Weile dauert. Es merkt sich, was es gelesen hat, in
`PerfectOS/Plugin Data/.cache`, und liest später nur neue oder geänderte
Dateien.

Das Projekt sichert den Zustand jedes Plug-ins, sodass Presets und Änderungen
zurückkommen, wenn du das Projekt lädst.

## Drum-Machine-Plug-ins

Ein Drum-Machine-Plug-in, das seine Stimmen benennt (zum Beispiel
Open-MPC-Drum-Machines), stellt die Pads seiner Spur auf **Drums**: Pad 1 der
Bank A spielt die Note 36, das Drum-Rack-Layout des MPC und der meisten DAWs.
Jedes Pad zeigt die Stimme, die es spielt. Bei jedem anderen Drum-Plug-in
stell auf **Keys** **K3** auf Drums.

![Keys with the Drums layout](../../images/screens/keysdrums.png)

## Plug-in-Effekte

Öffne auf einer Effektkette (siehe
[Effektketten](mixer-and-effects.md#effektketten)) die Effektauswahl und wähle
die letzte Familie, **Plug-ins**. Ketten von Spur, Submix, Bus, Eingang, Master
und Loop nehmen Plug-ins an.

![A plug-in effect on a track chain](../../images/screens/rackplugin.png)

Drück den Drehregler auf dem Slot eines Plug-in-Effekts, um sein Fenster zu
öffnen. **PRESETS** öffnet seine Presets, wenn es welche hat. **TRANSPORT**
funktioniert wie **SHIFT** + **B3** auf Stage einer Plug-in-Spur. Die eigene
Kette eines Kit-Pads und Knob FX nehmen keine Plug-ins an.

Ein Plug-in-Effekt, der einen eigenen Bildschirm zeichnet, zeichnet stattdessen
unter den Slots (siehe
[Der eigene Bildschirm eines Plug-ins](#der-eigene-bildschirm-eines-plug-ins)).

![A plug-in effect's sheet](../../images/screens/rackpluginsheet.png)

## MIDI-FX-Plug-ins

Ein Plug-in kann eines der [MIDI FX](instrument-and-midi-tracks.md#midi-fx)
einer Spur sein. Es bekommt die Noten der Spur und gibt die Noten weiter, die
gespielt werden sollen. Es kann sie ändern, ergänzen oder eigene Noten spielen.

1. Drück auf Stage eines Kits oder einer Plug-in-, Keygroup- oder MIDI-Spur
   **B2**, bis **MIDI FX** erscheint.
2. Drück den Drehregler auf dem **+**.
3. Dreh den Drehregler zu **Plug-ins** und drück. Die Liste der MIDI FX
   öffnet sich.
4. Dreh den Drehregler zu einem Plug-in und drück, um es zu laden. **B1**
   (**CANCEL**) schließt die Liste.

![The MIDI FX list](../../images/screens/pluginsmidifx.png)

Die Liste enthält die Plug-ins in `PerfectOS/Plugins`, die sich als MIDI FX zu
erkennen geben. Beim ersten Mal öffnet Perfect'OS die Plug-ins der Karte, um
sie zu finden, was etwa 5 Sekunden dauert. Die Zeilen kommen herein, sobald sie
gefunden werden. Später öffnet es nur neue und geänderte.

**ALL PLUG-INS**, die letzte Zeile, öffnet den Ordner `Plugins`, für ein
MIDI FX, das nicht in der Liste steht. Eines, das du dort wählst, wird der
Liste mit einem Pin hinzugefügt. **ERASE** auf einer Zeile mit Pin nimmt das
Plug-in aus der Liste. Die Datei bleibt auf der Karte. **ERASE** auf einer
Zeile ohne Pin löscht das Plug-in von der Karte und fragt zuerst. Ein Plug-in,
das das Projekt nutzt, wird nicht gelöscht, und auch keines von mehreren in
einem Bundle.

CLAP- und 64-Bit-VST2-Plug-ins funktionieren als MIDI FX. VST3-, LV2- und
32-Bit-VST2-Plug-ins noch nicht. **ALL PLUG-INS** zeigt sie abgedunkelt.

![A MIDI FX plug-in's own screen under the slots](../../images/screens/stagemidifxplugin.png)

Ein Plug-in, das einen eigenen Bildschirm zeichnet, zeichnet ihn unter den
Slots. Jedes andere zeigt seine Parameter, drei auf einmal. Dreh den
Drehregler für die nächsten drei.

| Bedienung | Wirkung |
| --- | --- |
| **K1**–**K3** | Die drei Parameter auf dem Bildschirm |
| **SHIFT** + **K1**–**K3** | Die zweiten Werte des Plug-ins, wenn sein Bildschirm welche hat; sonst dieselben drei |
| Drehregler drücken | Die ganze Seite des Plug-ins. Drück **B2**, um sie zu schließen. |
| **SHIFT** + Drehregler drücken | Das Fenster: **CHANGE**, **PRESETS** (wenn das Plug-in welche hat), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** antippen | Plug-in aus oder an |
| **ERASE** antippen | Das Plug-in aus der Kette entfernen |

Auf seiner ganzen Seite gehören der Drehregler, sein Druck und **−** / **+** dem
Plug-in. Eine Seite kann auch **MUTE**- und **ERASE**-Tipper annehmen und die
Pads leuchten lassen (die Pads eines Kits behalten ihre eigenen Lichter). Die
Pads spielen weiterhin die Spur. Ein Plug-in ohne eigenen Bildschirm zeigt dort
seine Parameterseiten, und ein Druck schließt die Seite.

**TRANSPORT** legt fest, ob das Plug-in Play und Stop hört, wie **SHIFT** +
**B3** auf einer Plug-in-Spur.

- Ein Plug-in kann eigene Noten spielen, auch während Perfect'OS gestoppt ist.
  Stop beendet die Noten, die klingen; ein Plug-in, das Stop nicht folgt, kann
  danach neue starten. **BYPASS**, **REMOVE** oder die Spur stummzuschalten
  macht sie still.
- Auf einem Kit spielt ein Plug-in die Pads (siehe
  [MIDI FX auf Kits](instrument-and-midi-tracks.md#midi-fx-auf-kits)).
- Auf einer MIDI-Spur mit einem − **DELAY** können die eigenen Noten eines
  Plug-ins weniger früh hinausgehen als die des Clips.
- Ein Plug-in, das keine Noten sendet, macht die Spur still. Ein Instrument
  oder ein Audioeffekt, den du über **ALL PLUG-INS** wählst, tut das.
- Ein Plug-in, das nicht auf der Karte ist oder sich nicht öffnet, lässt die
  Noten unverändert durch. Das Projekt behält seine Einstellungen.
- Ein MIDI-FX-Plug-in läuft mit der Samplerate von Perfect'OS. Ein
  MPC-Plug-in, das seine eigene Zeit mit 44,1 kHz zählt, läuft bei 48 oder
  96 kHz zu schnell. Stell Settings > AUDIO > **Sample rate** auf 44,1 kHz.

Für Plug-in-Hersteller: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
im Sample Plugin SDK hat drei Beispiele: Octaver, Pulse und Drum Euclid, das
ein Kit spielt.

## Die Plug-ins, die Perfect'OS mitbringt

Wenn es zum ersten Mal mit einer Karte startet, legt Perfect'OS diese
kostenlosen Plug-ins in `PerfectOS/Plugins`. Du musst nichts herunterladen.

| Plug-in | Wofür es ist |
| --- | --- |
| **SLIP** (Instrument) | Ein Sample mit dem Fader scratchen. |
| **Orbit** (Instrument) | Ein Pad spielt einen ganzen Akkord: 100 Stile, Arpeggios, Strums. Keine Samples nötig. |
| **Melodee Poly** (Instrument) | Synth im Analog-Stil für Bässe und Pads, mit Presets. |
| **Melodee PD** (Instrument) | Phase-Distortion-Synth: Bässe, E-Piano, Streicher. |
| **Melodee Chip** (Instrument) | Sounds von Spielkonsolen. |
| **hdslave MoonBass** (Instrument) | Bass-Synth. |
| **hdslave TB-MPC-3-P-0** (Instrument) | Acid-Basslinie, die sich selbst schreibt, im Ordner `hdslave TB-303`. |
| **Rhythm Slicer** (Effekt) | Zerschneidet einen gehaltenen Sound oder eine Schleife in einen Rhythmus: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (Effekt) | Looper mit bis zu acht Layern, Undo und Tape-Alterung. |
| **Neural Amp Modeler** (Effekt) | Gitarrenverstärker-Captures (siehe [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (Effekte) | Saturator, Channel Strip, Bus-Kompressor und mehr (siehe [HS Effects](#hs-effects)). |

- Ein Plug-in-Ordner, den du löschst, kommt nicht zurück, und einer, den du
  schon dort abgelegt hattest, wird nicht ersetzt. Ein Update von Perfect'OS
  bringt neuere Versionen.
- Die Lizenz und das Handbuch jedes Plug-ins liegen in seinem Ordner. Sie sind
  die Arbeit ihrer Hersteller: Perfect'OS wird von ihnen weder gemacht noch
  empfohlen.

So scratchst du mit **SLIP**:

1. Lade **SLIP** auf eine Plug-in-Spur. Es ist zuerst leer.
2. Spiel ein Pad, drück den Drehregler, wähle eine WAV-Datei und drück noch
   einmal, um sie auf diesem Pad zu laden.
   Im Browser spielt jede WAV, sobald du auf ihr stehen bleibst.
3. Drück **SHIFT** + Pad 9 und dreh den Drehregler auf **Mod Wheel**: Der Fader
   behält es (**B2** würde es lösen). Ist der Fader aus, schaltet **B3** ihn ein.
   **SHIFT** + Pad 9 schließt die Seite.
4. Halte das Pad und bewege den Fader.

Perfect'OS legt außerdem **GeneralUser GS** in `PerfectOS/Samples/Instruments`,
eine SoundFont von S. Christian Collins mit den 128 General-MIDI-Instrumenten
und Drum-Kits. Öffne sie im Browser als Ordner und lade ein Preset auf eine
Keygroup-Spur.

## HS Effects

**HS Effects** sind die Studio-Effekte von HenrySkillz D.S.B (Drums. Sample.
Bass.), von Henry Skillz, unter der MIT License. Dazu gehören HS Saturator, HS
Channel Strip, HS Bus Compressor, HS Pump, HS Heat, HS Para EQ, HS Crush, HS
Bass Focus und HS Tube Strip.

Beim Start kopiert Perfect'OS `HS Effects.clap` nach `PerfectOS/Plugins` auf der
Karte, wenn es dort noch nicht liegt oder wenn die Kopie dort nicht dieselbe
Größe hat (eine ältere). Du findest die Effekte bei den anderen Plug-in-Effekten:
auf einer Effektkette in der Familie **Plug-ins** der Effektauswahl.

Perfect'OS wird von Henry Skillz weder gemacht noch empfohlen. Woher HS Effects
stammt, steht in `THIRD_PARTY.md` im Quellcode.

## Der eigene Bildschirm eines Plug-ins

Manche Plug-ins zeichnen auf dem MPC Sample eine eigene Seite. Perfect'OS behält
**B1**–**B3** und zeichnet nichts über die Regler des Plug-ins: Das Plug-in
zeigt, wo ein Regler steht, bis er seinen Wert erreicht. **K1**–**K3** drehen
die drei Parameter, die es nennt. Bei Knob FX an bleiben **K1**–**K3** auf
seiner ganzen Seite die des Plug-ins und gehören wieder Knob FX, sobald du sie
verlässt.

- **Auf einer Plug-in-Spur**: Auf Stage geht **B1** durch **PANEL** (seine
  Seite), **PRESETS**, **EDIT** (die Seiten von Perfect'OS für seine
  Parameter). **PANEL** kommt zuerst: Die Spur öffnet auf der eigenen Seite des
  Plug-ins, Presets und alles, wenn du das Plug-in wählst und wenn du zur Spur
  zurückkehrst. Auf seiner Seite gehören der Drehregler, sein Druck und
  **−** / **+** dem Plug-in. Eine Seite mit einer eigenen Liste (eine
  Effektkette im Plug-in) kann auch **MUTE**- und **ERASE**-Tipper annehmen:
  **MUTE** schaltet den markierten Eintrag aus oder an, **ERASE** entfernt ihn,
  und **ERASE** leuchtet, solange es kann. Zusammen mit Pads gehalten schaltet
  **MUTE** weiterhin Spuren stumm. Ein Plug-in kann auch selbst die Pads
  leuchten lassen, zum Beispiel um zu zeigen, welche Pads ein Sample halten;
  die eigenen Pad-Funktionen von Perfect'OS (**MUTE** gehalten, Pad FX, die
  **SHIFT**-Pads) leuchten weiterhin wie gewohnt.

![PANEL: a plug-in's own page](../../images/screens/stagepluginpanel.png)

- **Als Effekt**: Auf einer Kette zeichnet das Plug-in alles unter den Slots,
  ohne Karten. Ein Druck öffnet seine ganze Seite; **B3** oder **SHIFT** +
  Druck geht zurück. **SHIFT** + **B3** (**OPTIONS**) öffnet das Fenster des
  Slots, wie bei jedem Effekt einer Spur, eines Submix, Bus, Loops oder des
  Masters.

![A plug-in effect's own strip](../../images/screens/rackpluginscreen.png)

![Push: its full page](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** aus: die eigenen Seiten von
  Perfect'OS für jedes Plug-in.

Für Plug-in-Hersteller: [Plug-in-Bildschirme](../../PLUGIN_SCREENS.md).

### Ein Bildschirm, getrennt vom Plug-in installiert

Ein Companion-Bildschirm gibt einem VST2-Plug-in eine eigene Seite, ohne das
Plug-in zu ändern. Installiere die Zip des Bildschirms wie die eines Plug-ins:
auf **Plug-ins** unter **http://perfectos.local** oder kopiert nach
`PerfectOS/Plugins/`. Perfect'OS legt den Ordner des Bildschirms in
`PerfectOS/Plugin Screens/` auf der Karte ab. Eine Zip mit Plug-in und
Bildschirm installiert beide. Du kannst die Ordner auch selbst dorthin kopieren.

- Er erscheint auf **PANEL** wie der eigene Bildschirm eines Plug-ins, wenn das
  Plug-in keinen eigenen hat.
- Perfect'OS prüft, ob der Bildschirm für dieses Plug-in ist und ob jeder
  Parameter, den er nutzt, dort liegt, wo er ihn erwartet. Wenn einer nicht
  stimmt, zeigt Perfect'OS seine eigenen Seiten und nennt den Grund in
  `PerfectOS/Plugin Screens/problems.txt`.
- Ein Bildschirm, der nicht mehr funktioniert, wird geschlossen: Die Seiten von
  Perfect'OS kommen mit einer Meldung zurück, und das Plug-in spielt weiter.
- Lösche den Ordner des Bildschirms, um zu den Seiten von Perfect'OS
  zurückzukehren. Projekte brauchen den Bildschirm nie.

Für Hersteller von Bildschirmen: [Companion-Bildschirme](../../PLUGIN_COMPANIONS.md).

## Neural Amp Modeler

Der eigene Amp-Simulator von Perfect'OS ist der Effekt **Amp sim** in der
Familie Dirt. Für Amp- und Pedal-Captures kommt das Plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
mit Perfect'OS. Es spielt `.nam`-Dateien mit einer Cab-IR und kommt ohne
Captures. Leg die Dateien, die es spielt, in
`PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: `.nam`-Captures, wenn du magst in Ordnern.
- `IRs`: Cab-Impulsantworten (`.wav`).

Perfect'OS legt beide Ordner an, wenn sich das Plug-in zum ersten Mal öffnet.
Später hinzugefügte Dateien erscheinen beim nächsten Öffnen.

Lade es als Plug-in-Effekt auf eine Spurkette. Seine erste Reihe ist **Model**,
**Cab** und **Output**; dreh **K1** oder **K2**, um eine Datei zu wählen. Die
zweite Reihe ist **Bass**, **Middle** und **Treble**. **Slim** legt die Größe
fest, in der ein A2-Capture spielt: 0 (lite) läuft in etwa einem Sechstel eines
Blocks auf dem MPC, voll kostet etwa das Vierfache. Perfect'OS lässt es, wie du
es eingestellt hast. Eine Cab-IR, die länger als 8192 Samples ist, wird dort
abgeschnitten.

Das TONE3000-Plug-in spielt seine Amp-Captures in der Größe, die sein Preset
oder das gesicherte Projekt vorgibt, lite oder voll. Voll braucht etwa das
Dreifache an Prozessorleistung von lite und kann knistern. TONE3000 liest seine
Presets aus `.config/TONE3000/Presets` in `PerfectOS/Plugin Data`.

## Plugin Data

Plug-ins sichern ihre Einstellungen und Presets in `PerfectOS/Plugin Data` auf
der Karte, angelegt wie ein Linux-Home-Ordner. Die meisten nutzen dort einen
versteckten Ordner `.config`. Auf einem Mac drück im Finder Cmd-Shift-., um ihn
zu zeigen.

## Latenz und Samplerate

Perfect'OS gleicht die Latenz von Plug-ins aus: Spuren, Busse und sequenzierter
MIDI-Ausgang werden verzögert, um sich am langsamsten Pfad auszurichten. MIDI,
das du spielst, geht sofort hinaus. Die Seite **AUDIO** der Settings zeigt den
Ausgleich (**PDC**). Open-MPC-Plug-ins laufen mit 44,1 kHz. Bei 48 oder 96 kHz
wandelt Perfect'OS ihr Audio um, sodass sie bei jeder Rate richtig gestimmt
spielen. Als MIDI FX laufen sie mit der eigenen Rate von Perfect'OS (siehe
[MIDI-FX-Plug-ins](#midi-fx-plug-ins)).

---

Previous: [Kits und Sampling](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md)
