# Beat-Train

Previous: [Projekty i pliki](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Ustawienia](settings.md)

Beat-Train to gra rytmiczna na stronie WWW Perfect'OS. Utwór gra na
komputerze, nuty perkusji przewijają się w dół ekranu, a ty uderzasz je w
rytm na padach MPC. Perfect'OS ma w zestawie utwór demo, a karta **Song →
Kit** robi utwór do Beat-Train z dowolnego utworu.

## Granie

1. Podłącz MPC do komputera przez USB-C, gdy działa Perfect'OS, i otwórz
   **perfectos.local**, kartę **Beat-Train**.
2. Uderz w kilka padów: mapa padów się zapali, a światło powie **Pady:
   połączone**.
3. Wybierz utwór z listy (z okładką, jeśli ją ma), potem **Graj**. Strona
   pyta, na jakich padach grasz (zobacz [Pady](#pady)): wybierz, trzy
   sekundy odliczania i start.
4. **STOP** na MPC (albo **Pauza** na stronie) wstrzymuje grę: muzyka i
   nuty się zatrzymują. **STOP** lub **PLAY** wznawia.
5. **Zatrzymaj** kończy grę. Na końcu **Zagraj ponownie** zaczyna ten sam
   utwór, **Inny utwór** wraca do listy.

Bez MPC grać można też na klawiaturze: spacja to stopa, D F J K to kolory.

## Pady

Do wyboru są dwa układy. Strona pyta przy każdym **Graj**, a ustawienie
**Układ padów** zapamiętuje wybór na następny raz:

| Pad | **Stopa na padzie 1** (na początku) | **Jak w Beat-Train** |
|---|---|---|
| 1 | Stopa | Werbel |
| 2 | Werbel | Hi-hat |
| 3 | Hi-hat | Tom |
| 4 | Talerz | Talerz |
| 5 | Tom | Stopa |
| 8 | Floor tom | Floor tom |

Ekran idzie za wybranym układem: jego kolumny są w kolejności padów, a pod
każdym celem jest numer jego pada. Przy **Stopa na padzie 1** ekran ma
cztery kolumny, jak pady od 1 do 4: stopa (czerwona), werbel (żółty), hi-hat
(niebieski), potem talerz i tomy (zielone, pady 4, 5 i 8). Przy **Jak w
Beat-Train** stopa to pomarańczowy pasek na całej szerokości ekranu.
Pozostałe pady nie grają żadnej nuty.

MPC gra podczas gry także dźwięki swoich padów. Gdy utwór startuje, MPC
wczytuje zestaw utworu na ścieżkę 1 i ustawia jego pady na bank pasujący do
twojego układu: **bank A** ma stopę na padzie 1, **bank G** jest ułożony jak
w Beat-Train. Otwarty projekt najpierw się zapisuje; projekt nigdy
niezapisany pyta wcześniej. Gdy zestaw jest już otwarty, zmienia się tylko
bank. Albo ścisz MPC, żeby słyszeć tylko komputer.

## Ustawienia

- **Poziom trudności**: Łatwy (na początku), Średni, Trudny lub Ekspert,
  jeśli utwór je ma.
- **Początkujący: tylko stopa i werbel** (na początku włączone): schodzą w dół
  tylko nuty stopy i werbla.
- **Szybkość przewijania**: szybciej rozsuwa nuty dalej od siebie.
- **Przesunięcie audio**: jeśli twoje uderzenia zawsze wypadają trochę za
  wcześnie albo za późno, przesuń je tutaj, w krokach co 5 ms.
- **Wycisz perkusję w utworze**: ścieżka perkusji (`drums.ogg`) cichnie, a ty
  grasz perkusję.
- **Brzmienia padów**: gdy utwór ma folder `sounds`, komputer przy każdym
  uderzeniu gra właściwy dźwięk (zobacz [Utwory](#utwory)).

## Punktacja

Każde uderzenie jest oceniane jako **Perfekcyjnie** (w granicach 45 ms),
**Świetnie** (90 ms) lub **Dobrze** (150 ms). Nuta, która przejdzie
nieuderzona, to **Pudło** i zeruje serię. Co 10 nut z rzędu mnożnik rośnie,
do x4. Na końcu strona pokazuje celność i liczbę każdej oceny. Najlepszy wynik
każdego utworu zostaje w przeglądarce i pokazuje się na liście.

Przy celności 80 % lub większej na końcu utworu strona proponuje następny
krok: najpierw **Wszystkie pady** (Początkujący się wyłącza), potem
**Następny poziom**. Naciśnięcie zaczyna utwór od nowa na tym poziomie.

## Utwór demo

Perfect'OS ma w zestawie "Le Cercle" Cris Tof, gotowy do grania:

- jego utwór do Beat-Train, z okładką i brzmieniami padów;
- jego cztery stemy w `PerfectOS/Samples/Stems`;
- jego zestaw, bank **Le Cercle 91 BPM** w `PerfectOS/Samples/Banks`, do
  otwarcia przez **LOAD KIT** (bank A stopa na padzie 1, bank B stemy, bank C
  zestaw posortowany, banki od D do F chopy, bank G ułożony jak w
  Beat-Train). Jego okładka pokazuje się też na MPC.

Są kopiowane na kartę raz, przy pierwszym starcie: skasowane zostają
skasowane. Utwór to praca Cris Tof, wszelkie prawa zastrzeżone, udostępniona
Perfect'OS za zgodą autora.

## Zrób utwór

Karta **Song → Kit** strony WWW (zobacz
[Od utworu do zestawu](projects-and-files.md#od-utworu-do-zestawu-na-stronie-w-przeglądarce))
robi utwór do Beat-Train dla każdego zestawu: partię perkusji (4 poziomy)
wziętą z uderzeń ścieżki perkusji, cztery stemy jako jego audio i folder
`sounds` z głównymi dźwiękami zestawu. **Zagraj w Beat-Train** otwiera grę na
tym utworze. Dla zestawu zrobionego wcześniej robi go **Utwórz dla
Beat-Train** na liście zestawów.

## Utwory

Utwory pochodzą z folderu `BeatTrain/Songs` na karcie, jeden folder na utwór,
w otwartym formacie Clone Hero:

- `song.ini`: tytuł, wykonawca i przesunięcie;
- `notes.mid`: partytura, z której gra czyta partię **PART DRUMS**;
- pliki audio (`.ogg`, `.opus`, `.mp3` lub `.wav`), `drums` dla perkusji;
- `album.jpg` albo `album.png`: okładka pokazywana na liście. Przycisk
  **Okładka** utworu ustawia ją z komputera: obraz jest przycinany do
  kwadratu i zapisywany jako `album.jpg`. **Song to Kit** sam bierze okładkę
  zapisaną w pliku utworu (MP3, FLAC, Ogg, WAV);
- `sounds/`: jeden dźwięk na kolor, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, tak jak trzymają je Beat-Train i Trackyard.

Te same utwory działają w systemie BeatTrain z menu startowego. Żeby dodać
utwory, skopiuj ich folder do `BeatTrain/Songs` (przez dostęp do karty SD albo
stronę WWW), potem **Odśwież**.

**Usuń**, obok **Graj**, usuwa folder utworu z karty po potwierdzeniu. Nie
można tego cofnąć.

Previous: [Projekty i pliki](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Ustawienia](settings.md)
