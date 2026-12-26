# Projecten en bestanden

Vorige: [MIDI en sync](midi-and-sync.md) · [Inhoud](../GUIDE.md) · Volgende: [Beat-Train](beat-train.md)

## De Project-pagina

Druk op **SHIFT** + **Pad 16**. Het werkt op elke pagina, ook in de samplebrowser
(waar **SHIFT** + pad 1–15 een bestand op de volgende lege pad laadt)
en op de types van een lege track.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): sla het project nu op in zijn bestand. Een project zonder
  bestand leest **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**) slaat het op
  onder een nieuwe naam; het oude bestand blijft zoals het was. **K3** (**FOLDER**)
  bepaalt de map waar het in komt (zie [Kies de map](#kies-de-map)).
- **B2** (**OPEN**): de lijst met projecten.
- **B3** (**NEW**): begin een nieuw project (vraagt eerst). De vraag zegt
  of het geopende project eerst wordt opgeslagen of dat zijn wijzigingen verloren gaan.
  **B3** (**NEW**) begint het zonder tracks en opent de tracktypes op
  track 1. **B2** (**KIT**) begint het met een van de fabriekskits van de MPC op
  track 1, zodat de pads meteen spelen. **B1** annuleert.

Of draai de encoder om er een te kiezen en druk erop.

### Kies de map

Als je een project een naam geeft om het op te slaan, bepaalt **K3** (**FOLDER**) waar het heen gaat:
**Projects** (de bovenkant van `PerfectOS/Projects`), elke map daarin, of
**New folder**. Het begint op de map die de projectlijst toont. Voordat je
de lijst opent, begint het op de eigen map van het geopende project.

![SAVE AS met de map op K3](../../images/screens/saveas.png)

Met **New folder** vraagt **B3** (**SAVE**) daarna om de naam van de map en
slaat het project erin op. **B1** (**CANCEL**) slaat daar niets op.

### Een naam die al bestaat

Heeft een project in die map al de naam, dan vraagt Perfect'OS:

![SAVE AS vraagt eerst voordat het een project vervangt](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): terug naar de naam, om hem te wijzigen. Er wordt niets opgeslagen.
- **B2** (**KEEP BOTH**): slaat op met een nummer achter de naam (**Song 2**).
- **B3** (**REPLACE**): slaat over het andere project heen op. Zijn eigen samples en
  loops gaan ook weg, en ongedaan maken brengt ze niet terug. Voor de eigen
  naam van het geopende project leest de toets **SAVE**.

### Opslaan

Perfect'OS slaat het project op de achtergrond op, zoals de standaardapp. Drie
seconden nadat je voor het laatst een bediening gebruikte schrijft het het project naar zijn bestand, zolang
er niets speelt, opneemt of print. Een nieuw project krijgt de eerste keer een eigen
bestand: **Project 1**, **Project 2** enzovoort.

- De Project-pagina toont **SAVED**, of **UNSAVED** tot de volgende keer opslaan.
- Terwijl de sequencer speelt, wordt er niets opgeslagen. Stop, en het opslaan volgt.
- Een MPC-project dat je opent wordt niet op de achtergrond opgeslagen. Druk op **B1**
  (**SAVE AS**) om het een eigen bestand te geven.
- **B1** (**SAVE**) slaat meteen op, zonder te wachten op het opslaan op de achtergrond.
- Met MENU open (**GO**) heeft de tegel **PROJECT** een amberkleurige rand en stip
  zolang het project niet-opgeslagen wijzigingen heeft.
- Het Exit-scherm slaat op voordat het uitzet of weggaat.
- **NEW** en **LOAD** van een ander project slaan eerst het geopende project op
  (**SAVES FIRST**). Een project dat nog niet is opgeslagen zegt **CHANGES LOST**, en
  **LOAD** vraagt eerst.
- Ongedaan maken en opnieuw worden niet met het project opgeslagen.
- Om een eerdere toestand te bewaren, druk je op **SHIFT** + **B1** (**SAVE AS**) voordat
  je verdergaat.

Kan de kaart het opslaan niet aannemen (hij is vol, vergrendeld of eruit
gehaald), dan gaat er niets verloren:

- Het project blijft open met zijn wijzigingen en de kop blijft **UNSAVED**. Een
  project zonder wijzigingen blijft opgeslagen zoals het was. Een melding zegt
  waarom, zoals **Unsaved · card full**, en de Project-pagina zegt het voluit.
- Het opslaan op de achtergrond probeert het elke tien seconden opnieuw.
- **NEW**, **LOAD** en het Exit-scherm gaan pas verder als het project is
  opgeslagen. Ook op een **SAVE** die nog bezig is, wordt gewacht, zelfs met
  Autosave uit, voordat er iets wordt gevraagd. Weigert de kaart, dan vragen
  **NEW** en **LOAD**: **B3** gaat weg zonder de wijzigingen, **B1** blijft. Op
  het Exit-scherm zeggen **POWER OFF** en **MPC APP** dan **DISCARDS**: druk er
  nog eens op om weg te gaan zonder op te slaan.
- Maak ruimte op de kaart en druk dan op **B1** (**SAVE**).

Om alleen op te slaan als jij het kiest, zet je **Autosave** uit: druk op de
Project-pagina op **SHIFT** + **B2** (**AUTOSAVE**). Met **SHIFT** ingedrukt
brandt het lichtje van de toets zolang Autosave aan staat. De instelling geldt
voor elk project. Een project opent op de track en de scene die waren gekozen toen
het voor het laatst werd opgeslagen. Het opent ook in de modus waarin je het
opsloeg: **SAMPLE**, of **SEQ** (op Scenes, of Clips met **Scenes** uit). Een
andere track of modus kiezen is geen wijziging die Autosave opslaat.

Met Autosave uit:

- **B1** (**SAVE**) is de enige manier waarop het project in zijn bestand komt.
- Om terug te gaan naar wat het laatst is opgeslagen, open je de lijst, druk je op het geopende project
  en kies je **REVERT** (**TO SAVED**). Het vraagt eerst: **B3** (**REVERT**)
  gaat terug, **B1** annuleert.
- **NEW**, **LOAD** van een ander project en het Exit-scherm slaan niet op.
  Terwijl het project wijzigingen heeft zeggen ze **DISCARDS** (**LOAD**: **CHANGES
  LOST**), en **LOAD** vraagt eerst.

De kop toont **UNSAVED** in amber zolang het project wijzigingen heeft.

De chop van een sample wordt opgeslagen in het WAV-bestand van de sample, zoals de MPC slices opslaat:
de slices, het choptype en de handmatig gemaakte sneden. De chop komt met
de sample terug in elk project.

![De projectlijst](../../images/screens/projectlist.png)

In de lijst:

- Draai de encoder om te bewegen. **K1** springt, **K2** sorteert.
- Druk op de encoder of op **B3** om een map te openen. **B1** gaat terug.
  Bovenaan `PerfectOS/Projects` gaat **B1** omhoog naar de eigen mappen van de kaart,
  zodat een project of kit overal op de kaart kan worden geladen. Bovenaan de kaart
  sluit **B1** de lijst.
- **B2** wisselt tussen de kaart en de interne schijf van de MPC
  (**INTERNAL**). De interne schijf bevat de projecten van de standaardapp, zijn
  **Autosave**, en de fabrieks-**Demos** en -**Kits**. Hij is alleen-lezen:
  zijn projecten hebben Load en Load kit.
- De lijst opent de eerste keer en nadat je een project laadt op het geopende project, anders waar je hem liet. Een project dat nog niet op de kaart is opgeslagen opent hem bovenaan de kaart. Elke
  schijf bewaart zijn eigen map en rij.
- **SHIFT** + **B2** (**FIND**) zoekt een project op naam (zie
  [Een project zoeken](#een-project-zoeken)).
- Druk op de encoder of op **B3** op een project om zijn blad te openen. De taken ervan
  zijn kaarten. Het geopende project heeft Save, Save as new, Rename, Duplicate,
  Move to folder, New folder here, Open at start (een lichtje na het woord
  brandt als het bij het starten opent) en Delete. Een ander
  project heeft eerst Load en **Load kit** (geen clips), die zijn
  eerste kit op de gekozen track laadt, met de
  [send-effecten](kits-and-sampling.md#de-send-effecten-van-een-kit) die zijn pads gebruiken.
- Save (of Load) is gekozen als het blad opent. Draai de encoder om een
  andere kaart te kiezen en druk erop. **B1** sluit het blad. Delete vraagt eerst:
  **B3** (**DELETE**) verwijdert het bestand, **B1** annuleert. Ongedaan maken brengt
  het niet terug.
- **ERASE** op een project vraagt om het te verwijderen, zoals Delete. **SHIFT** +
  **ERASE** dupliceert het. In **STARRED** of **RECENT** haalt **ERASE**
  het project van de lijst en behoudt het zijn bestand.

![Het blad van een project](../../images/screens/filesheetscroll.png)

![Delete vraagt eerst](../../images/screens/askdelete.png)

Terwijl een project laadt, toont een blad Loading de voortgang. De audio zwakt weg
en komt weer terug.

### Projecten met ster en recente projecten

De eerste twee rijen van `PerfectOS/Projects`, en van de bovenste map van de kaart, na
**SD card access**, zijn **STARRED** en **RECENT**. Elke toont hoeveel
projecten hij bevat. Indrukken opent er een als een map; **B1** gaat terug.

![STARRED en RECENT bovenaan de lijst](../../images/screens/projectlisttop.png)

- **STARRED**: de projecten waaraan je een ster gaf. **SHIFT** + **B3** (**STAR**) geeft
  het project onder de cursor een ster, of haalt hem weg. Het lichtje van de toets brandt
  bij een project met een ster, en een project met een ster toont een ster in elke map.
- **RECENT**: de laatste 16 projecten die je opende of opsloeg, het nieuwste eerst.

Een project in een andere map toont de naam van die map. Een project dat je een andere naam geeft of
verplaatst blijft op de lijsten staan. Perfect'OS bewaart ze in `PerfectOS/StarredProjects.txt`
en `PerfectOS/RecentProjects.txt`.

### Een project zoeken

1. Druk in de lijst op **SHIFT** + **B2** (**FIND**).
2. Tik voor elke letter van een deel van de naam één toets, zoals op het blad Name:
   **3** **7** vindt Drive home en Night Drive. De gevonden letters zijn
   onderstreept in de lijst, en de lijst wordt korter terwijl je typt. De toetsen
   vinden het begin van een woord. Begint geen woord ermee, dan vinden drie toetsen of meer
   een deel in het midden van een woord.
   Namen die met de letters beginnen komen eerst. Zonder iets getypt is het
   nieuwste project eerst.
3. Draai de encoder, of druk op pad 1 of 3, om er een te kiezen. **FOLDER** toont waar hij staat. **−** en
   **+** gaan vijf tegelijk.
4. Druk op de encoder of op **B3** (**OPEN**). Het blad van het project opent
   met Load eerst: druk nogmaals om het te laden.

![FIND met DR getypt](../../images/screens/projectfind.png)

Op de kaart zoekt FIND in `PerfectOS/Projects` en in `MPC-Sample/Projects` van de
standaardapp, ook in hun mappen. Op de interne schijf zoekt het
daar. **ERASE** wist een letter, **SHIFT** + **ERASE** alle letters, en
**B1** (**CANCEL**) gaat terug naar de lijst.

### Een project verwijderen

1. Open de projectlijst: **SHIFT** + **Pad 16**, dan **B2** (**OPEN**).
2. Draai de encoder naar het project.
3. Druk op **ERASE**: zijn blad opent op Delete.
4. Druk nogmaals op **ERASE** om het te verwijderen.

Verwijderen is definitief: ongedaan maken brengt een project niet terug. Vanaf de
computer doet de webpagina het ook: het tabblad **Files**, de map
`PerfectOS/Projects`, en verwijder dan het `.mldp`-bestand van het project.

## Namen geven

Het blad Name opent als je een project, sample, geluid, bank,
marker, scene of track opslaat of hernoemt.

![Het blad Name](../../images/screens/nameproject.png)

- De pads zijn het toetsenbord van een telefoon: **1** **2** **3** op pad 13–15, **4** **5**
  **6** op pad 9–11, **7** **8** **9** op pad 5–7 en **0** op pad 2. Tik
  elke toets één keer per letter: **3** **7** **8** **6** typt Drum. Je
  hoeft tussen de tikken niet te wachten.
- Het woord dat je typt is onderstreept. `1/4` rechts van de naam betekent de
  eerste van vier keuzes: de woorden die dezelfde toetsen maken, dan de andere
  letters van de laatste toets. Pad 3 (**›**) toont de volgende, pad 1 (**‹**)
  de vorige.
- Past er geen woord, dan is alleen de laatste letter onderstreept. Pad 3 verandert die
  letter in de volgende op zijn toets, met het cijfer als laatste. Elke naam kan
  zo worden getypt.
- **0** typt een spatie en beëindigt het woord. **1** heeft de tekens `-` `_` `.` `&`
  `'` `(` `)`: tik erop en dan op pad 3 voor het volgende teken.
- Houd een toets ingedrukt voor zijn cijfer. Pad 12 (**123**) schakelt naar cijfers, een per
  tik. Druk er nogmaals op (**ABC**) voor letters.
- Pad 8 (**T9**) zet T9 uit en weer aan. Hij is helder zolang T9 aan staat. Met
  T9 uit tik je opnieuw op een toets om de letter te veranderen: **2** is A, **2**
  **2** is B, **2** **2** **2** is C, dan 2. Voor twee letters op dezelfde toets
  wacht je even of druk je ertussen op pad 3. Op andere momenten verplaatsen pad 1
  en 3 de cursor. Zo getypte letters worden nooit in een woord veranderd. FIND
  heeft geen **T9**-pad.
- Pad 16 wist een letter. Houd hem ingedrukt om meer te wissen, dan hele woorden. Wis
  terug tot een woord om het te wijzigen met pad 1 en 3.
- Terwijl een woord is onderstreept, kiest **K1** (**WORD**) uit dezelfde woorden,
  dan uit langere woorden die ermee beginnen. Op andere momenten kiest **K1**
  (**SUGGEST**) een kant-en-klare naam, zoals dezelfde naam met het volgende
  nummer.
- Perfect'OS bewaart de woorden van de namen die je opslaat en toont ze de volgende
  keer eerst. Het vindt ook de woorden in de namen van je project, tracks, scenes,
  markers en geluiden.
- Draai de encoder om de cursor te verplaatsen.
- **K2**, of **SHIFT** + encoder, verandert het teken onder de cursor.
- **ERASE** wist. **SHIFT** + **ERASE** wist de naam.
- **B2** wijzigt de hoofdletters: **Abc** (een hoofdletter aan het begin van elk woord),
  **ABC** of **abc**. Het onderstreepte woord verandert mee.
- **B3** (**SAVE**) of de encoder indrukken slaat op. **B1** annuleert.

## MPC Sample-projecten

Perfect'OS opent MPC Sample-projecten van de standaardapp (`.xpj`), waar ze ook op de
kaart staan. Heeft de kaart de map `MPC-Sample/Projects` van de standaardapp, dan toont de
projectlijst die als de map **MPC Sample**. Druk op **B2**
(**INTERNAL**) voor de projecten op de interne schijf van de MPC, met de
fabrieksdemo's en -kits.

Hun blad heeft Load en Load kit. Load opent een kopie. Het project van de standaardapp wordt
niet gewijzigd. **SAVE AS** op de Project-pagina maakt een Perfect'OS-project
(`.mldp`) met eigen kopieën van de samples (zie [De samples van een
project](#de-samples-van-een-project)).

- Elke Drum-track wordt een kit-track. Elke sequence wordt die genummerde
  clip, met zijn tempo. De naam van een sequence wordt de naam van de scene op
  **Scenes** (een standaardnaam, zoals *Sequence 01*, blijft leeg).
- Elke clip behoudt de maatsoort van zijn sequence. Hebben de sequences
  verschillende maatsoorten, dan staat **BPM per clip** aan, en bij één globaal tempo heeft elke
  clip dat tempo.
- De song wordt **Song** (zie [Song](song.md)):
  - Elke stap wordt een clip op elke track die noten heeft in zijn sequence.
    Een track zonder noten in die sequence krijgt daar geen clip.
  - Een clip is zo lang als de sequence maal zijn herhalingen. De stappen volgen
    elkaar op vanaf maat 1.
  - Elke stap heeft een marker met de naam van zijn sequence, of **SCENE** en zijn
    nummer.
  - Hebben de sequences eigen tempo's, dan wijzigt de tempolane het
    tempo waar het tempo van een stap verschilt van de stap ervoor. Bij één
    globaal tempo, of met **Ignore Tempo** aan, heeft de song geen tempolane.
  - Perfect'OS heeft één song. Heeft het project meer dan één song met
    stappen, dan opent de eerste. De melding na het laden zegt of er iets
    is weggelaten.
- MPC 3-projecten openen op dezelfde manier. Hun Keygroup-tracks worden keygroup-
  tracks, en hun Audio-tracks worden audiotracks (zie
  [Audiotracks](audio-tracks.md)).
- Overgenomen: padregio's, stemming, volume, panning, speeltype, mono, mutegroep,
  envelope, loop, Warp, filter en pads met meerdere lagen.
- Niet overgenomen: Pad FX, insert-effecten en sends.

## De samples van een project

Elke keer opslaan kopieert de samples die het project speelt naar een map ernaast,
`<name> Samples`, zoals de standaardapp doet. Het project speelt dan die
kopieën. De samplepakketten op de kaart verplaatsen, hernoemen of verwijderen verandert
het project niet.

- Een sample met de naam van een andere die al in de map staat, wordt gekopieerd als
  `<name> 2`.
- Een bestand dat al is gekopieerd wordt alleen opnieuw gekopieerd als het bestand waarvan het kwam
  sindsdien is gewijzigd.
- Een sample die geen pad meer gebruikt, wordt bij het volgende opslaan uit de map gehaald.
  Na **Trim Sample** heeft de map alleen het getrimde bestand. Stond
  de langere al in de map, dan blijft hij tot de eerste keer opslaan nadat
  je het project opnieuw opent, zodat **UNDO** hem kan terugbrengen.
- Instrumenten (`.sfz`, `.xpm`, `.sf2` en de rest) worden niet gekopieerd. Ze
  noemen eigen andere bestanden, dus het project speelt ze vanaf waar ze
  staan.
- Een sample die nog wordt geschreven (een opname of een resample) wordt bij het
  volgende opslaan gekopieerd.
- Kan een sample niet worden gekopieerd (de kaart is vol), dan zegt de melding hoeveel
  het er zijn. Het project wordt dan opgeslagen met de samples bij hun naam waar ze staan.

De map gaat met het project mee: **Rename**, **Move** en **Duplicate**
nemen hem mee, en het project verwijderen verwijdert hem. Een map met die naam
die op een computer is gemaakt wordt nooit geleegd of verwijderd.

### Eerder verplaatste samples

Een project dat is opgeslagen voordat het kopieën bewaarde noemt zijn samples waar ze waren.
Opent zo'n project en ontbreekt een sample, dan zoekt Perfect'OS op de kaart naar een
bestand met dezelfde naam:

- De zoektocht loopt terwijl je werkt. De melding zegt hoeveel samples er
  zijn gevonden en hoeveel niet.
- Van meerdere bestanden met die naam wint die in een map met dezelfde naam
  als eerder (`Packs/Drums/Kick.wav` verplaatst naar `User/Drums/Kick.wav`).
- Elk gevonden bestand speelt meteen op zijn pad. Het volgende keer opslaan kopieert het naar
  de map van het project.
- Een sample die niet is gevonden blijft stil. Zet hem met de hand terug op zijn pad.

## Een nieuwe kaart

Om naar een nieuwe kaart over te stappen, kopieer je de mappen van de oude kaart naar de nieuwe
met dezelfde namen, bijvoorbeeld `PerfectOS/Projects`, `PerfectOS/Samples` en
`PerfectOS/Plugins`. Projecten en bankbestanden vinden hun samples en
plug-ins dan op dezelfde plek op de nieuwe kaart.

## Toegang tot de SD-kaart

Verbind de MPC met een computer om bestanden van en naar de kaart te kopiëren, zonder haar
eruit te halen.

1. Verbind de MPC met een USB-C-kabel met de computer.
2. Open de projectlijst (**SHIFT** + **Pad 16**, **B2**) en druk met de
   encoder op **SD card access** bovenaan.
3. De kaart verschijnt op de computer als een schijf. Kopieer je bestanden.
4. Werp de schijf uit op de computer. De MPC neemt de kaart vanzelf terug
   (**Ejected on the computer**) en leest haar opnieuw.

Perfect'OS sluit eerst zijn eigen bestanden op de kaart, dus audiotracks en bevroren
tracks zijn stil tot de kaart terug is. Heeft iets anders na 5 seconden nog een
bestand open, dan zegt de pagina **IN USE**. Druk op **B1** en probeer het
opnieuw.

![SD card access](../../images/screens/cardaccess.png)

De USB-C-kabel eruit trekken geeft de kaart ook terug aan de MPC. Je kunt
nog steeds op **B1** (**EJECT**) drukken om haar meteen terug te nemen.

Terwijl de kaart aan de computer is uitgeleend, kan de webpagina er niet bij: het
tabblad **Bestanden** en de uploads zeggen dat de kaart aan de computer is uitgeleend (SD card
access) in plaats van "geen SD-kaart".

## Bestanden delen

Terwijl Perfect'OS draait, kan een computer die met USB-C is verbonden de kaart ook openen
als netwerkschijf. Perfect'OS blijft werken en houdt de kaart.

1. Zet het aan in **SETTINGS** > **SYSTEM** > **FILE SHARING**. Het staat uit als
   Perfect'OS nieuw is.
2. Verbind de MPC met een USB-C-kabel met de computer.
3. Kies op een Mac **PERFECTOS** onder **Netwerk** in de zijbalk van de Finder,
   of kies **Ga** > **Verbind met server** en voer
   **smb://perfectos.local** in. Open op Windows `\\192.168.155.1` in de Verkenner.
4. Verbind als **Gast**, of voer een willekeurige naam in met een leeg wachtwoord.
5. Open **SD Card**. Kopieer je bestanden.
6. Werp **SD Card** op de computer uit als je klaar bent.

Iedereen aan de computer kan elk bestand op de kaart lezen en wijzigen zolang
bestanden delen aan staat. Zet het uit als je klaar bent. Terwijl de computer
**SD Card** open heeft, start SD card access niet; werp hem eerst uit op de
computer. Bestanden delen heeft MPC-firmware 1.3.0.12 nodig; op firmware 1.4 start
het niet.

Terwijl de kaart op de computer is gemount, spelen de pads nog steeds de gekozen
track, en **PLAY**, **STOP** en **MAIN VOLUME** werken nog. De andere
bedieningen wachten. USB-audio en USB-MIDI blijven werken. Druk je op **B1**
voordat je de schijf uitwerpt, dan toont de pagina **STILL MOUNTED**. Druk nogmaals op **B1**
en Perfect'OS vraagt of het toch moet uitwerpen.

## Bestanden op de kaart

| Map | Inhoud |
| --- | --- |
| `autorun/` | Perfect'OS zelf. Niet wijzigen. |
| `PerfectOS/Samples/` | Je samples. Perfect'OS schrijft hier `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (auto gesamplede programma's) en `Stems/` (de stems van een sample). |
| `PerfectOS/Projects/` | Projecten (`.mldp`), en de mappen `Loops`, `Prints` en `Audio` van elk project |
| `PerfectOS/Mixdowns/` | Mixdowns van songs |
| `PerfectOS/Stems/` | De stems van een song |
| `PerfectOS/MIDI/` | Geëxporteerde MIDI-bestanden |
| `PerfectOS/MPC 3/` | MPC 3-projecten die uit Song zijn geëxporteerd |
| `PerfectOS/Ableton/` | Ableton Live Sets die uit Song zijn geëxporteerd, elk in een map |
| `PerfectOS/Progressions/` | Akkoordenreeksen die je maakt |
| `PerfectOS/Sounds/` | Geluiden die je opslaat |
| `PerfectOS/Cache/` | Gedecodeerde instrumentsamples, en lange MP3-, FLAC-, Ogg- en AIFF-samples als WAV. Veilig te verwijderen: Perfect'OS maakt ze opnieuw. |
| `PerfectOS/Plugins/` | VST3-, LV2-, CLAP- en VST2-plug-ins |
| `PerfectOS/Plugin Data/` | Instellingen en presets van plug-ins |
| `PerfectOS/iPhone/` | Wat de MPC voor zijn internet aan een iPhone koppelt. Wis het om elke telefoon te vergeten. |
| `PerfectOS/Schwung/` | Schwung-modules, hun presets en wat ze bewaren (zie [Waar modules hun bestanden bewaren](plug-ins.md#waar-modules-hun-bestanden-bewaren)) |
| `PerfectOS/Crashes/` | Crashrapporten, één bestand per crash (zie [Problemen oplossen](exit-and-troubleshooting.md#problemen-oplossen)) |
| `PerfectOS/SysEx/` | `.syx`-bestanden voor MIDI-tracks |
| `PerfectOS/Quest/` | Je scores in [MPC Quest](basics.md#mpc-quest). De exports ervan gaan naar `PerfectOS/Samples/Quest/`. |
| `PerfectOS/settings` | De instellingen van Perfect'OS |

Perfect'OS maakt geen andere mappen bovenaan de kaart. `Samples/` en
`SysEx/` daar, waar oudere versies ze bewaarden, worden nog gelezen. Verplaats wat
in `Samples/` staat naar `PerfectOS/Samples`, en projecten vinden hun samples op
de nieuwe plek.

## De webpagina

Verbind terwijl Perfect'OS draait de MPC met USB-C met een computer en open
**http://perfectos.local** (of **http://192.168.155.1**) in een browser. De
kop toont **Perfect'OS** en de versie die draait zolang de MPC antwoordt.
Terwijl een Mac zijn internet met de MPC deelt, opent alleen
**http://perfectos.local** (zie
[Deel het internet van je computer](plug-ins.md#deel-het-internet-van-je-computer)).

**Beginnen**, bovenaan de startpagina, leidt naar de essentie: drie kaarten
(Beat-Train, Nummer → Kit, leren) en het **project dat op de MPC open is**, met
zijn naam en of het niet-opgeslagen wijzigingen heeft. **Nieuw project** opent een nieuw project
(met de fabriekskit op track 1), **Opslaan** slaat het geopende op, **Openen…**
toont de projecten van de kaart. Voordat je een project met wijzigingen verlaat,
vraagt de pagina: **Eerst opslaan**, **Doorgaan zonder opslaan** of **Annuleren**. De
link **Overzicht op één pagina** opent het afdrukbare blad.
Er zijn deze tabbladen:

- **Apparaat**: het scherm van de MPC, live (ongeveer zes beelden per seconde), de
  versie die draait, de vrije ruimte op de kaart en de plug-ins in
  `PerfectOS/Plugins`. Sleep een release-zip van Perfect'OS naar **Update** en druk op
  **Verzenden** (zie [Perfect'OS updaten](#perfectos-updaten)), of de
  `-mpc-sample.zip` van een plug-in naar **Plug-ins** en druk op **Installeren** (zie
  [Wat er draait](plug-ins.md#wat-er-draait)).
- **Bestanden**: de mappen op de kaart. Speel audiobestanden af in de browser,
  download bestanden, upload bestanden (met **Uploaden** of door ze op de
  lijst te slepen), maak mappen (**Map**) en verwijder bestanden of mappen. De browser
  vraagt het voordat hij verwijdert. Een upload vervangt nooit een bestand met dezelfde naam.
  De map `autorun` wordt niet getoond. Hele kitmappen, kitzips en MPC-
  expansions gaan in één keer omhoog (zie
  [Een kit vanaf de webpagina versturen](#een-kit-vanaf-de-webpagina-versturen)).
- **Get more**: de plug-inlijst van Ellic Studio en de modulecatalogus van
  Schwung. Installeer, werk bij en verwijder ze op de kaart (zie
  [Meer plug-ins halen](plug-ins.md#meer-plug-ins-halen) en
  [Schwung-modules](plug-ins.md#schwung-modules)).
- **Eerste stappen** en **Handleiding**: stapsgewijze pagina's (in het Frans; in de
  andere talen opent dit tabblad de snelstart) en deze handleiding, met een
  zoekfunctie. Ze werken zonder internetverbinding.

De pagina spreekt dertien talen. Kies er een in de lijst rechtsboven, onder de
vlag; de browser onthoudt het. De handleiding en de snelstart volgen die
keuze.

Voor Screen Mirror in een browser of OBS open je **perfectos.local/mirror** (zie
[Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
toont als ruwe tekst hoe de MPC zijn opslag en de kaart ziet; het helpt als
SD card access geen kaart vindt.

Uploads wachten terwijl de kaart met SD card access op een computer staat. Als
Perfect'OS stopt, komt de eigen webpagina van de MPC terug.

### Een kit vanaf de webpagina versturen

Open op **Bestanden** de map waar de kit in komt (bijvoorbeeld
**PerfectOS › Samples**), en dan:

- **Kitmap**: kies de map van de kit op de computer. Hij wordt opnieuw gemaakt
  zoals hij is, submappen ook (`.xpm`-programma's, samples, een uitgepakte MPC-
  expansion).
- Of sleep de map naar de bestandslijst.
- Of verstuur de **.zip** van de kit. De pagina vraagt om hem hier uit te pakken; **Annuleren**
  verstuurt de zip zoals hij is.
- Of verstuur **MPC-expansions** (`.xpn`), een of meerdere tegelijk. De pagina vraagt het
  één keer en installeert er dan elk hier, in een map met zijn naam. **Annuleren** verstuurt de
  `.xpn` zoals hij is. Een beschermde (versleutelde) expansion gaat zoals hij is: kies hem op de
  MPC in de samplebrowser en druk op de encoder om hem te installeren
  (zie [Expansions en covers](kits-and-sampling.md#expansions-en-covers)).

Verborgen bestanden van macOS (`._…`, `__MACOSX`) worden weggelaten. Op de MPC
verschijnt de kit dan in de samplebrowser.

### Een USB-ethernetadapter

Een USB-ethernetadapter zet de MPC in je netwerk en online: **Get more**, op de
MPC en op de webpagina, downloadt zonder computer, en elke computer, telefoon of
tablet in het netwerk kan de webpagina openen.

1. Steek de adapter in een USB-hub met eigen voeding en de hub in de USB-C-poort
   van de MPC. De poort geeft geen stroom.
2. Verbind de adapter met een netwerkkabel met je router.
3. Zet in **Settings** > **SYSTEM** **USB HOST** op **On**.
4. Wacht tot **NETWORK** een adres toont. Druk er de encoder op: de pagina toont
   het adres en een **PIN**.
5. Open **http://perfectos.local** of **http://** en dat adres op een apparaat in
   hetzelfde netwerk en typ de PIN.

![NETWORK: the address and the PIN](../../images/screens/network.png)

De browser blijft aangemeld tot de MPC herstart of je op **B3 NEW PIN** drukt. De
PIN is bij elke start een andere. Na vijf foute PINs kan niemand zich een minuut
lang aanmelden.

De pagina is gewone HTTP: wie het verkeer van je netwerk kan lezen, kan ook de PIN
lezen. Gebruik de adapter op een netwerk dat je vertrouwt.

Zolang USB HOST On is, zijn USB-audio, MIDI en bestanden delen met een computer
uit. Getest met een Realtek-adapter (de driver `r8152`) op firmware 1.3.

### Het internet van een iPhone

Een iPhone die zijn internet over USB deelt (**Personal Hotspot**) zet de MPC
online zonder router of computer. Downloads gebruiken de mobiele data van de
telefoon.

1. Steek een USB-hub met eigen voeding in de USB-C-poort van de MPC en de iPhone
   met zijn eigen kabel in de hub. Een iPhone rechtstreeks in de MPC werkt niet:
   de poort geeft geen stroom.
2. Zet in **Settings** > **SYSTEM** **USB HOST** op **On**.
3. Open op de iPhone **Settings** > **Personal Hotspot** en zet **Allow Others to
   Join** aan.
4. Toont **NETWORK** **Tap Trust on the iPhone**, ontgrendel de telefoon, tik op
   **Trust** en typ de toegangscode. De MPC onthoudt het: de volgende keer
   verbindt de telefoon vanzelf.
5. Wacht tot **NETWORK** een adres toont.

**Turn on Personal Hotspot** betekent dat stap 3 ontbreekt. Tikte je op **Don't
Trust**, trek de telefoon los en steek hem er weer in.

De webpagina vraagt ook hier om de **PIN**, zoals bij een USB-ethernetadapter.
Zitten ze allebei in de hub, dan toont Perfect'OS het adres van de adapter.

De kaart onthoudt de telefoon, in `PerfectOS/iPhone`, dus je tikt één keer op
**Trust**. De bestanden daar zijn sleutels tot de telefoon: wis de map voordat je
de kaart aan iemand anders geeft.

## Van een nummer naar een kit op de webpagina

Het tabblad **Nummer → Kit** van de webpagina maakt van een nummer (MP3, WAV, FLAC, Ogg, AIFF
of M4A, hooguit 10 minuten) de vier stems en een drumkit van 16 pads,
opgeslagen als bank op de kaart.

1. Open **perfectos.local**, tabblad **Nummer → Kit**.
2. Kies het nummer en geef de kit een naam (anders neemt hij de naam van het bestand).
3. **Scheiden op**: **deze pc** (de standaard) of **de MPC**.
4. **Verzenden en kit maken**. De balk toont hoe ver het is.

**Op deze pc** scheidt de browser het nummer met de processor van de computer:
dezelfde engine als die van de MPC (Spleeter), maar een paar seconden per
minuut nummer. De eerste keer laadt de pagina het scheidingsmodel van de
kaart (78 MB) en bewaart het. De vier stems worden naar de MPC gestuurd, die de
kit knipt. Houd de pagina open tot het einde.

**Op de MPC** gaat het nummer naar `PerfectOS/Samples/Imports` en scheidt de machine
het zelf: ongeveer een minuut per minuut nummer, drie keer zoveel met
**Beste kwaliteit**. Je kunt de pagina sluiten en ondertussen doorspelen.

**Wat je krijgt:**

- De vier stems in `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` en
  `VOCALS`.
- De geluiden van de kit in `Samples/Song Kits/<name>`: de slagen van de drumstem,
  gesorteerd op hun geluid: per soort eerst het geluid dat het nummer het meest gebruikt.
- Een bank in `Samples/Banks`, genoemd `<name> <tempo> BPM`: bank A is de kit
  met de kick op pad 1 (1 kick, 2 snare, 3 hi-hat, 4 bekken, 5 tom, 6 een
  tweede snare, 7 open hat, 8 floortom, 9-16 meer varianten), bank B de vier
  stems op pad 1-4, bank C dezelfde kit zoals gesorteerd (1-2 kicks, 3-4 en
  8 snares, 5-6 gesloten hats, 7 open hat), bank G de kit ingedeeld zoals
  Beat-Train (1 snare, 2 hi-hat, 3 tom, 4 bekken, 5 kick, 8 floortom),
  banks D, E en F 16 chops van de bas, de muziek en de
  zang, maat voor maat op het tempo (een bijna stille stem krijgt geen bank). Open hem
  in de map **Banks** van de samplebrowser zoals een bank die je opsloeg: het blad LOAD
  KIT zet elke bank op zijn plek (A tot G). Het tempo in zijn naam bepaalt dat van het
  project.

De pagina toont de 16 pads: klik erop om elk geluid te horen. **Kit downloaden
(.zip)** haalt de geluiden van de kit naar de computer, en elke stem heeft een eigen
downloadlink. Eerder gemaakte kits staan onderaan de pagina in een lijst.

**Op de MPC laden.** Deze knop, onder de pads of in de kitlijst, opent
een nieuw project op de MPC met de kit op track 1: al zijn banks op hun plek (A
de kit, B de stems, C de kit in de volgorde van de MPC, D tot F de chops), zonder
browser of LOAD KIT. Het project krijgt de naam van de kit en het tempo van zijn bank.
Heeft het project dat op de MPC open is niet-opgeslagen wijzigingen, dan vraagt de pagina eerst:
**Opslaan en dan laden**, **Laden zonder opslaan** of **Annuleren**.

**Een geluid van de kit trimmen.** Klik op een pad: zijn golfvorm opent in de drumstem, rond de
slag. Sleep de groene lijn (begin) en de rode lijn (einde), hoor het met **Fragment
afspelen**, dan **Opslaan**: de MPC knipt het geluid opnieuw uit de drumstem en
vervangt het bestand. Laad op de MPC de bank opnieuw om het nieuwe geluid te horen.

**Beat-Train.** Elke kit maakt ook een nummer in `BeatTrain/Songs/<name>`: zijn drum-
partituur (4 niveaus) uit de slagen van de drumstem, de vier stems als zijn audio, en
een map `sounds` met de geluiden van de kit voor elke pad.
**Spelen in Beat-Train** opent de pagina van het spel (zie [Beat-Train](beat-train.md)). Voor een eerder gemaakte kit maakt **Maken voor
Beat-Train** in de lijst dat.

**Een kit verwijderen.** **Verwijderen**, in de lijst, toont eerst alles wat de
kaart verlaat (de geluiden van de kit, zijn bank, zijn vier stems en zijn Beat-Train-nummer),
en verwijdert het dan zodra je bevestigt. Het kan niet ongedaan worden gemaakt.

De MPC scheidt één ding tegelijk: terwijl STEMS op de machine draait, wacht de
pagina erop.

## Perfect'OS updaten

1. Download de nieuwe release-zip (`PerfectOS-MPC-Sample-<version>.zip`).
   Pak hem niet uit.
2. Kopieer de zip naar het hoogste niveau van de kaart, met **SD card access** of
   een kaartlezer. Of verstuur hem vanuit een browser: met de MPC via USB-C met de
   computer verbonden open je **http://perfectos.local** (of **http://192.168.155.1**), kies je de zip
   onder **Update** en druk je op **Verzenden**.
3. Als het afspelen gestopt is, vraagt Perfect'OS **Update to <version>?**. Druk op
   **B3** (**INSTALL**). Om deze versie voorlopig te houden, druk je op **B1**
   (**LATER**). Perfect'OS vraagt opnieuw na SD card access of de volgende keer dat
   het start.
4. Perfect'OS slaat het project op, controleert de zip, schrijft hem naar de kaart en
   herstart. De kop toont dan **Updated to <version>**. Perfect'OS
   verwijdert de zip van de kaart.

![Updatevraag](../../images/screens/updateask.png)

Perfect'OS biedt alleen officiële releases aan die nieuwer zijn dan die welke draait. Een
zip die is gewijzigd, of die niet van de releasepagina van Perfect'OS komt,
wordt genegeerd. Mislukt de update
(bijvoorbeeld omdat de kaart vol is), dan toont het scherm de reden en wordt er niets
gewijzigd. Druk op **B1** om het te sluiten. De vorige versie blijft op de kaart
in `autorun/perfectos.prev`.

Melodee 0.1.0 kan op deze manier niet updaten. Om van 0.1.0 over te stappen, installeer je de nieuwe
versie met de hand, zoals in [Installeren](../../../README.md#install).

### Updates en bootmenu's

Een update installeert zich waar Perfect'OS vandaan draait: bovenaan de kaart
(`autorun/perfectos`), of in de map van een bootmenu zoals die van SampleBoot
(`autorun/mods/<name>/perfectos`). Onder een bootmenu blijven de eigen
`autorun.sh`-bestanden van het menu met rust. De stappen zijn in beide gevallen hetzelfde.

---

Vorige: [MIDI en sync](midi-and-sync.md) · [Inhoud](../GUIDE.md) · Volgende: [Beat-Train](beat-train.md)
