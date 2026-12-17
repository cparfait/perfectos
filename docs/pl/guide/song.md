# Utwór

Previous: [Sekwencjonowanie](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)

Naciśnij **SHIFT** + **Pad 12**, żeby otworzyć **Song**. Naciśnij go ponownie
na Song, żeby zamknąć. Własne przyciski Song zostają jego akcjami: **B1**
(**EXPORT**), **B2** (**MUTE**) i **B3** (**PLACE**, albo **DUPLICATE** na
klipie). Każda ścieżka ma tor. Każdy tor trzyma kopie klipów tej ścieżki,
ułożone na osi czasu. Na tej stronie ułożona kopia to klip, a własny klip
ścieżki, który ona gra (od A1 do H16, te z Clips), to jego klip źródłowy.
Nagłówek pokazuje takt i czas kursora oraz pętlę.

![Song](../../images/screens/song.png)

| Element | Działanie |
| --- | --- |
| Enkoder | Przesuwa kursor o takt. |
| Pady | Wybierają tor. Pusta ścieżka otwiera swoje [kafelki nowej ścieżki](tracks.md#nowa-ścieżka), potem wraca do Song. |
| **K1** | Zoom (4–64 takty). |
| **K2** / **K3** | Klip źródłowy i długość następnego klipu (1–128 taktów) albo tego pod kursorem. **K2** przechodzi po klipach źródłowych ścieżki, które mają nuty, i po następnym pustym (A1, A2 … H16). |
| **PAD BANK** | Pokazuje wszystkie 16 ścieżek naraz albo znowu tory wybranej ścieżki. Gdy pokazane są wszystkie ścieżki, kopiowanie, układanie i kasowanie zakresu pętli działa na każdej ścieżce. |
| **B3** | Układa przy kursorze klip z klipem źródłowym z **K2** i długością z **K3**. Kursor przesuwa się na koniec klipu, gdzie trafia następny. Na klipie: powiela go zaraz po sobie, z kursorem na kopii. |
| **B2** (**MUTE**) | Wycisza lub cofa wyciszenie klipu. Światło przycisku świeci, gdy klip jest wyciszony. |
| **SHIFT** + **B2** (**MOTION**) | Otwiera klip źródłowy na stronie Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Daje klipowi własną kopię jego klipu źródłowego. |
| **SHIFT** + **B1** (**JAMS**) | Jamy, które zagrałeś poza Song, do dołożenia po końcu utworu (zobacz [Jam capture](#jam-capture)). |
| Wciśnięcie enkodera | Otwiera nuty klipu: Roll, albo Step Edit na zestawie. Na pustym czasie układa klip, jak **B3**. Z częścią w ręku: układa ją przy kursorze. |
| Enkoder przytrzymany | Menu, z **COPY PART** (zobacz [Sekcje](#sekcje)) i, na klipie, **MOVE CLIP** (zobacz [Przenoszenie klipu](#przenoszenie-klipu)). |
| **CHOP** | Dzieli klip przy kursorze. |
| **ERASE** | Usuwa klip. Z zakresem pętli: wycina jego takty (zobacz [Sekcje](#sekcje)). |
| **SHIFT** + **ERASE** | Kopiuje klip, ułożony zaraz po sobie. Z zakresem pętli: kopiuje jego takty. |
| **NOTE REPEAT** | Powtarza klip do następnego markera. |
| **LOOP** | Naciśnij na pierwszym takcie, przesuń kursor, naciśnij na ostatnim takcie: to jest pętla. Na klipie naciśnij dwa razy bez ruszania kursora, żeby zapętlić takty klipu. Przy włączonej pętli naciśnięcie ją wyłącza. |
| **SHIFT** + wciśnięcie enkodera | Dodaje marker. Na markerze: nazywa go. |
| **−** / **+** | Skaczą między markerami (bez markerów: między krawędziami klipów). |
| **PLAY** | Odtwarza utwór od kursora. |
| **SHIFT** + **PLAY** | Po zatrzymaniu utworu: kontynuuje go od taktu, na którym stanął. Gdy utwór zagrał do końca: odtwarza go od taktu 1. |

Każda edycja klipu to jeden krok cofania. Gdy pętla gra, przy każdym obiegu
klip każdej ścieżki gra swój klip źródłowy od miejsca, w którym jest utwór,
więc pętla wewnątrz dłuższego klipu zostaje w czasie. Klip, który zmienisz
podczas grania, słychać od następnego taktu.

Klip, który kończy się w połowie swojego klipu źródłowego, na końcu ucisza
swoje dźwięki: sample one-shot i trzymane nuty nie grają dalej w następnym
takcie. Klip, który kończy się na końcu swojego klipu źródłowego, pozwala im
wybrzmieć. Wyciszony klip po nim je ucisza.

**Tor tempa**: **SHIFT** + **K1** (**BAR TEMPO**) ustawia tempo od taktu
kursora. Obróć poniżej 30 (**Off**), żeby usunąć ten punkt. **SHIFT** + **K2**
(**SHAPE**) robi ze zmiany **Step** na jej takcie albo **Ramp** od
poprzedniego punktu. Przed pierwszym punktem gra tempo projektu: naciśnięcie
sceny z własnym tempem je zmienia. Gdy są punkty, tor pokazuje się nad
ścieżkami z tempem przy kursorze.

![Tor tempa](../../images/screens/songtempo.png)

## Przenoszenie klipu

1. Ustaw kursor na klipie.
2. Przytrzymaj enkoder, żeby otworzyć Menu, i wybierz **MOVE CLIP**. Kursor
   idzie na pierwszy takt klipu, a nagłówek pokazuje **MOVE** i jego takty.
3. Obróć enkoder na nowy pierwszy takt. **−** i **+** skaczą między
   markerami. Klip pokazuje, gdzie wyląduje.
4. Wciśnij enkoder albo naciśnij **B3** (**PLACE**).

![Klip w ręku na Song](../../images/screens/songmove.png)

Klip przenosi się na własnej ścieżce i nic innego się nie przesuwa. Ląduje
tylko na wolnych taktach: nad innym klipem ma czerwony obrys, a ułożenie mówi
**Bars not free**. **B1** (**CANCEL**) albo **ERASE** zostawia klip tam, gdzie
był, tak samo pad innej ścieżki. Przeniesienie to jeden krok cofania.

## Wstawianie sceny

Włóż całą scenę do utworu, na każdą ścieżkę naraz. Wymaga to Settings >
**SEQ** > **Scenes** ustawionego na **On**.

1. Na [Scenes](sequencing.md#strona-scenes) naciśnij pad sceny.
2. Przytrzymaj enkoder, żeby otworzyć Menu, i wciśnij **INSERT INTO SONG**.
   Song otwiera się z kursorem na końcu utworu. Nagłówek pokazuje, co jest w
   ręku: **VERSE · 4 BARS**.
3. Obróć enkoder na takt, który chcesz, albo naciskaj **−** / **+**, żeby
   skakać między markerami. Żeby dodać na końcu, zostaw kursor tam, gdzie jest.
4. Wciśnij enkoder albo naciśnij **B3** (**PLACE**). To, co jest przy kursorze
   i po nim, przesuwa się dalej, żeby zrobić miejsce, na każdej ścieżce.
   Kursor idzie na koniec części: wciśnij ponownie, żeby ułożyć ją jeszcze
   raz.
5. Naciśnij **B1** (**CANCEL**) albo **ERASE**, żeby ją odłożyć. Opuszczenie
   Song też to robi.

![Scena w ręku na Song](../../images/screens/songinsert.png)

- Część jest tak długa jak najdłuższy klip sceny z nutami, w pełnych taktach.
  Krótsze klipy się powtarzają.
- Każda ścieżka dostaje klip, który gra klip trzymany dla niej przez scenę.
  Ścieżka wyłączona albo na pustym klipie nie dostaje żadnego. Ścieżka
  wyciszona w scenie dostaje wyciszony klip.
- Własne klipy sceny są klipami źródłowymi: edytuj jeden, a zmienią się oba.
  **SHIFT** + **B3** (**OWN CLIP**) daje klipowi własną kopię jego klipu
  źródłowego.
- Nazwa sceny albo **SCENE** i jej numer staje się markerem. Ułożona dwa razy
  z rzędu dostaje jeden marker.
- Własne tempo sceny trafia na tor tempa. To, co jest po niej, zachowuje
  swoje dotychczasowe tempo.
- Scena bez tempa gra dalej w tempie utworu. Ułożona tam, gdzie utwór nie ma
  jeszcze punktu tempa, zachowuje tempo, które słyszysz po naciśnięciu jej
  pada, jeśli inna scena ma własne tempo.
- Zakres pętli przesuwa się razem z taktami, na których jest.
- Każde ułożenie to jeden krok cofania. Gdy nie ma już miejsca (256 klipów
  albo 999 taktów), nic się nie zmienia, a ekran mówi **Song full**.

## Sekcje

**COPY PART** kopiuje część przy kursorze, od jej markera do następnego (albo
do końca utworu), na każdej ścieżce:

1. Ustaw kursor w części.
2. Przytrzymaj enkoder, żeby otworzyć Menu, i wciśnij **COPY PART**.
   Nagłówek pokazuje nazwę części i jej takty.
3. Przesuń kursor i wciśnij enkoder albo naciśnij **B3** (**PLACE**), jak
   przy scenie.

Markery i zmiany tempa części idą razem z nią. W utworze bez markerów cały
utwór to jedna część.

Zakres pętli oznacza każdą inną sekcję do skopiowania lub wycięcia.

1. Przesuń kursor na pierwszy takt sekcji i naciśnij **LOOP**. Przesuń kursor
   na jej ostatni takt i naciśnij **LOOP** ponownie. Nagłówek pokazuje
   **LOOP** z taktami.
2. Naciśnij **PAD BANK**, żeby działać na wszystkich ścieżkach (nagłówek
   pokazuje **ALL**), albo zostaw, żeby działać na wybranej ścieżce.
3. Naciśnij **SHIFT** + **ERASE**, żeby skopiować sekcję. Nagłówek pokazuje
   **COPY** i jej takty.
4. Przesuń kursor i wciśnij enkoder albo naciśnij **B3** (**PLACE**). To, co
   jest przy kursorze i po nim, przesuwa się dalej, żeby zrobić miejsce.
   Wciśnij ponownie, żeby ułożyć po niej następną kopię, na przykład żeby
   wydłużyć część. Naciśnij **B1** (**CANCEL**) albo **ERASE**, żeby
   przerwać.

Żeby wyciąć sekcję, ustaw zakres pętli i naciśnij **ERASE**. To, co jest po
niej, cofa się, żeby zamknąć lukę. Gdy pokazane są wszystkie ścieżki, markery
i punkty tempa też się przesuwają, a kopia przynosi własne. Każde ułożenie i
każde skasowanie to jeden krok cofania.

Odtwarzanie od taktu po zakresie pętli gra utwór do końca i zatrzymuje się.

## Nagrywanie do utworu

Gdy **SEQ RECORD** jest włączony, a utwór gra, każdy uruchomiony klip jest
układany w utworze.

1. Naciśnij **PLAY** na Song. Utwór gra od kursora.
2. Naciśnij **SEQ RECORD**.
3. Uruchamiaj klipy lub sceny: na Clips, na Scenes albo z przytrzymanym
   **SEQ**. Każde uruchomienie układa klip na torze tej ścieżki tam, gdzie
   startuje: na następnym takcie, albo przy Settings > **SEQ** > **Launch**
   na **Clip end**, gdy kończy się klip grający na ścieżce (dla sceny
   najdłuższy grający klip). Do tego czasu gra dotychczasowy klip. Ułożony
   klip rośnie o takt naraz, gdy gra jego klip źródłowy. Po 128 taktach nowy
   klip idzie dalej.
4. Naciśnij ponownie **SEQ RECORD** albo **STOP**. Każdy klip kończy się
   z grającym taktem.

Uderzenia Pad FX, które grasz podczas nagrywania, też są zapisywane w
utworze. Kończą się tam, gdzie kończy się utwór.

### Ścieżki audio

Na torze ścieżki audio **SEQ RECORD** nagrywa wejście ścieżki na tor. Wejście
to to, które ustawiono na **INPUT** w Stage (**B2**).

1. Naciśnij pad ścieżki, żeby wybrać jej tor. Przesuń kursor na takt, od
   którego zacząć.
2. Naciśnij **SEQ RECORD**, potem **PLAY**. Po odliczaniu nagranie startuje
   przy kursorze, w nowym klipie, którego źródłem jest pierwszy pusty klip
   ścieżki. Klip ma czerwoną ramkę i rośnie o takt naraz.
3. Naciśnij ponownie **SEQ RECORD** albo **STOP**. Klip kończy się z
   grającym taktem. Jego klip źródłowy jest tak samo długi.

- Naciśnij **SEQ RECORD**, gdy utwór gra: nagranie startuje na następnym
  takcie.
- Klipy pod nagraniem ustępują mu miejsca.
- Przy włączonej pętli nagranie kończy się, gdy pętla wraca. Nagranie ma co
  najwyżej 128 taktów.
- **SHIFT** + **−** (cofnij) zabiera klip i jego nagranie razem.

## Jam capture

Perfect'OS zapamiętuje każdy jam. Od **PLAY** do **STOP** poza Song notuje dla
każdego taktu klip grany przez każdą ścieżkę, wyciszone ścieżki, tempo i
sceny, które uruchamiasz. Nie musisz niczego uzbrajać. Każde przejście od
**PLAY** do **STOP** to osobny jam. Song pokazuje, ile ich jest, w prawym
dolnym rogu (**3 JAMS**), z czerwoną kropką, gdy jeden jest zapisywany.

1. Zagraj swoje klipy: uruchamiaj klipy i sceny, wyciszaj i cofaj
   wyciszenie ścieżek, zmieniaj tempo.
2. Naciśnij **STOP**.
3. Otwórz Song (**SHIFT** + **Pad 12**) i naciśnij **SHIFT** + **B1**
   (**JAMS**).
4. Obróć enkoder, żeby wybrać jam, i naciśnij **B3** (**TAKE**).

**JAMS** pokazuje wybrany jam dużo większy: uruchomione sceny, takty i klipy
każdej ścieżki. Pod nim każdy jam ma wiersz z małym obrazkiem i długością,
najnowszy pierwszy.

| Element | Działanie |
| --- | --- |
| Enkoder, **−** / **+** | Wybierają jam. |
| **K1** (**FROM**) / **K2** (**TO**) | Pierwszy i ostatni takt do wzięcia. Reszta jest przyciemniona. |
| **B2** (**PLAY**), **PLAY** | Odtwarza jam od **FROM** do **TO**, tak jak zagra go Song. Naciśnij ponownie albo **STOP**, żeby zatrzymać. |
| **B3** (**TAKE**), wciśnięcie enkodera | Dokłada takty po końcu utworu. |
| **ERASE** | Usuwa jam. |
| **B1** (**BACK**) | Wraca do Song. |

**TAKE** dokłada takty po końcu utworu, albo od taktu 1, gdy utwór jest
pusty, i wraca do Song:

- Każdy ciąg tego samego klipu źródłowego na ścieżce staje się jednym klipem.
  Ścieżka, która nic nie grała, albo pusty klip źródłowy nie dostaje tam
  klipu.
- Takty, w których ścieżka była wyciszona (albo inna ścieżka miała solo),
  stają się wyciszonymi klipami. **B2** (**MUTE**) przywraca jeden.
- Każda uruchomiona scena dostaje marker z jej nazwą albo **SCENE** i jej
  numerem.
- Zmiany tempa stają się krokami na torze tempa.

**TAKE** i **ERASE** to po jednym kroku cofania. Jam zostaje na liście po
wzięciu. Perfect'OS trzyma 8 najnowszych jamów i zapisuje je z projektem.
Przejście krótsze niż 2 takty nie jest zachowywane. Jam wypełnia Song do 999
taktów i 256 klipów; komunikat mówi, gdy coś pominięto.

## Eksport

Naciśnij **B1** (**EXPORT**):

- **B2** eksportuje. Najpierw obróć enkoder, żeby wybrać co: **MIXDOWN**
  (WAV 32-bitowy float, 24-bitowy lub 16-bitowy), **STEMS** (jeden WAV na
  ścieżkę i bus, jeden na podmiks, do którego grają ścieżki, każdy pad
  zestawu, który gra utwór, i miks), **MIDI FILE**, projekt **MPC 3** albo
  **LIVE SET** Abletona. Przycisk pokazuje wybór. Potem nazwij eksport
  (zobacz [Nazywanie](projects-and-files.md#nadawanie-nazw)). **MIDI FILE**, projekt
  **MPC 3** i **LIVE SET** działają też z pustym utworem: biorą klipy.
- **B3** (**CLIP**) zapisuje utwór w nowym klipie na każdej ścieżce, od
  początku do końca.
- **B1** (**CANCEL**) wraca do utworu.

![Eksport](../../images/screens/songexport.png)

Eksporty trafiają do `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` i
`PerfectOS/MIDI` na karcie. Plik `.mid` w przeglądarce wczytuje swoje nuty do
klipu wybranej ścieżki.

### Stemy padów zestawu

**STEMS** zapisuje też każdy pad zestawu, który gra utwór, jako osobny WAV, w
folderze dla każdego zestawu obok własnego WAV zestawu:
`03 Drums pads/A01 Kick.wav` to pad A01 ścieżki 3, nazwany od jego sampla.

- WAV pada to pad po jego własnych efektach, głośności i panoramie, z
  poziomem, panoramą i mute ścieżki zestawu, tak jak liczone są wysyłki padów.
  Efektów, filtra i paska miksera ścieżki zestawu na nim nie ma: gdy na
  zestawie żadnych nie ma, jego pady sumują się do WAV zestawu.
- Własny WAV zestawu zawiera wszystkie jego pady, jak dawniej. Używaj jednego
  albo drugiego, nie obu.
- Gdy w [MIDI FX](instrument-and-midi-tracks.md#midi-fx-na-zestawach) zestawu jest
  włączona wtyczka, pady, które gra tylko wtyczka, też dostają WAV. Perfect'OS
  przegląda wtedy każdy pad od A01 do F12, który ma dźwięk, więc zapis stemów
  może trwać dłużej.
- Pad, który w utworze milczy, nie dostaje WAV. Pady zamrożonego zestawu nie
  są rozdzielane.
- Gdy stemów jest więcej, niż jedno odtworzenie utworu może zapisać na
  karcie, **STEMS** odtwarza utwór ponownie dla reszty padów. Pigułka zadania
  w nagłówku mówi, które przejście trwa (**STEMS 2/3**). Każde odtworzenie ma
  te same uderzenia.

### Projekt MPC 3

**MPC 3** zapisuje `PerfectOS/MPC 3/<name>.xpj` i jego folder
`<name>_[ProjectData]` z samplami. Otwierają go MPC One, Live, Key, X i
oprogramowanie MPC 3.

- Każda ścieżka zestawu staje się ścieżką perkusyjną. Jej pady zachowują
  sample, warstwy, trim, pętlę, strojenie, poziom, panoramę, grupę mute,
  obwiednię, filtr i warp.
- Pad grający instrument (SFZ, program keygroup MPC, EXS, DecentSampler) oraz
  pad z samplem, który jego klipy grają na innych wysokościach, staje się
  własną ścieżką keygroup. Jego nuty idą razem z nim.
- Ścieżka keygroup staje się ścieżką keygroup MPC.
- Ścieżka audio staje się ścieżką audio MPC. Nagranie każdego klipu staje się
  regionem audio w każdej sekwencji, która je gra.
- Ścieżka z wtyczką staje się ścieżką audio z jej wydrukami. Eksport najpierw
  drukuje każdy klip z nutami, pomijając aktualne wydruki. Projekt potrzebuje
  pliku na swoje wydruki: najpierw go zapisz.
- Każda scena staje się sekwencją MPC. Każda ścieżka gra klip trzymany dla
  niej przez scenę, nic tam, gdzie scena trzyma ścieżkę wyłączoną, i klip 3 w
  sekwencji 3 tam, gdzie nie trzyma nic. Utwór staje się jedną sekwencją,
  **Song**, pod pierwszym wolnym numerem, i MPC 3 otwiera się na niej.
- Ścieżka MIDI staje się ścieżką MIDI MPC na swoim kanale, z bankiem i
  programem. Wybierz jej port wyjściowy na MPC.
- Ścieżka wysłana do podmiksu gra w MPC 3 do tego samego podmiksu. Każdy
  podmiks, do którego gra ścieżka, zachowuje poziom, panoramę, mute i solo.
- Efekty, wysyłki, paski miksera (trim, EQ, kompresor, szerokość), nazwa
  podmiksu, wyciszone busy, zmiany tempa utworu i sample, które nie są
  plikami WAV, są pomijane. Komunikat po eksporcie mówi, co pominięto
  (**MIXER LEFT OUT** dla miksera).

### Ableton Live Set

**LIVE SET** zapisuje `PerfectOS/Ableton/<name> Project/` z `<name>.als` w
środku i kopią każdego sampla w `Samples/Imported/`. Skopiuj cały folder na
komputer i otwórz `.als` w Ableton Live 12.1 lub nowszym.

- Każda scena staje się sceną w Session View, z nazwą i tempem. Klip ścieżki
  w niej to klip trzymany dla niej przez scenę, żaden tam, gdzie scena trzyma
  ścieżkę wyłączoną, i klip 3 w scenie 3 tam, gdzie nie trzyma nic.
- Utwór jest ułożony w Arrangement View. Jego markery stają się lokatorami,
  jego pętla pętlą Live, a zmiany tempa automatyzacją tempa.
- Nuty grają tak jak w Perfect'OS: swing, ratchety, prędkość klipu i własna
  długość każdego toru są wypisane.
- Każda ścieżka zestawu staje się Drum Rack z Simpler na każdym padzie. Pady
  zachowują sample, trim, poziom, panoramę, strojenie, obwiednię, one shot
  lub gate, pętlę, reverse, warp i warstwy velocity. Grupa mute staje się
  grupą choke.
- Pad, który jego klipy grają na innych wysokościach, staje się własną
  ścieżką z Simpler. Ścieżka keygroup staje się Simpler albo Sampler dla
  instrumentu z kilkoma strefami (Sampler wymaga Live Standard lub Suite).
- Ścieżka z wtyczką staje się ścieżką MIDI z jej nutami, bez instrumentu, plus
  obok ścieżka audio z jej wydrukami. Eksport najpierw drukuje każdy klip z
  nutami, jak dla MPC 3: najpierw zapisz projekt.
- Ścieżka MIDI staje się ścieżką MIDI. Każdy klip wysyła swój program.
- Nagrania ścieżki audio stają się klipami audio.
- Każda ścieżka zachowuje poziom, panoramę, mute, solo i wysyłki. Busy, do
  których ścieżki wysyłają, stają się ścieżkami zwrotnymi.
- Efekty, Motion, filtry padów, wysyłki padów, paski miksera, podmiksy i
  wyciszone busy są pomijane: ścieżka wysłana do podmiksu gra na master.
  Komunikat po eksporcie mówi **MIXER LEFT OUT**, gdy mikser miał którekolwiek
  z nich.

---

Previous: [Sekwencjonowanie](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)
