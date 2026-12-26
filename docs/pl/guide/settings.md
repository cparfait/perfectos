# Ustawienia

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Wyjście i rozwiązywanie problemów](exit-and-troubleshooting.md)

Naciśnij **SHIFT** + **Pad 8**. Obróć enkoder na stronę i wciśnij go (albo
naciśnij **B3**, **OPEN**), żeby ją otworzyć. **B1** wraca.

Na stronie obróć enkoder na wiersz. **K1** go ustawia: jego kafelek
(**VALUE**) pokazuje wartość wiersza. **−** / **+** zmieniają ją o jedną
wartość. W wierszu z dwiema wartościami (On / Off) wciśnij enkoder, żeby
przełączyć; w **Language** wciśnięcie przechodzi do następnego języka. **Sample
rate**, **Audio buffer** i trzy wiersze Screen Mirror zmieniają się, gdy
**K1** przestanie się obracać; do tego czasu nowa wartość jest na
bursztynowo. Strona z większą liczbą wierszy, niż mieści ekran, się przewija:
pasek przy prawej krawędzi pokazuje, gdzie jesteś, ze strzałką u góry lub u
dołu, gdy w tę stronę jest więcej wierszy. Na pierwszej stronie i na
**AUDIO** nagłówek pokazuje częstotliwość próbkowania i bufor (w ms), z jakimi
działa audio, a na bursztynowo przerwy w audio od startu Perfect'OS.

![Settings](../../images/screens/settings.png)

