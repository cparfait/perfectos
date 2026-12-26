# Plug-ins

Previous: [Kits und Sampling](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Instrument- und MIDI-Spuren](instrument-and-midi-tracks.md)

Perfect'OS hostet Plug-ins im Format VST3, LV2, CLAP und VST2, Instrumente und
Effekte. CLAP- und 64-Bit-VST2-Plug-ins können auch [MIDI FX](#midi-fx-plug-ins)
sein. Perfect'OS spielt auch [Schwung-Module](#schwung-module), Synths und
Effekte für den Ableton Move.

## Was läuft

Leg Plug-ins in `PerfectOS/Plugins` auf der Karte (der Ordner `Plugins` im
Ordner `PerfectOS` auf der obersten Ebene), in beliebigen Unterordnern.
Frühere Versionen lasen einen Ordner `Plugins` auf der obersten Ebene der
Karte: Verschiebe seinen Inhalt nach `PerfectOS/Plugins`. Projekte, die mit
einer früheren Version gesichert wurden, finden ihre Plug-ins dort.

Die Plug-in-Auswahl öffnet sich auf `PerfectOS/Plugins` (der Kopf zeigt
**PLUGINS**) und danach auf dem Ordner und der Zeile, auf denen du sie
verlassen hast. Instrumente und Effekte merken sich jeweils ihren eigenen Ordner,
und die MIDI-FX-Liste hat ihre eigene Liste. Nach einem Neustart beginnt die
Auswahl wieder oben. Drück **B1** (**BACK**), um einen Ordner nach oben zu gehen,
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

### Mehr Plug-ins holen

Perfect'OS lädt Plug-ins aus der Liste von Ellic Studio herunter: die
Melodee-Synths, MPC Plaits, Neural Amp Modeler und die Effekte von GreasyCratez
mit ihren Panels. Die Liste ist signiert, und Perfect'OS prüft die Signatur und
jeden Download, bevor es etwas installiert.

Dafür braucht es eine Karte im MPC und das Internet, entweder über den Computer
(siehe [Das Internet deines Computers teilen](#das-internet-deines-computers-teilen)),
über [einen USB-Ethernet-Adapter](projects-and-files.md#ein-usb-ethernet-adapter)
oder über [ein iPhone](projects-and-files.md#das-internet-eines-iphones).

**Am MPC** öffne die Plug-in-Auswahl für einen Instrument- oder Effekt-Slot. Die
Hauptliste endet mit **Get more**. Drück den Drehregler darauf: Der MPC listet
die Plug-ins für diesen Slot. Die Effekte von GreasyCratez liegen im Ordner
**GreasyCratez**.

![Get more, with a download in progress](../../images/screens/getmore.png)

- Dreh den Drehregler, um durch die Liste zu gehen. Drück ihn, um über das
  Plug-in zu lesen; drück noch einmal, um zurückzugehen.
- **B3** (**INSTALL**) installiert das Plug-in, während der Song spielt. Seine
  Zeile zeigt, wie weit er ist.
- Ist das Plug-in installiert, heißt **B3** **LOAD**: Es lädt das Plug-in in den
  Slot, für den du die Auswahl geöffnet hast.
- **B3** heißt **UPDATE**, wenn es eine andere Version gibt. Dateien, die du in
  den Ordner des Plug-ins gelegt hast, bleiben.
- **B2** (**REMOVE**) entfernt das Plug-in von der Karte, nachdem du bestätigt
  hast. Die Frage sagt, ob hinzugefügte Dateien bleiben oder mitgehen. Bei einem
  Plug-in, das du selbst auf die Karte kopiert hast, gehen sie mit. Sagt die
  Frage, dass sie bleiben, und ändert sich die Karte vor deiner Bestätigung, sodass
  sie gehen würden, wird nichts entfernt: Der MPC sagt **Card changed** oder
  **Not removed**. Drück **B2** noch einmal.
- **B1** (**BACK**) geht zurück.

**Im Browser** öffne **http://perfectos.local** und klick auf **Mehr Plug-ins** (Get more), dann
auf **Ellic Studio**. Such oder klick auf **Instruments**, **Effects**,
**GreasyCratez**, **Installed** oder **Updates**, um die Liste einzugrenzen.
**Install**, **Update** und **Remove** tun dasselbe wie am MPC, und **Update
all** installiert die Updates, außer bei Plug-ins, die du selbst auf die Karte
kopiert hast: Klick bei jedem davon auf **Update**. Lade das Plug-in am MPC aus
der Plug-in-Auswahl.

Sagt eine Zeile **Its panel is missing**, funktioniert der Effekt ohne eigenes
Display. Klick auf **Install again**, um das Panel herunterzuladen; am MPC drück
den Drehregler auf dem Plug-in und dann **B3** (**INSTALL AGAIN**).

**Update eines benutzten Plug-ins.** Einen Moment nach dem Update öffnet
Perfect'OS das Plug-in neu, mit seinen Einstellungen, und der Kopf zeigt seinen
Namen und **RELOADED**. Während es sich öffnet, ist eine Spur, die es spielt,
stumm, und ein Effekt lässt den Ton unverändert durch.

**Ein entferntes, benutztes Plug-in.** Das offene Projekt spielt das Plug-in
weiter, bis es neu geöffnet werden muss, zum Beispiel wenn du das Projekt neu
lädst. Dann bleibt sein Slot und zeigt **NOT INSTALLED**: Ein Instrument ist
stumm, ein Effekt lässt den Ton unverändert durch. Das Projekt behält die
Einstellungen des Plug-ins. Installiere das Plug-in neu und lade das Projekt neu,
um es wiederzubekommen.

Ohne Internet ist die Liste die, die der MPC zuletzt gelesen hat, und sie sagt,
wie alt sie ist.

## Plug-in-Instrumente

1. Wähle mit **PAD BANK** + Pad eine leere Spur. Stage zeigt die Spurtypen.
   Ein neues Projekt öffnet sich auf Spur 1 mit den Spurtypen.
2. Dreh den Drehregler auf **Plugin** und drück ihn. Die Plug-in-Auswahl
   öffnet sich.
3. Dreh den Drehregler zu einem Plug-in und drück, um es zu laden.

![The plug-in picker](../../images/screens/plugins.png)

Die Auswahl versieht jedes Plug-in mit seinem Format (VST3, LV2, CLAP, VST2,
ARMV7,
SCHWUNG) und zeigt eine Tastatur bei Instrumenten oder Schieberegler bei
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

Eine Schleife, ein Echo oder ein Hall in einem Plug-in-Effekt klingt nach, wenn
der Song stoppt. Drück noch einmal **STOP**, um es zu beenden.

![A plug-in effect's sheet](../../images/screens/rackpluginsheet.png)

### Sidechain

Ein Plug-in-Effekt mit Sidechain-Eingang kann dort eine andere Spur oder einen
Bus hören, zum Beispiel ein dynamischer EQ auf Spur 3, der dem Kick auf Spur 1
folgt.

1. Öffne die Parameter des Plug-in-Effekts.
2. Dreh das Rad über die letzte Zeile hinaus auf die Seite **SIDECHAIN**.
3. Dreh **K1**, **KEY**: **Off**, eine Spur 1-16 oder ein Bus A-D.

Der Key wird wie bei einem Kompressor mit Key gehört: eine Spur so, wie sie ihre
Kette und ihren Pegel verlässt, ein Bus nach seiner Kette. Steht **KEY** auf
**Off**, ist der Sidechain-Eingang stumm.

| Format | Sidechain-Eingang |
| --- | --- |
| CLAP | Sein zweiter Audioeingang |
| VST2-Effekt mit vier Eingängen, auch 32-Bit | Eingänge 3 und 4 |
| VST3, LV2 | Noch keiner |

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
Plug-in. Auf der ganzen Seite eines Schwung-Moduls gehört auch **SHIFT** +
Drehregler drücken dem Modul: Öffne das Fenster von der MIDI-FX-Seite aus. Eine
Seite kann auch **MUTE**- und **ERASE**-Tipper annehmen und die Pads leuchten
lassen (die Pads eines Kits behalten ihre eigenen Lichter). Die Pads spielen
weiterhin die Spur. Ein Plug-in ohne eigenen Bildschirm zeigt dort seine
Parameterseiten, und ein Druck schließt die Seite.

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
  Druck geht zurück (auf der Seite eines Schwung-Moduls nur **B3**).
  **SHIFT** + **B3** (**OPTIONS**) öffnet das Fenster des
  Slots, wie bei jedem Effekt einer Spur, eines Submix, Bus, Loops oder des
  Masters.

![A plug-in effect's own strip](../../images/screens/rackpluginscreen.png)

![Push: its full page](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** aus: die eigenen Seiten von
  Perfect'OS für jedes Plug-in.

Die Seite eines Schwung-Moduls (ihre Menüs, Listen und bis zu acht Regler)
funktioniert mit den Bedienelementen des MPC, auf **PANEL**, auf der ganzen Seite
eines Effekts und auf der eines MIDI FX:

| Element | Aktion |
| --- | --- |
| Drehregler | Die nächste Seite; in einem Menü oder einer Liste die nächste Zeile |
| Drehregler drücken | Öffnet, was darunter ist: ein Menü, eine Liste, die Abschnitte der Seite |
| **B1** | **BACK**, solange ein Menü, eine Liste oder die Abschnitte offen sind: eine Ebene höher. Ganz oben behält **B1** seine eigene Aufgabe. |
| **K1**–**K3** | Drei der Regler der Seite. Die Karten unter der Seite nennen sie; die Punkte zeigen, welche drei: 1–3, 4–6, 7–8. Ein Poti holt einen Wert ab, bevor es ihn dreht. In einer Liste scrollt ein Poti. Bei einer Datei öffnet ein Poti die Dateien seines Ordners, und die, auf der er steht, wird eine Sekunde nach dem Stillstand des Potis geladen. |
| **−** / **+** | Die drei davor oder danach, auf einer Seite oder auf einer durch den Druck geöffneten gezeichneten Seite; hinter der letzten die nächste Seite (vor der ersten die Seite davor). In einem Menü oder einer Liste eine Zeile. |
| **SHIFT** + Drehregler, drücken, **K1**–**K3** | Die eigenen **SHIFT**-Aufgaben des Moduls |

Verlangt die Seite einen Namen, etwa eine Suche oder einen Preset-Namen, öffnet
sich der Benennbildschirm von Perfect'OS: **OK** gibt den Namen an die Seite,
**CANCEL** lässt ihn, wie er war. Ein Text, den der Benennbildschirm nicht ganz
fassen kann (ein Buchstabe mit Akzent oder mehr als 31 Zeichen), öffnet
stattdessen die eigene Tastatur des Moduls, damit nie etwas abgeschnitten wird.
Beim Speichern in My Presets wird weiterhin die eigene Tastatur des Moduls
benutzt: Der Drehregler wählt einen Buchstaben, Drücken tippt ihn, **B1** bricht
ab.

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

## Schwung-Module

[Schwung](https://github.com/charlesvestal/schwung) ist ein Modulsystem für den
Ableton Move. Seine Synths, Audioeffekte und MIDI-Effekte spielen in Perfect'OS.
Installiere sie am MPC selbst, über **Get more** in der Plug-in-Auswahl, oder auf
dem Tab **Get more** der Webseite, und wähl sie dann wie ein Plug-in.

### Ein Modul installieren

1. Verbinde den MPC per USB-C mit deinem Computer und teile das Internet des
   Computers mit dem MPC (siehe
   [Das Internet deines Computers teilen](#das-internet-deines-computers-teilen)).
2. Öffne **http://perfectos.local** und klick auf **Mehr Plug-ins** (Get more), dann auf
   **Schwung**. Der Tab listet den Katalog von Schwung.
3. Such oder klick auf **Synths**, **Audio FX**, **MIDI FX**, **Installed** oder
   **Updates**, um die Liste einzugrenzen.
4. Klick auf **Install**. Die Module, die es braucht, werden zuerst installiert.

Der MPC installiert ein Modul nach dem anderen auf die Karte, und der Tab zeigt,
wie weit er ist. Du kannst die Seite inzwischen schließen und weiterspielen:
Module installieren, aktualisieren und entfernen hält den Song nicht an. Module
werden nur installiert, solange die Karte im MPC ist, nicht während SD card
access sie dem Computer leiht.

- **Update** installiert die neuere Version eines Moduls, **Update all** jede.
  Dateien, die du in den Ordner eines Moduls gelegt hast, bleiben.
- **Remove** löscht den Ordner eines Moduls von der Karte, samt deinen Dateien,
  nachdem du bestätigt hast. Ein Modul, das ein anderes installiertes Modul
  braucht, bleibt: Entferne zuerst jenes. Ein offenes Projekt mit dem Modul
  spielt es weiter, bis du das Projekt schließt. Wieder geöffnet, behält das
  Projekt den Slot des Moduls, stumm, mit **NOT INSTALLED**: Installiere das
  Modul neu und öffne das Projekt neu, um es mit seinen Einstellungen
  wiederzubekommen.
- **Check again** liest den Katalog neu. Ohne Internet zeigt der Tab den Katalog,
  wie der MPC ihn zuletzt gelesen hat, und wie alt er ist.

Module brauchen das Internet, um gefunden und installiert zu werden, nicht zum
Spielen. Ein Modul, das selbst das Internet nutzt, wie Radio Garden, braucht das
Internet des Computers, während es spielt.

**Install from a file**, unter der Liste, nimmt das Archiv eines Moduls
(`.tar.gz` oder `.tgz`), das du am Computer heruntergeladen hast: Zieh es auf die
Seite oder klick, um es zu wählen. Der MPC braucht dafür kein Internet. Die
Module, die es braucht, kommen nicht mit: Installiere auch diese.

### Vom MPC aus installieren

Der Ordner **Schwung** der Plug-in-Auswahl endet mit **Get more**, auch bevor
irgendein Modul installiert ist. Drück den Drehregler darauf: Der MPC listet die
Module von Schwung für den Slot, für den du die Auswahl geöffnet hast. Ein
Instrument einer Spur listet Synths, ein Effekt-Slot Audioeffekte, ein
MIDI-FX-Slot MIDI-Effekte. Schon installierte Module stehen auch in der Liste und
am Ende die, die in diesem Slot nicht laufen können, etwa die, die nur auf dem
Move laufen.

- Dreh den Drehregler, um durch die Liste zu gehen. Drück ihn, um über das Modul
  zu lesen: was es tut, wer es gemacht hat, seine Version und was es braucht
  (eigene Dateien von dir, ein eigenes Python und seine Größe, ein anderes Modul,
  das es zuerst installiert). Dreh den Drehregler, um mehr zu lesen; drück noch
  einmal, um zurückzugehen.
- **B3** (**INSTALL**) installiert das Modul. Seine Zeile zeigt, wie weit es ist
  (**Downloading 1.3 of 3.4 MB**, dann **Installing**). Der Song spielt weiter.
  Installiere inzwischen andere: Sie warten, bis sie dran sind (**Queued**). Du
  kannst auch die Liste verlassen; der Kopf sagt **Installing**, bis es fertig
  ist.
- Ist ein Modul installiert, sagt dieselbe Taste **LOAD**: Sie lädt das Modul in
  den Slot, für den du die Auswahl geöffnet hast. Von selbst lädt nichts.
- **B3** sagt **UPDATE** bei einem Modul, das eine neuere Version hat.
- **B2** (**REMOVE**) entfernt ein installiertes Modul von der Karte, nachdem du
  bestätigt hast. Ein Modul, das ein anderes installiertes Modul braucht, bleibt:
  Der MPC sagt welches, und du entfernst zuerst jenes. Ein Projekt, das das Modul
  spielt, macht weiter wie nach dem Entfernen auf der Webseite.
- **B1** (**BACK**) geht zurück zur Auswahl.

Ein Modul, das nur auf dem Move läuft oder nicht auf dem MPC, ist ausgegraut und
sagt beim Öffnen warum. Es hat keine Installationstaste.

Ohne Internet ist die Liste der Katalog, wie der MPC ihn zuletzt gelesen hat, und
sie sagt, wie alt er ist. **INSTALL** sagt dann, wie der MPC online geht: mit
eingestecktem USB-Kabel und deinem Computer, der sein Internet teilt (unten).
**TRY AGAIN** fragt erneut. Wurde noch kein Katalog gelesen, zeigt die Liste
dieselben Schritte.

Ohne Karte sagt **Get more** **Needs a card**: Module liegen auf der Karte.

### Das Internet deines Computers teilen

Der MPC hat kein WLAN: Er geht über den Computer online, mit dem er per USB-C
verbunden ist. Schalte die Freigabe einmal ein. Der Tab **Get more** zeigt diese
Schritte, wenn der MPC kein Internet hat.

Teile nur mit dem USB-Netzwerk des MPC: nicht zusätzlich mit dem WLAN und nicht
als Brücke. Jedes Gerät in dem Netzwerk, mit dem du teilst, könnte den MPC
erreichen.

**macOS**

1. Öffne **System Settings**, dann **General**, dann **Sharing**.
2. Klick auf das **i** neben **Internet Sharing**.
3. Wähl unter **Share your connection from**, wie dein Mac online ist, etwa
   Wi-Fi.
4. Schalte unter **To devices using** nur das USB-Netzwerk ein, das beim
   Einstecken des MPC erschienen ist.
5. Klick auf **Done** und schalte dann **Internet Sharing** ein.

**Windows**

1. Drück Windows+R, tipp `ncpa.cpl` und drück Enter.
2. Klick mit rechts auf die Verbindung, mit der dein Computer online ist, etwa
   Wi-Fi, und wähl **Properties**.
3. Hake auf dem Tab **Sharing** **Allow other network users to connect through
   this computer's Internet connection** an. Nutze nicht **Bridge
   Connections**.
4. Fragt es nach einer **Home networking connection**, wähl das USB-Netzwerk, das
   beim Einstecken des MPC erschienen ist. Klick auf **OK**.

**Linux**

1. Öffne deine Netzwerkeinstellungen und finde die kabelgebundene Verbindung, die
   beim Einstecken des MPC erschienen ist (`nm-connection-editor` zeigt sie auf
   den meisten Desktops).
2. Stell in ihren **IPv4**-Einstellungen die Methode auf **Shared to other
   computers** und sichere.
3. Schalte die Verbindung aus und wieder ein oder zieh das Kabel ab und steck es
   wieder ein.

Der MPC findet das Internet innerhalb etwa einer Minute. **Try again** auf dem
Tab fragt sofort.

- Die Adresse deines Computers am Kabel ändert sich, wenn die Freigabe beginnt
  oder endet. **http://perfectos.local** öffnet sich in beiden Fällen, bis zu
  etwa eine Minute nach der Änderung. Während ein Mac teilt, öffnet sich
  **http://192.168.155.1** nicht.
- Ein Mac kann ohne Adresse am Kabel bleiben, wenn du die Freigabe ausschaltest.
  Perfect'OS schaltet dann das USB-Netzwerk des MPC einmal aus und wieder ein,
  innerhalb etwa einer halben Minute, so wie beim Abziehen des Kabels. Öffnet
  sich perfectos.local immer noch nicht, siehe
  [Fehlerbehebung](exit-and-troubleshooting.md#fehlerbehebung).
- Solange dein Computer teilt, antwortet die Webseite nur diesem Computer.
  Dateifreigabe und Screen Mirror über das Netzwerk, solange er an ist,
  antworten jedem Gerät im Netzwerk, mit dem dein Computer teilt. Ein Gerät, das
  die Adressen deines Computers kopiert, könnte die Seite trotzdem erreichen.

### Ein Modul spielen

Installierte Module stehen im Ordner **Schwung** der Plug-in-Auswahl, ganz oben
in **PLUGINS**: **Synths**, **Audio FX** und **MIDI FX**, jeweils solange eines
dieser Art installiert ist. In ihren Zeilen steht **SCHWUNG**.

- Ein Synth ist das Instrument einer Spur: Wähl ihn wie jedes
  [Plug-in-Instrument](#plug-in-instrumente).
- Ein Audioeffekt kommt in eine Effektkette: Öffne in der Effektauswahl
  **Plug-ins**, dann **Schwung** (siehe [Plug-in-Effekte](#plug-in-effekte)).
- Ein MIDI-Effekt kommt in die MIDI FX einer Spur: Die MIDI-FX-Liste enthält
  jeden installierten (siehe [MIDI-FX-Plug-ins](#midi-fx-plug-ins)). In der
  Plug-in-Auswahl ist er gedimmt, mit **MIDI FX only**.

Module zeichnen ihre eigenen Seiten, bedient mit den Elementen des MPC (siehe
[Der eigene Bildschirm eines Plug-ins](#der-eigene-bildschirm-eines-plug-ins)).
Das Projekt behält die Einstellungen jedes Moduls. Wie bei jedem Plug-in decken
Rückgängig und Motion die Regler eines Moduls nicht ab. Synths und Audioeffekte
laufen mit 44.1 kHz: Bei 48 oder 96 kHz rechnet Perfect'OS sie um, wie bei
Open-MPC-Plug-ins. MIDI-Effekte laufen mit der Rate von Perfect'OS.

Ein Modul, das dem Eingang zuhört, etwa Belt-In oder Smack-In, hört die Quelle,
die du auf Record gewählt hast (**Mic**, **Rear** oder **USB**, links oder
rechts), mit dem dort eingestellten Gain (siehe
[Kits und Sampling](kits-and-sampling.md)). Das geht nur, solange Settings >
AUDIO > **Sample rate** auf 44.1 kHz steht: Bei 48 oder 96 kHz hört es Stille.
Mit **Resample** oder einer Spur als Quelle hört es ebenfalls Stille, und die
Effekte auf dem Eingang sind nicht in dem, was es hört.

Große Synths, die für den Move gemacht sind, wie Helm, Vial und Surge XT, können
den Großteil der Leistung des MPC verbrauchen: Bricht der Ton ab, spiel weniger
Noten oder [freeze die Spur](tracks.md#eine-spur-freezen).

### Webstream

Webstream durchsucht YouTube, SoundCloud, archive.org und Freesound, stöbert in
Kisten auf Discogs und spielt, was es findet. Es braucht Python für jede Suche
und jedes Abspielen, und der MPC hat keines, deshalb bringt Webstream ein eigenes
Python mit: Wer es installiert, installiert auch dieses Python, in seinen Ordner
auf der Karte. Seine **Details** sagen, was dabei ist: etwa 26 MB mehr
herunterzuladen und etwa 41 MB auf der Karte. Ein Update von Webstream holt
dieses Python neu; Entfernen von Webstream entfernt es. Perfect'OS bereitet es
einmal vor, während der Installation, deshalb dauert die Installation etwas
länger als der Download. Die Vorbereitung braucht kurz etwa 160 MB Speicher des
MPC, neben den 300 MB, die Perfect'OS frei hält; wo das nicht da ist, stoppt die
Installation mit **Not enough memory to prepare its Python**: Versuch es noch
einmal mit weniger geladenen Modulen und Plug-ins.

Ein Webstream, das ein früheres Perfect'OS installiert hat oder das auf die Karte
kopiert wurde, hat kein Python: Es lädt, kann aber weder suchen noch spielen.
Seine Zeile sagt es: Klick auf **Install again**.

Webstream braucht das Internet des Computers (siehe
[Das Internet deines Computers teilen](#das-internet-deines-computers-teilen)),
solange es sucht und spielt: Es erreicht die Seiten, die es durchsucht, und beim
Installieren GitHub, woher sein Python kommt. Auch aus einer Datei installiert,
holt es sein Python, also teile zuerst das Internet.

Zwei seiner Quellen brauchen einen eigenen, kostenlosen Schlüssel, den du in den
Einstellungen des Moduls eingibst: Klick auf dem Tab **Get more** unter
**Schwung** bei der Zeile von Webstream auf **Details**, tipp ihn unter
**Settings** ein und klick auf **Save**. Perfect'OS speichert ihn auf der Karte,
im Ordner `secrets` von Webstream, und zeigt ihn nicht wieder; **Clear** löscht
ihn. Ein Update von Webstream behält ihn. Webstream liest ihn beim Start, ein
gespeicherter Schlüssel gilt also ab dem nächsten Laden von Webstream.

- **Crate Dig** braucht ein Discogs-Token: Ohne lehnt Discogs seine Suchen ab.
  Die eigene Hilfe von Webstream nennt es optional, auf dem MPC ist es das nicht.
  Erstelle eines auf discogs.com, angemeldet: **Settings**, **Developers**,
  **Generate new token**. Tipp es unter **Discogs Token** ein.
- **Freesound** braucht einen API-Schlüssel. Beantrage ihn, angemeldet bei
  freesound.org, auf freesound.org/apiv2/apply und tipp ihn unter **FreeSound
  API Key** ein.

YouTube, SoundCloud und archive.org brauchen keinen Schlüssel.

Webstream ist groß: Beim Laden werden seine Programme (ffmpeg, sein Python und
die anderen) in den Speicher des MPC kopiert, etwa 390 MB. Zeigt es **Not enough
memory for it**, siehe
[Wenn ein Modul nicht lädt](#wenn-ein-modul-nicht-lädt).

### Wo Module ihre Dateien speichern

Module und alles, was sie sichern, liegen auf der Karte in `PerfectOS/Schwung`,
nie im internen Speicher des MPC. Ohne Karte wird nichts installiert.

| Ordner | Inhalt |
| --- | --- |
| `PerfectOS/Schwung/modules/` | Die Module, je ein Ordner, in `sound_generators`, `audio_fx` und `midi_fx` |
| `PerfectOS/Schwung/presets/` | Was du in **My Presets** eines Moduls sicherst, ein Ordner je Modul |
| `PerfectOS/Schwung/UserData/` | Was Module auf dem Move neben Schwung ablegen, etwa `UserLibrary` |
| `PerfectOS/Schwung/` | Einstellungen und Daten, die Module sichern, in `config`, `cache` und anderen Ordnern |

Ein Modul, das eigene Dateien von dir braucht (Soundbänke, ROM-Dumps, Samples),
sagt das in seiner Zeile im Tab, mit dem Ordner, in den sie gehören: seinem
eigenen Ordner, `PerfectOS/Schwung/modules/<kind>/<module>/`. Ist es installiert,
öffnet **Open the folder in Files** diesen Ordner auf dem Tab **Dateien**. Kopiere
die Dateien dorthin, oder mit SD card access oder Dateifreigabe. Module, die die
User Library des Move lesen, finden sie in
`PerfectOS/Schwung/UserData/UserLibrary`.

### Nicht auf dem MPC

- **Move only**: Werkzeuge und Übernahme-Module übernehmen Pads, Steps und
  Display des Move. Der Tab listet sie am Ende, unter **Move only**, und
  installiert sie nicht.
- **Can't run here**: Einige Module zeigen das in ihrer Zeile, mit dem Grund,
  zum Beispiel eines, das Perfect'OS abstürzen lässt, ein Teil des Move braucht,
  den der MPC nicht hat, oder ein neueres Schwung, als Perfect'OS mitbringt. Der
  Tab installiert sie nicht. Structor, StreamRTSP und AirPlay gehören dazu.
  Der MPC hat kein Avahi, das AirPlay braucht.

### Wenn ein Modul nicht lädt

Die Auswahl zeigt ein Modul, das nicht laden kann, gedimmt, mit dem Grund. Ein
Modul, das sich nicht öffnet, zeigt auf seiner Seite **WON'T OPEN**, mit dem
Grund. Ein Slot, dessen Modul nicht mehr auf der Karte ist, zeigt
**NOT INSTALLED**, auf der FX-Seite, der MIDI-FX-Seite und der eigenen Seite des
Moduls. **WON'T OPEN** gilt für ein Modul, das da ist, sich aber nicht öffnet.

- **NOT INSTALLED**: Der Ordner des Moduls ist nicht auf der Karte, zum Beispiel
  weil er entfernt wurde oder die Karte eine andere ist. Leg ihn zurück oder
  installiere ihn neu (siehe [Ein Modul installieren](#ein-modul-installieren))
  und lade dann das Projekt neu. Der Slot behält inzwischen seine Einstellungen.

- **Not enough memory for it**: Ein Modul wird beim Laden in den Speicher des MPC
  kopiert, und Perfect'OS hält 300 MB frei. Die meisten Module sind klein; Radio
  Garden braucht etwa 133 MB, Webstream etwa 390 MB. Entferne Module oder
  Plug-ins, die das Projekt nicht braucht (ein auf zwei Spuren geladenes Modul
  wird einmal kopiert), und wähl es dann noch einmal.
- **Needs Schwung's v2 API**: Das Modul ist für ein älteres Schwung gemacht. Such
  nach einer neueren Version.
- **No dsp library**: Dem Ordner des Moduls fehlt sein Soundcode. Installiere es
  neu.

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
