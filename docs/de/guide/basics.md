# Grundlagen

Previous: [Von der Original-MPC-Sample umsteigen](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Spuren](tracks.md)

## Das Bedienfeld

![Die Bedienelemente der MPC Sample in Perfect'OS](../../images/guide/panel.png)

Die Pegelanzeigen rechts vom Display zeigen den Mix, links und rechts, vor
**MAIN VOLUME**. Auf Record und Input Config sowie während eine Aufnahme wartet
oder läuft, zeigen sie stattdessen den Eingang. Sie leuchten wie in der
Original-App: die drei grünen Lichter und das gelbe Licht ab −24, −12, −6 und
−3 dBFS, das rote Licht ab −0,1 dBFS.

## Das Display

![Die Teile einer Perfect'OS-Seite](../../images/guide/screen.png)

Die Kopfzeile zeigt einen Zustand mit einem Symbol und einem kurzen Wort: ein
Play-Dreieck, ein Stop-Quadrat, ein roter Punkt während der Aufnahme, ein roter
Ring, solange die Aufnahme bereit ist. Die **Positionsleiste** unter den
Soft-Tasten zeigt, wo die Wiedergabe steht: grün beim Spielen, rot beim
Aufnehmen, bernsteinfarben, solange sie auf den Start eines Takts wartet.

Nach einem Tastendruck sagt ein weißer Chip in der Kopfzeile kurz, was
passiert ist: ein Symbol und ein bis drei Wörter. Ein Haken ist ein Ergebnis
(**B01 · 3 CUTS**), ein durchgestrichener Ring ein Druck, der hier nichts tut
(**SCENES OFF**). Ein Limit zeigt das Symbol dessen, worum es geht (eine Schere
und **128 MAX**). Ein Papierkorb mit **SHIFT** **−** daneben nennt, was ein
Löschen genommen hat; **SHIFT** + **−** holt es zurück. Ein Vorgang, der läuft
(ein Print, ein Render, Stems, eine Datei, die geschrieben wird), hat in der
Kopfzeile eine graue Pille mit einem Ring, bis er endet: **PRINTING T3**,
**STEMS 2/4**. Warum ein Druck nichts tut und wo du das änderst, steht in
diesem Handbuch.

Wenn die Pads nicht die gewählte Spur spielen, sagt der erste Chip in der
Kopfzeile, was sie tun: **TRACKS**, **CLIPS**, **SCENES**, **STEPS**,
**PAD FX**, **LOOPS**, **LEVELS** oder **CHORDS**. Die Taste dieser Aufgabe
leuchtet hell; im Mixer, wo die Pads Kanäle wählen, ist das **PAD BANK**. Drück
**SAMPLE**, um die Seite des Sounds zu öffnen, auf der die Pads wieder spielen.

Listen funktionieren auf jeder Seite gleich: Das Symbol vor einem Namen zeigt,
was die Zeile ist (Ordner, Sample, Instrument, Plug-in), und Angaben dazu
stehen am rechten Rand. **K1** springt durch jede Liste.

Diese Zeichen auf den Tasten (**B1**–**B3**) und Karten (**K1**–**K3**) sind auf
jeder Seite gleich:

| Zeichen | Bedeutung |
| --- | --- |
| Ein Balken über einer Taste | Die Seite, Ansicht oder der Modus, in dem du bist, oder der Wert in Gebrauch (eine Note-Repeat-Rate). |
| Punkte unter einer Taste | Ihre Seiten, ein Punkt je Seite. Der lange Punkt ist die Seite in der Ansicht. Ohne langen Punkt ist keine von ihnen in der Ansicht, und ein Druck öffnet die Seite, die die Taste nennt. |
| Ein Pfeil nach oben hinter einem Namen | Die Taste oder Karte hat mit **SHIFT** eine zweite Funktion. Halte **SHIFT**: Der Name ist die zweite Funktion, und der Pfeil ist gefüllt. |
| Ein Pfeil nach rechts vor einem Namen | Die Taste geht an einen anderen Ort oder schaltet auf das um, was sie nennt (**INTERNAL**). |
| Ein Licht hinter einem Namen | An (leuchtet) oder aus (ein Ring). |
| Eine Taste oder Karte dunkler als die anderen | Sie tut gerade nichts. |
| Ein oranger Rahmen um die Karten | Knob FX hat **K1**–**K3** (siehe [Knob FX](mixer-and-effects.md#knob-fx)). |

## Navigation

| Bedienelement | Aktion |
| --- | --- |
| **B1**, **B2**, **B3** | Wählen die Seite oder Aktion, die über der Taste steht. Die Taste mit dem Balken geht, noch einmal gedrückt, zu ihrer nächsten Seite. Eine Taste mit mehreren Seiten listet sie nach jedem Druck kurz mit Namen auf. |
| **K1**, **K2**, **K3** | Stellen den Wert auf der Karte über dem Regler ein. |
| **SHIFT** + **K1**–**K3** | Stellen den zweiten Wert einer Karte mit Pfeil ein. |
| Drehregler (drehen) | Durch eine Liste gehen oder die umrahmte Karte fein einstellen. |
| Drehregler (drücken) | Das Element unter dem Cursor öffnen oder zur nächsten Karte gehen. Er wirkt, wenn du loslässt. |
| Drehregler (halten) | Das **Menu** öffnen (siehe unten). |
| **SHIFT** + Drehregler drücken | Eine Seite zurück. |
| Die Taste, die eine Seite geöffnet hat | Auf Fader, Time Correct, Compressor, Settings, Song, Project, Input Config, Step Edit, dem Sample-Browser und dem PRINT-Blatt schließt ein erneuter Druck die Seite. |
| **−** / **+** | Auf Spielseiten die Oktave wechseln, auf Kit-Seiten die Bank, oder durch eine Liste gehen. |
| **SHIFT** + **−** / **+** | Rückgängig / Wiederholen. |

![Die Seiten einer Taste, nach einem Druck aufgelistet](../../images/screens/keylist.png)

## Gehaltene Tasten

Drei Tasten funktionieren auf jeder Seite gleich, wenn du sie hältst: Die Pads
wählen etwas, und **K1**–**K3** stellen es ein. Lass los, und die eigenen
Karten der Seite sind zurück. Die Karten einer gehaltenen Taste übernehmen auch
von Knob FX.

| Halten | Die Pads wählen | K1–K3 stellen ein |
| --- | --- | --- |
| **SAMPLE** | Ein Kit-Pad, ohne es zu spielen | Seine Tonhöhe, seinen Pegel und sein Pan |
| **SEQ** | Einen Clip der gewählten Spur (**SHIFT** + Pad, bei eingeschalteten **Scenes**: eine Szene, auf jeder Spur) | Länge, Q und Swing des Clips der gewählten Spur |
| **PAD BANK** | Eine Spur | Ihren Pegel, ihr Pan und ihren Send an Bus A |

Auf einer Instrumentspur zeigt gehaltenes **SAMPLE** stattdessen die Tasten und
ihren Grundton, ihre Skala und ihr Layout.

## Das Menu

Halte den Drehregler einen Moment, um das **Menu** über jeder Seite zu öffnen.
Es hat zwei Hälften. **B1** (**BACK**) schließt es.

**B2** (**HERE**) listet als Karten auf, was die offene Seite kann und keine
aufgedruckte Taste nennt. Jede Karte zeigt unter ihrem Namen ihr Tastenkürzel,
das Menu lehrt also auch die Tastenkürzel. Dreh den Drehregler, um eine Karte
zu wählen, und drück ihn.

![Das Menu: HERE](../../images/screens/menuhere.png)

**B3** (**GO**) zeigt die 16 Orte, angeordnet wie die Pads. Drück ein Pad, um
seinen Ort zu öffnen, oder dreh den Drehregler und drück ihn. Die Pads leuchten
in vier Farben: Sound, Szene, Mix und Projekt. Die Zeile am Fuß zeigt, wie sich
der leuchtende Ort ohne das Menu öffnet.

![Das Menu: GO](../../images/screens/menugo.png)

| Pad | Ort | Pad | Ort |
| --- | --- | --- | --- |
| 1 | Stage | 9 | Mixer |
| 2 | Browser | 10 | Other OS |
| 3 | Record | 11 | Effects |
| 4 | Chop | 12 | Looper |
| 5 | Scene | 13 | Song |
| 6 | Roll | 14 | Project |
| 7 | Step Edit | 15 | Settings |
| 8 | Motion | 16 | Learn |

Das Menu öffnet sich immer auf **GO**. **B2** zeigt **HERE**, wenn die Seite etwas aufzulisten hat (Stage,
die Seiten des Mixers, Scenes, Clips, Roll, Motion, MOD und Step Edit), und **HELP**. Jede andere Taste schließt das Menu und tut ihre eigene Aufgabe. In
Basic (siehe [Settings](settings.md#basic-und-full)) sind die Pads 8 und 12
leer.

**Die Hilfe der Seite.** Drück im Menu **B2**, bis **HELP** erscheint: Vier
Karten geben das Wichtigste der offenen Seite (wofür sie da ist, die
grundlegenden Gesten). **B2** geht von **HERE** zu **HELP** und zurück; drück den
Drehregler, um zur Seite zurückzugehen. Die Hilfe ist in der Sprache der
Lektionen.

Die Kopfzeile des Menus zeigt, wie viel vom Prozessor die Spuren brauchen
(**CPU**), und den Anteil der gewählten Spur (Schneeflocke: eingefroren).

## Anderes OS

Pad 10 auf **GO**, **Other OS**, wechselt über das Boot-Menü der Karte zu einem
anderen System auf der Karte.

1. Halte den Drehregler, drück **B3** (**GO**), dann Pad 10.
2. Perfect'OS fragt **Switch to another OS?**. Drück **B3** (**RESTART**) oder
   **B1**, um zu bleiben.
3. Ist **Autosave** an, wird zuerst das Projekt gespeichert. Dann startet die
   MPC neu.

Die MPC startet wieder im Boot-Menü der Karte, etwa SampleBoot, wo du das System
wählst. Ohne Boot-Menü auf der Karte startet sie wieder Perfect'OS.

Der Exit-Bildschirm hat dieselbe Wahl: Drück **POWER**, dreh dann den Drehregler
an **STAY**, **POWER OFF** und **MPC APP** vorbei auf die Zeile **OTHER OS** und
drück ihn (siehe [Beenden](exit-and-troubleshooting.md#beenden)).

## Lektionen

Pad 16 auf **GO** öffnet **LEARN**, die vertonten Lektionen. Sie liegen auch auf
der letzten Karte einer leeren Spur, **Learn**, nach **Audio** (siehe
[Eine neue Spur anlegen](tracks.md#eine-neue-spur-anlegen)).

LEARN zeigt die Kurse als Karten, mit der Dauer jedes Kurses. Dreh den
Drehregler, um einen zu wählen, und drück ihn, oder drück **B3** (**START**).
**B1** geht zurück zu **GO**. Ein beendeter Kurs behält einen Haken und zeigt
**DONE**.

| Kurs | Was er behandelt |
| --- | --- |
| Welcome | Wie die Lektionen funktionieren, die MPC und Perfect'OS, deine ersten Sounds. |
| The Machine | Die Seiten, **B1**–**B3**, **K1**–**K3**, **SHIFT**, Rückgängig, das Menu und Beenden. |
| Playing | Die Pads, Velocity, Bänke, Kits wechseln, 16 Levels, Tonhöhe und Lautstärke eines Pads. |
| Record | Tempo und Metronom, ein Beat in einer Schleife, Quantisieren und Swing, Step Edit. |
| Build | Eine Spur pro Familie, eine Strophe und ein Refrain, Mute und Solo, zwei Hi-Hats, die sich abwürgen. |
| Sample | Einen Loop laden, den guten Teil behalten, deinen Sound aufnehmen, ihn in Slices zerschneiden, ein neuer Beat. |
| Stems | Einen Loop in Drums, Bass, Musik und Gesang aufteilen, Mute und Solo, ein Pad freezen, Resample. |
| Mixer | Lautstärke und Pan, ein gemeinsamer Hall, Spur-Effekte und der Master, Live-Effekte. |
| Make a song | Szenen live, die Song-Seite, speichern und exportieren, auf den Computer bringen. |

Während eines Kurses:

- Eine Stimme spricht jeden Schritt in der Sprache der Lektionen. Der erste
  Kurs beginnt damit, zu erklären, wie die Lektionen funktionieren.
- Die Kopfzeile zeigt die Schrittnummer und was zu tun ist. Die Taste oder das
  Pad des Schritts blinkt, und die Pads, die die Stimme nennt, leuchten.
  **B1**–**B3** und **K1**–**K3** haben kein Licht: Stattdessen pulsiert auf dem
  Display die Beschriftung der Taste oder die Karte des Reglers.
- Die meisten Schritte brauchen ein Bedienelement, und jeder andere Druck tut
  nichts. Bei einer Erklärung drück den Drehregler, um weiterzugehen. In einem
  Schritt, in dem du frei spielst, funktioniert jedes Bedienelement; drück den
  Drehregler, wenn du fertig bist. Manche Schritte warten auf ein Ergebnis,
  etwa vier Slices auf Chop.
- Dreh den Drehregler nach links, um den Schritt noch einmal zu hören. Das
  funktioniert nicht in einem Schritt, der den Drehregler selbst nutzt.
- Der Kurs läuft auf einem eigenen Projekt, mit dem Werks-Kit der MPC. Dein
  Projekt wird zuerst gespeichert und öffnet sich wieder, wenn der Kurs endet.
  Das Projekt des Kurses wird nie gespeichert.
- Perfect'OS stellt Settings > **SEQ** > **Scenes** auf **On** und **Launch**
  auf **Next bar**, damit Szenen und Clips beim nächsten Takt wechseln. Deine
  beiden Einstellungen kommen zurück, wenn der Kurs endet (siehe
  [Szenen](sequencing.md#szenen)).
- Der Kurs zeigt die Seiten von Basic, auch wenn Perfect'OS auf Full steht.
- Zum Verlassen halte den Drehregler und drück Pad 16 (**LEAVE**).

Am Ende zeigt sich kurz **DONE**, und dein Projekt öffnet sich wieder, das Menu
geschlossen. Ein Kurs, den du verlässt, tut dasselbe.

Die Kurse Sample und Stems nutzen zwei lizenzfreie Loops, **Lesson Drum Loop**
und **Lesson Stems Loop**. Perfect'OS kopiert sie beim Start nach
`PerfectOS/Samples`.

Die Lektionen brauchen die Karte und die Werks-Kits der MPC im internen
Speicher. Sie starten nicht während einer Aufnahme. Ein MPC-Sample-Projekt, das
du gerade geöffnet hast, muss zuerst gespeichert werden (Project, **B1**).

### Sprache der Lektionen

Die Lektionen sprechen English, Français, Deutsch, Italiano, Español, Polski,
简体中文 (Chinesisch), 日本語 (Japanisch), 한국어 (Koreanisch), Nederlands, Русский
(Russisch), Українська (Ukrainisch) oder Português. Englisch ist der Standard.
Die Stimme, die Kurstitel und die Hilfe der Seiten folgen ihr; der Rest des
Displays bleibt Englisch.

Beim ersten Start fragt Perfect'OS nach der Sprache: Die **LANGUAGE**-Karten
zeigen jede Sprache in ihren eigenen Worten. Dreh den Drehregler auf eine und
drück ihn, oder drück **B3** (**PICK**). **B1** behält Englisch. Die
**WELCOME**-Karten bieten dann in der Sprache der Lektionen drei Einstiege an:
**Play the demo** (ein neues Projekt mit dem Kit von „Le Cercle“ auf den Pads),
**First lesson** (die Lektion Welcome) oder **A kit from a song** (eine
Erinnerung, auf dem Computer perfectos.local zu öffnen). Dreh den Drehregler,
drück ihn dann oder drück **B3** (**OK**). **B1** (**SKIP**) überspringt. Beim
ersten Start schaltet Perfect'OS auch auf **Basic** (siehe
[Basic und Full](settings.md#basic-und-full)).

Jede Sprachkarte zeigt ihre Flagge. Nach dem ersten Start kommen die Karten
bei jedem Start wieder, als **START** / **LANGUAGE**, auf der benutzten
Sprache: Drück den Drehregler oder **B3** (**PICK**), um die Karte in die Hand
zu nehmen, oder **B1** (**BACK**), um die Sprache zu behalten. **B2** (**AT
START**) blendet sie für die nächsten Starts aus: Sein Licht geht aus und die
Kopfzeile zeigt **HIDDEN AT NEXT START** (ein weiterer Druck behält sie). Um
sie zurückzuholen, stell Settings > **SCREEN** > **Language at start** auf
**On**.

So änderst du sie später:

- Drück auf LEARN **B2**. Es zeigt die benutzte Sprache; jeder Druck geht zur
  nächsten.
- Oder öffne Settings > **SCREEN** > **Language** (siehe
  [Sprache](settings.md#sprache)).

### Das letzte Projekt beim Start

Perfect'OS öffnet dein letztes Projekt nicht von selbst: Es fragt dich nach
den Sprachkarten. **Weitermachen** öffnet das Projekt, dessen Name auf der
Karte steht, **Neues Projekt** beginnt ein leeres, und **Anderes Projekt**
zeigt die Projektliste. Dreh den Drehregler, drück ihn dann oder drück **B3**
(**OK**). **B1** (**SKIP**) bleibt auf einem leeren Projekt. Damit sich das
letzte Projekt ohne die Frage öffnet, drück **B2** (**AT START**) oder stell
Settings > **SCREEN** > **Last project** auf **Open at start**. Ein Projekt,
das in der Projektliste auf **OPEN AT START** steht, öffnet sich immer ohne
Frage.

## MPC Quest

Die letzte Karte auf **LEARN**, **MPC Quest**, öffnet acht Übungsspiele von
mattaereal: kurze Übungen mit Punkten, für zwischendurch. Das Spiel ist in der
Sprache der Lektionen. Es hat keine Stimme; die Namen der Spiele, Tasten und
Effekte bleiben englisch.

![MPC Quest: die Spiele](../../images/screens/quest-de.png)

| Pad | Spiel | Was es übt |
| --- | --- | --- |
| 1 | Beat Highway | Triff die fallenden Noten im Takt. |
| 2 | Ear Detective | Hör einen Beat und spiel ihn nach. |
| 3 | Beat Builder | Bau einen Loop, Ebene für Ebene. |
| 4 | Posture Lab | Welche Hand und welcher Finger auf welches Pad gehört. |
| 5 | Shortcut Dojo | Was die Tasten und Kürzel in der MPC-App von Akai machen. |
| 6 | Knob & FX Lab | Was Filter, Panorama und Gate mit einem Klang machen. |
| 7 | Chop Lab | Schneide ein Sample sauber in Slices und spiel sie. |
| 8 | 16-Levels Scale Lab | Spiel eine Basslinie oder Melodie in der Tonart. |

- **Start**: Dreh den Encoder zu einem Spiel und drück ihn, oder drück zweimal
  sein Pad. Unten steht, was **B1**, **B2** und **B3** tun.
- **Pads**: Kick auf Pad 1, Snare auf Pad 2, geschlossene Hi-Hat auf Pad 3.
  **PAD BANK** spiegelt die Belegung für zwei Hände.
- **Verlassen**: **SHIFT** + **STOP** oder **POWER**. Im Shortcut Dojo drück
  zuerst **B1**, oder nimm **POWER**.
- **Dein Projekt** hält an, bleibt geladen und ist danach genau wie vorher.
  Während einer Aufnahme öffnet sich das Spiel nicht.
- **Pakete**: **B2** auf dem ersten Bild wechselt zwischen drei Paketen.
- **Dateien**: Punkte in `PerfectOS/Quest/progress.json`, Exporte in
  `PerfectOS/Samples/Quest`.

## Regler-Übernahme

**K1**–**K3** sind absolute Regler. Steht ein Regler nicht auf dem Wert seiner
Karte, zeigt die Karte den Wert gedimmt mit einem Strich dort, wo der Regler
steht. Standardmäßig nutzen die Regler die Übernahme **Scaled**: Der Wert
wandert auf den Regler zu, bis beide sich treffen. Ändere das in
[Settings](settings.md) (**KNOBS**).

## Rückgängig

**SHIFT** + **−** macht rückgängig, **SHIFT** + **+** wiederholt. Perfect'OS
merkt sich die letzten 512 Schritte.

Halte **SHIFT** + **−** einen Moment, um die Rückgängig-Liste zu öffnen. Sie
zeigt die Schritte, den neuesten oben, jeden mit seiner Spur und wie lange er
her ist. **NOW** markiert, wo du bist; Schritte, die du rückgängig gemacht hast,
stehen darüber, gedimmt.

- Dreh den Drehregler oder drück **−** / **+**, um einen Schritt zu wählen. Die
  Schritte darüber werden gedimmt: Sie werden rückgängig gemacht, wenn du dort
  hingehst.
- Drück den Drehregler oder **B3** (**UNDO** oder **REDO** und wie viele), um zum
  Zustand nach diesem Schritt zurück- oder vorzugehen. **START** ist der Zustand
  vor jedem Schritt der Liste.
- **B1** (**BACK**) schließt die Liste ohne Änderung. Jede andere Taste schließt
  sie und tut ihre eigene Aufgabe. Eine Aufnahme ist ein Schritt. Das Drehen
  eines Reglers ist ein Schritt pro Regler. Mute, Solo und der Transport sind
  keine Rückgängig-Schritte, ebenso wenig die Taktart, die Geschwindigkeit einer
  Spur und der Swing des Projekts. Ein Projekt zu laden oder anzulegen leert den
  Rückgängig-Verlauf.

## Löschen und kopieren

- **ERASE** + Pad bei einem Kit, gestoppt: das Pad leeren.
- **ERASE** + ein leeres Pad bei einem Kit, gestoppt: die Lücke schließen. Die
  Pads danach rücken mit ihren Noten um eins nach unten, durch ihre Bank und die
  nächste: In Bank A rückt Pad 1 von B auf A16, und die Pads von B rücken um
  eins nach unten, sodass B16 leer bleibt. Bank C bleibt, und eine Lücke in
  Bank H zieht nie aus A. Um ein Pad herauszunehmen und die Lücke zu schließen,
  drück **ERASE** + dieses Pad zweimal: Der erste Druck zeigt einen Papierkorb und
  `A05`, der zweite einen Pfeil und welche Pads gerückt sind, etwa
  `A06-B01 down one`. Jeder Druck ist ein Rückgängig-Schritt.
- **ERASE** + Pad bei einem Kit, spielend: halte beide, um die Noten dieses
  Pads zu löschen, während der Abspielkopf an ihnen vorbeiläuft. Noten
  außerhalb des Haltens bleiben. Ein Rückgängig-Schritt.
- **ERASE** + Pad bei einer Keygroup-, Plug-in- oder MIDI-Spur: die Noten dieser
  Taste löschen. Ein Rückgängig-Schritt.
- **ERASE** + **CHOP** auf Chop: jeden Schnitt herausnehmen, sodass die Region
  wieder ein Slice ist. Ein Rückgängig-Schritt.
- **ERASE** + **SEQ RECORD** bei einem Kit: alle Noten des gewählten Pads aus dem
  Clip löschen. Ein Rückgängig-Schritt. Ist 16 Levels an, ist das das Pad von
  16 Levels, sodass jeder Level geht.
- **ERASE** + Regler: den Wert auf seinen Standard zurücksetzen.
- **ERASE** + Fader: die Motion-Lane des Faders leeren. Ein Rückgängig-Schritt.
- **ERASE** allein löscht, was die Seite gewählt hat:

| Seite | ERASE allein |
| --- | --- |
| Roll | Die gewählte Note oder die markierten Noten |
| Step Edit | Das gewählte Ereignis. Im Modus STEPS: der Schritt des Carets |
| Scenes | Name und Tempo der gewählten Szene |
| Clips | Der Clip. Auf den **SCENE**-Karten: Name und Tempo der Szene |
| Tracks | Die Spur |
| Looper | Der gewählte Loop (fragt vorher) |
| Effect chains | Der gewählte Effekt |
| Chop | Das gewählte Slice: Es wird dem Slice davor zugeschlagen (Slice 1 dem nächsten) |
| Layers | Der gewählte Layer |
| Mod | Das gewählte Ziel |
| Project | Das gewählte Projekt (fragt vorher) |
| Song | Der Clip unter dem Cursor |
| Sample-Browser, Plug-in-Auswahl | Die Datei oder der Ordner unter dem Cursor, von der Karte gelöscht (fragt vorher) |

- **SHIFT** + **ERASE** kopiert. Wo es wählt, drück die Quelle, dann das Ziel.
  Drück **ERASE**, um aufzuhören.

| Wo | SHIFT + ERASE |
| --- | --- |
| **PAD BANK** gehalten oder Tracks | Spuren |
| **SEQ** gehalten oder Clips | Die Clips der gewählten Spur |
| Scenes | Eine Szene, mit Kopien ihrer Clips (siehe [Scenes-Seite](sequencing.md#seite-scenes)) |
| Step Edit im Modus STEPS | Ein Schritt auf einen anderen Schritt |
| Roll mit markierten Noten | Die markierten Noten: Drück den Drehregler, um sie am Cursor einzufügen |
| Roll, Step Edit im Modus PLAY, die Spielseiten einer Keygroup-, Plug-in- oder MIDI-Spur | Die Noten einer Taste auf eine andere Taste |
| Die Spielseiten eines Kits | Kit-Pads. Um auf ein anderes Kit zu kopieren, halte **PAD BANK** und drück dessen Pad zwischen Quelle und Ziel. |
| Song | Der Clip, hinter sich selbst eingefügt |
| Project | Das gewählte Projekt |
| Effect chains | Der gewählte Effekt, hinter sich selbst eingefügt |
| Chop | Das gewählte Slice, auf das nächste leere Pad |

Perfect'OS fragt nur vor einem Verlust, den Rückgängig nicht zurückholen kann:
eine Datei, die von der Karte gelöscht wird, nicht gespeicherte Änderungen eines
Projekts, Looper-Audio, Settings. Die Frage sagt, was verloren geht. **B1**
bricht ab, **B3** führt es aus. Oder dreh den Drehregler, um eins zu wählen, und
drück ihn.

Alles andere passiert sofort: ein Clip oder eine Spur geleert, Noten oder eine
Motion-Lane gelöscht, ein Kit-Pad geleert, ein Effekt entfernt, ein Plug-in
ersetzt, ein erneutes Chop. Die Kopfzeile nennt, was weg ist, mit den
Rückgängig-Tasten daneben für 3 Sekunden. **SHIFT** + **−** holt es zurück,
Plug-ins mit ihren Einstellungen.

![Sofort geleert, mit den Rückgängig-Tasten](../../images/screens/seqclear.png)

## Mute und Solo

Drück **MUTE**, um den Mute-Modus einzuschalten. Halte **MUTE**, damit der
Mute-Modus nur gilt, solange du hältst.

- Auf einer Kit-Seite muten die Pads Kit-Pads.
- Auf anderen Seiten muten die Pads Spuren.
- In der zweiten Reihe des Mixers (**PAD BANK**) muten die Pads Submixe und
  Busse.
- **SHIFT** + Pad schaltet solo.
- **SHIFT** + **MUTE** hebt alle Mutes auf.

Gemutete Pads leuchten rot. Solo geschaltete Pads leuchten weiß.

Spielt ein Clip bei eingeschaltetem **Mute quantize** (Settings > **SEQ**), wartet
ein Mute oder Solo auf den nächsten Schritt des **Q** des Clips, damit Breaks
pünktlich landen. Sein Pad blinkt bis dahin. Drück das Pad vorher noch einmal,
um es abzusagen. Bei ausgeschaltetem **Mute quantize** ist ein Mute sofort zu
hören. Beim Stoppen greift jeder noch wartende Mute.

Sind **Scenes** an (Settings > **SEQ**), wird ein Spur-Mute in der aktuellen
Szene gehalten. Beim Starten einer Szene setzt sich der Mute jeder Spur so, wie
die Szene ihn hält, wenn ihre Clips starten. Siehe [Szenen](sequencing.md#szenen).
Solo und Kit-Pad-Mutes werden nicht gehalten.

**Mute** in [Settings](settings.md) (**SEQ**) legt fest, was ein Mute tut:

- **Audio**: Die Spur oder das Pad ist sofort still, wie auf der MPC.
- **Notes**: Die Spur oder das Pad spielt keine neuen Noten. Was es spielt,
  klingt aus. Eine MIDI-Spur sendet das Note Off jeder Note, wenn es fällig ist.

Bei eingeschaltetem **SEQ RECORD** werden Kit-Pad-Mutes im Clip aufgenommen.
Siehe [Sequencing](sequencing.md) (**Motion**).

## Pad-Lichter

Die Pads zeigen, was ein Druck auf der Seite tut:

- Die Farbe einer Spur: die Noten oder Pads der Spur. Ein Kit-Pad mit eigener
  Farbe leuchtet in dieser Farbe (siehe **COLOUR**).
- Weiß: das gewählte Pad oder eine Aufgabe des Bedienfelds (zum Beispiel
  während **SHIFT** gehalten wird).
- Rot: gemutet, kurz vor dem Löschen oder bei der Aufnahme.
- Heller heißt wichtiger: das gewählte Pad, die Velocity einer Note, ein
  spielender Clip.
- Ein Blinken heißt, das Pad wartet darauf, dass sein Start beginnt.

Du kannst die Pad-Lichter auf Weiß oder aus stellen, ihre Farben kräftiger
machen (**Pad colours** auf Vivid) und festlegen, wie schnell ein Pad nach dem
Ende seines Sounds ausblendet, in [Settings](settings.md) (**PADS**).

## Lichtshow

Halte **SAMPLE** und drück **MUTE**, um die Lichtshow ein- oder auszuschalten.
Jedes Licht am Bedienfeld läuft im Takt des Tempos, und ein Pad, das du drückst,
blitzt weiß. Die Pads, Tasten und Seiten funktionieren wie sonst. Bei
eingeschalteter Lichtshow halte **SAMPLE** und drück **−** / **+**, um ihren Stil
zu wählen: **Pulse**, **Sweep**, **Chase**, **Ripple** oder **Levels** (die Pads
zeigen den Mix als Pegelanzeige). Die Lichtshow ist aus, wenn Perfect'OS
startet.

---

Previous: [Von der Original-MPC-Sample umsteigen](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Spuren](tracks.md)
