# Sekwencjonowanie

Previous: [Ścieżki audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Utwór](song.md)

## Sceny

Klip to nuty i Motion jednej ścieżki. Scena to zestaw klipów, po jednym na
każdą ścieżkę. Do wersji 0.4.5 Perfect'OS nazywał klip patternem, a scenę
sekwencją.

Sceny są domyślnie wyłączone: każda ścieżka gra klip, na który ją postawisz, i
nic więcej go nie zmienia. Żeby używać scen, ustaw [Settings](settings.md) >
**SEQ** > **Scenes** na **On**. Przy wyłączonych **Scenes**:

- **SEQ** otwiera Clips. Nie ma strony Scenes, a **B1** zostaje na Clips.
- Klip, który uruchomisz, i wyciszenie, które ustawisz, nie są zapamiętywane w
  żadnej scenie. Nagłówek Clips nie pokazuje sceny, komórki nie pokazują **S1**,
  a lista ścieżek nie pokazuje ≠.
- **SHIFT** + pad przy trzymanym **SEQ** uruchamia klip, tak jak pad.
- Wyłączenie **Scenes** zostawia każdą ścieżkę tam, gdzie jest. To, co
  pamiętają sceny projektu, zostaje w pliku i wraca, gdy włączysz **Scenes**.

