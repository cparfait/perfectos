# Podstawy

Previous: [Przesiadka z oryginalnego MPC Sample](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Ścieżki](tracks.md)

## Panel

![Elementy sterujące MPC Sample w Perfect'OS](../../images/guide/panel.png)

Mierniki poziomu na prawo od ekranu pokazują miks, lewy i prawy kanał, przed
**MAIN VOLUME**. Na Record i Input Config oraz gdy nagrywanie czeka lub trwa,
pokazują zamiast tego wejście. Świecą jak w oryginalnej aplikacji: trzy
zielone światła i żółte po przekroczeniu −24, −12, −6 i −3 dBFS, czerwone po
przekroczeniu −0,1 dBFS.

## Ekran

![Części strony Perfect'OS](../../images/guide/screen.png)

Nagłówek pokazuje stan za pomocą symbolu i krótkiego słowa: trójkąta play,
kwadratu stop, czerwonej kropki podczas nagrywania i czerwonego kółka, gdy
nagrywanie jest uzbrojone. **Pasek miejsca** pod przyciskami ekranowymi
pokazuje, gdzie jest odtwarzanie: zielony podczas grania, czerwony podczas
nagrywania, bursztynowy, gdy czeka na początek taktu.

Po naciśnięciu biały znaczek w nagłówku na chwilę mówi, co się stało: symbol
i od jednego do trzech słów. Ptaszek to wynik (**B01 · 3 CUTS**), przekreślone
kółko to naciśnięcie, które tu nic nie robi (**SCENES OFF**). Limit pokazuje
symbol tego, czego dotyczy (nożyczki i **128 MAX**). Kosz z **SHIFT** **−**
obok nazywa to, co zabrało kasowanie; **SHIFT** + **−** to przywraca. Zadanie,
które trwa (wydruk, render, Stems, zapisywany plik), ma w nagłówku szarą
pigułkę z kółkiem, dopóki się nie skończy: **PRINTING T3**, **STEMS 2/4**.
Dlaczego naciśnięcie nic nie robi i gdzie to zmienić, wyjaśnia ta instrukcja.

Gdy pady nie grają wybraną ścieżką, pierwszy znaczek w nagłówku mówi, co
robią: **TRACKS**, **CLIPS**, **SCENES**, **STEPS**, **PAD FX**, **LOOPS**,
**LEVELS** lub **CHORDS**. Przycisk tej funkcji świeci jaśniej; w mikserze,
gdzie pady wybierają kanały, jest to **PAD BANK**. Naciśnij **SAMPLE**, żeby
otworzyć stronę dźwięku, gdzie pady znowu grają.

Listy działają tak samo na każdej stronie: symbol przed nazwą pokazuje, czym
jest wiersz (folder, sampel, instrument, wtyczka), a informacje o nim są przy
prawej krawędzi. **K1** skacze po dowolnej liście.

Te znaczki na przyciskach (**B1**–**B3**) i kafelkach (**K1**–**K3**) są takie
same na każdej stronie:

| Znaczek | Znaczenie |
| --- | --- |
| Kreska nad przyciskiem | Strona, widok lub tryb, w którym jesteś, albo używana wartość (tempo Note Repeat). |
| Kropki pod przyciskiem | Jego strony, po jednej kropce. Długa kropka to strona w widoku. Bez długiej kropki żadna z nich nie jest w widoku, a naciśnięcie otwiera stronę nazwaną przez przycisk. |
| Strzałka w górę po nazwie | Przycisk lub kafelek ma drugą funkcję z **SHIFT**. Przytrzymaj **SHIFT**: nazwa to druga funkcja, a strzałka jest wypełniona. |
| Strzałka w prawo przed nazwą | Przycisk prowadzi w inne miejsce albo przełącza na to, co nazywa (**INTERNAL**). |
| Światło po nazwie | Włączone (świeci) albo wyłączone (kółko). |
| Przycisk lub kafelek ciemniejszy od pozostałych | Teraz nic nie robi. |
| Pomarańczowa ramka wokół kafelków | Knob FX ma **K1**–**K3** (zobacz [Knob FX](mixer-and-effects.md#knob-fx)). |

## Nawigacja

| Element | Działanie |
| --- | --- |
| **B1**, **B2**, **B3** | Wybierają stronę lub akcję nazwaną nad każdym przyciskiem. Przycisk z kreską, naciśnięty ponownie, przechodzi do swojej następnej strony. Przycisk z kilkoma stronami po każdym naciśnięciu na chwilę wymienia je po nazwach. |
| **K1**, **K2**, **K3** | Ustawiają wartość na kafelku nad każdą gałką. |
| **SHIFT** + **K1**–**K3** | Ustawiają drugą wartość kafelka ze strzałką. |
| Enkoder (obrót) | Przesuwa po liście albo dostraja kafelek w ramce. |
| Enkoder (wciśnięcie) | Otwiera element pod kursorem albo przechodzi do następnego kafelka. Działa, gdy puścisz. |
| Enkoder (przytrzymanie) | Otwiera **Menu** (zobacz niżej). |
| **SHIFT** + wciśnięcie enkodera | Wraca o jedną stronę. |
| Przycisk, który otworzył stronę | Na Fader, Time Correct, Compressor, Settings, Song, Project, Input Config, Step Edit, w przeglądarce sampli i w arkuszu PRINT naciśnij go ponownie, żeby zamknąć stronę. |
| **−** / **+** | Zmieniają oktawę na stronach grania, bank na stronach zestawu albo przesuwają po liście. |
| **SHIFT** + **−** / **+** | Cofnij / ponów. |

![Strony przycisku, wymienione po naciśnięciu](../../images/screens/keylist.png)

## Przytrzymywane przyciski

Trzy przyciski działają tak samo, gdy je przytrzymasz, na każdej stronie: pady
coś wybierają, a **K1**–**K3** to ustawiają. Puść, a własne kafelki strony
wracają. Kafelki przytrzymanego przycisku przejmują też gałki od Knob FX.

| Przytrzymaj | Pady wybierają | K1–K3 ustawiają |
| --- | --- | --- |
| **SAMPLE** | Pad zestawu, bez grania | Jego wysokość, poziom i panoramę |
| **SEQ** | Klip wybranej ścieżki (**SHIFT** + pad, przy włączonych **Scenes**: scenę, na każdej ścieżce) | Długość, Q i swing klipu wybranej ścieżki |
| **PAD BANK** | Ścieżkę | Jej poziom, panoramę i wysyłkę do busa A |

Na ścieżce instrumentu przytrzymany **SAMPLE** pokazuje zamiast tego klawisze
oraz ich dźwięk podstawowy, skalę i układ.

## Menu

Przytrzymaj chwilę enkoder, żeby otworzyć **Menu** nad dowolną stroną. Ma dwie
połowy. **B1** (**BACK**) je zamyka.

**B2** (**HERE**) wymienia jako kafelki to, co otwarta strona potrafi, a czego
nie mówi żaden wydrukowany przycisk. Każdy kafelek pokazuje pod nazwą swój
skrót, więc Menu uczy też skrótów. Obróć enkoder, żeby wybrać kafelek, i
wciśnij go.

![Menu: HERE](../../images/screens/menuhere.png)

**B3** (**GO**) pokazuje 16 miejsc, ułożonych jak pady. Naciśnij pad, żeby
otworzyć jego miejsce, albo obróć enkoder i wciśnij. Pady świecą w czterech
kolorach: dźwięk, scena, miks i projekt. Wiersz u dołu pokazuje, jak podświetlone
miejsce otwiera się bez Menu.

![Menu: GO](../../images/screens/menugo.png)

| Pad | Miejsce | Pad | Miejsce |
| --- | --- | --- | --- |
| 1 | Stage | 9 | Mixer |
| 2 | Browser | 10 | Other OS |
| 3 | Record | 11 | Effects |
| 4 | Chop | 12 | Looper |
| 5 | Scene | 13 | Song |
| 6 | Roll | 14 | Project |
| 7 | Step Edit | 15 | Settings |
| 8 | Motion | 16 | Learn |

Menu zawsze otwiera się na **GO**. **B2** pokazuje **HERE**, gdy strona ma coś do wyliczenia (Stage, strony
miksera, Scenes, Clips, Roll, Motion, MOD i Step Edit), oraz **HELP**. Każdy inny przycisk zamyka Menu i robi swoje. W trybie Basic
(zobacz [Ustawienia](settings.md#basic-i-full)) pady 8 i 12 są puste.

**Pomoc strony.** W Menu naciskaj **B2** aż do **HELP**: cztery kafelki
podają to, co najważniejsze na otwartej stronie (do czego służy, podstawowe
gesty). **B2** przechodzi z **HERE** do **HELP** i z powrotem; wciśnij enkoder,
żeby wrócić na stronę. Pomoc jest w języku lekcji.

Nagłówek Menu pokazuje, ile procesora zużywają ścieżki (**CPU**), oraz udział
wybranej ścieżki (płatek śniegu: zamrożona).

## Other OS

Pad 10 w **GO**, **Other OS**, przełącza na inny system z karty, przez menu
startowe karty.

1. Przytrzymaj enkoder, naciśnij **B3** (**GO**), potem pad 10.
2. Perfect'OS pyta **Switch to another OS?**. Naciśnij **B3** (**RESTART**)
   albo **B1**, żeby zostać.
3. Przy włączonym **Autosave** projekt najpierw się zapisuje. Potem MPC
   restartuje.

MPC uruchamia się ponownie w menu startowym karty, takim jak SampleBoot, gdzie
wybierasz system. Bez menu startowego na karcie ponownie uruchamia Perfect'OS.

Ekran Exit ma ten sam wybór: naciśnij **POWER**, potem obróć enkoder poza
**STAY**, **POWER OFF** i **MPC APP** do wiersza **OTHER OS** i wciśnij go
(zobacz [Wyjście](exit-and-troubleshooting.md#wyjście)).

## Lekcje

Pad 16 w **GO** otwiera **LEARN**, lekcje z lektorem. Są też na ostatnim
kafelku pustej ścieżki, **Learn**, po **Audio** (zobacz
[Nowa ścieżka](tracks.md#nowa-ścieżka)).

LEARN pokazuje kursy jako kafelki, z czasem trwania każdego. Obróć enkoder,
żeby wybrać kurs, i wciśnij go, albo naciśnij **B3** (**START**). **B1**
wraca do **GO**. Ukończony kurs zachowuje ptaszek i pokazuje **DONE**.

| Kurs | Co obejmuje |
| --- | --- |
| Welcome | Jak działają lekcje, MPC i Perfect'OS, pierwsze dźwięki. |
| The Machine | Strony, **B1**–**B3**, **K1**–**K3**, **SHIFT**, cofanie, Menu i wyjście. |
| Playing | Pady, velocity, banki, zmiana zestawów, 16 Levels, wysokość i głośność pada. |
| Record | Tempo i metronom, beat w pętli, kwantyzacja i swing, Step Edit. |
| Build | Jedna ścieżka na rodzinę, zwrotka i refren, mute i solo, dwa hi-haty, które się dławią. |
| Sample | Wczytanie pętli, zachowanie dobrej części, nagranie własnego dźwięku, pocięcie go na kawałki, nowy beat. |
| Stems | Rozdzielenie pętli na perkusję, bas, muzykę i wokal, mute i solo, zamrożenie pada, resample. |
| Mixer | Głośność i panorama, wspólny pogłos, efekty ścieżek i mastera, efekty na żywo. |
| Make a song | Sceny na żywo, strona Song, zapis i eksport, przeniesienie na komputer. |

Podczas kursu:

- Głos mówi każdy krok w języku lekcji. Pierwszy kurs zaczyna się od
  objaśnienia, jak działają lekcje.
- Nagłówek pokazuje numer kroku i co zrobić. Przycisk lub pad kroku miga, a
  pady, które głos nazywa, się zapalają. **B1**–**B3** i **K1**–**K3** nie
  mają światła: na ekranie pulsuje zamiast tego etykieta przycisku albo
  kafelek gałki.
- Większość kroków wymaga jednego elementu, a każde inne naciśnięcie nic nie
  robi. W objaśnieniu wciśnij enkoder, żeby iść dalej. W kroku, w którym grasz
  swobodnie, działają wszystkie elementy; wciśnij enkoder, gdy skończysz.
  Niektóre kroki czekają na wynik, na przykład cztery kawałki na Chop.
- Obróć enkoder w lewo, żeby jeszcze raz usłyszeć krok. Nie działa to w
  kroku, który sam używa enkodera.
- Kurs działa na własnym projekcie, z fabrycznym zestawem MPC. Twój projekt
  najpierw się zapisuje i otwiera się ponownie po zakończeniu kursu. Projekt
  kursu nigdy nie jest zapisywany.
- Perfect'OS ustawia Settings > **SEQ** > **Scenes** na **On** i
  **Launch** na **Next bar**, więc sceny i klipy zmieniają się na następnym
  takcie. Twoje dwa ustawienia wracają po zakończeniu kursu (zobacz
  [Sceny](sequencing.md#sceny)).
- Kurs pokazuje strony trybu Basic, także gdy Perfect'OS jest w trybie Full.
- Żeby wyjść, przytrzymaj enkoder i naciśnij pad 16 (**LEAVE**).

Na końcu na chwilę pokazuje się **DONE** i twój projekt otwiera się ponownie,
a Menu się zamyka. Tak samo, gdy opuścisz kurs.

Kursy Sample i Stems używają dwóch pętli bez opłat licencyjnych, **Lesson Drum
Loop** i **Lesson Stems Loop**. Perfect'OS kopiuje je do `PerfectOS/Samples`
przy starcie.

Lekcje potrzebują karty i fabrycznych zestawów MPC w jego pamięci wewnętrznej.
Nie startują podczas nagrywania. Projekt MPC Sample, który właśnie otworzyłeś,
trzeba najpierw zapisać (Project, **B1**).

### Język lekcji

Lekcje mówią po angielsku, francusku, niemiecku, włosku, hiszpańsku,
polsku, chińsku (简体中文), japońsku (日本語), koreańsku (한국어), niderlandzku
(Nederlands), rosyjsku (Русский), ukraińsku (Українська) lub portugalsku
(Português). Domyślny jest angielski. Głos, tytuły kursów i pomoc stron idą za
nim; reszta ekranu zostaje po angielsku.

Przy pierwszym starcie Perfect'OS pyta o język: kafelki **LANGUAGE** pokazują
każdy język jego własnymi słowami. Obróć enkoder na jeden i wciśnij go albo
naciśnij **B3** (**PICK**). **B1** zostawia angielski. Kafelki **WELCOME**
oferują potem trzy wejścia, w języku lekcji: **Play the demo** (nowy projekt z
zestawem "Le Cercle" na padach), **First lesson** (lekcja Welcome) albo
**A kit from a song** (przypomnienie, żeby otworzyć perfectos.local na
komputerze). Obróć enkoder, potem wciśnij go albo naciśnij **B3** (**OK**).
**B1** (**SKIP**) pomija. Przy pierwszym starcie Perfect'OS przełącza się też
na **Basic** (zobacz [Basic i Full](settings.md#basic-i-full)).

Każdy kafelek języka pokazuje swoją flagę. Po pierwszym starcie kafelki
wracają przy każdym starcie, jako **START** / **LANGUAGE**, na używanym
języku: wciśnij enkoder albo naciśnij **B3** (**PICK**), żeby wziąć kafelek w
rękę, albo **B1** (**BACK**), żeby zostawić język. **B2** (**AT START**)
ukrywa je przy następnych startach: jego światło gaśnie, a nagłówek pokazuje
**HIDDEN AT NEXT START** (kolejne naciśnięcie je zostawia). Żeby je
przywrócić, ustaw Settings > **SCREEN** > **Language at start** na **On**.

Żeby zmienić język później:

- W LEARN naciśnij **B2**. Pokazuje używany język; każde naciśnięcie przechodzi
  do następnego.
- Albo otwórz Settings > **SCREEN** > **Language** (zobacz
  [Język](settings.md#język)).

### Ostatni projekt przy starcie

Perfect'OS nie otwiera sam twojego ostatniego projektu: pyta o to, po
kafelkach języka. **Kontynuuj** otwiera projekt, którego nazwa jest na
kafelku, **Nowy projekt** zaczyna pusty, a **Inny projekt** pokazuje listę
projektów. Obróć enkoder, potem wciśnij go albo naciśnij **B3** (**OK**).
**B1** (**SKIP**) zostaje na pustym projekcie. Żeby ostatni projekt otwierał
się bez pytania, naciśnij **B2** (**AT START**) albo ustaw Settings >
**SCREEN** > **Last project** na **Open at start**. Projekt ustawiony na
**OPEN AT START** na liście projektów zawsze otwiera się bez pytania.

## MPC Quest

Ostatnia karta w **LEARN**, **MPC Quest**, otwiera osiem gier do ćwiczeń
autorstwa mattaereal: krótkie ćwiczenia z punktami, dobre między kursami. Gra
jest w języku lekcji. Nie ma głosu, a nazwy gier, przycisków i efektów zostają
po angielsku.

![MPC Quest: gry](../../images/screens/quest-pl.png)

| Pad | Gra | Co ćwiczy |
| --- | --- | --- |
| 1 | Beat Highway | Uderzaj w rytmie w spadające nuty. |
| 2 | Ear Detective | Posłuchaj beatu i odtwórz go. |
| 3 | Beat Builder | Zbuduj pętlę, warstwa po warstwie. |
| 4 | Posture Lab | Która ręka i który palec na który pad. |
| 5 | Shortcut Dojo | Co robią przyciski i skróty w aplikacji MPC firmy Akai. |
| 6 | Knob & FX Lab | Co robią z dźwiękiem filtry, panorama i Gate. |
| 7 | Chop Lab | Potnij sampel na czyste kawałki i zagraj je. |
| 8 | 16-Levels Scale Lab | Zagraj bas lub melodię w tonacji. |

- **Start**: obróć enkoder na grę i wciśnij go albo uderz dwa razy w jej pad.
  Na dole widać, co robią **B1**, **B2** i **B3**.
- **Pady**: stopa na padzie 1, werbel na padzie 2, zamknięty hi-hat na padzie
  3. **PAD BANK** włącza układ lustrzany, na dwie ręce.
- **Wyjście**: **SHIFT** + **STOP** albo **POWER**. W Shortcut Dojo najpierw
  naciśnij **B1** albo użyj **POWER**.
- **Twój projekt** zatrzymuje się, zostaje wczytany i po powrocie jest taki
  sam. Gra nie otworzy się podczas nagrywania.
- **Pakiety**: **B2** na pierwszym ekranie zmienia pakiet; są trzy.
- **Pliki**: wyniki w `PerfectOS/Quest/progress.json`, eksport w
  `PerfectOS/Samples/Quest`.

## Przejęcie gałek

**K1**–**K3** to gałki absolutne. Gdy gałka nie stoi na wartości z kafelka,
kafelek pokazuje wartość przyciemnioną z kreską tam, gdzie jest gałka.
Domyślnie gałki używają przejęcia **Scaled**: wartość zbliża się do gałki, aż
się spotkają. Zmienisz to w [Ustawieniach](settings.md) (**KNOBS**).

## Cofanie

**SHIFT** + **−** cofa, **SHIFT** + **+** ponawia. Perfect'OS pamięta
ostatnie 512 kroków.

Przytrzymaj chwilę **SHIFT** + **−**, żeby otworzyć listę cofania. Pokazuje
kroki, najnowszy na górze, każdy z jego ścieżką i tym, jak dawno temu. **NOW**
oznacza, gdzie jesteś; cofnięte kroki są nad nim, przyciemnione.

- Obróć enkoder albo naciśnij **−** / **+**, żeby wybrać krok. Kroki nad nim
  robią się ciemne: zostaną cofnięte, gdy tam przejdziesz.
- Wciśnij enkoder albo naciśnij **B3** (**UNDO** lub **REDO** i ile), żeby
  wrócić lub przejść do przodu do stanu po tym kroku. **START** to stan przed
  każdym krokiem z listy.
- **B1** (**BACK**) zamyka listę bez zmian. Każdy inny przycisk ją zamyka i
  robi swoje. Nagranie to jeden krok. Obrót gałki to jeden krok na gałkę.
Mute, solo i transport nie są krokami cofania, podobnie jak metrum, prędkość
ścieżki i swing projektu. Wczytanie lub utworzenie projektu czyści historię
cofania.

## Kasowanie i kopiowanie

- **ERASE** + pad na zestawie, przy stopie: opróżnia pad.
- **ERASE** + pusty pad na zestawie, przy stopie: zamyka lukę. Pady po nim
  przesuwają się o jeden w dół, razem z nutami, przez jego bank i następny:
  w banku A pad 1 z B przesuwa się na A16, a pady z B przesuwają się o jeden w
  dół, zostawiając B16 puste. Bank C zostaje, a luka w banku H nigdy nie
  ściąga z A. Żeby wyjąć pad i zamknąć lukę, naciśnij **ERASE** + ten pad
  dwa razy: pierwsze naciśnięcie pokazuje kosz i `A05`, drugie strzałkę i to,
  które pady się przesunęły, na przykład `A06-B01 down one`. Każde naciśnięcie
  to jedno cofnięcie.
- **ERASE** + pad na zestawie, podczas grania: przytrzymaj oba, żeby kasować
  nuty tego pada, gdy głowica je mija. Nuty poza przytrzymaniem zostają. Jedno
  cofnięcie.
- **ERASE** + pad na ścieżce keygroup, z wtyczką lub MIDI: kasuje nuty tego
  klawisza. Jedno cofnięcie.
- **ERASE** + **CHOP** na Chop: usuwa każde cięcie, więc obszar znowu jest
  jednym kawałkiem. Jedno cofnięcie.
- **ERASE** + **SEQ RECORD** na zestawie: kasuje z klipu wszystkie nuty
  wybranego pada. Jedno cofnięcie. Przy włączonym 16 Levels to jest pad
  16 Levels, więc znikają wszystkie poziomy.
- **ERASE** + gałka: przywraca wartość domyślną.
- **ERASE** + fader: czyści tor Motion faderu. Jedno cofnięcie.
- **ERASE** naciśnięty sam kasuje to, co ma wybrane strona:

| Strona | ERASE sam |
| --- | --- |
| Roll | Wybraną nutę albo zaznaczone nuty |
| Step Edit | Wybrane zdarzenie. W trybie STEPS: krok pod karetką |
| Scenes | Nazwę i tempo wybranej sceny |
| Clips | Klip. Na kafelkach **SCENE**: nazwę i tempo sceny |
| Tracks | Ścieżkę |
| Looper | Wybraną pętlę (najpierw pyta) |
| Effect chains | Wybrany efekt |
| Chop | Wybrany kawałek: dołącza do kawałka przed nim (kawałek 1 dołącza do następnego) |
| Layers | Wybraną warstwę |
| Mod | Wybrany cel |
| Project | Wybrany projekt (najpierw pyta) |
| Song | Klip pod kursorem |
| Przeglądarka sampli, wybór wtyczek | Plik lub folder pod kursorem, usunięty z karty (najpierw pyta) |

- **SHIFT** + **ERASE** kopiuje. Tam, gdzie wybierasz, naciśnij źródło, potem
  cel. Naciśnij **ERASE**, żeby przerwać.

| Gdzie | SHIFT + ERASE |
| --- | --- |
| Przytrzymany **PAD BANK** albo Tracks | Ścieżki |
| Przytrzymany **SEQ** albo Clips | Klipy wybranej ścieżki |
| Scenes | Scenę, z kopiami jej klipów (zobacz [Strona Scenes](sequencing.md#strona-scenes)) |
| Step Edit w trybie STEPS | Krok na inny krok |
| Roll z zaznaczonymi nutami | Zaznaczone nuty: wciśnij enkoder, żeby wkleić je przy kursorze |
| Roll, Step Edit w trybie PLAY, strony grania ścieżki keygroup, z wtyczką lub MIDI | Nuty jednego klawisza na inny klawisz |
| Strony grania zestawu | Pady zestawu. Żeby skopiować do innego zestawu, przytrzymaj **PAD BANK** i naciśnij jego pad między źródłem a celem. |
| Song | Klip, umieszczony zaraz po sobie |
| Project | Wybrany projekt |
| Effect chains | Wybrany efekt, umieszczony zaraz po sobie |
| Chop | Wybrany kawałek, na następny pusty pad |

Perfect'OS pyta najpierw tylko przed stratą, której cofanie nie przywróci:
plik usunięty z karty, niezapisane zmiany projektu, audio z Looper,
ustawienia. Pytanie mówi, co zostanie utracone. **B1** anuluje, **B3** robi to.
Albo obróć enkoder, żeby wybrać, i wciśnij.

Wszystko inne dzieje się od razu: wyczyszczony klip lub ścieżka, skasowane
nuty lub tor Motion, opróżniony pad zestawu, usunięty efekt, podmieniona
wtyczka, ponowne pocięcie. Nagłówek nazywa to, co zniknęło, a obok niego
przez 3 sekundy są klawisze cofania. **SHIFT** + **−** to przywraca, wtyczki
razem z ich ustawieniami.

![Wyczyszczone od razu, z klawiszami cofania](../../images/screens/seqclear.png)

## Wyciszanie i solo

Naciśnij **MUTE**, żeby włączyć tryb mute. Przytrzymaj **MUTE**, żeby tryb
mute działał tylko, gdy jest przytrzymany.

- Na stronie zestawu pady wyciszają pady zestawu.
- Na innych stronach pady wyciszają ścieżki.
- W drugim rzędzie miksera (**PAD BANK**) pady wyciszają podmiksy i busy.
- **SHIFT** + pad włącza solo.
- **SHIFT** + **MUTE** cofa wyciszenie wszystkiego.

Wyciszone pady świecą na czerwono. Pady na solo świecą na biało.

Gdy klip gra z włączonym **Mute quantize** (Settings > **SEQ**), mute lub
solo czeka na następny krok **Q** klipu, żeby przerwy wypadały w czasie. Jego
pad miga do tego czasu. Naciśnij pad ponownie przed tym, żeby to odwołać. Przy
wyłączonym **Mute quantize** mute słychać od razu. Zatrzymanie ustawia każdy
mute, który jeszcze czekał.

Przy włączonych **Scenes** (Settings > **SEQ**) mute ścieżki jest trzymane w
bieżącej scenie. Uruchomienie sceny ustawia mute każdej ścieżki tak, jak scena
je trzyma, gdy jej klipy startują. Zobacz [Sceny](sequencing.md#sceny). Solo
i mute padów zestawu nie są trzymane.

**Mute** w [Ustawieniach](settings.md) (**SEQ**) ustala, co robi mute:

- **Audio**: ścieżka lub pad milknie od razu, jak w MPC.
- **Notes**: ścieżka lub pad nie gra nowych nut. To, co gra, wybrzmiewa.
  Ścieżka MIDI wysyła Note Off każdej nuty, gdy przyjdzie jej czas.

Przy włączonym **SEQ RECORD** mute padów zestawu są nagrywane w klipie. Zobacz
[Sekwencjonowanie](sequencing.md) (**Motion**).

## Światła padów

Pady pokazują, co robi naciśnięcie na tej stronie:

- Kolor ścieżki: nuty albo pady ścieżki. Pad zestawu z własnym kolorem świeci
  tym kolorem (zobacz **COLOUR**).
- Biały: wybrany pad albo funkcja panelu (na przykład gdy trzymasz **SHIFT**).
- Czerwony: wyciszony, do skasowania albo nagrywa.
- Jaśniej znaczy ważniej: wybrany pad, velocity nuty, grający klip.
- Mruganie znaczy, że pad czeka na start uruchomienia.

Światła padów możesz zmienić na białe albo wyłączyć, wzmocnić ich kolory
(**Pad colours** na Vivid) i ustawić, jak szybko pad gaśnie po ucichnięciu
dźwięku, w [Ustawieniach](settings.md) (**PADS**).

## Pokaz świateł

Przytrzymaj **SAMPLE** i naciśnij **MUTE**, żeby włączyć lub wyłączyć pokaz
świateł. Każde światło na panelu idzie w rytm tempa, a pad, który naciśniesz,
błyska na biało. Pady, przyciski i strony działają jak zwykle. Gdy pokaz
świateł trwa, przytrzymaj **SAMPLE** i naciśnij **−** / **+**, żeby wybrać jego
styl: **Pulse**, **Sweep**, **Chase**, **Ripple** lub **Levels** (pady
pokazują miks jako miernik). Przy starcie Perfect'OS pokaz świateł jest
wyłączony.

---

Previous: [Przesiadka z oryginalnego MPC Sample](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Ścieżki](tracks.md)
