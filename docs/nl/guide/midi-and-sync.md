# MIDI en sync

Vorige: [Mixer en effecten](mixer-and-effects.md) · [Inhoud](../GUIDE.md) · Volgende: [Projecten en bestanden](projects-and-files.md)

Druk op **SHIFT** + **Pad 8** en open dan **MIDI**. Draai de encoder naar een rij.
**K1** stelt hem in: zijn kaart (**VALUE**) toont de waarde van de rij. **−** / **+** stappen
één waarde per keer. **MIDI panic** doe je met **Push**. **Push** op een Remote CC-rij leert hem: beweeg een bediening op
de controller, en de rij neemt zijn CC over en **Remote channel** zijn kanaal. **B1** gaat terug. De kop laat **IN** en **OUT** oplichten
terwijl er MIDI doorheen gaat.

![MIDI Config](../../images/screens/midiconfig.png)

| Rij | Instelling |
| --- | --- |
| MIDI port | External (de MIDI-aansluitingen) of USB |
| MIDI in channel | All of 1–16. Noten op dit kanaal spelen de gekozen track. |
| MIDI out channel | Het kanaal voor pads en clips |
| Track channel | Off of 1–16: het eigen kanaal van de gekozen track. Het speelt die track welke track ook is gekozen, en de noten van de track gaan erop uit. |
| Track MIDI in | Waar het eigen kanaal van de track wordt gehoord: Any, External of USB |
| Pad MIDI in | On of off: of binnenkomende noten en druk de tracks spelen |
| Scale on white keys | On of off. Op een Scale- of Chords-track spelen de witte toetsen de toonladder met de grondtoon op C4, en de zwarte toetsen spelen niets. Zie [De toonladder op de witte toetsen spelen](#de-toonladder-op-de-witte-toetsen-spelen). |
| Pad MIDI out | Never, Always of Empty (alleen pads en tracks zonder eigen geluid sturen noten) |
| MIDI sync in / out | Off, MIDI Clock of MTC |
| MIDI thru | On of off |
| Receive program change | Off, Scene of Plug-in. Scene: een programmawissel start die scene, zoals een pad op Scenes. Plug-in: hij laadt die preset in de plug-in van de track die hij speelt. Zie [Voorbeeld 5](#voorbeeld-5-plug-in-presets-wisselen-vanaf-een-controller). |
| Send program change | On of off. On: als je een preset op een plug-in-track kiest, gaat die uit als programmawissel. Zie [Programmawissels versturen](#programmawissels-versturen). |
| Remote channel | Off of 1–16: het kanaal van de Remote CC's |
| Remote track CC | Kiest een track. Waarde 0 is track 1. Standaard CC 102. |
| Remote clip CC | Start een clip op de gekozen track. Waarde 0 is A1. Standaard CC 103. |
| Remote scene CC | Start een scene. Waarde 0 is de eerste scene. Standaard CC 104. |
| Remote play CC | Off of een CC: een druk speelt, en stopt tijdens het spelen. Zie [Voorbeeld 7](#voorbeeld-7-starten-en-stoppen-met-een-voetpedaal). |
| Remote record CC | Off of een CC: een druk doet wat **SEQ RECORD** doet |
| Remote loop record CC | Off of een CC: een druk neemt op, sluit, overdubt of speelt de loop in de hand, zoals zijn bovenste pad op **LOOPER**. Met de Looper uit zet de eerste druk hem aan. Zie [Voorbeeld 8](#voorbeeld-8-de-looper-bedienen-met-voetpedalen). |
| Remote loop play CC | Off of een CC: een druk speelt of stopt de loop in de hand bij de volgende grens |
| Remote loop undo CC | Off of een CC: een druk maakt de laatste overdub ongedaan, en de volgende druk brengt hem terug |
| Remote next loop CC | Off of een CC: een druk neemt de volgende loop in de hand, L1 tot L4 en dan weer van voren af aan |
| Remote preset CC | Off of een CC: een draaiknop die de presets van de gekozen track doorloopt. Zie [Voorbeeld 6](#voorbeeld-6-presets-doorlopen-met-een-draaiknop). |
| Remote preset knob | Hoe die draaiknop stuurt: Absolute, Binary offset, 2's complement, Signed bit of Signed bit 2 |
| CV/sync out | On of off: kloksignalen op de syncuitgang. **CV/sync base** (1–8) en **CV/sync division** (1–24) bepalen hoeveel het er per kwartnoot zijn. |
| MIDI panic | Push: beëindigt elke noot op elk kanaal en elke poort |

De rijen voor overname staan in Settings, **KNOBS**, en **Reset factory
settings** in Settings, **SYSTEM**.

- **MIDI in**: noten, druk, CC 1 (modulatiewiel), het pitchwiel, het
  sustainpedaal en andere CC's, en All Notes Off, op elke pagina en elk
  soort track. Een kit speelt noot 36 als pad A01. Noten worden opgenomen met **SEQ RECORD**.
  - Het pitchwiel buigt plug-in-tracks en kits (2 halve tonen elke kant op bij een
    kit). Het modulatiewiel en het pitchwiel worden opgenomen als Motion-lanes op de
    gekozen track, en druk op een plug-in- of MIDI-track ook.
  - Het sustainpedaal (CC 64) houdt de noten van een kit vast. Plug-in-tracks krijgen elke
    CC zoals hij binnenkomt. MIDI-tracks sturen CC's en programmawissels uit op hun eigen
    poort en kanaal. Met **Receive program change** op **Scene** worden de
    programmawissels die scenes starten niet doorgestuurd.
  - Elke track kan zijn eigen controller nemen. Kies de track (**PAD BANK**
    + pad), stel **Track channel** in en dan **Track MIDI in**. De gekozen
    track, sync, Thru en programmawissels voor scenes luisteren op **MIDI
    port**; het eigen kanaal van een track gebruikt zijn Track MIDI in. Seq Record neemt elke track op die een kanaal
    speelt, tegelijk.
  - Remote CC's worden van elke poort gehoord en worden niet aan de tracks doorgegeven.
    Een waarde voorbij de laatste track, clip of scene doet niets.
  - Op **Step Edit** en **Roll** schrijven toetsen noten zoals de pads (op Roll
    met **SEQ RECORD** klaar). Step Edit
    schrijft bij de caret en gaat verder als elke toets is losgelaten. Met een stap
    vastgehouden op de pads van Step Edit komen de gespeelde toetsen in die stap.
- **MIDI clock in**: Start, Continue, Stop, Song Position en tempo. De
  kop toont **EXT CLOCK**. Continue speelt door vanaf de Song Position,
  geteld op de snelheid van de gekozen track (zie
  [Tracksnelheid](tracks.md#tracksnelheid)), zoals **SHIFT** + **PLAY**
  telt. Zolang de klok binnenkomt, bepaalt hij het tempo: aan het
  tempo draaien of op **TAP TEMPO** tikken toont een slot en **MIDI SYNC**. Zet
  **MIDI sync in** op **Off** om het tempo op de MPC in te stellen.
- **MTC in** (24, 25, 29,97 drop-frame en 30 fps): Perfect'OS volgt de
  timecode: de song op Song, anders de clips. De kop toont **EXT
  MTC**. Een cue tijdens stop verplaatst de afspeelkop daarheen, op dezelfde manier geteld.
- **MIDI out**: pads, clips, de arpeggiator, MIDI-klok (met Start,
  Continue, Stop en Song Position), MTC en de CV-klok. Wat je speelt
  (pads, toetsen, MIDI in, de fader, draaiknoppen) gaat meteen uit. Clips, de
  arpeggiator en de klokken gaan uit zoals hun geluid wordt gehoord, zodat externe
  apparatuur gelijk met de eigen tracks van Perfect'OS speelt.
  - Een track met [MIDI FX](instrument-and-midi-tracks.md#midi-fx) stuurt het
    resultaat van zijn keten. Noten die je erop speelt gaan tot 3 ms later uit.

## Een MIDI-controller gebruiken

De voorbeelden gebruiken een Arturia MiniLab 3: 25 toetsen, 8 pads in twee banks, een pitch-
strip, een modstrip, 8 encoders, 4 faders en een ingang voor een sustainpedaal. Elke
controller die noten en CC's stuurt werkt op dezelfde manier.

Wat de MiniLab 3 standaard stuurt. Shift en padnummers in dit deel
zijn de eigen knoppen van de MiniLab 3, niet die van de MPC.

| Bediening | Stuurt |
| --- | --- |
| Toetsen | Noten op kanaal 1. Om het kanaal te wijzigen, houd je Shift van de MiniLab 3 ingedrukt en druk je op een toets: de eerste F is kanaal 1, elke toets hoger is er een meer, tot kanaal 16. |
| Pads, bank A | Noten 36–43 op kanaal 10 |
| Pads, bank B (MiniLab 3 Shift + pad 2) | Noten 44–51 op kanaal 10 |
| Pitchstrip | Pitch bend |
| Modstrip | CC 1 |
| Pedaalingang | De CC van het pedaal (CC 64 voor een sustainpedaal) |

### Aansluiten

De USB-C-poort van de MPC is voor een computer; een controller kan er niet in worden gestoken.

- **MIDI In-aansluiting**: verbind de 5-pins MIDI Out van de MiniLab 3 met de MIDI
  In-aansluiting van de MPC met een 5-pins naar 3,5 mm MIDI-adapter. Voed de MiniLab 3 met een USB-
  voedingsadapter. Zet **MIDI port** op **External**.
- **Via een computer**: steek de MiniLab 3 en de MPC in de computer.
  Routeer de MiniLab 3 in je DAW of MIDI-app naar de MIDI-poort van de MPC. Zet
  **MIDI port** op **USB**.

### Voorbeeld 1: de gekozen track spelen

1. Zet **MIDI in channel** op **All**.
2. Kies een track en speel op de toetsen. Buig met de pitchstrip, gebruik de modstrip,
   houd noten vast met het sustainpedaal.
3. Druk op **SEQ RECORD** en **PLAY** om op te nemen. De pitchstrip en de modstrip
   worden opgenomen als Motion-lanes.

Op **Step Edit** schrijft elke toets een noot bij de caret. Stop op **Roll**
en druk op **SEQ RECORD**: een toets schrijft dan bij de cursor. Met
**SEQ RECORD** uit spelen de toetsen alleen.

#### De toonladder op de witte toetsen spelen

1. Houd **SAMPLE** ingedrukt op een instrumenttrack om **Keys** te zien. Stel de grondtoon
   in met **K1**, de toonladder met **K2** en de indeling op **Scale** of
   **Chords** met **K3**.
2. Zet op **MIDI Config** **Scale on white keys** op **On**.
3. Speel de witte toetsen. C4 speelt de grondtoon, D4 de tweede noot van de
   toonladder, enzovoort. De zwarte toetsen spelen niets.

In een toonladder van zeven noten speelt elke C de grondtoon. Een toonladder met minder of
meer noten, zoals Minor pent, gaat verder over de witte toetsen met een noot per toets.
Bij de Chromatic-toonladder speelt elke toets zoals hij is. Kits, en tracks op
de indeling Chromatic, Drums of Prog, worden niet veranderd.

### Voorbeeld 2: toetsen op een synthtrack, pads op een kit

De pads sturen noten 36–51 op kanaal 10, en een kit speelt noot 36 als pad A01.
Bank A speelt A01–A08 en bank B speelt A09–A16.

1. Kies de kit-track. Zet **Track channel** op **10**.
2. Kies de synth- of plug-in-track. Zet **Track channel** op **1**.
3. Speel op de pads en de toetsen. Beide tracks spelen, welke track ook is gekozen.
4. Druk op **SEQ RECORD** en **PLAY**. Perfect'OS neemt beide tracks in één keer op.

### Voorbeeld 3: twee controllers op één MIDI In-aansluiting

De MPC heeft één MIDI In-aansluiting. Om twee controllers te spelen, voeg je ze samen met een MIDI-
mergebox en sluit je zijn uitgang aan op de MIDI In-aansluiting. Perfect'OS onderscheidt de
controllers aan het kanaal, dus elke heeft een eigen kanaal nodig.

Dit bouwt voort op Voorbeeld 2: de MiniLab 3 speelt een synth (toetsen, kanaal 1) en een
kit (pads, kanaal 10). Een tweede keyboard speelt een basstrack.

1. Zet het tweede keyboard op kanaal 2.
2. Kies de basstrack. Zet **Track channel** op **2**.
3. Speel beide controllers. De toetsen, de pads en het tweede keyboard spelen elk
   hun eigen track, welke track ook is gekozen, en **SEQ RECORD**
   neemt alle drie de tracks op.

**Track MIDI in** onderscheidt de MIDI In-aansluiting van een computer op USB-C: een
track die op **External** staat hoort geen noten op zijn kanaal van de
computer, en een track die op **USB** staat hoort de aansluiting niet. De gekozen
track, sync, Thru en programmawissels voor scenes luisteren alleen op **MIDI port**.

### Voorbeeld 4: tracks, clips en scenes wisselen vanaf de MiniLab 3

Maak een User-programma in het MIDI Control Center van Arturia en stuur het naar de
MiniLab 3. Om het te kiezen, houd je Shift van de MiniLab 3 ingedrukt en druk je op pad 3: elke
druk loopt op het scherm van de MiniLab 3 door Arturia, DAW en de User-programma's. De namen van opties
kunnen verschillen tussen versies van het MIDI Control Center.

| Bediening van de MiniLab 3 | Stel hem in om te sturen | In Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, kanaal 16, bereik 0–15 | Kiest tracks 1–16 |
| Pads 1–8, bank A | CC 103, kanaal 16, waarden 0–7 | Start clips A1–A8 op de gekozen track |
| Pads 1–8, bank B | CC 104, kanaal 16, waarden 0–7 | Start scenes 1–8 |

1. Zet in Perfect'OS **Remote channel** op **16**. **Remote track CC**,
   **Remote clip CC** en **Remote scene CC** zijn al 102, 103 en 104.
2. Beweeg fader 1 om een track te kiezen. Druk op een pad van bank A om de clip van die track te starten,
   of op een pad van bank B om een scene te starten. Beide starten zoals Settings >
   **SEQ** > **Launch** zegt (meteen als hij gestopt is).

Gebruik voor Remote een kanaal waarop geen enkele track speelt. Remote CC's bereiken de
tracks niet. Met **Receive program change** aan start een pad dat is ingesteld om Program Change te sturen
die scene.

### Voorbeeld 5: plug-in-presets wisselen vanaf een controller

Zet **Receive program change** op **Plug-in**. Een programmawissel laadt dan een
preset in de plug-in van de track die hij speelt, zoals een noot op hetzelfde kanaal
dat zou doen: de track met dat **Track channel**, anders de gekozen track. Dit
werkt voor VST3-, VST2-, CLAP-, LV2- en MPC-plug-ins, ook voor plug-ins die
MIDI-programmawissels negeren.

| Bericht | Laadt |
| --- | --- |
| Program 1 (verzonden als 0) | De eerste preset |
| Program 2–128 | De presets erna, in de volgorde waarin de encoder ze doorloopt op **PRESETS** |
| Bank Select CC 32 = 1, dan program 1 | Preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, dan program 1 | Preset 16385 |

1. Kies de plug-in-track.
2. Stuur op de controller program 5. Het scherm toont **Program 5** en de
   naam van de vijfde preset.
3. Druk op **SHIFT** + **B2** (**PRESETS**) om de preset in de lijst te zien.

De bank blijft op dat kanaal ingesteld tot de volgende Bank Select. Een programma voorbij
de laatste preset toont **No preset** en verandert niets. De plug-in van een
bevroren track behoudt zijn preset.

Programmawissels die snel binnenkomen, van een ingedrukt gehouden **PROG +**-knop of een draaiknop
die een stap per keer stuurt, worden niet in een wachtrij gezet. De preset die laadt wordt afgemaakt, dan laadt de
laatst verzonden. Een enkele programmawissel laadt meteen.

### Voorbeeld 6: presets doorlopen met een draaiknop

Leer een draaiknop van de controller als **Remote preset CC**. Naar rechts draaien
laadt de volgende preset van de gekozen track, naar links draaien de vorige,
op elke pagina.

1. Open **MIDI** (**SHIFT** + **Pad 8**). Draai de encoder naar **Remote preset CC**.
2. Druk op **Push**. De rij toont **Learning**.
3. Draai de draaiknop langzaam naar rechts en laat dan los. Het scherm toont de CC,
   het kanaal en hoe de draaiknop stuurt. **Remote channel** wordt op het
   kanaal van de draaiknop gezet. Draaien dat daarna doorgaat doet niets tot de draaiknop
   even stil heeft gestaan.
4. Kies een plug-in-track en draai aan de draaiknop. Het scherm toont de naam
   van elke preset. De preset laadt als de draaiknop stopt.

| Track | De draaiknop doorloopt |
| --- | --- |
| Plug-in | Zijn presets, zoals de encoder doet op **PRESETS** |
| MIDI | **PROGRAM** 1–128, meteen verzonden |

Doorloopt de draaiknop de verkeerde kant op of slaat hij over, zet dan **Remote preset knob** op hoe
de controller stuurt:

| Remote preset knob | De controller stuurt | Bijvoorbeeld |
| --- | --- | --- |
| Absolute | Zijn positie, 0–127 | Een draaiknop met aanslagen. Hij stopt met doorlopen aan de uiteinden. |
| Binary offset | 65 een stap naar rechts, 63 een stap naar links | Encoders van de MiniLab 3 in Relative1, draaiknoppen van de SMK-37 in DAW-modus REL |
| 2's complement | 1 een stap naar rechts, 127 een stap naar links | Encoders van de MiniLab 3 in Relative2 |
| Signed bit | 1 een stap naar rechts, 65 een stap naar links | |
| Signed bit 2 | 65 een stap naar rechts, 1 een stap naar links | |

Gebruik een eindeloze encoder in een relatieve modus: hij blijft in beide
richtingen doorlopen. **Push** nogmaals op de rij stopt het leren. Het leren stopt ook
na 10 seconden, of als je **MIDI** verlaat.

### Voorbeeld 7: starten en stoppen met een voetpedaal

Leer een voetpedaal (een voetschakelaar op een keyboard of MIDI-controller die
een CC stuurt) als **Remote play CC**. Elke druk start dan het afspelen, en de volgende
druk stopt het, terwijl je handen op de toetsen blijven.

1. Open **MIDI** (**SHIFT** + **Pad 8**). Draai de encoder naar **Remote play CC**.
2. Druk op **Push**. De rij toont **Learning**.
3. Trap op het pedaal. Het scherm toont de CC en het kanaal. **Remote
   channel** wordt op het kanaal van het pedaal gezet.
4. Trap op het pedaal om te spelen. Trap er nogmaals op om te stoppen.

Leer een tweede pedaal of knop op dezelfde manier als **Remote record CC**. Een druk
zet opnemen klaar, neemt op, of stopt het opnemen, zoals **SEQ RECORD** doet.

Een druk is een waarde van 64 of meer. Het loslaten van het pedaal (een waarde onder 64) doet
niets. Een pedaal dat op vergrendelen staat stuurt 127 bij de ene druk en 0 bij de volgende, dus het
werkt bij elke tweede druk: zet het op momentaan. Remote CC's bereiken de
tracks niet, dus gebruik een ander pedaal dan het sustainpedaal, of een ander kanaal.

### Voorbeeld 8: de Looper bedienen met voetpedalen

1. Open **MIDI** (**SHIFT** + **Pad 8**). Draai de encoder naar **Remote loop record CC**.
2. Druk op **Push** en trap dan op het pedaal. De rij toont zijn CC.
3. Doe hetzelfde voor **Remote loop play CC**, **Remote loop undo CC** en
   **Remote next loop CC**, als je meer pedalen hebt. Ze moeten allemaal op
   hetzelfde kanaal sturen.
4. Trap op het opnamepedaal. Staat de Looper uit, dan zet dit hem aan; trap nogmaals
   om op te nemen. De volgende drukken sluiten de loop, overdubben en spelen.

Een loop wacht op **PLAY** terwijl het afspelen gestopt is, zoals vanaf de pads,
dus start eerst het afspelen, of leer ook **Remote play CC**.

De pedalen werken op elke pagina, op de laatst gebruikte loop (eerst L1). Geen enkel pedaal
wist een loop: houd daarvoor zijn onderste pad op **LOOPER** ingedrukt. Een CC doet één taak:
een rij die hem leert neemt hem af van de rij die hem had.

### Programmawissels versturen

Zet **Send program change** op **On**. Als je een preset op een plug-in-
track kiest, stuurt Perfect'OS hem vanaf **MIDI port** op het kanaal van de track: zijn
**Track channel**, anders **MIDI out channel**. Een controller met een scherm of een
tweede instrument op dat kanaal kan hem dan volgen.

| Verzonden | Waarde |
| --- | --- |
| Bank Select MSB (CC 0) | De bank ÷ 128 |
| Bank Select LSB (CC 32) | De rest van de bank ÷ 128 |
| Program change | De plek van de preset in de bank, 1–128 |

De nummers zijn dezelfde als voor **Receive program change**: preset 1 is
bank 0, program 1, en preset 129 is bank 1 (CC 32 = 1), program 1. Aan de
encoder draaien op **PRESETS** of aan de presetdraaiknop stuurt alleen de preset waarop je
stopt. Een programmawissel die via MIDI binnenkwam wordt niet teruggestuurd.

---

Vorige: [Mixer en effecten](mixer-and-effects.md) · [Inhoud](../GUIDE.md) · Volgende: [Projecten en bestanden](projects-and-files.md)
