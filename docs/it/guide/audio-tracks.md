# Tracce audio

Previous: [Tracce strumento e MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sequenza](sequencing.md)

Una traccia audio registra ciò che entra nell'MPC Sample, come fa una traccia
audio sull'MPC 3. Ogni registrazione va nella clip in cui la registri, e suona
ovunque suoni quella clip: dalle pagine dei pad, in **Clips** e nella
**Song**. Su una traccia audio i pad non suonano niente.

## Fare una traccia audio

1. Scegli una traccia vuota con **PAD BANK** + pad. Stage mostra i
   [tipi di traccia](tracks.md#fare-una-nuova-traccia). Un nuovo progetto si apre
   sulla traccia 1 con i tipi di traccia.
2. Gira la manopola su **Audio**, l'ultima scheda, e premilo. Stage si apre su
   **INPUT**.

![La scheda Audio](../../images/screens/stageemptyaudio.png)

Il progetto deve essere stato salvato almeno una volta prima di registrare: le
sue registrazioni si tengono accanto a lui, nella cartella
`<project> Audio`.

## Ingresso

Premi **SAMPLE RECORD** su una traccia audio, o **B2** in Stage, per aprire
**INPUT**. La cornice mostra la clip in uso, numerata per battute, e le barre
sotto mostrano il livello dell'ingresso, sinistro sopra destro.

![INPUT](../../images/screens/stageaudioinput.png)

| Controllo | Azione |
| --- | --- |
| **K1** (**SOURCE**) | Cosa registra la traccia: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L o USB R. |
| **K2** (**MONITOR**) | **Auto**: senti l'ingresso mentre la traccia è armata o in registrazione. **On**: lo senti sempre, anche mentre suoni o sei fermo, e mentre è scelta una traccia che non è audio (la prima traccia audio impostata su On). **Off**: non lo senti mai. |
| **K3** (**GAIN**) | Il guadagno dell'ingresso, da −12 a +24 dB (lo stesso guadagno di Input Config). |

Con il microfono integrato come sorgente, l'altoparlante tace mentre senti il
microfono, così non fa rientro. L'intestazione mostra allora **SPEAKER OFF**.
Collega le cuffie per sentirti.

Mentre una traccia MIDI usa l'altro ingresso (gli ingressi posteriori per Mic,
il microfono per Rear), o un loop del Looper registra o fa overdub da esso, la
sorgente mostra **IN USE**, è muta e non registra.

### Ascoltare gli effetti della traccia

L'ingresso che senti passa attraverso la traccia, come le sue registrazioni:
gli effetti della traccia, EQ e compressore, livello, panoramica e mandate.
Anche **MUTE** sulla traccia lo silenzia.

- Le registrazioni vengono fatte senza gli effetti della traccia, così puoi
  cambiare gli effetti più tardi.
- Gli effetti sul canale Input del mixer vengono prima di quelli della
  traccia. Con **RECORD** su **WET** lì, le registrazioni hanno quegli
  effetti, e gli effetti della traccia si aggiungono quando la registrazione
  suona.
- Un effetto con latenza sulla traccia ritarda l'ingresso che senti. Un
  effetto con latenza su un'altra traccia no. Uno su un submix in cui suona la
  traccia, su un bus o sul master sì.
- Una sorgente USB con **USB-C in** su **Direct** suona senza effetti, al
  livello e alla panoramica della traccia. Mettila su **Tracks** (Settings,
  **AUDIO**) per sentirli.

## Registrare

