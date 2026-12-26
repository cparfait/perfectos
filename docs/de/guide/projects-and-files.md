# Projekte und Dateien

Previous: [MIDI und Sync](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)

## Die Seite Project

Drück **SHIFT** + **Pad 16**. Sie funktioniert auf jeder Seite, auch im
Sample-Browser (wo **SHIFT** + Pad 1–15 eine Datei auf das nächste leere Pad
lädt) und bei den Typen einer leeren Spur.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): das Projekt jetzt in seiner Datei sichern. Ein Projekt
  ohne Datei heißt **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**) sichert es
  unter einem neuen Namen; die alte Datei bleibt, wie sie war. **K3**
  (**FOLDER**) legt den Ordner fest, in den es kommt (siehe
  [Den Ordner wählen](#den-ordner-wählen)).
- **B2** (**OPEN**): die Liste der Projekte.
- **B3** (**NEW**): ein neues Projekt beginnen (fragt zuerst). Die Frage sagt,
  ob das offene Projekt vorher gesichert wird oder seine Änderungen verloren
  gehen. **B3** (**NEW**) beginnt es ohne Spuren und öffnet die Spurtypen auf
  Spur 1. **B2** (**KIT**) beginnt es mit einem der Werks-Kits des MPC auf
  Spur 1, sodass die Pads sofort spielen. **B1** bricht ab.

Oder dreh den Drehregler, um eines zu wählen, und drück ihn.

### Den Ordner wählen

Wenn du ein Projekt zum Sichern benennst, legt **K3** (**FOLDER**) fest, wohin
es kommt: **Projects** (oben in `PerfectOS/Projects`), irgendein Ordner darin
oder **New folder**. Es beginnt auf dem Ordner, den die Projektliste zeigt.
Bevor du die Liste öffnest, beginnt es auf dem eigenen Ordner des offenen
Projekts.

![SAVE AS with the folder on K3](../../images/screens/saveas.png)

Bei **New folder** fragt **B3** (**SAVE**) als Nächstes nach dem Namen des
Ordners und sichert das Projekt darin. **B1** (**CANCEL**) sichert dort
nichts.

### Ein Name, der schon vergeben ist

Wenn in diesem Ordner schon ein Projekt den Namen hat, fragt Perfect'OS:

![SAVE AS asks before it replaces a project](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): zurück zum Namen, um ihn zu ändern. Nichts wird
  gesichert.
- **B2** (**KEEP BOTH**): sichert mit einer Zahl hinter dem Namen (**Song 2**).
- **B3** (**REPLACE**): sichert über das andere Projekt. Seine eigenen Samples
  und Schleifen gehen auch, und Undo bringt sie nicht zurück. Beim eigenen Namen
  des offenen Projekts heißt die Taste **SAVE**.

### Sichern

Perfect'OS sichert das Projekt im Hintergrund, wie die Original-App. Drei
Sekunden, nachdem du zuletzt einen Regler benutzt hast, schreibt es das Projekt
in seine Datei, solange nichts spielt, aufnimmt oder printet. Ein neues
Projekt bekommt beim ersten Mal eine eigene Datei: **Project 1**,
**Project 2** und so weiter.

- Die Seite Project zeigt **SAVED**, oder **UNSAVED** bis zum nächsten
  Sichern.
- Solange der Sequenzer spielt, wird nichts gesichert. Stopp, und das Sichern
  folgt.
- Ein MPC-Projekt, das du öffnest, wird nicht im Hintergrund gesichert. Drück
  **B1** (**SAVE AS**), um ihm eine eigene Datei zu geben.
- **B1** (**SAVE**) sichert sofort, ohne auf das Sichern im Hintergrund zu
  warten.
- Bei geöffnetem MENU (**GO**) hat die Kachel **PROJECT** einen bernsteinfarbenen
  Rand und Punkt, solange das Projekt ungesicherte Änderungen hat.
- Die Seite Exit sichert, bevor sie ausschaltet oder verlässt.
- **NEW** und **LOAD** eines anderen Projekts sichern zuerst das offene
  Projekt (**SAVES FIRST**). Ein Projekt, das noch nicht gesichert ist, sagt
  **CHANGES LOST**, und **LOAD** fragt zuerst.
- Undo und Redo werden nicht mit dem Projekt gesichert.
- Um einen früheren Stand zu behalten, drück **SHIFT** + **B1** (**SAVE AS**),
  bevor du weitermachst.

Kann die Karte das Sichern nicht annehmen (sie ist voll, gesperrt oder
herausgenommen), geht nichts verloren:

- Das Projekt bleibt mit seinen Änderungen offen, und der Kopf bleibt
  **UNSAVED**. Ein Projekt ohne Änderungen bleibt gesichert, wie es war. Eine
  Meldung sagt warum, etwa **Unsaved · card full**, und die Seite Project sagt es
  ganz.
- Die Sicherung im Hintergrund versucht es alle zehn Sekunden erneut.
- **NEW**, **LOAD** und der Exit-Bildschirm machen erst weiter, wenn das Projekt
  gesichert ist. Auf ein noch laufendes **SAVE** wird ebenfalls gewartet, auch bei
  ausgeschaltetem Autosave, bevor irgendetwas gefragt wird. Lehnt die Karte ab,
  fragen **NEW** und **LOAD**: **B3** geht ohne die Änderungen weiter, **B1**
  bleibt. Auf dem Exit-Bildschirm sagen **POWER OFF** und **MPC APP** dann
  **DISCARDS**: Drück einen noch einmal, um ohne Sichern zu gehen.
- Schaff Platz auf der Karte und drück dann **B1** (**SAVE**).

Um nur zu sichern, wenn du es willst, schalte **Autosave** aus: Drück auf der
Seite Project **SHIFT** + **B2** (**AUTOSAVE**). Bei gehaltener **SHIFT**
leuchtet das Licht der Taste, solange Autosave an ist. Die Einstellung gilt für
jedes Projekt. Ein Projekt öffnet sich auf der Spur und der Szene, die beim
letzten Sichern gewählt waren. Es öffnet sich auch in dem Modus, in dem du es
gesichert hast: **SAMPLE** oder **SEQ** (auf Scenes, oder Clips bei
ausgeschalteten **Scenes**). Eine andere Spur oder einen anderen Modus zu wählen
ist keine Änderung, die Autosave sichert.

Bei Autosave aus:

- **B1** (**SAVE**) ist der einzige Weg, wie das Projekt in seine Datei kommt.
- Um zum zuletzt Gesicherten zurückzukehren, öffne die Liste, drück auf das
  offene Projekt und wähle **REVERT** (**TO SAVED**). Es fragt zuerst: **B3**
  (**REVERT**) geht zurück, **B1** bricht ab.
- **NEW**, **LOAD** eines anderen Projekts und die Seite Exit sichern nicht.
  Solange das Projekt Änderungen hat, sagen sie **DISCARDS** (**LOAD**:
  **CHANGES LOST**), und **LOAD** fragt zuerst.

Der Kopf zeigt **UNSAVED** in Bernstein, solange das Projekt Änderungen hat.

Der Chop eines Samples wird in der WAV-Datei des Samples gesichert, wie der MPC
Slices sichert: die Slices, der Chop-Typ und die von Hand gemachten Schnitte.
Der Chop kommt mit dem Sample in jedem Projekt zurück.

![The project list](../../images/screens/projectlist.png)

In der Liste:

- Dreh den Drehregler, um dich zu bewegen. **K1** springt, **K2** sortiert.
- Drück den Drehregler oder **B3**, um einen Ordner zu öffnen. **B1** geht
  zurück. Ganz oben in `PerfectOS/Projects` führt **B1** nach oben zu den
  eigenen Ordnern der Karte, sodass ein Projekt oder Kit irgendwo auf der Karte
  geladen werden kann. Ganz oben auf der Karte schließt **B1** die Liste.
- **B2** wechselt zwischen der Karte und dem internen Laufwerk des MPC
  (**INTERNAL**). Das interne Laufwerk enthält die Projekte der Original-App,
  ihr **Autosave** und die Werks-**Demos** und **Kits**. Es ist schreibgeschützt:
  seine Projekte haben Load und Load kit.
- Die Liste öffnet sich beim ersten Mal und nachdem du ein Projekt geladen hast
  auf dem offenen Projekt, sonst dort, wo du sie gelassen hast. Ein Projekt, das
  noch nicht auf der Karte gesichert ist, öffnet sie ganz oben auf der Karte.
  Jedes Laufwerk behält seinen eigenen Ordner und seine Zeile.
- **SHIFT** + **B2** (**FIND**) findet ein Projekt nach Namen (siehe
  [Ein Projekt finden](#ein-projekt-finden)).
- Drück den Drehregler oder **B3** auf einem Projekt, um sein Fenster zu
  öffnen. Seine Funktionen sind Karten. Das offene Projekt hat Save, Save as
  new, Rename, Duplicate, Move to folder, New folder here, Open at start (ein
  Licht hinter dem Wort leuchtet, solange es beim Start öffnet) und Delete. Ein
  anderes Projekt hat zuerst Load und **Load kit** (ohne Clips), das sein erstes
  Kit auf die gewählte Spur lädt, mit den
  [Send-Effekten](kits-and-sampling.md#die-send-effekte-eines-kits), die seine Pads
  nutzen.
- Save (oder Load) ist gewählt, wenn das Fenster sich öffnet. Dreh den
  Drehregler, um eine andere Karte zu wählen, und drück ihn. **B1** schließt das
  Fenster. Delete fragt zuerst: **B3** (**DELETE**) löscht die Datei, **B1**
  bricht ab. Undo bringt sie nicht zurück.
- **ERASE** auf einem Projekt fragt, ob es gelöscht werden soll, wie Delete.
  **SHIFT** + **ERASE** dupliziert es. In **STARRED** oder **RECENT** nimmt
  **ERASE** das Projekt aus der Liste und behält seine Datei.

![A project's sheet](../../images/screens/filesheetscroll.png)

![Delete asks first](../../images/screens/askdelete.png)

Während ein Projekt lädt, zeigt ein Fenster Loading den Fortschritt. Das Audio
blendet aus und wieder ein.

### Projekte mit Stern und zuletzt benutzte Projekte

Die ersten beiden Zeilen von `PerfectOS/Projects` und des obersten Ordners der
Karte, nach **SD card access**, sind **STARRED** und **RECENT**. Jede zeigt, wie
viele Projekte sie enthält. Ein Druck öffnet eine wie einen Ordner; **B1** geht
zurück.

![STARRED and RECENT at the top of the list](../../images/screens/projectlisttop.png)

- **STARRED**: die Projekte, die du mit einem Stern markiert hast. **SHIFT** +
  **B3** (**STAR**) markiert das Projekt unter dem Cursor mit einem Stern oder
  nimmt den Stern weg. Das Licht der Taste leuchtet bei einem Projekt mit Stern,
  und ein Projekt mit Stern zeigt in jedem Ordner einen Stern.
- **RECENT**: die letzten 16 Projekte, die du geöffnet oder gesichert hast, das
  neueste zuerst.

Ein Projekt in einem anderen Ordner zeigt den Namen dieses Ordners. Ein Projekt,
das du umbenennst oder verschiebst, bleibt in den Listen. Perfect'OS führt sie
in `PerfectOS/StarredProjects.txt` und `PerfectOS/RecentProjects.txt`.

### Ein Projekt finden

1. Drück in der Liste **SHIFT** + **B2** (**FIND**).
2. Tipp für jeden Buchstaben eines Teils des Namens eine Taste an, wie im
   Fenster Name: **3** **7** findet Drive home und Night Drive. Die gefundenen
   Buchstaben sind in der Liste unterstrichen, und die Liste wird beim Tippen
   kürzer. Die Tasten finden den Anfang eines Wortes. Beginnt kein Wort mit
   ihnen, finden drei Tasten oder mehr einen Teil innerhalb eines Wortes. Namen,
   die mit den Buchstaben beginnen, kommen zuerst. Ohne Eingabe steht das
   neueste Projekt zuerst.
3. Dreh den Drehregler oder drück Pad 1 oder 3, um eines zu wählen. **FOLDER**
   zeigt, wo es liegt. **−** und **+** gehen jeweils fünf weiter.
4. Drück den Drehregler oder **B3** (**OPEN**). Das Fenster des Projekts öffnet
   sich mit Load zuerst: Drück noch einmal, um es zu laden.

![FIND with DR typed](../../images/screens/projectfind.png)

Auf der Karte sucht FIND in `PerfectOS/Projects` und in `MPC-Sample/Projects` der
Original-App, auch in ihren Ordnern. Auf dem internen Laufwerk sucht es dort.
**ERASE** löscht einen Buchstaben, **SHIFT** + **ERASE** alle, und **B1**
(**CANCEL**) geht zurück zur Liste.

### Ein Projekt löschen

1. Öffne die Projektliste: **SHIFT** + **Pad 16**, dann **B2** (**OPEN**).
2. Dreh den Drehregler zum Projekt.
3. Drück **ERASE**: Sein Fenster öffnet sich auf Delete.
4. Drück **ERASE** noch einmal, um es zu löschen.

Löschen ist endgültig: Undo bringt ein Projekt nicht zurück. Vom Computer aus
geht das auch über die Webseite: der Tab **Files**, der Ordner
`PerfectOS/Projects`, dann die `.mldp`-Datei des Projekts löschen.

## Namen vergeben

Das Fenster Name öffnet sich, wenn du ein Projekt, Sample, einen Sound, eine
Bank, einen Marker, eine Szene oder eine Spur sicherst oder umbenennst.

![The Name sheet](../../images/screens/nameproject.png)

- Die Pads sind das Tastenfeld eines Telefons: **1** **2** **3** auf den Pads
  13–15, **4** **5** **6** auf den Pads 9–11, **7** **8** **9** auf den Pads 5–7
  und **0** auf Pad 2. Tipp jede Taste einmal für jeden Buchstaben: **3** **7**
  **8** **6** tippt Drum. Du wartest nicht zwischen den Tipps.
- Das Wort, das du tippst, ist unterstrichen. `1/4` rechts vom Namen bedeutet
  die erste von vier Möglichkeiten: die Wörter, die dieselben Tasten ergeben,
  dann die anderen Buchstaben der letzten Taste. Pad 3 (**›**) zeigt die
  nächste, Pad 1 (**‹**) die davor.
- Wenn kein Wort passt, ist nur der letzte Buchstabe unterstrichen. Pad 3
  ändert diesen Buchstaben in den nächsten auf seiner Taste, mit der Ziffer
  zuletzt. Jeder Name lässt sich so tippen.
- **0** tippt ein Leerzeichen und beendet das Wort. **1** hat die Zeichen `-`
  `_` `.` `&` `'` `(` `)`: Tipp sie an, dann Pad 3 für das nächste Zeichen.
- Halte eine Taste für ihre Ziffer. Pad 12 (**123**) schaltet auf Ziffern um,
  eine pro Tipp. Drück es noch einmal (**ABC**) für Buchstaben.
- Pad 8 (**T9**) schaltet T9 aus und wieder ein. Es leuchtet hell, solange T9 an
  ist. Ist T9 aus, tipp eine Taste erneut, um ihren Buchstaben zu ändern: **2**
  ist A, **2** **2** ist B, **2** **2** **2** ist C, dann 2. Für zwei Buchstaben
  auf derselben Taste warte einen Moment oder drück dazwischen Pad 3. Sonst
  bewegen die Pads 1 und 3 den Cursor. So getippte Buchstaben werden nie in ein
  Wort geändert. FIND hat kein **T9**-Pad.
- Pad 16 löscht einen Buchstaben. Halte es, um mehr zu löschen, dann ganze
  Wörter. Lösche bis zu einem Wort zurück, um es mit den Pads 1 und 3 zu ändern.
- Solange ein Wort unterstrichen ist, wählt **K1** (**WORD**) aus denselben
  Wörtern, dann aus längeren Wörtern, die damit beginnen. Zu anderen Zeiten
  wählt **K1** (**SUGGEST**) einen fertigen Namen, etwa denselben Namen mit der
  nächsten Nummer.
- Perfect'OS merkt sich die Wörter der Namen, die du sicherst, und zeigt sie beim
  nächsten Mal zuerst. Es findet auch die Wörter in den Namen deines Projekts,
  deiner Spuren, Szenen, Marker und Sounds.
- Dreh den Drehregler, um den Cursor zu bewegen.
- **K2** oder **SHIFT** + Drehregler ändert das Zeichen unter dem Cursor.
- **ERASE** löscht. **SHIFT** + **ERASE** leert den Namen.
- **B2** ändert die Großbuchstaben: **Abc** (ein Großbuchstabe am Anfang jedes
  Wortes), **ABC** oder **abc**. Das unterstrichene Wort ändert sich mit.
- **B3** (**SAVE**) oder Drehregler drücken sichert. **B1** bricht ab.

## MPC-Sample-Projekte

Perfect'OS öffnet Projekte (`.xpj`) der Original-App des MPC Sample, wo auch
immer sie auf der Karte liegen. Wenn die Karte den Ordner `MPC-Sample/Projects`
der Original-App hat, zeigt die Projektliste ihn als Ordner **MPC Sample**.
Drück **B2** (**INTERNAL**) für die Projekte auf dem internen Laufwerk des MPC,
mit den Werks-Demos und -Kits.

Ihr Fenster hat Load und Load kit. Load öffnet eine Kopie. Das Original-Projekt
wird nicht geändert. **SAVE AS** auf der Seite Project macht daraus ein
Perfect'OS-Projekt (`.mldp`) mit eigenen Kopien der Samples (siehe
[Die Samples eines Projekts](#die-samples-eines-projekts)).

- Jede Drum-Spur wird zu einer Kit-Spur. Jede Sequence wird zu dem Clip mit
  dieser Nummer, mit ihrem Tempo. Der Name einer Sequence wird zum Namen der
  Szene auf **Scenes** (ein Standardname wie *Sequence 01* bleibt leer).
- Jeder Clip behält die Taktart seiner Sequence. Haben die Sequences
  verschiedene, ist **BPM per clip** an, und bei einem globalen Tempo hat jeder
  Clip dieses Tempo.
- Der Song wird zu **Song** (siehe [Song](song.md)):
  - Jeder Step wird zu einem Clip auf jeder Spur, die in ihrer Sequence Noten
    hat. Eine Spur ohne Noten in dieser Sequence bekommt dort keinen Clip.
  - Ein Clip ist so lang wie die Sequence mal ihre Wiederholungen. Die Steps
    folgen ab Takt 1 aufeinander.
  - Jeder Step hat einen Marker mit dem Namen seiner Sequence oder **SCENE**
    und seiner Nummer.
  - Haben die Sequences eigene Tempi, ändert die Tempo-Lane das Tempo dort, wo
    das Tempo eines Steps vom Step davor abweicht. Bei einem globalen Tempo oder
    **Ignore Tempo** an hat der Song keine Tempo-Lane.
  - Perfect'OS hat einen Song. Hat das Projekt mehr als einen Song mit Steps,
    öffnet sich der erste. Die Meldung nach dem Laden sagt, wenn etwas
    weggelassen wurde.
- MPC-3-Projekte öffnen sich genauso. Ihre Keygroup-Spuren werden zu
  Keygroup-Spuren, und ihre Audio-Spuren werden zu Audiospuren (siehe
  [Audiospuren](audio-tracks.md)).
- Übernommen: Pad-Regionen, Stimmung, Lautstärke, Panorama, Play-Typ, Mono,
  Mute-Gruppe, Hüllkurve, Schleife, Warp, Filter und Pads mit mehreren Layern.
- Nicht übernommen: Pad FX, Insert-Effekte und Sends.

## Die Samples eines Projekts

Jedes Sichern kopiert die Samples, die das Projekt spielt, in einen Ordner neben
ihm, `<name> Samples`, wie die Original-App. Das Projekt spielt dann diese
Kopien. Die Sample-Packs auf der Karte zu verschieben, umzubenennen oder zu
löschen ändert das Projekt nicht.

- Ein Sample mit dem Namen eines anderen, das schon im Ordner liegt, wird als
  `<name> 2` kopiert.
- Eine Datei, die schon kopiert ist, wird nur dann noch einmal kopiert, wenn
  sich die Datei, aus der sie stammt, seitdem geändert hat.
- Ein Sample, das kein Pad mehr nutzt, wird beim nächsten Sichern aus dem Ordner
  genommen. Nach **Trim Sample** hat der Ordner nur die zugeschnittene Datei. War
  die längere schon im Ordner, bleibt sie bis zum ersten Sichern, nachdem du das
  Projekt wieder geöffnet hast, damit **UNDO** sie zurückbringen kann.
- Instrumente (`.sfz`, `.xpm`, `.sf2` und der Rest) werden nicht kopiert. Sie
  nennen eigene andere Dateien, also spielt das Projekt sie von dort, wo sie
  liegen.
- Ein Sample, das noch geschrieben wird (eine Aufnahme oder ein Resample), wird
  beim nächsten Sichern kopiert.
- Wenn ein Sample nicht kopiert werden kann (die Karte ist voll), sagt die
  Meldung, wie viele. Das Projekt wird dann gesichert und nennt die Samples dort,
  wo sie liegen.

Der Ordner gehört zum Projekt: **Rename**, **Move** und **Duplicate** nehmen ihn
mit, und das Löschen des Projekts löscht ihn. Ein Ordner dieses Namens, der auf
einem Computer angelegt wurde, wird nie geleert oder gelöscht.

### Zuvor verschobene Samples

Ein Projekt, das gesichert wurde, bevor es Kopien behielt, nennt seine Samples
dort, wo sie waren. Wenn so ein Projekt sich öffnet und ein Sample nicht da ist,
sucht Perfect'OS auf der Karte nach einer Datei mit demselben Namen:

- Die Suche läuft, während du arbeitest. Die Meldung sagt, wie viele Samples
  gefunden wurden und wie viele nicht.
- Von mehreren Dateien mit diesem Namen gewinnt die in einem Ordner mit
  demselben Namen wie zuvor (`Packs/Drums/Kick.wav` verschoben nach
  `User/Drums/Kick.wav`).
- Jede gefundene Datei spielt sofort auf ihrem Pad. Das nächste Sichern kopiert
  sie in den Ordner des Projekts.
- Ein Sample, das nicht gefunden wird, bleibt still. Leg es von Hand wieder auf
  sein Pad.

## Eine neue Karte

Um auf eine neue Karte umzuziehen, kopiere die Ordner von der alten Karte auf
die neue, mit denselben Namen, zum Beispiel `PerfectOS/Projects`,
`PerfectOS/Samples` und `PerfectOS/Plugins`. Projekte und Bank-Dateien finden
ihre Samples und Plug-ins dann am selben Ort auf der neuen Karte.

## SD card access

Verbinde den MPC mit einem Computer, um Dateien auf die Karte und von ihr zu
kopieren, ohne sie herauszunehmen.

1. Verbinde den MPC mit einem USB-C-Kabel mit dem Computer.
2. Öffne die Projektliste (**SHIFT** + **Pad 16**, **B2**) und drück den
   Drehregler auf **SD card access** ganz oben.
3. Die Karte erscheint auf dem Computer als Laufwerk. Kopiere deine Dateien.
4. Wirf das Laufwerk am Computer aus. Der MPC nimmt die Karte von selbst zurück
   (**Ejected on the computer**) und liest sie neu.

Perfect'OS schließt zuerst seine eigenen Dateien auf der Karte, daher sind
Audiospuren und eingefrorene Spuren still, bis die Karte zurück ist. Wenn nach
5 Sekunden noch etwas anderes eine Datei offen hat, sagt die Seite **IN USE**.
Drück **B1** und versuche es noch einmal.

![SD card access](../../images/screens/cardaccess.png)

Auch das Abziehen des USB-C-Kabels gibt die Karte dem MPC zurück. Du kannst
weiterhin **B1** (**EJECT**) drücken, um sie sofort zurückzuholen.

Solange die Karte an den Computer verliehen ist, kann die Webseite sie nicht
erreichen: Ihr Tab **Files** und ihre Uploads sagen, dass die Karte an den
Computer verliehen ist (SD card access), statt „keine SD-Karte“.

## Dateifreigabe

Solange Perfect'OS läuft, kann ein per USB-C verbundener Computer die Karte auch
als Netzlaufwerk öffnen. Perfect'OS arbeitet weiter und behält die Karte.

1. Schalte sie in **SETTINGS** > **SYSTEM** > **FILE SHARING** ein. Sie ist aus,
   wenn Perfect'OS neu ist.
2. Verbinde den MPC mit einem USB-C-Kabel mit dem Computer.
3. Wähle auf einem Mac **PERFECTOS** unter **Network** in der Seitenleiste des
   Finders oder wähle **Go** > **Connect to Server** und gib
   **smb://perfectos.local** ein. Öffne unter Windows `\\192.168.155.1` im
   Datei-Explorer.
4. Verbinde dich als **Guest** oder gib irgendeinen Namen mit leerem Passwort
   ein.
5. Öffne **SD Card**. Kopiere deine Dateien.
6. Wirf **SD Card** am Computer aus, wenn du fertig bist.

Jeder am Computer kann jede Datei auf der Karte lesen und ändern, solange die
Dateifreigabe an ist. Schalte sie aus, wenn du fertig bist. Solange der Computer
**SD Card** offen hat, startet SD card access nicht; wirf sie zuerst am Computer
aus. Die Dateifreigabe braucht die MPC-Firmware 1.3.0.12; mit Firmware 1.4
startet sie nicht.

Solange die Karte am Computer eingebunden ist, spielen die Pads weiterhin die
gewählte Spur, und **PLAY**, **STOP** und **MAIN VOLUME** funktionieren
weiterhin. Die anderen Bedienelemente warten. USB-Audio und USB-MIDI laufen
weiter. Wenn du **B1** drückst, bevor du das Laufwerk auswirfst, zeigt die
Seite **STILL MOUNTED**. Drück **B1** noch einmal, und Perfect'OS fragt, ob es
trotzdem auswerfen soll.

## Dateien auf der Karte

| Ordner | Inhalt |
| --- | --- |
| `autorun/` | Perfect'OS selbst. Ändere es nicht. |
| `PerfectOS/Samples/` | Deine Samples. Perfect'OS schreibt hier `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (automatisch gesampelte Programme) und `Stems/` (die Stems eines Samples) hin. |
| `PerfectOS/Projects/` | Projekte (`.mldp`) und die Ordner `Loops`, `Prints` und `Audio` jedes Projekts |
| `PerfectOS/Mixdowns/` | Song-Mixdowns |
| `PerfectOS/Stems/` | Die Stems eines Songs |
| `PerfectOS/MIDI/` | Exportierte MIDI-Dateien |
| `PerfectOS/MPC 3/` | MPC-3-Projekte, die aus Song exportiert wurden |
| `PerfectOS/Ableton/` | Ableton-Live-Sets, die aus Song exportiert wurden, je ein Ordner |
| `PerfectOS/Progressions/` | Akkordfolgen, die du machst |
| `PerfectOS/Sounds/` | Sounds, die du sicherst |
| `PerfectOS/Cache/` | Dekodierte Instrument-Samples und lange MP3-, FLAC-, Ogg- und AIFF-Samples als WAV. Kann gelöscht werden: Perfect'OS macht sie neu. |
| `PerfectOS/Plugins/` | VST3-, LV2-, CLAP- und VST2-Plug-ins |
| `PerfectOS/Plugin Data/` | Plug-in-Einstellungen und Presets |
| `PerfectOS/iPhone/` | Was den MPC für sein Internet mit einem iPhone koppelt. Lösch es, um jedes Telefon zu vergessen. |
| `PerfectOS/Schwung/` | Schwung-Module, ihre Presets und was sie sichern (siehe [Wo Module ihre Dateien speichern](plug-ins.md#wo-module-ihre-dateien-speichern)) |
| `PerfectOS/Crashes/` | Absturzberichte, eine Datei pro Absturz (siehe [Fehlerbehebung](exit-and-troubleshooting.md#fehlerbehebung)) |
| `PerfectOS/SysEx/` | `.syx`-Dateien für MIDI-Spuren |
| `PerfectOS/settings` | Die Einstellungen von Perfect'OS |

Perfect'OS legt oben auf der Karte keine anderen Ordner an. `Samples/` und
`SysEx/` dort, wo ältere Versionen sie ablegten, werden weiterhin gelesen.
Verschiebe, was in `Samples/` liegt, nach `PerfectOS/Samples`, und Projekte
finden ihre Samples am neuen Ort.

## Die Webseite

Solange Perfect'OS läuft, verbinde den MPC per USB-C mit einem Computer und
öffne **http://perfectos.local** (oder **http://192.168.155.1**) in einem
Browser. Ihr Kopf zeigt **Perfect'OS** und die laufende Version, solange der
MPC antwortet.
Während ein Mac sein Internet mit dem MPC teilt, öffnet sich nur
**http://perfectos.local** (siehe
[Das Internet deines Computers teilen](plug-ins.md#das-internet-deines-computers-teilen)).

**Loslegen**, oben auf der Startseite, führt zum Wesentlichen: drei Karten
(Beat-Train, Song → Kit, Lernen) und das **Projekt auf dem MPC**, mit seinem
Namen und ob es ungesicherte Änderungen hat. **Neues Projekt** öffnet ein neues
(mit dem Werks-Kit auf Spur 1), **Speichern** sichert das offene, **Öffnen…**
listet die Projekte der Karte auf. Bevor du ein Projekt mit Änderungen
verlässt, fragt die Seite: **Erst speichern**, **Ohne Speichern weiter** oder
**Abbrechen**. Der Link **Übersicht** öffnet das druckbare Blatt. Sie hat diese
Tabs:

- **Gerät**: der Bildschirm des MPC, live (etwa sechs Bilder pro Sekunde), die
  laufende Version, der freie Platz der Karte und die Plug-ins in
  `PerfectOS/Plugins`. Zieh eine Perfect'OS-Release-Zip auf **Aktualisierung**
  und drück **Senden** (siehe [Perfect'OS aktualisieren](#perfectos-aktualisieren))
  oder die `-mpc-sample.zip` eines Plug-ins auf **Plug-ins** und drück
  **Installieren** (siehe [Was läuft](plug-ins.md#was-läuft)).
- **Dateien**: die Ordner auf der Karte. Spiel Audiodateien im Browser ab, lade
  Dateien herunter, lade Dateien hoch (mit **Hochladen** oder indem du sie auf
  die Liste ziehst), lege Ordner an (**Ordner**) und lösche Dateien oder Ordner.
  Der Browser fragt vor dem Löschen. Ein Upload ersetzt nie eine Datei mit
  demselben Namen. Der Ordner `autorun` wird nicht gezeigt. Ganze Kit-Ordner,
  Kit-Zips und MPC-Expansions gehen in einem Zug hoch (siehe
  [Ein Kit von der Webseite senden](#ein-kit-von-der-webseite-senden)).
- **Get more**: die Plug-in-Liste von Ellic Studio und der Modulkatalog von
  Schwung. Installiere, aktualisiere und entferne sie auf der Karte (siehe
  [Mehr Plug-ins holen](plug-ins.md#mehr-plug-ins-holen) und
  [Schwung-Module](plug-ins.md#schwung-module)).
- **Erste Schritte** und **Handbuch**: Seiten Schritt für Schritt (auf
  Französisch; in den anderen Sprachen öffnet dieser Tab den Schnellstart) und
  diese Anleitung, mit einer Suche. Sie funktionieren ohne Internetverbindung.

Die Seite spricht dreizehn Sprachen. Wähle eine in der Liste oben rechts,
unter ihrer Flagge; der Browser merkt sie sich. Das Handbuch und der
Schnellstart folgen ihr.

Für Screen Mirror in einem Browser oder OBS öffne **perfectos.local/mirror**
(siehe [Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
zeigt als reinen Text, wie der MPC seinen Speicher und die Karte sieht; das
hilft, wenn SD card access keine Karte findet.

Uploads warten, solange die Karte mit SD card access an einem Computer ist.
Wenn Perfect'OS stoppt, kommt die eigene Webseite des MPC zurück.

### Ein Kit von der Webseite senden

Öffne auf **Dateien** den Ordner, in den das Kit kommt (zum Beispiel
**PerfectOS › Samples**), dann:

- **Kit-Ordner**: Wähle den Ordner des Kits auf dem Computer. Er wird so, wie
  er ist, neu angelegt, auch die Unterordner (`.xpm`-Programme, Samples, eine
  entpackte MPC-Expansion).
- Oder zieh den Ordner auf die Dateiliste.
- Oder sende die **.zip** des Kits. Die Seite fragt, ob sie hier entpackt
  werden soll; **Abbrechen** sendet die Zip, wie sie ist.
- Oder sende **MPC-Expansions** (`.xpn`), eine oder mehrere auf einmal. Die
  Seite fragt einmal, dann installiert sie jede hier, in einem Ordner mit ihrem
  Namen. **Abbrechen** sendet die `.xpn`, wie sie ist. Eine geschützte
  (verschlüsselte) Expansion geht, wie sie ist: Wähle sie am MPC im
  Sample-Browser und drück den Drehregler, um sie zu installieren (siehe
  [Expansions und Cover](kits-and-sampling.md#expansions-und-cover)).

Versteckte Dateien von macOS (`._…`, `__MACOSX`) werden ausgelassen. Am MPC
erscheint das Kit dann im Sample-Browser.

### Ein USB-Ethernet-Adapter

Ein USB-Ethernet-Adapter bringt den MPC in dein Netzwerk und online: **Get
more**, am MPC und auf der Webseite, lädt ohne Computer herunter, und jeder
Computer, jedes Telefon oder Tablet im Netzwerk kann die Webseite öffnen.

1. Steck den Adapter in einen aktiven USB-Hub und den Hub in den USB-C-Port des
   MPC. Der Port liefert keinen Strom.
2. Verbinde den Adapter mit einem Netzwerkkabel mit deinem Router.
3. Stell in **Settings** > **SYSTEM** **USB HOST** auf **On**.
4. Warte, bis **NETWORK** eine Adresse zeigt. Drück den Drehregler darauf: Die
   Seite zeigt die Adresse und eine **PIN**.
5. Öffne **http://perfectos.local** oder **http://** und diese Adresse auf einem
   Gerät im selben Netzwerk und tipp die PIN ein.

![NETWORK: the address and the PIN](../../images/screens/network.png)

Der Browser bleibt angemeldet, bis der MPC neu startet oder du **B3 NEW PIN**
drückst. Die PIN ist bei jedem Start eine andere. Nach fünf falschen PINs kann
sich eine Minute lang niemand anmelden.

Die Seite ist einfaches HTTP: Wer den Verkehr deines Netzwerks mitlesen kann,
kann auch die PIN lesen. Nutze den Adapter in einem Netzwerk, dem du vertraust.

Solange USB HOST On ist, sind USB-Audio, MIDI und Dateifreigabe zu einem Computer
aus. Ausprobiert mit einem Realtek-Adapter (Treiber `r8152`) unter Firmware 1.3.

### Das Internet eines iPhones

Ein iPhone, das sein Internet über USB teilt (**Personal Hotspot**), bringt den
MPC ohne Router und Computer online. Downloads nutzen die mobilen Daten des
Telefons.

1. Steck einen aktiven USB-Hub in den USB-C-Port des MPC und das iPhone mit
   seinem eigenen Kabel in den Hub. Ein iPhone direkt am MPC funktioniert nicht:
   Der Port liefert keinen Strom.
2. Stell in **Settings** > **SYSTEM** **USB HOST** auf **On**.
3. Öffne auf dem iPhone **Settings** > **Personal Hotspot** und schalte **Allow
   Others to Join** ein.
4. Zeigt **NETWORK** **Tap Trust on the iPhone**, entsperre das Telefon, tipp auf
   **Trust** und gib den Code ein. Der MPC merkt es sich: Beim nächsten Mal
   verbindet sich das Telefon von selbst.
5. Warte, bis **NETWORK** eine Adresse zeigt.

**Turn on Personal Hotspot** heißt, dass Schritt 3 fehlt. Hast du **Don't Trust**
getippt, zieh das Telefon ab und steck es wieder ein.

Die Webseite fragt auch hier nach der **PIN**, wie bei einem
USB-Ethernet-Adapter. Sind beide im Hub, zeigt Perfect'OS die Adresse des
Adapters.

Die Karte merkt sich das Telefon, in `PerfectOS/iPhone`, deshalb tippst du nur
einmal auf **Trust**. Die Dateien dort sind Schlüssel zum Telefon: Lösch den
Ordner, bevor du die Karte jemand anderem gibst.

## Von einem Song zu einem Kit auf der Webseite

Der Tab **Song → Kit** der Webseite macht aus einem Song (MP3, WAV, FLAC, Ogg,
AIFF oder M4A, höchstens 10 Minuten) seine vier Stems und ein Drum-Kit mit 16
Pads, gesichert als Bank auf der Karte.

1. Öffne **perfectos.local**, Tab **Song → Kit**.
2. Wähle den Song und benenne das Kit (sonst nimmt es den Namen der Datei).
3. **Trennen auf**: **diesem PC** (der Standard) oder **der MPC**.
4. **Senden und Kit erstellen**. Der Balken zeigt, wie weit es ist.

**Auf diesem PC** trennt der Browser den Song mit dem Prozessor des Computers:
dieselbe Engine wie die des MPC (Spleeter), aber ein paar Sekunden pro Minute
Song. Beim ersten Mal lädt die Seite das Trennmodell von der Karte (78 MB) und
behält es. Die vier Stems werden an den MPC gesendet, der das Kit schneidet.
Lass die Seite bis zum Ende offen.

**Auf der MPC** geht der Song nach `PerfectOS/Samples/Imports`, und die Maschine
trennt ihn selbst: etwa eine Minute pro Minute Song, das Dreifache mit **Best
quality**. Du kannst die Seite schließen und währenddessen weiterspielen.

**Was du bekommst:**

- Die vier Stems in `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` und
  `VOCALS`.
- Die Sounds des Kits in `Samples/Song Kits/<name>`: die Schläge des
  Drum-Stems, nach ihrem Klang sortiert: für jede Art zuerst der Sound, den der
  Song am meisten nutzt.
- Eine Bank in `Samples/Banks`, benannt `<name> <tempo> BPM`: Bank A ist das Kit
  mit der Kick auf Pad 1 (1 Kick, 2 Snare, 3 Hi-Hat, 4 Becken, 5 Tom, 6 eine
  zweite Snare, 7 offene Hi-Hat, 8 Standtom, 9–16 weitere Varianten), Bank B die
  vier Stems auf den Pads 1–4, Bank C dasselbe Kit sortiert (1–2 Kicks, 3–4 und
  8 Snares, 5–6 geschlossene Hi-Hats, 7 offene Hi-Hat), Bank G das Kit, wie
  Beat-Train es auslegt (1 Snare, 2 Hi-Hat, 3 Tom, 4 Becken, 5 Kick, 8
  Standtom), die Bänke D, E und F 16 Chops von Bass, Musik und Gesang, Takt für
  Takt im Tempo (ein fast stummer Stem bekommt keine Bank). Öffne sie im Ordner
  **Banks** des Sample-Browsers wie eine Bank, die du gesichert hast: Das
  Fenster LOAD KIT legt jede Bank an ihren Platz (A bis G). Das Tempo in ihrem
  Namen legt das Tempo des Projekts fest.

Die Seite zeigt die 16 Pads: Klicke sie an, um jeden Sound zu hören.
**Kit herunterladen (.zip)** holt die Sounds des Kits auf den Computer, und
jeder Stem hat seinen eigenen Download-Link. Früher gemachte Kits stehen unten
auf der Seite aufgelistet.

**Auf den MPC laden.** Dieser Knopf, unter den Pads oder in der Kit-Liste,
öffnet am MPC ein neues Projekt mit dem Kit auf Spur 1: alle seine Bänke an
ihrem Platz (A das Kit, B die Stems, C das Kit in der Reihenfolge des MPC, D
bis F die Chops), ohne Browser und LOAD KIT. Das Projekt übernimmt den Namen des
Kits und das Tempo seiner Bank. Hat das Projekt, das am MPC offen ist,
ungesicherte Änderungen, fragt die Seite zuerst: **Speichern, dann laden**,
**Ohne Speichern laden** oder **Abbrechen**.

**Einen Kit-Sound zuschneiden.** Klick ein Pad an: Seine Welle öffnet sich im
Drum-Stem, rund um den Schlag. Zieh die grüne Linie (Anfang) und die rote Linie
(Ende), hör den Schnitt mit **Schnitt anhören**, dann **Speichern**: Der MPC
schneidet den Sound noch einmal aus dem Drum-Stem und ersetzt die Datei. Lade am
MPC die Bank neu, um den neuen Sound zu hören.

**Beat-Train.** Jedes Kit macht auch einen Song in `BeatTrain/Songs/<name>`:
seine Drum-Noten (4 Level) aus den Schlägen des Drum-Stems, die vier Stems als
sein Audio und einen Ordner `sounds` mit den Sounds des Kits für jedes Pad.
**In Beat-Train spielen** öffnet die Seite des Spiels (siehe
[Beat-Train](beat-train.md)). Für ein früher gemachtes Kit macht **Für
Beat-Train erstellen** in der Liste es.

**Ein Kit löschen.** **Löschen** in der Liste zeigt zuerst alles, was die Karte
verlässt (die Sounds des Kits, seine Bank, seine vier Stems und sein
Beat-Train-Song), und löscht es dann, sobald du bestätigst. Das lässt sich nicht
rückgängig machen.

Der MPC trennt jeweils nur eines: Solange STEMS auf der Maschine läuft, wartet
die Seite darauf.

## Perfect'OS aktualisieren

1. Lade die neue Release-Zip herunter (`PerfectOS-MPC-Sample-<version>.zip`).
   Entpacke sie nicht.
2. Kopiere die Zip auf die oberste Ebene der Karte, mit **SD card access** oder
   einem Kartenleser. Oder sende sie aus einem Browser: Öffne, während der MPC
   per USB-C mit dem Computer verbunden ist, **http://perfectos.local** (oder
   **http://192.168.155.1**), wähle die Zip unter **Aktualisierung** und drück
   **Senden**.
3. Wenn die Wiedergabe gestoppt ist, fragt Perfect'OS **Update to <version>?**.
   Drück **B3** (**INSTALL**). Um diese Version vorerst zu behalten, drück
   **B1** (**LATER**). Perfect'OS fragt nach SD card access oder beim nächsten
   Start noch einmal.
4. Perfect'OS sichert das Projekt, prüft die Zip, schreibt sie auf die Karte und
   startet neu. Der Kopf zeigt dann **Updated to <version>**. Perfect'OS löscht
   die Zip von der Karte.

![Update question](../../images/screens/updateask.png)

Perfect'OS bietet nur offizielle Releases an, die neuer sind als die laufende.
Eine Zip, die verändert wurde oder nicht von der Releases-Seite von Perfect'OS
stammt, wird ignoriert. Wenn das Update fehlschlägt (zum Beispiel weil die Karte
voll ist), zeigt der Bildschirm den Grund, und nichts wird geändert. Drück
**B1**, um ihn zu schließen. Die vorige Version bleibt auf der Karte in
`autorun/perfectos.prev`.

Melodee 0.1.0 kann auf diesem Weg nicht aktualisieren. Um von 0.1.0
umzusteigen, installiere die neue Version von Hand, wie unter
[Install](../../../README.md#install).

### Updates und Boot-Menüs

Ein Update wird dort installiert, wo Perfect'OS läuft: oben auf der Karte
(`autorun/perfectos`) oder im Ordner eines Boot-Menüs wie dem von SampleBoot
(`autorun/mods/<name>/perfectos`). Unter einem Boot-Menü bleiben die eigenen
`autorun.sh`-Dateien des Menüs unangetastet. Die Schritte sind in beiden Fällen
dieselben.

---

Previous: [MIDI und Sync](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)
