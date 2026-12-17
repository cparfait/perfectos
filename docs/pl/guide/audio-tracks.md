# Ścieżki audio

Previous: [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sekwencjonowanie](sequencing.md)

Ścieżka audio nagrywa to, co wchodzi do MPC Sample, tak jak ścieżka audio w
MPC 3. Każde nagranie trafia do klipu, w którym je zrobisz, i gra wszędzie
tam, gdzie gra ten klip: na stronach padów, na **Clips** i w **Song**. Pady
nic nie grają na ścieżce audio.

## Tworzenie ścieżki audio

1. Wybierz pustą ścieżkę przez **PAD BANK** + pad. Stage pokazuje
   [rodzaje ścieżek](tracks.md#nowa-ścieżka). Nowy projekt otwiera się na
   ścieżce 1 z rodzajami ścieżek.
2. Obróć enkoder na **Audio**, ostatni kafelek, i wciśnij go. Stage otwiera
   się na **INPUT**.

![Kafelek Audio](../../images/screens/stageemptyaudio.png)

Zanim nagrasz, projekt musi być zapisany choć raz: jego nagrania leżą obok
niego, w folderze `<project> Audio`.

## Wejście

Naciśnij **SAMPLE RECORD** na ścieżce audio albo **B2** na Stage, żeby otworzyć
**INPUT**. Ramka pokazuje bieżący klip, ponumerowany jego taktami, a paski pod
nią pokazują poziom wejścia, lewy nad prawym.

![INPUT](../../images/screens/stageaudioinput.png)

| Element | Działanie |
| --- | --- |
| **K1** (**SOURCE**) | Co ścieżka nagrywa: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L lub USB R. |
| **K2** (**MONITOR**) | **Auto**: słyszysz wejście, gdy ścieżka jest uzbrojona lub nagrywa. **On**: słyszysz je zawsze, także gdy grasz lub jest stop, i gdy wybrana jest ścieżka, która nie jest ścieżką audio (pierwsza ścieżka audio ustawiona na On). **Off**: nigdy go nie słyszysz. |
| **K3** (**GAIN**) | Wzmocnienie wejścia, od −12 do +24 dB (to samo wzmocnienie co w Input Config). |

Gdy źródłem jest wbudowany mikrofon, głośnik cichnie, dopóki słyszysz
mikrofon, żeby nie było sprzężenia. Nagłówek pokazuje wtedy **SPEAKER OFF**.
Podłącz słuchawki, żeby słyszeć siebie.

Gdy ścieżka MIDI używa drugiego wejścia (wejść z tyłu dla Mic, mikrofonu dla
Rear) albo pętla Looper nagrywa lub dogrywa z niego, źródło pokazuje
**IN USE**, milczy i nie nagrywa.

### Słyszenie efektów ścieżki

Wejście, które słyszysz, gra przez ścieżkę tak jak jej nagrania: przez efekty
ścieżki, EQ i kompresor, poziom, panoramę i wysyłki. **MUTE** na ścieżce też
je wycisza.

- Nagrania powstają bez efektów ścieżki, więc możesz je zmienić później.
- Efekty na kanale Input miksera są przed efektami ścieżki. Przy **RECORD**
  ustawionym tam na **WET** nagrania mają te efekty, a efekty ścieżki dochodzą,
  gdy nagranie gra.
- Efekt z opóźnieniem na ścieżce opóźnia wejście, które słyszysz. Efekt z
  opóźnieniem na innej ścieżce nie. Efekt na podmiksie, do którego gra
  ścieżka, na busie albo na masterze opóźnia.
- Źródło USB z **USB-C in** ustawionym na **Direct** gra bez efektów, na
  poziomie i panoramie ścieżki. Ustaw na **Tracks** (Settings, **AUDIO**),
  żeby je słyszeć.

## Nagrywanie

1. Wybierz klip, do którego nagrywasz. Pusty klip jest **Free**: nagranie
   ustala jego długość (zobacz [Długość Free](#długość-free)). Klip z długością
   ustawioną na **Clips** (**K1**) albo z nagraniem nagrywa jedno przejście tej
   długości. **INPUT** mówi które: **RECORDS A1 BAR BY BAR** albo
   **RECORDS A1 ONCE**.
2. Naciśnij **SEQ RECORD**. Znaczek klipu robi się czerwony: ścieżka jest
   uzbrojona. Pokazuje **FREE** dla pustego klipu i **REPLACES**, gdy klip ma
   już nagranie. Na innych stronach nagłówek pokazuje czerwone **FREE**,
   **1 PASS** albo **REPLACES TAKE**.
3. Naciśnij **PLAY**. Po odliczaniu (gdy Count-In jest włączone) nagranie
   startuje od początku klipu. Przy jednym przejściu: na końcu przejścia
   nagrywanie się zatrzymuje, **SEQ RECORD** się wyłącza, a klip gra dalej ze
   swoim nowym nagraniem.

![Uzbrojone](../../images/screens/stageaudioarmed.png)

![Nagrywanie](../../images/screens/stageaudiorec.png)

- Naciśnij **SEQ RECORD**, gdy klip gra: nagranie startuje przy następnym
  obiegu klipu.
- Na Song **SEQ RECORD** nagrywa do nowego klipu przy kursorze. Zobacz
  [Nagrywanie do utworu](song.md#ścieżki-audio).
- Naciśnij **STOP**, żeby zakończyć nagranie wcześniej. To, co nagrano, zostaje.
- Nagrywanie do klipu, który ma już nagranie, zastępuje je. Naciśnij
  **SHIFT** + **−** (cofnij), żeby przywrócić stare nagranie.

### Długość Free

Pusty klip audio rośnie, gdy nagrywasz, tak jak klip z nutami
(zobacz [Długość Free](sequencing.md#dowolna-długość)).

1. Wybierz pusty klip i naciśnij **SEQ RECORD**, potem **PLAY**. Nagranie
   startuje od początku klipu, a klip rośnie o jeden takt naraz. Ramka pokazuje
   dotychczasowe takty i **BAR 3**.
2. Naciśnij ponownie **SEQ RECORD** albo **STOP**. Klip kończy się z końcem
   grającego taktu, a nagranie razem z nim. Komunikat podaje długość:
   **A1 · 3 BARS**.

![Nagranie Free](../../images/screens/stageaudiofree.png)

- Naciśnięte w pierwszej ósemce taktu, klip kończy się na właśnie
  minionej linii taktu. Nagranie gra do tej linii; to, co nagrano po niej,
  zostaje w pliku, a **END** na **CLIP** to przywraca.
- Gdy inne ścieżki grają klipy z nutami, klip przejmuje długość najdłuższego z
  nich i nagrywa jedno jego przejście.
- Nagranie bez niczego zostawia klip Free. Jedno cofnięcie usuwa nagranie i
  znowu robi z klipu Free.

### Nagranie pętli Looper

**COMMIT** w arkuszu Looper wkłada pętlę do bieżącego klipu wybranej ścieżki
audio jako jego nagranie; arkusz je nazywa: **TO 13 · A1**. Klip przejmuje
długość pętli w pełnych taktach, a pętla gra dalej. Pętli nie można zatwierdzić,
gdy nagrywa lub dogrywa. **SHIFT** + **−** (cofnij) przywraca klip takim, jaki
był. Zobacz [Looper](looper.md).

## Edycja nagrania

**B1** (**CLIP**) edytuje nagranie bieżącego klipu. Nagranie zawsze gra od
początku swojego klipu; **START** i **END** ustalają, którą część nagrania gra.
Obróć enkoder dla drobnych kroków.

![CLIP](../../images/screens/stageaudioclip.png)

| Strona | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (−60 do +12 dB) |
| **FADES** (**B1** ponownie) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** trzeci raz) | **WARP**: Off, Stretch lub Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** otwiera **FX**, jak na innych ścieżkach: **−** / **+** przesuwają po
efektach, wciśnięcie enkodera edytuje jeden, **MUTE** go wyłącza lub włącza, a
**ERASE** go usuwa (zobacz [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md)).
Poziom, panorama i wysyłki ścieżki są w [mikserze](mixer-and-effects.md#mikser).

## Klipy i Song

Nagranie należy do swojego klipu. Skopiuj klip albo całą ścieżkę, a nagranie
pójdzie z nim. W Song umieść klip na torze ścieżki jak każdy inny klip: każdy
klip pokazuje falę nagrania i gra je za każdym razem, gdy klip startuje.

![Nagrania w Song](../../images/screens/songaudio.png)

## Warp

Nagranie gra z prędkością, z jaką je zarejestrowano. Żeby szło za tempem,
włącz **WARP** (**B1** trzy razy, **K1**), jak Warp w MPC:

- **Stretch** gra je szybciej lub wolniej i zachowuje wysokość. **SEMI** i
  **FINE** przesuwają wysokość bez zmiany długości.
- **Repitch** gra je szybciej lub wolniej, a wysokość idzie razem z tym.

**BPM** to tempo, w jakim nagranie zarejestrowano. Perfect'OS ustawia je
podczas nagrywania; zmień je, jeśli nagranie grano do innego tempa.

![WARP](../../images/screens/stageaudiowarp.png)

## Pliki

Każde nagranie to 24-bitowy plik WAV z częstotliwością próbkowania, z jaką
działa Perfect'OS, o nazwie `Take 001.wav`, `Take 002.wav` i tak dalej, w
`<project> Audio` obok projektu. Plik `.peaks` obok każdego nagrania trzyma
jego podgląd dla ekranu. **Save As** kopiuje folder razem z projektem.

Gdy projekt się otwiera, pliki nagrań, których żaden klip już nie gra
(nagrania, które cofnąłeś lub nagrałeś na nowo), są usuwane.

Gdy [eksportujesz do MPC 3](song.md#eksport), każda ścieżka audio staje się
ścieżką Audio MPC 3, a nagranie każdego klipu regionem audio w jego scenie.

Gdy otwierasz projekt MPC 3, każda jego ścieżka Audio staje się ścieżką
audio: region na początku każdej sceny staje się nagraniem tego klipu, z jego
poziomem, fade'ami, warp i strojeniem. Klip gra jedno nagranie od swojego
początku, więc inne regiony są pomijane (mówi o tym notatka po otwarciu). Dopóki
nie zapiszesz projektu, jego nagrania czekają w ukrytym folderze obok
projektów; pierwszy zapis kopiuje je do własnego folderu Audio projektu.

---

Previous: [Ścieżki instrumentów i MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sekwencjonowanie](sequencing.md)