| Strona | Ustawienia |
| --- | --- |
| **PADS** | Pad response (light, soft, medium, hard, full level; przy light lekkie uderzenia są najgłośniejsze), nacisk pada, Repeat velocity (Strike: każde powtórzenie tak mocne, jak uderzony pad; Pressure: tak mocne, jak mocno pad jest trzymany), światła padów (kolory ścieżek, białe, wyłączone), **Pad colours** (Normal albo Vivid: te same szesnaście kolorów bez ich bieli, łatwiejsze do rozróżnienia), **Pad fade** (jak szybko światło pada gaśnie po ucichnięciu jego dźwięku: 60, 100, 150 lub 250 ms), **Slice fade** (jak długo kawałek albo przycięty sampel narasta i opada tam, gdzie jest cięty: 2, 5, 10 lub 20 ms; zwiększ, jeśli cięcia nadal trzaskają), **Tap Tempo light** (błyska w rytm podczas grania, włączone lub wyłączone) |
| **SEQ** | **Metronome** (jego brzmienie: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker lub Pendulum, nakręcany metronom z dzwonkiem na początku taktu; każde słychać raz, gdy je wybierasz), **Scenes** (**Off**, domyślnie: tylko klipy, bez strony Scenes; **On**: sceny, zobacz [Sekwencjonowanie](sequencing.md#sceny)), **Rec quantize** (włączone lub wyłączone, jak **SHIFT** + **Pad 10**: nagrane nuty trafiają na **Q** klipu), **Follow** (Step Edit i Roll, gdy klip gra: Off, Page lub Step; zobacz [Sekwencjonowanie](sequencing.md)), **Note preview** (włączone lub wyłączone: nutę, którą zapisujesz lub przesuwasz na Step Edit albo Roll bez grania, słychać raz; zobacz [Sekwencjonowanie](sequencing.md)), **Mute** (**Audio**: wyciszona ścieżka lub pad milknie od razu; **Notes**: nie gra nowych nut, a to, co gra, wybrzmiewa; zobacz [Podstawy](basics.md)), **Mute quantize** (włączone lub wyłączone: gdy klip gra, mute i solo czekają na następny krok jego **Q**; zobacz [Podstawy](basics.md#wyciszanie-i-solo)), **Launch** (**Clip end**: klip lub scena uruchomione podczas grania startują, gdy skończy się grający, jak w oryginalnej aplikacji; **Next bar**: na następnym takcie; zobacz [Sekwencjonowanie](sequencing.md#kiedy-zaczyna-się-uruchomienie)), **Seq + pad** (**Clips**: **SEQ** + pad uruchamia klip, **SEQ** + **SHIFT** + pad scenę; **Scenes**: odwrotnie; zobacz [Sekwencjonowanie](sequencing.md)), co kopiuje Double Seq, długość Capture i siatka. **Autosave** jest na stronie Project (**SHIFT** + **B2**; zobacz [Projekty i pliki](projects-and-files.md#zapisywanie)) |
| **KNOBS** | Przejęcie gałek, Knob FX i faderu: Pickup, Scaled lub Instant. **Fader lock** (włączone lub wyłączone: fader steruje poziomem ostatniego pada na każdej stronie oprócz miksera; zobacz [Mikser i efekty](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (język lekcji: English, Français, Deutsch, Italiano, Español, Polski, chiński, japoński, koreański, niderlandzki, rosyjski, ukraiński lub portugalski; zobacz [Język](#język)), **Language at start** (kafelki języka przy każdym starcie, włączone lub wyłączone), **Last project** (**Ask at start** lub **Open at start**; zobacz [Ostatni projekt przy starcie](basics.md#ostatni-projekt-przy-starcie)), **Palette** i **Font** (zobacz niżej), **Brightness** (od 20 do 100 %), **Screensaver** (Off, 1, 2, 5, 10 lub 30 min; zobacz niżej), **Screensaver art** (Logo lub Cover), **Expansions** (kolejność rozszerzeń w przeglądarce: Track type, Name lub Maker), pasek miejsca u góry lub u dołu, **Plug-in screens** (własny ekran wtyczki i grafika plików stron, włączone lub wyłączone), Screen mirror (włączone lub wyłączone), jego rozdzielczość i liczba klatek: ekran jako kamera USB dla komputera |
| **AUDIO** | Sample rate (44.1, 48 lub 96 kHz; 44.1 kHz tylko na firmware MPC 1.4) i audio buffer (od 256 do 1024 ramek). Dłuższy bufor daje mniej trzasków w obciążonym projekcie. Krótszy reaguje szybciej. **USB volume**: co komputer nagrywa z MPC przez USB-C (wejścia 1 i 2). **Full** (domyślnie) wysyła miks z pełnym poziomem, niezależnie od ustawienia **MAIN VOLUME**; **Knob** idzie za **MAIN VOLUME**, jak gniazda. **USB out**: co komputer nagrywa na wejściach od 3 do 18 po miksie. **Tracks** (domyślnie): ścieżki od 1 do 16, po jednym wejściu mono. **Submixes**: podmiksy od 1 do 8 w stereo (3 i 4 to podmiks 1, aż do 17 i 18 to podmiks 8), każdy tak, jak wchodzi do mastera. Zmiana zachowuje połączenie z komputerem. **USB-C in**: **Direct** (domyślnie) gra to, co wysyła komputer, prosto na gniazda, około 3 ms po nadejściu, tam, gdzie Perfect'OS by to zagrał (wejście **AUDIO** ścieżki MIDI na USB z włączonym **MONITOR**, monitor Input Config, wejście ścieżki audio, pętla), z poziomem i panoramą, jakie by tam miało, ale bez efektów; **Tracks** gra to przez nie, z ich efektami, około 8 ms później. **Direct level**: od −24 do +6 dB dodatkowo (0 dB: tak głośno jak **Tracks**), potem **MAIN VOLUME**. Włączenie lub wyłączenie, mute i gałka głośności wyciszają to w kilka milisekund. Pod wierszami: **DSP**, obciążenie procesora przez audio, z przerwami na bursztynowo, i **PDC**, jak długo kompensacja opóźnienia wtyczek wstrzymuje dźwięk, gdy wtyczka tego potrzebuje. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 lub 4 min: jak daleko wstecz sięga Audio Recall; zobacz [Zestawy i samplowanie](kits-and-sampling.md#audio-recall-i-resample)), pozostałe ustawienia Audio Recall, kiedy nagranie Free kończy się samo, i poziom uznawany za ciszę (**Silence below**) |
| **MIDI** | MIDI Config (zobacz [MIDI i synchronizacja](midi-and-sync.md)) |
| **SYSTEM** | Jak sobie radzi MPC: obciążenie procesora, przerwy w audio, miejsce na karcie, obciążenie wtyczkami. **USB HOST**: Minus/Plus robią z portu USB-C hosta USB dla kontrolerów MIDI i innych urządzeń USB (port nie daje zasilania: użyj huba z zasilaniem albo urządzenia z własnym zasilaniem). Port przełącza się sekundę po ostatnim naciśnięciu i co najmniej dwie sekundy po poprzednim przełączeniu. Gdy jest On, audio USB, MIDI i dostęp do plików z komputera są wyłączone. Przy każdym starcie jest Off. Urządzenie, które jest audio i MIDI naraz (na przykład M-VAVE FM-1), działa w obie strony: jego MIDI to port **USB** w MIDI Config, a źródło **USB** w Input Config nagrywa jego audio, pod nazwą urządzenia. **DEVICES**: nazwa pierwszego urządzenia i ile jest jeszcze; **Push** otwiera **USB DEVICE**: mierniki wejścia i wyjścia urządzenia audio, **K1 OUT TO** (główny miks na **Jacks**, urządzenie lub **Both**), **K2 OUT LEVEL** (od −24 do +6 dB, po **MAIN VOLUME**) i **K3 IN GAIN** (od −24 do +24 dB na tym, co wysyła). **Minus**/**Plus** zmieniają ostatnio obracany kafelek; kółko wybiera inne urządzenie, gdy są dwa lub więcej. Kafelki są pamiętane według nazwy urządzenia. **NETWORK**: adres, który dał adapter USB Ethernet lub iPhone, albo to, na co czeka (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** lub **Connecting**); **Push** otwiera **NETWORK** z adresem strony w przeglądarce i jej **PIN**, a **B3 NEW PIN** tworzy inny i wylogowuje każdą przeglądarkę (zobacz [Adapter USB Ethernet](projects-and-files.md#adapter-usb-ethernet) i [Internet z iPhone'a](projects-and-files.md#internet-z-iphonea)). **FILE SHARING**: **Minus**/**Plus** włączają lub wyłączają kafelek dysku sieciowego dla komputera na USB-C (zobacz [Projekty i pliki](projects-and-files.md#file-sharing)). **RESET**: **Push**, potem **B3** przywraca fabryczne wszystkie ustawienia, **B1** je zachowuje. Projekty, twoje gwiazdkowane dźwięki oraz Basic lub Full zostają. **B3** pokazuje wersję, stronę **perfectos.cparfait.ovh**, na czym Perfect'OS się opiera (Melodee autorstwa Kerema Kilic, Ellic Studio) i na czym jest zbudowany, oraz jego licencję (AGPL-3.0). |

![SLICE FADE na PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST i DEVICES](../../images/screens/about.png)

![USB DEVICE: mierniki i kafelki FM-1](../../images/screens/usbdevice.png)

Ustawienia są takie same dla każdego projektu. Zmiana częstotliwości
próbkowania zatrzymuje odtwarzanie na około sekundę, gdy audio startuje od
nowa.

Perfect'OS trzyma ustawienia na karcie, w `PerfectOS/settings`. Trzymane są tam
także te wybory, które robisz poza Settings:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**)
  i **Rec Quantize** (**SHIFT** + **Pad 10**)
- Metronom, włączony lub wyłączony, i jego poziom
- Input Config
- Twoje gwiazdkowane dźwięki
- **PREVIEW** w przeglądarce sampli, włączony lub wyłączony, i jego poziom
  (fader)
- **BEST** (**B2**) przy stemach sampla
- Jak **TO PADS** w Chop gra kawałki: **POLY**, **MONO**, **THRU** lub **KIT**
- Ostatnio wybrany typ Chop (**K3** na Chop)
- Kursy, które ukończyłeś w LEARN

## Basic i Full

Na pierwszej stronie Settings **K1** (**FEATURES**) przełącza między **Basic**
a **Full**. Nowa instalacja Perfect'OS startuje w trybie **Basic**, prostszym na
początek; przełącz na Full, gdy chcesz mieć każdą stronę. Wcześniejsza
instalacja zachowuje swoje ustawienie.

**Full** pokazuje każdą stronę. **Basic** pokazuje strony oryginalnej aplikacji
oraz ścieżki, wtyczki, mikser i Song. Przełączenie niczego nie usuwa ani nie
zmienia: to, co projekt zawiera, nadal gra, a Full pokazuje to znowu.

| Obszar | Basic pomija |
| --- | --- |
| **GO** w MENU | **MOTION** i **LOOPER**. Pozostałe miejsca zachowują swoje pady. |
| **HERE** w MENU | **LOOPER**, **FREEZE** i **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), chyba że klip zawiera Motion. Akcje następcze i **VARY**. |
| Mikser | **EQ**, **COMP**, **FX** i podmiksy. **SENDS** zachowuje wysyłkę A, **SHIFT** + **K1** panoramę, a fader poziom. |
| Strony **SAMPLE** pada zestawu | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** i filtr zestawu (**SHIFT** na **FILTER**). Siedem stron oryginalnej aplikacji zostaje: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, **FX** pada i **MIDI FX** zestawu. |
| **LOOP** | Looper: przytrzymany **LOOP** i **LOOP** + **16 LEVELS**. Krótkie naciśnięcie **LOOP** nadal zapętla ostatni pad. |

To nadal działa w trybie Basic przez własne przyciski: każdy rodzaj ścieżki,
karty **TRIG** i **EUCLID** w Step Edit, zamrażanie (**SAMPLE RECORD**, potem **B3**,
na ścieżce z wtyczką), auto sampler, stemy sampla (**SHIFT** + **B3** na
**TRIM**), stemy i eksport do MPC w Song, łańcuchy efektów busów.

## Język

W **SCREEN** **Language** ustawia język lekcji: **English** (domyślnie),
**Français**, **Deutsch**, **Italiano**, **Español**, **Polski**,
**Chinese**, **Japanese**, **Korean**, **Nederlands**, **Russian**,
**Ukrainian** lub **Portugues**. Idą za nim głos lekcji, tytuły kursów w LEARN
i pomoc stron (**HELP**). Reszta ekranu zostaje po angielsku. Wciśnij enkoder
na wierszu albo obróć **K1**, żeby to zmienić.

Perfect'OS pyta o to przy pierwszym starcie, a zmienia to także **B2** w LEARN
(zobacz [Język lekcji](basics.md#język-lekcji)).

**Language at start** (na początku **On**) pokazuje kafelki języka, z ich
flagami, przy każdym starcie. **B2** (**AT START**) na tych kafelkach
przestawia go na **Off**; ustaw go tu z powrotem na **On**, żeby znów je
zobaczyć.

## Dziennik użycia

Na pierwszej stronie Settings **K2** (**USAGE LOG**) włącza lub wyłącza
dziennik użycia. Jest wyłączony, dopóki go nie włączysz.

Gdy jest włączony, Perfect'OS zapisuje to, co robią twoje ręce, do pliku w
`PerfectOS/Usage` na karcie: otwierane strony, naciśnięcia i obroty, które nic
nie zrobiły na stronie, cofanie, wybory z MENU i kroki lekcji. Nie zapisuje
nazw projektów, sampli, wtyczek ani plików. Nowy plik zaczyna się przy każdym
starcie Perfect'OS. Wyślij pliki twórcy, żeby pokazać, gdzie Perfect'OS trudno
się używa. `tools/usage_report.py` w kodzie źródłowym wylicza, co zawierają.

## Wygaszacz ekranu

Gdy **Screensaver** jest ustawiony, logo Perfect'OS odbija się po ekranie, gdy
elementy sterujące odpoczywały tak długo. Przy każdej krawędzi zmienia kolor, a
ekran przyciemnia się do drugiego od dołu stopnia jasności. Nie startuje, gdy
sekwencer gra, nagranie sampla jest uzbrojone lub trwa albo działa render.
Każdy przycisk, gałka, pad lub nuta MIDI przywraca stronę i robi też swoje.
Domyślnie wyłączony.

**Screensaver art** ustawia, co się odbija: **Logo** albo **Cover**, okładka
zestawu lub keygroup wybranej ścieżki (zobacz
[Rozszerzenia i okładki](kits-and-sampling.md#rozszerzenia-i-okładki)).
Ścieżka bez okładki pokazuje logo.

## Paleta i czcionka

W **SCREEN** naciśnij **Push** na **Palette** albo **Font**, żeby pokazać
wybory jako kafelki. Obracaj kółko **Data** (albo naciskaj **−**/**+**), żeby
przechodzić między nimi. Cały ekran zmienia się w trakcie, więc widzisz każdy
na stronie. Naciśnij **Push** albo **B3 KEEP**, żeby zachować, albo
**B1 BACK**, żeby wrócić do tego, który miałeś.

Palety: NIGHT (domyślna), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY, LO-FI i
LCD. LCD wygląda jak podświetlany wyświetlacz LCD starego samplera: ciemne
litery na szaro-zielonym ekranie, bez koloru, zawsze czcionką Melodee Pixel.
Każda ścieżka zachowuje swoją rodzinę kolorów w każdej palecie, więc ścieżka 1
jest zawsze koralowa; w DAY i CANDY kolory są ciemniejsze, żeby było je widać
na jasnym ekranie. Pady zachowują własne kolory.

Czcionki: Rubik (domyślna), Inter Tight, Atkinson, Space Grotesk, IBM Plex i
Manrope oraz dwie czcionki pikselowe: Melodee Pixel i VT323. Melodee Pixel jest
rysowana tylko w całkowitych rozmiarach swojej siatki, więc jej krawędzie
zostają ostre.

![Kafelki palet](../../images/screens/settingspalette.png)

## Screen Mirror

Najprostszy sposób, na każdym firmware: otwórz **http://perfectos.local** w
przeglądarce na komputerze. Karta **Device** pokazuje na górze ekran MPC na
żywo. Nic nie trzeba ustawiać na MPC.

W **SCREEN**, z włączonym **Screen mirror**, komputer podłączony przez USB-C
może pokazać ekran MPC. Na firmware 1.3.0.12 MPC jest kamerą USB. Na firmware
1.4 wysyła zamiast tego ekran przez sieć USB-C: zobacz
[Przez sieć](#przez-sieć-firmware-14).

### Jako kamera (firmware 1.3.0.12)

Komputer podłączony przez USB-C widzi MPC jako kamerę o nazwie **MPC Sample**.
Wybierz ją w dowolnej aplikacji kamery (QuickTime Player, OBS, rozmowa
wideo), żeby pokazać ekran. Przyjmują ją komputery Mac, Windows i Linux oraz
iPady z USB-C; iPhone'y nie przyjmują kamer USB.

**Resolution** ustawia rozmiar obrazu, jaki dostaje komputer, a **Frame rate**
liczbę obrazów na sekundę (30 lub 60). Każdy rozmiar to ekran powiększony o
liczbę całkowitą, więc jego piksele zostają ostrymi kwadratami:

| Rozdzielczość | Skala | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | bez kompresji | bez kompresji |
| 640 x 480 | 2 | bez kompresji | JPEG |
| 1280 x 720 | 3, czarne pasy po bokach | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Obrazy bez kompresji są dokładne co do piksela; JPEG jest używany tam, gdzie
USB nie uniosłoby ich bez kompresji. Obrazy wychodzą w równych odstępach, około
dwóch klatek za ekranem MPC. Jeśli obraz w aplikacji wygląda miękko, wybierz
większy rozmiar: aplikacja rozciąga go wtedy mniej.

Pod wierszami, gdy jest włączone: **READY** (komputer ma kamerę), **LIVE**
(aplikacja ją pokazuje), **CARD MOUNTED** (kamera robi pauzę, gdy karta jest
zamontowana na komputerze, i wraca potem). Audio USB, MIDI i sieć na około
sekundę znikają, gdy to włączasz, wyłączasz albo zmieniasz rozdzielczość.

MPC nigdy nie odłącza kamery, gdy aplikacja ją pokazuje. Wyłączenie albo
zmiana rozdzielczości czy liczby klatek czeka wtedy, z **IN USE** pod
wierszami, aż zamkniesz kamerę w tej aplikacji. Dostęp do karty SD mówi
**CAMERA IN USE** i się nie zaczyna, a nowa częstotliwość próbkowania dociera
do komputera, gdy kamera zostanie zamknięta. Jeśli Perfect'OS restartuje, gdy
aplikacja pokazuje kamerę, obraz na chwilę się zatrzymuje i potem idzie dalej.

![Screen Mirror w SCREEN](../../images/screens/settingsmirror.png)

### Przez sieć (firmware 1.4)

Firmware 1.4 nie pozwala aplikacjom wczytać sterownika jądra kamery, więc MPC
wysyła zamiast tego ekran jako strumień wideo przez sieć USB-C:

- W przeglądarce na komputerze otwórz **perfectos.local/mirror**. Ekran
  wypełnia okno, a jego piksele zostają ostre. W rogu są kroki dla OBS i adres
  strumienia: kliknij go, żeby skopiować. Róg chowa się, gdy mysz odpoczywa;
  poruszaj myszą, żeby go przywrócić.
- W OBS dodaj **Media Source**, wyłącz **Local File** i wklej
  `http://perfectos.local:8090/stream.mjpg` jako wejście. Dla ostrych pikseli
  kliknij źródło prawym przyciskiem i wybierz **Scale Filtering** > **Point**.
  VLC otwiera ten sam adres (**File** > **Open Network**).

Z [adapterem USB Ethernet](projects-and-files.md#adapter-usb-ethernet) albo
[internetem z iPhone'a](projects-and-files.md#internet-z-iphonea) otwórz
**perfectos.local/mirror** w przeglądarce, która podała PIN. OBS i VLC nie mogą
go podać, więc potrzebują kabla USB-C.

Aplikacje, które przyjmują tylko kamery, takie jak QuickTime Player czy
rozmowa wideo, jej nie widzą. **Virtual Camera** z OBS może przekazać ją
dalej do nich.

**Resolution** i **Frame rate** działają jak wyżej; każdy rozmiar to JPEG. MPC
robi obrazy samo, tylko gdy przeglądarka albo aplikacja je pokazuje i tylko
gdy ekran się zmienił. Pod wierszami: **READY** (nikt nie ogląda) albo
**LIVE** (przeglądarka lub aplikacja to pokazuje) i adres po prawej. Nic nie
łączy się ponownie, gdy to włączasz, wyłączasz albo zmieniasz rozdzielczość:
audio USB i MIDI działają dalej.

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Wyjście i rozwiązywanie problemów](exit-and-troubleshooting.md)