Podczas lekcji Perfect'OS ustawia **Scenes** na **On**, a **Launch** na **Next
bar** (zobacz [Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie)), więc
wszystko reaguje na następnym takcie. Gdy lekcja się kończy, oba ustawienia
wracają do tego, co miałeś (zobacz [Lekcje](basics.md#lekcje)).

Reszta tej części dotyczy włączonych **Scenes**.

Scena pamięta jeden klip dla każdej ścieżki albo pamięta, że ścieżka jest
wyłączona. Uruchomienie sceny stawia każdą ścieżkę na jej klipie, gdy kończy
się grająca scena, tak jak w fabrycznej aplikacji (zobacz
[Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie)).

- Scena, którą uruchomiłeś ostatnio, to scena w ręku. Gdy uruchamiasz klip na
  ścieżce (na Clips albo przy trzymanym **SEQ**), scena w ręku go zapamiętuje.
- Nowa scena niczego nie pamięta: jej uruchomienie nie zmienia żadnych klipów, a
  każda ścieżka gra dalej. Pierwszy klip, który w niej uruchomisz, zapamiętuje
  klipy wszystkich ścieżek tak, jak teraz grają.
- **SEQ** + **STOP** wyłącza wybraną ścieżkę w scenie w ręku. Zatrzymuje się
  tam, gdzie zaczęłoby się uruchomienie. Naciśnij **SEQ** + **STOP** jeszcze raz
  albo uruchom jeden z jej klipów, żeby ją włączyć z powrotem.
- Scena pamięta wyciszenia ścieżek. Wycisz ścieżkę (**MUTE** + pad), a scena w
  ręku zapamięta ją jako wyciszoną. Uruchomienie sceny wycisza i odcisza jej
  ścieżki tak, jak je pamięta, gdy jej klipy się zaczynają. Ścieżka, dla której
  scena niczego nie pamięta, zachowuje swoje wyciszenie.
- Klipy są wspólne. Gdy dwie sceny pamiętają ten sam klip, zmiana zmienia oba.
  Żeby zmienić jeden z nich, skopiuj klip (przytrzymaj pad i naciśnij inny) i
  uruchom kopię. Kopia sceny (**SHIFT** + **ERASE** na Scenes) dostaje kopie
  klipów.
- Akcje następcze, łańcuchy i utwór nie zmieniają tego, co pamięta scena.

### Kiedy zaczyna się uruchomienie

Podczas grania [Settings](settings.md) > **SEQ** > **Launch** ustawia, kiedy
zaczyna się uruchomienie:

- **Clip end** (domyślnie, jak w fabrycznej aplikacji): klip, który
  uruchamiasz, zaczyna się, gdy kończy się klip grający na jego ścieżce. Scena
  zaczyna się, gdy kończy się najdłuższy klip grający na dowolnej ścieżce.
  Wszystkie jej ścieżki zaczynają razem, z tempem i wyciszeniami sceny. Ścieżka
  wyłączona przez **SEQ** + **STOP** też tam się zatrzymuje.
- **Next bar**: uruchomienie zaczyna się na następnym takcie.

Uruchomienie zawsze zaczyna się na linii taktu. Gdy długość klipu nie jest
całkowitą liczbą taktów, uruchomienie zaczyna się na pierwszej linii taktu po
końcu klipu. Gdy uruchomienie czeka, jego komórka albo pad mrugają, pasek
miejsca jest bursztynowy, a komunikat ma zegar. Naciśnij inny pad, żeby zmienić
to, co będzie dalej. Gdy gra jest zatrzymana, uruchomienie zaczyna się od razu.

Łańcuchy, wynik VARY, nowe nagranie, capture, cofnięcie i klip otwarty w Song
zaczynają się na następnym takcie. Gdy utwór gra, Seq Record zapisuje
uruchomienie tam, gdzie się zaczyna (zobacz [Song](song.md)).

Naciśnij **SEQ**, żeby otworzyć strony scen. **B1**–**B3** to **SCENES**
(**CLIPS** przy Settings > SEQ > **Scenes** Off), **ROLL** i **MOTION**. **SEQ**
otwiera stronę ostatnio otwartą na wybranej ścieżce (Scenes, albo Clips przy
wyłączonych **Scenes**, dopóki nie otworzysz innej). Na jednej z tych stron
**SEQ** przechodzi do Scenes (Clips przy wyłączonych **Scenes**). **SHIFT** +
**SEQ** otwiera Step Edit (zobacz [Edytory klipów](#edytory-klipów)).

**Scenes** pokazuje 16 scen banku, ułożonych jak pady: pad 1 na dole po lewej,
pad 13 na górze po lewej. Naciśnij pad, żeby uruchomić jego scenę na następnym
takcie (od razu, gdy gra jest zatrzymana). Resztę strony opisuje
[Strona Scenes](#strona-scenes).

![Scenes](../../images/screens/scenes.png)

## Klipy

Naciśnij **B1** jeszcze raz na Scenes, żeby otworzyć **Clips**. Długa kropka
pod **B1** pokazuje, która z dwóch stron jest otwarta. Clips to strona dla
jednej ścieżki: użyj jej, żeby wybrać klip, który ścieżka gra w scenie w ręku.

**Clips** pokazuje 16 klipów wybranej ścieżki z widocznego banku, ułożonych jak
pady. Naciśnij pad, żeby uruchomić klip z tej komórki tylko na wybranej
ścieżce. Scena w ręku go zapamiętuje. Nagłówek pokazuje scenę w ręku
(**SCENE 2**), z jej nazwą, gdy ją ma. Gdy jest miejsce, nagłówek pokazuje też
bank (**BANK A**) i Rec Quantize: magnes z **ON** albo **OFF**. Ścieżka o innej
prędkości pokazuje swoją prędkość (**×2**) po prawej.

![Clips](../../images/screens/patterns.png)

Każda komórka pokazuje:

- Nazwę klipu: jego bank i pad, od **A1** do **H16**. Każda strona i komunikat
  nazywa klip w ten sposób. ▶, gdy gra. Zegar i mrugający pierścień, gdy czeka w
  kolejce (zobacz [Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie)).
- Odcień, gdy klip ma nuty.
- Strzałkę, gdy klip ma akcję następczą.
- Sceny, które pamiętają klip: **S1 S2**, albo **S1 +2**, gdy jest ich więcej.
  Zmiana klipu zmienia wszystkie.

Prawa strona wymienia osiem widocznych ścieżek: kierunek ścieżki (▶ do przodu,
◀ **REV**, kostka **RND**), klip, który każda gra, prędkość ścieżki, gdy nie
jest ×1, i pasek postępu (–, gdy nic nie gra). **OFF** oznacza ścieżkę
wyłączoną w jej scenie. Znak ≠ pokazuje ścieżkę, która nie jest na klipie,
który scena w ręku dla niej pamięta (przesunęła ją akcja następcza, łańcuch
albo Song). Wciśnij enkoder, żeby postawić każdą ścieżkę z powrotem. Pady
świecą jak komórki.

| Sterowanie | Działanie |
| --- | --- |
| Pad | Uruchom klip wybranej ścieżki (zobacz [Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie); od razu, gdy gra jest zatrzymana). |
| Przytrzymaj pad + pad | Skopiuj klip. Naciśnij **PAD BANK** między nimi, żeby skopiować do innego banku. |
| **ERASE** + pad | Wyczyść klip: jego nuty i Motion (jedno cofnięcie). |
| **ERASE** samo | Wyczyść klip wybranej ścieżki tak samo. |
| **SHIFT** + **ERASE** | Skopiuj klip: naciśnij klip, potem miejsce docelowe (na tej albo innej ścieżce). |
| **SHIFT** + pad | Zadania **SHIFT** wydrukowane na obudowie. |
| Enkoder | Wybierz poprzednią / następną ścieżkę. |
| **SHIFT** + enkoder | Przesuń głowicę o jeden krok siatki. Gdy gra jest zatrzymana, ustawia to, skąd **SHIFT** + **PLAY** kontynuuje. |
| Wciśnięcie enkodera | Uruchom scenę w ręku jeszcze raz: każda ścieżka wraca do klipu, który pamięta. |
| **PAD BANK** | Bank klipów A–H. Diody banku go pokazują. |
| **−** / **+** | Wybierz poprzednią / następną ścieżkę. |
| **K1** | Długość klipu: Free, od 1 do 16 taktów co jeden takt, potem 24, 32, 48, 64, 96 i 128 taktów. **Free** jest dla pustego klipu: pierwsze nagranie ustawia długość (zobacz [Dowolna długość](#dowolna-długość)). **SHIFT**: długość w szesnastkach, od 1 do 64 (do czterech taktów 4/4). Karta pokazuje długość niebędącą całkowitą liczbą taktów jako szesnastki: **7/16**. Nuty za krótszą długością są zachowane i grają znowu, gdy klip jest dłuższy. |
| **K2** | Siatka (Q): od 1/4 do 1/64, z triolami. **SHIFT**: metrum: projektu, albo przy tempie na każdy klip własne wybranego klipu (zobacz [Tempo](#tempo)). |
| **K3** | Swing klipu wybranej ścieżki (50–75 %, 50 % to prosto): każda nuta najbliższa co drugiemu krokowi siatki gra o tyle później. **K3** w Time Correct ustawia ten sam swing. Swing dla każdej ścieżki jest na [Tempo](#tempo). **SHIFT**: prędkość ścieżki, od ×1/64 do ×4 (zobacz [Prędkość ścieżki](tracks.md#prędkość-ścieżki)). Głośność metronomu jest na [Tempo](#tempo). |
| **SHIFT** + **LOOP** | Kierunek ścieżki: po kolei **FWD**, **REV** albo **RND** (zobacz [Kierunek ścieżki](tracks.md#kierunek-ścieżki)). |
| **SHIFT** + **B1** | **SCENE**: tempo i nazwa sceny w ręku. Nie przy wyłączonych **Scenes**. |
| **SHIFT** + **B2** | **FOLLOW**: akcja następcza wybranego klipu. |
| **SHIFT** + **B3** | **VARY**: karta wariacji. |

**SHIFT** + **B1** albo **B2** jeszcze raz wraca do kart klipu. **B1**
przechodzi do Scenes (przy wyłączonych **Scenes** **B1** zostaje na Clips).

**SHIFT** + **PLAY** kontynuuje od miejsca, w którym gra się zatrzymała: od
miejsca wybranej ścieżki w jej klipie, także na ścieżce o innej prędkości.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Obróć enkoder, żeby wybrać Thinner, Busier, Humanised, Reversed, Octave up
  albo Octave down. Octave up i Octave down nie są dostępne na zestawie.
  Tytuł karty nazywa klip, do którego trafi wynik (**Into A3**).
- **K1** ustawia ilość dla Thinner, Busier i Humanised. Jego kafelek zostaje
  widoczny pod kartą.
- Wciśnij enkoder albo naciśnij **B3** (**DO IT**), żeby zapisać wynik w
  następnym pustym klipie. Gra od następnego taktu. **B1** (**BACK**) zamyka
  kartę.

## Przytrzymaj SEQ

Przytrzymaj **SEQ** na dowolnej stronie. Pady stają się klipami wybranej
ścieżki, jak na Clips:

- Grający klip jest jasny, klip w kolejce mruga, klipy z nutami są przyciemnione.
- Naciśnij pad, żeby uruchomić ten klip na wybranej ścieżce (zobacz
  [Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie); od razu, gdy gra jest
  zatrzymana). Pozostałe ścieżki grają dalej. Pusty klip zaczyna się tak długi,
  jak ten, który gra. Scena w ręku go zapamiętuje.
- Każdy pad, który naciśniesz, uruchamia swój klip: gra ten naciśnięty ostatnio.
- Żeby zrobić **łańcuch** klipów (do ośmiu), przytrzymaj pierwszy pad i naciśnij
  pozostałe po kolei. Każdy gra raz, potem następny. Pad naciśnięty później
  uruchamia swój klip i kończy łańcuch.
- **SHIFT** + pad uruchamia tę **scenę** na każdej ścieżce, jak na Scenes. Gdy
  **SHIFT** jest przytrzymany, pady i karta pokazują sceny. Przytrzymaj pad
  pierwszej sceny i naciśnij inne, żeby zrobić łańcuch scen. Każda scena gra tak
  długo, jak klip wybranej ścieżki w niej, potem zaczyna się następna.
- Żeby skopiować klip, użyj **SHIFT** + **ERASE** (niżej) albo przytrzymaj pad i
  naciśnij inny na Clips bez trzymania **SEQ**.
- **ERASE** + pad czyści nuty i Motion klipu (jedno cofnięcie). **SHIFT** +
  **ERASE** kopiuje klip: naciśnij klip, potem miejsce docelowe.
- **−** / **+** uruchamiają poprzedni / następny klip.
- Żeby uruchamiać sceny przez **SEQ** + pad, a klipy przez **SEQ** + **SHIFT** +
  pad, ustaw **Seq + pad** na **Scenes** w [Settings](settings.md) > **SEQ**.
  Łańcuch klipów to wtedy **SEQ** + **SHIFT** + przytrzymany pad + pad.
- **STOP** wyłącza wybraną ścieżkę tam, gdzie zaczęłoby się uruchomienie (przy
  włączonych **Scenes** w scenie w ręku). Naciśnij go jeszcze raz, żeby
  włączyć ścieżkę z powrotem.
- **K1**–**K3** ustawiają długość, siatkę i swing klipu wybranej ścieżki.
  Enkoder ustawia tempo. Wciśnij go, żeby przełączać między pełnymi BPM a
  dziesiętnymi.
- **B1**–**B3** otwierają Scenes (Clips przy wyłączonych **Scenes**), Roll i
  Motion.
- **PAD BANK** przechodzi po bankach A–H (**SHIFT**: wstecz).
- **SEQ RECORD** zaczyna nowe nagranie w następnym pustym klipie ścieżki. Gdy
  gra, nagrywanie zaczyna się od razu, a nagranie od następnego taktu. Nuty
  zagrane przed tym taktem trafiają do ostatniego taktu nagrania.
- **SAMPLE RECORD** zamraża albo rozmraża klipy. Zobacz
  [Zamrażanie ścieżki](tracks.md#zamrażanie-ścieżki).

Po 0,3 sekundy karta pokazuje klipy wybranej ścieżki i tempo. Klip, który gra,
świeci, ten, który zagra następny, mruga, a przy łańcuchu mała liczba na padzie
pokazuje jego miejsce w łańcuchu. Przy przytrzymanym **SHIFT** karta pokazuje
sceny, a **OWN** pokazuje ścieżkę, która nie jest na klipie, który scena w ręku
dla niej pamięta. **NOW** **OFF** pokazuje ścieżkę wyłączoną w scenie w ręku.

![SEQ przytrzymany: karta](../../images/screens/seqchain.png)

## Nagrywanie

1. Wybierz ścieżkę i klip.
2. Naciśnij **SEQ RECORD**. Gdy gra jest zatrzymana, to uzbraja nagrywanie.
3. Naciśnij **PLAY**. Nagrywanie się zaczyna. Gdy gra, **SEQ RECORD** nagrywa
   od razu.
4. Naciśnij **SEQ RECORD** jeszcze raz, żeby zatrzymać nagrywanie. Odtwarzanie
   trwa dalej.

![Nagrywanie uzbrojone](../../images/screens/recarmed.png)

Nagrywanie dodaje do nut, które już są w klipie. Każde nagranie to jeden krok
cofania. Obróć gałkę podczas nagrywania, żeby nagrać ją jako Motion. Na Chop
nagrywają się też pady kawałków (zobacz
[Nagrywanie kawałków](kits-and-sampling.md#nagrywanie-kawałków)).

- **SHIFT** + **Pad 4**: odliczanie włączone albo wyłączone. Uderzenie w pad w
  ostatniej szesnastce odliczania nagrywa się na początku nagrania, tak długo,
  jak go trzymałeś.
- **SHIFT** + **TAP TEMPO**: metronom Off, On albo Rec (tylko podczas
  nagrywania).
- **SHIFT** + **Pad 10**: **Rec Quantize** włączone albo wyłączone, jak na
  fabrycznym MPC. Nuty lądują na Q klipu (**K2** na Clips). Gdy nagrywanie jest
  uzbrojone, nagłówek pokazuje to na czerwono: magnes i **Q 1/16** (Q klipu),
  albo **Q OFF**. Nagłówek Clips pokazuje też magnes z **ON** albo **OFF**, gdy
  jest miejsce. Wyciszenia i solo mają własne ustawienie, **Mute quantize**
  (zobacz [Wyciszanie i solo](basics.md#wyciszanie-i-solo)).
- Przytrzymaj **PLAY** podczas grania: Fill. Grają nuty z warunkiem FILL.
- **ERASE** + **SEQ RECORD** na zestawie: usuń wszystkie nuty wybranego padu
  (jedno cofnięcie).

### Dowolna długość

Nowy klip jest **Free**: nie ustawiasz jego długości przed nagraniem. Karta
**K1** pokazuje **Free**.

1. Wybierz pusty klip. **K1** pokazuje **Free**.
2. Naciśnij **SEQ RECORD** i graj. Klip rośnie o jeden takt naraz. Karta
   pokazuje **A1 FREE** i dotychczasowe takty.
3. Naciśnij **SEQ RECORD** jeszcze raz albo **STOP**. Klip kończy się na końcu
   grającego taktu i od tego miejsca zapętla się.

- Gdy naciśniesz w pierwszej ósemce taktu, klip kończy się na linii taktu, którą
  właśnie minąłeś. To, co zagrałeś po linii, przenosi się na początek.
- Gdy inne ścieżki grają klipy z nutami, nowy klip przyjmuje długość
  najdłuższego z nich, a **K1** pokazuje tę długość. Żeby zamiast tego nagrać
  go jako Free, obróć **K1** poniżej 1 taktu: kafelek pokazuje **Free**, a
  nagranie rośnie od grającego taktu. Klip zostaje Free, gdy uruchomisz go
  ponownie.
- Klip uruchomiony na Clips albo przy trzymanym **SEQ** przyjmuje długość
  grającego klipu, jak dawniej.
- Obróć **K1** na liczbę taktów albo użyj Half lub Double Seq, żeby ustawić
  długość samemu. Na pustym klipie obróć **K1** poniżej 1 taktu, żeby znów było
  Free.
- Nagranie bez niczego zostawia klip Free. Jedno cofnięcie usuwa nagranie i
  znów robi klip Free.
- Klip rośnie najwyżej do 128 taktów. Gdy utwór gra, nagrania nie rosną.

**Recall** (**SHIFT** + **SEQ RECORD**): Perfect'OS zawsze zachowuje nuty, które
grasz, nagrywasz czy nie. Recall wkłada ostatnią frazę do klipów: każda ścieżka,
która grała, trafia do klipu, który gra, gdy ten jest pusty, a w przeciwnym
razie do swojego następnego pustego klipu, i te klipy zaczynają grać. W nowym
projekcie jam ląduje w A1. To jeden krok cofania. W [Settings](settings.md)
(**SEQ**) **Capture bars** ustawia, ile taktów bierze Recall, a **Capture
quantize**, jak układa nuty.

Gdy utwór gra, **SEQ RECORD** zapisuje też klipy, które uruchamiasz, w utworze.
Zobacz [Nagrywanie do utworu](song.md#nagrywanie-do-utworu).

## Edytory klipów

**B2** (**ROLL**) i **B3** (**MOTION**) otwierają edytory klipów. Naciśnij
**SHIFT** + **SEQ** dla **Step Edit**, na dowolnej stronie.

Nagłówek Roll, Motion i Step Edit nazywa klip, który edytują (**B4**). Gdy
ścieżka gra inny klip (uruchomienie czeka na koniec klipu), jest bursztynowy, a
obok niego ▶ i klip, który słyszysz: **B4** **▶A1**. Na ścieżce wyłączonej
znaczek nie ma części ▶ i jest narysowany jako obrys. Kafelki, które należą do
jednego klipu, też go nazywają: **B4 LENGTH**, **B4 Q**.

Klawiatura MIDI grająca ścieżką zapisuje nuty na Roll i Step Edit tak jak pady:
na Roll przy uzbrojonym **SEQ RECORD**, na Step Edit zawsze.

**Roll**

Roll to piano roll. Na zestawie każdy rząd to pad.

![Roll](../../images/screens/roll.png)

- Obracaj enkoder, żeby przechodzić po nutach kroku od niskiej do wysokiej, a
  potem do następnego kroku. **−** / **+** przechodzą po akordzie w kroku, potem
  przesuwają wysokość kursora o półton.
- Nuta pod kursorem jest biała i nazwana w nagłówku. Linijka
  pokazuje miejsce kursora w kolorze ścieżki: takt, miara i krok (**3.4.2**).
- Żeby pisać nuty padami, zatrzymaj grę i naciśnij **SEQ RECORD** (jego światło
  miga). Pad zapisuje wtedy nutę przy kursorze, długą na jeden krok. Naciśnij
  **SEQ RECORD** jeszcze raz, gdy skończysz. **PLAY**, gdy miga, zaczyna
  nagrywanie.
- Przy wyłączonym **SEQ RECORD**, w zatrzymaniu albo podczas grania, pad tylko
  gra swój dźwięk i przesuwa kursor na swój rząd. Na nucie, która zaczyna się
  przy kursorze, wybiera tę nutę.
- **PAD BANK** przesuwa pady o oktawę w górę (**SHIFT**: w dół).
- **K1** długość, **K2** siła uderzenia, **K3** szansa nuty pod kursorem.
  **SHIFT** + **K1**: przesuń nutę wcześniej albo później.
- Przytrzymaj pad na nucie pod kursorem i obróć **K1**–**K3**, żeby zablokować
  na niej tory Motion. Przytrzymaj też **ERASE** i obróć gałkę, żeby wyczyścić
  blokadę tej gałki. Nuta zostaje.
- **ERASE** naciśnięte samo usuwa nutę pod kursorem. **ERASE** + pad usuwa
  każdą nutę klawisza tego padu (jedno cofnięcie).
- Wciśnij enkoder, żeby zobaczyć kartę nuty: akcent, slide, tie i usuń jako
  kafelki. Światło po słowie kafelka świeci, gdy nuta to ma. Obróć enkoder, żeby
  wybrać jeden, i go wciśnij. **B1** ją zamyka.
- Naciśnij **B2** (**ROLL**) jeszcze raz dla kafelków **TRIG** nuty: **K1**
  ratchet, **K2** ramp, **K3** warunek trig, jak na Step Edit. Przycisk pokazuje
  wtedy **TRIG**. Naciśnij go jeszcze raz, żeby wrócić. **HERE** w Menu ma ten
  sam przełącznik: **TRIG CARDS** i **NOTE CARDS**. Roll zachowuje kafelki,
  na których go zostawiłeś: gdy to kafelki **TRIG**, **B2** pokazuje **TRIG**
  także na Scenes, Clips, Motion, MOD i MACRO.
- Na zestawie z włączonym 16 Levels Roll pokazuje pad 16 Levels, po rzędzie na
  każdą wysokość. Rzędy są nazwane od własnej nuty sampla, gdy ją ma.

**Zaznaczone nuty**: przytrzymaj **SHIFT** i obracaj enkoder, żeby zaznaczać
nuty jedna po drugiej. Nagłówek pokazuje ile (**4 SEL**). Żeby zaznaczyć każdą
nutę padu, przytrzymaj pad, potem naciśnij **SHIFT**: wszystkie jego nuty w
klipie zostają zaznaczone, dodane do już zaznaczonych. Przytrzymaj więcej
padów, żeby zaznaczyć też ich nuty. To samo jeszcze raz je odznacza. Przy
uzbrojonym **SEQ RECORD** pad naciśnięty na pustym miejscu nie zapisuje nuty,
gdy **SHIFT** następuje, gdy jest trzymany. Na pociętym padzie, którego nuta pod
kursorem gra kawałek, pierwszy **SHIFT** zaznacza nuty tego kawałka, drugi
wszystkie nuty padu, trzeci żadnej. Puść **SHIFT**, a sterowanie działa na
wszystkie zaznaczone nuty:

![Zaznaczone nuty na Roll](../../images/screens/rollmarks.png)

- Enkoder przesuwa je o krok. **SHIFT** + enkoder przesuwa je o rząd.
- **−** / **+** przesuwają je o oktawę.
- **K1** i **K3** ustawiają ich długość i szansę.
- **SHIFT** + **K1** (**NUDGE**) przesuwa je wszystkie wcześniej albo później o
  tę samą liczbę tyknięć, poza siatką. Kafelek pokazuje, jak daleko nuta pod
  kursorem leży od swojej linii siatki (albo pierwsza zaznaczona nuta). Gdy nuta
  wyszłaby poza klip albo wylądowała na innej nucie swojego rzędu, nic się nie
  przesuwa.
- **K2** przesuwa razem ich siły uderzenia: 60, 85 i 100 podkręcone o 10
  stają się 70, 95 i 110. Kafelek pokazuje najniższą i najwyższą (**60-100**).
  Zatrzymuje się, gdy najwyższa dojdzie do 127 albo najniższa do 1.
- **SHIFT** + **K2** (**VEL RAMP**) robi rampę ich siły uderzenia od pierwszej
  do ostatniej. Przy 0 wszystkie przyjmują siłę pierwszej nuty, więc **K2**
  ustawia je wtedy wszystkie na jedną wartość.
- **ERASE** + enkoder ciągnie je ku siatce, o ćwierć drogi na każde kliknięcie.
- **ERASE** je usuwa. **MUTE** je wycisza (rysowane jako puste); naciśnij je
  jeszcze raz, żeby grały.
- **NOTE REPEAT** przestawia ich ratchet: 2, 3, 4, 6, 8, wyłączony.
- **SHIFT** + **ERASE** je kopiuje. Przesuń kursor i wciśnij enkoder, żeby je
  tam wkleić.
- Naciśnij **SHIFT** krótko, żeby wyczyścić zaznaczenia.

**SELECT**: żeby zaznaczyć nuty, które nie leżą obok siebie, naciśnij **SHIFT**
dwa razy szybko. Nagłówek pokazuje **SELECT**, a zaznaczenia, które miałeś,
zostają. Enkoder i **−** / **+** przesuwają kursor i zostawiają zaznaczone nuty
tam, gdzie są; wciśnij enkoder, żeby zaznaczyć nutę pod kursorem albo ją
odznaczyć. Naciśnij **SHIFT** raz, żeby wyjść z **SELECT**: zaznaczone nuty
przejmują wtedy sterowanie jak wyżej.

Wydrukowane przyciski działają na zaznaczone nuty, a jeśli ich nie ma, na nutę
pod kursorem. Działają też na Step Edit:

- **CHOP** dzieli każdą nutę na dwie.
- **SHIFT** + **CHOP** robi z nut legato: każda trwa do następnej.
- **SHIFT** + **LOOP** odwraca je (gdy żadna nie jest zaznaczona, nuty w
  widoku).
- **SHIFT** + **NOTE REPEAT** zapisuje arpeggio ścieżki nad każdym akordem jako
  nuty. Nie na padach zestawu.
- **LOOP** gra w kółko tylko takty w widoku (na Roll z zaznaczonymi nutami ich
  takty), także na ścieżce o innej prędkości. Zatrzymuje się, gdy naciśniesz
  **LOOP** jeszcze raz, wyjdziesz z edytora albo wybierzesz inną ścieżkę lub
  klip.

**Follow**: gdy **Follow** jest ustawione w [Settings](settings.md) (**SEQ**),
Step Edit i Roll podążają za głowicą, gdy klip gra:

- **Off**: widok zostaje tam, gdzie go zostawiłeś.
- **Page**: gdy głowica opuszcza takt w widoku, w widok wchodzi następny takt.
  Kursor zachowuje swoje miejsce w takcie.
- **Step**: kursor idzie na każdy krok, gdy gra.

Gdy podąża, enkoder nie przesuwa kursora. Zatrzymaj, żeby go przesunąć. Gdy
trzymasz krok albo nutę, albo karta jest otwarta, widok stoi w miejscu.

**Note preview**: gdy **Note preview** jest włączone w [Settings](settings.md)
(**SEQ**, na początku włączone), nuta, którą zapisujesz albo przesuwasz bez jej
grania, jest słyszana raz:

- Step Edit w trybie STEPS: krok ustawiony padem i trzymany krok po obróceniu
  enkodera (jego nowa wysokość, a na zestawie pad, na który się przesunął).
- Roll: zaznaczone nuty po przesunięciu ich w górę albo w dół (**SHIFT** +
  enkoder, **−** / **+** o oktawę) albo po wklejeniu (wciśnięcie enkodera).

Przesunięcie enkoderem słychać, gdy enkoder się zatrzyma. Pady i klawisze MIDI
słychać, gdy na nich grasz, przy włączonym ustawieniu i wyłączonym.

**Step Edit**

Naciśnij **SHIFT** + **SEQ**, żeby otworzyć **Step Edit**, edytor kroków.
Pokazuje takt kursora: nuty każdego kroku układają się według wysokości i rosną
wraz z siłą uderzenia. Uderzenia ratchet leżą obok siebie. Krok może pokazywać
kropkę akcentu, łuk tie, znak slide, kwadrat blokady, pierścień warunku i
tyknięcie głowicy. Krok kursora jest bursztynowy. Takty klipu to bloki na dole.
Panel poniżej pokazuje trzymane pady albo nuty kroku i następny krok. Nagłówek
pokazuje **STEP** i **BAR**.

![Step Edit](../../images/screens/stepedit.png)

Pady mają dwa tryby. **SHIFT** + **B1** (**PADS**) przełącza między nimi. Dioda
na **PADS** świeci w trybie **STEPS**. Każda ścieżka pamięta swój tryb: Step
Edit otwiera się w trybie, w którym go zostawiłeś na wybranej ścieżce.
Wczytanie projektu zaczyna każdą ścieżkę w trybie PLAY.

Tryb PLAY (wpisywanie kroków):

- Zagraj pad albo akord. Zapisuje się przy kursorze. Kursor idzie dalej, gdy
  puścisz pady.
- **B2** (**REST**) idzie dalej bez zapisu. **B3** (**BACKSPACE**) cofa się i
  usuwa ten krok.
- Enkoder przesuwa kursor przez wszystkie takty.
- **K1** długość, **K2** siła uderzenia (Played używa twojej siły), **K3**
  szansa tego, co zapisuje pad.
- Gdy pad coś zapisze, **K1**–**K3** ustawiają nutę tego padu w jego kroku, jej
  własną długość, siłę i szansę: pianino na 100 % i głos na 50 % mogą dzielić
  krok. Następny pad zaczyna znowu od wartości powyżej. Przesunięcie kursora
  enkoderem, **REST** albo **BACKSPACE** przywraca te wartości.
- **ERASE** + pad usuwa wszystkie zdarzenia tego padu (jedno cofnięcie).
  **ERASE** naciśnięte samo usuwa nutę przy kursorze.

Tryb STEPS:

![Tryb STEPS](../../images/screens/stepeditsteps.png)

- Pady to 16 kroków taktu kursora dla jednego dźwięku. Na zestawie albo
  ścieżce Drums to ostatni uderzony pad; przytrzymaj **SAMPLE** i naciśnij pad,
  żeby wybrać inny. Na syntezatorze to ostatnia nuta. Nagłówek pokazuje
  **STEPS** i nazwę dźwięku.
- Naciśnij pad, żeby ustawić krok albo go wyczyścić. Pady zapalają kroki taktu.
- **Przytrzymaj krok** i obróć **K1**–**K3**, żeby zablokować na nim tory Motion
  (blokada parametru). Obróć enkoder, żeby zmienić jego wysokość; na zestawie
  przenosi to nutę na następny pad.
- **Wyczyść blokadę**: przytrzymaj krok, potem przytrzymaj **ERASE** i obróć
  gałkę blokady. Nuty kroku i jego inne blokady zostają. **SHIFT** + **−**
  przywraca blokadę.
- **K1** długość, **K2** siła uderzenia, **K3** szansa kroku. Na zestawie
  **SHIFT** + **K1** (**LANE**) ustawia długość toru padu. Zobacz
  [Tory o własnej długości](#tory-o-własnej-długości).
- **ERASE** + pad czyści krok. **ERASE** naciśnięte samo czyści krok kursora.

![Blokada kroku](../../images/screens/stepslock.png)

W obu trybach:

- **B1** przechodzi po zestawach kafelków: **NOTE**, **LOCK** (tory Motion
  zablokowane na kroku kursora; **ERASE** + gałka czyści jeden), **TRIG**, na
  zestawie albo keygroup **SOUND** (zobacz **Własny dźwięk
  kroku** niżej) oraz na zestawie albo torze Drums
  **EUCLID**.
- **TRIG**: **K1** ratchet (1–8 uderzeń), **K2** ramp, **K3** warunek trig
  (Always, n:m, Fill, First, Pre, Nei i ich odwrotności). Na zestawie **SHIFT** +
  **K2** ustawia rampę wysokości padu.
- **EUCLID**: **K1** uderzenia, **K2** kroki, **K3** rotacja. **SHIFT** + **K1**
  ustawia długość toru.
- **SHIFT** + **B2** (**TIE**) łączy nuty kursora z następnym krokiem. Naciśnij
  jeszcze raz, żeby rozłączyć.
- **SHIFT** + **B3** (**INSERT**) wstawia pusty krok przy kursorze i przesuwa
  resztę później. Nuty ostatniego kroku spadają za koniec.
- Poza tym **SHIFT** + **K1**–**K3** ustawiają długość klipu w szesnastkach
  (kafelek **STEPS**, do 64), Q i metrum.
- **−** / **+** zmieniają oktawę (na zestawie bank).
- Wciśnięcie enkodera, **SEQ** albo **SHIFT** + **SEQ** wracają do Scenes,
  Clips, Roll albo Motion, którekolwiek było otwarte ostatnio na ścieżce.

![SHIFT przytrzymany na Step Edit](../../images/screens/stepeditshift.png)

### Własny dźwięk kroku

Na ścieżce zestawu albo keygroup **B1** na Step Edit ma czwarty zestaw
kafelków, **SOUND**. Ustawia, co gra krok kursora, albo trzymany krok w trybie
STEPS. Na zestawie działa na nutę toru (ostatniego padu).

| Kafelek | Wartości |
| --- | --- |
| **K1** **SOUND** | **PAD** (własny sampel padu) albo dowolny sampel na padzie zestawu lub keygroup w projekcie. Krok gra go przez jego własny pad: strojenie padu, obwiednię, filtr, Pad FX i wysyłki. |
| **K2** **SLICE** | **PAD** (cały region), kawałek chopu sampla albo **RND** (kawałek losowy przy każdym uderzeniu). |
| **K3** **PLAY** | **PAD** (tak, jak pad go gra), **FWD**, **REV** albo **RND** (do przodu albo odwrócony losowo przy każdym uderzeniu). |

- **ERASE** + gałka ustawia ten kafelek z powrotem na **PAD**.
- Krok z własnym samplem ma pierścień wokół nuty. Końce nuty pokazują **PLAY**:
  skierowane do tyłu dla **REV**, do przodu dla **FWD**, oba dla **RND**.
- Panel pokazuje, skąd pochodzi dźwięk (jego ścieżkę i pad), jego nazwę i cały
  sampel z podświetlonym kawałkiem kroku.
- **RND** wybiera tak samo za każdym razem, gdy klip gra od początku, więc
  wydruk albo render gra tak, jak słyszałeś.

**SAMPLE SELECT** na Step Edit z trzymanym krokiem (albo na kafelkach **SOUND**)
kładzie dźwięki na pady:

| Sterowanie | Działanie |
| --- | --- |
| Pad | Krok gra sampel tego padu. Słychać go raz. |
| **−** / **+** | Ścieżka, której pady są pokazane (zestawy i keygroup). |
| **PAD BANK** | Bank A–H (**SHIFT**: wstecz). |
| Enkoder | Następny albo poprzedni dźwięk wszystkich ścieżek. |
| **B1** (**CLEAR**) | Krok znów gra swój własny pad: **SOUND**, **SLICE** i **PLAY** wracają do **PAD**. |
| **B2** (**SLICES**) | Pady stają się kawałkami sampla kroku. Naciśnij pad, żeby ustawić **SLICE**. |
| **SAMPLE SELECT** albo wciśnięcie enkodera | Z powrotem do kroków. |

Krok pamięta sampel, nie pad: pad wczytany później innym samplem zostawia krok
takim, jaki jest.

**Wydłuż klip**: gdy kursor jest na ostatnim takcie, na prawej krawędzi
pokazują się **+** i strzałka. Klip może rosnąć.

1. Obróć enkoder za ostatni krok, albo naciśnij **REST**, albo pisz dalej.
   Kursor idzie dalej w nowy takt. Jego kroki są obrysami, a nagłówek pokazuje
   **NEW BAR**.
2. Zapisz tam krok: pad w trybie PLAY, pad w trybie STEPS albo klawisz
   klawiatury MIDI. Klip rośnie do końca tego taktu. Krok i nowa długość to
   jedno cofnięcie.

- Zostaw nowy takt pusty, a klip zostanie, jaki był. Obróć dalej za niego, a
  kursor wraca na krok 1.
- W trybie STEPS pady za końcem klipu świecą słabo, tak jak puste kroki.
  Naciśnij jeden, żeby klip urósł.
- Klip rośnie najwyżej do 128 taktów.

![Nowy takt na Step Edit](../../images/screens/stepeditspare.png)

![Kafelki TRIG](../../images/screens/stepsratchet.png)

![Kafelki EUCLID](../../images/screens/stepseuclid.png)

**Motion**

Motion wymienia każdy tor klipu, który zawiera nagrane ruchy gałek, po jednym
rzędzie: nazwa toru po lewej, jego linia w poprzek klipu po prawej. Nagłówek
pokazuje, ile torów klip zawiera. Tor, którego miejsce na efekt zostało potem
opróżnione, też jest wymieniony, po swoim miejscu i parametrze 
(**FX 2 PARAM 1**), więc jego punkty można usunąć. Żeby nagrać Motion, obróć gałkę, gdy
**SEQ RECORD** jest włączone, na dowolnej stronie. Ruch nagrany nad starszym
zastępuje go: stare punkty znikają, gdy gałka się rusza, a zostają, gdzie ją
zostawisz w spokoju. Na ścieżce z wtyczką albo MIDI nagrywa się też nacisk padu,
po jednym torze **PRESSURE** na nutę (**PRESSURE C4**). Klip bez nich pokazuje
**No motion**.

Tor w ręku ma wysoki rząd. **K1**–**K3** to jego grupa trzech torów (tory 1–3,
4–6 i tak dalej), każdy oznaczony kolorem swojej gałki; pozostałe rzędy są
szare. Naraz widać siedem rzędów. Gdy jest ich więcej, lista podąża za torem w
ręku, a strzałka z liczbą pokazuje, ile torów jest niżej.

| Sterowanie | Co robi |
|---|---|
| **−** / **+** | Tor przed albo po. Za **K3** następne trzy tory przechodzą na gałki. |
| **K1**–**K3** | Obrót: ten tor w ręku. Przy włączonym **SEQ RECORD** ruch nagrywa się do niego. Tor padu zestawu wybiera ten pad. |
| Pad (zestaw) | Gra pad i bierze jego pierwszy tor do ręki. Pady z Motion świecą, pad toru w ręku na biało. |
| Enkoder | Przechodzi po punktach toru w ręku. Nagłówek pokazuje, gdzie jest punkt pod kursorem i jego wartość. |
| **ERASE** (zatrzymane) | Usuwa punkt pod kursorem. |
| **ERASE** przytrzymane (granie) | Usuwa punkty toru w ręku, gdy głowica je mija, pokazane na czerwono. Puść, żeby przestać. Jedno cofnięcie. |
| **ERASE** + **K1**–**K3** | Usuwa tor tej gałki od razu. **SHIFT** + **−** go przywraca. |

Żeby usunąć jeden punkt:

1. Wybierz tor przez **−** / **+**, jego gałkę albo jego pad.
2. Obróć enkoder, żeby przejść po punktach toru. Punkt pod kursorem jest biały.
3. Naciśnij **ERASE**. Punkt znika, a kursor idzie do następnego.

Na zestawie nagrywają się też wyciszenia padów. Przy włączonym **SEQ RECORD**
przytrzymaj **MUTE** i naciśnij pad: wyciszenie trafia do klipu na tor **MUTE**
padu, włączone albo wyłączone, bez kroków pośrednich. Każde przejście klipu
zaczyna się z wyciszeniami takimi, jak je ustawiłeś, a **STOP** je przywraca.
Tor pokazuje się na Motion jako **A05 MUTE**; obróć jego gałkę, żeby tam
wyciszyć pad albo go odciszyć.

Wyciszenie całej ścieżki nagrywa się tak samo, na każdym rodzaju ścieżki. Przy
włączonym **SEQ RECORD** otwórz mikser, przytrzymaj **MUTE** i naciśnij pad
ścieżki. Wyciszenie trafia do klipu, który ta ścieżka gra, niezależnie od
tego, która ścieżka jest wybrana, i pokazuje się na Motion tej ścieżki jako
**TRACK MUTE**. Jedno cofnięcie zabiera całe nagranie, z wyciszeniami na każdej
ścieżce. Mikser i pady pokazują wyciszenie, które słyszysz, a **MUTE** + pad je
przełącza. Zamrożone ścieżki i puste klipy nie przyjmują wyciszeń, a solo nie
są nagrywane.

Flex Beat też się nagrywa. Przy włączonym **SEQ RECORD** naciśnij pad na Flex
Beat (**SHIFT** + **PAD FX**): efekt trafia na tor **FLEX BEAT** wybranej
ścieżki, a **K3** na jej tor **FLEX MIX**. Każde przejście klipu zaczyna się z
Flex Beat na Empty i z miksem takim, jak go ustawiłeś, a **STOP** przywraca
oba. Przy włączonym Loop efekt, który jeszcze gra, gdy klip wraca na początek,
dostaje punkt na starcie, więc gra dalej. One Shot gra do końca swojego taktu.
Oba tory zmieniają master, więc używaj ich na jednej ścieżce naraz: gdy mają je
dwie ścieżki, liczy się najnowszy punkt. Pad naciśnięty ręcznie gra do
następnego punktu toru.

![Motion](../../images/screens/motion.png)

Motion możesz też rysować ręcznie, jako punkty połączone prostymi liniami, bez
**SEQ RECORD**. Przytrzymaj **SHIFT** i naciśnij **B3** (**DRAW**), żeby
włączyć albo wyłączyć tryb rysowania. Gdy jest włączony, nagłówek pokazuje
**DRAW** i gdzie jest kursor, a światło przycisku świeci, gdy trzymasz
**SHIFT**.

Punkty trafiają na tor w ręku. Żeby zacząć nowy tor, najpierw obróć jego
parametr, na dowolnej stronie: przy włączonym trybie rysowania Motion wymienia
go jako pusty rząd, a **SHIFT** + **B3** bierze go do ręki. Na klipie jeszcze
bez Motion pierwszym oferowanym torem jest strojenie ostatniego padu zestawu,
a w przeciwnym razie pierwszy ulubiony ścieżki.

| Sterowanie | Co robi w trybie rysowania |
|---|---|
| Enkoder | Przesuwa kursor o jeden krok Q naraz. Po drodze zatrzymuje się na każdym punkcie toru i dochodzi aż do końca klipu: punkt tam to wartość, do której tor dochodzi, gdy klip wraca na początek. |
| **PUSH** | Dodaje punkt przy kursorze, z wartością, jaką tor ma w tym miejscu. Tor biegnie od niego prostą linią do następnego punktu. Przed pierwszym punktem tor trzyma wartość pierwszego punktu, po ostatnim wartość ostatniego. |
| **PUSH** na punkcie | Przełącza go między linią do następnego punktu a schodkiem, który trzyma (nagrane punkty trzymają). Punkty na torze **MUTE** albo **FLEX BEAT** zawsze trzymają. |
| **K1**–**K3** | Przy wyłączonym **SEQ RECORD**: ustawia wartość punktu pod kursorem. Kafelek pokazuje wartość punktu. Fader robi to samo, gdy podąża za tą gałką. |
| **SHIFT** + enkoder | Przesuwa punkt pod kursorem wzdłuż klipu. |
| **ERASE** | Usuwa punkt pod kursorem. |

Pełne kropki to punkty z linią, kropki w pierścieniu to punkty, które trzymają.
Każda zmiana to jeden krok cofania.

![Punkty Motion](../../images/screens/motionpoints.png)

**B3** ma trzy strony: **MOTION**, **MOD** i **MACRO**. Naciśnij **B3** jeszcze
raz, żeby przechodzić po nich. Długa kropka pod przyciskiem pokazuje, która jest
otwarta. **B1** i **B2** zostają **SCENES** (**CLIPS** przy Scenes Off) i
**ROLL** (albo **TRIG**) na wszystkich trzech.

- **MOD**: osiem modulatorów. Każdy to LFO (zsynchronizowane albo wolne) albo
  follower obwiedni ścieżki lub busa. Porusza do czterech parametrów w dowolnym
  miejscu projektu.
- **MACRO**: osiem makr. Każde obraca naraz do ośmiu parametrów, każdy między
  swoją niską i wysoką wartością.
- **SHIFT** + **B3** (**ADD**) przypisuje ostatnio obróconą gałkę do
  modulatora albo makra w widoku.
- **−** / **+** wybierają modulator albo makro. Obróć enkoder, żeby wybrać cel.
  Wciśnij enkoder albo naciśnij **ERASE**, żeby go usunąć.

| Strona | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulator 1–8 | Tempo (follower: narastanie) | Głębokość celu |
| **MOD**, **SHIFT** | Off, LFO albo Follow | Kształt LFO albo źródło followera | Free albo Sync (follower: opadanie) |
| **MACRO** | Makro 1–8 | Jego wartość | Górny koniec celu |
| **MACRO**, **SHIFT** | | | Dolny koniec celu |

![Modulator LFO](../../images/screens/modlfo.png)

## Tory o własnej długości

Na zestawie tor każdego padu może zapętlać się z własną długością, krótszą niż
klip. Tor hi-hatu o 6 krokach w klipie o 16 krokach krąży własnym rytmem
na tle pozostałych padów.

![Tor o 6 krokach](../../images/screens/stepslane.png)

1. Naciśnij **SHIFT** + **SEQ**, żeby otworzyć Step Edit.
2. Naciśnij **SHIFT** + **B1** (**PADS**) dla trybu STEPS.
3. Przytrzymaj **SAMPLE** i naciśnij pad, którego tor chcesz ustawić.
4. Przytrzymaj **SHIFT** i obróć **K1** (**LANE**), żeby ustawić długość toru
   w krokach. **All** to długość klipu.

Nagłówek pokazuje długość toru (**LANE 6**). Kroki za jego końcem są ciemne, a
głowica krąży razem z torem.

| Sterowanie | Działanie |
| --- | --- |
| **SHIFT** + **K1** w trybie STEPS | Ustaw długość toru: od 1 kroku do **All**. |
| **SHIFT** + **K1** na kafelkach **EUCLID** | To samo. |

- Tor zaczyna się z klipem, potem zapętla się sam. Warunki trig liczą własne
  przejścia toru.
- **SEQ RECORD** i Note Repeat zapisują nuty toru tam, gdzie tor je gra.
- Time Correct i feel klipu trzymają nuty toru wewnątrz toru.
- Nuty za końcem toru są zachowane, ale nie grają.

## Klipy o nietypowej długości

Klip każdej ścieżki zapętla się z własną długością. Klip o 7 szesnastkach na
jednej ścieżce na tle 16 na innej krąży na jej tle: polimetr między ścieżkami.

1. Na Clips wybierz ścieżkę.
2. Przytrzymaj **SHIFT** i obróć **K1**, żeby ustawić długość w szesnastkach,
   od 1 do 64. Kafelek pokazuje **7/16**.

- Klip zaczyna się na takcie, na którym został uruchomiony, potem zapętla się
  sam.
- Dla pełnych taktów obróć **K1** bez **SHIFT**.

## Time Correct

Naciśnij **SHIFT** + **Pad 14**. Time Correct zmienia to, jak klip gra, bez
przesuwania nut, dopóki go nie zastosujesz.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** siła, **K2** siatka (**Q**, na **K2** jak na Clips), **K3** swing
  klipu, ten sam swing co **K3** na Clips. Siła przesuwa nuty ku siatce; swing
  gra przy każdej sile.
- **SHIFT** + **K1** humanizacja, **SHIFT** + **K2** humanizacja siły
  uderzenia, **SHIFT** + **K3** ilość groove.
- **ERASE** + gałka ustawia tę wartość z powrotem na domyślną.
- Pady grają dźwiękami ścieżki, więc słyszysz timing, gdy kręcisz.
- **−** / **+** przechodzą do poprzedniego albo następnego klipu ścieżki.
- **B3** (**QUANTIZE**) wyłącza i włącza go, żeby porównać.
- **SHIFT** + **B2** (**ALL**) stosuje te same ustawienia do pozostałych klipów
  ścieżki.
- **B1** (**APPLY**) przesuwa nuty tam, gdzie Time Correct je gra, z siłami
  uderzenia, które słyszysz, i ustawia Time Correct z powrotem na wyłączone.
  Klip brzmi tak samo, a Roll i Step Edit pokazują nuty na siatce. Cofnięcie to
  odwraca. **APPLY** pokazuje się, gdy Time Correct zmienia klip.
- Naciśnij **SHIFT** + **Pad 14** jeszcze raz, żeby go zamknąć.

### Weź groove z innego klipu

![Time Correct z przytrzymanym B2](../../images/screens/timecorrectgroove.png)

1. Przytrzymaj **B2** (**GROOVE**). Pady i ekran pokazują klipy ścieżki: klip
   groove świeci, klip, który poprawiasz, jest biały, klipy z nutami są
   przyciemnione.
2. Naciśnij pad. Timing i akcenty jego klipu od razu grają na twoich nutach.
   Naciśnij ten sam pad jeszcze raz dla braku groove.
3. Naciśnij **PAD BANK** dla następnego banku klipów, **−** / **+** dla klipów
   innej ścieżki.
4. Puść **B2**. Pady znów grają dźwiękami ścieżki, a ekran pokazuje **GROOVE**
   z nazwą klipu.

Klip zapisany na siatce (wpisywanie kroków albo nagrany z włączonym Rec
Quantize) daje groove tylko z akcentów: jego nuty nie mają timingu do wzięcia.

## Połowa i podwojenie

| Sterowanie | Działanie |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Skróć klip o połowę. To, co leży w drugiej połowie, jest usuwane. |
| **SHIFT** + **Pad 3** (Double Seq) | Podwój długość klipu. Nowa połowa jest kopią pierwszej albo pusta: **Double Seq** w [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Każda nuta dwa razy dalej od początku i dwa razy dłuższa. Długość zostaje: nuty przesunięte za koniec są usuwane. |
| **SHIFT** + **Pad 7** (Double Speed) | Każda nuta dwa razy bliżej początku i dwa razy krótsza. Długość zostaje. |

Motion i zachowane uderzenia Pad FX idą razem z nutami. Każde to jeden krok
cofania.

## Sceny i akcje następcze

Scena pamięta klip, albo wyłączenie, dla każdej ścieżki (zobacz
[Sceny](#sceny)). Clips pokazuje scenę w ręku w swoim nagłówku.

- Na Clips wciśnij enkoder, żeby uruchomić scenę w ręku jeszcze raz: każda
  ścieżka wraca do klipu, który pamięta, w tempie sceny.
- **SHIFT** + **B1** (**SCENE**): **K1** ustawia tempo sceny w ręku (poniżej 30
  to None), **K2** jej kolor. Wciśnij enkoder, żeby nazwać scenę. Naciśnij
  **ERASE**, żeby wyczyścić scenę (jedno cofnięcie). Nagłówek pokazuje
  **SCENE** i numer sceny oraz jej nazwę.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) ustawia **akcję następczą** wybranego klipu: co
klip robi po tym, jak pograł przez jakiś czas.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop albo Return. **Return**
  wraca do klipu, który ścieżka grała przed tym, gdziekolwiek on jest: ustaw to
  na fillu, uruchom fill, a ścieżka wróci sama. Fill uruchomiony z innego klipu
  ustawionego na Return wraca do klipu sprzed obu. Jeśli ścieżka była wcześniej
  wyłączona albo zatrzymana, znów milknie. Gdy nic wcześniej nie grało, klip
  gra dalej.
  Next, Previous i Any idą po klipach ścieżki z nutami. Pusty klip też się
  liczy, gdy ma własną akcję następczą: ścieżka milczy tak długo, jak mówi
  **AFTER**. Przy włączonym **Scenes** Next i Previous zatrzymują się też na
  pustym klipie, który scena trzyma obok klipów z nutami innych ścieżek. Bez
  własnej akcji następczej ścieżka milczy tam, aż uruchomisz scenę albo klip.
- **K2** (**AFTER**): po 1–64 taktach albo 1–64 odtworzeniach.
- **K3** (**CHANCE**): szansa pierwszej akcji. **SHIFT** + **K1** (**OR**)
  ustawia drugą akcję.
- Wciśnij enkoder, żeby dać akcję następczą klipowi, na którym jest każda inna
  ścieżka.

### Strona Scenes

Przy włączonych **Scenes** **SEQ** otwiera **Scenes**. Na Clips naciśnij **B1**.

- Pady to 16 scen banku, ułożone jak pady. Naciśnij pad, żeby uruchomić jego
  scenę (zobacz [Kiedy zaczyna się uruchomienie](#kiedy-zaczyna-się-uruchomienie)). **PAD
  BANK** przechodzi po bankach.
- Komórka jest przyciemniona, gdy scena pamięta klipy, a zwykła, gdy niczego
  nie pamięta (jest nowa). Kreska oznacza scenę, która pamięta tylko ciszę:
  każda ścieżka wyłączona albo na pustym klipie.
- **ERASE** + pad czyści scenę: znów niczego nie pamięta i traci nazwę, tempo i
  kolor. Cofnięcie ją przywraca.
- **SHIFT** + **ERASE**, potem dwa pady: skopiuj pierwszą scenę na drugą. Kopia
  dostaje nazwę, tempo, kolor i wyciszenia. Każdy klip, który scena pamięta, jest
  kopiowany do następnego wolnego klipu ścieżki (pustego, niepamiętanego przez
  żadną inną scenę i niebędącego w utworze), więc obie sceny można edytować
  osobno. Ścieżka bez wolnego klipu pamięta ten sam klip w obu: komunikat mówi
  ile (**2 CLIPS SHARED**). Jedno cofnięcie. Naciśnij **ERASE**, żeby przerwać.
- Scena uruchomiona ostatnio to scena w ręku. Enkoder ustawia jej tempo
  (poniżej 30 to None). **SHIFT** + enkoder ustawia jej kolor: jej komórka i jej
  pad świecą w nim. Wciśnij enkoder, żeby ją nazwać. **ERASE** ją czyści.
- **Into the song**: przytrzymaj enkoder, żeby otworzyć Menu, i wciśnij
  **INSERT INTO SONG**. Song otwiera się ze sceną w ręku, do położenia
  wciśnięciem (zobacz [Wstaw scenę](song.md#wstawianie-sceny)).
- **Scene colour**: przytrzymaj enkoder, żeby otworzyć Menu, i wciśnij
  **COLOUR** (na Clips: **SCENE COLOUR**). Pady świecą w 16 kolorach. Naciśnij
  pad albo obróć enkoder, żeby wybrać kolor sceny w ręku. **B3** (**DONE**) albo
  wciśnięcie go zachowuje (jedno cofnięcie). **B1** (**BACK**) zachowuje kolor,
  który miała. **B2** (**NONE**) zabiera jej kolor.
- **K1**–**K3** ustawiają akcję następczą wybranego klipu, jak na **FOLLOW**.
  **SHIFT** + **K1** ustawia drugą akcję. **SHIFT** + **B3** (**ALL**) daje
  akcję następczą klipowi, na którym jest każda inna ścieżka. W Basic nie ma
  akcji następczych: **K1**–**K3** ustawiają długość, siatkę i swing klipu
  wybranej ścieżki, jak na Clips.
- **−** / **+** wybierają ścieżkę. Znaczki po prawej to ścieżki: jasny na klipie,
  który scena w ręku pamięta, przyciemniony na innym klipie, czerwony, gdy
  wyciszona, kwadrat, gdy wyłączona, czerwony pierścień, gdy zatrzymana przez
  akcję następczą.
- **SHIFT** + **B2** (**CAPTURE**), potem pad: ta scena pamięta klipy grające
  teraz (zatrzymana ścieżka jest pamiętana jako wyłączona), jako jedno
  cofnięcie. Żadne nuty nie są kopiowane. **B1** (**CANCEL**) przerywa przed
  padem.

## Tempo

Stuknij **TAP TEMPO**, żeby ustawić tempo stukaniem. Przy
włączonym **BPM per clip** stuknięcia ustawiają BPM grającego klipu, a ekran
pokazuje którego: **A2 · 128.5 BPM**. Przytrzymaj **TAP TEMPO** i
obróć enkoder, żeby ustawić je pełnym BPM, jak w fabrycznej aplikacji: strona
**Tempo** pokazuje się, gdy trzymasz, i wraca, gdy puścisz.

Przytrzymaj **TAP TEMPO** przez pół sekundy bez obracania, żeby otworzyć stronę
Tempo i zostawić ją otwartą. Przytrzymaj **TAP TEMPO** tam jeszcze raz, żeby ją
zamknąć.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing dla każdej ścieżki, **K3** głośność kliku. Dodaje
  się do własnego swingu każdego klipu (**K3** na Clips).
- Nagłówek pokazuje tonację projektu (prymę i skalę). Ustaw ją w
  [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) albo przez
  [16 Levels](kits-and-sampling.md#16-levels) typu Scale (**K2**, **K3**).
- **B1** zmniejsza tempo o połowę, **B3** je podwaja. **B2** (**CLICK**) ustawia
  metronom Off, On albo Rec. Jego dźwięk jest w Settings > **SEQ** >
  **Metronome**.
- Enkoder zmienia tempo o 0,1 BPM, **−** / **+** o 1 BPM.
- Wciśnij enkoder, żeby przełączać między jednym tempem dla projektu a tempem
  dla każdego klipu.
- Przy tempie dla każdego klipu każdy klip może też mieć własne metrum:
  **SHIFT** + **K2** na Clips ustawia je dla wybranego klipu na każdej
  ścieżce (kafelek pokazuje **A3 TIME SIG**). Klip uruchomiony ostatnio ustawia
  miary i takty metronomu. Klip, którego nigdy nie ustawiałeś, gra w metrum
  projektu, a Song liczy swoje takty w metrum projektu.

![SHIFT na Clips: A2 STEPS i własne TIME SIG klipu A2](../../images/screens/patternssteps.png)

Każda zmiana tempa to jeden krok cofania: obrót **K1** albo enkodera, albo
naciśnięcie **B1**, **B3**, **−** / **+** albo **TAP TEMPO**.

---

Previous: [Ścieżki audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Utwór](song.md)
