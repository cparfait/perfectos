# Mixer en effecten

Vorige: [Looper](looper.md) · [Inhoud](../GUIDE.md) · Volgende: [MIDI en sync](midi-and-sync.md)

## Signaalstroom

Elke track speelt via zijn effectketen (zes slots), dan via zijn **strip**:
trim, een EQ met negen banden, een compressor en breedte. Daarna zijn niveau en
pan. Een track gaat naar de master of naar een van acht **submixen**, en stuurt
naar de vier bussen (A–D).

Een submix heeft dezelfde onderdelen als een track: een keten, een strip,
niveau, pan, mute, solo en vier sends. Hij speelt naar de master. Elke bus heeft
een eigen keten, een strip en een returnniveau. De master heeft een strip, zijn
keten (zes slots), de master-compressor en **MAIN VOLUME**.

Een kitpad kan een eigen keten van vier effecten hebben vóór de keten van de
track, en eigen sends naar de vier bussen (zie [Pad-sends](#pad-sends)).

De ingang die je monitort, gaat door Knob FX (als **KNOB FX** van Record aan
staat), zijn eigen keten (zes slots) en zijn eigen strip. De ingang van een
audiotrack speelt daarna via die track, zoals zijn opnames: zijn effecten,
strip, niveau, pan en sends (zie
[De effecten van de track horen](audio-tracks.md#de-effecten-van-de-track-horen)).
Elke andere ingang voegt zich vóór de masterketen bij de mix. Zie
[Gitaar spelen via effecten](#gitaar-spelen-via-effecten).

### Niveaumeters

De meterlampjes rechts van het scherm tonen de mix, links en rechts, vóór
**MAIN VOLUME**. Op Record en Input Config, en terwijl een opname wacht of loopt,
tonen ze in plaats daarvan de ingang. Ze branden zoals op de standaard MPC
Sample:

| Lampje, van onderen | Brandt boven |
| --- | --- |
| 1, groen | −24.1 dBFS |
| 2, groen | −12.1 dBFS |
| 3, groen | −6.1 dBFS |
| 4, geel | −3.1 dBFS |
| 5, rood | −0.1 dBFS |

Een niveau verschijnt meteen en zakt met 60 dB per seconde terug.

## De mixer

Druk vanaf elke pagina tegelijk op **PAD FX** en **KNOB FX** om de mixer te
openen. Het is ook pad 9 (**MIXER**) op **GO** van het Menu.

![De mixer](../../images/screens/mixer.png)

De mixer opent op de strips: elk kanaal van de rij naast elkaar, elk met zijn
nummer, een stereometer, zijn fader en **M** of **S** als die aan staan. De strip
van het gekozen kanaal is verlicht. Zijn naam staat in zijn kleur naast
**SELECT**.

De streepjes links van een meter liggen 6 dB uit elkaar, van 0 dB bovenaan tot
-48 dB. Het streepje rechts van de fader van een track of submix is 0 dB.

Houd **+** ingedrukt om de kaart van het gekozen kanaal te openen. Houd **−**
ingedrukt om terug te gaan naar de strips. De mixer blijft op de weergave waar
je hem liet tot Perfect'OS opnieuw start.

![De kaart](../../images/screens/mixercard.png)

De kaart staat in het midden. Zijn buren zijn smalle strips links en rechts. De
kaart toont de naam van het kanaal, **M** en **S**, zijn meter, zijn fader, zijn
pan en één blok: het blok dat **B1**–**B3** verlicht. Op de strips stellen
**K1**–**K3** nog steeds het verlichte blok in.

| Toets | Blok | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: de vier sends, met het eerste effect van elke bus. | Send A, B, C. **SHIFT**: pan, output, send D. |
| **B1** nog eens | **FX**: de effectketen van het kanaal. | De waarden van het verlichte effect. **SHIFT**: zijn tweede rij. |
| **B2** | **EQ**: de negen banden als een curve. **B2** nog eens: de volgende drie banden. | De drie banden in de hand. **SHIFT**: trim, breedte. |
| **B3** | **COMP**: de curve van de compressor en zijn gain reduction. | Amount, ratio, snelheid. **SHIFT**: key, mix, gain. |

De stipjes onder een toets zijn zijn pagina's; de lange stip is die in beeld.
Het blok dat je kiest, blijft als je een ander kanaal kiest.

### Bediening

| Bediening | Doet |
| --- | --- |
| Pads | Kies een kanaal. Geen geluid. Een lege track wordt alleen gekozen: druk op de encoder voor zijn [kaarten voor een nieuwe track](tracks.md#een-nieuwe-track-maken). **B1** (**CANCEL**) komt daar terug naar de mixer. |
| Encoder | Draaien: kies het volgende kanaal. |
| Druk op encoder | EQ of COMP: aan of uit. FX: bewerk het verlichte effect op zijn FX-pagina; op de **+** de effectkiezer. Een lege track: zijn kaarten voor een nieuwe track. |
| **SHIFT** + druk op encoder | Geef de gekozen track een naam (zie [Namen geven](projects-and-files.md#namen-geven)). |
| **−** / **+** | Ga door het verlichte blok: SENDS en COMP hun eerste en tweede rij, EQ zijn drie groepen, FX zijn effecten en de **+**. Werkt als je loslaat. |
| **+** ingedrukt houden | De kaart. |
| **−** ingedrukt houden | De strips. |
| **SHIFT** + **−** / **+** | Ongedaan maken / opnieuw, zoals op elke pagina. |
| Fader | Het niveau van het gekozen kanaal. |
| **PAD BANK** | De tracks, of de submixen, bussen, ingang en master (zie [Submixen, bussen, ingang en master](#submixen-bussen-ingang-en-master)). |
| **MUTE** | Zoals opgedrukt. Ingedrukt of vergrendeld: een pad dempt zijn kanaal, **SHIFT** + pad zet het op solo. **SHIFT** + **MUTE**: alles ontdempen. Op FX zet een tik het verlichte effect uit of aan. |
| **ERASE** + pad | Wis die track (één keer ongedaan maken). |
| **ERASE** | Op FX: verwijder het verlichte effect. **SHIFT** + **ERASE** kopieert het. |
| **SHIFT** + **KNOB FX** | De volledige effectpagina van het gekozen kanaal. **B1** (**MIXER**) komt terug. |

Een pad licht op in de kleur van zijn kanaal, zo helder als zijn niveau. De pad
van het gekozen kanaal brandt vol; een gedempte is rood.

In Basic toont de mixer **SENDS** met alleen send A, en **SHIFT** + **K1** pan.
Er zijn geen EQ, COMP, FX of submixen (zie [Basic en Full](settings.md#basic-en-full)).

### SENDS

Elke kolom is één bus: de hoeveelheid van de send, een balk, de letter van de
bus en het eerste effect van de bus. **K1**–**K3** stellen sends A, B en C in.
Druk op **+** voor de tweede rij: **K1** pan, **K2** output, **K3** send D. **−**
gaat terug. **SHIFT** ingedrukt houden toont de andere rij zolang je het houdt.

**OUTPUT** stuurt een track naar de master of naar submix 1–8. Een track die
naar een submix gaat, toont het nummer van de submix in zijn kleur op zijn kaart.

![Een track die naar submix 2 speelt](../../images/screens/mixerrouted.png)

### FX

Druk nog eens op **B1** voor de effectketen van het kanaal in de kaart. Het
verlichte effect is dat wat **K1**–**K3** instellen; **−** / **+** gaan naar het
volgende effect en naar de **+**.

![FX in de mixer](../../images/screens/mixerfx.png)

- Druk op de encoder bij een effect om het op zijn FX-pagina te bewerken (elke
  rij, en het eigen scherm van een plug-in). **B1** (**MIXER**) komt terug.
- Druk op de encoder bij de **+** om de effectkiezer te openen. Zodra je een
  effect of een plug-in toevoegt, of op **B1** (**BACK**) drukt, kom je terug
  in de mixer.
- Tik op **MUTE** om het verlichte effect uit of aan te zetten. Een effect dat
  uit staat is gedimd.
- Tik op **ERASE** om het verlichte effect te verwijderen. **SHIFT** +
  **ERASE** kopieert het.

### EQ

Negen vaste banden, een octaaf uit elkaar: 63, 125, 250 en 500 Hz, en 1, 2, 4, 8
en 16 kHz, elk ±12 dB. **K1**–**K3** stellen telkens drie banden in:

| Druk | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** nog eens, of **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** nog eens, of **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** stelt de trim van het kanaal in (vóór de EQ) en **SHIFT** +
**K2** zijn breedte. Op de ingang en de master doet **SHIFT** + **K1** niets: de
trim van de ingang is **K1** van **INPUT**, die van de master is zijn fader.

De curve toont de negen banden; de drie in de hand zijn gearceerd en getekend in
de kleuren van de draaiknoppen. Achter de curve, in grijs, staat wat het kanaal
nu speelt. Druk op de encoder om de EQ uit of aan te zetten; zijn waarden blijven
bewaard. Een band op 0 dB gebruikt geen verwerking.

### COMP

**K1** amount: waar de compressor begint, in dB onder full scale (OFF bij 0).
**K2** ratio, 1.5:1 tot 20:1. **K3** snelheid: **FAST**, **MED**, **SLOW** of
**AUTO**. De tweede rij: **K1** key (het kanaal zelf, een track, een bus of een
submix), **K2** mix (droog tegenover gecomprimeerd), **K3** gain erna.

![COMP](../../images/screens/mixercomp.png)

Het plaatje toont de curve met de stip van het geluid erop, en de gain reduction
over de laatste seconden. Druk op de encoder om de compressor uit of aan te
zetten.

### Submixen, bussen, ingang en master

Druk op **PAD BANK** voor de tweede rij: de acht submixen op pads 1–8, de bussen
A–D op pads 9–12, de ingang op pad 15 en de master op pad 16. Druk nog eens op
**PAD BANK** voor de tracks. Houd **PAD BANK** ingedrukt en druk op een pad om
een track te kiezen en de tracks weer te zien.

![Een submix](../../images/screens/mixersub.png)

| Kanaal | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submix | Zijn niveau | **SENDS**, nog eens **FX** | **COMP** |
| Bus | Zijn return | **FX** | **COMP** |
| Ingang | De gain van Input Config | **INPUT**, nog eens **FX** | **COMP** |
| Master | Zijn trim | **FX** | De master-compressor |

Elk kanaal heeft **EQ** op **B2**. Submixen hebben eigen kleuren; bussen hebben
die van de Looper.

![Een bus](../../images/screens/mixerfxbus.png)

Op de ingang toont **INPUT** wat hij na zijn strip speelt, met de piek in dB.
**K1** trim, **K2** monitor (**OFF**, **AUTO**, **ON**, zoals op Input Config),
**K3** record: **DRY** (opnames nemen de ingang vóór zijn effecten en strip op)
of **WET** (erna). Op **FX** toont de kop **REC DRY** of **REC WET**. Zie
[Gitaar spelen via effecten](#gitaar-spelen-via-effecten).

![De ingang](../../images/screens/mixerinput.png)

![De effectketen van de ingang](../../images/screens/mixerinputfx.png)

Op de master is **B3** de master-compressor (**SHIFT** + **Pad 5**, zie
[Compressor](#compressor)), met dezelfde waarden: **K1** attack, **K2**
release, **K3** amount, **SHIFT** + **K3** In Boost. Druk op de encoder om hem
aan of uit te zetten.

![De master](../../images/screens/mixermaster.png)

In mute-modus dempt op deze rij een pad zijn submix of bus, en **SHIFT** + pad
zet een submix op solo. De solo van een submix zet de tracks die ernaartoe gaan
op solo.

### Mixerbewegingen opnemen

Met **SEQ RECORD** aan worden het niveau, de pan, de sends en de strip (trim,
breedte, de negen banden en de waarden van de compressor) van de gekozen track
als Motion-banen in de clip opgenomen. Bewerk of wis ze op de pagina Motion.
Bewegingen van submix, bus, ingang en master worden niet opgenomen.

## Pad-sends

Op een kit heeft elke pad zijn eigen send naar elk van de vier bussen. Meerdere
pads kunnen één effect op een bus delen. Het effect draait één keer, hoeveel
pads er ook naartoe sturen. De eigen effectketen van elke pad werkt nog zoals
voorheen.

De send van een pad wordt genomen na zijn eigen keten, zijn volume en zijn pan,
vóór de keten van de kittrack. Hij volgt daarna het niveau, de pan, de mute en
de solo van de kittrack: zet de kit zachter en zijn reverb gaat mee omlaag.

Stel ze in op Stage van de kit: druk op **SAMPLE**, dan op **B3** tot **SENDS**
verlicht is.

![SENDS op een kit](../../images/screens/stagekitsends.png)

| Bediening | Doet |
|---|---|
| Sla een pad aan | Kiest de pad. |
| **K1** | De send van de gekozen pad naar de getoonde bus. |
| **K2** | Kiest de bus, A–D. |
| **K3** | De return van de bus. |

Een pad licht zo helder op als zijn send naar de getoonde bus. Een pad die niets
verstuurt, blijft donker. De gekozen pad is wit.

De eigen sends van de kittrack staan op **SENDS** van de mixer. Ze sturen de
hele kit na zijn keten. Een pad-send stuurt één pad vóór die keten. Beide
bereiken dezelfde bus en tellen op.

### Voorbeeld: één reverb voor snare en hi-hat, kick droog

1. Zet de reverb op bus A. Druk tegelijk op **PAD FX** en **KNOB FX**, druk op
   **PAD BANK**, dan op pad 9 (bus A). Druk op de encoder bij **+** en kies een
   reverb.
2. Druk op **SAMPLE** op de kittrack voor Stage. Druk op **B3** tot **SENDS**
   verlicht is.
3. Sla de snarepad aan. Draai **K1** naar 30 %.
4. Sla de hi-hatpad aan. Draai **K1** naar 15 %.
5. Laat de kick op 0 %. Controleer op de mixer dat send A van de kit 0 % is,
   anders gaat de hele kit, kick inbegrepen, naar de bus.

### Send-bewegingen opnemen

Met **SEQ RECORD** aan schrijft het draaien aan de send van een pad een baan van
die pad in de clip, zoals het volume en de pan van de pad doen. Bewerk of wis hem
op de pagina Motion.

### Bevriezen

Een bevroren kit behoudt zijn pad-sends. De prints bevatten ze, en de bevroren
kit speelt ze naar de bussen op zijn niveau, pan en mute. Zie
[Een track bevriezen](tracks.md#een-track-bevriezen).

### MPC-programma's

Een MPC-drumprogramma (`.xpm` of `.xty`) als kit laden brengt de Send 1–4 van
zijn pads mee als hun sends naar bussen A–D, en de eigen Send 1–4 van het
programma als de sends van de kittrack. Standaard MPC Sample-projecten (`.xpj`)
brengen geen sends mee.

## Padoutputs

Op een kit kan elke pad naar een submix spelen in plaats van naar de kit, zoals
op de MPC 3. Sla op de pagina **SENDS** van Stage van de kit de pad aan, houd
**SHIFT** ingedrukt en draai aan **K2** (**OUTPUT**): **KIT** (de standaard) of
**SUB 1** tot **SUB 8**. De pagina toont de submix onder de naam van de pad, in
de kleur van de submix.

![Een pad die naar submix 3 is gestuurd](../../images/screens/stagekitsends.png)

- De pad gaat na zijn eigen effecten, volume en pan naar de submix, op het
  niveau, de pan en de mute van de kittrack, waar zijn pad-sends worden
  genomen. De effecten en de strip van de kittrack zitten er niet op.
- De submix op solo zetten houdt de kit hoorbaar.
- **STEMS** schrijft de pad in de WAV van de submix, niet in die van de kit. Een
  **MPC 3**-export stuurt hem in MPC 3 naar dezelfde submix. Een **LIVE SET**
  speelt hem in de kit en zegt **MIXER LEFT OUT**.
- Een kit met pads die naar submixen zijn gestuurd, kan niet worden bevroren:
  zet ze eerst op **KIT**.

## Effectketens

Elke track, submix en bus, de ingang en de master heeft een effectketen. Druk in
de mixer nog eens op **B1** voor de keten van het gekozen kanaal in de kaart (zie
[FX](#fx)), of op **SHIFT** + **KNOB FX** voor zijn volledige FX-pagina.
**SHIFT** + **KNOB FX** opent vanaf elke andere pagina de keten van de gekozen
track. Voor de keten van de ingang druk je op Record op **B2** (**FX**).

Op de FX-pagina gaat **B1** (**MIXER**) terug naar de mixer op dat kanaal. De
keten van de ingang heeft eigen toetsen (zie
[Een keten op de ingang](#een-keten-op-de-ingang)). **B3** (**FX**) gaat naar de
volgende keten: die van de track, die van een bus (de laatste in beeld), die van
de master en, op een kit, de eigen keten van de laatste pad (vier slots). De kop
noemt de keten in beeld, en de lange stip onder **FX** ook. De keten van een
kitpad staat ook op Stage van de kit: druk op **SAMPLE**, dan op **B3** tot
**FX** (zie [Kits en sampling](kits-and-sampling.md)). **FX** op Stage van een
synth- of keygroup-track toont de keten van de track.

![De effectketen van een track](../../images/screens/rack.png)

![De effectketen van een submix](../../images/screens/fxsub.png)

![De effectketen van een pad](../../images/screens/padfx.png)

- **−** / **+** kiezen het effect ervoor of erna en de **+**, zoals op FX van de
  mixer en **FX** van Stage: één kaart op elke deur naar een keten.
- Draai aan de encoder voor de rijen van het gekozen effect: zijn tweede rij en,
  op een Compressor of Gate, **KEY**. Op een plug-in-effect stapt hij door de
  rijen van de plug-in.
- Druk op de encoder bij de **+** om de effectkiezer te openen. Kies een
  familie, dan een effect.
- Druk op de encoder bij een effect om zijn blad te openen: wijzigen, presets,
  bypass, verplaatsen en verwijderen als kaarten, met bypass gekozen. Het
  lampje na **BYPASS** (en **TRANSPORT**) brandt terwijl het aan staat. Draai
  aan de encoder om er een te kiezen en druk erop. **B1** sluit het. Het blad
  van een plug-in-effect heeft ook **TRANSPORT**: of de plug-in **PLAY** en
  **STOP** hoort (zie [Plug-in-effecten](plug-ins.md#plug-in-effecten)).
- **SHIFT** + **B3** (**OPTIONS**) opent ook het blad van het gekozen effect.
  Niet op de eigen keten van een pad: druk daar op de encoder.
- Tik op **MUTE** om het gekozen effect uit of aan te zetten (ingedrukt
  gehouden dempt het, zoals overal).
- **ERASE** los ingedrukt verwijdert het gekozen effect. **SHIFT** + **ERASE**
  kopieert het, achter zichzelf geplaatst.
- **K1**–**K3** stellen de waarden van het effect in; **SHIFT** + **K1**–**K3**
  zijn tweede rij. Op een Compressor gaan de draaiknoppen zoals op COMP van de
  mixer: **K1** **THRESH**, **K2** **RATIO** (als **4:1**), **K3** **ATTACK**; de
  tweede rij **K1** **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**. De **TYPE**
  van het Filter is LPF2, BPF2 of HPF2, zoals het filter van een pad.

![De effectkiezer](../../images/screens/fxpick.png)

Perfect'OS heeft 41 effecten in zes families:

| Familie | Effecten |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

De zevende familie, **Plug-ins**, laadt een plug-in-effect (VST3, LV2, CLAP of
VST2). De eigen keten van een pad neemt geen plug-ins. Voor amp-captures naast
de **Amp sim** laad je de plug-in Neural Amp Modeler (zie
[Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: de laatste rij van een Compressor of Gate heeft **KEY**. Zet
  hem op een track of bus, en dat geluid stuurt het effect aan. Duik bijvoorbeeld
  een bas onder de kick.
- **Tempo sync**: de delays hebben een instelling **SYNC**. Stel een notenwaarde
  in (1/32 tot 1/1, met triolen en gepuncteerd) en de delaytijd volgt het tempo.

![Een compressor met key op een track](../../images/screens/rackkey.png)

### Een pad platmaken

Op een kit heeft de ketenpagina van de pad **SHIFT** + **B1** (**FLATTEN**). Het
speelt de laatst aangeslagen pad één keer op volle velocity en bewaart het geluid
als een nieuwe sample in `Samples/Flattened`: zijn lagen, stemming, warp,
envelopen, filter, Cloud en zijn eigen effecten. De nieuwe sample komt op
dezelfde pad, die instellingen gaan terug naar hun standaardwaarden en de keten
wordt leeggemaakt, wat zijn vier slots en de CPU die ze innamen vrijmaakt.
Volume, pan, sends, output, velocity, offset, mutegroep, Mono / Poly, Pad Link en
kleur blijven zoals ze waren. Een pad die loopt, blijft lopen. Motion die voor de
ingebakken instellingen is opgenomen, wordt gewist.

**SHIFT** + **B1** nog eens terwijl het bezig is, annuleert. Ongedaan maken
(**SHIFT** + **−**) zet de pad, zijn effecten en zijn Motion terug.

## Knob FX

Druk op **KNOB FX** om de Knob FX-modus aan te zetten. **K1**–**K3** bedienen
op elke pagina één performance-effect tot je weer op **KNOB FX** drukt. Een
oranje kader om de kaarten toont dat de draaiknoppen die van het effect zijn.

![Knob FX](../../images/screens/knobfx.png)

- Draai aan de encoder of druk op **−** / **+** om het effect te kiezen: de 28
  van de MPC, dan de 15 van Perfect'OS. Druk op de encoder om het te laden. De
  effecten hebben de namen die de effectkiezer ze geeft (**Room**, niet Reverb
  Small); een filter voegt zijn type toe (**Filter LPF2**). Met de bediening van
  de standaard-app aan behoudt Knob FX de namen van de MPC.
- **B1** (**A**) en **B2** (**B**) houden twee instellingen van de draaiknoppen
  vast. De fader beweegt het effect van A naar B.
- Druk op pads om kitpads (op een kit) of tracks door het effect te sturen.
  **SHIFT** + **B2** (**ALL**) kiest alle tracks, of de 16 pads van de bank van
  de kit; nog eens, geen. **B3** zet het effect op bypass.

## Gitaar spelen via effecten

Dit werkt voor elk instrument of elke microfoon op de ingangen. De stappen
gebruiken een gitaar op de achterste ingangen.

### Een keten op de ingang

1. Druk op **SHIFT** + **SAMPLE** om Record te openen. Draai **K1**
   (**SOURCE**) naar de achterste ingang waar de gitaar op zit.
2. Druk op **B1** (**MONITOR**) tot het On is.
3. Druk op **B2** (**FX**) om de effecten van de ingang te openen. Druk op de
   encoder bij de **+** en kies een effect of een
   [plug-in](plug-ins.md#plug-in-effecten). Voeg er maximaal zes toe.
4. Om de gitaar met de effecten op te nemen druk je op **B3** (**REC WET**). Het
   lampje brandt terwijl opnames de effecten hebben. Met het uit hoor je de
   effecten, maar opnames hebben ze niet.
5. Druk op **B1** (**RECORD**) om terug te gaan en op te nemen.

![De effecten van de ingang, geopend vanuit Record](../../images/screens/fxinputrecord.png)

Op de effecten van de ingang stapt **B2** (**MONITOR**) door Off, Auto en On,
zoals op Record. Met Auto hoor je de ingang op Record en op deze pagina.

Dezelfde effecten staan op het kanaal Input van de mixer: **B1** tot **FX**
verschijnt. **REC WET** is **K3** (**RECORD**) op zijn pagina **INPUT**.

Een plug-in met latency vertraagt de gitaar die je hoort met die tijd, en een
**WET**-opname is even laat. De tracks worden er niet voor vertraagd. Met
**WET** draaien de effecten de hele tijd; met **DRY** alleen terwijl je
monitort.

Op een audiotrack kun je de effecten in plaats daarvan op de track zetten. Je
hoort ze terwijl je speelt, en zijn opnames blijven zonder ze (zie
[De effecten van de track horen](audio-tracks.md#de-effecten-van-de-track-horen)).

De keten draait niet met **Resample** als bron, of op USB-C terwijl **USB-C in**
op **Direct** staat.

### Eén effect: Knob FX

Druk op Record op **SHIFT** + **B2** (**KNOB FX**). Met **SHIFT** ingedrukt toont
het lampje dat Knob FX op de ingang te horen is. Als Knob FX uit staat, zet dit
hem aan met het effect dat hij het laatst had. **K1**–**K3** wijzigen dan het
effect, ook op Record: druk op **KNOB FX** om de draaiknoppen van Record terug te
krijgen, wat het effect ook van de ingang haalt.

Knob FX op de ingang wordt met de opname opgenomen, ook met **DRY**. Hij neemt
geen plug-ins.

## Pad FX

Druk op **PAD FX**. Houd pads ingedrukt om effect-punches te spelen: maximaal
vier tegelijk. De padkracht bepaalt de diepte. Boven de pads tekent het scherm
de maat waarin de clip zit: een rij per punch, waar hij klinkt.

![Pad FX](../../images/screens/punch.png)

- 47 punches in drie banken: de 16 van de MPC in de standaardvolgorde, dan
  Melodee 1 en Melodee 2. Druk op **PAD BANK** of **−** / **+** om de bank te
  wisselen. De kop noemt de bank.
- Op de punches van Melodee stelt **K1** de diepte in, **K2** het raster
  **SNAP** en **K3** de staart. Een MPC-punch heeft zijn eigen **K1**–**K3**;
  met **SHIFT**, diepte, snap en staart.
- **B1** (**LATCH**) houdt de laatste punch aan.
- **B2** schakelt tussen de master en de gekozen track.
- **B3** (**KEEP**) neemt de punches van de laatste ronde in de clip op. Ze
  spelen met hem mee en eindigen waar de clip eindigt. **ERASE** + pad
  verwijdert de bewaarde punches van een pad. **ERASE** + **B3** verwijdert ze
  allemaal (één keer ongedaan maken). Punches die op een track zijn bewaard,
  gaan mee als je de track verplaatst (zie
  [Een track kiezen](tracks.md#een-track-kiezen)).
- **SHIFT** + **B3** (**QUANTIZE**) zet quantize aan of uit. Aan (de standaard)
  begint een punch die je indrukt terwijl de scene speelt op de volgende lijn van
  het raster **SNAP**. Uit begint hij meteen, en de kop toont een magneet met
  **OFF**. Punches stoppen altijd meteen.

![Pad FX met quantize uit](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** opent **Flex Beat**: pad 1 is Empty, pads 2–16 zijn 15
tijdeffecten op de master. **K1** One Shot of Loop, **K3** mix, **B3** quantize.

Met **SEQ RECORD** aan en de scene spelend worden de pads die je indrukt en de
mix als Motion in de clip van de gekozen track opgenomen, op de banen **FLEX
BEAT** en **FLEX MIX**. One Shot, Loop en quantize worden niet opgenomen. Zie
[Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Compressor

Druk op **SHIFT** + **Pad 5** voor de master-compressor. Het is ook **B3** van de
master in de mixer.

![Compressor](../../images/screens/compressor.png)

- **K1** attack, **K2** release, **K3** amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (verlicht terwijl de compressor
  werkt).
- Met Sidechain aan kiezen de pads de track die de compressor triggert. Druk op
  een kit op de encoder om één pad te kiezen (bijvoorbeeld de kick).

Het plaatje toont één maat: de gain reduction erover en de triggerhits langs de
onderkant.

## Fader

De fader bedient de laatste draaiknop waaraan je op de gekozen track draaide: een
engine-parameter, een effect, een padwaarde, het niveau, de pan of een send.
Sommige pagina's geven hem een eigen taak: het niveau van het gekozen kanaal op
de mixer, A naar B op Knob FX, de amount op de Compressor, de mix op Flex Beat en
het voorluisterniveau in de sample-browser.

Druk op **SHIFT** + **Pad 9** om de pagina **Fader** te openen. Hij toont de
waarde die de fader volgt, zijn naam en de fader. Druk nog eens op **SHIFT** +
**Pad 9** om hem te sluiten.

![De pagina Fader](../../images/screens/fader.png)

- **K1**–**K3** zijn de favoriete waarden van de track. Draai aan een en de fader
  neemt hem over. Elke draaiknop op elke pagina doet hetzelfde zolang de fader
  niet is vastgezet.
- **B1** (**LOCK**) vergrendelt de fader op het niveau van de laatste pad die je
  speelde, op elke pagina behalve de mixer, waar hij nog steeds het niveau van
  het gekozen kanaal bedient. Draaiknoppen en fader-doelen veranderen dat niet.
  Op een track zonder pads bedient hij het tracksniveau. De vergrendeling geldt
  voor alle tracks en staat ook in Settings, **KNOBS**, Fader lock.
- **B2** (**PIN**) houdt de fader op zijn huidige doel.
- **B3** (**FADER**) zet de fader aan of uit.
- Draai aan de encoder om een fader-doel te kiezen. Het doel dat je kiest, wordt
  vastgezet: **B2** zet het los. Op een kittrack: Pad Level, Pad Pan, Pad Tune,
  Pad Attack, Pad Decay, Pad Cutoff, Kit Level. Op elke track: Mod Wheel, Track
  Level, Track Pan, Send A, Send B, Send C, Send D. Op een plug-in-, keygroup- of
  MIDI-track: Pitch Bend, na Mod Wheel.

Bij Pitch Bend is het brede midden van de fader geen bend. Als je je noten
loslaat en de fader een seconde stil laat staan, veert de bend terug naar het
midden; breng de fader terug door het midden om weer te benden. De plug-in moet
op pitch bend reageren (Melodee Poly, PD en Chip doen dat).

Het faderlicht toont de waarde. Met **SEQ RECORD** aan neemt de fader Motion op.

---

Vorige: [Looper](looper.md) · [Inhoud](../GUIDE.md) · Volgende: [MIDI en sync](midi-and-sync.md)
