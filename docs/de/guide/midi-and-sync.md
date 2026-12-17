# MIDI und Sync

Previous: [Mixer und Effekte](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Projekte und Dateien](projects-and-files.md)

Drück **SHIFT** + **Pad 8** und öffne dann **MIDI**. Dreh den Drehregler auf eine
Zeile. **K1** stellt sie ein: Ihre Karte (**VALUE**) zeigt den Wert der Zeile.
**−** / **+** gehen einen Wert nach dem anderen weiter. **MIDI panic** machst du
mit **Push**. **Push** auf einer Remote-CC-Zeile lernt sie: Beweg einen Regler am
Controller, und die Zeile übernimmt seinen CC und **Remote channel** seinen Kanal.
**B1** geht zurück. Die Kopfzeile leuchtet bei **IN** und **OUT**, wenn MIDI
durchläuft.

![MIDI Config](../../images/screens/midiconfig.png)

| Zeile | Einstellung |
| --- | --- |
| MIDI port | External (die MIDI-Buchsen) oder USB |
| MIDI in channel | All oder 1–16. Noten auf diesem Kanal spielen die gewählte Spur. |
| MIDI out channel | Der Kanal für Pads und Clips |
| Track channel | Off oder 1–16: der eigene Kanal der gewählten Spur. Er spielt diese Spur, welche Spur auch gewählt ist, und die Noten der Spur gehen auf ihm hinaus. |
| Track MIDI in | Wo der eigene Kanal der Spur gehört wird: Any, External oder USB |
| Pad MIDI in | On oder Off: ob eingehende Noten und eingehender Druck die Spuren spielen |
| Scale on white keys | On oder Off. Auf einer Scale- oder Chords-Spur spielen die weißen Tasten die Skala mit dem Grundton auf C4, und die schwarzen Tasten spielen nichts. Siehe [Die Skala auf den weißen Tasten spielen](#die-skala-auf-den-weißen-tasten-spielen). |
| Pad MIDI out | Never, Always oder Empty (nur Pads und Spuren ohne eigenen Sound senden Noten) |
| MIDI sync in / out | Off, MIDI Clock oder MTC |
| MIDI thru | On oder Off |
| Receive program change | Off, Scene oder Plug-in. Scene: Ein Program Change startet diese Szene, wie ein Pad auf Scenes. Plug-in: Er lädt dieses Preset in das Plug-in der Spur, die er spielt. Siehe [Beispiel 5](#beispiel-5-plug-in-presets-von-einem-controller-wechseln). |
| Send program change | On oder Off. On: Wenn du auf einer Plug-in-Spur ein Preset wählst, geht es als Program Change hinaus. Siehe [Program Changes senden](#program-changes-senden). |
| Remote channel | Off oder 1–16: der Kanal der Remote-CCs |
| Remote track CC | Wählt eine Spur. Wert 0 ist Spur 1. Standard-CC 102. |
| Remote clip CC | Startet einen Clip auf der gewählten Spur. Wert 0 ist A1. Standard-CC 103. |
| Remote scene CC | Startet eine Szene. Wert 0 ist die erste Szene. Standard-CC 104. |
| Remote play CC | Off oder ein CC: Ein Druck spielt und stoppt beim Spielen. Siehe [Beispiel 7](#beispiel-7-mit-einem-fußpedal-starten-und-stoppen). |
| Remote record CC | Off oder ein CC: Ein Druck tut, was **SEQ RECORD** tut |
| Remote loop record CC | Off oder ein CC: Ein Druck nimmt den aktuellen Loop auf, schließt, overdubbt oder spielt ihn, wie sein oberes Pad auf **LOOPER**. Ist der Looper aus, schaltet der erste Druck ihn ein. Siehe [Beispiel 8](#beispiel-8-den-looper-mit-fußpedalen-bedienen). |
| Remote loop play CC | Off oder ein CC: Ein Druck spielt oder stoppt den aktuellen Loop an der nächsten Grenze |
| Remote loop undo CC | Off oder ein CC: Ein Druck macht den letzten Overdub rückgängig, und der nächste Druck holt ihn zurück |
| Remote next loop CC | Off oder ein CC: Ein Druck nimmt den nächsten Loop in die Hand, L1 bis L4 und wieder von vorn |
| Remote preset CC | Off oder ein CC: ein Regler, der durch die Presets der gewählten Spur schaltet. Siehe [Beispiel 6](#beispiel-6-presets-mit-einem-regler-durchschalten). |
| Remote preset knob | Wie dieser Regler sendet: Absolute, Binary offset, 2's complement, Signed bit oder Signed bit 2 |
| CV/sync out | On oder Off: Taktimpulse am Sync-Ausgang. **CV/sync base** (1–8) und **CV/sync division** (1–24) legen fest, wie viele auf eine Viertelnote kommen. |
| MIDI panic | Push: beendet jede Note auf jedem Kanal und Port |

Die Übernahme-Zeilen stehen in Settings, **KNOBS**, und **Reset factory
settings** in Settings, **SYSTEM**.

- **MIDI in**: Noten, Druck, CC 1 (Modulationsrad), das Pitch-Rad, das
  Sustain-Pedal und andere CCs sowie All Notes Off, auf jeder Seite und bei jeder
  Art von Spur. Ein Kit spielt Note 36 als Pad A01. Noten werden mit **SEQ RECORD**
  aufgenommen.
  - Das Pitch-Rad biegt Plug-in-Spuren und Kits (bei einem Kit 2 Halbtöne in jede
    Richtung). Das Modulationsrad und das Pitch-Rad werden als Motion-Lanes auf der
    gewählten Spur aufgenommen, ebenso der Druck auf einer Plug-in- oder
    MIDI-Spur.
  - Das Sustain-Pedal (CC 64) hält die Noten eines Kits. Plug-in-Spuren bekommen
    jeden CC, wie er kommt. MIDI-Spuren senden CCs und Program Changes auf ihrem
    eigenen Port und Kanal hinaus. Steht **Receive program change** auf **Scene**,
    werden die Program Changes, die Szenen starten, nicht weitergegeben.
  - Jede Spur kann ihren eigenen Controller nehmen. Wähl die Spur (**PAD BANK** +
    Pad), stell **Track channel** ein, dann **Track MIDI in**. Die gewählte Spur,
    Sync, Thru und Program Changes für Szenen hören auf **MIDI port**; der eigene
    Kanal einer Spur nutzt ihr Track MIDI in. Seq Record nimmt jede Spur auf, die
    ein Kanal spielt, auf einmal auf.
  - Remote-CCs werden von jedem Port gehört und nicht an die Spuren
    weitergegeben. Ein Wert hinter der letzten Spur, dem letzten Clip oder der
    letzten Szene tut nichts.
  - Auf **Step Edit** und **Roll** schreiben Tasten Noten wie die Pads (auf Roll mit
    bereitem **SEQ RECORD**). Step Edit schreibt am Caret und rückt weiter, wenn
    jede Taste losgelassen ist. Bei einem gehaltenen Schritt auf den Pads von Step
    Edit gehen die gespielten Tasten in diesen Schritt.
- **MIDI clock in**: Start, Continue, Stop, Song Position und Tempo. Die Kopfzeile
  zeigt **EXT CLOCK**. Continue spielt ab der Song Position weiter, gezählt mit der
  Geschwindigkeit der gewählten Spur (siehe
  [Spurgeschwindigkeit](tracks.md#spurgeschwindigkeit)), wie **SHIFT** + **PLAY** sie
  zählt. Solange der Takt hereinkommt, stellt er das Tempo ein: Das Drehen des
  Tempos oder das Tippen von **TAP TEMPO** zeigt ein Schloss und **MIDI SYNC**.
  Stell **MIDI sync in** auf **Off**, um das Tempo auf der MPC einzustellen.
- **MTC in** (24, 25, 29,97 Drop-Frame und 30 fps): Perfect'OS folgt dem
  Timecode: dem Song auf Song, sonst den Clips. Die Kopfzeile zeigt **EXT MTC**. Ein
  Cue im Stillstand bewegt den Abspielkopf dorthin, auf dieselbe Art gezählt.
- **MIDI out**: Pads, Clips, der Arpeggiator, MIDI Clock (mit Start, Continue,
  Stop und Song Position), MTC und der CV-Takt. Was du spielst (Pads, Tasten, MIDI
  in, der Fader, Regler), geht sofort hinaus. Clips, der Arpeggiator und die Takte
  gehen hinaus, wie ihr Sound zu hören ist, sodass externes Equipment im Takt mit
  den eigenen Spuren von Perfect'OS spielt.
  - Eine Spur mit [MIDI FX](instrument-and-midi-tracks.md#midi-fx) sendet das
    Ergebnis ihrer Kette. Noten, die du auf ihr spielst, gehen bis zu 3 ms später
    hinaus.

## Einen MIDI-Controller benutzen

Die Beispiele benutzen einen Arturia MiniLab 3: 25 Tasten, 8 Pads in zwei Bänken,
ein Pitch-Strip, ein Mod-Strip, 8 Drehregler, 4 Fader und ein Eingang für ein
Sustain-Pedal. Jeder Controller, der Noten und CCs sendet, funktioniert genauso.

Was der MiniLab 3 ab Werk sendet. Shift und Pad-Nummern in diesem Abschnitt sind
die eigenen Tasten des MiniLab 3, nicht die der MPC.

| Bedienelement | Sendet |
| --- | --- |
| Tasten | Noten auf Kanal 1. Um den Kanal zu ändern, halte die Shift-Taste des MiniLab 3 und drück eine Taste: Das erste F ist Kanal 1, jede Taste höher ist einer mehr, bis Kanal 16. |
| Pads, Bank A | Noten 36–43 auf Kanal 10 |
| Pads, Bank B (Shift des MiniLab 3 + Pad 2) | Noten 44–51 auf Kanal 10 |
| Pitch-Strip | Pitch Bend |
| Mod-Strip | CC 1 |
| Pedal-Eingang | Der CC des Pedals (CC 64 bei einem Sustain-Pedal) |

### Anschließen

Der USB-C-Port der MPC ist für einen Computer; ein Controller lässt sich dort
nicht anstecken.

- **MIDI-In-Buchse**: Verbinde den 5-poligen MIDI Out des MiniLab 3 mit einem
  Adapter von 5-polig auf 3,5 mm mit der MIDI-In-Buchse der MPC. Versorge den
  MiniLab 3 über ein USB-Netzteil mit Strom. Stell **MIDI port** auf **External**.
- **Über einen Computer**: Steck den MiniLab 3 und die MPC am Computer an. Leite
  den MiniLab 3 in deiner DAW oder MIDI-App zum MIDI-Port der MPC. Stell **MIDI
  port** auf **USB**.

### Beispiel 1: die gewählte Spur spielen

1. Stell **MIDI in channel** auf **All**.
2. Wähl eine Spur und spiel die Tasten. Biege mit dem Pitch-Strip, nutz den
   Mod-Strip, halte Noten mit dem Sustain-Pedal.
3. Drück **SEQ RECORD** und **PLAY**, um aufzunehmen. Der Pitch-Strip und der
   Mod-Strip werden als Motion-Lanes aufgenommen.

Auf **Step Edit** schreibt jede Taste eine Note am Caret. Auf **Roll** stopp und
drück **SEQ RECORD**: Eine Taste schreibt dann am Cursor. Bei ausgeschaltetem
**SEQ RECORD** spielen die Tasten nur.

#### Die Skala auf den weißen Tasten spielen

1. Halte **SAMPLE** auf einer Instrumentspur, um **Keys** zu sehen. Stell mit
   **K1** den Grundton ein, mit **K2** die Skala und mit **K3** das Layout auf
   **Scale** oder **Chords**.
2. Stell auf **MIDI Config** **Scale on white keys** auf **On**.
3. Spiel die weißen Tasten. C4 spielt den Grundton, D4 die zweite Note der Skala
   und so weiter. Die schwarzen Tasten spielen nichts.

In einer Skala mit sieben Noten spielt jedes C den Grundton. Eine Skala mit
weniger oder mehr Noten, etwa Minor pent, geht auf den weißen Tasten mit einer
Note pro Taste weiter nach oben. Bei der Skala Chromatic spielt jede Taste, wie
sie ist. Kits und Spuren im Layout Chromatic, Drums oder Prog werden nicht
verändert.

### Beispiel 2: Tasten auf einer Synth-Spur, Pads auf einem Kit

Die Pads senden die Noten 36–51 auf Kanal 10, und ein Kit spielt Note 36 als Pad
A01. Bank A spielt A01–A08 und Bank B spielt A09–A16.

1. Wähl die Kit-Spur. Stell **Track channel** auf **10**.
2. Wähl die Synth- oder Plug-in-Spur. Stell **Track channel** auf **1**.
3. Spiel die Pads und die Tasten. Beide Spuren spielen, welche Spur auch gewählt
   ist.
4. Drück **SEQ RECORD** und **PLAY**. Perfect'OS nimmt beide Spuren in einem
   Durchgang auf.

### Beispiel 3: zwei Controller an einer MIDI-In-Buchse

Die MPC hat eine MIDI-In-Buchse. Um zwei Controller zu spielen, verbinde sie mit
einer MIDI-Merge-Box und schließ ihren Ausgang an die MIDI-In-Buchse an.
Perfect'OS unterscheidet die Controller am Kanal, jeder braucht also einen eigenen
Kanal.

Das baut auf Beispiel 2 auf: Der MiniLab 3 spielt einen Synth (Tasten, Kanal 1)
und ein Kit (Pads, Kanal 10). Ein zweites Keyboard spielt eine Bass-Spur.

1. Stell das zweite Keyboard auf Kanal 2.
2. Wähl die Bass-Spur. Stell **Track channel** auf **2**.
3. Spiel beide Controller. Die Tasten, die Pads und das zweite Keyboard spielen
   jeweils ihre eigene Spur, welche Spur auch gewählt ist, und **SEQ RECORD**
   nimmt alle drei Spuren auf.

**Track MIDI in** unterscheidet die MIDI-In-Buchse von einem Computer an USB-C: Eine
Spur auf **External** hört keine Noten auf ihrem Kanal vom Computer, und eine Spur
auf **USB** hört die Buchse nicht. Die gewählte Spur, Sync, Thru und Program
Changes für Szenen hören nur auf **MIDI port**.

### Beispiel 4: Spuren, Clips und Szenen vom MiniLab 3 wechseln

Leg in Arturias MIDI Control Center ein User-Programm an und schick es an den
MiniLab 3. Um es zu wählen, halte die Shift-Taste des MiniLab 3 und drück sein
Pad 3: Jeder Druck geht auf dem Display des MiniLab 3 durch Arturia, DAW und die
User-Programme. Die Namen der Optionen können sich zwischen Versionen des MIDI
Control Center unterscheiden.

| Bedienelement des MiniLab 3 | Zum Senden einstellen | In Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, Kanal 16, Bereich 0–15 | Wählt die Spuren 1–16 |
| Pads 1–8, Bank A | CC 103, Kanal 16, Werte 0–7 | Startet die Clips A1–A8 auf der gewählten Spur |
| Pads 1–8, Bank B | CC 104, Kanal 16, Werte 0–7 | Startet die Szenen 1–8 |

1. Stell in Perfect'OS **Remote channel** auf **16**. **Remote track CC**,
   **Remote clip CC** und **Remote scene CC** sind schon 102, 103 und 104.
2. Beweg Fader 1, um eine Spur zu wählen. Drück ein Pad der Bank A, um den Clip
   dieser Spur zu starten, oder ein Pad der Bank B, um eine Szene zu starten.
   Beide starten so, wie Settings > **SEQ** > **Launch** es sagt (sofort im
   Stillstand).

Nimm für Remote einen Kanal, auf dem keine Spur spielt. Remote-CCs erreichen die
Spuren nicht. Ist **Receive program change** an, startet ein Pad, das Program
Change sendet, diese Szene.

### Beispiel 5: Plug-in-Presets von einem Controller wechseln

Stell **Receive program change** auf **Plug-in**. Ein Program Change lädt dann ein
Preset in das Plug-in der Spur, die er spielt, so wie es eine Note auf demselben
Kanal täte: die Spur mit diesem **Track channel**, sonst die gewählte Spur. Das
funktioniert für VST3-, VST2-, CLAP-, LV2- und MPC-Plug-ins, auch für Plug-ins,
die MIDI-Program-Changes ignorieren.

| Nachricht | Lädt |
| --- | --- |
| Program 1 (als 0 gesendet) | Das erste Preset |
| Program 2–128 | Die Presets danach, in der Reihenfolge, in der der Drehregler sie auf **PRESETS** durchschaltet |
| Bank Select CC 32 = 1, dann Program 1 | Preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, dann Program 1 | Preset 16385 |

1. Wähl die Plug-in-Spur.
2. Sende am Controller Program 5. Das Display zeigt **Program 5** und den Namen des
   fünften Presets.
3. Drück **SHIFT** + **B2** (**PRESETS**), um das Preset in der Liste zu sehen.

Die Bank bleibt auf diesem Kanal bis zum nächsten Bank Select eingestellt. Ein
Program hinter dem letzten Preset zeigt **No preset** und ändert nichts. Das
Plug-in einer eingefrorenen Spur behält sein Preset.

Program Changes, die schnell kommen, von einer gehaltenen **PROG +**-Taste oder
einem Regler, der pro Schritt einen sendet, stauen sich nicht. Das ladende Preset
wird fertig, dann lädt das zuletzt gesendete. Ein einzelner Program Change lädt
sofort.

### Beispiel 6: Presets mit einem Regler durchschalten

Lern einen Regler des Controllers als **Remote preset CC**. Nach rechts gedreht
lädt er das nächste Preset der gewählten Spur, nach links gedreht das vorherige,
auf jeder Seite.

1. Öffne **MIDI** (**SHIFT** + **Pad 8**). Dreh den Drehregler auf **Remote preset
   CC**.
2. Drück **Push**. Die Zeile zeigt **Learning**.
3. Dreh den Regler langsam nach rechts und lass dann los. Das Display zeigt den CC,
   den Kanal und wie der Regler sendet. **Remote channel** wird auf den Kanal des
   Reglers gestellt. Drehungen, die danach weitergehen, tun nichts, bis der Regler
   einen Moment geruht hat.
4. Wähl eine Plug-in-Spur und dreh den Regler. Das Display zeigt den Namen jedes
   Presets. Das Preset lädt, wenn der Regler stoppt.

| Spur | Der Regler schaltet durch |
| --- | --- |
| Plug-in | Ihre Presets, wie der Drehregler auf **PRESETS** |
| MIDI | **PROGRAM** 1–128, sofort gesendet |

Wenn der Regler in die falsche Richtung schaltet oder Schritte überspringt, stell
**Remote preset knob** darauf ein, wie der Controller sendet:

| Remote preset knob | Der Controller sendet | Zum Beispiel |
| --- | --- | --- |
| Absolute | Seine Position, 0–127 | Ein Regler mit Anschlägen. An den Enden hört er auf zu schalten. |
| Binary offset | 65 ein Schritt nach rechts, 63 ein Schritt nach links | MiniLab-3-Drehregler in Relative1, SMK-37-Regler im DAW-Modus REL |
| 2's complement | 1 ein Schritt nach rechts, 127 ein Schritt nach links | MiniLab-3-Drehregler in Relative2 |
| Signed bit | 1 ein Schritt nach rechts, 65 ein Schritt nach links | |
| Signed bit 2 | 65 ein Schritt nach rechts, 1 ein Schritt nach links | |

Nimm einen Endlos-Drehregler in einem relativen Modus: Er schaltet in beide
Richtungen weiter. Noch ein **Push** auf der Zeile beendet das Lernen. Das Lernen
endet auch nach 10 Sekunden oder wenn du **MIDI** verlässt.

### Beispiel 7: mit einem Fußpedal starten und stoppen

Lern ein Fußpedal (einen Fußschalter an einem Keyboard oder MIDI-Controller, der
einen CC sendet) als **Remote play CC**. Jeder Tritt startet dann die Wiedergabe,
und der nächste stoppt sie, während deine Hände auf den Tasten bleiben.

1. Öffne **MIDI** (**SHIFT** + **Pad 8**). Dreh den Drehregler auf **Remote play
   CC**.
2. Drück **Push**. Die Zeile zeigt **Learning**.
3. Tritt das Pedal. Das Display zeigt den CC und den Kanal. **Remote channel** wird
   auf den Kanal des Pedals gestellt.
4. Tritt das Pedal, um zu spielen. Tritt es noch einmal, um zu stoppen.

Lern ein zweites Pedal oder eine Taste genauso als **Remote record CC**. Ein Tritt
macht die Aufnahme bereit, nimmt auf oder stoppt die Aufnahme, wie **SEQ RECORD**
es tut.

Ein Tritt ist ein Wert von 64 oder mehr. Das Loslassen des Pedals (ein Wert unter
64) tut nichts. Ein Pedal im Latch-Modus sendet beim einen Tritt 127 und beim
nächsten 0, wirkt also bei jedem zweiten Tritt: Stell es auf momentary. Remote-CCs
erreichen die Spuren nicht, nimm also ein anderes Pedal als das Sustain-Pedal
oder einen anderen Kanal.

### Beispiel 8: den Looper mit Fußpedalen bedienen

1. Öffne **MIDI** (**SHIFT** + **Pad 8**). Dreh den Drehregler auf **Remote loop
   record CC**.
2. Drück **Push**, tritt dann das Pedal. Die Zeile zeigt seinen CC.
3. Mach dasselbe für **Remote loop play CC**, **Remote loop undo CC** und **Remote
   next loop CC**, wenn du mehr Pedale hast. Alle müssen auf demselben Kanal
   senden.
4. Tritt das Record-Pedal. Ist der Looper aus, schaltet das ihn ein; tritt noch
   einmal, um aufzunehmen. Die nächsten Tritte schließen den Loop, overdubben und
   spielen.

Ein Loop wartet auf **PLAY**, solange die Wiedergabe gestoppt ist, wie bei den
Pads, starte die Wiedergabe also zuerst oder lern auch **Remote play CC**.

Die Pedale funktionieren auf jeder Seite, auf dem zuletzt benutzten Loop (zu Beginn
L1). Kein Pedal leert einen Loop: Halte dafür sein unterstes Pad auf **LOOPER**.
Ein CC hat eine Aufgabe: Eine Zeile, die ihn lernt, nimmt ihn der Zeile, die ihn
hatte.

### Program Changes senden

Stell **Send program change** auf **On**. Wenn du auf einer Plug-in-Spur ein Preset
wählst, sendet Perfect'OS es von **MIDI port** auf dem Kanal der Spur: ihrem
**Track channel**, sonst **MIDI out channel**. Ein Controller mit Display oder ein
zweites Instrument auf diesem Kanal kann ihm dann folgen.

| Gesendet | Wert |
| --- | --- |
| Bank Select MSB (CC 0) | Die Bank ÷ 128 |
| Bank Select LSB (CC 32) | Der Rest der Bank ÷ 128 |
| Program Change | Der Platz des Presets in der Bank, 1–128 |

Die Zahlen sind dieselben wie bei **Receive program change**: Preset 1 ist Bank 0,
Program 1, und Preset 129 ist Bank 1 (CC 32 = 1), Program 1. Das Drehen des
Drehreglers auf **PRESETS** oder des Preset-Reglers sendet nur das Preset, bei dem
du stoppst. Ein Program Change, der per MIDI hereinkam, wird nicht zurückgesendet.

---

Previous: [Mixer und Effekte](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Projekte und Dateien](projects-and-files.md)
