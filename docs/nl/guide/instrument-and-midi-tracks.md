# Instrument- en MIDI-tracks

Vorige: [Plug-ins](plug-ins.md) · [Inhoud](../GUIDE.md) · Volgende: [Audiotracks](audio-tracks.md)

## Stage op een plug-in-track

| Toets | Pagina's |
| --- | --- |
| **B1** | **PANEL** (een plug-in die een eigen scherm tekent), **PRESETS** (of **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Houd op een **B1**-pagina **SHIFT** ingedrukt voor de eigen toetsen van de plug-in:

| Toets | Met **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: de plug-inkiezer |
| **B2** | **PRESETS**: de hele presetlijst |
| **B3** | **TRANSPORT**: of de plug-in Play en Stop hoort |

**PRESETS**: de presets van de plug-in. De naam van de preset die speelt staat groot,
met die ervoor en erna in de hoeken. Draai de encoder om de volgende
te laden; hij laadt als je stopt met draaien. Druk op de encoder voor de hele
lijst. Een plug-in zonder presets toont in plaats daarvan **PLUG-IN**: zijn naam, zijn
formaat en hoeveel van elk audioblok hij gebruikt.

**K1**–**K3** zijn op elke plug-in dezelfde drie draaiknoppen, toegepast op wat hij
speelt:

- **K1** (**FILTER**): links van het midden een low pass, rechts ervan een high
  pass, uit in het midden.
- **K2** (**ECHO**): hoeveel er naar een echo van een gepunteerde achtste noot op het tempo gaat.
- **K3** (**SPACE**): hoeveel er naar een reverb gaat.

De herhalingen van de echo en de staart van de reverb klinken door als je hun draaiknop
terugdraait. De draaiknoppen worden met de track opgeslagen en opgenomen als Motion. **ERASE** +
draaiknop zet er een terug op uit.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: de eigen pagina van de plug-in, als hij er een tekent (zie
[Het eigen scherm van een plug-in](plug-ins.md#het-eigen-scherm-van-een-plug-in)). Het is de
eerste pagina onder **B1**; een plug-in zonder begint op **PRESETS**.

**EDIT**: alle parameters van de plug-in. Draai de encoder of druk op
**−** / **+** om erdoorheen te bewegen. Een plug-in kiezen opent deze pagina, of
**PANEL** zodra de plug-in open is en een eigen scherm tekent.

Het niveau, de panning en de sends van de track staan op de [mixer](mixer-and-effects.md#de-mixer).

**ARP**: **K1** modus (Up, Down, Up-down, Random, Order), **K2** snelheid (1/4 tot
1/64T), **K3** octaven (1–4). **SHIFT** + **K1** gate, **SHIFT** + **K2**
zet de arpeggiator aan of uit, **SHIFT** + **K3** hold. De arpeggiator staat los van
**NOTE REPEAT**: Note Repeat speelt elke pad die samen ingedrukt wordt gehouden op elke stap.
Het lichtje op de toets van de pagina brandt zolang de arpeggiator aan is.

![ARP](../../images/screens/stagearp.png)

**CHORD**: één pad speelt een akkoord uit de toonladder. **K1** type (Triad, Dia 7,
Sus2, Sus4, Power, Dia 9), **K2** voicing (Close, Open, Drop 2, Spread),
**K3** omkering. **SHIFT** + **K1** zet akkoorden aan of uit. **SHIFT** +
**K3** hold. Het lichtje op de toets van de pagina brandt zolang akkoorden aan staan.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** is de laatste pagina op **B2** van een plug-in-, keygroup- of MIDI-track.
Het bevat een keten van maximaal vier effecten die de noten van de track veranderen voordat
ze zijn geluid of zijn MIDI-uitgang bereiken. Noten gaan van links naar rechts door de effecten,
na **CHORD**, **ARP** en **NOTE REPEAT**. Clips, pads en
MIDI-ingang spelen allemaal via de keten. Een kit heeft de pagina ook, met enkele
verschillen (zie [MIDI FX op kits](#midi-fx-op-kits)).

Een effect is een van de vier ingebouwde hieronder of een plug-in (zie
[MIDI FX-plug-ins](plug-ins.md#midi-fx-plug-ins)).

Het lichtje op de toets van de pagina brandt zolang een effect in de keten aan staat.

1. Druk op **B2** tot **MIDI FX** verschijnt.
2. Druk met de encoder op de **+**.
3. Draai de encoder naar een effect en druk op **B3** (**ADD**) of druk op de
   encoder. **Plug-ins** opent de lijst met MIDI FX-plug-ins. **B1**
   (**BACK**) sluit de lijst.
4. Stel het effect in met **K1**–**K3**.

| Bediening | Actie |
| --- | --- |
| **K1**–**K3** | De waarden van het effect. **SHIFT**: zijn tweede rij. |
| **ERASE** + draaiknop | De waarde terug naar de standaardwaarde |
| **−** / **+** | Het effect ervoor of erna, en de **+** |
| Encoder indrukken | De volledige pagina van het effect. Druk nogmaals of druk op **B2** om te sluiten. |
| **SHIFT** + encoder indrukken | Het blad van het effect: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Een plug-in heeft ook **TRANSPORT**, en **PRESETS** als hij er heeft. |
| **MUTE** tikken | Effect uit of aan |
| **ERASE** tikken | Het effect verwijderen |
| **SHIFT** + **ERASE** | Het effect kopiëren, na zichzelf geplaatst |

| Effect | K1 | K2 | K3 | Met **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms tussen noten | **DIR**: Up, Down of Alternate | **TILT**: velocitywijziging van de eerste noot naar de laatste, −100 tot 100 % | Geen |
| **ECHO** | **TIME**: 1/32 tot 1/1, met triolen en gepunteerd | **REPEATS**: 1–8 | **DECAY**: velocity die bij elke herhaling verloren gaat, 0–100 % | **K1** **PITCH**: −12 tot +12 halve tonen bij elke herhaling. **K2** **GATE**: langste herhaling, 10–100 % van **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down of Drop | **KEY**: Project of C tot B | **SCALE**: Project of een toonladder | **K1** **MOVE**: −14 tot +14 stappen langs de toonladder, na **MODE**. **K2** **HOME**: de toets die de grondtoon speelt in **Steps** |
| **RANDOM** | **VELOCITY**: grootste verandering omhoog of omlaag, 0–100 % | **CHANCE**: hoe vaak een noot speelt, 0–100 % | **OCTAVE**: hoe vaak een noot met octaven verschuift, 0–100 % | **K1** **RANGE**: het meeste dat hij verschuift, 1–3 octaven omhoog of omlaag |

**STRUM** speelt de noten van een akkoord na elkaar, in volgorde van toonhoogte.
De eerste noot wordt niet vertraagd. Een noot tot 30 ms na de eerste hoort bij het
akkoord. **DIR** op **Alternate** wisselt bij elk akkoord van richting. Een enkele
noot telt als een akkoord, dus ook die draait de richting om.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** herhaalt elke noot op het tempo. Elke herhaling is zo lang als de noot,
tot **GATE**. De afbeelding is zijn volledige pagina.

![De volledige pagina van ECHO](../../images/screens/stagemidifxechopage.png)

**SCALE** speelt de track in een andere toonsoort en toonladder. **KEY** en **SCALE** bepalen
wat je hoort. **Project** is de toonsoort en toonladder die op [Keys](#keys) zijn ingesteld. De
afbeelding toont welke toets welke noot speelt.

- **Steps**: elke toets speelt de volgende noot van de toonladder, ook de zwarte toetsen. Gebruik het
  als de pads of het keyboard alle twaalf noten spelen. Twaalf toetsen beslaan meer
  dan een octaaf: bij een toonladder van zeven noten is een octaaf op de toetsen een
  octaaf en vijf noten van de toonladder. **HOME** is de toets die de grondtoon speelt.
  Toetsen ver van **HOME** zijn stil, omdat hun noten buiten het bereik van MIDI zouden vallen. In een nieuwe **SCALE** speelt pad 1 de grondtoon. Nadat je het octaaf van de track
  met **−** / **+** of zijn transpositie hebt gewijzigd, stel je **HOME** of **MOVE** opnieuw in.
- **Convert**: voor pads en clips die al in de toonsoort en
  toonladder van het project staan. Elke noot wordt dezelfde stap van de nieuwe toonsoort en toonladder: een melodie
  in C Major speelt in C Minor. Het leest de noten in de toonsoort van het project, dus
  houd de transpositie van de track op 0. Twee toetsen kunnen dezelfde noot spelen als er een
  niet in de toonladder van het project zit, of als de twee toonladders niet hetzelfde
  aantal noten hebben.
- **Nearest**, **Up** en **Down** verplaatsen alleen de noten die niet in de
  toonladder zitten, naar een die er wel in zit. Twee toetsen kunnen dan dezelfde noot spelen. **Nearest**
  gaat omlaag als twee even dichtbij zijn. **Drop** laat de noot weg.

**MOVE** verschuift het resultaat langs de toonladder: +2 is een terts omhoog in een toonladder van
zeven noten. Een nieuwe **SCALE** begint in **Steps** als de toonladder van het project
Chromatic is, anders in **Convert**. Op de Drums-indeling doet **SCALE**
niets, en alleen laat hij de toets van de pagina niet oplichten.

![SCALE in Steps](../../images/screens/stagemidifxscale.png)

![SCALE in Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** verandert elke noot van een akkoord afzonderlijk.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- MIDI FX veranderen nooit een clip. Met de effecten uit of verwijderd speelt de track
  de noten van de clip zoals ze zijn.
- **SEQ RECORD** schrijft de noten vóór MIDI FX, met die van **ARP** en
  **NOTE REPEAT**.
- Exports naar MIDI-bestand, Live Set en MPC schrijven noten zonder MIDI FX. De prints van een plug-in-
  track in een Live Set- of MPC-export hebben het geluid met MIDI FX.
- Een bevroren track heeft het geluid met MIDI FX. De keten wijzigen vraagt eerst
  **Unfreeze track N?** (zie [Een track bevriezen](tracks.md#een-track-bevriezen)).
- Op een track met MIDI FX gaat een noot die je met de hand speelt tot
  3 ms later via MIDI uit.
- Terwijl een effect aan staat, beëindigt **STOP** ook een noot die je met de hand ingedrukt houdt, op een kit
  een Note On-pad.

### MIDI FX op kits

De pagina **MIDI FX** van een kit is de vijfde op **B2**, na **CLOUD**. In Basic komt ze
direct na **PLAY**. Haar effecten zijn die van de hele kit, niet van één pad.
Op deze pagina bewegen **−** / **+** tussen de effecten en wisselen ze de bank niet.

![STRUM op een kit, met een plug-in erna](../../images/screens/stagekitmidifx.png)

- Pads A01 tot F12 gaan door de effecten. Pads F13 tot H16 spelen er langs,
  ongewijzigd.
- **STRUM** speelt pads die samen worden geslagen na elkaar, in padvolgorde: **DIR** op
  **Up** begint bij de laagste pad, **Down** bij de hoogste, en **Alternate**
  wisselt elke keer van richting.
- **ECHO** heeft geen **PITCH**, **RANDOM** heeft geen **OCTAVE** en geen **RANGE**,
  en **SCALE** staat niet in de lijst. Op een kit is een andere noot een andere pad.
- Een slag behoudt zijn toonhoogte, filter en slice, en het geluid van zijn stap. De
  herhalingen van **ECHO** hebben ze ook.
- Een One Shot-pad dat loopt stopt bij zijn volgende slag, dus elke herhaling van **ECHO**
  zet hem uit of aan.
- Een plug-in speelt pads A01 tot F12 met de noten 36 tot 127: 36 is A01, 52 is B01.
  Zijn eigen noten spelen de pads zoals ze zijn ingesteld. Een slag die hij doorstuurt met dezelfde
  noot en op hetzelfde moment behoudt zijn toonhoogte, filter, slice en stapgeluid; een
  slag die hij vertraagt speelt de pad zoals die is ingesteld.
- De eigen noten van een plug-in zitten in de mixdown en de stems van de song. Ze zitten niet in
  exports naar MIDI-bestand, Live Set en MPC.
- Een track die een kit wordt verliest zijn MIDI FX, bijvoorbeeld een keygroup-track
  waarop je een MPC-kit laadt.

![RANDOM op een kit](../../images/screens/stagekitmidifxrandom.png)

Beperkingen terwijl de MIDI FX van een kit aan staan:

- Als twee pads van één mutegroep op dezelfde stap spelen en een ervan voorbij
  F12 ligt, hoor je die tot en met F12.
- Terwijl een plug-in in de keten aan staat en noten stuurt, houdt een Note On-pad één
  toonhoogte tegelijk vast. In **16 LEVELS** beëindigt een tweede toonhoogte de eerste.
- Een plug-in die een noot niet beëindigt laat een Note On-pad doorklinken. Druk op
  **STOP**, mute de track of zet de plug-in op bypass om hem te beëindigen.
- Terwijl een plug-in met latentie aan staat, klinken pads F13 tot H16 eerder dan de
  rest.

### FX

**FX**: de effectketen van de track. **K1**–**K3** stellen het effect in beeld in; houd
**SHIFT** ingedrukt voor zijn tweede rij. **−** / **+** gaan naar het effect ervoor of erna en naar de **+**. Druk met de
encoder op een effect om het te bewerken op de ketenpagina van de track (elke rij, en het eigen scherm van een
plug-in); **SAMPLE** komt terug op Stage. Druk erop bij de **+**
om de effectkiezer te openen: zodra je een effect toevoegt, of op **B1**
(**BACK**) drukt, kom je terug op Stage. Tik op **MUTE** om het effect uit of
aan te zetten en op **ERASE** om het te verwijderen; **SHIFT** + **ERASE** kopieert het. Dit zijn
de FX-toetsen van de mixer (zie [FX](mixer-and-effects.md#fx)).

## Keygroup-tracks

Een keygroup-track speelt één instrument over zijn pads en toetsen: een SFZ, een
MPC-keygroup-programma, een EXS, een DecentSampler-preset, een SoundFont-preset, of
één sample. Zijn pads spelen noten, zoals op een plug-in-track.

Om er een te maken: kies een lege track, draai naar **Keygroup** en druk op de
encoder. Kies het instrument of de sample in de browser. **SAMPLE SELECT** op
de track opent de browser opnieuw om het te wijzigen. **B2** (**PREVIEW**) speelt
elke sample, elk programma of instrument zodra je ernaartoe gaat, zoals op een kit. De
fader stelt het preview-niveau in. Perfect'OS bewaart beide als je herstart.

| Toets | Pagina's |
| --- | --- |
| **B1** | **TRIM** (**ZONES** op een instrument), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES op een keygroup-track](../../images/screens/keygroupzones.png)

**TUNE** verschuift elke noot. **AMP ENV** en **FILT ENV** hebben de **SHIFT**-rij
van een kitpad: **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay vanaf het
begin of het eind, **SHIFT** + **K3** de release (de decay in de modus Note On).

De fader begint op het volume van het geluid en kan pitch bend aannemen. Het pitchwiel
en het sustainpedaal van een MIDI-keyboard spelen het ook.

In een MPC 3-export is een keygroup-track een MPC-keygroup-track, en de keygroup-tracks van een MPC 3-
project openen als keygroup-tracks.

### De noot van een enkele sample

Als een sample wordt geladen of opgenomen, vindt Perfect'OS de noot die erin zit: een bas-
noot, een gezongen noot, een synthnoot, of de grondtoon van een akkoordstab. Een keygroup-
track van die ene sample speelt hem op zijn eigen toonhoogte op de toets van die noot,
tussen G3 en F#4. De pads en een MIDI-keyboard spelen dan de noten die ze
noemen.

1. Maak een keygroup-track en laad een basnoot die in E is gespeeld.
2. Speel E4 op de pads of een MIDI-keyboard. De sample speelt zoals opgenomen.
3. Speel D4. De sample speelt een hele toon lager.

- Een drum, een frase, een ruis of een glijdende toonhoogte heeft geen noot. Hij speelt op zijn
  eigen toonhoogte op C4 (noot 60).
- Een instrument (SFZ, programma, EXS, DecentSampler, SoundFont) behoudt de
  noten die in zijn bestand staan.
- Samples in projecten die met oudere versies zijn opgeslagen spelen op C4, zoals eerder.
- **TUNE** verschuift de sample vanaf daar.
- Een MPC 3-export speelt de sample vanaf dezelfde noot.

### Een plug-in auto samplen

Auto sample speelt een plug-in-track toets voor toets af en neemt elke noot op.
Het resultaat is een MPC-keygroup-programma op een nieuwe keygroup-track, dat bijna
geen CPU kost en opent op MPC One, Live, Key, X, Force en MPC Beats.

1. Kies de plug-in-track en stel het geluid in dat je wilt.
2. Druk op **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** nogmaals sluit het blad.
3. Wacht op de controle (**CHECKING**, een paar seconden). Ze speelt een paar noten en
   ontdekt wat de plug-in is. Terwijl de plug-in nog opent,
   toont het blad **OPENING** en start de controle als hij klaar is; **WAITING**
   betekent dat er een print bezig is.
4. Stel de kaarten in. **B2** (of de encoder) toont de volgende rij.
5. Druk op **B3 SAMPLE** (of druk op de encoder). Om elke noot in plaats daarvan op een pad van een
   kit te zetten, houd je **SHIFT** ingedrukt: **B3** leest **TO PADS** (zie
   [Auto sample op pads](#auto-sample-op-pads)).

| Rij | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: laagste noot | **HIGH**: hoogste noot | **STEP**: halve tonen tussen noten, 1–24 |
| **NOTE** | **LAYERS**: velocitylagen, Auto of 1–8 | **HOLD**: hoe lang elke toets wordt vastgehouden (tot 20 s), of Auto | **TAIL**: langste gemeten release |
| **SOUND** | **TAP**: Pre FX of Post FX | **LOOP**: Auto, On of Off | **LEVEL**: zoals gespeeld, of luidste op −1 dB |

![Het blad AUTO SAMPLE](../../images/screens/autosample.png)

Onder de toetsen toont het blad hoeveel samples het maakt, de toetsen, ongeveer
hoe lang het samplen duurt (**TIME**, zodra de controle de plug-in heeft gespeeld)
en het meeste dat het op de kaart inneemt (**CARD**).

De pads spelen de plug-in zodat je het geluid eerst kunt proberen; **−** / **+** verschuiven
hun octaaf. Terwijl het samplet, lichten de tekens boven de toetsen op naarmate elke noot
klaar is, en de noot die wordt opgenomen wordt getekend terwijl hij speelt: het vastgehouden deel, dan
de release. **B1 CANCEL** stopt het en verwijdert wat is gemaakt.
Als het klaar is, staat het programma in **PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: het trackbestand voor MPC 3. De browser van Perfect'OS toont
  dit bestand.
- **<name>_[TrackData]**: de samples, en **<name>.xpm**, het programma voor
  een MPC op versie 2 en MPC Beats. Om het daar te gebruiken, kopieer je de hele
  map **<name>** en laad je de .xpm van binnen **<name>_[TrackData]**.
  Een .xpm bevat 4 velocitylagen per keygroup. Bij meer speelt elk van zijn 4
  de velocity's van twee (8 lagen: laag 2, 4, 6 en 8). De .xty en de
  keygroup-track in Perfect'OS hebben ze allemaal.

De eerste lege track wordt een keygroup-track met de clips, de Song-clips, de mix en de pitch bend van de plug-in-track.
Met **TAP** op Pre FX krijgt hij ook de effecten van de plug-in-track
(geen plug-in-effecten); bij Post FX zitten de
effecten in de samples. De plug-in-track blijft zoals hij was. **SHIFT** + **−** maakt de nieuwe
track ongedaan; de bestanden blijven op de kaart.

De controle stelt dit voor je in; het blokje van het blad toont het type:

| Gevonden | Wat Auto sample doet |
| --- | --- |
| **KEYS** | Samplet elke **STEP** toetsen, zoals ingesteld. |
| **MONO** | Het programma speelt één noot tegelijk en glijdt zoals de plug-in (**GLIDE** toont de tijd). **Mono, legato**: een toets die wordt ingedrukt terwijl een andere vastgehouden wordt, zet de noot voort. **Mono, retrigger**: de noot begint opnieuw. |
| **SPLIT** | De plug-in heeft twee geluiden naast elkaar op het keyboard (een bas onder een lead). Een lijn op de toetsen toont waar het bovenste begint. Elke kant wordt apart gecontroleerd en krijgt zijn eigen mono- of polyspel, hold, loops, release en velocityrespons. |
| **DRUMS** | Samplet elke toets die een geluid maakt, één sample per toets. **STEP** wordt niet gebruikt. Elke drum speelt helemaal uit, hoe kort de tik ook is. |
| **VELOCITY** | Hoeveel velocitylagen het geluid nodig heeft: **Tone, 5 layers** waar zijn klank met velocity verandert, **Accent at 101** waar hij springt (daar begint een laag), **Level only** waar alleen zijn niveau verandert (één laag: de Velocity van de keygroup volgt hem). **LAYERS** op Auto neemt zoveel, tot 8. |
| **TAKES ×3** | Elke toets wordt drie keer opgenomen en het programma speelt ze om de beurt. |
| **LOOPS** | Het geluid blijft klinken terwijl een toets wordt vastgehouden, dus elke noot loopt en speelt door zolang je de pad vasthoudt. Met **LOOP** op Auto volgt dit de controle; zet het op On of Off om zelf te kiezen. |
| **HOLD Auto** | Een stabiel geluid wordt 2 s vastgehouden. Een geluid dat beweegt terwijl het wordt vastgehouden (een trage LFO, ontstemde oscillators) wordt 8 s vastgehouden en krijgt een lange loop, zodat zijn beweging doorgaat. Een geluid dat wegsterft wordt vastgehouden tot het is uitgestorven. |

Op een keygroup-track van een **MONO**-programma doet een toets die wordt ingedrukt terwijl een andere
vastgehouden wordt wat de plug-in deed: hij zet de noot voort op de nieuwe toets
(legato), of laat de noot opnieuw beginnen (retrigger). Laat die toets los terwijl de
eerste nog wordt vastgehouden en de noot gaat terug naar de eerste. Een **Slide**-stap
zet de noot altijd voort, op elke keygroup-track. De glide wordt in het
programma opgeslagen, dus hij werkt ook op een MPC. MPC 3-exports zetten **Mono Retrig** om
daarbij te passen. Een MPC op versie 2 heeft zo'n instelling niet en laat de noot altijd
opnieuw beginnen.

- Elke toets dekt de noten tot halverwege de volgende gesamplede toets.
- **LOOP** vindt een loop in het vastgehouden deel van elke noot en maakt er een crossfade van, zodat
  pads en orgels sustainen. Geluiden die bewegen terwijl ze worden vastgehouden krijgen een loop van enkele
  seconden. Geluiden die wegsterven terwijl ze worden vastgehouden (plucks, een 303) worden bij
  Auto niet geloopt; zet **LOOP** op On om ze vast te houden.
- Als je een toets loslaat, sterft de noot weg zoals die van de plug-in: Auto sample
  meet hoe snel de plug-in daalt en hoeveel ervan doorklinkt (echo's,
  reverb), en stelt de release van het programma daarop af. Een geluid dat doorklinkt
  speelt als twee keygroups over dezelfde toetsen, een met de korte release en
  een met de lange.
- **VEL**, in de rij boven de kaarten, toont de 16 slagen van de controle op één toets,
  zacht tot hard, elke balk zo hoog als zijn klank. De lagen wisselen af tussen vol en
  zwak; die van een accent zijn amber. Elke laag wordt op zijn hoogste velocity opgenomen.
- **LEVEL** begint als gespeeld: de keygroup-track is even luid als de plug-in-
  track bij dezelfde instellingen. Op −1 dB wordt elke sample met hetzelfde bedrag
  verhoogd (de luidste tot −1 dB), zodat velocitylagen hun balans behouden.
- Het programma volgt velocity zover als de plug-in deed. Een plug-in die
  elke noot op één niveau speelt, geeft een programma dat hetzelfde doet.
- Een toets waarop de plug-in geen geluid maakt, wordt weggelaten.
- Een sample die aan beide kanten gelijk is (een monosynth) wordt als mono-
  WAV opgeslagen. Hij neemt de helft van de ruimte op de kaart en in het geheugen in en klinkt hetzelfde.

Sommige dingen kunnen samples niet bevatten, dus het programma heeft ze niet:

- Wat het modulatiewiel, aftertouch en andere controllers in de plug-in doen.
- Beweging die het tempo volgt (een arpeggio, een gesynchroniseerde LFO of delay). Die
  wordt opgenomen op het tempo waarop is gesamplet.
- Meer dan één split. Er wordt er een gevonden; een plug-in met drie geluiden naast
  elkaar krijgt er twee.
- Op een MPC knipt de monokant van een split zijn laatste noot af maar glijdt hij niet, en een
  programma speelt als geheel mono of poly. In Perfect'OS speelt elke kant
  zoals de plug-in deed, tenzij het programma meer dan 4 velocitylagen heeft: de
  track speelt dan de .xty, waar de monokant ook niet glijdt.

### Een extern instrument auto samplen

Auto sample werkt ook op een MIDI-track. Perfect'OS speelt het instrument via
MIDI en neemt zijn geluid op van een ingang. Dit gaat in realtime: elke noot
speelt zijn hold en zijn release.

1. Sluit het instrument aan: MIDI van de MPC (de MIDI Out-aansluiting of USB) en
   zijn audio op de ingangen aan de achterkant.
2. Kies de MIDI-track en speel op de pads om te controleren of het instrument
   antwoordt.
3. Druk op **SHIFT** + **Pad 11** (Resample).
4. Stel op de rij **SOUND** **SOURCE** (**K1**) in op de ingang waarop het instrument
   zit: Rear, Rear L, Rear R, Mic of USB. Het begint op Rear.
5. Speel een pad en let op de **IN**-meter. Amber is bijna clippen: zet
   het instrument zachter.
6. Stel de andere kaarten in zoals voor een plug-in en druk op **B3 SAMPLE**.

![Het blad AUTO SAMPLE op een MIDI-track](../../images/screens/autosamplemidi.png)

Perfect'OS luistert eerst één keer naar de ingang terwijl er niets speelt, en speelt dan
één korte noot om te meten hoe lang het instrument erover doet om te antwoorden. De controle
(**CHECKING**) volgt, en het samplen begint direct daarna zonder
nogmaals naar de ingang te luisteren. Elke sample begint waar zijn geluid begint.

- Speel het instrument niet terwijl het samplet. Op **PLAY** drukken stopt het.
- **SOURCE** is de eigen audio-ingang van de track (de pagina **AUDIO** in Edit; zie
  [Het instrument via de track horen](#het-instrument-via-de-track-horen)),
  dus je hoort het instrument via de track. De bron van Input Config wordt niet
  gebruikt en verandert niet; de gain ervan geldt wel.
- **No sound at the input** (**NO SOURCE** als er geen is ingesteld): controleer de
  kabels, het MIDI-kanaal en **SOURCE**.
- **The input is not quiet**: er klinkt of bromt iets op de ingang
  vóór de eerste noot.
- **G#3 clips** (de genoemde toets): het instrument bereikte op die
  toets de volle schaal, drie samples achter elkaar of meer. Zet het instrument zachter en sample
  opnieuw. Een piek die de volle schaal één of twee samples raakt, blijft staan.
- Als het samplen stopt, blijft de reden bovenaan het blad in amber staan,
  met de toets waarop het stopte in amber op de toetsen, tot je opnieuw op
  **SAMPLE** drukt.
- Het programma komt op de eerste lege track als keygroup-track met de
  clips, de Song-clips en de mix van de MIDI-track. De MIDI-track blijft zoals hij was.

### Auto sample op pads

Zoals de auto sampler van DFOS dat doet, kan Perfect'OS elke gesamplede noot op een eigen
pad van een nieuwe kit zetten, in plaats van een keygroup te maken. Dit werkt op een plug-in-
track en op een MIDI-track.

1. Open het blad AUTO SAMPLE en stel het in zoals hierboven.
2. Houd **SHIFT** ingedrukt. **B3** leest nu **TO PADS**.
3. Druk op **SHIFT** + **B3** (of **SHIFT** + de encoder indrukken).

Het samplen is hetzelfde. Dan wordt de eerste lege track een kit, genoemd
naar het programma. Elke noot komt op een eigen pad, de laagste noot op pad
A01, vandaar omhoog. Heeft een noot meerdere velocitylagen, dan wordt zijn
luidste gebruikt. De kop zegt hoeveel pads zijn gevuld.

Dit past bij een drumcomputer die geluid voor geluid is gesamplet (één MIDI-noot per geluid,
**STEP** op 1), of one-shots van synths. De samples blijven met het programma in
**PerfectOS/Samples/Keygroups/<name>/**. Zonder lege
track worden de bestanden opgeslagen en wordt er geen kit gemaakt.

## Keys

Houd **SAMPLE** ingedrukt op een instrumenttrack om **Keys** te zien. De 16 pads vullen het
scherm. Elke pad toont zijn noot en zijn trap in de toonladder. Grondtonen staan
in de kleur van de track. Terwijl je **SAMPLE** ingedrukt houdt, stelt **K1** de grondtoon in, **K2**
de toonladder en **K3** de padindeling.

![Keys](../../images/screens/keys.png)

- **K1**: grondtoon. **K2**: toonladder. **K3**: indeling (Scale, Chromatic, Chords,
  16 Levels, Drums of Prog). Chromatic speelt elke halve toon vanaf de grondtoon,
  dus heeft geen **K2**. Drums legt de pads uit zoals die van een kit, met alleen **K3**;
  zie
  [Drumcomputer-plug-ins](plug-ins.md#drumcomputer-plug-ins). Prog speelt
  akkoordenreeksen; zie [Akkoordenreeksen](#akkoordenreeksen).
- **−** / **+**: octaaf.
- **SHIFT** + **K3**: de pads −12 tot +12 halve tonen transponeren.
- Encoder indrukken: Edit openen.

De toonsoort en toonladder horen bij het project. De indeling hoort bij elke track.
Om de toonladder op de witte toetsen van een MIDI-keyboard te spelen, zie
[De toonladder op de witte toetsen spelen](midi-and-sync.md#de-toonladder-op-de-witte-toetsen-spelen).

## Akkoordenreeksen

De snelste weg naar akkoorden, op elke track behalve een audiotrack of een track op de
Drums-indeling: houd **16 LEVELS** ingedrukt en druk op
**B2** (**CHORDS**). De pads spelen dan de akkoordenreeks van de track. Houd
**16 LEVELS** nogmaals ingedrukt voor **B2** (**FILE**), de reeksbestanden op de
kaart, en **B3** (**SET**), om eigen akkoorden te maken. Zie
[16 Levels](kits-and-sampling.md#16-levels). **HERE** van het encodermenu op
Stage heeft ook **CHORDS** en **CHORD FILE**.

De indeling **Prog** speelt een akkoordenreeks: elke pad speelt één akkoord.
Perfect'OS leest MPC 3-reeksbestanden (`.progression`). Een reeks heeft
maximaal 48 akkoorden, 16 in elk van de padbanks A tot C.

![Prog-indeling](../../images/screens/keysprog.png)

1. Houd **SAMPLE** ingedrukt op een instrumenttrack om **Keys** te zien.
2. Draai **K3** naar **Prog**.
3. Draai de encoder om een reeks te kiezen. Zijn naam staat op het scherm.
4. Speel op de pads. Druk op **PAD BANK** voor bank B en C.

Het akkoord dat in het bestand als grondtoon is gemarkeerd, staat in de kleur van de track. Een pad
zonder akkoord is donker.

| Bediening | Actie |
| --- | --- |
| Encoder | De reeks kiezen |
| **K1** | Toonsoort. Alle akkoorden verschuiven naar de nieuwe toonsoort. |
| **K2** | Voicing: File (zoals in het bestand), Close, Open of Spread |
| **K3** | Indeling |
| **−** / **+** | Octaaf |
| **PAD BANK** | Banks A–C |

Perfect'OS zoekt reeksen in deze mappen op de SD-kaart, en in hun
submappen tot vier niveaus diep (bijvoorbeeld een map per genre):

- `PerfectOS/Progressions` (je eigen reeksen)
- `Progressions`
- `PerfectOS/Samples/Expansions` (in de mappen van elke expansion)

### Maak je eigen akkoorden

1. Zet op **Keys** **K3** op Scale, Chromatic of Chords.
2. Houd de pads van het akkoord ingedrukt. **B2** toont **STORE**.
3. Druk op **B2**. De indeling verandert in **Prog**. Lege pads hebben een omlijning.
4. Druk op de pad voor het akkoord. Om te annuleren druk je op **B1** (**BACK**).

![Een akkoord opslaan](../../images/screens/keysprogstore.png)

Perfect'OS slaat de reeks op in `PerfectOS/Progressions` op de SD-kaart. Een
nieuwe reeks heet Mine 1, Mine 2 enzovoort. Voeg je een akkoord toe aan een
reeks uit een andere map, dan slaat Perfect'OS de gewijzigde kopie op in
`PerfectOS/Progressions` en verandert het het oorspronkelijke bestand niet.

Het project bewaart de reeks van elke track, zijn toonsoort en zijn voicing.

## MIDI-tracks

Een MIDI-track stuurt zijn pads, clips en arpeggiator naar een extern
instrument op zijn eigen poort en kanaal.

Om er een te maken: kies een lege track, draai naar **MIDI** en druk op de encoder.
Draai naar **Out jack**, **USB-C** of **All USB** en druk nogmaals.

| Toets | Pagina's |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: opent de Edit-pagina's. |

**DEVICE**: **K1** poort (de MIDI Out-aansluiting, USB-C, alle USB-apparaten, of een
USB-apparaat bij naam), **K2** kanaal. De afbeelding toont de noten die uitgaan.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: bank MSB, bank LSB en programmanummer. Perfect'OS stuurt ze
als ze veranderen en als de track laadt. **Off** stuurt er geen. De afbeelding
toont de 128 programma's, zestien per rij, met het verzonden programma verlicht; de kaarten
noemen de nummers.

**EDIT** (**B3**): elke pagina van de MIDI-track (zie
[Edit-pagina's op een MIDI-track](#edit-paginas-op-een-midi-track)). Druk op **SAMPLE**
om terug te gaan naar Stage.

**CC**: drie MIDI-CC's op **K1**–**K3**. **SHIFT** + draaiknop bepaalt wat de
draaiknop stuurt: een CC-nummer, een 14-bit CC, pitch bend, channel pressure of een
NRPN. Bewegingen van de draaiknop worden opgenomen als Motion. Elke controller toont zijn General MIDI-
naam boven een balk van zijn niveau; de kaarten noemen de nummers.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** samplet het instrument in een keygroup-programma; zie
[Een extern instrument auto samplen](#een-extern-instrument-auto-samplen). Voor
hoe MIDI-tracks zijn ontworpen, zie de
[ontwerpnotities over MIDI-tracks](../../MIDI_TRACKS.md).

### Edit-pagina's op een MIDI-track

Druk op **B3** (**EDIT**) op Stage. **B1** en **B3** gaan naar de pagina ervoor
en erna. **B2** (**MAP**) toont elke pagina: draai de encoder naar een pagina en
druk om te openen. Draai op een pagina met twee rijen kaarten de encoder om
van rij te wisselen.

| Pagina | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: −50 tot +50 ms. − stuurt de noten van de clip zoveel eerder, voor een instrument dat te laat klinkt (een op een computer: ongeveer −12 ms); + later. Wat je speelt gaat meteen uit (met MIDI FX tot 3 ms later), alleen later bij een +vertraging |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Tweede rij: het eigen programma van deze clip, verzonden als de clip start |
| **SLOTS 1**–**8** | Drie draaiknoppen per pagina, 24 in totaal. Tweede rij: wat elke stuurt (CC, 14-bit CC, pitch bend, channel pressure of NRPN). | | |
| **PADS** | **LAYOUT**, zoals op Keys | **NOTE**: op Drums, de noot van de laatst gespeelde pad, met zijn General MIDI-drumnaam | |
| **EXPRESS** | **BEND** | **PRESSURE**: hoe de padkracht uitgaat (Poly, Channel of Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: een `.syx`-bestand in `PerfectOS/SysEx` op de kaart | **ON LOAD**: verstuur het als het project laadt | Druk op de encoder om het nu te versturen |

De eerste drie slots zijn de draaiknoppen van de pagina **CC** op Stage.

### Het instrument via de track horen

De pagina **AUDIO** brengt het geluid van het instrument terug in Perfect'OS op de
MIDI-track. Het speelt dan via het niveau, de panning, de effecten en de sends van de track,
zoals het geluid van elke andere track.

1. Sluit de audio van het instrument aan op de ingangen aan de achterkant (of de micingang, of
   USB).
2. Kies de MIDI-track en druk op **B3** (**EDIT**) op Stage.
3. Druk op **B2** (**MAP**), draai naar **Audio** en druk op de encoder.
4. Draai **K1** (**SOURCE**) naar de ingang waarop het instrument zit, zoals de **SOURCE** van
   Record en van een audiotrack.
5. Speel op de pads. Het instrument speelt via de track.

| Bediening | Actie |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic of USB. |
| **K2** (**MONITOR**) | On: de ingang speelt via de track. Off: de track is stil. |
| **K3** (**LEVEL**) | Het niveau van de ingang in de track. |

USB van een computer speelt rechtstreeks naar de aansluitingen zolang **USB-C in** van Settings
op **Direct** staat (de standaard), op het **LEVEL**, het niveau en de panning van de track maar
zonder zijn effecten, zodat een instrument op de computer sneller op de pads antwoordt.
**MONITOR** zet het nog steeds aan en uit, en de track muten laat het wegsterven.
Zet **USB-C in** op **Tracks** om het via de effecten van de track te horen.

De MPC neemt geluid van de mic of van de ingangen aan de achterkant, niet beide tegelijk, en
de ingangen aan de achterkant gaan voor. Terwijl een andere MIDI-track of een Looper-loop de
ingangen aan de achterkant gebruikt, toont een track die op **Mic** staat **IN USE** en is hij stil. Twee
MIDI-tracks kunnen Rear L en Rear R nemen. Input Config en audiotracks volgen
dezelfde regel.

## Neem een instrument of een stem op als noten

Op een plug-in-, keygroup- of MIDI-track luistert Record naar wat je speelt of
zingt en schrijft het als noten in een clip van de track.

1. Kies de track en druk op **SAMPLE RECORD**.
2. Kies de ingang met **K1** (**SOURCE**), de lengte met **K2**
   (**REC LENGTH**) en het niveau dat de opname start met **K3**
   (**THRESHOLD**), zoals [op een kit](kits-and-sampling.md#een-sample-opnemen).
3. Druk op **SHIFT** + **B1** (**NOTES**) en stel in wat je speelt (hieronder).
   **SHIFT** + **B1** nog eens brengt **SOURCE** terug.
4. Druk op de encoder en speel. De opname begint bij de drempel; druk nog eens om
   meteen te beginnen.
5. Druk op de encoder of op **STOP** om te stoppen. Met een **REC LENGTH** stopt
   de opname vanzelf.

![A take on a plug-in track](../../images/screens/record_notes_take.png)

De noten gaan naar de gekozen clip als die leeg is, anders naar de volgende lege.
Ze worden niet gequantized. Eén keer **UNDO** haalt ze er weer uit. Een opname
kan 60 seconden lang zijn, en het geluid ervan wordt niet bewaard.

| **NOTES** | Waarden |
| --- | --- |
| **K1** (**SOUND**) | **Voice**, **Guitar**, **Bass**, **Piano**, of **Other** voor een fluit, een trompet en de rest. |
| **K2** (**PLAY**) | **Mono**: één noot tegelijk. **Poly**: akkoorden. Voice is altijd Mono. |
| **K3** (**BENDS**) | **Off**: een opgedrukte snaar is één noot, op de toonhoogte waarop hij begint. **Steps**: elke halve toon die een bend vasthoudt is een eigen noot. **Bend**: één noot, met de bend in de pitch-bend-baan van de clip. Piano is altijd Off. |
| **SHIFT** + **K3** (**RANGE**) | Hoe ver **Bend** reikt: 2, 3, 4 of 12 halve tonen. Stel het in op het pitch-bend-bereik van de synth. Dat van een keygroup is altijd 2. |

Akkoorden zijn een ruwe versie. Reken erop dat sommige noten ontbreken of fout
zijn, en corrigeer ze op [Roll](sequencing.md#de-clipeditors). **Piano** en
**Guitar** krijgen de meeste akkoordnoten goed, en enkele lijnen komen
nauwkeuriger uit dan akkoorden. Bij **Poly** schrijft **Bend** alleen een bend
als er één noot alleen klinkt.

### Gitaar en Piano duren langer

Met **SOUND** op **Guitar** of **Piano** vindt een netwerk dat op dat instrument
is getraind de noten. Het draait op de MPC zelf en stuurt niets ergens heen.

- Een opname heeft ongeveer zijn eigen lengte nodig om gelezen te worden, in een
  druk project tot het dubbele. De bovenste regel toont het percentage. De andere
  geluiden hebben een paar seconden nodig.
- Je kunt Record verlaten en doorwerken. De noten gaan in de clip als ze klaar
  zijn.
- Druk op de encoder om het af te breken. De opname is dan weg.
- Zegt de melding **basic**, zoals in **A1 · 12 basic**, dan is het netwerk niet
  gedraaid en zijn de noten gevonden zoals bij de andere geluiden. Het project
  laat te weinig geheugen vrij (er is ongeveer 600 MB nodig), of de map `notes`
  ontbreekt in `autorun/perfectos` op de kaart.

### Na de opname

Het plaatje toont de noten boven het geluid. Zwakke noten die zijn weggelaten,
staan als omtrekken. De draaiknoppen wijzigen de clip die de opname maakte:

- **K1** (**SENSITIVITY**): draai omhoog om de zwakke noten erbij te halen,
  omlaag om er meer weg te laten. Zegt de melding **Only faint notes**, dan staat
  er nog niets in de clip: draai omhoog.
- **K2** (**PLAY**) en **K3** (**BENDS**), zoals hierboven.
- **SHIFT** + **B1** gaat door naar **SOUND**, dan naar **SOURCE**. Een nieuwe
  **SOUND** of **PLAY** leest de opname opnieuw.

Dit geldt tot de volgende opname, of tot je Record verlaat of een andere track
kiest. Bewerk je de clip zelf, dan laten de draaiknoppen hem los.

### Een frase die je al speelde

**SHIFT** + **SAMPLE RECORD** (Audio Recall) maakt van de laatste frase van de
ingang noten, met dezelfde instellingen. Het reikt zo ver terug als
**Recall length** in Settings, hoogstens 60 seconden.

### De track live spelen met een gitaar of bas

Met **LIVE** aan bespeelt de gitaar of bas op de ingang de track terwijl je
speelt.

1. Druk op Record op **SHIFT** + **B1** (**NOTES**) en zet **SOUND** op
   **Guitar** of **Bass**. **LIVE** werkt met deze twee.
2. Druk op **SHIFT** + **B3** (**LIVE**) en speel één noot tegelijk, geen
   akkoorden.
3. Spelen zachte noten niet, zet **THRESHOLD** lager. Speelt ruis noten, zet hem
   hoger.

Het scherm toont de noot, hoe ver die van de toon af zit, en de laatste acht
noten.

- Met **SEQ RECORD** aan gaan de noten in de clip, zoals bij pads.
- **SENSITIVITY**: hoger is sneller, met meer foute noten. Druk op **SHIFT** +
  **B1** met **LIVE** aan tot het verschijnt.
- Lage noten worden langzamer gevonden dan hoge, dus een bas reageert later dan
  een gitaar.
- Een opgedrukte snaar speelt de dichtstbijzijnde noten. **PLAY** en **BENDS**
  doen hier niets.
- **SHIFT** + **B3** nog eens stopt het. Ook Record verlaten, een opname starten
  of een andere track kiezen doet dat.

---

Vorige: [Plug-ins](plug-ins.md) · [Inhoud](../GUIDE.md) · Volgende: [Audiotracks](audio-tracks.md)
