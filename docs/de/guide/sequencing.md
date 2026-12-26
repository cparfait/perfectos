# Sequenzer

Previous: [Audiospuren](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)

## Szenen

Ein Clip enthält die Noten und die Motion einer Spur. Eine Szene ist eine
Gruppe von Clips, einer für jede Spur. Bis Version 0.4.5 nannte Perfect'OS
einen Clip Pattern und eine Szene Sequence.

Szenen sind zunächst ausgeschaltet: Jede Spur spielt den Clip, auf den du sie
gelegt hast, und nichts anderes ändert ihn. Um Szenen zu nutzen, stell
[Settings](settings.md) > **SEQ** > **Scenes** auf **On**. Bei **Scenes** auf
Off gilt:

- **SEQ** öffnet Clips. Es gibt keine Seite Scenes, und **B1** bleibt auf
  Clips.
- Ein Clip, den du startest, und ein Mute, den du setzt, werden in keiner
  Szene gemerkt. Der Kopf von Clips zeigt keine Szene, die Zellen zeigen kein
  **S1** und die Spurliste zeigt kein ≠.
- **SHIFT** + Pad bei gehaltener **SEQ** startet einen Clip, genau wie ein
  Pad allein.
- Wenn du **Scenes** ausschaltest, bleibt jede Spur, wo sie ist. Was die
  Szenen des Projekts gemerkt haben, bleibt in der Datei und ist wieder da,
  wenn du **Scenes** einschaltest.

