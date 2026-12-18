# Audiotracks

Vorige: [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Sequencing](sequencing.md)

Een audiotrack neemt op wat de MPC Sample binnenkrijgt, zoals een audiotrack
op de MPC 3. Elke opname komt in de clip waarin je hem opneemt en speelt overal
waar die clip speelt: vanaf de pagina's van de pads, op **Clips** en in de
**Song**. De pads spelen niets op een audiotrack.

## Een audiotrack maken

1. Kies een lege track met **PAD BANK** + pad. Stage toont de
   [tracktypes](tracks.md#een-nieuwe-track-maken). Een nieuw project opent op track 1
   met de tracktypes.
2. Draai aan de encoder naar **Audio**, de laatste kaart, en druk erop. Stage
   opent op **INPUT**.

![De kaart Audio](../../images/screens/stageemptyaudio.png)

Het project moet eenmaal zijn opgeslagen voordat je opneemt: de opnames worden
ernaast bewaard, in de map `<project> Audio`.

## Input

Druk op een audiotrack op **SAMPLE RECORD**, of op Stage op **B2**, om **INPUT**
te openen. Het kader toont de clip in de hand, genummerd naar zijn maten, en de
balken eronder tonen het niveau van de ingang, links boven rechts.

![INPUT](../../images/screens/stageaudioinput.png)

| Bediening | Actie |
| --- | --- |
| **K1** (**SOURCE**) | Wat de track opneemt: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L of USB R. |
| **K2** (**MONITOR**) | **Auto**: je hoort de ingang terwijl de track scherp staat of opneemt. **On**: je hoort hem altijd, ook terwijl je speelt of stopt, en terwijl een track is gekozen die geen audiotrack is (de eerste audiotrack op On). **Off**: je hoort hem nooit. |
| **K3** (**GAIN**) | De versterking van de ingang, −12 tot +24 dB (dezelfde als die van Input Config). |

Met de ingebouwde microfoon als bron valt de luidspreker stil terwijl je de
microfoon hoort, zodat er geen rondzingen ontstaat. De kop toont dan
**SPEAKER OFF**. Sluit een koptelefoon aan om jezelf te horen.

Terwijl een MIDI-track de andere ingang gebruikt (de achterste ingangen voor
Mic, de microfoon voor Rear), of een Looper-loop ervan opneemt of overdubt,
toont de bron **IN USE**, is stil en neemt niet op.

### De effecten van de track horen

De ingang die je hoort, speelt via de track, zoals zijn opnames: de effecten,
EQ en compressor, het niveau, de pan en de sends van de track. **MUTE** op de
track maakt hem ook stil.

- Opnames worden zonder de effecten van de track opgenomen, zodat je de
  effecten later kunt wijzigen.
- Effecten op het kanaal Input van de mixer komen vóór die van de track. Met
  **RECORD** op **WET** daar hebben opnames die effecten, en de effecten van de
  track worden toegevoegd als de opname speelt.
- Een effect met latency op de track vertraagt de ingang die je hoort. Een
  effect met latency op een andere track doet dat niet. Eén op een submix waar
  de track naartoe speelt, op een bus of op de master wel.
- Een USB-bron met **USB-C in** op **Direct** speelt zonder effecten, op het
  niveau en de pan van de track. Zet het op **Tracks** (Settings, **AUDIO**) om
  ze te horen.

## Opnemen

1. Kies de clip om in op te nemen. Een lege clip is **Free**: de opname bepaalt
   zijn lengte (zie [Vrije lengte](#vrije-lengte)). Een clip met een lengte die
   op **Clips** (**K1**) is ingesteld, of met een opname, neemt één ronde van
   die lengte op. **INPUT** zegt welke: **RECORDS A1 BAR BY BAR** of
   **RECORDS A1 ONCE**.
2. Druk op **SEQ RECORD**. De chip van de clip wordt rood: de track staat
   scherp. Hij toont **FREE** voor een lege clip en **REPLACES** als de clip al
   een opname heeft. Op andere pagina's toont de kop een rode **FREE**,
   **1 PASS** of **REPLACES TAKE**.
3. Druk op **PLAY**. Na de aftelling (als Count-In aan staat) begint de
   opname aan het begin van de clip. Voor één ronde: aan het eind van de ronde
   stopt de opname, gaat **SEQ RECORD** uit en speelt de clip door met zijn
   nieuwe opname.

![Scherp gezet](../../images/screens/stageaudioarmed.png)

![Opnemen](../../images/screens/stageaudiorec.png)

- Druk op **SEQ RECORD** terwijl de clip speelt: de opname begint de volgende
  keer dat de clip rondkomt.
- Op Song neemt **SEQ RECORD** op in een nieuwe clip bij de cursor. Zie
  [Opnemen in de song](song.md#audiotracks).
- Druk op **STOP** om een opname vroegtijdig te beëindigen. Wat is opgenomen,
  blijft bewaard.
- Opnemen in een clip die al een opname heeft, vervangt die. Druk op
  **SHIFT** + **−** (Undo) om de oude opname terug te halen.

### Vrije lengte

Een lege audioclip groeit terwijl je opneemt, zoals een clip met noten (zie
[Vrije lengte](sequencing.md#vrije-lengte)).

1. Kies een lege clip en druk op **SEQ RECORD**, dan op **PLAY**. De opname
   begint aan het begin van de clip en de clip groeit een maat tegelijk. Het
   kader toont de maten tot nu toe en **BAR 3**.
2. Druk nog eens op **SEQ RECORD**, of op **STOP**. De clip eindigt aan het
   eind van de maat die speelt, en de opname ermee. Een melding geeft de
   lengte: **A1 · 3 BARS**.

![Een Free-opname](../../images/screens/stageaudiofree.png)

- Als je in het eerste achtste van een maat indrukt, eindigt de clip aan de
  maatstreep die net voorbij is. De opname speelt tot die streep; wat daarna is
  opgenomen blijft in het bestand, en **END** op **CLIP** haalt het terug.
- Als andere tracks clips met noten spelen, neemt de clip de lengte van de
  langste ervan aan en neemt één ronde daarvan op.
- Een opname waarin niets is opgenomen laat de clip Free. Eén keer ongedaan
  maken verwijdert de opname en maakt de clip weer Free.

### Een Looper-loop opnemen

**COMMIT** op het blad van de Looper zet de loop in de clip in de hand van de
gekozen audiotrack, als zijn opname; het blad noemt hem: **TO 13 · A1**. De
clip neemt de lengte van de loop over in hele maten, en de loop speelt door.
Een loop kan niet worden gecommit terwijl hij opneemt of overdubt. **SHIFT** +
**−** (Undo) zet de clip terug zoals hij was. Zie [Looper](looper.md).

## De opname bewerken

**B1** (**CLIP**) bewerkt de opname van de clip in de hand. De opname speelt
altijd vanaf het begin van zijn clip; **START** en **END** bepalen welk deel
van de opname hij speelt. Draai aan de encoder voor fijne stappen.

![CLIP](../../images/screens/stageaudioclip.png)

| Pagina | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (−60 tot +12 dB) |
| **FADES** (**B1** nog eens) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** een derde keer) | **WARP**: Off, Stretch of Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** opent **FX**, zoals op andere tracks: **−** / **+** gaan langs de
effecten, een druk op de encoder bewerkt er een, **MUTE** zet het uit of aan en
**ERASE** verwijdert het (zie [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md)).
Het niveau, de pan en de sends van de track staan op de
[mixer](mixer-and-effects.md#de-mixer).

## Clips en de Song

Een opname hoort bij zijn clip. Kopieer de clip, of de hele track, en de
opname gaat mee. Op de Song zet je de clip op de baan van de track zoals elke
andere clip: elke clip toont de golfvorm van de opname en speelt hem elke keer
dat de clip start.

![Opnames op de Song](../../images/screens/songaudio.png)

## Warp

Een opname speelt op de snelheid waarop hij is opgenomen. Om hem het tempo te
laten volgen zet je **WARP** aan (**B1** drie keer, **K1**), zoals Warp op de
MPC:

- **Stretch** speelt hem sneller of langzamer en behoudt zijn toonhoogte.
  **SEMI** en **FINE** verschuiven zijn toonhoogte zonder zijn lengte te
  wijzigen.
- **Repitch** speelt hem sneller of langzamer, en zijn toonhoogte gaat mee.

**BPM** is het tempo waarop de opname is opgenomen. Perfect'OS stelt het in
als je opneemt; wijzig het als de opname op een ander tempo is gespeeld.

![WARP](../../images/screens/stageaudiowarp.png)

## Bestanden

Elke opname is een 24-bit WAV-bestand met de samplefrequentie waarop Perfect'OS
draait, genaamd `Take 001.wav`, `Take 002.wav` enzovoort, in `<project> Audio`
naast het project. Een `.peaks`-bestand naast elke opname bevat zijn overzicht
voor het scherm. **Save As** kopieert de map met het project mee.

Als een project opent, worden opnamebestanden die geen enkele clip meer speelt
(opnames die je ongedaan maakte of overschreef) verwijderd.

Als je [naar MPC 3 exporteert](song.md#export), wordt elke audiotrack een
Audio-track van de MPC 3 en elke opname van een clip een audioregio in zijn
scene.

Als je een MPC 3-project opent, wordt elke Audio-track ervan een audiotrack:
de regio aan het begin van elke scene wordt de opname van die clip, met zijn
niveau, fades, warp en stemming. Een clip speelt één opname vanaf zijn begin,
dus andere regio's blijven weg (de melding na het openen zegt dat). Tot je het
project opslaat, wachten zijn opnames in een verborgen map naast de projecten;
de eerste keer opslaan kopieert ze naar de eigen Audio-map van het project.

---

Vorige: [Instrument- en MIDI-tracks](instrument-and-midi-tracks.md) · [Inhoud](../GUIDE.md) · Volgende: [Sequencing](sequencing.md)
