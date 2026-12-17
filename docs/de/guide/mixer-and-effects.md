# Mixer und Effekte

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI und Sync](midi-and-sync.md)

## Signalfluss

Jede Spur spielt durch ihre Effektkette (sechs Slots), dann durch ihren
**Kanalzug** (Strip): Trim, einen EQ mit neun Bändern, einen Kompressor und
Width. Dann kommen Pegel und Pan. Eine Spur geht zum Master oder zu einem von acht
**Submixen** und sendet an die vier Busse (A–D).

Ein Submix hat dieselben Teile wie eine Spur: eine Kette, einen Kanalzug, Pegel,
Pan, Mute, Solo und vier Sends. Er spielt zum Master. Jeder Bus hat eine eigene
Kette, einen Kanalzug und einen Return-Pegel. Der Master hat einen Kanalzug, seine
Kette (sechs Slots), den Master-Kompressor und **MAIN VOLUME**.

Ein Kit-Pad kann vor der Kette der Spur eine eigene Kette aus vier Effekten haben
und eigene Sends an die vier Busse (siehe [Pad-Sends](#pad-sends)).

Der Eingang, den du abhörst, läuft durch Knob FX (wenn **KNOB FX** auf Record an
ist), seine eigene Kette (sechs Slots) und seinen eigenen Kanalzug. Der Eingang
einer Audiospur spielt dann durch diese Spur, so wie ihre Aufnahmen: durch ihre
Effekte, ihren Kanalzug, Pegel, Pan und Sends (siehe
[Die Effekte der Spur hören](audio-tracks.md#die-effekte-der-spur-hören)). Jeder
andere Eingang kommt vor der Master-Kette in den Mix. Siehe
[Gitarre durch Effekte spielen](#gitarre-durch-effekte-spielen).

### Pegelanzeigen

Die Anzeigelichter rechts vom Display zeigen den Mix, links und rechts, vor
**MAIN VOLUME**. Auf Record und Input Config sowie während eine Aufnahme wartet
oder läuft, zeigen sie stattdessen den Eingang. Sie leuchten wie auf der
Original-MPC-Sample:

| Licht, von unten | Leuchtet ab |
| --- | --- |
| 1, grün | −24,1 dBFS |
| 2, grün | −12,1 dBFS |
| 3, grün | −6,1 dBFS |
| 4, gelb | −3,1 dBFS |
| 5, rot | −0,1 dBFS |

Ein Pegel zeigt sich sofort und fällt mit 60 dB pro Sekunde zurück.

## Der Mixer

Drück **PAD FX** und **KNOB FX** zusammen, auf jeder Seite, um den Mixer zu
öffnen. Er ist auch Pad 9 (**MIXER**) auf **GO** im Menu.

![Der Mixer](../../images/screens/mixer.png)

Der Mixer öffnet sich auf den Kanalzügen: jeder Kanal der Reihe nebeneinander, je
mit seiner Nummer, einem Stereo-Pegelmesser, seinem Fader und **M** oder **S**,
wenn an. Der Kanalzug des gewählten Kanals leuchtet. Sein Name steht in seiner
Farbe neben **SELECT**.

Die Markierungen links von einem Pegelmesser liegen 6 dB auseinander, von 0 dB
oben bis -48 dB. Die Markierung rechts vom Fader einer Spur oder eines Submixes
ist 0 dB.

Halte **+**, um die Karte des gewählten Kanals zu öffnen. Halte **−**, um zu den
Kanalzügen zurückzugehen. Der Mixer bleibt auf der Ansicht, auf der du ihn
verlassen hast, bis Perfect'OS neu startet.

![Die Karte](../../images/screens/mixercard.png)

Die Karte liegt in der Mitte. Ihre Nachbarn sind schmale Kanalzüge links und
rechts. Die Karte zeigt den Namen des Kanals, **M** und **S**, seinen
Pegelmesser, seinen Fader, sein Pan und einen Block: den, den **B1**–**B3**
leuchten lassen. Auf den Kanalzügen stellen **K1**–**K3** weiterhin den
leuchtenden Block ein.

| Taste | Block | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: die vier Sends, mit dem ersten Effekt jedes Busses. | Send A, B, C. **SHIFT**: Pan, Output, Send D. |
| **B1** noch einmal | **FX**: die Effektkette des Kanals. | Die Werte des leuchtenden Effekts. **SHIFT**: seine zweite Reihe. |
| **B2** | **EQ**: die neun Bänder als Kurve. **B2** noch einmal: die nächsten drei Bänder. | Die drei Bänder in der Hand. **SHIFT**: Trim, Width. |
| **B3** | **COMP**: die Kurve des Kompressors und seine Gain Reduction. | Amount, Ratio, Speed. **SHIFT**: Key, Mix, Gain. |

Die Punkte unter einer Taste sind ihre Seiten; der lange Punkt ist die in der
Ansicht. Der Block, den du wählst, bleibt, wenn du einen anderen Kanal wählst.

### Bedienelemente

| Bedienelement | Funktion |
| --- | --- |
| Pads | Einen Kanal wählen. Kein Sound. Eine leere Spur wird nur gewählt: Drück den Drehregler für ihre [Karten für neue Spuren](tracks.md#eine-neue-spur-anlegen). **B1** (**CANCEL**) dort kehrt zum Mixer zurück. |
| Drehregler | Drehen: den nächsten Kanal wählen. |
| Drehregler drücken | EQ oder COMP: an oder aus. FX: den leuchtenden Effekt auf seiner FX-Seite bearbeiten; auf dem **+** die Effektauswahl. Eine leere Spur: ihre Karten für neue Spuren. |
| **SHIFT** + Drehregler drücken | Die gewählte Spur benennen (siehe [Benennen](projects-and-files.md#namen-vergeben)). |
| **−** / **+** | Durch den leuchtenden Block gehen: SENDS und COMP ihre erste und zweite Reihe, EQ seine drei Gruppen, FX seine Effekte und das **+**. Wirkt beim Loslassen. |
| **+** halten | Die Karte. |
| **−** halten | Die Kanalzüge. |
| **SHIFT** + **−** / **+** | Rückgängig / Wiederholen, wie auf jeder Seite. |
| Fader | Der Pegel des gewählten Kanals. |
| **PAD BANK** | Die Spuren oder die Submixe, Busse, Eingang und Master (siehe [Submixe, Busse, Eingang und Master](#submixe-busse-eingang-und-master)). |
| **MUTE** | Wie aufgedruckt. Gehalten oder eingerastet: Ein Pad mutet seinen Kanal, **SHIFT** + Pad schaltet ihn solo. **SHIFT** + **MUTE**: alle Mutes aufheben. Auf FX schaltet ein Tippen den leuchtenden Effekt aus oder an. |
| **ERASE** + Pad | Diese Spur leeren (ein Rückgängig-Schritt). |
| **ERASE** | Auf FX: den leuchtenden Effekt entfernen. **SHIFT** + **ERASE** kopiert ihn. |
| **SHIFT** + **KNOB FX** | Die volle Effektseite des gewählten Kanals. **B1** (**MIXER**) kommt zurück. |

Ein Pad leuchtet in der Farbe seines Kanals, so hell wie sein Pegel. Das Pad des
gewählten Kanals leuchtet voll; ein gemutetes ist rot.

In Basic zeigt der Mixer **SENDS** nur mit Send A und **SHIFT** + **K1** für das
Pan. Es gibt keine EQ, COMP, FX oder Submixe (siehe
[Basic und Full](settings.md#basic-und-full)).

### SENDS

Jede Spalte ist ein Bus: die Höhe des Sends, ein Balken, der Buchstabe des Busses
und der erste Effekt des Busses. **K1**–**K3** stellen die Sends A, B und C ein.
Drück **+** für die zweite Reihe: **K1** Pan, **K2** Output, **K3** Send D. **−**
geht zurück. Wenn du **SHIFT** hältst, zeigt sich die andere Reihe, solange es
gehalten wird.

**OUTPUT** schickt eine Spur zum Master oder zu Submix 1–8. Eine Spur, die zu einem
Submix geht, zeigt auf ihrer Karte die Nummer des Submixes in seiner Farbe.

![Eine Spur, die in Submix 2 spielt](../../images/screens/mixerrouted.png)

### FX

Drück noch einmal **B1** für die Effektkette des Kanals in der Karte. Der
leuchtende Effekt ist der, den **K1**–**K3** einstellen; **−** / **+** gehen zum
nächsten Effekt und zum **+**.

![FX im Mixer](../../images/screens/mixerfx.png)

- Drück den Drehregler auf einem Effekt, um ihn auf seiner FX-Seite zu bearbeiten
  (jede Zeile und das eigene Display eines Plug-ins). **B1** (**MIXER**) kommt
  zurück.
- Drück den Drehregler auf dem **+**, um die Effektauswahl zu öffnen. Sobald du
  einen Effekt oder ein Plug-in hinzufügst oder **B1** (**BACK**) drückst,
  kommst du zum Mixer zurück.
- Tipp **MUTE**, um den leuchtenden Effekt aus- oder einzuschalten. Ein
  ausgeschalteter Effekt ist gedimmt.
- Tipp **ERASE**, um den leuchtenden Effekt zu entfernen. **SHIFT** + **ERASE**
  kopiert ihn.

### EQ

Neun feste Bänder, eine Oktave auseinander: 63, 125, 250 und 500 Hz sowie 1, 2, 4,
8 und 16 kHz, je ±12 dB. **K1**–**K3** stellen je drei Bänder ein:

| Drücken | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** noch einmal oder **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** noch einmal oder **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** stellt den Trim des Kanals ein (vor dem EQ) und **SHIFT** +
**K2** seine Width. Beim Eingang und beim Master tut **SHIFT** + **K1** nichts: Der
Trim des Eingangs ist **K1** von **INPUT**, der des Masters ist sein Fader.

Die Kurve zeigt die neun Bänder; die drei in der Hand sind schattiert und in den
Farben der Regler gezeichnet. Hinter der Kurve, in Grau, steht, was der Kanal
gerade spielt. Drück den Drehregler, um den EQ aus- oder einzuschalten; seine Werte
bleiben erhalten. Ein Band auf 0 dB braucht keine Rechenleistung.

### COMP

**K1** Amount: wo der Kompressor einsetzt, in dB unter Vollaussteuerung (OFF bei 0).
**K2** Ratio, 1,5:1 bis 20:1. **K3** Speed: **FAST**, **MED**, **SLOW** oder
**AUTO**. Die zweite Reihe: **K1** Key (der Kanal selbst, eine Spur, ein Bus oder
ein Submix), **K2** Mix (trocken gegen komprimiert), **K3** Gain danach.

![COMP](../../images/screens/mixercomp.png)

Das Bild zeigt die Kurve mit dem Punkt des Sounds darauf und die Gain Reduction
über die letzten Sekunden. Drück den Drehregler, um den Kompressor aus- oder
einzuschalten.

### Submixe, Busse, Eingang und Master

Drück **PAD BANK** für die zweite Reihe: die acht Submixe auf den Pads 1–8, die
Busse A–D auf den Pads 9–12, den Eingang auf Pad 15 und den Master auf Pad 16.
Drück **PAD BANK** noch einmal für die Spuren. Halte **PAD BANK** und drück ein
Pad, um eine Spur zu wählen und wieder die Spuren zu sehen.

![Ein Submix](../../images/screens/mixersub.png)

| Kanal | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submix | Sein Pegel | **SENDS**, noch einmal **FX** | **COMP** |
| Bus | Sein Return | **FX** | **COMP** |
| Eingang | Der Gain von Input Config | **INPUT**, noch einmal **FX** | **COMP** |
| Master | Sein Trim | **FX** | Der Master-Kompressor |

Jeder Kanal hat **EQ** auf **B2**. Submixe haben eigene Farben; Busse haben die
des Loopers.

![Ein Bus](../../images/screens/mixerfxbus.png)

Beim Eingang zeigt **INPUT**, was er nach seinem Kanalzug spielt, mit der Spitze
in dB. **K1** Trim, **K2** Monitor (**OFF**, **AUTO**, **ON**, wie in Input
Config), **K3** Record: **DRY** (Aufnahmen nehmen den Eingang vor seinen Effekten
und seinem Kanalzug auf) oder **WET** (danach). Auf **FX** zeigt die Kopfzeile
**REC DRY** oder **REC WET**. Siehe
[Gitarre durch Effekte spielen](#gitarre-durch-effekte-spielen).

![Der Eingang](../../images/screens/mixerinput.png)

![Die Effektkette des Eingangs](../../images/screens/mixerinputfx.png)

Beim Master ist **B3** der Master-Kompressor (**SHIFT** + **Pad 5**, siehe
[Kompressor](#kompressor)), mit denselben Werten: **K1** Attack, **K2** Release,
**K3** Amount, **SHIFT** + **K3** In Boost. Drück den Drehregler, um ihn ein- oder
auszuschalten.

![Der Master](../../images/screens/mixermaster.png)

Im Mute-Modus mutet auf dieser Reihe ein Pad seinen Submix oder Bus, und **SHIFT** +
Pad schaltet einen Submix solo. Das Solo eines Submixes schaltet die Spuren solo,
die zu ihm gehen.

### Mixer-Bewegungen aufnehmen

Ist **SEQ RECORD** an, werden Pegel, Pan, Sends und Kanalzug der gewählten Spur
(Trim, Width, die neun Bänder und die Werte des Kompressors) als Motion-Lanes im
Clip aufgenommen. Bearbeite oder lösche sie auf der Motion-Seite. Bewegungen von
Submix, Bus, Eingang und Master werden nicht aufgenommen.

## Pad-Sends

Bei einem Kit hat jedes Pad einen eigenen Send an jeden der vier Busse. Mehrere
Pads können sich einen Effekt auf einem Bus teilen. Der Effekt läuft einmal,
egal wie viele Pads an ihn senden. Die eigene Effektkette jedes Pads funktioniert
weiterhin wie bisher.

Der Send eines Pads wird nach seiner eigenen Kette, seiner Lautstärke und seinem
Pan abgenommen, vor der Kette der Kit-Spur. Er folgt dann Pegel, Pan, Mute und Solo
der Kit-Spur: Dreh das Kit herunter, und sein Hall geht mit herunter.

Stell sie auf Stage des Kits ein: Drück **SAMPLE**, dann **B3**, bis **SENDS**
leuchtet.

![SENDS bei einem Kit](../../images/screens/stagekitsends.png)

| Bedienelement | Funktion |
|---|---|
| Ein Pad schlagen | Wählt das Pad. |
| **K1** | Der Send des gewählten Pads an den gezeigten Bus. |
| **K2** | Wählt den Bus, A–D. |
| **K3** | Der Bus-Return. |

Ein Pad leuchtet so hell wie sein Send an den gezeigten Bus. Ein Pad, das nichts
sendet, bleibt dunkel. Das gewählte Pad ist weiß.

Die eigenen Sends der Kit-Spur liegen auf **SENDS** des Mixers. Sie senden das
ganze Kit nach seiner Kette. Der Send eines Pads sendet ein Pad vor dieser Kette.
Beide erreichen denselben Bus und addieren sich.

### Beispiel: ein Hall für Snare und Hi-Hat, Bassdrum trocken

1. Leg den Hall auf Bus A. Drück **PAD FX** und **KNOB FX** zusammen, drück **PAD
   BANK**, dann Pad 9 (Bus A). Drück den Drehregler auf **+** und wähl einen Hall.
2. Drück auf der Kit-Spur **SAMPLE** für Stage. Drück **B3**, bis **SENDS**
   leuchtet.
3. Schlag das Snare-Pad. Dreh **K1** auf 30 %.
4. Schlag das Hi-Hat-Pad. Dreh **K1** auf 15 %.
5. Lass die Bassdrum auf 0 %. Prüf im Mixer, dass Send A des Kits 0 % ist, sonst
   geht das ganze Kit, die Bassdrum eingeschlossen, an den Bus.

### Send-Bewegungen aufnehmen

Ist **SEQ RECORD** an, schreibt das Drehen des Sends eines Pads eine Lane dieses
Pads in den Clip, wie es Lautstärke und Pan des Pads tun. Bearbeite oder lösche
sie auf der Motion-Seite.

### Freeze

Ein eingefrorenes Kit behält seine Pad-Sends. Die Prints enthalten sie, und das
eingefrorene Kit spielt sie mit seinem Pegel, Pan und Mute an die Busse. Siehe
[Eine Spur freezen](tracks.md#eine-spur-freezen).

### MPC-Programme

Wird ein MPC-Drum-Programm (`.xpm` oder `.xty`) als Kit geladen, bringt es Send 1–4
seiner Pads als deren Sends an die Busse A–D mit und das eigene Send 1–4 des
Programms als die Sends der Kit-Spur. MPC-Sample-Original-Projekte (`.xpj`) bringen
keine Sends mit.

## Pad-Ausgänge

Bei einem Kit kann jedes Pad statt in das Kit in einen Submix spielen, wie auf der
MPC 3. Schlag auf der Seite **SENDS** von Stage des Kits das Pad, halte **SHIFT**
und dreh **K2** (**OUTPUT**): **KIT** (der Standard) oder **SUB 1** bis **SUB 8**.
Die Seite zeigt den Submix unter dem Namen des Pads, in der Farbe des Submixes.

![Ein Pad, das an Submix 3 geschickt wird](../../images/screens/stagekitsends.png)

- Das Pad geht nach seinen eigenen Effekten, seiner Lautstärke und seinem Pan in den
  Submix, mit Pegel, Pan und Mute der Kit-Spur, dort, wo seine Pad-Sends abgenommen
  werden. Die Effekte und der Kanalzug der Kit-Spur liegen nicht darauf.
- Wird der Submix solo geschaltet, bleibt das Kit zu hören.
- **STEMS** schreibt das Pad in das WAV des Submixes, nicht in das des Kits. Ein
  **MPC 3**-Export schickt es in MPC 3 in denselben Submix. Ein **LIVE SET** spielt
  es im Kit und sagt **MIXER LEFT OUT**.
- Ein Kit mit Pads, die an Submixe geschickt werden, lässt sich nicht freezen:
  Stell sie zuerst auf **KIT**.

## Effektketten

Jede Spur, jeder Submix und Bus, der Eingang und der Master hat eine Effektkette.
Drück im Mixer noch einmal **B1** für die Kette des gewählten Kanals in der Karte
(siehe [FX](#fx)) oder **SHIFT** + **KNOB FX** für seine volle FX-Seite. **SHIFT** +
**KNOB FX** öffnet die Kette der gewählten Spur von jeder anderen Seite aus. Für die
Kette des Eingangs drück auf Record **B2** (**FX**).

Auf der FX-Seite geht **B1** (**MIXER**) zurück zum Mixer auf diesem Kanal. Die
Kette des Eingangs hat eigene Tasten (siehe
[Eine Kette auf dem Eingang](#eine-kette-auf-dem-eingang)). **B3** (**FX**) geht zur
nächsten Kette: der der Spur, der eines Busses (der zuletzt in der Ansicht), der
des Masters und bei einem Kit der eigenen Kette des letzten Pads (vier Slots). Die
Kopfzeile nennt die Kette in der Ansicht, ebenso der lange Punkt unter **FX**. Die
Kette eines Kit-Pads liegt auch auf Stage des Kits: Drück **SAMPLE**, dann **B3**,
bis **FX** (siehe [Kits und Sampling](kits-and-sampling.md)). **FX** auf Stage einer
Synth- oder Keygroup-Spur zeigt die Kette der Spur.

![Die Effektkette einer Spur](../../images/screens/rack.png)

![Die Effektkette eines Submixes](../../images/screens/fxsub.png)

![Die Effektkette eines Pads](../../images/screens/padfx.png)

- **−** / **+** wählen den Effekt davor oder danach und das **+**, wie auf **FX** des
  Mixers und **FX** von Stage: eine Karte an jeder Tür zu einer Kette.
- Dreh den Drehregler für die Zeilen des gewählten Effekts: seine zweite Reihe und
  bei einem Compressor oder Gate **KEY**. Bei einem Plug-in-Effekt schaltet er durch
  die Zeilen des Plug-ins.
- Drück den Drehregler auf dem **+**, um die Effektauswahl zu öffnen. Wähl eine
  Familie, dann einen Effekt.
- Drück den Drehregler auf einem Effekt, um sein Blatt zu öffnen: Wechseln,
  Presets, Bypass, Verschieben und Entfernen als Karten, mit gewähltem Bypass. Das
  Licht hinter **BYPASS** (und **TRANSPORT**) leuchtet, solange es an ist. Dreh den
  Drehregler, um eins zu wählen, und drück ihn. **B1** schließt es. Das Blatt eines
  Plug-in-Effekts hat außerdem **TRANSPORT**: ob das Plug-in **PLAY** und **STOP**
  hört (siehe [Plug-in-Effekte](plug-ins.md#plug-in-effekte)).
- **SHIFT** + **B3** (**OPTIONS**) öffnet ebenfalls das Blatt des gewählten
  Effekts. Nicht bei der eigenen Kette eines Pads: Drück dort den Drehregler.
- Tipp **MUTE**, um den gewählten Effekt aus- oder einzuschalten (gehalten mutet es
  wie überall).
- **ERASE** allein entfernt den gewählten Effekt. **SHIFT** + **ERASE** kopiert ihn,
  hinter sich selbst platziert.
- **K1**–**K3** stellen die Werte des Effekts ein; **SHIFT** + **K1**–**K3** seine
  zweite Reihe. Bei einem Compressor gehen die Regler wie auf COMP des Mixers:
  **K1** **THRESH**, **K2** **RATIO** (als **4:1**), **K3** **ATTACK**; die zweite
  Reihe **K1** **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**. Der **TYPE** des
  Filters ist LPF2, BPF2 oder HPF2, wie der Filter eines Pads.

![Die Effektauswahl](../../images/screens/fxpick.png)

Perfect'OS hat 41 Effekte in sechs Familien:

| Familie | Effekte |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

Die siebte Familie, **Plug-ins**, lädt einen Plug-in-Effekt (VST3, LV2, CLAP oder
VST2). Die eigene Kette eines Pads nimmt keine Plug-ins. Für Amp-Captures neben dem
**Amp sim** lade das Plug-in Neural Amp Modeler (siehe
[Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: Die letzte Zeile eines Compressors oder Gates hat **KEY**. Stell sie
  auf eine Spur oder einen Bus, und dieser Sound steuert den Effekt. Zum Beispiel
  einen Bass unter der Bassdrum ducken.
- **Tempo-Sync**: Die Delays haben eine Einstellung **SYNC**. Stell einen Notenwert
  ein (1/32 bis 1/1, mit Triolen und punktiert), und die Delay-Zeit folgt dem Tempo.

![Ein getriggerter Compressor auf einer Spur](../../images/screens/rackkey.png)

### Ein Pad flatten

Bei einem Kit hat die Seite der eigenen Kette des Pads **SHIFT** + **B1**
(**FLATTEN**). Es spielt das zuletzt geschlagene Pad einmal mit voller Velocity und
speichert den Sound als neues Sample in `Samples/Flattened`: seine Layer, Tune, Warp,
Hüllkurven, Filter, Cloud und seine eigenen Effekte. Das neue Sample kommt auf
dasselbe Pad, diese Einstellungen gehen auf ihre Standards zurück, und die Kette wird
geleert, was ihre vier Slots und die CPU, die sie brauchten, freigibt. Lautstärke,
Pan, Sends, Output, Velocity, Offset, Mute-Gruppe, Mono / Poly, Pad Link und Farbe
bleiben, wie sie waren. Ein loopendes Pad loopt weiter. Motion, die für die
eingebackenen Einstellungen aufgenommen wurde, wird geleert.

Noch einmal **SHIFT** + **B1**, während es arbeitet, bricht ab. Rückgängig
(**SHIFT** + **−**) bringt das Pad, seine Effekte und seine Motion zurück.

## Knob FX

Drück **KNOB FX**, um den Modus Knob FX einzuschalten. **K1**–**K3** steuern auf jeder
Seite einen Performance-Effekt, bis du noch einmal **KNOB FX** drückst. Ein oranger
Rahmen um die Karten zeigt, dass die Regler die des Effekts sind.

![Knob FX](../../images/screens/knobfx.png)

- Dreh den Drehregler oder drück **−** / **+**, um den Effekt zu wählen: die 28 der
  MPC, dann die 15 von Perfect'OS. Drück den Drehregler, um ihn zu laden. Die Effekte
  haben die Namen, die ihnen die Effektauswahl gibt (**Room**, nicht Reverb Small);
  ein Filter fügt seinen Typ hinzu (**Filter LPF2**). Sind die Bedienelemente der
  Original-App an, behält Knob FX die Namen der MPC.
- **B1** (**A**) und **B2** (**B**) halten zwei Einstellungen der Regler. Der Fader
  bewegt den Effekt von A nach B.
- Drück Pads, um Kit-Pads (bei einem Kit) oder Spuren durch den Effekt zu schicken.
  **SHIFT** + **B2** (**ALL**) wählt alle Spuren oder die 16 Pads der Bank des Kits;
  noch einmal, keine. **B3** umgeht den Effekt.

## Gitarre durch Effekte spielen

Das funktioniert für jedes Instrument oder Mikrofon an den Eingängen. Die Schritte
benutzen eine Gitarre an den hinteren Eingängen.

### Eine Kette auf dem Eingang

1. Drück **SHIFT** + **SAMPLE**, um Record zu öffnen. Dreh **K1** (**SOURCE**) auf den
   hinteren Eingang, an dem die Gitarre hängt.
2. Drück **B1** (**MONITOR**), bis es On ist.
3. Drück **B2** (**FX**), um die Effekte des Eingangs zu öffnen. Drück den Drehregler
   auf dem **+** und wähl einen Effekt oder ein
   [Plug-in](plug-ins.md#plug-in-effekte). Füg bis zu sechs hinzu.
4. Um die Gitarre mit den Effekten aufzunehmen, drück **B3** (**REC WET**). Sein Licht
   ist an, solange Aufnahmen die Effekte haben. Ist es aus, hörst du die Effekte, aber
   Aufnahmen haben sie nicht.
5. Drück **B1** (**RECORD**), um zurückzugehen und aufzunehmen.

![Die Effekte des Eingangs, von Record aus geöffnet](../../images/screens/fxinputrecord.png)

Bei den Effekten des Eingangs schaltet **B2** (**MONITOR**) durch Off, Auto und On,
wie auf Record. Mit Auto hörst du den Eingang auf Record und auf dieser Seite.

Dieselben Effekte liegen auf dem Kanal Input des Mixers: **B1**, bis **FX** erscheint.
**REC WET** ist **K3** (**RECORD**) auf seiner Seite **INPUT**.

Ein Plug-in mit Latenz verzögert die Gitarre, die du hörst, um diese Zeit, und eine
Aufnahme in **WET** kommt ebenso spät. Die Spuren werden dafür nicht verzögert. Mit
**WET** laufen die Effekte die ganze Zeit; mit **DRY** nur, solange du abhörst.

Bei einer Audiospur kannst du die Effekte stattdessen auf die Spur legen. Du hörst sie
beim Spielen, und ihre Aufnahmen bleiben ohne sie (siehe
[Die Effekte der Spur hören](audio-tracks.md#die-effekte-der-spur-hören)).

Die Kette läuft nicht, wenn **Resample** die Quelle ist, und nicht auf USB-C, solange
**USB-C in** auf **Direct** steht.

### Ein Effekt: Knob FX

Drück auf Record **SHIFT** + **B2** (**KNOB FX**). Bei gehaltenem **SHIFT** zeigt sein
Licht, dass Knob FX auf dem Eingang zu hören ist. Ist Knob FX aus, schaltet das es
mit dem Effekt ein, den es zuletzt hatte. **K1**–**K3** ändern dann den Effekt, auch
auf Record: Drück **KNOB FX**, um die Regler von Record zurückzubekommen, was den
Effekt auch vom Eingang nimmt.

Knob FX auf dem Eingang wird mit der Aufnahme aufgenommen, auch mit **DRY**. Es nimmt
keine Plug-ins.

## Pad FX

Drück **PAD FX**. Halte Pads, um Effekt-Punches zu spielen: bis zu vier auf einmal. Der
Pad-Druck bestimmt die Tiefe. Über den Pads zeichnet das Display den Takt, in dem der
Clip steht: eine Reihe für jeden Punch, dort, wo er klingt.

![Pad FX](../../images/screens/punch.png)

- 47 Punches in drei Bänken: die 16 der MPC in der Original-Reihenfolge, dann Melodee 1
  und Melodee 2. Drück **PAD BANK** oder **−** / **+**, um die Bank zu wechseln. Die
  Kopfzeile nennt die Bank.
- Bei den Punches von Melodee stellt **K1** die Tiefe ein, **K2** das **SNAP**-Raster
  und **K3** den Ausklang. Ein MPC-Punch hat eigene **K1**–**K3**; mit **SHIFT** Tiefe,
  Snap und Ausklang.
- **B1** (**LATCH**) hält den letzten Punch an.
- **B2** schaltet zwischen dem Master und der gewählten Spur um.
- **B3** (**KEEP**) nimmt die Punches des letzten Durchlaufs in den Clip auf. Sie
  spielen mit ihm ab und enden dort, wo der Clip endet. **ERASE** + Pad entfernt die
  behaltenen Punches eines Pads. **ERASE** + **B3** entfernt alle (ein
  Rückgängig-Schritt). Punches, die auf einer Spur behalten wurden, gehen mit ihr,
  wenn du die Spur verschiebst (siehe [Eine Spur wählen](tracks.md#eine-spur-wählen)).
- **SHIFT** + **B3** (**QUANTIZE**) schaltet Quantize an oder aus. An (der Standard)
  beginnt ein Punch, der gedrückt wird, während die Szene spielt, an der nächsten
  Linie des **SNAP**-Rasters. Aus beginnt er sofort, und die Kopfzeile zeigt einen
  Magneten mit **OFF**. Punches enden immer sofort.

![Pad FX mit ausgeschaltetem Quantize](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** öffnet **Flex Beat**: Pad 1 ist Empty, die Pads 2–16 sind 15
Zeiteffekte auf dem Master. **K1** One Shot oder Loop, **K3** Mix, **B3** Quantize.

Sind **SEQ RECORD** an und die Szene spielt, werden die Pads, die du drückst, und der
Mix als Motion im Clip der gewählten Spur aufgenommen, auf den Lanes **FLEX BEAT**
und **FLEX MIX**. One Shot, Loop und Quantize werden nicht aufgenommen. Siehe
[Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Kompressor

Drück **SHIFT** + **Pad 5** für den Master-Kompressor. Er ist auch **B3** des Masters
im Mixer.

![Kompressor](../../images/screens/compressor.png)

- **K1** Attack, **K2** Release, **K3** Amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (leuchtet, solange der Kompressor arbeitet).
- Bei eingeschaltetem Sidechain wählen die Pads die Spur, die den Kompressor auslöst.
  Bei einem Kit drück den Drehregler, um ein einzelnes Pad zu wählen (zum Beispiel
  die Bassdrum).

Das Bild zeigt einen Takt: die Gain Reduction darüber und die Trigger-Schläge unten
entlang.

## Fader

Der Fader steuert den Regler, den du zuletzt auf der gewählten Spur gedreht hast: einen
Parameter der Engine, einen Effekt, einen Pad-Wert, den Pegel, das Pan oder einen Send.
Manche Seiten geben ihm eine eigene Aufgabe: den Pegel des gewählten Kanals im Mixer,
A nach B auf Knob FX, den Amount auf dem Kompressor, den Mix auf Flex Beat und den
Vorhörpegel im Sample-Browser.

Drück **SHIFT** + **Pad 9**, um die Seite **Fader** zu öffnen. Sie zeigt den Wert, dem
der Fader folgt, seinen Namen und den Fader. Drück **SHIFT** + **Pad 9** noch einmal,
um sie zu schließen.

![Die Fader-Seite](../../images/screens/fader.png)

- **K1**–**K3** sind die Lieblingswerte der Spur. Dreh einen, und der Fader übernimmt
  ihn. Jeder Regler auf jeder Seite tut dasselbe, solange der Fader nicht angeheftet
  ist.
- **B1** (**LOCK**) sperrt den Fader auf den Pegel des zuletzt gespielten Pads, auf
  jeder Seite außer dem Mixer, wo er weiterhin den Pegel des gewählten Kanals steuert.
  Regler und Fader-Ziele ändern ihn nicht. Bei einer Spur ohne Pads steuert er den
  Pegel der Spur. Die Sperre gilt für alle Spuren und liegt auch in Settings,
  **KNOBS**, Fader lock.
- **B2** (**PIN**) hält den Fader auf seinem aktuellen Ziel.
- **B3** (**FADER**) schaltet den Fader an oder aus.
- Dreh den Drehregler, um ein Fader-Ziel zu wählen. Das gewählte Ziel wird angeheftet:
  **B2** löst es. Bei einer Kit-Spur: Pad Level, Pad Pan, Pad Tune, Pad Attack, Pad
  Decay, Pad Cutoff, Kit Level. Bei jeder Spur: Mod Wheel, Track Level, Track Pan,
  Send A, Send B, Send C, Send D. Bei einer Plug-in-, Keygroup- oder MIDI-Spur: Pitch
  Bend, nach Mod Wheel.

Bei Pitch Bend ist die breite Mitte des Faders kein Bend. Wenn du deine Noten loslässt
und den Fader eine Sekunde ruhen lässt, federt der Bend zurück in die Mitte; führ den
Fader durch die Mitte zurück, um wieder zu biegen. Das Plug-in muss auf Pitch Bend
reagieren (Melodee Poly, PD und Chip tun es).

Das Licht des Faders zeigt den Wert. Ist **SEQ RECORD** an, nimmt der Fader Motion auf.

---

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI und Sync](midi-and-sync.md)
