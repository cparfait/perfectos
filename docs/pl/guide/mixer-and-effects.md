# Mikser i efekty

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI i synchronizacja](midi-and-sync.md)

## Tor sygnału

Każda ścieżka gra przez swój łańcuch efektów (sześć miejsc), potem przez swój
**pasek** (strip): trim, dziewięciopasmowy EQ, kompresor i szerokość. Potem
jej poziom i panoramę. Ścieżka trafia na master albo na jeden z ośmiu
**podmiksów** (submixes) i wysyła na cztery busy (A–D).

Podmiks ma te same części co ścieżka: łańcuch, pasek, poziom, panoramę, mute,
solo i cztery wysyłki. Gra na master. Każdy bus ma własny łańcuch, pasek i
poziom powrotu. Master ma pasek, swój łańcuch (sześć miejsc), kompresor mastera
i **MAIN VOLUME**.

Pad zestawu może mieć własny łańcuch czterech efektów przed łańcuchem
ścieżki i własne wysyłki na cztery busy (zobacz [Wysyłki padów](#wysyłki-padów)).

Wejście, które monitorujesz, idzie przez Knob FX (gdy **KNOB FX** w Record jest
włączony), swój łańcuch (sześć miejsc) i swój pasek. Wejście ścieżki audio gra
potem przez tę ścieżkę, tak jak jej nagrania: jej efekty, pasek, poziom,
panoramę i wysyłki (zobacz
[Słyszenie efektów ścieżki](audio-tracks.md#słyszenie-efektów-ścieżki)). Każde
inne wejście dołącza do miksu przed łańcuchem mastera. Zobacz
[Gra na gitarze przez efekty](#gra-na-gitarze-przez-efekty).

### Mierniki poziomu

Światła mierników na prawo od ekranu pokazują miks, lewy i prawy kanał, przed
**MAIN VOLUME**. Na Record i Input Config oraz gdy nagranie czeka lub trwa,
pokazują zamiast tego wejście. Świecą jak w oryginalnym MPC Sample:

| Światło, od dołu | Świeci powyżej |
| --- | --- |
| 1, zielone | −24,1 dBFS |
| 2, zielone | −12,1 dBFS |
| 3, zielone | −6,1 dBFS |
| 4, żółte | −3,1 dBFS |
| 5, czerwone | −0,1 dBFS |

Poziom pokazuje się od razu, a opada z szybkością 60 dB na sekundę.

## Mikser

Naciśnij razem **PAD FX** i **KNOB FX**, na dowolnej stronie, żeby otworzyć
mikser. To także pad 9 (**MIXER**) w **GO** Menu.

![Mikser](../../images/screens/mixer.png)

Mikser otwiera się na paskach: każdy kanał rzędu obok siebie, każdy ze swoim
numerem, stereofonicznym miernikiem, faderem i **M** albo **S**, gdy jest
włączone. Pasek wybranego kanału jest podświetlony. Jego nazwa pokazuje się w
jego kolorze obok **SELECT**.

Kreski na lewo od miernika są co 6 dB, od 0 dB na górze do −48 dB. Kreska na
prawo od faderu ścieżki lub podmiksu to 0 dB.

Przytrzymaj **+**, żeby otworzyć kartę wybranego kanału. Przytrzymaj **−**, żeby
wrócić do pasków. Mikser zostaje w widoku, w którym go zostawiłeś, do
ponownego uruchomienia Perfect'OS.

![Karta](../../images/screens/mixercard.png)

Karta jest pośrodku. Jej sąsiedzi to wąskie paski po lewej i prawej. Karta
pokazuje nazwę kanału, **M** i **S**, jego miernik, fader, panoramę i jeden
blok: ten, który zapala **B1**–**B3**. Na paskach **K1**–**K3** nadal ustawiają
zapalony blok.

| Przycisk | Blok | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: cztery wysyłki, z pierwszym efektem każdego busa. | Wysyłka A, B, C. **SHIFT**: panorama, wyjście, wysyłka D. |
| **B1** ponownie | **FX**: łańcuch efektów kanału. | Wartości zapalonego efektu. **SHIFT**: jego drugi rząd. |
| **B2** | **EQ**: dziewięć pasm jako krzywa. **B2** ponownie: następne trzy pasma. | Trzy pasma w ręku. **SHIFT**: trim, szerokość. |
| **B3** | **COMP**: krzywa kompresora i jego redukcja wzmocnienia. | Amount, ratio, speed. **SHIFT**: key, mix, gain. |

Kropki pod przyciskiem to jego strony; długa kropka to ta w widoku. Wybrany
blok zostaje, gdy wybierzesz inny kanał.

### Elementy sterujące

| Element | Robi |
| --- | --- |
| Pady | Wybierają kanał. Bez dźwięku. Pusta ścieżka jest tylko wybierana: wciśnij enkoder dla jej [kafelków nowej ścieżki](tracks.md#nowa-ścieżka). **B1** (**CANCEL**) tam wraca do miksera. |
| Enkoder | Obrót: wybiera następny kanał. |
| Wciśnięcie enkodera | EQ lub COMP: włączone lub wyłączone. FX: edytuje zapalony efekt na jego stronie FX; na **+**, wybór efektu. Pusta ścieżka: jej kafelki nowej ścieżki. |
| **SHIFT** + wciśnięcie enkodera | Nazywa wybraną ścieżkę (zobacz [Nazywanie](projects-and-files.md#nadawanie-nazw)). |
| **−** / **+** | Przesuwają po zapalonym bloku: SENDS i COMP ich pierwszy i drugi rząd, EQ jego trzy grupy, FX jego efekty i **+**. Działa po puszczeniu. |
| Przytrzymaj **+** | Karta. |
| Przytrzymaj **−** | Paski. |
| **SHIFT** + **−** / **+** | Cofnij / ponów, jak na każdej stronie. |
| Fader | Poziom wybranego kanału. |
| **PAD BANK** | Ścieżki albo podmiksy, busy, wejście i master (zobacz [Podmiksy, busy, wejście i master](#podmiksy-busy-wejście-i-master)). |
| **MUTE** | Jak wydrukowano. Przytrzymany lub zatrzaśnięty: pad wycisza swój kanał, **SHIFT** + pad włącza solo. **SHIFT** + **MUTE**: cofa wyciszenie wszystkiego. Na FX krótkie naciśnięcie wyłącza lub włącza zapalony efekt. |
| **ERASE** + pad | Czyści tę ścieżkę (jedno cofnięcie). |
| **ERASE** | Na FX: usuwa zapalony efekt. **SHIFT** + **ERASE** go kopiuje. |
| **SHIFT** + **KNOB FX** | Pełna strona efektów wybranego kanału. **B1** (**MIXER**) wraca. |

Pad świeci kolorem swojego kanału, tak jasno jak jego poziom. Pad wybranego
kanału świeci pełnią, a wyciszony jest czerwony.

W trybie Basic mikser pokazuje **SENDS** tylko z wysyłką A oraz **SHIFT** +
**K1** panoramę. Nie ma EQ, COMP, FX ani podmiksów (zobacz
[Basic i Full](settings.md#basic-i-full)).

### SENDS

Każda kolumna to jeden bus: wielkość wysyłki, pasek, litera busa i pierwszy
efekt busa. **K1**–**K3** ustawiają wysyłki A, B i C. Naciśnij **+** dla
drugiego rzędu: **K1** panorama, **K2** wyjście, **K3** wysyłka D. **−**
wraca. Przytrzymanie **SHIFT** pokazuje drugi rząd, dopóki jest przytrzymany.

**OUTPUT** wysyła ścieżkę na master albo na podmiks 1–8. Ścieżka, która idzie
na podmiks, pokazuje na swojej karcie numer podmiksu w jego kolorze.

![Ścieżka, która gra do podmiksu 2](../../images/screens/mixerrouted.png)

### FX

Naciśnij ponownie **B1**, żeby zobaczyć łańcuch efektów kanału na karcie.
Zapalony efekt to ten, który ustawiają **K1**–**K3**; **−** / **+** przechodzą
do następnego efektu i do **+**.

![FX w mikserze](../../images/screens/mixerfx.png)

- Wciśnij enkoder na efekcie, żeby edytować go na jego stronie FX (każdy
  wiersz i własny ekran wtyczki). **B1** (**MIXER**) wraca.
- Wciśnij enkoder na **+**, żeby otworzyć wybór efektu. Gdy dodasz efekt albo
  wtyczkę, albo naciśniesz **B1** (**BACK**), wracasz do miksera.
- Krótko naciśnij **MUTE**, żeby wyłączyć lub włączyć zapalony efekt. Efekt,
  który jest wyłączony, jest przyciemniony.
- Krótko naciśnij **ERASE**, żeby usunąć zapalony efekt. **SHIFT** + **ERASE**
  go kopiuje.

### EQ

Dziewięć stałych pasm, co oktawę: 63, 125, 250 i 500 Hz oraz 1, 2, 4, 8 i
16 kHz, każde ±12 dB. **K1**–**K3** ustawiają po trzy pasma naraz:

| Naciśnięcie | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** ponownie, albo **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** ponownie, albo **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** ustawia trim kanału (przed EQ), a **SHIFT** + **K2** jego
szerokość. Na wejściu i masterze **SHIFT** + **K1** nic nie robi: trim wejścia
to **K1** w **INPUT**, a mastera jego fader.

Krzywa pokazuje dziewięć pasm; trzy w ręku są zacieniowane i narysowane
kolorami gałek. Za krzywą, na szaro, jest to, co kanał gra teraz. Wciśnij
enkoder, żeby wyłączyć lub włączyć EQ; jego wartości zostają. Pasmo na 0 dB
nie używa przetwarzania.

### COMP

**K1** amount: gdzie kompresor zaczyna, w dB poniżej pełnej skali (OFF przy
0). **K2** ratio, od 1,5:1 do 20:1. **K3** speed: **FAST**, **MED**, **SLOW**
lub **AUTO**. Drugi rząd: **K1** key (sam kanał, ścieżka, bus lub podmiks),
**K2** mix (suchy kontra skompresowany), **K3** gain po nim.

![COMP](../../images/screens/mixercomp.png)

Obraz pokazuje krzywą z kropką dźwięku na niej oraz redukcję wzmocnienia w
ostatnich sekundach. Wciśnij enkoder, żeby wyłączyć lub włączyć kompresor.

### Podmiksy, busy, wejście i master

Naciśnij **PAD BANK** dla drugiego rzędu: osiem podmiksów na padach 1–8, busy
A–D na padach 9–12, wejście na padzie 15 i master na padzie 16. Naciśnij
**PAD BANK** ponownie dla ścieżek. Przytrzymaj **PAD BANK** i naciśnij pad,
żeby wybrać ścieżkę i znowu zobaczyć ścieżki.

![Podmiks](../../images/screens/mixersub.png)

| Kanał | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Podmiks | Jego poziom | **SENDS**, ponownie **FX** | **COMP** |
| Bus | Jego powrót | **FX** | **COMP** |
| Wejście | Wzmocnienie z Input Config | **INPUT**, ponownie **FX** | **COMP** |
| Master | Jego trim | **FX** | Kompresor mastera |

Każdy kanał ma **EQ** na **B2**. Podmiksy mają własne kolory; busy mają kolory
Looper.

![Bus](../../images/screens/mixerfxbus.png)

Na wejściu **INPUT** pokazuje to, co gra po swoim pasku, ze szczytem w dB.
**K1** trim, **K2** monitor (**OFF**, **AUTO**, **ON**, jak w Input Config),
**K3** record: **DRY** (nagrania zapisują wejście przed jego efektami i paskiem)
albo **WET** (po nim). Na **FX** nagłówek pokazuje **REC DRY** albo
**REC WET**. Zobacz [Gra na gitarze przez efekty](#gra-na-gitarze-przez-efekty).

![Wejście](../../images/screens/mixerinput.png)

![Łańcuch efektów wejścia](../../images/screens/mixerinputfx.png)

Na masterze **B3** to kompresor mastera (**SHIFT** + **Pad 5**, zobacz
[Kompresor](#kompresor)), z tymi samymi wartościami: **K1** attack, **K2**
release, **K3** amount, **SHIFT** + **K3** In Boost. Wciśnij enkoder, żeby go
włączyć lub wyłączyć.

![Master](../../images/screens/mixermaster.png)

W trybie mute w tym rzędzie pad wycisza swój podmiks lub bus, a **SHIFT** +
pad włącza solo podmiksu. Solo podmiksu włącza solo ścieżek, które na niego
idą.

### Nagrywanie ruchów miksera

Przy włączonym **SEQ RECORD** poziom, panorama, wysyłki i pasek wybranej
ścieżki (trim, szerokość, dziewięć pasm i wartości kompresora) są nagrywane
jako tory Motion w klipie. Edytuj je albo kasuj na stronie Motion. Ruchy
podmiksów, busów, wejścia i mastera nie są nagrywane.

## Wysyłki padów

Na zestawie każdy pad ma własną wysyłkę do każdego z czterech busów. Kilka
padów może dzielić jeden efekt na busie. Efekt działa raz, bez względu na to,
ile padów do niego wysyła. Własny łańcuch efektów każdego pada nadal działa
jak dawniej.

Wysyłka pada jest brana po jego własnym łańcuchu, głośności i panoramie, przed
łańcuchem ścieżki zestawu. Potem idzie za poziomem, panoramą, mute i solo
ścieżki zestawu: ścisz zestaw, a jego pogłos ścisza się razem z nim.

Ustawiasz je na Stage zestawu: naciśnij **SAMPLE**, potem **B3** aż do
zapalenia **SENDS**.

![SENDS na zestawie](../../images/screens/stagekitsends.png)

| Element | Robi |
|---|---|
| Uderz w pad | Wybiera pad. |
| **K1** | Wysyłka wybranego pada na pokazany bus. |
| **K2** | Wybiera bus, A–D. |
| **K3** | Powrót busa. |

Pad świeci tak jasno, jak jego wysyłka na pokazany bus. Pad, który nic nie
wysyła, zostaje ciemny. Wybrany pad jest biały.

Własne wysyłki ścieżki zestawu są w **SENDS** miksera. Wysyłają cały zestaw po
jego łańcuchu. Wysyłka pada wysyła jeden pad przed tym łańcuchem. Obie trafiają
na ten sam bus i się sumują.

### Przykład: jeden pogłos na werbel i hat, stopa sucha

1. Włóż pogłos na bus A. Naciśnij razem **PAD FX** i **KNOB FX**, naciśnij
   **PAD BANK**, potem pad 9 (bus A). Wciśnij enkoder na **+** i wybierz
   pogłos.
2. Naciśnij **SAMPLE** na ścieżce zestawu dla Stage. Naciśnij **B3** aż do
   zapalenia **SENDS**.
3. Uderz w pad werbla. Obróć **K1** na 30 %.
4. Uderz w pad hata. Obróć **K1** na 15 %.
5. Zostaw stopę na 0 %. W mikserze sprawdź, czy wysyłka A zestawu jest 0 %,
   bo inaczej cały zestaw, stopa też, idzie na bus.

### Nagrywanie ruchów wysyłek

Przy włączonym **SEQ RECORD** obrót wysyłki pada zapisuje w klipie tor tego
pada, tak jak robią to głośność i panorama pada. Edytuj go albo kasuj na
stronie Motion.

### Zamrażanie

Zamrożony zestaw zachowuje wysyłki padów. Wydruki je zawierają, a zamrożony
zestaw gra je na busy z własnym poziomem, panoramą i mute. Zobacz
[Zamrażanie ścieżki](tracks.md#zamrażanie-ścieżki).

### Programy MPC

Wczytanie programu perkusyjnego MPC (`.xpm` lub `.xty`) jako zestawu przynosi
Send 1–4 jego padów jako ich wysyłki na busy A–D, a własne Send 1–4 programu
jako wysyłki ścieżki zestawu. Oryginalne projekty MPC Sample (`.xpj`) nie
przynoszą żadnych wysyłek.

## Wyjścia padów

Na zestawie każdy pad może grać do podmiksu zamiast do zestawu, jak w MPC 3.
Na stronie **SENDS** w Stage zestawu uderz w pad, przytrzymaj **SHIFT** i
obróć **K2** (**OUTPUT**): **KIT** (domyślnie) albo od **SUB 1** do **SUB 8**.
Strona pokazuje podmiks pod nazwą pada, w kolorze podmiksu.

![Pad wysłany na podmiks 3](../../images/screens/stagekitsends.png)

- Pad idzie na podmiks po swoich efektach, głośności i panoramie, z poziomem,
  panoramą i mute ścieżki zestawu, tam gdzie brane są wysyłki padów. Efektów i
  paska ścieżki zestawu na nim nie ma.
- Solo podmiksu zostawia zestaw słyszalny.
- **STEMS** zapisuje pad w WAV podmiksu, nie zestawu. Eksport **MPC 3** wysyła
  go na ten sam podmiks w MPC 3. **LIVE SET** gra go w zestawie i mówi
  **MIXER LEFT OUT**.
- Zestawu z padami wysłanymi na podmiksy nie można zamrozić: najpierw ustaw je
  na **KIT**.

## Łańcuchy efektów

Każda ścieżka, podmiks i bus, wejście oraz master ma łańcuch efektów. W
mikserze naciśnij ponownie **B1** dla łańcucha wybranego kanału na karcie
(zobacz [FX](#fx)), albo **SHIFT** + **KNOB FX** dla jego pełnej strony FX.
**SHIFT** + **KNOB FX** otwiera łańcuch wybranej ścieżki z każdej innej
strony. Łańcuch wejścia otworzysz przez **B2** (**FX**) w Record.

Na stronie FX **B1** (**MIXER**) wraca do miksera na tym kanale. Łańcuch
wejścia ma własne przyciski (zobacz
[Łańcuch na wejściu](#łańcuch-na-wejściu)). **B3** (**FX**) przechodzi do
następnego łańcucha: ścieżki, busa (tego ostatnio w widoku), mastera i, na
zestawie, własnego łańcucha ostatniego pada (cztery miejsca). Nagłówek nazywa
łańcuch w widoku, tak samo długa kropka pod **FX**. Łańcuch pada zestawu jest
też na Stage zestawu: naciśnij **SAMPLE**, potem **B3** aż do **FX** (zobacz
[Zestawy i samplowanie](kits-and-sampling.md)). **FX** na Stage ścieżki
syntezatora lub keygroup pokazuje łańcuch ścieżki.

![Łańcuch efektów ścieżki](../../images/screens/rack.png)

![Łańcuch efektów podmiksu](../../images/screens/fxsub.png)

![Łańcuch efektów pada](../../images/screens/padfx.png)

- **−** / **+** wybierają efekt przed lub po i **+**, jak w FX miksera i **FX**
  na Stage: jedna mapa na każdych drzwiach do łańcucha.
- Obróć enkoder dla wierszy wybranego efektu: jego drugiego rzędu i, na
  Compressor lub Gate, **KEY**. Na efekcie wtyczkowym przechodzi po wierszach
  wtyczki.
- Wciśnij enkoder na **+**, żeby otworzyć wybór efektu. Wybierz rodzinę, potem
  efekt.
- Wciśnij enkoder na efekcie, żeby otworzyć jego arkusz: zmiana, presety,
  bypass, przeniesienie i usunięcie jako kafelki, z wybranym bypass. Światło
  po **BYPASS** (i **TRANSPORT**) świeci, gdy jest włączone. Obróć enkoder,
  żeby wybrać jeden, i wciśnij. **B1** zamyka. Arkusz efektu wtyczkowego ma też
  **TRANSPORT**: czy wtyczka słyszy **PLAY** i **STOP** (zobacz
  [Efekty wtyczkowe](plug-ins.md#efekty-wtyczki)).
- **SHIFT** + **B3** (**OPTIONS**) też otwiera arkusz wybranego efektu. Nie na
  własnym łańcuchu pada: tam wciśnij enkoder.
- Krótko naciśnij **MUTE**, żeby wyłączyć lub włączyć wybrany efekt
  (przytrzymany, wycisza jak wszędzie).
- **ERASE** naciśnięty sam usuwa wybrany efekt. **SHIFT** + **ERASE** go
  kopiuje, umieszczając zaraz po sobie.
- **K1**–**K3** ustawiają wartości efektu; **SHIFT** + **K1**–**K3** jego drugi
  rząd. Na Compressor gałki działają jak w COMP miksera: **K1** **THRESH**,
  **K2** **RATIO** (jako **4:1**), **K3** **ATTACK**; w drugim rzędzie **K1**
  **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**. **TYPE** w Filter to LPF2,
  BPF2 lub HPF2, jak filtr pada.

![Wybór efektu](../../images/screens/fxpick.png)

Perfect'OS ma 41 efektów w sześciu rodzinach:

| Rodzina | Efekty |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

Siódma rodzina, **Plug-ins**, wczytuje efekt wtyczkowy (VST3, LV2, CLAP lub
VST2). Własny łańcuch pada nie przyjmuje wtyczek. Do przechwytów wzmacniaczy
obok **Amp sim** wczytaj wtyczkę Neural Amp Modeler (zobacz
[Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: ostatni wiersz Compressor lub Gate ma **KEY**. Ustaw go na
  ścieżkę lub bus, a ten dźwięk steruje efektem. Na przykład ścisz bas pod
  stopą.
- **Synchronizacja z tempem**: delaye mają ustawienie **SYNC**. Ustaw wartość
  nuty (od 1/32 do 1/1, z triolami i z kropką), a czas delaya idzie za tempem.

![Kompresor z kluczem na ścieżce](../../images/screens/rackkey.png)

### Spłaszczenie pada

Na zestawie strona własnego łańcucha pada ma **SHIFT** + **B1** (**FLATTEN**).
Gra ostatnio uderzony pad raz z pełną velocity i zapisuje dźwięk jako nowy
sampel w `Samples/Flattened`: jego warstwy, strojenie, warp, obwiednie, filtr,
Cloud i własne efekty. Nowy sampel trafia na ten sam pad, te ustawienia wracają
do domyślnych, a łańcuch zostaje opróżniony, co zwalnia jego cztery miejsca i
procesor, który zajmowały. Głośność, panorama, wysyłki, wyjście, velocity,
offset, grupa mute, Mono / Poly, Pad Link i kolor zostają, jakie były. Pad
zapętlony nadal się zapętla. Motion nagrany dla ustawień, które zostały
wypieczone, jest czyszczony.

**SHIFT** + **B1** ponownie w trakcie pracy anuluje. Cofnięcie (**SHIFT** +
**−**) przywraca pad, jego efekty i jego Motion.

## Knob FX

Naciśnij **KNOB FX**, żeby włączyć tryb Knob FX. **K1**–**K3** sterują jednym
efektem na żywo na każdej stronie, dopóki nie naciśniesz ponownie **KNOB FX**.
Pomarańczowa ramka wokół kafelków pokazuje, że gałki należą do efektu.

![Knob FX](../../images/screens/knobfx.png)

- Obróć enkoder albo naciśnij **−** / **+**, żeby wybrać efekt: 28 z MPC, potem
  15 z Perfect'OS. Wciśnij enkoder, żeby go wczytać. Efekty mają nazwy, jakie
  nadaje im wybór efektu (**Room**, nie Reverb Small); filtr dodaje swój typ
  (**Filter LPF2**). Przy włączonych elementach oryginalnej aplikacji Knob FX
  zachowuje nazwy MPC.
- **B1** (**A**) i **B2** (**B**) trzymają dwa ustawienia gałek. Fader
  przesuwa efekt od A do B.
- Naciskaj pady, żeby wysłać przez efekt pady zestawu (na zestawie) albo
  ścieżki. **SHIFT** + **B2** (**ALL**) wybiera wszystkie ścieżki albo 16 padów
  banku zestawu; ponownie, żadne. **B3** omija efekt.

## Gra na gitarze przez efekty

Działa to dla każdego instrumentu albo mikrofonu na wejściach. Kroki używają
gitary na wejściach z tyłu.

### Łańcuch na wejściu

1. Naciśnij **SHIFT** + **SAMPLE**, żeby otworzyć Record. Obróć **K1**
   (**SOURCE**) na wejście z tyłu, do którego podłączona jest gitara.
2. Naciskaj **B1** (**MONITOR**), aż będzie On.
3. Naciśnij **B2** (**FX**), żeby otworzyć efekty wejścia. Wciśnij enkoder na
   **+** i wybierz efekt albo [wtyczkę](plug-ins.md#efekty-wtyczki). Dodaj do
   sześciu.
4. Żeby nagrać gitarę z efektami, naciśnij **B3** (**REC WET**). Jego światło
   świeci, gdy nagrania mają efekty. Gdy jest wyłączone, słyszysz efekty, ale
   nagrania ich nie mają.
5. Naciśnij **B1** (**RECORD**), żeby wrócić i nagrywać.

![Efekty wejścia, otwarte z Record](../../images/screens/fxinputrecord.png)

W efektach wejścia **B2** (**MONITOR**) przechodzi po Off, Auto i On, jak w
Record. Przy Auto słyszysz wejście w Record i na tej stronie.

Te same efekty są w kanale Input miksera: **B1**, aż pokaże się **FX**.
**REC WET** to **K3** (**RECORD**) na jego stronie **INPUT**.

Wtyczka z opóźnieniem opóźnia gitarę, którą słyszysz, o ten czas, a nagranie
**WET** jest tak samo spóźnione. Ścieżki nie są przez to opóźniane. Przy
**WET** efekty działają cały czas; przy **DRY** tylko podczas monitorowania.

Na ścieżce audio możesz zamiast tego założyć efekty na ścieżkę. Słyszysz je,
gdy grasz, a jej nagrania zostają bez nich (zobacz
[Słyszenie efektów ścieżki](audio-tracks.md#słyszenie-efektów-ścieżki)).

Łańcuch nie działa, gdy źródłem jest **Resample**, ani na USB-C, gdy **USB-C
in** jest na **Direct**.

### Jeden efekt: Knob FX

W Record naciśnij **SHIFT** + **B2** (**KNOB FX**). Przy przytrzymanym
**SHIFT** jego światło pokazuje, że Knob FX jest słyszalny na wejściu. Jeśli
Knob FX jest wyłączony, to go włącza z efektem, który miał ostatnio.
**K1**–**K3** zmieniają wtedy efekt, także w Record: naciśnij **KNOB FX**, żeby
odzyskać gałki Record, co zdejmuje też efekt z wejścia.

Knob FX na wejściu jest nagrywany razem z nagraniem, także przy **DRY**. Nie
przyjmuje wtyczek.

## Pad FX

Naciśnij **PAD FX**. Przytrzymuj pady, żeby grać uderzenia efektów: do czterech
naraz. Nacisk pada ustala głębokość. Nad padami ekran rysuje takt, w którym
jest klip: wiersz na każde uderzenie, gdzie brzmi.

![Pad FX](../../images/screens/punch.png)

- 47 uderzeń w trzech bankach: 16 z MPC w oryginalnej kolejności, potem Melodee
  1 i Melodee 2. Naciśnij **PAD BANK** albo **−** / **+**, żeby zmienić bank.
  Nagłówek nazywa bank.
- Na uderzeniach Melodee **K1** ustawia głębokość, **K2** siatkę **SNAP**, a
  **K3** ogon. Uderzenie MPC ma własne **K1**–**K3**; z **SHIFT** głębokość,
  snap i ogon.
- **B1** (**LATCH**) trzyma ostatnie uderzenie włączone.
- **B2** przełącza między masterem a wybraną ścieżką.
- **B3** (**KEEP**) zapisuje w klipie uderzenia z ostatniego przejścia. Grają
  razem z nim i kończą się tam, gdzie kończy się klip. **ERASE** + pad usuwa
  zachowane uderzenia pada. **ERASE** + **B3** usuwa wszystkie (jedno
  cofnięcie). Uderzenia zachowane na ścieżce idą z nią, gdy ją przenosisz
  (zobacz [Wybór ścieżki](tracks.md#wybór-ścieżki)).
- **SHIFT** + **B3** (**QUANTIZE**) włącza lub wyłącza kwantyzację. Włączona
  (domyślnie): uderzenie naciśnięte podczas grania sceny startuje na
  następnej linii siatki **SNAP**. Wyłączona: startuje od razu, a nagłówek
  pokazuje magnes z **OFF**. Uderzenia zawsze kończą się od razu.

![Pad FX z wyłączoną kwantyzacją](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** otwiera **Flex Beat**: pad 1 to Empty, pady 2–16 to 15
efektów czasowych na masterze. **K1** One Shot lub Loop, **K3** mix, **B3**
kwantyzacja.

Przy włączonym **SEQ RECORD** i granej scenie pady, które naciskasz, oraz mix
są nagrywane jako Motion w klipie wybranej ścieżki, na torach **FLEX BEAT** i
**FLEX MIX**. One Shot, Loop i kwantyzacja nie są nagrywane. Zobacz
[Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Kompresor

Naciśnij **SHIFT** + **Pad 5** dla kompresora mastera. To także **B3** mastera
w mikserze.

![Kompresor](../../images/screens/compressor.png)

- **K1** attack, **K2** release, **K3** amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (świeci, gdy kompresor pracuje).
- Przy włączonym Sidechain pady wybierają ścieżkę, która wyzwala kompresor. Na
  zestawie wciśnij enkoder, żeby wybrać pojedynczy pad (na przykład stopę).

Obraz pokazuje jeden takt: redukcję wzmocnienia w jego trakcie i uderzenia
wyzwalające wzdłuż dołu.

## Fader

Fader steruje ostatnią gałką, którą obróciłeś na wybranej ścieżce: parametrem
silnika, efektem, wartością pada, poziomem, panoramą albo wysyłką. Niektóre
strony nadają mu własne zadanie: poziom wybranego kanału w mikserze, od A do B
w Knob FX, amount w Compressor, mix w Flex Beat i poziom podglądu w
przeglądarce sampli.

Naciśnij **SHIFT** + **Pad 9**, żeby otworzyć stronę **Fader**. Pokazuje
wartość, za którą idzie fader, jej nazwę i fader. Naciśnij **SHIFT** +
**Pad 9** ponownie, żeby zamknąć.

![Strona Fader](../../images/screens/fader.png)

- **K1**–**K3** to ulubione wartości ścieżki. Obróć jedną, a fader ją
  przejmie. Każda gałka na każdej stronie robi to samo, dopóki fader nie jest
  przypięty.
- **B1** (**LOCK**) blokuje fader na poziomie ostatnio granego pada, na każdej
  stronie oprócz miksera, gdzie nadal steruje poziomem wybranego kanału.
  Gałki i cele faderu tego nie zmieniają. Na ścieżce bez padów steruje
  poziomem ścieżki. Blokada obowiązuje wszystkie ścieżki i jest też w
  Settings, **KNOBS**, Fader lock.
- **B2** (**PIN**) zatrzymuje fader na jego obecnym celu.
- **B3** (**FADER**) włącza lub wyłącza fader.
- Obróć enkoder, żeby wybrać cel faderu. Wybrany cel jest przypięty: **B2**
  go odpina. Na ścieżce zestawu: Pad Level, Pad Pan, Pad Tune, Pad Attack, Pad
  Decay, Pad Cutoff, Kit Level. Na każdej ścieżce: Mod Wheel, Track Level,
  Track Pan, Send A, Send B, Send C, Send D. Na ścieżce z wtyczką, keygroup
  lub MIDI: Pitch Bend, po Mod Wheel.

Na Pitch Bend szeroki środek faderu to brak ugięcia. Gdy puścisz swoje nuty i
zostawisz fader w spokoju na sekundę, ugięcie wraca do środka; przeprowadź
fader z powrotem przez środek, żeby uginać ponownie. Wtyczka musi reagować na
pitch bend (Melodee Poly, PD i Chip reagują).

Światło faderu pokazuje wartość. Przy włączonym **SEQ RECORD** fader nagrywa
Motion.

---

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI i synchronizacja](midi-and-sync.md)
