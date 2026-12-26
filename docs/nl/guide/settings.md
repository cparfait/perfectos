# Settings

Vorige: [Beat-Train](beat-train.md) · [Inhoud](../GUIDE.md) · Volgende: [Afsluiten en problemen oplossen](exit-and-troubleshooting.md)

Druk op **SHIFT** + **Pad 8**. Draai de encoder naar een pagina en druk erop (of
druk op **B3**, **OPEN**) om hem te openen. **B1** gaat terug.

Draai op een pagina de encoder naar een rij. **K1** stelt hem in: zijn kaart (**VALUE**)
toont de waarde van de rij. **−** / **+** stappen één waarde per keer. Bij een rij
met twee waarden (On / Off) druk je op de encoder om te wisselen; bij **Language**
gaat indrukken naar de volgende taal. **Sample
rate**, **Audio buffer** en de drie rijen van Screen Mirror veranderen zodra **K1**
stopt met draaien; tot dan toont de nieuwe waarde in amber. Een pagina met meer
rijen dan het scherm kan tonen scrolt: een
balk aan de rechterrand toont waar je bent, met een pijl boven of
onder zolang er in die richting meer rijen zijn. Op de eerste pagina en op **AUDIO**
toont de kop de samplefrequentie en de buffer (in ms) waarop de audio draait,
en in amber de audio-onderbrekingen sinds Perfect'OS startte.

![Settings](../../images/screens/settings.png)

