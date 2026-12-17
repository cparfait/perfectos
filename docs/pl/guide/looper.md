# Looper

Previous: [Utwór](song.md) · [Contents](../GUIDE.md) · Next: [Mikser i efekty](mixer-and-effects.md)

Looper nagrywa cztery pętle audio, L1 do L4, które idą za tempem. Każda pętla
to ścieżka z własnym paskiem miksera i łańcuchem efektów.

Looper jest w trybie Full. W trybie Basic się nie otwiera (zobacz
[Basic i Full](settings.md#basic-i-full)).

Żeby otworzyć Looper, naciśnij razem **LOOP** i **16 LEVELS**, w dowolnej
kolejności, na dowolnej stronie. Możesz też otworzyć Menu, nacisnąć **B3**
(**GO**) i nacisnąć pad 12. Za pierwszym razem Looper jest wyłączony:
naciśnij **B3** (**TURN ON**) albo wciśnij enkoder, żeby go włączyć.
**SHIFT** + **LOOP** przytrzymane przez pół sekundy włącza lub wyłącza Looper
(wyłączenie pyta najpierw, gdy pętla zawiera audio, i czyści pętle).

![Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) pokazuje cztery pierścienie, po jednym na pętlę: jej falę,
wskazówkę tam, gdzie gra, jej stan i długość. Czerwony: nagrywa. Bursztynowy:
overdub. Szary: zatrzymana. Nagłówek pokazuje ustawienie kwantyzacji (magnes z
**BAR**, **BEAT** lub **OFF**), wybraną pętlę i jej warstwy.

- **K1** wybiera pętlę, **K2** jej długość (Free, 1, 2, 4, 8, 16, 32, 64 lub
  128 taktów), **K3** jej poziom. Enkoder i **−** / **+** też wybierają pętlę.
- **SHIFT** + **K1** feedback, **SHIFT** + **K2** kwantyzacja (Bar, Beat,
  Off), **SHIFT** + **K3** co dzieje się po nagraniu (Play, Overdub, Stop).

Żeby nagrać pętlę:

1. Naciśnij **B3** (**MORE**) i obróć **K1** (**SOURCE**), żeby wybrać, co
   pętla nagrywa: wejście, ścieżkę, inną pętlę, miks albo własne wejście
   (Rear, Rear L, Rear R, USB, USB L, USB R lub Mic). Pętle na różnych
   wejściach mogą nagrywać jednocześnie. Mic i Rear dzielą jedno wejście, więc
   dwie pętle nie mogą wziąć po jednym. Pętla zajmuje swoje wejście tylko
   wtedy, gdy czeka na nagranie, nagrywa albo dogrywa. Podczas nagrania z Mic
   pętla na Rear nie startuje (**Mic in use**), i odwrotnie.
2. Naciśnij **PLAY**, potem wciśnij enkoder. Pętla zaczyna nagrywać na
   następnym takcie albo tam, gdzie najdłuższa grająca pętla zaczyna od nowa.
3. Wciśnij ponownie: pętla zamyka się na pełnych taktach, potem robi to, co
   mówi **SHIFT** + **K3** (Play, Overdub lub Stop).
4. Wciśnij, gdy gra, żeby dogrywać. Wciśnij ponownie, żeby przestać dogrywać.

Pętla nagrana w innym tempie pokazuje to tempo na bursztynowo. Wciśnięcie
najpierw dopasowuje ją do obecnego tempa (wciśnij ponownie, żeby anulować),
potem dogrywa.

**ERASE** naciśnięty sam czyści wybraną pętlę (najpierw pyta). W trybie mute
pady wyciszają pętle, jedna kolumna na pętlę; **SHIFT** włącza solo.

Pady sterują też pętlami, jedna kolumna na pętlę:

| Pady | Działanie |
| --- | --- |
| 13–16 | Nagrywanie, overdub, odtwarzanie |
| 9–12 | Odtwarzanie lub stop na następnym takcie albo miarze, jak mówi kwantyzacja (**SHIFT**: od razu) |
| 5–8 | Cofnięcie, potem ponowienie ostatniego overdubu |
| 1–4 | Przytrzymaj, żeby wyczyścić pętlę |

Przytrzymaj **LOOP** na dowolnej innej stronie: pady są tą siatką, dopóki nie
puścisz.

**B3** (**MORE**) otwiera arkusz pętli. **B1** (**BACK**) go zamyka.
**B2** (**COMMIT**) wkłada pętlę na następny pusty pad wybranego zestawu
(**TO B01**). Na ścieżce audio wkłada pętlę do bieżącego klipu jako jego
nagranie (**TO 13 · A1**): klip przejmuje długość pętli w pełnych taktach, a
jedno cofnięcie przywraca go. Projekt musi być zapisany choć raz
(**SAVE FIRST**). **B3** odtwarza lub zatrzymuje pętlę na następnym takcie albo
miarze, jak mówi kwantyzacja; naciśnij ponownie, żeby anulować. Z
przytrzymanym **SHIFT**: **CLEAR**, **+ NOTE** (tylko zestawy: zatwierdza,
dodaje nutę w takcie 1 tak długą jak pętla i zatrzymuje pętlę) oraz **STOP** /
**PLAY** od razu.

![Arkusz pętli](../../images/screens/loopersheet.png)

![COMMIT na ścieżce audio](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) pokazuje L1–L4 jako paski miksera: **K1** poziom, **K2**
panorama, **K3** wysyłka, **SHIFT** + **K3** bus. **SHIFT** + **KNOB FX**
otwiera łańcuch efektów wybranej pętli; **B1** (**LOOPER**) wraca.

Pętle są zapisywane z projektem, w folderze obok pliku projektu. O tym, jak
zaprojektowano Looper, przeczytasz w
[notatkach o projekcie Looper](../../LOOPER.md).

---

Previous: [Utwór](song.md) · [Contents](../GUIDE.md) · Next: [Mikser i efekty](mixer-and-effects.md)
