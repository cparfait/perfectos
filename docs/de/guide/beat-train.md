# Beat-Train

Previous: [Projekte und Dateien](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)

Beat-Train ist ein Rhythmusspiel auf der Webseite von Perfect'OS. Der Song
spielt auf dem Computer, die Schlagzeugnoten laufen über den Bildschirm
nach unten, und du schlägst sie im Takt auf den Pads der MPC. Perfect'OS bringt
einen Demo-Song mit, und der Tab **Song → Kit** macht aus jedem Song einen
Beat-Train-Song.

## Spielen

1. Verbind die MPC per USB-C mit dem Computer, während Perfect'OS läuft, und öffne
   **perfectos.local**, Tab **Beat-Train**.
2. Schlag ein paar Pads: Die Pad-Karte leuchtet, und das Licht sagt **Pads:
   verbunden**.
3. Wähl einen Song in der Liste (mit seinem Cover, wenn er eins hat), dann
   **Spielen**. Die Seite fragt, auf welchen Pads du spielst (siehe
   [Die Pads](#die-pads)): wählen, drei Sekunden Countdown, dann los.
4. **STOP** auf der MPC (oder **Pause** auf der Seite) hält das Spiel an: Die
   Musik und die Noten stoppen. **STOP** oder **PLAY** macht weiter.
5. **Stopp** beendet das Spiel. Am Ende startet **Nochmal** denselben Song,
   **Anderer Song** geht zurück zur Liste.

Ohne MPC spielt auch die Tastatur: Leertaste für die Bassdrum, D F J K für die
Farben.

## Die Pads

Zwei Belegungen stehen zur Wahl. Die Seite fragt bei jedem **Spielen**, und die
Einstellung **Pad-Belegung** merkt sie sich für das nächste Mal:

| Pad | **Bassdrum auf Pad 1** (zu Beginn) | **Wie in Beat-Train** |
|---|---|---|
| 1 | Bassdrum | Snare |
| 2 | Snare | Hi-Hat |
| 3 | Hi-Hat | Tom |
| 4 | Becken | Becken |
| 5 | Tom | Bassdrum |
| 8 | Standtom | Standtom |

Der Bildschirm folgt der gewählten Belegung: Seine Spalten stehen in der
Reihenfolge der Pads, jedes Ziel mit der Nummer seines Pads darunter. Bei
**Bassdrum auf Pad 1** hat der Bildschirm vier Spalten, wie die Pads 1 bis 4: die
Bassdrum (rot), die Snare (gelb), die Hi-Hat (blau), dann das Becken und die
Toms (grün, Pads 4, 5 und 8). Bei **Wie in Beat-Train** ist die Bassdrum ein
oranger Balken quer über den Bildschirm. Die anderen Pads spielen keine Note.

Die MPC spielt während des Spiels auch die Sounds ihrer Pads. Beim Start des
Songs lädt die MPC das Kit des Songs auf Spur 1 und stellt seine Pads auf die
Bank, die zu deiner Belegung gehört: **Bank A** hat die Bassdrum auf Pad 1,
**Bank G** ist wie Beat-Train angeordnet. Das offene Projekt wird zuerst
gespeichert; ein nie gespeichertes fragt vorher. Ist das Kit schon offen,
wechselt nur die Bank. Oder dreh die MPC leise, um nur den Computer zu hören.

## Einstellungen

- **Schwierigkeit**: Leicht (zu Beginn), Mittel, Schwer oder Experte, wenn der
  Song sie hat.
- **Anfänger: nur Bassdrum und Snare** (zu Beginn an): Nur die Noten der
  Bassdrum und der Snare kommen herunter.
- **Scrolltempo**: Schneller zieht die Noten weiter auseinander.
- **Audioversatz**: Wenn deine Schläge immer etwas zu früh oder zu spät landen,
  verschieb sie hier, in 5-ms-Schritten.
- **Schlagzeug des Songs stumm**: Die Schlagzeugspur (`drums.ogg`) wird leise,
  und du spielst das Schlagzeug.
- **Pad-Klänge**: Wenn der Song einen Ordner `sounds` hat, spielt der Computer
  bei jedem Schlag den passenden Klang (siehe [Songs](#songs)).

## Wertung

Jeder Schlag wird als **Perfekt** (innerhalb von 45 ms), **Gut** (90 ms) oder
**Knapp** (150 ms) gewertet. Eine Note, die ungeschlagen vorbeigeht, ist ein
**Daneben** und setzt die Serie zurück. Alle 10 Noten in Folge steigt der
Multiplikator, bis x4. Am Ende zeigt die Seite die Genauigkeit und die Anzahl
jeder Wertung. Der Bestwert jedes Songs bleibt im Browser und steht in der
Liste.

Bei 80 % Genauigkeit oder mehr am Ende eines Songs bietet die Seite den
nächsten Schritt an: zuerst **Alle Pads** (Anfänger geht aus), dann **Nächste
Stufe**. Ein Druck startet den Song mit dieser Stufe noch einmal.

## Der Demo-Song

Perfect'OS bringt „Le Cercle“ von Cris Tof mit, spielbereit:

- seinen Beat-Train-Song, mit Cover und seinen Pad-Klängen;
- seine vier Stems in `PerfectOS/Samples/Stems`;
- sein Kit, die Bank **Le Cercle 91 BPM** in `PerfectOS/Samples/Banks`, die du
  mit **LOAD KIT** öffnest (Bank A Bassdrum auf Pad 1, Bank B die Stems, Bank C
  das Kit, wie es sortiert ist, Bänke D bis F Chops, Bank G wie Beat-Train
  angeordnet). Sein Cover zeigt sich auch auf der MPC.

Sie werden beim ersten Start einmal auf die Karte kopiert: Lösch sie, und sie
bleiben gelöscht. Der Song ist ein Werk von Cris Tof, alle Rechte vorbehalten,
mit der Erlaubnis des Autors mit Perfect'OS geteilt.

## Einen Song machen

Der Tab **Song → Kit** der Webseite (siehe
[Von einem Song zu einem Kit](projects-and-files.md#von-einem-song-zu-einem-kit-auf-der-webseite))
macht für jedes Kit einen Beat-Train-Song: die Schlagzeugnoten (4 Stufen) aus
den Schlägen der Drum-Spur, die vier Stems als sein Audio und einen Ordner
`sounds` mit den Hauptklängen des Kits. **In Beat-Train spielen** öffnet das
Spiel mit diesem Song. Für ein früher gemachtes Kit macht **Für Beat-Train
erstellen** in der Kit-Liste ihn.

## Songs

Songs kommen aus dem Ordner `BeatTrain/Songs` der Karte, ein Ordner pro Song,
im offenen Format von Clone Hero:

- `song.ini`: der Titel, der Interpret und der Versatz;
- `notes.mid`: die Noten, von denen das Spiel die Spur **PART DRUMS** liest;
- die Audiodateien (`.ogg`, `.opus`, `.mp3` oder `.wav`), `drums` für das
  Schlagzeug;
- `album.jpg` oder `album.png`: das Cover, das in der Liste steht. Die
  Schaltfläche **Cover** eines Songs setzt eines vom Computer: Das Bild wird
  quadratisch zugeschnitten und als `album.jpg` gespeichert. **Song to Kit**
  übernimmt das Cover, das in der Datei des Songs steckt (MP3, FLAC, Ogg, WAV),
  von selbst;
- `sounds/`: ein Klang pro Farbe, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, wie Beat-Train und Trackyard sie ablegen.

Dieselben Songs funktionieren im System BeatTrain des Boot-Menüs. Um Songs
hinzuzufügen, kopier ihren Ordner nach `BeatTrain/Songs` (über SD-Karten-Zugriff
oder die Webseite), dann **Aktualisieren**.

**Löschen** neben **Spielen** entfernt den Ordner des Songs von der Karte,
sobald du bestätigst. Das lässt sich nicht rückgängig machen.

Previous: [Projekte und Dateien](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)
