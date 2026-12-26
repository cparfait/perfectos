# Settings

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Beenden und Fehlerbehebung](exit-and-troubleshooting.md)

Drück **SHIFT** + **Pad 8**. Dreh den Drehregler auf eine Seite und drück ihn
(oder drück **B3**, **OPEN**), um sie zu öffnen. **B1** geht zurück.

Dreh auf einer Seite den Drehregler auf eine Zeile. **K1** stellt sie ein: Ihre
Karte (**VALUE**) zeigt den Wert der Zeile. **−** / **+** gehen einen Wert nach
dem anderen weiter. Bei einer Zeile mit zwei Werten (On / Off) schaltet das
Drücken des Drehreglers um; bei **Language** springt das Drücken zur nächsten
Sprache. **Sample rate**, **Audio buffer** und die drei Zeilen von Screen Mirror
ändern sich, sobald **K1** aufhört zu drehen; bis dahin steht der neue Wert in
Bernstein. Eine Seite mit mehr Zeilen, als auf das Display passen, scrollt: Ein
Balken am rechten Rand zeigt, wo du bist, mit einem Pfeil oben oder unten, solange
in dieser Richtung weitere Zeilen liegen. Auf der ersten Seite und auf **AUDIO**
zeigt die Kopfzeile die Samplerate und den Puffer (in ms), mit denen das Audio
läuft, und in Bernstein die Audio-Aussetzer seit dem Start von Perfect'OS.

![Settings](../../images/screens/settings.png)

