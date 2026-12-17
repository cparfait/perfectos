# Spuren

Previous: [Grundlagen](basics.md) · [Contents](../GUIDE.md) · Next: [Kits und Sampling](kits-and-sampling.md)

## Eine Spur wählen

Halte **PAD BANK** und drück ein Pad. Das geht auf jeder Seite. Pad 1 ist
Spur 1. Um die Spuren nebeneinander zu sehen, öffne den
[Mixer](mixer-and-effects.md#der-mixer): Auch seine Pads wählen Spuren.

Solange **PAD BANK** gehalten wird, sind die Pads die Spuren, und das Display
bleibt auf der Seite, auf der du bist. Nur die Tasten ändern sich: **TRACKS**,
**MOVE** und **COPY**. **PAD BANK** zu halten wechselt nie die Bank; nur ein
Tippen tut das. **K1**–**K3** stellen, solange es gehalten wird, Pegel, Pan und
Send an Bus A der gewählten Spur ein, auf jeder Seite.

- Drück **B1** (**TRACKS**), um den Mixer auf den Spuren zu öffnen.
- Drück **B2** (**MOVE**), dann eine Spur, dann ein Pad, um die Spur dorthin zu
  verschieben. Eine Spur, die schon dort ist, tauscht mit ihr den Platz. Die
  Spur nimmt ihren Sound, ihre Clips und ihren Kanalzug mit, dazu alles, was sich
  auf sie bezieht: ihre Song-Clips, Looper-Quellen, Knob-FX-Spuren,
  Sidechain-Keys, die Pad-FX-Punches, die in einem Clip stehen, und die Lanes
  **MOD** und **MACRO**.
- Drück **B3** (**COPY**) oder **SHIFT** + **ERASE**, dann eine Spur, dann ein
  Pad, um die Spur dorthin zu kopieren.
- Während eines Verschiebens oder Kopierens zeigt das Display die Spuren. **B1**
  (**BACK**) geht einen Schritt zurück.
- Drück **ERASE** + Pad, um diese Spur zu leeren (ein Rückgängig-Schritt).
- Dreh den Drehregler oder drück **−** / **+**, um die Bank des Kits zu wechseln.

![Eine Spur verschieben](../../images/screens/movetrack.png)

## Spurfarbe

Jede Spur hat eine Farbe: Spur 1 Koralle, Spur 2 Bernstein und so weiter. Du
kannst einer Spur eine andere Farbe geben, zum Beispiel ein wässriges Blau für
einen Pad-Sound.

1. Wähl die Spur.
2. Halte im Mixer den Drehregler, um das Menu zu öffnen. Drück **TRACK COLOUR**.
3. Die Pads leuchten in den 16 Farben. Drück ein Pad oder dreh den Drehregler,
   um eine Farbe zu wählen. Die Spur zeigt sie sofort: auf dem Display, auf den
   Pads und am Licht des Faders.
4. Drück **B3** (**DONE**) oder den Drehregler, um sie zu behalten. **B1**
   (**BACK**) behält die Farbe, die die Spur hatte. **B2** (**DEFAULT**) gibt
   der Spur wieder die Farbe ihres Platzes.

Eine Spur behält ihre Farbe, wenn du sie verschiebst oder kopierst und wenn du
sie leerst. Ihre Clips, Song-Clips und Kit-Pads, die auf die Farbe der Spur
gestellt sind, übernehmen sie auch. Rückgängig setzt die Farbe zurück. Das
Projekt behält sie; ältere Melodee-Versionen öffnen das Projekt mit jeder Spur
in der Farbe ihres Platzes.

## Spurgeschwindigkeit

Eine Spur kann ihre Clips langsamer oder schneller spielen: ×1/64, ×1/32,
×1/16, ×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 oder ×4. Stell sie auf Clips mit
**SHIFT** + **K3** (**SPEED**) ein. Bei ×1/64 dauert ein Takt des Clips 64
Takte. Die Noten bleiben, wie sie geschrieben sind. Die Kopfzeile von Clips und
die Spurliste zeigen die Geschwindigkeit, wenn sie nicht ×1 ist.

## Spurrichtung

Eine Spur kann die Schritte ihrer Clips vorwärts (**FWD**), rückwärts (**REV**)
oder bei jedem Durchlauf in neuer Reihenfolge (**RND**) spielen. Drück auf Clips
**SHIFT** + **LOOP**, um durch sie zu schalten. Ein Schritt ist ein Schritt des
Q des Clips; jede Note behält ihren Platz in ihrem Schritt und ihre Länge.

- **REV** spielt den letzten Schritt zuerst.
- **RND** spielt jeden Schritt einmal pro Durchlauf, in einer eigenen Reihenfolge
  pro Durchlauf. Die Reihenfolgen sind jedes Mal gleich, wenn der Clip von vorn
  spielt.
- Motion und seine Locks folgen den Schritten. Eine Kit-Lane mit eigener Länge
  dreht sich auf ihrer eigenen Länge um.
- Der Abspielkopf der Editoren zeigt den Schritt, der spielt.
- Eine Audiospur spielt vorwärts.

Die Kopfzeile von Clips zeigt ◀ oder einen Würfel neben der Geschwindigkeit,
ebenso die Zelle des spielenden Clips.

## Eine neue Spur anlegen

Ein neues Projekt hat keine Spuren: Es öffnet sich auf Spur 1 mit den Spurtypen.

Wähl mit **PAD BANK** + Pad eine leere Spur (im Mixer, dann den Drehregler
drücken) oder drück auf einer leeren Spur **SAMPLE**. Stage zeigt die Spurtypen
wie auf der MPC: **Drum**, **Keygroup**, **Plugin**, **MIDI** und **Audio**, dann
**Learn** für die Lektionen. Dreh den Drehregler, um an den Karten entlangzugehen,
und drück ihn, um die Karte in der Mitte zu wählen. Eine Spur anzulegen ist ein
Rückgängig-Schritt.

![Eine leere Spur](../../images/screens/stageemptytypes.png)

| Typ | Drücken |
| --- | --- |
| **Drum** | Öffnet die Drum-Quellen (unten). |
| **Keygroup** | Legt eine [Keygroup-Spur](instrument-and-midi-tracks.md#keygroup-spuren) an: ein Instrument oder Sample, über die Tasten gespielt. Der Samples-Browser öffnet sich dafür. **B1** (**CANCEL**) ganz oben in Samples lässt die Spur leer. |
| **Plugin** | Legt eine Plug-in-Spur an. Die Plug-in-Auswahl öffnet sich. Die Spur bleibt leer, bis du ein Plug-in wählst. |
| **MIDI** | Öffnet die MIDI-Ports (unten). |
| **Audio** | Legt eine [Audiospur](audio-tracks.md) an, die den Eingang in ihre Clips aufnimmt. Stage öffnet sich auf ihrem **INPUT**. |
| **Learn** | Legt keine Spur an: öffnet **LEARN**, die vertonten Lektionen (siehe [Lektionen](basics.md#lektionen)). **B1** geht zurück zu **GO** im Menu. |

Drum und MIDI zeigen als Nächstes ihre Quellen. Drücken macht die Karte in der
Mitte. **B1** (**BACK**) geht zurück zu den Typen.

![Drum-Quellen](../../images/screens/stageemptykit.png)

| Quelle | Legt an |
| --- | --- |
| **DRUM** Card | Ein Kit. Der Samples-Browser öffnet sich für sein erstes Sample. **B1** (**CANCEL**) ganz oben in Samples lässt die Spur leer. |
| **DRUM** Empty | Ein Kit ohne Samples. |
| **DRUM** Input | Ein Kit. Sample Record öffnet sich, um sein erstes Sample aufzunehmen. |
| **MIDI** Out jack | Eine MIDI-Spur auf der MIDI-Out-Buchse. |
| **MIDI** USB-C | Eine MIDI-Spur auf dem USB-C-Port. |
| **MIDI** All USB | Eine MIDI-Spur auf jedem USB-MIDI-Gerät. |

Bis die Spur angelegt ist, warten die anderen Tasten. **PLAY**, **STOP** und
**TAP TEMPO** funktionieren weiter, und **PAD BANK** + Pad wählt eine andere
Spur. **SHIFT** + **Pad 16** öffnet Project und **SHIFT** + **Pad 8** öffnet
Settings, wie aufgedruckt. Auch das [Menu](basics.md#das-menu) erreicht sie.

Auf den Typen wählt **B1** (**CANCEL**) die nächste Spur, die nicht leer ist.
Sind alle Spuren leer, hat **B1** keine Funktion.

Wenn du eine leere Spur mit einem Pad wählst (im Mixer, mit gehaltenem **PAD
BANK**, oder auf einer Song-Lane), öffnet sich Stage, und sobald die Spur
angelegt ist, gehst du zur Seite zurück, auf der du sie gewählt hast.

## Eine Spur freezen

Freezen rendert die Clips einer Spur zu Audiodateien (Prints) auf der Karte. Die
eingefrorene Spur spielt die Prints statt ihres Sounds und ihrer Effektkette. Das
spart CPU. Die Pads spielen den Sound weiterhin live.

1. Wähl die Spur.
2. Drück **SAMPLE RECORD**, um das **PRINT**-Blatt zu öffnen. Bei einem Kit drück
   **SAMPLE RECORD** für Record, dann **B3** (**PRINT**).
3. Die Pads sind die Clips der Spur. Leuchtende Pads werden gerendert. Tipp ein
   Pad, um seinen Clip auszulassen oder wieder aufzunehmen. **B2** (**ALL**) lässt
   jeden Clip mit Noten leuchten. **−** / **+** wechseln die Bank der Clips.
4. **K1** (**TAP**): **Post FX** rendert den Sound mit seiner Effektkette;
   **Pre FX** rendert den Sound allein, und die Kette läuft live.
5. **K2** (**TAIL**): **Loop** (das Ende läuft in den Anfang), **Ring** (ein
   Durchlauf und sein Ausklang) oder **Cut** (ein Durchlauf).
6. Drück **B3** (**FREEZE**).

![Das PRINT-Blatt](../../images/screens/print.png)

Neben den Pads zeigen zwei Balken die Karte und die CPU. **CARD**: den belegten
Platz der Karte, mit dem Teil, den die Prints brauchen, in Eisblau, und ihrer
Größe in MB. **CPU**: die Last der Spur, mit dem Teil, den das Freezen spart, in
Eisblau, und wie viel das ist (**−22 %**). Während die Prints gemacht werden,
bricht **B1** (**CANCEL**) sie ab. Die Spur spielt live, bis die Prints fertig
sind, und schaltet dann auf einer Taktgrenze um.

Um einzelne Clips zu freezen, halte **SEQ** und drück **SAMPLE RECORD**: Jedes
Clip-Pad friert diesen Clip ein oder taut ihn auf. Die Prints werden gemacht,
wenn du **SEQ** loslässt. Die anderen Clips spielen live.

**SHIFT** + **B3** (**DEEP FREEZE**) friert jeden Clip mit Noten ein und entlädt
außerdem die Plug-ins der Spur, um Speicher zu sparen; ihre Pads spielen dann
nichts. Es funktioniert auf dem PRINT-Blatt und auf Stage einer eingefrorenen
Spur.

Ein Plug-in in den [MIDI FX](instrument-and-midi-tracks.md#midi-fx) der Spur
kann in einem Clip ohne Noten spielen. Solange so ein Plug-in an ist, nehmen
**ALL** und **DEEP FREEZE** auch die Clips ohne Noten, die die Spur nutzt: den,
auf dem sie steht, und die in ihrer Clip-Kette, einer Szene oder dem Song (ein
gemuteter Song-Clip zählt nicht). Beginnt eine deep-gefrorene Spur später, einen
anderen solchen Clip zu nutzen, rendert Perfect'OS ihn dann. Der Clip ist still,
bis sein Print fertig ist.

MIDI-Spuren lassen sich noch nicht freezen: Ihr Blatt sagt **MIDI TRACKS**
Later.

Pegel, Pan, Sends, Mute und Solo bleiben auf einer eingefrorenen Spur live. Die
Pad-Sends eines Kits werden mit ihm gerendert und erreichen weiterhin die Busse.
Stage und die Kopfzeile des Menus zeigen auf einer eingefrorenen Spur eine
Schneeflocke; Stage zeigt den Print des Clips, der spielt. Karten, deren Werte
der Print enthält, sind gedimmt, mit einer Schneeflocke.

Wenn du etwas änderst, woraus ein Print besteht (den Sound, ein Pad, die Kette,
die Noten eines eingefrorenen Clips), fragt Perfect'OS zuerst **Unfreeze track
N?**: **B3** (**UNFREEZE**) oder **B1** (**CANCEL**). Eine deep-gefrorene Spur
spielt nichts live, also fragt jede Änderung an einem ihrer Clips, auch an einem
ohne Print. Auf anderen eingefrorenen Spuren kannst du einen Clip ohne Print
ändern: Er spielt live. **SEQ RECORD** fragt auf jeder eingefrorenen Spur. Machst
du es auf einer anderen Spur bereit und drückst dann **PLAY** auf einer
eingefrorenen, spielen die Clips, Perfect'OS fragt, und nichts wird
aufgenommen.

Eine andere Spur, die auf eine eingefrorene kopiert wird, wird neu gerendert.
Eine deep-gefrorene Spur nimmt alle Clips, die dazukamen. Eine MIDI-Spur oder
ein Kit mit Pads, die an Submixe gehen, spielt dort live.

Zum Auftauen öffne das **PRINT**-Blatt und drück **SHIFT** + **B1**
(**UNFREEZE**), oder drück **B3** (**UNFREEZE**), wenn kein Clip leuchtet. Eine
deep-gefrorene Spur zeigt **THAWING**, während ihre Plug-ins wieder laden; die
Prints spielen derweil. Die Prints bleiben auf der Karte. Beim nächsten Freezen
werden nur Clips neu gerendert, die du geändert hast.

---

Previous: [Grundlagen](basics.md) · [Contents](../GUIDE.md) · Next: [Kits und Sampling](kits-and-sampling.md)
