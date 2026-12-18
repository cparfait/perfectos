# Wtyczki

Previous: [Zestawy i samplowanie](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md)

Perfect'OS obsługuje wtyczki VST3, LV2, CLAP i VST2, zarówno instrumenty, jak i
efekty. Wtyczki CLAP i 64-bitowe VST2 mogą też być [MIDI FX](#wtyczki-midi-fx).

## Co działa

Wkładaj wtyczki do `PerfectOS/Plugins` na karcie (folder `Plugins` w folderze
`PerfectOS` na samej górze), w dowolnych podfolderach. Wcześniejsze wersje
czytały folder `Plugins` na samej górze karty: przenieś jego zawartość do
`PerfectOS/Plugins`. Projekty zapisane we wcześniejszej wersji znajdują swoje
wtyczki tam.

Wybór wtyczki otwiera się w `PerfectOS/Plugins` (nagłówek pokazuje
**PLUGINS**), a potem w folderze i na wierszu, na którym go zostawiłeś.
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

## Instrumenty-wtyczki

1. Wybierz pustą ścieżkę przez **PAD BANK** + pad. Stage pokazuje rodzaje
   ścieżek. Nowy projekt otwiera się na ścieżce 1 z rodzajami ścieżek.
2. Obróć enkoder do **Plugin** i wciśnij go. Otwiera się wybór wtyczek.
3. Obróć enkoder do wtyczki i wciśnij, żeby ją wczytać.

![Wybór wtyczek](../../images/screens/plugins.png)

Wybór oznacza każdą wtyczkę jej formatem (VST3, LV2, CLAP, VST2, ARMV7) i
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

![Karta efektu-wtyczki](../../images/screens/rackpluginsheet.png)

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
wtyczki. Strona może też przyjmować krótkie **MUTE** i **ERASE** i zapalać pady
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
  wciśnięcie wraca. **SHIFT** + **B3** (**OPTIONS**) otwiera kartę miejsca, jak
  na każdym efekcie ścieżki, submiksu, busa, pętli albo master.

![Własny pasek efektu-wtyczki](../../images/screens/rackpluginscreen.png)

![Wciśnięcie: jej pełna strona](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** wyłączone: własne strony Perfect'OS dla
  każdej wtyczki.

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
