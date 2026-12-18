# Perfect'OS-snelstart

Deze snelstart brengt je van de release-zip naar een opgeslagen beat met een kit en een
plug-in-instrument. Perfect'OS is een fork van Melodee 0.18.1 van Kerem Kilic
(Ellic Studio), onder de AGPL-3.0. Voor elke pagina en elk bedieningselement lees je de
[handleiding](GUIDE.md).

**Nieuw op de MPC?** Installeer met stap 1, volg daarna deze snelstart en leg de
[spiekbrief](cheat-sheet.md) van één pagina naast de machine.

1. [Installeren](#1-installeren)
2. [De bediening leren kennen](#2-de-bediening-leren-kennen)
3. [Een track kiezen](#3-een-track-kiezen)
4. [Samples in een kit laden](#4-samples-in-een-kit-laden)
5. [Een pad bewerken](#5-een-pad-bewerken)
6. [Een beat opnemen](#6-een-beat-opnemen)
7. [Een plug-in-instrument toevoegen](#7-een-plug-in-instrument-toevoegen)
8. [Het project opslaan](#8-het-project-opslaan)
9. [Perfect'OS afsluiten](#9-perfectos-afsluiten)

## 1. Installeren

Je hebt nodig:

- Een Akai MPC Sample met firmware **1.3.0.12**, **1.4.0.7** of
  **1.4.0.8**. Op andere firmware start Perfect'OS niet en blijft de standaardapp draaien.
- Op firmware 1.4: **Developer Mode** aan, in de Settings van de standaardapp op
  de pagina **DEV ENHANCEMENTS (BETA)**.
- Een microSD-kaart.
- De release-zip, `PerfectOS-MPC-Sample-<version>.zip`.

De zip bevat de map `autorun` en een bestand `autorun.sh`. De
`README.txt` en de licenties staan in `autorun/perfectos/`.

Perfect'OS installeren:

1. Maak een back-up van de kaart. Staat er op het hoogste niveau een map
   `autorun` op, verplaats die dan naar een veilige plek. De map `autorun` van Perfect'OS vervangt haar.
2. Pak de release uit en kopieer de map `autorun` en `autorun.sh` naar
   het hoogste niveau van de kaart. De kaart bevat nu `autorun.sh`,
   `autorun/autorun.sh` en `autorun/perfectos/`. Pas niets daarin aan en geef niets een andere naam: de MPC start geen autorun waarvan de bestanden
   zijn gewijzigd.
3. Optioneel: om plug-ins te gebruiken maak je in de map
   `PerfectOS` op de kaart een map `Plugins` (`PerfectOS/Plugins`) en kopieer je je plug-ins
   erin. De release-zip van een plug-in mag er zo in: Perfect'OS pakt hem uit
   de volgende keer dat de plug-inkiezer opent. Zie
   [Plug-ins](guide/plug-ins.md) voor wat er draait.
4. Steek de kaart in de MPC en zet hem aan. De standaardapp start eerst.
   Op firmware 1.4 vraagt hij of het autorun-script van de kaart moet draaien: druk op
   Yes. Een paar seconden later start Perfect'OS, met een nieuw project open op
   track 1.
5. De eerste keer vraagt Perfect'OS om de taal van de lessen: **English**
   (standaard), **Français**, **Deutsch**, **Italiano**, **Español**,
   **Polski**, **简体中文** (Chinees), **日本語** (Japans), **한국어** (Koreaans),
   **Nederlands**, **Русский** (Russisch), **Українська** (Oekraïens) of
   **Português**. Draai de encoder naar een taal en druk erop (**B1** houdt
   Engels). **LEARN**, de lijst met lessen, opent daarna: druk om de eerste te
   starten, of druk twee keer op **B1** om naar je project te gaan. Je kunt de
   taal later wijzigen (zie [Taal van de
   lessen](guide/basics.md#taal-van-de-lessen)).

Perfect'OS verandert niets aan de MPC zelf. Om te voorkomen dat het start, verwijder je
de map `autorun` en `autorun.sh` van de kaart.

Terwijl Perfect'OS draait, sluit je de MPC met USB-C op een computer aan en open je
**http://perfectos.local** in een browser. De pagina installeert plug-ins en
updates, verplaatst bestanden van en naar de kaart, en bevat deze snelstart en
de handleiding. Om Perfect'OS later te updaten, zie
[Perfect'OS updaten](guide/projects-and-files.md#perfectos-updaten).

> **En nu?** Perfect'OS is geïnstalleerd. Ga verder met stap 2 hieronder en lees dan
> [De basis](guide/basics.md) in de handleiding. Op de MPC leiden de ingesproken
> lessen (houd de encoder ingedrukt, **B3** **GO**, pad 16 **LEARN**) je door
> elk gebaar. Lees je Frans, dan brengt de cursus voor beginners
> [Premiers pas](../fr/premiers-pas/README.md) je stap voor stap van je
> eerste geluiden naar een afgewerkt nummer.

## 2. De bediening leren kennen

De opgedrukte knoppen behouden hun MPC-betekenis. De functies die onder de pads staan
zijn **SHIFT** + pad, zoals in de standaardapp. De kaart hieronder laat zien wat elke
knop in Perfect'OS doet.

![De bediening van de MPC Sample in Perfect'OS](../images/guide/panel.png)

Elke pagina heeft dezelfde indeling:

![De onderdelen van een Perfect'OS-pagina](../images/guide/screen.png)

Deze bedieningselementen werken op elke pagina hetzelfde:

| Bediening | Actie |
| --- | --- |
| **B1**, **B2**, **B3** | Kies de pagina of actie die boven elke knop staat. |
| **K1**, **K2**, **K3** | Stel de waarde in op de kaart boven elke draaiknop. |
| Encoder (draaien) | Door een lijst bewegen, of de omlijnde kaart fijn afstellen. |
| Encoder (indrukken) | Het item onder de cursor openen, of naar de volgende kaart gaan. |
| Encoder (ingedrukt houden) | Het **Menu** openen: de taken van de pagina (**HERE**) en de 16 plekken (**GO**). |
| **SHIFT** + encoder indrukken | Een pagina terug. |
| **SHIFT** + **−** / **+** | Ongedaan maken / opnieuw. |

Perfect'OS start op **Full**, dat elke pagina toont. **Basic** toont de pagina's van de
standaardapp plus tracks, plug-ins, de mixer en Song. Om te wisselen druk je op
**SHIFT** + **Pad 8** (Settings) en draai je aan **K1** (**FEATURES**). Zie
[Basic en Full](guide/settings.md#basic-en-full).

Perfect'OS heeft negen ingesproken lessen onder **LEARN**: een stem legt elke stap
uit in jouw taal en de pads die ze noemt lichten op. Draai de encoder naar links om
een stap opnieuw te horen. Om LEARN te openen houd je de encoder ingedrukt, druk je op **B3** (**GO**)
en dan op pad 16, of kies je de kaart **Learn** op een lege track. Zie
[Lessen](guide/basics.md#lessen).

## 3. Een track kiezen

Perfect'OS heeft 16 tracks, één voor elke pad. Pad 1 (linksonder) is track 1.

Om een track te kiezen houd je **PAD BANK** ingedrukt en druk je op een pad. Dit werkt op elke
pagina.

Een nieuw project heeft geen tracks. Het opent op track 1 met de tracktypes, dus
je kiest eerst wat het is ([stap 4](#4-samples-in-een-kit-laden) maakt er een
kit van). De andere tracks blijven leeg tot je kiest wat ze zijn (zie
[stap 7](#7-een-plug-in-instrument-toevoegen)).

Om de tracks te mixen druk je tegelijk op **PAD FX** en **KNOB FX** om de
mixer te openen. Elke track is een strip; de gekozen track licht op. Houd **+** ingedrukt om
zijn kaart te zien (zijn sends, EQ of compressor), houd **−** ingedrukt om terug te gaan naar de
strips. Druk op een pad of draai aan de encoder om een track te kiezen. De
fader stelt het niveau in, **K1**–**K3** de sends A–C. Druk op **B2** voor zijn EQ
en op **B3** voor zijn compressor (zie
[De mixer](guide/mixer-and-effects.md#de-mixer)).

![De mixer](../images/screens/mixer.png)

## 4. Samples in een kit laden

Perfect'OS leest WAV- (16, 24 of 32 bit), MP3-, FLAC-, Ogg Vorbis- en AIFF-bestanden (elke samplefrequentie;
een WAV tot 6 uur) uit `PerfectOS/Samples` op de kaart, of van elke andere plek erop. Het kan
ook de interne fabrieksamples van de MPC lezen.

1. Kies track 1 (houd **PAD BANK** ingedrukt, druk op pad 1). In een nieuw project
   toont ze de tracktypes.
2. Draai de encoder naar **Drum** en druk erop, en druk dan op **Card**.
   Track 1 is nu een kit en de samplebrowser opent. Op een track die al een
   kit is, druk je op **SAMPLE SELECT** om de browser te openen.
3. Draai de encoder om door de lijst te bewegen. Druk op de encoder om een
   map te openen. Druk op **B1** om uit een map terug te gaan.
4. Druk op **B2** om te wisselen tussen de kaart (**CARD**) en de
   fabrieksamples van de MPC (**INTERNAL**).
5. Druk op **B3** om **PREVIEW** aan te zetten. Elk bestand speelt zodra je erheen gaat.
   **PREVIEW** blijft aan tot je het uitzet.
6. Sla op de pad waarop je wilt laden en druk dan met de encoder op een bestand. Het
   bestand wordt geladen op de pad waarop je het laatst hebt geslagen.

Om een bestand op de volgende lege pad te laden, houd je **SHIFT** ingedrukt en druk je op een pad.

![De samplebrowser](../images/screens/samples.png)

De browser laadt ook SFZ-, MPC-programma's en expansions, EXS24-, SoundFont-
en DecentSampler-instrumenten op een pad. Zie
[Gesamplede instrumenten](guide/kits-and-sampling.md#gesamplede-instrumenten).
Druk op een MPC-kit om **LOAD KIT** te openen: het laadt de hele kit, of alleen de
banks die je kiest. Zie [Samples laden](guide/kits-and-sampling.md#samples-laden).

## 5. Een pad bewerken

Druk op **SAMPLE** om **Stage** te openen. Stage bevat de snelle pagina's van de
gekozen track. Op een kit zijn dat de pagina's van de standaard Sample-modus voor de laatste
pad die je hebt geslagen.

![Stage op een kit: TRIM](../images/screens/trim.png)

- **B1** wisselt tussen **TRIM**, **LAYERS**, **TUNE** en **AMP ENV** (op een gesamplede
  instrument: **ZONES**, **TUNE** en **AMP ENV**).
- **B2** wisselt tussen **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** en **MIDI FX**
  (die van de hele kit).
- **B3** wisselt tussen **MIX**, **SENDS**, **FX** (de eigen effecten van de pad),
  **FILTER** en **FILT ENV**. Houd op **FILTER** **SHIFT** ingedrukt voor het kitfilter.

Druk nogmaals op de knop met de balk om naar zijn volgende pagina te gaan. De stippen onder een
knop zijn zijn pagina's; de lange stip is de pagina die open is. Zie
[Het scherm](guide/basics.md#het-scherm) voor de andere tekens op de knoppen.

In Basic heeft een kit de zeven pagina's van de standaardapp, **FX** en **MIDI FX**:
**TRIM**, **TUNE** en **AMP ENV** op **B1**, **PLAY** en **MIDI FX** op
**B2**, en **MIX**, **FX**, **FILTER** en **FILT ENV** op **B3**. Full voegt
de andere pagina's toe.

Gebruik op **TRIM** **K1** voor het startpunt, **K2** voor het eindpunt en
**K3** voor het looppunt. Houd **SHIFT** ingedrukt en draai aan een draaiknop om in te zoomen op dat
punt.

Om een sample in slices te choppen druk je op **CHOP**. Zie [Chop](guide/kits-and-sampling.md#chop).

## 6. Een beat opnemen

1. Druk op **SEQ** om **Clips** te openen. Gaat Roll of Motion open,
   druk dan op **B1** (**CLIPS**). De clips van bank A van de gekozen track zijn
   uitgelegd zoals de pads: pad 1 linksonder is **A1** (bank A, pad 1). Een nieuwe
   track staat op **A1**. Op Clips start een pad zijn clip op de gekozen track.
   Het speelt de kit niet.
2. Gebruik **K1** voor de cliplengte in maten, **K2** voor het raster (Q) en
   **K3** voor de swing van de clip van de gekozen track (50 % is recht). De
   swing voor elke track is **K2** op de Tempo-pagina (houd **TAP TEMPO** ingedrukt).
   Een nieuwe clip is **Free**: laat **K1** op **Free** staan en de
   eerste opname bepaalt de lengte (zie
   [Vrije lengte](guide/sequencing.md#vrije-lengte)). Om deze kaarten op
   elke pagina in te stellen, houd je **SEQ** ingedrukt en draai je aan **K1**–**K3**.
3. Druk op **SAMPLE** om **Stage** te openen. De pads spelen de kit weer.
4. Druk op **SEQ RECORD**. De knop knippert en het scherm toont dat
   opnemen klaarstaat.
5. Druk op **PLAY**. Het opnemen begint. Speel op de pads.

   ![SEQ RECORD klaar voor opname](../images/screens/recarmed.png)

6. Druk nogmaals op **SEQ RECORD** om het opnemen te stoppen. Het afspelen gaat door.
7. Druk op **STOP** om te stoppen.

Elke opname is één stap om ongedaan te maken. Druk op **SHIFT** + **−** om hem ongedaan te maken.

Opnameopties:

- **SHIFT** + **Pad 4**: de inteller van één maat aan- of uitzetten.
- **SHIFT** + **Pad 10**: **Rec Quantize** aan- of uitzetten. Eerst staat hij aan:
  opgenomen noten vallen op de Q van de clip.
- **SHIFT** + **TAP TEMPO**: zet het metronoom op Off, On of Rec.

Om in een andere clip op te nemen, houd je **SEQ** ingedrukt en druk je op zijn pad, op elke
pagina. Tijdens het afspelen start hij als de clip die speelt eindigt.

Scenes staan standaard uit. Een scene bewaart één clip voor elke track,
zodat één pad elke track verandert. Om ze te gebruiken, zie
[Scenes](guide/sequencing.md#scenes).

Om de noten te bewerken druk je op **SEQ** en dan op **B2** (**ROLL**) voor de piano roll,
of druk je op **SHIFT** + **SEQ** voor **Step Edit**. Druk in Step Edit op
**SHIFT** + **B1** (**PADS**) voor de modus **STEPS**: elke pad zet een
stap van de maat aan of uit. Op een kit bewerkt STEPS de laatste pad die je hebt geslagen.

![Step Edit in de modus STEPS](../images/screens/stepeditsteps.png)

## 7. Een plug-in-instrument toevoegen

Perfect'OS laadt VST3-, LV2-, CLAP- en VST2-instrumenten die voor de ARM-processor van de MPC zijn gebouwd,
waaronder de synths Melodee Poly, Melodee PD en Melodee Chip. Zet ze eerst in
de map `PerfectOS/Plugins` op de kaart (zie [stap 1](#1-installeren)). De
Melodee-synths zijn gratis te downloaden; zie [Plug-ins](guide/plug-ins.md).

1. Houd **PAD BANK** ingedrukt en druk op pad 2 om track 2 te kiezen.
2. De track is leeg, dus Stage opent met de tracktypes, zoals op de MPC:
   **Drum** (een lege kit, samples van de kaart, of een opname),
   **Keygroup** (een instrument dat over de toetsen wordt gespeeld), **Plugin** (een
   plug-in-instrument), **MIDI** (een extern instrument op de MIDI Out-aansluiting
   of USB) en **Audio** (een opname van de ingang).

   ![Stage op een lege track](../images/screens/stageemptysynth.png)

3. Draai de encoder naar **Plugin** en druk erop. De plug-inkiezer opent in
   de map `PerfectOS/Plugins`.
4. Draai de encoder naar een plug-in en druk op de encoder om hem te laden.
   Plug-ins die niet op de MPC kunnen draaien, zijn gedimd. Zodra hij geladen is, gaat Perfect'OS
   terug naar de pagina waar je was.

   ![De plug-inkiezer](../images/screens/plugins.png)

5. Druk op **SAMPLE** om Stage te openen en speel op de pads. Om de toonsoort en
   toonladder in te stellen waarin de pads spelen, houd je **SAMPLE** ingedrukt om **Keys** te zien en draai je **K1**
   voor de grondtoon, **K2** voor de toonladder en **K3** voor de padindeling. Druk op
   **−** / **+** om het octaaf te wijzigen.

   ![Keys](../images/screens/keys.png)

6. Druk nogmaals op **SAMPLE** voor **PRESETS**, de eerste pagina van **B1**. Draai
   de encoder om door de presets van de plug-in te stappen, of druk erop voor de
   hele lijst. **K1**–**K3** zijn **FILTER**, **ECHO** en **SPACE** op
   elke plug-in.

   ![Stage PRESETS op een plug-in-track](../images/screens/stagepluginpresets.png)

7. Druk op **B1** voor **EDIT**, de volgende pagina: de eigen parameters van de plug-in
   komen op **K1**–**K3**, in rijen van drie. Draai de encoder om door
   de rijen te bewegen, en druk op **−** / **+** voor de pagina van de plug-in ervoor of erna.

   ![Stage EDIT: de parameters van een plug-in](../images/screens/stagepluginedit.png)

Neem de plug-in-track op zoals de kit in
[stap 6](#6-een-beat-opnemen).

## 8. Het project opslaan

Perfect'OS slaat het project vanzelf op, drie seconden nadat je voor het laatst een
bedieningselement gebruikte terwijl er niets speelt. Een nieuw project wordt opgeslagen als **Project 1**,
**Project 2** enzovoort. Om het een eigen naam te geven:

1. Druk op **SHIFT** + **Pad 16** om **Project** te openen.
2. Druk op **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS vraagt om een naam. De pads typen zoals telefoon-
toetsen: tik elke toets één keer per letter en Perfect'OS vindt het woord. Pad 1
en 3 stappen door de andere keuzes, pad 2 typt een spatie, pad 12 schakelt naar
cijfers en pad 16 wist. Draai de encoder om de cursor te verplaatsen.
Druk op **B3** (**SAVE**) of druk op de encoder om op te slaan. Druk op **B1** om te annuleren.

![Een project een naam geven](../images/screens/nameproject.png)

Projecten worden opgeslagen in `PerfectOS/Projects` op de kaart. Om een ander
project te openen, druk je op de Project-pagina op **B2** (**OPEN**).

## 9. Perfect'OS afsluiten

Druk kort op **POWER**. Het Exit-scherm opent:

- **B1** (**STAY**): terug naar Perfect'OS.
- **B2** (**POWER OFF**): sla het project op en zet de MPC uit.
- **B3** (**MPC APP**): sla het project op en ga terug naar de standaardapp tot
  de volgende keer dat de MPC wordt aangezet.
- **OTHER OS**: draai de encoder naar de rij onder de toetsen en druk erop. De
  MPC herstart op het bootmenu van de kaart, zoals SampleBoot, om een ander
  systeem te starten (zie [Ander OS](guide/basics.md#ander-os)).

![Het Exit-scherm](../images/screens/exitcard.png)

Als Perfect'OS weer start, opent het het project dat je open had.

## Volgende stappen

- [De basis](guide/basics.md): het scherm, je weg vinden, ingedrukt gehouden knoppen,
  het Menu, de lessen en ongedaan maken.
- [Spiekbrief](cheat-sheet.md): de knoppen en de basisgebaren op één
  afdrukbare pagina.
- [Overstappen van de standaard MPC Sample](guide/coming-from-the-stock-mpc-sample.md):
  wat gelijk is en wat anders.
- [Sequencing](guide/sequencing.md): clips, scenes, Roll, Step Edit en
  parameterlocks.
- [Song](guide/song.md): clips arrangeren en een mixdown of een MPC 3-
  project exporteren.
- [Keygroup-tracks](guide/instrument-and-midi-tracks.md#keygroup-tracks) en
  de auto sampler, die een plug-in of een extern instrument samplet.
- [Audiotracks](guide/audio-tracks.md): de ingang in een clip opnemen.
- [Akkoordenreeksen](guide/instrument-and-midi-tracks.md#akkoordenreeksen):
  houd **16 LEVELS** ingedrukt en druk op **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): de noten van een track
  strummen, herhalen of willekeurig maken, of ze in een andere toonladder spelen.
- [Looper](guide/looper.md): druk tegelijk op **LOOP** en **16 LEVELS** (in
  Full).
- [Effecten](guide/mixer-and-effects.md): effectketens, Knob FX en Pad FX.
- [Wat Perfect'OS toevoegt](guide/overview.md#wat-perfectos-toevoegt): wat
  Perfect'OS bovenop Melodee brengt.
