# Zestawy i samplowanie

Previous: [Ścieżki](tracks.md) · [Contents](../GUIDE.md) · Next: [Wtyczki](plug-ins.md)

Zestaw ma 128 padów w 8 bankach (A–H). Każdy pad gra region sampla albo
samplowany instrument. Projekt mieści tyle sampli, ile zmieści się w pamięci.
Gdy pamięć jest pełna, sampel dłuższy niż 2 sekundy gra z karty. Krótszy nie
jest wczytywany: jego pad milczy, a na ekranie pokazuje się **Memory full**.

Żeby opróżnić pad albo zamknąć lukę po pustym padzie, zobacz
[Kasowanie i kopiowanie](basics.md#kasowanie-i-kopiowanie).

## Stage na zestawie

Naciśnij **SAMPLE**, żeby otworzyć Stage. Na zestawie Stage pokazuje strony
ostatnio uderzonego padu. Uderz w pad, żeby go edytować, albo przytrzymaj
**SAMPLE** i naciśnij pad, żeby go wybrać bez grania.

| Przycisk | Strony |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-na-zestawach) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Każda ścieżka używa przycisków tak samo: **B1** dla źródła dźwięku, **B2** dla
tego, jak gra, **B3** dla tego, dokąd idzie. Naciśnij zapalony przycisk jeszcze
raz, żeby przejść do jego następnej strony. Każda ścieżka pamięta swoją ostatnią
stronę. Naciśnij **SAMPLE** na Stage, żeby wrócić do **TRIM**. Naciśnij **−** /
**+**, żeby zmienić bank.

