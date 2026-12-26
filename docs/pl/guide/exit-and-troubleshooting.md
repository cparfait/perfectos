# Wyjście i rozwiązywanie problemów

Previous: [Ustawienia](settings.md) · [Contents](../GUIDE.md) · Next: [Tabele skrótów](shortcut-tables.md)

## Wyjście

Naciśnij krótko **POWER**. Otwiera się ekran Exit.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**) albo ponownie **POWER**: wraca do Perfect'OS.
- **B2** (**POWER OFF**): zapisuje projekt i wyłącza MPC.
- **B3** (**MPC APP**): zapisuje projekt i uruchamia oryginalną aplikację do
  następnego włączenia MPC.
- **OTHER OS**, wiersz pod nimi: restartuje MPC w menu startowym karty, takim
  jak SampleBoot, żeby uruchomić inny system. Obracaj enkoder poza **MPC APP**,
  aż wiersz pokaże **OTHER OS - PUSH TO RESTART**, potem wciśnij go. Przy
  włączonym **Autosave** projekt najpierw się zapisuje. Bez menu startowego na
  karcie Perfect'OS startuje ponownie (zobacz [Other OS](basics.md#other-os)).

Albo obróć enkoder, żeby wybrać, i wciśnij. **STAY** jest wybrane, gdy ekran
się otwiera. Nagłówek pokazuje **UNSAVED**, gdy projekt ma zmiany, i **SAVED**,
gdy są zapisane. Przy wyłączonym **Autosave** (strona Project, **SHIFT** +
**B2**) **POWER OFF** i **MPC APP** nie zapisują: pokazują **DISCARDS**, gdy
projekt ma zmiany.

Przy następnym starcie Perfect'OS otwiera projekt ustawiony do otwierania przy
starcie, a w razie braku ostatni projekt, który otworzyłeś lub zapisałeś.

## Rozwiązywanie problemów

**Perfect'OS się nie uruchamia.** Sprawdź, czy MPC ma firmware 1.3.0.12,
1.4.0.7 lub 1.4.0.8 i czy folder `autorun` oraz `autorun.sh` są na najwyższym
poziomie karty, z niezmienionymi plikami. Na firmware 1.4 musi być włączony
Developer Mode (ustawienia oryginalnej aplikacji, **DEV ENHANCEMENTS (BETA)**),
a oryginalna aplikacja pyta, zanim uruchomi skrypt autorun z karty: naciśnij
Yes.

**Wróciła oryginalna aplikacja.** Jeśli Perfect'OS się zawiesi albo nie
wystartuje, zamiast niego startuje oryginalna aplikacja. Wyłącz i włącz MPC,
żeby ponownie uruchomić Perfect'OS. Na firmware 1.4 oryginalna aplikacja przy
każdym starcie pyta, czy uruchomić skrypt autorun z karty: naciśnij Yes, żeby
ponownie uruchomić Perfect'OS. Awaria zapisuje raport w `PerfectOS/Crashes` na
karcie, jeden plik na awarię, z ostatnimi naciśniętymi przyciskami i
stronami, na których były. Dołącz go, gdy zgłaszasz problem.

**Strony lub przycisku z tej instrukcji nie ma.** Perfect'OS jest w trybie
Basic. Naciśnij **SHIFT** + **Pad 8** i obróć **K1** (**FEATURES**) na
**Full** (zobacz [Basic i Full](settings.md#basic-i-full)).

**Trzaski lub przerwy w dźwięku.** Otwórz Settings, **SYSTEM**. Pokazuje
obciążenie procesora na rdzeń, przerwy w audio i problemy z odczytem karty,
każde na bursztynowo z licznikiem, gdy się zdarzy. Użyj większego bufora audio
w **AUDIO** albo usuń efekty lub wtyczki z najbardziej obciążonej ścieżki
(nagłówek Menu pokazuje CPU i obciążenie wybranej ścieżki).

![System z przerwami i problemami z odczytem karty](../../images/screens/abouttrouble.png)

**Wtyczka się nie wczytuje.** Wybór wtyczek pokazuje powód, na przykład
"Windows and Mac builds only". Perfect'OS uruchamia tylko wersje na Linux ARM.
Wtyczka, która się wczytuje, ale nie może się otworzyć, pokazuje **WON'T
OPEN** albo **MISSING LIBRARY** na stronie **EDIT** w Stage. Miejsce, którego
wtyczki albo modułu nie ma już na karcie, pokazuje **NOT INSTALLED**: włóż je
z powrotem albo zainstaluj ponownie, a potem wczytaj projekt jeszcze raz. Jeśli
32-bitowa wtyczka się zawiesi, jej strona mówi **STOPPED**: wybierz ją
ponownie, żeby otworzyć od nowa. Wtyczka z **Stopped Perfect'OS** w wierszu
zatrzymała Perfect'OS, gdy lista na nią patrzyła (zobacz
[Instrumenty wtyczkowe](plug-ins.md#instrumenty-wtyczki)). O module Schwung
czytaj w [Gdy moduł się nie wczytuje](plug-ins.md#gdy-moduł-się-nie-wczytuje).

**perfectos.local nie otwiera się, gdy Mac przestał udostępniać internet.**
Mac może zostać bez adresu na kablu. Gdy po wyłączeniu udostępniania nic na
kablu nie odpowiada MPC, Perfect'OS raz wyłącza sieć USB MPC na pięć sekund i
włącza ją znowu, tak jak zrobiłoby to odłączenie kabla. Dzieje się to w ciągu
około pół minuty od wyłączenia udostępniania, nie musisz nic naciskać. Jeśli
perfectos.local nadal się nie otwiera, odłącz kabel USB-C, poczekaj kilka
sekund i podłącz go z powrotem.

**Instrument albo długi sampel wczytuje się wolno.** Sample instrumentu w
FLAC, Ogg, AIFF i SoundFont oraz długie sample MP3, FLAC, Ogg i AIFF są za
pierwszym razem dekodowane do `PerfectOS/Cache`. Kolejne wczytania są szybkie.
Sample WAV nie wymagają dekodowania.

**Dostęp do karty SD nie widzi karty.** Otwórz **perfectos.local/storage** w
przeglądarce na komputerze. Pokazuje jako surowy tekst, jak MPC widzi swoją
pamięć, i ostatnie słowo dostępu do karty SD. Dołącz to, gdy zgłaszasz
problem.

**Strona WWW mówi, że karta jest udostępniona komputerowi.** Dostęp do karty
SD jest włączony. Wysuń kartę na komputerze albo odłącz kabel: MPC odbierze ją
z powrotem samo (zobacz
[Dostęp do karty SD](projects-and-files.md#sd-card-access)).

**Lekcja się nie zaczyna.** Lekcje potrzebują karty i fabrycznych zestawów MPC
w jego pamięci wewnętrznej i nie startują podczas nagrywania. Projekt MPC
Sample, który właśnie otworzyłeś, trzeba najpierw zapisać (zobacz
[Lekcje](basics.md#lekcje)).

Gdy zgłaszasz problem, napisz, co nacisnąłeś, co zobaczyłeś, i podaj wersję
(naciśnij **B3** na stronie **SYSTEM**).

---

Previous: [Ustawienia](settings.md) · [Contents](../GUIDE.md) · Next: [Tabele skrótów](shortcut-tables.md)
