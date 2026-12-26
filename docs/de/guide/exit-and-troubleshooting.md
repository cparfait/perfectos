# Beenden und Fehlerbehebung

Previous: [Settings](settings.md) · [Contents](../GUIDE.md) · Next: [Tastenkürzel-Tabellen](shortcut-tables.md)

## Beenden

Drück kurz **POWER**. Der Exit-Bildschirm öffnet sich.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**) oder noch einmal **POWER**: zurück zu Perfect'OS.
- **B2** (**POWER OFF**): das Projekt speichern und die MPC ausschalten.
- **B3** (**MPC APP**): das Projekt speichern und die Original-App starten, bis
  die MPC das nächste Mal eingeschaltet wird.
- **OTHER OS**, die Zeile darunter: die MPC im Boot-Menü der Karte neu starten,
  etwa SampleBoot, um ein anderes System zu starten. Dreh den Drehregler an
  **MPC APP** vorbei, bis die Zeile **OTHER OS - PUSH TO RESTART** zeigt, und
  drück ihn. Ist **Autosave** an, wird zuerst das Projekt gespeichert. Ohne
  Boot-Menü auf der Karte startet Perfect'OS neu (siehe
  [Anderes OS](basics.md#anderes-os)).

Oder dreh den Drehregler, um eins zu wählen, und drück ihn. **STAY** ist
gewählt, wenn sich der Bildschirm öffnet. Die Kopfzeile zeigt **UNSAVED**,
solange das Projekt Änderungen hat, und **SAVED**, sobald sie gesichert sind.
Ist **Autosave** aus (Project-Seite, **SHIFT** + **B2**), speichern
**POWER OFF** und **MPC APP** nicht: Sie sagen **DISCARDS**, solange das
Projekt Änderungen hat.

Beim nächsten Start öffnet Perfect'OS das Projekt, das zum Öffnen beim Start
eingestellt ist, sonst das Projekt, das du zuletzt geöffnet oder gespeichert
hast.

## Fehlerbehebung

**Perfect'OS startet nicht.** Prüf, ob die MPC die Firmware 1.3.0.12, 1.4.0.7
oder 1.4.0.8 hat und ob der Ordner `autorun` und die Datei `autorun.sh` oben auf
der Karte liegen, mit unveränderten Dateien. Bei Firmware 1.4 muss der
Developer Mode an sein (Settings der Original-App, **DEV ENHANCEMENTS (BETA)**),
und die Original-App fragt, bevor sie das Autorun-Skript der Karte ausführt:
Drück Yes.

**Die Original-App ist zurück.** Wenn Perfect'OS abstürzt oder nicht startet,
startet stattdessen die Original-App. Schalte die MPC aus und wieder ein, um
Perfect'OS erneut zu starten. Bei Firmware 1.4 fragt die Original-App bei jedem
Start, ob sie das Autorun-Skript der Karte ausführen soll: Drück Yes, um
Perfect'OS wieder zu starten. Ein Absturz schreibt einen Bericht nach
`PerfectOS/Crashes` auf der Karte, eine Datei pro Absturz, mit den zuletzt
gedrückten Tasten und den Seiten, auf denen sie waren. Füge ihn bei, wenn du das
Problem meldest.

**Eine Seite oder Taste aus diesem Handbuch ist nicht da.** Perfect'OS steht auf
Basic. Drück **SHIFT** + **Pad 8** und dreh **K1** (**FEATURES**) auf **Full**
(siehe [Basic und Full](settings.md#basic-und-full)).

**Knistern oder Aussetzer.** Öffne Settings, **SYSTEM**. Es zeigt die
Prozessorlast pro Kern, die Audio-Aussetzer und Lesefehler der Karte, jeweils in
Bernstein mit einer Zahl, sobald sie auftreten. Nimm einen größeren Audiopuffer
in **AUDIO**, oder entferne Effekte oder Plug-ins von der Spur mit der höchsten
Last (die Kopfzeile des Menus zeigt die CPU und die Last der gewählten Spur).

![System mit Aussetzern und Lesefehlern der Karte](../../images/screens/abouttrouble.png)

**Ein Plug-in lädt nicht.** Die Auswahl nennt den Grund, zum Beispiel „Windows
and Mac builds only“. Perfect'OS führt nur Linux-ARM-Builds aus. Ein Plug-in, das
lädt, sich aber nicht öffnen lässt, zeigt auf der Seite **EDIT** von Stage
**WON'T OPEN** oder **MISSING LIBRARY**. Ein Slot, dessen Plug-in oder Modul
nicht mehr auf der Karte ist, zeigt **NOT INSTALLED**: Leg es zurück oder
installiere es neu und lade dann das Projekt neu. Stürzt ein 32-Bit-Plug-in ab,
steht auf seiner Seite **STOPPED**: Wähl es noch einmal, um es neu zu öffnen. Ein
Plug-in mit **Stopped Perfect'OS** in seiner Zeile hat Perfect'OS angehalten,
während die Liste es ansah (siehe
[Plug-in-Instrumente](plug-ins.md#plug-in-instrumente)). Zu einem Schwung-Modul
siehe [Wenn ein Modul nicht lädt](plug-ins.md#wenn-ein-modul-nicht-lädt).

**perfectos.local öffnet sich nicht, nachdem ein Mac sein Internet nicht mehr
teilt.** Der Mac kann ohne Adresse am Kabel bleiben. Wenn nach dem Ende der
Freigabe nichts am Kabel dem MPC antwortet, schaltet Perfect'OS das USB-Netzwerk
des MPC einmal für fünf Sekunden aus und wieder ein, so wie beim Abziehen des
Kabels. Das geschieht innerhalb etwa einer halben Minute nach dem Ausschalten der
Freigabe, ohne dass du etwas drücken musst. Öffnet sich perfectos.local danach
immer noch nicht, zieh das USB-C-Kabel ab, warte ein paar Sekunden und steck es
wieder ein.

**Ein Instrument oder ein langes Sample lädt langsam.** Die FLAC-, Ogg-, AIFF-
und SoundFont-Samples eines Instruments und lange MP3-, FLAC-, Ogg- und
AIFF-Samples werden beim ersten Mal nach `PerfectOS/Cache` dekodiert. Spätere
Ladevorgänge sind schnell. WAV-Samples müssen nicht dekodiert werden.

**SD-Karten-Zugriff findet keine Karte.** Öffne **perfectos.local/storage** im
Browser des Computers. Es zeigt als Rohtext, wie die MPC ihren Speicher sieht,
und das letzte Wort des SD-Karten-Zugriffs. Füge es bei, wenn du das Problem
meldest.

**Die Webseite sagt, die Karte sei an den Computer verliehen.** Der
SD-Karten-Zugriff ist an. Wirf die Karte am Computer aus oder zieh das Kabel:
Die MPC nimmt sie von selbst zurück (siehe
[SD-Karten-Zugriff](projects-and-files.md#sd-card-access)).

**Eine Lektion startet nicht.** Lektionen brauchen die Karte und die
Werks-Kits der MPC im internen Speicher und starten nicht während einer
Aufnahme. Ein MPC-Sample-Projekt, das du gerade geöffnet hast, muss zuerst
gespeichert werden (siehe [Lektionen](basics.md#lektionen)).

Wenn du ein Problem meldest, sag, was du gedrückt hast, was du gesehen hast, und
die Version (drück **B3** auf der Seite **SYSTEM**).

---

Previous: [Settings](settings.md) · [Contents](../GUIDE.md) · Next: [Tastenkürzel-Tabellen](shortcut-tables.md)