Während einer Lektion stellt Perfect'OS **Scenes** auf **On** und **Launch**
auf **Next bar** (siehe [Wann ein Start beginnt](#wann-ein-start-beginnt)),
damit alles beim nächsten Takt antwortet. Wenn die Lektion endet, kehren
beide Einstellungen zu deinen Werten zurück (siehe
[Lektionen](basics.md#lektionen)).

Der Rest dieses Abschnitts gilt für **Scenes** auf On.

Eine Szene merkt sich für jede Spur einen Clip oder merkt sich, dass die Spur
aus ist. Wenn du eine Szene startest, kommt jede Spur auf ihren Clip, sobald
die laufende Szene endet, wie in der Original-App (siehe
[Wann ein Start beginnt](#wann-ein-start-beginnt)).

- Die Szene, die du zuletzt gestartet hast, ist die aktive Szene. Wenn du auf
  einer Spur einen Clip startest (auf Clips oder bei gehaltener **SEQ**),
  merkt die aktive Szene ihn sich.
- Eine neue Szene merkt sich nichts: Wenn du sie startest, ändert sich kein
  Clip, und jede Spur spielt weiter. Der erste Clip, den du darin startest,
  merkt sich die Clips aller Spuren, so wie sie jetzt laufen.
- **SEQ** + **STOP** schaltet die gewählte Spur in der aktiven Szene aus. Sie
  stoppt dort, wo ein Start beginnen würde. Drück **SEQ** + **STOP** noch
  einmal oder starte einen ihrer Clips, um sie wieder einzuschalten.
- Eine Szene merkt sich Spur-Mutes. Schalte eine Spur stumm (**MUTE** + Pad),
  und die aktive Szene merkt sich das. Wenn du eine Szene startest, schaltet
  sie ihre Spuren stumm oder wieder laut, wie sie es gemerkt hat, sobald ihre
  Clips beginnen. Eine Spur, für die die Szene nichts gemerkt hat, behält
  ihren Mute.
- Clips werden geteilt. Wenn zwei Szenen denselben Clip merken, ändert eine
  Änderung beide. Um nur einen zu ändern, kopiere den Clip (halte ein Pad und
  drück ein anderes) und starte die Kopie. Eine Szenenkopie (**SHIFT** +
  **ERASE** auf Scenes) bekommt Kopien der Clips.
- Folgeaktionen, Ketten und der Song ändern nicht, was eine Szene sich merkt.

### Wann ein Start beginnt

Beim Abspielen legt [Settings](settings.md) > **SEQ** > **Launch** fest,
wann ein Start beginnt:

- **Clip end** (der Standard, wie in der Original-App): Ein Clip, den du
  startest, beginnt, wenn der Clip endet, der auf seiner Spur läuft. Eine
  Szene beginnt, wenn der längste Clip endet, der auf irgendeiner Spur läuft.
  Alle ihre Spuren starten zusammen, mit dem Tempo und den Mutes der Szene.
  Eine Spur, die du mit **SEQ** + **STOP** ausgeschaltet hast, stoppt dort
  ebenfalls.
- **Next bar**: Der Start beginnt beim nächsten Takt.

Ein Start beginnt immer auf einem Taktstrich. Wenn die Länge eines Clips
keine ganzen Takte ergibt, beginnt der Start auf dem ersten Taktstrich nach
dem Ende des Clips. Solange ein Start wartet, blinkt seine Zelle oder sein
Pad, der Platzbalken ist bernsteinfarben und die Meldung zeigt eine Uhr. Drück
ein anderes Pad, um zu ändern, was als Nächstes kommt. Im Stopp beginnt ein
Start sofort.

Ketten, das Ergebnis von VARY, eine neue Aufnahme, ein Capture, ein Undo und
ein Clip, der auf Song geöffnet wurde, beginnen beim nächsten Takt. Während
der Song läuft, schreibt Seq Record einen Start dorthin, wo er beginnt (siehe
[Song](song.md)).

Drück **SEQ**, um die Szenenseiten zu öffnen. **B1**–**B3** sind **SCENES**
(**CLIPS** bei Settings > SEQ > **Scenes** auf Off), **ROLL** und **MOTION**.
**SEQ** öffnet die Seite, die auf der gewählten Spur zuletzt offen war
(Scenes, oder Clips bei **Scenes** auf Off, bis du eine andere öffnest). Auf
einer dieser Seiten führt **SEQ** zu Scenes (Clips bei **Scenes** auf Off).
**SHIFT** + **SEQ** öffnet Step Edit (siehe
[Die Clip-Editoren](#die-clip-editoren)).

**Scenes** zeigt die 16 Szenen der Bank, angeordnet wie die Pads: Pad 1 unten
links, Pad 13 oben links. Drück ein Pad, um seine Szene beim nächsten Takt zu
starten (sofort im Stopp). Den Rest der Seite findest du unter
[Seite Scenes](#seite-scenes).

![Scenes](../../images/screens/scenes.png)

## Clips

Drück auf Scenes noch einmal **B1**, um **Clips** zu öffnen. Der lange Punkt
unter **B1** zeigt, welche der beiden Seiten offen ist. Clips ist die Seite
für eine Spur: Damit wählst du den Clip, den die Spur in der aktiven Szene
spielt.

**Clips** zeigt die 16 Clips der sichtbaren Bank für die gewählte Spur,
angeordnet wie die Pads. Drück ein Pad, um den Clip in dieser Zelle nur auf
der gewählten Spur zu starten. Die aktive Szene merkt ihn sich. Der Kopf zeigt
die aktive Szene (**SCENE 2**), mit ihrem Namen, falls sie einen hat. Wenn
Platz ist, zeigt der Kopf auch die Bank (**BANK A**) und Rec Quantize: einen
Magneten mit **ON** oder **OFF**. Eine Spur mit anderer Geschwindigkeit zeigt
ihre Geschwindigkeit (**×2**) rechts.

![Clips](../../images/screens/patterns.png)

Jede Zelle zeigt:

- Den Namen des Clips: seine Bank und sein Pad, **A1** bis **H16**. Jede Seite
  und jede Meldung nennt einen Clip so. ▶, wenn er spielt. Eine Uhr und ein
  blinkender Ring, wenn er vorgemerkt ist (siehe
  [Wann ein Start beginnt](#wann-ein-start-beginnt)).
- Eine Tönung, wenn der Clip Noten hat.
- Einen Pfeil, wenn der Clip eine Folgeaktion hat.
- Die Szenen, die den Clip merken: **S1 S2**, oder **S1 +2** bei mehr. Eine
  Änderung am Clip ändert alle.

Rechts stehen die acht sichtbaren Spuren: die Richtung der Spur (▶ vorwärts,
◀ **REV**, ein Würfel **RND**), der Clip, den jede spielt, die Geschwindigkeit
der Spur, wenn sie nicht ×1 ist, und ein Fortschrittsbalken (– wenn nichts
spielt). **OFF** kennzeichnet eine Spur, die in ihrer Szene aus ist. Ein ≠
zeigt eine Spur, die nicht auf dem Clip ist, den die aktive Szene für sie
merkt (eine Folgeaktion, eine Kette oder Song hat sie bewegt). Drück den
Drehregler, um alle Spuren zurückzusetzen. Die Pads leuchten wie die Zellen.

| Bedienung | Wirkung |
| --- | --- |
| Pad | Startet den Clip der gewählten Spur (siehe [Wann ein Start beginnt](#wann-ein-start-beginnt); sofort im Stopp). |
| Ein Pad halten + Pad | Kopiert den Clip. Drück zwischen den beiden **PAD BANK**, um in eine andere Bank zu kopieren. |
| **ERASE** + Pad | Leert den Clip: seine Noten und Motion (ein Undo). |
| **ERASE** allein | Leert den Clip der gewählten Spur auf dieselbe Weise. |
| **SHIFT** + **ERASE** | Kopiert einen Clip: Drück den Clip, dann das Ziel (auf dieser oder einer anderen Spur). |
| **SHIFT** + Pad | Die aufgedruckten **SHIFT**-Funktionen. |
| Drehregler | Wählt die vorige / nächste Spur. |
| **SHIFT** + Drehregler | Bewegt die Abspielposition um einen Rasterschritt. Im Stopp legt das fest, wo **SHIFT** + **PLAY** weiterspielt. |
| Drehregler drücken | Startet die aktive Szene noch einmal: Jede Spur geht zurück auf den Clip, den sie merkt. |
| **PAD BANK** | Clip-Bank A–H. Die Bank-LEDs zeigen sie an. |
| **−** / **+** | Wählt die vorige / nächste Spur. |
| **K1** | Länge des Clips: Free, 1 bis 16 Takte in Schritten von einem Takt, dann 24, 32, 48, 64, 96 und 128 Takte. **Free** gibt es für einen leeren Clip: Die erste Aufnahme legt die Länge fest (siehe [Freie Länge](#freie-länge)). **SHIFT**: die Länge in 16teln, 1 bis 64 (bis zu vier Takte im 4/4). Die Karte zeigt eine Länge ohne ganze Takte in 16teln: **7/16**. Noten hinter einer kürzeren Länge bleiben erhalten und spielen wieder, wenn der Clip länger wird. |
| **K2** | Raster (Q): 1/4 bis 1/64, mit Triolen. **SHIFT**: Taktart: die des Projekts oder, bei einem Tempo für jeden Clip, die eigene des gewählten Clips (siehe [Tempo](#tempo)). |
| **K3** | Swing des Clips der gewählten Spur (50–75 %, 50 % ist gerade): Jede Note, die dem zweiten Schritt des Rasters am nächsten liegt, spielt entsprechend später. **K3** von Time Correct stellt denselben Swing ein. Den Swing für alle Spuren findest du unter [Tempo](#tempo). **SHIFT**: die Geschwindigkeit der Spur, ×1/64 bis ×4 (siehe [Spurgeschwindigkeit](tracks.md#spurgeschwindigkeit)). Die Lautstärke des Metronoms steht unter [Tempo](#tempo). |
| **SHIFT** + **LOOP** | Die Richtung der Spur: der Reihe nach **FWD**, **REV** oder **RND** (siehe [Spurrichtung](tracks.md#spurrichtung)). |
| **SHIFT** + **B1** | **SCENE**: das Tempo und der Name der aktiven Szene. Nicht bei **Scenes** auf Off. |
| **SHIFT** + **B2** | **FOLLOW**: die Folgeaktion des gewählten Clips. |
| **SHIFT** + **B3** | **VARY**: das Variationsfenster. |

**SHIFT** + **B1** oder **B2** noch einmal führt zurück zu den Clip-Karten.
**B1** führt zu Scenes (bei **Scenes** auf Off bleibt **B1** auf Clips).

**SHIFT** + **PLAY** spielt dort weiter, wo die Wiedergabe gestoppt hat: an
der Stelle der gewählten Spur in ihrem Clip, auch bei einer Spur mit anderer
Geschwindigkeit.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Dreh den Drehregler, um Thinner, Busier, Humanised, Reversed, Octave up
  oder Octave down zu wählen. Octave up und Octave down gibt es auf einem Kit
  nicht. Der Titel des Fensters nennt den Clip, in den das Ergebnis geht
  (**Into A3**).
- **K1** stellt die Stärke von Thinner, Busier und Humanised ein. Seine Karte
  bleibt unter dem Fenster sichtbar.
- Drück den Drehregler oder **B3** (**DO IT**), um das Ergebnis in den
  nächsten leeren Clip zu schreiben. Er spielt ab dem nächsten Takt. **B1**
  (**BACK**) schließt das Fenster.

## SEQ halten

Halte **SEQ** auf einer beliebigen Seite. Die Pads werden zu den Clips der
gewählten Spur, wie auf Clips:

- Der laufende Clip leuchtet hell, ein vorgemerkter Clip blinkt, Clips mit
  Noten leuchten schwach.
- Drück ein Pad, um diesen Clip auf der gewählten Spur zu starten (siehe
  [Wann ein Start beginnt](#wann-ein-start-beginnt); sofort im Stopp). Die
  anderen Spuren spielen weiter. Ein leerer Clip startet so lang wie der, der
  gerade läuft. Die aktive Szene merkt ihn sich.
- Jedes Pad, das du drückst, startet seinen Clip: Der zuletzt gedrückte
  spielt.
- Für eine **Kette** von Clips (bis zu acht) halte das erste Pad und drück
  die anderen der Reihe nach. Jeder spielt einmal, dann der nächste. Ein Pad,
  das du später drückst, startet seinen Clip und beendet die Kette.
- **SHIFT** + Pad startet diese **Szene** auf jeder Spur, wie auf Scenes.
  Solange **SHIFT** gehalten wird, zeigen die Pads und das Fenster die
  Szenen. Halte das Pad der ersten Szene und drück andere für eine Kette
  von Szenen. Jede Szene spielt so lang wie der Clip der gewählten Spur in
  ihr, dann beginnt die nächste.
- Um einen Clip zu kopieren, nimm **SHIFT** + **ERASE** (unten) oder halte
  auf Clips, ohne **SEQ** zu halten, ein Pad und drück ein anderes.
- **ERASE** + Pad leert die Noten und Motion des Clips (ein Undo).
  **SHIFT** + **ERASE** kopiert einen Clip: Drück den Clip, dann das Ziel.
- **−** / **+** starten den vorigen / nächsten Clip.
- Um Szenen mit **SEQ** + Pad und Clips mit **SEQ** + **SHIFT** + Pad zu
  starten, stell **Seq + pad** in [Settings](settings.md) > **SEQ** auf
  **Scenes**. Eine Kette von Clips ist dann **SEQ** + **SHIFT** + gehaltenes
  Pad + Pad.
- **STOP** schaltet die gewählte Spur aus, dort wo ein Start beginnen würde
  (bei **Scenes** auf On, in der aktiven Szene). Drück es noch einmal, um die
  Spur wieder einzuschalten.
- **K1**–**K3** stellen Länge, Raster und Swing des Clips der gewählten Spur
  ein. Der Drehregler stellt das Tempo ein. Drück ihn, um zwischen ganzen BPM
  und Zehnteln zu wechseln.
- **B1**–**B3** öffnen Scenes (Clips bei **Scenes** auf Off), Roll und
  Motion.
- **PAD BANK** schaltet die Bank A–H weiter (**SHIFT**: zurück).
- **SEQ RECORD** startet eine neue Aufnahme im nächsten leeren Clip der Spur.
  Beim Abspielen beginnt die Aufnahme sofort, und die Aufnahme startet beim
  nächsten Takt. Noten, die du davor spielst, landen im letzten Takt der
  Aufnahme.
- **SAMPLE RECORD** friert Clips ein oder taut sie auf. Siehe
  [Eine Spur einfrieren](tracks.md#eine-spur-freezen).

Nach 0,3 Sekunden zeigt das Fenster die Clips der gewählten Spur und das
Tempo. Der Clip, der spielt, leuchtet, der, der als Nächstes spielt, blinkt,
und bei einer Kette zeigt eine kleine Zahl auf einem Pad seinen Platz in der
Kette. Bei gehaltener **SHIFT** zeigt das Fenster die Szenen, und **OWN**
zeigt eine Spur, die nicht auf dem Clip ist, den die aktive Szene für sie
merkt. **NOW** **OFF** zeigt eine Spur, die in der aktiven Szene aus ist.

![SEQ held: the sheet](../../images/screens/seqchain.png)

## Aufnahme

1. Wähle eine Spur und einen Clip.
2. Drück **SEQ RECORD**. Im Stopp macht das die Aufnahme bereit.
3. Drück **PLAY**. Die Aufnahme beginnt. Beim Abspielen nimmt **SEQ RECORD**
   sofort auf.
4. Drück **SEQ RECORD** noch einmal, um die Aufnahme zu beenden. Die
   Wiedergabe läuft weiter.

![Recording armed](../../images/screens/recarmed.png)

Eine Aufnahme fügt zu den Noten hinzu, die schon im Clip sind. Jede Aufnahme
ist ein Undo-Schritt. Dreh beim Aufnehmen an einem Regler, um das als Motion
aufzunehmen. Auf Chop nehmen auch die Slice-Pads auf (siehe
[Slices aufnehmen](kits-and-sampling.md#slices-aufnehmen)).

- **SHIFT** + **Pad 4**: Vorzähler an oder aus. Ein Pad, das du im letzten
  Sechzehntel des Vorzählers schlägst, wird am Anfang der Aufnahme
  aufgenommen, solange du es gehalten hast.
- **SHIFT** + **TAP TEMPO**: Metronom Off, On oder Rec (nur beim Aufnehmen).
- **SHIFT** + **Pad 10**: **Rec Quantize** an oder aus, wie auf dem
  Original-MPC. Die Noten landen auf dem Q des Clips (**K2** auf Clips).
  Solange die Aufnahme bereit ist, zeigt der Kopf es in Rot: einen Magneten
  und **Q 1/16** (das Q des Clips) oder **Q OFF**. Der Kopf von Clips zeigt
  außerdem einen Magneten mit **ON** oder **OFF**, wenn Platz ist. Mutes und
  Solos haben eine eigene Einstellung, **Mute quantize** (siehe
  [Mute und Solo](basics.md#mute-und-solo)).
- **PLAY** halten beim Abspielen: Fill. Noten mit einer FILL-Bedingung
  spielen.
- **ERASE** + **SEQ RECORD** auf einem Kit: löscht alle Noten des gewählten
  Pads (ein Undo).

### Freie Länge

Ein neuer Clip ist **Free**: Du legst seine Länge nicht vor der Aufnahme
fest. Die Karte **K1** zeigt **Free**.

1. Wähle einen leeren Clip. **K1** zeigt **Free**.
2. Drück **SEQ RECORD** und spiel. Der Clip wächst um einen Takt nach dem
   anderen. Die Karte zeigt **A1 FREE** und die bisherigen Takte.
3. Drück **SEQ RECORD** noch einmal oder **STOP**. Der Clip endet am Ende des
   Takts, der gerade spielt, und läuft von dort in einer Schleife.

- Wenn du im ersten Achtel eines Takts drückst, endet der Clip am Taktstrich,
  den du gerade passiert hast. Was du nach dem Strich gespielt hast, rückt an
  den Anfang.
- Wenn andere Spuren Clips mit Noten spielen, übernimmt ein neuer Clip die
  Länge des längsten davon, und **K1** zeigt diese Länge. Um ihn stattdessen
  Free aufzunehmen, dreh **K1** unter 1 Takt: Die Karte zeigt **Free**, und die
  Aufnahme wächst ab dem laufenden Takt. Der Clip bleibt Free, wenn du ihn
  erneut startest.
- Ein Clip, den du auf Clips oder bei gehaltener **SEQ** startest, übernimmt
  die Länge des laufenden Clips, wie bisher.
- Dreh **K1** auf eine Anzahl Takte oder nimm Half oder Double Seq, um die
  Länge selbst festzulegen. Auf einem leeren Clip bringt **K1** unter 1 Takt
  wieder Free.
- Eine Aufnahme, in der nichts aufgenommen wurde, lässt den Clip Free. Ein
  Undo entfernt die Aufnahme und macht den Clip wieder Free.
- Ein Clip wächst höchstens auf 128 Takte. Während der Song läuft, wachsen
  Aufnahmen nicht.

**Recall** (**SHIFT** + **SEQ RECORD**): Perfect'OS behält immer die Noten,
die du spielst, ob du aufnimmst oder nicht. Recall legt die letzte Phrase in
Clips: Jede Spur, die gespielt hat, kommt in den Clip, den sie gerade spielt,
wenn der leer ist, sonst in ihren nächsten leeren Clip, und diese Clips
beginnen zu spielen. In einem neuen Projekt landet eine Jam in A1. Das ist ein
Undo-Schritt. In [Settings](settings.md) (**SEQ**) legt **Capture bars** fest,
wie viele Takte Recall nimmt, und **Capture quantize**, wie es die Noten
platziert.

Während der Song läuft, schreibt **SEQ RECORD** auch die Clips, die du
startest, in den Song. Siehe
[In den Song aufnehmen](song.md#im-song-aufnehmen).

## Die Clip-Editoren

**B2** (**ROLL**) und **B3** (**MOTION**) öffnen die Clip-Editoren. Drück
**SHIFT** + **SEQ** für **Step Edit**, auf jeder Seite.

Der Kopf von Roll, Motion und Step Edit nennt den Clip, den sie bearbeiten
(**B4**). Solange die Spur einen anderen Clip spielt (ein Start wartet auf das
Ende des Clips), ist er bernsteinfarben, und daneben stehen ▶ und der Clip,
den du hörst: **B4** **▶A1**. Bei einer Spur, die aus ist, hat der Chip kein ▶
und ist als Umriss gezeichnet. Auch die Karten, die zu einem Clip gehören,
nennen ihn: **B4 LENGTH**, **B4 Q**.

Eine MIDI-Tastatur, die die Spur spielt, schreibt auf Roll und Step Edit
Noten wie die Pads: auf Roll bei bereiter **SEQ RECORD**, auf Step Edit immer.

**Roll**

Roll ist eine Piano-Roll. Auf einem Kit ist jede Zeile ein Pad.

![Roll](../../images/screens/roll.png)

- Dreh den Drehregler, um durch die Noten eines Schritts zu gehen, von tief
  nach hoch, dann weiter zum nächsten Schritt. **−** / **+** gehen durch den
  Akkord im Schritt und bewegen dann die Tonhöhe des Cursors um einen
  Halbton.
- Die Note unter dem Cursor ist weiß und steht im Kopf mit Namen. Das Lineal
  zeigt die Position des Cursors in der Farbe der Spur: Takt, Beat und Schritt
  (**3.4.2**).
- Um Noten mit den Pads zu schreiben, stopp und drück **SEQ RECORD** (sein
  Licht blinkt). Ein Pad schreibt dann eine Note an den Cursor, einen Schritt
  lang. Drück **SEQ RECORD** noch einmal, wenn du fertig bist. **PLAY**, während
  sie blinkt, startet eine Aufnahme.
- Bei **SEQ RECORD** aus, im Stopp oder beim Abspielen, spielt ein Pad nur
  seinen Sound und bewegt den Cursor in seine Zeile. Bei einer Note, die am
  Cursor beginnt, wählt es diese Note.
- **PAD BANK** schiebt die Pads eine Oktave hoch (**SHIFT**: runter).
- **K1** Länge, **K2** Velocity, **K3** Wahrscheinlichkeit der Note unter dem
  Cursor. **SHIFT** + **K1**: die Note früher oder später verschieben.
- Halte ein Pad auf der Note unter dem Cursor und dreh **K1**–**K3**, um
  Motion-Lanes darauf festzulegen. Halte zusätzlich **ERASE** und dreh einen
  Regler, um die Festlegung dieses Reglers zu löschen. Die Note bleibt.
- **ERASE** allein gedrückt löscht die Note unter dem Cursor. **ERASE** + Pad
  löscht jede Note der Taste dieses Pads (ein Undo).
- Drück den Drehregler für das Notenfenster: Accent, Slide, Tie und Delete als
  Karten. Ein Licht hinter dem Wort einer Karte leuchtet, solange die Note
  das hat. Dreh den Drehregler, um eine zu wählen, und drück ihn. **B1**
  schließt es.
- Drück **B2** (**ROLL**) noch einmal für die **TRIG**-Karten der Note: **K1**
  Ratchet, **K2** Ramp, **K3** Trig-Bedingung, wie auf Step Edit. Die Taste
  heißt dann **TRIG**. Drück sie noch einmal, um zurückzugehen. Das **HERE**
  des Menüs hat denselben Schalter: **TRIG CARDS** und **NOTE CARDS**. Roll
  merkt sich die Karten, auf denen du es verlassen hast: Solange das die
  **TRIG**-Karten sind, heißt **B2** auch auf Scenes, Clips, Motion, MOD und
  MACRO **TRIG**.
- Auf einem Kit mit 16 Levels an zeigt Roll das 16-Levels-Pad, eine Zeile für
  jede Tonhöhe. Die Zeilen heißen nach der eigenen Note des Samples, wenn es
  eine hat.

**Markierte Noten**: Halte **SHIFT** und dreh den Drehregler, um Noten eine
nach der anderen zu markieren. Der Kopf zeigt, wie viele (**4 SEL**). Um jede
Note eines Pads zu markieren, halte das Pad und drück dann **SHIFT**: Alle
seine Noten im Clip werden markiert, zusätzlich zu den schon markierten.
Halte weitere Pads, um auch deren Noten zu markieren. Dasselbe noch einmal
nimmt sie wieder heraus. Bei bereiter **SEQ RECORD** schreibt ein Pad, das
du auf einer leeren Stelle drückst, keine Note, wenn **SHIFT** folgt, solange
du es hältst. Bei einem zerschnittenen Pad, dessen Note unter dem Cursor einen
Slice spielt, markiert das erste **SHIFT** die Noten dieses Slices, das zweite
alle Noten des Pads, das dritte keine. Lass **SHIFT** los, und die Regler
wirken auf alle markierten Noten:

![Marked notes on Roll](../../images/screens/rollmarks.png)

- Der Drehregler bewegt sie einen Schritt. **SHIFT** + Drehregler bewegt sie
  eine Zeile.
- **−** / **+** bewegen sie eine Oktave.
- **K1** und **K3** stellen ihre Länge und Wahrscheinlichkeit ein.
- **SHIFT** + **K1** (**NUDGE**) verschiebt sie alle um dieselbe Anzahl Ticks
  früher oder später, neben dem Raster. Die Karte zeigt, wie weit die Note
  unter dem Cursor (oder die erste markierte Note) von ihrer Rasterlinie
  entfernt ist. Wenn eine Note den Clip verlassen oder auf einer anderen Note
  ihrer Zeile landen würde, bewegt sich nichts.
- **K2** verschiebt ihre Velocities gemeinsam: 60, 85 und 100, um 10 hoch
  gedreht, werden 70, 95 und 110. Die Karte zeigt die niedrigste und die
  höchste (**60-100**). Es hält an, wenn die höchste 127 oder die niedrigste 1
  erreicht.
- **SHIFT** + **K2** (**VEL RAMP**) lässt ihre Velocity von der ersten zur
  letzten ansteigen. Bei 0 nehmen alle die Velocity der ersten Note an, und
  **K2** stellt sie dann alle auf einen Wert.
- **ERASE** + Drehregler zieht sie zum Raster hin, bei jedem Klick ein
  Viertel des Wegs.
- **ERASE** löscht sie. **MUTE** schaltet sie stumm (hohl gezeichnet); drück
  es noch einmal, um sie wieder zu spielen.
- **NOTE REPEAT** schaltet ihr Ratchet weiter: 2, 3, 4, 6, 8, aus.
- **SHIFT** + **ERASE** kopiert sie. Bewege den Cursor und drück den
  Drehregler, um sie dort einzufügen.
- Tipp **SHIFT** an, um die Markierungen zu löschen.

**SELECT**: Um Noten zu markieren, die nicht nebeneinander liegen, tipp
**SHIFT** zweimal schnell an. Der Kopf zeigt **SELECT**, und die bisherigen
Markierungen bleiben. Der Drehregler und **−** / **+** bewegen den Cursor und
lassen die markierten Noten, wo sie sind; drück den Drehregler, um die Note
unter dem Cursor zu markieren oder die Markierung aufzuheben. Tipp **SHIFT**
einmal an, um **SELECT** zu verlassen: Die markierten Noten nehmen dann die
Bedienung an wie oben.

Die aufgedruckten Tasten wirken auf die markierten Noten, sonst auf die Note
unter dem Cursor. Sie funktionieren auch auf Step Edit:

- **CHOP** teilt jede Note in zwei.
- **SHIFT** + **CHOP** macht die Noten legato: Jede dauert bis zur nächsten.
- **SHIFT** + **LOOP** kehrt sie um (ohne Markierung die Noten im Bild).
- **SHIFT** + **NOTE REPEAT** schreibt das Arp der Spur über jeden Akkord als
  Noten. Nicht auf Kit-Pads.
- **LOOP** spielt nur die sichtbaren Takte immer wieder (auf Roll bei
  markierten Noten ihre Takte), auch bei einer Spur mit anderer
  Geschwindigkeit. Es endet, wenn du **LOOP** noch einmal drückst, den Editor
  verlässt oder eine andere Spur oder einen anderen Clip wählst.

**Follow**: Mit **Follow** in [Settings](settings.md) (**SEQ**) laufen Step
Edit und Roll mit der Abspielposition mit, während der Clip spielt:

- **Off**: Die Ansicht bleibt, wo du sie gelassen hast.
- **Page**: Wenn die Abspielposition den sichtbaren Takt verlässt, kommt der
  nächste Takt ins Bild. Die Eingabemarke behält ihren Platz im Takt.
- **Step**: Die Eingabemarke geht bei jedem Schritt mit, während er spielt.

Solange sie folgt, bewegt der Drehregler die Eingabemarke nicht. Stopp, um sie
zu bewegen. Solange du einen Schritt oder eine Note hältst oder ein Fenster
offen ist, bleibt die Ansicht still.

**Note preview**: Mit **Note preview** an in [Settings](settings.md) (**SEQ**,
zunächst an) hörst du eine Note, die du schreibst oder bewegst, ohne sie zu
spielen, einmal:

- Step Edit im Modus STEPS: ein Schritt, den du mit einem Pad setzt, und ein
  gehaltener Schritt, nachdem du den Drehregler gedreht hast (seine neue
  Tonhöhe, oder auf einem Kit das Pad, auf das er gewandert ist).
- Roll: die markierten Noten, nachdem du sie nach oben oder unten bewegt
  hast (**SHIFT** + Drehregler, **−** / **+** eine Oktave) oder eingefügt hast
  (Drehregler drücken).

Eine Bewegung mit dem Drehregler hörst du, wenn der Drehregler anhält. Pads
und MIDI-Tasten hörst du, während du spielst, bei der Einstellung an oder aus.

**Step Edit**

Drück **SHIFT** + **SEQ**, um **Step Edit** zu öffnen, den Schritt-Editor. Er
zeigt den Takt der Eingabemarke: Die Noten jedes Schritts stapeln sich nach
Tonhöhe und werden mit der Velocity höher. Ratchet-Schläge stehen
nebeneinander. Ein Schritt kann einen Accent-Punkt, einen Tie-Bogen, ein
Slide-Zeichen, ein Schloss-Quadrat, einen Bedingungsring und den Strich der
Abspielposition zeigen. Der Schritt der Eingabemarke ist bernsteinfarben. Die
Takte des Clips sind Blöcke am unteren Rand. Das Feld darunter zeigt die
gehaltenen Pads oder die Noten des Schritts und den nächsten Schritt. Der Kopf
zeigt **STEP** und **BAR**.

![Step Edit](../../images/screens/stepedit.png)

Die Pads haben zwei Modi. **SHIFT** + **B1** (**PADS**) schaltet zwischen
ihnen um. Die LED auf **PADS** leuchtet im Modus **STEPS**. Jede Spur merkt
sich ihren Modus: Step Edit öffnet im Modus, in dem du es auf der gewählten
Spur verlassen hast. Wenn du ein Projekt lädst, startet jede Spur im Modus
PLAY.

Modus PLAY (Schritteingabe):

- Spiel ein Pad oder einen Akkord. Er wird an der Eingabemarke geschrieben.
  Die Eingabemarke rückt weiter, wenn du die Pads loslässt.
- **B2** (**REST**) rückt weiter, ohne zu schreiben. **B3** (**BACKSPACE**)
  geht zurück und entfernt diesen Schritt.
- Der Drehregler bewegt die Eingabemarke durch jeden Takt.
- **K1** Länge, **K2** Velocity (Played nimmt deine Velocity), **K3**
  Wahrscheinlichkeit dessen, was ein Pad schreibt.
- Nachdem ein Pad geschrieben hat, stellen **K1**–**K3** die Note dieses Pads
  auf ihrem Schritt ein, mit eigener Länge, Velocity und Wahrscheinlichkeit:
  Ein Klavier mit 100 % und eine Stimme mit 50 % können sich einen Schritt
  teilen. Das nächste Pad beginnt wieder mit den Werten oben. Wenn du die
  Eingabemarke mit dem Drehregler, **REST** oder **BACKSPACE** bewegst,
  kommen diese Werte zurück.
- **ERASE** + Pad löscht alle Ereignisse dieses Pads (ein Undo). **ERASE**
  allein gedrückt löscht die Note an der Eingabemarke.

Modus STEPS:

![STEPS mode](../../images/screens/stepeditsteps.png)

- Die Pads sind die 16 Schritte des Takts der Eingabemarke für einen Sound.
  Auf einem Kit oder einer Drums-Spur ist das das Pad, das du zuletzt
  geschlagen hast; halte **SAMPLE** und drück ein Pad, um ein anderes zu
  wählen. Auf einem Synth ist es die letzte Note. Der Kopf zeigt **STEPS**
  und den Namen des Sounds.
- Drück ein Pad, um einen Schritt zu setzen oder zu löschen. Die Pads
  leuchten für die Schritte des Takts.
- **Halte einen Schritt** und dreh **K1**–**K3**, um Motion-Lanes darauf
  festzulegen (eine Parameter-Lock). Dreh den Drehregler, um seine Tonhöhe zu
  ändern; auf einem Kit bewegt das die Note zum nächsten Pad.
- **Eine Lock löschen**: Halte den Schritt, halte dann **ERASE** und dreh den
  Regler der Lock. Die Noten des Schritts und seine anderen Locks bleiben.
  **SHIFT** + **−** bringt die Lock zurück.
- **K1** Länge, **K2** Velocity, **K3** Wahrscheinlichkeit des Schritts. Auf
  einem Kit legt **SHIFT** + **K1** (**LANE**) die Lane-Länge des Pads fest.
  Siehe [Lanes mit eigener Länge](#lanes-mit-eigener-länge).
- **ERASE** + Pad löscht den Schritt. **ERASE** allein gedrückt löscht den
  Schritt der Eingabemarke.

![A step lock](../../images/screens/stepslock.png)

In beiden Modi:

- **B1** schaltet durch die Kartensätze: **NOTE**, **LOCK** (die Motion-Lanes,
  die auf dem Schritt der Eingabemarke festgelegt sind; **ERASE** + Regler
  löscht eine), **TRIG**, auf einem Kit oder einer Keygroup **SOUND** (siehe
  **Der eigene Sound eines Schritts** unten) und auf einem Kit
  oder einer Drums-Lane **EUCLID**.
- **TRIG**: **K1** Ratchet (1–8 Schläge), **K2** Ramp, **K3** Trig-Bedingung
  (Always, n:m, Fill, First, Pre, Nei und ihre Gegenteile). Auf einem Kit
  stellt **SHIFT** + **K2** die Tonhöhen-Ramp eines Pads ein.
- **EUCLID**: **K1** Schläge, **K2** Schritte, **K3** Rotation. **SHIFT** +
  **K1** legt die Lane-Länge fest.
- **SHIFT** + **B2** (**TIE**) bindet die Noten der Eingabemarke an den
  nächsten Schritt. Drück es noch einmal, um die Bindung zu lösen.
- **SHIFT** + **B3** (**INSERT**) setzt einen leeren Schritt an die
  Eingabemarke und schiebt den Rest nach hinten. Die Noten des letzten
  Schritts fallen am Ende heraus.
- Sonst stellen **SHIFT** + **K1**–**K3** die Clip-Länge in Sechzehnteln
  (die Karte **STEPS**, bis 64), Q und Taktart ein.
- **−** / **+** ändern die Oktave (auf einem Kit die Bank).
- Drehregler drücken, **SEQ** oder **SHIFT** + **SEQ** führen zurück zu
  Scenes, Clips, Roll oder Motion, je nachdem, was auf der Spur zuletzt
  offen war.

![SHIFT held on Step Edit](../../images/screens/stepeditshift.png)

### Der eigene Sound eines Schritts

Auf einer Kit- oder Keygroup-Spur hat **B1** auf Step Edit einen vierten
Kartensatz, **SOUND**. Er legt fest, was der Schritt der Eingabemarke spielt,
oder im Modus STEPS der gehaltene Schritt. Auf einem Kit wirkt er auf die
Note der Lane (die des letzten Pads).

| Karte | Werte |
| --- | --- |
| **K1** **SOUND** | **PAD** (das eigene Sample des Pads) oder irgendein Sample auf einem Kit- oder Keygroup-Pad des Projekts. Der Schritt spielt es über sein eigenes Pad: mit Stimmung, Hüllkurve, Filter, Pad FX und Sends des Pads. |
| **K2** **SLICE** | **PAD** (die ganze Region), ein Slice aus dem Chop des Samples oder **RND** (bei jedem Schlag ein zufälliger Slice). |
| **K3** **PLAY** | **PAD** (so, wie das Pad es spielt), **FWD**, **REV** oder **RND** (bei jedem Schlag zufällig vorwärts oder rückwärts). |

- **ERASE** + Regler setzt diese Karte zurück auf **PAD**.
- Ein Schritt mit eigenem Sample hat einen Ring um seine Note. Die Enden einer
  Note zeigen **PLAY**: nach hinten gerichtet für **REV**, nach vorn für
  **FWD**, beides für **RND**.
- Das Feld zeigt, woher der Sound kommt (seine Spur und sein Pad), seinen
  Namen und das ganze Sample, mit dem Slice des Schritts hell.
- **RND** wählt jedes Mal gleich, wenn der Clip von vorn spielt, damit ein
  Print oder ein Render so klingt, wie du es gehört hast.

**SAMPLE SELECT** auf Step Edit bei gehaltenem Schritt (oder auf den
**SOUND**-Karten) legt die Sounds auf die Pads:

| Bedienung | Wirkung |
| --- | --- |
| Pad | Der Schritt spielt das Sample dieses Pads. Es wird einmal gehört. |
| **−** / **+** | Die Spur, deren Pads gezeigt werden (Kits und Keygroups). |
| **PAD BANK** | Die Bank A–H (**SHIFT**: zurück). |
| Drehregler | Der nächste oder vorige Sound aller Spuren. |
| **B1** (**CLEAR**) | Der Schritt spielt wieder sein eigenes Pad: **SOUND**, **SLICE** und **PLAY** zurück auf **PAD**. |
| **B2** (**SLICES**) | Die Pads werden zu den Slices des Samples des Schritts. Drück ein Pad, um **SLICE** zu setzen. |
| **SAMPLE SELECT** oder Drehregler drücken | Zurück zu den Schritten. |

Ein Schritt merkt sich das Sample, nicht das Pad: Wenn ein Pad später mit
einem anderen Sample geladen wird, bleibt der Schritt, wie er ist.

**Den Clip verlängern**: Wenn die Eingabemarke auf dem letzten Takt steht,
erscheinen am rechten Rand ein **+** und ein Pfeil. Der Clip kann wachsen.

1. Dreh den Drehregler über den letzten Schritt hinaus, drück **REST** oder
   schreib einfach weiter. Die Eingabemarke geht in einen neuen Takt weiter.
   Seine Schritte sind Umrisse, und der Kopf zeigt **NEW BAR**.
2. Schreib dort einen Schritt: ein Pad im Modus PLAY, ein Pad im Modus STEPS
   oder eine Taste auf einer MIDI-Tastatur. Der Clip wächst bis zum Ende
   dieses Takts. Der Schritt und die neue Länge sind ein Undo.

- Lass den neuen Takt leer, und der Clip bleibt, wie er war. Dreh darüber
  hinaus weiter, und die Eingabemarke geht zurück auf Schritt 1.
- Im Modus STEPS leuchten die Pads hinter dem Ende des Clips schwach, wie
  leere Schritte. Drück eins, um den Clip wachsen zu lassen.
- Ein Clip wächst höchstens auf 128 Takte.

![A new bar on Step Edit](../../images/screens/stepeditspare.png)

![The TRIG cards](../../images/screens/stepsratchet.png)

![The EUCLID cards](../../images/screens/stepseuclid.png)

**Motion**

Motion listet jede Lane des Clips auf, die aufgenommene Reglerbewegungen
enthält, eine Zeile je Lane: links der Name der Lane, rechts ihre Linie über
den Clip. Der Kopf zeigt, wie viele Lanes der Clip enthält. Auch eine Lane,
deren Effekt-Slot inzwischen geleert wurde, wird aufgeführt, mit ihrem Slot
und Parameter (**FX 2 PARAM 1**), damit sich ihre Punkte löschen lassen. Um
Motion aufzunehmen, dreh einen Regler, während **SEQ RECORD** an ist, auf
jeder Seite. Eine Bewegung, die über eine ältere aufgenommen wird, ersetzt
sie: Die alten Punkte verschwinden, während der Regler sich bewegt, und
bleiben, wo du ihn in Ruhe lässt. Auf einer Plug-in- oder MIDI-Spur wird auch
der Pad-Druck aufgenommen, eine **PRESSURE**-Lane für jede Note (**PRESSURE C4**). Ein Clip ohne Motion zeigt **No motion**.

Die Lane in der Hand hat die hohe Zeile. **K1**–**K3** sind ihre Dreiergruppe
von Lanes (Lanes 1–3, 4–6 und so weiter), jede in der Farbe ihres Reglers
markiert; die anderen Zeilen sind grau. Sieben Zeilen sind gleichzeitig
sichtbar. Bei mehr folgt die Liste der Lane in der Hand, und ein Pfeil mit
einer Zahl zeigt, wie viele Lanes darunter liegen.

| Bedienung | Wirkung |
|---|---|
| **−** / **+** | Die Lane davor oder danach. Hinter **K3** kommen die nächsten drei Lanes auf die Regler. |
| **K1**–**K3** | Drehen: diese Lane in der Hand. Bei **SEQ RECORD** an wird die Bewegung darin aufgenommen. Die Lane eines Kit-Pads wählt dieses Pad. |
| Pad (Kit) | Spielt das Pad und nimmt seine erste Lane in die Hand. Pads mit Motion leuchten, das Pad der Lane in der Hand leuchtet weiß. |
| Drehregler | Geht durch die Punkte der Lane in der Hand. Der Kopf zeigt, wo der Punkt unter dem Cursor liegt und welchen Wert er hat. |
| **ERASE** (Stopp) | Löscht den Punkt unter dem Cursor. |
| **ERASE** gehalten (Wiedergabe) | Löscht die Punkte der Lane in der Hand, während die Abspielposition sie passiert, in Rot gezeigt. Lass los, um aufzuhören. Ein Undo. |
| **ERASE** + **K1**–**K3** | Löscht die Lane dieses Reglers sofort. **SHIFT** + **−** bringt sie zurück. |

Um einen Punkt zu löschen:

1. Wähle die Lane mit **−** / **+**, ihrem Regler oder ihrem Pad.
2. Dreh den Drehregler, um durch die Punkte der Lane zu gehen. Der Punkt unter
   dem Cursor ist weiß.
3. Drück **ERASE**. Der Punkt verschwindet, und der Cursor springt zum
   nächsten.

Auf einem Kit werden auch Pad-Mutes aufgenommen. Bei **SEQ RECORD** an halte
**MUTE** und drück ein Pad: Der Mute geht in den Clip, auf die **MUTE**-Lane
des Pads, an oder aus, ohne Zwischenschritte. Jeder Durchlauf des Clips
beginnt mit den Mutes, wie du sie gesetzt hast, und **STOP** setzt sie
zurück. Die Lane erscheint auf Motion als **A05 MUTE**; dreh ihren Regler, um
das Pad dort stumm oder wieder laut zu schalten.

Der Mute einer ganzen Spur wird auf dieselbe Weise aufgenommen, auf jeder Art
von Spur. Bei **SEQ RECORD** an öffne den Mixer, halte **MUTE** und drück das
Pad der Spur. Der Mute geht in den Clip, den diese Spur spielt, egal welche
Spur gewählt ist, und erscheint auf der Motion dieser Spur als **TRACK MUTE**.
Ein Undo nimmt die ganze Aufnahme zurück, mit den Mutes auf jeder Spur. Der
Mixer und die Pads zeigen den Mute, den du hörst, und **MUTE** + Pad schaltet
ihn um. Eingefrorene Spuren und leere Clips nehmen keine Mutes auf, und Solos
werden nicht aufgenommen.

Auch Flex Beat wird aufgenommen. Bei **SEQ RECORD** an drück ein Pad auf Flex
Beat (**SHIFT** + **PAD FX**): Der Effekt geht auf die **FLEX BEAT**-Lane der
gewählten Spur, und **K3** auf ihre **FLEX MIX**-Lane. Jeder Durchlauf des
Clips beginnt mit Flex Beat auf Empty und dem Mix, wie du ihn gesetzt hast,
und **STOP** setzt beides zurück. Bei Loop an bekommt ein Effekt, der noch
spielt, wenn der Clip von vorn beginnt, am Anfang einen Punkt, damit er
weiterspielt. Ein One Shot spielt bis zum Ende seines Takts. Beide Lanes
ändern den Master, also nutze sie auf jeweils einer Spur: Wenn zwei Spuren sie
haben, zählt der letzte Punkt. Ein Pad, das du von Hand drückst, spielt bis
zum nächsten Punkt der Lane.

![Motion](../../images/screens/motion.png)

Du kannst Motion auch von Hand zeichnen, als Punkte, die durch gerade Linien
verbunden sind, ohne **SEQ RECORD**. Halte **SHIFT** und drück **B3**
(**DRAW**), um den Zeichenmodus ein- oder auszuschalten. Solange er an ist,
zeigt der Kopf **DRAW** und wo der Cursor steht, und das Licht der Taste
leuchtet, solange du **SHIFT** hältst.

Punkte kommen auf die Lane in der Hand. Um eine neue Lane zu beginnen, dreh
zuerst ihren Parameter, auf jeder Seite: Bei Zeichenmodus an listet Motion
sie als leere Zeile, und **SHIFT** + **B3** nimmt sie in die Hand. Auf einem
Clip, der noch keine Motion hat, ist die erste angebotene Lane die Stimmung
des letzten Kit-Pads, sonst der erste Favorit der Spur.

| Bedienung | Wirkung im Zeichenmodus |
|---|---|
| Drehregler | Bewegt den Cursor um einen Schritt von Q. Er hält unterwegs an jedem Punkt der Lane an und geht bis zum Ende des Clips: Ein Punkt dort ist der Wert, den die Lane erreicht, wenn der Clip von vorn beginnt. |
| **PUSH** | Setzt einen Punkt am Cursor, mit dem Wert, den die Lane dort hat. Die Lane läuft von ihm in gerader Linie zum nächsten Punkt. Vor dem ersten Punkt hält die Lane den Wert des ersten Punkts, nach dem letzten Punkt den des letzten. |
| **PUSH** auf einem Punkt | Schaltet ihn um zwischen einer Linie zum nächsten Punkt und einer Stufe, die hält (aufgenommene Punkte halten). Punkte auf einer **MUTE**- oder **FLEX BEAT**-Lane halten immer. |
| **K1**–**K3** | Bei **SEQ RECORD** aus: stellt den Wert des Punkts unter dem Cursor ein. Die Karte zeigt den Wert des Punkts. Der Fader tut dasselbe, wenn er diesem Regler folgt. |
| **SHIFT** + Drehregler | Bewegt den Punkt unter dem Cursor entlang des Clips. |
| **ERASE** | Löscht den Punkt unter dem Cursor. |

Gefüllte Punkte sind Punkte mit Linie, Punkte mit Ring sind Punkte, die
halten. Jede Änderung ist ein Undo-Schritt.

![Motion points](../../images/screens/motionpoints.png)

**B3** hat drei Seiten: **MOTION**, **MOD** und **MACRO**. Drück **B3**
noch einmal, um durch sie zu schalten. Der lange Punkt unter der Taste zeigt,
welche offen ist. **B1** und **B2** bleiben auf allen dreien **SCENES**
(**CLIPS** bei Scenes Off) und **ROLL** (oder **TRIG**).

- **MOD**: acht Modulatoren. Jeder ist ein LFO (synchron oder frei) oder ein
  Envelope Follower einer Spur oder eines Bus. Er bewegt bis zu vier
  Parameter irgendwo im Projekt.
- **MACRO**: acht Makros. Jedes dreht bis zu acht Parameter auf einmal, jeden
  zwischen seinem eigenen unteren und oberen Wert.
- **SHIFT** + **B3** (**ADD**) weist den zuletzt gedrehten Regler dem
  Modulator oder Makro im Bild zu.
- **−** / **+** wählen den Modulator oder das Makro. Dreh den Drehregler, um
  ein Ziel zu wählen. Drück den Drehregler oder **ERASE**, um es zu entfernen.

| Seite | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulator 1–8 | Rate (Follower: Anstieg) | Die Tiefe des Ziels |
| **MOD**, **SHIFT** | Off, LFO oder Follow | LFO-Form oder Quelle des Followers | Free oder Sync (Follower: Abfall) |
| **MACRO** | Makro 1–8 | Sein Wert | Das obere Ende des Ziels |
| **MACRO**, **SHIFT** | | | Das untere Ende des Ziels |

![An LFO modulator](../../images/screens/modlfo.png)

## Lanes mit eigener Länge

Auf einem Kit kann die Lane jedes Pads mit einer eigenen Länge in einer
Schleife laufen, kürzer als der Clip. Eine Hi-Hat-Lane mit 6 Schritten in
einem Clip mit 16 Schritten läuft für sich gegen die anderen Pads.

![A lane of 6 steps](../../images/screens/stepslane.png)

1. Drück **SHIFT** + **SEQ**, um Step Edit zu öffnen.
2. Drück **SHIFT** + **B1** (**PADS**) für den Modus STEPS.
3. Halte **SAMPLE** und drück das Pad, dessen Lane du einstellen willst.
4. Halte **SHIFT** und dreh **K1** (**LANE**), um die Länge der Lane in
   Schritten festzulegen. **All** ist die Länge des Clips.

Der Kopf zeigt die Länge der Lane (**LANE 6**). Die Schritte hinter ihrem Ende
sind dunkel, und die Abspielposition läuft mit der Lane im Kreis.

| Bedienung | Wirkung |
| --- | --- |
| **SHIFT** + **K1** im Modus STEPS | Legt die Länge der Lane fest: 1 Schritt bis **All**. |
| **SHIFT** + **K1** auf den **EUCLID**-Karten | Dasselbe. |

- Die Lane beginnt mit dem Clip und läuft dann für sich. Trig-Bedingungen
  zählen die eigenen Durchläufe der Lane.
- **SEQ RECORD** und Note Repeat schreiben die Noten der Lane dorthin, wo die
  Lane sie spielt.
- Time Correct und das Feeling des Clips halten die Noten der Lane innerhalb
  der Lane.
- Noten hinter dem Ende der Lane bleiben erhalten, werden aber nicht gespielt.

## Clips mit ungeraden Längen

Der Clip jeder Spur läuft in einer Schleife mit seiner eigenen Länge. Ein Clip
mit 7 Sechzehnteln auf einer Spur gegen 16 auf einer anderen läuft gegen ihn
im Kreis: ein Polymeter über Spuren hinweg.

1. Wähle auf Clips die Spur.
2. Halte **SHIFT** und dreh **K1**, um die Länge in Sechzehnteln festzulegen,
   1 bis 64. Die Karte zeigt **7/16**.

- Der Clip beginnt auf dem Takt, auf dem er gestartet wird, und läuft dann für
  sich.
- Für ganze Takte dreh **K1** ohne **SHIFT**.

## Time Correct

Drück **SHIFT** + **Pad 14**. Time Correct ändert, wie der Clip spielt, ohne
die Noten zu bewegen, bis du es anwendest.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** Stärke, **K2** Raster (**Q**, auf **K2** wie auf Clips), **K3** der
  Swing des Clips, derselbe Swing wie **K3** auf Clips. Die Stärke zieht die
  Noten zum Raster hin; der Swing spielt bei jeder Stärke.
- **SHIFT** + **K1** Humanize, **SHIFT** + **K2** Velocity-Humanize,
  **SHIFT** + **K3** Groove-Anteil.
- **ERASE** + ein Regler setzt diesen Wert auf seinen Standard zurück.
- Die Pads spielen die Sounds der Spur, sodass du das Timing hörst, während
  du drehst.
- **−** / **+** gehen zum vorigen oder nächsten Clip der Spur.
- **B3** (**QUANTIZE**) schaltet es aus und ein, zum Vergleichen.
- **SHIFT** + **B2** (**ALL**) wendet dieselben Einstellungen auf die anderen
  Clips der Spur an.
- **B1** (**APPLY**) verschiebt die Noten dorthin, wo Time Correct sie
  spielt, mit den Velocities, die du hörst, und setzt Time Correct zurück auf
  aus. Der Clip klingt gleich, und Roll und Step Edit zeigen die Noten auf dem
  Raster. Undo nimmt es zurück. **APPLY** erscheint, solange Time Correct den
  Clip ändert.
- Drück **SHIFT** + **Pad 14** noch einmal, um es zu schließen.

### Den Groove von einem anderen Clip übernehmen

![Time Correct with B2 held](../../images/screens/timecorrectgroove.png)

1. Halte **B2** (**GROOVE**). Die Pads und der Bildschirm zeigen die Clips
   der Spur: der Clip des Grooves leuchtet, der Clip, den du korrigierst,
   leuchtet weiß, Clips mit Noten leuchten schwach.
2. Drück ein Pad. Das Timing und die Accents seines Clips spielen sofort auf
   deinen Noten. Drück dasselbe Pad noch einmal für keinen Groove.
3. Drück **PAD BANK** für die nächste Bank von Clips, **−** / **+** für die
   Clips einer anderen Spur.
4. Lass **B2** los. Die Pads spielen wieder die Sounds der Spur, und der
   Bildschirm zeigt **GROOVE** mit dem Namen des Clips.

Ein Clip, der auf dem Raster geschrieben wurde (Schritteingabe oder mit Rec
Quantize an aufgenommen), gibt nur einen Groove aus Accents: Seine Noten haben
kein Timing, das man übernehmen könnte.

## Halb und doppelt

| Bedienung | Wirkung |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Halbiert die Länge des Clips. Was in der zweiten Hälfte liegt, wird entfernt. |
| **SHIFT** + **Pad 3** (Double Seq) | Verdoppelt die Länge des Clips. Die neue Hälfte ist eine Kopie der ersten oder leer: **Double Seq** in [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Jede Note doppelt so weit vom Anfang und doppelt so lang. Die Länge bleibt: Noten, die über das Ende hinaus geschoben werden, werden entfernt. |
| **SHIFT** + **Pad 7** (Double Speed) | Jede Note halb so weit vom Anfang und halb so lang. Die Länge bleibt. |

Motion und gemerkte Pad-FX-Punches gehen mit den Noten. Jedes ist ein
Undo-Schritt.

## Szenen und Folgeaktionen

Eine Szene merkt sich für jede Spur einen Clip oder aus (siehe
[Szenen](#szenen)). Clips zeigt die aktive Szene in seinem Kopf.

- Drück auf Clips den Drehregler, um die aktive Szene noch einmal zu starten:
  Jede Spur geht zurück auf den Clip, den sie merkt, im Tempo der Szene.
- **SHIFT** + **B1** (**SCENE**): **K1** stellt das Tempo der aktiven Szene
  ein (unter 30 ist None), **K2** ihre Farbe. Drück den Drehregler, um die
  Szene zu benennen. Drück **ERASE**, um die Szene zu leeren (ein Undo). Der
  Kopf zeigt **SCENE** und die Nummer der Szene sowie ihren Namen.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) stellt die **Folgeaktion** des gewählten Clips
ein: was der Clip tut, nachdem er eine Weile gespielt hat.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop oder Return.
  **Return** geht zurück zum Clip, den die Spur vor diesem gespielt hat, egal
  wo er liegt: Stell es auf einem Fill ein, starte den Fill, und die Spur geht
  von selbst zurück. Ein Fill, der von einem anderen Clip mit Return gestartet
  wird, geht zurück zum Clip vor beiden. War die Spur vorher aus oder
  gestoppt, wird sie wieder still. Wenn vorher nichts gespielt wurde, spielt
  der Clip weiter.
  Next, Previous und Any gehen durch die Clips der Spur mit Noten. Ein leerer
  Clip zählt auch, wenn er eine eigene Folgeaktion hat: Die Spur ist so lange
  still, wie **AFTER** sagt. Bei eingeschalteten **Scenes** halten Next und
  Previous auch auf einem leeren Clip, den eine Szene neben Clips mit Noten
  anderer Spuren hält. Ohne eigene Folgeaktion bleibt die Spur dort still, bis du
  eine Szene oder einen Clip startest.
- **K2** (**AFTER**): nach 1–64 Takten oder 1–64 Durchläufen.
- **K3** (**CHANCE**): die Wahrscheinlichkeit der ersten Aktion. **SHIFT** +
  **K1** (**OR**) legt die zweite Aktion fest.
- Drück den Drehregler, um die Folgeaktion auf den Clip zu legen, auf dem
  jede andere Spur ist.

### Seite Scenes

Bei **Scenes** auf On öffnet **SEQ** **Scenes**. Drück auf Clips **B1**.

- Die Pads sind die 16 Szenen der Bank, angeordnet wie die Pads. Drück ein
  Pad, um seine Szene zu starten (siehe
  [Wann ein Start beginnt](#wann-ein-start-beginnt)). **PAD BANK** schaltet die
  Bank weiter.
- Eine Zelle ist getönt, wenn die Szene Clips merkt, und schlicht, wenn sie
  nichts merkt (sie ist neu). Ein Strich kennzeichnet eine Szene, die nur Stille
  merkt: jede Spur aus oder auf einem leeren Clip.
- **ERASE** + Pad leert die Szene: Sie merkt wieder nichts und verliert Namen,
  Tempo und Farbe. Undo bringt sie zurück.
- **SHIFT** + **ERASE**, dann zwei Pads: kopiert die erste Szene auf die
  zweite. Die Kopie bekommt Namen, Tempo, Farbe und Mutes. Jeder Clip, den die
  Szene merkt, wird in den nächsten freien Clip der Spur kopiert (leer, von
  keiner anderen Szene gemerkt und nicht im Song), damit sich die beiden
  Szenen getrennt bearbeiten lassen. Eine Spur ohne freien Clip merkt in
  beiden denselben Clip: Die Meldung sagt, wie viele (**2 CLIPS SHARED**). Ein
  Undo. Drück **ERASE**, um abzubrechen.
- Die zuletzt gestartete Szene ist die aktive Szene. Der Drehregler stellt
  ihr Tempo ein (unter 30 ist None). **SHIFT** + Drehregler stellt ihre Farbe
  ein: Ihre Zelle und ihr Pad leuchten darin. Drück den Drehregler, um sie zu
  benennen. **ERASE** leert sie.
- **In den Song**: Halte den Drehregler, um das Menü zu öffnen, und drück
  **INSERT INTO SONG**. Song öffnet sich mit der aktiven Szene, die du mit
  einem Druck platzierst (siehe
  [Eine Szene einfügen](song.md#eine-szene-einfügen)).
- **Szenenfarbe**: Halte den Drehregler, um das Menü zu öffnen, und drück
  **COLOUR** (auf Clips: **SCENE COLOUR**). Die Pads leuchten in den 16
  Farben. Drück ein Pad oder dreh den Drehregler, um eine Farbe für die aktive
  Szene zu wählen. **B3** (**DONE**) oder ein Druck behält sie (ein Undo).
  **B1** (**BACK**) behält die Farbe, die sie hatte. **B2** (**NONE**) nimmt
  ihr die Farbe.
- **K1**–**K3** stellen die Folgeaktion des gewählten Clips ein, wie auf
  **FOLLOW**. **SHIFT** + **K1** stellt die zweite Aktion ein. **SHIFT** +
  **B3** (**ALL**) legt die Folgeaktion auf den Clip, auf dem jede andere Spur
  ist. In Basic gibt es keine Folgeaktionen: **K1**–**K3** stellen Länge,
  Raster und Swing des Clips der gewählten Spur ein, wie auf Clips.
- **−** / **+** wählen die Spur. Die Markierungen rechts sind die Spuren: hell
  auf dem Clip, den die aktive Szene merkt, schwach auf einem anderen Clip,
  rot bei Mute, ein Quadrat bei aus, ein roter Ring bei Stopp durch eine
  Folgeaktion.
- **SHIFT** + **B2** (**CAPTURE**), dann ein Pad: Diese Szene merkt die Clips,
  die jetzt spielen (eine gestoppte Spur wird als aus gemerkt), als ein Undo.
  Es werden keine Noten kopiert. **B1** (**CANCEL**) bricht vor einem Pad ab.

## Tempo

Tipp **TAP TEMPO** an, um das Tempo durch Tippen einzustellen. Bei **BPM per
clip** an stellen die Taps das BPM des spielenden Clips ein, und das Display
zeigt, welcher: **A2 · 128.5 BPM**. Halte **TAP TEMPO** und dreh den Drehregler, um es in ganzen BPM einzustellen, wie in der
Original-App: Die Seite **Tempo** erscheint, solange du hältst, und geht
zurück, wenn du loslässt.

Halte **TAP TEMPO** eine halbe Sekunde lang, ohne zu drehen, um die Seite
Tempo zu öffnen und offen zu halten. Halte **TAP TEMPO** dort noch einmal, um
sie zu schließen.

![Tempo](../../images/screens/tempo.png)

- **K1** Tempo, **K2** Swing für jede Spur, **K3** Click-Lautstärke. Er wird
  zum eigenen Swing jedes Clips addiert (Clips **K3**).
- Der Kopf zeigt die Tonart des Projekts (Grundton und Skala). Stell sie auf
  [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) oder mit
  [16 Levels](kits-and-sampling.md#16-levels) vom Typ Scale (**K2**, **K3**)
  ein.
- **B1** halbiert, **B3** verdoppelt das Tempo. **B2** (**CLICK**) stellt das
  Metronom auf Off, On oder Rec. Sein Sound steht in Settings > **SEQ** >
  **Metronome**.
- Der Drehregler ändert das Tempo um 0,1 BPM, **−** / **+** um 1 BPM.
- Drück den Drehregler, um zwischen einem Tempo für das Projekt und einem
  Tempo für jeden Clip umzuschalten.
- Bei einem Tempo für jeden Clip kann auch jeder Clip seine eigene Taktart
  haben: **SHIFT** + **K2** auf Clips stellt sie für den gewählten Clip auf
  jeder Spur ein (die Karte zeigt **A3 TIME SIG**). Der zuletzt gestartete
  Clip bestimmt die Schläge und Takte des Metronoms. Ein Clip, den du nie
  eingestellt hast, spielt in der Taktart des Projekts, und Song zählt seine
  Takte in der des Projekts.

![SHIFT on Clips: A2 STEPS and A2's own TIME SIG](../../images/screens/patternssteps.png)

Jede Tempoänderung ist ein Undo-Schritt: eine Drehung von **K1** oder des
Drehreglers oder ein Druck auf **B1**, **B3**, **−** / **+** oder **TAP
TEMPO**.

---

Previous: [Audiospuren](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)
