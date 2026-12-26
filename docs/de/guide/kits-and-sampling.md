# Kits und Sampling

Previous: [Spuren](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-ins](plug-ins.md)

Ein Kit hat 128 Pads in 8 Bänken (A–H). Jedes Pad spielt eine Region eines
Samples oder ein gesampeltes Instrument. Ein Projekt hält so viele Samples, wie
in den Speicher passen. Ist der Speicher voll, spielt ein Sample, das länger als
2 Sekunden ist, stattdessen von der Karte. Ein kürzeres wird nicht geladen: Sein
Pad bleibt still, und auf dem Bildschirm erscheint **Memory full**.

Wie du ein Pad leerst oder die Lücke schließt, die ein leeres Pad hinterlässt,
steht unter [Löschen und Kopieren](basics.md#löschen-und-kopieren).

## Stage auf einem Kit

Drück **SAMPLE**, um Stage zu öffnen. Auf einem Kit zeigt Stage die Seiten des
Pads, das du zuletzt geschlagen hast. Schlag ein Pad, um es zu bearbeiten, oder
halte **SAMPLE** und drück ein Pad, um es zu wählen, ohne es zu spielen.

| Taste | Seiten |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-auf-kits) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Jede Spur nutzt die Tasten gleich: **B1** für die Quelle des Sounds, **B2** für
die Art, wie er spielt, **B3** für das Ziel, wohin er geht. Drück die leuchtende
Taste noch einmal, um zu ihrer nächsten Seite zu gehen. Jede Spur merkt sich
ihre letzte Seite. Drück auf Stage **SAMPLE**, um zu **TRIM** zurückzugehen.
Drück **−** / **+**, um die Bank zu wechseln.

