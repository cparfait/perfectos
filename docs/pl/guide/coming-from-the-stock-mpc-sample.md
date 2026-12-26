# Przesiadka z oryginalnego MPC Sample

Previous: [Przegląd](overview.md) · [Contents](../GUIDE.md) · Next: [Podstawy](basics.md)

Perfect'OS zachowuje wydrukowane elementy sterujące MPC Sample. Jeśli znasz
oryginalną aplikację, większość tego, co robisz, nadal działa. Ten rozdział
wylicza, co jest takie samo, co jest inne i jak zmienić przyzwyczajenia.

Perfect'OS startuje w trybie **Full**, który pokazuje każdą stronę. **Basic**
pokazuje strony oryginalnej aplikacji oraz ścieżki, wtyczki, mikser i Song
(zobacz [Basic i Full](settings.md#basic-i-full)).

## What stays the same

- Wydrukowane nazwy przycisków zachowują znaczenie: **CHOP** tnie, **SAMPLE
  RECORD** nagrywa sampel, **SAMPLE SELECT** otwiera przeglądarkę, **NOTE
  REPEAT** powtarza, **16 LEVELS** rozkłada pad na wszystkie 16 padów, **MUTE**
  wycisza, **LOOP** zapętla bieżący pad.
- Wydrukowane funkcje **SHIFT** działają jak w oryginalnej aplikacji:
  **SHIFT** + **SAMPLE** otwiera Input Config, **SHIFT** + **SEQ** otwiera
  Step Edit, **SHIFT** + **ERASE** kopiuje, **SHIFT** + **PAD FX** otwiera
  Flex Beat, **SHIFT** + **CHOP** ustawia Note On, **SHIFT** + **LOOP**
  odwraca pad, **SHIFT** + **16 LEVELS** ustawia typ, **SHIFT** +
  **TAP TEMPO** ustawia metronom, **SHIFT** + **PLAY** kontynuuje,
  **SHIFT** + **−** / **+** to cofnij i ponów.
- Funkcje **SHIFT** + pad wydrukowane pod padami działają jak w oryginalnej
  aplikacji. Jedyna zmiana to **Pad 8**: otwiera Settings, a MIDI Config jest
  jedną z jego stron.
- Zestaw ma 128 padów w 8 bankach (A–H). Naciśnij **PAD BANK** dla następnego
  banku i **SHIFT** + **PAD BANK** dla poprzedniego.
- Strony padów zestawu to strony trybu Sample z oryginalnej aplikacji: Trim,
  Tune, Amp Env, Play, Mix, Filter i Filt Env. Gałki robią to samo. Na Stage
  są pogrupowane według zadania: Trim, Tune i Amp Env na **B1**; Play na
  **B2**; Mix, Filter i Filt Env na **B3**.
- Zestawy MPC zachowują kolory padów.
- Przytrzymaj **SAMPLE** i naciśnij pad, żeby wybrać ten pad bez grania.
- **SEQ RECORD** i **PLAY** nagrywają klip. **ERASE** + pad kasuje pad albo
  jego nuty, jak w oryginalnej aplikacji. **ERASE** + **SEQ RECORD** kasuje
  od razu nuty wybranego pada; oryginalna aplikacja najpierw pyta.
  **SHIFT** + **−** je przywraca.
- **SHIFT** + **Pad 12** otwiera Song. **SHIFT** + **Pad 16** otwiera Project,
  na każdej stronie, także w przeglądarce sampli.
- Naciśnij **STOP** dwa razy, żeby zatrzymać wszystkie nuty: drugie
  naciśnięcie, gdy jest stop, wysyła all notes off.
- Przytrzymaj **TAP TEMPO** i obracaj enkoder, żeby ustawić tempo.
  Przytrzymany bez obrotu otwiera stronę Tempo.
- Wciśnij enkoder, żeby przejść do następnego kafelka gałek. Perfect'OS dodaje
  do enkodera jedną rzecz: przytrzymaj go, żeby otworzyć Menu (zobacz
  [Menu](basics.md#menu)).
- Projekt zapisuje się w tle. **SHIFT** + **Pad 16**, **B1** (**SAVE AS**)
  zapisuje go pod nową nazwą.
- Knob FX, Pad FX, Flex Beat i kompresor mastera działają jak w oryginalnej
  aplikacji, z oryginalnymi efektami w oryginalnej kolejności.
- Mierniki poziomu zapalają się przy poziomach z oryginalnej aplikacji.

## What is different

| W oryginalnej aplikacji | W Perfect'OS |
| --- | --- |
| Projekt to jeden zestaw. | Projekt ma 16 ścieżek. Każda ścieżka może być zestawem, keygroup, instrumentem wtyczkowym, ścieżką MIDI albo ścieżką audio. Nowy projekt nie ma żadnej: otwiera się na ścieżce 1 z rodzajami ścieżek. Żeby zacząć od fabrycznego zestawu MPC na ścieżce 1, naciśnij **B3** (**NEW**) na stronie Project, potem **B2** (**KIT**). |
| Przytrzymany **PAD BANK** + Pady 1–8 przeskakuje do banku A–H. | Przytrzymany **PAD BANK** + pad wybiera ścieżkę 1–16. Żeby skakać po bankach, przytrzymaj **PAD BANK** i obróć enkoder albo naciśnij **−** / **+**. |
| **SAMPLE** otwiera tryb Sample. | **SAMPLE** otwiera **Stage**, strony dźwięku wybranej ścieżki, z dowolnej strony. Na zestawie Stage ma strony trybu Sample. Na Stage **SAMPLE** wraca na pierwszą stronę **B1**. Przytrzymaj **SAMPLE**, żeby zobaczyć pady ścieżki: **Pads** na zestawie, **Keys** na instrumencie. |
| W trybie Sequence pady wybierają sekwencje. | Przy włączonym Settings > **SEQ** > **Scenes** (domyślnie jest wyłączone: tylko klipy) to samo dotyczy scen, czyli słowa Perfect'OS na sekwencje: **SEQ** otwiera **Scenes**, a pady uruchamiają scenę na każdej ścieżce. **B2** i **B3** otwierają **Roll** i **Motion**. Przytrzymaj **SEQ** na dowolnej stronie, żeby zobaczyć klipy wybranej ścieżki; **SHIFT** + pad uruchamia wtedy scenę. |
| Sekwencja gra każdy pad zestawu. | Scena trzyma po jednym klipie dla każdej ścieżki. Każda ścieżka ma własne 128 klipów w bankach A–H. Żeby w scenie ustawić jedną ścieżkę na inny klip, naciśnij ponownie **B1** dla **Clips** albo przytrzymaj **SEQ** i naciśnij pad. |
| Tryb Song to lista sekwencji. | **Song** to oś czasu z torem na ścieżkę. Układasz na niej klipy, dodajesz markery i zmiany tempa. Utwór z oryginalnego projektu otwiera się jako klipy, jeden marker na krok. |
| Projekty są na dysku wewnętrznym. | Projekty Perfect'OS są na karcie w `PerfectOS/Projects`. Na liście projektów **B2** (**INTERNAL**) pokazuje dysk wewnętrzny. Oryginalne projekty otwierają się jako kopie (zobacz [Projekty MPC Sample](projects-and-files.md#projekty-mpc-sample)). |
| **SHIFT** + **KNOB FX** (FX Select) wybiera efekty padów. | **SHIFT** + **KNOB FX** otwiera łańcuchy efektów: Track, Bus, Master i, na zestawie, Pad. |
| **SHIFT** + **SEQ RECORD** wprowadza ostatnią pętlę do sekwencji. | **SHIFT** + **SEQ RECORD** (Recall) wkłada ostatnią zagraną frazę na każdej ścieżce do następnego pustego klipu każdej ścieżki. |
| **SAMPLE RECORD** nagrywa sampel. | Na zestawie to samo. Na ścieżce keygroup, z wtyczką albo MIDI nagrywa to, co grasz lub śpiewasz, jako nuty (zobacz [Nagraj instrument lub głos jako nuty](instrument-and-midi-tracks.md#nagraj-instrument-lub-głos-jako-nuty)). Na ścieżce audio otwiera **INPUT** ścieżki. |
| Brak looper. | Naciśnij razem **LOOP** i **16 LEVELS**, żeby otworzyć **Looper** (w trybie Full). |
| Brak miksera. | Naciśnij razem **PAD FX** i **KNOB FX**, żeby otworzyć [mikser](mixer-and-effects.md#mikser): każdą ścieżkę, podmiks, bus, wejście i master, z wysyłkami, efektami, EQ i kompresorem. |
| Wyłączanie przyciskiem **POWER**. | Krótkie naciśnięcie **POWER** otwiera ekran Exit: zostań, wyłącz albo wróć do oryginalnej aplikacji. |

![Stage na zestawie: AMP ENV, jak w trybie Sample](../../images/screens/stagekitampenv.png)

## Change your habits

To są czynności, których użytkownicy oryginalnej aplikacji szukają najpierw.

1. **Wybierz ścieżkę, zanim zagrasz.** Pady grają wybraną ścieżką. Przytrzymaj
   **PAD BANK** i naciśnij pad, żeby wybrać. Nagłówek pokazuje wybraną
   ścieżkę po prawej.
2. **Zrób zestaw i używaj go jak dawniej.** W nowym projekcie ścieżka 1
   pokazuje rodzaje ścieżek: wciśnij enkoder na **Drum**, potem na źródle.
   **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** i **16 LEVELS**
   działają na zestawie jak w oryginalnej aplikacji.
3. **Krótko SEQ dla scen, przytrzymaj dla klipów.** Sceny są domyślnie
   wyłączone: najpierw ustaw Settings > **SEQ** > **Scenes** na **On** (przy
   wyłączonych **SEQ** otwiera Clips). Krótkie naciśnięcie **SEQ** otwiera
   **Scenes** (albo Clips, Roll lub Motion, jeśli któryś z nich był ostatnio
   otwarty na ścieżce). Przytrzymanie **SEQ** zamienia pady w klipy wybranej
   ścieżki, z dowolnej strony; **SHIFT** + pad uruchamia scenę na każdej
   ścieżce. Zmiana następuje, gdy skończy się grający klip lub scena, jak w
   oryginalnej aplikacji, albo od razu, gdy jest stop. Żeby zmieniać na
   następnym takcie, ustaw Settings > **SEQ** > **Launch** na **Next bar**.

   ![SEQ przytrzymany: arkusz](../../images/screens/seqsheet.png)

4. **Użyj SHIFT + wciśnięcia enkodera, żeby wrócić.** Strony Perfect'OS
   otwierają się jedna z drugiej. **SHIFT** + wciśnięcie wraca o jedną
   stronę. **B1** to BACK albo CANCEL w każdym arkuszu. Strona otwarta
   funkcją **SHIFT** + pad zamyka się, gdy naciśniesz tę funkcję ponownie.
5. **Otwórz swoje oryginalne projekty.** Na stronie Project naciśnij **B2**
   (**OPEN**). Naciśnij **B2** (**INTERNAL**) dla projektów na dysku
   wewnętrznym albo otwórz folder **MPC Sample** dla oryginalnych projektów na
   karcie.

---

Previous: [Przegląd](overview.md) · [Contents](../GUIDE.md) · Next: [Podstawy](basics.md)