W Basic pad zestawu ma siedem stron fabrycznej aplikacji i jej efekty: **TRIM**,
**TUNE** i **AMP ENV** na **B1**, **PLAY** na **B2** oraz **MIX**, **FX**,
**FILTER** i **FILT ENV** na **B3**. **MIDI FX** zestawu jest na **B2** po
**PLAY**. Pozostałe strony i filtr zestawu na **FILTER** są w Full (zobacz
[Basic i Full](settings.md#basic-i-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: początek. **K2**: koniec. **K3**: punkt pętli.
- Po obróceniu **K1**–**K3** obróć enkoder, żeby przesuwać ten punkt drobnymi
  krokami. Przy maksymalnym przybliżeniu jeden krok to jedna ramka. Obracaj
  szybko, żeby przesunąć się dalej.
- **SHIFT** + **K1**–**K3**: przybliż przy tym punkcie.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (razem z nim
  rośnie wykres fali). **SHIFT** + **B3**: Stems (zobacz [Stems](#stems)).

Wykres fali sampla stereo pokazuje obie strony, lewą nad prawą, na każdej
stronie Stage i na Chop.

**LAYERS**: do ośmiu sampli na jednym padzie. Pad z samplowanym instrumentem
nie ma strony **LAYERS** (zobacz [Samplowane instrumenty](#samplowane-instrumenty)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: warstwa. Strona pokazuje cztery naraz i przewija się. **K2** / **K3**:
  najniższa i najwyższa siła uderzenia, przy której warstwa gra.
- **SHIFT** + **K1**: jak uderzenie wybiera warstwy: **Velocity** (gra każda
  warstwa w zakresie), **Cycle** (następna warstwa przy każdym uderzeniu),
  **Random**, **Cycle hold** albo **Random hold**, potem od **CC 1** do
  **CC 127**. Wybory hold wybierają jak Cycle i Random, ale gdy **NOTE REPEAT**
  powtarza pad, każde powtórzenie gra warstwę wybraną przez pierwsze, dopóki nie
  puścisz.
- Przy **CC** warstwę wybiera kontroler MIDI, na przykład pedał hi-hatu na CC 4
  (pierwszy wybór **CC** po wyborach hold to CC 1; obracaj do **CC 4**). **K2** /
  **K3** (**CC LOW** / **CC HIGH**) ustawiają wartości kontrolera, przy których
  warstwa gra, od 0 do 127. Gdy pierwszy raz wybierzesz **CC**, a każda warstwa
  wciąż gra cały zakres, zakres zostaje podzielony między warstwy po kolei: przy
  czterech 0-31, 32-63, 64-95 i 96-127 (zamknięty, ćwierć, pół i otwarty
  hi-hat). Dopóki kontroler się nie ruszy, gra pierwsza warstwa. Przy włączonym
  **SEQ RECORD** kontroler jest nagrywany jako tor **CC** na Motion i gra z
  klipem.
- **SHIFT** + **K2** / **K3**: strojenie i głośność warstwy.
- **SHIFT** + **B1** (**LOAD**): wczytaj sampel na warstwę. **SHIFT** + **B2**
  (**CLEAR**): usuń warstwę.

**MIX**: **K1** głośność (**LEVEL**), **K2** głośność zestawu (**KIT LEVEL**),
**K3** panorama.

**AMP ENV**: **K1** attack, **K2** decay (release w trybie Note On), **K3**
czułość na siłę uderzenia. Przy 100 % uderzenie z siłą 64 gra 6 dB ciszej niż
pełne, a słabsze uderzenia jeszcze ciszej. **SHIFT** + **K2** ustawia, czy
decay zaczyna się od początku, czy od końca. Od początku one shot wycisza się do
ciszy przez swój decay; sustain jest dla trybu Note On. **SHIFT** + **K1**
ustawia sustain, **SHIFT** + **K3** release (decay w trybie Note On).

**SENDS**: własne wysyłki ostatniego padu. **K1** ustawia wysyłkę padu do
pokazanego busa, **K2** wybiera bus A–D, **K3** powrót busa. Własne wysyłki
ścieżki zestawu są w [mikserze](mixer-and-effects.md#sends). Wysyłka padu jest
brana po jego Pad FX, głośności i panoramie i podąża za głośnością, panoramą i
wyciszeniem zestawu. Pady świecą tak jasno, jak ich wysyłka do pokazanego busa;
pady, które nic nie wysyłają, zostają ciemne. Przy włączonym Seq Record obrót
wysyłki padu zapisuje tor tego padu. Przykład znajdziesz w
[Wysyłkach padów](mixer-and-effects.md#wysyłki-padów).

![SENDS na zestawie](../../images/screens/stagekitsends.png)

**FX**: własne efekty ostatniego padu (cztery miejsca), grane przed łańcuchem
ścieżki. **K1**–**K3** ustawiają efekt w widoku; przytrzymaj **SHIFT** dla jego
drugiego rzędu. **−** / **+** przechodzą do efektu przed nim i po nim oraz do
**+**. Wciśnij enkoder na efekcie, żeby edytować go na stronie łańcucha padu
(każdy rząd i własny ekran wtyczki); **SAMPLE** wraca do Stage. Wciśnij go na
**+**, żeby otworzyć wybór efektu: gdy dodasz efekt albo naciśniesz **B1**
(**BACK**), wracasz do Stage. Naciśnij **MUTE** krótko, żeby wyłączyć efekt albo
włączyć, a **ERASE**, żeby go usunąć; **SHIFT** + **ERASE** go kopiuje. To
przyciski FX miksera (zobacz [FX](mixer-and-effects.md#fx)). Strona łańcucha
padu w [Łańcuchach efektów](mixer-and-effects.md#łańcuchy-efektów) pokazuje ten sam
łańcuch.

![FX na zestawie: własny łańcuch padu](../../images/screens/stagekitfx.png)

**TUNE**: **K1** półtony, **K2** dokładne strojenie w centach (od −90 do +90),
**K3** Warp (Off, 50–200 % albo Seq, żeby dopasować sampel do tempa). **SHIFT** +
**K3** ustawia liczbę miar w samplu.

Stroik pod wykresem fali pokazuje nutę, którą gra uderzenie w pad, i o ile
centów jest od niej odchylony (bursztynowy poza strojem, zielony w granicach 3
centów). Naciśnij **SHIFT** + **B1** (**TUNE**), żeby ustawić **K2** tak, by ta
nuta była w stroju; Undo (**SHIFT** + **−**) to cofa. Sampel bez jednej nuty
(perkusja, fraza, akord) pokazuje **No note**, a **TUNE** nic nie robi. Ścieżka
keygroup z jednym samplem też pokazuje stroik; instrument wielosamplowy nie.

Na padzie przyciętym do części sampla stroik czyta tę część osobno i czyta ją
znowu, gdy ruszysz **START** albo **END**. Dwa pady grające różne części jednego
sampla mogą pokazywać różne nuty. 16 Levels, akordy i ścieżki keygroup grają
wtedy od tej nuty. Pad przycięty we wcześniejszej wersji zachowuje tam swoją
starą wysokość, dopóki nie ruszysz **START** albo **END** lub nie naciśniesz
**TUNE**.

![TUNE: stroik czyta A, 18 centów za nisko](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono albo Poly, **K2** grupa wyciszania, **K3** przesunięcie
startu. **SHIFT** + **K2**: Pad Link. **SHIFT** + **K3**: crossfade pętli. Nowe
pady są Mono: nowe uderzenie zatrzymuje poprzednie na padzie, także w 16 Levels.
Ustaw Poly, żeby grać akordy. Instrument wczytany na pusty pad jest Poly. Pod
wykresem fali trzy panele pokazują ustawienia: **VOICES** jedna głowica dla
Mono, cztery dla Poly; **MUTE GROUP** pady banku, pady grupy zapalone, a ten pad
biały; **OFFSET** linijka szesnastki z zaznaczonym przesunięciem startu.

**COLOUR**: pady banku, każdy w swoim kolorze; ostatnio uderzony pad ma
pierścień. **K1** albo enkoder zmienia kolor tego padu: **Track** (kolor
ścieżki), jeden z 16 kolorów albo **Kit** (kolor, z którym pad przyszedł z
zestawu MPC; obróć z powrotem na koniec listy, żeby go odzyskać). Uderz w inny
pad, żeby go pokolorować. Pady świecą swoimi kolorami na każdej stronie zestawu.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: zestaw podąża za tempem projektu. **K1** włączone albo wyłączone,
**K2** tryb (Beats, Tones albo Tape), **K3** jak podąża wysokość. Podążają tylko
pętle zestawu, sample ze stałym rytmem; uderzenia perkusji, nawet długie, jak
talerz, zachowują swoją prędkość. Żeby dopasować pad bez stałego rytmu, ustaw
jego Warp. Światło **B2** świeci, gdy zestaw podąża.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: wybrany pad gra jako chmura ziaren. Każdy pad ma własne ustawienia
Cloud. **K1** pozycja, **K2** rozmiar ziarna, **K3** gęstość. **SHIFT** + **K1**
skan, **SHIFT** + **K2** rozrzut, **SHIFT** + **K3** Cloud włączony albo
wyłączony. Światło **B2** świeci, gdy pad gra jako chmura.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: do czterech efektów, które zmieniają uderzenia zestawu podczas
grania albo dodają nowe. Należą do całego zestawu, nie do ostatniego padu
(zobacz [MIDI FX na zestawach](instrument-and-midi-tracks.md#midi-fx-na-zestawach)).

**FILTER**: filtr padu. **K1** cutoff, **K2** rezonans, **K3** rodzaj (Off,
Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Przytrzymaj **SHIFT** dla filtru
zestawu, jednego filtru po każdym padzie zestawu: **SHIFT** + **K1** cutoff,
**SHIFT** + **K2** rezonans, **SHIFT** + **K3** rodzaj (LPF2, BPF2, HPF2).
Nagłówek pokazuje **KIT**, gdy trzymasz **SHIFT**. Pasmo pod wykresem fali
rysuje oba filtry: ten, który ustawiają gałki, linią ciągłą, drugi przerywaną.
Filtr zestawu jest w Full.

![FILTER: filtr padu, filtr zestawu przerywany](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** attack, **K2** decay (release w trybie Note On), **K3**
głębokość. **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay od początku albo
od końca, **SHIFT** + **K3** release (decay w trybie Note On).

## Strona Pads

Przytrzymaj **SAMPLE** na zestawie, żeby zobaczyć **Pads**: widoczny bank, każdy
pad z własnym wykresem fali. Gdy trzymasz, naciśnij pad, żeby go wybrać bez
grania, i obracaj **K1** wysokość, **K2** głośność, **K3** panorama ostatniego
padu. Przytrzymaj **SHIFT**, żeby zobaczyć tonację projektu w nagłówku.
**B1**–**B3** otwierają strony Stage. Na **Step Edit** i **Roll** edytor
zostaje w widoku, a nagłówek nazywa trzymany pad.

![Pads](../../images/screens/pads.png)

## Wczytywanie sampli

Naciśnij **SAMPLE SELECT** na zestawie, żeby otworzyć przeglądarkę sampli.
Naciśnij go jeszcze raz, żeby ją zamknąć. Nagłówek pokazuje pad, na który
wczytuje się plik (→ A09), ostatnio uderzony.

Przeglądarka otwiera się za pierwszym razem na górze karty. Potem otwiera się
tam, gdzie ją zostawiłeś. Zestawy, keygroup, ścieżki audio i reszta trzymają
każde swój folder.

![Przeglądarka sampli](../../images/screens/samples.png)

| Sterowanie | Działanie |
| --- | --- |
| Enkoder, **−** / **+** | Poruszaj się po liście. |
| **K1** (**JUMP**) | Skacz po liście. |
| **K2** (**END**) | Na samplu: otwiera widok przycinania (zobacz niżej). |
| Wciśnięcie enkodera | Otwórz folder albo wczytaj plik na ostatnio uderzony pad. Pad zachowuje swoje ustawienia. |
| **B1** | Wyjdź z folderu. Na górze **CANCEL** zamyka przeglądarkę. |
| **B2** | **PREVIEW**: odtwarzaj każdy plik, gdy na niego wejdziesz, jak **B2** na Chop. Perfect'OS zachowuje to ustawienie po restarcie. |
| **B3** | Przełącz między kartą (**CARD**) a fabrycznymi samplami MPC (**INTERNAL**). Przycisk nazywa drugi dysk. Każdy dysk zachowuje swój folder i wiersz. Dysk wewnętrzny jest tylko do odczytu. |
| Fader | Głośność odsłuchu. Zmienia też aktualnie grający plik. Perfect'OS zachowuje tę głośność po restarcie. |
| **SHIFT** + **B3** | **STAR**: daj gwiazdkę plikowi pod kursorem albo ją zabierz. Światło przycisku pokazuje, czy plik ma gwiazdkę. |
| **SHIFT** + pad 1-15 | Wczytaj plik na następny pusty pad. Gdy **SHIFT** jest trzymany, ten pad pulsuje (**SHIFT** + Pad 16 nadal otwiera Project). |
| **ERASE** | Usuń plik albo folder pod kursorem z karty. Perfect'OS najpierw pyta: **B3 DELETE**, **B1 CANCEL**. W **STARRED** albo **RECENT**: zdejmij plik z tej listy. Plik zostaje na karcie. |

### Przytnij sampel przed wczytaniem

Widok przycinania ustawia początek i koniec sampla pod kursorem, zanim trafi na
pad. Obróć **K2** (**END**) na samplu, żeby otworzyć go nad listą. Tam **K1** to
**START**, a **K2** **END**, jak na Trim, a **K3** skacze do innego pliku.
Pokazuje cały sampel, a pod nim bliższy widok wokół ostatnio obróconego punktu.
Plik na karcie się nie zmienia: pad dostaje początek i koniec.

![Przycinanie w przeglądarce](../../images/screens/samples-trim.png)

1. Przejdź do sampla i obróć **K2** (**END**). Potem **K1** (**START**)
   przesuwa początek.
2. Obróć enkoder, żeby przesunąć ten punkt drobniejszymi krokami.
3. Naciśnij enkoder, żeby wczytać sampel na ostatnio uderzony pad, z ustawionym
   początkiem i końcem. **SHIFT** + pad 1-15 wczytuje go na następny pusty pad.

Przy włączonym **PREVIEW** część, którą zachowujesz, gra raz za każdym razem,
gdy przestaniesz ruszać **START**. Za każdym razem, gdy przestaniesz ruszać
**END**, gra jego ostatnia sekunda.

Gdy widok przycinania jest otwarty, pad gra część, którą zachowujesz, a nie
własny dźwięk, i staje się padem, na który wczytuje wciśnięcie enkodera.
Otwarty z **LOAD** w Layers, sampel trafia na warstwę w ręku tego padu. Przy
włączonym **SEQ RECORD**, 16 Levels, Note Repeat albo arp pady grają jak
zawsze.

| Sterowanie | Działanie |
| --- | --- |
| **K1** / **K2** | Początek i koniec. Na liście **K2** otwiera widok przycinania. |
| **SHIFT** + **K1** / **K2** | Przybliż początek albo koniec, jak na Trim. Każdy otwiera widok przycinania. |
| **K3** (**JUMP**) | Przejdź do innego pliku. Widok przycinania się zamyka. |
| Enkoder | Przesuń ostatnio obrócony punkt drobniejszymi krokami. |
| Wciśnięcie enkodera | Wczytaj przycięty sampel na ostatnio uderzony pad. |
| Pad | Zagraj część, którą zachowujesz. Pad staje się tym, na który wczytuje wciśnięcie enkodera. |
| **SHIFT** + pad 1-15 | Wczytaj przycięty sampel na następny pusty pad. |
| **−** / **+** | Przejdź do innego pliku. Widok przycinania się zamyka. |
| **B1** | Zamknij widok przycinania bez wczytywania. |
| **ERASE** | Ustaw początek i koniec z powrotem na cały sampel. **ERASE** + **K1** albo **K2**: tylko ten. |

W folderze najpierw są zestawy MPC, potem instrumenty, potem foldery, potem
sample.

Pierwsze dwa wiersze `PerfectOS/Samples` i górnego folderu karty to **STARRED**
i **RECENT**. Każdy pokazuje, ile plików zawiera. Wciśnięcie otwiera go jak
folder; **B1** wraca.

- **STARRED**: pliki, którym dałeś gwiazdkę, według nazwy. Plik z gwiazdką ma
  gwiazdkę w każdym folderze.
- **RECENT**: ostatnie 16 plików wczytanych z przeglądarki, od najnowszego.

Każdy wiersz pokazuje folder, w którym leży jego plik. Plik usunięty albo
przeniesiony na karcie jest pomijany. Perfect'OS trzyma obie listy w
`PerfectOS/Starred.txt` i `PerfectOS/Recent.txt`. Wciśnięcie na pliku MIDI
(ikona nuty, **MIDI**) wkłada jego nuty do klipu ścieżki w miejsce nut, które
tam są.

**ERASE** usuwa na zawsze; cofnięcie nie przywraca pliku.

- Folder idzie razem ze wszystkim, co w nim jest.
- Plik ścieżki MPC 3 (`.xty`) albo program idzie razem ze swoim folderem danych,
  więc auto samplowany keygroup idzie w całości. Żeby usunąć taki, naciśnij
  **ERASE** na jego folderze w `PerfectOS/Samples/Keygroups` albo na jego `.xty`
  w środku.
- Plik używany przez otwarty projekt nie jest usuwany (**IN USE**). Zdejmij go
  najpierw z jego padu albo ścieżki, albo otwórz inny projekt.
- Usunąć można tylko pliki na karcie, i to nie foldery na górze karty ani nic w
  folderze `PerfectOS` poza `PerfectOS/Samples`. Wtyczki usuwa się w wyborze
  wtyczek, projekty na stronie Project.

Połóż swoje sample w `PerfectOS/Samples` na karcie albo gdziekolwiek indziej na
niej. Perfect'OS czyta pliki WAV (16, 24 albo 32-bitowe), MP3, FLAC, Ogg Vorbis
i AIFF, w dowolnej częstotliwości próbkowania. Sampel może mieć do 6 godzin.
Dłuższy niż 10 sekund gra z karty, nie z pamięci: WAV prosto ze swojego pliku,
MP3, FLAC, Ogg albo AIFF z pliku WAV, który Perfect'OS robi z niego w
`PerfectOS/Cache` na karcie. Zrobienie tego WAV zajmuje chwilę przy pierwszym
wczytaniu sampla; późniejsze wczytania używają go znowu. Twój własny plik nie
jest zmieniany. Bez karty albo bez miejsca na niej długi MP3, FLAC, Ogg albo
AIFF jest czytany do pamięci w całości. Wiersze MP3, FLAC, Ogg i AIFF pokazują
swój format po prawej. Wiersz ze znaczkiem padu to sampel, który ten zestaw już
gra. Perfect'OS zapisuje nagrania i edycje też w `PerfectOS/Samples`. Perfect'OS
nie tworzy folderów na górze karty: wszystko, co zapisuje, jest w `PerfectOS`.

Starsze wersje trzymały sample w folderze `Samples` na górze karty. Nadal się
wczytują. Żeby uporządkować kartę, przenieś to, co w nim jest, do
`PerfectOS/Samples`: projekty znajdą wtedy swoje sample w nowym miejscu.

Żeby przenosić sample bez wyjmowania karty, połącz MPC z komputerem kablem USB-C
i otwórz **http://perfectos.local**, gdy Perfect'OS działa. Na **Pliki** otwórz
folder, potem upuść pliki na listę albo naciśnij **Wyślij**. Naciśnij sampel,
żeby usłyszeć go w przeglądarce, strzałkę, żeby go pobrać, kosz, żeby go
usunąć. **Folder** tworzy nowy folder. **Folder kitu** wysyła cały folder, a
`.zip` zestawu albo rozszerzenie MPC (`.xpn`) można po drodze rozpakować
(zobacz [Wyślij zestaw ze strony](projects-and-files.md#wyślij-zestaw-ze-strony)).

## Samplowane instrumenty

Żeby grać instrumentem na klawiszach, zrób dla niego
[ścieżkę keygroup](instrument-and-midi-tracks.md#ścieżki-keygroup). Na zestawie
przeglądarka wczytuje instrument na jeden pad. Każdy wiersz ma ikonę klawiatury
i swój rodzaj po prawej.

| Rodzaj | Pliki |
| --- | --- |
| SFZ | `.sfz`, pokazany jako **SFZ**. Regiony wybierane kontrolerem (`locc`, `hicc`, na przykład hi-hat na CC 4) podążają za nim, gdy grasz. |
| Program keygroup MPC | `.xpm` (**XPM**) albo `.xty` z MPC 3 (**XTY**) |
| Program perkusyjny MPC | `.xpm`, `.xty` albo `.xtd` zestawu perkusyjnego MPC 3 (**XTD**), z ikoną padów: wciśnięcie otwiera **LOAD KIT** (zobacz [Wczytywanie banków zestawu MPC](#wczytywanie-banków-zestawu-mpc)) |
| Rozszerzenie MPC | `.xpn` ze strzałką w dół: instaluje się w `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), z samplami w tym samym folderze |
| SoundFont | `.sf2` (**SF2**): otwiera się jak folder presetów |
| DecentSampler | `.dspreset` (**DS**): otwiera się z kontrolkami tak, jak ustawia je jego własny ekran |

![Instrumenty w przeglądarce](../../images/screens/samplesinstruments.png)

Instrument jest strumieniowany z karty. Taki, który składa się z plików WAV,
otwiera się od razu: jego pliki grają, jak są. Sample FLAC, Ogg, AIFF i
SoundFont są dekodowane do `PerfectOS/Cache` na karcie za pierwszym razem, co
może chwilę potrwać przy dużej bibliotece. Potem instrument otwiera się od
razu.

Do 256 nut instrumentów, na wszystkich ścieżkach razem, jest czytanych z karty
naraz. Powyżej tego nowa nuta zajmuje miejsce najstarszej nuty, która już
wybrzmiewa i zanika.

Na padzie z instrumentem strona **TRIM** w Stage pokazuje **ZONES**: strefy
klawiszy i siły uderzenia instrumentu nad klawiaturą. Klawisz, który grasz,
wybiera strefę. **K1** wybiera strefę, **K2** ją stroi, a **K3** ustawia jej
głośność, tylko dla tego padu. Jeśli instrument prosi o coś, czego Perfect'OS
nie gra, jest to nazwane na tej stronie.

Instrument ma swoje warstwy siły uderzenia w strefach, więc pad z instrumentem
nie ma strony **LAYERS**: **B1** przechodzi przez **ZONES**, **TUNE** i **AMP
ENV**. Wczytanie instrumentu na pad usuwa warstwy padu.

![ZONES na instrumencie](../../images/screens/triminstrument.png)

Żeby zagrać instrumentem w stroju na zestawie, użyj **16 LEVELS** z rodzajem
Scale albo Tune (zobacz [16 Levels](#16-levels)). Gdy 16 Levels jest włączone,
klawiatura MIDI gra instrumentem z **TUNE** padu: C4 (klawisz 60) gra go tak,
jak gra go pad. W Zones klawiatura gra go z jego prawdziwą wysokością, tak jak
pady.

Projekt zapisany przed ścieżkami keygroup otwiera pad z instrumentem każdego
zestawu jako własną ścieżkę keygroup, z jego nutami. Pad programu perkusyjnego
MPC zostaje na swoim zestawie.

## Rozszerzenia i okładki

Przeglądarka pokazuje okładki rozszerzeń MPC i innych bibliotek dźwięków, które
mają obrazek.

W `PerfectOS/Samples/Expansions` pokazuje jedno rozszerzenie naraz: jego
okładkę, nazwę, autora i ile zestawów (ikona padów) i keygroup (ikona
klawiatury) zawiera. Kropki pokazują, gdzie jesteś w folderze. Obracaj pokrętło
**Data**, żeby po nich chodzić, i naciśnij **Push**, żeby otworzyć jedno.
Rozszerzenie bez obrazka pokazuje swoje inicjały. `.xpn`, który jeszcze nie jest
zainstalowany, pokazuje swoją okładkę ze strzałką w dół: **Push** go instaluje.

Każdy inny folder pokazuje ten sam widok, gdy co najmniej połowa jego wierszy to
rozszerzenia (foldery z `Expansion.xml` albo pliki `.xpn`), więc paczki trzymane
we własnym folderze, takim jak `Packs`, też pokazują swoje okładki. Folder
sampli z jednym rozszerzeniem wśród nich zostaje listą.

![Folder Expansions](../../images/screens/samplesexpansions.png)

Na ścieżce keygroup najpierw są rozszerzenia z keygroup, a w folderze programy
keygroup przed zestawami. Na każdej innej ścieżce najpierw są zestawy.
Settings > SCREEN > **Expansions** ustawia kolejność rozszerzeń: **Track type**
(jak wyżej), **Name** albo **Maker** (autor z `Expansion.xml` rozszerzenia, potem
nazwa). Track type i Maker wymagają, żeby każde rozszerzenie zostało raz
przeczytane: przy pierwszym otwarciu folderu jest wymieniony według nazwy.
Perfect'OS czyta każdy program, żeby odróżnić zestaw od keygroup, więc nie ma
znaczenia, jak rozszerzenie siebie nazywa.

Wewnątrz rozszerzenia pas jego okładki biegnie nad listą. Foldery w nim pokazują
ten sam pas.

![Wewnątrz rozszerzenia](../../images/screens/samplesexpansion.png)

Gdy kursor jest na `.xpn` w dowolnym innym folderze, karta pod jego wierszem
pokazuje okładkę, nazwę, autora, programy i rozmiar, zanim go zainstalujesz.

![Rozszerzenie przed instalacją](../../images/screens/samplesxpn.png)

Okładka pokazuje się też na **LOAD KIT**, obok informacji o keygroup na
**ZONES** i na wierszach **STARRED** i **RECENT**, gdzie zajmuje miejsce nazwy
folderu. **Screensaver art** w Settings może ją odbijać po ekranie (zobacz
[Settings](settings.md#wygaszacz-ekranu)).

Skąd bierze się okładka:

| Co | Jego okładka |
| --- | --- |
| Rozszerzenie | Obrazek, który wskazuje jego `Expansion.xml`, a w przeciwnym razie dowolny JPEG, PNG albo GIF w jego górnym folderze |
| Każdy inny folder | Obrazek o nazwie `cover`, `folder` albo `artwork` (`.jpg`, `.png` albo `.gif`) |
| Preset DecentSampler | Jego obrazek tła; folder presetów bierze obrazek pierwszego |
| Plik | Okładka jego folderu albo folderu wyżej w `PerfectOS/Samples` |

## Banki

Plik banku zapisuje banki twojego zestawu, z ustawieniami i efektami ich padów:
jeden bank 16 padów, kilka banków albo każdy wypełniony bank. Pliki banków są
zapisywane w `PerfectOS/Samples/Banks`.

### Zapisywanie banków

1. Otwórz przeglądarkę sampli i naciśnij **SHIFT** + **SAMPLE SELECT**.
   **SAVE BANK** otwiera się z wybranym bankiem w widoku.
2. Żeby dodać bank, obróć do jego kafelka i wciśnij. Wciśnij jeszcze raz, żeby
   go pominąć.
3. Obróć do **SAVE** i wciśnij. Nazwij plik i naciśnij **B3** (**SAVE**).

| Kafelek | Co robi |
| --- | --- |
| **SAVE** | Zapisuje banki wybrane niżej w jednym pliku. |
| **WHOLE KIT** | Zapisuje każdy wypełniony bank zestawu w jednym pliku. |
| **BANK A** do **BANK H** | Banki twojego zestawu. Wciśnięcie wybiera bank albo go pomija. Pustego banku nie można wybrać. |

Zestaw z jednym wypełnionym bankiem przechodzi prosto do nazwy. **B1**
(**BACK**) zamyka kartę bez zapisywania.

### Wczytywanie banków

- Plik jednego banku: wybierz bank przez **PAD BANK**, potem wciśnij enkoder na
  pliku banku (ikona ułożonych warstw) w przeglądarce. Zastępuje bank w widoku.
- Plik kilku banków: wciśnij na nim enkoder. Otwiera się **LOAD KIT**, a każdy
  bank pliku trafia do banku, z którego został zapisany (`from A`, `from B`).
  Zmień kafelki jak dla zestawu MPC (niżej), potem obróć do **LOAD** i wciśnij.
  **WHOLE KIT** wkłada każdy bank pliku do jego własnego banku i opróżnia
  pozostałe banki twojego zestawu.

Bank z pliku zastępuje wszystkie 16 padów banku, do którego trafia.

Plik banku tylko wymienia swoje sample z nazwy, nie zawiera ich. Gdy któregoś
nie ma tam, gdzie był, Perfect'OS szuka na karcie pliku o tej samej nazwie, tak
jak dla projektu (zobacz
[Sample przeniesione wcześniej](projects-and-files.md#sample-przeniesione-wcześniej)).
Sampel, którego nie ma już na karcie, milczy.

Na zestawie jeszcze bez dźwięków **LOAD KIT** otwiera się na **WHOLE KIT**:
wciśnij jeszcze raz, żeby wczytać wszystko, albo wybierz banki. Zestaw MPC z
jednym wypełnionym bankiem wczytuje się od razu.

![Pliki banków w przeglądarce](../../images/screens/banks.png)

### Wczytywanie banków zestawu MPC

**LOAD KIT** wkłada banki programu perkusyjnego MPC (`.xpm` albo `.xty`, ikona
padów w przeglądarce) do banków twojego zestawu. Wczytywane są tylko wypełnione
pady programu: pozostałe pady i banki twojego zestawu zostają, jak są.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Wybierz bank C przez **PAD BANK**.
2. Naciśnij **SAMPLE SELECT**, przejdź do zestawu MPC i wciśnij enkoder.
   Otwiera się **LOAD KIT**. **BANK C** pokazuje `from A · 16 pads`: pierwszy
   wypełniony bank zestawu trafia do banku w widoku.
3. Żeby dodać bank B zestawu jako twój bank D, obróć do **BANK D** i wciskaj,
   aż pokaże `from B`.
4. Obróć do **LOAD** i wciśnij (albo naciśnij **B3**, **LOAD**, z dowolnego
   kafelka). **B1** (**BACK**) zamyka kartę i niczego nie wczytuje.

Nagłówek pokazuje wypełnione banki zestawu i ile padów ma każdy. Obracaj
enkoder, żeby przechodzić między kafelkami; wciśnij go, żeby nacisnąć jeden.

| Kafelek | Co robi |
| --- | --- |
| **LOAD** | Wkłada banki wybrane niżej do twojego zestawu, jako jedno cofnięcie. |
| **WHOLE KIT** | Wczytuje cały program jako zestaw ścieżki, z kolorami padów i wysyłkami, w miejsce każdego pada, który masz. |
| **BANK A** do **BANK H** | Banki twojego zestawu. Wciśnięcie przechodzi po wypełnionych bankach programu, potem po żadnym. |

Kafelek na czerwono zastępuje pady, które już masz. **B1** (**BACK**) zamyka
kartę bez wczytywania.

Niektóre zestawy MPC rozkładają warstwy siły uderzenia jednego dźwięku na kilka
połączonych padów. Połączony pad w tym samym banku staje się **Pad Link** padu
na stronie **PLAY**. Połączone pady w innych bankach oddają swoje warstwy
pierwszemu padowi, z własnym strojeniem, głośnością i panoramą, więc wszystkie
warstwy grają z tego padu. Połączony pad w innym banku z innym filtrem,
obwiednią albo wysyłkami jest pomijany.

### Efekty wysyłek zestawu

Pad może wysyłać do busa (od **A** do **D**) albo grać do submiksu. Gdy
wczytujesz taki zestaw z innego projektu albo z pliku banku, efekty na tych
busach i submiksach przychodzą razem z nim, z ich poziomami, EQ i kompresorem.

- Przychodzą tylko te busy i submiksy, których używają wczytane pady.
- Jeśli twój projekt ma już taki sam, pady go używają. Jeśli nie, trafia do
  wolnego busa albo submiksu, a wysyłki padów idą za nim. Wolny znaczy, że nie ma
  efektów i nic w projekcie go nie używa.
- Jeśli żaden nie jest wolny, efekty twojego projektu zostają, jak są. Pady grają
  bez tego efektu, a komunikat mówi, ile ich jest (`2 pads dry`).
- Wtyczki na tych busach i submiksach nie przychodzą (`Plug-ins left out`).

Jedno **UNDO** cofa zestaw i jego efekty.

Żeby wczytać zestaw bez nich, naciśnij **B2** (**SEND FX**) na **LOAD KIT**: jego
światło gaśnie. Pady wysyłają wtedy do własnych busów twojego projektu. Przycisk
jest tylko wtedy, gdy zestaw ma takie efekty.

![LOAD KIT z SEND FX](../../images/screens/samplesloadkitfx.png)

Pliki banków mają efekty, jeśli zapisałeś je tą wersją albo nowszą.

### Tempo zestawu

Gdy wczytujesz zestaw, Perfect'OS ustawia tempo projektu na tempo zestawu, więc
jego demo gra z prędkością, dla której zostało zrobione. Nagłówek mówi na
przykład **Tempo 92 BPM, as the kit**.

- Tempo bierze się najpierw z nazwy zestawu: liczba od 60 do 200 w niej, jak w
  „Funk 92 BPM" albo „Boom Bap 90". Przy kilku liczy się ostatnia.
- Bez niej Perfect'OS używa tempa, w którym zapisano projekt zestawu.
- Nic się nie zmienia, gdy zestaw nie ma tempa, gdy projekt już gra w nim albo
  gdy MIDI clock in prowadzi tempo (zobacz [MIDI i synchronizacja](midi-and-sync.md)).

Żeby wrócić do swojego tempa, ustaw je jeszcze raz (przytrzymaj **TAP TEMPO**
dla strony Tempo albo przytrzymaj **SEQ** i obróć enkoder).

## Chop

Naciśnij **CHOP**, żeby pociąć sampel ostatniego padu na kawałki. Pady grają
kawałki: stuknij w pad, żeby zagrać jego kawałek i go wybrać. Przy włączonym Seq
Record stukane kawałki są nagrywane (zobacz [Nagrywanie kawałków](#nagrywanie-kawałków)).
Naciśnij **CHOP** jeszcze raz, żeby wrócić do **TRIM**. Chop nie działa na
samplowanym instrumencie.

![Chop](../../images/screens/chop.png)

| Sterowanie | Działanie |
| --- | --- |
| **K1** / **K2** | Początek / koniec wybranego kawałka. |
| **K3** | Rodzaj chopu: Threshold, Regions, Beats, Manual albo Auto. Sampel jeszcze bez kawałków otwiera się na rodzaju, który wybrałeś ostatnio. |
| **SHIFT** + **K3** | Ilość dla tego rodzaju: próg, liczba kawałków albo podział. Na Auto: **SLICES**. |
| Enkoder | Przesuń początek wybranego kawałka drobnymi krokami (jego koniec po **K2**). |
| **SHIFT** + enkoder | Przesuń to cięcie do następnego albo poprzedniego uderzenia. |
| **−** / **+** | Kawałek przed / po. |
| **SHIFT** + **K1** / **K2** | Przybliż przy początku / końcu kawałka. |
| **PAD BANK** | Następne 16 kawałków na padach (A: 1–16, B: 17–32, do H). **SHIFT** + **PAD BANK**: poprzednie 16. Na karcie **TO PADS**: bank, od którego zaczynają się kawałki. |
| **B1** (**CANCEL**) | Opuść Chop i przywróć kawałki do stanu z chwili otwarcia, także w pliku WAV sampla. Pady się nie zmieniają. **UNDO** przywraca cięcia. Gdy **CLEAN** rozdziela, **B1** to odwołuje. Żeby zachować cięcia, wyjdź przez **CHOP** albo inną stronę. |
| **B2** (**PREVIEW**) | Włącz albo wyłącz odsłuch cięcia po jego przesunięciu. Dioda pokazuje włączone. Nie na Auto, gdzie **B2** to **CLEAN**. |
| **B3** (**TO PADS**) | Naciśnięcie: połóż kawałki na padach od razu, z twoim ostatnim wyborem. Przytrzymanie: otwórz kartę **TO PADS**, żeby wybrać Poly, Mono, Thru albo Kit, bank i klip. |
| **SHIFT** + **B1** (**EXTRACT**) | Zapisz kawałek jako nowy plik w `PerfectOS/Samples/Edits` i połóż go na następnym pustym padzie. **SHIFT** + **ERASE** robi to samo. |
| **SHIFT** + **B2** (**SPLIT**) | Podziel kawałek na dwa. |
| **SHIFT** + **B3** (**MERGE**) | Połącz kawałek z poprzednim. |
| **ERASE** + pad | Usuń kawałek: łączy się z poprzednim (kawałek padu 1 z następnym), a pady po nim przesuwają się o jeden w dół. **ERASE** samo usuwa wybrany kawałek. |
| **ERASE** + **CHOP** | Usuń każde cięcie. |

Każde cięcie ląduje na przejściu przez zero, a każdy kawałek narasta i zanika
przez 2 ms, więc kawałki nie trzaskają. Jeśli cięcie w basie albo szumie nadal
trzaska, ustaw dłuższy zanik w Settings > PADS > **Slice fade**.

Pad kawałka gra go ze strojeniem i Warp przyciętego padu, tak jak gra go, gdy
jest już na padzie. Nagranie Manual gra sampel z jego własną prędkością.

Przy więcej niż 16 kawałkach pady pokazują bank wybranego kawałka. Diody banku i
nagłówek (**BANK B**) pokazują który. Wybranie kawałka przez **−** / **+**
przesuwa pady do jego banku.

### Poprawianie cięcia

1. Stuknij w pad kawałka. Gra raz, a jego początek jest wybrany: szersza linia,
   z **START** na dole po lewej.
2. Obróć enkoder, żeby przesunąć początek. Ekran przybliża cięcie. Gdy
   przestaniesz, słyszysz cięcie raz, od chwili tuż przed nim do kawałka (przy
   włączonym **B2** **PREVIEW**).
3. Żeby przeskakiwać cięciem od uderzenia do uderzenia, przytrzymaj **SHIFT** i
   obróć enkoder. Uderzenia to małe znaczki wzdłuż dołu wykresu fali.

![Poprawianie cięcia, przybliżone](../../images/screens/chopfine.png)

- Żeby przesunąć koniec kawałka, obróć **K2**. Enkoder przesuwa wtedy koniec
  (**END**), dopóki nie wybierzesz innego kawałka. Słyszysz ostatnią sekundę
  kawałka.
- Skok zostaje między cięciami po obu stronach. Gdy w tę stronę nie ma już
  uderzenia, cięcie zostaje tam, gdzie jest.
- Następny pad, **−** / **+** albo **K1** / **K2** oddalają z powrotem. **SHIFT** +
  **K1** / **K2** ustawiają własne przybliżenie, które zostaje.

### Rodzaje chopu

**Threshold chop**: tnie przy każdym uderzeniu co najmniej tak mocnym jak próg
(0–100 %: im wyższy, tym mniej kawałków). Uderzenie to zmiana w dźwięku:
bęben, hi-hat nad trzymaną nutą albo zmiana akordu przy tej samej głośności.
Każde cięcie ląduje tuż przed atakiem uderzenia.

**Regions chop**: tnie region na 2 do 64 równych kawałków.

**Beats chop**: Perfect'OS znajduje własne tempo sampla i miejsca jego miar, gdy
się wczytuje. Beats tnie kawałek co podział: 1/16, 1/8, 1/4 (jedna miara), 1/2,
1 takt, 2 takty albo 4 takty (takt podąża za metrum projektu). Liczy od miary
najbliższej początkowi regionu, więc wstęp przed pierwszą miarą dostaje własny
kawałek. Wolne intro albo zakończenie bez stałego rytmu zostaje jednym
kawałkiem. Tempo pokazuje się u góry po prawej. Każde cięcie ląduje na uderzeniu
w tym miejscu, jeśli jest. Żeby ciąć na takcie, ustaw początek regionu blisko
pierwszej miary taktu. Sampel bez stałego rytmu używa tempa projektu.

**Auto chop**: Perfect'OS ustala, czym jest sampel, i tnie go odpowiednio. To,
co znalazł, pokazuje się u góry po prawej:

- **DRUMS**: stały rytm prowadzony przez perkusję.
- **MUSIC**: stały rytm prowadzony przez nuty albo akordy.

  Oba są cięte na miarach, które Perfect'OS znajduje w samplu, każde cięcie na
  uderzeniu w tym miejscu: co miarę, co 2, 4, 8 albo 16 miar, albo ósemkami
  (każda miara i jej najmocniejsze uderzenie w połowie do następnej), którekolwiek
  jest najbliższe **SLICES**. Tempo też się pokazuje.
- **SHOTS**: pojedyncze dźwięki z ciszą między nimi. Jeden kawałek na każdy
  dźwięk. Każdy kawałek kończy się tam, gdzie kończy się jego dźwięk, a cisza
  jest pomijana.
- **HITS**: cokolwiek innego. Cięcie na najmocniejszych uderzeniach,
  rozłożonych po regionie, w odstępie co najmniej 150 ms.

**SHIFT** + **K3** ustawia **SLICES**: 8, 16 (na początek), 32 albo 64, liczbę
kawałków, do której dąży Auto. SHOTS zawsze robi jeden kawałek na każdy dźwięk.
Żaden kawałek nie jest krótszy niż 80 % ósemki (150 ms, gdy nie ma miary), a
Auto trzyma swoje cięcia tak daleko od twoich ręcznych cięć.

**B2** (**CLEAN**) na Auto znajduje cięcia tylko na perkusji sampla. Za pierwszym
razem Perfect'OS rozdziela sampel tak jak **STEMS** (przy wyłączonym **BEST**:
około 15 sekund na 13 sekund dźwięku); nagłówek pokazuje **SEPARATING** i
pozostały czas, a **B1** (**CANCEL**) to odwołuje. Potem obrazek pokazuje stem
perkusji, a cięcia są znajdowane na nim, więc uderzenia pod akordami albo głosem
też się liczą. Pady nadal grają sampel, a **KIT** kładzie stem perkusji. Naciśnij
**B2** jeszcze raz, żeby ciąć z sampla. Cztery stemy zostają w
`PerfectOS/Samples/Stems`.

Chop mieści najwyżej 128 kawałków: jeśli rodzaj potrzebuje więcej, ostatni
kawałek biegnie do końca, a Perfect'OS o tym mówi.

### Manual chop

Manual tnie tam, gdzie stukasz w pady, gdy sampel gra.

![Nagranie Manual](../../images/screens/chopmanual.png)

1. Ustaw **K3** na Manual. Cięcia zrobione przez inne rodzaje są usuwane; twoje
   ręczne cięcia zostają (zobacz [Ręczne cięcia](#ręczne-cięcia)). Bez cięć pad 1
   mruga na czerwono. Żeby zacząć od nowa na chopie z cięciami, naciśnij
   **ERASE** + **CHOP**.
2. Stuknij w pad 1. Sampel gra, a pad 2 mruga na czerwono.
3. Stukaj w czerwony pad na każdym uderzeniu, w którym chcesz ciąć. Czerwień
   przechodzi na następny pad. Po padzie 16 pady przełączają się na bank B, a
   jego pad 1 mruga na czerwono, aż do banku H (128 kawałków).
4. Pozwól samplowi zagrać do końca. Nagranie jest gotowe, a pady grają kawałki.

- Gdy nagranie gra, tnie tylko czerwony pad. Każde cięcie przesuwa się na
  najmocniejsze uderzenie tuż przed twoim stuknięciem.
- Stuknij w zapalony pad, żeby się cofnąć: sampel gra znowu od tego kawałka, a
  cięcia po nim są usuwane.
- Żeby zatrzymać nagranie przed końcem, naciśnij inny przycisk, obróć gałkę albo
  opuść Chop. Czerwień zostaje na następnym padzie: stuknij go, żeby grać dalej
  od ostatniego cięcia.
- Undo (**SHIFT** + **−**) cofa całe nagranie.

### Ręczne cięcia

Cięcie, które zrobisz albo przesuniesz przez **K1**, **K2**, enkoder,
**SHIFT** + **B2** (**SPLIT**) albo nagranie Manual, to ręczne cięcie. Ręczne
cięcia zostają, gdy zmieniasz rodzaj chopu, próg, podział albo liczbę kawałków.
Pokazują się w kolorze ścieżki z zakładką na górze. Cięcie, które usuniesz przez
**ERASE** albo **SHIFT** + **B3** (**MERGE**), zostaje usunięte. Gdzie
automatyczne cięcie wylądowałoby tuż obok ręcznego, wygrywa ręczne i nie
zostaje żaden okruch.
**ERASE** + **CHOP** usuwa też ręczne cięcia.

### Kawałki na padach

Naciśnij **B3** (**TO PADS**), żeby położyć kawałki na padach od razu, z
ostatnio dokonanym wyborem, od pierwszego pustego padu. Stage się otwiera, a
komunikat mówi, gdzie trafiły, ile ich jest i jak grają, na przykład **B01 · 12
POLY**; przy włączonym **CLIP** zamiast tego, jak grają, jest napisany klip:
**B01 · 12 → A2**. **UNDO** to cofa. Żeby najpierw wybrać, przytrzymaj **B3**:

1. Przytrzymaj **B3** (**TO PADS**). Karta pokazuje liczbę kawałków i pierwszy
   pusty pad, na który trafią, na przykład **from A05**. Zaczyna od twojego
   ostatniego wyboru.
2. Żeby zacząć w innym banku, naciśnij **PAD BANK** (**SHIFT** + **PAD BANK**
   dla poprzedniego banku). Karta pokazuje pierwszy pusty pad od pada 1 tego
   banku, na przykład **from C01**.
3. Obróć enkoder do **POLY**, **MONO**, **THRU** albo **KIT**:
   - **POLY**: kawałki grają jeden nad drugim.
   - **MONO**: jeden kawałek naraz. Kawałki dzielą grupę wyciszania.
   - **THRU**: jeden kawałek naraz, a każdy gra dalej do końca regionu, więc
     pad kawałka niesie pętlę stamtąd dalej.
   - **KIT**: jeden pad na każdy dźwięk. Kawałki, które brzmią tak samo
     (powiedzmy stopy z breaku), dzielą jeden pad, który dostaje najdłuższy z
     nich. Najpierw idą stopy, potem werble, hi-haty i reszta. Hi-haty dzielą
     grupę wyciszania. Kafelek pokazuje, ile jest dźwięków.
4. Wciśnij enkoder. Kawałki trafiają na puste pady od tego padu, a Stage się
   otwiera.

Pady zajęte są pomijane: kawałki je omijają. Gdy od banku w górę nie ma pustego
padu, karta pokazuje **FULL FROM C01** i zostaje otwarta.

**B1** (**BACK**) zamyka kartę. MONO, THRU i hi-haty KIT używają grupy
wyciszania przyciętego padu albo pierwszej wolnej. Kawałki położone na pady
zachowują strojenie, Warp, grupę wyciszania i inne ustawienia przyciętego padu.
Przy Warp na Seq i ustawionej liczbie miar każdy kawałek zachowuje tempo, jakie
te miary dają przyciętemu padowi, więc gra z tą samą prędkością.

Kafelek **CLIP** włącza albo wyłącza klip (wciśnij na nim enkoder). Gdy jest
włączony, TO PADS zapisuje też klip z nutą dla każdego kawałka tam, gdzie
wypada, więc **PLAY** oddaje ci pętlę, teraz na padach, które możesz zmieniać.
Przy KIT nuta każdego kawałka gra pad jego dźwięku. Klip trafia do klipu
ścieżki, jeśli jest pusty, a w przeciwnym razie do pierwszego pustego, który
zaczyna wtedy grać. Nuty podążają za tym, jak grają pady: przy Warp albo Follow
w tempie samej pętli, a inaczej tak, jak zostało nagrane. Undo cofa pady, klip i
to, który klip gra, w jednym kroku. Jeśli Seq Record jest włączone, TO PADS
najpierw je wyłącza, więc nagrywanie jest osobnym krokiem przed nim.

### Nagrywanie kawałków

Możesz nagrywać kawałki do klipu prosto z Chop, jak na fabrycznym MPC Sample.
Pady zestawu zostają, jakie są: żaden pad nie jest zabierany na kawałek.

1. Wybierz pad i naciśnij **CHOP**.
2. Naciśnij **SEQ RECORD**, potem **PLAY**.
3. Stukaj w pady kawałków. Każdy kawałek gra dźwiękiem własnym padu (strojenie,
   obwiednia, filtr, efekty) i jest nagrywany jako nuta tego padu. Nuta jest tak
   długa, jak długo trzymasz jej pad. **PAD BANK** dochodzi do kawałków 17–128.
4. Naciśnij **SEQ RECORD** jeszcze raz, żeby zatrzymać nagrywanie.

Gdy Seq Record jest wyłączone albo transport zatrzymany, pady tylko grają
kawałki, jak dawniej. Podczas nagrania Manual pady nadal tną i nic się nie
nagrywa.

Nagrana nuta kawałka gra swój kawałek tak, jak chop wygląda teraz. Gdy
przesuniesz cięcie przez **K1**, **K2** albo enkoder, nuty na tym kawałku idą za
nim. Na Step Edit i Roll nuta pokazuje swój pad i kawałek, na przykład
**A05 · 5**. Nuta kawałka na kawałku, którego chop już nie ma, milczy.

Zmiana rodzaju albo ilości chopu, **SPLIT**, **MERGE**, **ERASE** + pad i
**ERASE** + **CHOP** zmieniają, którą część sampla gra numer kawałka. Gdy
nagrane nuty kawałków używają kawałków, które by się zmieniły, Perfect'OS mówi,
ile zmieniło dźwięk (`3 slice hits changed`), raz na wizytę w Chop. Undo
(**SHIFT** + **−**) cofa zmianę.

Eksport do MPC 3 kładzie każdy grany kawałek na wolnym padzie zestawu i
przenosi tam jego nuty, tak jak zrobiłoby TO PADS. Jeśli zestaw nie ma już
wolnego padu, nuty grają cały pad, a Perfect'OS mówi, ile ich jest.

### Kawałki w pliku WAV

Tak jak na MPC kawałki należą do sampla i są zapisane w jego pliku WAV.
Perfect'OS zapisuje tam też rodzaj chopu, jego ilość i twoje ręczne cięcia, więc
zostają po restarcie. Gdy zmieniasz kawałki, Perfect'OS zapisuje je z powrotem w
pliku WAV, więc MPC i inne projekty używające tego pliku widzą te same kawałki.
Kawałki zrobione na MPC wczytują się z plikiem, z projektu MPC albo z
przeglądarki sampli. Otwierają się jako chop Manual, z każdym cięciem jako
ręcznym cięciem. **CHOP** na dowolnym padzie pociętego sampla pokazuje jego
kawałki, z wybranym kawałkiem padu. Sampel, który nie jest plikiem WAV, trzyma
swoje kawałki tylko, gdy projekt jest otwarty.

Każdy kawałek ma własny początek i koniec, więc przerwy między kawałkami
zostają. **K1** albo **K2** przesuwa krawędź osobno przez przerwę, a tam, gdzie
dwa kawałki się stykają, przesuwa oba.

## Nagraj sampel

Naciśnij **SAMPLE RECORD** na zestawie, żeby otworzyć **Record**.

![Record](../../images/screens/record.png)

1. Użyj **K1**, żeby wybrać źródło, **K2** długość (Free, Seq, 1–16 taktów albo
   od 24 do 128 taktów) i **K3** próg.
2. Stuknij w pad albo wciśnij enkoder, żeby nagrywać na pierwszy pusty pad.
   Nagrywanie zaczyna się na progu albo gdy klip wraca na początek, jeśli długość
   to Seq. Żeby zacząć od razu, wciśnij enkoder jeszcze raz.
3. Stukaj w inne pady podczas nagrania, żeby ciąć je w tych miejscach.
4. Żeby zatrzymać, stuknij w pad jeszcze raz, naciśnij **STOP** albo wciśnij
   enkoder. Żeby zatrzymać i otworzyć **TRIM**, naciśnij **SAMPLE RECORD**.

Nagrania są zapisywane w `PerfectOS/Samples/Recorded`. Z kartą nagranie może
trwać do 6 godzin; bez niej 60 sekund. Przy długości Free nagranie kończy się
też samo po cichym odcinku.

Na Record **B1** (**MONITOR**) ustawia odsłuch, **B2** (**FX**) otwiera efekty
wejścia, a **B3** (**PRINT**) otwiera kartę PRINT, żeby
[zamrozić ścieżkę](tracks.md#zamrażanie-ścieżki).

Record to także strona wejścia. **SHIFT** + **SAMPLE** (Input Config, jak na
obudowie) ją otwiera; **SHIFT** + **SAMPLE** jeszcze raz wraca. Przed nagraniem i
na chwilę, gdy obracasz **K1**, strona pokazuje wejścia jako gniazda: używane
źródło świeci, ze swoimi stronami (MONO, L + R, L, R) i linią do miernika. Po
nagraniu pokazuje nagranie. **K1** źródło: Mic, Rear (L, R albo oba), USB (L, R
albo oba), Resample albo dowolna ścieżka z dźwiękiem. **K2** długość, **K3**
próg, **SHIFT** + **K3** wzmocnienie. Gdy źródłem jest ścieżka, **SHIFT** +
**K1** nagrywa ją **Post FX** (z jej łańcuchem efektów) albo **Pre FX**. Na
ścieżce, która nie jest zestawem, pady grają ścieżką.

Gdy Record czeka, pad, na który nagrywa wciśnięcie enkodera, pulsuje. Przy
przytrzymanym **SHIFT** pulsuje pad, na który trafia Audio Recall. Nagranie na
pad, który miał dźwięk, daje mu ustawienia domyślne; komunikat mówi **pad
reset**, a **UNDO** je przywraca.

- **B1** (**MONITOR**): Off, Auto albo On. Słyszysz wejście tak głośno, jak
  nagranie zagra z powrotem. Wybranie Mic, gdy gra głośnik, ustawia Monitor na
  Off; wybranie innego źródła przywraca to, co było. Przy podłączonych
  słuchawkach albo wyjściu liniowym Monitor zostaje, jak jest. Gdy mikrofon jest
  odsłuchiwany, głośnik cichnie.
- **B2** (**FX**): otwórz efekty wejścia, do sześciu efektów i wtyczek. Dioda
  świeci, gdy jakieś są. Tam wraca **B1** (**RECORD**), **B2** to **MONITOR**, a
  **B3** (**REC WET**) nagrywa z efektami. Zobacz
  [Granie na gitarze przez efekty](mixer-and-effects.md#gra-na-gitarze-przez-efekty).
- **SHIFT** + **B2** (**KNOB FX**): uruchom Knob FX na wejściu. Włącza Knob FX,
  jeśli jest wyłączony. Przy przytrzymanym **SHIFT** dioda świeci, gdy Knob FX
  jest słyszany na wejściu. Słyszysz go, gdy wejście jest odsłuchiwane, i jest
  nagrywany.

Mikrofonu i tylnych wejść nie można używać w tym samym czasie. Gdy ścieżka MIDI
używa tylnych wejść albo pętla Looper czeka na nagranie z nich, nagrywa je albo
nagrywa na nie overdub, źródło Mic pokazuje **IN USE**, milczy i nie nagrywa. Gdy
jedna używa mikrofonu, a żadna tylnych wejść, Rear pokazuje **IN USE** tak samo.
Pętla pusta, grająca albo zatrzymana nie trzyma swojego wejścia.

![Record przed nagraniem: wejścia](../../images/screens/inputconfig.png)

Żeby samplować ścieżkę Perfect'OS, wybierz **Track** jako źródło. Podczas
nagrania pady grają tą ścieżką.

Na ścieżce z wtyczką, keygroup albo MIDI **SAMPLE RECORD** nagrywa zamiast
tego to, co grasz, jako nuty. Zobacz [Nagraj instrument lub głos jako
nuty](instrument-and-midi-tracks.md#nagraj-instrument-lub-głos-jako-nuty).

## Audio Recall i Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): wejście jest zawsze nagrywane
  do bufora. Audio Recall kładzie ostatnią frazę na następny pusty pad po
  ostatnio uderzonym (na Record pulsuje, gdy **SHIFT** jest trzymany). Bufor ma
  25 sekund; ustaw **Recall length** w Settings (**SAMPLING**) na 1, 2 albo 4
  minuty, żeby mieć więcej. Dłuższy bufor zajmuje więcej pamięci (4 minuty przy 48
  kHz: około 92 MB), a nowa długość zaczyna bufor pusty. Na ścieżce z
  wtyczką, keygroup albo MIDI fraza staje się nutami w klipie.
- Przy **Resample** jako źródle Input Config bufor nagrywa miks przed
  **MAIN VOLUME**: grające klipy, zmiany efektów i sampli w miarę ich robienia oraz
  wejście, które odsłuchujesz przez ścieżkę audio, pętlę albo wejście **AUDIO**
  ścieżki MIDI. Dźwięk komputera po USB-C jest w nim tylko przy **USB-C in**
  ustawionym na **Tracks** (Settings, **AUDIO**): **Direct** gra go prosto na
  gniazda.
- **Resample** (**SHIFT** + **Pad 11**, potem pad): nagrywa wybrany klip ze
  wszystkimi grającymi ścieżkami na naciśnięty pad. Pad, który miał dźwięk,
  dostaje ustawienia domyślne (**pad reset**; **UNDO** je przywraca). Na stronie
  Song nagrywa utwór. Na ścieżce z wtyczką albo MIDI **SHIFT** + **Pad 11**
  otwiera zamiast tego **AUTO SAMPLE** (zobacz
  [Auto sample wtyczki](instrument-and-midi-tracks.md#auto-sample-wtyczki)).
- **Trim Sample** (**SHIFT** + **Pad 13**): zapisz region padu jako nowy plik w
  `PerfectOS/Samples/Edits` i ustaw pad na cały.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): zapisz pad jako nowy sampel
  do każdego projektu. Wpisz nazwę i naciśnij **B3** (**SAVE**). Plik WAV trafia
  do `PerfectOS/Samples`, z numerem, gdy ta nazwa jest zajęta. Jego warstwy,
  tune, warp, obwiednie, filtr, Cloud i własne efekty są w pliku, jak po jednym
  uderzeniu z pełną siłą. Głośność, panorama i wysyłki nie. Sam pad się nie
  zmienia. Plik zapętlonego pada gra pętlę dwa razy: tam, gdzie go użyjesz,
  włącz **LOOP** jeszcze raz. Pad dłuższy niż 2 minuty zapisuje się bez
  ustawień.

## Stems

Stems rozdziela sampel padu na cztery nowe sample: jego perkusję, bas, muzykę
(wszystkie inne instrumenty) i wokal.

1. Wybierz pad i otwórz **TRIM**.
2. Naciśnij **SHIFT** + **B3** (**STEMS**). Karta STEMS pokazuje puste pady, na
   które trafią stemy, długość sampla i jak długo trwa zadanie. **STEMS** w
   Menu na Stage otwiera tę samą kartę.
3. **B2** (**BEST**) jest na początku włączone: stemy są rozdzielane do 16 kHz,
   w dwóch przejściach. Wyłącz je dla zadania około trzy razy szybszego, które
   rozdziela do 11 kHz w jednym przejściu; wysokie tony powyżej tego są
   rozdzielone tak jak pasmo pod nimi.
4. **K1** (**MAKE**) ustawia, co dostajesz. Karta zachowuje twój wybór:
   - **4 stems**: perkusja, bas, muzyka i wokal, po padzie na każdy.
   - **Vocals + instr.**: wokal na jednym padzie, a perkusja, bas i muzyka razem
     na następnym (instrumental).
   - **Vocals** albo **Instrumental**: tylko to, na jednym padzie.
   - **Drums + rest**: perkusja na jednym padzie, a wszystko inne razem na
     następnym.
5. Naciśnij **B3** (**SEPARATE**) albo **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS robi wokal i instrumental](../../images/screens/stemstwo.png)

Przy włączonym **BEST** 13-sekundowy sampel zajmuje około 40 sekund, a
60-sekundowy poniżej 2 minut; przy wyłączonym około 15 i 40 sekund. Możesz
opuścić kartę i grać dalej, gdy zadanie trwa. Żeby je zatrzymać, naciśnij
**B1** (**CANCEL**) na karcie.

Gdy zadanie się skończy, stemy są na następnych pustych padach po padzie sampla.
Każdy gra tak, jak gra pad sampla: ten sam początek, koniec, pętla, strojenie,
warp, obwiednia i filtr oraz te same kawałki w Chop. Zagrane razem, wszystkie
części oddają sampel. Jedno Undo usuwa wszystkie. Pliki są w
`PerfectOS/Samples/Stems`.

Stems potrzebuje sampla długiego na sekundę lub więcej i pustego padu na
ścieżce dla każdej części. Nie działa na samplowanym instrumencie. **BEST**
potrzebuje więcej pamięci: gdy długi sampel się nie mieści, komunikat mówi
**MEMORY FULL**, albo **BEST OFF FITS**, gdy mieści się przy wyłączonym
**BEST**.

## 16 Levels

Stuknij **16 LEVELS**, żeby rozłożyć ostatni pad (albo ostatnią nutę ścieżki z
wtyczką) na wszystkie 16 padów. Stuknij jeszcze raz, żeby wrócić. 16 Levels nie
ma własnej strony: strona w widoku zostaje.

Przytrzymaj **16 LEVELS**, żeby ustawić to z dowolnej strony. Kafelki pokazują
**LEVELS** (rodzaj) i jego dwa końce, **LOW** i **HIGH**.

![Przytrzymane 16 LEVELS: Velocity](../../images/screens/levels.png)

Obróć **K1**, gdy trzymasz **16 LEVELS**, albo naciśnij **SHIFT** + **16
LEVELS**, żeby wybrać rodzaj:

- **Velocity**: każdy pad gra głośniej, od pada 1 do pada 16.
- **Filter** (zestawy): każdy pad otwiera filtr bardziej.
- **Tune**: każdy pad gra o półton wyżej. Oryginalna wysokość jest na padzie 4.
- **Scale**: każdy pad gra następną nutę skali projektu. **K2** (**ROOT**)
  ustawia prymę, **K3** (**SCALE**) skalę.
- **Zones** (pad z instrumentem): każdy pad gra jeden klawisz, który ma dźwięk w
  instrumencie, najniższy na padzie 1, więc instrument perkusyjny ma każde
  uderzenie na padzie. Klawisze bez dźwięku są pomijane. Przy więcej niż 16
  klawiszach przytrzymaj **16 LEVELS** i naciśnij **−** / **+** dla
  następnych 16. Na instrumencie z jednym dźwiękiem na klawisz, takim jak
  zestaw perkusyjny, 16 Levels otwiera się w Zones, gdy wybrano Scale albo Tune.
- **Chords**: każdy pad gra akord z progresji akordów ścieżki, z jednym
  samplem padu na każdej nucie akordu. Przytrzymaj **16 LEVELS** i obróć
  enkoder, żeby wybrać progresję z karty: własne Perfect'OS w
  `PerfectOS/Progressions` oraz pliki `.progression` rozszerzeń MPC. **K2**
  (**KEY**) przesuwa progresję do innej tonacji, a **K3** (**VOICING**)
  ustawia, jak rozłożone są nuty. Zestaw gra pierwsze 16 akordów; pady bez
  akordu zostają ciemne. Na ścieżce instrumentu akordy są z banku w widoku, jak w
  układzie Prog na stronie Keys.

Gdy trzymasz **16 LEVELS**, **B1**–**B3** to jego przyciski. Zmieniają się z
rodzajem:

| Rodzaj | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Każdy rodzaj poza Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** i **CHORDS** wybierają ten rodzaj i włączają 16 Levels, jednym
  naciśnięciem.
- **FILE** wyświetla pliki progresji na karcie, po jednym folderze: najpierw jego
  foldery, potem pliki. Otwiera się na folderze pliku, który gra ścieżka. Obróć
  enkoder do folderu i wciśnij, albo naciśnij **B3** (**OPEN**), żeby zobaczyć,
  co w nim jest. **B1** (**BACK**) wychodzi o jeden folder wyżej; na górze
  zamyka listę i zostawia progresję, jak była. Obróć enkoder do pliku i wciśnij,
  albo naciśnij **B3** (**PICK**). Plik, który gra ścieżka, ma haczyk. Twoje
  własne progresje i ich foldery są na górze, z **Progressions** (folder
  `Progressions` karty) i **Expansions**. Możesz puścić **16 LEVELS**, gdy lista
  jest otwarta.
- **SET** robi twój własny akord. Stuknij w pad, na którym ma być akord. Potem
  **K1** (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 i tak dalej) i **K3**
  (**INVERSION**) go ustawiają; stuknij w pad, żeby go usłyszeć. **B3**
  (**DONE**) zapisuje progresję i czeka na następny pad. **B1** (**BACK**)
  przywraca akord, jaki był; naciśnięte jeszcze raz wychodzi z SET. Ścieżka bez
  progresji zaczyna nową, nazwaną Mine 1, Mine 2 i tak dalej, w
  `PerfectOS/Progressions`. Progresja z innego folderu jest tam zapisana jako
  kopia.

Przy włączonym Chords przytrzymanie **16 LEVELS** pokazuje akord każdego padu,
ułożony jak pady. Pierwszy znaczek nagłówka pokazuje **CHORDS** na każdej
stronie, gdy pady grają akordy.

Dla Velocity, Filter i Tune **K2** (**LOW**) ustawia wartość padu 1, a **K3**
(**HIGH**) padu 16. Przytrzymaj **16 LEVELS** i naciśnij **−** / **+**, żeby
zmienić oktawę w Scale, Tune i Chords. Puszczenie po przytrzymaniu nie włącza ani
nie wyłącza 16 Levels.

W Scale i Chords sampel, który trzyma jedną nutę, taki jak nuta basu, zaśpiewana
albo syntezatorowa, gra od tej nuty, więc pad 1 gra prymę tonacji. Akord
staccato gra od prymy swojego akordu. Perfect'OS znajduje nutę, gdy sampel jest
wczytany albo nagrany. Perkusja albo fraza gra tak, jakby była C, tak jak sample
projektów zapisanych starszymi wersjami.

Gdy 16 Levels jest włączone na padzie zestawu, klawiatura MIDI gra ten pad na
każdym klawiszu. Na samplu, który trzyma jedną nutę, każdy klawisz gra własną
nutę. Na innych samplach i na instrumencie C4 (klawisz 60) gra sampel tak, jak
gra go pad, z **TUNE** padu. W Zones instrument gra z prawdziwą wysokością.

![Przytrzymane 16 LEVELS: Scale](../../images/screens/levelsscale.png)

## Pętla, odwrócenie i Note On

Działają na ostatni pad z dowolnej strony:

- **LOOP**: pętla padu. Każde naciśnięcie przechodzi do następnej: **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP**: odwróć pad.
- **SHIFT** + **CHOP**: przełącz między Note On (gra, gdy trzymany) i One Shot.
- **SHIFT** + **Pad 15** (Warp): Time stretch albo Pitch dla zestawu.

**On** gra do **END** i wraca od punktu pętli.

**Ping-pong** gra do **END**, wstecz do punktu pętli i znowu w górę. Zawroty
nie potrzebują crossfade, więc **SHIFT** + **K3** na **PLAY** jest puste.

**Quantum** podtrzymuje koniec dźwięku. Atak i wybrzmiewanie grają tak, jak
nagrano, a potem ogon trwa na osiągniętym poziomie tak długo, jak gra pad: aż
puścisz w trybie Note On, a jako One Shot aż uderzysz pad ponownie. Użyj tego,
żeby zmienić nutę basu, akord albo talerz w przeciągły dźwięk.

- **END** na **TRIM** ustawia, gdzie ogon jest trzymany. Przesuń je wcześniej,
  żeby ogon był głośniejszy i jaśniejszy.
- Perfect'OS sam znajduje pętlę, i znowu, gdy przesuniesz **START** albo
  **END**. **TRIM** pokazuje trzymaną część jako pas. Plik sampla się nie
  zmienia.
- Dźwięk bez ogona do trzymania, na przykład krótkie uderzenie, pokazuje
  **No loop** i gra raz. Tak samo odwrócony pad i pad z włączonym **CLOUD**.
- Na padzie z warstwami trzymana jest tylko warstwa 1.

**TRIM** pokazuje pętlę pada na dole po lewej: kółko dla **On**, dwie strzałki
dla **Ping-pong**, **∞** dla **Quantum**. Projekt MPC 3 wyeksportowany z Song
ma jedno i drugie jako zwykłe pętle.

![TRIM: pętla Quantum trzyma ogon](../../images/screens/trimquantum.png)

---

Previous: [Ścieżki](tracks.md) · [Contents](../GUIDE.md) · Next: [Wtyczki](plug-ins.md)
