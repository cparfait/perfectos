# Plug-ins

Vorige: [Kits en sampling](kits-and-sampling.md) · [Inhoud](../GUIDE.md) · Volgende: [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md)

Perfect'OS host VST3-, LV2-, CLAP- en VST2-plug-ins, instrumenten en effecten.
CLAP- en 64-bit VST2-plug-ins kunnen ook [MIDI FX](#midi-fx-plug-ins) zijn.
Perfect'OS speelt ook [Schwung-modules](#schwung-modules), synths en effecten die
voor de Ableton Move zijn gemaakt.

## Wat er draait

Zet plug-ins in `PerfectOS/Plugins` op de kaart (de map `Plugins` in
de map `PerfectOS` op het hoogste niveau), in willekeurige submappen. Eerdere versies
lazen een map `Plugins` op het hoogste niveau van de kaart: verplaats de inhoud ervan naar
`PerfectOS/Plugins`. Projecten die met een eerdere versie zijn opgeslagen vinden hun
plug-ins daar.

De plug-inkiezer opent op `PerfectOS/Plugins` (de kop zegt
**PLUGINS**), en daarna op de map en rij waar je hem verliet. Instrumenten en effecten onthouden elk hun eigen map, en de
MIDI FX-lijst heeft zijn eigen lijst. Na een herstart begint de kiezer weer
bovenaan. Druk op
**B1** (**BACK**) om een map omhoog te gaan, tot bovenaan de kaart, om
een plug-in te laden die ergens anders op de kaart staat. Bovenaan de kaart
zegt de kop **CARD** en leest **B1** **CANCEL**.

Perfect'OS laadt plug-ins die voor de ARM-processor van de MPC zijn gebouwd:

- VST3-bundels met een build in `Contents/aarch64-linux/`.
- LV2-bundels (mappen `.lv2`) gebouwd voor 64-bit ARM Linux (aarch64).
- CLAP-plug-ins (bestanden `.clap`) gebouwd voor 64-bit ARM Linux (aarch64).
  Surge XT heeft zijn gegevensmap nodig: zet `SurgeXTData` (de map `resources/data`
  van de broncode van Surge XT, van dezelfde versie) naast
  `Surge XT.clap`. Zonder die map heeft Surge XT geen presets of wavetables.
- MPC-plug-inmappen, genoemd `Maker - VST - Name`: de map van een
  `-mpc-sdk.zip` (het plug-informaat van Akai, met een `plugin.json`), of een
  [Open MPC](https://open-mpc.github.io)-map (een VST2 `.so` met een
  `plugin-meta.xml`). Perfect'OS opent de 64-bit build als de map er een
  heeft, anders de 32-bit build. De gegevens van de plug-in (samples, skins, presets)
  worden van de kaart gelezen. Plug-ins die in `VST2 Plugins` bovenaan de
  kaart staan, waar MPC Sample 1.4 ze leest, laden ook: druk op **B1** (**BACK**)
  tot bovenaan de kaart en open `VST2 Plugins`.
- VST2 `.so`-bestanden voor 64-bit ARM (aarch64) of 32-bit ARM (armv7). 32-bit-
  plug-ins draaien in een apart bridge-proces. Crasht er een, dan stopt alleen de
  bridge.

De meeste commerciële plug-ins hebben geen Linux ARM-build. De kiezer toont plug-ins
die niet kunnen draaien gedimd, met de reden.

Perfect'OS heeft de bibliotheken die plug-ins vaak nodig hebben naast hun eigen
bestanden: libsndfile, libsamplerate en FFTW. Een plug-in die een andere
bibliotheek nodig heeft toont **MISSING LIBRARY** als hij opent.

De Melodee-synths zijn Open MPC-plug-ins:

| Plug-in | Geluid |
| --- | --- |
| **Melodee Poly** | Twee oscillators met sync en ruis, vierpolig ladderfilter, twee envelopes, LFO, poly mod, glide, unison, drift. Acht stemmen. |
| **Melodee PD** | Phase distortion met acht golfvormen, twee lijnen, DCW- en DCA-envelopes. Acht stemmen. |
| **Melodee Chip** | Chipstem met ring en sync, pulsbreedte-LFO, crush en een multimode-filter. Zes stemmen. |

Elk heeft fabriekspresets, padkracht en zijn eigen modulatiematrix. Ze zijn gratis
te downloaden: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) en
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). Download van elke release de
`-mpc-sample.zip` en kopieer hem naar `PerfectOS/Plugins`. De volgende keer dat de plug-in-
kiezer opent, pakt Perfect'OS hem uit, verwijdert de zip en toont de plug-inmap
(bijvoorbeeld `Ellic Studio - VST - Melodee Poly`). Een zip die niet kan worden
uitgepakt blijft staan, gedimd, met **Won't unzip** (of **Card full** als de
kaart er geen ruimte voor heeft). Zips in andere mappen op de
kaart blijven zoals ze zijn. Andere MPC-plug-inreleases installeer je op dezelfde
manier: kopieer hun `-mpc-sdk.zip` naar `PerfectOS/Plugins`.

Om een plug-in te installeren zonder de kaart te verplaatsen, verbind je de MPC met USB-C met een computer
en open je **http://perfectos.local** (of **http://192.168.155.1**) terwijl Perfect'OS draait. Sleep op
**Apparaat** de `-mpc-sample.zip` naar **Plug-ins** en druk op **Installeren**. Perfect'OS
pakt hem uit in `PerfectOS/Plugins` en de kop toont **Plug-in installed**.
Een geopende plug-inkiezer toont hem meteen.
Om er een te verwijderen, druk je op de verwijderknop op zijn rij onder **Geïnstalleerd**.
Dezelfde pagina werkt Perfect'OS bij: sleep de release-zip naar **Update**, druk op
**Verzenden** en druk dan op **INSTALL** op de MPC. De tabs **Eerste stappen** en
**Handleiding** bevatten deze handleiding.

Een nieuwe build van een plug-in die een track gebruikt, neemt vanzelf over. Kopieer hem over het
oude bestand op de kaart (vanaf deze pagina, via toegang tot de kaart, of op een andere manier)
en een moment nadat het kopiëren eindigt opent Perfect'OS hem opnieuw, met het geluid dat hij
had. De kop toont de naam van de plug-in en **RELOADED**. Die track is
stil terwijl de plug-in opent. Perfect'OS kijkt alleen naar het eigen bestand van de plug-in
(de bibliotheek van een bundel), niet naar de mappen ernaast: kies na het wijzigen daarvan
de plug-in opnieuw met **SAMPLE SELECT**.

### Meer plug-ins halen

Perfect'OS downloadt plug-ins van de lijst van Ellic Studio: de Melodee-synths,
MPC Plaits, Neural Amp Modeler en de effecten van GreasyCratez met hun panelen.
De lijst is ondertekend, en Perfect'OS controleert de handtekening en elke
download voordat het iets installeert.

