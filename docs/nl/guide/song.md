# Song

Vorige: [Sequencing](sequencing.md) · [Inhoud](../GUIDE.md) · Volgende: [Looper](looper.md)

Druk op **SHIFT** + **Pad 12** om **Song** te openen. Druk er op Song nog eens
op om hem te sluiten. De eigen toetsen van Song blijven zijn acties: **B1**
(**EXPORT**), **B2** (**MUTE**) en **B3** (**PLACE**, of **DUPLICATE** op een
clip). Elke track heeft een baan. Elke baan bevat kopieën van de clips van die
track, op de tijdlijn geplaatst. Op deze pagina is een geplaatste kopie een
clip, en de eigen clip van de track die hij speelt (A1 tot H16, die op Clips)
is zijn bronclip. De kop toont de maat en tijd van de cursor, en de loop.

![Song](../../images/screens/song.png)

| Bediening | Actie |
| --- | --- |
| Encoder | Verplaats de cursor een maat. |
| Pads | Kies een baan. Een lege track opent zijn [kaarten voor een nieuwe track](tracks.md#een-nieuwe-track-maken) en komt dan terug naar Song. |
| **K1** | Zoom (4–64 maten). |
| **K2** / **K3** | De bronclip en lengte (1–128 maten) van de volgende clip, of die van de clip onder de cursor. **K2** gaat langs de bronclips van de track die noten bevatten en de eerstvolgende lege (A1, A2 … H16). |
| **PAD BANK** | Toon alle 16 tracks tegelijk, of weer de banen van de gekozen track. Als alle tracks getoond zijn, werken kopiëren, plaatsen en wissen van een loopbereik op elke track. |
| **B3** | Plaats een clip met de bronclip op **K2** en de lengte op **K3** bij de cursor. De cursor gaat naar het eind van de clip, waar de volgende komt. Op een clip: dupliceer hem achter zichzelf, met de cursor op de kopie. |
| **B2** (**MUTE**) | Demp de clip of haal de demping weg. Het lampje van de toets brandt zolang de clip gedempt is. |
| **SHIFT** + **B2** (**MOTION**) | Open de bronclip op de pagina Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Geef de clip een eigen kopie van zijn bronclip. |
| **SHIFT** + **B1** (**JAMS**) | De jams die je buiten Song speelde, om achter het eind van de song te zetten (zie [Jam capture](#jam-capture)). |
| Druk op encoder | Open de noten van de clip: Roll, of Step Edit op een kit. Op lege tijd: plaats een clip, zoals **B3** doet. Met een deel in de hand: plaats het bij de cursor. |
| Encoder ingedrukt gehouden | Het Menu, met **COPY PART** (zie [Secties](#secties)) en, op een clip, **MOVE CLIP** (zie [Een clip verplaatsen](#een-clip-verplaatsen)). |
| **CHOP** | Splits de clip bij de cursor. |
| **ERASE** | Verwijder de clip. Met een loopbereik: haal zijn maten eruit (zie [Secties](#secties)). |
| **SHIFT** + **ERASE** | Kopieer de clip, achter zichzelf geplaatst. Met een loopbereik: kopieer zijn maten. |
| **NOTE REPEAT** | Herhaal de clip tot de volgende marker. |
| **LOOP** | Druk erop bij de eerste maat, verplaats de cursor, druk erop bij de laatste maat: dat is de loop. Op een clip: druk er twee keer op zonder de cursor te verplaatsen om de maten van de clip te loopen. Met een loop aan zet een druk hem uit. |
| **SHIFT** + druk op encoder | Voeg een marker toe. Op een marker: geef hem een naam. |
| **−** / **+** | Spring tussen markers (zonder markers, tussen clipranden). |
| **PLAY** | Speel de song vanaf de cursor. |
| **SHIFT** + **PLAY** | Nadat de song gestopt is: ga verder vanaf de maat waar hij stopte. Nadat de song tot het eind is gespeeld: speel hem vanaf maat 1. |

Elke clipbewerking is één stap ongedaan maken. Terwijl de loop speelt, speelt
bij elke ronde de clip van elke track zijn bronclip vanaf de plek waar de song
is, zodat een loop binnen een langere clip op tempo blijft. Een clip die je
wijzigt terwijl hij speelt, hoor je vanaf de volgende maat.

Een clip die halverwege zijn bronclip eindigt, stopt zijn geluiden aan zijn
eind: one-shot-samples en vastgehouden noten spelen niet door in de volgende
maat. Een clip die aan het eind van zijn bronclip eindigt, laat ze uitklinken.
Een gedempte clip erna stopt ze.

**Tempobaan**: **SHIFT** + **K1** (**BAR TEMPO**) stelt het tempo in vanaf de
maat van de cursor. Draai het onder 30 (**Off**) om dat punt te verwijderen.
**SHIFT** + **K2** (**SHAPE**) maakt van de wijziging een **Step** op zijn maat
of een **Ramp** vanaf het punt ervoor. Vóór het eerste punt speelt het tempo
van het project: een scene indrukken die een eigen tempo heeft, wijzigt het.
Met punten toont de baan zich boven de tracks met het tempo bij de cursor.

![De tempobaan](../../images/screens/songtempo.png)

## Een clip verplaatsen

1. Zet de cursor op de clip.
2. Houd de encoder ingedrukt om het Menu te openen en kies **MOVE CLIP**. De
   cursor gaat naar de eerste maat van de clip en de kop toont **MOVE** en zijn
   maten.
3. Draai aan de encoder naar de nieuwe eerste maat. **−** en **+** springen
   tussen markers. De clip toont waar hij zou landen.
4. Druk op de encoder of op **B3** (**PLACE**).

![Een clip in de hand op Song](../../images/screens/songmove.png)

Een clip verplaatst zich op zijn eigen track en niets anders schuift mee. Hij
landt alleen op vrije maten: boven een andere clip heeft hij een rode rand, en
plaatsen zegt **Bars not free**. **B1** (**CANCEL**) of **ERASE** laat de clip
waar hij was, en de pad van een andere track ook. De verplaatsing is één stap
ongedaan maken.

## Een scene invoegen

Zet een hele scene in de song, op elke track tegelijk. Hiervoor moet Settings >
**SEQ** > **Scenes** op **On** staan.

1. Druk op [Scenes](sequencing.md#de-pagina-scenes) op de pad van de scene.
2. Houd de encoder ingedrukt om het Menu te openen en druk op **INSERT INTO
   SONG**. Song opent met de cursor aan het eind van de song. De kop toont wat
   er in de hand is: **VERSE · 4 BARS**.
3. Draai aan de encoder naar de gewenste maat, of druk op **−** / **+** om
   tussen markers te springen. Om hem aan het eind toe te voegen laat je de
   cursor waar hij is.
4. Druk op de encoder, of op **B3** (**PLACE**). Wat bij de cursor en erna
   staat, schuift op om ruimte te maken, op elke track. De cursor gaat naar het
   eind van het deel: druk nog eens om het nog een keer te plaatsen.
5. Druk op **B1** (**CANCEL**) of **ERASE** om het neer te leggen. Song
   verlaten doet dat ook.

![Een scene in de hand op Song](../../images/screens/songinsert.png)

- Het deel is zo lang als de langste clip met noten van de scene, in hele
  maten. Kortere clips herhalen.
- Elke track krijgt een clip die de clip speelt die de scene voor hem bewaart.
  Een track die uit staat, of op een lege clip, krijgt er geen. Een track die
  in de scene gedempt is, krijgt een gedempte clip.
- De eigen clips van de scene zijn de bronclips: bewerk er een en beide
  veranderen. **SHIFT** + **B3** (**OWN CLIP**) geeft een clip een eigen kopie
  van zijn bronclip.
- De naam van de scene, of **SCENE** en zijn nummer, wordt een marker. Twee
  keer achter elkaar geplaatst krijgt hij één marker.
- Het eigen tempo van de scene komt in de tempobaan. Wat erna komt, behoudt het
  tempo dat het had.
- Een scene zonder tempo speelt door op het tempo van de song. Als hij wordt
  geplaatst waar de song nog geen tempopunt heeft, behoudt hij het tempo dat je
  hoort als je op zijn pad drukt, als een andere scene een eigen tempo heeft.
- Het loopbereik schuift mee met de maten waarop het staat.
- Elke plaatsing is één stap ongedaan maken. Als er geen ruimte meer is (256
  clips of 999 maten) verandert er niets en zegt het scherm **Song full**.

## Secties

**COPY PART** kopieert het deel bij de cursor, van zijn marker tot de volgende
(of het eind van de song), op elke track:

1. Zet de cursor in het deel.
2. Houd de encoder ingedrukt om het Menu te openen en druk op **COPY PART**. De
   kop toont de naam en de maten van het deel.
3. Verplaats de cursor en druk op de encoder, of op **B3** (**PLACE**), zoals
   bij een scene.

De markers en tempowijzigingen van het deel gaan mee. In een song zonder
markers is de hele song één deel.

Het loopbereik markeert elke andere sectie om te kopiëren of eruit te halen.

1. Verplaats de cursor naar de eerste maat van de sectie en druk op **LOOP**.
   Verplaats de cursor naar de laatste maat en druk nog eens op **LOOP**. De
   kop toont **LOOP** met de maten.
2. Druk op **PAD BANK** om op alle tracks te werken (de kop toont **ALL**), of
   laat het om op de gekozen track te werken.
3. Druk op **SHIFT** + **ERASE** om de sectie te kopiëren. De kop toont
   **COPY** en zijn maten.
4. Verplaats de cursor en druk op de encoder, of op **B3** (**PLACE**). Wat bij
   de cursor en erna staat, schuift op om ruimte te maken. Druk nog eens om een
   volgende kopie erachter te plaatsen, bijvoorbeeld om een deel langer te
   maken. Druk op **B1** (**CANCEL**) of **ERASE** om te stoppen.

Om een sectie eruit te halen stel je het loopbereik in en druk je op
**ERASE**. Wat erna komt, schuift terug om het gat te dichten. Als alle tracks
getoond zijn, verschuiven ook markers en tempopunten, en een kopie brengt zijn
eigen mee. Elke plaatsing en elke wisbeurt is één stap ongedaan maken.

Als je vanaf een maat na het loopbereik speelt, speelt de song door tot zijn
eind en stopt.

## Opnemen in de song

Met **SEQ RECORD** aan terwijl de song speelt, wordt elke clip die je start in
de song geplaatst.

1. Druk op Song op **PLAY**. De song speelt vanaf de cursor.
2. Druk op **SEQ RECORD**.
3. Start clips of scenes: op Clips, op Scenes, of met **SEQ** ingedrukt. Elke
   start plaatst een clip op de baan van die track waar hij begint: op de
   volgende maat, of met Settings > **SEQ** > **Launch** op **Clip end** als de
   clip die op de track speelt (voor een scene de langste clip die speelt)
   eindigt. Tot dan gaat de spelende clip door. De geplaatste clip groeit een
   maat tegelijk terwijl zijn bronclip speelt. Na 128 maten gaat een nieuwe
   clip verder.
4. Druk nog eens op **SEQ RECORD**, of op **STOP**. Elke clip eindigt met de
   maat die speelde.

Pad FX-punches die je tijdens het opnemen speelt, worden ook in de song
geschreven. Ze eindigen waar de song eindigt.

### Audiotracks

Op de baan van een audiotrack neemt **SEQ RECORD** de ingang van de track op de
baan op. De ingang is die welke op **INPUT** van Stage (**B2**) is ingesteld.

1. Druk op de pad van de track om zijn baan te kiezen. Verplaats de cursor naar
   de maat waar je wilt beginnen.
2. Druk op **SEQ RECORD**, dan op **PLAY**. Na de aftelling begint de opname bij
   de cursor, in een nieuwe clip waarvan de bron de eerste lege clip van de
   track is. De clip heeft een rode rand en groeit een maat tegelijk.
3. Druk nog eens op **SEQ RECORD**, of op **STOP**. De clip eindigt met de maat
   die speelde. Zijn bronclip is even lang.

- Druk op **SEQ RECORD** terwijl de song speelt: de opname begint op de
  volgende maat.
- Clips onder de opname wijken ervoor.
- Met een loop aan stopt de opname als de loop rondkomt. Een opname is
  maximaal 128 maten.
- **SHIFT** + **−** (Undo) neemt de clip en zijn opname samen terug.

## Jam capture

Perfect'OS bewaart elke jam. Van **PLAY** tot **STOP** buiten Song noteert het
voor elke maat de clip die elke track speelt, de tracks die gedempt zijn, het
tempo en de scenes die je start. Je hoeft niets scherp te zetten. Elke run van
**PLAY** tot **STOP** is een eigen jam. Song toont rechtsonder hoeveel het er
zijn (**3 JAMS**), met een rode stip terwijl er een wordt geschreven.

1. Speel je clips: start clips en scenes, demp en ontdemp tracks, wijzig het
   tempo.
2. Druk op **STOP**.
3. Open Song (**SHIFT** + **Pad 12**) en druk op **SHIFT** + **B1**
   (**JAMS**).
4. Draai aan de encoder om een jam te kiezen en druk op **B3** (**TAKE**).

**JAMS** toont de gekozen jam groot: de scenes die je startte, de maten en de
clips van elke track. Eronder heeft elke jam een rij met een klein plaatje en
zijn lengte, de nieuwste eerst.

| Bediening | Actie |
| --- | --- |
| Encoder, **−** / **+** | Kies een jam. |
| **K1** (**FROM**) / **K2** (**TO**) | De eerste en laatste maat om te nemen. De rest is gedimd. |
| **B2** (**PLAY**), **PLAY** | Speel de jam van **FROM** tot **TO**, zoals Song hem zal spelen. Druk nog eens, of op **STOP**, om te stoppen. |
| **B3** (**TAKE**), druk op encoder | Zet de maten achter het eind van de song. |
| **ERASE** | Verwijder de jam. |
| **B1** (**BACK**) | Terug naar Song. |

**TAKE** zet de maten achter het eind van de song, of op maat 1 als de song
leeg is, en gaat terug naar Song:

- Elke reeks van dezelfde bronclip op een track wordt één clip. Een track die
  niets speelde, of een lege bronclip, krijgt daar geen clip.
- Maten waar een track gedempt was (of een andere track op solo stond) worden
  gedempte clips. **B2** (**MUTE**) haalt er een terug.
- Elke gestarte scene krijgt een marker met zijn naam, of **SCENE** en zijn
  nummer.
- Tempowijzigingen worden stappen in de tempobaan.

**TAKE** en **ERASE** zijn elk één stap ongedaan maken. Een jam blijft in de
lijst staan nadat je hem hebt genomen. Perfect'OS bewaart de nieuwste 8 jams en
slaat ze met het project op. Een run korter dan 2 maten wordt niet bewaard. Een
jam vult Song tot 999 maten en 256 clips; het bericht zegt wanneer iets is
weggelaten.

## Export

Druk op **B1** (**EXPORT**):

- **B2** exporteert. Draai eerst aan de encoder om te kiezen wat: een
  **MIXDOWN** (32-bit float, 24-bit of 16-bit WAV), **STEMS** (één WAV per track
  en bus, één per submix waar de tracks naartoe spelen, elke kitpad die de song
  speelt, en de mix), een **MIDI FILE**, een **MPC 3**-project of een Ableton
  **LIVE SET**. De toets toont de keuze. Geef de export dan een naam (zie
  [Namen geven](projects-and-files.md#namen-geven)). Een **MIDI FILE**, een
  **MPC 3**-project en een **LIVE SET** werken ook met een lege song: ze nemen
  de clips.
- **B3** (**CLIP**) schrijft de song in een nieuwe clip op elke track, van
  begin tot eind.
- **B1** (**CANCEL**) gaat terug naar de song.

![Export](../../images/screens/songexport.png)

Exports gaan naar `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` en
`PerfectOS/MIDI` op de kaart. Een `.mid`-bestand in de browser laadt zijn
noten in de clip van de gekozen track.

### Stems van kitpads

**STEMS** schrijft ook elke kitpad die de song speelt als een eigen WAV, in een
map per kit naast de eigen WAV van de kit: `03 Drums pads/A01 Kick.wav` is pad
A01 van track 3, genoemd naar zijn sample.

- De WAV van een pad is de pad na zijn eigen effecten, volume en pan, op het
  niveau, de pan en de mute van de kittrack, zoals zijn pad-sends worden
  meegenomen. De effecten, het filter en de mixerstrip van de kittrack zitten
  er niet op: zonder die op de kit tellen de pads op tot de WAV van de kit.
- De eigen WAV van de kit bevat al zijn pads, zoals voorheen. Gebruik de ene of
  de andere, niet allebei.
- Met een plug-in aan in de
  [MIDI FX](instrument-and-midi-tracks.md#midi-fx-op-kits) van de kit krijgen
  ook de pads die alleen de plug-in speelt een WAV. Perfect'OS bekijkt dan elke
  pad van A01 tot F12 die een geluid heeft, dus het schrijven van de stems kan
  langer duren.
- Een pad die in de song stil blijft, krijgt geen WAV. De pads van een
  bevroren kit worden niet gesplitst.
- Als er meer stems zijn dan één afspeelronde van de song naar de kaart kan
  schrijven, speelt **STEMS** de song opnieuw voor de rest van de pads. De
  taakpil in de kop zegt welke ronde loopt (**STEMS 2/3**). Elke ronde heeft
  dezelfde hits.

### MPC 3-project

**MPC 3** schrijft `PerfectOS/MPC 3/<name>.xpj` en zijn map
`<name>_[ProjectData]` met de samples. MPC One, Live, Key, X en de MPC
3-software openen het.

- Elke kittrack wordt een drumtrack. Zijn pads behouden hun samples, lagen,
  trim, loop, stemming, niveau, pan, mutegroep, envelop, filter en warp.
- Een pad die een instrument speelt (SFZ, MPC-keygroupprogramma, EXS,
  DecentSampler), en een samplepad die zijn clips op andere toonhoogtes
  spelen, wordt een eigen keygroup-track. Zijn noten gaan mee.
- Een keygroup-track wordt een MPC keygroup-track.
- Een audiotrack wordt een MPC-audiotrack. De opname van elke clip wordt een
  audioregio in elke sequence die hem speelt.
- Een plug-in-track wordt een audiotrack van zijn prints. De export print eerst
  elke clip met noten en slaat prints over die up-to-date zijn. Het project
  heeft een bestand nodig voor zijn prints: sla het eerst op.
- Elke scene wordt een MPC-sequence. Elke track speelt de clip die de scene
  voor hem bewaart, niets waar hij de track uit laat, en clip 3 in sequence 3
  waar hij niets bewaart. De song wordt één sequence, **Song**, in het eerste
  vrije nummer, en MPC 3 opent erop.
- Een MIDI-track wordt een MPC MIDI-track op zijn kanaal, met zijn bank en
  programma. Kies zijn uitvoerpoort op de MPC.
- Een track die naar een submix is gestuurd, speelt in MPC 3 naar dezelfde
  submix. Elke submix waar een track naartoe speelt, behoudt zijn niveau, pan,
  mute en solo.
- Effecten, sends, de strips van de mixer (trim, EQ, compressor, breedte), de
  naam van een submix, gedempte bussen, de tempowijzigingen van de song en
  samples die geen WAV-bestanden zijn, blijven weg. Het bericht na de export
  zegt wat er is weggelaten (**MIXER LEFT OUT** voor de mixer).

### Ableton Live Set

**LIVE SET** schrijft `PerfectOS/Ableton/<name> Project/` met daarin
`<name>.als` en een kopie van elke sample in `Samples/Imported/`. Kopieer de
hele map naar een computer en open de `.als` in Ableton Live 12.1 of nieuwer.

- Elke scene wordt een scene in Session View, met zijn naam en tempo. De clip
  van een track erin is de clip die de scene voor hem bewaart, geen waar hij de
  track uit laat, en clip 3 in scene 3 waar hij niets bewaart.
- De song wordt uitgelegd in Arrangement View. Zijn markers worden locators,
  zijn loop wordt de loop van Live en zijn tempowijzigingen worden
  tempo-automatisering.
- Noten spelen zoals in Perfect'OS: swing, ratchets, de snelheid van de clip en
  de eigen lengte van elke baan worden uitgeschreven.
- Elke kittrack wordt een Drum Rack met een Simpler op elke pad. Pads behouden
  hun sample, trim, niveau, pan, stemming, envelop, one shot of gate, loop,
  reverse, warp en velocitylagen. Een mutegroep wordt een chokegroep.
- Een pad die zijn clips op andere toonhoogtes spelen, wordt een eigen track met
  een Simpler. Een keygroup-track wordt een Simpler, of een Sampler voor een
  instrument met meerdere zones (Sampler vereist Live Standard of Suite).
- Een plug-in-track wordt een MIDI-track van zijn noten zonder instrument, plus
  een audiotrack van zijn prints ernaast. De export print eerst elke clip met
  noten, zoals voor MPC 3: sla het project eerst op.
- Een MIDI-track wordt een MIDI-track. Elke clip stuurt zijn programma.
- De opnames van een audiotrack worden audioclips.
- Elke track behoudt zijn niveau, pan, mute, solo en sends. Bussen waar tracks
  naartoe sturen, worden return-tracks.
- Effecten, Motion, padfilters, pad-sends, de strips van de mixer, de submixen
  en gedempte bussen blijven weg: een track die naar een submix is gestuurd,
  speelt naar de master. Het bericht na de export zegt **MIXER LEFT OUT** als
  de mixer er een had.

---

Vorige: [Sequencing](sequencing.md) · [Inhoud](../GUIDE.md) · Volgende: [Looper](looper.md)
