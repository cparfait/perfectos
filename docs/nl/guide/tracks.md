# Tracks

Vorige: [Basis](basics.md) · [Inhoud](../GUIDE.md) · Volgende: [Kits en sampling](kits-and-sampling.md)

## Een track kiezen

Houd **PAD BANK** ingedrukt en druk op een pad. Dit werkt op elke pagina. Pad 1
is track 1. Om de tracks naast elkaar te zien open je de
[mixer](mixer-and-effects.md#de-mixer): ook zijn pads kiezen tracks.

Zolang **PAD BANK** ingedrukt is, zijn de pads de tracks en blijft het scherm
op de pagina waar je bent. Alleen de toetsen veranderen: **TRACKS**, **MOVE**
en **COPY**. **PAD BANK** ingedrukt houden verandert nooit de bank; alleen een
tik doet dat. **K1**–**K3** stellen, zolang het ingedrukt is, op elke pagina
het niveau, de pan en de send naar bus A van de gekozen track in.

- Druk op **B1** (**TRACKS**) om de mixer op de tracks te openen.
- Druk op **B2** (**MOVE**), dan op een track en dan op een pad om de track
  daarheen te verplaatsen. Een track die er al staat, wisselt van plaats met
  hem. De track neemt zijn geluid, clips en mixerstrip mee, en alles wat naar
  hem verwijst: zijn Song-clips, Looper-bronnen, Knob FX-tracks,
  sidechain-ingangen, de Pad FX-punches die in een clip zijn bewaard, en
  **MOD**- en **MACRO**-banen.
- Druk op **B3** (**COPY**) of op **SHIFT** + **ERASE**, dan op een track en
  dan op een pad om de track daarheen te kopiëren.
- Tijdens een verplaatsing of kopie toont het scherm de tracks. **B1**
  (**BACK**) gaat een stap terug.
- Druk op **ERASE** + pad om die track te wissen (één keer ongedaan maken).
- Draai aan de encoder of druk op **−** / **+** om de bank van de kit te
  wijzigen.

![Een track verplaatsen](../../images/screens/movetrack.png)

## Trackkleur

Elke track heeft een kleur: track 1 koraal, track 2 amber enzovoort. Je kunt
een track een andere kleur geven, bijvoorbeeld een waterig blauw voor een
padgeluid.

1. Kies de track.
2. Houd op de mixer de encoder ingedrukt om het Menu te openen. Druk op
   **TRACK COLOUR**.
3. De pads lichten op in de 16 kleuren. Druk op een pad, of draai aan de
   encoder, om een kleur te kiezen. De track toont hem meteen: op het scherm,
   op de pads en op het faderlicht.
4. Druk op **B3** (**DONE**) of op de encoder om hem te bewaren. **B1**
   (**BACK**) behoudt de kleur die de track had. **B2** (**DEFAULT**) geeft de
   track weer de kleur van zijn plaats.

Een track behoudt zijn kleur als je hem verplaatst of kopieert, en als je hem
wist. Zijn clips, Song-clips en kitpads die op de kleur van de track staan,
nemen hem ook over. Ongedaan maken zet de kleur terug. Het project bewaart
hem; oudere Melodee-versies openen het project met elke track in de kleur van
zijn plaats.

## Tracksnelheid

Een track kan zijn clips langzamer of sneller spelen: ×1/64, ×1/32, ×1/16,
×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 of ×4. Stel het op Clips in met **SHIFT** + **K3**
(**SPEED**). Bij ×1/64 duurt één maat van de clip 64 maten. De noten blijven
zoals geschreven. De kop van Clips en de tracklijst tonen de snelheid als die
niet ×1 is.

## Trackrichting

Een track kan de stappen van zijn clips vooruit (**FWD**), achteruit (**REV**)
of bij elke ronde in een nieuwe volgorde (**RND**) spelen. Druk op Clips op
**SHIFT** + **LOOP** om er doorheen te stappen. Een stap is één stap van de Q
van de clip; elke noot behoudt zijn plaats in zijn stap en zijn lengte.

- **REV** speelt de laatste stap eerst.
- **RND** speelt elke stap één keer per ronde, in een eigen volgorde per
  ronde. De volgordes zijn dezelfde elke keer dat de clip vanaf het begin
  speelt.
- Motion en zijn locks volgen de stappen. Een kitbaan met een eigen lengte
  draait om op zijn eigen lengte.
- De afspeelkop van de editors toont de stap die speelt.
- Een audiotrack speelt vooruit.

De kop van Clips toont ◀ of een dobbelsteen naast de snelheid, en de cel van
de spelende clip ook.

## Een nieuwe track maken

Een nieuw project heeft geen tracks: het opent op track 1 met de tracktypes.

Kies een lege track met **PAD BANK** + pad (op de mixer, en druk dan op de
encoder), of druk op **SAMPLE** op een lege track. Stage toont de tracktypes
zoals op de MPC: **Drum**, **Keygroup**, **Plugin**, **MIDI** en **Audio**, en
dan **Learn** voor de lessen. Draai aan de encoder om langs de kaarten te
gaan en druk erop om de kaart in het midden te kiezen. Een track maken is één
stap ongedaan maken.

![Een lege track](../../images/screens/stageemptytypes.png)

| Type | Druk |
| --- | --- |
| **Drum** | Opent de Drum-bronnen (hieronder). |
| **Keygroup** | Maakt een [keygroup-track](instrument-and-midi-tracks.md#keygroup-tracks): één instrument of sample, over de toetsen gespeeld. De Samples-browser opent ervoor. **B1** (**CANCEL**) bovenaan Samples laat de track leeg. |
| **Plugin** | Maakt een plug-in-track. De plug-in-kiezer opent. De track blijft leeg tot je een plug-in kiest. |
| **MIDI** | Opent de MIDI-poorten (hieronder). |
| **Audio** | Maakt een [audiotrack](audio-tracks.md), die de ingang in zijn clips opneemt. Stage opent op zijn **INPUT**. |
| **Learn** | Maakt geen track: opent **LEARN**, de ingesproken lessen (zie [Lessen](basics.md#lessen)). **B1** gaat terug naar **GO** van het Menu. |

Drum en MIDI tonen daarna hun bronnen. Indrukken maakt de kaart in het midden.
**B1** (**BACK**) gaat terug naar de types.

![Drum-bronnen](../../images/screens/stageemptykit.png)

| Bron | Maakt |
| --- | --- |
| **DRUM** Card | Een kit. De Samples-browser opent voor zijn eerste sample. **B1** (**CANCEL**) bovenaan Samples laat de track leeg. |
| **DRUM** Empty | Een kit zonder samples. |
| **DRUM** Input | Een kit. Sample Record opent om zijn eerste sample op te nemen. |
| **MIDI** Out jack | Een MIDI-track op de MIDI Out-jack. |
| **MIDI** USB-C | Een MIDI-track op de USB-C-poort. |
| **MIDI** All USB | Een MIDI-track op elk USB MIDI-apparaat. |

Tot de track is gemaakt, wachten de andere knoppen. **PLAY**, **STOP** en
**TAP TEMPO** werken nog wel, en **PAD BANK** + pad kiest een andere track.
**SHIFT** + **Pad 16** opent Project en **SHIFT** + **Pad 8** opent Settings,
zoals opgedrukt. Het [Menu](basics.md#het-menu) bereikt ze ook.

Op de types kiest **B1** (**CANCEL**) de dichtstbijzijnde track die niet leeg
is. Als elke track leeg is, heeft **B1** geen functie.

Als je een lege track met een pad kiest (op de mixer, met **PAD BANK**
ingedrukt, of op een Song-baan), opent Stage en ga je, zodra de track is
gemaakt, terug naar de pagina waar je hem koos.

## Een track bevriezen

Bevriezen rendert de clips van een track naar audiobestanden (prints) op de
kaart. De bevroren track speelt de prints in plaats van zijn geluid en zijn
effectketen. Dat bespaart CPU. De pads spelen het geluid nog steeds live.

1. Kies de track.
2. Druk op **SAMPLE RECORD** om het blad **PRINT** te openen. Op een kit druk
   je op **SAMPLE RECORD** voor Record, en dan op **B3** (**PRINT**).
3. De pads zijn de clips van de track. Verlichte pads worden geprint. Tik op
   een pad om zijn clip weg te laten of terug te nemen. **B2** (**ALL**)
   verlicht elke clip met noten. **−** / **+** wijzigen de bank van de clips.
4. **K1** (**TAP**): **Post FX** print het geluid met zijn effectketen;
   **Pre FX** print het geluid alleen, en de keten draait live.
5. **K2** (**TAIL**): **Loop** (het einde loopt door in het begin), **Ring**
   (één ronde en zijn staart) of **Cut** (één ronde).
6. Druk op **B3** (**FREEZE**).

![Het blad PRINT](../../images/screens/print.png)

Naast de pads tonen twee balken de kaart en de CPU. **CARD**: de gebruikte
ruimte op de kaart, met het deel dat de prints innemen in ijsblauw en hun
grootte in MB. **CPU**: de belasting van de track, met het deel dat het
bevriezen bespaart in ijsblauw en hoeveel dat is (**−22 %**). Terwijl de
prints worden gemaakt, breekt **B1** (**CANCEL**) ze af. De track speelt live
tot de prints klaar zijn en schakelt dan om op een maatstreep.

Om losse clips te bevriezen houd je **SEQ** ingedrukt en druk je op
**SAMPLE RECORD**: elke clippad bevriest of ontdooit die clip. De prints
worden gemaakt als je **SEQ** loslaat. De andere clips spelen live.

**SHIFT** + **B3** (**DEEP FREEZE**) bevriest elke clip met noten en ontlaadt
ook de plug-ins van de track om geheugen te besparen; zijn pads spelen dan
niets. Het werkt op het blad PRINT en op Stage van een bevroren track.

Een plug-in in de [MIDI FX](instrument-and-midi-tracks.md#midi-fx) van de
track kan spelen in een clip zonder noten. Zolang zo'n plug-in aan staat,
nemen **ALL** en **DEEP FREEZE** ook de clips zonder noten mee die de track
gebruikt: die waar hij op staat, en die in zijn clipketen, een scene of de
song (een gedempte Song-clip telt niet mee). Als een diepbevroren track later
een andere zulke clip gaat gebruiken, print Perfect'OS die dan. De clip is
stil tot zijn print klaar is.

MIDI-tracks kunnen nog niet worden bevroren: hun blad zegt **MIDI TRACKS**
Later.

Niveau, pan, sends, mute en solo blijven live op een bevroren track. De
pad-sends van een kit worden mee geprint en bereiken nog steeds de bussen.
Stage en de kop van het Menu tonen een sneeuwvlok bij een bevroren track;
Stage toont de print van de spelende clip. Kaarten waarvan de waarden in de
print zitten, zijn gedimd met een sneeuwvlok.

Alles wijzigen waaruit een print is gemaakt (het geluid, een pad, de keten,
de noten van een bevroren clip) vraagt eerst **Unfreeze track N?**: **B3**
(**UNFREEZE**) of **B1** (**CANCEL**). Een diepbevroren track speelt niets
live, dus een wijziging aan een van zijn clips vraagt bevestiging, ook bij
een clip zonder print. Op andere bevroren tracks kun je een clip zonder print
wijzigen: hij speelt live. **SEQ RECORD** vraagt bevestiging op elke bevroren
track. Als je het op een andere track scherp zet en dan op **PLAY** drukt op
een bevroren track, spelen de clips, vraagt Perfect'OS bevestiging en wordt
er niets opgenomen.

Een andere track die op een bevroren track wordt gekopieerd, wordt opnieuw
geprint. Een diepbevroren track neemt alle clips over die kwamen. Een
MIDI-track, of een kit met pads die naar submixen zijn gestuurd, speelt daar
live.

Om te ontdooien open je het blad **PRINT** en druk je op **SHIFT** + **B1**
(**UNFREEZE**), of druk je op **B3** (**UNFREEZE**) terwijl geen clip
verlicht is. Een diepbevroren track toont **THAWING** terwijl zijn plug-ins
weer laden; de prints spelen intussen. De prints blijven op de kaart. Bij de
volgende keer bevriezen worden alleen clips die je wijzigde opnieuw geprint.

---

Vorige: [Basis](basics.md) · [Inhoud](../GUIDE.md) · Volgende: [Kits en sampling](kits-and-sampling.md)
