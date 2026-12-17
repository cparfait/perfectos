# Looper

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mixer und Effekte](mixer-and-effects.md)

Der Looper nimmt vier Audio-Loops auf, L1 bis L4, die dem Tempo folgen. Jeder
Loop ist eine Spur mit eigenem Kanalzug und eigener Effektkette.

Der Looper ist in Full. In Basic öffnet er sich nicht (siehe
[Basic und Full](settings.md#basic-und-full)).

Um den Looper zu öffnen, drück **LOOP** und **16 LEVELS** zusammen, in beliebiger
Reihenfolge, auf jeder Seite. Du kannst auch das Menu öffnen, **B3** (**GO**)
und Pad 12 drücken. Beim ersten Mal ist der Looper aus: Drück **B3**
(**TURN ON**) oder den Drehregler, um ihn einzuschalten. **SHIFT** + **LOOP**,
eine halbe Sekunde gehalten, schaltet den Looper an oder aus (Ausschalten fragt
vorher, solange ein Loop Audio enthält, und leert die Loops).

![Der Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) zeigt vier Ringe, einen pro Loop: seine Wellenform, einen
Zeiger dort, wo er spielt, seinen Zustand und seine Länge. Rot: nimmt auf. Bernstein:
Overdub. Grau: gestoppt. Die Kopfzeile zeigt die Quantize-Einstellung (einen
Magneten mit **BAR**, **BEAT** oder **OFF**), den gewählten Loop und seine
Layer.

- **K1** wählt den Loop, **K2** seine Länge (Free, 1, 2, 4, 8, 16, 32, 64 oder
  128 Takte), **K3** seinen Pegel. Auch der Drehregler und **−** / **+** wählen
  den Loop.
- **SHIFT** + **K1** Feedback, **SHIFT** + **K2** Quantize (Bar, Beat, Off),
  **SHIFT** + **K3** was nach einer Aufnahme passiert (Play, Overdub, Stop).

So nimmst du einen Loop auf:

1. Drück **B3** (**MORE**) und dreh **K1** (**SOURCE**), um zu wählen, was der
   Loop aufnimmt: den Eingang, eine Spur, einen anderen Loop, den Mix oder einen
   eigenen Eingang (Rear, Rear L, Rear R, USB, USB L, USB R oder Mic). Loops auf
   verschiedenen Eingängen können gleichzeitig aufnehmen. Mic und Rear teilen
   sich einen Eingang, zwei Loops können also nicht je einen nehmen. Ein Loop
   hält seinen Eingang nur, solange er auf eine Aufnahme wartet, aufnimmt oder
   overdubbt. Während einer Aufnahme von Mic startet ein Loop auf Rear nicht
   (**Mic in use**), und umgekehrt.
2. Drück **PLAY**, dann den Drehregler. Der Loop beginnt beim nächsten Takt mit
   der Aufnahme oder dort, wo der längste spielende Loop neu beginnt.
3. Drück noch einmal: Der Loop schließt sich auf ganzen Takten und tut dann, was
   **SHIFT** + **K3** sagt (Play, Overdub oder Stop).
4. Drück, während er spielt, um zu overdubben. Drück noch einmal, um das
   Overdubben zu beenden.

Ein Loop, der mit einem anderen Tempo aufgenommen wurde, zeigt dieses Tempo in
Bernstein. Drücken passt ihn zuerst an das jetzige Tempo an (noch einmal
drücken bricht ab), dann overdubbt es.

**ERASE** allein leert den gewählten Loop (fragt vorher). Im Mute-Modus muten
die Pads die Loops, eine Spalte pro Loop; **SHIFT** schaltet solo.

Auch die Pads steuern die Loops, eine Spalte pro Loop:

| Pads | Aktion |
| --- | --- |
| 13–16 | Aufnehmen, Overdub, Play |
| 9–12 | Beim nächsten Takt oder Beat abspielen oder stoppen, wie Quantize sagt (**SHIFT**: sofort) |
| 5–8 | Den letzten Overdub rückgängig machen, dann wiederholen |
| 1–4 | Halten, um den Loop zu leeren |

Halte **LOOP** auf jeder anderen Seite: Die Pads sind dieses Raster, bis du
loslässt.

**B3** (**MORE**) öffnet das Blatt des Loops. **B1** (**BACK**) schließt es.
**B2** (**COMMIT**) legt den Loop auf das nächste leere Pad des gewählten Kits
(**TO B01**). Auf einer Audiospur legt es den Loop als Aufnahme in den aktuellen
Clip (**TO 13 · A1**): Der Clip übernimmt die Länge des Loops in ganzen Takten,
und ein Rückgängig-Schritt setzt ihn zurück. Das Projekt muss einmal gespeichert
worden sein (**SAVE FIRST**). **B3** spielt oder stoppt den Loop beim nächsten
Takt oder Beat, wie Quantize sagt; drück es noch einmal, um abzubrechen. Mit
gehaltenem **SHIFT**: **CLEAR**, **+ NOTE** (nur Kits: committen, bei Takt 1 eine
Note so lang wie der Loop hinzufügen und den Loop stoppen) und **STOP** /
**PLAY** sofort.

![Das Blatt des Loops](../../images/screens/loopersheet.png)

![COMMIT auf einer Audiospur](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) zeigt L1–L4 als Kanalzüge: **K1** Pegel, **K2** Pan, **K3**
Send, **SHIFT** + **K3** der Bus. **SHIFT** + **KNOB FX** öffnet die Effektkette
des gewählten Loops; **B1** (**LOOPER**) geht zurück.

Loops werden mit dem Projekt gespeichert, in einem Ordner neben der Projektdatei.
Wie der Looper entworfen wurde, steht in den
[Entwurfsnotizen zum Looper](../../LOOPER.md).

---

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mixer und Effekte](mixer-and-effects.md)
