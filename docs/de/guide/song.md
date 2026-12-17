# Song

Previous: [Sequenzer](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)

Drück **SHIFT** + **Pad 12**, um **Song** zu öffnen. Drück es auf Song noch
einmal, um sie zu schließen. Die eigenen Tasten von Song bleiben ihre Aktionen:
**B1** (**EXPORT**), **B2** (**MUTE**) und **B3** (**PLACE**, oder **DUPLICATE**
auf einem Clip). Jede Spur hat eine Lane. Jede Lane enthält Kopien der Clips
dieser Spur, auf der Zeitleiste platziert. Auf dieser Seite ist eine platzierte
Kopie ein Clip, und der eigene Clip der Spur, den sie spielt (A1 bis H16, die auf
Clips), ist ihr Quell-Clip. Die Kopfzeile zeigt Takt und Zeit des Cursors und den
Loop.

![Song](../../images/screens/song.png)

| Bedienelement | Aktion |
| --- | --- |
| Drehregler | Den Cursor um einen Takt bewegen. |
| Pads | Eine Lane wählen. Eine leere Spur öffnet ihre [Karten für neue Spuren](tracks.md#eine-neue-spur-anlegen) und kehrt dann zu Song zurück. |
| **K1** | Zoom (4–64 Takte). |
| **K2** / **K3** | Quell-Clip und Länge (1–128 Takte) des nächsten Clips oder die des Clips unter dem Cursor. **K2** geht durch die Quell-Clips der Spur, die Noten enthalten, und den nächsten leeren (A1, A2 … H16). |
| **PAD BANK** | Alle 16 Spuren auf einmal zeigen oder wieder die Lanes der gewählten Spur. Sind alle Spuren zu sehen, wirken Kopieren, Platzieren und Löschen eines Loop-Bereichs auf jeder Spur. |
| **B3** | Einen Clip mit dem Quell-Clip auf **K2** und der Länge auf **K3** am Cursor platzieren. Der Cursor geht ans Ende des Clips, wo der nächste hinkommt. Auf einem Clip: ihn hinter sich selbst duplizieren, der Cursor auf der Kopie. |
| **B2** (**MUTE**) | Den Clip muten oder den Mute aufheben. Das Licht der Taste leuchtet, solange der Clip gemutet ist. |
| **SHIFT** + **B2** (**MOTION**) | Den Quell-Clip auf der Motion-Seite öffnen. |
| **SHIFT** + **B3** (**OWN CLIP**) | Dem Clip eine eigene Kopie seines Quell-Clips geben. |
| **SHIFT** + **B1** (**JAMS**) | Die Jams, die du außerhalb von Song gespielt hast, zum Anhängen ans Ende des Songs (siehe [Jam-Mitschnitt](#jam-mitschnitt)). |
| Drehregler drücken | Die Noten des Clips öffnen: Roll oder bei einem Kit Step Edit. Auf leerer Zeit einen Clip platzieren, wie **B3**. Mit einem Teil in der Hand: ihn am Cursor platzieren. |
| Drehregler gehalten | Das Menu, mit **COPY PART** (siehe [Abschnitte](#abschnitte)) und auf einem Clip **MOVE CLIP** (siehe [Einen Clip verschieben](#einen-clip-verschieben)). |
| **CHOP** | Den Clip am Cursor teilen. |
| **ERASE** | Den Clip löschen. Mit einem Loop-Bereich: seine Takte herausnehmen (siehe [Abschnitte](#abschnitte)). |
| **SHIFT** + **ERASE** | Den Clip kopieren, hinter sich selbst platziert. Mit einem Loop-Bereich: seine Takte kopieren. |
| **NOTE REPEAT** | Den Clip bis zum nächsten Marker wiederholen. |
| **LOOP** | Drück es am ersten Takt, beweg den Cursor, drück es am letzten Takt: Das ist der Loop. Auf einem Clip drück es zweimal, ohne den Cursor zu bewegen, um die Takte des Clips zu loopen. Bei eingeschaltetem Loop schaltet ein Druck ihn aus. |
| **SHIFT** + Drehregler drücken | Einen Marker hinzufügen. Auf einem Marker: ihn benennen. |
| **−** / **+** | Zwischen Markern springen (ohne Marker zwischen Clip-Kanten). |
| **PLAY** | Den Song ab dem Cursor spielen. |
| **SHIFT** + **PLAY** | Nachdem der Song gestoppt wurde: ihn ab dem Takt fortsetzen, an dem er stoppte. Nachdem der Song bis zum Ende gespielt hat: ihn ab Takt 1 spielen. |

Jede Clip-Bearbeitung ist ein Rückgängig-Schritt. Solange der Loop spielt, spielt
bei jedem Durchlauf der Clip jeder Spur seinen Quell-Clip ab der Stelle, an der der
Song steht, sodass ein Loop innerhalb eines längeren Clips im Takt bleibt. Ein
Clip, den du änderst, während er spielt, ist ab dem nächsten Takt zu hören.

Ein Clip, der mitten in seinem Quell-Clip endet, stoppt seine Sounds an seinem
Ende: One-Shot-Samples und gehaltene Noten spielen nicht in den nächsten Takt
weiter. Ein Clip, der am Ende seines Quell-Clips endet, lässt sie ausklingen. Ein
gemuteter Clip danach stoppt sie.

**Tempo-Lane**: **SHIFT** + **K1** (**BAR TEMPO**) stellt das Tempo ab dem Takt
des Cursors ein. Dreh es unter 30 (**Off**), um diesen Punkt zu entfernen.
**SHIFT** + **K2** (**SHAPE**) macht die Änderung zu einem **Step** an ihrem Takt
oder zu einer **Ramp** vom Punkt davor. Vor dem ersten Punkt spielt das Tempo des
Projekts: Das Drücken einer Szene mit eigenem Tempo ändert es. Mit Punkten zeigt
sich die Lane über den Spuren, mit dem Tempo am Cursor.

![Die Tempo-Lane](../../images/screens/songtempo.png)

## Einen Clip verschieben

1. Setz den Cursor auf den Clip.
2. Halte den Drehregler, um das Menu zu öffnen, und wähl **MOVE CLIP**. Der
   Cursor geht zum ersten Takt des Clips, und die Kopfzeile zeigt **MOVE** und
   seine Takte.
3. Dreh den Drehregler auf den neuen ersten Takt. **−** und **+** springen
   zwischen Markern. Der Clip zeigt, wo er landen würde.
4. Drück den Drehregler oder **B3** (**PLACE**).

![Ein Clip in der Hand auf Song](../../images/screens/songmove.png)

Ein Clip bewegt sich auf seiner eigenen Spur, und nichts anderes verschiebt sich.
Er landet nur auf freien Takten: Über einem anderen Clip hat er einen roten
Umriss, und das Platzieren sagt **Bars not free**. **B1** (**CANCEL**) oder
**ERASE** lässt den Clip, wo er war, ebenso das Pad einer anderen Spur. Das
Verschieben ist ein Rückgängig-Schritt.

## Eine Szene einfügen

Setz eine ganze Szene in den Song, auf jeder Spur auf einmal. Dafür müssen
Settings > **SEQ** > **Scenes** auf **On** stehen.

1. Drück auf [Scenes](sequencing.md#seite-scenes) das Pad der Szene.
2. Halte den Drehregler, um das Menu zu öffnen, und drück **INSERT INTO SONG**.
   Song öffnet sich mit dem Cursor am Ende des Songs. Die Kopfzeile zeigt, was in
   der Hand ist: **VERSE · 4 BARS**.
3. Dreh den Drehregler auf den gewünschten Takt oder drück **−** / **+**, um
   zwischen Markern zu springen. Um sie am Ende anzuhängen, lass den Cursor, wo
   er ist.
4. Drück den Drehregler oder **B3** (**PLACE**). Was am Cursor und danach steht,
   rückt auf jeder Spur weiter, um Platz zu machen. Der Cursor geht ans Ende des
   Teils: Drück noch einmal, um ihn noch einmal zu platzieren.
5. Drück **B1** (**CANCEL**) oder **ERASE**, um ihn abzulegen. Auch das Verlassen
   von Song tut das.

![Eine Szene in der Hand auf Song](../../images/screens/songinsert.png)

- Der Teil ist so lang wie der längste Clip der Szene mit Noten, in ganzen
  Takten. Kürzere Clips wiederholen sich.
- Jede Spur bekommt einen Clip, der den Clip spielt, den die Szene für sie hält.
  Eine Spur, die aus ist oder auf einem leeren Clip steht, bekommt keinen. Eine in
  der Szene gemutete Spur bekommt einen gemuteten Clip.
- Die eigenen Clips der Szene sind die Quell-Clips: Bearbeite einen, und beide
  ändern sich. **SHIFT** + **B3** (**OWN CLIP**) gibt einem Clip eine eigene Kopie
  seines Quell-Clips.
- Der Name der Szene, oder **SCENE** und ihre Nummer, wird zu einem Marker.
  Zweimal hintereinander platziert, bekommt sie einen Marker.
- Das eigene Tempo der Szene geht in die Tempo-Lane. Was danach kommt, behält das
  Tempo, das es hatte.
- Eine Szene ohne Tempo spielt mit dem Tempo des Songs weiter. Dort platziert, wo
  der Song noch keinen Tempopunkt hat, behält sie das Tempo, das du hörst, wenn du
  ihr Pad drückst, falls eine andere Szene ein eigenes Tempo hat.
- Der Loop-Bereich wandert mit den Takten, auf denen er liegt.
- Jedes Platzieren ist ein Rückgängig-Schritt. Ist kein Platz mehr (256 Clips oder
  999 Takte), ändert sich nichts, und das Display sagt **Song full**.

## Abschnitte

**COPY PART** kopiert den Teil am Cursor, von seinem Marker bis zum nächsten (oder
zum Ende des Songs), auf jeder Spur:

1. Setz den Cursor in den Teil.
2. Halte den Drehregler, um das Menu zu öffnen, und drück **COPY PART**. Die
   Kopfzeile zeigt Namen und Takte des Teils.
3. Beweg den Cursor und drück den Drehregler oder **B3** (**PLACE**), wie bei einer
   Szene.

Die Marker und Tempowechsel des Teils kommen mit. In einem Song ohne Marker ist
der ganze Song ein Teil.

Der Loop-Bereich markiert jeden anderen Abschnitt zum Kopieren oder Herausnehmen.

1. Beweg den Cursor zum ersten Takt des Abschnitts und drück **LOOP**. Beweg den
   Cursor zu seinem letzten Takt und drück noch einmal **LOOP**. Die Kopfzeile
   zeigt **LOOP** mit den Takten.
2. Drück **PAD BANK**, um auf allen Spuren zu arbeiten (die Kopfzeile zeigt
   **ALL**), oder lass es, um auf der gewählten Spur zu arbeiten.
3. Drück **SHIFT** + **ERASE**, um den Abschnitt zu kopieren. Die Kopfzeile zeigt
   **COPY** und seine Takte.
4. Beweg den Cursor und drück den Drehregler oder **B3** (**PLACE**). Was am Cursor
   und danach steht, rückt weiter, um Platz zu machen. Drück noch einmal, um eine
   weitere Kopie dahinter zu platzieren, zum Beispiel um einen Teil länger zu
   machen. Drück **B1** (**CANCEL**) oder **ERASE**, um aufzuhören.

Um einen Abschnitt herauszunehmen, setz den Loop-Bereich und drück **ERASE**. Was
danach kommt, rückt zurück und schließt die Lücke. Sind alle Spuren zu sehen,
rücken auch Marker und Tempopunkte nach, und eine Kopie bringt ihre eigenen mit.
Jedes Platzieren und jedes Löschen ist ein Rückgängig-Schritt.

Spielst du ab einem Takt nach dem Loop-Bereich, spielt der Song bis zu seinem
Ende weiter und stoppt.

## Im Song aufnehmen

Ist **SEQ RECORD** an, während der Song spielt, wird jeder Clip, den du startest,
im Song platziert.

1. Drück auf Song **PLAY**. Der Song spielt ab dem Cursor.
2. Drück **SEQ RECORD**.
3. Starte Clips oder Szenen: auf Clips, auf Scenes oder bei gehaltenem **SEQ**.
   Jeder Start platziert einen Clip auf der Lane dieser Spur dort, wo er beginnt:
   beim nächsten Takt oder, bei Settings > **SEQ** > **Launch** auf **Clip end**,
   wenn der Clip, der auf der Spur spielt (bei einer Szene der längste spielende
   Clip), endet. Bis dahin läuft der spielende Clip weiter. Der platzierte Clip
   wächst einen Takt nach dem anderen, solange sein Quell-Clip spielt. Nach 128
   Takten macht ein neuer Clip weiter.
4. Drück noch einmal **SEQ RECORD** oder **STOP**. Jeder Clip endet mit dem Takt,
   der gerade spielte.

Pad-FX-Punches, die du während der Aufnahme spielst, werden auch in den Song
geschrieben. Sie enden dort, wo der Song endet.

### Audiospuren

Auf der Lane einer Audiospur nimmt **SEQ RECORD** den Eingang der Spur auf die
Lane auf. Der Eingang ist der, der auf **INPUT** von Stage (**B2**) eingestellt
ist.

1. Drück das Pad der Spur, um ihre Lane zu wählen. Beweg den Cursor zu dem Takt,
   an dem du beginnen willst.
2. Drück **SEQ RECORD**, dann **PLAY**. Nach dem Vorzähler beginnt die Aufnahme am
   Cursor, in einem neuen Clip, dessen Quelle der erste leere Clip der Spur ist.
   Der Clip hat einen roten Rahmen und wächst einen Takt nach dem anderen.
3. Drück noch einmal **SEQ RECORD** oder **STOP**. Der Clip endet mit dem Takt,
   der gerade spielte. Sein Quell-Clip ist genauso lang.

- Drück **SEQ RECORD**, während der Song spielt: Die Aufnahme beginnt beim
  nächsten Takt.
- Clips unter der Aufnahme weichen ihr.
- Ist ein Loop an, stoppt die Aufnahme, wenn der Loop wieder von vorn beginnt. Eine
  Aufnahme ist höchstens 128 Takte lang.
- **SHIFT** + **−** (Rückgängig) nimmt den Clip und seine Aufnahme zusammen zurück.

## Jam-Mitschnitt

Perfect'OS behält jeden Jam. Von **PLAY** bis **STOP** außerhalb von Song merkt es
sich für jeden Takt den Clip, den jede Spur spielt, die gemuteten Spuren, das
Tempo und die Szenen, die du startest. Du musst nichts bereitmachen. Jeder Lauf
von **PLAY** bis **STOP** ist ein eigener Jam. Song zeigt unten rechts, wie viele
es gibt (**3 JAMS**), mit einem roten Punkt, solange einer geschrieben wird.

1. Spiel deine Clips: Starte Clips und Szenen, muten und entmute Spuren, ändere
   das Tempo.
2. Drück **STOP**.
3. Öffne Song (**SHIFT** + **Pad 12**) und drück **SHIFT** + **B1** (**JAMS**).
4. Dreh den Drehregler, um einen Jam zu wählen, und drück **B3** (**TAKE**).

**JAMS** zeigt den gewählten Jam groß: die Szenen, die du gestartet hast, die
Takte und die Clips jeder Spur. Darunter hat jeder Jam eine Zeile mit einem
kleinen Bild und seiner Länge, der neueste zuerst.

| Bedienelement | Aktion |
| --- | --- |
| Drehregler, **−** / **+** | Einen Jam wählen. |
| **K1** (**FROM**) / **K2** (**TO**) | Der erste und der letzte Takt, die übernommen werden. Der Rest ist gedimmt. |
| **B2** (**PLAY**), **PLAY** | Den Jam von **FROM** bis **TO** spielen, wie Song es tun wird. Drück noch einmal oder **STOP**, um zu stoppen. |
| **B3** (**TAKE**), Drehregler drücken | Die Takte hinter das Ende des Songs setzen. |
| **ERASE** | Den Jam löschen. |
| **B1** (**BACK**) | Zurück zu Song. |

**TAKE** setzt die Takte hinter das Ende des Songs oder auf Takt 1, wenn der Song
leer ist, und geht zurück zu Song:

- Jeder Lauf desselben Quell-Clips auf einer Spur wird zu einem Clip. Eine Spur, die
  nichts gespielt hat, oder ein leerer Quell-Clip bekommt dort keinen Clip.
- Takte, in denen eine Spur gemutet war (oder eine andere Spur solo war), werden zu
  gemuteten Clips. **B2** (**MUTE**) holt einen zurück.
- Jede gestartete Szene bekommt einen Marker mit ihrem Namen oder **SCENE** und
  ihrer Nummer.
- Tempowechsel werden zu Steps in der Tempo-Lane.

**TAKE** und **ERASE** sind je ein Rückgängig-Schritt. Ein Jam bleibt in der Liste,
nachdem du ihn übernommen hast. Perfect'OS behält die neuesten 8 Jams und
speichert sie mit dem Projekt. Ein Lauf, der kürzer als 2 Takte ist, wird nicht
behalten. Ein Jam füllt Song bis zu 999 Takten und 256 Clips; die Meldung sagt,
wenn etwas weggelassen wurde.

## Export

Drück **B1** (**EXPORT**):

- **B2** exportiert. Dreh zuerst den Drehregler, um zu wählen, was: ein
  **MIXDOWN** (32-Bit-Float-, 24-Bit- oder 16-Bit-WAV), **STEMS** (ein WAV pro Spur
  und Bus, eins pro Submix, in den die Spuren spielen, jedes Kit-Pad, das der Song
  spielt, und der Mix), eine **MIDI FILE**, ein **MPC 3**-Projekt oder ein
  Ableton **LIVE SET**. Die Taste zeigt die Wahl. Gib dem Export dann einen Namen
  (siehe [Benennen](projects-and-files.md#namen-vergeben)). Eine **MIDI FILE**, ein
  **MPC 3**-Projekt und ein **LIVE SET** funktionieren auch mit einem leeren Song:
  Sie nehmen die Clips.
- **B3** (**CLIP**) schreibt den Song in einen neuen Clip auf jeder Spur, von
  Anfang bis Ende.
- **B1** (**CANCEL**) geht zurück zum Song.

![Export](../../images/screens/songexport.png)

Exporte gehen nach `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` und
`PerfectOS/MIDI` auf der Karte. Eine `.mid`-Datei im Browser lädt ihre Noten in
den Clip der gewählten Spur.

### Stems von Kit-Pads

**STEMS** schreibt auch jedes Kit-Pad, das der Song spielt, als eigenes WAV, in
einen Ordner pro Kit neben dem eigenen WAV des Kits: `03 Drums pads/A01 Kick.wav`
ist Pad A01 von Spur 3, benannt nach seinem Sample.

- Das WAV eines Pads ist das Pad nach seinen eigenen Effekten, seiner Lautstärke
  und seinem Pan, mit Pegel, Pan und Mute der Kit-Spur, wie seine Pad-Sends
  genommen sind. Die Effekte, der Filter und der Kanalzug der Kit-Spur sind nicht
  darauf: Ist keiner auf dem Kit, ergeben seine Pads zusammen das WAV des Kits.
- Das eigene WAV des Kits enthält alle seine Pads, wie bisher. Nimm das eine oder
  das andere, nicht beide.
- Ist ein Plug-in in den [MIDI FX](instrument-and-midi-tracks.md#midi-fx-auf-kits)
  des Kits an, bekommen auch die Pads, die nur das Plug-in spielt, ein WAV.
  Perfect'OS schaut dann jedes Pad von A01 bis F12 an, das einen Sound hat, die
  Stems können also länger zum Schreiben brauchen.
- Ein Pad, das im Song stumm bleibt, bekommt kein WAV. Die Pads eines
  eingefrorenen Kits werden nicht aufgeteilt.
- Gibt es mehr Stems, als ein Durchlauf des Songs auf die Karte schreiben kann,
  spielt **STEMS** den Song für die übrigen Pads noch einmal. Die Job-Pille der
  Kopfzeile sagt, welcher Durchgang läuft (**STEMS 2/3**). Jeder Durchlauf hat
  dieselben Schläge.

### MPC-3-Projekt

**MPC 3** schreibt `PerfectOS/MPC 3/<name>.xpj` und seinen Ordner
`<name>_[ProjectData]` mit den Samples. MPC One, Live, Key, X und die
MPC-3-Software öffnen es.

- Jede Kit-Spur wird zu einer Drum-Spur. Ihre Pads behalten ihre Samples, Layer,
  Trim, Loop, Tune, Pegel, Pan, Mute-Gruppe, Hüllkurve, Filter und Warp.
- Ein Pad, das ein Instrument spielt (SFZ, MPC-Keygroup-Programm, EXS,
  DecentSampler), und ein Sample-Pad, das seine Clips mit anderen Tonhöhen spielen,
  wird zu einer eigenen Keygroup-Spur. Seine Noten gehen mit.
- Eine Keygroup-Spur wird zu einer MPC-Keygroup-Spur.
- Eine Audiospur wird zu einer MPC-Audio-Spur. Die Aufnahme jedes Clips wird zu
  einer Audio-Region in jeder Sequenz, die sie spielt.
- Eine Plug-in-Spur wird zu einer Audio-Spur ihrer Prints. Der Export rendert
  zuerst jeden Clip mit Noten und überspringt Prints, die aktuell sind. Das Projekt
  braucht eine Datei für seine Prints: Speichere es zuerst.
- Jede Szene wird zu einer MPC-Sequenz. Jede Spur spielt den Clip, den die Szene
  für sie hält, nichts, wo sie die Spur aus hält, und Clip 3 in Sequenz 3, wo sie
  nichts hält. Der Song wird zu einer Sequenz, **Song**, in der ersten freien
  Nummer, und MPC 3 öffnet sich auf ihr.
- Eine MIDI-Spur wird zu einer MPC-MIDI-Spur auf ihrem Kanal, mit ihrer Bank und
  ihrem Programm. Wähl ihren Ausgangsport auf der MPC.
- Eine Spur, die an einen Submix geschickt wird, spielt in MPC 3 in denselben
  Submix. Jeder Submix, in den eine Spur spielt, behält seinen Pegel, sein Pan,
  Mute und Solo.
- Effekte, Sends, die Kanalzüge des Mixers (Trim, EQ, Kompressor, Width), der Name
  eines Submixes, gemutete Busse, die Tempowechsel des Songs und Samples, die keine
  WAV-Dateien sind, bleiben draußen. Die Meldung nach dem Export sagt, was es war
  (**MIXER LEFT OUT** für den Mixer).

### Ableton Live Set

**LIVE SET** schreibt `PerfectOS/Ableton/<name> Project/` mit `<name>.als`
darin und einer Kopie jedes Samples in `Samples/Imported/`. Kopier den ganzen
Ordner auf einen Computer und öffne die `.als` in Ableton Live 12.1 oder neuer.

- Jede Szene wird zu einer Szene in der Session-Ansicht, mit ihrem Namen und
  Tempo. Der Clip einer Spur darin ist der Clip, den die Szene für sie hält, keiner,
  wo sie die Spur aus hält, und Clip 3 in Szene 3, wo sie nichts hält.
- Der Song wird in der Arrangement-Ansicht ausgelegt. Seine Marker werden zu
  Locators, sein Loop wird zum Loop von Live, und seine Tempowechsel werden zur
  Tempo-Automation.
- Noten spielen so, wie sie es in Perfect'OS tun: Swing, Ratchets, die
  Geschwindigkeit des Clips und die eigene Länge jeder Lane werden ausgeschrieben.
- Jede Kit-Spur wird zu einem Drum Rack mit einem Simpler auf jedem Pad. Pads
  behalten ihr Sample, Trim, Pegel, Pan, Tune, Hüllkurve, One Shot oder Gate, Loop,
  Reverse, Warp und Velocity-Layer. Eine Mute-Gruppe wird zu einer Choke-Gruppe.
- Ein Pad, das seine Clips mit anderen Tonhöhen spielen, wird zu einer eigenen
  Spur mit einem Simpler. Eine Keygroup-Spur wird zu einem Simpler oder bei einem
  Instrument mit mehreren Zonen zu einem Sampler (Sampler braucht Live Standard
  oder Suite).
- Eine Plug-in-Spur wird zu einer MIDI-Spur ihrer Noten ohne Instrument, plus einer
  Audio-Spur ihrer Prints daneben. Der Export rendert zuerst jeden Clip mit Noten,
  wie bei MPC 3: Speichere das Projekt zuerst.
- Eine MIDI-Spur wird zu einer MIDI-Spur. Jeder Clip sendet sein Programm.
- Die Aufnahmen einer Audiospur werden zu Audio-Clips.
- Jede Spur behält Pegel, Pan, Mute, Solo und Sends. Busse, an die Spuren senden,
  werden zu Return-Spuren.
- Effekte, Motion, Pad-Filter, Pad-Sends, die Kanalzüge des Mixers, die Submixe und
  gemutete Busse bleiben draußen: Eine Spur, die an einen Submix geschickt wird,
  spielt zum Master. Die Meldung nach dem Export sagt **MIXER LEFT OUT**, wenn der
  Mixer etwas davon hatte.

---

Previous: [Sequenzer](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)
