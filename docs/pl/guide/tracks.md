# Ścieżki

Previous: [Podstawy](basics.md) · [Contents](../GUIDE.md) · Next: [Zestawy i samplowanie](kits-and-sampling.md)

## Wybór ścieżki

Przytrzymaj **PAD BANK** i naciśnij pad. Działa to na każdej stronie. Pad 1 to
ścieżka 1. Żeby zobaczyć ścieżki obok siebie, otwórz
[mikser](mixer-and-effects.md#mikser): jego pady też wybierają ścieżki.

Gdy **PAD BANK** jest przytrzymany, pady są ścieżkami, a ekran zostaje na
stronie, na której jesteś. Zmieniają się tylko przyciski: **TRACKS**, **MOVE**
i **COPY**. Przytrzymanie **PAD BANK** nigdy nie zmienia banku; zmienia go
tylko krótkie naciśnięcie. **K1**–**K3** ustawiają poziom wybranej ścieżki,
panoramę i wysyłkę do busa A, dopóki jest przytrzymany, na każdej stronie.

- Naciśnij **B1** (**TRACKS**), żeby otworzyć mikser na ścieżkach.
- Naciśnij **B2** (**MOVE**), potem ścieżkę, potem pad, żeby przenieść
  ścieżkę tam. Ścieżka, która już tam jest, zamienia się z nią miejscami.
  Ścieżka zabiera swój dźwięk, klipy i pasek miksera oraz wszystko, co się do
  niej odnosi: jej klipy w Song, źródła Looper, ścieżki Knob FX, klucze
  sidechain, uderzenia Pad FX zapisane w dowolnym klipie oraz tory **MOD** i
  **MACRO**.
- Naciśnij **B3** (**COPY**) albo **SHIFT** + **ERASE**, potem ścieżkę, potem
  pad, żeby skopiować ścieżkę tam.
- Podczas przenoszenia lub kopiowania ekran pokazuje ścieżki. **B1**
  (**BACK**) cofa o krok.
- Naciśnij **ERASE** + pad, żeby wyczyścić tę ścieżkę (jedno cofnięcie).
- Obróć enkoder albo naciśnij **−** / **+**, żeby zmienić bank zestawu.

![Przenoszenie ścieżki](../../images/screens/movetrack.png)

## Kolor ścieżki

Każda ścieżka ma kolor: ścieżka 1 koralowy, ścieżka 2 bursztynowy i tak dalej.
Ścieżce możesz nadać inny kolor, na przykład wodnisty błękit dla dźwięku
padów.

1. Wybierz ścieżkę.
2. W mikserze przytrzymaj enkoder, żeby otworzyć Menu. Wciśnij
   **TRACK COLOUR**.
3. Pady zapalają się w 16 kolorach. Naciśnij pad albo obróć enkoder, żeby
   wybrać kolor. Ścieżka pokazuje go od razu: na ekranie, na padach i na
   świetle faderu.
4. Naciśnij **B3** (**DONE**) albo wciśnij enkoder, żeby go zachować. **B1**
   (**BACK**) zostawia kolor, jaki ścieżka miała. **B2** (**DEFAULT**) znowu
   nadaje ścieżce kolor jej miejsca.

Ścieżka zachowuje kolor, gdy ją przeniesiesz lub skopiujesz, i gdy ją
wyczyścisz. Jej klipy, klipy w Song i pady zestawu ustawione na kolor ścieżki
też go przejmują. Cofanie przywraca kolor. Projekt go zachowuje; starsze
wersje Melodee otwierają projekt z każdą ścieżką w kolorze jej miejsca.

## Prędkość ścieżki

Ścieżka może grać swoje klipy wolniej lub szybciej: ×1/64, ×1/32, ×1/16,
×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 lub ×4. Ustaw ją na Clips przez **SHIFT** +
**K3** (**SPEED**). Przy ×1/64 jeden takt klipu trwa 64 takty. Nuty zostają
takie, jak zapisane. Nagłówek Clips i lista ścieżek pokazują prędkość, gdy nie
jest ×1.

## Kierunek ścieżki

Ścieżka może grać kroki swoich klipów do przodu (**FWD**), do tyłu (**REV**)
albo w nowej kolejności przy każdym przejściu (**RND**). Naciśnij **SHIFT** +
**LOOP** na Clips, żeby je przełączać. Krok to jeden krok Q klipu; każda nuta
zachowuje swoje miejsce w kroku i swoją długość.

- **REV** gra najpierw ostatni krok.
- **RND** gra każdy krok raz na przejście, w kolejności własnej dla każdego
  przejścia. Kolejności są takie same za każdym razem, gdy klip gra od
  początku.
- Motion i jego blokady idą za krokami. Tor zestawu o własnej długości
  zawraca na własnej długości.
- Głowica w edytorach pokazuje grający krok.
- Ścieżka audio gra do przodu.

Nagłówek Clips pokazuje ◀ albo kostkę obok prędkości, tak samo komórka
grającego klipu.

## Nowa ścieżka

Nowy projekt nie ma ścieżek: otwiera się na ścieżce 1 z rodzajami ścieżek.

Wybierz pustą ścieżkę przez **PAD BANK** + pad (w mikserze, potem wciśnij
enkoder) albo naciśnij **SAMPLE** na pustej ścieżce. Stage pokazuje rodzaje
ścieżek jak w MPC: **Drum**, **Keygroup**, **Plugin**, **MIDI** i **Audio**,
potem **Learn** dla lekcji. Obróć enkoder, żeby przesuwać się po kafelkach, i
wciśnij go, żeby wybrać kafelek pośrodku. Utworzenie ścieżki to jeden krok
cofania.

![Pusta ścieżka](../../images/screens/stageemptytypes.png)

| Rodzaj | Wciśnij |
| --- | --- |
| **Drum** | Otwiera źródła Drum (niżej). |
| **Keygroup** | Tworzy [ścieżkę keygroup](instrument-and-midi-tracks.md#ścieżki-keygroup): jeden instrument albo sampel grany na klawiszach. Otwiera się dla niej przeglądarka Samples. **B1** (**CANCEL**) na górze Samples zostawia ścieżkę pustą. |
| **Plugin** | Tworzy ścieżkę z wtyczką. Otwiera się wybór wtyczek. Ścieżka zostaje pusta, dopóki nie wybierzesz wtyczki. |
| **MIDI** | Otwiera porty MIDI (niżej). |
| **Audio** | Tworzy [ścieżkę audio](audio-tracks.md), która nagrywa wejście do swoich klipów. Stage otwiera się na jej **INPUT**. |
| **Learn** | Nie tworzy ścieżki: otwiera **LEARN**, lekcje z lektorem (zobacz [Lekcje](basics.md#lekcje)). **B1** wraca do **GO** w Menu. |

Drum i MIDI pokazują dalej swoje źródła. Wciśnięcie tworzy kafelek pośrodku.
**B1** (**BACK**) wraca do rodzajów.

![Źródła Drum](../../images/screens/stageemptykit.png)

| Źródło | Tworzy |
| --- | --- |
| **DRUM** Card | Zestaw. Otwiera się przeglądarka Samples dla jego pierwszego sampla. **B1** (**CANCEL**) na górze Samples zostawia ścieżkę pustą. |
| **DRUM** Empty | Zestaw bez sampli. |
| **DRUM** Input | Zestaw. Otwiera się Sample Record, żeby nagrać jego pierwszy sampel. |
| **MIDI** Out jack | Ścieżkę MIDI na gnieździe MIDI Out. |
| **MIDI** USB-C | Ścieżkę MIDI na porcie USB-C. |
| **MIDI** All USB | Ścieżkę MIDI na każdym urządzeniu USB MIDI. |

Dopóki ścieżka nie powstanie, pozostałe przyciski czekają. **PLAY**, **STOP**
i **TAP TEMPO** nadal działają, a **PAD BANK** + pad wybiera inną ścieżkę.
**SHIFT** + **Pad 16** otwiera Project, a **SHIFT** + **Pad 8** otwiera
Settings, tak jak wydrukowano. [Menu](basics.md#menu) też do nich
prowadzi.

Na rodzajach **B1** (**CANCEL**) wybiera najbliższą ścieżkę, która nie jest
pusta. Gdy każda ścieżka jest pusta, **B1** nie ma zadania.

Gdy wybierzesz pustą ścieżkę padem (w mikserze, z przytrzymanym **PAD BANK**,
albo na torze Song), otwiera się Stage, a gdy ścieżka powstanie, wracasz na
stronę, na której ją wybrałeś.

## Zamrażanie ścieżki

Zamrożenie renderuje klipy ścieżki do plików audio (wydruków) na karcie.
Zamrożona ścieżka gra wydruki zamiast swojego dźwięku i łańcucha efektów. To
oszczędza procesor. Pady nadal grają dźwięk na żywo.

1. Wybierz ścieżkę.
2. Naciśnij **SAMPLE RECORD**, żeby otworzyć arkusz **PRINT**. Na zestawie
   naciśnij **SAMPLE RECORD** dla Record, potem **B3** (**PRINT**).
3. Pady to klipy ścieżki. Zapalone pady zostaną wydrukowane. Dotknij pada,
   żeby pominąć jego klip albo go przywrócić. **B2** (**ALL**) zapala każdy
   klip z nutami. **−** / **+** zmieniają bank klipów.
4. **K1** (**TAP**): **Post FX** drukuje dźwięk z jego łańcuchem efektów;
   **Pre FX** drukuje sam dźwięk, a łańcuch gra na żywo.
5. **K2** (**TAIL**): **Loop** (koniec zawija się na początek), **Ring**
   (jedno przejście i jego ogon) albo **Cut** (jedno przejście).
6. Naciśnij **B3** (**FREEZE**).

![Arkusz PRINT](../../images/screens/print.png)

Obok padów dwa paski pokazują kartę i procesor. **CARD**: zajęte miejsce na
karcie, z częścią, którą zajmują wydruki, w kolorze lodu, i ich rozmiarem w
MB. **CPU**: obciążenie ścieżki, z częścią, którą oszczędza zamrożenie, w
kolorze lodu, i ile to jest (**−22 %**). Gdy wydruki powstają, **B1**
(**CANCEL**) je odwołuje. Ścieżka gra na żywo, dopóki wydruki nie będą
gotowe, potem przełącza się na linii taktu.

Żeby zamrozić pojedyncze klipy, przytrzymaj **SEQ** i naciśnij **SAMPLE
RECORD**: każdy pad klipu zamraża lub rozmraża ten klip. Wydruki powstają, gdy
puścisz **SEQ**. Pozostałe klipy grają na żywo.

**SHIFT** + **B3** (**DEEP FREEZE**) zamraża każdy klip z nutami i dodatkowo
zwalnia wtyczki ścieżki, żeby oszczędzić pamięć; jej pady nic wtedy nie grają.
Działa w arkuszu PRINT i na Stage zamrożonej ścieżki.

Wtyczka w [MIDI FX](instrument-and-midi-tracks.md#midi-fx) ścieżki może grać
w klipie bez nut. Gdy taka wtyczka jest włączona, **ALL** i **DEEP FREEZE**
obejmują też klipy bez nut, których ścieżka używa: ten, na którym jest, oraz
te w jej łańcuchu klipów, scenie albo utworze (wyciszony klip w Song się nie
liczy). Gdy głęboko zamrożona ścieżka zacznie później używać innego takiego
klipu, Perfect'OS drukuje go wtedy. Klip milczy, dopóki jego wydruk nie będzie
gotowy.

Ścieżek MIDI nie można jeszcze zamrozić: ich arkusz mówi **MIDI TRACKS**
Later.

Poziom, panorama, wysyłki, mute i solo zostają na żywo na zamrożonej
ścieżce. Wysyłki padów zestawu są drukowane razem z nim i nadal trafiają do
busów. Nagłówek Stage i Menu pokazuje płatek śniegu na zamrożonej ścieżce;
Stage pokazuje wydruk grającego klipu. Kafelki, których wartości trzyma
wydruk, są przyciemnione z płatkiem śniegu.

Zmiana czegokolwiek, z czego zrobiony jest wydruk (dźwięku, pada, łańcucha,
nut zamrożonego klipu), najpierw pyta **Unfreeze track N?**: **B3**
(**UNFREEZE**) albo **B1** (**CANCEL**). Głęboko zamrożona ścieżka nic nie
gra na żywo, więc zmiana w dowolnym z jej klipów pyta, także w klipie bez
wydruku. Na innych zamrożonych ścieżkach możesz zmienić klip bez wydruku: gra
na żywo. **SEQ RECORD** pyta na każdej zamrożonej ścieżce. Jeśli uzbroisz go
na innej ścieżce, a potem naciśniesz **PLAY** na zamrożonej, klipy grają,
Perfect'OS pyta i nic nie jest nagrywane.

Inna ścieżka skopiowana na zamrożoną jest drukowana na nowo. Głęboko zamrożona
ścieżka przyjmuje wszystkie klipy, które przyszły. Ścieżka MIDI albo zestaw z
padami wysłanymi do podmiksów gra tam na żywo.

Żeby rozmrozić, otwórz arkusz **PRINT** i naciśnij **SHIFT** + **B1**
(**UNFREEZE**) albo naciśnij **B3** (**UNFREEZE**), gdy żaden klip nie jest
zapalony. Głęboko zamrożona ścieżka pokazuje **THAWING**, gdy jej wtyczki
wczytują się ponownie; w tym czasie grają wydruki. Wydruki zostają na karcie.
Przy następnym zamrożeniu drukowane są ponownie tylko klipy, które
zmieniłeś.

---

Previous: [Podstawy](basics.md) · [Contents](../GUIDE.md) · Next: [Zestawy i samplowanie](kits-and-sampling.md)