1. Scegli la clip in cui registrare. Una clip vuota è **Free**: la
   registrazione ne fissa la lunghezza (vedi [Lunghezza libera](#lunghezza-libera)).
   Una clip con una lunghezza impostata in **Clips** (**K1**), o con una
   registrazione, registra un solo passaggio di quella lunghezza. **INPUT**
   dice quale: **RECORDS A1 BAR BY BAR** o **RECORDS A1 ONCE**.
2. Premi **SEQ RECORD**. Il riquadro della clip diventa rosso: la traccia è
   armata. Mostra **FREE** per una clip vuota, e **REPLACES** quando la clip
   ha già una registrazione. Nelle altre pagine l'intestazione mostra un
   **FREE** rosso, **1 PASS** o **REPLACES TAKE**.
3. Premi **PLAY**. Dopo il conteggio iniziale (quando Count-In è attivo), la
   registrazione parte dall'inizio della clip. Per un solo passaggio: alla
   fine del passaggio la registrazione si ferma, **SEQ RECORD** si spegne e la
   clip continua a suonare con la sua nuova registrazione.

![Armata](../../images/screens/stageaudioarmed.png)

![In registrazione](../../images/screens/stageaudiorec.png)

- Premi **SEQ RECORD** mentre la clip suona: la registrazione parte la
  prossima volta che la clip ricomincia.
- In Song, **SEQ RECORD** registra in una nuova clip al cursore. Vedi
  [Registrare nella song](song.md#tracce-audio).
- Premi **STOP** per finire una registrazione in anticipo. Ciò che è stato
  registrato si tiene.
- Registrare in una clip che ha già una registrazione la sostituisce. Premi
  **SHIFT** + **−** (Annulla) per riavere la vecchia registrazione.

### Lunghezza libera

Una clip audio vuota cresce mentre registri, come una clip di note (vedi
[Lunghezza libera](sequencing.md#lunghezza-libera)).

1. Scegli una clip vuota e premi **SEQ RECORD**, poi **PLAY**. La
   registrazione parte dall'inizio della clip, e la clip cresce una battuta
   alla volta. La cornice mostra le battute finora e **BAR 3**.
2. Premi di nuovo **SEQ RECORD**, oppure **STOP**. La clip finisce alla fine
   della battuta in corso, e con lei la registrazione. Un avviso dà la
   lunghezza: **A1 · 3 BARS**.

![Una registrazione Free](../../images/screens/stageaudiofree.png)

- Se premuto nel primo ottavo di una battuta, la clip finisce alla linea di
  battuta appena passata. La registrazione suona fino a quella linea; ciò che
  è stato registrato dopo resta nel file, e **END** in **CLIP** lo riporta.
- Quando altre tracce suonano clip con note, la clip prende la lunghezza della
  più lunga di esse, e registra un solo passaggio.
- Una registrazione senza niente registrato lascia la clip Free. Un
  annullamento toglie la registrazione e rende di nuovo Free la clip.

### Registrare un loop del Looper

**COMMIT** nel foglio del Looper mette il loop nella clip in uso della traccia
audio scelta, come sua registrazione; il foglio la nomina: **TO 13 · A1**. La
clip prende la lunghezza del loop in battute intere, e il loop continua a
suonare. Un loop non si può confermare mentre registra o fa overdub.
**SHIFT** + **−** (Annulla) rimette la clip com'era. Vedi
[Looper](looper.md).

## Modificare la registrazione

**B1** (**CLIP**) modifica la registrazione della clip in uso. La
registrazione suona sempre dall'inizio della sua clip; **START** e **END**
stabiliscono quale parte della registrazione suona. Gira la manopola per passi
fini.

![CLIP](../../images/screens/stageaudioclip.png)

| Pagina | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (da −60 a +12 dB) |
| **FADES** (di nuovo **B1**) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** una terza volta) | **WARP**: Off, Stretch o Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** apre **FX**, come sulle altre tracce: **−** / **+** scorrono gli
effetti, la pressione della manopola ne modifica uno, **MUTE** lo spegne o lo
accende e **ERASE** lo toglie (vedi
[Tracce strumento e MIDI](instrument-and-midi-tracks.md)). Il livello, la
panoramica e le mandate della traccia sono nel
[mixer](mixer-and-effects.md#il-mixer).

## Clip e Song

Una registrazione appartiene alla sua clip. Copia la clip, o l'intera traccia,
e la registrazione viene con lei. Nella Song, metti la clip sulla corsia della
traccia come qualsiasi altra clip: ogni clip mostra l'onda della
registrazione, e la suona ogni volta che la clip parte.

![Registrazioni nella Song](../../images/screens/songaudio.png)

## Warp

Una registrazione suona alla velocità a cui è stata registrata. Perché segua
il tempo, attiva **WARP** (**B1** tre volte, **K1**), come con Warp
sull'MPC:

- **Stretch** la suona più veloce o più lenta e mantiene la sua intonazione.
  **SEMI** e **FINE** spostano la sua intonazione senza cambiarne la
  lunghezza.
- **Repitch** la suona più veloce o più lenta, e la sua intonazione si sposta
  con lei.

**BPM** è il tempo a cui è stata registrata la registrazione. Perfect'OS lo
imposta quando registri; cambialo se la registrazione era suonata a un altro
tempo.

![WARP](../../images/screens/stageaudiowarp.png)

## File

Ogni registrazione è un file WAV a 24 bit alla frequenza di campionamento a
cui gira Perfect'OS, chiamato `Take 001.wav`, `Take 002.wav` e così via, in
`<project> Audio` accanto al progetto. Un file `.peaks` accanto a ogni
registrazione contiene la sua panoramica per lo schermo. **Save As** copia la
cartella insieme al progetto.

Quando un progetto si apre, i file di registrazione che nessuna clip suona più
(registrazioni che hai annullato o sovrascritto) vengono cancellati.

Quando [esporti in MPC 3](song.md#esportare), ogni traccia audio diventa una
traccia Audio dell'MPC 3, e la registrazione di ogni clip una regione audio
nella sua scena.

Quando apri un progetto dell'MPC 3, ognuna delle sue tracce Audio diventa una
traccia audio: la regione all'inizio di ogni scena diventa la registrazione di
quella clip, con il suo livello, i fade, il warp e l'intonazione. Una clip
suona una sola registrazione dall'inizio, quindi le altre regioni vengono
lasciate fuori (la nota dopo l'apertura lo dice). Finché non salvi il
progetto, le sue registrazioni aspettano in una cartella nascosta accanto ai
progetti; il primo salvataggio le copia nella cartella Audio del progetto.

---

Previous: [Tracce strumento e MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Sequenza](sequencing.md)