Er is een kaart in de MPC nodig en internet, via de computer (zie
[Deel het internet van je computer](#deel-het-internet-van-je-computer)), via
[een USB-ethernetadapter](projects-and-files.md#een-usb-ethernetadapter) of via
[een iPhone](projects-and-files.md#het-internet-van-een-iphone).

**Op de MPC** open je de plug-inkiezer voor een instrument- of effectslot. De
hoofdlijst eindigt met **Get more**. Druk er de encoder op: de MPC toont de
plug-ins voor dat slot. De effecten van GreasyCratez staan in de map
**GreasyCratez**.

![Get more, with a download in progress](../../images/screens/getmore.png)

- Draai aan de encoder om door de lijst te gaan. Druk erop om over de plug-in te
  lezen; druk nog eens om terug te gaan.
- **B3** (**INSTALL**) installeert de plug-in terwijl de song speelt. De rij toont
  hoe ver hij is.
- Is de plug-in geïnstalleerd, dan zegt **B3** **LOAD**: hij laadt de plug-in in
  het slot waarvoor je de kiezer opende.
- **B3** zegt **UPDATE** als er een andere versie is. Bestanden die je aan de map
  van de plug-in hebt toegevoegd, blijven.
- **B2** (**REMOVE**) verwijdert de plug-in van de kaart, na je bevestiging. De
  vraag zegt of toegevoegde bestanden blijven of ook weggaan. Bij een plug-in die
  je zelf op de kaart hebt gekopieerd, gaan ze mee. Zegt de vraag dat ze blijven
  en verandert de kaart voordat je bevestigt, zodat ze zouden weggaan, dan wordt
  er niets verwijderd: de MPC zegt **Card changed** of **Not removed**. Druk
  nogmaals op **B2**.
- **B1** (**BACK**) gaat terug.

**In de browser** open je **http://perfectos.local** en klik je op **Meer plug-ins** (Get more),
dan op **Ellic Studio**. Zoek, of klik op **Instruments**, **Effects**,
**GreasyCratez**, **Installed** of **Updates** om de lijst te beperken.
**Install**, **Update** en **Remove** doen hetzelfde als op de MPC, en **Update
all** installeert de updates, behalve voor plug-ins die je zelf op de kaart hebt
gekopieerd: klik bij elk daarvan op **Update**. Laad de plug-in op de MPC, vanuit
de plug-inkiezer.

Zegt een rij **Its panel is missing**, dan werkt het effect zonder eigen scherm.
Klik op **Install again** om het paneel te downloaden; op de MPC druk je de
encoder op de plug-in en dan op **B3** (**INSTALL AGAIN**).

**Een update van een plug-in in gebruik.** Even na de update opent Perfect'OS de
plug-in opnieuw, met zijn instellingen, en de kop toont zijn naam en
**RELOADED**. Terwijl hij opent, is een track die hem speelt stil, en een effect
laat het geluid onveranderd door.

**Een verwijderde plug-in in gebruik.** Het open project blijft de plug-in spelen
tot die opnieuw moet openen, bijvoorbeeld als je het project opnieuw laadt. Dan
blijft zijn slot staan en toont het **NOT INSTALLED**: een instrument is stil, een
effect laat het geluid onveranderd door. Het project bewaart de instellingen van
de plug-in. Installeer de plug-in opnieuw en laad het project opnieuw om hem terug
te krijgen.

Zonder internet is de lijst die de MPC het laatst heeft gelezen, en die zegt hoe
oud hij is.

## Plug-in-instrumenten

1. Kies een lege track met **PAD BANK** + pad. Stage toont de
   tracktypes. Een nieuw project opent op track 1 met de tracktypes.
2. Draai de encoder naar **Plugin** en druk erop. De plug-inkiezer opent.
3. Draai de encoder naar een plug-in en druk om hem te laden.

![De plug-inkiezer](../../images/screens/plugins.png)

De kiezer geeft elke plug-in een label met zijn formaat (VST3, LV2, CLAP, VST2, ARMV7,
SCHWUNG) en toont
een keyboard voor instrumenten of schuiven voor effecten. Een vinkje markeert de geladen
plug-in. Een bundel met veel plug-ins verschijnt als één rij met een aantal; druk om hem
te openen. **K1** springt door de lijst.

**ERASE** verwijdert de plug-in of de map onder de cursor van de kaart.
Perfect'OS vraagt eerst (**B3 DELETE**, **B1 CANCEL**) en ongedaan maken brengt hem niet
terug. Een plug-in die het geopende project gebruikt wordt niet verwijderd. Om een plug-in
met zijn gegevens te verwijderen (Surge XT met zijn patches), verwijder je zijn map. In de MIDI FX-
lijst haalt **ERASE** op een rij met een speld de plug-in alleen van de lijst (zie
[MIDI FX-plug-ins](#midi-fx-plug-ins)).

**Stopped Perfect'OS** op een rij: Perfect'OS stopte terwijl de kiezer naar die
plug-in keek. De kiezer opent hem niet zelf opnieuw. Indrukken laadt hem nog steeds. Opent
hij, dan toont de rij zich zoals eerst.

![Een bundel plug-ins, geopend](../../images/screens/pluginsbundle.png)

Om de plug-in van een track te wijzigen, druk je op de track op **SAMPLE SELECT**.

Op de pagina **PRESETS** van Stage zijn **K1**–**K3** op elke plug-in **FILTER**, **ECHO** en
**SPACE** (zie
[Stage op een plug-in-track](instrument-and-midi-tracks.md#stage-op-een-plug-in-track)).

**EDIT**: zodra je een plug-in kiest, opent Stage op **EDIT**, de laatste pagina
onder **B1**. Een plug-in die een eigen scherm tekent toont het op **PANEL**, de
eerste pagina onder **B1**, en Stage gaat daar naartoe zodra de plug-in open is
(zie [Het eigen scherm van een plug-in](#het-eigen-scherm-van-een-plug-in)).

![EDIT: de parameters van een plug-in](../../images/screens/pluginedit.png)

- De pagina toont de parameters van de plug-in in rijen van drie, elk boven zijn
  draaiknop: **K1**, **K2**, **K3**. De rij die de draaiknoppen bedienen is verhoogd, in hun
  kleuren. Een draaiknop die de waarde van zijn parameter nog niet heeft bereikt, toont zwak,
  met een witte stip waar de draaiknop staat.
- De parameters van de plug-in komen in pagina's, linksboven genoemd; de stippen
  rechts tonen welke pagina open is. De pagina's zijn die van de plug-in zelf (de
  skin-tabs van een Open MPC-plug-in, de pagina's van een CLAP-plug-in), dan zijn groepen van
  parameters.
- Draai de encoder om naar de volgende rij van drie te gaan. Druk op **−** / **+** om
  naar de pagina ervoor of erna te gaan.
- Een pagina met een envelope (attack, decay, sustain, release) of een filter
  (cutoff en resonance) tekent die boven de rij.
- Een paginabestand stelt de pagina's met de hand samen: welke parameters, hun volgorde, kortere
  namen en een afbeelding. Zet het in `PerfectOS/Plugin Pages/` op de kaart; sommige
  plug-ins brengen er zelf een mee, en Perfect'OS heeft er een voor Neural Amp Modeler. De
  formaat staat in [Plug-in page files](../../PLUGIN_PAGES.md).
- Een paginabestand kan een skin meebrengen: de eigen illustratie van de maker voor de pagina, met zijn
  draaiknoppen en schuiven die met de waarden meedraaien. Bij de bedieningen die **K1**–**K3**
  draaien toont een witte stip waar een draaiknop staat tot hij de waarde bereikt.
  Settings > SCREEN > **Plug-in screens** zet skins en de eigen schermen van plug-ins
  uit voor elke plug-in.
- **SHIFT** + encoder zet de laatst gedraaide parameter één van zijn eigen
  waarden verder.
- **ERASE** + een draaiknop zet zijn parameter terug op de standaardwaarde van de plug-in.
- Houd **SHIFT** ingedrukt op **PRESETS**, **PANEL** of **EDIT** voor de eigen
  toetsen van de plug-in. **SHIFT** + **B1** (**PLUG-INS**) opent de kiezer, zoals **SAMPLE
  SELECT** dat doet. **SHIFT** + **B2** (**PRESETS**) opent de presets van de plug-in,
  als hij er heeft. Een andere plug-in in de kiezer kiezen vervangt
  die in gebruik meteen, op een track of een effectslot. **SHIFT** + **−**
  (ongedaan maken) brengt de oude terug met zijn instellingen.
- Elke plug-in hoort Play en Stop van Perfect'OS, het tempo en de plek in
  de song, dus zijn eigen sequencer speelt alleen terwijl Perfect'OS speelt.
  **SHIFT** + **B3** (**TRANSPORT**) bepaalt of de plug-in Play en
  Stop hoort. Het lichtje staat standaard aan. Zet het uit voor een plug-in met een eigen sequencer
  of arpeggiator, zodat alleen de noten van de track hem laten spelen. Hij volgt nog steeds
  het tempo.

**Presets**: draai de encoder naar een preset en druk om te laden. De pagina
blijft open, zodat je elke preset om de beurt kunt spelen. **K1**–**K3** stellen nog steeds
de drie parameters in die op **EDIT** staan. **B1** gaat terug. Druk op de encoder op de pagina
**PRESETS** van Stage, of druk op **SHIFT** + **B2**, om dezelfde lijst te openen.
Elke preset laden is één stap om ongedaan te maken: **SHIFT** + **−** (ongedaan maken) brengt het
geluid daarvoor terug, met de wijzigingen die met de hand zijn gemaakt, nadat de plug-in opnieuw opent.

![Plug-in-presets](../../images/screens/pluginpresets.png)

Een plug-in die zijn presets in mappen bewaart (de meeste CLAP-plug-ins) toont eerst de
mappen, elk met het aantal presets erin. Druk om een
map te openen; **B1** gaat er weer uit. Een vinkje markeert de geladen preset en de
map waarin hij zit. De lijst opent in de map van de laatst gekozen preset.

![Presets in mappen](../../images/screens/pluginpresetfolders.png)

LV2-plug-ins tonen hun presets ook. De eigen presetbestanden van een MPC-plug-inmap
(de `.xpl`-bestanden in zijn map `Presets`) staan na de programma's van de plug-in,
in een map **Presets**, of bovenaan als de plug-in geen eigen
programma's heeft. Een presetbestand met dezelfde naam als een van de
programma's van de plug-in wordt niet twee keer getoond. De presets van een CLAP-plug-in, en de presetbestanden van een
MPC-plug-in, verschijnen een moment
nadat hij laadt; tot dan zegt de pagina **LOOKING**. De eerste keer
leest Perfect'OS elk presetbestand, wat even duurt voor een plug-in met
duizenden. Het bewaart wat het las in `PerfectOS/Plugin Data/.cache`, zodat het later
alleen nieuwe of gewijzigde bestanden leest.

Het project slaat de status van elke plug-in op, dus presets en wijzigingen komen terug als
je het project laadt.

## Drumcomputer-plug-ins

Een drumcomputer-plug-in die zijn stemmen een naam geeft (bijvoorbeeld Open MPC-drum-
computers) zet de pads van zijn track op **Drums**: pad 1 van bank A speelt noot 36,
de drumrack-indeling van de MPC en de meeste DAW's. Elke pad toont de stem die hij
speelt. Zet voor elke andere drum-plug-in **K3** op Drums op **Keys**.

![Keys met de Drums-indeling](../../images/screens/keysdrums.png)

## Plug-in-effecten

Open op een effectketen (zie [Effectketens](mixer-and-effects.md#effectketens)) de effect-
kiezer en kies de laatste familie, **Plug-ins**. Ketens van tracks, submixen, bussen, ingang, master en
loops nemen plug-ins aan.

![Een plug-in-effect op de keten van een track](../../images/screens/rackplugin.png)

Druk met de encoder op het slot van een plug-in-effect om zijn blad te openen.
**PRESETS** opent zijn presets, als hij er heeft. **TRANSPORT** werkt als
**SHIFT** + **B3** op Stage van een plug-in-track. De eigen keten van een kitpad en Knob FX nemen geen
plug-ins aan.

Een plug-in-effect dat een eigen scherm tekent, tekent dat in plaats daarvan onder de slots (zie
[Het eigen scherm van een plug-in](#het-eigen-scherm-van-een-plug-in)).

Een loop, een echo of een reverb in een plug-in-effect klinkt na als de song
stopt. Druk nog eens op **STOP** om het te beëindigen.

![Het blad van een plug-in-effect](../../images/screens/rackpluginsheet.png)

### Sidechain

Een plug-in-effect met een sidechain-ingang kan daar een andere track of een bus
horen, bijvoorbeeld een dynamische EQ op track 3 die de kick op track 1 volgt.

1. Open de parameters van het plug-in-effect.
2. Draai het wiel voorbij de laatste rij naar de pagina **SIDECHAIN**.
3. Draai **K1**, **KEY**: **Off**, een track 1-16 of een bus A-D.

De key wordt gehoord zoals bij een Compressor met key: een track zoals hij zijn
keten en niveau verlaat, een bus na zijn keten. Staat **KEY** op **Off**, dan is
de sidechain-ingang stil.

| Formaat | Sidechain-ingang |
| --- | --- |
| CLAP | Zijn tweede audio-ingang |
| VST2-effect met vier ingangen, ook 32-bit | Ingangen 3 en 4 |
| VST3, LV2 | Nog geen |

## MIDI FX-plug-ins

Een plug-in kan een van de [MIDI FX](instrument-and-midi-tracks.md#midi-fx) van een track zijn.
Hij krijgt de noten van de track en stuurt de noten door die moeten spelen. Hij kan ze veranderen,
er noten aan toevoegen of eigen noten spelen.

1. Druk op Stage van een kit of een plug-in-, keygroup- of MIDI-track op **B2** tot
   **MIDI FX** verschijnt.
2. Druk met de encoder op de **+**.
3. Draai de encoder naar **Plug-ins** en druk. De MIDI FX-lijst opent.
4. Draai de encoder naar een plug-in en druk om hem te laden. **B1** (**CANCEL**)
   sluit de lijst.

![De MIDI FX-lijst](../../images/screens/pluginsmidifx.png)

De lijst bevat de plug-ins in `PerfectOS/Plugins` die zeggen dat ze MIDI FX zijn. De
eerste keer opent Perfect'OS de plug-ins van de kaart om ze te vinden, wat ongeveer
5 seconden duurt. De rijen komen binnen terwijl ze worden gevonden. Later opent het alleen nieuwe en
gewijzigde plug-ins.

**ALL PLUG-INS**, de laatste rij, opent de map `Plugins`, voor een MIDI FX die
niet in de lijst staat. Een die je daar kiest wordt aan de lijst toegevoegd, met een speld.
**ERASE** op een rij met een speld haalt de plug-in van de lijst. Het bestand blijft op
de kaart. **ERASE** op een rij zonder speld verwijdert de plug-in van de kaart
en vraagt eerst. Een plug-in die het project gebruikt wordt niet verwijderd, en een van
meerdere in een bundel ook niet.

CLAP- en 64-bit VST2-plug-ins werken als MIDI FX. VST3-, LV2- en 32-bit VST2-
plug-ins nog niet. **ALL PLUG-INS** toont ze gedimd.

![Het eigen scherm van een MIDI FX-plug-in onder de slots](../../images/screens/stagemidifxplugin.png)

Een plug-in die een eigen scherm tekent, tekent dat onder de slots. Elke andere toont
zijn parameters, drie tegelijk. Draai de encoder voor de volgende drie.

| Bediening | Actie |
| --- | --- |
| **K1**–**K3** | De drie parameters op het scherm |
| **SHIFT** + **K1**–**K3** | De tweede waarden van de plug-in, als zijn scherm er heeft; anders dezelfde drie |
| Encoder indrukken | De volledige pagina van de plug-in. Druk op **B2** om te sluiten. |
| **SHIFT** + encoder indrukken | Het blad: **CHANGE**, **PRESETS** (als de plug-in er heeft), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** tikken | Plug-in uit of aan |
| **ERASE** tikken | De plug-in uit de keten verwijderen |

Op zijn volledige pagina horen de encoder, zijn indrukken en **−** / **+** bij de
plug-in. Op de volledige pagina van een Schwung-module is ook **SHIFT** + encoder
indrukken van de module: open het blad vanaf de MIDI FX-pagina. Een pagina kan ook
tikken op **MUTE** en **ERASE** aannemen en de pads laten oplichten (de pads van
een kit behouden hun eigen lichten). De pads spelen nog steeds de track. Een
plug-in zonder eigen scherm toont daar zijn parameterpagina's, en indrukken sluit
de pagina.

**TRANSPORT** bepaalt of de plug-in Play en Stop hoort, zoals **SHIFT** +
**B3** dat doet op een plug-in-track.

- Een plug-in kan eigen noten spelen, ook terwijl Perfect'OS gestopt is.
  Stop beëindigt de noten die klinken; een plug-in die Stop niet volgt kan er daarna
  nieuwe starten. **BYPASS**, **REMOVE** of de track muten laat ze
  zwijgen.
- Op een kit speelt een plug-in de pads (zie
  [MIDI FX op kits](instrument-and-midi-tracks.md#midi-fx-op-kits)).
- Op een MIDI-track met een − **DELAY** kunnen de eigen noten van een plug-in minder
  vroeg uitgaan dan die van de clip.
- Een plug-in die geen noten stuurt laat de track zwijgen. Een instrument of een audio-
  effect dat uit **ALL PLUG-INS** is gekozen doet dit.
- Een plug-in die niet op de kaart staat, of niet opent, laat de noten ongewijzigd door.
  Het project bewaart zijn instellingen.
- Een MIDI FX-plug-in draait op de samplefrequentie van Perfect'OS. Een MPC-plug-in die
  zijn eigen tijd op 44,1 kHz telt, loopt te snel op 48 of 96 kHz. Zet Settings >
  AUDIO > **Sample rate** op 44.1 kHz.

Plug-inmakers: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
in de Sample Plugin SDK heeft drie voorbeelden: Octaver, Pulse en Drum Euclid,
die een kit speelt.

## De plug-ins die bij Perfect'OS horen

Als Perfect'OS voor het eerst met een kaart start, zet het deze gratis
plug-ins in `PerfectOS/Plugins`. Er valt niets te downloaden.

| Plug-in | Waarvoor |
| --- | --- |
| **SLIP** (instrument) | Een sample scratchen met de fader. |
| **Orbit** (instrument) | Eén pad speelt een heel akkoord: 100 stijlen, arpeggio's, strums. Geen samples nodig. |
| **Melodee Poly** (instrument) | Synth in analoge stijl voor bassen en pads, met presets. |
| **Melodee PD** (instrument) | Phase distortion-synth: bassen, elektrische piano, strijkers. |
| **Melodee Chip** (instrument) | Geluiden van spelcomputers. |
| **hdslave MoonBass** (instrument) | Bassynth. |
| **hdslave TB-MPC-3-P-0** (instrument) | Acid-baslijn die zichzelf schrijft, in de map `hdslave TB-303`. |
| **Rhythm Slicer** (effect) | Snijdt een aangehouden geluid of een loop in een ritme: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (effect) | Looper met maximaal acht lagen, ongedaan maken en tape-veroudering. |
| **Neural Amp Modeler** (effect) | Captures van gitaarversterkers (zie [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (effecten) | Saturator, channel strip, buscompressor en meer (zie [HS Effects](#hs-effects)). |

- Een plug-inmap die je verwijdert komt niet terug, en een die je er al had gezet
  wordt niet vervangen. Een update van Perfect'OS brengt nieuwere versies.
- De eigen licentie en handleiding van elke plug-in staan in zijn map. Het is het werk van
  hun makers: Perfect'OS is niet door hen gemaakt of onderschreven.

Scratchen met **SLIP**:

1. Laad **SLIP** op een plug-in-track. Hij is eerst leeg.
2. Speel een pad, druk op de encoder, kies een WAV-bestand en druk nogmaals om het op
   die pad te laden.
   In de browser speelt elke WAV zodra je erop stilstaat.
3. Druk op **SHIFT** + pad 9 en draai de encoder naar **Mod Wheel**: de fader houdt
   het vast (**B2** zou het loslaten). Staat de fader uit, dan zet **B3** hem aan.
   **SHIFT** + pad 9 sluit de pagina.
4. Houd de pad ingedrukt en beweeg de fader.

Perfect'OS zet ook **GeneralUser GS** in `PerfectOS/Samples/Instruments`, een
SoundFont van S. Christian Collins met de 128 General MIDI-instrumenten en
drumkits. Open hem in de browser als een map en laad een preset op een keygroup-
track.

## HS Effects

**HS Effects** zijn de studio-effecten van
HenrySkillz D.S.B (Drums. Sample. Bass.), van Henry Skillz, onder de MIT
License. Ze omvatten HS Saturator, HS Channel Strip, HS Bus Compressor,
HS Pump, HS Heat, HS Para EQ, HS Crush, HS Bass Focus en HS Tube Strip.

Als Perfect'OS start, kopieert het `HS Effects.clap` naar `PerfectOS/Plugins`
op de kaart, als hij er nog niet staat of als de kopie daar niet even
groot is (een oudere). Je vindt de effecten bij de andere plug-in-effecten: op een effectketen
in de familie **Plug-ins** van de effectkiezer.

Perfect'OS is niet door Henry Skillz gemaakt of onderschreven. Zie `THIRD_PARTY.md`
in de broncode voor waar HS Effects vandaan komt.

## Het eigen scherm van een plug-in

Sommige plug-ins tekenen een eigen pagina op de MPC Sample. Perfect'OS houdt **B1**–**B3**
en tekent niets over de draaiknoppen van de plug-in: de plug-in toont waar een draaiknop staat
tot hij zijn waarde bereikt. **K1**–**K3** draaien de drie parameters die hij noemt.
Met Knob FX aan blijven **K1**–**K3** op zijn volledige pagina van de plug-in en zijn
ze weer van Knob FX zodra je de pagina verlaat.

- **Op een plug-in-track**: op Stage gaat **B1** naar **PANEL** (zijn pagina),
  **PRESETS**, **EDIT** (de pagina's van Perfect'OS met zijn parameters). **PANEL** komt
  eerst: de track opent op de eigen pagina van de plug-in, presets en al, als
  je de plug-in kiest en als je terugkomt op de track. Op zijn pagina horen de
  encoder, zijn indrukken en **−** / **+** bij de plug-in. Een pagina met een eigen lijst
  (een effectketen in de plug-in) kan ook tikken op **MUTE** en
  **ERASE** aannemen: **MUTE** zet het verlichte item uit of aan, **ERASE**
  verwijdert het, en **ERASE** licht op zolang het kan. Samen met pads ingedrukt gehouden muet **MUTE**
  nog steeds tracks. Een plug-in kan de pads ook zelf laten oplichten, bijvoorbeeld
  om te tonen welke pads een sample bevatten; de eigen padfuncties van Perfect'OS (**MUTE** ingedrukt,
  Pad FX, de **SHIFT**-pads) lichten nog zoals gewoonlijk op.

![PANEL: de eigen pagina van een plug-in](../../images/screens/stagepluginpanel.png)

- **Als effect**: op een keten tekent de plug-in alles onder de slots,
  zonder kaarten. Indrukken opent zijn volledige pagina; **B3** of **SHIFT** + indrukken gaat
  terug (op de pagina van een Schwung-module alleen **B3**). **SHIFT** + **B3** (**OPTIONS**) opent het blad van het slot, zoals op elk
  effect van een track, submix, bus, loop of de master.

![De eigen strip van een plug-in-effect](../../images/screens/rackpluginscreen.png)

![Indrukken: zijn volledige pagina](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** uit: de eigen pagina's van Perfect'OS voor elke
  plug-in.

De pagina van een Schwung-module (zijn menu's, lijsten en tot acht draaiknoppen)
werkt met de bediening van de MPC zelf, op **PANEL**, op de volledige pagina van
een effect en op die van een MIDI FX:

| Bediening | Actie |
| --- | --- |
| Encoder | De volgende pagina; in een menu of lijst de volgende rij |
| Encoder indrukken | Opent wat eronder zit: een menu, een lijst, de secties van de pagina |
| **B1** | **BACK** zolang een menu, een lijst of de secties open zijn: één niveau omhoog. Bovenaan houdt **B1** zijn eigen taak. |
| **K1**–**K3** | Drie van de draaiknoppen van de pagina. De kaarten onder de pagina noemen ze; de stippen tonen welke drie: 1–3, 4–6, 7–8. Een pot pikt een waarde op voor hij die draait. In een lijst scrolt een pot. Op een bestand opent een pot de bestanden van zijn map, en het bestand waarop hij staat laadt een seconde nadat de pot stilstaat. |
| **−** / **+** | De drie ervoor of erna, op een pagina of op een getekende pagina die door het indrukken is geopend; voorbij de laatste de volgende pagina (voorbij de eerste de vorige). In een menu of lijst een rij. |
| **SHIFT** + encoder, indrukken, **K1**–**K3** | De eigen **SHIFT**-taken van de module |

Vraagt de pagina om een naam, een zoekopdracht of een presetnaam, dan opent het
naamscherm van Perfect'OS: **OK** geeft de naam aan de pagina, **CANCEL** laat
hem zoals hij was. Een tekst die het naamscherm niet helemaal kan bevatten (een
letter met accent, of meer dan 31 tekens) opent in plaats daarvan het eigen
toetsenbord van de module, zodat er nooit iets wordt afgekapt. Opslaan in My
Presets gebruikt nog steeds het eigen toetsenbord van de module: de encoder kiest
een letter, indrukken typt hem, **B1** annuleert.

Plug-inmakers: [Plug-in screens](../../PLUGIN_SCREENS.md).

### Een scherm dat los van de plug-in is geïnstalleerd

Een companion-scherm geeft een VST2-plug-in een eigen pagina zonder de
plug-in te veranderen. Installeer de zip van het scherm zoals die van een plug-in: op **Plug-ins** op
**http://perfectos.local**, of gekopieerd naar `PerfectOS/Plugins/`. Perfect'OS zet de
map van het scherm in `PerfectOS/Plugin Screens/` op de kaart. Een zip met zowel de
plug-in als zijn scherm installeert beide. Je kunt de mappen ook zelf daarheen
kopiëren.

- Het verschijnt op **PANEL** zoals het eigen scherm van een plug-in, als de plug-in er
  zelf geen heeft.
- Perfect'OS controleert of het scherm voor die plug-in is en of elke
  parameter die het gebruikt waar het die verwacht. Is dat bij een niet zo, dan toont Perfect'OS zijn
  eigen pagina's en zegt waarom in `PerfectOS/Plugin Screens/problems.txt`.
- Een scherm dat niet meer werkt wordt gesloten: de pagina's van Perfect'OS komen terug met een
  melding, en de plug-in speelt door.
- Verwijder de map van het scherm om terug te gaan naar de pagina's van Perfect'OS. Projecten hebben het scherm
  nooit nodig.

Schermmakers: [Companion screens](../../PLUGIN_COMPANIONS.md).

## Schwung-modules

[Schwung](https://github.com/charlesvestal/schwung) is een modulesysteem voor de
Ableton Move. Zijn synths, audio-effecten en MIDI-effecten spelen in Perfect'OS.
Installeer ze op de MPC zelf, via **Get more** in de plug-inkiezer, of op het
tabblad **Get more** van de webpagina, en kies ze dan zoals een plug-in.

### Een module installeren

1. Verbind de MPC met USB-C met je computer en deel het internet van de computer
   met de MPC (zie
   [Deel het internet van je computer](#deel-het-internet-van-je-computer)).
2. Open **http://perfectos.local** en klik op **Meer plug-ins** (Get more), dan op **Schwung**.
   Het tabblad toont de catalogus van Schwung.
3. Zoek, of klik op **Synths**, **Audio FX**, **MIDI FX**, **Installed** of
   **Updates** om de lijst te beperken.
4. Klik op **Install**. De modules die hij nodig heeft, worden eerst
   geïnstalleerd.

De MPC installeert één module tegelijk, op de kaart, en het tabblad toont hoe ver
hij is. Je kunt de pagina intussen sluiten en doorspelen: modules installeren,
bijwerken en verwijderen stopt de song niet. Modules worden alleen geïnstalleerd
zolang de kaart in de MPC zit, niet terwijl SD card access hem aan de computer
uitleent.

- **Update** installeert de nieuwere versie van een module, **Update all** elke.
  Bestanden die je aan de map van een module hebt toegevoegd, blijven.
- **Remove** wist de map van een module van de kaart, ook je toegevoegde
  bestanden, na je bevestiging. Een module die een andere geïnstalleerde module
  nodig heeft, blijft: verwijder die eerst. Een open project met de module blijft
  hem spelen tot je het project sluit. Weer geopend houdt het project het slot van
  de module, stil, met **NOT INSTALLED**: installeer de module opnieuw en open het
  project opnieuw om hem met zijn instellingen terug te krijgen.
- **Check again** leest de catalogus opnieuw. Zonder internet toont het tabblad de
  catalogus zoals de MPC hem het laatst las, en hoe oud hij is.

Modules hebben internet nodig om gevonden en geïnstalleerd te worden, niet om te
spelen. Een module die zelf internet gebruikt, zoals Radio Garden, heeft het
internet van de computer nodig terwijl hij speelt.

**Install from a file**, onder de lijst, neemt het archief van een module
(`.tar.gz` of `.tgz`) dat je op de computer hebt gedownload: sleep het op de
pagina of klik om het te kiezen. De MPC heeft daarvoor geen internet nodig. De
modules die hij nodig heeft komen niet mee: installeer die ook.

### Vanaf de MPC installeren

De map **Schwung** van de plug-inkiezer eindigt met **Get more**, ook voordat er
een module is geïnstalleerd. Druk er de encoder op: de MPC toont de modules van
Schwung voor het slot waarvoor je de kiezer opende. Het instrument van een track
toont synths, een effectslot audio-effecten, een MIDI FX-slot MIDI-effecten. Al
geïnstalleerde modules staan ook in de lijst, en aan het eind die welke in dat
slot niet kunnen draaien, zoals die alleen op de Move draaien.

- Draai aan de encoder om door de lijst te gaan. Druk erop om over de module te
  lezen: wat hij doet, wie hem maakte, zijn versie en wat hij nodig heeft (eigen
  bestanden van jou, een eigen Python en zijn grootte, een andere module die hij
  eerst installeert). Draai aan de encoder om meer te lezen; druk nog eens om
  terug te gaan.
- **B3** (**INSTALL**) installeert de module. De rij toont hoe ver hij is
  (**Downloading 1.3 of 3.4 MB**, dan **Installing**). De song speelt door.
  Installeer intussen andere: ze wachten op hun beurt (**Queued**). Je kunt ook de
  lijst verlaten; de kop zegt **Installing** tot het klaar is.
- Is een module geïnstalleerd, dan zegt dezelfde toets **LOAD**: hij laadt de
  module in het slot waarvoor je de kiezer opende. Niets laadt vanzelf.
- **B3** zegt **UPDATE** bij een module met een nieuwere versie.
- **B2** (**REMOVE**) verwijdert een geïnstalleerde module van de kaart, na je
  bevestiging. Een module die een andere geïnstalleerde module nodig heeft,
  blijft: de MPC zegt welke, en je verwijdert die eerst. Een project dat de module
  speelt, gaat door zoals na het verwijderen op de webpagina.
- **B1** (**BACK**) gaat terug naar de kiezer.

Een module die alleen op de Move draait, of niet op de MPC, is grijs en zegt bij
openen waarom. Hij heeft geen installeertoets.

Zonder internet is de lijst de catalogus zoals de MPC hem het laatst las, en die
zegt hoe oud hij is. **INSTALL** zegt dan hoe de MPC online gaat: met de
USB-kabel erin en je computer die zijn internet deelt (hieronder). **TRY AGAIN**
vraagt opnieuw. Is er nog geen catalogus gelezen, dan toont de lijst dezelfde
stappen.

Zonder kaart zegt **Get more** **Needs a card**: modules staan op de kaart.

### Deel het internet van je computer

De MPC heeft geen wifi: hij gaat online via de computer waarmee hij met USB-C is
verbonden. Zet delen één keer aan. Het tabblad **Get more** toont deze stappen als
de MPC geen internet heeft.

Deel alleen met het USB-netwerk van de MPC: niet ook met wifi, en niet als brug.
Elk apparaat in het netwerk waarmee je deelt, zou de MPC kunnen bereiken.

**macOS**

1. Open **System Settings**, dan **General**, dan **Sharing**.
2. Klik op de **i** naast **Internet Sharing**.
3. Kies onder **Share your connection from** hoe je Mac online is, zoals Wi-Fi.
4. Zet onder **To devices using** alleen het USB-netwerk aan dat verscheen toen je
   de MPC aansloot.
5. Klik op **Done** en zet dan **Internet Sharing** aan.

**Windows**

1. Druk op Windows+R, typ `ncpa.cpl` en druk op Enter.
2. Klik met rechts op de verbinding waarmee je computer online is, zoals wifi, en
   kies **Properties**.
3. Vink op het tabblad **Sharing** **Allow other network users to connect through
   this computer's Internet connection** aan. Gebruik **Bridge Connections**
   niet.
4. Vraagt het om een **Home networking connection**, kies dan het USB-netwerk dat
   verscheen toen je de MPC aansloot. Klik op **OK**.

**Linux**

1. Open je netwerkinstellingen en zoek de bekabelde verbinding die verscheen toen
   je de MPC aansloot (`nm-connection-editor` toont haar op de meeste desktops).
2. Zet in haar **IPv4**-instellingen de methode op **Shared to other computers**
   en sla op.
3. Zet die verbinding uit en weer aan, of trek de kabel los en steek hem er weer
   in.

De MPC vindt het internet binnen ongeveer een minuut. **Try again** op het
tabblad vraagt het meteen.

- Het adres van je computer op de kabel verandert als delen start of stopt.
  **http://perfectos.local** opent in beide gevallen, tot ongeveer een minuut na
  de wijziging. Terwijl een Mac deelt, opent **http://192.168.155.1** niet.
- Een Mac kan zonder adres op de kabel achterblijven als je delen uitzet.
  Perfect'OS zet dan het USB-netwerk van de MPC één keer uit en weer aan, binnen
  ongeveer een halve minuut, zoals het lostrekken van de kabel zou doen. Opent
  perfectos.local nog steeds niet, zie
  [Problemen oplossen](exit-and-troubleshooting.md#problemen-oplossen).
- Terwijl je computer deelt, antwoordt de webpagina alleen die computer. Bestanden
  delen, en Screen Mirror over het netwerk zolang het aan staat, antwoorden elk
  apparaat in het netwerk waarmee je computer deelt. Een apparaat dat de adressen
  van je computer nadoet, zou de pagina toch kunnen bereiken.

### Een module spelen

Geïnstalleerde modules staan in de map **Schwung** van de plug-inkiezer, bovenaan
**PLUGINS**: **Synths**, **Audio FX** en **MIDI FX**, elk zolang er een van die
soort is geïnstalleerd. Hun rijen zeggen **SCHWUNG**.

- Een synth is het instrument van een track: kies hem zoals elk
  [plug-in-instrument](#plug-in-instrumenten).
- Een audio-effect gaat in een effectketen: open in de effectkiezer **Plug-ins**,
  dan **Schwung** (zie [Plug-in-effecten](#plug-in-effecten)).
- Een MIDI-effect gaat in de MIDI FX van een track: de MIDI FX-lijst heeft elk
  geïnstalleerd effect (zie [MIDI FX-plug-ins](#midi-fx-plug-ins)). In de
  plug-inkiezer is het gedimd, met **MIDI FX only**.

Modules tekenen hun eigen pagina's, bediend met de bediening van de MPC (zie
[Het eigen scherm van een plug-in](#het-eigen-scherm-van-een-plug-in)). Het project
bewaart de instellingen van elke module. Zoals bij elke plug-in vallen de
draaiknoppen van een module niet onder ongedaan maken en motion. Synths en
audio-effecten draaien op 44.1 kHz: op 48 of 96 kHz converteert Perfect'OS ze,
zoals bij Open MPC-plug-ins. MIDI-effecten draaien op de eigen snelheid van
Perfect'OS.

Een module die naar de ingang luistert, zoals Belt-In of Smack-In, hoort de bron
die je op Record koos (**Mic**, **Rear** of **USB**, links of rechts) met de daar
ingestelde gain (zie [Kits en sampling](kits-and-sampling.md)). Dat doet hij
alleen zolang Settings > AUDIO > **Sample rate** 44.1 kHz is: op 48 of 96 kHz
hoort hij stilte. Met **Resample** of een track als bron hoort hij ook stilte, en
de effecten op de ingang zitten niet in wat hij hoort.

Grote synths voor de Move, zoals Helm, Vial en Surge XT, kunnen het grootste deel
van de kracht van de MPC gebruiken: hapert het geluid, speel minder noten of
[bevries de track](tracks.md#een-track-bevriezen).

### Webstream

Webstream zoekt op YouTube, SoundCloud, archive.org en Freesound, graaft in de
kratten op Discogs en speelt wat het vindt. Het heeft Python nodig voor elke
zoekopdracht en elk afspelen, en de MPC heeft er geen, dus Webstream brengt een
eigen Python mee: wie het installeert, installeert die Python ook, in zijn map op
de kaart. Zijn **Details** zeggen wat erbij komt: ongeveer 26 MB extra te
downloaden en ongeveer 41 MB op de kaart. Webstream bijwerken haalt die Python
opnieuw; Webstream verwijderen verwijdert hem. Perfect'OS bereidt hem één keer
voor, tijdens het installeren, dus het installeren duurt wat langer dan de
download. Het voorbereiden gebruikt even ongeveer 160 MB van het geheugen van de
MPC, naast de 300 MB die Perfect'OS vrij houdt; is dat er niet, dan stopt de
installatie met **Not enough memory to prepare its Python**: probeer het opnieuw
met minder geladen modules en plug-ins.

Een Webstream die door een eerdere Perfect'OS is geïnstalleerd, of op de kaart is
gekopieerd, heeft geen Python: hij laadt, maar kan niet zoeken of spelen. Zijn rij
zegt het: klik op **Install again**.

Webstream heeft het internet van de computer nodig (zie
[Deel het internet van je computer](#deel-het-internet-van-je-computer)) terwijl
het zoekt en speelt: het bereikt de sites die het doorzoekt, en bij het
installeren GitHub, waar zijn Python vandaan komt. Ook uit een bestand
geïnstalleerd haalt het zijn Python op, dus deel eerst het internet.

Twee van zijn bronnen hebben een eigen, gratis sleutel nodig, die je in de
instellingen van de module typt: klik op het tabblad **Get more** onder
**Schwung** bij de rij van Webstream op **Details**, typ hem onder **Settings** en
klik op **Save**. Perfect'OS bewaart hem op de kaart, in de map `secrets` van
Webstream, en toont hem niet meer; **Clear** wist hem. Webstream bijwerken houdt
hem. Webstream leest hem bij het starten, dus een opgeslagen sleutel wordt
gebruikt vanaf de volgende keer dat Webstream wordt geladen.

- **Crate Dig** heeft een Discogs-token nodig: zonder weigert Discogs zijn
  zoekopdrachten. De eigen help van Webstream noemt het optioneel, maar op de MPC
  is het dat niet. Maak er een op discogs.com, aangemeld: **Settings**,
  **Developers**, **Generate new token**. Typ hem onder **Discogs Token**.
- **Freesound** heeft een API-sleutel nodig. Vraag hem aan, aangemeld bij
  freesound.org, op freesound.org/apiv2/apply, en typ hem onder **FreeSound API
  Key**.

YouTube, SoundCloud en archive.org hebben geen sleutel nodig.

Webstream is groot: bij het laden worden zijn programma's (ffmpeg, zijn Python en
de andere) in het geheugen van de MPC gekopieerd, ongeveer 390 MB. Toont het
**Not enough memory for it**, zie
[Als een module niet laadt](#als-een-module-niet-laadt).

### Waar modules hun bestanden bewaren

Modules, en alles wat ze bewaren, staan op de kaart in `PerfectOS/Schwung`, nooit
op de interne opslag van de MPC. Zonder kaart wordt er niets geïnstalleerd.

| Map | Inhoud |
| --- | --- |
| `PerfectOS/Schwung/modules/` | De modules, elk een map, in `sound_generators`, `audio_fx` en `midi_fx` |
| `PerfectOS/Schwung/presets/` | Wat je opslaat in **My Presets** van een module, een map per module |
| `PerfectOS/Schwung/UserData/` | Wat modules op de Move naast Schwung bewaren, zoals `UserLibrary` |
| `PerfectOS/Schwung/` | Instellingen en gegevens die modules opslaan, in `config`, `cache` en andere mappen |

Een module die eigen bestanden nodig heeft (soundbanks, ROM-dumps, samples) zegt
dat in zijn rij op het tabblad, met de map waarin ze horen: zijn eigen map,
`PerfectOS/Schwung/modules/<kind>/<module>/`. Is hij geïnstalleerd, dan opent
**Open the folder in Files** die map op het tabblad **Bestanden**. Kopieer de
bestanden daarheen, of met SD card access of bestanden delen. Modules die de User
Library van de Move lezen, vinden die in
`PerfectOS/Schwung/UserData/UserLibrary`.

### Niet op de MPC

- **Move only**: tools en overname-modules nemen de pads, stappen en het scherm
  van de Move over. Het tabblad toont ze aan het eind, onder **Move only**, en
  installeert ze niet.
- **Can't run here**: enkele modules tonen dit in hun rij, met de reden,
  bijvoorbeeld een die Perfect'OS laat crashen, een deel van de Move nodig heeft
  dat de MPC niet heeft, of een nieuwere Schwung nodig heeft dan Perfect'OS
  meebrengt. Het tabblad installeert ze niet. Structor, StreamRTSP en AirPlay
  horen daarbij. De MPC heeft geen Avahi, dat AirPlay nodig heeft.

### Als een module niet laadt

De kiezer toont een module die niet kan laden gedimd, met de reden. Een module die
niet opent, toont **WON'T OPEN** op zijn pagina, met de reden. Een slot waarvan de
module niet meer op de kaart staat, toont **NOT INSTALLED**, op de FX-pagina, de
MIDI FX-pagina en de eigen pagina van de module. **WON'T OPEN** is voor een module
die er is maar niet opent.

- **NOT INSTALLED**: de map van de module staat niet op de kaart, bijvoorbeeld
  omdat hij is verwijderd of de kaart een andere is. Zet hem terug, of installeer
  hem opnieuw (zie [Een module installeren](#een-module-installeren)), en laad dan
  het project opnieuw. Het slot houdt intussen zijn instellingen.

- **Not enough memory for it**: een module wordt bij het laden in het geheugen van
  de MPC gekopieerd, en Perfect'OS houdt 300 MB vrij. De meeste modules zijn
  klein; Radio Garden neemt ongeveer 133 MB, Webstream ongeveer 390 MB.
  Verwijder modules of plug-ins die het project niet nodig heeft (een module die op
  twee tracks is geladen, wordt één keer gekopieerd) en kies hem dan opnieuw.
- **Needs Schwung's v2 API**: de module is voor een oudere Schwung gemaakt. Zoek
  een nieuwere versie.
- **No dsp library**: in de map van de module ontbreekt de geluidscode. Installeer
  hem opnieuw.

## Neural Amp Modeler

De eigen versterkersimulatie van Perfect'OS is het effect **Amp sim** in de familie Dirt. Voor captures van versterkers
en pedalen wordt de plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
met Perfect'OS meegeleverd. Hij speelt `.nam`-bestanden met een cab-IR, en komt
zonder captures. Zet de bestanden die hij speelt in
`PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: `.nam`-captures, desgewenst in mappen.
- `IRs`: impulsresponsies van cabs (`.wav`).

Perfect'OS maakt beide mappen de eerste keer dat de plug-in opent. Later toegevoegde bestanden
verschijnen de volgende keer dat hij opent.

Laad hem als plug-in-effect op een trackketen. Zijn eerste rij is **Model**,
**Cab** en **Output**; draai **K1** of **K2** om een bestand te kiezen. De tweede rij
is **Bass**, **Middle** en **Treble**. **Slim** bepaalt de grootte waarop een A2-capture
speelt: 0 (lite) draait in ongeveer een zesde van een blok op de MPC, full kost
ongeveer vier keer zoveel. Perfect'OS laat het zoals je het instelt. Een cab-IR die langer is dan
8192 samples wordt daar afgekapt.

De TONE3000-plug-in speelt zijn ampcaptures op de grootte die zijn preset of het
opgeslagen project geeft, lite of full. Full vergt ongeveer drie keer zoveel
processor als lite en kan kraken. TONE3000 leest zijn presets uit
`.config/TONE3000/Presets` in `PerfectOS/Plugin Data`.

## Plugin Data

Plug-ins slaan hun instellingen en presets op in `PerfectOS/Plugin Data` op de
kaart, ingedeeld als een Linux-homemap. De meeste gebruiken daar een verborgen map `.config`.
Druk op een Mac in Finder op Cmd-Shift-. om hem te tonen.

## Latentie en samplefrequentie

Perfect'OS compenseert de latentie van plug-ins: tracks, bussen en gesequencete MIDI-
uitgang worden vertraagd om op het traagste pad aan te sluiten. MIDI die je speelt gaat meteen uit. De pagina **AUDIO** van Settings toont
de compensatie (**PDC**). Open MPC-plug-ins draaien op 44,1 kHz. Op 48 of 96
kHz converteert Perfect'OS hun audio, zodat ze op elke frequentie zuiver spelen. Als MIDI FX
draaien ze op de eigen frequentie van Perfect'OS (zie [MIDI FX-plug-ins](#midi-fx-plug-ins)).

---

Vorige: [Kits en sampling](kits-and-sampling.md) · [Inhoud](../GUIDE.md) · Volgende: [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md)
