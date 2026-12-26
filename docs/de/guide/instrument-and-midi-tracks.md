# Instrument- und MIDI-Spuren

Previous: [Plug-ins](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Audiospuren](audio-tracks.md)

## Stage auf einer Plug-in-Spur

| Taste | Seiten |
| --- | --- |
| **B1** | **PANEL** (ein Plug-in, das einen eigenen Bildschirm zeichnet), **PRESETS** (oder **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Halte auf einer Seite von **B1** die Taste **SHIFT** für die eigenen Tasten
des Plug-ins:

| Taste | Mit **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: die Plug-in-Auswahl |
| **B2** | **PRESETS**: die ganze Preset-Liste |
| **B3** | **TRANSPORT**: ob das Plug-in Play und Stop hört |

**PRESETS**: die Presets des Plug-ins. Der Name des laufenden ist groß, mit
dem davor und dem danach in den Ecken. Dreh den Drehregler, um das nächste zu
laden; es lädt, wenn du aufhörst zu drehen. Drück den Drehregler für die
ganze Liste. Ein Plug-in ohne Presets zeigt stattdessen **PLUG-IN**: seinen
Namen, sein Format und wie viel von jedem Audioblock es braucht.

**K1**–**K3** sind bei jedem Plug-in dieselben drei Regler und wirken auf das,
was es spielt:

- **K1** (**FILTER**): links von der Mitte ein Tiefpass, rechts davon ein
  Hochpass, in der Mitte aus.
- **K2** (**ECHO**): wie viel in ein Echo mit punktierten Achteln im Tempo
  geht.
- **K3** (**SPACE**): wie viel in einen Hall geht.

Die Wiederholungen des Echos und die Hallfahne klingen weiter, wenn du ihren
Regler zurückdrehst. Die Regler werden mit der Spur gesichert und nehmen als
Motion auf. **ERASE** + Regler setzt einen zurück auf aus.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: die eigene Seite des Plug-ins, wenn es eine zeichnet (siehe
[Der eigene Bildschirm eines Plug-ins](plug-ins.md#der-eigene-bildschirm-eines-plug-ins)).
Sie ist die erste Seite unter **B1**; ein Plug-in ohne eine beginnt auf
**PRESETS**.

**EDIT**: alle Parameter des Plug-ins. Dreh den Drehregler oder drück
**−** / **+**, um durch sie zu gehen. Wenn du ein Plug-in wählst, öffnet sich
diese Seite, oder **PANEL**, sobald das Plug-in offen ist und einen eigenen
Bildschirm zeichnet.

Lautstärke, Panorama und Sends der Spur findest du im
[Mixer](mixer-and-effects.md#der-mixer).

**ARP**: **K1** Modus (Up, Down, Up-down, Random, Order), **K2** Rate (1/4 bis
1/64T), **K3** Oktaven (1–4). **SHIFT** + **K1** Gate, **SHIFT** + **K2**
schaltet den Arpeggiator ein oder aus, **SHIFT** + **K3** Hold. Der
Arpeggiator ist von **NOTE REPEAT** getrennt: Note Repeat spielt auf jedem
Schritt alle gehaltenen Pads zusammen. Das Licht der Seitentaste leuchtet,
solange der Arpeggiator an ist.

![ARP](../../images/screens/stagearp.png)

**CHORD**: Ein Pad spielt einen Akkord aus der Skala. **K1** Typ (Triad,
Dia 7, Sus2, Sus4, Power, Dia 9), **K2** Voicing (Close, Open, Drop 2,
Spread), **K3** Umkehrung. **SHIFT** + **K1** schaltet Akkorde ein oder aus.
**SHIFT** + **K3** Hold. Das Licht der Seitentaste leuchtet, solange Akkorde
an sind.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** ist die letzte Seite auf **B2** einer Plug-in-, Keygroup- oder
MIDI-Spur. Sie enthält eine Kette von bis zu vier Effekten, die die Noten der
Spur ändern, bevor sie ihren Sound oder ihren MIDI-Ausgang erreichen. Die
Noten laufen von links nach rechts durch die Effekte, nach **CHORD**, **ARP**
und **NOTE REPEAT**. Clips, Pads und MIDI-Eingang spielen alle durch die
Kette. Ein Kit hat die Seite auch, mit einigen Unterschieden (siehe
[MIDI FX auf Kits](#midi-fx-auf-kits)).

Ein Effekt ist einer der vier eingebauten unten oder ein Plug-in (siehe
[MIDI-FX-Plug-ins](plug-ins.md#midi-fx-plug-ins)).

Das Licht der Seitentaste leuchtet, solange ein Effekt in der Kette an ist.

1. Drück **B2**, bis **MIDI FX** erscheint.
2. Drück den Drehregler auf dem **+**.
3. Dreh den Drehregler zu einem Effekt und drück **B3** (**ADD**) oder den
   Drehregler. **Plug-ins** öffnet die Liste der MIDI-FX-Plug-ins. **B1**
   (**BACK**) schließt die Liste.
4. Stell den Effekt mit **K1**–**K3** ein.

| Bedienung | Wirkung |
| --- | --- |
| **K1**–**K3** | Die Werte des Effekts. **SHIFT**: seine zweite Zeile. |
| **ERASE** + Regler | Der Wert zurück auf seinen Standard |
| **−** / **+** | Der Effekt davor oder danach, und das **+** |
| Drehregler drücken | Die ganze Seite des Effekts. Drück noch einmal oder drück **B2**, um sie zu schließen. |
| **SHIFT** + Drehregler drücken | Das Fenster des Effekts: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Ein Plug-in hat außerdem **TRANSPORT**, und **PRESETS**, wenn es welche hat. |
| **MUTE** antippen | Effekt aus oder an |
| **ERASE** antippen | Den Effekt entfernen |
| **SHIFT** + **ERASE** | Den Effekt kopieren, hinter sich selbst eingefügt |

| Effekt | K1 | K2 | K3 | Mit **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms zwischen den Noten | **DIR**: Up, Down oder Alternate | **TILT**: Velocity-Änderung von der ersten Note zur letzten, −100 bis 100 % | Keine |
| **ECHO** | **TIME**: 1/32 bis 1/1, mit Triolen und punktiert | **REPEATS**: 1–8 | **DECAY**: Velocity, die bei jeder Wiederholung verloren geht, 0–100 % | **K1** **PITCH**: −12 bis +12 Halbtöne bei jeder Wiederholung. **K2** **GATE**: längste Wiederholung, 10–100 % von **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down oder Drop | **KEY**: Project oder C bis B | **SCALE**: Project oder eine Skala | **K1** **MOVE**: −14 bis +14 Stufen entlang der Skala, nach **MODE**. **K2** **HOME**: die Taste, die in **Steps** den Grundton spielt |
| **RANDOM** | **VELOCITY**: größte Änderung nach oben oder unten, 0–100 % | **CHANCE**: wie oft eine Note spielt, 0–100 % | **OCTAVE**: wie oft eine Note um Oktaven springt, 0–100 % | **K1** **RANGE**: der größte Sprung, 1–3 Oktaven nach oben oder unten |

**STRUM** spielt die Noten eines Akkords nacheinander, in der Reihenfolge der
Tonhöhe. Die erste Note wird nicht verzögert. Eine Note bis zu 30 ms nach der
ersten gehört zum Akkord. **DIR** auf **Alternate** wechselt bei jedem Akkord
die Richtung. Eine einzelne Note zählt als Akkord und wechselt deshalb auch
die Richtung.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** wiederholt jede Note im Tempo. Jede Wiederholung ist so lang wie die
Note, höchstens **GATE**. Das Bild zeigt seine ganze Seite.

![ECHO's full page](../../images/screens/stagemidifxechopage.png)

**SCALE** spielt die Spur in einer anderen Tonart und Skala. **KEY** und
**SCALE** legen fest, was du hörst. **Project** ist die Tonart und Skala, die
auf [Keys](#keys) eingestellt sind. Das Bild zeigt, welche Taste welche Note
spielt.

- **Steps**: Jede Taste spielt die nächste Note der Skala, auch die schwarzen
  Tasten. Nimm es, wenn die Pads oder die Tastatur alle zwölf Noten spielen.
  Zwölf Tasten decken mehr als eine Oktave ab: Bei einer Skala mit sieben Noten
  sind eine Oktave auf den Tasten eine Oktave und fünf Noten der Skala.
  **HOME** ist die Taste, die den Grundton spielt. Tasten weit von **HOME**
  sind stumm, weil ihre Noten über den Bereich von MIDI hinausgehen würden.
  In einem neuen **SCALE** spielt Pad 1 den Grundton. Nachdem du die Oktave
  der Spur mit **−** / **+** oder ihre Transposition geändert hast, stell
  **HOME** oder **MOVE** neu ein.
- **Convert**: für Pads und Clips, die schon in Tonart und Skala des Projekts
  sind. Jede Note wird zur gleichen Stufe der neuen Tonart und Skala: Eine
  Melodie in C-Dur spielt in c-Moll. Es liest die Noten in der Tonart des
  Projekts, also lass die Transposition der Spur auf 0. Zwei Tasten können
  dieselbe Note spielen, wenn eine nicht in der Skala des Projekts liegt oder
  wenn die beiden Skalen nicht gleich viele Noten haben.
- **Nearest**, **Up** und **Down** verschieben nur die Noten, die nicht in der
  Skala sind, auf eine, die darin ist. Zwei Tasten können dann dieselbe Note
  spielen. **Nearest** geht nach unten, wenn zwei gleich nah sind. **Drop**
  lässt die Note weg.

**MOVE** verschiebt das Ergebnis entlang der Skala: +2 ist bei einer Skala
mit sieben Noten eine Terz nach oben. Ein neues **SCALE** beginnt in
**Steps**, wenn die Skala des Projekts Chromatic ist, sonst in **Convert**.
Auf dem Layout Drums tut **SCALE** nichts, und allein lässt es das Licht der
Seitentaste nicht leuchten.

![SCALE in Steps](../../images/screens/stagemidifxscale.png)

![SCALE in Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** ändert jede Note eines Akkords einzeln.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- MIDI FX ändern nie einen Clip. Bei ausgeschalteten oder entfernten Effekten
  spielt die Spur die Noten des Clips, wie sie sind.
- **SEQ RECORD** schreibt die Noten vor den MIDI FX, mit denen von **ARP** und
  **NOTE REPEAT**.
- MIDI-Datei-, Live-Set- und MPC-Exporte schreiben Noten ohne MIDI FX. Die
  Prints einer Plug-in-Spur in einem Live-Set- oder MPC-Export haben den Sound
  mit MIDI FX.
- Eine eingefrorene Spur hat den Sound mit MIDI FX. Wenn du die Kette änderst,
  fragt es zuerst **Unfreeze track N?** (siehe
  [Eine Spur einfrieren](tracks.md#eine-spur-freezen)).
- Auf einer Spur mit MIDI FX geht eine Note, die du von Hand spielst, bis zu
  3 ms später per MIDI hinaus.
- Solange ein Effekt an ist, beendet **STOP** auch eine Note, die du von Hand
  hältst, auf einem Kit ein Note-On-Pad.

### MIDI FX auf Kits

Die Seite **MIDI FX** eines Kits ist die fünfte auf **B2**, nach **CLOUD**. In
Basic kommt sie direkt nach **PLAY**. Ihre Effekte gehören dem ganzen Kit, nicht
einem Pad. Auf dieser Seite wechseln **−** / **+** zwischen den Effekten und
ändern die Bank nicht.

![STRUM on a kit, with a plug-in after it](../../images/screens/stagekitmidifx.png)

- Die Pads A01 bis F12 laufen durch die Effekte. Die Pads F13 bis H16
  spielen daran vorbei, unverändert.
- **STRUM** spielt gleichzeitig geschlagene Pads nacheinander, in
  Pad-Reihenfolge: **DIR** auf **Up** beginnt beim tiefsten Pad, **Down** beim
  höchsten, und **Alternate** wechselt jedes Mal die Richtung.
- **ECHO** hat kein **PITCH**, **RANDOM** hat kein **OCTAVE** und kein
  **RANGE**, und **SCALE** steht nicht in der Liste. Auf einem Kit ist eine
  andere Note ein anderes Pad.
- Ein Schlag behält seine Tonhöhe, seinen Filter und seinen Slice und den
  Sound, den sein Schritt hat. Die Wiederholungen von **ECHO** haben sie
  auch.
- Ein One-Shot-Pad, das in einer Schleife läuft, stoppt bei seinem nächsten
  Schlag, also schaltet jede Wiederholung von **ECHO** es aus oder an.
- Ein Plug-in spielt die Pads A01 bis F12 mit den Noten 36 bis 127: 36 ist
  A01, 52 ist B01. Seine eigenen Noten spielen die Pads, wie sie eingestellt
  sind. Ein Schlag, den es mit derselben Note und zur selben Zeit weitergibt,
  behält seine Tonhöhe, seinen Filter, seinen Slice und den Schrittsound; einer,
  den es verzögert, spielt das Pad, wie es eingestellt ist.
- Die eigenen Noten eines Plug-ins sind im Mixdown und in den Stems des Songs.
  Sie sind nicht in den Exporten MIDI-Datei, Live Set und MPC.
- Eine Spur, die zu einem Kit wird, verliert ihre MIDI FX, zum Beispiel eine
  Keygroup-Spur, auf die du ein MPC-Kit lädst.

![RANDOM on a kit](../../images/screens/stagekitmidifxrandom.png)

Grenzen, solange die MIDI FX eines Kits an sind:

- Wenn zwei Pads einer Mute-Gruppe auf demselben Schritt spielen und eines
  davon hinter F12 liegt, hörst du das bis F12.
- Solange ein Plug-in in der Kette an ist und Noten sendet, hält ein
  Note-On-Pad jeweils eine Tonhöhe. In **16 LEVELS** beendet eine zweite
  Tonhöhe die erste.
- Ein Plug-in, das eine Note nicht beendet, lässt ein Note-On-Pad klingen.
  Drück **STOP**, schalte die Spur stumm oder schalte das Plug-in auf Bypass,
  um sie zu beenden.
- Solange ein Plug-in mit Latenz an ist, klingen die Pads F13 bis H16 früher
  als der Rest.

### FX

**FX**: die Effektkette der Spur. **K1**–**K3** stellen den Effekt im Bild
ein; halte **SHIFT** für seine zweite Zeile. **−** / **+** gehen zum Effekt
davor oder danach und zum **+**. Drück den Drehregler auf einem Effekt, um ihn
auf der Kettenseite der Spur zu bearbeiten (jede Zeile und der eigene
Bildschirm eines Plug-ins); **SAMPLE** führt zurück zu Stage. Drück ihn auf dem
**+**, um die Effektauswahl zu öffnen: Sobald du einen Effekt hinzufügst oder
**B1** (**BACK**) drückst, kommst du zurück zu Stage. Tipp **MUTE** an, um den
Effekt aus- oder einzuschalten, und **ERASE**, um ihn zu entfernen;
**SHIFT** + **ERASE** kopiert ihn. Das sind die FX-Tasten des Mixers (siehe
[FX](mixer-and-effects.md#fx)).

## Keygroup-Spuren

Eine Keygroup-Spur spielt ein Instrument über ihre Pads und Tasten: eine SFZ,
ein MPC-Keygroup-Programm, eine EXS, ein DecentSampler-Preset, ein
SoundFont-Preset oder ein einzelnes Sample. Ihre Pads spielen Noten, wie auf
einer Plug-in-Spur.

So legst du eine an: Wähle eine leere Spur, dreh zu **Keygroup** und drück
den Drehregler. Wähle das Instrument oder Sample im Browser. **SAMPLE SELECT**
auf der Spur öffnet den Browser wieder, um es zu ändern. **B2** (**PREVIEW**)
spielt jedes Sample, Programm oder Instrument, wenn du darauf gehst, wie auf
einem Kit. Der Fader stellt die Lautstärke der Vorschau ein. Perfect'OS behält
beides, wenn du neu startest.

| Taste | Seiten |
| --- | --- |
| **B1** | **TRIM** (**ZONES** bei einem Instrument), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES on a keygroup track](../../images/screens/keygroupzones.png)

**TUNE** verschiebt jede Note. **AMP ENV** und **FILT ENV** haben die
**SHIFT**-Zeile eines Kit-Pads: **SHIFT** + **K1** Sustain, **SHIFT** + **K2**
Decay vom Anfang oder vom Ende, **SHIFT** + **K3** das Release (im Modus Note
On der Decay).

Der Fader beginnt auf der Lautstärke des Sounds und kann Pitch Bend annehmen.
Auch das Pitch Wheel und das Sustain-Pedal einer MIDI-Tastatur spielen es.

In einem MPC-3-Export ist eine Keygroup-Spur eine MPC-Keygroup-Spur, und die
Keygroup-Spuren eines MPC-3-Projekts öffnen sich als Keygroup-Spuren.

### Die Note eines einzelnen Samples

Wenn ein Sample geladen oder aufgenommen wird, findet Perfect'OS die Note, die
es hält: eine Basslinien-Note, eine gesungene Note, eine Synth-Note oder den
Grundton eines Akkord-Stabs. Eine Keygroup-Spur mit genau diesem Sample spielt
es in seiner eigenen Tonhöhe auf der Taste dieser Note, zwischen G3 und F#4.
Die Pads und eine MIDI-Tastatur spielen dann die Noten, die sie nennen.

1. Leg eine Keygroup-Spur an und lade eine Bassnote, in E gespielt.
2. Spiel E4 auf den Pads oder einer MIDI-Tastatur. Das Sample spielt, wie
   aufgenommen.
3. Spiel D4. Das Sample spielt einen Ton tiefer.

- Ein Drum-Schlag, eine Phrase, ein Geräusch oder eine gleitende Tonhöhe hat
  keine Note. Es spielt in seiner eigenen Tonhöhe auf C4 (Note 60).
- Ein Instrument (SFZ, Programm, EXS, DecentSampler, SoundFont) behält die
  Noten, die in seiner Datei stehen.
- Samples in Projekten, die mit älteren Versionen gesichert wurden, spielen
  wie früher auf C4.
- **TUNE** verschiebt das Sample von dort aus.
- Ein MPC-3-Export spielt das Sample ab derselben Note.

### Ein Plug-in automatisch sampeln

Auto sample spielt eine Plug-in-Spur Taste für Taste und nimmt jede Note auf.
Das Ergebnis ist ein MPC-Keygroup-Programm auf einer neuen Keygroup-Spur, das
fast keine CPU braucht und sich auf MPC One, Live, Key, X, Force und MPC Beats
öffnet.

1. Wähle die Plug-in-Spur und stell den gewünschten Sound ein.
2. Drück **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** noch einmal
   schließt das Fenster.
3. Warte auf die Prüfung (**CHECKING**, ein paar Sekunden). Sie spielt ein paar
   Noten und findet heraus, was das Plug-in ist. Solange das Plug-in noch
   öffnet, zeigt das Fenster **OPENING** und startet die Prüfung, sobald es
   bereit ist; **WAITING** bedeutet, dass ein Print läuft.
4. Stell die Karten ein. **B2** (oder der Drehregler) zeigt die nächste Zeile.
5. Drück **B3 SAMPLE** (oder drück den Drehregler). Um jede Note stattdessen
   auf ein Pad eines Kit-Instruments zu legen, halte **SHIFT**: **B3** heißt
   dann **TO PADS** (siehe
   [Auto sample auf Pads](#auto-sample-auf-pads)).

| Zeile | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: tiefste Note | **HIGH**: höchste Note | **STEP**: Halbtöne zwischen den Noten, 1–24 |
| **NOTE** | **LAYERS**: Velocity-Layer, Auto oder 1–8 | **HOLD**: wie lange jede Taste gehalten wird (bis 20 s), oder Auto | **TAIL**: längstes gemessenes Release |
| **SOUND** | **TAP**: Pre FX oder Post FX | **LOOP**: Auto, On oder Off | **LEVEL**: wie gespielt, oder lauteste bei −1 dB |

![The AUTO SAMPLE sheet](../../images/screens/autosample.png)

Unter den Tasten zeigt das Fenster, wie viele Samples es macht, die Tasten,
etwa wie lange das Sampeln dauert (**TIME**, sobald die Prüfung das Plug-in
gespielt hat) und das Meiste, was es auf der Karte belegt (**CARD**).

Die Pads spielen das Plug-in, damit du den Sound zuerst ausprobieren kannst;
**−** / **+** verschieben ihre Oktave. Während es sampelt, leuchten die
Markierungen über den Tasten, sobald eine Note fertig ist, und die Note, die
gerade aufgenommen wird, wird beim Spielen gezeichnet: der gehaltene Teil,
dann das Release. **B1 CANCEL** stoppt es und löscht, was entstanden ist.

Wenn es fertig ist, liegt das Programm in
**PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: die Spurdatei für MPC 3. Der Browser von Perfect'OS zeigt
  diese.
- **<name>_[TrackData]**: die Samples, und **<name>.xpm**, das Programm für
  einen MPC mit Version 2 und MPC Beats. Um es dort zu nutzen, kopiere den
  ganzen Ordner **<name>** und lade die .xpm aus **<name>_[TrackData]**. Eine
  .xpm enthält pro Keygroup 4 Velocity-Layer. Bei mehr spielt jedes ihrer 4
  die Velocities von zwei (8 Layer: die Layer 2, 4, 6 und 8). Die .xty und die
  Keygroup-Spur in Perfect'OS haben alle.

Die erste leere Spur wird zu einer Keygroup-Spur mit den Clips, Song-Clips,
dem Mix und dem Pitch Bend der Plug-in-Spur. Mit **TAP** auf Pre FX bekommt
sie auch die Effekte der Plug-in-Spur (nicht Plug-in-Effekte); bei Post FX
stecken die Effekte in den Samples. Die Plug-in-Spur bleibt, wie sie war.
**SHIFT** + **−** macht die neue Spur rückgängig; die Dateien bleiben auf der
Karte.

Die Prüfung stellt das für dich ein; der Chip des Fensters zeigt den Typ:

| Gefunden | Was Auto sample tut |
| --- | --- |
| **KEYS** | Sampelt jede **STEP**-te Taste, wie eingestellt. |
| **MONO** | Das Programm spielt jeweils eine Note und gleitet wie das Plug-in (**GLIDE** zeigt die Zeit). **Mono, legato**: Eine Taste, die gedrückt wird, während eine andere gehalten wird, trägt die Note weiter. **Mono, retrigger**: Sie startet die Note neu. |
| **SPLIT** | Das Plug-in hat zwei Sounds nebeneinander auf der Tastatur (einen Bass unter einem Lead). Eine Linie auf den Tasten zeigt, wo der obere beginnt. Jede Seite wird für sich geprüft und bekommt ihr eigenes Mono- oder Poly-Spiel, Hold, Loops, Release und Velocity-Verhalten. |
| **DRUMS** | Sampelt jede Taste, die einen Sound macht, ein Sample je Taste. **STEP** wird nicht benutzt. Jeder Drum-Sound spielt ganz, egal wie kurz du tippst. |
| **VELOCITY** | Wie viele Velocity-Layer der Sound braucht: **Tone, 5 layers**, wo sich sein Klang mit der Velocity ändert, **Accent at 101**, wo er springt (dort beginnt ein Layer), **Level only**, wo sich nur seine Lautstärke ändert (ein Layer: die Velocity der Keygroup folgt ihr). **LAYERS** auf Auto nimmt so viele, bis zu 8. |
| **TAKES ×3** | Jede Taste wird dreimal aufgenommen, und das Programm spielt sie der Reihe nach. |
| **LOOPS** | Der Sound klingt weiter, solange eine Taste gehalten wird, also läuft jede Note in einer Schleife und spielt so lange weiter, wie du das Pad hältst. Mit **LOOP** auf Auto folgt das der Prüfung; stell es auf On oder Off, um selbst zu wählen. |
| **HOLD Auto** | Ein gleichmäßiger Sound wird 2 s gehalten. Ein Sound, der sich beim Halten bewegt (ein langsamer LFO, verstimmte Oszillatoren), wird 8 s gehalten und bekommt eine lange Schleife, damit seine Bewegung weitergeht. Ein Sound, der ausklingt, wird gehalten, bis er verklungen ist. |

Auf einer Keygroup-Spur aus einem **MONO**-Programm tut eine Taste, die
gedrückt wird, während eine andere gehalten wird, was das Plug-in tat: Sie
trägt die Note auf die neue Taste weiter (Legato) oder startet die Note neu
(Retrigger). Lass diese Taste los, während die erste noch gehalten wird, und
die Note geht zurück zur ersten. Ein **Slide**-Schritt trägt die Note immer
weiter, auf jeder Keygroup-Spur. Das Gleiten wird im Programm gesichert,
also funktioniert es auch auf einem MPC. MPC-3-Exporte stellen **Mono Retrig**
passend ein. Ein MPC mit Version 2 hat keine solche Einstellung und startet
die Note immer neu.

- Jede Taste deckt die Noten bis zur Mitte zur nächsten gesampelten Taste ab.
- **LOOP** findet eine Schleife im gehaltenen Teil jeder Note und blendet sie
  über, sodass Pads und Orgeln aushalten. Sounds, die sich beim Halten
  bewegen, bekommen eine Schleife von mehreren Sekunden. Sounds, die beim
  Halten ausklingen (Zupfklänge, eine 303), werden bei Auto nicht in einer
  Schleife gespielt; stell **LOOP** auf On, um sie zu halten.
- Wenn du eine Taste loslässt, klingt die Note aus wie die des Plug-ins:
  Auto sample misst, wie schnell das Plug-in abfällt und wie viel davon
  nachklingt (Echos, Hall), und stellt das Release des Programms passend ein.
  Ein Sound, der nachklingt, spielt als zwei Keygroups über denselben Tasten,
  eine mit dem kurzen Release und eine mit dem langen.
- **VEL**, in der Zeile über den Karten, zeigt die 16 Schläge der Prüfung auf
  einer Taste, von weich bis hart, jeder Balken so hoch wie sein Klang. Die
  Layer wechseln zwischen kräftig und blass; die eines Accents sind
  bernsteinfarben. Jeder Layer wird mit seiner höchsten Velocity
  aufgenommen.
- **LEVEL** beginnt mit wie gespielt: Die Keygroup-Spur ist so laut wie die
  Plug-in-Spur mit denselben Einstellungen. Bei −1 dB wird jedes Sample um
  denselben Betrag angehoben (das lauteste auf −1 dB), sodass die
  Velocity-Layer ihr Gleichgewicht behalten.
- Das Programm folgt der Velocity so weit wie das Plug-in. Ein Plug-in, das
  jede Note mit einer Lautstärke spielt, ergibt ein Programm, das dasselbe tut.
- Eine Taste, bei der das Plug-in keinen Sound macht, wird weggelassen.
- Ein Sample, das auf beiden Seiten gleich ist (ein Mono-Synth), wird als
  Mono-WAV gesichert. Es braucht halb so viel Platz auf der Karte und im
  Speicher und klingt gleich.

Manches können Samples nicht halten, also hat das Programm es nicht:

- Was das Modwheel, Aftertouch und andere Controller im Plug-in tun.
- Bewegung, die dem Tempo folgt (ein Arpeggio, ein synchroner LFO oder
  Delay). Sie wird mit dem Tempo aufgenommen, in dem gesampelt wurde.
- Mehr als ein Split. Einer wird gefunden; ein Plug-in mit drei Sounds
  nebeneinander bekommt zwei.
- Auf einem MPC schneidet die Mono-Seite eines Splits ihre letzte Note ab,
  gleitet aber nicht, und ein Programm spielt als Ganzes mono oder poly. In
  Perfect'OS spielt jede Seite wie das Plug-in, außer das Programm hat mehr als
  4 Velocity-Layer: Die Spur spielt dann die .xty, wo die Mono-Seite auch
  nicht gleitet.

### Ein externes Instrument automatisch sampeln

Auto sample funktioniert auch auf einer MIDI-Spur. Perfect'OS spielt das
Instrument per MIDI und nimmt seinen Sound von einem Eingang auf. Das läuft in
Echtzeit: Jede Note spielt für ihr Hold und ihr Release.

1. Schließ das Instrument an: MIDI vom MPC (die Buchse MIDI Out oder USB) und
   sein Audio an die rückseitigen Eingänge.
2. Wähle die MIDI-Spur und spiel die Pads, um zu prüfen, ob das Instrument
   antwortet.
3. Drück **SHIFT** + **Pad 11** (Resample).
4. Stell in der Zeile **SOUND** **SOURCE** (**K1**) auf den Eingang, an dem das
   Instrument hängt: Rear, Rear L, Rear R, Mic oder USB. Es beginnt bei Rear.
5. Spiel ein Pad und beobachte die **IN**-Anzeige. Bernstein ist nah am
   Übersteuern: Dreh das Instrument leiser.
6. Stell die anderen Karten wie bei einem Plug-in ein und drück **B3 SAMPLE**.

![The AUTO SAMPLE sheet on a MIDI track](../../images/screens/autosamplemidi.png)

Perfect'OS hört zuerst einmal auf den Eingang, ohne dass etwas spielt, und
spielt dann eine kurze Note, um zu messen, wie lange das Instrument zum
Antworten braucht. Die Prüfung (**CHECKING**) folgt, und das Sampeln beginnt
direkt danach, ohne den Eingang noch einmal abzuhören. Jedes Sample beginnt
dort, wo sein Sound beginnt.

- Spiel das Instrument nicht, während es sampelt. **PLAY** zu drücken stoppt
  es.
- **SOURCE** ist der eigene Audioeingang der Spur (die Seite **AUDIO** in Edit;
  siehe
  [Das Instrument über die Spur hören](#das-instrument-über-die-spur-hören)),
  du hörst das Instrument also über die Spur. Die Quelle von Input Config wird
  nicht benutzt und ändert sich nicht; ihr Gain gilt.
- **No sound at the input** (**NO SOURCE**, wenn keine eingestellt ist):
  Prüfe die Kabel, den MIDI-Kanal und **SOURCE**.
- **The input is not quiet**: Vor der ersten Note klingt oder brummt etwas am
  Eingang.
- **G#3 clips** (die genannte Taste): Das Instrument hat auf dieser Taste
  Vollaussteuerung erreicht, drei Samples hintereinander oder mehr. Dreh das
  Instrument leiser und sampel noch einmal. Eine Spitze, die für ein oder zwei
  Samples die Vollaussteuerung berührt, bleibt erhalten.
- Wenn das Sampeln stoppt, bleibt der Grund oben im Fenster in Bernstein
  stehen, mit der Taste, auf der es gestoppt hat, in Bernstein auf den Tasten,
  bis du noch einmal **SAMPLE** drückst.
- Das Programm kommt auf die erste leere Spur als Keygroup-Spur mit den Clips,
  Song-Clips und dem Mix der MIDI-Spur. Die MIDI-Spur bleibt, wie sie war.

### Auto sample auf Pads

Wie der Auto-Sampler von DFOS kann Perfect'OS jede gesampelte Note auf ein
eigenes Pad eines neuen Kits legen, statt eine Keygroup zu machen. Das
funktioniert auf einer Plug-in-Spur und auf einer MIDI-Spur.

1. Öffne das Fenster AUTO SAMPLE und stell es ein wie oben.
2. Halte **SHIFT**. **B3** heißt jetzt **TO PADS**.
3. Drück **SHIFT** + **B3** (oder **SHIFT** + Drehregler drücken).

Das Sampeln ist dasselbe. Dann wird die erste leere Spur zu einem Kit, nach
dem Programm benannt. Jede Note kommt auf ein eigenes Pad, die tiefste Note auf
Pad A01, dann von dort aufwärts. Hat eine Note mehrere Velocity-Layer, wird
ihr lautester benutzt. Der Kopf sagt, wie viele Pads gefüllt wurden.

Das passt zu einer Drum Machine, die Sound für Sound gesampelt wird (eine
MIDI-Note je Sound, **STEP** auf 1), oder zu Synth-One-Shots. Die Samples
bleiben mit dem Programm in **PerfectOS/Samples/Keygroups/<name>/**. Ohne leere
Spur werden die Dateien gesichert und es entsteht kein Kit.

## Keys

Halte **SAMPLE** auf einer Instrumentspur, um **Keys** zu sehen. Die 16 Pads
füllen den Bildschirm. Jedes Pad zeigt seine Note und seine Stufe in der
Skala. Grundtöne haben die Farbe der Spur. Solange du **SAMPLE** hältst,
stellt **K1** den Grundton, **K2** die Skala und **K3** das Pad-Layout ein.

![Keys](../../images/screens/keys.png)

- **K1**: Grundton. **K2**: Skala. **K3**: Layout (Scale, Chromatic, Chords,
  16 Levels, Drums oder Prog). Chromatic spielt jeden Halbton ab dem Grundton,
  also hat es kein **K2**. Drums legt die Pads wie bei einem Kit aus, nur mit
  **K3**; siehe
  [Drum-Machine-Plug-ins](plug-ins.md#drum-machine-plug-ins). Prog spielt
  Akkordfolgen; siehe [Akkordfolgen](#akkordfolgen).
- **−** / **+**: Oktave.
- **SHIFT** + **K3**: Die Pads um −12 bis +12 Halbtöne transponieren.
- Drehregler drücken: Edit öffnen.

Tonart und Skala gehören zum Projekt. Das Layout gehört zu jeder Spur. Wie du
die Skala auf den weißen Tasten einer MIDI-Tastatur spielst, steht unter
[Die Skala auf den weißen Tasten spielen](midi-and-sync.md#die-skala-auf-den-weißen-tasten-spielen).

## Akkordfolgen

Der schnellste Weg zu Akkorden, auf jeder Spur außer einer Audiospur oder einer
mit dem Layout Drums: Halte **16 LEVELS** und drück **B2** (**CHORDS**). Die
Pads spielen dann die Akkordfolge der Spur. Halte **16 LEVELS** noch einmal
für **B2** (**FILE**), die Folgedateien auf der Karte, und **B3** (**SET**),
um eigene Akkorde zu machen. Siehe
[16 Levels](kits-and-sampling.md#16-levels). Das **HERE** im Menü des
Drehreglers auf Stage hat auch **CHORDS** und **CHORD FILE**.

Das Layout **Prog** spielt eine Akkordfolge: Jedes Pad spielt einen Akkord.
Perfect'OS liest MPC-3-Folgedateien (`.progression`). Eine Folge hat bis zu
48 Akkorde, 16 in jeder der Pad-Bänke A bis C.

![Prog layout](../../images/screens/keysprog.png)

1. Halte **SAMPLE** auf einer Instrumentspur, um **Keys** zu sehen.
2. Dreh **K3** auf **Prog**.
3. Dreh den Drehregler, um eine Folge zu wählen. Ihr Name erscheint auf dem
   Bildschirm.
4. Spiel die Pads. Drück **PAD BANK** für die Bänke B und C.

Der Akkord, der in der Datei als Grundton markiert ist, hat die Farbe der Spur.
Ein Pad ohne Akkord ist dunkel.

| Bedienung | Wirkung |
| --- | --- |
| Drehregler | Die Folge wählen |
| **K1** | Tonart. Alle Akkorde wandern in die neue Tonart. |
| **K2** | Voicing: File (wie in der Datei), Close, Open oder Spread |
| **K3** | Layout |
| **−** / **+** | Oktave |
| **PAD BANK** | Bänke A–C |

Perfect'OS sucht Folgen in diesen Ordnern auf der SD-Karte und in ihren
Unterordnern bis vier Ebenen tief (zum Beispiel ein Ordner für jedes Genre):

- `PerfectOS/Progressions` (deine eigenen Folgen)
- `Progressions`
- `PerfectOS/Samples/Expansions` (in den Ordnern jeder Expansion)

### Eigene Akkorde machen

1. Stell auf **Keys** **K3** auf Scale, Chromatic oder Chords.
2. Halte die Pads des Akkords. **B2** zeigt **STORE**.
3. Drück **B2**. Das Layout wechselt zu **Prog**. Leere Pads sind umrandet.
4. Drück das Pad für den Akkord. Zum Abbrechen drück **B1** (**BACK**).

![Store a chord](../../images/screens/keysprogstore.png)

Perfect'OS sichert die Folge in `PerfectOS/Progressions` auf der SD-Karte. Eine
neue Folge heißt Mine 1, Mine 2 und so weiter. Wenn du einer Folge aus einem
anderen Ordner einen Akkord hinzufügst, sichert Perfect'OS die geänderte Kopie
in `PerfectOS/Progressions` und ändert die Originaldatei nicht.

Das Projekt behält die Folge jeder Spur, ihre Tonart und ihr Voicing.

## MIDI-Spuren

Eine MIDI-Spur sendet ihre Pads, Clips und ihren Arpeggiator auf einem eigenen
Port und Kanal an ein externes Instrument.

So legst du eine an: Wähle eine leere Spur, dreh zu **MIDI** und drück den
Drehregler. Dreh zu **Out jack**, **USB-C** oder **All USB** und drück noch
einmal.

| Taste | Seiten |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: öffnet die Edit-Seiten. |

**DEVICE**: **K1** Port (die MIDI-Out-Buchse, USB-C, alle USB-Geräte oder ein
USB-Gerät mit Namen), **K2** Kanal. Das Bild zeigt die Noten, die hinausgehen.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: Bank MSB, Bank LSB und Programmnummer. Perfect'OS sendet sie, wenn
sie sich ändern und wenn die Spur lädt. **Off** sendet keine. Das Bild zeigt
die 128 Programme, sechzehn pro Reihe, mit dem gesendeten hell; die Karten
nennen die Zahlen.

**EDIT** (**B3**): jede Seite der MIDI-Spur (siehe
[Edit-Seiten auf einer MIDI-Spur](#edit-seiten-auf-einer-midi-spur)). Drück
**SAMPLE**, um zurück zu Stage zu gehen.

**CC**: drei MIDI-CCs auf **K1**–**K3**. **SHIFT** + Regler legt fest, was der
Regler sendet: eine CC-Nummer, einen 14-Bit-CC, Pitch Bend, Channel Pressure
oder einen NRPN. Reglerbewegungen nehmen als Motion auf. Jeder Controller zeigt
seinen General-MIDI-Namen über einem Balken mit seinem Wert; die Karten nennen
die Zahlen.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** sampelt das Instrument in ein Keygroup-Programm; siehe
[Ein externes Instrument automatisch sampeln](#ein-externes-instrument-automatisch-sampeln).
Wie MIDI-Spuren entworfen wurden, steht in den
[Entwurfsnotizen zu MIDI-Spuren](../../MIDI_TRACKS.md).

### Edit-Seiten auf einer MIDI-Spur

Drück auf Stage **B3** (**EDIT**). **B1** und **B3** gehen zur Seite davor und
danach. **B2** (**MAP**) listet jede Seite auf: Dreh den Drehregler zu einer
und drück, um sie zu öffnen. Auf einer Seite mit zwei Kartenzeilen wechselst du
die Zeilen mit dem Drehregler.

| Seite | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: −50 bis +50 ms. − sendet die Noten des Clips entsprechend früher, für ein Instrument, das man zu spät hört (eines am Computer: etwa −12 ms); + später. Was du spielst, geht sofort hinaus (mit MIDI FX bis zu 3 ms später), später nur bei einem Delay mit + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Zweite Zeile: das eigene Programm dieses Clips, gesendet, wenn der Clip startet |
| **SLOTS 1**–**8** | Drei Regler pro Seite, insgesamt 24. Zweite Zeile: was jeder sendet (CC, 14-Bit-CC, Pitch Bend, Channel Pressure oder NRPN). | | |
| **PADS** | **LAYOUT**, wie auf Keys | **NOTE**: auf Drums die Note des zuletzt gespielten Pads, mit seinem General-MIDI-Drum-Namen | |
| **EXPRESS** | **BEND** | **PRESSURE**: wie der Pad-Druck hinausgeht (Poly, Channel oder Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: eine `.syx`-Datei in `PerfectOS/SysEx` auf der Karte | **ON LOAD**: sie senden, wenn das Projekt lädt | Drück den Drehregler, um sie jetzt zu senden |

Die ersten drei Slots sind die Regler der Seite **CC** auf Stage.

### Das Instrument über die Spur hören

Die Seite **AUDIO** holt den Sound des Instruments auf der MIDI-Spur zurück
nach Perfect'OS. Er spielt dann über Lautstärke, Panorama, Effekte und Sends
der Spur, wie der Sound jeder anderen Spur.

1. Schließ das Audio des Instruments an die rückseitigen Eingänge an (oder an
   den Mikrofoneingang oder USB).
2. Wähle die MIDI-Spur und drück auf Stage **B3** (**EDIT**).
3. Drück **B2** (**MAP**), dreh zu **Audio** und drück den Drehregler.
4. Dreh **K1** (**SOURCE**) auf den Eingang, an dem das Instrument hängt, wie
   bei **SOURCE** von Record und einer Audiospur.
5. Spiel die Pads. Das Instrument spielt über die Spur.

| Bedienung | Wirkung |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic oder USB. |
| **K2** (**MONITOR**) | On: Der Eingang spielt über die Spur. Off: Die Spur ist still. |
| **K3** (**LEVEL**) | Die Lautstärke des Eingangs in der Spur. |

USB von einem Computer spielt direkt auf die Buchsen, solange **USB-C in** in
den Settings auf **Direct** steht (der Standard), mit dem **LEVEL** der Spur,
Lautstärke und Panorama, aber ohne ihre Effekte, sodass ein Instrument am
Computer schneller auf die Pads antwortet. **MONITOR** schaltet es weiterhin
ein und aus, und die Spur stummzuschalten blendet es aus. Stell **USB-C in**
auf **Tracks**, um es über die Effekte der Spur zu hören.

Der MPC nimmt Sound vom Mikrofon oder von den rückseitigen Eingängen, nicht
beides gleichzeitig, und die rückseitigen Eingänge haben Vorrang. Solange eine
andere MIDI-Spur oder eine Looper-Schleife die rückseitigen Eingänge nutzt,
zeigt eine Spur auf **Mic** **IN USE** und ist still. Zwei MIDI-Spuren können
Rear L und Rear R nehmen. Input Config und Audiospuren folgen derselben Regel.

## Ein Instrument oder eine Stimme als Noten aufnehmen

Auf einer Plug-in-, Keygroup- oder MIDI-Spur hört Record zu, was du spielst oder
singst, und schreibt es als Noten in einen Clip der Spur.

1. Wähl die Spur und drück **SAMPLE RECORD**.
2. Wähl den Eingang mit **K1** (**SOURCE**), die Länge mit **K2**
   (**REC LENGTH**) und den Pegel, der die Aufnahme startet, mit **K3**
   (**THRESHOLD**), wie [bei einem Kit](kits-and-sampling.md#ein-sample-aufnehmen).
3. Drück **SHIFT** + **B1** (**NOTES**) und stell ein, was du spielst (unten).
   **SHIFT** + **B1** noch einmal bringt **SOURCE** zurück.
4. Drück den Drehregler und spiel. Die Aufnahme startet ab dem Schwellwert; drück
   noch einmal, um sofort zu starten.
5. Drück den Drehregler oder **STOP**, um sie zu beenden. Mit einer
   **REC LENGTH** endet sie von selbst.

![A take on a plug-in track](../../images/screens/record_notes_take.png)

Die Noten kommen in den gewählten Clip, wenn er leer ist, sonst in den nächsten
leeren. Sie werden nicht quantisiert. Ein **UNDO** nimmt sie wieder heraus. Eine
Aufnahme kann 60 Sekunden lang sein, und ihr Ton wird nicht behalten.

| **NOTES** | Werte |
| --- | --- |
| **K1** (**SOUND**) | **Voice**, **Guitar**, **Bass**, **Piano** oder **Other** für eine Flöte, eine Trompete und alles andere. |
| **K2** (**PLAY**) | **Mono**: eine Note nach der anderen. **Poly**: Akkorde. Voice ist immer Mono. |
| **K3** (**BENDS**) | **Off**: Eine gezogene Saite ist eine Note, in der Tonhöhe, mit der sie beginnt. **Steps**: Jeder Halbton, den ein Bend hält, ist eine eigene Note. **Bend**: eine Note, mit dem Bend in der Pitch-Bend-Lane des Clips. Piano ist immer Off. |
| **SHIFT** + **K3** (**RANGE**) | Wie weit **Bend** reicht: 2, 3, 4 oder 12 Halbtöne. Stell es auf die Pitch-Bend-Range des Synths ein. Die einer Keygroup ist immer 2. |

Akkorde sind ein Entwurf. Rechne damit, dass manche Noten fehlen oder falsch
sind, und korrigiere sie auf [Roll](sequencing.md#die-clip-editoren). **Piano**
und **Guitar** treffen die meisten Akkordnoten, und einzelne Linien werden
genauer als Akkorde. Bei **Poly** schreibt **Bend** nur dann einen Bend, wenn
eine Note allein klingt.

### Gitarre und Piano brauchen länger

Steht **SOUND** auf **Guitar** oder **Piano**, findet ein auf dieses Instrument
trainiertes Netz die Noten. Es läuft auf dem MPC selbst und sendet nichts
irgendwohin.

- Eine Aufnahme braucht etwa so lange zum Lesen, wie sie dauert, in einem vollen
  Projekt bis zum Doppelten. Die oberste Zeile zeigt den Prozentwert. Die anderen
  Sounds brauchen ein paar Sekunden.
- Du kannst Record verlassen und weiterarbeiten. Die Noten kommen in den Clip,
  wenn sie fertig sind.
- Drück den Drehregler, um abzubrechen. Die Aufnahme ist dann weg.
- Sagt die Meldung **basic**, wie in **A1 · 12 basic**, ist das Netz nicht
  gelaufen, und die Noten wurden so gefunden wie bei den anderen Sounds. Das
  Projekt lässt zu wenig Speicher frei (etwa 600 MB sind nötig), oder der Ordner
  `notes` fehlt in `autorun/perfectos` auf der Karte.

### Nach der Aufnahme

Das Bild zeigt die Noten über dem Ton. Schwache Noten, die weggelassen wurden,
sind nur Umrisse. Die Regler ändern den Clip, den die Aufnahme gemacht hat:

- **K1** (**SENSITIVITY**): dreh es auf, um die schwachen Noten dazuzunehmen,
  herunter, um mehr wegzulassen. Sagt die Meldung **Only faint notes**, ist noch
  nichts im Clip: Dreh es auf.
- **K2** (**PLAY**) und **K3** (**BENDS**), wie oben.
- **SHIFT** + **B1** geht weiter zu **SOUND**, dann zu **SOURCE**. Ein neuer
  **SOUND** oder **PLAY** liest die Aufnahme noch einmal.

Das gilt bis zur nächsten Aufnahme oder bis du Record verlässt oder eine andere
Spur wählst. Bearbeitest du den Clip selbst, lassen die Regler ihn los.

### Eine schon gespielte Phrase

**SHIFT** + **SAMPLE RECORD** (Audio Recall) macht aus der letzten Phrase vom
Eingang Noten, mit denselben Einstellungen. Es reicht so weit zurück wie
**Recall length** in den Settings, höchstens 60 Sekunden.

### Die Spur live mit Gitarre oder Bass spielen

Mit **LIVE** an spielt die Gitarre oder der Bass am Eingang die Spur, während du
spielst.

1. Drück auf Record **SHIFT** + **B1** (**NOTES**) und stell **SOUND** auf
   **Guitar** oder **Bass**. **LIVE** funktioniert mit diesen beiden.
2. Drück **SHIFT** + **B3** (**LIVE**) und spiel eine Note nach der anderen,
   keine Akkorde.
3. Spielen leise Noten nicht, senk **THRESHOLD**. Spielt Rauschen Noten, heb ihn
   an.

Das Display zeigt die Note, wie weit sie verstimmt ist, und die letzten acht
Noten.

- Mit **SEQ RECORD** an kommen die Noten in den Clip, wie bei Pads.
- **SENSITIVITY**: höher ist schneller, mit mehr falschen Noten. Drück
  **SHIFT** + **B1** bei **LIVE** an, bis es erscheint.
- Tiefe Noten brauchen länger als hohe, ein Bass reagiert also später als eine
  Gitarre.
- Eine gezogene Saite spielt die nächstliegenden Noten. **PLAY** und **BENDS**
  bewirken hier nichts.
- **SHIFT** + **B3** noch einmal beendet es. Ebenso, wenn du Record verlässt,
  eine Aufnahme startest oder eine andere Spur wählst.

---

Previous: [Plug-ins](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Audiospuren](audio-tracks.md)
