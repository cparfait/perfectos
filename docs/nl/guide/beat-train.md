# Beat-Train

Vorige: [Projecten en bestanden](projects-and-files.md) · [Inhoud](../GUIDE.md) · Volgende: [Settings](settings.md)

Beat-Train is een ritmespel op de webpagina van Perfect'OS. Het nummer speelt
op de computer, de drumnoten scrollen over het scherm omlaag en jij speelt ze
op de pads van de MPC, op tijd. Perfect'OS levert een demonummer mee, en het
tabblad **Nummer → Kit** maakt van elk nummer een Beat-Train-nummer.

## Spelen

1. Sluit de MPC met USB-C aan op de computer terwijl Perfect'OS draait, en
   open **perfectos.local**, tabblad **Beat-Train**.
2. Sla een paar pads aan: de padkaart licht op en het lampje zegt **Pads: verbonden**.
3. Kies een nummer in de lijst (met zijn hoes als het die heeft) en dan
   **Spelen**. De pagina vraagt op welke pads je speelt (zie
   [De pads](#de-pads)): kies, drie seconden aftellen, en daar gaan we.
4. **STOP** op de MPC (of **Pause** op de pagina) pauzeert het spel: de
   muziek en de noten stoppen. **STOP** of **PLAY** gaat verder.
5. **Stoppen** beëindigt het spel. Aan het eind start **Opnieuw spelen** hetzelfde
   nummer opnieuw en gaat **Ander nummer** terug naar de lijst.

Zonder MPC kun je ook op het toetsenbord spelen: spatie voor de kick, D F J K
voor de kleuren.

## De pads

Je kunt uit twee indelingen kiezen. De pagina vraagt het bij elke **Spelen**,
en de instelling **Padindeling** onthoudt het voor de volgende keer:

| Pad | **Kick op pad 1** (standaard) | **Zoals in Beat-Train** |
|---|---|---|
| 1 | Kick | Snare |
| 2 | Snare | Hi-hat |
| 3 | Hi-hat | Tom |
| 4 | Cymbal | Cymbal |
| 5 | Tom | Kick |
| 8 | Floor tom | Floor tom |

Het scherm volgt de indeling die je koos: de kolommen staan in de volgorde
van de pads, elk doel met het nummer van zijn pad eronder. Met **Kick op pad 1** heeft het scherm vier kolommen, als pads 1 tot en met 4: de kick (rood),
de snare (geel), de hi-hat (blauw), dan de cymbal en de toms (groen, pads 4,
5 en 8). Met **Zoals in Beat-Train** is de kick een oranje balk over het hele
scherm. De andere pads spelen geen noot.

De MPC speelt tijdens het spel ook de geluiden van zijn pads. Als het nummer
start, laadt de MPC de kit van het nummer op track 1 en zet zijn pads op de
bank die bij je indeling hoort: **bank A** heeft de kick op pad 1, **bank G**
is ingedeeld als in Beat-Train. Het geopende project wordt eerst opgeslagen;
een project dat nog nooit is opgeslagen, vraagt eerst bevestiging. Als de kit
al open is, verandert alleen de bank. Of zet de MPC zacht om alleen de
computer te horen.

## Instellingen

- **Moeilijkheid**: Makkelijk (standaard), Gemiddeld, Moeilijk of Expert, als het nummer ze
  heeft.
- **Beginner: alleen kick en snare** (standaard aan): alleen de noten van de
  kick en de snare komen naar beneden.
- **Scrollsnelheid**: sneller zet de noten verder uit elkaar.
- **Audiovertraging**: als je hits steeds wat te vroeg of te laat vallen, schuif
  ze dan hier op, in stappen van 5 ms.
- **De drums van het nummer dempen**: de drumtrack (`drums.ogg`) valt stil en jij speelt
  de drums.
- **Padgeluiden**: als het nummer een map `sounds` heeft, speelt de computer bij
  elke hit het juiste geluid (zie [Nummers](#nummers)).

## Score

Elke hit wordt beoordeeld als **Perfect** (binnen 45 ms), **Goed** (90 ms)
of **Oké** (150 ms). Een noot die ongeraakt voorbijgaat is een **Gemist** en
zet de reeks terug. Elke 10 noten achter elkaar gaat de vermenigvuldiger
omhoog, tot x4. Aan het eind toont de pagina de nauwkeurigheid en het aantal
van elke beoordeling. De beste score van elk nummer blijft in de browser en
staat in de lijst.

Bij 80 % nauwkeurigheid of meer aan het eind van een nummer biedt de pagina
de volgende stap aan: eerst **Alle pads** (Beginner gaat uit), dan **Volgend niveau**. Eén druk start het nummer opnieuw op dat niveau.

## Het demonummer

Perfect'OS levert "Le Cercle" van Cris Tof mee, klaar om te spelen:

- zijn Beat-Train-nummer, met zijn hoes en zijn padgeluiden;
- zijn vier stems in `PerfectOS/Samples/Stems`;
- zijn kit, de bank **Le Cercle 91 BPM** in `PerfectOS/Samples/Banks`, te
  openen met **LOAD KIT** (bank A kick op pad 1, bank B de stems, bank C de
  kit zoals gesorteerd, banken D tot en met F chops, bank G ingedeeld als in
  Beat-Train). Zijn hoes is ook op de MPC te zien.

Ze worden één keer naar de kaart gekopieerd, bij de eerste start: verwijder
ze en ze blijven verwijderd. Het nummer is het werk van Cris Tof, alle rechten
voorbehouden, met toestemming van de auteur met Perfect'OS gedeeld.

## Een nummer maken

Het tabblad **Nummer → Kit** van de webpagina (zie
[Van een nummer naar een kit](projects-and-files.md#van-een-nummer-naar-een-kit-op-de-webpagina))
maakt voor elke kit een Beat-Train-nummer: de drumpartituur (4 niveaus) uit
de hits van de drumtrack, de vier stems als audio en een map `sounds` met de
hoofdgeluiden van de kit. **Spelen in Beat-Train** opent het spel met dat
nummer. Voor een kit die eerder is gemaakt, maakt **Maken voor Beat-Train** in
de kitlijst het aan.

## Nummers

Nummers komen uit de map `BeatTrain/Songs` van de kaart, één map per nummer,
in het open formaat van Clone Hero:

- `song.ini`: de titel, de artiest en de offset;
- `notes.mid`: de partituur, waarvan het spel het deel **PART DRUMS** leest;
- de audiobestanden (`.ogg`, `.opus`, `.mp3` of `.wav`), `drums` voor de
  drums;
- `album.jpg` of `album.png`: de hoes die in de lijst staat. De knop **Cover**
  van een nummer stelt er een in vanaf de computer: de afbeelding wordt
  vierkant bijgesneden en opgeslagen als `album.jpg`. **Song to Kit** neemt
  de hoes die in het bestand van het nummer zit (MP3, FLAC, Ogg, WAV)
  automatisch over;
- `sounds/`: één geluid per kleur, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, zoals Beat-Train en Trackyard ze bewaren.

Dezelfde nummers werken in het BeatTrain-systeem van het bootmenu. Om nummers
toe te voegen kopieer je hun map naar `BeatTrain/Songs` (via SD-kaarttoegang
of de webpagina), en kies je dan **Vernieuwen**.

**Verwijderen**, naast **Spelen**, verwijdert de map van het nummer van de kaart
nadat je bevestigd hebt. Het kan niet ongedaan worden gemaakt.

Vorige: [Projecten en bestanden](projects-and-files.md) · [Inhoud](../GUIDE.md) · Volgende: [Settings](settings.md)
