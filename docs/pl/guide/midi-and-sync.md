# MIDI i synchronizacja

Previous: [Mikser i efekty](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Projekty i pliki](projects-and-files.md)

Naciśnij **SHIFT** + **Pad 8**, potem otwórz **MIDI**. Obróć enkoder na
wiersz. **K1** go ustawia: jego kafelek (**VALUE**) pokazuje wartość wiersza.
**−** / **+** zmieniają ją o jedną wartość. **MIDI panic** robi się przez
**Push**. **Push** na wierszu Remote CC uczy go: ruszasz elementem na
kontrolerze, a wiersz bierze jego CC, a **Remote channel** jego kanał. **B1**
wraca. Nagłówek zapala **IN** i **OUT**, gdy przechodzi MIDI.

![MIDI Config](../../images/screens/midiconfig.png)

| Wiersz | Ustawienie |
| --- | --- |
| MIDI port | External (gniazda MIDI) albo USB |
| MIDI in channel | All albo 1–16. Nuty na tym kanale grają wybraną ścieżką. |
| MIDI out channel | Kanał dla padów i klipów |
| Track channel | Off albo 1–16: własny kanał wybranej ścieżki. Gra ona na nim bez względu na to, która ścieżka jest wybrana, a nuty ścieżki wychodzą na nim. |
| Track MIDI in | Gdzie słychać własny kanał ścieżki: Any, External lub USB |
| Pad MIDI in | On albo off: czy nuty i nacisk z wejścia grają ścieżkami |
| Scale on white keys | On albo off. Na ścieżce Scale lub Chords białe klawisze grają skalę z dźwiękiem podstawowym na C4, a czarne nic nie grają. Zobacz [Granie skali na białych klawiszach](#granie-skali-na-białych-klawiszach). |
| Pad MIDI out | Never, Always lub Empty (nuty wysyłają tylko pady i ścieżki bez własnego dźwięku) |
| MIDI sync in / out | Off, MIDI Clock lub MTC |
| MIDI thru | On albo off |
| Receive program change | Off, Scene lub Plug-in. Scene: zmiana programu uruchamia tę scenę, jak pad na Scenes. Plug-in: wczytuje ten preset do wtyczki ścieżki, którą gra. Zobacz [Przykład 5](#przykład-5-zmiana-presetów-wtyczek-z-kontrolera). |
| Send program change | On albo off. On: gdy wybierzesz preset na ścieżce z wtyczką, wychodzi on jako zmiana programu. Zobacz [Wysyłanie zmian programu](#wysyłanie-zmian-programu). |
| Remote channel | Off albo 1–16: kanał Remote CC |
| Remote track CC | Wybiera ścieżkę. Wartość 0 to ścieżka 1. Domyślnie CC 102. |
| Remote clip CC | Uruchamia klip na wybranej ścieżce. Wartość 0 to A1. Domyślnie CC 103. |
| Remote scene CC | Uruchamia scenę. Wartość 0 to pierwsza scena. Domyślnie CC 104. |
| Remote play CC | Off albo CC: naciśnięcie odtwarza, a podczas grania zatrzymuje. Zobacz [Przykład 7](#przykład-7-start-i-stop-pedałem-nożnym). |
| Remote record CC | Off albo CC: naciśnięcie robi to, co **SEQ RECORD** |
| Remote loop record CC | Off albo CC: naciśnięcie nagrywa, zamyka, dogrywa lub odtwarza bieżącą pętlę, jak jej górny pad na **LOOPER**. Przy wyłączonym Looper pierwsze naciśnięcie go włącza. Zobacz [Przykład 8](#przykład-8-obsługa-looper-pedałami-nożnymi). |
| Remote loop play CC | Off albo CC: naciśnięcie odtwarza lub zatrzymuje bieżącą pętlę na następnej granicy |
| Remote loop undo CC | Off albo CC: naciśnięcie cofa ostatni overdub, a następne go przywraca |
| Remote next loop CC | Off albo CC: naciśnięcie bierze następną pętlę, L1 do L4 i znowu od początku |
| Remote preset CC | Off albo CC: gałka, która przechodzi po presetach wybranej ścieżki. Zobacz [Przykład 6](#przykład-6-przechodzenie-po-presetach-gałką). |
| Remote preset knob | Jak ta gałka wysyła: Absolute, Binary offset, 2's complement, Signed bit lub Signed bit 2 |
| CV/sync out | On albo off: impulsy zegara na wyjściu synchronizacji. **CV/sync base** (1–8) i **CV/sync division** (1–24) ustalają, ile ich przypada na ćwierćnutę. |
| MIDI panic | Push: kończy każdą nutę na każdym kanale i porcie |

Wiersze przejęcia gałek są w Settings, **KNOBS**, a **Reset factory
settings** w Settings, **SYSTEM**.

- **MIDI in**: nuty, nacisk, CC 1 (kółko modulacji), kółko pitch, pedał
  sustain i inne CC oraz All Notes Off, na każdej stronie i na każdym rodzaju
  ścieżki. Zestaw gra nutę 36 jako pad A01. Nuty nagrywają się z **SEQ
  RECORD**.
  - Kółko pitch ugina ścieżki z wtyczką i zestawy (2 półtony w każdą stronę
    na zestawie). Kółko modulacji i kółko pitch nagrywają się jako tory
    Motion na wybranej ścieżce, tak samo nacisk na ścieżce z wtyczką lub MIDI.
  - Pedał sustain (CC 64) trzyma nuty zestawu. Ścieżki z wtyczką dostają
    każde CC tak, jak przychodzi. Ścieżki MIDI wysyłają CC i zmiany programu
    na własnym porcie i kanale. Przy **Receive program change** na **Scene**
    zmiany programu, które uruchamiają sceny, nie są przekazywane dalej.
  - Każda ścieżka może mieć własny kontroler. Wybierz ścieżkę (**PAD BANK** +
    pad), ustaw **Track channel**, potem **Track MIDI in**. Wybrana ścieżka,
    synchronizacja, Thru i zmiany programu dla scen słuchają na **MIDI port**;
    własny kanał ścieżki używa jej Track MIDI in. Seq Record nagrywa naraz
    każdą ścieżkę, którą gra kanał.
  - Remote CC słychać z dowolnego portu i nie są przekazywane do ścieżek.
    Wartość poza ostatnią ścieżką, klipem lub sceną nic nie robi.
  - Na **Step Edit** i **Roll** klawisze zapisują nuty tak jak pady (na Roll z
    uzbrojonym **SEQ RECORD**). Step Edit zapisuje przy karetce i przesuwa
    się dalej, gdy puścisz wszystkie klawisze. Z przytrzymanym krokiem na
    padach Step Edit zagrane klawisze trafiają do tego kroku.
- **MIDI clock in**: Start, Continue, Stop, Song Position i tempo. Nagłówek
  pokazuje **EXT CLOCK**. Continue gra dalej od Song Position, liczonej
  w prędkości wybranej ścieżki (zobacz [Prędkość ścieżki](tracks.md#prędkość-ścieżki)),
  tak jak liczy ją **SHIFT** + **PLAY**. Gdy zegar przychodzi, ustawia tempo:
  obrót tempa albo wystukiwanie **TAP TEMPO** pokazuje kłódkę i **MIDI SYNC**.
  Ustaw **MIDI sync in** na **Off**, żeby ustawiać tempo na MPC.
- **MTC in** (24, 25, 29,97 drop-frame i 30 fps): Perfect'OS idzie za
  timecode: utwór na Song, w przeciwnym razie klipy. Nagłówek pokazuje **EXT
  MTC**. Cue przy stopie przesuwa tam głowicę, liczoną tak samo.
- **MIDI out**: pady, klipy, arpeggiator, MIDI clock (ze Start, Continue, Stop
  i Song Position), MTC i zegar CV. To, co grasz (pady, klawisze, MIDI in,
  fader, gałki), wychodzi od razu. Klipy, arpeggiator i zegary wychodzą wtedy,
  gdy słychać ich dźwięk, więc zewnętrzny sprzęt gra w czasie z własnymi
  ścieżkami Perfect'OS.
  - Ścieżka z [MIDI FX](instrument-and-midi-tracks.md#midi-fx) wysyła wynik
    swojego łańcucha. Nuty, które na niej grasz, wychodzą do 3 ms później.

## Używanie kontrolera MIDI

W przykładach używamy Arturia MiniLab 3: 25 klawiszy, 8 padów w dwóch
bankach, pasek pitch, pasek modulacji, 8 enkoderów, 4 fadery i wejście pedału
sustain. Każdy kontroler, który wysyła nuty i CC, działa tak samo.

Co MiniLab 3 wysyła fabrycznie. Numery Shift i padów w tej części to
własne przyciski MiniLab 3, nie MPC.

| Element | Wysyła |
| --- | --- |
| Klawisze | Nuty na kanale 1. Żeby zmienić kanał, przytrzymaj Shift na MiniLab 3 i naciśnij klawisz: pierwsze F to kanał 1, każdy klawisz w górę to kolejny, aż do kanału 16. |
| Pady, bank A | Nuty 36–43 na kanale 10 |
| Pady, bank B (Shift na MiniLab 3 + pad 2) | Nuty 44–51 na kanale 10 |
| Pasek pitch | Pitch bend |
| Pasek modulacji | CC 1 |
| Wejście pedału | CC pedału (CC 64 dla pedału sustain) |

### Podłączenie

Port USB-C w MPC jest dla komputera; kontrolera się do niego nie podłączy.

- **Gniazdo MIDI In**: podłącz 5-pinowe MIDI Out z MiniLab 3 do gniazda MIDI
  In w MPC przez adapter MIDI 5-pin na 3,5 mm. Zasil MiniLab 3 z zasilacza
  USB. Ustaw **MIDI port** na **External**.
- **Przez komputer**: podłącz MiniLab 3 i MPC do komputera. W DAW albo
  aplikacji MIDI poprowadź MiniLab 3 do portu MIDI MPC. Ustaw **MIDI port** na
  **USB**.

### Przykład 1: granie wybraną ścieżką

1. Ustaw **MIDI in channel** na **All**.
2. Wybierz ścieżkę i graj na klawiszach. Uginaj paskiem pitch, używaj paska
   modulacji, trzymaj nuty pedałem sustain.
3. Naciśnij **SEQ RECORD** i **PLAY**, żeby nagrywać. Pasek pitch i pasek
   modulacji nagrywają się jako tory Motion.

Na **Step Edit** każdy klawisz zapisuje nutę przy karetce. Na **Roll** zatrzymaj
i naciśnij **SEQ RECORD**: klawisz zapisuje wtedy przy kursorze. Przy
wyłączonym **SEQ RECORD** klawisze tylko grają.

#### Granie skali na białych klawiszach

1. Przytrzymaj **SAMPLE** na ścieżce instrumentu, żeby zobaczyć **Keys**.
   Ustaw dźwięk podstawowy przez **K1**, skalę przez **K2**, a układ na
   **Scale** albo **Chords** przez **K3**.
2. W **MIDI Config** ustaw **Scale on white keys** na **On**.
3. Graj na białych klawiszach. C4 gra dźwięk podstawowy, D4 drugi dźwięk
   skali i tak dalej. Czarne klawisze nic nie grają.

W skali siedmiodźwiękowej każde C gra dźwięk podstawowy. Skala z mniejszą lub
większą liczbą dźwięków, taka jak Minor pent, idzie dalej w górę białych
klawiszy po jednym dźwięku na klawisz. Przy skali Chromatic każdy klawisz gra
tak, jak jest. Zestawy oraz ścieżki z układem Chromatic, Drums lub Prog nie
są zmieniane.

### Przykład 2: klawisze na ścieżce syntezatora, pady na zestawie

Pady wysyłają nuty 36–51 na kanale 10, a zestaw gra nutę 36 jako pad A01.
Bank A gra A01–A08, a bank B gra A09–A16.

1. Wybierz ścieżkę zestawu. Ustaw **Track channel** na **10**.
2. Wybierz ścieżkę syntezatora albo wtyczki. Ustaw **Track channel** na **1**.
3. Graj na padach i klawiszach. Obie ścieżki grają, bez względu na to, która
   jest wybrana.
4. Naciśnij **SEQ RECORD** i **PLAY**. Perfect'OS nagrywa obie ścieżki jednym
   przejściem.

### Przykład 3: dwa kontrolery na jednym gnieździe MIDI In

MPC ma jedno gniazdo MIDI In. Żeby grać na dwóch kontrolerach, połącz je
mergerem MIDI i podłącz jego wyjście do gniazda MIDI In. Perfect'OS rozróżnia
kontrolery po kanale, więc każdy potrzebuje własnego kanału.

To rozbudowuje Przykład 2: MiniLab 3 gra syntezatorem (klawisze, kanał 1) i
zestawem (pady, kanał 10). Druga klawiatura gra ścieżką basu.

1. Ustaw drugą klawiaturę na kanał 2.
2. Wybierz ścieżkę basu. Ustaw **Track channel** na **2**.
3. Graj na obu kontrolerach. Klawisze, pady i druga klawiatura grają każde
   swoją ścieżką, bez względu na to, która jest wybrana, a **SEQ RECORD**
   nagrywa wszystkie trzy ścieżki.

**Track MIDI in** odróżnia gniazdo MIDI In od komputera na USB-C: ścieżka
ustawiona na **External** nie słyszy nut na swoim kanale z komputera, a
ścieżka ustawiona na **USB** nie słyszy gniazda. Wybrana ścieżka,
synchronizacja, Thru i zmiany programu dla scen słuchają tylko na **MIDI
port**.

### Przykład 4: zmiana ścieżek, klipów i scen z MiniLab 3

Zrób program User w Arturia MIDI Control Center i wyślij go do MiniLab 3.
Żeby go wybrać, przytrzymaj Shift na MiniLab 3 i naciśnij jego pad 3: każde
naciśnięcie przechodzi przez Arturia, DAW i programy User na ekranie
MiniLab 3. Nazwy opcji mogą się różnić między wersjami MIDI Control Center.

| Element MiniLab 3 | Ustaw, żeby wysyłał | W Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, kanał 16, zakres 0–15 | Wybiera ścieżki 1–16 |
| Pady 1–8, bank A | CC 103, kanał 16, wartości 0–7 | Uruchamiają klipy A1–A8 na wybranej ścieżce |
| Pady 1–8, bank B | CC 104, kanał 16, wartości 0–7 | Uruchamiają sceny 1–8 |

1. W Perfect'OS ustaw **Remote channel** na **16**. **Remote track CC**,
   **Remote clip CC** i **Remote scene CC** to już 102, 103 i 104.
2. Ruszaj faderem 1, żeby wybrać ścieżkę. Naciśnij pad z banku A, żeby
   uruchomić klip tej ścieżki, albo pad z banku B, żeby uruchomić scenę. Oba
   startują tak, jak mówi Settings > **SEQ** > **Launch** (od razu przy
   stopie).

Użyj dla Remote kanału, na którym żadna ścieżka nie gra. Remote CC nie
docierają do ścieżek. Przy włączonym **Receive program change** pad ustawiony
na wysyłanie Program Change uruchamia tę scenę.

### Przykład 5: zmiana presetów wtyczek z kontrolera

Ustaw **Receive program change** na **Plug-in**. Zmiana programu wczytuje
wtedy preset do wtyczki ścieżki, którą gra, tak jak zrobiłaby to nuta na tym
samym kanale: ścieżka z tym **Track channel**, w przeciwnym razie wybrana
ścieżka. Działa to dla wtyczek VST3, VST2, CLAP, LV2 i MPC, także dla
wtyczek, które ignorują zmiany programu MIDI.

| Komunikat | Wczytuje |
| --- | --- |
| Program 1 (wysłany jako 0) | Pierwszy preset |
| Program 2–128 | Presety po nim, w kolejności, w jakiej przechodzi po nich enkoder na **PRESETS** |
| Bank Select CC 32 = 1, potem program 1 | Preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, potem program 1 | Preset 16385 |

1. Wybierz ścieżkę z wtyczką.
2. Na kontrolerze wyślij program 5. Ekran pokazuje **Program 5** i nazwę
   piątego presetu.
3. Naciśnij **SHIFT** + **B2** (**PRESETS**), żeby zobaczyć preset na liście.

Bank zostaje ustawiony na tym kanale do następnego Bank Select. Program poza
ostatnim presetem pokazuje **No preset** i nic nie zmienia. Wtyczka
zamrożonej ścieżki zachowuje swój preset.

Zmiany programu, które przychodzą szybko, z przytrzymanego przycisku **PROG +**
albo gałki wysyłającej jedną na krok, nie ustawiają się w kolejce. Wczytywanie
presetu się kończy, potem wczytuje się ostatni wysłany. Pojedyncza zmiana
programu wczytuje się od razu.

### Przykład 6: przechodzenie po presetach gałką

Naucz się gałki kontrolera jako **Remote preset CC**. Obrót w prawo wczytuje
następny preset wybranej ścieżki, obrót w lewo poprzedni, na każdej stronie.

1. Otwórz **MIDI** (**SHIFT** + **Pad 8**). Obróć enkoder na **Remote preset
   CC**.
2. Naciśnij **Push**. Wiersz pokazuje **Learning**.
3. Obróć gałkę powoli w prawo, potem puść. Ekran pokazuje CC, kanał i sposób,
   w jaki gałka wysyła. **Remote channel** ustawia się na kanał gałki. Obroty,
   które trwają potem, nic nie robią, dopóki gałka nie odpocznie przez chwilę.
4. Wybierz ścieżkę z wtyczką i obróć gałkę. Ekran pokazuje nazwę każdego
   presetu. Preset wczytuje się, gdy gałka stanie.

| Ścieżka | Gałka przechodzi po |
| --- | --- |
| Plug-in | Jej presetach, jak enkoder na **PRESETS** |
| MIDI | **PROGRAM** 1–128, wysyłanych od razu |

Jeśli gałka przechodzi w złą stronę albo przeskakuje, ustaw **Remote preset
knob** na sposób, w jaki wysyła kontroler:

| Remote preset knob | Kontroler wysyła | Na przykład |
| --- | --- | --- |
| Absolute | Swoją pozycję, 0–127 | Gałka z końcami. Przestaje przechodzić na końcach. |
| Binary offset | 65 jeden krok w prawo, 63 jeden krok w lewo | Enkodery MiniLab 3 w Relative1, gałki SMK-37 w trybie DAW REL |
| 2's complement | 1 jeden krok w prawo, 127 jeden krok w lewo | Enkodery MiniLab 3 w Relative2 |
| Signed bit | 1 jeden krok w prawo, 65 jeden krok w lewo | |
| Signed bit 2 | 65 jeden krok w prawo, 1 jeden krok w lewo | |

Użyj enkodera bez ograniczników w trybie względnym: przechodzi dalej w obie
strony. **Push** ponownie na wierszu kończy uczenie. Uczenie kończy się też po
10 sekundach albo gdy opuścisz **MIDI**.

### Przykład 7: start i stop pedałem nożnym

Naucz się pedału nożnego (przełącznika nożnego przy klawiaturze albo
kontrolerze MIDI, który wysyła CC) jako **Remote play CC**. Każde naciśnięcie
startuje wtedy odtwarzanie, a następne je zatrzymuje, podczas gdy ręce
zostają na klawiszach.

1. Otwórz **MIDI** (**SHIFT** + **Pad 8**). Obróć enkoder na **Remote play CC**.
2. Naciśnij **Push**. Wiersz pokazuje **Learning**.
3. Naciśnij pedał. Ekran pokazuje CC i kanał. **Remote channel** ustawia się
   na kanał pedału.
4. Naciśnij pedał, żeby odtwarzać. Naciśnij go ponownie, żeby zatrzymać.

Naucz drugi pedał albo przycisk jako **Remote record CC** w ten sam sposób.
Naciśnięcie uzbraja nagrywanie, nagrywa albo je zatrzymuje, jak robi to **SEQ
RECORD**.

Naciśnięcie to wartość 64 lub więcej. Puszczenie pedału (wartość poniżej 64)
nic nie robi. Pedał ustawiony na zatrzask wysyła 127 przy jednym
naciśnięciu i 0 przy następnym, więc działa co drugie naciśnięcie:
ustaw go na chwilowy. Remote CC nie docierają do ścieżek, więc użyj innego
pedału niż pedał sustain albo innego kanału.

### Przykład 8: obsługa Looper pedałami nożnymi

1. Otwórz **MIDI** (**SHIFT** + **Pad 8**). Obróć enkoder na **Remote loop
   record CC**.
2. Naciśnij **Push**, potem naciśnij pedał. Wiersz pokazuje jego CC.
3. Zrób to samo dla **Remote loop play CC**, **Remote loop undo CC** i
   **Remote next loop CC**, jeśli masz więcej pedałów. Wszystkie muszą
   wysyłać na tym samym kanale.
4. Naciśnij pedał nagrywania. Jeśli Looper jest wyłączony, to go włącza;
   naciśnij ponownie, żeby nagrywać. Kolejne naciśnięcia zamykają pętlę,
   dogrywają i odtwarzają.

Pętla czeka na **PLAY**, gdy odtwarzanie jest zatrzymane, tak jak z padów, więc
najpierw uruchom odtwarzanie albo naucz też **Remote play CC**.

Pedały działają na każdej stronie, na ostatnio używanej pętli (na początku
L1). Żaden pedał nie czyści pętli: do tego przytrzymaj jej dolny pad na
**LOOPER**. CC robi jedną rzecz: wiersz, który go uczy, zabiera go wierszowi,
który go miał.

### Wysyłanie zmian programu

Ustaw **Send program change** na **On**. Gdy wybierzesz preset na ścieżce z
wtyczką, Perfect'OS wysyła go z **MIDI port** na kanale ścieżki: jej **Track
channel**, w przeciwnym razie **MIDI out channel**. Kontroler z ekranem albo
drugi instrument na tym kanale może wtedy za nim podążać.

| Wysyłane | Wartość |
| --- | --- |
| Bank Select MSB (CC 0) | Bank ÷ 128 |
| Bank Select LSB (CC 32) | Reszta z banku ÷ 128 |
| Program change | Miejsce presetu w banku, 1–128 |

Numery są takie same jak dla **Receive program change**: preset 1 to bank 0,
program 1, a preset 129 to bank 1 (CC 32 = 1), program 1. Obracanie enkodera
na **PRESETS** albo gałki presetów wysyła tylko preset, na którym się
zatrzymasz. Zmiana programu, która przyszła przez MIDI, nie jest odsyłana.

---

Previous: [Mikser i efekty](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Projekty i pliki](projects-and-files.md)
