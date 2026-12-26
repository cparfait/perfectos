# Wtyczki

Previous: [Zestawy i samplowanie](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md)

Perfect'OS obsługuje wtyczki VST3, LV2, CLAP i VST2, zarówno instrumenty, jak i
efekty. Wtyczki CLAP i 64-bitowe VST2 mogą też być [MIDI FX](#wtyczki-midi-fx).
Perfect'OS gra też [moduły Schwung](#moduły-schwung), syntezatory i efekty
zrobione dla Ableton Move.

## Co działa

Wkładaj wtyczki do `PerfectOS/Plugins` na karcie (folder `Plugins` w folderze
`PerfectOS` na samej górze), w dowolnych podfolderach. Wcześniejsze wersje
czytały folder `Plugins` na samej górze karty: przenieś jego zawartość do
`PerfectOS/Plugins`. Projekty zapisane we wcześniejszej wersji znajdują swoje
wtyczki tam.

Wybór wtyczki otwiera się w `PerfectOS/Plugins` (nagłówek pokazuje
**PLUGINS**), a potem w folderze i na wierszu, na którym go zostawiłeś.
Instrumenty i efekty pamiętają każde swój folder,
a lista MIDI FX ma własną listę. Po restarcie wybór zaczyna znowu od góry.
Naciśnij **B1** (**BACK**), żeby wyjść folder wyżej, aż na górę karty, i wczytać
wtyczkę trzymaną gdziekolwiek indziej na karcie. Na górze karty nagłówek
pokazuje **CARD**, a **B1** pokazuje **CANCEL**.

Perfect'OS wczytuje wtyczki zbudowane dla procesora ARM w MPC:

- Paczki VST3 z wersją w `Contents/aarch64-linux/`.
- Paczki LV2 (foldery `.lv2`) zbudowane dla 64-bitowego Linuksa na ARM
  (aarch64).
- Wtyczki CLAP (pliki `.clap`) zbudowane dla 64-bitowego Linuksa na ARM
  (aarch64). Surge XT potrzebuje swojego folderu z danymi: połóż `SurgeXTData`
  (folder `resources/data` ze źródeł Surge XT, w tej samej wersji) obok
  `Surge XT.clap`. Bez niego Surge XT nie ma presetów ani tablic fal.
- Foldery wtyczek MPC, nazwane `Maker - VST - Name`: folder z `-mpc-sdk.zip`
  (format wtyczek Akai, z plikiem `plugin.json`) albo folder
  [Open MPC](https://open-mpc.github.io) (VST2 `.so` z plikiem
  `plugin-meta.xml`). Perfect'OS otwiera wersję 64-bitową, gdy folder ją ma, a
  jeśli nie, 32-bitową. Dane wtyczki (sample, skórki, presety) są czytane z
  karty. Wczytują się też wtyczki trzymane w `VST2 Plugins` na samej górze karty,
  gdzie czyta je MPC Sample 1.4: naciśnij **B1** (**BACK**) aż na górę karty i
  otwórz `VST2 Plugins`.
- Pliki VST2 `.so` dla 64-bitowego ARM (aarch64) albo 32-bitowego ARM (armv7).
  Wtyczki 32-bitowe działają w osobnym procesie mostu. Jeśli jedna się zawiesi,
  zatrzymuje się tylko most.

Większość komercyjnych wtyczek nie ma wersji na Linuksa ARM. Wybór pokazuje
wtyczki, które nie mogą działać, przyciemnione, razem z powodem.

Perfect'OS ma obok własnych plików biblioteki, których wtyczki często
potrzebują: libsndfile, libsamplerate i FFTW. Wtyczka, która potrzebuje innej
biblioteki, pokazuje przy otwieraniu **MISSING LIBRARY**.

Syntezatory Melodee to wtyczki Open MPC:

| Wtyczka | Brzmienie |
| --- | --- |
| **Melodee Poly** | Dwa oscylatory z synchronizacją i szumem, czterobiegunowy filtr drabinkowy, dwie obwiednie, LFO, poly mod, glide, unison, drift. Osiem głosów. |
| **Melodee PD** | Phase distortion z ośmioma kształtami fali, dwie linie, obwiednie DCW i DCA. Osiem głosów. |
| **Melodee Chip** | Głos chip z ring i sync, LFO szerokości impulsu, crush i filtr wielotrybowy. Sześć głosów. |

Każdy ma presety fabryczne, reakcję na nacisk padu i własną macierz modulacji.
Są do pobrania za darmo: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) i
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). Z każdego wydania pobierz plik
`-mpc-sample.zip` i skopiuj go do `PerfectOS/Plugins`. Przy następnym otwarciu
wyboru wtyczek Perfect'OS rozpakuje go, usunie zip i wyświetli folder wtyczki
(na przykład `Ellic Studio - VST - Melodee Poly`). Zip, którego nie da się
rozpakować, zostaje, przyciemniony, z napisem **Won't unzip** (albo **Card
full**, gdy na karcie nie ma na niego miejsca). Zipy w innych folderach na
karcie zostają, jak są. Inne wydania wtyczek MPC instalują się tak samo:
skopiuj ich `-mpc-sdk.zip` do `PerfectOS/Plugins`.

Żeby zainstalować wtyczkę bez wyjmowania karty, połącz MPC z komputerem kablem
USB-C i otwórz **http://perfectos.local** (albo **http://192.168.155.1**), gdy
Perfect'OS działa. Na **Urządzenie** upuść `-mpc-sample.zip` na **Plug-ins** i
naciśnij **Zainstaluj**. Perfect'OS rozpakuje go do `PerfectOS/Plugins`, a
nagłówek pokaże **Zainstalowano**. Otwarty wybór wtyczek wyświetla ją od
razu. Żeby usunąć wtyczkę, naciśnij przycisk usuwania na jej wierszu pod
**Zainstalowane**. Ta sama strona aktualizuje Perfect'OS: upuść zip wydania na
**Aktualizacja**, naciśnij **Wyślij**, a potem naciśnij **INSTALL** na MPC. Jej karty
**Pierwsze kroki** i **Instrukcja** zawierają tę instrukcję.

Nowa wersja wtyczki, której używa ścieżka, przejmuje jej miejsce sama.
Skopiuj ją na stary plik na karcie (z tej strony, przez dostęp do karty albo
jakkolwiek inaczej), a chwilę po końcu kopiowania Perfect'OS otworzy ją jeszcze
raz, z dźwiękiem, jaki miała. Nagłówek pokazuje nazwę wtyczki i **RELOADED**.
Ta ścieżka milczy, dopóki wtyczka się otwiera. Perfect'OS patrzy tylko na
własny plik wtyczki (bibliotekę paczki), nie na foldery obok niego: po ich
zmianie wybierz wtyczkę jeszcze raz przyciskiem **SAMPLE SELECT**.

### Pobierz więcej wtyczek

Perfect'OS pobiera wtyczki z listy Ellic Studio: syntezatory Melodee, MPC
Plaits, Neural Amp Modeler i efekty GreasyCratez z ich panelami. Lista jest
podpisana, a Perfect'OS sprawdza podpis i każde pobranie, zanim cokolwiek
zainstaluje.

