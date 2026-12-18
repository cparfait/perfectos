# Szybki start z Perfect'OS

Ten poradnik prowadzi od pliku zip z wersją do zapisanego beatu z zestawem
i instrumentem wtyczkowym. Perfect'OS to fork Melodee 0.18.1 autorstwa Kerema
Kiliça (Ellic Studio), na licencji AGPL-3.0. Każdą stronę i każdy element
sterujący opisuje [instrukcja](GUIDE.md).

**Jesteś nowy w MPC?** Zainstaluj według kroku 1, potem idź za tym szybkim
startem i trzymaj przy urządzeniu jednostronicową
[ściągawkę](cheat-sheet.md).

1. [Instalacja](#1-instalacja)
2. [Poznaj elementy sterujące](#2-poznaj-elementy-sterujące)
3. [Wybierz ścieżkę](#3-wybierz-ścieżkę)
4. [Wczytaj sample do zestawu](#4-wczytaj-sample-do-zestawu)
5. [Edytuj pad](#5-edytuj-pad)
6. [Nagraj beat](#6-nagraj-beat)
7. [Dodaj instrument wtyczkowy](#7-dodaj-instrument-wtyczkowy)
8. [Zapisz projekt](#8-zapisz-projekt)
9. [Wyjdź z Perfect'OS](#9-wyjdź-z-perfectos)

## 1. Instalacja

Potrzebujesz:

- Akai MPC Sample z firmware **1.3.0.12**, **1.4.0.7** lub **1.4.0.8**.
  Na każdym innym firmware Perfect'OS się nie uruchomi, a oryginalna
  aplikacja działa dalej.
- Na firmware 1.4: włączonego **Developer Mode** w ustawieniach oryginalnej
  aplikacji, na stronie **DEV ENHANCEMENTS (BETA)**.
- Karty microSD.
- Pliku zip z wersją, `PerfectOS-MPC-Sample-<version>.zip`.

W zipie jest folder `autorun` i plik `autorun.sh`. Plik `README.txt` i licencje
są w `autorun/perfectos/`.

Żeby zainstalować Perfect'OS:

1. Zrób kopię zapasową karty. Jeśli na jej najwyższym poziomie jest folder
   `autorun`, przenieś go w bezpieczne miejsce. Folder `autorun` z Perfect'OS
   go zastępuje.
2. Rozpakuj wersję i skopiuj folder `autorun` oraz plik `autorun.sh` na
   najwyższy poziom karty. Na karcie są teraz `autorun.sh`,
   `autorun/autorun.sh` i `autorun/perfectos/`. Niczego w nich nie edytuj
   i nie zmieniaj nazw: MPC nie uruchomi autorun, którego pliki się zmieniły.
3. Opcjonalnie: żeby używać wtyczek, utwórz na karcie w folderze `PerfectOS`
   folder o nazwie `Plugins` (`PerfectOS/Plugins`) i skopiuj do niego swoje
   wtyczki. Zip z wersją wtyczki można wrzucić bez rozpakowywania: Perfect'OS
   rozpakuje go przy następnym otwarciu wyboru wtyczek. Co działa, opisuje
   rozdział [Wtyczki](guide/plug-ins.md).
4. Włóż kartę do MPC i włącz go. Najpierw startuje oryginalna aplikacja.
   Na firmware 1.4 pyta, czy uruchomić skrypt autorun z karty: naciśnij
   Yes. Po kilku sekundach startuje Perfect'OS z nowym projektem otwartym na
   ścieżce 1.
5. Za pierwszym razem Perfect'OS pyta o język lekcji: **English**
   (domyślnie), **Français**, **Deutsch**, **Italiano**, **Español**,
   **Polski**, **简体中文** (chiński), **日本語** (japoński), **한국어**,
   **Nederlands**, **Русский** (rosyjski), **Українська** (ukraiński) lub
   **Português** (koreański). Obróć enkoder na wybrany i wciśnij go (**B1**
   zostawia angielski). Potem otwiera się **LEARN**, lista lekcji: wciśnij,
   żeby zacząć pierwszą, albo naciśnij dwa razy **B1**, żeby przejść do
   swojego projektu. Język możesz zmienić później (zobacz [Język
   lekcji](guide/basics.md#język-lekcji)).

Perfect'OS niczego nie zmienia w samym MPC. Żeby go wyłączyć, usuń z karty
folder `autorun` i plik `autorun.sh`.

Gdy Perfect'OS działa, podłącz MPC do komputera przez USB-C i otwórz w
przeglądarce **http://perfectos.local**. Strona instaluje wtyczki i
aktualizacje, przenosi pliki na kartę i z karty, a także zawiera ten szybki
start i instrukcję. Jak później zaktualizować Perfect'OS, opisuje
[Aktualizacja Perfect'OS](guide/projects-and-files.md#aktualizacja-perfectos).

> **Co dalej?** Perfect'OS jest zainstalowany. Przejdź do kroku 2 poniżej,
> potem przeczytaj w instrukcji [Podstawy](guide/basics.md). Na MPC lekcje z
> lektorem (przytrzymaj enkoder, **B3** **GO**, pad 16 **LEARN**)
> prowadzą przez każdy gest. Jeśli czytasz po francusku, kurs dla początkujących
> [Premiers pas](../fr/premiers-pas/README.md) krok po kroku prowadzi od pierwszych
> dźwięków do gotowego utworu.

## 2. Poznaj elementy sterujące

Drukowane przyciski zachowują swoje znaczenie z MPC. Funkcje wydrukowane pod
padami to **SHIFT** + pad, tak jak w oryginalnej aplikacji. Poniższa mapa
pokazuje, co robi każdy przycisk w Perfect'OS.

![Elementy sterujące MPC Sample w Perfect'OS](../images/guide/panel.png)

Każda strona ma ten sam układ:

![Części strony Perfect'OS](../images/guide/screen.png)

Te elementy działają tak samo na każdej stronie:

| Element | Działanie |
| --- | --- |
| **B1**, **B2**, **B3** | Wybierają stronę lub akcję nazwaną nad każdym przyciskiem. |
| **K1**, **K2**, **K3** | Ustawiają wartość na kafelku nad każdą gałką. |
| Enkoder (obrót) | Przesuwa po liście albo dostraja kafelek w ramce. |
| Enkoder (wciśnięcie) | Otwiera element pod kursorem albo przechodzi do następnego kafelka. |
| Enkoder (przytrzymanie) | Otwiera **Menu**: zadania strony (**HERE**) i 16 miejsc (**GO**). |
| **SHIFT** + wciśnięcie enkodera | Wraca o jedną stronę. |
| **SHIFT** + **−** / **+** | Cofnij / ponów. |

Perfect'OS startuje w trybie **Full**, który pokazuje wszystkie strony.
**Basic** pokazuje strony oryginalnej aplikacji oraz ścieżki, wtyczki, mikser
i Song. Żeby przełączyć, naciśnij **SHIFT** + **Pad 8** (Settings) i obróć
**K1** (**FEATURES**). Zobacz [Basic i Full](guide/settings.md#basic-i-full).

Perfect'OS ma dziewięć lekcji z lektorem w **LEARN**: głos objaśnia każdy
krok w twoim języku, a pady, które wymienia, się zapalają. Obróć enkoder w
lewo, żeby jeszcze raz usłyszeć krok. Żeby otworzyć LEARN, przytrzymaj
enkoder, naciśnij **B3** (**GO**), potem pad 16, albo wybierz kafelek
**Learn** na pustej ścieżce. Zobacz [Lekcje](guide/basics.md#lekcje).

## 3. Wybierz ścieżkę

Perfect'OS ma 16 ścieżek, po jednej na każdy pad. Pad 1 (lewy dolny róg) to
ścieżka 1.

Żeby wybrać ścieżkę, przytrzymaj **PAD BANK** i naciśnij pad. Działa to na
każdej stronie.

Nowy projekt nie ma ścieżek. Otwiera się na ścieżce 1 z rodzajami ścieżek,
więc najpierw wybierasz, czym ona jest ([krok 4](#4-wczytaj-sample-do-zestawu)
robi z niej zestaw). Pozostałe ścieżki zostają puste, dopóki nie wybierzesz,
czym są (zobacz [krok 7](#7-dodaj-instrument-wtyczkowy)).

Żeby zmiksować ścieżki, naciśnij razem **PAD FX** i **KNOB FX**, a otworzy się
mikser. Każda ścieżka to pasek; wybrana jest podświetlona. Przytrzymaj **+**,
żeby zobaczyć jej kartę (wysyłki, EQ lub kompresor), przytrzymaj **−**, żeby
wrócić do pasków. Naciśnij pad albo obróć enkoder, żeby wybrać ścieżkę.
Fader ustawia jej poziom, **K1**–**K3** jej wysyłki A–C. Naciśnij **B2**, żeby
wejść w jej EQ, i **B3** dla jej kompresora (zobacz
[Mikser](guide/mixer-and-effects.md#mikser)).

![Mikser](../images/screens/mixer.png)

## 4. Wczytaj sample do zestawu

Perfect'OS czyta pliki WAV (16, 24 lub 32 bity), MP3, FLAC, Ogg Vorbis i AIFF
(dowolna częstotliwość próbkowania; WAV do 6 godzin) z `PerfectOS/Samples` na
karcie albo z dowolnego innego miejsca na niej. Czyta też wewnętrzne sample
fabryczne MPC.

1. Wybierz ścieżkę 1 (przytrzymaj **PAD BANK**, naciśnij pad 1). W nowym
   projekcie pokazuje rodzaje ścieżek.
2. Obróć enkoder na **Drum** i wciśnij go, potem wciśnij na **Card**.
   Ścieżka 1 jest teraz zestawem i otwiera się przeglądarka sampli. Na ścieżce,
   która już jest zestawem, naciśnij **SAMPLE SELECT**, żeby otworzyć
   przeglądarkę.
3. Obróć enkoder, żeby poruszać się po liście. Wciśnij enkoder, żeby otworzyć
   folder. Naciśnij **B1**, żeby wyjść z folderu.
4. Naciśnij **B2**, żeby przełączać między kartą (**CARD**) a samplami
   fabrycznymi MPC (**INTERNAL**).
5. Naciśnij **B3**, żeby włączyć **PREVIEW**. Każdy plik gra, gdy na niego
   przejdziesz. **PREVIEW** zostaje włączony, dopóki go nie wyłączysz.
6. Uderz w pad, na który chcesz wczytać, potem wciśnij enkoder na pliku.
   Plik wczytuje się na ostatni uderzony pad.

Żeby wczytać plik na następny pusty pad, przytrzymaj **SHIFT** i naciśnij
dowolny pad.

![Przeglądarka sampli](../images/screens/samples.png)

Przeglądarka wczytuje na pad także instrumenty SFZ, programy i rozszerzenia
MPC, EXS24, SoundFont i DecentSampler. Zobacz
[Instrumenty samplowane](guide/kits-and-sampling.md#samplowane-instrumenty).
Wciśnij na zestawie MPC, żeby otworzyć **LOAD KIT**: wczytuje cały zestaw albo
tylko wybrane banki. Zobacz
[Wczytywanie sampli](guide/kits-and-sampling.md#wczytywanie-sampli).

## 5. Edytuj pad

Naciśnij **SAMPLE**, żeby otworzyć **Stage**. Stage zawiera szybkie strony
wybranej ścieżki. Na zestawie są to strony trybu Sample z oryginalnej
aplikacji dla ostatnio uderzonego pada.

![Stage na zestawie: TRIM](../images/screens/trim.png)

- **B1** przełącza **TRIM**, **LAYERS**, **TUNE** i **AMP ENV** (na
  instrumencie samplowanym: **ZONES**, **TUNE** i **AMP ENV**).
- **B2** przełącza **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** i **MIDI FX**
  (całego zestawu).
- **B3** przełącza **MIX**, **SENDS**, **FX** (własne efekty pada),
  **FILTER** i **FILT ENV**. Na **FILTER** przytrzymaj **SHIFT** dla filtra
  zestawu.

Naciśnij ponownie przycisk z kreską, żeby przejść do jego następnej strony.
Kropki pod przyciskiem to jego strony; długa kropka to ta otwarta. Pozostałe
znaczki na przyciskach opisuje [Ekran](guide/basics.md#ekran).

W trybie Basic zestaw ma siedem stron oryginalnej aplikacji, **FX** i
**MIDI FX**: **TRIM**, **TUNE** i **AMP ENV** na **B1**, **PLAY** i
**MIDI FX** na **B2** oraz **MIX**, **FX**, **FILTER** i **FILT ENV** na
**B3**. Full dodaje pozostałe strony.

Na **TRIM** użyj **K1**, żeby ustawić punkt początkowy, **K2** punkt końcowy
i **K3** punkt pętli. Przytrzymaj **SHIFT** i obróć gałkę, żeby przybliżyć w
tym punkcie.

Żeby pociąć sampel na kawałki, naciśnij **CHOP**. Zobacz
[Chop](guide/kits-and-sampling.md#chop).

## 6. Nagraj beat

1. Naciśnij **SEQ**, żeby otworzyć **Clips**. Jeśli zamiast tego otworzy się
   Roll albo Motion, naciśnij **B1** (**CLIPS**). Klipy banku A wybranej
   ścieżki są ułożone jak pady: pad 1 w lewym dolnym rogu to **A1** (bank A,
   pad 1). Nowa ścieżka jest na **A1**. Na Clips pad uruchamia klip na wybranej
   ścieżce. Nie gra zestawu.
2. Użyj **K1**, żeby ustawić długość klipu w taktach, **K2** dla siatki (Q)
   i **K3** dla swingu klipu wybranej ścieżki (50 % to równo). Swing dla
   wszystkich ścieżek to **K2** na stronie Tempo (przytrzymaj **TAP TEMPO**).
   Nowy klip jest **Free**: zostaw **K1** na **Free**, a pierwsze nagranie
   ustawi długość (zobacz
   [Długość Free](guide/sequencing.md#dowolna-długość)). Żeby ustawić te kafelki
   na dowolnej stronie, przytrzymaj **SEQ** i obracaj **K1**–**K3**.
3. Naciśnij **SAMPLE**, żeby otworzyć **Stage**. Pady znowu grają zestawem.
4. Naciśnij **SEQ RECORD**. Przycisk miga, a ekran pokazuje, że nagrywanie
   jest uzbrojone.
5. Naciśnij **PLAY**. Nagrywanie się zaczyna. Zagraj na padach.

   ![SEQ RECORD uzbrojony](../images/screens/recarmed.png)

6. Naciśnij ponownie **SEQ RECORD**, żeby zakończyć nagrywanie. Odtwarzanie
   trwa dalej.
7. Naciśnij **STOP**, żeby zatrzymać.

Każde nagranie to jeden krok cofania. Naciśnij **SHIFT** + **−**, żeby je
cofnąć.

Opcje nagrywania:

- **SHIFT** + **Pad 4**: włącza lub wyłącza jednotaktowe odliczanie.
- **SHIFT** + **Pad 10**: włącza lub wyłącza **Rec Quantize**. Na początku
  jest włączony: nagrane nuty trafiają na Q klipu.
- **SHIFT** + **TAP TEMPO**: ustawia metronom na Off, On lub Rec.

Żeby nagrywać do innego klipu, przytrzymaj **SEQ** i naciśnij jego pad, na
dowolnej stronie. Podczas odtwarzania zaczyna się, gdy skończy się grający
klip.

Sceny są domyślnie wyłączone. Scena trzyma po jednym klipie dla każdej
ścieżki, więc jeden pad zmienia wszystkie ścieżki. Jak z nich korzystać,
opisują [Sceny](guide/sequencing.md#sceny).

Żeby edytować nuty, naciśnij **SEQ**, potem **B2** (**ROLL**) dla piano roll,
albo naciśnij **SHIFT** + **SEQ** dla **Step Edit**. W Step Edit naciśnij
**SHIFT** + **B1** (**PADS**) dla trybu **STEPS**: każdy pad ustawia lub
kasuje krok taktu. Na zestawie STEPS edytuje ostatnio uderzony pad.

![Step Edit w trybie STEPS](../images/screens/stepeditsteps.png)

## 7. Dodaj instrument wtyczkowy

Perfect'OS wczytuje instrumenty VST3, LV2, CLAP i VST2 zbudowane dla
procesora ARM w MPC, w tym syntezatory Melodee Poly, Melodee PD i Melodee
Chip. Najpierw wrzuć je do folderu `PerfectOS/Plugins` na karcie (zobacz
[krok 1](#1-instalacja)). Syntezatory Melodee to darmowe pliki do pobrania;
zobacz [Wtyczki](guide/plug-ins.md).

1. Przytrzymaj **PAD BANK** i naciśnij pad 2, żeby wybrać ścieżkę 2.
2. Ścieżka jest pusta, więc Stage otwiera się z rodzajami ścieżek, jak w MPC:
   **Drum** (pusty zestaw, sample z karty albo nagranie), **Keygroup**
   (instrument grany na całej klawiaturze), **Plugin** (instrument
   wtyczkowy), **MIDI** (zewnętrzny instrument na wyjściu MIDI Out albo USB)
   i **Audio** (nagranie z wejścia).

   ![Stage na pustej ścieżce](../images/screens/stageemptysynth.png)

3. Obróć enkoder na **Plugin** i wciśnij go. Wybór wtyczek otwiera się w
   folderze `PerfectOS/Plugins`.
4. Obróć enkoder na wtyczkę i wciśnij go, żeby ją wczytać. Wtyczki, które
   nie mogą działać na MPC, są przyciemnione. Gdy wtyczka się wczyta, Perfect'OS
   wraca na stronę, na której byłeś.

   ![Wybór wtyczek](../images/screens/plugins.png)

5. Naciśnij **SAMPLE**, żeby otworzyć Stage, i zagraj na padach. Żeby
   ustawić tonację i skalę, w jakiej grają pady, przytrzymaj **SAMPLE**, żeby
   zobaczyć **Keys**, i obróć **K1** dla pierwszego dźwięku, **K2** dla skali
   i **K3** dla układu padów. Naciśnij **−** / **+**, żeby zmienić oktawę.

   ![Keys](../images/screens/keys.png)

6. Naciśnij ponownie **SAMPLE**, żeby zobaczyć **PRESETS**, pierwszą stronę
   **B1**. Obracaj enkoder, żeby przechodzić po presetach wtyczki, albo
   wciśnij go, żeby zobaczyć całą listę. **K1**–**K3** to **FILTER**,
   **ECHO** i **SPACE** w każdej wtyczce.

   ![Stage PRESETS na ścieżce z wtyczką](../images/screens/stagepluginpresets.png)

7. Naciśnij **B1** dla **EDIT**, jego następnej strony: własne parametry
   wtyczki pojawiają się na **K1**–**K3**, w rzędach po trzy. Obracaj
   enkoder, żeby przechodzić po rzędach, i naciskaj **−** / **+**, żeby wejść
   na poprzednią lub następną stronę wtyczki.

   ![Stage EDIT: parametry wtyczki](../images/screens/stagepluginedit.png)

Ścieżkę z wtyczką nagrywasz tak samo jak zestaw w
[kroku 6](#6-nagraj-beat).

## 8. Zapisz projekt

Perfect'OS zapisuje projekt sam, trzy sekundy po ostatnim użyciu elementu
sterującego, gdy nic nie gra. Nowy projekt zapisuje się jako **Project 1**,
**Project 2** i tak dalej. Żeby nadać mu własną nazwę:

1. Naciśnij **SHIFT** + **Pad 16**, żeby otworzyć **Project**.
2. Naciśnij **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS prosi o nazwę. Pady piszą jak klawisze telefonu: naciskaj każdy
klawisz raz na każdą literę, a Perfect'OS znajdzie słowo. Pady 1 i 3
przechodzą po innych możliwościach, pad 2 wpisuje spację, pad 12 przełącza na
cyfry, a pad 16 kasuje. Obróć enkoder, żeby przesunąć kursor.
Naciśnij **B3** (**SAVE**) albo wciśnij enkoder, żeby zapisać. Naciśnij
**B1**, żeby anulować.

![Nadawanie nazwy projektowi](../images/screens/nameproject.png)

Projekty zapisują się w `PerfectOS/Projects` na karcie. Żeby otworzyć inny
projekt, naciśnij **B2** (**OPEN**) na stronie Project.

## 9. Wyjdź z Perfect'OS

Naciśnij krótko **POWER**. Otwiera się ekran Exit:

- **B1** (**STAY**): wraca do Perfect'OS.
- **B2** (**POWER OFF**): zapisuje projekt i wyłącza MPC.
- **B3** (**MPC APP**): zapisuje projekt i wraca do oryginalnej aplikacji
  do następnego włączenia MPC.
- **OTHER OS**: obróć enkoder na rząd pod przyciskami i wciśnij go. MPC
  uruchamia się ponownie w menu startowym karty, na przykład SampleBoot, żeby
  wystartować inny system (zobacz [Other OS](guide/basics.md#other-os)).

![Ekran Exit](../images/screens/exitcard.png)

Gdy Perfect'OS wystartuje ponownie, otwiera projekt, który miałeś otwarty.

## Co dalej

- [Podstawy](guide/basics.md): ekran, poruszanie się, przytrzymywane
  przyciski, Menu, lekcje i cofanie.
- [Ściągawka](cheat-sheet.md): przyciski i podstawowe gesty na jednej
  stronie do wydruku.
- [Przesiadka z oryginalnego MPC Sample](guide/coming-from-the-stock-mpc-sample.md):
  co jest takie samo, a co inne.
- [Sekwencjonowanie](guide/sequencing.md): klipy, sceny, Roll, Step Edit
  i blokady parametrów.
- [Utwór](guide/song.md): układaj klipy i eksportuj miks albo projekt MPC 3.
- [Ścieżki Keygroup](guide/instrument-and-midi-tracks.md#ścieżki-keygroup)
  i auto sampler, który sampluje wtyczkę albo zewnętrzny instrument.
- [Ścieżki audio](guide/audio-tracks.md): nagraj wejście do klipu.
- [Progresje akordów](guide/instrument-and-midi-tracks.md#progresje-akordów):
  przytrzymaj **16 LEVELS** i naciśnij **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): arpeguj, powtarzaj
  albo losuj nuty ścieżki, albo graj je w innej skali.
- [Looper](guide/looper.md): naciśnij razem **LOOP** i **16 LEVELS** (w
  trybie Full).
- [Efekty](guide/mixer-and-effects.md): łańcuchy efektów, Knob FX i Pad FX.
- [Co dodaje Perfect'OS](guide/overview.md#what-perfectos-adds): co
  Perfect'OS wnosi ponad Melodee.
