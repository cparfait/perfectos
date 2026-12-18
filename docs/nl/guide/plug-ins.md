# Plug-ins

Vorige: [Kits en sampling](kits-and-sampling.md) · [Inhoud](../GUIDE.md) · Volgende: [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md)

Perfect'OS host VST3-, LV2-, CLAP- en VST2-plug-ins, instrumenten en effecten.
CLAP- en 64-bit VST2-plug-ins kunnen ook [MIDI FX](#midi-fx-plug-ins) zijn.

## Wat er draait

Zet plug-ins in `PerfectOS/Plugins` op de kaart (de map `Plugins` in
de map `PerfectOS` op het hoogste niveau), in willekeurige submappen. Eerdere versies
lazen een map `Plugins` op het hoogste niveau van de kaart: verplaats de inhoud ervan naar
`PerfectOS/Plugins`. Projecten die met een eerdere versie zijn opgeslagen vinden hun
plug-ins daar.

De plug-inkiezer opent op `PerfectOS/Plugins` (de kop zegt
**PLUGINS**), en daarna op de map en rij waar je hem verliet. Druk op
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

## Plug-in-instrumenten

1. Kies een lege track met **PAD BANK** + pad. Stage toont de
   tracktypes. Een nieuw project opent op track 1 met de tracktypes.
2. Draai de encoder naar **Plugin** en druk erop. De plug-inkiezer opent.
3. Draai de encoder naar een plug-in en druk om hem te laden.

![De plug-inkiezer](../../images/screens/plugins.png)

De kiezer geeft elke plug-in een label met zijn formaat (VST3, LV2, CLAP, VST2, ARMV7) en toont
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

![Het blad van een plug-in-effect](../../images/screens/rackpluginsheet.png)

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

Op zijn volledige pagina horen de encoder, zijn indrukken en **−** / **+** bij de plug-in. Een
pagina kan ook tikken op **MUTE** en **ERASE** aannemen en de pads laten oplichten (de pads van een kit
behouden hun eigen lichten). De pads spelen nog steeds de track. Een plug-in zonder eigen scherm
toont daar zijn parameterpagina's, en indrukken sluit de pagina.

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
  terug. **SHIFT** + **B3** (**OPTIONS**) opent het blad van het slot, zoals op elk
  effect van een track, submix, bus, loop of de master.

![De eigen strip van een plug-in-effect](../../images/screens/rackpluginscreen.png)

![Indrukken: zijn volledige pagina](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** uit: de eigen pagina's van Perfect'OS voor elke
  plug-in.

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
