# Kits en sampling

Vorige: [Tracks](tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Plug-ins](plug-ins.md)

Een kit heeft 128 pads in 8 banken (A–H). Elke pad speelt een gebied van een
sample, of een gesampled instrument. Een project bevat zoveel samples als in het
geheugen passen. Als het geheugen vol is, wordt een sample van meer dan 2
seconden in plaats daarvan van de kaart afgespeeld. Een kortere wordt niet
geladen: zijn pad blijft stil en **Memory full** verschijnt op het scherm.

Om een pad leeg te maken, of het gat te dichten dat een lege pad achterlaat, zie
[Wissen en kopiëren](basics.md#wissen-en-kopiëren).

## Stage op een kit

Druk op **SAMPLE** om Stage te openen. Op een kit toont Stage de pagina's van de
laatste pad die je aansloeg. Sla een pad aan om hem te bewerken, of houd
**SAMPLE** ingedrukt en druk op een pad om hem te kiezen zonder hem te spelen.

| Toets | Pagina's |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-op-kits) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Elke track gebruikt de toetsen op dezelfde manier: **B1** voor de bron van het
geluid, **B2** voor hoe het speelt, **B3** voor waar het heen gaat. Druk nog eens
op de verlichte toets om naar zijn volgende pagina te gaan. Elke track onthoudt
zijn laatste pagina. Druk op Stage op **SAMPLE** om terug te gaan naar **TRIM**.
Druk op **−** / **+** om de bank te wijzigen.

In Basic heeft een kitpad de zeven pagina's van de standaard-app en zijn
effecten: **TRIM**, **TUNE** en **AMP ENV** op **B1**, **PLAY** op **B2**, en
**MIX**, **FX**, **FILTER** en **FILT ENV** op **B3**. De **MIDI FX** van de kit
staat op **B2** na **PLAY**. De andere pagina's, en het kitfilter op **FILTER**,
zitten in Full (zie [Basic en Full](settings.md#basic-en-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: start. **K2**: einde. **K3**: looppunt.
- Nadat je aan **K1**–**K3** hebt gedraaid, draai je aan de encoder om dat punt in
  fijne stappen te verplaatsen. Helemaal ingezoomd is één stap één frame. Draai
  snel om verder te reizen.
- **SHIFT** + **K1**–**K3**: zoom in op dat punt.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (de golfvorm groeit
  mee). **SHIFT** + **B3**: Stems (zie [Stems](#stems)).

De golfvorm van een stereosample toont beide kanten, links boven rechts, op elke
Stage-pagina en op Chop.

**LAYERS**: tot acht samples op één pad. Een pad met een gesampled instrument
heeft geen pagina **LAYERS** (zie [Gesamplede instrumenten](#gesamplede-instrumenten)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: de laag. De pagina toont er vier tegelijk en scrolt. **K2** / **K3**: de
  laagste en hoogste velocity die hem speelt.
- **SHIFT** + **K1**: hoe een hit lagen kiest: **Velocity** (elke laag binnen het
  bereik speelt), **Cycle** (bij elke hit de volgende laag), **Random**, **Cycle
  hold** of **Random hold**, dan **CC 1** tot **CC 127**. De hold-keuzes kiezen
  zoals Cycle en Random, maar terwijl **NOTE REPEAT** de pad herhaalt, speelt
  elke herhaling de laag die de eerste koos tot je loslaat.
- Met een **CC** kiest een MIDI-controller de laag, bijvoorbeeld een hi-hatpedaal
  op CC 4 (de eerste **CC**-keuze na de hold-keuzes is CC 1; draai door naar **CC
  4**). **K2** / **K3** (**CC LOW** / **CC HIGH**) stellen de controllerwaarden in
  die de laag spelen, 0 tot 127. Als je voor het eerst een **CC** kiest en elke
  laag nog het hele bereik speelt, wordt het bereik in volgorde over de lagen
  verdeeld: bij vier, 0-31, 32-63, 64-95 en 96-127 (gesloten, kwart, half en open
  hi-hat). Tot de controller beweegt, speelt de eerste laag. Met **SEQ RECORD** aan
  wordt de controller als een **CC**-baan op Motion opgenomen en speelt met de
  clip mee.
- **SHIFT** + **K2** / **K3**: de stemming en het niveau van de laag.
- **SHIFT** + **B1** (**LOAD**): laad een sample op de laag. **SHIFT** + **B2**
  (**CLEAR**): verwijder de laag.

**MIX**: **K1** niveau (**LEVEL**), **K2** het niveau van de kit (**KIT LEVEL**),
**K3** pan.

**AMP ENV**: **K1** attack, **K2** decay (release in de modus Note On), **K3**
velocitygevoeligheid. Bij 100 % speelt een hit op velocity 64 6 dB onder een
volle hit, en zachtere hits nog zachter. **SHIFT** + **K2** bepaalt of de decay
vanaf het begin of het einde start. Vanaf het begin dooft een one shot weg over
zijn decay; sustain is voor de modus Note On. **SHIFT** + **K1** stelt de
sustain in, **SHIFT** + **K3** de release (de decay in de modus Note On).

**SENDS**: de eigen sends van de laatste pad. **K1** stelt de send van de pad naar
de getoonde bus in, **K2** kiest bus A–D, **K3** de return van de bus. De eigen
sends van de kittrack staan op de [mixer](mixer-and-effects.md#sends). De send
van een pad wordt genomen na zijn Pad FX, niveau en pan, en volgt het niveau, de
pan en de mute van de kit. De pads lichten zo helder op als hun send naar de
getoonde bus; pads die niets versturen, blijven donker. Met Seq Record aan
schrijft het draaien aan de send van een pad een baan van die pad. Zie
[Pad-sends](mixer-and-effects.md#pad-sends) voor een voorbeeld.

![SENDS op een kit](../../images/screens/stagekitsends.png)

**FX**: de eigen effecten van de laatste pad (vier slots), gespeeld vóór de keten
van de track. **K1**–**K3** stellen het effect in beeld in; houd **SHIFT**
ingedrukt voor zijn tweede rij. **−** / **+** gaan naar het effect ervoor of
erna en naar de **+**. Druk op de encoder bij een effect om het op de ketenpagina
van de pad te bewerken (elke rij, en het eigen scherm van een plug-in);
**SAMPLE** komt terug naar Stage. Druk erop bij de **+** om de effectkiezer te
openen: zodra je een effect toevoegt, of op **B1** (**BACK**) drukt, kom je terug
op Stage. Tik op **MUTE** om het effect uit of aan te zetten en op **ERASE** om
het te verwijderen; **SHIFT** + **ERASE** kopieert het. Dit zijn de FX-toetsen van
de mixer (zie [FX](mixer-and-effects.md#fx)). De ketenpagina van de pad in
[Effectketens](mixer-and-effects.md#effectketens) toont dezelfde keten.

![FX op een kit: de eigen keten van de pad](../../images/screens/stagekitfx.png)

**TUNE**: **K1** halve tonen, **K2** fijne stemming in cents (−90 tot +90), **K3**
Warp (Off, 50–200 %, of Seq om de sample aan het tempo aan te passen). **SHIFT** +
**K3** stelt het aantal tellen in de sample in.

De stemmer onder de golfvorm toont de noot die een hit van de pad speelt en
hoeveel cents hij ernaast zit (amber uit, groen binnen 3 cents). Druk op
**SHIFT** + **B1** (**TUNE**) om **K2** zo in te stellen dat die noot zuiver is;
Undo (**SHIFT** + **−**) neemt het terug. Een sample zonder enkele noot (een
drum, een frase, een akkoord) toont **No note**, en **TUNE** doet niets. Een
keygroup-track van één sample toont de stemmer ook; een multisampled instrument
niet.

Op een pad die op een deel van zijn sample is getrimd, leest de stemmer dat deel
alleen en leest het opnieuw als je **START** of **END** verplaatst. Twee pads die
verschillende delen van één sample spelen, kunnen verschillende noten tonen. 16
Levels, akkoorden en keygroup-tracks spelen dan vanaf die noot. Een pad die in
een eerdere versie is getrimd, behoudt daar zijn oude toonhoogte tot je **START**
of **END** verplaatst of op **TUNE** drukt.

![TUNE: de stemmer leest A, 18 cent te laag](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono of Poly, **K2** mutegroep, **K3** startoffset. **SHIFT** +
**K2**: Pad Link. **SHIFT** + **K3**: loop-crossfade. Nieuwe pads zijn Mono: een
nieuwe hit stopt de laatste van de pad, ook in 16 Levels. Zet Poly om akkoorden
te spelen. Een instrument dat op een lege pad is geladen, is Poly. Onder de
golfvorm tonen drie panelen de instellingen: **VOICES** één kop voor Mono, vier
voor Poly; **MUTE GROUP** de pads van de bank, de pads van de groep verlicht en
deze pad wit; **OFFSET** een liniaal van een zestiende noot met de startoffset
gemarkeerd.

**COLOUR**: de pads van de bank, elk in zijn kleur; de laatste pad die je
aansloeg heeft een ring. **K1** of de encoder wijzigt de kleur van die pad:
**Track** (de kleur van de track), een van 16 kleuren, of **Kit** (de kleur die
de pad meebracht uit een MPC-kit; draai terug naar het eind van de lijst om hem
terug te krijgen). Sla een andere pad aan om hem te kleuren. De pads lichten op
hun kleuren op elke kitpagina.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: de kit volgt het projecttempo. **K1** aan of uit, **K2** de modus
(Beats, Tones of Tape), **K3** hoe de toonhoogte volgt. Alleen de loops van de
kit volgen, samples met een vaste beat; drumhits, ook lange zoals een cymbal,
behouden hun snelheid. Om een pad zonder vaste beat aan te passen stel je zijn
Warp in. Het lampje op **B2** brandt terwijl de kit volgt.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: de gekozen pad speelt als een korrelwolk. Elke pad heeft zijn eigen
Cloud-instellingen. **K1** positie, **K2** korrelgrootte, **K3** dichtheid.
**SHIFT** + **K1** scan, **SHIFT** + **K2** spreiding, **SHIFT** + **K3** Cloud
aan of uit. Het lampje op **B2** brandt terwijl de pad als wolk speelt.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: tot vier effecten die de hits van de kit veranderen terwijl ze
spelen, of er nieuwe aan toevoegen. Ze zijn van de hele kit, niet van de laatste
pad (zie [MIDI FX op kits](instrument-and-midi-tracks.md#midi-fx-op-kits)).

**FILTER**: het filter van de pad. **K1** cutoff, **K2** resonantie, **K3** type
(Off, Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Houd **SHIFT** ingedrukt voor
het kitfilter, één filter na elke pad van de kit: **SHIFT** + **K1** cutoff,
**SHIFT** + **K2** resonantie, **SHIFT** + **K3** type (LPF2, BPF2, HPF2). De kop
toont **KIT** terwijl je **SHIFT** ingedrukt houdt. De band onder de golfvorm
tekent beide filters: dat wat de draaiknoppen instellen als een doorgetrokken
lijn, het andere gestippeld. Het kitfilter zit in Full.

![FILTER: het filter van de pad, het kitfilter gestippeld](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** attack, **K2** decay (release in de modus Note On), **K3**
diepte. **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay vanaf het begin of
het einde, **SHIFT** + **K3** de release (de decay in de modus Note On).

## De pagina Pads

Houd **SAMPLE** ingedrukt op een kit om **Pads** te zien: de bank in beeld, elke
pad met zijn eigen golfvorm. Terwijl je hem ingedrukt houdt, druk je op een pad om
hem te kiezen zonder hem te spelen, en draai je aan **K1** toonhoogte, **K2**
niveau, **K3** pan van de laatste pad. Houd **SHIFT** ingedrukt om de toonsoort
van het project in de kop te zien. **B1**–**B3** openen de pagina's van Stage. Op
**Step Edit** en **Roll** blijft de editor in beeld en noemt de kop de vastgehouden
pad.

![Pads](../../images/screens/pads.png)

## Samples laden

Druk op een kit op **SAMPLE SELECT** om de sample-browser te openen. Druk er nog
eens op om hem te sluiten. De kop toont de pad waarop een bestand wordt geladen
(→ A09), de laatste pad die je aansloeg.

De browser opent de eerste keer bovenaan de kaart. Daarna opent hij waar je hem
liet. Kits, keygroups, audiotracks en de rest houden elk hun eigen map vast.

![De sample-browser](../../images/screens/samples.png)

| Bediening | Actie |
| --- | --- |
| Encoder, **−** / **+** | Ga door de lijst. |
| **K1** (**JUMP**) | Spring door de lijst. |
| **K2** (**END**) | Op een sample: open de trimweergave (zie hieronder). |
| Druk op encoder | Open een map, of laad het bestand op de laatste pad die je aansloeg. De pad behoudt zijn instellingen. |
| **B1** | Ga terug uit een map. Bovenaan sluit **CANCEL** de browser. |
| **B2** | **PREVIEW**: speel elk bestand af als je ernaartoe gaat, zoals **B2** op Chop. Perfect'OS onthoudt deze instelling na een herstart. |
| **B3** | Wissel tussen de kaart (**CARD**) en de fabrieks-samples van de MPC (**INTERNAL**). De toets noemt de andere schijf. Elke schijf houdt zijn map en rij vast. De interne schijf is alleen-lezen. |
| Fader | Het voorluisterniveau. Het verandert ook het bestand dat nu speelt. Perfect'OS onthoudt het niveau na een herstart. |
| **SHIFT** + **B3** | **STAR**: geef het bestand onder de cursor een ster, of haal zijn ster weg. Het lampje van de toets toont of het een ster heeft. |
| **SHIFT** + pad 1-15 | Laad het bestand op de volgende lege pad. Terwijl **SHIFT** ingedrukt is, pulseert die pad (**SHIFT** + Pad 16 opent nog steeds Project). |
| **ERASE** | Verwijder het bestand of de map onder de cursor van de kaart. Perfect'OS vraagt eerst: **B3 DELETE**, **B1 CANCEL**. In **STARRED** of **RECENT**: haal het bestand van die lijst. Het bestand blijft op de kaart. |

### Een sample trimmen voordat je hem laadt

De trimweergave stelt het begin en einde van de sample onder de cursor in voordat
hij op een pad komt. Draai aan **K2** (**END**) op een sample om hem boven de
lijst te openen. Daar is **K1** **START** en **K2** **END**, zoals op Trim, en
**K3** springt naar een ander bestand. Hij toont de hele sample en daaronder een
nauwere weergave rond het punt waaraan je het laatst draaide. Het bestand op de
kaart wordt niet gewijzigd: de pad krijgt het begin en einde.

![Trimmen in de browser](../../images/screens/samples-trim.png)

1. Ga naar een sample en draai aan **K2** (**END**). Dan verplaatst **K1**
   (**START**) het begin.
2. Draai aan de encoder om dat punt in fijnere stappen te verplaatsen.
3. Druk op de encoder om de sample op de laatste pad die je aansloeg te laden,
   met zijn begin en einde ingesteld. **SHIFT** + pad 1-15 laadt hem op de
   volgende lege pad.

Met **PREVIEW** aan speelt het deel dat je houdt eenmaal telkens als je stopt met
het verplaatsen van **START**. Telkens als je stopt met het verplaatsen van
**END**, speelt de laatste seconde ervan.

Zolang de trimweergave open is, speelt een pad het deel dat je houdt, niet zijn
eigen geluid, en wordt hij de pad waarop de druk op de encoder laadt. Geopend
vanuit **LOAD** van Layers komt de sample op de laag in de hand van die pad. Met
**SEQ RECORD**, 16 Levels, Note Repeat of de arp aan spelen pads zoals altijd.

| Bediening | Actie |
| --- | --- |
| **K1** / **K2** | Begin en einde. In de lijst opent **K2** de trimweergave. |
| **SHIFT** + **K1** / **K2** | Zoom in op het begin of het einde, zoals op Trim. Beide openen de trimweergave. |
| **K3** (**JUMP**) | Ga naar een ander bestand. De trimweergave sluit. |
| Encoder | Verplaats het punt waaraan je het laatst draaide, in fijnere stappen. |
| Druk op encoder | Laad de getrimde sample op de laatste pad die je aansloeg. |
| Pad | Speel het deel dat je houdt. De pad wordt die waarop de druk op de encoder laadt. |
| **SHIFT** + pad 1-15 | Laad de getrimde sample op de volgende lege pad. |
| **−** / **+** | Ga naar een ander bestand. De trimweergave sluit. |
| **B1** | Sluit de trimweergave zonder te laden. |
| **ERASE** | Zet het begin en einde terug op de hele sample. **ERASE** + **K1** of **K2**: alleen dat ene. |

In een map komen eerst MPC-kits, dan instrumenten, dan mappen, dan samples.

De eerste twee rijen van `PerfectOS/Samples`, en van de bovenste map van de kaart,
zijn **STARRED** en **RECENT**. Elk toont hoeveel bestanden het bevat. Indrukken
opent er een als een map; **B1** gaat terug.

- **STARRED**: de bestanden waaraan je een ster gaf, op naam. Een bestand met een
  ster toont in elke map een ster.
- **RECENT**: de laatste 16 bestanden die je uit de browser laadde, de nieuwste
  eerst.

Elke rij toont de map waarin zijn bestand staat. Een bestand dat op de kaart is
verwijderd of verplaatst, blijft weg. Perfect'OS bewaart de twee lijsten in
`PerfectOS/Starred.txt` en `PerfectOS/Recent.txt`. Indrukken op een MIDI-bestand
(een notenicoon, **MIDI**) zet zijn noten op de clip van de track in plaats van
de noten die er staan.

**ERASE** verwijdert voorgoed; ongedaan maken brengt een bestand niet terug.

- Een map gaat weg met alles erin.
- Een MPC 3-trackbestand (`.xty`) of programma gaat weg met zijn eigen
  gegevensmap, zodat een auto-gesamplede keygroup helemaal verdwijnt. Om er een
  te verwijderen druk je op **ERASE** bij zijn map in
  `PerfectOS/Samples/Keygroups`, of bij zijn `.xty` erin.
- Een bestand dat het geopende project gebruikt, wordt niet verwijderd (**IN
  USE**). Haal het eerst van zijn pad of track, of open een ander project.
- Alleen bestanden op de kaart kunnen worden verwijderd, en niet de mappen
  bovenaan de kaart of iets in de map `PerfectOS` buiten `PerfectOS/Samples`.
  Plug-ins verwijder je in de plug-in-kiezer, projecten op de Project-pagina.

Zet je samples in `PerfectOS/Samples` op de kaart, of waar dan ook erop.
Perfect'OS leest WAV- (16, 24 of 32-bit), MP3-, FLAC-, Ogg Vorbis- en
AIFF-bestanden, met elke samplefrequentie. Een sample mag tot 6 uur lang zijn.
Eentje die langer is dan 10 seconden speelt van de kaart, niet uit het geheugen:
een WAV rechtstreeks uit zijn bestand, een MP3, FLAC, Ogg of AIFF uit een WAV die
Perfect'OS ervan maakt in `PerfectOS/Cache` op de kaart. Het maken van die WAV
kost een moment de eerste keer dat de sample laadt; latere keren gebruiken hem
opnieuw. Je eigen bestand wordt niet gewijzigd. Zonder kaart, of zonder ruimte
erop, wordt een lange MP3, FLAC, Ogg of AIFF helemaal in het geheugen gelezen.
Rijen van MP3, FLAC, Ogg en AIFF tonen hun formaat rechts. Een rij met een padchip
is een sample die deze kit al speelt. Perfect'OS schrijft ook opnames en
bewerkingen in `PerfectOS/Samples`. Perfect'OS maakt geen mappen bovenaan de
kaart: alles wat het schrijft, staat in `PerfectOS`.

Oudere versies bewaarden samples in een map `Samples` bovenaan de kaart. Die laden
nog steeds. Om de kaart op te ruimen verplaats je wat erin staat naar
`PerfectOS/Samples`: projecten vinden hun samples dan op de nieuwe plek.

Om samples te verplaatsen zonder de kaart eruit te halen sluit je de MPC met USB-C
op een computer aan en open je **http://perfectos.local** terwijl Perfect'OS
draait. Open op **Files** een map en sleep dan bestanden op de lijst of druk op
**Upload**. Druk op een sample om hem in de browser te horen, op de pijl om hem te
downloaden, op de prullenbak om hem te verwijderen. **Folder** maakt een nieuwe
map. **Kit folder** stuurt een hele map, en de `.zip` van een kit of een
MPC-expansion (`.xpn`) kan onderweg worden uitgepakt (zie
[Een kit vanaf de webpagina sturen](projects-and-files.md#een-kit-vanaf-de-webpagina-versturen)).

## Gesamplede instrumenten

Om een instrument over de toetsen te spelen maak je er een
[keygroup-track](instrument-and-midi-tracks.md#keygroup-tracks) voor. Op een kit
laadt de browser een instrument op één pad. Elke rij heeft een toetsenbordicoon
en zijn type rechts.

| Type | Bestanden |
| --- | --- |
| SFZ | `.sfz`, getoond als **SFZ**. Gebieden die door een controller worden gekozen (`locc`, `hicc`, bijvoorbeeld een hi-hat op CC 4) volgen die terwijl je speelt. |
| MPC keygroup-programma | `.xpm` (**XPM**), of `.xty` van MPC 3 (**XTY**) |
| MPC drumprogramma | `.xpm`, `.xty` of de `.xtd` van een MPC 3-drumkit (**XTD**), met een padicoon: indrukken opent **LOAD KIT** (zie [De banken van een MPC-kit laden](#de-banken-van-een-mpc-kit-laden)) |
| MPC-expansion | `.xpn` met een pijl omlaag: installeert in `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), met zijn samples in dezelfde map |
| SoundFont | `.sf2` (**SF2**): opent als een map met presets |
| DecentSampler | `.dspreset` (**DS**): opent met zijn bediening zoals zijn eigen scherm ze instelt |

![Instrumenten in de browser](../../images/screens/samplesinstruments.png)

Een instrument streamt van de kaart. Eentje dat uit WAV-bestanden bestaat, opent
meteen: zijn bestanden worden gespeeld zoals ze zijn. FLAC-, Ogg-, AIFF- en
SoundFont-samples worden de eerste keer gedecodeerd naar `PerfectOS/Cache` op de
kaart, wat bij een grote bibliotheek even kan duren. Daarna opent het instrument
meteen.

Tot 256 instrumentnoten, op alle tracks samen, worden tegelijk van de kaart
gelezen. Daarboven neemt een nieuwe noot de plaats in van de oudste noot die al is
losgelaten, en die dooft weg.

Op een instrumentpad toont de pagina **TRIM** van Stage **ZONES**: de toets- en
velocityzones van het instrument boven een toetsenbord. De toets die je speelt,
kiest de zone. **K1** kiest een zone, **K2** stemt hem en **K3** stelt zijn niveau
in, alleen voor deze pad. Als het instrument iets vraagt wat Perfect'OS niet
speelt, wordt dat op deze pagina genoemd.

Een instrument heeft zijn velocitylagen in zijn zones, dus een instrumentpad heeft
geen pagina **LAYERS**: **B1** stapt door **ZONES**, **TUNE** en **AMP ENV**. Een
instrument op een pad laden verwijdert de lagen van de pad.

![ZONES op een instrument](../../images/screens/triminstrument.png)

Om een instrument op toonhoogte op een kit te spelen gebruik je **16 LEVELS** met
het type Scale of Tune (zie [16 Levels](#16-levels)). Terwijl 16 Levels aan staat,
speelt een MIDI-keyboard het instrument met de **TUNE** van de pad: C4 (toets 60)
speelt het zoals de pad het speelt. In Zones speelt het keyboard het op zijn echte
toonhoogte, zoals de pads doen.

Een project dat vóór de keygroup-tracks is opgeslagen, opent het instrumentpad van
elke kit als een eigen keygroup-track, met zijn noten. Een pad van een MPC
drumprogramma blijft op zijn kit.

## Expansions en covers

De browser toont de coverafbeelding van MPC-expansions, en van andere
geluidsbibliotheken die een afbeelding hebben.

In `PerfectOS/Samples/Expansions` toont hij één expansion tegelijk: zijn cover,
zijn naam, zijn maker, en hoeveel kits (padicoon) en keygroups (toetsenbordicoon)
hij bevat. De stippen tonen waar je in de map bent. Draai aan het wiel **Data** om
erdoorheen te gaan en druk op **Push** om er een te openen. Een expansion zonder
afbeelding toont zijn initialen. Een `.xpn` die nog niet is geïnstalleerd, toont
zijn cover met een pijl omlaag: **Push** installeert hem.

Elke andere map toont dezelfde weergave als minstens de helft van zijn rijen
expansions zijn (mappen met een `Expansion.xml`, of `.xpn`-bestanden), dus packs
die in een eigen map zijn bewaard, zoals `Packs`, tonen ook hun covers. Een map met
samples met één expansion ertussen blijft een lijst.

![De map Expansions](../../images/screens/samplesexpansions.png)

Op een keygroup-track komen expansions met keygroups eerst, en in een map komen
keygroup-programma's vóór kits. Op elke andere track komen kits eerst. Settings >
SCREEN > **Expansions** bepaalt de volgorde van de expansions: **Track type** (zoals
hierboven), **Name** of **Maker** (de maker in de `Expansion.xml` van de expansion,
dan de naam). Track type en Maker vereisen dat elke expansion eenmaal is gelezen:
de eerste keer dat een map opent, wordt hij op naam getoond. Perfect'OS leest elk
programma om een kit van een keygroup te onderscheiden, dus het maakt niet uit hoe
de expansion zichzelf noemt.

In een expansion loopt een band van zijn cover over de lijst. Mappen erin tonen
dezelfde band.

![In een expansion](../../images/screens/samplesexpansion.png)

Met de cursor op een `.xpn` in een andere map toont een blad onder zijn rij zijn
cover, naam, maker, programma's en grootte voordat je hem installeert.

![Een expansion voordat hij is geïnstalleerd](../../images/screens/samplesxpn.png)

De cover verschijnt ook op **LOAD KIT**, naast de gegevens van een keygroup op
**ZONES**, en op de rijen van **STARRED** en **RECENT**, waar hij de plaats
inneemt van de naam van de map. **Screensaver art** van Settings kan hem over het
scherm laten stuiteren (zie [Settings](settings.md#screensaver)).

Waar een cover vandaan komt:

| Wat | Zijn cover |
| --- | --- |
| Een expansion | De afbeelding die zijn `Expansion.xml` noemt, anders een JPEG, PNG of GIF in zijn bovenste map |
| Elke andere map | Een afbeelding genaamd `cover`, `folder` of `artwork` (`.jpg`, `.png` of `.gif`) |
| Een DecentSampler-preset | Zijn achtergrondafbeelding; een map met presets neemt die van de eerste |
| Een bestand | De cover van zijn map, of die van een map erboven binnen `PerfectOS/Samples` |

## Banken

Een bankbestand bewaart banken van je kit, met de instellingen en effecten van
hun pads: één bank van 16 pads, meerdere banken, of elke gevulde bank.
Bankbestanden worden bewaard in `PerfectOS/Samples/Banks`.

### Banken opslaan

1. Open de sample-browser en druk op **SHIFT** + **SAMPLE SELECT**. **SAVE BANK**
   opent met de bank in beeld gekozen.
2. Om een bank toe te voegen draai je naar zijn kaart en druk je erop. Druk nog
   eens om hem weg te laten.
3. Draai naar **SAVE** en druk erop. Geef het bestand een naam en druk op **B3**
   (**SAVE**).

| Kaart | Wat het doet |
| --- | --- |
| **SAVE** | Bewaart de hieronder gekozen banken in één bestand. |
| **WHOLE KIT** | Bewaart elke gevulde bank van de kit in één bestand. |
| **BANK A** tot **BANK H** | De banken van je kit. Indrukken kiest een bank of laat hem weg. Een lege bank kan niet worden gekozen. |

Een kit met één gevulde bank gaat meteen naar de naam. **B1** (**BACK**) sluit het
blad zonder op te slaan.

### Banken laden

- Een bestand met één bank: kies de bank met **PAD BANK** en druk dan in de
  browser op de encoder bij het bankbestand (het icoon met gestapelde lagen). Het
  vervangt de bank in beeld.
- Een bestand met meerdere banken: druk op de encoder erbij. **LOAD KIT** opent,
  waarbij elke bank van het bestand in de bank gaat waaruit hij is opgeslagen
  (`from A`, `from B`). Wijzig de kaarten zoals voor een MPC-kit (hieronder),
  draai dan naar **LOAD** en druk. **WHOLE KIT** zet elke bank van het bestand in
  zijn eigen bank en maakt de andere banken van je kit leeg.

Een bank uit een bestand vervangt alle 16 pads van de bank waarin hij komt.

Een bankbestand noemt zijn samples en bevat ze niet. Staat er een niet meer waar
hij was, dan zoekt Perfect'OS op de kaart naar een bestand met dezelfde naam,
zoals bij een project (zie
[Eerder verplaatste samples](projects-and-files.md#eerder-verplaatste-samples)).
Een sample dat niet meer op de kaart staat, blijft stil.

Op een kit zonder geluiden opent **LOAD KIT** op **WHOLE KIT**: druk nog eens om
alles te laden, of kies banken. Een MPC-kit met één gevulde bank laadt meteen.

![Bankbestanden in de browser](../../images/screens/banks.png)

### De banken van een MPC-kit laden

**LOAD KIT** zet banken van een MPC-drumprogramma (`.xpm` of `.xty`, een padicoon
in de browser) in banken van je kit. Alleen de gevulde pads van het programma
worden geladen: de andere pads en banken van je kit blijven zoals ze zijn.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Kies bank C met **PAD BANK**.
2. Druk op **SAMPLE SELECT**, ga naar de MPC-kit en druk op de encoder. **LOAD
   KIT** opent. **BANK C** leest `from A · 16 pads`: de eerste gevulde bank van de
   kit gaat in de bank in beeld.
3. Om bank B van de kit als jouw bank D toe te voegen draai je naar **BANK D** en
   druk je tot hij `from B` leest.
4. Draai naar **LOAD** en druk (of druk op **B3**, **LOAD**, vanaf elke kaart).
   **B1** (**BACK**) sluit het blad en laadt niets.

De kop toont de gevulde banken van de kit en hoeveel pads elke heeft. Draai aan de
encoder om tussen de kaarten te gaan; druk erop om er een in te drukken.

| Kaart | Wat het doet |
| --- | --- |
| **LOAD** | Zet de hieronder gekozen banken in je kit, als één keer ongedaan maken. |
| **WHOLE KIT** | Laadt het hele programma als de kit van de track, met zijn padkleuren en sends, in plaats van elke pad die je hebt. |
| **BANK A** tot **BANK H** | De banken van je kit. Indrukken stapt door de gevulde banken van het programma, dan geen. |

Een kaart in rood vervangt pads die je al hebt. **B1** (**BACK**) sluit het blad
zonder te laden.

Sommige MPC-kits spreiden de velocitylagen van een geluid over meerdere gekoppelde
pads. Een gekoppelde pad in dezelfde bank wordt de **Pad Link** van de pad op de
pagina **PLAY**. Gekoppelde pads in andere banken geven hun lagen aan de eerste
pad, met hun eigen stemming, volume en pan, zodat alle lagen vanaf die pad
spelen. Een gekoppelde pad in een andere bank met een ander filter, andere envelop
of andere sends blijft weg.

### De send-effecten van een kit

Een pad kan naar een bus sturen (**A** tot **D**) of naar een submix spelen. Als je
zo'n kit uit een ander project of uit een bankbestand laadt, komen de effecten op
die bussen en submixen mee, met hun niveaus, EQ en compressor.

- Alleen de bussen en submixen die de geladen pads gebruiken, komen mee.
- Als je project al dezelfde heeft, gebruiken de pads die. Zo niet, dan komt hij in
  een vrije bus of submix, en de sends van de pads volgen hem. Vrij betekent dat
  hij geen effecten heeft en niets in het project hem gebruikt.
- Als er geen vrij is, blijven de effecten van je project zoals ze zijn. De pads
  spelen zonder dat effect, en een bericht zegt hoeveel (`2 pads dry`).
- Plug-ins op die bussen en submixen komen niet mee (`Plug-ins left out`).

Eén keer **UNDO** neemt de kit en zijn effecten terug.

Om een kit zonder ze te laden druk je op **LOAD KIT** op **B2** (**SEND FX**): zijn
lampje gaat uit. De pads sturen dan naar de eigen bussen van je project. De toets
is er alleen als de kit zulke effecten heeft.

![LOAD KIT met SEND FX](../../images/screens/samplesloadkitfx.png)

Bankbestanden hebben de effecten als je ze met deze versie of een latere hebt
opgeslagen.

### Kit-tempo

Als je een kit laadt, stelt Perfect'OS het tempo van het project in op dat van de
kit, zodat zijn demo speelt op de snelheid waarvoor hij is gemaakt. De kop zegt
bijvoorbeeld **Tempo 92 BPM, as the kit**.

- Het tempo komt eerst uit de naam van de kit: een getal van 60 tot 200 erin, zoals
  in "Funk 92 BPM" of "Boom Bap 90". Bij meerdere telt de laatste.
- Zonder getal gebruikt Perfect'OS het tempo waarop het project van de kit is
  opgeslagen.
- Er verandert niets als de kit geen tempo heeft, als het project er al op speelt,
  of terwijl MIDI clock in het tempo leidt (zie [MIDI en sync](midi-and-sync.md)).

Om terug te gaan naar je eigen tempo stel je het opnieuw in (houd **TAP TEMPO**
ingedrukt voor de pagina Tempo, of houd **SEQ** ingedrukt en draai aan de
encoder).

## Chop

Druk op **CHOP** om de sample van de laatste pad in slices te snijden. De pads
spelen de slices: tik op een pad om zijn slice te spelen en te kiezen. Met Seq
Record aan worden de slices die je tikt opgenomen (zie
[Slices opnemen](#slices-opnemen)). Druk nog eens op **CHOP** om terug te gaan
naar **TRIM**. Chop werkt niet op een gesampled instrument.

![Chop](../../images/screens/chop.png)

| Bediening | Actie |
| --- | --- |
| **K1** / **K2** | Begin / einde van de gekozen slice. |
| **K3** | Choptype: Threshold, Regions, Beats, Manual of Auto. Een sample zonder slices opent op het type dat je het laatst koos. |
| **SHIFT** + **K3** | De hoeveelheid voor dat type: drempel, aantal slices of verdeling. Op Auto: **SLICES**. |
| Encoder | Verplaats het begin van de gekozen slice in fijne stappen (zijn einde na **K2**). |
| **SHIFT** + encoder | Verplaats die snede naar de volgende of vorige hit. |
| **−** / **+** | De slice ervoor / erna. |
| **SHIFT** + **K1** / **K2** | Zoom in op het begin / einde van de slice. |
| **PAD BANK** | De volgende 16 slices op de pads (A: 1–16, B: 17–32, tot H). **SHIFT** + **PAD BANK**: de 16 ervoor. Op het blad **TO PADS**: de bank waarin de slices beginnen. |
| **B1** (**CANCEL**) | Verlaat Chop en zet de slices terug zoals ze waren toen je hem opende, ook in het WAV-bestand van de sample. De pads worden niet gewijzigd. **UNDO** brengt de sneden terug. Terwijl **CLEAN** scheidt, breekt **B1** het af. Om de sneden te houden verlaat je met **CHOP** of een andere pagina. |
| **B2** (**PREVIEW**) | Zet het horen van een snede nadat je hem verplaatst aan of uit. De LED toont aan. Niet op Auto, waar **B2** **CLEAN** is. |
| **B3** (**TO PADS**) | Indrukken: zet de slices meteen op pads, met je laatste keuze. Ingedrukt houden: open het blad **TO PADS** om Poly, Mono, Thru of Kit, de bank en de clip te kiezen. |
| **SHIFT** + **B1** (**EXTRACT**) | Bewaar de slice als een nieuw bestand in `PerfectOS/Samples/Edits` en zet hem op de volgende lege pad. **SHIFT** + **ERASE** doet hetzelfde. |
| **SHIFT** + **B2** (**SPLIT**) | Splits de slice in tweeën. |
| **SHIFT** + **B3** (**MERGE**) | Voeg de slice samen met die ervoor. |
| **ERASE** + pad | Haal een slice eruit: hij voegt zich bij die ervoor (die van pad 1 bij die erna), en de pads erna schuiven een plaats op. **ERASE** los haalt de gekozen slice eruit. |
| **ERASE** + **CHOP** | Haal elke snede eruit. |

Elke snede landt op een nuldoorgang, en elke slice fadet in en uit over 2 ms, zodat slices niet klikken. Als een snede in bas of ruis toch klikt, stel dan een langere fade in bij Settings > PADS > **Slice fade**.

De pad van een slice speelt hem met de stemming en Warp van de gechopte pad, zoals
hij speelt zodra hij op een pad staat. Een Manual-opname speelt de sample op zijn
eigen snelheid.

Met meer dan 16 slices tonen de pads de bank van de gekozen slice. De banklampjes
en de kop (**BANK B**) tonen welke. Een slice kiezen met **−** / **+** verplaatst
de pads naar zijn bank.

### Een snede corrigeren

1. Tik op de pad van de slice. Hij speelt eenmaal en zijn begin is gekozen: de
   bredere lijn, met **START** linksonder.
2. Draai aan de encoder om het begin te verplaatsen. Het scherm zoomt in op de
   snede. Als je stopt, hoor je de snede eenmaal, van vlak ervoor tot in de slice
   (met **B2** **PREVIEW** aan).
3. Om de snede van hit naar hit te laten springen houd je **SHIFT** ingedrukt en
   draai je aan de encoder. De hits zijn de kleine streepjes langs de onderkant
   van de golfvorm.

![Een snede corrigeren, ingezoomd](../../images/screens/chopfine.png)

- Om het einde van de slice te verplaatsen draai je aan **K2**. De encoder
  verplaatst dan het einde (**END**) tot je een andere slice kiest. Je hoort de
  laatste seconde van de slice.
- Een sprong blijft tussen de sneden aan beide kanten. Als er die kant op geen hit
  meer is, blijft de snede waar hij is.
- De volgende pad, **−** / **+** of **K1** / **K2** zoomen weer uit. **SHIFT** +
  **K1** / **K2** stellen een eigen zoom in, die blijft.

### Choptypes

**Threshold-chop**: snijdt bij elke hit die minstens zo sterk is als de drempel
(0–100 %: hoe hoger, hoe minder slices). Een hit is een verandering in het geluid:
een drum, een hi-hat boven een aangehouden noot, of een akkoordwisseling op
hetzelfde volume. Elke snede landt vlak vóór de attack van de hit.

**Regions-chop**: snijdt het gebied in 2 tot 64 gelijke slices.

**Beats-chop**: Perfect'OS vindt het eigen tempo van de sample en waar zijn beats
vallen als hij laadt. Beats snijdt elke verdeling een slice: 1/16, 1/8, 1/4 (één
beat), 1/2, 1 maat, 2 maten of 4 maten (een maat volgt de maatsoort van het
project). Het telt vanaf de beat die het dichtst bij het begin van het gebied
ligt, dus een opmaat vóór de eerste beat krijgt een eigen slice. Een vrije intro of
een vrij einde zonder vaste beat blijft één slice. Het tempo staat rechtsboven.
Elke snede landt op de hit op die plek, als die er is. Om op de maat te snijden
stel je het begin van het gebied vlak bij de eerste beat van de maat in. Een sample
zonder vaste beat gebruikt het tempo van het project.

**Auto-chop**: Perfect'OS bepaalt wat de sample is en snijdt hem daarop af. Wat hij
vond, staat rechtsboven:

- **DRUMS**: een vaste beat, geleid door drums.
- **MUSIC**: een vaste beat, geleid door noten of akkoorden.

  Beide worden gesneden op de beats die Perfect'OS in de sample vindt, elke snede
  op de hit daar: elke beat, elke 2, 4, 8 of 16 beats, of achtsten (elke beat, en
  zijn sterkste hit halverwege naar de volgende), wat het dichtst bij **SLICES**
  komt. Het tempo wordt ook getoond.
- **SHOTS**: losse geluiden met stilte ertussen. Eén slice voor elk geluid. Elke
  slice eindigt waar zijn geluid eindigt, en de stilte blijft weg.
- **HITS**: al het andere. Een snede op de sterkste hits, over het gebied
  verspreid, minstens 150 ms uit elkaar.

**SHIFT** + **K3** stelt **SLICES** in: 8, 16 (om mee te beginnen), 32 of 64, het
aantal slices waarop Auto mikt. SHOTS maakt altijd één slice voor elk geluid. Geen
slice is korter dan 80 % van een achtste noot (150 ms waar geen beat is), en Auto
houdt zijn sneden zover van je handsneden.

**B2** (**CLEAN**) op Auto vindt de sneden op alleen de drums van de sample. De
eerste keer scheidt Perfect'OS de sample zoals **STEMS** doet (met **BEST** uit:
ongeveer 15 seconden voor 13 seconden geluid); de kop toont **SEPARATING** en de
resterende tijd, en **B1** (**CANCEL**) breekt het af. Dan toont het plaatje de
drumstem en worden de sneden erop gevonden, zodat ook hits onder akkoorden of een
stem meetellen. De pads spelen nog steeds de sample, en **KIT** legt de drumstem
neer. Druk nog eens op **B2** om op de sample te snijden. De vier stems blijven in
`PerfectOS/Samples/Stems`.

Een chop bevat maximaal 128 slices: als een type er meer nodig heeft, loopt de
laatste slice door tot het eind, en Perfect'OS zegt dat.

### Manual-chop

Manual snijdt waar je op de pads tikt terwijl de sample speelt.

![Een Manual-opname](../../images/screens/chopmanual.png)

1. Zet **K3** op Manual. De sneden die de andere types maakten, worden eruit
   gehaald; je handsneden blijven (zie [Handsneden](#handsneden)). Zonder sneden
   knippert pad 1 rood. Om opnieuw te beginnen op een chop met sneden druk je op
   **ERASE** + **CHOP**.
2. Tik op pad 1. De sample speelt en pad 2 knippert rood.
3. Tik op de rode pad bij elke hit waar je wilt snijden. Het rood gaat door naar
   de volgende pad. Na pad 16 schakelen de pads naar bank B en knippert zijn pad 1
   rood, tot bank H (128 slices).
4. Laat de sample tot het eind spelen. De opname is klaar en de pads spelen de
   slices.

- Terwijl de opname speelt, snijdt alleen de rode pad. Elke snede verplaatst zich
  naar de sterkste hit vlak vóór je tik.
- Tik op een verlichte pad om terug te gaan: de sample speelt weer vanaf die slice,
  en de sneden erna worden eruit gehaald.
- Om een opname voor het eind te stoppen druk je op een andere knop, draai je aan
  een draaiknop of verlaat je Chop. Het rood blijft op de volgende pad: tik erop om
  vanaf de laatste snede door te spelen.
- Undo (**SHIFT** + **−**) neemt een hele opname terug.

### Handsneden

Een snede die je maakt of verplaatst met **K1**, **K2**, de encoder, **SHIFT** +
**B2** (**SPLIT**) of een Manual-opname is een handsnede. Handsneden blijven als je
het choptype, de drempel, de verdeling of het aantal slices wijzigt. Ze worden in
de kleur van de track getoond met een lipje erboven. Een snede die je eruit haalt
met **ERASE** of **SHIFT** + **B3** (**MERGE**) blijft eruit. Waar een automatische
snede vlak naast een handsnede zou landen, wint de handsnede en blijft er geen
splinter over. **ERASE** + **CHOP** haalt ook de handsneden eruit.

### Slices op pads

Druk op **B3** (**TO PADS**) om de slices meteen op pads te zetten, met de keuze
die je de vorige keer maakte, vanaf de eerste lege pad. Stage opent en een bericht
zegt waar ze heen gingen, hoeveel en hoe ze spelen, zoals **B01 · 12 POLY**; met
**CLIP** aan staat de geschreven clip in plaats van hoe ze spelen: **B01 · 12 →
A2**. **UNDO** neemt het terug. Om eerst te kiezen houd je **B3** ingedrukt:

1. Houd **B3** (**TO PADS**) ingedrukt. Het blad toont het aantal slices en de
   eerste lege pad waarop ze komen, zoals **from A05**. Het begint op je laatste
   keuze.
2. Om in een andere bank te beginnen druk je op **PAD BANK** (**SHIFT** + **PAD
   BANK** voor de bank ervoor). Het blad toont de eerste lege pad vanaf pad 1 van
   die bank, zoals **from C01**.
3. Draai aan de encoder naar **POLY**, **MONO**, **THRU** of **KIT**:
   - **POLY**: slices spelen over elkaar.
   - **MONO**: één slice tegelijk. De slices delen een mutegroep.
   - **THRU**: één slice tegelijk, en elke speelt door tot het eind van het
     gebied, zodat de pad van een slice de loop vanaf daar voortzet.
   - **KIT**: één pad per geluid. Slices die hetzelfde klinken (bijvoorbeeld de
     kicks van een break) delen één pad, dat de langste ervan krijgt. Kicks komen
     eerst, dan snares, hats en de rest. De hats delen een mutegroep. De kaart toont
     hoeveel geluiden er zijn.
4. Druk op de encoder. De slices komen op de lege pads vanaf die pad, en Stage
   opent.

Gevulde pads worden overgeslagen: de slices gaan eromheen. Als er vanaf de bank
geen lege pad is, toont het blad **FULL FROM C01** en blijft open.

**B1** (**BACK**) sluit het blad. MONO, THRU en de hats van KIT gebruiken de
mutegroep van de gechopte pad, of de eerste vrije. Slices die op pads zijn gezet,
behouden de stemming, Warp, mutegroep en andere instellingen van de gechopte pad.
Met Warp op Seq en een aantal beats ingesteld behoudt elke slice het tempo dat die
beats aan de gechopte pad geven, zodat hij op dezelfde snelheid speelt.

De kaart **CLIP** zet de clip aan of uit (druk erop met de encoder). Als hij aan
staat, schrijft TO PADS ook een clip met een noot voor elke slice waar hij valt,
zodat **PLAY** je de loop teruggeeft, nu op pads die je kunt wijzigen. Met KIT
speelt de noot van elke slice de pad van zijn geluid. De clip gaat in de clip van
de track als die leeg is, anders in de eerste lege, die dan speelt. De noten volgen
hoe de pads spelen: met Warp of Follow op het eigen tempo van de loop, anders zoals
opgenomen. Undo neemt de pads, de clip en welke clip speelt in één stap terug. Als
Seq Record aan staat, zet TO PADS hem eerst uit, zodat het opnemen een eigen stap
ervoor is.

### Slices opnemen

Je kunt slices rechtstreeks vanuit Chop in een clip opnemen, zoals op de standaard
MPC Sample. De pads van de kit blijven zoals ze zijn: er wordt geen pad voor een
slice genomen.

1. Kies de pad en druk op **CHOP**.
2. Druk op **SEQ RECORD**, dan op **PLAY**.
3. Tik op de slicepads. Elke slice speelt met het eigen geluid van de pad
   (stemming, envelop, filter, effecten) en wordt opgenomen als een noot van die
   pad. Een noot is zo lang als je zijn pad ingedrukt houdt. **PAD BANK** bereikt
   slices 17–128.
4. Druk nog eens op **SEQ RECORD** om het opnemen te stoppen.

Zolang Seq Record uit staat of de transport gestopt is, spelen de pads alleen de
slices, zoals voorheen. Tijdens een Manual-opname snijden de pads nog en wordt er
niets opgenomen.

Een opgenomen slicenoot speelt zijn slice zoals de chop nu is. Als je een snede
verplaatst met **K1**, **K2** of de encoder, volgen de noten op die slice hem. Op
Step Edit en Roll toont de noot zijn pad en slice, zoals **A05 · 5**. Een slicenoot
op een slice die de chop niet meer heeft, is stil.

Het choptype of de hoeveelheid wijzigen, **SPLIT**, **MERGE**, **ERASE** + pad en
**ERASE** + **CHOP** veranderen welk deel van de sample een slicenummer speelt. Als
opgenomen slicenoten de slices gebruiken die zouden veranderen, zegt Perfect'OS
hoeveel er van geluid veranderden (`3 slice hits changed`), één keer per bezoek aan
Chop. Undo (**SHIFT** + **−**) neemt de wijziging terug.

Een MPC 3-export zet elke slice die wordt gespeeld op een vrije pad van de kit en
verplaatst zijn noten daarheen, zoals TO PADS zou doen. Als de kit geen vrije pad
meer heeft, spelen de noten de hele pad, en Perfect'OS zegt hoeveel.

### Slices in het WAV-bestand

Zoals op de MPC horen slices bij de sample en worden ze in zijn WAV-bestand
opgeslagen. Perfect'OS slaat daar ook het choptype, zijn hoeveelheid en je
handsneden op, zodat ze na een herstart bewaard blijven. Als je de slices wijzigt,
schrijft Perfect'OS ze terug in het WAV-bestand, zodat de MPC en andere projecten
die het bestand gebruiken dezelfde slices zien. Slices die op een MPC zijn gemaakt,
laden met het bestand, uit een MPC-project of uit de sample-browser. Ze openen als
een Manual-chop, waarbij elke snede een handsnede is. **CHOP** op elke pad van een
gechopte sample toont zijn slices, met de slice van de pad gekozen. Een sample die
geen WAV-bestand is, behoudt zijn slices alleen zolang het project open is.

Elke slice heeft zijn eigen begin en einde, dus gaten tussen slices blijven.
**K1** of **K2** verplaatst een rand alleen over een gat, en verplaatst beide
slices waar twee slices elkaar raken.

## Een sample opnemen

Druk op een kit op **SAMPLE RECORD** om **Record** te openen.

![Record](../../images/screens/record.png)

1. Gebruik **K1** om de bron te kiezen, **K2** de lengte (Free, Seq, 1–16 maten, of
   24 tot 128 maten) en **K3** de drempel.
2. Tik op een pad, of druk op de encoder om op de eerste lege pad op te nemen. Het
   opnemen begint bij de drempel, of als de clip rondkomt als de lengte Seq is. Om
   meteen te beginnen druk je nog eens op de encoder.
3. Tik tijdens de opname op andere pads om hem daar te snijden.
4. Om te stoppen tik je nog eens op de pad, druk je op **STOP** of druk je op de
   encoder. Om te stoppen en **TRIM** te openen druk je op **SAMPLE RECORD**.

Opnames worden bewaard in `PerfectOS/Samples/Recorded`. Met een kaart kan een
opname tot 6 uur duren; zonder 60 seconden. Met de lengte Free eindigt een opname
ook vanzelf na een stille periode.

Op Record stelt **B1** (**MONITOR**) het monitoren in, opent **B2** (**FX**) de
effecten van de ingang, en opent **B3** (**PRINT**) het blad PRINT om
[de track te bevriezen](tracks.md#een-track-bevriezen).

Record is ook de ingangspagina. **SHIFT** + **SAMPLE** (Input Config, zoals
opgedrukt) opent hem; **SHIFT** + **SAMPLE** nog eens gaat terug. Vóór een opname,
en een moment terwijl je aan **K1** draait, toont de pagina de ingangen als
aansluitingen: de bron in gebruik gloeit, met zijn kanten (MONO, L + R, L, R) en een
lijn naar de meter. Na een opname toont hij de opname. **K1** bron: Mic, Rear (L, R
of beide), USB (L, R of beide), Resample, of elke track met geluid. **K2** lengte,
**K3** drempel, **SHIFT** + **K3** gain. Met een track als bron neemt **SHIFT** +
**K1** hem op **Post FX** (met zijn effectketen) of **Pre FX** op. Op een track die
geen kit is, spelen de pads de track.

Terwijl Record wacht, pulseert de pad waarop de druk op de encoder opneemt. Met
**SHIFT** ingedrukt pulseert de pad waarop Audio Recall komt. Een opname op een
pad die een geluid had, geeft hem de standaardinstellingen; het bericht zegt
**pad reset**, en **UNDO** brengt ze terug.

- **B1** (**MONITOR**): Off, Auto of On. Je hoort de ingang even hard als de
  opname zal terugspelen. Mic kiezen terwijl de luidspreker speelt, zet Monitor op
  Off; een andere bron kiezen zet het terug op wat het was. Met een aangesloten
  koptelefoon of line out blijft Monitor zoals het is. Terwijl de microfoon wordt
  gemonitord, valt de luidspreker stil.
- **B2** (**FX**): open de effecten van de ingang, tot zes effecten en plug-ins. De
  LED brandt zolang er zijn. Daar komt **B1** (**RECORD**) terug, is **B2**
  **MONITOR** en neemt **B3** (**REC WET**) opnames met de effecten op. Zie
  [Gitaar spelen via effecten](mixer-and-effects.md#gitaar-spelen-via-effecten).
- **SHIFT** + **B2** (**KNOB FX**): laat Knob FX op de ingang draaien. Het zet Knob
  FX aan als hij uit staat. Met **SHIFT** ingedrukt brandt de LED zolang Knob FX op
  de ingang te horen is. Je hoort hem terwijl de ingang wordt gemonitord, en hij
  wordt opgenomen.

De microfoon en de achterste ingangen kunnen niet tegelijk worden gebruikt.
Terwijl een MIDI-track de achterste ingangen gebruikt, of een Looper-loop wacht op,
opneemt of overdubt een opname ervan, toont de bron Mic **IN USE**, is stil en
neemt niet op. Terwijl er een de microfoon gebruikt en geen de achterste ingangen,
toont Rear op dezelfde manier **IN USE**. Een loop die leeg is, speelt of gestopt is,
houdt zijn ingang niet vast.

![Record vóór een opname: de ingangen](../../images/screens/inputconfig.png)

Om een track van Perfect'OS te samplen kies je **Track** als bron. Tijdens de
opname spelen de pads die track.

Op een plug-in-, keygroup- of MIDI-track neemt **SAMPLE RECORD** in plaats daarvan
als noten op wat je speelt. Zie
[Neem een instrument of een stem op als noten](instrument-and-midi-tracks.md#neem-een-instrument-of-een-stem-op-als-noten).

## Audio Recall en Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): de ingang wordt altijd in een
  buffer opgenomen. Audio Recall zet de laatste frase op de volgende lege pad na de
  laatste pad die je aansloeg (op Record pulseert hij terwijl **SHIFT** ingedrukt
  is). De buffer is 25 seconden lang; stel **Recall length** in Settings
  (**SAMPLING**) in op 1, 2 of 4 minuten voor meer. Een langere buffer kost meer
  geheugen (4 minuten op 48 kHz: ongeveer 92 MB), en een nieuwe lengte start de
  buffer leeg. Op een plug-in-, keygroup- of MIDI-track wordt de frase noten in
  een clip.
- Met **Resample** als bron van Input Config neemt de buffer de mix vóór **MAIN
  VOLUME** op: de spelende clips, effect- en samplewijzigingen terwijl je ze
  maakt, en een ingang die je monitort via een audiotrack, een loop of de
  **AUDIO**-ingang van een MIDI-track. Het geluid van een computer via USB-C zit er
  alleen in met **USB-C in** op **Tracks** (Settings, **AUDIO**): **Direct** speelt
  het rechtstreeks naar de jacks.
- **Resample** (**SHIFT** + **Pad 11**, dan een pad): neemt de gekozen clip met
  elke spelende track op de pad die je indrukt op. Een pad die een geluid had,
  krijgt de standaardinstellingen (**pad reset**; **UNDO** brengt ze terug). Op de
  pagina Song neemt het de song op. Op een plug-in- of MIDI-track opent **SHIFT** +
  **Pad 11** in plaats daarvan **AUTO SAMPLE** (zie
  [Een plug-in auto-samplen](instrument-and-midi-tracks.md#een-plug-in-auto-samplen)).
- **Trim Sample** (**SHIFT** + **Pad 13**): bewaar het gebied van de pad als een
  nieuw bestand in `PerfectOS/Samples/Edits` en zet de pad op het geheel.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): bewaar de pad als een nieuwe
  sample voor elk project. Typ een naam en druk op **B3** (**SAVE**). Het
  WAV-bestand komt in `PerfectOS/Samples`, met een nummer als die naam bezet is.
  Zijn lagen, tune, warp, envelopes, filter, Cloud en eigen effecten zitten in het
  bestand, alsof hij één keer op volle velocity is geslagen. Volume, pan en sends
  niet. De pad zelf verandert niet. Het bestand van een loopende pad speelt de
  loop twee keer: zet **LOOP** weer aan waar je het gebruikt. Een pad langer dan
  2 minuten wordt zonder zijn instellingen bewaard.

## Stems

Stems scheidt de sample van een pad in vier nieuwe samples: zijn drums, zijn bas,
zijn muziek (alle andere instrumenten) en zijn zang.

1. Kies de pad en open **TRIM**.
2. Druk op **SHIFT** + **B3** (**STEMS**). Het blad STEMS toont de lege pads waarop
   de stems komen, de lengte van de sample en hoe lang het werk duurt. **STEMS** in
   het Menu op Stage opent hetzelfde blad.
3. **B2** (**BEST**) staat eerst aan: de stems worden tot 16 kHz gescheiden, in twee
   rondes. Zet het uit voor een werk dat ongeveer drie keer sneller gaat en tot 11
   kHz in één ronde scheidt; de hoge tonen daarboven worden verdeeld zoals de band
   eronder.
4. **K1** (**MAKE**) bepaalt wat je krijgt. Het blad onthoudt je keuze:
   - **4 stems**: drums, bas, muziek en zang, elk een pad.
   - **Vocals + instr.**: de zang op één pad, en de drums, bas en muziek samen op
     de volgende (de instrumentale versie).
   - **Vocals** of **Instrumental**: alleen dat, op één pad.
   - **Drums + rest**: de drums op één pad, en al het andere samen op de volgende.
5. Druk op **B3** (**SEPARATE**) of **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS die zang en een instrumentale versie maakt](../../images/screens/stemstwo.png)

Met **BEST** aan duurt een sample van 13 seconden ongeveer 40 seconden en een sample
van 60 seconden minder dan 2 minuten; met het uit ongeveer 15 en 40 seconden. Je
kunt het blad verlaten en blijven spelen terwijl het werk loopt. Om het te stoppen
druk je op het blad op **B1** (**CANCEL**).

Als het werk klaar is, staan de stems op de volgende lege pads na de pad van de
sample. Elke speelt zoals de pad van de sample speelt: hetzelfde begin, einde, loop,
dezelfde stemming, warp, envelop en filter, en dezelfde slices in Chop. Samen
gespeeld geven alle delen de sample terug. Eén keer Undo verwijdert ze allemaal. De
bestanden staan in `PerfectOS/Samples/Stems`.

Stems heeft een sample van een seconde of meer nodig en een lege pad op de track
voor elk deel. Het werkt niet op een gesampled instrument. **BEST** heeft meer
geheugen nodig: als een lange sample niet past, zegt de melding **MEMORY FULL**, of
**BEST OFF FITS** als hij met **BEST** uit past.

## 16 Levels

Tik op **16 LEVELS** om de laatste pad (of de laatste noot van een plug-in-track)
over alle 16 pads te spreiden. Tik er nog eens op om terug te gaan. 16 Levels heeft
geen eigen pagina: de pagina in beeld blijft.

Houd **16 LEVELS** ingedrukt om het vanaf elke pagina in te stellen. De kaarten
tonen **LEVELS** (het type) en zijn twee uiteinden, **LOW** en **HIGH**.

![16 LEVELS ingedrukt houden: Velocity](../../images/screens/levels.png)

Draai aan **K1** terwijl je **16 LEVELS** ingedrukt houdt, of druk op **SHIFT** +
**16 LEVELS**, om het type te kiezen:

- **Velocity**: elke pad speelt harder, van pad 1 tot pad 16.
- **Filter** (kits): elke pad opent het filter verder.
- **Tune**: elke pad speelt een halve toon hoger. De oorspronkelijke toonhoogte
  staat op pad 4.
- **Scale**: elke pad speelt de volgende noot van de toonladder van het project.
  **K2** (**ROOT**) stelt de grondtoon in, **K3** (**SCALE**) de toonladder.
- **Zones** (een pad met een instrument): elke pad speelt één toets die in het
  instrument een geluid heeft, de laagste op pad 1, zodat een drum- of
  percussie-instrument elke hit op een pad heeft. Toetsen zonder geluid worden
  overgeslagen. Bij meer dan 16 toetsen houd je **16 LEVELS** ingedrukt en druk je
  op **−** / **+** voor de volgende 16. Op een instrument met één geluid per toets,
  zoals een drumkit, opent 16 Levels in Zones als Scale of Tune was gekozen.
- **Chords**: elke pad speelt een akkoord van de akkoordenreeks van de track, met de
  ene sample van de pad op elke noot van het akkoord. Houd **16 LEVELS** ingedrukt
  en draai aan de encoder om een reeks van de kaart te kiezen: die van Perfect'OS
  zelf in `PerfectOS/Progressions`, en de `.progression`-bestanden van
  MPC-expansions. **K2** (**KEY**) verplaatst de reeks naar een andere toonsoort en
  **K3** (**VOICING**) bepaalt hoe de noten worden gespreid. Een kit speelt de eerste
  16 akkoorden; pads zonder akkoord blijven donker. Op een instrumenttrack zijn de
  akkoorden die van de bank in beeld, zoals op de indeling Prog van de pagina Keys.

Terwijl je **16 LEVELS** ingedrukt houdt, zijn **B1**–**B3** zijn toetsen. Ze
veranderen met het type:

| Type | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Elk type behalve Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** en **CHORDS** kiezen dat type en zetten 16 Levels aan, in één druk.
- **FILE** toont de reeksbestanden op de kaart, één map tegelijk: eerst de mappen,
  dan de bestanden. Het opent op de map van het bestand dat de track speelt. Draai
  aan de encoder naar een map en druk erop, of druk op **B3** (**OPEN**), om te zien
  wat erin zit. **B1** (**BACK**) gaat een map omhoog; bovenaan sluit het de lijst
  en laat de reeks zoals hij was. Draai aan de encoder naar een bestand en druk
  erop, of druk op **B3** (**PICK**). Het bestand dat de track speelt, heeft een
  vinkje. Je eigen reeksen en hun mappen staan bovenaan, met **Progressions** (de
  map `Progressions` van de kaart) en **Expansions**. Je kunt **16 LEVELS**
  loslaten terwijl de lijst open is.
- **SET** maakt een eigen akkoord. Tik op de pad waarop het akkoord komt. Dan
  stellen **K1** (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 enzovoort) en **K3**
  (**INVERSION**) het in; tik op de pad om het te horen. **B3** (**DONE**) bewaart
  de reeks en wacht op de volgende pad. **B1** (**BACK**) zet het akkoord terug
  zoals het was; nog eens ingedrukt verlaat het SET. Een track zonder reeks begint
  een nieuwe, genaamd Mine 1, Mine 2 enzovoort, in `PerfectOS/Progressions`. Een
  reeks uit een andere map wordt daar als kopie bewaard.

Met Chords aan toont **16 LEVELS** ingedrukt houden het akkoord van elke pad,
uitgelegd als de pads. De eerste chip van de kop leest **CHORDS** op elke pagina
zolang de pads akkoorden spelen.

Voor Velocity, Filter en Tune stelt **K2** (**LOW**) de waarde van pad 1 in en
**K3** (**HIGH**) die van pad 16. Houd **16 LEVELS** ingedrukt en druk op **−** /
**+** om het octaaf te wijzigen in Scale, Tune en Chords. Loslaten na een houd zet
16 Levels niet aan of uit.

In Scale en Chords speelt een sample met één noot, zoals een basnoot, een
gezongen noot of een synthnoot, vanaf die noot, zodat pad 1 de grondtoon van de
toonsoort speelt. Een akkoordstoot speelt vanaf de grondtoon van zijn akkoord.
Perfect'OS vindt de noot als de sample wordt geladen of opgenomen. Een drum of een
frase speelt alsof het een C was, net als de samples van projecten die met oudere
versies zijn opgeslagen.

Terwijl 16 Levels aan staat op een kitpad, speelt een MIDI-keyboard die pad op elke
toets. Op een sample met één noot speelt elke toets zijn eigen noot. Op andere
samples en op een instrument speelt C4 (toets 60) de sample zoals de pad hem speelt,
met de **TUNE** van de pad. In Zones speelt een instrument op zijn echte
toonhoogte.

![16 LEVELS ingedrukt houden: Scale](../../images/screens/levelsscale.png)

## Loop, reverse en Note On

Deze werken vanaf elke pagina op de laatste pad:

- **LOOP**: de loop van de pad. Elke druk gaat naar de volgende: **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP**: speel de pad omgekeerd.
- **SHIFT** + **CHOP**: wissel tussen Note On (speelt zolang hij ingedrukt is) en
  One Shot.
- **SHIFT** + **Pad 15** (Warp): Time stretch of Pitch voor de kit.

**On** speelt tot **END** en gaat weer rond vanaf het looppunt.

**Ping-pong** speelt tot **END**, terug naar het looppunt en weer omhoog. De
keerpunten hebben geen crossfade nodig, dus **SHIFT** + **K3** op **PLAY** is
leeg.

**Quantum** houdt het einde van het geluid vast. De attack en decay spelen zoals
opgenomen, daarna gaat de staart door op het niveau dat hij had, zolang de pad
speelt: tot je loslaat bij Note On, tot je de pad nog eens slaat bij One Shot.
Gebruik het om van een basnoot, een akkoord of een bekken een aangehouden geluid
te maken.

- **END** op **TRIM** bepaalt waar de staart wordt vastgehouden. Zet het eerder
  voor een luidere, helderdere staart.
- Perfect'OS vindt de loop zelf, en opnieuw als je **START** of **END**
  verplaatst. **TRIM** toont het vastgehouden deel als een band. Het bestand van
  de sample verandert niet.
- Een geluid zonder staart om vast te houden, zoals een korte hit, toont
  **No loop** en speelt één keer. Een omgekeerde pad en een met **CLOUD** aan ook.
- Bij een pad met lagen wordt alleen laag 1 vastgehouden.

**TRIM** toont linksonder de loop van de pad: een ring voor **On**, twee pijlen
voor **Ping-pong**, **∞** voor **Quantum**. Een MPC 3-project dat vanuit Song is
geëxporteerd, heeft beide als gewone loops.

![TRIM: a Quantum loop holds the tail](../../images/screens/trimquantum.png)

---

Vorige: [Tracks](tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Plug-ins](plug-ins.md)