Potrzebna jest karta w MPC i internet: przez komputer (zobacz
[Udostępnij internet komputera](#udostępnij-internet-komputera)), przez
[adapter USB Ethernet](projects-and-files.md#adapter-usb-ethernet) albo przez
[iPhone'a](projects-and-files.md#internet-z-iphonea).

**Na MPC** otwórz wybór wtyczek dla miejsca na instrument albo efekt. Główna
lista kończy się wierszem **Get more**. Wciśnij na nim enkoder: MPC pokaże
wtyczki do tego miejsca. Efekty GreasyCratez są w folderze **GreasyCratez**.

![Get more, trwa pobieranie](../../images/screens/getmore.png)

- Obracaj enkoder, żeby przejść po liście. Wciśnij go, żeby poczytać o
  wtyczce; wciśnij jeszcze raz, żeby wrócić.
- **B3** (**INSTALL**) instaluje wtyczkę, gdy utwór gra. Jej wiersz pokazuje,
  ile już zrobiono.
- Po instalacji **B3** pokazuje **LOAD**: wczytuje wtyczkę w miejsce, dla
  którego otworzyłeś wybór.
- **B3** pokazuje **UPDATE**, gdy jest inna wersja. Pliki, które dodałeś do
  folderu wtyczki, zostają.
- **B2** (**REMOVE**) usuwa wtyczkę z karty, gdy potwierdzisz. Pytanie mówi,
  czy dodane przez ciebie pliki zostają, czy też znikają. Znikają razem z
  wtyczką, którą sam skopiowałeś na kartę. Jeśli pytanie mówi, że zostają, a
  karta się zmieni, zanim potwierdzisz, tak że by zniknęły, nic nie jest
  usuwane: MPC mówi **Card changed** albo **Not removed**. Naciśnij **B2**
  jeszcze raz.
- **B1** (**BACK**) wraca.

**W przeglądarce** otwórz **http://perfectos.local** i kliknij **Więcej wtyczek** (Get more),
potem **Ellic Studio**. Szukaj albo kliknij **Instruments**, **Effects**,
**GreasyCratez**, **Installed** lub **Updates**, żeby zawęzić listę.
**Install**, **Update** i **Remove** robią to samo co na MPC, a **Update all**
instaluje aktualizacje, oprócz wtyczek, które sam skopiowałeś na kartę: przy
każdej z nich kliknij **Update**. Wtyczkę wczytaj na MPC, z wyboru wtyczek.

Jeśli wiersz mówi **Its panel is missing**, efekt działa bez własnego ekranu.
Kliknij **Install again**, żeby pobrać panel; na MPC wciśnij enkoder na
wtyczce i naciśnij **B3** (**INSTALL AGAIN**).

**Aktualizacja używanej wtyczki.** Chwilę po aktualizacji Perfect'OS otwiera
wtyczkę od nowa, z jej ustawieniami, a nagłówek pokazuje jej nazwę i
**RELOADED**. Gdy się otwiera, ścieżka, która nią gra, milczy, a efekt
przepuszcza dźwięk bez zmian.

**Usunięta wtyczka w użyciu.** Otwarty projekt gra wtyczką dalej, dopóki nie
musi jej otworzyć od nowa, na przykład gdy wczytasz projekt jeszcze raz. Wtedy
jej miejsce zostaje i pokazuje **NOT INSTALLED**: instrument milczy, efekt
przepuszcza dźwięk bez zmian. Projekt zachowuje ustawienia wtyczki. Zainstaluj
ją ponownie i wczytaj projekt jeszcze raz, żeby ją odzyskać.

Bez internetu lista to ta, którą MPC czytał ostatnio, z informacją, jak jest
stara.

## Instrumenty-wtyczki

1. Wybierz pustą ścieżkę przez **PAD BANK** + pad. Stage pokazuje rodzaje
   ścieżek. Nowy projekt otwiera się na ścieżce 1 z rodzajami ścieżek.
2. Obróć enkoder do **Plugin** i wciśnij go. Otwiera się wybór wtyczek.
3. Obróć enkoder do wtyczki i wciśnij, żeby ją wczytać.

![Wybór wtyczek](../../images/screens/plugins.png)

Wybór oznacza każdą wtyczkę jej formatem (VST3, LV2, CLAP, VST2, ARMV7,
SCHWUNG) i
pokazuje klawiaturę dla instrumentów albo suwaki dla efektów. Haczyk oznacza
wczytaną wtyczkę. Paczka z wieloma wtyczkami jest jednym wierszem z liczbą;
wciśnij, żeby ją otworzyć. **K1** skacze po liście.

**ERASE** usuwa z karty wtyczkę albo folder pod kursorem. Perfect'OS najpierw
pyta (**B3 DELETE**, **B1 CANCEL**), a cofnięcie tego nie przywróci. Wtyczka
używana przez otwarty projekt nie zostanie usunięta. Żeby usunąć wtyczkę razem
z jej danymi (Surge XT z jego patchami), usuń jej folder. Na liście MIDI FX
**ERASE** na wierszu ze szpilką tylko zdejmuje wtyczkę z listy (zobacz
[Wtyczki MIDI FX](#wtyczki-midi-fx)).

**Stopped Perfect'OS** na wierszu: Perfect'OS zatrzymał się, gdy wybór patrzył
na tę wtyczkę. Wybór nie otwiera jej już sam. Wciśnięcie nadal ją wczytuje.
Jeśli się otworzy, wiersz wygląda jak przedtem.

![Paczka wtyczek, otwarta](../../images/screens/pluginsbundle.png)

Żeby zmienić wtyczkę ścieżki, naciśnij **SAMPLE SELECT** na ścieżce.

Na stronie **PRESETS** w Stage **K1**–**K3** to **FILTER**, **ECHO** i **SPACE**
na każdej wtyczce (zobacz
[Stage na ścieżce z wtyczką](instrument-and-midi-tracks.md#stage-na-ścieżce-z-wtyczką)).

**EDIT**: gdy wybierzesz wtyczkę, Stage otwiera się na **EDIT**, ostatniej
stronie pod **B1**. Wtyczka, która rysuje własny ekran, pokazuje go na
**PANEL**, pierwszej stronie pod **B1**, a Stage przechodzi tam, gdy tylko
wtyczka jest otwarta (zobacz [Własny ekran wtyczki](#własny-ekran-wtyczki)).

![EDIT: parametry wtyczki](../../images/screens/pluginedit.png)

- Strona pokazuje parametry wtyczki w rzędach po trzy, każdy nad swoim
  potencjometrem: **K1**, **K2**, **K3**. Rząd, który obracają gałki, jest
  uniesiony, w ich kolorach. Gałka, która jeszcze nie doszła do wartości
  parametru, jest blada, z białą kropką tam, gdzie gałka stoi.
- Parametry wtyczki są podzielone na strony, nazwane w lewym górnym rogu;
  kropki po prawej pokazują, która strona jest otwarta. Strony są własne
  wtyczki (karty skórki wtyczki Open MPC, strony wtyczki CLAP), a potem jej
  grupy parametrów.
- Obróć enkoder, żeby przejść do następnego rzędu po trzy. Naciśnij **−** /
  **+**, żeby przejść do strony przed albo po.
- Strona z obwiednią (attack, decay, sustain, release) albo filtrem (cutoff i
  rezonans) rysuje ją nad rzędem.
- Plik strony ustawia strony ręcznie: które parametry, ich kolejność, krótsze
  nazwy i obrazek. Połóż go w `PerfectOS/Plugin Pages/` na karcie; niektóre
  wtyczki przynoszą własny, a Perfect'OS ma jeden dla Neural Amp Modeler.
  Format opisują [Pliki stron wtyczek](../../PLUGIN_PAGES.md).
- Plik strony może przynieść skórkę: własną grafikę autora dla strony, z
  gałkami i suwakami obracającymi się razem z wartościami. Na kontrolkach,
  którymi obracają **K1**–**K3**, biała kropka pokazuje, gdzie stoi gałka,
  dopóki nie dojdzie do wartości. Settings > SCREEN > **Plug-in screens**
  wyłącza skórki i własne ekrany wtyczek dla wszystkich wtyczek.
- **SHIFT** + enkoder przesuwa ostatnio obrócony parametr o jedną z jego
  własnych wartości.
- **ERASE** + gałka ustawia jej parametr z powrotem na domyślny wtyczki.
- Przytrzymaj **SHIFT** na **PRESETS**, **PANEL** albo **EDIT**, żeby dostać
  przyciski samej wtyczki. **SHIFT** + **B1** (**PLUG-INS**) otwiera wybór,
  tak jak **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) otwiera presety
  wtyczki, jeśli je ma. Wybranie innej wtyczki w wyborze od razu zastępuje
  używaną, na ścieżce albo w miejscu na efekt. **SHIFT** + **−** (cofnij)
  przywraca starą, z jej ustawieniami.
- Każda wtyczka słyszy Play i Stop Perfect'OS, tempo i miejsce w utworze, więc
  jej własny sekwencer gra tylko wtedy, gdy gra Perfect'OS. **SHIFT** + **B3**
  (**TRANSPORT**) ustawia, czy wtyczka słyszy Play i Stop. Jego światło jest
  domyślnie zapalone. Wyłącz je dla wtyczki z własnym sekwencerem albo
  arpeggiatorem, żeby grały ją tylko nuty ścieżki. Nadal podąża za tempem.

**Presets**: obróć enkoder do presetu i wciśnij, żeby go wczytać. Strona
zostaje otwarta, więc możesz zagrać każdy preset po kolei. **K1**–**K3** nadal
ustawiają trzy parametry pokazane na **EDIT**. **B1** wraca. Wciśnij enkoder na
stronie **PRESETS** w Stage albo naciśnij **SHIFT** + **B2**, żeby otworzyć tę
samą listę. Każde wczytanie presetu to jeden krok cofania: **SHIFT** + **−**
(cofnij) przywraca dźwięk sprzed niego, razem ze zmianami zrobionymi ręcznie,
gdy wtyczka otworzy się ponownie.

![Presety wtyczki](../../images/screens/pluginpresets.png)

Wtyczka, która trzyma presety w folderach (większość wtyczek CLAP), wyświetla
najpierw foldery, każdy z liczbą presetów w nim. Wciśnij, żeby otworzyć folder;
**B1** wychodzi z niego. Haczyk oznacza wczytany preset i folder, w którym
leży. Lista otwiera się w folderze ostatnio wybranego presetu.

![Presety w folderach](../../images/screens/pluginpresetfolders.png)

Wtyczki LV2 też wyświetlają swoje presety. Własne pliki presetów folderu
wtyczki MPC (pliki `.xpl` w jego folderze `Presets`) pojawiają się po
programach wtyczki, w folderze **Presets**, albo na górze, gdy wtyczka nie ma
własnych programów. Plik presetu o tej samej nazwie co jeden z programów
wtyczki nie jest wyświetlany dwa razy. Presety wtyczki CLAP i pliki presetów
wtyczki MPC pokazują się chwilę po jej wczytaniu; do tego czasu strona pisze
**LOOKING**. Za pierwszym razem Perfect'OS czyta każdy plik presetu, co trwa
chwilę dla wtyczki z tysiącami. To, co przeczytał, trzyma w
`PerfectOS/Plugin Data/.cache`, więc później czyta tylko nowe albo zmienione
pliki.

Projekt zapisuje stan każdej wtyczki, więc presety i zmiany wracają, gdy
wczytasz projekt.

## Wtyczki automatów perkusyjnych

Wtyczka automatu perkusyjnego, która nazywa swoje głosy (na przykład automaty
perkusyjne Open MPC), ustawia pady swojej ścieżki na **Drums**: pad 1 banku A
gra nutę 36, układ drum rack z MPC i większości DAW. Każdy pad pokazuje głos,
który gra. Dla każdej innej wtyczki perkusyjnej ustaw **K3** na Drums w
**Keys**.

![Keys z układem Drums](../../images/screens/keysdrums.png)

## Efekty-wtyczki

Na łańcuchu efektów (zobacz [Łańcuchy efektów](mixer-and-effects.md#łańcuchy-efektów))
otwórz wybór efektu i wybierz ostatnią rodzinę, **Plug-ins**. Wtyczki przyjmują
łańcuchy ścieżki, submiksu, busa, wejścia, master i pętli.

![Efekt-wtyczka na łańcuchu ścieżki](../../images/screens/rackplugin.png)

Wciśnij enkoder na miejscu efektu-wtyczki, żeby otworzyć jego kartę.
**PRESETS** otwiera jego presety, jeśli je ma. **TRANSPORT** działa tak jak
**SHIFT** + **B3** na Stage ścieżki z wtyczką. Własny łańcuch padu zestawu i
Knob FX nie przyjmują wtyczek.

Efekt-wtyczka, który rysuje własny ekran, rysuje go zamiast tego pod miejscami
(zobacz [Własny ekran wtyczki](#własny-ekran-wtyczki)).

Pętla, echo albo pogłos w efekcie-wtyczce wybrzmiewa dalej po zatrzymaniu
utworu. Naciśnij **STOP** jeszcze raz, żeby to uciąć.

![Karta efektu-wtyczki](../../images/screens/rackpluginsheet.png)

### Sidechain

Efekt-wtyczka z wejściem sidechain może słyszeć tam inną ścieżkę albo bus, na
przykład dynamiczny EQ na ścieżce 3, który idzie za stopą na ścieżce 1.

1. Otwórz parametry efektu-wtyczki.
2. Obróć kółko za ostatni wiersz, na stronę **SIDECHAIN**.
3. Obróć **K1**, **KEY**: **Off**, ścieżka 1-16 albo bus A-D.

Klucz słychać tak jak w Compressorze z kluczem: ścieżkę tak, jak wychodzi ze
swojego łańcucha i poziomu, bus po jego łańcuchu. Gdy **KEY** to **Off**,
wejście sidechain milczy.

| Format | Wejście sidechain |
| --- | --- |
| CLAP | Drugie wejście audio |
| Efekt VST2 z czterema wejściami, także 32-bitowy | Wejścia 3 i 4 |
| VST3, LV2 | Jeszcze nie ma |

## Wtyczki MIDI FX

Wtyczka może być jednym z [MIDI FX](instrument-and-midi-tracks.md#midi-fx)
ścieżki. Dostaje nuty ścieżki i przekazuje dalej nuty do zagrania. Może je
zmieniać, dodawać do nich albo grać własne.

1. Na Stage zestawu albo ścieżki z wtyczką, keygroup lub MIDI naciskaj **B2**,
   aż pokaże się **MIDI FX**.
2. Wciśnij enkoder na **+**.
3. Obróć enkoder do **Plug-ins** i wciśnij. Otwiera się lista MIDI FX.
4. Obróć enkoder do wtyczki i wciśnij, żeby ją wczytać. **B1** (**CANCEL**)
   zamyka listę.

![Lista MIDI FX](../../images/screens/pluginsmidifx.png)

Lista zawiera wtyczki z `PerfectOS/Plugins`, które mówią o sobie, że są MIDI
FX. Za pierwszym razem Perfect'OS otwiera wtyczki z karty, żeby je znaleźć, co
trwa około 5 sekund. Wiersze pojawiają się w miarę znajdowania. Później otwiera
tylko nowe i zmienione.

**ALL PLUG-INS**, ostatni wiersz, otwiera folder `Plugins`, dla MIDI FX, którego
nie ma na liście. Wtyczka wybrana tam jest dodawana do listy, ze szpilką.
**ERASE** na wierszu ze szpilką zdejmuje wtyczkę z listy. Plik zostaje na
karcie. **ERASE** na wierszu bez szpilki usuwa wtyczkę z karty i pyta o to
najpierw. Wtyczka używana przez projekt nie zostanie usunięta, tak samo jak
jedna z kilku w paczce.

Wtyczki CLAP i 64-bitowe VST2 działają jako MIDI FX. Wtyczki VST3, LV2 i
32-bitowe VST2 jeszcze nie. **ALL PLUG-INS** pokazuje je przyciemnione.

![Własny ekran wtyczki MIDI FX pod miejscami](../../images/screens/stagemidifxplugin.png)

Wtyczka, która rysuje własny ekran, rysuje go pod miejscami. Każda inna pokazuje
swoje parametry, po trzy naraz. Obróć enkoder po następne trzy.

| Sterowanie | Działanie |
| --- | --- |
| **K1**–**K3** | Trzy parametry na ekranie |
| **SHIFT** + **K1**–**K3** | Drugie wartości wtyczki, jeśli jej ekran je ma; w przeciwnym razie te same trzy |
| Wciśnięcie enkodera | Pełna strona wtyczki. Naciśnij **B2**, żeby ją zamknąć. |
| **SHIFT** + wciśnięcie enkodera | Karta: **CHANGE**, **PRESETS** (gdy wtyczka je ma), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** (krótko) | Wtyczka wyłączona albo włączona |
| **ERASE** (krótko) | Usuń wtyczkę z łańcucha |

Na jej pełnej stronie enkoder, jego wciśnięcie i **−** / **+** należą do
wtyczki. Na pełnej stronie modułu Schwung także **SHIFT** + wciśnięcie enkodera
należy do modułu: kartę otwieraj ze strony MIDI FX. Strona może też przyjmować krótkie **MUTE** i **ERASE** i zapalać pady
(pady zestawu zachowują własne światła). Pady nadal grają ścieżkę. Wtyczka bez
własnego ekranu pokazuje tam swoje strony parametrów, a wciśnięcie zamyka
stronę.

**TRANSPORT** ustawia, czy wtyczka słyszy Play i Stop, tak jak **SHIFT** +
**B3** na ścieżce z wtyczką.

- Wtyczka może grać własne nuty, także gdy Perfect'OS jest zatrzymany. Stop
  kończy nuty, które brzmią; wtyczka, która nie podąża za Stop, może zacząć
  nowe po nim. **BYPASS**, **REMOVE** albo wyciszenie ścieżki je uciszają.
- Na zestawie wtyczka gra pady (zobacz
  [MIDI FX na zestawach](instrument-and-midi-tracks.md#midi-fx-na-zestawach)).
- Na ścieżce MIDI z ujemnym **DELAY** własne nuty wtyczki mogą wychodzić mniej
  wcześnie niż nuty klipu.
- Wtyczka, która nie wysyła nut, wycisza ścieżkę. Robi tak instrument albo
  efekt audio wybrany z **ALL PLUG-INS**.
- Wtyczka, której nie ma na karcie albo która się nie otwiera, przepuszcza nuty
  bez zmian. Projekt zachowuje jej ustawienia.
- Wtyczka MIDI FX działa z częstotliwością próbkowania Perfect'OS. Wtyczka MPC,
  która liczy własny czas na 44,1 kHz, działa za szybko przy 48 albo 96 kHz.
  Ustaw Settings > AUDIO > **Sample rate** na 44.1 kHz.

Dla twórców wtyczek: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
w Sample Plugin SDK ma trzy przykłady: Octaver, Pulse i Drum Euclid, który gra
zestaw.

## Wtyczki, które Perfect'OS ma w komplecie

Gdy Perfect'OS startuje po raz pierwszy z kartą, kładzie te darmowe wtyczki w
`PerfectOS/Plugins`. Nie ma nic do pobrania.

| Wtyczka | Do czego służy |
| --- | --- |
| **SLIP** (instrument) | Scratchuj sampel faderem. |
| **Orbit** (instrument) | Jeden pad gra cały akord: 100 stylów, arpeggia, strumy. Nie trzeba sampli. |
| **Melodee Poly** (instrument) | Syntezator w stylu analogowym do basów i padów, z presetami. |
| **Melodee PD** (instrument) | Syntezator phase distortion: basy, pianino elektryczne, smyczki. |
| **Melodee Chip** (instrument) | Dźwięki konsol do gier. |
| **hdslave MoonBass** (instrument) | Syntezator basowy. |
| **hdslave TB-MPC-3-P-0** (instrument) | Acidowa linia basu, która pisze się sama, w folderze `hdslave TB-303`. |
| **Rhythm Slicer** (efekt) | Tnie trzymany dźwięk albo pętlę na rytm: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (efekt) | Looper z maksymalnie ośmioma warstwami, cofaniem i starzeniem taśmy. |
| **Neural Amp Modeler** (efekt) | Zapisy wzmacniaczy gitarowych (zobacz [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (efekty) | Saturator, pasek kanału, kompresor busa i więcej (zobacz [HS Effects](#hs-effects)). |

- Folder wtyczki, który usuniesz, nie wraca, a ten, który już tam położyłeś, nie
  jest zastępowany. Aktualizacja Perfect'OS przynosi nowsze wersje.
- Licencja i instrukcja każdej wtyczki są w jej folderze. To dzieło ich
  autorów: Perfect'OS nie jest przez nich stworzony ani popierany.

Żeby scratchować przez **SLIP**:

1. Wczytaj **SLIP** na ścieżkę z wtyczką. Na początku jest pusty.
2. Zagraj w pad, wciśnij enkoder, wybierz plik WAV i wciśnij jeszcze raz, żeby
   wczytać go na ten pad.
   W przeglądarce każdy WAV gra, gdy się na nim zatrzymasz.
3. Naciśnij **SHIFT** + pad 9 i obróć enkoder do **Mod Wheel**: fader go
   zachowa (**B2** by go zwolnił). Jeśli fader jest wyłączony, **B3** go włącza.
   **SHIFT** + pad 9 zamyka stronę.
4. Przytrzymaj pad i ruszaj faderem.

Perfect'OS kładzie też **GeneralUser GS** w `PerfectOS/Samples/Instruments`,
SoundFont autorstwa S. Christiana Collinsa ze 128 instrumentami General MIDI i
zestawami perkusyjnymi. Otwórz go w przeglądarce jak folder i wczytaj preset na
ścieżkę keygroup.

## HS Effects

**HS Effects** to studyjne efekty
HenrySkillz D.S.B (Drums. Sample. Bass.), autorstwa Henry Skillz, na licencji
MIT. Należą do nich HS Saturator, HS Channel Strip, HS Bus Compressor, HS Pump,
HS Heat, HS Para EQ, HS Crush, HS Bass Focus i HS Tube Strip.

Przy starcie Perfect'OS kopiuje `HS Effects.clap` do `PerfectOS/Plugins` na
karcie, jeśli jeszcze go tam nie ma albo jeśli kopia tam ma inny rozmiar
(starsza). Efekty znajdziesz razem z innymi efektami-wtyczkami: na łańcuchu
efektów, w rodzinie **Plug-ins** wyboru efektu.

Perfect'OS nie jest stworzony ani popierany przez Henry Skillz. Skąd pochodzi HS
Effects, opisuje `THIRD_PARTY.md` w źródłach.

## Własny ekran wtyczki

Niektóre wtyczki rysują własną stronę na MPC Sample. Perfect'OS zachowuje
**B1**–**B3** i niczego nie rysuje nad gałkami wtyczki: wtyczka pokazuje, gdzie
stoi gałka, dopóki nie dojdzie do wartości. **K1**–**K3** obracają trzy
parametry, które wtyczka nazywa. Przy włączonym Knob FX **K1**–**K3** zostają
gałkami wtyczki na jej pełnej stronie i wracają do Knob FX, gdy ją opuścisz.

- **Na ścieżce z wtyczką**: na Stage **B1** przechodzi przez **PANEL** (jej
  strona), **PRESETS**, **EDIT** (strony parametrów Perfect'OS). **PANEL** jest
  pierwszy: ścieżka otwiera się na własnej stronie wtyczki, z presetami i
  wszystkim, gdy wybierzesz wtyczkę i gdy wrócisz na ścieżkę. Na jej stronie
  enkoder, jego wciśnięcie i **−** / **+** należą do wtyczki. Strona z własną
  listą (łańcuch efektów wewnątrz wtyczki) może też przyjmować krótkie **MUTE**
  i **ERASE**: **MUTE** wyłącza albo włącza zapaloną pozycję, **ERASE** ją
  usuwa, a **ERASE** świeci, gdy może. Trzymany razem z padami **MUTE** nadal
  wycisza ścieżki. Wtyczka może też sama zapalać pady, na przykład żeby
  pokazać, które pady mają sampel; własne zadania padów Perfect'OS (trzymany
  **MUTE**, Pad FX, pady **SHIFT**) świecą jak zawsze.

![PANEL: własna strona wtyczki](../../images/screens/stagepluginpanel.png)

- **Jako efekt**: na łańcuchu wtyczka rysuje wszystko pod miejscami, bez
  kafelków. Wciśnięcie otwiera jej pełną stronę; **B3** albo **SHIFT** +
  wciśnięcie wraca (na stronie modułu Schwung samo **B3**). **SHIFT** + **B3** (**OPTIONS**) otwiera kartę miejsca, jak
  na każdym efekcie ścieżki, submiksu, busa, pętli albo master.

![Własny pasek efektu-wtyczki](../../images/screens/rackpluginscreen.png)

![Wciśnięcie: jej pełna strona](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** wyłączone: własne strony Perfect'OS dla
  każdej wtyczki.

Stroną modułu Schwung (jego menu, listami i do ośmiu gałek) steruje się
przyciskami MPC, na **PANEL**, na pełnej stronie efektu i MIDI FX:

| Sterowanie | Działanie |
| --- | --- |
| Enkoder | Następna strona; w menu albo liście następny wiersz |
| Wciśnięcie enkodera | Otwiera to, co pod nim: menu, listę, sekcje strony |
| **B1** | **BACK**, gdy otwarte jest menu, lista albo sekcje: poziom wyżej. Na samej górze **B1** ma swoje zwykłe zadanie. |
| **K1**–**K3** | Trzy gałki strony. Kafelki pod stroną je nazywają; znaczniki pokazują, które trzy: 1–3, 4–6, 7–8. Potencjometr najpierw łapie wartość, potem ją zmienia. W liście potencjometr ją przewija. Na pliku potencjometr otwiera pliki z jego folderu, a ten, na którym stoi, wczytuje się sekundę po tym, jak potencjometr stanie. |
| **−** / **+** | Trzy wcześniejsze albo następne, na stronie lub na rysowanej stronie otwartej wciśnięciem; za ostatnimi następna strona (przed pierwszymi poprzednia). W menu albo liście wiersz. |
| **SHIFT** + enkoder, wciśnięcie, **K1**–**K3** | Własne funkcje modułu z **SHIFT** |

Nazwa, o którą pyta strona, wyszukiwanie albo nazwa presetu, otwiera ekran
nazywania Perfect'OS: **OK** oddaje nazwę stronie, **CANCEL** zostawia ją bez
zmian. Tekst, którego ekran nazywania nie zmieści w całości (litera z akcentem
albo więcej niż 31 znaków), otwiera zamiast tego klawiaturę modułu, więc nigdy
nie zostaje ucięty. Zapis do My Presets nadal używa klawiatury modułu: enkoder
wybiera literę, wciśnięcie ją wpisuje, **B1** anuluje.

Dla twórców wtyczek: [Plug-in screens](../../PLUGIN_SCREENS.md).

### Ekran instalowany osobno od wtyczki

Ekran towarzyszący daje wtyczce VST2 własną stronę bez zmieniania wtyczki.
Zainstaluj zip ekranu tak jak wtyczki: na **Plug-ins** pod
**http://perfectos.local** albo skopiowany do `PerfectOS/Plugins/`. Perfect'OS
kładzie folder ekranu w `PerfectOS/Plugin Screens/` na karcie. Zip z wtyczką i
jej ekranem instaluje oba. Możesz też skopiować foldery tam samemu.

- Pokazuje się na **PANEL** tak jak własny ekran wtyczki, gdy wtyczka nie ma
  własnego.
- Perfect'OS sprawdza, czy ekran jest dla tej wtyczki i czy każdy używany
  parametr jest tam, gdzie ekran go oczekuje. Gdy któryś nie jest, Perfect'OS
  pokazuje własne strony i pisze dlaczego w `PerfectOS/Plugin Screens/problems.txt`.
- Ekran, który przestaje działać, jest zamykany: wracają strony Perfect'OS z
  komunikatem, a wtyczka gra dalej.
- Usuń folder ekranu, żeby wrócić do stron Perfect'OS. Projekty nigdy nie
  potrzebują ekranu.

Dla twórców ekranów: [Ekrany towarzyszące](../../PLUGIN_COMPANIONS.md).

## Moduły Schwung

[Schwung](https://github.com/charlesvestal/schwung) to system modułów dla
Ableton Move. Jego syntezatory, efekty audio i efekty MIDI grają w Perfect'OS.
Instaluj je na samym MPC, z **Get more** w wyborze wtyczek albo z karty **Get
more** strony w przeglądarce, a potem wybieraj tak jak wtyczkę.

### Instalacja modułu

1. Połącz MPC z komputerem przez USB-C i udostępnij MPC internet komputera
   (zobacz [Udostępnij internet komputera](#udostępnij-internet-komputera)).
2. Otwórz **http://perfectos.local** i kliknij **Więcej wtyczek** (Get more), potem **Schwung**.
   Karta pokazuje katalog Schwung.
3. Szukaj albo kliknij **Synths**, **Audio FX**, **MIDI FX**, **Installed** lub
   **Updates**, żeby zawęzić listę.
4. Kliknij **Install**. Moduły, których wymaga, instalują się najpierw.

MPC instaluje po jednym module, na kartę, a karta w przeglądarce pokazuje, ile
już zrobiono. Możesz w tym czasie zamknąć stronę i grać dalej: instalowanie,
aktualizowanie i usuwanie modułów nie zatrzymuje utworu. Moduły instalują się
tylko wtedy, gdy karta jest w MPC, nie gdy SD card access pożycza ją
komputerowi.

- **Update** instaluje nowszą wersję modułu, **Update all** wszystkich. Pliki,
  które dodałeś do folderu modułu, zostają.
- **Remove** usuwa folder modułu z karty, razem z dodanymi przez ciebie
  plikami, gdy potwierdzisz. Moduł, którego potrzebuje inny zainstalowany
  moduł, zostaje: usuń najpierw tamten. Projekt otwarty z tym modułem gra nim
  dalej, dopóki go nie zamkniesz. Otwarty ponownie, projekt trzyma miejsce
  modułu, ciche, z **NOT INSTALLED**: zainstaluj moduł ponownie i otwórz
  projekt jeszcze raz, żeby odzyskać go z ustawieniami.
- **Check again** czyta katalog od nowa. Bez internetu karta pokazuje katalog,
  który MPC czytał ostatnio, i jak jest stary.

Internet jest potrzebny, żeby moduły znaleźć i zainstalować, nie żeby grały.
Moduł, który sam korzysta z internetu, jak Radio Garden, potrzebuje internetu
komputera, gdy gra.

**Install from a file**, pod listą, przyjmuje archiwum modułu (`.tar.gz` albo
`.tgz`) pobrane na komputer: upuść je na stronę albo kliknij, żeby wybrać. MPC
nie potrzebuje do tego internetu. Moduły, których ten wymaga, nie przychodzą z
nim: zainstaluj je też.

### Instalacja z MPC

Folder **Schwung** w wyborze wtyczek kończy się wierszem **Get more**, nawet
zanim zainstalujesz jakikolwiek moduł. Wciśnij na nim enkoder: MPC pokaże
moduły Schwung do miejsca, dla którego otworzyłeś wybór. Instrument ścieżki
pokazuje syntezatory, miejsce na efekt efekty audio, miejsce MIDI FX efekty
MIDI. Zainstalowane moduły też są na liście, a na jej końcu te, które nie mogą
działać w tym miejscu, na przykład działające tylko na Move.

- Obracaj enkoder, żeby przejść po liście. Wciśnij go, żeby poczytać o module:
  co robi, kto go zrobił, jego wersja i czego potrzebuje (twoich plików,
  własnego Pythona i jego rozmiaru, innego modułu, który instaluje najpierw).
  Obracaj enkoder, żeby czytać dalej; wciśnij jeszcze raz, żeby wrócić.
- **B3** (**INSTALL**) instaluje moduł. Jego wiersz pokazuje, ile już zrobiono
  (**Downloading 1.3 of 3.4 MB**, potem **Installing**). Utwór gra dalej.
  Instaluj w tym czasie inne: czekają na swoją kolej (**Queued**). Możesz też
  wyjść z listy; nagłówek mówi **Installing**, aż skończy.
- Po instalacji ten sam przycisk pokazuje **LOAD**: wczytuje moduł w miejsce,
  dla którego otworzyłeś wybór. Nic nie wczytuje się samo.
- **B3** pokazuje **UPDATE** przy module, który ma nowszą wersję.
- **B2** (**REMOVE**) usuwa zainstalowany moduł z karty, gdy potwierdzisz.
  Moduł potrzebny innemu zainstalowanemu modułowi zostaje: MPC mówi któremu,
  usuń najpierw tamten. Projekt grający modułem działa dalej jak po usunięciu
  na stronie w przeglądarce.
- **B1** (**BACK**) wraca do wyboru.

Moduł, który działa tylko na Move albo nie działa na MPC, jest wyszarzony i po
otwarciu mówi dlaczego. Nie ma przycisku instalacji.

Bez internetu lista to katalog, który MPC czytał ostatnio, z informacją, jak
jest stary. **INSTALL** mówi wtedy, jak MPC łączy się z siecią: z podłączonym
kablem USB i komputerem udostępniającym internet (niżej). **TRY AGAIN** pyta
jeszcze raz. Gdy żaden katalog nie był jeszcze czytany, lista pokazuje te same
kroki.

Bez karty **Get more** mówi **Needs a card**: moduły są trzymane na karcie.

### Udostępnij internet komputera

MPC nie ma Wi-Fi: łączy się z internetem przez komputer, do którego jest
podłączony przez USB-C. Włącz udostępnianie raz. Karta **Get more** pokazuje te
kroki, gdy MPC nie ma internetu.

Udostępniaj tylko sieci USB MPC: nie jednocześnie do Wi-Fi i nie jako mostek.
Każde urządzenie w sieci, której udostępniasz, mogłoby dostać się do MPC.

**macOS**

1. Otwórz **Ustawienia systemowe**, potem **Ogólne**, potem **Udostępnianie**.
2. Kliknij **i** obok **Udostępnianie Internetu**.
3. W **Udostępniaj połączenie z** wybierz, jak twój Mac łączy się z siecią, na
   przykład Wi-Fi.
4. W **Do urządzeń używających** włącz tylko sieć USB, która pojawiła się po
   podłączeniu MPC.
5. Kliknij **Gotowe**, potem włącz **Udostępnianie Internetu**.

**Windows**

1. Naciśnij Windows+R, wpisz `ncpa.cpl` i naciśnij Enter.
2. Kliknij prawym przyciskiem połączenie, przez które komputer jest w sieci, na
   przykład Wi-Fi, i wybierz **Właściwości**.
3. Na karcie **Udostępnianie** zaznacz **Zezwalaj innym użytkownikom sieci na
   łączenie się poprzez połączenie internetowe tego komputera**. Nie używaj
   **Mostkuj połączenia**.
4. Jeśli pyta o **Połączenie sieci domowej**, wybierz sieć USB, która pojawiła
   się po podłączeniu MPC. Kliknij **OK**.

**Linux**

1. Otwórz ustawienia sieci i znajdź połączenie przewodowe, które pojawiło się
   po podłączeniu MPC (`nm-connection-editor` pokazuje je na większości
   pulpitów).
2. W ustawieniach **IPv4** ustaw metodę na **Współdzielone z innymi
   komputerami** i zapisz.
3. Wyłącz i włącz to połączenie albo odłącz kabel i podłącz go z powrotem.

MPC znajdzie internet w ciągu około minuty. **Try again** na karcie pyta od
razu.

- Adres twojego komputera na kablu zmienia się, gdy udostępnianie startuje lub
  się kończy. **http://perfectos.local** otwiera się w obu przypadkach, do
  około minuty po zmianie. Gdy udostępnia Mac, **http://192.168.155.1** się nie
  otwiera.
- Mac może zostać bez adresu na kablu, gdy wyłączysz udostępnianie. Perfect'OS
  wtedy raz wyłącza i włącza sieć USB MPC, w ciągu około pół minuty, tak jak
  zrobiłoby to odłączenie kabla. Jeśli perfectos.local nadal się nie otwiera,
  zobacz [Rozwiązywanie problemów](exit-and-troubleshooting.md#rozwiązywanie-problemów).
- Gdy komputer udostępnia internet, strona w przeglądarce odpowiada tylko temu
  komputerowi. File sharing i Screen Mirror przez sieć, gdy jest włączony,
  odpowiadają każdemu urządzeniu w sieci, której komputer udostępnia.
  Urządzenie zrobione tak, by kopiować adresy twojego komputera, mogłoby nadal
  dostać się do strony.

### Granie modułem

Zainstalowane moduły są w folderze **Schwung** w wyborze wtyczek, na górze
**PLUGINS**: **Synths**, **Audio FX** i **MIDI FX**, każdy wtedy, gdy
zainstalowany jest choć jeden moduł tego rodzaju. Ich wiersze mówią
**SCHWUNG**.

- Syntezator to instrument ścieżki: wybierz go jak każdy
  [instrument-wtyczkę](#instrumenty-wtyczki).
- Efekt audio idzie na łańcuch efektów: w wyborze efektów otwórz **Plug-ins**,
  potem **Schwung** (zobacz [Efekty-wtyczki](#efekty-wtyczki)).
- Efekt MIDI idzie do MIDI FX ścieżki: lista MIDI FX ma wszystkie zainstalowane
  (zobacz [Wtyczki MIDI FX](#wtyczki-midi-fx)). W wyborze wtyczek jest
  wyszarzony, z **MIDI FX only**.

Moduły rysują własne strony, obsługiwane przyciskami MPC (zobacz
[Własny ekran wtyczki](#własny-ekran-wtyczki)). Projekt zapisuje ustawienia
każdego modułu. Jak przy każdej wtyczce, cofanie i motion nie obejmują gałek
modułu. Syntezatory i efekty audio działają w 44,1 kHz: przy 48 lub 96 kHz
Perfect'OS je konwertuje, tak jak wtyczki Open MPC. Efekty MIDI działają z
częstotliwością Perfect'OS.

Moduł, który słucha wejścia, jak Belt-In albo Smack-In, słyszy źródło wybrane
na Record (**Mic**, **Rear** lub **USB**, lewe albo prawe) ze wzmocnieniem tam
ustawionym (zobacz [Zestawy i samplowanie](kits-and-sampling.md)). Robi to
tylko, gdy Settings > AUDIO > **Sample rate** to 44,1 kHz: przy 48 lub 96 kHz
słyszy ciszę. Gdy źródłem jest **Resample** albo ścieżka, też słyszy ciszę, a
efekty na wejściu nie trafiają do tego, co słyszy.

Duże syntezatory zrobione dla Move, jak Helm, Vial i Surge XT, potrafią zużyć
większość mocy MPC: jeśli dźwięk się rwie, graj mniej nut albo
[zamroź ścieżkę](tracks.md#zamrażanie-ścieżki).

### Webstream

Webstream przeszukuje YouTube, SoundCloud, archive.org i Freesound, przekopuje
skrzynki z płytami na Discogs i gra to, co znajdzie. Do każdego szukania i
grania potrzebuje Pythona, a MPC go nie ma, więc Webstream ma własnego:
instalując Webstream, instalujesz też tego Pythona, w jego folderze na karcie.
Jego **Details** mówią, co przychodzi razem z nim: około 26 MB więcej do
pobrania i około 41 MB na karcie. Aktualizacja Webstream pobiera tego Pythona
od nowa; usunięcie Webstream usuwa go. Perfect'OS przygotowuje go raz, przy
instalacji, więc instalacja trwa trochę dłużej niż pobieranie. Przygotowanie
zajmuje na chwilę około 160 MB pamięci MPC, obok 300 MB, które Perfect'OS
trzyma wolne; jeśli tyle nie ma, instalacja kończy się komunikatem **Not enough
memory to prepare its Python**: spróbuj ponownie z mniejszą liczbą wczytanych
modułów i wtyczek.

Webstream zainstalowany przez wcześniejszy Perfect'OS albo skopiowany na kartę
nie ma Pythona: wczytuje się, ale nie może szukać ani grać. Jego wiersz to
mówi: kliknij **Install again**.

Webstream potrzebuje internetu komputera (zobacz
[Udostępnij internet komputera](#udostępnij-internet-komputera)), gdy szuka i
gra: łączy się ze stronami, które przeszukuje, a przy instalacji z GitHubem,
skąd pochodzi jego Python. Instalowany z pliku też pobiera Pythona, więc
najpierw udostępnij internet.

Dwa z jego źródeł wymagają twojego własnego, darmowego klucza, wpisanego w
ustawieniach modułu: na karcie **Get more**, w **Schwung**, kliknij
**Details** w wierszu Webstream, wpisz go pod **Settings** i kliknij **Save**.
Perfect'OS trzyma go na karcie, w folderze `secrets` Webstreamu, i nie pokazuje
go ponownie; **Clear** go usuwa. Aktualizacja Webstream go zachowuje. Webstream
czyta go przy starcie, więc zapisany klucz działa od następnego wczytania
Webstream.

- **Crate Dig** wymaga tokenu Discogs: bez niego Discogs odrzuca jego
  wyszukiwania. Pomoc Webstream mówi, że jest opcjonalny, ale na MPC nie jest.
  Zrób go na discogs.com, po zalogowaniu: **Settings**, **Developers**,
  **Generate new token**. Wpisz go w **Discogs Token**.
- **Freesound** wymaga klucza API. Poproś o niego, zalogowany na freesound.org,
  pod freesound.org/apiv2/apply, a potem wpisz w **FreeSound API Key**.

YouTube, SoundCloud i archive.org nie wymagają klucza.

Webstream jest duży: przy wczytaniu jego programy (ffmpeg, jego Python i inne)
są kopiowane do pamięci MPC, około 390 MB. Jeśli pokazuje **Not enough memory
for it**, zobacz [Gdy moduł się nie wczytuje](#gdy-moduł-się-nie-wczytuje).

### Gdzie moduły trzymają pliki

Moduły i wszystko, co zapisują, są na karcie w `PerfectOS/Schwung`, nigdy w
pamięci wewnętrznej MPC. Bez karty nic się nie instaluje.

| Folder | Zawartość |
| --- | --- |
| `PerfectOS/Schwung/modules/` | Moduły, każdy w swoim folderze, w `sound_generators`, `audio_fx` i `midi_fx` |
| `PerfectOS/Schwung/presets/` | To, co zapisujesz w **My Presets** modułu, folder na moduł |
| `PerfectOS/Schwung/UserData/` | To, co moduły trzymają obok Schwung na Move, na przykład `UserLibrary` |
| `PerfectOS/Schwung/` | Ustawienia i dane zapisywane przez moduły, w `config`, `cache` i innych folderach |

Moduł, który potrzebuje własnych plików (banki dźwięków, zrzuty ROM, sample),
mówi to w swoim wierszu na karcie, razem z folderem: jego własny folder,
`PerfectOS/Schwung/modules/<kind>/<module>/`. Po instalacji **Open the folder
in Files** otwiera ten folder na karcie **Pliki**. Skopiuj tam pliki albo użyj
SD card access lub file sharing. Moduły czytające User Library z Move znajdują
ją w `PerfectOS/Schwung/UserData/UserLibrary`.

### Nie na MPC

- **Move only**: narzędzia i moduły overtake przejmują pady, kroki i ekran
  Move. Karta wymienia je na końcu, w **Move only**, i ich nie instaluje.
- **Can't run here**: kilka modułów ma to w wierszu, z powodem, na przykład
  taki, który wywala Perfect'OS, potrzebuje części Move, której MPC nie ma,
  albo wymaga nowszego Schwung niż ma Perfect'OS. Karta ich nie instaluje. Są
  wśród nich Structor, StreamRTSP i AirPlay. MPC nie ma Avahi, którego
  potrzebuje AirPlay.

### Gdy moduł się nie wczytuje

Wybór pokazuje moduł, który nie może się wczytać, wyszarzony, z powodem.
Moduł, który się nie otwiera, pokazuje na swojej stronie **WON'T OPEN**, z
powodem. Miejsce, którego modułu nie ma już na karcie, pokazuje **NOT
INSTALLED**, na stronie FX, na stronie MIDI FX i na stronie modułu. **WON'T
OPEN** jest dla modułu, który jest, ale się nie otwiera.

- **NOT INSTALLED**: folderu modułu nie ma na karcie, na przykład został
  usunięty albo to inna karta. Włóż go z powrotem albo zainstaluj ponownie
  (zobacz [Instalacja modułu](#instalacja-modułu)), potem wczytaj projekt
  jeszcze raz. Miejsce zachowuje w tym czasie ustawienia.

- **Not enough memory for it**: moduł jest kopiowany do pamięci MPC przy
  wczytaniu, a Perfect'OS trzyma 300 MB wolne. Większość modułów jest mała;
  Radio Garden zajmuje około 133 MB, Webstream około 390 MB. Usuń moduły lub
  wtyczki, których projekt nie potrzebuje (moduł wczytany na dwóch ścieżkach
  kopiuje się raz), i wybierz go ponownie.
- **Needs Schwung's v2 API**: moduł zrobiono dla starszego Schwung. Poszukaj
  nowszej wersji.
- **No dsp library**: w folderze modułu brakuje kodu dźwięku. Zainstaluj go
  ponownie.

## Neural Amp Modeler

Własny symulator wzmacniacza Perfect'OS to efekt **Amp sim** w rodzinie Dirt.
Dla zapisów wzmacniaczy i pedałów z Perfect'OS idzie wtyczka
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler).
Gra pliki `.nam` z IR kolumny i nie ma zapisów. Pliki, które ma grać, połóż w
`PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: zapisy `.nam`, w folderach, jeśli chcesz.
- `IRs`: odpowiedzi impulsowe kolumn (`.wav`).

Perfect'OS tworzy oba foldery, gdy wtyczka otwiera się pierwszy raz. Pliki
dodane później pokazują się przy następnym jej otwarciu.

Wczytaj ją jako efekt-wtyczkę na łańcuchu ścieżki. Jej pierwszy rząd to
**Model**, **Cab** i **Output**; obróć **K1** albo **K2**, żeby wybrać plik.
Drugi rząd to **Bass**, **Middle** i **Treble**. **Slim** ustawia rozmiar, w
jakim gra zapis A2: 0 (lite) działa na MPC w mniej więcej jednej szóstej bloku,
pełny kosztuje około cztery razy tyle. Perfect'OS zostawia go tak, jak
ustawisz. IR kolumny dłuższa niż 8192 próbek jest tam ucinana.

Wtyczka TONE3000 gra swoje zapisy wzmacniaczy w rozmiarze, jaki podaje jej
preset albo zapisany projekt, lite albo pełnym. Pełny zjada mniej więcej trzy
razy więcej procesora niż lite i może trzeszczeć. TONE3000 czyta swoje presety
z `.config/TONE3000/Presets` w `PerfectOS/Plugin Data`.

## Plugin Data

Wtyczki zapisują swoje ustawienia i presety w `PerfectOS/Plugin Data` na karcie,
ułożone jak katalog domowy Linuksa. Większość używa tam ukrytego folderu
`.config`. Na Macu naciśnij Cmd-Shift-. w Finderze, żeby go pokazać.

## Opóźnienie i częstotliwość próbkowania

Perfect'OS kompensuje opóźnienie wtyczek: ścieżki, busy i sekwencjonowane
wyjście MIDI są opóźniane, żeby zgrać się z najwolniejszą drogą. MIDI, które
grasz, wychodzi od razu. Strona **AUDIO** w Settings pokazuje kompensację
(**PDC**). Wtyczki Open MPC działają na 44,1 kHz. Przy 48 albo 96 kHz Perfect'OS
konwertuje ich dźwięk, więc grają w stroju przy każdej częstotliwości. Jako MIDI
FX działają z własną częstotliwością Perfect'OS (zobacz
[Wtyczki MIDI FX](#wtyczki-midi-fx)).

---

Previous: [Zestawy i samplowanie](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md)
