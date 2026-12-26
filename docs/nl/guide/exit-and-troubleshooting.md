# Afsluiten en problemen oplossen

Vorige: [Settings](settings.md) · [Inhoud](../GUIDE.md) · Volgende: [Sneltoetsentabellen](shortcut-tables.md)

## Afsluiten

Druk kort op **POWER**. Het Exit-scherm opent.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), of nogmaals **POWER**: terug naar Perfect'OS.
- **B2** (**POWER OFF**): sla het project op en zet de MPC uit.
- **B3** (**MPC APP**): sla het project op en laat de standaardapp draaien tot de
  volgende keer dat de MPC wordt aangezet.
- **OTHER OS**, de rij eronder: herstart de MPC op het bootmenu van de kaart,
  zoals SampleBoot, om een ander systeem te starten. Draai de encoder voorbij
  **MPC APP** tot de rij **OTHER OS - PUSH TO RESTART** leest en druk
  erop. Met **Autosave** aan wordt het project eerst opgeslagen. Zonder bootmenu
  op de kaart start Perfect'OS opnieuw (zie [Ander OS](basics.md#ander-os)).

Of draai de encoder om er een te kiezen en druk erop. **STAY** is gekozen als het
scherm opent. De kop toont **UNSAVED** zolang het project wijzigingen heeft,
en **SAVED** zodra ze zijn bewaard. Met **Autosave** uit (Project-pagina,
**SHIFT** + **B2**)
slaan **POWER OFF** en **MPC APP** niet op: ze zeggen **DISCARDS** zolang
het project wijzigingen heeft.

De volgende keer dat Perfect'OS start, opent het het project dat is ingesteld om bij het starten te openen,
anders het laatste project dat je opende of opsloeg.

## Problemen oplossen

**Perfect'OS start niet.** Controleer of de MPC firmware 1.3.0.12,
1.4.0.7 of 1.4.0.8 heeft, en of de map `autorun` en `autorun.sh` op het hoogste
niveau van de kaart staan, met onveranderde bestanden. Op firmware 1.4 moet Developer
Mode aan staan (Settings van de standaardapp, **DEV ENHANCEMENTS (BETA)**), en de
standaardapp vraagt voordat hij het autorun-script van de kaart draait: druk op Yes.

**De standaardapp is terug.** Crasht Perfect'OS of start het niet, dan start de
standaardapp in plaats daarvan. Zet de MPC uit en aan om Perfect'OS opnieuw te starten.
Op firmware 1.4 vraagt de standaardapp elke keer dat hij start om het autorun-script van de kaart te draaien:
druk op Yes om Perfect'OS opnieuw te starten.
Een crash schrijft een rapport naar `PerfectOS/Crashes` op de kaart, één bestand per crash,
met de laatst ingedrukte knoppen en de pagina's waarop ze waren. Voeg het toe als je
het probleem meldt.

**Een pagina of toets uit deze handleiding is er niet.** Perfect'OS staat op Basic. Druk op
**SHIFT** + **Pad 8** en draai **K1** (**FEATURES**) naar **Full** (zie
[Basic en Full](settings.md#basic-en-full)).

**Gekraak of onderbrekingen.** Open Settings, **SYSTEM**. Het toont de processorbelasting
per kern, de audio-onderbrekingen en leesproblemen van de kaart, elk in amber
met een teller zodra het gebeurt. Gebruik een grotere
audiobuffer in **AUDIO**, of haal effecten of plug-ins weg van de drukste
track (de kop van het Menu toont de CPU en de belasting van de gekozen track).

![System met onderbrekingen en leesproblemen van de kaart](../../images/screens/abouttrouble.png)

**Een plug-in laadt niet.** De kiezer toont de reden, bijvoorbeeld
"Windows and Mac builds only". Perfect'OS draait alleen Linux ARM-builds. Een
plug-in die laadt maar niet kan openen toont **WON'T OPEN** of **MISSING
LIBRARY** op de pagina **EDIT** van Stage. Een slot waarvan de plug-in of module
niet meer op de kaart staat, toont **NOT INSTALLED**: zet hem terug, of
installeer hem opnieuw, en laad dan het project opnieuw. Crasht een
32-bit-plug-in, dan zegt zijn pagina **STOPPED**: kies hem opnieuw om hem opnieuw
te openen. Een plug-in met **Stopped Perfect'OS** op zijn rij heeft Perfect'OS
gestopt terwijl de lijst ernaar keek (zie
[Plug-in-instrumenten](plug-ins.md#plug-in-instrumenten)). Voor een Schwung-module
zie [Als een module niet laadt](plug-ins.md#als-een-module-niet-laadt).

**perfectos.local opent niet nadat een Mac zijn internet niet meer deelt.** De Mac
kan zonder adres op de kabel achterblijven. Als na het stoppen van het delen niets
op de kabel de MPC antwoordt, zet Perfect'OS het USB-netwerk van de MPC één keer
vijf seconden uit en weer aan, zoals het lostrekken van de kabel zou doen. Dat
gebeurt binnen ongeveer een halve minuut na het uitzetten van het delen, zonder
dat je iets hoeft in te drukken. Opent perfectos.local daarna nog steeds niet,
trek dan de USB-C-kabel los, wacht een paar seconden en steek hem er weer in.

**Een instrument of een lange sample laadt langzaam.** De FLAC-, Ogg-, AIFF- en SoundFont-samples van een instrument,
en lange MP3-, FLAC-, Ogg- en AIFF-samples,
worden de eerste keer gedecodeerd in `PerfectOS/Cache`. Latere keren laden snel. WAV-
samples hoeven niet te worden gedecodeerd.

**SD card access vindt geen kaart.** Open **perfectos.local/storage** in de
browser van de computer. Het toont als ruwe tekst hoe de MPC zijn opslag ziet en
het laatste woord van SD card access. Voeg het toe als je het probleem meldt.

**De webpagina zegt dat de kaart aan de computer is uitgeleend.** SD card access staat
aan. Werp de kaart uit op de computer, of trek de kabel eruit: de MPC neemt haar
vanzelf terug (zie [Toegang tot de SD-kaart](projects-and-files.md#toegang-tot-de-sd-kaart)).

**Een les start niet.** Lessen hebben de kaart en de fabriekskits van de MPC
op zijn interne opslag nodig en starten niet tijdens een opname. Een MPC Sample-
project dat je net hebt geopend moet eerst worden opgeslagen (zie
[Lessen](basics.md#lessen)).

Als je een probleem meldt, zeg dan wat je indrukte, wat je zag, en de
versie (druk op **B3** op de pagina **SYSTEM**).

---

Vorige: [Settings](settings.md) · [Inhoud](../GUIDE.md) · Volgende: [Sneltoetsentabellen](shortcut-tables.md)