| Seite | Einstellungen |
| --- | --- |
| **PADS** | Pad-Ansprechverhalten (light, soft, medium, hard, full level; light macht sanfte Anschläge am lautesten), Pad-Druck, Repeat velocity (Strike: jede Wiederholung so hart, wie das Pad geschlagen wurde; Pressure: so hart, wie das Pad gedrückt wird), Pad-Lichter (Spurfarben, Weiß, aus), **Pad colours** (Normal oder Vivid: dieselben sechzehn Farben ohne ihr Weiß, leichter zu unterscheiden), **Pad fade** (wie schnell das Licht eines Pads ausblendet, nachdem sein Sound endet: 60, 100, 150 oder 250 ms), **Slice fade** (wie lange ein Slice oder ein zugeschnittenes Sample dort ein- und ausblendet, wo es geschnitten ist: 2, 5, 10 oder 20 ms; dreh es höher, wenn Schnitte noch klicken), **Tap Tempo light** (blinkt beim Spielen im Beat, an oder aus) |
| **SEQ** | **Metronome** (sein Klang: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker oder Pendulum, ein Aufzieh-Metronom mit einer Glocke auf dem Taktanfang; jeder ist einmal zu hören, wenn du ihn wählst), **Scenes** (**Off**, der Standard: nur Clips, keine Scenes-Seite; **On**: Szenen, siehe [Sequencing](sequencing.md#szenen)), **Rec quantize** (an oder aus, wie **SHIFT** + **Pad 10**: aufgenommene Noten landen auf dem **Q** des Clips), **Follow** (Step Edit und Roll, während der Clip spielt: Off, Page oder Step; siehe [Sequencing](sequencing.md)), **Note preview** (an oder aus: Eine Note, die du in Step Edit oder Roll schreibst oder verschiebst, ohne zu spielen, ist einmal zu hören; siehe [Sequencing](sequencing.md)), **Mute** (**Audio**: eine gemutete Spur oder ein gemutetes Pad ist sofort still; **Notes**: sie spielt keine neuen Noten, und was sie spielt, klingt aus; siehe [Grundlagen](basics.md)), **Mute quantize** (an oder aus: Während ein Clip spielt, warten Mutes und Solos auf den nächsten Schritt seines **Q**; siehe [Mute und Solo](basics.md#mute-und-solo)), **Launch** (**Clip end**: Ein Clip oder eine Szene, die du beim Spielen startest, beginnt, wenn der spielende endet, wie in der Original-App; **Next bar**: beim nächsten Takt; siehe [Sequencing](sequencing.md#wann-ein-start-beginnt)), **Seq + pad** (**Clips**: **SEQ** + Pad startet einen Clip, **SEQ** + **SHIFT** + Pad eine Szene; **Scenes**: umgekehrt; siehe [Sequencing](sequencing.md)), was Double Seq kopiert, Capture length und Raster. **Autosave** steht auf der Project-Seite (**SHIFT** + **B2**; siehe [Projekte und Dateien](projects-and-files.md#sichern)) |
| **KNOBS** | Übernahme von Reglern, Knob FX und Fader: Pickup, Scaled oder Instant. **Fader lock** (an oder aus: Der Fader steuert auf jeder Seite außer dem Mixer den Pegel des letzten Pads; siehe [Mixer und Effekte](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (die Sprache der Lektionen: English, Français, Deutsch, Italiano, Español, Polski, Chinesisch, Japanisch, Koreanisch, Niederländisch, Russisch, Ukrainisch oder Portugiesisch; siehe [Sprache](#sprache)), **Language at start** (die Sprachkarten bei jedem Start, an oder aus), **Last project** (**Ask at start** oder **Open at start**; siehe [Das letzte Projekt beim Start](basics.md#das-letzte-projekt-beim-start)), **Palette** und **Font** (siehe unten), **Brightness** (20 bis 100 %), **Screensaver** (Off, 1, 2, 5, 10 oder 30 Min.; siehe unten), **Screensaver art** (Logo oder Cover), **Expansions** (die Reihenfolge der Expansions im Browser: Track type, Name oder Maker), Positionsleiste oben oder unten, **Plug-in screens** (das eigene Display eines Plug-ins und die Grafik der Seitendateien, an oder aus), Screen mirror (an oder aus), seine Auflösung und Bildrate: das Display als USB-Kamera für einen Computer |
| **AUDIO** | Samplerate (44,1, 48 oder 96 kHz; 44,1 kHz nur auf der MPC-Firmware 1.4) und Audiopuffer (256 bis 1024 Frames). Ein längerer Puffer gibt weniger Knistern bei einem vollen Projekt. Ein kürzerer reagiert früher. **USB volume**: was ein Computer über USB-C von der MPC aufnimmt (Eingänge 1 und 2). **Full** (der Standard) sendet den Mix mit vollem Pegel, wie auch immer **MAIN VOLUME** steht; **Knob** folgt **MAIN VOLUME**, wie die Buchsen. **USB out**: was ein Computer auf den Eingängen 3 bis 18 nach dem Mix aufnimmt. **Tracks** (der Standard): Spuren 1 bis 16, je ein Mono-Eingang. **Submixes**: Submixe 1 bis 8 in Stereo (3 und 4 Submix 1, bis 17 und 18 Submix 8), jeder so, wie er in den Master geht. Das Ändern hält den Computer verbunden. **USB-C in**: **Direct** (der Standard) spielt, was ein Computer sendet, direkt auf die Buchsen, etwa 3 ms nach dem Eintreffen, dort, wo Perfect'OS es spielen würde (der **AUDIO**-Eingang einer MIDI-Spur auf USB mit **MONITOR** an, der Monitor von Input Config, der Eingang einer Audiospur, ein Loop), mit dem Pegel und Pan, die es dort hätte, aber ohne Effekte; **Tracks** spielt es durch diese, mit ihren Effekten, etwa 8 ms später. **Direct level**: −24 bis +6 dB obendrauf (0 dB: so laut wie **Tracks**), dann **MAIN VOLUME**. Ein- oder Ausschalten, Muten und der Lautstärkeregler blenden es in ein paar Millisekunden ein oder aus. Unter den Zeilen: **DSP**, die Prozessorlast des Audios, mit den Aussetzern in Bernstein, und **PDC**, wie lange die Plug-in-Latenzkompensation den Sound zurückhält, solange ein Plug-in sie braucht. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 oder 4 Min.: wie weit Audio Recall zurückreicht; siehe [Kits und Sampling](kits-and-sampling.md#audio-recall-und-resample)), die anderen Einstellungen von Audio Recall, wann eine Free-Aufnahme von selbst endet, und der Pegel, der als Stille zählt (**Silence below**) |
| **MIDI** | MIDI Config (siehe [MIDI und Sync](midi-and-sync.md)) |
| **SYSTEM** | Wie es der MPC geht: Prozessorlast, Audio-Aussetzer, Platz auf der Karte, Plug-in-Last. **USB HOST**: Minus/Plus machen den USB-C-Port zu einem USB-Host für MIDI-Controller und andere USB-Geräte (der Port liefert keinen Strom: Nimm einen aktiven Hub oder ein Gerät mit eigener Stromversorgung). Der Port schaltet eine Sekunde nach deinem letzten Druck um und mindestens zwei Sekunden nach dem Umschalten davor. Solange er On ist, sind USB-Audio, MIDI und Dateizugriff zu einem Computer aus. Bei jedem Start ist er Off. Ein Gerät, das Audio und MIDI in einem ist (zum Beispiel ein M-VAVE FM-1), funktioniert in beide Richtungen: Sein MIDI ist ein **USB**-Port in MIDI Config, und die **USB**-Quelle von Input Config nimmt sein Audio auf, unter dem Namen des Geräts. **DEVICES**: der Name des ersten Geräts und wie viele weitere; **Push** öffnet **USB DEVICE**: die Ein- und Ausgangsanzeigen des Audiogeräts, **K1 OUT TO** (der Hauptmix auf die **Jacks**, das Gerät oder **Both**), **K2 OUT LEVEL** (−24 bis +6 dB, nach **MAIN VOLUME**) und **K3 IN GAIN** (−24 bis +24 dB auf das, was es sendet). **Minus**/**Plus** schalten die zuletzt gedrehte Karte weiter; das Rad wählt ein anderes Gerät, wenn es zwei oder mehr gibt. Die Karten werden pro Gerätename gemerkt. **NETWORK**: die Adresse, die ein USB-Ethernet-Adapter oder ein iPhone vergeben hat, oder worauf gewartet wird (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** oder **Connecting**); **Push** öffnet **NETWORK** mit der Adresse der Webseite und ihrer **PIN**, und **B3 NEW PIN** macht eine andere und meldet jeden Browser ab (siehe [Ein USB-Ethernet-Adapter](projects-and-files.md#ein-usb-ethernet-adapter) und [Das Internet eines iPhones](projects-and-files.md#das-internet-eines-iphones)). **FILE SHARING**: **Minus**/**Plus** schalten die Karte als Netzlaufwerk für einen Computer an USB-C an oder aus (siehe [Projekte und Dateien](projects-and-files.md#dateifreigabe)). **RESET**: **Push**, dann setzt **B3** jede Einstellung auf Werkszustand, **B1** behält sie. Projekte, deine Sterne-Sounds und Basic oder Full bleiben erhalten. **B3** zeigt die Version, die Seite **perfectos.cparfait.ovh**, worauf Perfect'OS basiert (Melodee von Kerem Kilic, Ellic Studio) und worauf es aufbaut, und seine Lizenz (AGPL-3.0). |

![SLICE FADE auf PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST und DEVICES](../../images/screens/about.png)

![USB DEVICE: die Anzeigen und Karten eines FM-1](../../images/screens/usbdevice.png)

Settings gelten für jedes Projekt gleich. Eine Änderung der Samplerate stoppt die
Wiedergabe für etwa eine Sekunde, während das Audio neu startet.

Perfect'OS speichert die Settings auf der Karte, in `PerfectOS/settings`. Diese
Entscheidungen, die du außerhalb von Settings triffst, werden dort ebenfalls
gespeichert:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**)
  und **Rec Quantize** (**SHIFT** + **Pad 10**)
- Das Metronom, an oder aus, und sein Pegel
- Input Config
- Deine Sterne-Sounds
- **PREVIEW** im Sample-Browser, an oder aus, und sein Pegel (der Fader)
- **BEST** (**B2**) bei den Stems eines Samples
- Wie **TO PADS** von Chop die Slices spielt: **POLY**, **MONO**, **THRU** oder
  **KIT**
- Der zuletzt gewählte Chop-Typ (**K3** auf Chop)
- Die Kurse, die du auf LEARN beendet hast

## Basic und Full

Auf der ersten Settings-Seite schaltet **K1** (**FEATURES**) zwischen **Basic**
und **Full** um. Eine neue Installation von Perfect'OS startet auf **Basic**,
einfacher für den Anfang; schalte auf Full, wenn du jede Seite willst. Eine
frühere Installation behält ihre Einstellung.

**Full** zeigt jede Seite. **Basic** zeigt die Seiten der Original-App plus
Spuren, Plug-ins, den Mixer und Song. Das Umschalten löscht oder ändert nichts:
Was ein Projekt enthält, spielt weiter, und Full zeigt es wieder.

| Bereich | Basic lässt weg |
| --- | --- |
| **GO** im MENU | **MOTION** und **LOOPER**. Die anderen Orte behalten ihre Pads. |
| **HERE** im MENU | **LOOPER**, **FREEZE** und **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), außer der Clip enthält Motion. Follow Actions und **VARY**. |
| Der Mixer | **EQ**, **COMP**, **FX** und die Submixe. **SENDS** behält Send A, **SHIFT** + **K1** das Pan und der Fader den Pegel. |
| Die **SAMPLE**-Seiten eines Kit-Pads | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** und der Kit-Filter (**SHIFT** auf **FILTER**). Die sieben Seiten der Original-App bleiben: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, die **FX** des Pads und die **MIDI FX** des Kits. |
| **LOOP** | Der Looper: gehaltenes **LOOP** und **LOOP** + **16 LEVELS**. Ein Tippen auf **LOOP** loopt weiterhin das letzte Pad. |

Diese Dinge funktionieren in Basic weiterhin über ihre eigenen Tasten: jeder
Spurtyp, die Karten **TRIG** und **EUCLID** von Step Edit, Freezen (**SAMPLE RECORD**, dann **B3**, auf einer Plug-in-Spur), der Auto-Sampler, die Stems
eines Samples (**SHIFT** + **B3** auf **TRIM**), Stems und MPC-Export auf Song, die
Effektketten der Busse.

## Sprache

In **SCREEN** legt **Language** die Sprache der Lektionen fest: **English** (der
Standard), **Français**, **Deutsch**, **Italiano**, **Español**, **Polski**,
**Chinese**, **Japanese**, **Korean**, **Nederlands**, **Russian**,
**Ukrainian** oder **Portugues**. Die Stimme der Lektionen, die Kurstitel auf
LEARN und die Hilfe der Seiten (**HELP**) folgen ihr. Der Rest des Displays
bleibt Englisch. Drück den Drehregler auf der Zeile oder dreh **K1**, um sie
zu ändern.

Perfect'OS fragt beim ersten Start danach, und auch **B2** auf LEARN ändert sie
(siehe [Sprache der Lektionen](basics.md#sprache-der-lektionen)).

**Language at start** (anfangs **On**) zeigt die Sprachkarten mit ihren
Flaggen bei jedem Start. **B2** (**AT START**) auf diesen Karten stellt es auf
**Off**; stell es hier wieder auf **On**, um sie wieder zu sehen.

## Nutzungsprotokoll

Auf der ersten Settings-Seite schaltet **K2** (**USAGE LOG**) das
Nutzungsprotokoll an oder aus. Es ist aus, bis du es einschaltest.

Ist es an, schreibt Perfect'OS, was deine Hände tun, in eine Datei in
`PerfectOS/Usage` auf der Karte: die Seiten, die du öffnest, Drücken und Drehen,
die auf einer Seite nichts bewirkt haben, Rückgängig, Menu-Auswahlen und
Lektionsschritte. Es schreibt keine Namen von Projekten, Samples, Plug-ins oder
Dateien. Bei jedem Start von Perfect'OS beginnt eine neue Datei. Schick die
Dateien an den Entwickler, um zu zeigen, wo Perfect'OS schwer zu bedienen ist.
`tools/usage_report.py` im Quellcode listet auf, was sie enthalten.

## Bildschirmschoner

Ist **Screensaver** gesetzt, hüpft das Perfect'OS-Logo über das Display, sobald
die Bedienelemente so lange geruht haben. Es wechselt an jedem Rand die Farbe,
und das Display dimmt auf die zweitniedrigste Helligkeitsstufe. Er startet nicht,
solange der Sequencer spielt, eine Sample-Aufnahme bereit ist oder läuft oder ein
Render läuft. Jede Taste, jeder Regler, jedes Pad und jede MIDI-Note bringt die
Seite zurück und tut auch ihre Aufgabe. Standardmäßig aus.

**Screensaver art** legt fest, was hüpft: **Logo** oder **Cover**, das Cover des
Kits oder der Keygroup der gewählten Spur (siehe
[Expansions und Cover](kits-and-sampling.md#expansions-und-cover)). Eine Spur
ohne Cover zeigt das Logo.

## Palette und Schrift

Drück in **SCREEN** **Push** auf **Palette** oder **Font**, um die Auswahl als
Karten zu zeigen. Dreh das **Data**-Rad (oder drück **−**/**+**), um zwischen
ihnen zu wechseln. Das ganze Display ändert sich dabei, du siehst jede also auf
der Seite. Drück **Push** oder **B3 KEEP**, um sie zu behalten, oder **B1 BACK**,
um zu der zurückzugehen, die du hattest.

Paletten: NIGHT (der Standard), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY, LO-FI
und LCD. LCD sieht aus wie das beleuchtete LCD eines alten Samplers: dunkle
Buchstaben auf einem grau-grünen Display, keine Farbe, immer in der Schrift
Melodee Pixel. Jede Spur behält ihre Farbfamilie in jeder Palette, Spur 1 ist
also immer Koralle; auf DAY und CANDY sind die Farben dunkler, damit sie auf dem
hellen Display lesbar sind. Die Pads behalten ihre eigenen Farben.

Schriften: Rubik (der Standard), Inter Tight, Atkinson, Space Grotesk, IBM Plex
und Manrope sowie zwei Pixelschriften: Melodee Pixel und VT323. Melodee Pixel
wird nur in ganzen Größen ihres Rasters gezeichnet, damit ihre Kanten scharf
bleiben.

![Palette-Karten](../../images/screens/settingspalette.png)

## Screen Mirror

Der einfachste Weg, auf jeder Firmware: Öffne **http://perfectos.local** im
Browser des Computers. Der Tab **Device** zeigt oben das Display der MPC live. Auf
der MPC musst du nichts einstellen.

In **SCREEN** kann ein per USB-C verbundener Computer das Display der MPC zeigen,
wenn **Screen mirror** an ist. Auf der Firmware 1.3.0.12 ist die MPC eine
USB-Kamera. Auf der Firmware 1.4 sendet sie das Display stattdessen über das
USB-C-Netzwerk: siehe [Über das Netzwerk](#über-das-netzwerk-firmware-14).

### Als Kamera (Firmware 1.3.0.12)

Ein per USB-C verbundener Computer sieht die MPC als Kamera mit dem Namen **MPC
Sample**. Wähl sie in einer beliebigen Kamera-App (QuickTime Player, OBS, ein
Videoanruf), um das Display zu zeigen. Macs, Windows- und Linux-Computer und
iPads mit USB-C nehmen sie an; iPhones nehmen keine USB-Kameras an.

**Resolution** legt die Bildgröße fest, die der Computer bekommt, und **Frame
rate**, wie viele Bilder pro Sekunde (30 oder 60). Jede Größe ist das Display,
um eine ganze Zahl vergrößert, damit seine Pixel scharfe Quadrate bleiben:

| Auflösung | Maßstab | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | unkomprimiert | unkomprimiert |
| 640 x 480 | 2 | unkomprimiert | JPEG |
| 1280 x 720 | 3, schwarze Balken an den Seiten | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Unkomprimierte Bilder sind pixelgenau; JPEG wird dort genutzt, wo USB sie nicht
unkomprimiert tragen konnte. Die Bilder gehen gleichmäßig verteilt hinaus, etwa
zwei Bilder hinter dem Display der MPC. Wenn das Bild in einer App weich
aussieht, wähl eine größere Größe: Die App streckt es dann weniger.

Unter den Zeilen, solange es an ist: **READY** (der Computer hat die Kamera),
**LIVE** (eine App zeigt sie), **CARD MOUNTED** (die Kamera pausiert, solange die
Karte an einem Computer eingehängt ist, und kommt danach zurück). USB-Audio, MIDI
und das Netzwerk fallen für etwa eine Sekunde aus, wenn du es ein- oder
ausschaltest oder die Auflösung änderst.

Die MPC trennt die Kamera nie, solange eine App sie zeigt. Ausschalten oder das
Ändern von Auflösung oder Bildrate wartet dann, mit **IN USE** unter den Zeilen,
bis du die Kamera in dieser App schließt. SD-Karten-Zugriff sagt
**CAMERA IN USE** und startet nicht, und eine neue Samplerate erreicht den Computer, sobald
die Kamera geschlossen ist. Startet Perfect'OS neu, während eine App die Kamera
zeigt, stoppt das Bild kurz und geht dann weiter.

![Screen Mirror in SCREEN](../../images/screens/settingsmirror.png)

### Über das Netzwerk (Firmware 1.4)

Die Firmware 1.4 lässt Apps den Kameratreiber des Kernels nicht laden, also sendet
die MPC das Display stattdessen als Videostream über das USB-C-Netzwerk:

- Öffne in einem Browser auf dem Computer **perfectos.local/mirror**. Das Display
  füllt das Fenster, seine Pixel bleiben scharf. In der Ecke stehen die Schritte
  für OBS und die Adresse des Streams: Klick darauf, um sie zu kopieren. Die
  Ecke blendet sich aus, sobald die Maus ruht; beweg die Maus, um sie
  zurückzuholen.
- Füg in OBS eine **Media Source** hinzu, schalte **Local File** aus und füg
  `http://perfectos.local:8090/stream.mjpg` als Eingabe ein. Für scharfe Pixel
  klick mit der rechten Maustaste auf die Quelle und wähl **Scale Filtering** >
  **Point**. VLC öffnet dieselbe Adresse (**File** > **Open Network**).

Mit einem [USB-Ethernet-Adapter](projects-and-files.md#ein-usb-ethernet-adapter)
oder [dem Internet eines iPhones](projects-and-files.md#das-internet-eines-iphones)
öffne **perfectos.local/mirror** in einem Browser, der die PIN angegeben hat. OBS
und VLC können sie nicht angeben, deshalb brauchen sie das USB-C-Kabel.

Apps, die nur Kameras annehmen, wie QuickTime Player oder ein Videoanruf, sehen
es nicht. Die **Virtual Camera** von OBS kann es an sie weitergeben.

**Resolution** und **Frame rate** funktionieren wie oben; jede Größe ist JPEG. Die
MPC macht die Bilder selbst, nur solange ein Browser oder eine App sie zeigt und
nur, wenn sich das Display geändert hat. Unter den Zeilen: **READY** (niemand
schaut) oder **LIVE** (ein Browser oder eine App zeigt es) und rechts die
Adresse. Beim Ein- oder Ausschalten oder bei einer Änderung der Auflösung
verbindet sich nichts neu: USB-Audio und MIDI laufen weiter.

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Beenden und Fehlerbehebung](exit-and-troubleshooting.md)
