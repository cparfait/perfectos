# Song

Previous: [Sequenza](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)

Premi **SHIFT** + **Pad 12** per aprire **Song**. Premilo di nuovo in Song per
chiuderla. I tasti propri di Song restano le sue azioni: **B1** (**EXPORT**),
**B2** (**MUTE**) e **B3** (**PLACE**, oppure **DUPLICATE** su una clip). Ogni
traccia ha una corsia. Ogni corsia contiene copie delle clip di quella
traccia, messe sulla linea del tempo. In questa pagina una copia messa è una
clip, e la clip propria della traccia che essa suona (da A1 a H16, quelle in
Clips) è la sua clip sorgente. L'intestazione mostra la battuta e il tempo del
cursore, e il loop.

![Song](../../images/screens/song.png)

| Controllo | Azione |
| --- | --- |
| Manopola | Sposta il cursore di una battuta. |
| Pad | Scelgono una corsia. Una traccia vuota apre le sue [schede di nuova traccia](tracks.md#fare-una-nuova-traccia), poi torna a Song. |
| **K1** | Zoom (4–64 battute). |
| **K2** / **K3** | La clip sorgente e la lunghezza (1–128 battute) della prossima clip, o quelle della clip sotto il cursore. **K2** scorre le clip sorgente della traccia che contengono note e la prossima vuota (A1, A2 … H16). |
| **PAD BANK** | Mostra tutte le 16 tracce insieme, oppure di nuovo le corsie della traccia scelta. Con tutte le tracce mostrate, copia, piazzamento e cancellazione di un intervallo di loop valgono per ogni traccia. |
| **B3** | Mette al cursore una clip con la clip sorgente su **K2** e la lunghezza su **K3**. Il cursore va alla fine della clip, dove va la successiva. Su una clip: la duplica dopo se stessa, con il cursore sulla copia. |
| **B2** (**MUTE**) | Mette in mute o toglie il mute alla clip. La luce del tasto è accesa finché la clip è in mute. |
| **SHIFT** + **B2** (**MOTION**) | Apre la clip sorgente nella pagina Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Dà alla clip una sua copia della sua clip sorgente. |
| **SHIFT** + **B1** (**JAMS**) | Le jam che hai suonato fuori da Song, da mettere dopo la fine della song (vedi [Jam capture](#jam-capture)). |
| Manopola (premi) | Apre le note della clip: Roll, oppure Step Edit su un kit. Su un tempo vuoto, mette una clip, come fa **B3**. Con una parte in mano: la mette al cursore. |
| Manopola (tieni premuto) | Il Menu, con **COPY PART** (vedi [Sezioni](#sezioni)) e, su una clip, **MOVE CLIP** (vedi [Spostare una clip](#spostare-una-clip)). |
| **CHOP** | Divide la clip al cursore. |
| **ERASE** | Cancella la clip. Con un intervallo di loop: ne toglie le battute (vedi [Sezioni](#sezioni)). |
| **SHIFT** + **ERASE** | Copia la clip, messa dopo se stessa. Con un intervallo di loop: ne copia le battute. |
| **NOTE REPEAT** | Ripete la clip fino al marcatore successivo. |
| **LOOP** | Premilo alla prima battuta, sposta il cursore, premilo all'ultima battuta: quello è il loop. Su una clip, premilo due volte senza muovere il cursore per mettere in loop le battute della clip. Con un loop attivo, una pressione lo spegne. |
| **SHIFT** + manopola (premi) | Aggiunge un marcatore. Su un marcatore: gli dà un nome. |
| **−** / **+** | Saltano tra i marcatori (senza marcatori, tra i bordi delle clip). |
| **PLAY** | Suona la song dal cursore. |
| **SHIFT** + **PLAY** | Dopo che la song si è fermata: la continua dalla battuta in cui si è fermata. Dopo che la song è arrivata alla fine: la suona dalla battuta 1. |

Ogni modifica di una clip è un passo di annullamento. Mentre il loop suona,
ogni volta che ricomincia la clip di ogni traccia suona la sua clip sorgente
da dove si trova la song, così un loop dentro una clip più lunga resta a
tempo. Una clip che cambi mentre suona si sente dalla battuta successiva.

Una clip che finisce a metà della sua clip sorgente ferma i suoi suoni alla
fine: i campioni one-shot e le note tenute non continuano nella battuta
successiva. Una clip che finisce alla fine della sua clip sorgente li lascia
spegnere da sé. Una clip in mute dopo di lei li ferma.

**Corsia del tempo**: **SHIFT** + **K1** (**BAR TEMPO**) imposta il tempo dalla
battuta del cursore. Giralo sotto 30 (**Off**) per togliere quel punto.
**SHIFT** + **K2** (**SHAPE**) rende il cambio uno **Step** alla sua battuta o
una **Ramp** dal punto prima. Prima del primo punto suona il tempo del
progetto: premere una scena che ha un tempo suo lo cambia. Con dei punti, la
corsia si vede sopra le tracce con il tempo al cursore.

![La corsia del tempo](../../images/screens/songtempo.png)

## Spostare una clip

1. Metti il cursore sulla clip.
2. Tieni premuto la manopola per aprire il Menu e scegli **MOVE CLIP**. Il
   cursore va alla prima battuta della clip e l'intestazione mostra **MOVE** e
   le sue battute.
3. Gira la manopola sulla nuova prima battuta. **−** e **+** saltano tra i
   marcatori. La clip mostra dove atterrerebbe.
4. Premi la manopola oppure premi **B3** (**PLACE**).

![Una clip in mano in Song](../../images/screens/songmove.png)

Una clip si sposta sulla sua traccia e nient'altro si sposta. Atterra solo su
battute libere: sopra un'altra clip ha un contorno rosso, e metterla dice
**Bars not free**. **B1** (**CANCEL**) o **ERASE** lascia la clip dov'era, e
così fa il pad di un'altra traccia. Lo spostamento è un solo passo di
annullamento.

## Inserire una scena

Metti nella song una scena intera, su ogni traccia insieme. Serve Settings >
**SEQ** > **Scenes** su **On**.

1. In [Scenes](sequencing.md#pagina-scenes), premi il pad della scena.
2. Tieni premuto la manopola per aprire il Menu e premi **INSERT INTO SONG**.
   Song si apre con il cursore alla fine della song. L'intestazione mostra
   cosa hai in mano: **VERSE · 4 BARS**.
3. Gira la manopola sulla battuta che vuoi, oppure premi **−** / **+** per
   saltare tra i marcatori. Per aggiungerla alla fine, lascia il cursore dov'è.
4. Premi la manopola, oppure premi **B3** (**PLACE**). Ciò che c'è al cursore e
   dopo si sposta in avanti per fare posto, su ogni traccia. Il cursore va
   alla fine della parte: premi di nuovo per metterla ancora una volta.
5. Premi **B1** (**CANCEL**) o **ERASE** per posarla. Anche uscire da Song lo
   fa.

![Una scena in mano in Song](../../images/screens/songinsert.png)

- La parte è lunga quanto la clip con note più lunga della scena, in battute
  intere. Le clip più corte si ripetono.
- Ogni traccia riceve una clip che suona la clip che la scena tiene per lei.
  Una traccia spenta, o su una clip vuota, non ne riceve. Una traccia in mute
  nella scena riceve una clip in mute.
- Le clip della scena sono le clip sorgente: modificane una e cambiano
  entrambe. **SHIFT** + **B3** (**OWN CLIP**) dà a una clip una sua copia
  della sua clip sorgente.
- Il nome della scena, oppure **SCENE** e il suo numero, diventa un
  marcatore. Messa due volte di fila, riceve un solo marcatore.
- Il tempo proprio della scena va nella corsia del tempo. Ciò che viene dopo
  mantiene il tempo che aveva.
- Una scena senza un tempo suona al tempo della song. Messa dove la song non
  ha ancora un punto di tempo, mantiene il tempo che senti quando premi il suo
  pad, se un'altra scena ha un tempo suo.
- L'intervallo di loop si sposta in avanti con le battute su cui si trova.
- Ogni piazzamento è un passo di annullamento. Senza più spazio (256 clip o
  999 battute) non cambia niente e lo schermo dice **Song full**.

## Sezioni

**COPY PART** copia la parte al cursore, dal suo marcatore al successivo (o
alla fine della song), su ogni traccia:

1. Metti il cursore nella parte.
2. Tieni premuto la manopola per aprire il Menu e premi **COPY PART**.
   L'intestazione mostra il nome e le battute della parte.
3. Sposta il cursore e premi la manopola, oppure premi **B3** (**PLACE**), come
   per una scena.

I marcatori e i cambi di tempo della parte vengono con lei. In una song senza
marcatori, l'intera song è una sola parte.

L'intervallo di loop segna qualsiasi altra sezione da copiare o togliere.

1. Sposta il cursore sulla prima battuta della sezione e premi **LOOP**.
   Sposta il cursore sull'ultima battuta e premi di nuovo **LOOP**.
   L'intestazione mostra **LOOP** con le battute.
2. Premi **PAD BANK** per lavorare su tutte le tracce (l'intestazione mostra
   **ALL**), oppure lascialo per lavorare sulla traccia scelta.
3. Premi **SHIFT** + **ERASE** per copiare la sezione. L'intestazione mostra
   **COPY** e le sue battute.
4. Sposta il cursore e premi la manopola, oppure premi **B3** (**PLACE**). Ciò
   che c'è al cursore e dopo si sposta in avanti per fare posto. Premi di
   nuovo per mettere un'altra copia dopo di essa, per esempio per allungare
   una parte. Premi **B1** (**CANCEL**) o **ERASE** per fermarti.

Per togliere una sezione, imposta l'intervallo di loop e premi **ERASE**. Ciò
che viene dopo si sposta indietro per chiudere il buco. Con tutte le tracce
mostrate, si spostano anche i marcatori e i punti di tempo, e una copia porta
i suoi. Ogni piazzamento e ogni cancellazione è un passo di annullamento.

Suonando da una battuta dopo l'intervallo di loop, la song suona fino alla
fine e si ferma.

## Registrare nella song

Con **SEQ RECORD** attivo mentre la song suona, ogni clip che lanci viene
messa nella song.

1. Premi **PLAY** in Song. La song suona dal cursore.
2. Premi **SEQ RECORD**.
3. Lancia clip o scene: in Clips, in Scenes, o con **SEQ** tenuto premuto.
   Ogni lancio mette una clip sulla corsia di quella traccia dove parte: alla
   battuta successiva, oppure, con Settings > **SEQ** > **Launch** su **Clip
   end**, quando finisce la clip in corso sulla traccia (per una scena, la
   clip più lunga in corso). Fino ad allora continua la clip in corso. La clip
   messa cresce una battuta alla volta mentre la sua clip sorgente suona.
   Dopo 128 battute una nuova clip continua.
4. Premi di nuovo **SEQ RECORD**, oppure **STOP**. Ogni clip finisce con la
   battuta che stava suonando.

Anche i colpi di Pad FX che suoni mentre registri vengono scritti nella song.
Finiscono dove finisce la song.

### Tracce audio

Sulla corsia di una traccia audio, **SEQ RECORD** registra l'ingresso della
traccia sulla corsia. L'ingresso è quello impostato in **INPUT** di Stage
(**B2**).

1. Premi il pad della traccia per scegliere la sua corsia. Sposta il cursore
   sulla battuta da cui partire.
2. Premi **SEQ RECORD**, poi **PLAY**. Dopo il conteggio iniziale la
   registrazione parte al cursore, in una nuova clip la cui sorgente è la
   prima clip vuota della traccia. La clip ha una cornice rossa e cresce una
   battuta alla volta.
3. Premi di nuovo **SEQ RECORD**, oppure **STOP**. La clip finisce con la
   battuta che stava suonando. La sua clip sorgente è lunga uguale.

- Premi **SEQ RECORD** mentre la song suona: la registrazione parte alla
  battuta successiva.
- Le clip sotto la registrazione le cedono il posto.
- Con un loop attivo, la registrazione si ferma quando il loop ricomincia. Una
  registrazione è lunga al massimo 128 battute.
- **SHIFT** + **−** (Annulla) toglie insieme la clip e la sua registrazione.

## Jam capture

Perfect'OS tiene ogni jam. Da **PLAY** a **STOP** fuori da Song, annota per
ogni battuta la clip che suona ogni traccia, le tracce in mute, il tempo e le
scene che lanci. Non devi armare niente. Ogni corsa da **PLAY** a **STOP** è
una jam a sé. Song mostra quante ce ne sono in basso a destra (**3 JAMS**),
con un punto rosso mentre una viene scritta.

1. Suona le tue clip: lancia clip e scene, metti in mute e togli il mute alle
   tracce, cambia il tempo.
2. Premi **STOP**.
3. Apri Song (**SHIFT** + **Pad 12**) e premi **SHIFT** + **B1** (**JAMS**).
4. Gira la manopola per scegliere una jam, e premi **B3** (**TAKE**).

**JAMS** mostra la jam scelta in grande: le scene che hai lanciato, le battute
e le clip di ogni traccia. Sotto, ogni jam ha una riga con una piccola
immagine e la sua lunghezza, la più recente per prima.

| Controllo | Azione |
| --- | --- |
| Manopola, **−** / **+** | Scelgono una jam. |
| **K1** (**FROM**) / **K2** (**TO**) | La prima e l'ultima battuta da prendere. Il resto è attenuato. |
| **B2** (**PLAY**), **PLAY** | Suona la jam da **FROM** a **TO**, come la suonerà Song. Premilo di nuovo, oppure **STOP**, per fermare. |
| **B3** (**TAKE**), manopola (premi) | Mette le battute dopo la fine della song. |
| **ERASE** | Cancella la jam. |
| **B1** (**BACK**) | Torna a Song. |

**TAKE** mette le battute dopo la fine della song, oppure alla battuta 1
quando la song è vuota, e torna a Song:

- Ogni serie della stessa clip sorgente su una traccia diventa una clip. Una
  traccia che non ha suonato niente, o una clip sorgente vuota, non riceve
  nessuna clip lì.
- Le battute in cui una traccia era in mute (o un'altra traccia era in solo)
  diventano clip in mute. **B2** (**MUTE**) ne riporta indietro una.
- Ogni scena lanciata riceve un marcatore con il suo nome, oppure **SCENE** e
  il suo numero.
- I cambi di tempo diventano step nella corsia del tempo.

**TAKE** e **ERASE** sono un passo di annullamento ciascuno. Una jam resta
nell'elenco dopo che l'hai presa. Perfect'OS tiene le 8 jam più recenti e le
salva con il progetto. Una corsa più corta di 2 battute non viene tenuta. Una
jam riempie Song fino a 999 battute e 256 clip; il messaggio dice quando
qualcosa è stato lasciato fuori.

## Esportare

Premi **B1** (**EXPORT**):

- **B2** esporta. Prima gira la manopola per scegliere cosa: un **MIXDOWN**
  (WAV a 32 bit float, 24 bit o 16 bit), **STEMS** (un WAV per traccia e bus,
  uno per ogni submix in cui suonano le tracce, ogni pad del kit che la song
  suona, e il mix), un **MIDI FILE**, un progetto **MPC 3** o un **LIVE SET**
  di Ableton. Il tasto mostra la scelta. Poi dai un nome all'esportazione
  (vedi [Dare i nomi](projects-and-files.md#dare-i-nomi)). Un **MIDI FILE**, un
  progetto **MPC 3** e un **LIVE SET** funzionano anche con una song vuota:
  prendono le clip.
- **B3** (**CLIP**) scrive la song in una nuova clip su ogni traccia, da capo
  a fine.
- **B1** (**CANCEL**) torna alla song.

![Export](../../images/screens/songexport.png)

Le esportazioni vanno in `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` e
`PerfectOS/MIDI` sulla scheda. Un file `.mid` nel browser carica le sue note
nella clip della traccia scelta.

### Stems dei pad del kit

**STEMS** scrive anche ogni pad del kit che la song suona come un WAV a sé, in
una cartella per ogni kit accanto al WAV del kit stesso:
`03 Drums pads/A01 Kick.wav` è il pad A01 della traccia 3, col nome del suo
campione.

- Il WAV di un pad è il pad dopo i suoi effetti, volume e panoramica, al
  livello, alla panoramica e al mute della traccia del kit, perché le sue
  mandate dei pad sono tolte. Gli effetti della traccia del kit, il filtro e
  la striscia del mixer non ci sono: senza nessuno sul kit, i suoi pad
  sommati danno il WAV del kit.
- Il WAV del kit contiene tutti i suoi pad, come prima. Usa l'uno o l'altro,
  non entrambi.
- Con un plug-in attivo nei [MIDI FX](instrument-and-midi-tracks.md#midi-fx-sui-kit)
  del kit, anche i pad che suona solo il plug-in ricevono un WAV. Perfect'OS
  allora guarda ogni pad da A01 a F12 che ha un suono, quindi gli stems
  possono richiedere più tempo per essere scritti.
- Un pad che resta muto nella song non riceve un WAV. I pad di un kit
  congelato non vengono separati.
- Quando ci sono più stems di quanti una riproduzione della song ne possa
  scrivere sulla scheda, **STEMS** suona di nuovo la song per i pad che
  restano. La pillola del lavoro nell'intestazione dice quale passaggio sta
  girando (**STEMS 2/3**). Ogni riproduzione ha gli stessi colpi.

### Progetto MPC 3

**MPC 3** scrive `PerfectOS/MPC 3/<name>.xpj` e la sua cartella
`<name>_[ProjectData]` con i campioni. Lo aprono MPC One, Live, Key, X e il
software MPC 3.

- Ogni traccia kit diventa una traccia drum. I suoi pad mantengono campioni,
  layer, trim, loop, intonazione, livello, panoramica, gruppo mute,
  inviluppo, filtro e warp.
- Un pad che suona uno strumento (SFZ, programma keygroup MPC, EXS,
  DecentSampler), e un pad con un campione che le sue clip suonano ad altre
  altezze, diventa una traccia keygroup a sé. Le sue note vanno con lei.
- Una traccia keygroup diventa una traccia keygroup MPC.
- Una traccia audio diventa una traccia audio MPC. La registrazione di ogni
  clip diventa una regione audio in ogni sequenza che la suona.
- Una traccia plug-in diventa una traccia audio delle sue stampe.
  L'esportazione stampa prima ogni clip con note, saltando le stampe già
  aggiornate. Il progetto ha bisogno di un file per le sue stampe: salvalo
  prima.
- Ogni scena diventa una sequenza MPC. Ogni traccia suona la clip che la
  scena tiene per lei, niente dove tiene la traccia spenta, e la clip 3
  nella sequenza 3 dove non tiene niente. La song diventa una sola sequenza,
  **Song**, nel primo numero libero, e MPC 3 si apre su di essa.
- Una traccia MIDI diventa una traccia MIDI MPC sul suo canale, con il suo
  banco e programma. Scegli la sua porta di uscita sull'MPC.
- Una traccia inviata a un submix suona nello stesso submix in MPC 3. Ogni
  submix in cui suona una traccia mantiene il suo livello, la panoramica, il
  mute e il solo.
- Effetti, mandate, le strisce del mixer (trim, EQ, compressore, ampiezza), il
  nome di un submix, i bus in mute, i cambi di tempo della song e i campioni
  che non sono file WAV vengono lasciati fuori. Il messaggio dopo
  l'esportazione dice cosa è stato lasciato fuori (**MIXER LEFT OUT** per il
  mixer).

### Live Set di Ableton

**LIVE SET** scrive `PerfectOS/Ableton/<name> Project/` con dentro
`<name>.als` e una copia di ogni campione in `Samples/Imported/`. Copia l'intera
cartella su un computer e apri il file `.als` in Ableton Live 12.1 o successivo.

- Ogni scena diventa una scena in Session View, con il suo nome e il suo
  tempo. La clip di una traccia in essa è la clip che la scena tiene per lei,
  nessuna dove tiene la traccia spenta, e la clip 3 nella scena 3 dove non
  tiene niente.
- La song è disposta in Arrangement View. I suoi marcatori diventano
  locatori, il suo loop diventa il loop di Live e i suoi cambi di tempo
  diventano automazione del tempo.
- Le note suonano come in Perfect'OS: swing, ratchet, la velocità della clip e
  la lunghezza propria di ogni corsia vengono scritti.
- Ogni traccia kit diventa un Drum Rack con un Simpler su ogni pad. I pad
  mantengono campione, trim, livello, panoramica, intonazione, inviluppo, one
  shot o gate, loop, reverse, warp e layer di velocity. Un gruppo mute
  diventa un gruppo choke.
- Un pad che le sue clip suonano ad altre altezze diventa una traccia a sé con
  un Simpler. Una traccia keygroup diventa un Simpler, oppure un Sampler per
  uno strumento con più zone (Sampler richiede Live Standard o Suite).
- Una traccia plug-in diventa una traccia MIDI delle sue note senza strumento,
  più una traccia audio delle sue stampe accanto. L'esportazione stampa prima
  ogni clip con note, come per MPC 3: salva prima il progetto.
- Una traccia MIDI diventa una traccia MIDI. Ogni clip invia il suo
  programma.
- Le registrazioni di una traccia audio diventano clip audio.
- Ogni traccia mantiene livello, panoramica, mute, solo e mandate. I bus a cui
  le tracce inviano diventano tracce return.
- Effetti, Motion, filtri dei pad, mandate dei pad, le strisce del mixer, i
  submix e i bus in mute vengono lasciati fuori: una traccia inviata a un
  submix suona sul master. Il messaggio dopo l'esportazione dice **MIXER LEFT
  OUT** quando il mixer ne aveva qualcuno.

---

Previous: [Sequenza](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)
