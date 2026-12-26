# Overstappen van de standaard MPC Sample

Vorige: [Overzicht](overview.md) · [Inhoud](../GUIDE.md) · Volgende: [Basis](basics.md)

Perfect'OS behoudt de opgedrukte bediening van de MPC Sample. Als je de
standaard-app kent, werkt het meeste van wat je doet nog steeds. Dit hoofdstuk
somt op wat hetzelfde is, wat anders is, en hoe je je gewoontes aanpast.

Perfect'OS start op **Full**, dat elke pagina toont. **Basic** toont de
pagina's van de standaard-app plus tracks, plug-ins, de mixer en Song (zie
[Basic en Full](settings.md#basic-en-full)).

## Wat hetzelfde blijft

- De opgedrukte knopnamen behouden hun betekenis: **CHOP** kapt in chops,
  **SAMPLE RECORD** neemt een sample op, **SAMPLE SELECT** opent de browser,
  **NOTE REPEAT** herhaalt, **16 LEVELS** spreidt een pad over alle 16 pads,
  **MUTE** dempt, **LOOP** loopt de huidige pad.
- De opgedrukte **SHIFT**-functies werken zoals in de standaard-app:
  **SHIFT** + **SAMPLE** opent Input Config, **SHIFT** + **SEQ** opent Step
  Edit, **SHIFT** + **ERASE** kopieert, **SHIFT** + **PAD FX** opent Flex
  Beat, **SHIFT** + **CHOP** stelt Note On in, **SHIFT** + **LOOP** speelt de
  pad omgekeerd af, **SHIFT** + **16 LEVELS** stelt het type in, **SHIFT** +
  **TAP TEMPO** stelt de metronoom in, **SHIFT** + **PLAY** gaat verder,
  **SHIFT** + **−** / **+** maakt ongedaan en doet opnieuw.
- De **SHIFT** + pad-functies die onder de pads staan opgedrukt, werken zoals
  in de standaard-app. De enige wijziging is **Pad 8**: die opent Settings, en
  MIDI Config is een van de pagina's daarvan.
- Een kit heeft 128 pads in 8 banken (A–H). Druk op **PAD BANK** voor de
  volgende bank en op **SHIFT** + **PAD BANK** voor de vorige.
- De padpagina's van een kit zijn de pagina's van de Sample-modus van de
  standaard-app: Trim, Tune, Amp Env, Play, Mix, Filter en Filt Env. De
  draaiknoppen doen hetzelfde. Op Stage zijn ze gegroepeerd naar wat ze doen:
  Trim, Tune en Amp Env op **B1**; Play op **B2**; Mix, Filter en Filt Env op
  **B3**.
- MPC-kits behouden hun padkleuren.
- Houd **SAMPLE** ingedrukt en druk op een pad om die pad te kiezen zonder
  hem te spelen.
- **SEQ RECORD** en **PLAY** nemen een clip op. **ERASE** + pad wist een pad
  of zijn noten, zoals in de standaard-app. **ERASE** + **SEQ RECORD** wist
  de noten van de gekozen pad meteen; de standaard-app vraagt eerst
  bevestiging. **SHIFT** + **−** haalt ze terug.
- **SHIFT** + **Pad 12** opent Song. **SHIFT** + **Pad 16** opent Project, op
  elke pagina, ook in de sample-browser.
- Druk twee keer op **STOP** om alle noten te stoppen: de tweede keer, terwijl
  je gestopt bent, stuurt all notes off.
- Houd **TAP TEMPO** ingedrukt en draai aan de encoder om het tempo in te
  stellen. Ingedrukt gehouden zonder te draaien opent het de pagina Tempo.
- Druk op de encoder om naar de volgende draaiknopkaart te gaan. Perfect'OS
  voegt één ding toe aan de encoder: houd hem ingedrukt om het Menu te
  openen (zie [Het Menu](basics.md#het-menu)).
- Het project wordt op de achtergrond opgeslagen. **SHIFT** + **Pad 16**,
  **B1** (**SAVE AS**) slaat het onder een nieuwe naam op.
- Knob FX, Pad FX, Flex Beat en de master-compressor werken zoals in de
  standaard-app, met de standaard-effecten in de standaardvolgorde.
- De niveaumeters lichten op bij de niveaus van de standaard-app.

## Wat anders is

| In de standaard-app | In Perfect'OS |
| --- | --- |
| Een project is één kit. | Een project heeft 16 tracks. Elke track kan een kit, een keygroup, een plug-in-instrument, een MIDI-track of een audiotrack zijn. Een nieuw project heeft er geen: het opent op track 1 met de tracktypes. Om te beginnen met de fabrieks-kit van de MPC op track 1 druk je op de Project-pagina op **B3** (**NEW**) en dan op **B2** (**KIT**). |
| **PAD BANK** ingedrukt + Pads 1–8 springt naar bank A–H. | **PAD BANK** ingedrukt + pad kiest track 1–16. Om van bank te wisselen houd je **PAD BANK** ingedrukt en draai je aan de encoder of druk je op **−** / **+**. |
| **SAMPLE** opent de Sample-modus. | **SAMPLE** opent vanaf elke pagina **Stage**, de geluidspagina's van de gekozen track. Op een kit heeft Stage de pagina's van de Sample-modus. Op Stage gaat **SAMPLE** terug naar de eerste pagina van **B1**. Houd **SAMPLE** ingedrukt om de pads van de track te zien: **Pads** op een kit, **Keys** op een instrument. |
| In de Sequence-modus kiezen de pads sequences. | Met Settings > **SEQ** > **Scenes** aan (standaard uit: alleen clips) werkt hetzelfde met scenes, het woord van Perfect'OS voor sequences: **SEQ** opent **Scenes**, en de pads starten een scene op elke track. **B2** en **B3** openen **Roll** en **Motion**. Houd **SEQ** op elke pagina ingedrukt voor de clips van de gekozen track; **SHIFT** + pad start dan een scene. |
| Een sequence speelt elke pad van de kit. | Een scene houdt één clip per track vast. Elke track heeft zijn eigen 128 clips, in banken A–H. Om één track in de scene op een andere clip te zetten, druk je nog eens op **B1** voor **Clips**, of houd je **SEQ** ingedrukt en druk je op een pad. |
| Song-modus is een lijst van sequences. | **Song** is een tijdlijn met een baan per track. Je zet er clips op, voegt markers en tempowijzigingen toe. De song van een standaardproject opent als clips, één marker per stap. |
| Projecten staan op de interne schijf. | De projecten van Perfect'OS staan op de kaart in `PerfectOS/Projects`. Op de projectlijst toont **B2** (**INTERNAL**) de interne schijf. Standaardprojecten openen als kopieën (zie [MPC Sample-projecten](projects-and-files.md#mpc-sample-projecten)). |
| **SHIFT** + **KNOB FX** (FX Select) kiest padeffecten. | **SHIFT** + **KNOB FX** opent de effectketens: Track, Bus, Master en, op een kit, Pad. |
| **SHIFT** + **SEQ RECORD** brengt de laatste loop in de sequence. | **SHIFT** + **SEQ RECORD** (Recall) zet de laatste frase die je op elke track speelde in de volgende lege clip van elke track. |
| **SAMPLE RECORD** neemt een sample op. | Op een kit hetzelfde. Op een keygroup-, plug-in- of MIDI-track neemt het als noten op wat je speelt of zingt (zie [Neem een instrument of een stem op als noten](instrument-and-midi-tracks.md#neem-een-instrument-of-een-stem-op-als-noten)). Op een audiotrack opent het de **INPUT** van de track. |
| Geen looper. | Druk tegelijk op **LOOP** en **16 LEVELS** om de **Looper** te openen (in Full). |
| Geen mixer. | Druk tegelijk op **PAD FX** en **KNOB FX** om de [mixer](mixer-and-effects.md#de-mixer) te openen: elke track, submix, bus, de ingang en de master, met sends, effecten, EQ en een compressor. |
| Uitzetten met **POWER**. | Een korte druk op **POWER** opent het Exit-scherm: blijven, uitzetten of terug naar de standaard-app. |

![Stage op een kit: AMP ENV, zoals in de Sample-modus](../../images/screens/stagekitampenv.png)

## Pas je gewoontes aan

Dit zijn de handelingen waar gebruikers van de standaard-app het eerst naar
zoeken.

1. **Kies een track voordat je speelt.** De pads spelen de gekozen track. Houd
   **PAD BANK** ingedrukt en druk op een pad om er een te kiezen. De kop toont
   de gekozen track rechts.
2. **Maak een kit en gebruik hem als voorheen.** In een nieuw project toont
   track 1 de tracktypes: druk op de encoder bij **Drum**, en dan bij een
   bron. **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** en
   **16 LEVELS** werken op de kit zoals in de standaard-app.
3. **Tik op SEQ voor scenes, houd het ingedrukt voor clips.** Scenes staan
   standaard uit: zet eerst Settings > **SEQ** > **Scenes** op **On** (uit
   opent **SEQ** Clips). Een tik op **SEQ** opent **Scenes** (of Clips, Roll
   of Motion, als een daarvan het laatst open was op de track). **SEQ**
   ingedrukt houden maakt van de pads de clips van de gekozen track, op elke
   pagina; **SHIFT** + pad start een scene op elke track. Een wijziging komt
   als de spelende clip of scene afloopt, zoals in de standaard-app, of
   meteen als je gestopt bent. Om op de volgende maat te wisselen zet je
   Settings > **SEQ** > **Launch** op **Next bar**.

   ![SEQ ingedrukt: het blad](../../images/screens/seqsheet.png)

4. **Gebruik SHIFT + druk op de encoder om terug te gaan.** De pagina's van
   Perfect'OS openen vanuit elkaar. **SHIFT** + druk gaat een pagina terug.
   **B1** is BACK of CANCEL op elk blad. Een pagina die je met een **SHIFT** +
   pad-functie opende, sluit als je die functie nog eens indrukt.
5. **Open je standaardprojecten.** Druk op de Project-pagina op **B2**
   (**OPEN**). Druk op **B2** (**INTERNAL**) voor de projecten op de interne
   schijf, of open de map **MPC Sample** voor standaardprojecten op de kaart.

---

Vorige: [Overzicht](overview.md) · [Inhoud](../GUIDE.md) · Volgende: [Basis](basics.md)
