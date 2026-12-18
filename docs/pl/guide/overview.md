# Przegląd

[Contents](../GUIDE.md) · Next: [Przesiadka z oryginalnego MPC Sample](coming-from-the-stock-mpc-sample.md)

Perfect'OS to aplikacja groovebox na MPC Sample. Działa z karty microSD w
miejsce oryginalnej aplikacji. Niczego nie zmienia w samym MPC.

Perfect'OS to fork Melodee 0.18.1, aplikacji groovebox Kerema Kiliça
(Ellic Studio), na tej samej licencji (AGPL-3.0). Wszystko, co robi Melodee,
robi też Perfect'OS. Resztę znajdziesz w
[Co dodaje Perfect'OS](#what-perfectos-adds).

**Projekt** w Perfect'OS ma:

- **16 ścieżek**, po jednej na każdy pad. Nowy projekt nie ma żadnej: otwiera
  się na ścieżce 1 z rodzajami ścieżek (zobacz
  [Nowa ścieżka](tracks.md#nowa-ścieżka)). Ścieżka jest jednego z tych
  rodzajów:
  - **Kit** (SAMPLER): 128 padów w 8 bankach (A–H), każdy pad gra sampel albo
    instrument samplowany.
  - **Keygroup** (KEYGROUP): jeden instrument samplowany albo jeden sampel,
    grany na padach i klawiszach.
  - **Plug-in** (PLUGIN): instrument VST3, LV2, CLAP lub VST2 z karty.
  - **MIDI**: nuty, CC i zmiany programu wysyłane do zewnętrznego instrumentu.
  - **Audio**: nagranie wejścia w każdym klipie.
- **128 klipów na ścieżkę**, w 8 bankach (A–H) po 16. Klip zawiera nuty i
  ruchy gałek (Motion), do 128 taktów długości. Każda ścieżka gra jeden klip
  naraz i sama może zmienić klip.
- **128 scen**. Scena trzyma po jednym klipie dla każdej ścieżki albo trzyma
  ścieżkę wyłączoną. Uruchom scenę, żeby zmienić wszystkie ścieżki naraz.
- **Utwór**: układ klipów na osi czasu, po jednym torze na ścieżkę.
- **Mikser**: poziom, panoramę i cztery wysyłki na ścieżkę, cztery busy (A–D)
  i master. Na zestawie każdy pad ma też własne cztery wysyłki.
- **Efekty**: łańcuch o sześciu miejscach na każdej ścieżce, busie i masterze.
  Miejsce mieści efekt wbudowany albo efekt wtyczkowy.
- **Looper**: cztery pętle audio (L1–L4), które idą za tempem.
- **Wydruki**: ścieżkę można zamrozić. Jej klipy są renderowane do audio na
  karcie i grają stamtąd, co oszczędza procesor (zobacz
  [Zamrażanie ścieżki](tracks.md#zamrażanie-ścieżki)).

Wokół projektu:

- **Menu**: przytrzymaj enkoder na dowolnej stronie. Pokazuje zadania strony
  i 16 miejsc, otwiera lekcje i restartuje w innym systemie (zobacz
  [Menu](basics.md#menu)).
- **Basic i Full**: Perfect'OS startuje w trybie Full, który pokazuje każdą
  stronę tej instrukcji. Basic pokazuje strony oryginalnej aplikacji oraz
  ścieżki, wtyczki, mikser i Song (zobacz
  [Basic i Full](settings.md#basic-i-full)).
- **Wtyczki** trafiają do `PerfectOS/Plugins` na karcie. Wybór wtyczek może
  też wczytać wtyczkę z dowolnego folderu na karcie (zobacz
  [Wtyczki](plug-ins.md)).
- **Karta**: wszystko, co robi Perfect'OS, jest w folderze `PerfectOS`, na
  przykład projekty w `PerfectOS/Projects` i sample w `PerfectOS/Samples`.
  Jedyny inny folder, którego Perfect'OS potrzebuje na najwyższym poziomie
  karty, to `autorun` (zobacz
  [Pliki na karcie](projects-and-files.md#pliki-na-karcie)).
- **Strona WWW**: podłącz MPC do komputera przez USB-C i otwórz
  **http://perfectos.local**, gdy działa Perfect'OS. Jej karty to **Device**
  (ekran MPC na żywo, aktualizacje i zipy wtyczek), **Files** (pliki karty,
  zestawy i rozszerzenia), **First steps** (szybki start) i **Manual** (ta
  instrukcja). Strona mówi w trzynastu językach (zobacz
  [Strona WWW](projects-and-files.md#strona-w-przeglądarce)).
- **Aktualizacje**: zip z wersją skopiowany na kartę albo wysłany ze strony WWW
  aktualizuje Perfect'OS (zobacz
  [Aktualizacja Perfect'OS](projects-and-files.md#aktualizacja-perfectos)).

## What Perfect'OS adds

Na bazie Melodee 0.18.1 Perfect'OS dodaje:

- **Trzynaście języków lekcji**: English (domyślny), Français, Deutsch,
  Italiano, Español, Polski, chiński, japoński, koreański, niderlandzki, rosyjski, ukraiński i portugalski. Wybierasz jeden
  przy pierwszym starcie (zobacz [Język lekcji](basics.md#język-lekcji) i
  [Język](settings.md#język)).
- **Lekcje z lektorem**: dziewięć kursów w **LEARN**, czytanych w twoim
  języku, z zapalonymi padami, które nazywa głos (zobacz
  [Lekcje](basics.md#lekcje)).
- **Other OS**: restart MPC w menu startowym karty, takim jak SampleBoot,
  żeby uruchomić inny system (zobacz [Other OS](basics.md#other-os)
  i [Wyjście](exit-and-troubleshooting.md#wyjście)).
- **SHIFT + Pad 16 wszędzie**: otwiera Project na każdej stronie, także w
  przeglądarce sampli i na pustej ścieżce (zobacz
  [Strona Project](projects-and-files.md#strona-project)).
- **Auto sample na pady**: samplowanie wtyczki albo instrumentu, z każdą
  nutą na osobnym padzie nowego zestawu (zobacz
  [Auto sample na pady](instrument-and-midi-tracks.md#auto-sample-na-pady)).
- **Tempo zestawu**: wczytanie zestawu ustawia tempo projektu na tempo
  zestawu (zobacz [Tempo zestawu](kits-and-sampling.md#tempo-zestawu)).
- **Dostęp do karty SD, który kończy się sam**: wysuń kartę na komputerze albo
  odłącz kabel, a MPC odbierze ją z powrotem (zobacz
  [Dostęp do karty SD](projects-and-files.md#sd-card-access)).
- **Bogatsza strona WWW**: dziewięć języków, wersja w nagłówku, ekran MPC na
  żywo, całe foldery zestawów, zipy zestawów i rozszerzenia MPC wysyłane za
  jednym razem (zobacz [Strona WWW](projects-and-files.md#strona-w-przeglądarce)).
- **Jedenaście wtyczek i 128 instrumentów**, zainstalowanych na karcie za
  ciebie: scratch, akordy, syntezatory, efekty i SoundFont GeneralUser GS
  (zobacz
  [Wtyczki dołączone do Perfect'OS](plug-ins.md#wtyczki-które-perfectos-ma-w-komplecie)).
- **Aktualizacje pod menu startowym**: aktualizacja instaluje się tam, gdzie
  działa Perfect'OS, na najwyższym poziomie karty albo pod menu startowym
  (zobacz
  [Aktualizacje i menu startowe](projects-and-files.md#aktualizacje-i-menu-startowe)).

---

[Contents](../GUIDE.md) · Next: [Przesiadka z oryginalnego MPC Sample](coming-from-the-stock-mpc-sample.md)