| Pagina | Instellingen |
| --- | --- |
| **PADS** | Padrespons (light, soft, medium, hard, full level; light maakt zachte aanslagen het luidst), padkracht, Repeat velocity (Strike: elke herhaling zo hard als de pad werd geslagen; Pressure: zo hard als de pad wordt ingedrukt), padlichten (trackkleuren, wit, uit), **Pad colours** (Normal, of Vivid: dezelfde zestien kleuren zonder hun wit, makkelijker uit elkaar te houden), **Pad fade** (hoe snel het licht van een pad dooft nadat zijn geluid stopt: 60, 100, 150 of 250 ms), **Slice fade** (hoe lang een slice of getrimde sample in- en uitfadet waar hij is afgesneden: 2, 5, 10 of 20 ms; zet hem hoger als sneden nog klikken), **Tap Tempo light** (knippert op de tel tijdens het spelen, on of off) |
| **SEQ** | **Metronome** (zijn geluid: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker of Pendulum, een opwindbare metronoom met een bel op de maat; elk wordt één keer gehoord als je het kiest), **Scenes** (**Off**, de standaard: alleen clips, geen Scenes-pagina; **On**: scenes, zie [Sequencen](sequencing.md#scenes)), **Rec quantize** (on of off, als **SHIFT** + **Pad 10**: opgenomen noten vallen op de **Q** van de clip), **Follow** (Step Edit en Roll terwijl de clip speelt: Off, Page of Step; zie [Sequencing](sequencing.md)), **Note preview** (on of off: een noot die je op Step Edit of Roll schrijft of verplaatst zonder te spelen, wordt één keer gehoord; zie [Sequencing](sequencing.md)), **Mute** (**Audio**: een gemute track of pad is meteen stil; **Notes**: hij speelt geen nieuwe noten en wat hij speelt klinkt uit; zie [Basis](basics.md)), **Mute quantize** (on of off: terwijl een clip speelt wachten mutes en solo's op de volgende stap van zijn **Q**; zie [Basis](basics.md#mute-en-solo)), **Launch** (**Clip end**: een clip of scene die je tijdens het spelen start begint als de clip die speelt eindigt, zoals in de standaardapp; **Next bar**: bij de volgende maat; zie [Sequencen](sequencing.md#wanneer-een-start-begint)), **Seq + pad** (**Clips**: **SEQ** + pad start een clip, **SEQ** + **SHIFT** + pad een scene; **Scenes**: andersom; zie [Sequencing](sequencing.md)), wat Double Seq kopieert, Capture length en grid. **Autosave** staat op de Project-pagina (**SHIFT** + **B2**; zie [Projecten en bestanden](projects-and-files.md#opslaan)) |
| **KNOBS** | Overname van draaiknoppen, Knob FX en fader: Pickup, Scaled of Instant. **Fader lock** (on of off: de fader bedient het niveau van de laatste pad op elke pagina behalve de mixer; zie [Mixer en effecten](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (de taal van de lessen: English, Français, Deutsch, Italiano, Español, Polski, Chinese, Japanese, Korean, Nederlands, Russian, Ukrainian of Portugues; zie [Language](#language)), **Language at start** (de taalkaarten bij elke start, on of off), **Last project** (**Ask at start** of **Open at start**; zie [Het laatste project bij de start](basics.md#het-laatste-project-bij-de-start)), **Palette** en **Font** (zie hieronder), **Brightness** (20 tot 100 %), **Screensaver** (Off, 1, 2, 5, 10 of 30 min; zie hieronder), **Screensaver art** (Logo of Cover), **Expansions** (de volgorde van expansions in de browser: Track type, Name of Maker), plaatsbalk bovenaan of onderaan, **Plug-in screens** (het eigen scherm van een plug-in en de illustraties van paginabestanden, on of off), Screen mirror (on of off), zijn resolutie en framerate: het scherm als USB-camera voor een computer |
| **AUDIO** | Samplefrequentie (44.1, 48 of 96 kHz; alleen 44.1 kHz op MPC-firmware 1.4) en audiobuffer (256 tot 1024 frames). Een langere buffer geeft minder gekraak bij een druk project. Een kortere reageert sneller. **USB volume**: wat een computer via USB-C van de MPC opneemt (ingangen 1 en 2). **Full** (de standaard) stuurt de mix op volle sterkte, welke stand **MAIN VOLUME** ook heeft; **Knob** volgt **MAIN VOLUME**, zoals de aansluitingen. **USB out**: wat een computer op ingangen 3 tot 18 na de mix opneemt. **Tracks** (de standaard): track 1 tot 16, elk een monoingang. **Submixes**: submixen 1 tot 8 in stereo (3 en 4 submix 1, tot 17 en 18 submix 8), elk zoals hij de master ingaat. Het wijzigen houdt de computer verbonden. **USB-C in**: **Direct** (de standaard) speelt wat een computer stuurt rechtstreeks naar de aansluitingen, ongeveer 3 ms nadat het binnenkomt, waar Perfect'OS het ook zou spelen (de **AUDIO**-ingang van een MIDI-track op USB met **MONITOR** aan, de monitor van Input Config, de ingang van een audiotrack, een loop), op het niveau en met de panning die het daar zou hebben maar zonder effecten; **Tracks** speelt het via die, met hun effecten, ongeveer 8 ms later. **Direct level**: −24 tot +6 dB erbovenop (0 dB: even luid als **Tracks**), dan **MAIN VOLUME**. Aan- of uitzetten, muten en de volumeknop laten het in enkele milliseconden in- of uitfaden. Onder de rijen: **DSP**, de processorbelasting van de audio, met de onderbrekingen in amber, en **PDC**, hoe lang de vertragingscompensatie van plug-ins het geluid terughoudt zolang een plug-in dat nodig heeft. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 of 4 min: hoe ver Audio Recall terugreikt; zie [Kits en samplen](kits-and-sampling.md#audio-recall-en-resample)), de andere instellingen van Audio Recall, wanneer een Free-opname vanzelf eindigt, en het niveau dat als stilte telt (**Silence below**) |
| **MIDI** | MIDI Config (zie [MIDI en sync](midi-and-sync.md)) |
| **SYSTEM** | Hoe het met de MPC gaat: processorbelasting, audio-onderbrekingen, ruimte op de kaart, belasting door plug-ins. **USB HOST**: Minus/Plus maken van de USB-C-poort een USB-host voor MIDI-controllers en andere USB-apparaten (de poort geeft geen stroom: gebruik een hub met eigen voeding of een apparaat met eigen stroom). De poort schakelt een seconde na je laatste druk, en minstens twee seconden na de vorige schakeling. Zolang hij On is, zijn USB-audio, MIDI en bestandstoegang voor een computer uit. Hij is bij elke start Off. Een apparaat dat audio en MIDI in één is (bijvoorbeeld een M-VAVE FM-1) werkt in beide richtingen: zijn MIDI is een **USB**-poort in MIDI Config, en de **USB**-bron van Input Config neemt zijn audio op, onder de naam van het apparaat. **DEVICES**: de naam van het eerste apparaat, en hoeveel er nog meer zijn; **Push** opent **USB DEVICE**: de in- en uitmeters van het audioapparaat, **K1 OUT TO** (de hoofdmix op de **Jacks**, het apparaat, of **Both**), **K2 OUT LEVEL** (−24 tot +6 dB, na **MAIN VOLUME**) en **K3 IN GAIN** (−24 tot +24 dB op wat het stuurt). **Minus**/**Plus** stappen de laatst gedraaide kaart; het wiel kiest een ander apparaat als er twee of meer zijn. De kaarten worden per apparaatnaam bewaard. **NETWORK**: het adres dat een USB-ethernetadapter of een iPhone gaf, of waarop wordt gewacht (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** of **Connecting**); **Push** opent **NETWORK** met het adres van de webpagina en zijn **PIN**, en **B3 NEW PIN** maakt een nieuwe en meldt elke browser af (zie [Een USB-ethernetadapter](projects-and-files.md#een-usb-ethernetadapter) en [Het internet van een iPhone](projects-and-files.md#het-internet-van-een-iphone)). **FILE SHARING**: **Minus**/**Plus** zetten de kaart als netwerkschijf voor een computer op USB-C aan of uit (zie [Projecten en bestanden](projects-and-files.md#bestanden-delen)). **RESET**: **Push**, dan zet **B3** elke instelling terug naar de fabrieksinstelling, **B1** behoudt ze. Projecten, je geluiden met ster en Basic of Full blijven behouden. **B3** toont de versie, de site **perfectos.cparfait.ovh**, waarop Perfect'OS is gebaseerd (Melodee van Kerem Kilic, Ellic Studio) en waarop het is gebouwd, en zijn licentie (AGPL-3.0). |

![SLICE FADE op PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST en DEVICES](../../images/screens/about.png)

![USB DEVICE: de meters en kaarten van een FM-1](../../images/screens/usbdevice.png)

Settings zijn voor elk project hetzelfde. Een wijziging van de samplefrequentie stopt het
afspelen ongeveer een seconde terwijl de audio herstart.

Perfect'OS bewaart de instellingen op de kaart, in `PerfectOS/settings`. Deze
keuzes die buiten Settings worden gemaakt worden daar ook bewaard:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**)
  en **Rec Quantize** (**SHIFT** + **Pad 10**)
- De metronoom, aan of uit, en zijn niveau
- Input Config
- Je geluiden met ster
- **PREVIEW** in de samplebrowser, aan of uit, en zijn niveau (de fader)
- **BEST** (**B2**) op de stems van een sample
- Hoe **TO PADS** van Chop de slices speelt: **POLY**, **MONO**, **THRU** of **KIT**
- Het laatst gekozen Chop-type (**K3** op Chop)
- De cursussen die je op LEARN afrondde

## Basic en Full

Op de eerste Settings-pagina schakelt **K1** (**FEATURES**) tussen **Basic**
en **Full**. Een nieuwe installatie van Perfect'OS start op **Basic**, eenvoudiger om
mee te beginnen; schakel over naar Full als je elke pagina wilt. Een eerdere installatie
behoudt zijn instelling.

**Full** toont elke pagina. **Basic** toont de pagina's van de standaardapp plus
tracks, plug-ins, de mixer en Song. Er wordt niets verwijderd of gewijzigd door
het schakelen: wat een project bevat blijft spelen, en Full toont het weer.

| Onderdeel | Basic laat weg |
| --- | --- |
| **GO** van het MENU | **MOTION** en **LOOPER**. De andere plekken behouden hun pads. |
| **HERE** van het MENU | **LOOPER**, **FREEZE** en **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), tenzij de clip Motion bevat. Follow actions en **VARY**. |
| De mixer | **EQ**, **COMP**, **FX** en de submixen. **SENDS** behoudt send A, **SHIFT** + **K1** panning, en de fader het niveau. |
| De **SAMPLE**-pagina's van een kitpad | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** en het kitfilter (**SHIFT** op **FILTER**). De zeven pagina's van de standaardapp blijven: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, de **FX** van de pad en de **MIDI FX** van de kit. |
| **LOOP** | De Looper: **LOOP** ingedrukt gehouden en **LOOP** + **16 LEVELS**. Een tik op **LOOP** loopt nog steeds de laatste pad. |

Deze werken in Basic nog steeds met hun eigen toetsen: elk tracktype, de kaarten **TRIG** en
**EUCLID** van Step Edit, bevriezen (**SAMPLE RECORD**, dan **B3**, op een plug-in-
track), de auto sampler, de stems van een sample (**SHIFT** + **B3** op
**TRIM**), stems en MPC-export op Song, de effectketens van de bussen.

## Language

In **SCREEN** bepaalt **Language** de taal van de lessen: **English** (de
standaard), **Français**, **Deutsch**, **Italiano**, **Español**, **Polski**,
**Chinese**, **Japanese**, **Korean**, **Nederlands**, **Russian**,
**Ukrainian** of **Portugues**. De stem van de lessen, de titels van de
cursussen op LEARN en de help van de pagina's (**HELP**) volgen die taal. De
rest van het scherm blijft Engels. Druk op de encoder op de rij, of draai aan
**K1**, om hem te wijzigen.

Perfect'OS vraagt erom bij de eerste start, en **B2** op LEARN wijzigt hem ook
(zie [Taal van de lessen](basics.md#taal-van-de-lessen)).

**Language at start** (eerst **On**) toont de taalkaarten, met hun vlaggen,
bij elke start. **B2** (**AT START**) op die kaarten zet het op **Off**; zet
het hier weer op **On** om ze weer te zien.

## Usage log

Op de eerste Settings-pagina zet **K2** (**USAGE LOG**) het gebruikslogboek aan
of uit. Het staat uit tot je het aanzet.

Als het aan staat, schrijft Perfect'OS wat je handen doen naar een bestand in
`PerfectOS/Usage` op de kaart: de pagina's die je opent, drukken en draaien die
niets deden op een pagina, ongedaan maken, MENU-keuzes en lesstappen. Het schrijft geen
project-, sample-, plug-in- of bestandsnamen. Elke keer dat
Perfect'OS start begint een nieuw bestand. Stuur de bestanden naar de ontwikkelaar om te laten zien waar Perfect'OS
moeilijk te gebruiken is. `tools/usage_report.py` in de broncode toont wat ze bevatten.

## Screensaver

Met **Screensaver** ingesteld stuitert het Perfect'OS-logo over het scherm zodra
de bedieningen zo lang hebben stilgelegen. Het verandert bij elke rand van kleur, en het
scherm dimt naar de op een na laagste helderheidsstap. Het start niet terwijl de sequencer speelt, een sampleopname klaarstaat of loopt,
of een render loopt. Elke knop, draaiknop, pad of MIDI-noot brengt de pagina terug,
en doet ook zijn taak. Standaard uit.

**Screensaver art** bepaalt wat stuitert: **Logo**, of **Cover**, de cover van
de kit of keygroup van de gekozen track (zie
[Expansions en covers](kits-and-sampling.md#expansions-en-covers)). Een
track zonder cover toont het logo.

## Palette en Font

Druk in **SCREEN** op **Push** op **Palette** of **Font** om de keuzes als kaarten te tonen.
Draai het **Data**-wiel (of druk op **−**/**+**) om ertussen te bewegen.
Het hele scherm verandert mee, zodat je elke keuze op de pagina ziet.
Druk op **Push** of **B3 KEEP** om hem te houden, of op **B1 BACK** om terug te gaan naar
degene die je had.

Palettes: NIGHT (de standaard), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY,
LO-FI en LCD. LCD lijkt op de verlichte LCD van een oude sampler: donkere letters op een
grijsgroen scherm, geen kleur, altijd in het lettertype Melodee Pixel. Elke track behoudt zijn kleurfamilie in elk palette, dus track 1 is
altijd koraalrood; op DAY en CANDY zijn de kleuren donkerder zodat ze op het
lichte scherm leesbaar zijn. De pads behouden hun eigen kleuren.

Fonts: Rubik (de standaard), Inter Tight, Atkinson, Space Grotesk, IBM Plex
en Manrope, en twee pixelfonts: Melodee Pixel en VT323. Melodee Pixel wordt
alleen op hele maten van zijn raster getekend, zodat zijn randen scherp blijven.

![Palettekaarten](../../images/screens/settingspalette.png)

## Screen Mirror

De eenvoudigste manier, op elke firmware: open **http://perfectos.local** in de
browser van de computer. Het tabblad **Apparaat** toont bovenaan het scherm van de MPC live.
Op de MPC hoef je niets in te stellen.

In **SCREEN** kan een computer die met USB-C is verbonden het scherm van de MPC tonen
als **Screen mirror** aan staat. Op firmware 1.3.0.12 is de MPC een USB-camera. Op
firmware 1.4 stuurt hij het scherm in plaats daarvan over het USB-C-netwerk: zie
[Via het netwerk](#via-het-netwerk-firmware-14).

### Als camera (firmware 1.3.0.12)

Een computer die met USB-C is verbonden ziet de MPC als een
camera met de naam **MPC Sample**. Kies hem in elke camera-app (QuickTime Player,
OBS, een videogesprek) om het scherm te tonen. Macs, Windows- en Linux-computers
en iPads met USB-C ondersteunen het; iPhones ondersteunen geen USB-camera's.

**Resolution** bepaalt de beeldgrootte die de computer krijgt, en **Frame rate**
hoeveel beelden per seconde (30 of 60). Elke grootte is het scherm vergroot met
een geheel getal, zodat zijn pixels scherpe vierkantjes blijven:

| Resolutie | Schaal | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | ongecomprimeerd | ongecomprimeerd |
| 640 x 480 | 2 | ongecomprimeerd | JPEG |
| 1280 x 720 | 3, zwarte balken aan de zijkanten | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Ongecomprimeerde beelden zijn pixelnauwkeurig; JPEG wordt gebruikt waar USB ze niet
ongecomprimeerd kon dragen. De beelden gaan gelijkmatig verdeeld uit, ongeveer twee
frames achter het scherm van de MPC. Ziet het beeld er in een app zacht uit, kies dan
een grotere maat: de app rekt het dan minder.

Onder de rijen terwijl het aan staat: **READY** (de computer heeft de camera), **LIVE** (een app
toont hem), **CARD MOUNTED** (de camera pauzeert terwijl de kaart op een computer is gemount,
en komt daarna terug). USB-audio, MIDI en het netwerk vallen ongeveer een seconde weg
als je het aan- of uitzet of de resolutie wijzigt.

De MPC koppelt de camera nooit los terwijl een app hem toont. Uitzetten of
de resolutie of framerate wijzigen wacht dan, met **IN USE** onder de rijen, tot
je de camera in die app sluit. SD card access zegt **CAMERA IN USE**
en start niet, en een nieuwe samplefrequentie bereikt de computer zodra de
camera is gesloten. Herstart Perfect'OS terwijl een app de camera toont, dan
stopt het beeld even en gaat daarna door.

![Screen Mirror in SCREEN](../../images/screens/settingsmirror.png)

### Via het netwerk (firmware 1.4)

Firmware 1.4 laat apps het kernelstuurprogramma van de camera niet laden, dus de MPC
stuurt het scherm in plaats daarvan als videostream over het USB-C-netwerk:

- Open in een browser op de computer **perfectos.local/mirror**. Het scherm
  vult het venster, met scherpe pixels. In de hoek staan de stappen voor
  OBS en het adres van de stream: klik erop om het te kopiëren. De hoek verdwijnt
  zodra de muis stilligt; beweeg de muis om hem terug te brengen.
- Voeg in OBS een **Media Source** toe, zet **Local File** uit en plak
  `http://perfectos.local:8090/stream.mjpg` als invoer. Voor scherpe pixels
  klik je met de rechtermuisknop op de bron en kies je **Scale Filtering** > **Point**. VLC
  opent hetzelfde adres (**File** > **Open Network**).

Met een [USB-ethernetadapter](projects-and-files.md#een-usb-ethernetadapter) of
[het internet van een iPhone](projects-and-files.md#het-internet-van-een-iphone)
open je **perfectos.local/mirror** in een browser die de PIN heeft gegeven. OBS en
VLC kunnen die niet geven, dus die hebben de USB-C-kabel nodig.

Apps die alleen camera's accepteren, zoals QuickTime Player of een videogesprek, zien het
niet. De **Virtual Camera** van OBS kan het aan hen doorgeven.

**Resolution** en **Frame rate** werken zoals hierboven; elke grootte is JPEG. De
MPC maakt de beelden zelf, alleen terwijl een browser of een app ze toont
en alleen als het scherm veranderd is. Onder de rijen: **READY** (niemand
kijkt) of **LIVE** (een browser of een app toont het), en rechts het adres.
Er maakt niets opnieuw verbinding als je het aan- of uitzet of de
resolutie wijzigt: USB-audio en MIDI gaan door.

---

Vorige: [Beat-Train](beat-train.md) · [Inhoud](../GUIDE.md) · Volgende: [Afsluiten en problemen oplossen](exit-and-troubleshooting.md)
