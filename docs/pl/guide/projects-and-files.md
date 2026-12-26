# Projekty i pliki

Previous: [MIDI i synchronizacja](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)

## Strona Project

Naciśnij **SHIFT** + **Pad 16**. Działa na każdej stronie, także w
przeglądarce sampli (gdzie **SHIFT** + pad 1–15 wczytuje plik na następny pusty
pad) i na rodzajach pustej ścieżki.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): zapisz projekt od razu do jego pliku. Projekt bez pliku
  pokazuje **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**) zapisuje go pod nową
  nazwą; stary plik zostaje, jaki był. **K3** (**FOLDER**) ustawia folder, do
  którego trafi (zobacz [Wybierz folder](#wybierz-folder)).
- **B2** (**OPEN**): lista projektów.
- **B3** (**NEW**): zacznij nowy projekt (najpierw pyta). Pytanie mówi, czy
  otwarty projekt zostanie najpierw zapisany, czy jego zmiany przepadną.
  **B3** (**NEW**) zaczyna go bez ścieżek i otwiera rodzaje ścieżek na
  ścieżce 1. **B2** (**KIT**) zaczyna go z jednym z fabrycznych zestawów MPC na
  ścieżce 1, więc pady grają od razu. **B1** anuluje.

Albo obróć enkoder, żeby jeden wybrać, i go wciśnij.

### Wybierz folder

Gdy nazywasz projekt, żeby go zapisać, **K3** (**FOLDER**) ustawia, gdzie
trafi: **Projects** (góra `PerfectOS/Projects`), dowolny folder w nim albo
**New folder**. Zaczyna od folderu, który pokazuje lista projektów. Zanim
otworzysz listę, zaczyna od własnego folderu otwartego projektu.

![SAVE AS z folderem na K3](../../images/screens/saveas.png)

Przy **New folder** **B3** (**SAVE**) pyta potem o nazwę folderu i zapisuje w
nim projekt. **B1** (**CANCEL**) tam nic nie zapisuje.

### Nazwa, która jest już zajęta

Gdy projekt w tym folderze ma już taką nazwę, Perfect'OS pyta:

![SAVE AS pyta, zanim zastąpi projekt](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): z powrotem do nazwy, żeby ją zmienić. Nic się nie
  zapisuje.
- **B2** (**KEEP BOTH**): zapisuje z numerem po nazwie (**Song 2**).
- **B3** (**REPLACE**): zapisuje nad drugim projektem. Jego własne sample i
  pętle też znikają, a cofnięcie ich nie przywróci. Dla nazwy otwartego projektu
  przycisk pokazuje **SAVE**.

### Zapisywanie

Perfect'OS zapisuje projekt w tle, tak jak fabryczna aplikacja. Trzy sekundy po
ostatnim użyciu jakiegoś elementu zapisuje projekt do jego pliku, o ile nic nie
gra, nie nagrywa ani nie drukuje. Nowy projekt dostaje własny plik za
pierwszym razem: **Project 1**, **Project 2** i tak dalej.

- Strona Project pokazuje **SAVED**, albo **UNSAVED** do następnego zapisu.
- Gdy sekwencer gra, nic się nie zapisuje. Zatrzymaj, a zapis nastąpi.
- Projekt MPC, który otwierasz, nie jest zapisywany w tle. Naciśnij **B1**
  (**SAVE AS**), żeby dać mu własny plik.
- **B1** (**SAVE**) zapisuje od razu, bez czekania na zapis w tle.
- Gdy MENU jest otwarte (**GO**), kafelek **PROJECT** ma bursztynową krawędź i
  kropkę, dopóki projekt ma niezapisane zmiany.
- Ekran Exit zapisuje, zanim wyłączy zasilanie albo wyjdzie.
- **NEW** i **LOAD** innego projektu najpierw zapisują otwarty projekt
  (**SAVES FIRST**). Projekt jeszcze niezapisany mówi **CHANGES LOST**, a
  **LOAD** najpierw pyta.
- Cofanie i ponawianie nie zapisują się w projekcie.
- Żeby zachować wcześniejszy stan, naciśnij **SHIFT** + **B1** (**SAVE AS**),
  zanim pójdziesz dalej.

Jeśli karta nie może przyjąć zapisu (jest pełna, zablokowana albo wyjęta), nic
nie przepada:

- Projekt zostaje otwarty ze zmianami, a nagłówek pokazuje **UNSAVED**. Projekt
  bez zmian zostaje zapisany, jak był. Komunikat mówi dlaczego, na przykład
  **Unsaved · card full**, a strona Project mówi to w całości.
- Zapis w tle próbuje znowu co dziesięć sekund.
- **NEW**, **LOAD** i ekran Exit idą dalej dopiero, gdy projekt jest zapisany.
  Na trwający **SAVE** też się czeka, nawet przy wyłączonym Autosave, zanim
  padnie jakiekolwiek pytanie. Jeśli karta odmawia, **NEW** i **LOAD** pytają:
  **B3** wychodzi bez zmian, **B1** zostaje. Na ekranie Exit **POWER OFF** i
  **MPC APP** pokazują wtedy **DISCARDS**: naciśnij jeszcze raz, żeby wyjść bez
  zapisu.
- Zrób miejsce na karcie i naciśnij **B1** (**SAVE**).

Żeby zapisywać tylko wtedy, gdy zdecydujesz, wyłącz **Autosave**: na stronie
Project naciśnij **SHIFT** + **B2** (**AUTOSAVE**). Przy trzymanym **SHIFT**
światło przycisku świeci, gdy Autosave jest włączony. Ustawienie jest wspólne
dla każdego projektu. Projekt otwiera się na ścieżce i scenie, które były
wybrane przy ostatnim zapisie. Otwiera się też w trybie, w którym go zapisałeś:
**SAMPLE** albo **SEQ** (na Scenes, a przy wyłączonym **Scenes** na Clips).
Wybranie innej ścieżki lub trybu nie jest zmianą, którą Autosave zapisuje.

Przy wyłączonym Autosave:

- **B1** (**SAVE**) to jedyny sposób, żeby projekt trafił do swojego pliku.
- Żeby wrócić do tego, co było ostatnio zapisane, otwórz listę, wciśnij
  otwarty projekt i wybierz **REVERT** (**TO SAVED**). Najpierw pyta: **B3**
  (**REVERT**) wraca, **B1** anuluje.
- **NEW**, **LOAD** innego projektu i ekran Exit nie zapisują. Gdy projekt ma
  zmiany, mówią **DISCARDS** (**LOAD**: **CHANGES LOST**), a **LOAD** najpierw
  pyta.

Nagłówek pokazuje **UNSAVED** na bursztynowo, dopóki projekt ma zmiany.

Chop sampla zapisuje się w pliku WAV sampla, tak jak MPC zapisuje kawałki:
kawałki, rodzaj chopu i cięcia zrobione ręcznie. Chop wraca razem z samplem w
każdym projekcie.

![Lista projektów](../../images/screens/projectlist.png)

Na liście:

- Obróć enkoder, żeby się poruszać. **K1** skacze, **K2** sortuje.
- Wciśnij enkoder albo naciśnij **B3**, żeby otworzyć folder. **B1** wraca. Na
  górze `PerfectOS/Projects` **B1** wychodzi do własnych folderów karty, więc
  można wczytać projekt albo zestaw z dowolnego miejsca na karcie. Na górze
  karty **B1** zamyka listę.
- **B2** przełącza między kartą a wewnętrznym dyskiem MPC (**INTERNAL**).
  Dysk wewnętrzny trzyma projekty fabrycznej aplikacji, jej **Autosave** oraz
  fabryczne **Demos** i **Kits**. Jest tylko do odczytu: jego projekty mają
  Load i Load kit.
- Lista otwiera się na otwartym projekcie za pierwszym razem i po wczytaniu
  projektu, a poza tym tam, gdzie ją zostawiłeś. Projekt jeszcze niezapisany na
  karcie otwiera ją na górze karty. Każdy dysk pamięta własny folder i wiersz.
- **SHIFT** + **B2** (**FIND**) szuka projektu po nazwie (zobacz
  [Znajdź projekt](#znajdź-projekt)).
- Wciśnij enkoder albo naciśnij **B3** na projekcie, żeby otworzyć jego kartę.
  Jej zadania to kafelki. Otwarty projekt ma Save, Save as new, Rename,
  Duplicate, Move to folder, New folder here, Open at start (światło po słowie
  świeci, gdy otwiera się na starcie) i Delete. Inny projekt ma najpierw Load i
  **Load kit** (bez klipów), który wczytuje jego pierwszy zestaw na wybraną
  ścieżkę, razem z
  [wysyłkami efektów](kits-and-sampling.md#efekty-wysyłek-zestawu), których używają
  jego pady.
- Save (albo Load) jest wybrane, gdy karta się otwiera. Obróć enkoder, żeby
  wybrać inny kafelek, i go wciśnij. **B1** zamyka kartę. Delete najpierw pyta:
  **B3** (**DELETE**) usuwa plik, **B1** anuluje. Cofnięcie tego nie
  przywróci.
- **ERASE** na projekcie pyta, czy go usunąć, tak jak Delete. **SHIFT** +
  **ERASE** go duplikuje. W **STARRED** albo **RECENT** **ERASE** zdejmuje
  projekt z listy i zostawia jego plik.

![Karta projektu](../../images/screens/filesheetscroll.png)

![Delete najpierw pyta](../../images/screens/askdelete.png)

Gdy projekt się wczytuje, karta Loading pokazuje postęp. Dźwięk wycisza się i
wraca.

### Projekty z gwiazdką i ostatnie

Pierwsze dwa wiersze `PerfectOS/Projects` i górnego folderu karty, po **SD card
access**, to **STARRED** i **RECENT**. Każdy pokazuje, ile projektów zawiera.
Wciśnięcie otwiera go jak folder; **B1** wraca.

![STARRED i RECENT na górze listy](../../images/screens/projectlisttop.png)

- **STARRED**: projekty, którym dałeś gwiazdkę. **SHIFT** + **B3** (**STAR**)
  daje gwiazdkę projektowi pod kursorem albo ją zabiera. Światło przycisku
  świeci na projekcie z gwiazdką, a taki projekt ma gwiazdkę w każdym folderze.
- **RECENT**: ostatnie 16 projektów, które otworzyłeś albo zapisałeś, od
  najnowszego.

Projekt w innym folderze pokazuje nazwę tego folderu. Projekt, któremu zmienisz
nazwę albo który przeniesiesz, zostaje na listach. Perfect'OS trzyma je w
`PerfectOS/StarredProjects.txt` i `PerfectOS/RecentProjects.txt`.

### Znajdź projekt

1. Na liście naciśnij **SHIFT** + **B2** (**FIND**).
2. Naciśnij jeden klawisz na każdą literę części nazwy, tak jak na karcie Name:
   **3** **7** znajduje Drive home i Night Drive. Znalezione litery są
   podkreślone na liście, a lista skraca się, gdy piszesz. Klawisze szukają
   początku słowa. Jeśli żadne słowo się tak nie zaczyna, trzy klawisze albo
   więcej szukają części wewnątrz słowa. Nazwy, które zaczynają się od tych
   liter, są pierwsze. Gdy nic nie wpisano, pierwszy jest najnowszy projekt.
3. Obróć enkoder albo naciśnij pad 1 lub 3, żeby jeden wybrać. **FOLDER**
   pokazuje, gdzie jest. **−** i **+** przesuwają o pięć naraz.
4. Wciśnij enkoder albo naciśnij **B3** (**OPEN**). Karta projektu otwiera się
   z Load na pierwszym miejscu: wciśnij jeszcze raz, żeby go wczytać.

![FIND z wpisanym DR](../../images/screens/projectfind.png)

Na karcie FIND szuka w `PerfectOS/Projects` i w `MPC-Sample/Projects`
fabrycznej aplikacji, także w ich folderach. Na dysku wewnętrznym szuka tam.
**ERASE** usuwa literę, **SHIFT** + **ERASE** wszystkie, a **B1** (**CANCEL**)
wraca do listy.

### Usuń projekt

1. Otwórz listę projektów: **SHIFT** + **Pad 16**, potem **B2** (**OPEN**).
2. Obróć enkoder do projektu.
3. Naciśnij **ERASE**: jego karta otwiera się na Delete.
4. Naciśnij **ERASE** jeszcze raz, żeby go usunąć.

Usunięcie jest na zawsze: cofnięcie nie przywraca projektu. Z komputera robi to
też strona w przeglądarce: karta **Pliki**, folder `PerfectOS/Projects`, potem
usuń plik `.mldp` projektu.

## Nadawanie nazw

Karta Name otwiera się, gdy zapisujesz albo zmieniasz nazwę projektu, sampla,
dźwięku, banku, znacznika, sceny albo ścieżki.

![Karta Name](../../images/screens/nameproject.png)

- Pady to klawiatura telefonu: **1** **2** **3** na padach 13–15, **4** **5**
  **6** na padach 9–11, **7** **8** **9** na padach 5–7 i **0** na padzie 2.
  Naciśnij każdy klawisz tyle razy, ile trzeba na literę: **3** **7** **8**
  **6** pisze Drum. Nie czekasz między naciśnięciami.
- Wpisywane słowo jest podkreślone. `1/4` po prawej stronie nazwy znaczy
  pierwszy z czterech wyborów: słowa, które tworzą te same klawisze, potem
  pozostałe litery ostatniego klawisza. Pad 3 (**›**) pokazuje następny, pad 1
  (**‹**) poprzedni.
- Jeśli żadne słowo nie pasuje, podkreślona jest tylko ostatnia litera. Pad 3
  zmienia tę literę na następną na jej klawiszu, z cyfrą na końcu. Tak można
  wpisać każdą nazwę.
- **0** wpisuje spację i kończy słowo. **1** ma znaki `-` `_` `.` `&` `'` `(`
  `)`: naciśnij go, potem pad 3 dla następnego znaku.
- Przytrzymaj klawisz dla jego cyfry. Pad 12 (**123**) przełącza na cyfry, po
  jednej na naciśnięcie. Naciśnij go jeszcze raz (**ABC**) dla liter.
- Pad 8 (**T9**) wyłącza i włącza T9. Świeci jasno, gdy T9 działa. Przy
  wyłączonym T9 naciskaj klawisz ponownie, żeby zmienić literę: **2** to A,
  **2** **2** to B, **2** **2** **2** to C, potem 2. Dla dwóch liter z tego
  samego klawisza poczekaj chwilę albo naciśnij między nimi pad 3. W innych
  chwilach pady 1 i 3 przesuwają kursor. Tak wpisane litery nigdy nie zmieniają
  się w słowo. FIND nie ma pada **T9**.
- Pad 16 usuwa literę. Przytrzymaj go, żeby usunąć więcej, potem całe słowa.
  Cofnij się do słowa, żeby je zmienić padami 1 i 3.
- Gdy słowo jest podkreślone, **K1** (**WORD**) wybiera spośród tych samych
  słów, potem spośród dłuższych słów, które się nim zaczynają. W innych
  chwilach **K1** (**SUGGEST**) wybiera gotową nazwę, na przykład tę samą nazwę
  z następnym numerem.
- Perfect'OS zapamiętuje słowa z nazw, które zapisujesz, i następnym razem
  pokazuje je pierwsze. Znajduje też słowa w nazwach twojego projektu,
  ścieżek, scen, znaczników i dźwięków.
- Obróć enkoder, żeby przesunąć kursor.
- **K2** albo **SHIFT** + enkoder zmienia znak pod kursorem.
- **ERASE** usuwa. **SHIFT** + **ERASE** czyści nazwę.
- **B2** zmienia wielkie litery: **Abc** (wielka litera na początku każdego
  słowa), **ABC** albo **abc**. Podkreślone słowo zmienia się razem z nimi.
- **B3** (**SAVE**) albo wciśnięcie enkodera zapisuje. **B1** anuluje.

## Projekty MPC Sample

Perfect'OS otwiera fabryczne projekty MPC Sample (`.xpj`), gdziekolwiek są na
karcie. Gdy karta ma folder `MPC-Sample/Projects` fabrycznej aplikacji, lista
projektów pokazuje go jako folder **MPC Sample**. Naciśnij **B2**
(**INTERNAL**), żeby zobaczyć projekty na wewnętrznym dysku MPC, z fabrycznymi
demami i zestawami.

Ich karta ma Load i Load kit. Load otwiera kopię. Fabryczny projekt nie jest
zmieniany. **SAVE AS** na stronie Project robi projekt Perfect'OS (`.mldp`) z
własnymi kopiami sampli (zobacz [Sample projektu](#sample-projektu)).

- Każda ścieżka Drum staje się ścieżką zestawu. Każda sekwencja staje się klipem
  o tym numerze, z jej tempem. Nazwa sekwencji staje się nazwą sceny na
  **Scenes** (nazwa domyślna, taka jak *Sequence 01*, zostaje pusta).
- Każdy klip zachowuje metrum swojej sekwencji. Gdy sekwencje mają różne, **BPM
  per clip** jest włączone, a przy jednym tempie globalnym każdy klip ma to
  tempo.
- Utwór staje się **Song** (zobacz [Song](song.md)):
  - Każdy krok staje się klipem na każdej ścieżce, która ma nuty w swojej
    sekwencji. Ścieżka bez nut w tej sekwencji nie dostaje tam klipu.
  - Klip jest tak długi jak sekwencja razy jej powtórzenia. Kroki następują po
    sobie od taktu 1.
  - Każdy krok ma znacznik z nazwą swojej sekwencji albo **SCENE** i jej
    numerem.
  - Gdy sekwencje mają własne tempa, ścieżka tempa zmienia tempo tam, gdzie
    tempo kroku różni się od poprzedniego. Przy jednym tempie globalnym albo
    włączonym **Ignore Tempo** utwór nie ma ścieżki tempa.
  - Perfect'OS ma jeden utwór. Gdy projekt ma więcej niż jeden utwór z krokami,
    otwiera się pierwszy. Komunikat po wczytaniu mówi, gdy coś pominięto.
- Projekty MPC 3 otwierają się tak samo. Ich ścieżki Keygroup stają się
  ścieżkami keygroup, a ich ścieżki Audio ścieżkami audio (zobacz
  [Ścieżki audio](audio-tracks.md)).
- Przenoszone: regiony padów, strojenie, głośność, panorama, rodzaj odtwarzania,
  mono, grupa wyciszania, obwiednia, pętla, Warp, filtr oraz pady z kilkoma
  warstwami.
- Nieprzenoszone: Pad FX, efekty insert i wysyłki.

## Sample projektu

Każdy zapis kopiuje sample, które projekt gra, do folderu obok niego,
`<name> Samples`, tak jak robi to fabryczna aplikacja. Projekt gra potem te
kopie. Przenoszenie, zmiana nazwy albo usunięcie paczek sampli na karcie nie
zmienia projektu.

- Sampel o nazwie innego, który już jest w folderze, jest kopiowany jako
  `<name> 2`.
- Plik już skopiowany jest kopiowany jeszcze raz tylko wtedy, gdy plik, z
  którego pochodzi, zmienił się od tamtej pory.
- Sampel, którego żaden pad już nie używa, jest usuwany z folderu przy
  następnym zapisie. Po **Trim Sample** folder ma tylko przycięty plik. Gdy
  dłuższy już był w folderze, zostaje do pierwszego zapisu po ponownym otwarciu
  projektu, żeby **UNDO** mogło go przywrócić.
- Instrumenty (`.sfz`, `.xpm`, `.sf2` i reszta) nie są kopiowane. Wskazują
  własne inne pliki, więc projekt gra je stamtąd, gdzie są.
- Sampel wciąż zapisywany (nagranie albo resample) jest kopiowany przy
  następnym zapisie.
- Gdy sampla nie da się skopiować (karta jest pełna), komunikat mówi, ilu. Projekt
  zapisuje się wtedy ze wskazaniem sampli tam, gdzie są.

Folder idzie razem z projektem: **Rename**, **Move** i **Duplicate** zabierają
go ze sobą, a usunięcie projektu go usuwa. Folder o takiej nazwie zrobiony na
komputerze nigdy nie jest opróżniany ani usuwany.

### Sample przeniesione wcześniej

Projekt zapisany, zanim trzymał kopie, wskazuje swoje sample tam, gdzie były.
Gdy taki projekt się otwiera i sampla tam nie ma, Perfect'OS szuka na karcie
pliku o tej samej nazwie:

- Szukanie trwa, gdy pracujesz. Komunikat mówi, ile sampli znaleziono, a ilu
  nie.
- Z kilku plików o tej nazwie wygrywa ten w folderze o tej samej nazwie co
  wcześniej (`Packs/Drums/Kick.wav` przeniesiony do `User/Drums/Kick.wav`).
- Każdy znaleziony plik od razu gra na swoim padzie. Następny zapis kopiuje go
  do folderu projektu.
- Sampel, którego nie znaleziono, milczy. Włóż go z powrotem na pad ręcznie.

## Nowa karta

Żeby przejść na nową kartę, skopiuj foldery ze starej karty na nową z tymi
samymi nazwami, na przykład `PerfectOS/Projects`, `PerfectOS/Samples` i
`PerfectOS/Plugins`. Projekty i pliki banków znajdą wtedy swoje sample i
wtyczki w tym samym miejscu na nowej karcie.

## SD card access

Połącz MPC z komputerem, żeby kopiować pliki z karty i na nią, bez wyjmowania
jej.

1. Połącz MPC z komputerem kablem USB-C.
2. Otwórz listę projektów (**SHIFT** + **Pad 16**, **B2**) i wciśnij enkoder na
   **SD card access** na górze.
3. Karta pojawia się na komputerze jako dysk. Skopiuj swoje pliki.
4. Wysuń dysk na komputerze. MPC sam odbiera kartę (**Ejected on the
   computer**) i czyta ją jeszcze raz.

Perfect'OS najpierw zamyka swoje pliki na karcie, więc ścieżki audio i
zamrożone ścieżki milczą, dopóki karta nie wróci. Jeśli coś innego wciąż ma
otwarty plik po 5 sekundach, strona pokazuje **IN USE**. Naciśnij **B1** i
spróbuj jeszcze raz.

![SD card access](../../images/screens/cardaccess.png)

Odłączenie kabla USB-C też oddaje kartę MPC. Nadal możesz nacisnąć **B1**
(**EJECT**), żeby odebrać ją od razu.

Gdy karta jest udostępniona komputerowi, strona w przeglądarce nie ma do niej
dostępu: jej karta **Pliki** i wysyłanie plików mówią, że karta jest
udostępniona komputerowi (SD card access), zamiast „brak karty SD".

## File sharing

Gdy Perfect'OS działa, komputer połączony kablem USB-C może też otworzyć kartę
jako dysk sieciowy. Perfect'OS dalej pracuje i trzyma kartę.

1. Włącz je w **SETTINGS** > **SYSTEM** > **FILE SHARING**. W nowym Perfect'OS
   jest wyłączone.
2. Połącz MPC z komputerem kablem USB-C.
3. Na Macu wybierz **PERFECTOS** w sekcji **Network** na pasku bocznym Findera
   albo wybierz **Go** > **Connect to Server** i wpisz
   **smb://perfectos.local**. W Windows otwórz `\\192.168.155.1` w Eksploratorze
   plików.
4. Połącz się jako **Guest** albo wpisz dowolną nazwę z pustym hasłem.
5. Otwórz **SD Card**. Skopiuj swoje pliki.
6. Gdy skończysz, wysuń **SD Card** na komputerze.

Gdy file sharing jest włączony, każdy przy komputerze może czytać i zmieniać
każdy plik na karcie. Wyłącz go, gdy skończysz. Gdy komputer ma otwarte **SD
Card**, SD card access się nie uruchamia; najpierw wysuń je na komputerze. File
sharing wymaga firmware MPC 1.3.0.12; na firmware 1.4 się nie uruchamia.

Gdy karta jest zamontowana na komputerze, pady nadal grają wybraną ścieżkę, a
**PLAY**, **STOP** i **MAIN VOLUME** nadal działają. Pozostałe elementy
czekają. Audio USB i MIDI USB dalej działają. Jeśli naciśniesz **B1**, zanim
wysuniesz dysk, strona pokazuje **STILL MOUNTED**. Naciśnij **B1** jeszcze raz,
a Perfect'OS zapyta, czy mimo to wysunąć.

## Pliki na karcie

| Folder | Zawartość |
| --- | --- |
| `autorun/` | Sam Perfect'OS. Nie zmieniaj go. |
| `PerfectOS/Samples/` | Twoje sample. Perfect'OS zapisuje tu `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (programy z auto samplowania) i `Stems/` (stemy sampla). |
| `PerfectOS/Projects/` | Projekty (`.mldp`) oraz foldery każdego projektu `Loops`, `Prints` i `Audio` |
| `PerfectOS/Mixdowns/` | Miksy utworów |
| `PerfectOS/Stems/` | Stemy utworu |
| `PerfectOS/MIDI/` | Wyeksportowane pliki MIDI |
| `PerfectOS/MPC 3/` | Projekty MPC 3 wyeksportowane z Song |
| `PerfectOS/Ableton/` | Live Sety Abletona wyeksportowane z Song, po jednym folderze |
| `PerfectOS/Progressions/` | Progresje akordów, które robisz |
| `PerfectOS/Sounds/` | Dźwięki, które zapisujesz |
| `PerfectOS/Cache/` | Zdekodowane sample instrumentów oraz długie sample MP3, FLAC, Ogg i AIFF jako WAV. Można je bezpiecznie usunąć: Perfect'OS zrobi je znowu. |
| `PerfectOS/Plugins/` | Wtyczki VST3, LV2, CLAP i VST2 |
| `PerfectOS/Plugin Data/` | Ustawienia i presety wtyczek |
| `PerfectOS/iPhone/` | To, co paruje MPC z iPhone'em dla internetu. Usuń, żeby zapomnieć wszystkie telefony. |
| `PerfectOS/Schwung/` | Moduły Schwung, ich presety i to, co zapisują (zobacz [Gdzie moduły trzymają pliki](plug-ins.md#gdzie-moduły-trzymają-pliki)) |
| `PerfectOS/Crashes/` | Raporty o awariach, po jednym pliku na awarię (zobacz [Rozwiązywanie problemów](exit-and-troubleshooting.md#rozwiązywanie-problemów)) |
| `PerfectOS/SysEx/` | Pliki `.syx` dla ścieżek MIDI |
| `PerfectOS/settings` | Ustawienia Perfect'OS |

Perfect'OS nie tworzy innych folderów na górze karty. `Samples/` i `SysEx/` tam,
gdzie trzymały je starsze wersje, są nadal czytane. Przenieś to, co jest w
`Samples/`, do `PerfectOS/Samples`, a projekty znajdą swoje sample w nowym
miejscu.

## Strona w przeglądarce

Gdy Perfect'OS działa, połącz MPC z komputerem kablem USB-C i otwórz w
przeglądarce **http://perfectos.local** (albo **http://192.168.155.1**). Jej
nagłówek pokazuje **Perfect'OS** i działającą wersję, dopóki MPC odpowiada.
Gdy Mac udostępnia internet MPC, otwiera się tylko **http://perfectos.local**
(zobacz [Udostępnij internet komputera](plug-ins.md#udostępnij-internet-komputera)).

**Zacznij** na górze strony głównej prowadzi do najważniejszego: trzy kafelki
(Beat-Train, Song → Kit, nauka) i **projekt otwarty na MPC**, z jego nazwą i
informacją, czy ma niezapisane zmiany. **Nowy projekt** otwiera nowy (z
fabrycznym zestawem na ścieżce 1), **Zapisz** zapisuje otwarty, **Otwórz…**
wyświetla projekty z karty. Przed opuszczeniem projektu ze zmianami strona
pyta: **Najpierw zapisz**, **Kontynuuj bez zapisywania** albo **Anuluj**. Link
**Ściąga** otwiera arkusz do wydruku. Ma te karty:

- **Urządzenie**: ekran MPC na żywo (około sześć obrazów na sekundę),
  działająca wersja, wolne miejsce na karcie i wtyczki w `PerfectOS/Plugins`.
  Upuść zip wydania Perfect'OS na **Aktualizacja** i naciśnij **Wyślij**
  (zobacz [Aktualizacja Perfect'OS](#aktualizacja-perfectos)) albo `-mpc-sample.zip`
  wtyczki na **Plug-ins** i naciśnij **Zainstaluj** (zobacz
  [Co działa](plug-ins.md#co-działa)).
- **Pliki**: foldery na karcie. Odtwarzaj pliki audio w przeglądarce, pobieraj
  pliki, wysyłaj pliki (przyciskiem **Wyślij** albo upuszczając je na listę),
  twórz foldery (**Folder**) i usuwaj pliki albo foldery. Przeglądarka pyta
  przed usunięciem. Wysyłanie nigdy nie zastępuje pliku o tej samej nazwie.
  Folder `autorun` nie jest pokazany. Całe foldery zestawów, zipy zestawów i
  rozszerzenia MPC idą za jednym razem (zobacz
  [Wyślij zestaw ze strony](#wyślij-zestaw-ze-strony)).
- **Get more**: lista wtyczek Ellic Studio i katalog modułów Schwung.
  Instaluj, aktualizuj i usuwaj je na karcie (zobacz
  [Pobierz więcej wtyczek](plug-ins.md#pobierz-więcej-wtyczek) i
  [Moduły Schwung](plug-ins.md#moduły-schwung)).
- **Pierwsze kroki** i **Instrukcja**: strony krok po kroku (po francusku; w
  pozostałych językach ta karta otwiera szybki start) i ta instrukcja, z
  wyszukiwaniem. Działają bez połączenia z internetem.

Strona mówi w trzynastu językach. Wybierz jeden z listy w prawym górnym rogu,
pod jego flagą; przeglądarka go zapamiętuje. Instrukcja i szybki start idą za
nim.

Dla Screen Mirror w przeglądarce albo OBS otwórz **perfectos.local/mirror**
(zobacz [Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
pokazuje jako surowy tekst, jak MPC widzi swoją pamięć i kartę; pomaga, gdy
SD card access nie znajduje karty.

Wysyłanie czeka, gdy karta jest na komputerze przez SD card access. Gdy
Perfect'OS się zatrzyma, wraca własna strona MPC.

### Wyślij zestaw ze strony

Na **Pliki** otwórz folder, do którego trafi zestaw (na przykład
**PerfectOS › Samples**), potem:

- **Folder kitu**: wybierz folder zestawu na komputerze. Zostaje odtworzony tak,
  jak jest, razem z podfolderami (programy `.xpm`, sample, rozpakowane
  rozszerzenie MPC).
- Albo przeciągnij folder na listę plików.
- Albo wyślij **.zip** zestawu. Strona pyta, czy rozpakować go tutaj;
  **Anuluj** wysyła zip bez zmian.
- Albo wyślij **rozszerzenia MPC** (`.xpn`), jedno albo kilka naraz. Strona
  pyta raz, potem instaluje każde tutaj, w folderze o jego nazwie. **Anuluj**
  wysyła `.xpn` bez zmian. Chronione (zaszyfrowane) rozszerzenie idzie bez
  zmian: na MPC wybierz je w przeglądarce sampli i wciśnij enkoder, żeby je
  zainstalować (zobacz
  [Rozszerzenia i okładki](kits-and-sampling.md#rozszerzenia-i-okładki)).

Ukryte pliki macOS (`._…`, `__MACOSX`) są pomijane. Na MPC zestaw pokazuje się
potem w przeglądarce sampli.

### Adapter USB Ethernet

Adapter USB Ethernet włącza MPC do twojej sieci i do internetu: **Get more**,
na MPC i na stronie w przeglądarce, pobiera bez komputera, a każdy komputer,
telefon lub tablet w sieci może otworzyć stronę.

1. Włóż adapter do zasilanego huba USB, a hub do portu USB-C w MPC. Port nie
   daje zasilania.
2. Połącz adapter z routerem kablem sieciowym.
3. W **Settings** > **SYSTEM** ustaw **USB HOST** na **On**.
4. Poczekaj, aż **NETWORK** pokaże adres. Wciśnij na nim enkoder: strona
   pokazuje adres i **PIN**.
5. Otwórz **http://perfectos.local** albo **http://** i ten adres na
   urządzeniu w tej samej sieci i wpisz PIN.

![NETWORK: adres i PIN](../../images/screens/network.png)

Przeglądarka pozostaje zalogowana, aż MPC się zrestartuje albo naciśniesz
**B3 NEW PIN**. PIN jest inny przy każdym starcie. Po pięciu błędnych PIN-ach
przez minutę nikt nie może się zalogować.

Strona to zwykłe HTTP: ktoś, kto potrafi czytać ruch w twojej sieci, może
przeczytać też PIN. Używaj adaptera w sieci, której ufasz.

Gdy USB HOST jest On, audio USB, MIDI i file sharing do komputera są
wyłączone. Sprawdzone z adapterem Realtek (sterownik `r8152`) na firmware 1.3.

### Internet z iPhone'a

iPhone, który udostępnia internet przez USB (**Personal Hotspot**), łączy MPC z
siecią bez routera i komputera. Pobieranie zużywa dane komórkowe telefonu.

1. Włóż zasilany hub USB do portu USB-C w MPC, a iPhone'a do huba, jego
   kablem. iPhone podłączony prosto do MPC nie działa: port nie daje
   zasilania.
2. W **Settings** > **SYSTEM** ustaw **USB HOST** na **On**.
3. Na iPhonie otwórz **Settings** > **Personal Hotspot** i włącz **Allow
   Others to Join**.
4. Gdy **NETWORK** pokazuje **Tap Trust on the iPhone**, odblokuj telefon,
   stuknij **Trust** i wpisz jego kod. MPC to zapamiętuje: następnym razem
   telefon łączy się sam.
5. Poczekaj, aż **NETWORK** pokaże adres.

**Turn on Personal Hotspot** znaczy, że brakuje kroku 3. Jeśli stuknąłeś
**Don't Trust**, odłącz telefon i podłącz go ponownie.

Strona w przeglądarce też tu pyta o **PIN**, jak przy adapterze USB Ethernet.
Gdy oba są w hubie, Perfect'OS pokazuje adres adaptera.

Karta pamięta telefon w `PerfectOS/iPhone`, więc **Trust** stukasz raz. Pliki
tam to klucze do telefonu: usuń folder, zanim dasz komuś kartę.

## Od utworu do zestawu na stronie w przeglądarce

Karta **Song → Kit** na stronie zamienia utwór (MP3, WAV, FLAC, Ogg, AIFF albo
M4A, najwyżej 10 minut) w cztery stemy i zestaw perkusyjny z 16 padami,
zapisany jako bank na karcie.

1. Otwórz **perfectos.local**, karta **Song → Kit**.
2. Wybierz utwór i nazwij zestaw (inaczej weźmie nazwę pliku).
3. **Rozdziel na**: **tym komputerze** (domyślnie) albo **MPC**.
4. **Wyślij i utwórz kit**. Pasek pokazuje, jak daleko to zaszło.

**Na komputerze** przeglądarka rozdziela utwór procesorem komputera: tym samym
silnikiem co MPC (Spleeter), ale kilka sekund na minutę utworu. Za pierwszym
razem strona wczytuje model separacji z karty (78 MB) i go zachowuje. Cztery
stemy idą do MPC, które tnie zestaw. Zostaw stronę otwartą do końca.

**Na MPC** utwór trafia do `PerfectOS/Samples/Imports`, a maszyna rozdziela go
sama: około minuty na minutę utworu, trzy razy tyle przy **Najlepsza jakość**.
Możesz zamknąć stronę i w tym czasie grać dalej.

**Co dostajesz:**

- Cztery stemy w `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` i `VOCALS`.
- Dźwięki zestawu w `Samples/Song Kits/<name>`: uderzenia ze stemu perkusji,
  posortowane według brzmienia: dla każdego rodzaju najpierw dźwięk, którego
  utwór używa najczęściej.
- Bank w `Samples/Banks`, nazwany `<name> <tempo> BPM`: bank A to zestaw ze
  stopą na padzie 1 (1 stopa, 2 werbel, 3 hi-hat, 4 talerz, 5 tom, 6 drugi
  werbel, 7 otwarty hi-hat, 8 floor tom, 9–16 więcej wariantów), bank B to
  cztery stemy na padach 1–4, bank C to ten sam zestaw posortowany (1–2 stopy,
  3–4 i 8 werble, 5–6 zamknięte hi-haty, 7 otwarty hi-hat), bank G to zestaw
  ułożony jak w Beat-Train (1 werbel, 2 hi-hat, 3 tom, 4 talerz, 5 stopa, 8
  floor tom), banki D, E i F to 16 chopów basu, muzyki i wokalu, takt po takcie
  w tempie utworu (prawie cichy stem nie dostaje banku). Otwórz go z folderu
  **Banks** przeglądarki sampli jak bank, który sam zapisałeś: karta LOAD KIT
  kładzie każdy bank na jego miejscu (od A do G). Tempo w jego nazwie ustawia
  tempo projektu.

Strona pokazuje 16 padów: klikaj je, żeby usłyszeć każdy dźwięk. **Pobierz kit
(.zip)** ściąga dźwięki zestawu na komputer, a każdy stem ma własny link do
pobrania. Zestawy zrobione wcześniej są wymienione na dole strony.

**Wczytaj na MPC.** Ten przycisk, pod padami albo na liście zestawów, otwiera
na MPC nowy projekt z zestawem na ścieżce 1: wszystkie jego banki na miejscu (A
zestaw, B stemy, C zestaw w kolejności MPC, od D do F chopy), bez przeglądarki
ani LOAD KIT. Projekt przyjmuje nazwę zestawu i tempo jego banku. Gdy projekt
otwarty na MPC ma niezapisane zmiany, strona najpierw pyta: **Zapisz, potem
wczytaj**, **Wczytaj bez zapisywania** albo **Anuluj**.

**Przytnij dźwięk zestawu.** Kliknij pad: jego fala otwiera się w stemie
perkusji, wokół uderzenia. Przeciągnij zieloną linię (początek) i czerwoną
(koniec), posłuchaj przyciskiem **Odtwórz wycinek**, potem **Zapisz**: MPC tnie
dźwięk jeszcze raz ze stemu perkusji i zastępuje plik. Na MPC wczytaj bank
ponownie, żeby usłyszeć nowy dźwięk.

**Beat-Train.** Każdy zestaw robi też utwór w `BeatTrain/Songs/<name>`: jego
partyturę perkusji (4 poziomy) z uderzeń stemu perkusji, cztery stemy jako jego
audio i folder `sounds` z dźwiękami zestawu dla każdego padu. **Zagraj w
Beat-Train** otwiera stronę gry (zobacz [Beat-Train](beat-train.md)). Dla
zestawu zrobionego wcześniej **Utwórz dla Beat-Train** na liście go tworzy.

**Usuń zestaw.** **Usuń** na liście najpierw pokazuje wszystko, co zniknie z
karty (dźwięki zestawu, jego bank, jego cztery stemy i jego utwór Beat-Train),
a potem usuwa to po twoim potwierdzeniu. Tego nie można cofnąć.

MPC rozdziela jedną rzecz naraz: gdy STEMS działa na maszynie, strona czeka na
nią.

## Aktualizacja Perfect'OS

1. Pobierz zip nowego wydania (`PerfectOS-MPC-Sample-<version>.zip`). Nie
   rozpakowuj go.
2. Skopiuj zip na najwyższy poziom karty, przez **SD card access** albo
   czytnik kart. Albo wyślij go z przeglądarki: gdy MPC jest połączone z
   komputerem kablem USB-C, otwórz **http://perfectos.local** (albo
   **http://192.168.155.1**), wybierz zip pod **Aktualizacja** i naciśnij
   **Wyślij**.
3. Gdy odtwarzanie jest zatrzymane, Perfect'OS pyta **Update to <version>?**.
   Naciśnij **B3** (**INSTALL**). Żeby na razie zostać przy tej wersji,
   naciśnij **B1** (**LATER**). Perfect'OS zapyta znowu po SD card access albo
   przy następnym starcie.
4. Perfect'OS zapisuje projekt, sprawdza zip, zapisuje go na karcie i
   uruchamia się ponownie. Nagłówek pokazuje wtedy **Updated to <version>**.
   Perfect'OS usuwa zip z karty.

![Pytanie o aktualizację](../../images/screens/updateask.png)

Perfect'OS oferuje tylko oficjalne wydania nowsze niż działające. Zip, który
zmieniono albo który nie pochodzi ze strony wydań Perfect'OS, jest ignorowany.
Jeśli aktualizacja się nie powiedzie (na przykład karta jest pełna), ekran
pokazuje powód i nic się nie zmienia. Naciśnij **B1**, żeby go zamknąć.
Poprzednia wersja zostaje na karcie w `autorun/perfectos.prev`.

Melodee 0.1.0 nie może się tak zaktualizować. Żeby przejść z 0.1.0, zainstaluj
nową wersję ręcznie, jak w [Install](../../../README.md#install).

### Aktualizacje i menu startowe

Aktualizacja instaluje się tam, skąd Perfect'OS działa: na górze karty
(`autorun/perfectos`) albo w folderze menu startowego, takiego jak SampleBoot
(`autorun/mods/<name>/perfectos`). Pod menu startowym własne pliki `autorun.sh`
menu zostają nietknięte. Kroki są w obu przypadkach takie same.

---

Previous: [MIDI i synchronizacja](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)
