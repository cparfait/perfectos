# Von der Original-MPC-Sample umsteigen

Previous: [Übersicht](overview.md) · [Contents](../GUIDE.md) · Next: [Grundlagen](basics.md)

Perfect'OS behält die aufgedruckten Bedienelemente der MPC Sample. Wenn du die
Original-App kennst, funktioniert das meiste, was du tust, weiterhin. Dieses
Kapitel listet auf, was gleich ist, was anders ist und wie du deine
Gewohnheiten änderst.

Perfect'OS startet auf **Full**, das jede Seite zeigt. **Basic** zeigt die
Seiten der Original-App plus Spuren, Plug-ins, den Mixer und Song (siehe
[Basic und Full](settings.md#basic-und-full)).

## Was gleich bleibt

- Die aufgedruckten Tastennamen behalten ihre Bedeutung: **CHOP** choppt,
  **SAMPLE RECORD** nimmt ein Sample auf, **SAMPLE SELECT** öffnet den Browser,
  **NOTE REPEAT** wiederholt, **16 LEVELS** verteilt ein Pad auf alle 16 Pads,
  **MUTE** schaltet stumm, **LOOP** loopt das aktuelle Pad.
- Die aufgedruckten **SHIFT**-Funktionen arbeiten wie in der Original-App:
  **SHIFT** + **SAMPLE** öffnet Input Config, **SHIFT** + **SEQ** öffnet Step
  Edit, **SHIFT** + **ERASE** kopiert, **SHIFT** + **PAD FX** öffnet Flex Beat,
  **SHIFT** + **CHOP** stellt Note On ein, **SHIFT** + **LOOP** kehrt das Pad
  um, **SHIFT** + **16 LEVELS** stellt den Typ ein, **SHIFT** + **TAP TEMPO**
  stellt das Metronom ein, **SHIFT** + **PLAY** spielt weiter, **SHIFT** +
  **−** / **+** machen rückgängig und wiederholen.
- Die **SHIFT**-+-Pad-Funktionen, die unter den Pads stehen, arbeiten wie in der
  Original-App. Die einzige Änderung ist **Pad 8**: Es öffnet Settings, und
  MIDI Config ist eine seiner Seiten.
- Ein Kit hat 128 Pads in 8 Bänken (A–H). Drück **PAD BANK** für die nächste Bank
  und **SHIFT** + **PAD BANK** für die vorherige.
- Die Pad-Seiten eines Kits sind die Seiten des Original-Sample-Modus: Trim,
  Tune, Amp Env, Play, Mix, Filter und Filt Env. Die Regler tun dieselben
  Dinge. Auf Stage sind sie nach ihrer Aufgabe gruppiert: Trim, Tune und Amp Env
  auf **B1**; Play auf **B2**; Mix, Filter und Filt Env auf **B3**.
- MPC-Kits behalten ihre Pad-Farben.
- Halte **SAMPLE** und drück ein Pad, um dieses Pad zu wählen, ohne es zu
  spielen.
- **SEQ RECORD** und **PLAY** nehmen einen Clip auf. **ERASE** + Pad löscht ein
  Pad oder seine Noten, wie in der Original-App. **ERASE** + **SEQ RECORD**
  löscht die Noten des gewählten Pads sofort; die Original-App fragt vorher.
  **SHIFT** + **−** holt sie zurück.
- **SHIFT** + **Pad 12** öffnet Song. **SHIFT** + **Pad 16** öffnet Project, auf
  jeder Seite, auch im Sample-Browser.
- Drück **STOP** zweimal, um alle Noten zu stoppen: Der zweite Druck sendet, wenn
  gestoppt ist, All Notes Off.
- Halte **TAP TEMPO** und dreh den Drehregler, um das Tempo einzustellen. Ohne
  Drehen gehalten, öffnet er die Tempo-Seite.
- Drück den Drehregler, um zur nächsten Reglerkarte zu gehen. Perfect'OS ergänzt
  beim Drehregler eine Sache: Halte ihn, um das Menu zu öffnen (siehe
  [Das Menu](basics.md#das-menu)).
- Das Projekt speichert im Hintergrund. **SHIFT** + **Pad 16**, **B1**
  (**SAVE AS**) speichert es unter einem neuen Namen.
- Knob FX, Pad FX, Flex Beat und der Master-Kompressor arbeiten wie in der
  Original-App, mit den Original-Effekten in der Original-Reihenfolge.
- Die Pegelanzeigen leuchten bei den Pegeln der Original-App.

## Was anders ist

| In der Original-App | In Perfect'OS |
| --- | --- |
| Ein Projekt ist ein Kit. | Ein Projekt hat 16 Spuren. Jede Spur kann ein Kit, eine Keygroup, ein Plug-in-Instrument, eine MIDI-Spur oder eine Audiospur sein. Ein neues Projekt hat keine: Es öffnet sich auf Spur 1 mit den Spurtypen. Um mit dem Werks-Kit der MPC auf Spur 1 zu beginnen, drück auf der Project-Seite **B3** (**NEW**), dann **B2** (**KIT**). |
| **PAD BANK** gehalten + Pads 1–8 springt zu Bank A–H. | **PAD BANK** gehalten + Pad wählt Spur 1–16. Um Bänke zu wechseln, halte **PAD BANK** und dreh den Drehregler oder drück **−** / **+**. |
| **SAMPLE** öffnet den Sample-Modus. | **SAMPLE** öffnet von jeder Seite aus **Stage**, die Sound-Seiten der gewählten Spur. Bei einem Kit hat Stage die Seiten des Sample-Modus. Auf Stage geht **SAMPLE** zurück zur ersten Seite von **B1**. Halte **SAMPLE**, um die Pads der Spur zu sehen: **Pads** bei einem Kit, **Keys** bei einem Instrument. |
| Im Sequence-Modus wählen die Pads Sequenzen. | Bei eingeschalteten Settings > **SEQ** > **Scenes** (aus ist der Standard: nur Clips) dasselbe mit Szenen, dem Wort von Perfect'OS für Sequenzen: **SEQ** öffnet **Scenes**, und die Pads starten eine Szene auf jeder Spur. **B2** und **B3** öffnen **Roll** und **Motion**. Halte **SEQ** auf jeder Seite für die Clips der gewählten Spur; **SHIFT** + Pad startet dann eine Szene. |
| Eine Sequenz spielt jedes Pad des Kits. | Eine Szene hält einen Clip pro Spur. Jede Spur hat ihre eigenen 128 Clips in den Bänken A–H. Um eine Spur in der Szene auf einen anderen Clip zu setzen, drück **B1** noch einmal für **Clips** oder halte **SEQ** und drück ein Pad. |
| Der Song-Modus ist eine Liste von Sequenzen. | **Song** ist eine Zeitleiste mit einer Lane pro Spur. Du legst Clips darauf, setzt Marker und Tempowechsel. Der Song eines Original-Projekts öffnet sich als Clips, ein Marker pro Schritt. |
| Projekte liegen im internen Speicher. | Die Projekte von Perfect'OS liegen auf der Karte in `PerfectOS/Projects`. In der Projektliste zeigt **B2** (**INTERNAL**) den internen Speicher. Original-Projekte öffnen sich als Kopien (siehe [MPC-Sample-Projekte](projects-and-files.md#mpc-sample-projekte)). |
| **SHIFT** + **KNOB FX** (FX Select) wählt Pad-Effekte. | **SHIFT** + **KNOB FX** öffnet die Effektketten: Track, Bus, Master und bei einem Kit Pad. |
| **SHIFT** + **SEQ RECORD** holt den letzten Loop in die Sequenz. | **SHIFT** + **SEQ RECORD** (Recall) legt die letzte Phrase, die du auf jeder Spur gespielt hast, in den nächsten leeren Clip jeder Spur. |
| **SAMPLE RECORD** nimmt ein Sample auf. | Bei einem Kit dasselbe. Bei einer Keygroup-, Plug-in- oder MIDI-Spur nimmt es als Noten auf, was du spielst oder singst (siehe [Ein Instrument oder eine Stimme als Noten aufnehmen](instrument-and-midi-tracks.md#ein-instrument-oder-eine-stimme-als-noten-aufnehmen)). Bei einer Audiospur öffnet es den **INPUT** der Spur. |
| Kein Looper. | Drück **LOOP** und **16 LEVELS** zusammen, um den **Looper** zu öffnen (in Full). |
| Kein Mixer. | Drück **PAD FX** und **KNOB FX** zusammen, um den [Mixer](mixer-and-effects.md#der-mixer) zu öffnen: jede Spur, jeder Submix, jeder Bus, der Eingang und der Master, mit Sends, Effekten, EQ und einem Kompressor. |
| Ausschalten mit **POWER**. | Ein kurzer Druck auf **POWER** öffnet den Exit-Bildschirm: bleiben, ausschalten oder zur Original-App zurückgehen. |

![Stage bei einem Kit: AMP ENV, wie im Sample-Modus](../../images/screens/stagekitampenv.png)

## Ändere deine Gewohnheiten

Das sind die Aktionen, die Nutzer der Original-App zuerst suchen.

1. **Wähl eine Spur, bevor du spielst.** Die Pads spielen die gewählte Spur.
   Halte **PAD BANK** und drück ein Pad, um eine zu wählen. Die Kopfzeile zeigt
   die gewählte Spur rechts.
2. **Leg ein Kit an und nutze es wie bisher.** In einem neuen Projekt zeigt
   Spur 1 die Spurtypen: Drück den Drehregler auf **Drum**, dann auf eine
   Quelle. **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** und
   **16 LEVELS** funktionieren beim Kit wie in der Original-App.
3. **Tipp SEQ für Szenen, halte es für Clips.** Szenen sind standardmäßig aus:
   Stell zuerst Settings > **SEQ** > **Scenes** auf **On** (aus öffnet **SEQ**
   Clips). Ein Tippen auf **SEQ** öffnet **Scenes** (oder Clips, Roll oder
   Motion, wenn eines davon zuletzt auf der Spur offen war). Hältst du **SEQ**,
   werden die Pads auf jeder Seite zu den Clips der gewählten Spur; **SHIFT** +
   Pad startet eine Szene auf jeder Spur. Ein Wechsel kommt, wenn der laufende
   Clip oder die laufende Szene endet, wie in der Original-App, oder sofort, wenn
   gestoppt ist. Um beim nächsten Takt zu wechseln, stell Settings > **SEQ** >
   **Launch** auf **Next bar**.

   ![SEQ gehalten: das Blatt](../../images/screens/seqsheet.png)

4. **Nutze SHIFT + Drehregler drücken, um zurückzugehen.** Die Seiten von
   Perfect'OS öffnen sich auseinander. **SHIFT** + Drücken geht eine Seite
   zurück. **B1** ist BACK oder CANCEL auf jedem Blatt. Eine Seite, die du mit
   einer **SHIFT**-+-Pad-Funktion geöffnet hast, schließt sich, wenn du diese
   Funktion noch einmal drückst.
5. **Öffne deine Original-Projekte.** Drück auf der Project-Seite **B2**
   (**OPEN**). Drück **B2** (**INTERNAL**) für die Projekte im internen
   Speicher, oder öffne den Ordner **MPC Sample** für Original-Projekte auf der
   Karte.

---

Previous: [Übersicht](overview.md) · [Contents](../GUIDE.md) · Next: [Grundlagen](basics.md)
