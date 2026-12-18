# Overzicht

[Inhoud](../GUIDE.md) · Volgende: [Overstappen van de standaard MPC Sample](coming-from-the-stock-mpc-sample.md)

Perfect'OS is een groovebox-app voor de MPC Sample. Het draait van de microSD-kaart
in plaats van de standaardapp. Het verandert niets aan de MPC zelf.

Perfect'OS is een fork van Melodee 0.18.1, de groovebox-app van Kerem Kilic
(Ellic Studio), onder dezelfde licentie (AGPL-3.0). Alles wat Melodee kan,
kan Perfect'OS ook. Zie [Wat Perfect'OS toevoegt](#wat-perfectos-toevoegt) voor
de rest.

Een **project** van Perfect'OS heeft:

- **16 tracks**, één voor elke pad. Een nieuw project heeft er geen: het opent op
  track 1 met de tracktypes (zie [Een nieuwe track maken](tracks.md#een-nieuwe-track-maken)).
  Een track is van een van deze typen:
  - **Kit** (SAMPLER): 128 pads in 8 banks (A–H), elke pad speelt een sample
    of een gesamplet instrument.
  - **Keygroup** (KEYGROUP): één gesamplet instrument, of één sample, gespeeld
    over de pads en toetsen.
  - **Plug-in** (PLUGIN): een VST3-, LV2-, CLAP- of VST2-instrument van de kaart.
  - **MIDI**: noten, CC's en programmawissels die naar een extern instrument worden gestuurd.
  - **Audio**: een opname van de ingang in elke clip.
- **128 clips per track**, in 8 banks (A–H) van 16. Een clip bevat noten
  en draaiknopbewegingen (Motion), tot 128 maten lang. Elke track speelt één
  clip tegelijk en kan zelf van clip wisselen.
- **128 scenes**. Een scene bewaart één clip voor elke track, of houdt de
  track uit. Start een scene om alle tracks tegelijk te veranderen.
- **Een song**: een arrangement van clips op een tijdlijn, één lane per
  track.
- **Een mixer**: een niveau, panning en vier sends per track, vier bussen (A–D) en
  de master. Op een kit heeft elke pad ook zijn eigen vier sends.
- **Effecten**: een keten van zes slots op elke track, bus en de master. Een slot
  bevat een ingebouwd effect of een plug-in-effect.
- **De Looper**: vier audioloops (L1–L4) die het tempo volgen.
- **Prints**: een track kan worden bevroren. Zijn clips worden op de kaart naar audio
  gerenderd en spelen vandaar af, wat CPU bespaart (zie
  [Een track bevriezen](tracks.md#een-track-bevriezen)).

Rondom het project:

- **Het Menu**: houd de encoder op elke pagina ingedrukt. Het toont de taken van de pagina en
  de 16 plekken, opent de lessen en herstart op een ander OS (zie
  [Het Menu](basics.md#het-menu)).
- **Basic en Full**: Perfect'OS start op Full, dat elke pagina uit deze
  handleiding toont. Basic toont de pagina's van de standaardapp plus tracks, plug-ins, de mixer
  en Song (zie [Basic en Full](settings.md#basic-en-full)).
- **Plug-ins** staan in `PerfectOS/Plugins` op de kaart. De plug-inkiezer
  kan er ook een laden uit elke map op de kaart (zie
  [Plug-ins](plug-ins.md)).
- **De kaart**: alles wat Perfect'OS maakt staat in de map `PerfectOS`, zoals
  projecten in `PerfectOS/Projects` en samples in `PerfectOS/Samples`. De
  enige andere map die Perfect'OS bovenaan de kaart nodig heeft is `autorun` (zie
  [Bestanden op de kaart](projects-and-files.md#bestanden-op-de-kaart)).
- **De webpagina**: verbind de MPC met USB-C met een computer en open
  **http://perfectos.local** terwijl Perfect'OS draait. De tabs zijn **Apparaat**
  (het scherm van de MPC live, updates en plug-in-zips), **Bestanden** (de bestanden
  van de kaart, kits en expansions), **Eerste stappen** (de snelstart) en
  **Handleiding** (deze handleiding). De pagina spreekt dertien talen (zie
  [De webpagina](projects-and-files.md#de-webpagina)).
- **Updates**: een release-zip die naar de kaart is gekopieerd, of die vanaf de webpagina is verstuurd,
  werkt Perfect'OS bij (zie [Perfect'OS updaten](projects-and-files.md#perfectos-updaten)).

## Wat Perfect'OS toevoegt

Bovenop Melodee 0.18.1 voegt Perfect'OS toe:

- **Dertien talen voor de lessen**: Engels (standaard), Frans,
  Duits, Italiaans, Spaans, Pools, Chinees, Japans, Koreaans, Nederlands,
  Russisch, Oekraïens en Portugees. Je kiest er een bij de eerste start (zie
  [Taal van de lessen](basics.md#taal-van-de-lessen) en
  [Language](settings.md#language)).
- **Ingesproken lessen**: negen cursussen onder **LEARN**, gesproken in jouw taal,
  waarbij de pads die de stem noemt oplichten (zie [Lessen](basics.md#lessen)).
- **MPC Quest**: acht oefenspellen op de laatste kaart van **LEARN**, gespeeld op de
  pads (zie [MPC Quest](basics.md#mpc-quest)).
- **Ander OS**: herstart de MPC op het bootmenu van de kaart, zoals
  SampleBoot, om een ander systeem te starten (zie [Ander OS](basics.md#ander-os)
  en [Afsluiten](exit-and-troubleshooting.md#afsluiten)).
- **SHIFT + Pad 16 overal**: het opent Project op elke pagina, ook in de
  samplebrowser en op een lege track (zie
  [De Project-pagina](projects-and-files.md#de-project-pagina)).
- **Auto sample op pads**: sample een plug-in of een instrument met elke
  noot op een eigen pad van een nieuwe kit (zie
  [Auto sample op pads](instrument-and-midi-tracks.md#auto-sample-op-pads)).
- **Kit-tempo**: een kit laden zet het tempo van het project op dat van de kit (zie
  [Kit-tempo](kits-and-sampling.md#kit-tempo)).
- **Toegang tot de SD-kaart die vanzelf eindigt**: werp de kaart uit op de computer, of
  trek de kabel eruit, en de MPC neemt haar terug (zie
  [Toegang tot de SD-kaart](projects-and-files.md#toegang-tot-de-sd-kaart)).
- **Een rijkere webpagina**: dertien talen, de versie in de kop, het
  scherm van de MPC live, hele kitmappen, kitzips en MPC-expansions in
  één keer verstuurd (zie [De webpagina](projects-and-files.md#de-webpagina)).
- **Elf plug-ins en 128 instrumenten**, voor je op de kaart geïnstalleerd:
  scratch, akkoorden, synths, effecten en de GeneralUser GS SoundFont (zie
  [De plug-ins die bij Perfect'OS horen](plug-ins.md#de-plug-ins-die-bij-perfectos-horen)).
- **Updates onder een bootmenu**: een update installeert zich waar Perfect'OS draait,
  bovenaan de kaart of onder een bootmenu (zie
  [Updates en bootmenu's](projects-and-files.md#updates-en-bootmenus)).

---

[Inhoud](../GUIDE.md) · Volgende: [Overstappen van de standaard MPC Sample](coming-from-the-stock-mpc-sample.md)
