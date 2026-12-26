# Sequencing

Vorige: [Audiotracks](audio-tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Song](song.md)

## Scenes

Een clip zijn de noten en Motion van één track. Een scene is een set clips, één
per track. Tot versie 0.4.5 noemde Perfect'OS een clip een patroon en een scene
een sequence.

Scenes staan standaard uit: elke track speelt de clip waarop je hem zet, en
niets anders verandert dat. Om scenes te gebruiken zet je [Settings](settings.md)
> **SEQ** > **Scenes** op **On**. Met **Scenes** uit:

- Opent **SEQ** Clips. Er is geen pagina Scenes, en **B1** blijft op Clips.
- Wordt een clip die je start en een mute die je instelt in geen enkele scene
  bewaard. De kop van Clips toont geen scene, de cellen tonen geen **S1** en de
  tracklijst toont geen ≠.
- Start **SHIFT** + pad met **SEQ** ingedrukt een clip, zoals een pad doet.
- Laat **Scenes** uitzetten elke track waar hij is. Wat de scenes van het project
  bewaren, blijft in het bestand en komt terug als je **Scenes** weer aanzet.

Tijdens een les zet Perfect'OS **Scenes** op **On** en **Launch** op **Next bar**
(zie [Wanneer een start begint](#wanneer-een-start-begint)), zodat alles op de
volgende maat reageert. Als de les eindigt, gaan beide instellingen terug naar
wat je had (zie [Lessen](basics.md#lessen)).

De rest van deze sectie is voor **Scenes** aan.

Een scene bewaart voor elke track één clip, of laat de track uit. Een scene
starten zet elke track op zijn clip als de scene die speelt eindigt, zoals in de
standaard-app (zie [Wanneer een start begint](#wanneer-een-start-begint)).

- De scene die je het laatst startte, is de scene in de hand. Als je een clip op
  een track start (op Clips, of met **SEQ** ingedrukt), bewaart de scene in de
  hand hem.
- Een nieuwe scene bewaart niets: hem starten verandert geen clips, en elke track
  speelt door. De eerste clip die je erin start, bewaart de clips van alle tracks
  zoals ze nu spelen.
- **SEQ** + **STOP** zet de gekozen track uit in de scene in de hand. Hij stopt
  waar een start zou beginnen. Druk nog eens op **SEQ** + **STOP**, of start een
  van zijn clips, om hem weer aan te zetten.
- Een scene bewaart trackmutes. Demp een track (**MUTE** + pad) en de scene in de
  hand bewaart hem gedempt. Een scene starten dempt en ontdempt zijn tracks zoals
  hij ze bewaart, als zijn clips beginnen. Een track waarvoor de scene niets
  bewaart, behoudt zijn mute.
- Clips worden gedeeld. Als twee scenes dezelfde clip bewaren, verandert een
  bewerking beide. Om er een te wijzigen kopieer je de clip (houd een pad
  ingedrukt en druk op een andere) en start je de kopie. Een scenekopie
  (**SHIFT** + **ERASE** op Scenes) krijgt kopieën van de clips.
- Follow actions, ketens en de song veranderen niet wat een scene bewaart.

### Wanneer een start begint

Tijdens het afspelen bepaalt [Settings](settings.md) > **SEQ** > **Launch**
wanneer een start begint:

- **Clip end** (de standaard, zoals in de standaard-app): een clip die je start,
  begint als de clip die op zijn track speelt eindigt. Een scene begint als de
  langste clip die op een track speelt eindigt. Al zijn tracks beginnen samen,
  met het tempo en de mutes van de scene. Een track die met **SEQ** + **STOP** is
  uitgezet, stopt daar ook.
- **Next bar**: de start begint op de volgende maat.

Een start begint altijd op een maatstreep. Als de lengte van een clip geen hele
maten is, begint de start op de eerste maatstreep nadat de clip eindigt.
Terwijl een start wacht, knippert zijn cel of pad, is de plaatsbalk amber en
heeft de melding een klok. Druk op een andere pad om te wijzigen wat er komt.
Gestopt begint een start meteen.

Ketens, het resultaat van VARY, een nieuwe opname, een capture, ongedaan maken
en een clip die op Song is geopend, beginnen op de volgende maat. Terwijl de song
speelt, schrijft Seq Record een start waar hij begint (zie [Song](song.md)).

Druk op **SEQ** om de scenepagina's te openen. **B1**–**B3** zijn **SCENES**
(**CLIPS** met Settings > SEQ > **Scenes** Off), **ROLL** en **MOTION**. **SEQ**
opent de pagina die het laatst open was op de gekozen track (Scenes, of Clips
met **Scenes** uit, tot je een andere opent). Op een van deze pagina's gaat
**SEQ** naar Scenes (Clips met **Scenes** uit). **SHIFT** + **SEQ** opent Step
Edit (zie [De clipeditors](#de-clipeditors)).

**Scenes** toont de 16 scenes van de bank, uitgelegd als de pads: pad 1 links
onder, pad 13 links boven. Druk op een pad om zijn scene op de volgende maat te
starten (meteen als je gestopt bent). Zie [De pagina Scenes](#de-pagina-scenes) voor
de rest van de pagina.

![Scenes](../../images/screens/scenes.png)

## Clips

Druk op Scenes nog eens op **B1** om **Clips** te openen. De lange stip onder
**B1** toont welke van de twee pagina's open is. Clips is de pagina voor één
track: gebruik hem om de clip te kiezen die de track speelt in de scene in de
hand.

**Clips** toont de 16 clips van de bank in beeld van de gekozen track, uitgelegd
als de pads. Druk op een pad om de clip in die cel alleen op de gekozen track te
starten. De scene in de hand bewaart hem. De kop toont de scene in de hand
(**SCENE 2**), met zijn naam als hij die heeft. Als er ruimte is, toont de kop
ook de bank (**BANK A**) en Rec Quantize: een magneet met **ON** of **OFF**. Een
track met een andere snelheid toont zijn snelheid (**×2**) rechts.

![Clips](../../images/screens/patterns.png)

Elke cel toont:

- De naam van de clip: zijn bank en pad, **A1** tot **H16**. Elke pagina en
  melding noemt een clip zo. ▶ als hij speelt. Een klok en een knipperende ring
  als hij in de wachtrij staat (zie [Wanneer een start begint](#wanneer-een-start-begint)).
- Een tint als de clip noten heeft.
- Een pijl als de clip een follow action heeft.
- De scenes die de clip bewaren: **S1 S2**, of **S1 +2** voor meer. Een
  bewerking van de clip verandert ze allemaal.

De rechterkant toont de acht tracks in beeld: de richting van de track (▶ vooruit,
◀ **REV**, een dobbelsteen **RND**), de clip die elk speelt, de snelheid van de
track als die niet ×1 is, en een voortgangsbalk (– als niets speelt). **OFF**
markeert een track die in zijn scene uit staat. Een ≠ toont een track die niet
op de clip staat die de scene in de hand voor hem bewaart (een follow action, een
keten of Song heeft hem verplaatst). Druk op de encoder om elke track terug te
zetten. De pads lichten op zoals de cellen.

| Bediening | Actie |
| --- | --- |
| Pad | Start de clip van de gekozen track (zie [Wanneer een start begint](#wanneer-een-start-begint); meteen als je gestopt bent). |
| Houd een pad + pad | Kopieer de clip. Druk tussen de twee op **PAD BANK** om naar een andere bank te kopiëren. |
| **ERASE** + pad | Wis de clip: zijn noten en Motion (één keer ongedaan maken). |
| **ERASE** los | Wis de clip van de gekozen track op dezelfde manier. |
| **SHIFT** + **ERASE** | Kopieer een clip: druk op de clip, dan op waar hij heen moet (op deze of een andere track). |
| **SHIFT** + pad | De opgedrukte **SHIFT**-functies. |
| Encoder | Kies de vorige / volgende track. |
| **SHIFT** + encoder | Verplaats de afspeelkop met één rasterstap. Gestopt bepaalt dit waar **SHIFT** + **PLAY** verdergaat. |
| Druk op encoder | Start de scene in de hand opnieuw: elke track gaat terug naar de clip die hij bewaart. |
| **PAD BANK** | Clipbank A–H. De bank-LED's tonen hem. |
| **−** / **+** | Kies de vorige / volgende track. |
| **K1** | Cliplengte: Free, 1 tot 16 maten, een maat per keer, dan 24, 32, 48, 64, 96 en 128 maten. **Free** is er voor een lege clip: de eerste opname bepaalt de lengte (zie [Vrije lengte](#vrije-lengte)). **SHIFT**: de lengte in zestiende noten, 1 tot 64 (tot vier maten van 4/4). De kaart toont een lengte die geen hele maten is als zestienden: **7/16**. Noten voorbij een kortere lengte blijven bewaard en spelen weer mee als de clip langer is. |
| **K2** | Raster (Q): 1/4 tot 1/64, met triolen. **SHIFT**: maatsoort: die van het project, of met een tempo per clip die van de gekozen clip zelf (zie [Tempo](#tempo)). |
| **K3** | Swing van de clip van de gekozen track (50–75 %, 50 % is recht): elke noot die het dichtst bij elke tweede rasterstap ligt, speelt zoveel later. **K3** van Time Correct stelt dezelfde swing in. De swing voor elke track staat op [Tempo](#tempo). **SHIFT**: de snelheid van de track, ×1/64 tot ×4 (zie [Tracksnelheid](tracks.md#tracksnelheid)). Het metronoomniveau staat op [Tempo](#tempo). |
| **SHIFT** + **LOOP** | De richting van de track: om de beurt **FWD**, **REV** of **RND** (zie [Trackrichting](tracks.md#trackrichting)). |
| **SHIFT** + **B1** | **SCENE**: het tempo en de naam van de scene in de hand. Niet met **Scenes** uit. |
| **SHIFT** + **B2** | **FOLLOW**: de follow action van de gekozen clip. |
| **SHIFT** + **B3** | **VARY**: het variatieblad. |

**SHIFT** + **B1** of **B2** nog eens gaat terug naar de clipkaarten. **B1** gaat
naar Scenes (met **Scenes** uit blijft **B1** op Clips).

**SHIFT** + **PLAY** gaat verder vanaf waar het afspelen stopte: de plek van de
gekozen track in zijn clip, ook op een track met een andere snelheid.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Draai aan de encoder om Thinner, Busier, Humanised, Reversed, Octave up of
  Octave down te kiezen. Octave up en Octave down zijn niet beschikbaar op een
  kit. De titel van het blad noemt de clip waarin het resultaat komt (**Into A3**).
- **K1** stelt de hoeveelheid van Thinner, Busier en Humanised in. Zijn kaart
  blijft in beeld onder het blad.
- Druk op de encoder of op **B3** (**DO IT**) om het resultaat in de volgende
  lege clip te schrijven. Hij speelt vanaf de volgende maat. **B1** (**BACK**)
  sluit het blad.

## SEQ ingedrukt houden

Houd **SEQ** ingedrukt op elke pagina. De pads worden de clips van de gekozen
track, zoals op Clips:

- De spelende clip is helder, een clip in de wachtrij knippert, clips met noten
  zijn gedimd.
- Druk op een pad om die clip op de gekozen track te starten (zie
  [Wanneer een start begint](#wanneer-een-start-begint); meteen als je gestopt bent).
  De andere tracks spelen door. Een lege clip start even lang als die welke
  speelt. De scene in de hand bewaart hem.
- Elke pad die je indrukt start zijn clip: de laatst ingedrukte speelt.
- Om een **keten** van clips te maken (tot acht), houd je de eerste pad ingedrukt
  en druk je de andere in volgorde in. Elk speelt één keer, dan het volgende. Een
  pad die je later indrukt, start zijn clip en beëindigt de keten.
- **SHIFT** + pad start die **scene** op elke track, zoals op Scenes. Terwijl
  **SHIFT** ingedrukt is, tonen de pads en het blad de scenes. Houd de pad van de
  eerste scene ingedrukt en druk op andere voor een keten van scenes. Elke scene
  speelt zo lang als de clip van de gekozen track erin, dan begint de volgende.
- Om een clip te kopiëren gebruik je **SHIFT** + **ERASE** (hieronder), of houd
  je op Clips een pad ingedrukt en druk je op een andere zonder **SEQ** ingedrukt
  te houden.
- **ERASE** + pad wist de noten en Motion van de clip (één keer ongedaan maken).
  **SHIFT** + **ERASE** kopieert een clip: druk op de clip, dan op waar hij heen
  moet.
- **−** / **+** starten de vorige / volgende clip.
- Om scenes te starten met **SEQ** + pad en clips met **SEQ** + **SHIFT** + pad,
  zet je **Seq + pad** op **Scenes** in [Settings](settings.md) > **SEQ**. Een
  keten van clips is dan **SEQ** + **SHIFT** + ingedrukte pad + pad.
- **STOP** zet de gekozen track uit waar een start zou beginnen (met **Scenes**
  aan, in de scene in de hand). Druk er nog eens op om de track weer aan te
  zetten.
- **K1**–**K3** stellen de lengte, het raster en de swing van de clip van de
  gekozen track in. De encoder stelt het tempo in. Druk erop om te wisselen
  tussen hele BPM en tienden.
- **B1**–**B3** openen Scenes (Clips met **Scenes** uit), Roll en Motion.
- **PAD BANK** stapt door de bank A–H (**SHIFT**: terug).
- **SEQ RECORD** begint een nieuwe opname in de volgende lege clip van de track.
  Tijdens het afspelen begint het opnemen meteen en begint de opname op de
  volgende maat. Noten die je vóór die maat speelt, komen in de laatste maat van
  de opname.
- **SAMPLE RECORD** bevriest of ontdooit clips. Zie
  [Een track bevriezen](tracks.md#een-track-bevriezen).

Na 0,3 seconde toont het blad de clips van de gekozen track en het tempo. De clip
die speelt is verlicht, die als volgende speelt knippert, en bij een keten toont
een klein nummer op een pad zijn plaats in de keten. Met **SHIFT** ingedrukt
toont het blad de scenes, en **OWN** toont een track die niet op de clip staat
die de scene in de hand voor hem bewaart. **NOW** **OFF** toont een track die in
de scene in de hand uit staat.

![SEQ ingedrukt: het blad](../../images/screens/seqchain.png)

## Opnemen

1. Kies een track en een clip.
2. Druk op **SEQ RECORD**. Als je gestopt bent, zet dit het opnemen scherp.
3. Druk op **PLAY**. Het opnemen begint. Tijdens het afspelen neemt **SEQ RECORD**
   meteen op.
4. Druk nog eens op **SEQ RECORD** om het opnemen te stoppen. Het afspelen gaat
   door.

![Opnemen scherp gezet](../../images/screens/recarmed.png)

Opnemen voegt toe aan de noten die al in de clip staan. Elke opname is één stap
ongedaan maken. Draai tijdens het opnemen aan een draaiknop om dat als Motion op
te nemen. Op Chop nemen ook de slicepads op (zie
[Slices opnemen](kits-and-sampling.md#slices-opnemen)).

- **SHIFT** + **Pad 4**: aftelling aan of uit. Een pad die in de laatste
  zestiende van de aftelling wordt aangeslagen, neemt op aan het begin van de
  opname, zo lang als je hem ingedrukt hield.
- **SHIFT** + **TAP TEMPO**: metronoom Off, On of Rec (alleen tijdens het
  opnemen).
- **SHIFT** + **Pad 10**: **Rec Quantize** aan of uit, zoals op de standaard
  MPC. Noten landen op de Q van de clip (**K2** op Clips). Terwijl opnemen
  scherp staat, toont de kop het in rood: een magneet en **Q 1/16** (de Q van de
  clip), of **Q OFF**. De kop van Clips toont ook een magneet met **ON** of
  **OFF** als er ruimte is. Mutes en solo's hebben hun eigen instelling,
  **Mute quantize** (zie [Mute en solo](basics.md#mute-en-solo)).
- **PLAY** ingedrukt houden tijdens het afspelen: Fill. Noten met een
  FILL-voorwaarde spelen.
- **ERASE** + **SEQ RECORD** op een kit: wis alle noten van de gekozen pad (één
  keer ongedaan maken).

### Vrije lengte

Een nieuwe clip is **Free**: je stelt zijn lengte niet in voordat je opneemt. De
kaart **K1** toont **Free**.

1. Kies een lege clip. **K1** toont **Free**.
2. Druk op **SEQ RECORD** en speel. De clip groeit een maat per keer. De kaart
   toont **A1 FREE** en de maten tot nu toe.
3. Druk nog eens op **SEQ RECORD**, of op **STOP**. De clip eindigt aan het eind
   van de maat die speelt, en loopt vanaf daar rond.

- Als je in het eerste achtste van een maat indrukt, eindigt de clip aan de
  maatstreep die net voorbij is. Wat je na de streep speelde, gaat naar het
  begin.
- Als andere tracks clips met noten spelen, neemt een nieuwe clip de lengte van
  de langste ervan aan, en toont **K1** die lengte. Wil je hem toch Free opnemen,
  draai **K1** onder 1 maat: de kaart toont **Free**, en de opname groeit vanaf
  de maat die speelt. De clip blijft Free als je hem weer start.
- Een clip die je start op Clips of met **SEQ** ingedrukt, neemt de lengte aan
  van de clip die speelt, zoals eerder.
- Draai **K1** naar een aantal maten, of gebruik Half of Double Seq, om de lengte
  zelf in te stellen. Draai op een lege clip **K1** onder 1 maat voor weer Free.
- Een opname waarin niets is opgenomen laat de clip Free. Eén keer ongedaan
  maken verwijdert de opname en maakt de clip weer Free.
- Een clip groeit tot maximaal 128 maten. Terwijl de song speelt, groeien
  opnames niet.

**Recall** (**SHIFT** + **SEQ RECORD**): Perfect'OS bewaart altijd de noten die
je speelt, met opnemen of zonder. Recall zet de laatste frase in clips: elke
track die speelde, gaat in de clip die hij speelt als die leeg is, anders in zijn
volgende lege clip, en die clips beginnen te spelen. In een nieuw project komt
een jam in A1. Dit is één stap ongedaan maken. In [Settings](settings.md)
(**SEQ**) bepaalt **Capture bars** hoeveel maten Recall neemt en **Capture
quantize** hoe hij de noten plaatst.

Terwijl de song speelt, schrijft **SEQ RECORD** ook de clips die je start in de
song. Zie [Opnemen in de song](song.md#opnemen-in-de-song).

## De clipeditors

**B2** (**ROLL**) en **B3** (**MOTION**) openen de clipeditors. Druk op
**SHIFT** + **SEQ** voor **Step Edit**, op elke pagina.

De kop van Roll, Motion en Step Edit noemt de clip die ze bewerken (**B4**).
Terwijl de track een andere clip speelt (een start wacht op het eind van de
clip), is hij amber, en ernaast ▶ en de clip die je hoort: **B4** **▶A1**. Op een
track die uit staat heeft de chip geen ▶-deel en is hij als omtrek getekend. De
kaarten die bij één clip horen, noemen hem ook: **B4 LENGTH**, **B4 Q**.

Een MIDI-keyboard dat de track speelt, schrijft noten op Roll en Step Edit zoals
de pads: op Roll met **SEQ RECORD** scherp, op Step Edit altijd.

**Roll**

Roll is een pianoroll. Op een kit is elke rij een pad.

![Roll](../../images/screens/roll.png)

- Draai aan de encoder om langs de noten van een stap te gaan, laag naar hoog,
  dan door naar de volgende stap. **−** / **+** gaan langs het akkoord in de stap
  en verplaatsen dan de toonhoogte van de cursor een halve toon.
- De noot onder de cursor is wit en wordt in de kop genoemd. De liniaal toont de
  plaats van de cursor in de kleur van de track: maat, tel en stap (**3.4.2**).
- Om noten met de pads te schrijven stop je en druk je op **SEQ RECORD** (zijn
  lampje knippert). Een pad schrijft dan een noot bij de cursor, één stap lang.
  Druk nog eens op **SEQ RECORD** als je klaar bent. **PLAY** terwijl het
  knippert begint een opname.
- Met **SEQ RECORD** uit, gestopt of spelend, speelt een pad alleen zijn geluid
  en verplaatst hij de cursor naar zijn rij. Op een noot die bij de cursor
  begint, kiest hij die noot.
- **PAD BANK** verplaatst de pads een octaaf omhoog (**SHIFT**: omlaag).
- **K1** lengte, **K2** velocity, **K3** kans van de noot onder de cursor.
  **SHIFT** + **K1**: schuif de noot vroeg of laat.
- Houd een pad ingedrukt op de noot onder de cursor en draai aan **K1**–**K3**
  om er Motion-banen op te vergrendelen. Houd ook **ERASE** ingedrukt en draai
  aan een draaiknop om de vergrendeling van die draaiknop te wissen. De noot
  blijft.
- **ERASE** los ingedrukt verwijdert de noot onder de cursor. **ERASE** + pad
  verwijdert elke noot van de toets van die pad (één keer ongedaan maken).
- Druk op de encoder voor het notenblad: accent, slide, tie en verwijderen als
  kaarten. Een lampje achter het woord van een kaart brandt zolang de noot dat
  heeft. Draai aan de encoder om er een te kiezen en druk erop. **B1** sluit het.
- Druk nog eens op **B2** (**ROLL**) voor de **TRIG**-kaarten van de noot:
  **K1** ratchet, **K2** ramp, **K3** trig-voorwaarde, zoals op Step Edit. De
  toets leest dan **TRIG**. Druk er nog eens op om terug te gaan. **HERE** van
  het Menu heeft dezelfde schakelaar: **TRIG CARDS** en **NOTE CARDS**. Roll
  houdt de kaarten waarop je hem liet: zolang dat de **TRIG**-kaarten zijn, leest
  **B2** ook op Scenes, Clips, Motion, MOD en MACRO **TRIG**.
- Op een kit met 16 Levels aan toont Roll de 16 Levels-pad, een rij voor elke
  toonhoogte. De rijen worden genoemd naar de eigen noot van de sample als die er
  een heeft.

**Gemarkeerde noten**: houd **SHIFT** ingedrukt en draai aan de encoder om noten
een voor een te markeren. De kop toont hoeveel (**4 SEL**). Om elke noot van een
pad te markeren houd je de pad ingedrukt en druk je dan op **SHIFT**: al zijn
noten in de clip worden gemarkeerd, bovenop de noten die al gemarkeerd zijn. Houd
meer pads ingedrukt om ook de hunne te markeren. Hetzelfde nog eens haalt ze
eruit. Met **SEQ RECORD** scherp schrijft een pad die op een lege plek wordt
ingedrukt geen noot als **SHIFT** volgt terwijl hij ingedrukt is. Op een gechopte
pad waarvan de noot onder de cursor een slice speelt, markeert de eerste
**SHIFT** de noten van die slice, de tweede alle noten van de pad, de derde
geen. Laat **SHIFT** los, en de bediening werkt op alle gemarkeerde noten:

![Gemarkeerde noten op Roll](../../images/screens/rollmarks.png)

- De encoder verplaatst ze een stap. **SHIFT** + encoder verplaatst ze een rij.
- **−** / **+** verplaatsen ze een octaaf.
- **K1** en **K3** stellen hun lengte en kans in.
- **SHIFT** + **K1** (**NUDGE**) verschuift ze allemaal vroeg of laat met
  hetzelfde aantal ticks, buiten het raster. De kaart toont hoe ver de noot onder
  de cursor van zijn rasterlijn zit (of de eerste gemarkeerde noot). Als een noot
  de clip zou verlaten of op een andere noot van zijn rij zou landen, beweegt er
  niets.
- **K2** verplaatst hun velocities samen: 60, 85 en 100 met 10 omhoog gedraaid
  worden 70, 95 en 110. De kaart toont de laagste en de hoogste (**60-100**). Hij
  stopt als de hoogste 127 of de laagste 1 bereikt.
- **SHIFT** + **K2** (**VEL RAMP**) laat hun velocity oplopen van de eerste naar
  de laatste. Bij 0 nemen ze allemaal de velocity van de eerste noot, zodat
  **K2** ze dan allemaal op één waarde zet.
- **ERASE** + encoder trekt ze naar het raster, een kwart van de weg bij elke
  klik.
- **ERASE** verwijdert ze. **MUTE** dempt ze (hol getekend); druk er nog eens op
  om ze te laten spelen.
- **NOTE REPEAT** stapt door hun ratchet: 2, 3, 4, 6, 8, uit.
- **SHIFT** + **ERASE** kopieert ze. Verplaats de cursor en druk op de encoder om
  ze daar te plakken.
- Tik op **SHIFT** om de markeringen te wissen.

**SELECT**: om noten te markeren die niet naast elkaar liggen, tik je twee keer
snel op **SHIFT**. De kop toont **SELECT**, en je markeringen blijven. De encoder
en **−** / **+** verplaatsen de cursor en laten de gemarkeerde noten waar ze zijn;
druk op de encoder om de noot onder de cursor te markeren, of de markering
ongedaan te maken. Tik één keer op **SHIFT** om **SELECT** te verlaten: de
gemarkeerde noten nemen dan de bediening over zoals hierboven.

De opgedrukte knoppen werken op de gemarkeerde noten, of anders op de noot onder
de cursor. Ze werken ook op Step Edit:

- **CHOP** splitst elke noot in tweeën.
- **SHIFT** + **CHOP** maakt van de noten legato: elk duurt tot de volgende.
- **SHIFT** + **LOOP** keert ze om (zonder gemarkeerde noten, de noten in beeld).
- **SHIFT** + **NOTE REPEAT** schrijft de arp van de track over elk akkoord als
  noten. Niet op kitpads.
- **LOOP** speelt alleen de maten in beeld telkens opnieuw (op Roll met
  gemarkeerde noten, hun maten), ook op een track met een andere snelheid. Hij
  stopt als je nog eens op **LOOP** drukt, de editor verlaat, of een andere track
  of clip kiest.

**Follow**: met **Follow** ingesteld in [Settings](settings.md) (**SEQ**)
bewegen Step Edit en Roll mee met de afspeelkop terwijl de clip speelt:

- **Off**: de weergave blijft waar je hem liet.
- **Page**: als de afspeelkop de maat in beeld verlaat, komt de volgende maat in
  beeld. De caret behoudt zijn plaats in de maat.
- **Step**: de caret gaat naar elke stap terwijl die speelt.

Terwijl hij volgt, verplaatst de encoder de caret niet. Stop om hem te
verplaatsen. Terwijl je een stap of een noot ingedrukt houdt, of een blad open
is, blijft de weergave stil.

**Notevoorbeeld**: met **Note preview** aan in [Settings](settings.md) (**SEQ**,
eerst aan) hoor je een noot die je schrijft of verplaatst zonder hem te spelen
eenmaal:

- Step Edit in STEPS-modus: een stap die je met een pad instelt, en een
  vastgehouden stap nadat je aan de encoder draait (zijn nieuwe toonhoogte, of op
  een kit de pad waarnaar hij verhuisde).
- Roll: de gemarkeerde noten nadat je ze omhoog of omlaag verplaatst (**SHIFT** +
  encoder, **−** / **+** een octaaf) of ze plakt (druk op de encoder).

Een verplaatsing met de encoder hoor je als de encoder stopt. Pads en MIDI-toetsen
hoor je terwijl je ze speelt, met de instelling aan of uit.

**Step Edit**

Druk op **SHIFT** + **SEQ** om **Step Edit** te openen, de stapeditor. Hij toont
de maat van de caret: de noten van elke stap stapelen zich op toonhoogte en
worden hoger met de velocity. Ratchet-hits staan naast elkaar. Een stap kan een
accentstip, een tie-boog, een slide-teken, een vergrendelvierkantje, een
voorwaardering en het tikje van de afspeelkop tonen. De stap van de caret is
amber. De maten van de clip zijn blokken onderaan. Het paneel eronder toont de
ingedrukte pads, of de noten van de stap en de volgende stap. De kop toont
**STEP** en **BAR**.

![Step Edit](../../images/screens/stepedit.png)

De pads hebben twee modi. **SHIFT** + **B1** (**PADS**) schakelt ertussen. De
LED op **PADS** brandt in de modus **STEPS**. Elke track houdt zijn modus vast:
Step Edit opent in de modus waarin je hem liet op de gekozen track. Een project
laden start elke track in de modus PLAY.

Modus PLAY (stapinvoer):

- Speel een pad of een akkoord. Het wordt bij de caret geschreven. De caret gaat
  door als je de pads loslaat.
- **B2** (**REST**) gaat door zonder te schrijven. **B3** (**BACKSPACE**) gaat
  terug en verwijdert die stap.
- De encoder verplaatst de caret door elke maat.
- **K1** lengte, **K2** velocity (Played gebruikt jouw velocity), **K3** kans op
  wat een pad schrijft.
- Nadat een pad schrijft, stellen **K1**-**K3** de noot van die pad op zijn stap
  in, zijn eigen lengte, velocity en kans: een piano op 100 % en een stem op 50 %
  kunnen een stap delen. De volgende pad begint weer met de waarden hierboven. De
  caret met de encoder, **REST** of **BACKSPACE** verplaatsen brengt die waarden
  terug.
- **ERASE** + pad wist alle events van die pad (één keer ongedaan maken).
  **ERASE** los ingedrukt verwijdert de noot bij de caret.

Modus STEPS:

![Modus STEPS](../../images/screens/stepeditsteps.png)

- De pads zijn de 16 stappen van de maat van de caret voor één geluid. Op een
  kit- of Drums-track is dat de laatste pad die je aansloeg; houd **SAMPLE**
  ingedrukt en druk op een pad om een andere te kiezen. Op een synth is het de
  laatste noot. De kop toont **STEPS** en de naam van het geluid.
- Druk op een pad om een stap in te stellen of te wissen. De pads verlichten de
  stappen van de maat.
- **Houd een stap ingedrukt** en draai aan **K1**–**K3** om Motion-banen erop te
  vergrendelen (een parameter lock). Draai aan de encoder om zijn toonhoogte te
  wijzigen; op een kit verplaatst dit de noot naar de volgende pad.
- **Een lock wissen**: houd de stap ingedrukt, houd dan **ERASE** ingedrukt en
  draai aan de draaiknop van de lock. De noten van de stap en zijn andere locks
  blijven. **SHIFT** + **−** brengt de lock terug.
- **K1** lengte, **K2** velocity, **K3** kans van de stap. Op een kit stelt
  **SHIFT** + **K1** (**LANE**) de baanlengte van de pad in. Zie
  [Banen met een eigen lengte](#banen-met-een-eigen-lengte).
- **ERASE** + pad wist de stap. **ERASE** los ingedrukt wist de stap van de
  caret.

![Een steplock](../../images/screens/stepslock.png)

In beide modi:

- **B1** stapt door de kaartensets: **NOTE**, **LOCK** (de Motion-banen die op de
  stap van de caret zijn vergrendeld; **ERASE** + draaiknop wist er een),
  **TRIG**, op een kit of keygroup **SOUND** (zie
  **Het eigen geluid van een stap**, hieronder) en, op een kit- of
  Drums-baan, **EUCLID**.
- **TRIG**: **K1** ratchet (1–8 hits), **K2** ramp, **K3** trig-voorwaarde
  (Always, n:m, Fill, First, Pre, Nei en hun tegenhangers). Op een kit stelt
  **SHIFT** + **K2** de pitch-ramp van een pad in.
- **EUCLID**: **K1** hits, **K2** stappen, **K3** rotatie. **SHIFT** + **K1**
  stelt de baanlengte in.
- **SHIFT** + **B2** (**TIE**) bindt de noten van de caret aan de volgende stap.
  Druk er nog eens op om los te maken.
- **SHIFT** + **B3** (**INSERT**) zet een lege stap bij de caret en schuift de
  rest later. De noten van de laatste stap vallen van het eind af.
- Verder stellen **SHIFT** + **K1**–**K3** de cliplengte in zestienden in (de
  kaart **STEPS**, tot 64), Q en maatsoort.
- **−** / **+** wijzigen het octaaf (op een kit, de bank).
- Druk op de encoder, **SEQ** of **SHIFT** + **SEQ** gaan terug naar Scenes,
  Clips, Roll of Motion, wat het laatst open was op de track.

![SHIFT ingedrukt op Step Edit](../../images/screens/stepeditshift.png)

### Het eigen geluid van een stap

Op een kit- of keygroup-track heeft **B1** op Step Edit een vierde kaartenset,
**SOUND**. Hij bepaalt wat de stap van de caret speelt, of de vastgehouden stap
in de modus STEPS. Op een kit werkt hij op de noot van de baan (die van de
laatste pad).

| Kaart | Waarden |
| --- | --- |
| **K1** **SOUND** | **PAD** (de eigen sample van de pad), of elke sample op een kit- of keygroup-pad van het project. De stap speelt hem via zijn eigen pad: de stemming, envelop, het filter, de Pad FX en de sends van de pad. |
| **K2** **SLICE** | **PAD** (het hele gebied), een slice van de chop van de sample, of **RND** (bij elke hit een willekeurige slice). |
| **K3** **PLAY** | **PAD** (zoals de pad hem speelt), **FWD**, **REV**, of **RND** (bij elke hit willekeurig vooruit of omgekeerd). |

- **ERASE** + draaiknop zet die kaart terug op **PAD**.
- Een stap met een eigen sample heeft een ring om zijn noot. De uiteinden van een
  noot tonen **PLAY**: naar achteren gericht voor **REV**, naar voren voor
  **FWD**, beide voor **RND**.
- Het paneel toont waar het geluid vandaan komt (zijn track en pad), zijn naam,
  en de hele sample met de slice van de stap verlicht.
- **RND** kiest elke keer dat de clip vanaf het begin speelt op dezelfde manier,
  zodat een print of een render speelt zoals je hoorde.

**SAMPLE SELECT** op Step Edit met een stap ingedrukt (of op de **SOUND**-kaarten)
zet de geluiden op de pads:

| Bediening | Actie |
| --- | --- |
| Pad | De stap speelt de sample van die pad. Hij wordt eenmaal gehoord. |
| **−** / **+** | De track waarvan de pads worden getoond (kits en keygroups). |
| **PAD BANK** | De bank A–H (**SHIFT**: terug). |
| Encoder | Het volgende of vorige geluid van alle tracks. |
| **B1** (**CLEAR**) | De stap speelt weer zijn eigen pad: **SOUND**, **SLICE** en **PLAY** terug naar **PAD**. |
| **B2** (**SLICES**) | De pads worden de slices van de sample van de stap. Druk op een pad om **SLICE** in te stellen. |
| **SAMPLE SELECT** of druk op encoder | Terug naar de stappen. |

Een stap bewaart de sample, niet de pad: een pad die later met een andere sample
wordt geladen, laat de stap zoals hij is.

**De clip langer maken**: als de caret op de laatste maat staat, verschijnen een
**+** en een pijl aan de rechterrand. De clip kan groeien.

1. Draai aan de encoder voorbij de laatste stap, of druk op **REST**, of blijf
   schrijven. De caret gaat door in een nieuwe maat. De stappen zijn omtrekken en
   de kop toont **NEW BAR**.
2. Schrijf daar een stap: een pad in de modus PLAY, een pad in de modus STEPS, of
   een toets op een MIDI-keyboard. De clip groeit tot het eind van die maat. De
   stap en de nieuwe lengte zijn één keer ongedaan maken.

- Laat de nieuwe maat leeg en de clip blijft zoals hij was. Draai er voorbij en
  de caret gaat terug naar stap 1.
- In de modus STEPS lichten de pads voorbij het eind van de clip zwak op, zoals
  lege stappen. Druk op een om de clip te laten groeien.
- Een clip groeit tot maximaal 128 maten.

![Een nieuwe maat op Step Edit](../../images/screens/stepeditspare.png)

![De TRIG-kaarten](../../images/screens/stepsratchet.png)

![De EUCLID-kaarten](../../images/screens/stepseuclid.png)

**Motion**

Motion toont elke baan van de clip die opgenomen draaiknopbewegingen bevat, één
rij per baan: links de naam van de baan, rechts zijn lijn over de clip. De kop
toont hoeveel banen de clip bevat. Een baan waarvan het effectslot sindsdien is
leeggemaakt, wordt ook getoond, met zijn slot en parameter (**FX 2 PARAM 1**),
zodat zijn punten kunnen worden gewist. Om Motion op te nemen draai je op elke
pagina aan een draaiknop terwijl **SEQ RECORD** aan staat. Een beweging die over
een oudere heen wordt opgenomen, vervangt die: de oude punten verdwijnen terwijl
de draaiknop beweegt, en blijven waar je hem met rust laat. Op een plug-in- of
MIDI-track wordt ook padkracht opgenomen, één **PRESSURE**-baan per noot
(**PRESSURE C4**). Een clip zonder toont **No motion**.

De baan in de hand heeft de hoge rij. **K1**–**K3** zijn zijn groep van drie
banen (banen 1–3, 4–6 enzovoort), elk gemarkeerd in de kleur van zijn draaiknop;
de andere rijen zijn grijs. Er zijn zeven rijen tegelijk in beeld. Met meer
volgt de lijst de baan in de hand, en een pijl met een getal toont hoeveel banen
eronder zitten.

| Bediening | Wat het doet |
|---|---|
| **−** / **+** | De baan ervoor of erna. Voorbij **K3** komen de volgende drie banen op de draaiknoppen. |
| **K1**–**K3** | Draaien: die baan in de hand. Met **SEQ RECORD** aan wordt de beweging erin opgenomen. De baan van een kitpad kiest die pad. |
| Pad (kit) | Speelt de pad en zet zijn eerste baan in de hand. Pads met Motion zijn verlicht, de pad van de baan in de hand wit. |
| Encoder | Gaat langs de punten van de baan in de hand. De kop toont waar het punt onder de cursor ligt en zijn waarde. |
| **ERASE** (gestopt) | Wist het punt onder de cursor. |
| **ERASE** ingedrukt (spelend) | Wist de punten van de baan in de hand terwijl de afspeelkop ze passeert, in rood getoond. Laat los om te stoppen. Eén keer ongedaan maken. |
| **ERASE** + **K1**–**K3** | Wist de baan van die draaiknop meteen. **SHIFT** + **−** brengt hem terug. |

Om één punt te wissen:

1. Kies de baan met **−** / **+**, zijn draaiknop of zijn pad.
2. Draai aan de encoder om langs de punten van de baan te gaan. Het punt onder de
   cursor is wit.
3. Druk op **ERASE**. Het punt verdwijnt en de cursor gaat naar het volgende.

Op een kit worden ook padmutes opgenomen. Met **SEQ RECORD** aan houd je **MUTE**
ingedrukt en druk je op een pad: de mute gaat in de clip op de baan **MUTE** van
de pad, aan of uit, zonder stappen ertussen. Elke ronde van de clip begint met de
mutes zoals je ze instelde, en **STOP** zet ze terug. De baan verschijnt op
Motion als **A05 MUTE**; draai aan zijn draaiknop om de pad daar te dempen of te
ontdempen.

De mute van een hele track wordt op dezelfde manier opgenomen, op elk soort
track. Met **SEQ RECORD** aan open je de mixer, houd je **MUTE** ingedrukt en druk
je op de pad van de track. De mute gaat in de clip die die track speelt, welke
track ook is gekozen, en verschijnt op de Motion van die track als **TRACK
MUTE**. Eén keer ongedaan maken neemt de hele opname terug, met de mutes op elke
track. De mixer en de pads tonen de mute die je hoort, en **MUTE** + pad zet die
om. Bevroren tracks en lege clips nemen geen mutes aan, en solo's worden niet
opgenomen.

Ook Flex Beat wordt opgenomen. Met **SEQ RECORD** aan druk je op een pad op Flex
Beat (**SHIFT** + **PAD FX**): het effect komt op de baan **FLEX BEAT** van de
gekozen track, en **K3** op zijn baan **FLEX MIX**. Elke ronde van de clip begint
met Flex Beat op Empty en de mix zoals je hem instelde, en **STOP** zet beide
terug. Met Loop aan krijgt een effect dat nog speelt als de clip rondkomt een
punt aan het begin, zodat het doorspeelt. Een One Shot speelt tot het eind van
zijn maat. Beide banen veranderen de master, dus gebruik ze op één track
tegelijk: als twee tracks ze hebben, telt het laatste punt. Een pad die je met de
hand indrukt, speelt tot het volgende punt van de baan.

![Motion](../../images/screens/motion.png)

Je kunt Motion ook met de hand tekenen, als punten verbonden door rechte lijnen,
zonder **SEQ RECORD**. Houd **SHIFT** ingedrukt en druk op **B3** (**DRAW**) om
de tekenmodus aan of uit te zetten. Terwijl hij aan staat, toont de kop **DRAW**
en waar de cursor is, en het lampje van de toets brandt zolang je **SHIFT**
ingedrukt houdt.

Punten komen op de baan in de hand. Om een nieuwe baan te beginnen draai je eerst
aan zijn parameter, op elke pagina: met de tekenmodus aan toont Motion hem als
een lege rij, en **SHIFT** + **B3** zet hem in de hand. Op een clip zonder Motion
is de eerste baan die wordt aangeboden de stemming van de laatste pad van de kit,
anders de eerste favoriet van de track.

| Bediening | Wat het doet in de tekenmodus |
|---|---|
| Encoder | Verplaatst de cursor één stap van Q tegelijk. Hij stopt onderweg bij elk punt van de baan en gaat tot het eind van de clip: een punt daar is de waarde die de baan bereikt als de clip rondkomt. |
| **PUSH** | Voegt een punt toe bij de cursor, met de waarde die de baan daar heeft. De baan loopt in een rechte lijn van daar naar het volgende punt. Vóór het eerste punt houdt de baan de waarde van het eerste punt, na het laatste punt die van het laatste. |
| **PUSH** op een punt | Wisselt het tussen een lijn naar het volgende punt en een stap die vasthoudt (opgenomen punten houden vast). Punten op een baan **MUTE** of **FLEX BEAT** houden altijd vast. |
| **K1**–**K3** | Met **SEQ RECORD** uit: stelt de waarde van het punt onder de cursor in. De kaart toont de waarde van het punt. De fader doet hetzelfde als hij die draaiknop volgt. |
| **SHIFT** + encoder | Verplaatst het punt onder de cursor langs de clip. |
| **ERASE** | Wist het punt onder de cursor. |

Gevulde stippen zijn punten met een lijn, omrande stippen punten die vasthouden.
Elke bewerking is één stap ongedaan maken.

![Motion-punten](../../images/screens/motionpoints.png)

**B3** heeft drie pagina's: **MOTION**, **MOD** en **MACRO**. Druk nog eens op
**B3** om er doorheen te stappen. De lange stip onder de toets toont welke open
is. **B1** en **B2** blijven op alle drie **SCENES** (**CLIPS** met Scenes Off)
en **ROLL** (of **TRIG**).

- **MOD**: acht modulatoren. Elk is een LFO (gesynchroniseerd of vrij) of een
  envelope follower van een track of bus. Hij beweegt tot vier parameters overal
  in het project.
- **MACRO**: acht macro's. Elk draait tot acht parameters tegelijk, elk tussen
  zijn eigen lage en hoge waarde.
- **SHIFT** + **B3** (**ADD**) wijst de laatste draaiknop waaraan je draaide toe
  aan de modulator of macro in beeld.
- **−** / **+** kiezen de modulator of macro. Draai aan de encoder om een doel te
  kiezen. Druk op de encoder of op **ERASE** om het te verwijderen.

| Pagina | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulator 1–8 | Rate (een follower: rise) | De diepte van het doel |
| **MOD**, **SHIFT** | Off, LFO of Follow | LFO-vorm, of de bron van de follower | Free of Sync (een follower: fall) |
| **MACRO** | Macro 1–8 | Zijn waarde | Het hoge eind van het doel |
| **MACRO**, **SHIFT** | | | Het lage eind van het doel |

![Een LFO-modulator](../../images/screens/modlfo.png)

## Banen met een eigen lengte

Op een kit kan de baan van elke pad op een eigen lengte lopen, korter dan de
clip. Een hi-hatbaan van 6 stappen in een clip van 16 stappen loopt op zichzelf
rond tegenover de andere pads.

![Een baan van 6 stappen](../../images/screens/stepslane.png)

1. Druk op **SHIFT** + **SEQ** om Step Edit te openen.
2. Druk op **SHIFT** + **B1** (**PADS**) voor de modus STEPS.
3. Houd **SAMPLE** ingedrukt en druk op de pad waarvan je de baan wilt
   instellen.
4. Houd **SHIFT** ingedrukt en draai aan **K1** (**LANE**) om de lengte van de
   baan in stappen in te stellen. **All** is de lengte van de clip.

De kop toont de lengte van de baan (**LANE 6**). De stappen voorbij het eind zijn
donker, en de afspeelkop loopt met de baan rond.

| Bediening | Actie |
| --- | --- |
| **SHIFT** + **K1** in de modus STEPS | Stel de lengte van de baan in: 1 stap tot **All**. |
| **SHIFT** + **K1** op de **EUCLID**-kaarten | Hetzelfde. |

- De baan begint met de clip en loopt dan op zichzelf rond. Trig-voorwaarden
  tellen de eigen rondes van de baan.
- **SEQ RECORD** en Note Repeat schrijven de noten van de baan waar de baan ze
  speelt.
- Time Correct en het gevoel van de clip houden de noten van de baan binnen de
  baan.
- Noten voorbij het eind van de baan blijven bewaard maar worden niet gespeeld.

## Clips met een vreemde lengte

De clip van elke track loopt rond op zijn eigen lengte. Een clip van 7
zestienden op de ene track tegenover 16 op een andere loopt er tegenaan rond: een
polymeter over tracks heen.

1. Kies op Clips de track.
2. Houd **SHIFT** ingedrukt en draai aan **K1** om de lengte in zestienden in te
   stellen, 1 tot 64. De
   kaart toont **7/16**.

- De clip begint op de maat waarop hij wordt gestart en loopt dan op zichzelf
  rond.
- Voor hele maten draai je **K1** zonder **SHIFT**.

## Time Correct

Druk op **SHIFT** + **Pad 14**. Time Correct verandert hoe de clip speelt zonder
de noten te verplaatsen, tot je hem toepast.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** sterkte, **K2** raster (**Q**, op **K2** zoals op Clips), **K3** de swing
  van de clip, dezelfde swing als **K3** op Clips. Sterkte beweegt de noten naar
  het raster; de swing speelt bij elke sterkte.
- **SHIFT** + **K1** humanize, **SHIFT** + **K2** velocity-humanize, **SHIFT** +
  **K3** groove-hoeveelheid.
- **ERASE** + een draaiknop zet die waarde terug op zijn standaard.
- De pads spelen de geluiden van de track, zodat je de timing hoort terwijl je
  draait.
- **−** / **+** gaan naar de vorige of volgende clip van de track.
- **B3** (**QUANTIZE**) zet hem uit en aan, om te vergelijken.
- **SHIFT** + **B2** (**ALL**) past dezelfde instellingen toe op de andere clips
  van de track.
- **B1** (**APPLY**) verplaatst de noten naar waar Time Correct ze speelt, met de
  velocities die je hoort, en zet Time Correct terug op uit. De clip klinkt
  hetzelfde, en Roll en Step Edit tonen de noten op het raster. Ongedaan maken
  neemt het terug. **APPLY** verschijnt terwijl Time Correct de clip verandert.
- Druk nog eens op **SHIFT** + **Pad 14** om hem te sluiten.

### De groove van een andere clip nemen

![Time Correct met B2 ingedrukt](../../images/screens/timecorrectgroove.png)

1. Houd **B2** (**GROOVE**) ingedrukt. De pads en het scherm tonen de clips van
   de track: de clip van de groove verlicht, de clip die je corrigeert wit, clips
   met noten gedimd.
2. Druk op een pad. De timing en accenten van zijn clip spelen meteen op je
   noten. Druk nog eens op dezelfde pad voor geen groove.
3. Druk op **PAD BANK** voor de volgende bank clips, **−** / **+** voor de clips
   van een andere track.
4. Laat **B2** los. De pads spelen weer de geluiden van de track, en het scherm
   toont **GROOVE** met de naam van de clip.

Een clip die op het raster is geschreven (stapinvoer, of opgenomen met Rec
Quantize aan) geeft een groove van alleen accenten: zijn noten hebben geen timing
om over te nemen.

## Half en dubbel

| Bediening | Actie |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Halveer de lengte van de clip. Wat in de tweede helft ligt, wordt verwijderd. |
| **SHIFT** + **Pad 3** (Double Seq) | Verdubbel de lengte van de clip. De nieuwe helft is een kopie van de eerste, of leeg: **Double Seq** in [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Elke noot twee keer zo ver van het begin en twee keer zo lang. De lengte blijft: noten die voorbij het eind zijn verplaatst, worden verwijderd. |
| **SHIFT** + **Pad 7** (Double Speed) | Elke noot half zo ver van het begin en half zo lang. De lengte blijft. |

Motion en bewaarde Pad FX-punches gaan met de noten mee. Elk is één stap ongedaan
maken.

## Scenes en follow actions

Een scene bewaart voor elke track een clip, of uit (zie [Scenes](#scenes)). Clips
toont de scene in de hand in zijn kop.

- Druk op Clips op de encoder om de scene in de hand opnieuw te starten: elke
  track gaat terug naar de clip die hij bewaart, op het tempo van de scene.
- **SHIFT** + **B1** (**SCENE**): **K1** stelt het tempo van de scene in de hand
  in (onder 30 is None), **K2** zijn kleur. Druk op de encoder om de scene een
  naam te geven. Druk op **ERASE** om de scene te wissen (één keer ongedaan
  maken). De kop toont **SCENE** en het nummer van de scene, en zijn naam.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) stelt de **follow action** van de gekozen clip
in: wat de clip doet nadat hij een tijdje heeft gespeeld.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop of Return. **Return**
  gaat terug naar de clip die de track vóór deze speelde, waar die ook is: stel
  het in op een fill, start de fill, en de track gaat vanzelf terug. Een fill die
  vanuit een andere clip op Return wordt gestart, gaat terug naar de clip vóór
  beide. Als de track daarvoor uit of gestopt was, wordt hij weer stil. Als er
  niets eerder werd gespeeld, speelt de clip door.
  Next, Previous en Any gaan langs de clips van de track met noten. Een lege clip
  telt ook mee als hij een eigen follow action heeft: de track is stil zolang als
  **AFTER** zegt. Met **Scenes** aan stoppen Next en Previous ook bij een lege
  clip die een scene naast clips met noten van andere tracks houdt. Zonder eigen
  follow action blijft de track daar stil tot je een scene of clip start.
- **K2** (**AFTER**): na 1–64 maten, of 1–64 keer afspelen.
- **K3** (**CHANCE**): de kans op de eerste actie. **SHIFT** + **K1** (**OR**)
  stelt de tweede actie in.
- Druk op de encoder om de follow action te zetten op de clip waarop elke andere
  track staat.

### De pagina Scenes

Met **Scenes** aan opent **SEQ** **Scenes**. Druk op Clips op **B1**.

- De pads zijn de 16 scenes van de bank, uitgelegd als de pads. Druk op een pad
  om zijn scene te starten (zie [Wanneer een start begint](#wanneer-een-start-begint)).
  **PAD BANK** stapt door de bank.
- Een cel is getint als de scene clips bewaart, en effen als hij niets bewaart
  (hij is nieuw). Een streepje markeert een scene die alleen stilte bewaart:
  elke track uit of op een lege clip.
- **ERASE** + pad wist de scene: hij bewaart weer niets en verliest zijn naam,
  tempo en kleur. Ongedaan maken brengt hem terug.
- **SHIFT** + **ERASE**, dan twee pads: kopieer de eerste scene naar de tweede. De
  kopie krijgt de naam, het tempo, de kleur en de mutes. Elke clip die de scene
  bewaart, wordt gekopieerd naar de volgende vrije clip van de track (leeg, door
  geen andere scene bewaard en niet in de song), zodat de twee scenes los van
  elkaar kunnen worden bewerkt. Een track zonder vrije clip bewaart in beide
  dezelfde clip: de melding zegt hoeveel (**2 CLIPS SHARED**). Eén keer ongedaan
  maken. Druk op **ERASE** om te stoppen.
- De scene die het laatst is gestart, is de scene in de hand. De encoder stelt
  zijn tempo in (onder 30 is None). **SHIFT** + encoder stelt zijn kleur in: zijn
  cel en zijn pad lichten erin op. Druk op de encoder om hem een naam te geven.
  **ERASE** wist hem.
- **Into the song**: houd de encoder ingedrukt om het Menu te openen en druk op
  **INSERT INTO SONG**. Song opent met de scene in de hand, om met een druk te
  plaatsen (zie [Een scene invoegen](song.md#een-scene-invoegen)).
- **Scenekleur**: houd de encoder ingedrukt om het Menu te openen en druk op
  **COLOUR** (op Clips: **SCENE COLOUR**). De pads lichten op in de 16 kleuren.
  Druk op een pad, of draai aan de encoder, om een kleur voor de scene in de hand
  te kiezen. **B3** (**DONE**) of een druk bewaart hem (één keer ongedaan maken).
  **B1** (**BACK**) behoudt de kleur die hij had. **B2** (**NONE**) haalt zijn
  kleur weg.
- **K1**–**K3** stellen de follow action van de gekozen clip in, zoals op
  **FOLLOW**. **SHIFT** + **K1** stelt de tweede actie in. **SHIFT** + **B3**
  (**ALL**) zet de follow action op de clip waarop elke andere track staat. In
  Basic zijn er geen follow actions: **K1**–**K3** stellen de lengte, het raster
  en de swing van de clip van de gekozen track in, zoals op Clips.
- **−** / **+** kiezen de track. De streepjes rechts zijn de tracks: helder op de
  clip die de scene in de hand bewaart, gedimd op een andere clip, rood als
  gedempt, een vierkantje als uit, een rode ring als gestopt door een follow
  action.
- **SHIFT** + **B2** (**CAPTURE**), dan een pad: die scene bewaart de clips die nu
  spelen (een gestopte track wordt uit bewaard), als één keer ongedaan maken. Er
  worden geen noten gekopieerd. **B1** (**CANCEL**) stopt vóór een pad.

## Tempo

Tik op **TAP TEMPO** om het tempo door te tikken. Met **BPM per clip** aan stellen
de tikken de BPM in van de clip die speelt, en het scherm toont welke: **A2 ·
128.5 BPM**. Houd **TAP TEMPO** ingedrukt en
draai aan de encoder om het met een heel BPM in te stellen, zoals in de
standaard-app: de pagina **Tempo** verschijnt terwijl je ingedrukt houdt, en gaat
terug als je loslaat.

Houd **TAP TEMPO** een halve seconde ingedrukt zonder te draaien om de pagina
Tempo te openen en open te houden. Houd daar nog eens **TAP TEMPO** ingedrukt om
hem te sluiten.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing voor elke track, **K3** klikniveau. Het komt bij de
  eigen swing van elke clip (Clips **K3**).
- De kop toont de toonsoort van het project (grondtoon en toonladder). Stel hem
  in op [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) of met
  [16 Levels](kits-and-sampling.md#16-levels) van het type Scale (**K2**, **K3**).
- **B1** halveert, **B3** verdubbelt het tempo. **B2** (**CLICK**) zet de
  metronoom Off, On of Rec. Zijn geluid staat in Settings > **SEQ** >
  **Metronome**.
- De encoder wijzigt het tempo met 0,1 BPM, **−** / **+** met 1 BPM.
- Druk op de encoder om te wisselen tussen één tempo voor het project en een
  tempo per clip.
- Met een tempo per clip kan elke clip ook zijn eigen maatsoort hebben:
  **SHIFT** + **K2** op Clips stelt hem in voor de gekozen clip op elke track (de
  kaart leest **A3 TIME SIG**). De clip die het laatst is gestart, bepaalt de
  tellen en maten van de metronoom. Een clip die je nooit instelde, speelt in de
  maatsoort van het project, en de Song telt zijn maten in die van het project.

![SHIFT op Clips: A2 STEPS en de eigen TIME SIG van A2](../../images/screens/patternssteps.png)

Elke tempowijziging is één stap ongedaan maken: een draai aan **K1** of de
encoder, of een druk op **B1**, **B3**, **−** / **+** of **TAP TEMPO**.

---

Vorige: [Audiotracks](audio-tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Song](song.md)