In Basic hat ein Kit-Pad die sieben Seiten der Original-App und ihre Effekte:
**TRIM**, **TUNE** und **AMP ENV** auf **B1**, **PLAY** auf **B2** und **MIX**,
**FX**, **FILTER** und **FILT ENV** auf **B3**. Die **MIDI FX** des Kits liegen
auf **B2** nach **PLAY**. Die anderen Seiten und der Kit-Filter auf **FILTER**
gibt es in Full (siehe [Basic und Full](settings.md#basic-und-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: Start. **K2**: Ende. **K3**: Loop-Punkt.
- Nachdem du **K1**–**K3** gedreht hast, dreh den Drehregler, um diesen Punkt in
  feinen Schritten zu bewegen. Ganz hineingezoomt ist ein Schritt ein Frame. Dreh
  schnell, um weiter zu reisen.
- **SHIFT** + **K1**–**K3**: an diesem Punkt hineinzoomen.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (die Wellenform
  wächst mit). **SHIFT** + **B3**: Stems (siehe [Stems](#stems)).

Die Wellenform eines Stereo-Samples zeigt beide Seiten, links über rechts, auf
jeder Seite von Stage und auf Chop.

**LAYERS**: bis zu acht Samples auf einem Pad. Ein Pad mit einem gesampelten
Instrument hat keine Seite **LAYERS** (siehe
[Gesampelte Instrumente](#gesampelte-instrumente)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: der Layer. Die Seite zeigt vier auf einmal und scrollt. **K2** /
  **K3**: die niedrigste und die höchste Velocity, die ihn spielt.
- **SHIFT** + **K1**: wie ein Schlag Layer wählt: **Velocity** (jeder Layer im
  Bereich spielt), **Cycle** (bei jedem Schlag der nächste Layer), **Random**,
  **Cycle hold** oder **Random hold**, dann **CC 1** bis **CC 127**. Die
  Hold-Optionen wählen wie Cycle und Random, aber solange **NOTE REPEAT** das
  Pad wiederholt, spielt jede Wiederholung den Layer, den die erste gewählt hat,
  bis du loslässt.
- Bei einem **CC** wählt ein MIDI-Controller den Layer, zum Beispiel ein
  Hi-Hat-Pedal auf CC 4 (die erste **CC**-Option hinter den Hold-Optionen ist
  CC 1; dreh weiter bis **CC 4**). **K2** / **K3** (**CC LOW** / **CC HIGH**)
  legen die Controller-Werte fest, bei denen der Layer spielt, 0 bis 127. Wenn
  du zum ersten Mal einen **CC** wählst und jeder Layer noch den ganzen Bereich
  spielt, wird der Bereich der Reihe nach auf die Layer verteilt: bei vier 0–31,
  32–63, 64–95 und 96–127 (geschlossene, viertel, halb und ganz offene Hi-Hat).
  Bis sich der Controller bewegt, spielt der erste Layer. Bei **SEQ RECORD** an
  wird der Controller als **CC**-Lane auf Motion aufgenommen und spielt mit dem
  Clip zurück.
- **SHIFT** + **K2** / **K3**: Stimmung und Lautstärke des Layers.
- **SHIFT** + **B1** (**LOAD**): ein Sample auf den Layer laden. **SHIFT** +
  **B2** (**CLEAR**): den Layer entfernen.

**MIX**: **K1** Lautstärke (**LEVEL**), **K2** Lautstärke des Kits (**KIT LEVEL**), **K3** Panorama.

**AMP ENV**: **K1** Attack, **K2** Decay (Release im Modus Note On), **K3**
Velocity-Empfindlichkeit. Bei 100 % spielt ein Schlag mit Velocity 64 6 dB unter
einem vollen Schlag, und weichere Schläge noch leiser. **SHIFT** + **K2** legt
fest, ob der Decay vom Anfang oder vom Ende startet. Vom Anfang aus verklingt
ein One Shot über seinen Decay bis zur Stille; Sustain ist für den Modus Note
On. **SHIFT** + **K1** stellt den Sustain ein, **SHIFT** + **K3** das Release
(im Modus Note On den Decay).

**SENDS**: die eigenen Sends des letzten Pads. **K1** stellt den Send des Pads
zum gezeigten Bus ein, **K2** wählt den Bus A–D, **K3** den Rückweg des Bus. Die
eigenen Sends der Kit-Spur findest du im
[Mixer](mixer-and-effects.md#sends). Der Send eines Pads wird nach seinem Pad FX,
seiner Lautstärke und seinem Panorama abgegriffen und folgt der Lautstärke, dem
Panorama und dem Mute des Kits. Die Pads leuchten so hell wie ihr Send zum
gezeigten Bus; Pads, die nichts senden, bleiben dunkel. Bei Seq Record an
schreibt das Drehen am Send eines Pads eine Lane dieses Pads. Siehe
[Pad-Sends](mixer-and-effects.md#pad-sends) für ein Beispiel.

![SENDS on a kit](../../images/screens/stagekitsends.png)

**FX**: die eigenen Effekte des letzten Pads (vier Slots), gespielt vor der
Kette der Spur. **K1**–**K3** stellen den Effekt im Bild ein; halte **SHIFT**
für seine zweite Zeile. **−** / **+** gehen zum Effekt davor oder danach und zum
**+**. Drück den Drehregler auf einem Effekt, um ihn auf der Kettenseite des
Pads zu bearbeiten (jede Zeile und der eigene Bildschirm eines Plug-ins);
**SAMPLE** führt zurück zu Stage. Drück ihn auf dem **+**, um die Effektauswahl
zu öffnen: Sobald du einen Effekt hinzufügst oder **B1** (**BACK**) drückst,
kommst du zurück zu Stage. Tipp **MUTE** an, um den Effekt aus- oder
einzuschalten, und **ERASE**, um ihn zu entfernen; **SHIFT** + **ERASE** kopiert
ihn. Das sind die FX-Tasten des Mixers (siehe [FX](mixer-and-effects.md#fx)). Die
Kettenseite des Pads unter [Effektketten](mixer-and-effects.md#effektketten)
zeigt dieselbe Kette.

![FX on a kit: the pad's own chain](../../images/screens/stagekitfx.png)

**TUNE**: **K1** Halbtöne, **K2** Feinstimmung in Cent (−90 bis +90), **K3** Warp
(Off, 50–200 % oder Seq, um das Sample ans Tempo anzupassen). **SHIFT** + **K3**
legt die Anzahl der Schläge im Sample fest.

Der Tuner unter der Wellenform zeigt die Note, die ein Schlag des Pads spielt,
und wie viele Cent er von dieser Note abweicht (bernsteinfarben daneben, grün
innerhalb von 3 Cent). Drück **SHIFT** + **B1** (**TUNE**), um **K2** so
einzustellen, dass diese Note stimmt; Undo (**SHIFT** + **−**) nimmt es zurück.
Ein Sample ohne einzelne Note (ein Drum-Schlag, eine Phrase, ein Akkord) zeigt
**No note**, und **TUNE** tut nichts. Eine Keygroup-Spur mit einem Sample zeigt
den Tuner auch; ein Multisample-Instrument nicht.

Bei einem Pad, das auf einen Teil seines Samples zugeschnitten ist, liest der
Tuner nur diesen Teil und liest ihn neu, wenn du **START** oder **END**
bewegst. Zwei Pads, die verschiedene Teile eines Samples spielen, können
verschiedene Noten zeigen. 16 Levels, Akkorde und Keygroup-Spuren spielen dann
von dieser Note aus. Ein Pad, das in einer früheren Version zugeschnitten
wurde, behält dort seine alte Tonhöhe, bis du **START** oder **END** bewegst
oder **TUNE** drückst.

![TUNE: the tuner reads A, 18 cents flat](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono oder Poly, **K2** Mute-Gruppe, **K3** Start-Offset.
**SHIFT** + **K2**: Pad Link. **SHIFT** + **K3**: Loop-Crossfade. Neue Pads sind
Mono: Ein neuer Schlag stoppt den letzten des Pads, auch in 16 Levels. Stell auf
Poly, um Akkorde zu spielen. Ein Instrument, das auf ein leeres Pad geladen
wird, ist Poly. Unter der Wellenform zeigen drei Felder die Einstellungen:
**VOICES** ein Kopf für Mono, vier für Poly; **MUTE GROUP** die Pads der Bank,
die Pads der Gruppe hell und dieses Pad weiß; **OFFSET** ein Lineal eines
Sechzehntels mit dem markierten Start-Offset.

**COLOUR**: die Pads der Bank, jedes in seiner Farbe; das zuletzt geschlagene
Pad hat einen Ring. **K1** oder der Drehregler ändert die Farbe dieses Pads:
**Track** (die Farbe der Spur), eine von 16 Farben oder **Kit** (die Farbe, mit
der das Pad aus einem MPC-Kit kam; dreh ans Ende der Liste zurück, um sie
zurückzubekommen). Schlag ein anderes Pad, um es zu färben. Die Pads leuchten auf
jeder Kit-Seite in ihren Farben.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: Das Kit folgt dem Tempo des Projekts. **K1** an oder aus, **K2** der
Modus (Beats, Tones oder Tape), **K3** wie die Tonhöhe folgt. Nur die Schleifen
des Kits folgen, Samples mit gleichmäßigem Beat; Drum-Schläge, auch lange wie
ein Becken, behalten ihre Geschwindigkeit. Um ein Pad ohne gleichmäßigen Beat
anzupassen, stell sein Warp ein. Das Licht auf **B2** leuchtet, solange das Kit
folgt.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: Das gewählte Pad spielt als Grain-Wolke. Jedes Pad hat eigene
Cloud-Einstellungen. **K1** Position, **K2** Grain-Größe, **K3** Dichte.
**SHIFT** + **K1** Scan, **SHIFT** + **K2** Spread, **SHIFT** + **K3** Cloud an
oder aus. Das Licht auf **B2** leuchtet, solange das Pad als Wolke spielt.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: bis zu vier Effekte, die die Schläge des Kits beim Spielen ändern
oder neue hinzufügen. Sie gehören dem ganzen Kit, nicht dem letzten Pad (siehe
[MIDI FX auf Kits](instrument-and-midi-tracks.md#midi-fx-auf-kits)).

**FILTER**: der Filter des Pads. **K1** Cutoff, **K2** Resonanz, **K3** Typ (Off,
Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Halte **SHIFT** für den
Kit-Filter, einen Filter nach jedem Pad des Kits: **SHIFT** + **K1** Cutoff,
**SHIFT** + **K2** Resonanz, **SHIFT** + **K3** Typ (LPF2, BPF2, HPF2). Der Kopf
zeigt **KIT**, solange du **SHIFT** hältst. Das Band unter der Wellenform
zeichnet beide Filter: den, den die Regler einstellen, als durchgezogene Linie,
den anderen gestrichelt. Der Kit-Filter ist in Full.

![FILTER: the pad's filter, the kit filter dashed](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** Attack, **K2** Decay (Release im Modus Note On), **K3** Tiefe.
**SHIFT** + **K1** Sustain, **SHIFT** + **K2** Decay vom Anfang oder vom Ende,
**SHIFT** + **K3** das Release (im Modus Note On der Decay).

## Die Seite Pads

Halte **SAMPLE** auf einem Kit, um **Pads** zu sehen: die Bank im Bild, jedes Pad
mit seiner eigenen Wellenform. Solange du es hältst, drück ein Pad, um es zu
wählen, ohne es zu spielen, und dreh **K1** Tonhöhe, **K2** Lautstärke, **K3**
Panorama des letzten Pads. Halte **SHIFT**, um die Tonart des Projekts im Kopf zu
sehen. **B1**–**B3** öffnen die Seiten von Stage. Auf **Step Edit** und **Roll**
bleibt der Editor im Bild, und der Kopf nennt das gehaltene Pad.

![Pads](../../images/screens/pads.png)

## Samples laden

Drück auf einem Kit **SAMPLE SELECT**, um den Sample-Browser zu öffnen. Drück es
noch einmal, um ihn zu schließen. Der Kopf zeigt das Pad, auf das eine Datei
geladen wird (→ A09), das zuletzt geschlagene.

Der Browser öffnet sich beim ersten Mal ganz oben auf der Karte. Danach öffnet er
sich dort, wo du ihn gelassen hast. Kits, Keygroups, Audiospuren und der Rest
behalten jeweils ihren eigenen Ordner.

![The sample browser](../../images/screens/samples.png)

| Bedienung | Wirkung |
| --- | --- |
| Drehregler, **−** / **+** | Durch die Liste gehen. |
| **K1** (**JUMP**) | Durch die Liste springen. |
| **K2** (**END**) | Auf einem Sample: die Trim-Ansicht öffnen (siehe unten). |
| Drehregler drücken | Einen Ordner öffnen oder die Datei auf das zuletzt geschlagene Pad laden. Das Pad behält seine Einstellungen. |
| **B1** | Aus einem Ordner zurückgehen. Ganz oben schließt **CANCEL** den Browser. |
| **B2** | **PREVIEW**: jede Datei spielen, wenn du dorthin gehst, wie **B2** auf Chop. Perfect'OS behält diese Einstellung, wenn du neu startest. |
| **B3** | Zwischen der Karte (**CARD**) und den Werks-Samples des MPC (**INTERNAL**) umschalten. Die Taste nennt das andere Laufwerk. Jedes Laufwerk behält seinen Ordner und seine Zeile. Das interne Laufwerk ist schreibgeschützt. |
| Fader | Die Vorschaulautstärke. Sie ändert auch die Datei, die gerade spielt. Perfect'OS behält die Lautstärke, wenn du neu startest. |
| **SHIFT** + **B3** | **STAR**: die Datei unter dem Cursor mit einem Stern markieren oder den Stern wegnehmen. Das Licht der Taste zeigt, ob sie einen Stern hat. |
| **SHIFT** + Pad 1-15 | Die Datei auf das nächste leere Pad laden. Solange **SHIFT** gehalten wird, pulsiert dieses Pad (**SHIFT** + Pad 16 öffnet weiterhin Project). |
| **ERASE** | Die Datei oder den Ordner unter dem Cursor von der Karte löschen. Perfect'OS fragt zuerst: **B3 DELETE**, **B1 CANCEL**. In **STARRED** oder **RECENT**: die Datei aus dieser Liste nehmen. Die Datei bleibt auf der Karte. |

### Ein Sample vor dem Laden zuschneiden

Die Trim-Ansicht legt Start und Ende des Samples unter dem Cursor fest, bevor es
auf ein Pad geht. Dreh **K2** (**END**) auf einem Sample, um sie über der Liste
zu öffnen. Dort ist **K1** **START** und **K2** **END**, wie auf Trim, und **K3**
springt zu einer anderen Datei. Sie zeigt das ganze Sample und darunter eine
nähere Ansicht um den Punkt, den du zuletzt gedreht hast. Die Datei auf der
Karte wird nicht geändert: Das Pad bekommt Start und Ende.

![Trimming in the browser](../../images/screens/samples-trim.png)

1. Geh zu einem Sample und dreh **K2** (**END**). Dann bewegt **K1**
   (**START**) den Start.
2. Dreh den Drehregler, um diesen Punkt in feineren Schritten zu bewegen.
3. Drück den Drehregler, um das Sample mit gesetztem Start und Ende auf das
   zuletzt geschlagene Pad zu laden. **SHIFT** + Pad 1-15 lädt es auf das
   nächste leere Pad.

Bei **PREVIEW** an spielt der Teil, den du behältst, jedes Mal einmal, wenn du
aufhörst, **START** zu bewegen. Jedes Mal, wenn du aufhörst, **END** zu bewegen,
spielt seine letzte Sekunde.

Solange die Trim-Ansicht offen ist, spielt ein Pad den Teil, den du behältst,
nicht seinen eigenen Sound, und wird zum Pad, auf das der Druck auf den
Drehregler lädt. Wird sie über **LOAD** von Layers geöffnet, geht das Sample auf
den aktuellen Layer dieses Pads. Bei **SEQ RECORD**, 16 Levels, Note Repeat oder
Arp an spielen die Pads wie immer.

| Bedienung | Wirkung |
| --- | --- |
| **K1** / **K2** | Start und Ende. In der Liste öffnet **K2** die Trim-Ansicht. |
| **SHIFT** + **K1** / **K2** | Am Start oder am Ende hineinzoomen, wie auf Trim. Beide öffnen die Trim-Ansicht. |
| **K3** (**JUMP**) | Zu einer anderen Datei gehen. Die Trim-Ansicht schließt sich. |
| Drehregler | Den zuletzt gedrehten Punkt in feineren Schritten bewegen. |
| Drehregler drücken | Das zugeschnittene Sample auf das zuletzt geschlagene Pad laden. |
| Pad | Den Teil spielen, den du behältst. Das Pad wird zu dem, auf das der Druck auf den Drehregler lädt. |
| **SHIFT** + Pad 1-15 | Das zugeschnittene Sample auf das nächste leere Pad laden. |
| **−** / **+** | Zu einer anderen Datei gehen. Die Trim-Ansicht schließt sich. |
| **B1** | Die Trim-Ansicht schließen, ohne zu laden. |
| **ERASE** | Start und Ende auf das ganze Sample zurücksetzen. **ERASE** + **K1** oder **K2**: nur diesen. |

In einem Ordner kommen zuerst MPC-Kits, dann Instrumente, dann Ordner, dann
Samples.

Die ersten beiden Zeilen von `PerfectOS/Samples` und des obersten Ordners der
Karte sind **STARRED** und **RECENT**. Jede zeigt, wie viele Dateien sie
enthält. Ein Druck öffnet eine wie einen Ordner; **B1** geht zurück.

- **STARRED**: die Dateien, die du mit einem Stern markiert hast, nach Namen. Eine
  Datei mit Stern zeigt in jedem Ordner einen Stern.
- **RECENT**: die letzten 16 Dateien, die du aus dem Browser geladen hast, die
  neueste zuerst.

Jede Zeile zeigt den Ordner, in dem ihre Datei liegt. Eine Datei, die auf der
Karte gelöscht oder verschoben wurde, wird ausgelassen. Perfect'OS führt die
beiden Listen in `PerfectOS/Starred.txt` und `PerfectOS/Recent.txt`. Ein Druck
auf eine MIDI-Datei (ein Notensymbol, **MIDI**) legt ihre Noten in den Clip der
Spur anstelle der Noten dort.

**ERASE** löscht endgültig; Undo bringt eine Datei nicht zurück.

- Ein Ordner geht mit allem, was darin ist.
- Eine MPC-3-Spurdatei (`.xty`) oder ein Programm geht mit seinem eigenen
  Datenordner, sodass eine automatisch gesampelte Keygroup ganz geht. Um eine zu
  löschen, drück **ERASE** auf ihrem Ordner in `PerfectOS/Samples/Keygroups` oder
  auf ihrer `.xty` darin.
- Eine Datei, die das offene Projekt nutzt, wird nicht gelöscht (**IN USE**).
  Nimm sie zuerst von ihrem Pad oder ihrer Spur oder öffne ein anderes Projekt.
- Nur Dateien auf der Karte lassen sich löschen, nicht die Ordner ganz oben auf
  der Karte und nichts im Ordner `PerfectOS` außerhalb von `PerfectOS/Samples`.
  Plug-ins werden in der Plug-in-Auswahl gelöscht, Projekte auf der Seite
  Project.

Leg deine Samples in `PerfectOS/Samples` auf der Karte ab oder irgendwo sonst
darauf. Perfect'OS liest WAV (16, 24 oder 32 Bit), MP3, FLAC, Ogg Vorbis und
AIFF, mit jeder Samplerate. Ein Sample darf bis zu 6 Stunden lang sein. Eines,
das länger als 10 Sekunden ist, spielt von der Karte, nicht aus dem Speicher:
ein WAV direkt aus seiner Datei, ein MP3, FLAC, Ogg oder AIFF aus einem WAV,
das Perfect'OS daraus in `PerfectOS/Cache` auf der Karte macht. Dieses WAV zu
machen dauert beim ersten Laden des Samples einen Moment; spätere Ladevorgänge
nutzen es wieder. Deine eigene Datei wird nicht geändert. Ohne Karte oder ohne
Platz darauf wird ein langes MP3, FLAC, Ogg oder AIFF ganz in den Speicher
gelesen. Zeilen von MP3, FLAC, Ogg und AIFF zeigen ihr Format rechts. Eine
Zeile mit einem Pad-Chip ist ein Sample, das dieses Kit schon spielt. Perfect'OS
schreibt Aufnahmen und Bearbeitungen auch in `PerfectOS/Samples`. Perfect'OS
legt oben auf der Karte keine Ordner an: Alles, was es schreibt, liegt in
`PerfectOS`.

Ältere Versionen hielten Samples in einem Ordner `Samples` oben auf der Karte.
Diese laden weiterhin. Um die Karte aufzuräumen, verschiebe, was darin liegt,
nach `PerfectOS/Samples`: Projekte finden ihre Samples dann am neuen Ort.

Um Samples zu verschieben, ohne die Karte herauszunehmen, verbinde den MPC per
USB-C mit einem Computer und öffne **http://perfectos.local**, während Perfect'OS
läuft. Öffne auf **Dateien** einen Ordner, dann zieh Dateien auf die Liste oder
drück **Hochladen**. Drück auf ein Sample, um es im Browser zu hören, auf den
Pfeil, um es herunterzuladen, auf den Mülleimer, um es zu löschen. **Ordner**
legt einen neuen Ordner an. **Kit-Ordner** sendet einen ganzen Ordner, und die
`.zip` eines Kits oder eine MPC-Expansion (`.xpn`) kann unterwegs entpackt
werden (siehe
[Ein Kit von der Webseite senden](projects-and-files.md#ein-kit-von-der-webseite-senden)).

## Gesampelte Instrumente

Um ein Instrument über die Tasten zu spielen, leg dafür eine
[Keygroup-Spur](instrument-and-midi-tracks.md#keygroup-spuren) an. Auf einem Kit
lädt der Browser ein Instrument auf ein Pad. Jede Zeile hat ein Tastatursymbol
und rechts ihren Typ.

| Typ | Dateien |
| --- | --- |
| SFZ | `.sfz`, angezeigt als **SFZ**. Regionen, die ein Controller wählt (`locc`, `hicc`, zum Beispiel eine Hi-Hat auf CC 4), folgen ihm beim Spielen. |
| MPC-Keygroup-Programm | `.xpm` (**XPM**) oder `.xty` von MPC 3 (**XTY**) |
| MPC-Drum-Programm | `.xpm`, `.xty` oder die `.xtd` eines MPC-3-Drum-Kits (**XTD**), mit einem Pad-Symbol: Ein Druck öffnet **LOAD KIT** (siehe [Bänke eines MPC-Kits laden](#bänke-eines-mpc-kits-laden)) |
| MPC-Expansion | `.xpn` mit einem Pfeil nach unten: installiert sich in `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), mit seinen Samples im selben Ordner |
| SoundFont | `.sf2` (**SF2**): öffnet sich als Ordner mit Presets |
| DecentSampler | `.dspreset` (**DS**): öffnet sich mit seinen Reglern, wie es sein eigener Bildschirm einstellt |

![Instruments in the browser](../../images/screens/samplesinstruments.png)

Ein Instrument wird von der Karte gestreamt. Eines aus WAV-Dateien öffnet sich
sofort: Seine Dateien werden gespielt, wie sie sind. FLAC-, Ogg-, AIFF- und
SoundFont-Samples werden beim ersten Mal in `PerfectOS/Cache` auf der Karte
dekodiert, was bei einer großen Bibliothek eine Weile dauern kann. Danach öffnet
sich das Instrument sofort.

Bis zu 256 Instrumentnoten, auf allen Spuren zusammen, werden gleichzeitig von
der Karte gelesen. Darüber nimmt eine neue Note den Platz der ältesten Note ein,
die schon losgelassen ist und ausklingt.

Auf einem Instrument-Pad zeigt die Seite **TRIM** von Stage **ZONES**: die Tasten-
und Velocity-Zonen des Instruments über einer Tastatur. Die Taste, die du
spielst, wählt die Zone. **K1** wählt eine Zone, **K2** stimmt sie, und **K3**
legt ihre Lautstärke fest, nur für dieses Pad. Wenn das Instrument etwas
verlangt, das Perfect'OS nicht spielt, wird es auf dieser Seite genannt.

Ein Instrument hat seine Velocity-Layer in seinen Zonen, also hat ein
Instrument-Pad keine Seite **LAYERS**: **B1** geht durch **ZONES**, **TUNE** und
**AMP ENV**. Ein Instrument auf ein Pad zu laden entfernt die Layer des Pads.

![ZONES on an instrument](../../images/screens/triminstrument.png)

Um ein Instrument auf einem Kit in der richtigen Tonhöhe zu spielen, nutze **16 LEVELS** mit dem Typ Scale oder Tune (siehe [16 Levels](#16-levels)). Solange 16
Levels an ist, spielt eine MIDI-Tastatur das Instrument mit dem **TUNE** des
Pads: C4 (Taste 60) spielt es so, wie das Pad es spielt. In Zones spielt die
Tastatur es in seiner wirklichen Tonhöhe, wie die Pads.

Ein Projekt, das vor den Keygroup-Spuren gesichert wurde, öffnet das
Instrument-Pad jedes Kits als eigene Keygroup-Spur, mit seinen Noten. Ein Pad
eines MPC-Drum-Programms bleibt auf seinem Kit.

## Expansions und Cover

Der Browser zeigt das Cover von MPC-Expansions und anderen Sound-Bibliotheken,
die ein Bild haben.

In `PerfectOS/Samples/Expansions` zeigt er jeweils eine Expansion: ihr Cover,
ihren Namen, ihren Hersteller und wie viele Kits (Pad-Symbol) und Keygroups
(Tastatursymbol) sie enthält. Die Punkte zeigen, wo du im Ordner bist. Dreh das
**Data**-Rad, um durch sie zu gehen, und drück **Push**, um eine zu öffnen. Eine
Expansion ohne Bild zeigt ihre Initialen. Eine `.xpn`, die noch nicht installiert
ist, zeigt ihr Cover mit einem Pfeil nach unten: **Push** installiert sie.

Jeder andere Ordner zeigt dieselbe Ansicht, wenn mindestens die Hälfte seiner
Zeilen Expansions sind (Ordner mit einer `Expansion.xml` oder `.xpn`-Dateien),
sodass auch Packs in einem eigenen Ordner, etwa `Packs`, ihre Cover zeigen. Ein
Ordner mit Samples, in dem eine Expansion steckt, bleibt eine Liste.

![The Expansions folder](../../images/screens/samplesexpansions.png)

Auf einer Keygroup-Spur kommen Expansions mit Keygroups zuerst, und in einem
Ordner kommen Keygroup-Programme vor Kits. Auf jeder anderen Spur kommen Kits
zuerst. Settings > SCREEN > **Expansions** legt die Reihenfolge der Expansions
fest: **Track type** (wie oben), **Name** oder **Maker** (der Hersteller aus der
`Expansion.xml` der Expansion, dann der Name). Track type und Maker brauchen,
dass jede Expansion einmal gelesen wurde: Beim ersten Öffnen eines Ordners wird
er nach Namen aufgelistet. Perfect'OS liest jedes Programm, um ein Kit von einer
Keygroup zu unterscheiden, also kommt es nicht darauf an, wie sich die Expansion
nennt.

In einer Expansion läuft ein Band ihres Covers über die Liste. Ordner darin
zeigen dasselbe Band.

![Inside an expansion](../../images/screens/samplesexpansion.png)

Steht der Cursor auf einer `.xpn` in einem anderen Ordner, zeigt ein Feld unter
ihrer Zeile vor dem Installieren ihr Cover, ihren Namen, ihren Hersteller,
Programme und Größe.

![An expansion before it is installed](../../images/screens/samplesxpn.png)

Das Cover erscheint auch auf **LOAD KIT**, neben den Fakten einer Keygroup auf
**ZONES** und auf den Zeilen von **STARRED** und **RECENT**, wo es den Platz des
Ordnernamens einnimmt. **Screensaver art** in den Settings kann es über den
Bildschirm hüpfen lassen (siehe [Settings](settings.md#bildschirmschoner)).

Woher ein Cover kommt:

| Was | Sein Cover |
| --- | --- |
| Eine Expansion | Das Bild, das ihre `Expansion.xml` nennt, sonst irgendein JPEG, PNG oder GIF in ihrem obersten Ordner |
| Jeder andere Ordner | Ein Bild namens `cover`, `folder` oder `artwork` (`.jpg`, `.png` oder `.gif`) |
| Ein DecentSampler-Preset | Sein Hintergrundbild; ein Ordner mit Presets nimmt das des ersten |
| Eine Datei | Das Cover ihres Ordners oder das eines Ordners darüber innerhalb von `PerfectOS/Samples` |

## Bänke

Eine Bank-Datei sichert Bänke deines Kits, mit den Einstellungen und Effekten
ihrer Pads: eine Bank mit 16 Pads, mehrere Bänke oder jede gefüllte Bank.
Bank-Dateien werden in `PerfectOS/Samples/Banks` gesichert.

### Bänke sichern

1. Öffne den Sample-Browser und drück **SHIFT** + **SAMPLE SELECT**. **SAVE BANK** öffnet sich mit der Bank im Bild gewählt.
2. Um eine Bank hinzuzufügen, dreh zu ihrer Karte und drück. Drück noch einmal,
   um sie wegzulassen.
3. Dreh zu **SAVE** und drück. Benenne die Datei und drück **B3** (**SAVE**).

| Karte | Was sie tut |
| --- | --- |
| **SAVE** | Sichert die unten gewählten Bänke in einer Datei. |
| **WHOLE KIT** | Sichert jede gefüllte Bank des Kits in einer Datei. |
| **BANK A** bis **BANK H** | Die Bänke deines Kits. Ein Druck wählt eine Bank oder lässt sie weg. Eine leere Bank lässt sich nicht wählen. |

Ein Kit mit einer gefüllten Bank geht direkt zum Namen. **B1** (**BACK**)
schließt das Fenster, ohne zu sichern.

### Bänke laden

- Eine Datei mit einer Bank: Wähle die Bank mit **PAD BANK**, dann drück den
  Drehregler auf der Bank-Datei (das Symbol mit gestapelten Layern) im Browser.
  Sie ersetzt die Bank im Bild.
- Eine Datei mit mehreren Bänken: Drück den Drehregler darauf. **LOAD KIT**
  öffnet sich, und jede Bank der Datei geht in die Bank, aus der sie gesichert
  wurde (`from A`, `from B`). Ändere die Karten wie bei einem MPC-Kit (unten),
  dann dreh zu **LOAD** und drück. **WHOLE KIT** legt jede Bank der Datei in ihre
  eigene Bank und leert die anderen Bänke deines Kits.

Eine Bank aus einer Datei ersetzt alle 16 Pads der Bank, in die sie geht.

Eine Bank-Datei nennt ihre Samples und enthält sie nicht. Ist eines nicht mehr
dort, wo es war, sucht Perfect'OS auf der Karte nach einer Datei mit demselben
Namen, wie bei einem Projekt (siehe
[Zuvor verschobene Samples](projects-and-files.md#zuvor-verschobene-samples)). Ein
Sample, das nicht mehr auf der Karte ist, bleibt stumm.

Bei einem Kit ohne Sounds öffnet sich **LOAD KIT** auf **WHOLE KIT**: Drück
noch einmal, um alles zu laden, oder wähle Bänke. Ein MPC-Kit mit einer
gefüllten Bank lädt sofort.

![Bank files in the browser](../../images/screens/banks.png)

### Bänke eines MPC-Kits laden

**LOAD KIT** legt Bänke eines MPC-Drum-Programms (`.xpm` oder `.xty`, ein
Pad-Symbol im Browser) in Bänke deines Kits. Nur die gefüllten Pads des
Programms werden geladen: Die anderen Pads und Bänke deines Kits bleiben, wie
sie sind.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Wähle die Bank C mit **PAD BANK**.
2. Drück **SAMPLE SELECT**, geh zum MPC-Kit und drück den Drehregler. **LOAD KIT** öffnet sich. **BANK C** zeigt `from A · 16 pads`: Die erste gefüllte
   Bank des Kits geht in die Bank im Bild.
3. Um die Bank B des Kits als deine Bank D hinzuzufügen, dreh zu **BANK D** und
   drück, bis dort `from B` steht.
4. Dreh zu **LOAD** und drück (oder drück **B3**, **LOAD**, von jeder Karte aus).
   **B1** (**BACK**) schließt das Fenster und lädt nichts.

Der Kopf zeigt die gefüllten Bänke des Kits und wie viele Pads jede hat. Dreh
den Drehregler, um zwischen den Karten zu wechseln; drück ihn, um eine zu
drücken.

| Karte | Was sie tut |
| --- | --- |
| **LOAD** | Legt die unten gewählten Bänke in dein Kit, als ein Undo. |
| **WHOLE KIT** | Lädt das ganze Programm als Kit der Spur, mit seinen Pad-Farben und Sends, anstelle jedes Pads, das du hast. |
| **BANK A** bis **BANK H** | Die Bänke deines Kits. Ein Druck schaltet durch die gefüllten Bänke des Programms, dann keine. |

Eine Karte in Rot ersetzt Pads, die du schon hast. **B1** (**BACK**) schließt
das Fenster, ohne zu laden.

Manche MPC-Kits verteilen die Velocity-Layer eines Sounds auf mehrere
verbundene Pads. Ein verbundenes Pad in derselben Bank wird zum **Pad Link** des
Pads auf der Seite **PLAY**. Verbundene Pads in anderen Bänken geben ihre Layer
an das erste Pad ab, mit ihrer eigenen Stimmung, Lautstärke und ihrem Panorama,
sodass alle Layer von diesem Pad spielen. Ein verbundenes Pad in einer anderen
Bank mit einem anderen Filter, einer anderen Hüllkurve oder anderen Sends wird
weggelassen.

### Die Send-Effekte eines Kits

Ein Pad kann an einen Bus (**A** bis **D**) senden oder in einen Submix spielen.
Wenn du ein solches Kit aus einem anderen Projekt oder aus einer Bank-Datei
lädst, kommen die Effekte auf diesen Bussen und Submixen mit, mit ihren
Lautstärken, ihrem EQ und Kompressor.

- Nur die Busse und Submixe, die die geladenen Pads nutzen, kommen mit.
- Hat dein Projekt schon denselben, nutzen die Pads ihn. Wenn nicht, geht er in
  einen freien Bus oder Submix, und die Sends der Pads folgen ihm. Frei heißt,
  dass er keine Effekte hat und nichts im Projekt ihn nutzt.
- Ist keiner frei, bleiben die Effekte deines Projekts, wie sie sind. Die Pads
  spielen ohne diesen Effekt, und eine Meldung sagt dir, wie viele (`2 pads dry`).
- Plug-ins auf diesen Bussen und Submixen kommen nicht mit (`Plug-ins left
  out`).

Ein **UNDO** nimmt das Kit und seine Effekte zurück.

Um ein Kit ohne sie zu laden, drück auf **LOAD KIT** **B2** (**SEND FX**): Sein
Licht geht aus. Die Pads senden dann an die eigenen Busse deines Projekts. Die
Taste ist nur da, wenn das Kit solche Effekte hat.

![LOAD KIT with SEND FX](../../images/screens/samplesloadkitfx.png)

Bank-Dateien haben die Effekte, wenn du sie mit dieser oder einer späteren
Version gesichert hast.

### Kit-Tempo

Wenn du ein Kit lädst, stellt Perfect'OS das Tempo des Projekts auf das des Kits,
damit seine Demo mit der Geschwindigkeit spielt, für die sie gemacht wurde. Der
Kopf sagt zum Beispiel **Tempo 92 BPM, as the kit**.

- Das Tempo kommt zuerst aus dem Namen des Kits: eine Zahl von 60 bis 200 darin,
  wie in „Funk 92 BPM“ oder „Boom Bap 90“. Bei mehreren zählt die letzte.
- Ohne eine nutzt Perfect'OS das Tempo, mit dem das Projekt des Kits gesichert
  wurde.
- Nichts ändert sich, wenn das Kit kein Tempo hat, wenn das Projekt schon damit
  spielt oder solange MIDI Clock in das Tempo führt (siehe
  [MIDI und Sync](midi-and-sync.md)).

Um zu deinem Tempo zurückzukehren, stell es noch einmal ein (halte **TAP TEMPO**
für die Seite Tempo oder halte **SEQ** und dreh den Drehregler).

## Chop

Drück **CHOP**, um das Sample des letzten Pads in Slices zu schneiden. Die Pads
spielen die Slices: Tipp ein Pad an, um seinen Slice zu spielen und zu wählen.
Bei Seq Record an werden die Slices, die du antippst, aufgenommen (siehe
[Slices aufnehmen](#slices-aufnehmen)). Drück **CHOP** noch einmal, um zu
**TRIM** zurückzugehen. Chop funktioniert nicht bei einem gesampelten
Instrument.

![Chop](../../images/screens/chop.png)

| Bedienung | Wirkung |
| --- | --- |
| **K1** / **K2** | Start / Ende des gewählten Slices. |
| **K3** | Chop-Typ: Threshold, Regions, Beats, Manual oder Auto. Ein Sample ohne Slices öffnet sich auf dem Typ, den du zuletzt gewählt hast. |
| **SHIFT** + **K3** | Der Wert für diesen Typ: Schwelle, Anzahl der Slices oder Teilung. Bei Auto: **SLICES**. |
| Drehregler | Den Start des gewählten Slices in feinen Schritten bewegen (sein Ende nach **K2**). |
| **SHIFT** + Drehregler | Diesen Schnitt zum nächsten oder vorigen Schlag bewegen. |
| **−** / **+** | Der Slice davor / danach. |
| **SHIFT** + **K1** / **K2** | Am Start / Ende des Slices hineinzoomen. |
| **PAD BANK** | Die nächsten 16 Slices auf den Pads (A: 1–16, B: 17–32, bis H). **SHIFT** + **PAD BANK**: die 16 davor. Im Fenster **TO PADS**: die Bank, in der die Slices beginnen. |
| **B1** (**CANCEL**) | Chop verlassen und die Slices so zurücksetzen, wie sie waren, als du es geöffnet hast, auch in der WAV-Datei des Samples. Die Pads werden nicht geändert. **UNDO** bringt die Schnitte zurück. Solange **CLEAN** trennt, bricht **B1** es ab. Um die Schnitte zu behalten, verlass mit **CHOP** oder einer anderen Seite. |
| **B2** (**PREVIEW**) | Ein- oder ausschalten, ob du einen Schnitt hörst, nachdem du ihn bewegt hast. Die LED zeigt an. Nicht bei Auto, wo **B2** **CLEAN** ist. |
| **B3** (**TO PADS**) | Drücken: die Slices sofort mit deiner letzten Wahl auf Pads legen. Halten: das Fenster **TO PADS** öffnen, um Poly, Mono, Thru oder Kit, die Bank und den Clip zu wählen. |
| **SHIFT** + **B1** (**EXTRACT**) | Den Slice als neue Datei in `PerfectOS/Samples/Edits` sichern und auf das nächste leere Pad legen. **SHIFT** + **ERASE** tut dasselbe. |
| **SHIFT** + **B2** (**SPLIT**) | Den Slice in zwei teilen. |
| **SHIFT** + **B3** (**MERGE**) | Den Slice mit dem davor verbinden. |
| **ERASE** + Pad | Einen Slice herausnehmen: Er geht in den davor über (bei Pad 1 in den danach), und die Pads danach rücken um eins nach unten. **ERASE** allein nimmt den gewählten Slice heraus. |
| **ERASE** + **CHOP** | Jeden Schnitt herausnehmen. |

Jeder Schnitt liegt auf einem Nulldurchgang, und jeder Slice blendet über 2 ms
ein und aus, damit Slices nicht knacken. Wenn ein Schnitt in Bass oder Rauschen
trotzdem knackt, stell in Settings > PADS > **Slice fade** eine längere
Ausblendung ein.

Das Pad eines Slices spielt ihn mit der Stimmung und dem Warp des zerschnittenen
Pads, so wie er spielt, sobald er auf einem Pad liegt. Eine Manual-Aufnahme
spielt das Sample mit seiner eigenen Geschwindigkeit.

Bei mehr als 16 Slices zeigen die Pads die Bank des gewählten Slices. Die
Bank-LEDs und der Kopf (**BANK B**) zeigen, welche. Einen Slice mit **−** / **+**
zu wählen bewegt die Pads in seine Bank.

### Einen Schnitt korrigieren

1. Tipp das Pad des Slices an. Er spielt einmal, und sein Start ist gewählt: die
   breitere Linie, mit **START** unten links.
2. Dreh den Drehregler, um den Start zu bewegen. Der Bildschirm zoomt auf den
   Schnitt. Wenn du aufhörst, hörst du den Schnitt einmal, von kurz davor in den
   Slice hinein (bei **B2** **PREVIEW** an).
3. Um den Schnitt von Schlag zu Schlag springen zu lassen, halte **SHIFT** und
   dreh den Drehregler. Die Schläge sind die kleinen Marken am unteren Rand der
   Wellenform.

![Fixing a cut, zoomed in](../../images/screens/chopfine.png)

- Um das Ende des Slices zu bewegen, dreh **K2**. Der Drehregler bewegt dann das
  Ende (**END**), bis du einen anderen Slice wählst. Du hörst die letzte Sekunde
  des Slices.
- Ein Sprung bleibt zwischen den Schnitten auf beiden Seiten. Ist in dieser
  Richtung kein Schlag mehr übrig, bleibt der Schnitt, wo er ist.
- Das nächste Pad, **−** / **+** oder **K1** / **K2** zoomen wieder heraus.
  **SHIFT** + **K1** / **K2** legen einen eigenen Zoom fest, der bleibt.

### Chop-Typen

**Threshold-Chop**: schneidet bei jedem Schlag, der mindestens so stark ist wie
die Schwelle (0–100 %: je höher, desto weniger Slices). Ein Schlag ist eine
Änderung im Klang: ein Drum-Schlag, eine Hi-Hat über einer gehaltenen Note oder
ein Akkordwechsel bei gleicher Lautstärke. Jeder Schnitt liegt kurz vor dem
Attack des Schlags.

**Regions-Chop**: schneidet die Region in 2 bis 64 gleiche Slices.

**Beats-Chop**: Perfect'OS findet beim Laden das eigene Tempo des Samples und wo
seine Schläge liegen. Beats schneidet bei jeder Teilung einen Slice: 1/16, 1/8,
1/4 (ein Schlag), 1/2, 1 Takt, 2 Takte oder 4 Takte (ein Takt folgt der Taktart
des Projekts). Es zählt ab dem Schlag, der dem Start der Region am nächsten
liegt, sodass ein Auftakt vor dem ersten Schlag einen eigenen Slice bekommt. Ein
freies Intro oder Ende ohne gleichmäßigen Beat bleibt ein Slice. Das Tempo
erscheint oben rechts. Jeder Schnitt liegt auf dem Schlag an dieser Stelle,
falls es einen gibt. Um auf dem Takt zu schneiden, setze den Start der Region
nahe an den ersten Schlag des Takts. Ein Sample ohne gleichmäßigen Beat nutzt das
Tempo des Projekts.

**Auto-Chop**: Perfect'OS findet heraus, was das Sample ist, und schneidet es
passend. Was es gefunden hat, erscheint oben rechts:

- **DRUMS**: ein gleichmäßiger Beat, den Drums anführen.
- **MUSIC**: ein gleichmäßiger Beat, den Noten oder Akkorde anführen.

  Beide werden auf den Schlägen geschnitten, die Perfect'OS im Sample findet,
  jeder Schnitt auf dem Schlag dort: bei jedem Schlag, jedem 2., 4., 8. oder 16.
  Schlag oder bei Achteln (jeder Schlag und sein stärkster Schlag auf halbem Weg
  zum nächsten), was **SLICES** am nächsten kommt. Das Tempo erscheint auch.
- **SHOTS**: einzelne Sounds mit Stille dazwischen. Ein Slice für jeden Sound.
  Jeder Slice endet dort, wo sein Sound endet, und die Stille wird weggelassen.
- **HITS**: alles andere. Ein Schnitt auf den stärksten Schlägen, über die Region
  verteilt, mindestens 150 ms auseinander.

**SHIFT** + **K3** stellt **SLICES** ein: 8, 16 (am Anfang), 32 oder 64, die
Anzahl der Slices, die Auto anstrebt. SHOTS macht immer einen Slice für jeden
Sound. Kein Slice ist kürzer als 80 % eines Achtels (150 ms, wo es keinen Beat
gibt), und Auto hält seine Schnitte so weit von deinen Handschnitten entfernt.

**B2** (**CLEAN**) bei Auto findet die Schnitte allein auf den Drums des Samples.
Beim ersten Mal trennt Perfect'OS das Sample so, wie **STEMS** es tut (mit
**BEST** aus: etwa 15 Sekunden für 13 Sekunden Sound); der Kopf zeigt
**SEPARATING** und die verbleibende Zeit, und **B1** (**CANCEL**) bricht es ab.
Dann zeigt das Bild den Drum-Stem, und die Schnitte werden darauf gefunden,
sodass auch Schläge unter Akkorden oder einer Stimme zählen. Die Pads spielen
weiterhin das Sample, und **KIT** legt den Drum-Stem darüber. Drück **B2** noch
einmal, um vom Sample aus zu schneiden. Die vier Stems bleiben in
`PerfectOS/Samples/Stems`.

Ein Chop hält höchstens 128 Slices: Braucht ein Typ mehr, läuft der letzte Slice
bis zum Ende, und Perfect'OS sagt es.

### Manueller Chop

Manual schneidet dort, wo du die Pads antippst, während das Sample spielt.

![A Manual take](../../images/screens/chopmanual.png)

1. Stell **K3** auf Manual. Die Schnitte, die die anderen Typen gemacht haben,
   werden herausgenommen; deine Handschnitte bleiben (siehe
   [Handschnitte](#handschnitte)). Ohne Schnitte blinkt Pad 1 rot. Um bei einem
   Chop mit Schnitten von vorn zu beginnen, drück **ERASE** + **CHOP**.
2. Tipp Pad 1 an. Das Sample spielt, und Pad 2 blinkt rot.
3. Tipp bei jedem Schlag, an dem du schneiden willst, das rote Pad an. Das Rot
   wandert zum nächsten Pad. Nach Pad 16 wechseln die Pads zu Bank B, und ihr
   Pad 1 blinkt rot, bis hin zu Bank H (128 Slices).
4. Lass das Sample bis zum Ende spielen. Die Aufnahme ist fertig, und die Pads
   spielen die Slices.

- Während die Aufnahme spielt, schneidet nur das rote Pad. Jeder Schnitt rückt
  auf den stärksten Schlag kurz vor deinem Tipp.
- Tipp ein leuchtendes Pad an, um zurückzugehen: Das Sample spielt wieder ab
  diesem Slice, und die Schnitte danach werden herausgenommen.
- Um eine Aufnahme vor dem Ende zu stoppen, drück eine andere Taste, dreh einen
  Regler oder verlass Chop. Das Rot bleibt auf dem nächsten Pad: Tipp es an, um
  vom letzten Schnitt aus weiterzuspielen.
- Undo (**SHIFT** + **−**) nimmt eine ganze Aufnahme zurück.

### Handschnitte

Ein Schnitt, den du mit **K1**, **K2**, dem Drehregler, **SHIFT** + **B2**
(**SPLIT**) oder einer Manual-Aufnahme machst oder bewegst, ist ein Handschnitt.
Handschnitte bleiben, wenn du den Chop-Typ, die Schwelle, die Teilung oder die
Anzahl der Slices änderst. Sie erscheinen in der Farbe der Spur mit einem Reiter
oben. Ein Schnitt, den du mit **ERASE** oder **SHIFT** + **B3** (**MERGE**)
herausnimmst, bleibt draußen. Wo ein automatischer Schnitt direkt neben einen
Handschnitt fallen würde, gewinnt der Handschnitt, und es bleibt kein Splitter
übrig. **ERASE** + **CHOP** nimmt auch die Handschnitte heraus.

### Slices auf Pads

Drück **B3** (**TO PADS**), um die Slices sofort mit der Wahl, die du zuletzt
getroffen hast, ab dem ersten leeren Pad auf Pads zu legen. Stage öffnet sich,
und eine Meldung sagt, wohin sie gingen, wie viele und wie sie spielen, etwa
**B01 · 12 POLY**; bei **CLIP** an steht der geschriebene Clip anstelle der Art,
wie sie spielen: **B01 · 12 → A2**. **UNDO** nimmt es zurück. Um zuerst zu
wählen, halte **B3**:

1. Halte **B3** (**TO PADS**). Das Fenster zeigt die Anzahl der Slices und das
   erste leere Pad, auf das sie gehen, etwa **from A05**. Es beginnt mit deiner
   letzten Wahl.
2. Um in einer anderen Bank zu beginnen, drück **PAD BANK** (**SHIFT** + **PAD
   BANK** für die Bank davor). Das Fenster zeigt das erste leere Pad ab Pad 1
   dieser Bank, etwa **from C01**.
3. Dreh den Drehregler zu **POLY**, **MONO**, **THRU** oder **KIT**:
   - **POLY**: Slices spielen übereinander.
   - **MONO**: ein Slice nach dem anderen. Die Slices teilen sich eine
     Mute-Gruppe.
   - **THRU**: ein Slice nach dem anderen, und jeder spielt bis zum Ende der
     Region weiter, sodass das Pad eines Slices die Schleife von dort
     weiterführt.
   - **KIT**: ein Pad für jeden Sound. Slices, die gleich klingen (die Kicks
     eines Breaks, zum Beispiel), teilen sich ein Pad, das den längsten davon
     bekommt. Zuerst kommen Kicks, dann Snares, Hi-Hats und der Rest. Die
     Hi-Hats teilen sich eine Mute-Gruppe. Die Karte zeigt, wie viele Sounds es
     gibt.
4. Drück den Drehregler. Die Slices gehen ab diesem Pad auf die leeren Pads, und
   Stage öffnet sich.

Gefüllte Pads werden übersprungen: Die Slices gehen um sie herum. Ist ab der
Bank kein leeres Pad mehr da, zeigt das Fenster **FULL FROM C01** und bleibt
offen.

**B1** (**BACK**) schließt das Fenster. MONO, THRU und die Hi-Hats von KIT nutzen
die Mute-Gruppe des zerschnittenen Pads oder die erste freie. Slices, die auf
Pads gelegt werden, behalten Stimmung, Warp, Mute-Gruppe und andere
Einstellungen des zerschnittenen Pads. Bei Warp auf Seq und einer eingestellten
Anzahl von Schlägen behält jeder Slice das Tempo, das diese Schläge dem
zerschnittenen Pad geben, sodass er mit derselben Geschwindigkeit spielt.

Die Karte **CLIP** schaltet den Clip ein oder aus (drück den Drehregler darauf).
Ist sie an, schreibt TO PADS auch einen Clip mit einer Note für jeden Slice dort,
wo er fällt, sodass **PLAY** dir die Schleife zurückgibt, jetzt auf Pads, die du
ändern kannst. Bei KIT spielt die Note jedes Slices das Pad seines Sounds. Der
Clip geht in den Clip der Spur, wenn der leer ist, sonst in den ersten leeren,
der dann spielt. Die Noten folgen der Art, wie die Pads spielen: bei Warp oder
Follow im eigenen Tempo der Schleife, sonst so, wie sie aufgenommen wurde. Undo
nimmt die Pads, den Clip und welcher Clip spielt in einem Schritt zurück. Ist
Seq Record an, schaltet TO PADS es zuerst aus, sodass die Aufnahme einen
eigenen Schritt davor bildet.

### Slices aufnehmen

Du kannst Slices direkt von Chop aus in einen Clip aufnehmen, wie auf dem
Original-MPC Sample. Die Pads des Kits bleiben, wie sie sind: Kein Pad wird für
einen Slice genommen.

1. Wähle das Pad und drück **CHOP**.
2. Drück **SEQ RECORD**, dann **PLAY**.
3. Tipp die Slice-Pads an. Jeder Slice spielt mit dem eigenen Sound des Pads
   (Stimmung, Hüllkurve, Filter, Effekte) und wird als Note dieses Pads
   aufgenommen. Eine Note ist so lang, wie du ihr Pad hältst. **PAD BANK**
   erreicht die Slices 17–128.
4. Drück **SEQ RECORD** noch einmal, um die Aufnahme zu beenden.

Solange Seq Record aus ist oder der Transport gestoppt ist, spielen die Pads nur
die Slices, wie bisher. Während einer Manual-Aufnahme schneiden die Pads weiter,
und nichts wird aufgenommen.

Eine aufgenommene Slice-Note spielt ihren Slice so, wie der Chop jetzt ist. Wenn
du einen Schnitt mit **K1**, **K2** oder dem Drehregler bewegst, folgen ihm die
Noten auf diesem Slice. Auf Step Edit und Roll zeigt die Note ihr Pad und ihren
Slice, etwa **A05 · 5**. Eine Slice-Note auf einem Slice, den der Chop nicht mehr
hat, ist still.

Den Chop-Typ oder den Wert zu ändern, **SPLIT**, **MERGE**, **ERASE** + Pad und
**ERASE** + **CHOP** ändern, welchen Teil des Samples eine Slice-Nummer spielt.
Nutzen aufgenommene Slice-Noten die Slices, die sich ändern würden, sagt
Perfect'OS, wie viele ihren Klang geändert haben (`3 slice hits changed`),
einmal pro Besuch von Chop. Undo (**SHIFT** + **−**) nimmt die Änderung zurück.

Ein MPC-3-Export legt jeden gespielten Slice auf ein freies Pad des Kits und
verschiebt seine Noten dorthin, wie TO PADS es täte. Hat das Kit kein freies Pad
mehr, spielen die Noten das ganze Pad, und Perfect'OS sagt, wie viele.

### Slices in der WAV-Datei

Wie beim MPC gehören Slices zum Sample und werden in seiner WAV-Datei
gespeichert. Perfect'OS speichert dort auch den Chop-Typ, seinen Wert und deine
Handschnitte, sodass sie nach einem Neustart erhalten bleiben. Wenn du die Slices
änderst, schreibt Perfect'OS sie zurück in die WAV-Datei, sodass der MPC und
andere Projekte, die die Datei nutzen, dieselben Slices sehen. Slices, die auf
einem MPC gemacht wurden, laden mit der Datei, aus einem MPC-Projekt oder aus dem
Sample-Browser. Sie öffnen sich als Manual-Chop, jeder Schnitt ein Handschnitt.
**CHOP** auf einem beliebigen Pad eines zerschnittenen Samples zeigt seine
Slices, mit dem Slice des Pads gewählt. Ein Sample, das keine WAV-Datei ist,
behält seine Slices nur, solange das Projekt offen ist.

Jeder Slice hat einen eigenen Start und ein eigenes Ende, sodass Lücken zwischen
Slices bleiben. **K1** oder **K2** bewegt einen Rand allein über eine Lücke und
bewegt beide Slices, wo sich zwei Slices berühren.

## Ein Sample aufnehmen

Drück auf einem Kit **SAMPLE RECORD**, um **Record** zu öffnen.

![Record](../../images/screens/record.png)

1. Wähle mit **K1** die Quelle, mit **K2** die Länge (Free, Seq, 1–16 Takte oder
   24 bis 128 Takte) und mit **K3** die Schwelle.
2. Tipp ein Pad an oder drück den Drehregler, um auf das erste leere Pad
   aufzunehmen. Die Aufnahme beginnt bei der Schwelle oder wenn der Clip von vorn
   beginnt, falls die Länge Seq ist. Um sofort zu beginnen, drück den Drehregler
   noch einmal.
3. Tipp während der Aufnahme andere Pads an, um sie dort zu schneiden.
4. Zum Stoppen tipp das Pad noch einmal an, drück **STOP** oder drück den
   Drehregler. Um zu stoppen und **TRIM** zu öffnen, drück **SAMPLE RECORD**.

Aufnahmen werden in `PerfectOS/Samples/Recorded` gesichert. Mit einer Karte kann
eine Aufnahme bis zu 6 Stunden laufen; ohne eine 60 Sekunden. Bei der Länge Free
endet eine Aufnahme auch von selbst nach einer ruhigen Strecke.

Auf Record stellt **B1** (**MONITOR**) das Monitoring ein, **B2** (**FX**) öffnet
die Effekte des Eingangs, und **B3** (**PRINT**) öffnet das Fenster PRINT, um
[die Spur einzufrieren](tracks.md#eine-spur-freezen).

Record ist auch die Eingangsseite. **SHIFT** + **SAMPLE** (Input Config, wie
aufgedruckt) öffnet sie; **SHIFT** + **SAMPLE** noch einmal führt zurück. Vor
einer Aufnahme und einen Moment lang, während du **K1** drehst, zeigt die Seite
die Eingänge als Buchsen: Die Quelle in Benutzung leuchtet, mit ihren Seiten
(MONO, L + R, L, R) und einer Linie in die Anzeige. Nach einer Aufnahme zeigt sie
die Aufnahme. **K1** Quelle: Mic, Rear (L, R oder beide), USB (L, R oder beide),
Resample oder jede Spur mit Sound. **K2** Länge, **K3** Schwelle, **SHIFT** +
**K3** Gain. Mit einer Spur als Quelle nimmt **SHIFT** + **K1** sie **Post FX**
(mit ihrer Effektkette) oder **Pre FX** auf. Auf einer Spur, die kein Kit ist,
spielen die Pads die Spur.

Während Record wartet, pulsiert das Pad, auf das der Druck auf den Drehregler
aufnimmt. Bei gehaltener **SHIFT** pulsiert das Pad von Audio Recall. Eine
Aufnahme auf ein Pad, das einen Sound hatte, gibt ihm die Standardeinstellungen;
die Meldung sagt **pad reset**, und **UNDO** bringt sie zurück.

- **B1** (**MONITOR**): Off, Auto oder On. Du hörst den Eingang so laut, wie die
  Aufnahme zurückspielt. Mic zu wählen, während der Lautsprecher spielt, stellt
  Monitor auf Off; eine andere Quelle zu wählen stellt es auf das zurück, was es
  war. Bei eingestecktem Kopfhörer oder Line Out bleibt Monitor, wie es ist.
  Solange das Mikrofon abgehört wird, wird der Lautsprecher still.
- **B2** (**FX**): die Effekte des Eingangs öffnen, bis zu sechs Effekte und
  Plug-ins. Die LED leuchtet, solange es welche gibt. Dort kommt **B1**
  (**RECORD**) zurück, **B2** ist **MONITOR**, und **B3** (**REC WET**) nimmt
  Aufnahmen mit den Effekten auf. Siehe
  [Eine Gitarre über Effekte spielen](mixer-and-effects.md#gitarre-durch-effekte-spielen).
- **SHIFT** + **B2** (**KNOB FX**): Knob FX auf dem Eingang laufen lassen. Es
  schaltet Knob FX ein, wenn es aus ist. Bei gehaltener **SHIFT** leuchtet die
  LED, solange Knob FX auf dem Eingang zu hören ist. Du hörst es, solange der
  Eingang abgehört wird, und es wird aufgenommen.

Das Mikrofon und die rückseitigen Eingänge lassen sich nicht gleichzeitig
nutzen. Solange eine MIDI-Spur die rückseitigen Eingänge nutzt oder eine
Looper-Schleife von ihnen eine Aufnahme erwartet, aufnimmt oder überspielt, zeigt
die Quelle Mic **IN USE**, ist still und nimmt nicht auf. Solange eine das
Mikrofon nutzt und keine die rückseitigen Eingänge, zeigt Rear **IN USE** auf
dieselbe Weise. Eine Schleife, die leer ist, spielt oder gestoppt ist, hält ihren
Eingang nicht.

![Record before a take: the inputs](../../images/screens/inputconfig.png)

Um eine Spur von Perfect'OS zu sampeln, wähle **Track** als Quelle. Während der
Aufnahme spielen die Pads diese Spur.

Auf einer Plug-in-, Keygroup- oder MIDI-Spur nimmt **SAMPLE RECORD** stattdessen
als Noten auf, was du spielst. Siehe
[Ein Instrument oder eine Stimme als Noten aufnehmen](instrument-and-midi-tracks.md#ein-instrument-oder-eine-stimme-als-noten-aufnehmen).

## Audio Recall und Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): Der Eingang wird immer in
  einen Puffer aufgenommen. Audio Recall legt die letzte Phrase auf das nächste
  leere Pad nach dem zuletzt geschlagenen Pad (auf Record pulsiert es, solange
  **SHIFT** gehalten wird). Der Puffer ist 25 Sekunden lang; stell **Recall
  length** in den Settings (**SAMPLING**) auf 1, 2 oder 4 Minuten für mehr. Ein
  längerer Puffer braucht mehr Speicher (4 Minuten bei 48 kHz: etwa 92 MB), und
  eine neue Länge beginnt den Puffer leer. Auf einer Plug-in-, Keygroup- oder
  MIDI-Spur wird die Phrase zu Noten in einem Clip.
- Mit **Resample** als Quelle von Input Config nimmt der Puffer den Mix vor
  **MAIN VOLUME** auf: die laufenden Clips, Effekt- und Sample-Änderungen, wie
  du sie machst, und einen Eingang, den du über eine Audiospur, eine Schleife
  oder den **AUDIO**-Eingang einer MIDI-Spur abhörst. Der Sound eines Computers
  über USB-C ist nur darin, wenn **USB-C in** auf **Tracks** steht (Settings,
  **AUDIO**): **Direct** spielt ihn direkt auf die Buchsen.
- **Resample** (**SHIFT** + **Pad 11**, dann ein Pad): nimmt den gewählten Clip
  mit jeder spielenden Spur auf das Pad auf, das du drückst. Ein Pad, das einen
  Sound hatte, bekommt die Standardeinstellungen (**pad reset**; **UNDO** bringt
  sie zurück). Auf der Seite Song nimmt es den Song auf. Auf einer Plug-in- oder
  MIDI-Spur öffnet **SHIFT** + **Pad 11** stattdessen **AUTO SAMPLE** (siehe
  [Ein Plug-in automatisch sampeln](instrument-and-midi-tracks.md#ein-plug-in-automatisch-sampeln)).
- **Trim Sample** (**SHIFT** + **Pad 13**): die Region des Pads als neue Datei in
  `PerfectOS/Samples/Edits` sichern und das Pad auf die ganze Datei setzen.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): das Pad als neues Sample für
  jedes Projekt sichern. Tipp einen Namen und drück **B3** (**SAVE**). Die
  WAV-Datei kommt in `PerfectOS/Samples`, mit einer Zahl, wenn der Name vergeben
  ist. Seine Layer, Tune, Warp, Hüllkurven, Filter, Cloud und eigenen Effekte
  stecken in der Datei, wie einmal mit voller Velocity geschlagen. Lautstärke,
  Pan und Sends nicht. Das Pad selbst ändert sich nicht. Die Datei eines
  loopenden Pads spielt die Schleife zweimal: Schalte **LOOP** wieder ein, wo du
  sie benutzt. Ein Pad, das länger als 2 Minuten ist, wird ohne seine
  Einstellungen gesichert.

## Stems

Stems trennt das Sample eines Pads in vier neue Samples: seine Drums, seinen
Bass, seine Musik (alle anderen Instrumente) und seinen Gesang.

1. Wähle das Pad und öffne **TRIM**.
2. Drück **SHIFT** + **B3** (**STEMS**). Das Fenster STEMS zeigt die leeren Pads,
   auf die die Stems gehen, die Länge des Samples und wie lange die Arbeit
   dauert. **STEMS** im Menü auf Stage öffnet dasselbe Fenster.
3. **B2** (**BEST**) ist zuerst an: Die Stems werden bis 16 kHz getrennt, in zwei
   Durchgängen. Schalte es aus für eine etwa dreimal schnellere Arbeit, die bis
   11 kHz in einem Durchgang trennt; die Höhen darüber werden so verteilt wie das
   Band darunter.
4. **K1** (**MAKE**) legt fest, was du bekommst. Das Fenster merkt sich deine
   Wahl:
   - **4 stems**: Drums, Bass, Musik und Gesang, je ein Pad.
   - **Vocals + instr.**: der Gesang auf einem Pad, und die Drums, der Bass und
     die Musik zusammen auf dem nächsten (das Instrumental).
   - **Vocals** oder **Instrumental**: nur das, auf einem Pad.
   - **Drums + rest**: die Drums auf einem Pad, und alles andere zusammen auf dem
     nächsten.
5. Drück **B3** (**SEPARATE**) oder **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS making vocals and an instrumental](../../images/screens/stemstwo.png)

Bei **BEST** an braucht ein Sample von 13 Sekunden etwa 40 Sekunden und eines von
60 Sekunden unter 2 Minuten; bei aus etwa 15 und 40 Sekunden. Du kannst das
Fenster verlassen und weiterspielen, während die Arbeit läuft. Um sie zu
stoppen, drück **B1** (**CANCEL**) im Fenster.

Wenn die Arbeit fertig ist, liegen die Stems auf den nächsten leeren Pads nach
dem Pad des Samples. Jeder spielt so wie das Pad des Samples: derselbe Start,
dasselbe Ende, dieselbe Schleife, Stimmung, derselbe Warp, dieselbe Hüllkurve und
derselbe Filter und dieselben Slices in Chop. Zusammen gespielt ergeben alle
Teile das Sample zurück. Ein Undo entfernt sie alle. Die Dateien liegen in
`PerfectOS/Samples/Stems`.

Stems braucht ein Sample von einer Sekunde oder mehr und für jeden Teil ein leeres
Pad auf der Spur. Es funktioniert nicht bei einem gesampelten Instrument.
**BEST** braucht mehr Speicher: Passt ein langes Sample nicht hinein, sagt die
Meldung **MEMORY FULL**, oder **BEST OFF FITS**, wenn es mit **BEST** aus passt.

## 16 Levels

Tipp **16 LEVELS** an, um das letzte Pad (oder die letzte Note einer
Plug-in-Spur) über alle 16 Pads zu verteilen. Tipp es noch einmal an, um
zurückzugehen. 16 Levels hat keine eigene Seite: Die Seite im Bild bleibt.

Halte **16 LEVELS**, um es von jeder Seite aus einzustellen. Die Karten zeigen
**LEVELS** (den Typ) und seine beiden Enden, **LOW** und **HIGH**.

![Holding 16 LEVELS: Velocity](../../images/screens/levels.png)

Dreh **K1**, während du **16 LEVELS** hältst, oder drück **SHIFT** + **16 LEVELS**, um den Typ zu wählen:

- **Velocity**: Jedes Pad spielt lauter, von Pad 1 bis Pad 16.
- **Filter** (Kits): Jedes Pad öffnet den Filter weiter.
- **Tune**: Jedes Pad spielt einen Halbton höher. Die Originaltonhöhe liegt auf
  Pad 4.
- **Scale**: Jedes Pad spielt die nächste Note der Skala des Projekts. **K2**
  (**ROOT**) stellt den Grundton ein, **K3** (**SCALE**) die Skala.
- **Zones** (ein Pad mit einem Instrument): Jedes Pad spielt eine Taste, die im
  Instrument einen Sound hat, die tiefste auf Pad 1, sodass ein Drum- oder
  Percussion-Instrument jeden Schlag auf einem Pad hat. Tasten ohne Sound werden
  übersprungen. Bei mehr als 16 Tasten halte **16 LEVELS** und drück **−** /
  **+** für die nächsten 16. Bei einem Instrument mit einem Sound pro Taste, etwa
  einem Drum-Kit, öffnet 16 Levels in Zones, wenn Scale oder Tune gewählt war.
- **Chords**: Jedes Pad spielt einen Akkord der Akkordfolge der Spur, mit dem
  einen Sample des Pads auf jeder Note des Akkords. Halte **16 LEVELS** und dreh
  den Drehregler, um eine Folge von der Karte zu wählen: die eigenen von
  Perfect'OS in `PerfectOS/Progressions` und die `.progression`-Dateien von
  MPC-Expansions. **K2** (**KEY**) verschiebt die Folge in eine andere Tonart und
  **K3** (**VOICING**) legt fest, wie die Noten verteilt werden. Ein Kit spielt
  die ersten 16 Akkorde; Pads ohne Akkord bleiben dunkel. Auf einer
  Instrumentspur sind die Akkorde die der Bank im Bild, wie beim Layout Prog der
  Seite Keys.

Solange du **16 LEVELS** hältst, sind **B1**–**B3** seine Tasten. Sie ändern sich
mit dem Typ:

| Typ | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Jeder Typ außer Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** und **CHORDS** wählen diesen Typ und schalten 16 Levels ein, mit einem
  Druck.
- **FILE** listet die Folgedateien auf der Karte auf, einen Ordner nach dem
  anderen: zuerst seine Ordner, dann seine Dateien. Es öffnet sich auf dem Ordner
  der Datei, die die Spur spielt. Dreh den Drehregler zu einem Ordner und drück
  ihn oder drück **B3** (**OPEN**), um zu sehen, was darin ist. **B1**
  (**BACK**) geht einen Ordner nach oben; ganz oben schließt es die Liste und
  lässt die Folge, wie sie war. Dreh den Drehregler zu einer Datei und drück ihn
  oder drück **B3** (**PICK**). Die Datei, die die Spur spielt, hat ein Häkchen.
  Deine eigenen Folgen und ihre Ordner stehen ganz oben, mit **Progressions**
  (der Ordner `Progressions` der Karte) und **Expansions**. Du kannst **16
  LEVELS** loslassen, während die Liste offen ist.
- **SET** macht einen eigenen Akkord. Tipp das Pad an, auf das der Akkord kommt.
  Dann stellen **K1** (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 und so
  weiter) und **K3** (**INVERSION**) ihn ein; tipp das Pad an, um ihn zu hören.
  **B3** (**DONE**) sichert die Folge und wartet auf das nächste Pad. **B1**
  (**BACK**) setzt den Akkord zurück, wie er war; noch einmal gedrückt verlässt es
  SET. Eine Spur ohne Folge beginnt eine neue, benannt Mine 1, Mine 2 und so
  weiter, in `PerfectOS/Progressions`. Eine Folge aus einem anderen Ordner wird
  dort als Kopie gesichert.

Bei Chords an zeigt das Halten von **16 LEVELS** den Akkord jedes Pads, angeordnet
wie die Pads. Der erste Chip des Kopfes zeigt auf jeder Seite **CHORDS**, solange
die Pads Akkorde spielen.

Bei Velocity, Filter und Tune stellt **K2** (**LOW**) den Wert von Pad 1 ein und
**K3** (**HIGH**) den von Pad 16. Halte **16 LEVELS** und drück **−** / **+**, um
bei Scale, Tune und Chords die Oktave zu ändern. Loszulassen nach einem Halten
schaltet 16 Levels nicht ein oder aus.

Bei Scale und Chords spielt ein Sample, das eine Note hält, etwa eine Bassnote,
eine gesungene Note oder eine Synth-Note, von dieser Note aus, sodass Pad 1 den
Grundton der Tonart spielt. Ein Akkord-Stab spielt vom Grundton seines Akkords
aus. Perfect'OS findet die Note, wenn das Sample geladen oder aufgenommen wird.
Ein Drum-Schlag oder eine Phrase spielt, als wäre es ein C, ebenso die Samples
von Projekten, die mit älteren Versionen gesichert wurden.

Solange 16 Levels auf einem Kit-Pad an ist, spielt eine MIDI-Tastatur dieses Pad
auf jeder Taste. Bei einem Sample, das eine Note hält, spielt jede Taste ihre
eigene Note. Bei anderen Samples und bei einem Instrument spielt C4 (Taste 60)
das Sample so, wie das Pad es spielt, mit dem **TUNE** des Pads. In Zones spielt
ein Instrument in seiner wirklichen Tonhöhe.

![Holding 16 LEVELS: Scale](../../images/screens/levelsscale.png)

## Loop, Reverse und Note On

Diese wirken von jeder Seite aus auf das letzte Pad:

- **LOOP**: die Schleife des Pads. Jeder Druck geht zur nächsten: **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP**: das Pad umkehren.
- **SHIFT** + **CHOP**: zwischen Note On (spielt, solange es gehalten wird) und
  One Shot umschalten.
- **SHIFT** + **Pad 15** (Warp): Time stretch oder Pitch für das Kit.

**On** spielt bis **END** und beginnt ab dem Loop-Punkt wieder.

**Ping-pong** spielt bis **END**, zurück zum Loop-Punkt und wieder vor. Seine
Wendepunkte brauchen kein Crossfade, also ist **SHIFT** + **K3** auf **PLAY**
leer.

**Quantum** hält das Ende des Sounds. Attack und Decay spielen wie aufgenommen,
dann geht der Ausklang mit dem erreichten Pegel weiter, solange das Pad spielt:
bei Note On, bis du loslässt, bei One Shot, bis du das Pad noch einmal schlägst.
Damit wird aus einer Bassnote, einem Akkord oder einem Becken ein gehaltener
Sound.

- **END** auf **TRIM** legt fest, wo der Ausklang gehalten wird. Schieb es früher
  für einen lauteren, helleren Ausklang.
- Perfect'OS findet die Schleife selbst, und erneut, wenn du **START** oder
  **END** verschiebst. **TRIM** zeigt den gehaltenen Teil als Band. Die Datei des
  Samples ändert sich nicht.
- Ein Sound ohne Ausklang zum Halten, etwa ein kurzer Schlag, zeigt **No loop**
  und spielt einmal. Ebenso ein umgekehrtes Pad und eines mit **CLOUD** an.
- Bei einem Pad mit Layern wird nur Layer 1 gehalten.

**TRIM** zeigt unten links die Schleife des Pads: einen Ring für **On**, zwei
Pfeile für **Ping-pong**, **∞** für **Quantum**. Ein aus Song exportiertes
MPC-3-Projekt hat beide als normale Schleifen.

![TRIM: a Quantum loop holds the tail](../../images/screens/trimquantum.png)

---

Previous: [Spuren](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-ins](plug-ins.md)
