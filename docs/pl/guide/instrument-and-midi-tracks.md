# Ścieżki instrumentów i MIDI

Previous: [Wtyczki](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Ścieżki audio](audio-tracks.md)

## Stage na ścieżce z wtyczką

| Przycisk | Strony |
| --- | --- |
| **B1** | **PANEL** (wtyczka, która rysuje własny ekran), **PRESETS** (albo **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Przytrzymaj **SHIFT** na stronie pod **B1**, a dostaniesz przyciski samej
wtyczki:

| Przycisk | Z **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: wybór wtyczki |
| **B2** | **PRESETS**: cała lista presetów |
| **B3** | **TRANSPORT**: czy wtyczka słyszy Play i Stop |

**PRESETS**: presety wtyczki. Nazwa tego, który gra, jest duża, a presety przed
nim i po nim stoją w rogach. Obróć enkoder, żeby wczytać następny; wczyta się,
gdy przestaniesz kręcić. Wciśnij enkoder, żeby zobaczyć całą listę. Wtyczka bez
presetów pokazuje zamiast tego **PLUG-IN**: jej nazwę, format i to, ile każdego
bloku audio zajmuje.

**K1**–**K3** to te same trzy gałki na każdej wtyczce i działają na to, co
wtyczka gra:

- **K1** (**FILTER**): na lewo od środka filtr dolnoprzepustowy, na prawo
  górnoprzepustowy, pośrodku wyłączony.
- **K2** (**ECHO**): ile dźwięku idzie do echa z kropkowaną ósemką w tempie
  utworu.
- **K3** (**SPACE**): ile dźwięku idzie do pogłosu.

Powtórki echa i ogon pogłosu wybrzmiewają, gdy cofniesz ich gałkę. Gałki
zapisują się razem ze ścieżką i nagrywają się jako Motion. **ERASE** + gałka
ustawia ją z powrotem na wyłączone.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: własna strona wtyczki, jeśli ją rysuje (zobacz
[Własny ekran wtyczki](plug-ins.md#własny-ekran-wtyczki)). To pierwsza strona
pod **B1**; wtyczka bez niej zaczyna od **PRESETS**.

**EDIT**: wszystkie parametry wtyczki. Obracaj enkoder albo naciskaj **−** /
**+**, żeby po nich chodzić. Wybranie wtyczki otwiera tę stronę, albo
**PANEL**, gdy wtyczka jest już otwarta i rysuje własny ekran.

Głośność, panoramę i wysyłki ścieżki znajdziesz w
[mikserze](mixer-and-effects.md#mikser).

**ARP**: **K1** tryb (Up, Down, Up-down, Random, Order), **K2** tempo (od 1/4 do
1/64T), **K3** oktawy (1–4). **SHIFT** + **K1** długość nuty, **SHIFT** + **K2**
włącza lub wyłącza arpeggiator, **SHIFT** + **K3** podtrzymanie. Arpeggiator to
coś innego niż **NOTE REPEAT**: Note Repeat gra na każdym kroku wszystkie pady
trzymane razem. Światło przycisku strony świeci, gdy arpeggiator jest włączony.

![ARP](../../images/screens/stagearp.png)

**CHORD**: jeden pad gra akord ze skali. **K1** rodzaj (Triad, Dia 7, Sus2,
Sus4, Power, Dia 9), **K2** rozłożenie (Close, Open, Drop 2, Spread), **K3**
przewrót. **SHIFT** + **K1** włącza lub wyłącza akordy. **SHIFT** + **K3**
podtrzymanie. Światło przycisku strony świeci, gdy akordy są włączone.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** to ostatnia strona pod **B2** na ścieżce z wtyczką, keygroup albo
MIDI. Mieści łańcuch do czterech efektów, które zmieniają nuty ścieżki, zanim
dotrą do jej dźwięku albo do jej wyjścia MIDI. Nuty przechodzą przez efekty od
lewej do prawej, po **CHORD**, **ARP** i **NOTE REPEAT**. Przez łańcuch grają
klipy, pady i MIDI in. Zestaw też ma tę stronę, z kilkoma różnicami (zobacz
[MIDI FX na zestawach](#midi-fx-na-zestawach)).

Efekt to jeden z czterech wbudowanych poniżej albo wtyczka (zobacz
[Wtyczki MIDI FX](plug-ins.md#wtyczki-midi-fx)).

Światło przycisku strony świeci, gdy jakiś efekt w łańcuchu jest włączony.

1. Naciskaj **B2**, aż pokaże się **MIDI FX**.
2. Wciśnij enkoder na **+**.
3. Obróć enkoder do efektu i naciśnij **B3** (**ADD**) albo wciśnij enkoder.
   **Plug-ins** otwiera listę wtyczek MIDI FX. **B1** (**BACK**) zamyka listę.
4. Ustaw efekt gałkami **K1**–**K3**.

| Sterowanie | Działanie |
| --- | --- |
| **K1**–**K3** | Wartości efektu. **SHIFT**: jego drugi rząd. |
| **ERASE** + gałka | Wartość wraca do domyślnej |
| **−** / **+** | Efekt przed albo po i **+** |
| Wciśnięcie enkodera | Pełna strona efektu. Wciśnij jeszcze raz albo naciśnij **B2**, żeby ją zamknąć. |
| **SHIFT** + wciśnięcie enkodera | Karta efektu: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Wtyczka ma też **TRANSPORT**, a **PRESETS**, gdy je ma. |
| **MUTE** (krótko) | Efekt wyłączony albo włączony |
| **ERASE** (krótko) | Usuń efekt |
| **SHIFT** + **ERASE** | Skopiuj efekt, wstawiony zaraz po sobie |

| Efekt | K1 | K2 | K3 | Z **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms między nutami | **DIR**: Up, Down albo Alternate | **TILT**: zmiana siły uderzenia od pierwszej nuty do ostatniej, od −100 do 100 % | Brak |
| **ECHO** | **TIME**: od 1/32 do 1/1, z triolami i kropkowanymi | **REPEATS**: 1–8 | **DECAY**: siła uderzenia tracona przy każdej powtórce, 0–100 % | **K1** **PITCH**: od −12 do +12 półtonów przy każdej powtórce. **K2** **GATE**: najdłuższa powtórka, 10–100 % **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down albo Drop | **KEY**: Project albo od C do B | **SCALE**: Project albo skala | **K1** **MOVE**: od −14 do +14 stopni wzdłuż skali, po **MODE**. **K2** **HOME**: klawisz, który gra prymę w **Steps** |
| **RANDOM** | **VELOCITY**: największa zmiana w górę albo w dół, 0–100 % | **CHANCE**: jak często nuta gra, 0–100 % | **OCTAVE**: jak często nuta przeskakuje o oktawy, 0–100 % | **K1** **RANGE**: najdalszy skok, 1–3 oktawy w górę albo w dół |

**STRUM** gra nuty akordu jedna po drugiej, od najniższej do najwyższej.
Pierwsza nuta nie jest opóźniona. Nuta do 30 ms po pierwszej dołącza do akordu.
**DIR** ustawiony na **Alternate** zmienia kierunek przy każdym akordzie.
Pojedyncza nuta też liczy się jako akord, więc też zmienia kierunek.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** powtarza każdą nutę w tempie utworu. Każda powtórka jest tak długa jak
nuta, najwyżej do **GATE**. Obrazek pokazuje jego pełną stronę.

![Pełna strona ECHO](../../images/screens/stagemidifxechopage.png)

**SCALE** gra ścieżkę w innej tonacji i skali. **KEY** i **SCALE** ustawiają tę,
którą słyszysz. **Project** to tonacja i skala ustawione w [Keys](#keys).
Obrazek pokazuje, który klawisz gra którą nutę.

- **Steps**: każdy klawisz gra następną nutę skali, czarne też. Użyj go, gdy
  pady albo klawiatura grają wszystkie dwanaście dźwięków. Dwanaście klawiszy
  obejmuje więcej niż oktawę: przy skali o siedmiu nutach oktawa na klawiszach
  to oktawa i pięć nut skali. **HOME** to klawisz, który gra prymę. Klawisze
  daleko od **HOME** milczą, bo ich nuty wyszłyby poza zakres MIDI. W nowym
  **SCALE** pad 1 gra prymę. Gdy zmienisz oktawę ścieżki przyciskami **−** /
  **+** albo jej transpozycję, ustaw **HOME** albo **MOVE** jeszcze raz.
- **Convert**: dla padów i klipów, które już są w tonacji i skali projektu.
  Każda nuta staje się tym samym stopniem nowej tonacji i skali: melodia w C
  Major gra w C Minor. Czyta nuty w tonacji projektu, więc zostaw transpozycję
  ścieżki na 0. Dwa klawisze mogą zagrać tę samą nutę, gdy jedna nie należy do
  skali projektu albo gdy obie skale nie mają tyle samo nut.
- **Nearest**, **Up** i **Down** przesuwają tylko nuty spoza skali, na taką,
  która do niej należy. Dwa klawisze mogą wtedy zagrać tę samą nutę.
  **Nearest** przesuwa w dół, gdy dwie są tak samo blisko. **Drop** pomija
  nutę.

**MOVE** przesuwa wynik wzdłuż skali: +2 to tercja w górę w skali o siedmiu
nutach. Nowy **SCALE** zaczyna od **Steps**, jeśli skala projektu to Chromatic,
w przeciwnym razie od **Convert**. W układzie Drums **SCALE** nic nie robi i
sam nie zapala światła przycisku strony.

![SCALE w Steps](../../images/screens/stagemidifxscale.png)

![SCALE w Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** zmienia każdą nutę akordu osobno.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- MIDI FX nigdy nie zmieniają klipu. Gdy efekty są wyłączone albo usunięte,
  ścieżka gra nuty klipu bez zmian.
- **SEQ RECORD** zapisuje nuty przed MIDI FX, razem z nutami z **ARP** i
  **NOTE REPEAT**.
- Eksporty do pliku MIDI, Live Set i MPC zapisują nuty bez MIDI FX. Wydruki
  ścieżki z wtyczką w eksporcie Live Set albo MPC mają dźwięk z MIDI FX.
- Zamrożona ścieżka ma dźwięk z MIDI FX. Zmiana łańcucha najpierw pyta
  **Unfreeze track N?** (zobacz [Zamrażanie ścieżki](tracks.md#zamrażanie-ścieżki)).
- Na ścieżce z MIDI FX nuta zagrana ręcznie wychodzi przez MIDI do 3 ms
  później.
- Gdy efekt jest włączony, **STOP** kończy też nutę trzymaną ręcznie, a na
  zestawie pad Note On.

### MIDI FX na zestawach

Strona **MIDI FX** zestawu jest piąta pod **B2**, po **CLOUD**. W Basic jest
zaraz po **PLAY**. Jej efekty należą do całego zestawu, nie do jednego padu. Na
tej stronie **−** / **+** przechodzą między efektami i nie zmieniają banku.

![STRUM na zestawie, a po nim wtyczka](../../images/screens/stagekitmidifx.png)

- Pady od A01 do F12 przechodzą przez efekty. Pady od F13 do H16 grają obok
  nich, bez zmian.
- **STRUM** gra pady uderzone razem jeden po drugim, w kolejności padów:
  **DIR** na **Up** zaczyna od najniższego padu, **Down** od najwyższego, a
  **Alternate** zmienia kierunek za każdym razem.
- **ECHO** nie ma **PITCH**, **RANDOM** nie ma **OCTAVE** ani **RANGE**, a
  **SCALE** nie ma na liście. Na zestawie inna nuta to inny pad.
- Uderzenie zachowuje swoją wysokość, filtr i kawałek oraz dźwięk, jaki ma jego
  krok. Powtórki **ECHO** też je mają.
- Pad One Shot, który gra w pętli, zatrzymuje się przy następnym uderzeniu, więc
  każda powtórka **ECHO** wyłącza go albo włącza.
- Wtyczka gra pady od A01 do F12 nutami od 36 do 127: 36 to A01, 52 to B01. Jej
  własne nuty grają pady tak, jak są ustawione. Uderzenie, które przekaże dalej
  z tą samą nutą i w tym samym czasie, zachowuje wysokość, filtr, kawałek i
  dźwięk kroku; to, które opóźni, gra pad tak, jak jest ustawiony.
- Własne nuty wtyczki są w miksie utworu i w stemsach. Nie ma ich w eksportach
  do pliku MIDI, Live Set i MPC.
- Ścieżka, która staje się zestawem, traci swoje MIDI FX, na przykład ścieżka
  keygroup, na którą wczytasz zestaw MPC.

![RANDOM na zestawie](../../images/screens/stagekitmidifxrandom.png)

Ograniczenia, gdy MIDI FX zestawu są włączone:

- Gdy dwa pady jednej grupy wyciszania grają na tym samym kroku i jeden z nich
  jest za F12, słyszysz ten do F12.
- Gdy wtyczka w łańcuchu jest włączona i wysyła nuty, pad Note On trzyma jedną
  wysokość naraz. W **16 LEVELS** druga wysokość kończy pierwszą.
- Wtyczka, która nie kończy nuty, zostawia pad Note On grający. Naciśnij
  **STOP**, wycisz ścieżkę albo ominij wtyczkę, żeby to skończyć.
- Gdy włączona jest wtyczka z opóźnieniem, pady od F13 do H16 brzmią wcześniej
  niż reszta.

### FX

**FX**: łańcuch efektów ścieżki. **K1**–**K3** ustawiają efekt na ekranie;
przytrzymaj **SHIFT** dla jego drugiego rzędu. **−** / **+** przechodzą do
efektu przed nim i po nim oraz do **+**. Wciśnij enkoder na efekcie, żeby
edytować go na stronie łańcucha ścieżki (każdy rząd i własny ekran wtyczki);
**SAMPLE** wraca do Stage. Wciśnij go na **+**, żeby otworzyć wybór efektu: gdy
dodasz efekt albo naciśniesz **B1** (**BACK**), wracasz do Stage. Naciśnij
**MUTE** krótko, żeby wyłączyć efekt albo włączyć, a **ERASE**, żeby go
usunąć; **SHIFT** + **ERASE** go kopiuje. To przyciski FX miksera (zobacz
[FX](mixer-and-effects.md#fx)).

## Ścieżki keygroup

Ścieżka keygroup gra jeden instrument na swoich padach i klawiszach: SFZ,
program keygroup MPC, EXS, preset DecentSampler, preset SoundFont albo pojedynczy
sampel. Jej pady grają nuty, tak jak na ścieżce z wtyczką.

Żeby ją zrobić: wybierz pustą ścieżkę, obróć do **Keygroup** i wciśnij enkoder.
Wybierz instrument albo sampel w przeglądarce. **SAMPLE SELECT** na ścieżce
otwiera przeglądarkę jeszcze raz, żeby go zmienić. **B2** (**PREVIEW**) odtwarza
każdy sampel, program albo instrument, gdy na niego wejdziesz, tak jak na
zestawie. Fader ustawia głośność odsłuchu. Perfect'OS zapamiętuje oba po
restarcie.

| Przycisk | Strony |
| --- | --- |
| **B1** | **TRIM** (**ZONES** na instrumencie), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES na ścieżce keygroup](../../images/screens/keygroupzones.png)

**TUNE** przesuwa każdą nutę. **AMP ENV** i **FILT ENV** mają rząd **SHIFT**
jak pad zestawu: **SHIFT** + **K1** podtrzymanie, **SHIFT** + **K2** zanik od
początku albo od końca, **SHIFT** + **K3** wybrzmiewanie (w trybie Note On to
zanik).

Fader zaczyna od głośności dźwięku i może przyjąć pitch bend. Kółko wysokości
dźwięku i pedał sustain klawiatury MIDI też nim grają.

W eksporcie do MPC 3 ścieżka keygroup staje się ścieżką keygroup MPC, a ścieżki
keygroup projektu MPC 3 otwierają się jako ścieżki keygroup.

### Nuta pojedynczego sampla

Gdy sampel jest wczytany albo nagrany, Perfect'OS znajduje nutę, którą on
trzyma: nutę basu, zaśpiewaną, syntezatorową albo prymę akordu. Ścieżka
keygroup z tym jednym samplem gra go z jego własną wysokością na klawiszu tej
nuty, między G3 a F#4. Pady i klawiatura MIDI grają wtedy nuty, które noszą w
nazwie.

1. Zrób ścieżkę keygroup i wczytaj nutę basu zagraną w E.
2. Zagraj E4 na padach albo klawiaturze MIDI. Sampel gra tak, jak został
   nagrany.
3. Zagraj D4. Sampel gra o ton niżej.

- Perkusja, fraza, szum albo ślizgający się dźwięk nie ma nuty. Gra z własną
  wysokością na C4 (nuta 60).
- Instrument (SFZ, program, EXS, DecentSampler, SoundFont) zachowuje nuty
  ustawione w swoim pliku.
- Sample w projektach zapisanych starszymi wersjami grają na C4, jak dawniej.
- **TUNE** przesuwa sampel od tego miejsca.
- Eksport do MPC 3 gra sampel od tej samej nuty.

### Auto sample wtyczki

Auto sample gra ścieżkę z wtyczką klawisz po klawiszu i nagrywa każdą nutę.
Wynikiem jest program keygroup MPC na nowej ścieżce keygroup, który prawie nie
zajmuje procesora i otwiera się na MPC One, Live, Key, X, Force i MPC Beats.

1. Wybierz ścieżkę z wtyczką i ustaw dźwięk, który chcesz.
2. Naciśnij **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** jeszcze
   raz zamyka kartę.
3. Poczekaj na sprawdzenie (**CHECKING**, kilka sekund). Gra kilka nut i
   sprawdza, czym jest wtyczka. Gdy wtyczka jeszcze się otwiera, karta pokazuje
   **OPENING** i zaczyna sprawdzanie, gdy jest gotowa; **WAITING** oznacza, że
   trwa wydruk.
4. Ustaw kafelki. **B2** (albo enkoder) pokazuje następny rząd.
5. Naciśnij **B3 SAMPLE** (albo wciśnij enkoder). Żeby położyć każdą nutę na
   padzie zestawu, przytrzymaj **SHIFT**: **B3** pokazuje **TO PADS** (zobacz
   [Auto sample na pady](#auto-sample-na-pady)).

| Rząd | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: najniższa nuta | **HIGH**: najwyższa nuta | **STEP**: półtony między nutami, 1–24 |
| **NOTE** | **LAYERS**: warstwy siły uderzenia, Auto albo 1–8 | **HOLD**: jak długo trzymany jest każdy klawisz (do 20 s), albo Auto | **TAIL**: najdłuższe zmierzone wybrzmiewanie |
| **SOUND** | **TAP**: Pre FX albo Post FX | **LOOP**: Auto, On albo Off | **LEVEL**: jak zagrane, albo najgłośniejszy na −1 dB |

![Karta AUTO SAMPLE](../../images/screens/autosample.png)

Pod klawiszami karta pokazuje, ile sampli zrobi, klawisze, mniej więcej jak
długo trwa samplowanie (**TIME**, gdy sprawdzenie zagra już wtyczkę) i najwięcej,
ile zajmie na karcie (**CARD**).

Pady grają wtyczką, więc możesz najpierw wypróbować dźwięk; **−** / **+**
przesuwają ich oktawę. Podczas samplowania znaczki nad klawiszami zapalają się,
gdy każda nuta jest gotowa, a nagrywana nuta jest rysowana w trakcie grania:
najpierw trzymana część, potem wybrzmiewanie. **B1 CANCEL** zatrzymuje
samplowanie i kasuje to, co powstało.

Gdy skończy, program jest w **PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: plik ścieżki dla MPC 3. Przeglądarka Perfect'OS pokazuje ten.
- **<name>_[TrackData]**: sample, oraz **<name>.xpm**, program dla MPC w wersji
  2 i MPC Beats. Żeby użyć go tam, skopiuj cały folder **<name>** i wczytaj
  .xpm z wnętrza **<name>_[TrackData]**. Plik .xpm mieści 4 warstwy siły
  uderzenia na keygroup. Przy większej liczbie każda z jego 4 gra siły dwóch
  (8 warstw: warstwy 2, 4, 6 i 8). Plik .xty i ścieżka keygroup w Perfect'OS
  mają wszystkie.

Pierwsza pusta ścieżka staje się ścieżką keygroup z klipami ścieżki z wtyczką,
klipami Song, miksem i pitch bend. Przy **TAP** na Pre FX dostaje też efekty
ścieżki z wtyczką (bez efektów będących wtyczkami); przy Post FX efekty są w
samplach. Ścieżka z wtyczką zostaje taka, jaka była. **SHIFT** + **−** cofa
nową ścieżkę; pliki zostają na karcie.

Sprawdzenie ustawia to za ciebie; znaczek na karcie pokazuje rodzaj:

| Znalezione | Co robi Auto sample |
| --- | --- |
| **KEYS** | Sampluje co **STEP** klawiszy, tak jak ustawiono. |
| **MONO** | Program gra jedną nutę naraz i ślizga się jak wtyczka (**GLIDE** pokazuje czas). **Mono, legato**: klawisz wciśnięty, gdy inny jest trzymany, przenosi nutę dalej. **Mono, retrigger**: zaczyna nutę od nowa. |
| **SPLIT** | Wtyczka ma dwa dźwięki obok siebie na klawiaturze (bas pod leadem). Linia na klawiszach pokazuje, gdzie zaczyna się górny. Każda strona jest sprawdzana osobno i dostaje własne granie mono albo poly, podtrzymanie, pętle, wybrzmiewanie i reakcję na siłę uderzenia. |
| **DRUMS** | Sampluje każdy klawisz, który wydaje dźwięk, jeden sampel na klawisz. **STEP** nie jest używany. Każdy bęben gra w całości, choćby uderzenie było bardzo krótkie. |
| **VELOCITY** | Ile warstw siły uderzenia potrzebuje dźwięk: **Tone, 5 layers**, gdy jego barwa zmienia się z siłą uderzenia, **Accent at 101**, gdy skacze (od tego miejsca zaczyna się warstwa), **Level only**, gdy zmienia się tylko jego głośność (jedna warstwa: Velocity keygroup za nią podąża). **LAYERS** na Auto bierze tyle, do 8. |
| **TAKES ×3** | Każdy klawisz jest nagrywany trzy razy, a program gra je po kolei. |
| **LOOPS** | Dźwięk brzmi dalej, gdy klawisz jest trzymany, więc każda nuta gra w pętli i brzmi tak długo, jak trzymasz pad. Przy **LOOP** na Auto to wynika ze sprawdzenia; ustaw On albo Off, żeby wybrać samemu. |
| **HOLD Auto** | Stały dźwięk jest trzymany 2 s. Dźwięk, który porusza się podczas trzymania (wolne LFO, rozstrojone oscylatory), jest trzymany 8 s i dostaje długą pętlę, żeby jego ruch trwał dalej. Dźwięk, który zanika, jest trzymany, aż zaniknie. |

Na ścieżce keygroup z programu **MONO** klawisz wciśnięty, gdy inny jest
trzymany, robi to, co robiła wtyczka: przenosi nutę na nowy klawisz (legato)
albo zaczyna nutę od nowa (retrigger). Puść ten klawisz, gdy pierwszy jest
jeszcze trzymany, a nuta wraca do pierwszego. Krok **Slide** zawsze przenosi
nutę dalej, na każdej ścieżce keygroup. Poślizg zapisuje się w programie, więc
działa też na MPC. Eksporty do MPC 3 ustawiają **Mono Retrig** tak samo. MPC w
wersji 2 nie ma takiego ustawienia i zawsze zaczyna nutę od nowa.

- Każdy klawisz obejmuje nuty do połowy drogi do następnego samplowanego
  klawisza.
- **LOOP** znajduje pętlę w trzymanej części każdej nuty i przenika ją, więc
  brzmienia padowe i organy długo wybrzmiewają. Dźwięki, które poruszają się podczas trzymania,
  dostają pętlę długą na kilka sekund. Dźwięki, które podczas trzymania
  zanikają (szarpnięte struny, 303), nie są zapętlane przy Auto; ustaw **LOOP**
  na On, żeby je trzymać.
- Gdy puścisz klawisz, nuta zanika tak, jak zanikała wtyczka: Auto sample mierzy,
  jak szybko wtyczka opada i ile z niej dzwoni dalej (echa, pogłos), i ustawia
  wybrzmiewanie programu zgodnie z tym. Dźwięk, który dzwoni dalej, gra jako
  dwa keygroupy na tych samych klawiszach, jeden z krótkim wybrzmiewaniem, drugi
  z długim.
- **VEL**, w rzędzie nad kafelkami, pokazuje 16 uderzeń sprawdzenia jednego
  klawisza, od cichego do mocnego, każdy słupek tak wysoki jak jego barwa.
  Warstwy na przemian są pełne i blade; akcenty są bursztynowe. Każda warstwa
  jest nagrywana z najwyższą siłą uderzenia.
- **LEVEL** zaczyna od jak zagrane: ścieżka keygroup jest tak głośna jak
  ścieżka z wtyczką przy tych samych ustawieniach. Na −1 dB każdy sampel jest
  podniesiony o tyle samo (najgłośniejszy do −1 dB), więc warstwy siły
  uderzenia zachowują równowagę.
- Program podąża za siłą uderzenia tak daleko, jak robiła to wtyczka. Wtyczka,
  która gra każdą nutę z jednym poziomem, daje program, który robi to samo.
- Klawisz, na którym wtyczka nie wydaje dźwięku, jest pomijany.
- Sampel, który jest taki sam po obu stronach (syntezator mono), zapisuje się
  jako mono WAV. Zajmuje o połowę mniej miejsca na karcie i w pamięci i brzmi
  tak samo.

Pewnych rzeczy sample nie utrzymają, więc program ich nie ma:

- Tego, co kółko modulacji, aftertouch i inne kontrolery robią we wtyczce.
- Ruchu, który podąża za tempem (arpeggio, synchronizowane LFO albo delay).
  Jest nagrany w tempie, w jakim samplowano.
- Więcej niż jednego podziału. Jeden zostanie znaleziony; wtyczka z trzema
  dźwiękami obok siebie dostaje dwa.
- Na MPC strona mono podziału ucina swoją ostatnią nutę, ale się nie ślizga, a
  program gra jako mono albo poly w całości. W Perfect'OS każda strona gra tak,
  jak wtyczka, chyba że program ma więcej niż 4 warstwy siły uderzenia: wtedy
  ścieżka gra plik .xty, gdzie strona mono też się nie ślizga.

### Auto sample zewnętrznego instrumentu

Auto sample działa też na ścieżce MIDI. Perfect'OS gra instrument przez MIDI i
nagrywa jego dźwięk z wejścia. Dzieje się to w czasie rzeczywistym: każda nuta
gra przez swoje podtrzymanie i wybrzmiewanie.

1. Podłącz instrument: MIDI z MPC (gniazdo MIDI Out albo USB), a jego audio do
   tylnych wejść.
2. Wybierz ścieżkę MIDI i zagraj na padach, żeby sprawdzić, czy instrument
   odpowiada.
3. Naciśnij **SHIFT** + **Pad 11** (Resample).
4. W rzędzie **SOUND** ustaw **SOURCE** (**K1**) na wejście, do którego jest
   podłączony instrument: Rear, Rear L, Rear R, Mic albo USB. Zaczyna od Rear.
5. Zagraj w pad i patrz na miernik **IN**. Bursztynowy znaczy blisko
   przesterowania: ścisz instrument.
6. Ustaw pozostałe kafelki jak dla wtyczki i naciśnij **B3 SAMPLE**.

![Karta AUTO SAMPLE na ścieżce MIDI](../../images/screens/autosamplemidi.png)

Perfect'OS najpierw raz nasłuchuje wejścia, gdy nic nie gra, potem gra jedną
krótką nutę, żeby zmierzyć, jak długo instrument odpowiada. Potem idzie
sprawdzenie (**CHECKING**), a samplowanie zaczyna się zaraz po nim, bez
ponownego nasłuchiwania wejścia. Każdy sampel zaczyna się tam, gdzie zaczyna
się jego dźwięk.

- Nie graj na instrumencie, gdy samplowanie trwa. Naciśnięcie **PLAY** je
  zatrzymuje.
- **SOURCE** to własne wejście audio ścieżki (strona **AUDIO** w Edit; zobacz
  [Słuchaj instrumentu przez ścieżkę](#słuchaj-instrumentu-przez-ścieżkę)),
  więc słyszysz instrument przez ścieżkę. Źródło z Input Config nie jest
  używane i się nie zmienia; jego wzmocnienie obowiązuje.
- **No sound at the input** (**NO SOURCE**, gdy żadnego nie ustawiono):
  sprawdź kable, kanał MIDI i **SOURCE**.
- **The input is not quiet**: coś gra albo szumi na wejściu przed pierwszą nutą.
- **G#3 clips** (nazwany klawisz): instrument doszedł do pełnej skali na tym
  klawiszu, przez trzy próbki z rzędu albo więcej. Ścisz instrument i
  sampluj jeszcze raz. Szczyt, który dotyka pełnej skali przez jedną albo
  dwie próbki, zostaje.
- Gdy samplowanie się zatrzyma, powód zostaje na górze karty na bursztynowo, a
  klawisz, na którym się zatrzymało, na bursztynowo na klawiszach, dopóki nie
  naciśniesz **SAMPLE** jeszcze raz.
- Program trafia na pierwszą pustą ścieżkę jako ścieżka keygroup z klipami
  ścieżki MIDI, klipami Song i miksem. Ścieżka MIDI zostaje taka, jaka była.

### Auto sample na pady

Tak jak robi to auto sampler DFOS, Perfect'OS potrafi położyć każdą
samplowaną nutę na osobnym padzie nowego zestawu, zamiast robić keygroup. Działa
to na ścieżce z wtyczką i na ścieżce MIDI.

1. Otwórz kartę AUTO SAMPLE i ustaw ją jak wyżej.
2. Przytrzymaj **SHIFT**. **B3** pokazuje teraz **TO PADS**.
3. Naciśnij **SHIFT** + **B3** (albo **SHIFT** + wciśnięcie enkodera).

Samplowanie jest takie samo. Potem pierwsza pusta ścieżka staje się zestawem,
nazwanym od programu. Każda nuta trafia na osobny pad, najniższa na pad A01,
potem w górę. Gdy nuta ma kilka warstw siły uderzenia, używana jest jej
najgłośniejsza. Nagłówek mówi, ile padów wypełniono.

To pasuje do automatu perkusyjnego samplowanego dźwięk po dźwięku (jedna nuta
MIDI na dźwięk, **STEP** na 1) albo do syntezatorowych jednorazowych dźwięków.
Sample zostają w **PerfectOS/Samples/Keygroups/<name>/** razem z programem. Gdy
nie ma pustej ścieżki, pliki są zapisane, a zestaw nie powstaje.

## Keys

Przytrzymaj **SAMPLE** na ścieżce instrumentu, żeby zobaczyć **Keys**. 16 padów
wypełnia ekran. Każdy pad pokazuje swoją nutę i swój stopień w skali. Prymy są w
kolorze ścieżki. Gdy trzymasz **SAMPLE**, **K1** ustawia prymę, **K2** skalę, a
**K3** układ padów.

![Keys](../../images/screens/keys.png)

- **K1**: pryma. **K2**: skala. **K3**: układ (Scale, Chromatic, Chords,
  16 Levels, Drums albo Prog). Chromatic gra każdy półton od prymy, więc nie ma
  **K2**. Drums układa pady jak na zestawie, samym **K3**; zobacz
  [Wtyczki automatów perkusyjnych](plug-ins.md#wtyczki-automatów-perkusyjnych). Prog gra
  progresje akordów; zobacz [Progresje akordów](#progresje-akordów).
- **−** / **+**: oktawa.
- **SHIFT** + **K3**: transpozycja padów od −12 do +12 półtonów.
- Wciśnięcie enkodera: otwiera Edit.

Tonacja i skala należą do projektu. Układ należy do każdej ścieżki. Żeby grać
skalę na białych klawiszach klawiatury MIDI, zobacz
[Granie skali na białych klawiszach](midi-and-sync.md#granie-skali-na-białych-klawiszach).

## Progresje akordów

Najszybsza droga do akordów, na każdej ścieżce poza audio i poza ścieżką w
układzie Drums: przytrzymaj **16 LEVELS** i naciśnij **B2** (**CHORDS**). Pady
grają wtedy progresję akordów ścieżki. Przytrzymaj **16 LEVELS** jeszcze raz,
a dostaniesz **B2** (**FILE**), pliki progresji na karcie, i **B3** (**SET**),
żeby zrobić własne akordy. Zobacz [16 Levels](kits-and-sampling.md#16-levels).
**HERE** w menu enkodera na Stage też ma **CHORDS** i **CHORD FILE**.

Układ **Prog** gra progresję akordów: każdy pad gra jeden akord. Perfect'OS
czyta pliki progresji MPC 3 (`.progression`). Progresja ma do 48 akordów, po 16
w bankach padów od A do C.

![Układ Prog](../../images/screens/keysprog.png)

1. Przytrzymaj **SAMPLE** na ścieżce instrumentu, żeby zobaczyć **Keys**.
2. Obróć **K3** na **Prog**.
3. Obróć enkoder, żeby wybrać progresję. Jej nazwa pokazuje się na ekranie.
4. Graj na padach. Naciśnij **PAD BANK** dla banków B i C.

Akord oznaczony w pliku jako prymę jest w kolorze ścieżki. Pad bez akordu jest
ciemny.

| Sterowanie | Działanie |
| --- | --- |
| Enkoder | Wybór progresji |
| **K1** | Tonacja. Wszystkie akordy przechodzą do nowej tonacji. |
| **K2** | Rozłożenie: File (jak w pliku), Close, Open albo Spread |
| **K3** | Układ |
| **−** / **+** | Oktawa |
| **PAD BANK** | Banki A–C |

Perfect'OS szuka progresji w tych folderach na karcie SD i w ich podfolderach do
czterech poziomów w głąb (na przykład folder na każdy gatunek):

- `PerfectOS/Progressions` (twoje własne progresje)
- `Progressions`
- `PerfectOS/Samples/Expansions` (w folderach każdego rozszerzenia)

### Zrób własne akordy

1. Na **Keys** ustaw **K3** na Scale, Chromatic albo Chords.
2. Przytrzymaj pady akordu. **B2** pokazuje **STORE**.
3. Naciśnij **B2**. Układ zmienia się na **Prog**. Puste pady mają obrys.
4. Naciśnij pad dla akordu. Żeby anulować, naciśnij **B1** (**BACK**).

![Zapisz akord](../../images/screens/keysprogstore.png)

Perfect'OS zapisuje progresję w `PerfectOS/Progressions` na karcie SD. Nowa
progresja nazywa się Mine 1, Mine 2 i tak dalej. Gdy dodasz akord do progresji z
innego folderu, Perfect'OS zapisuje zmienioną kopię w `PerfectOS/Progressions` i
nie zmienia oryginalnego pliku.

Projekt zapamiętuje progresję każdej ścieżki, jej tonację i rozłożenie.

## Ścieżki MIDI

Ścieżka MIDI wysyła swoje pady, klipy i arpeggiator do zewnętrznego instrumentu
na własnym porcie i kanale.

Żeby ją zrobić: wybierz pustą ścieżkę, obróć do **MIDI** i wciśnij enkoder.
Obróć do **Out jack**, **USB-C** albo **All USB** i wciśnij jeszcze raz.

| Przycisk | Strony |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: otwiera strony Edit. |

**DEVICE**: **K1** port (gniazdo MIDI Out, USB-C, wszystkie urządzenia USB albo
urządzenie USB po nazwie), **K2** kanał. Obrazek pokazuje wychodzące nuty.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: bank MSB, bank LSB i numer programu. Perfect'OS wysyła je, gdy się
zmieniają i gdy ścieżka się wczytuje. **Off** nie wysyła żadnego. Obrazek
pokazuje 128 programów, po szesnaście w rzędzie, z zapaloną wysłaną; kafelki
podają numery.

**EDIT** (**B3**): każda strona ścieżki MIDI (zobacz
[Strony Edit na ścieżce MIDI](#strony-edit-na-ścieżce-midi)). Naciśnij
**SAMPLE**, żeby wrócić do Stage.

**CC**: trzy MIDI CC na **K1**–**K3**. **SHIFT** + gałka ustawia, co gałka
wysyła: numer CC, 14-bitowe CC, pitch bend, channel pressure albo NRPN. Ruchy
gałek nagrywają się jako Motion. Każdy kontroler pokazuje swoją nazwę General
MIDI nad słupkiem swojego poziomu; kafelki podają numery.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** sampluje instrument do programu keygroup; zobacz
[Auto sample zewnętrznego instrumentu](#auto-sample-zewnętrznego-instrumentu).
O tym, jak zaprojektowano ścieżki MIDI, przeczytasz w
[notatkach o projekcie ścieżek MIDI](../../MIDI_TRACKS.md).

### Strony Edit na ścieżce MIDI

Naciśnij **B3** (**EDIT**) na Stage. **B1** i **B3** przechodzą do strony przed
i po. **B2** (**MAP**) wyświetla wszystkie strony: obróć enkoder do jednej i
wciśnij, żeby ją otworzyć. Na stronie z dwoma rzędami kafelków obróć enkoder,
żeby zmienić rząd.

| Strona | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: od −50 do +50 ms. − wysyła nuty klipu o tyle wcześniej, dla instrumentu słyszanego z opóźnieniem (taki na komputerze: około −12 ms); + później. To, co grasz, wychodzi od razu (do 3 ms później z MIDI FX), później tylko przy opóźnieniu z + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Drugi rząd: własny program tego klipu, wysyłany, gdy klip się zaczyna |
| **SLOTS 1**–**8** | Trzy gałki na stronę, razem 24. Drugi rząd: co każda wysyła (CC, 14-bitowe CC, pitch bend, channel pressure albo NRPN). | | |
| **PADS** | **LAYOUT**, jak w Keys | **NOTE**: na Drums nuta ostatnio zagranego padu, z jej nazwą bębna General MIDI | |
| **EXPRESS** | **BEND** | **PRESSURE**: jak wychodzi nacisk padu (Poly, Channel albo Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: plik `.syx` w `PerfectOS/SysEx` na karcie | **ON LOAD**: wyślij go, gdy projekt się wczytuje | Wciśnij enkoder, żeby wysłać teraz |

Pierwsze trzy sloty to gałki strony **CC** na Stage.

### Słuchaj instrumentu przez ścieżkę

Strona **AUDIO** przywraca dźwięk instrumentu do Perfect'OS na ścieżce MIDI.
Gra on wtedy przez głośność, panoramę, efekty i wysyłki ścieżki, tak jak dźwięk
każdej innej ścieżki.

1. Podłącz audio instrumentu do tylnych wejść (albo do wejścia mikrofonu, albo
   USB).
2. Wybierz ścieżkę MIDI i naciśnij **B3** (**EDIT**) na Stage.
3. Naciśnij **B2** (**MAP**), obróć do **Audio** i wciśnij enkoder.
4. Obróć **K1** (**SOURCE**) na wejście, do którego jest podłączony instrument,
   tak jak **SOURCE** w Record i na ścieżce audio.
5. Graj na padach. Instrument gra przez ścieżkę.

| Sterowanie | Działanie |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic albo USB. |
| **K2** (**MONITOR**) | On: wejście gra przez ścieżkę. Off: ścieżka milczy. |
| **K3** (**LEVEL**) | Poziom wejścia na ścieżce. |

USB z komputera gra prosto na gniazda, dopóki **USB-C in** w Settings ma
wartość **Direct** (domyślną), z **LEVEL** ścieżki, głośnością i panoramą, ale
bez jej efektów, więc instrument na komputerze odpowiada padom szybciej.
**MONITOR** nadal go włącza i wyłącza, a wyciszenie ścieżki wycisza go
stopniowo. Ustaw **USB-C in** na **Tracks**, żeby słyszeć go przez efekty
ścieżki.

MPC bierze dźwięk z mikrofonu albo z tylnych wejść, nie z obu naraz, i tylne
wejścia mają pierwszeństwo. Gdy inna ścieżka MIDI albo pętla Looper używa
tylnych wejść, ścieżka ustawiona na **Mic** pokazuje **IN USE** i milczy. Dwie
ścieżki MIDI mogą brać Rear L i Rear R. Input Config i ścieżki audio podlegają
tej samej zasadzie.

## Nagraj instrument lub głos jako nuty

Na ścieżce z wtyczką, keygroup albo MIDI Record słucha tego, co grasz lub
śpiewasz, i zapisuje to jako nuty w klipie tej ścieżki.

1. Wybierz ścieżkę i naciśnij **SAMPLE RECORD**.
2. Wybierz wejście gałką **K1** (**SOURCE**), długość gałką **K2**
   (**REC LENGTH**), a poziom, który zaczyna nagranie, gałką **K3**
   (**THRESHOLD**), tak [jak na zestawie](kits-and-sampling.md#nagraj-sampel).
3. Naciśnij **SHIFT** + **B1** (**NOTES**) i ustaw, na czym grasz (niżej).
   **SHIFT** + **B1** jeszcze raz przywraca **SOURCE**.
4. Wciśnij enkoder i graj. Nagranie zaczyna się od progu; wciśnij jeszcze raz,
   żeby zacząć od razu.
5. Wciśnij enkoder albo naciśnij **STOP**, żeby skończyć. Przy ustawionym
   **REC LENGTH** kończy się samo.

![Nagranie na ścieżce z wtyczką](../../images/screens/record_notes_take.png)

Nuty trafiają do wybranego klipu, jeśli jest pusty, a jeśli nie, do następnego
pustego. Nie są kwantyzowane. Jedno **UNDO** je usuwa. Nagranie może trwać 60
sekund, a jego dźwięk nie jest zachowywany.

| **NOTES** | Wartości |
| --- | --- |
| **K1** (**SOUND**) | **Voice**, **Guitar**, **Bass**, **Piano** albo **Other** dla fletu, trąbki i reszty. |
| **K2** (**PLAY**) | **Mono**: po jednej nucie. **Poly**: akordy. Voice jest zawsze Mono. |
| **K3** (**BENDS**) | **Off**: podciągnięta struna to jedna nuta, o wysokości, od której się zaczyna. **Steps**: każdy półton, na którym podciągnięcie się zatrzyma, to osobna nuta. **Bend**: jedna nuta, a podciągnięcie trafia na tor pitch bend klipu. Piano jest zawsze Off. |
| **SHIFT** + **K3** (**RANGE**) | Jak daleko sięga **Bend**: 2, 3, 4 albo 12 półtonów. Ustaw tak jak zakres pitch bend w syntezatorze. W keygroup zawsze 2. |

Akordy są tylko szkicem. Spodziewaj się, że części nut zabraknie albo będą złe,
i popraw je na [Roll](sequencing.md#edytory-klipów). **Piano** i **Guitar**
trafiają najwięcej nut w akordach, a pojedyncze linie wychodzą dokładniej niż
akordy. W **Poly** **Bend** zapisuje podciągnięcie tylko wtedy, gdy brzmi jedna
nuta.

### Guitar i Piano trwają dłużej

Gdy **SOUND** to **Guitar** albo **Piano**, nuty znajduje sieć wytrenowana na
tym instrumencie. Działa na samym MPC i niczego nigdzie nie wysyła.

- Odczytanie nagrania trwa mniej więcej tyle, ile samo nagranie, a w dużym
  projekcie do dwóch razy dłużej. Górna linia pokazuje procenty. Pozostałe
  dźwięki potrzebują kilku sekund.
- Możesz wyjść z Record i pracować dalej. Nuty trafią do klipu, gdy będą
  gotowe.
- Wciśnij enkoder, żeby przerwać. Nagranie wtedy przepada.
- Jeśli komunikat mówi **basic**, jak w **A1 · 12 basic**, sieć nie ruszyła i
  nuty znaleziono tak jak dla pozostałych dźwięków. Projekt zostawia za mało
  wolnej pamięci (potrzeba około 600 MB) albo w `autorun/perfectos` na karcie
  brakuje folderu `notes`.

### Po nagraniu

Obrazek pokazuje nuty na tle dźwięku. Ciche nuty, które pominięto, to same
obrysy. Gałki zmieniają klip utworzony z nagrania:

- **K1** (**SENSITIVITY**): w górę, żeby dodać ciche nuty, w dół, żeby więcej
  pominąć. Jeśli komunikat mówi **Only faint notes**, w klipie jeszcze nic nie
  ma: podkręć.
- **K2** (**PLAY**) i **K3** (**BENDS**), jak wyżej.
- **SHIFT** + **B1** przechodzi do **SOUND**, a potem do **SOURCE**. Nowe
  **SOUND** albo **PLAY** odczytuje nagranie jeszcze raz.

Tak jest do następnego nagrania albo dopóki nie wyjdziesz z Record lub nie
wybierzesz innej ścieżki. Jeśli sam zmienisz klip, gałki przestają go ruszać.

### Fraza, którą już zagrałeś

**SHIFT** + **SAMPLE RECORD** (Audio Recall) zamienia ostatnią frazę z wejścia
w nuty, z tymi samymi ustawieniami. Sięga wstecz tak daleko, jak **Recall
length** w Settings, najwyżej 60 sekund.

### Graj na żywo ścieżką gitarą lub basem

Przy włączonym **LIVE** gitara albo bas na wejściu grają ścieżką tak, jak grasz.

1. Na Record naciśnij **SHIFT** + **B1** (**NOTES**) i ustaw **SOUND** na
   **Guitar** albo **Bass**. **LIVE** działa z tymi dwoma.
2. Naciśnij **SHIFT** + **B3** (**LIVE**) i graj po jednej nucie, bez akordów.
3. Jeśli ciche nuty nie grają, zmniejsz **THRESHOLD**. Jeśli szum gra nuty,
   zwiększ go.

Ekran pokazuje nutę, jak bardzo jest rozstrojona, i osiem ostatnich nut.

- Przy włączonym **SEQ RECORD** nuty trafiają do klipu, jak z padów.
- **SENSITIVITY**: wyżej to szybciej, ale więcej złych nut. Przy włączonym
  **LIVE** naciskaj **SHIFT** + **B1**, aż się pokaże.
- Niskie nuty znajduje się dłużej niż wysokie, więc bas reaguje później niż
  gitara.
- Podciągnięta struna gra najbliższe nuty. **PLAY** i **BENDS** nic tu nie
  robią.
- **SHIFT** + **B3** jeszcze raz to wyłącza. Tak samo wyjście z Record,
  rozpoczęcie nagrania albo wybranie innej ścieżki.

---

Previous: [Wtyczki](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Ścieżki audio](audio-tracks.md)
