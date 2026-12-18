# Übersicht

[Contents](../GUIDE.md) · Next: [Von der Original-MPC-Sample umsteigen](coming-from-the-stock-mpc-sample.md)

Perfect'OS ist eine Groovebox-App für die MPC Sample. Sie läuft von der
microSD-Karte anstelle der Original-App. Sie ändert nichts an der MPC selbst.

Perfect'OS ist ein Fork von Melodee 0.18.1, der Groovebox-App von Kerem Kilic
(Ellic Studio), unter derselben Lizenz (AGPL-3.0). Alles, was Melodee kann,
kann Perfect'OS auch. Den Rest findest du unter
[Was Perfect'OS ergänzt](#was-perfectos-ergänzt).

Ein **Projekt** in Perfect'OS hat:

- **16 Spuren**, eine pro Pad. Ein neues Projekt hat keine: Es öffnet sich auf
  Spur 1 mit den Spurtypen (siehe
  [Eine neue Spur anlegen](tracks.md#eine-neue-spur-anlegen)). Eine Spur ist einer
  dieser Typen:
  - **Kit** (SAMPLER): 128 Pads in 8 Bänken (A–H), jedes Pad spielt ein Sample
    oder ein gesampeltes Instrument.
  - **Keygroup** (KEYGROUP): ein gesampeltes Instrument oder ein Sample, über
    die Pads und Tasten gespielt.
  - **Plug-in** (PLUGIN): ein VST3-, LV2-, CLAP- oder VST2-Instrument von der
    Karte.
  - **MIDI**: Noten, CCs und Program Changes, die an ein externes Instrument
    gesendet werden.
  - **Audio**: eine Aufnahme des Eingangs in jedem Clip.
- **128 Clips pro Spur**, in 8 Bänken (A–H) zu je 16. Ein Clip enthält Noten
  und Reglerbewegungen (Motion), bis zu 128 Takte lang. Jede Spur spielt
  jeweils einen Clip und kann den Clip von selbst wechseln.
- **128 Szenen**. Eine Szene hält einen Clip pro Spur oder lässt die Spur aus.
  Starte eine Szene, um alle Spuren auf einmal zu wechseln.
- **Einen Song**: ein Arrangement aus Clips auf einer Zeitleiste, eine Lane pro
  Spur.
- **Einen Mixer**: pro Spur ein Pegel, ein Pan und vier Sends, dazu vier Busse
  (A–D) und der Master. Bei einem Kit hat außerdem jedes Pad seine eigenen vier
  Sends.
- **Effekte**: eine Kette mit sechs Slots auf jeder Spur, jedem Bus und dem
  Master. Ein Slot enthält einen eingebauten Effekt oder einen Plug-in-Effekt.
- **Den Looper**: vier Audio-Loops (L1–L4), die dem Tempo folgen.
- **Prints**: Eine Spur kann eingefroren werden. Ihre Clips werden auf der
  Karte zu Audio gerendert und von dort abgespielt, das spart CPU (siehe
  [Eine Spur freezen](tracks.md#eine-spur-freezen)).

Rund um das Projekt:

- **Das Menu**: Halte den Drehregler auf jeder Seite. Es listet die Funktionen
  der Seite und die 16 Orte auf, öffnet die Lektionen und startet in ein
  anderes OS neu (siehe [Das Menu](basics.md#das-menu)).
- **Basic und Full**: Perfect'OS startet auf Full, das jede Seite dieses
  Handbuchs zeigt. Basic zeigt die Seiten der Original-App plus Spuren,
  Plug-ins, den Mixer und Song (siehe
  [Basic und Full](settings.md#basic-und-full)).
- **Plug-ins** kommen nach `PerfectOS/Plugins` auf der Karte. Die Plug-in-Auswahl
  kann auch eines aus jedem Ordner der Karte laden (siehe
  [Plug-ins](plug-ins.md)).
- **Die Karte**: Alles, was Perfect'OS erzeugt, liegt im Ordner `PerfectOS`, etwa
  Projekte in `PerfectOS/Projects` und Samples in `PerfectOS/Samples`. Der
  einzige andere Ordner, den Perfect'OS oben auf der Karte braucht, ist
  `autorun` (siehe [Dateien auf der Karte](projects-and-files.md#dateien-auf-der-karte)).
- **Die Webseite**: Verbind die MPC per USB-C mit einem Computer und öffne
  **http://perfectos.local**, während Perfect'OS läuft. Ihre Tabs sind **Device**
  (das Display der MPC live, Updates und Plug-in-Zips), **Files** (die Dateien
  der Karte, Kits und Expansions), **First steps** (der Schnellstart) und
  **Manual** (dieses Handbuch). Die Seite spricht dreizehn Sprachen (siehe
  [Die Webseite](projects-and-files.md#die-webseite)).
- **Updates**: Eine Release-Zip, auf die Karte kopiert oder von der Webseite
  geschickt, aktualisiert Perfect'OS (siehe
  [Perfect'OS aktualisieren](projects-and-files.md#perfectos-aktualisieren)).

## Was Perfect'OS ergänzt

Zusätzlich zu Melodee 0.18.1 ergänzt Perfect'OS:

- **Dreizehn Sprachen für die Lektionen**: English (Standard), Français, Deutsch,
  Italiano, Español, Polski, Chinesisch, Japanisch, Koreanisch,
  Niederländisch, Russisch, Ukrainisch und Portugiesisch. Du wählst beim
  ersten Start eine (siehe [Sprache der
  Lektionen](basics.md#sprache-der-lektionen) und
  [Sprache](settings.md#sprache)).
- **Vertonte Lektionen**: neun Kurse unter **LEARN**, in deiner Sprache
  gesprochen, mit leuchtenden Pads, die die Stimme nennt (siehe
  [Lektionen](basics.md#lektionen)).
- **Other OS**: die MPC im Boot-Menü der Karte neu starten, etwa SampleBoot, um
  ein anderes System zu starten (siehe [Anderes OS](basics.md#anderes-os) und
  [Beenden](exit-and-troubleshooting.md#beenden)).
- **SHIFT + Pad 16 überall**: öffnet Project auf jeder Seite, auch im
  Sample-Browser und auf einer leeren Spur (siehe
  [Die Project-Seite](projects-and-files.md#die-seite-project)).
- **Auto-Sample auf Pads**: ein Plug-in oder ein Instrument sampeln, jede Note
  auf einem eigenen Pad eines neuen Kits (siehe
  [Auto-Sample auf Pads](instrument-and-midi-tracks.md#auto-sample-auf-pads)).
- **Kit-Tempo**: Beim Laden eines Kits wird das Tempo des Projekts auf das des
  Kits gesetzt (siehe [Kit-Tempo](kits-and-sampling.md#kit-tempo)).
- **SD-Karten-Zugriff, der von selbst endet**: Wirf die Karte am Computer aus
  oder zieh das Kabel, und die MPC nimmt sie zurück (siehe
  [SD-Karten-Zugriff](projects-and-files.md#sd-card-access)).
- **Eine reichere Webseite**: dreizehn Sprachen, die Version in der Kopfzeile, das
  Display der MPC live, ganze Kit-Ordner, Kit-Zips und MPC-Expansions in einem
  Rutsch geschickt (siehe [Die Webseite](projects-and-files.md#die-webseite)).
- **Elf Plug-ins und 128 Instrumente**, für dich auf der Karte installiert:
  Scratch, Akkorde, Synths, Effekte und das SoundFont GeneralUser GS (siehe
  [Die Plug-ins, die Perfect'OS mitbringt](plug-ins.md#die-plug-ins-die-perfectos-mitbringt)).
- **Updates unter einem Boot-Menü**: Ein Update installiert sich dort, wo
  Perfect'OS läuft, oben auf der Karte oder unter einem Boot-Menü (siehe
  [Updates und Boot-Menüs](projects-and-files.md#updates-und-boot-menüs)).

---

[Contents](../GUIDE.md) · Next: [Von der Original-MPC-Sample umsteigen](coming-from-the-stock-mpc-sample.md)
