# Progetti e file

Previous: [MIDI e sincronizzazione](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)

## La pagina Project

Premi **SHIFT** + **Pad 16**. Funziona su ogni pagina, anche nel browser dei
campioni (dove **SHIFT** + pad 1–15 carica un file sul pad vuoto successivo) e
sui tipi di una traccia vuota.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): salva subito il progetto nel suo file. Un progetto che
  non ha ancora un file dice **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**) lo
  salva con un nuovo nome; il vecchio file resta com'era. **K3** (**FOLDER**)
  decide la cartella in cui va (vedi [Scegliere la cartella](#scegliere-la-cartella)).
- **B2** (**OPEN**): la lista dei progetti.
- **B3** (**NEW**): inizia un nuovo progetto (chiede prima). La domanda dice se
  il progetto aperto viene prima salvato o se le sue modifiche vanno perse.
  **B3** (**NEW**) lo inizia senza tracce e apre i tipi di traccia sulla
  traccia 1. **B2** (**KIT**) lo inizia con uno dei kit di fabbrica dell'MPC
  sulla traccia 1, così i pad suonano subito. **B1** annulla.

Oppure gira la manopola per sceglierne uno e premila.

### Scegliere la cartella

Quando dai un nome a un progetto per salvarlo, **K3** (**FOLDER**) decide dove
va: **Projects** (la cima di `PerfectOS/Projects`), qualsiasi cartella al suo
interno, o **New folder**. Parte dalla cartella che la lista dei progetti
mostra. Prima che tu apra la lista, parte dalla cartella propria del progetto
aperto.

![SAVE AS con la cartella su K3](../../images/screens/saveas.png)

Con **New folder**, **B3** (**SAVE**) chiede poi il nome della cartella, e
salva il progetto al suo interno. **B1** (**CANCEL**) lì non salva niente.

### Un nome già usato

Quando un progetto in quella cartella ha già quel nome, Perfect'OS chiede:

![SAVE AS chiede prima di sostituire un progetto](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): torna al nome, per cambiarlo. Non viene salvato niente.
- **B2** (**KEEP BOTH**): salva con un numero dopo il nome (**Song 2**).
- **B3** (**REPLACE**): salva sopra l'altro progetto. Anche i suoi campioni e
  loop propri se ne vanno, e l'annullamento non li riporta. Per il nome
  proprio del progetto aperto il tasto dice **SAVE**.

### Salvare

Perfect'OS salva il progetto in background, come fa l'app originale. Tre
secondi dopo l'ultima volta che hai usato un comando scrive il progetto nel
suo file, finché niente suona, registra o stampa. Un progetto nuovo riceve
subito un file proprio: **Project 1**, **Project 2** e così via.

- La pagina Project mostra **SAVED**, o **UNSAVED** fino al salvataggio
  successivo.
- Mentre il sequencer suona, non viene salvato niente. Fermati, e il
  salvataggio segue.
- Un progetto MPC che apri non viene salvato in background. Premi **B1**
  (**SAVE AS**) per dargli un file proprio.
- **B1** (**SAVE**) salva subito, senza aspettare il salvataggio in
  background.
- Con MENU aperto (**GO**), il riquadro **PROJECT** ha un bordo e un punto
  color ambra finché il progetto ha modifiche non salvate.
- La schermata Exit salva prima di spegnere o uscire.
- **NEW** e **LOAD** di un altro progetto salvano prima il progetto aperto
  (**SAVES FIRST**). Un progetto non ancora salvato dice **CHANGES LOST**, e
  **LOAD** chiede prima.
- Annulla e ripeti non sono salvati con il progetto.
- Per conservare uno stato precedente, premi **SHIFT** + **B1** (**SAVE AS**)
  prima di andare avanti.

Se la scheda non può ricevere il salvataggio (è piena, bloccata o tolta), non si
perde niente:

- Il progetto resta aperto con le sue modifiche e l'intestazione resta su
  **UNSAVED**. Un progetto senza modifiche resta salvato com'era. Un avviso dice
  perché, per esempio **Unsaved · card full**, e la pagina Project lo dice per
  intero.
- Il salvataggio in background riprova ogni dieci secondi.
- **NEW**, **LOAD** e la schermata Exit vanno avanti solo quando il progetto è
  salvato. Si aspetta anche un **SAVE** ancora in corso, persino con Autosave
  spento, prima di chiedere qualcosa. Se la scheda rifiuta, **NEW** e **LOAD**
  chiedono: **B3** va via senza le modifiche, **B1** resta. Nella schermata Exit,
  **POWER OFF** e **MPC APP** dicono allora **DISCARDS**: premi di nuovo uno dei
  due per uscire senza salvare.
- Fai spazio sulla scheda, poi premi **B1** (**SAVE**).

Per salvare solo quando scegli tu, spegni **Autosave**: sulla pagina Project,
premi **SHIFT** + **B2** (**AUTOSAVE**). Con **SHIFT** tenuto premuto, la luce
del tasto è accesa mentre Autosave è acceso. L'impostazione è la stessa per
ogni progetto. Un progetto si apre sulla traccia e sulla scena che erano
selezionate quando è stato salvato l'ultima volta. Si apre anche nel modo in cui
l'hai salvato: **SAMPLE**, o **SEQ** (su Scenes, o su Clips con **Scenes**
spento). Selezionare un'altra traccia o un altro modo non è una modifica che
Autosave salva.

Con Autosave spento:

- **B1** (**SAVE**) è l'unico modo in cui il progetto arriva al suo file.
- Per tornare a quello che è stato salvato per ultimo, apri la lista, premi il
  progetto aperto e scegli **REVERT** (**TO SAVED**). Chiede prima: **B3**
  (**REVERT**) torna indietro, **B1** annulla.
- **NEW**, **LOAD** di un altro progetto e la schermata Exit non salvano.
  Finché il progetto ha modifiche dicono **DISCARDS** (**LOAD**: **CHANGES
  LOST**), e **LOAD** chiede prima.

L'intestazione mostra **UNSAVED** in ambra finché il progetto ha modifiche.

Il chop di un campione è salvato nel file WAV del campione, come l'MPC salva
le fette: le fette, il tipo di chop e i tagli fatti a mano. Il chop torna con
il campione in qualsiasi progetto.

![La lista dei progetti](../../images/screens/projectlist.png)

Nella lista:

- Gira la manopola per spostarti. **K1** salta, **K2** ordina.
- Premi la manopola o premi **B3** per aprire una cartella. **B1** torna
  indietro. In cima a `PerfectOS/Projects`, **B1** sale alle cartelle proprie
  della scheda, così si può caricare un progetto o un kit ovunque sulla
  scheda. In cima alla scheda, **B1** chiude la lista.
- **B2** passa tra la scheda e l'unità interna dell'MPC (**INTERNAL**). L'unità
  interna contiene i progetti dell'app originale, il suo **Autosave**, e le
  **Demos** e i **Kits** di fabbrica. È in sola lettura: i suoi progetti hanno
  Load e Load kit.
- La lista si apre sul progetto aperto la prima volta e dopo che carichi un
  progetto, altrimenti dove l'hai lasciata. Un progetto non ancora salvato
  sulla scheda la apre in cima alla scheda. Ogni unità conserva la sua
  cartella e la sua riga.
- **SHIFT** + **B2** (**FIND**) trova un progetto per nome (vedi
  [Trovare un progetto](#trovare-un-progetto)).
- Premi la manopola o premi **B3** su un progetto per aprire la sua scheda. I
  suoi compiti sono riquadri. Il progetto aperto ha Save, Save as new, Rename,
  Duplicate, Move to folder, New folder here, Open at start (una luce dopo la
  parola è accesa quando si apre all'avvio) e Delete. Un altro progetto ha
  prima Load e **Load kit** (senza clip), che carica il suo primo kit sulla
  traccia selezionata, con i
  [send effect](kits-and-sampling.md#i-send-effect-di-un-kit) che usano i suoi pad.
- Save (o Load) è scelto quando la scheda si apre. Gira la manopola per sceglierne
  un altro riquadro e premila. **B1** chiude la scheda. Delete chiede prima:
  **B3** (**DELETE**) cancella il file, **B1** annulla. L'annullamento non lo
  riporta.
- **ERASE** su un progetto chiede di cancellarlo, come fa Delete. **SHIFT** +
  **ERASE** lo duplica. In **STARRED** o **RECENT**, **ERASE** toglie il
  progetto dalla lista e conserva il suo file.

![La scheda di un progetto](../../images/screens/filesheetscroll.png)

![Delete chiede prima](../../images/screens/askdelete.png)

Mentre un progetto si carica, una scheda Loading mostra il suo avanzamento.
L'audio sfuma in uscita e poi in entrata.

### Progetti con stella e recenti

Le prime due righe di `PerfectOS/Projects`, e della cartella in cima alla
scheda, dopo **SD card access**, sono **STARRED** e **RECENT**. Ognuna mostra
quanti progetti contiene. Premere ne apre una come una cartella; **B1**
torna indietro.

![STARRED e RECENT in cima alla lista](../../images/screens/projectlisttop.png)

- **STARRED**: i progetti a cui hai messo la stella. **SHIFT** + **B3**
  (**STAR**) mette la stella al progetto sotto il cursore, o gliela toglie. La
  luce del tasto è accesa su un progetto con la stella, e un progetto con la
  stella mostra una stella in ogni cartella.
- **RECENT**: gli ultimi 16 progetti che hai aperto o salvato, dal più nuovo.

Un progetto in un'altra cartella mostra il nome di quella cartella. Un
progetto che rinomini o sposti resta nelle liste. Perfect'OS le conserva in
`PerfectOS/StarredProjects.txt` e `PerfectOS/RecentProjects.txt`.

### Trovare un progetto

1. Nella lista, premi **SHIFT** + **B2** (**FIND**).
2. Tocca un tasto per ogni lettera di una parte del nome, come sulla scheda
   Name: **3** **7** trova Drive home e Night Drive. Le lettere trovate sono
   sottolineate nella lista, e la lista si accorcia mentre scrivi. I tasti
   trovano l'inizio di una parola. Se nessuna parola inizia con loro, tre
   tasti o più trovano una parte dentro una parola. I nomi che iniziano con le
   lettere vengono per primi. Senza scrivere niente, il progetto più nuovo è il
   primo.
3. Gira la manopola, o premi il pad 1 o 3, per sceglierne uno. **FOLDER**
   mostra dove si trova. **−** e **+** si spostano di cinque alla volta.
4. Premi la manopola o premi **B3** (**OPEN**). La scheda del progetto si apre
   con Load per primo: premi di nuovo per caricarlo.

![FIND con DR scritto](../../images/screens/projectfind.png)

Sulla scheda, FIND cerca in `PerfectOS/Projects` e in `MPC-Sample/Projects`
dell'app originale, anche nelle loro cartelle. Sull'unità interna cerca lì.
**ERASE** cancella una lettera, **SHIFT** + **ERASE** tutte, e **B1**
(**CANCEL**) torna alla lista.

### Cancellare un progetto

1. Apri la lista dei progetti: **SHIFT** + **Pad 16**, poi **B2** (**OPEN**).
2. Gira la manopola sul progetto.
3. Premi **ERASE**: la sua scheda si apre su Delete.
4. Premi di nuovo **ERASE** per cancellarlo.

Cancellare è definitivo: l'annullamento non riporta un progetto. Dal
computer, lo fa anche la pagina web: la scheda **Files**, la cartella
`PerfectOS/Projects`, poi cancella il file `.mldp` del progetto.

## Dare i nomi

La scheda Name si apre quando salvi o rinomini un progetto, un campione, un
suono, un banco, un marker, una scena o una traccia.

![La scheda Name](../../images/screens/nameproject.png)

- I pad sono il tastierino di un telefono: **1** **2** **3** sui pad 13–15,
  **4** **5** **6** sui pad 9–11, **7** **8** **9** sui pad 5–7 e **0** sul
  pad 2. Tocca ogni tasto una volta per ogni lettera: **3** **7** **8** **6**
  scrive Drum. Non aspetti tra un tocco e l'altro.
- La parola che scrivi è sottolineata. `1/4` a destra del nome vuol dire la
  prima di quattro scelte: le parole che fanno gli stessi tasti, poi le altre
  lettere dell'ultimo tasto. Il pad 3 (**›**) mostra la successiva, il pad 1
  (**‹**) la precedente.
- Se nessuna parola va bene, è sottolineata solo l'ultima lettera. Il pad 3
  cambia quella lettera con la successiva sul suo tasto, con la cifra per
  ultima. Così si può scrivere qualsiasi nome.
- **0** scrive uno spazio e chiude la parola. **1** ha i segni `-` `_` `.` `&`
  `'` `(` `)`: toccalo, poi il pad 3 per il segno successivo.
- Tieni premuto un tasto per la sua cifra. Il pad 12 (**123**) passa alle
  cifre, una per ogni tocco. Premilo di nuovo (**ABC**) per le lettere.
- Il pad 8 (**T9**) spegne e accende T9. È luminoso finché T9 è acceso. Con T9
  spento, tocca di nuovo un tasto per cambiare la sua lettera: **2** è A, **2**
  **2** è B, **2** **2** **2** è C, poi 2. Per due lettere sullo stesso tasto,
  aspetta un momento o premi il pad 3 tra l'una e l'altra. In altri momenti i pad
  1 e 3 spostano il cursore. Le lettere scritte così non vengono mai cambiate in
  una parola. FIND non ha il pad **T9**.
- Il pad 16 cancella una lettera. Tienilo premuto per cancellarne di più, poi
  parole intere. Cancella fino a una parola per cambiarla con i pad 1 e 3.
- Finché una parola è sottolineata, **K1** (**WORD**) sceglie tra le stesse
  parole, poi tra parole più lunghe che iniziano con essa. In altri momenti
  **K1** (**SUGGEST**) sceglie un nome pronto, come lo stesso nome con il
  numero successivo.
- Perfect'OS conserva le parole dei nomi che salvi e le mostra per prime la
  volta successiva. Trova anche le parole nei nomi del tuo progetto, delle
  tracce, delle scene, dei marker e dei suoni.
- Gira la manopola per spostare il cursore.
- **K2**, o **SHIFT** + manopola, cambia il carattere sotto il cursore.
- **ERASE** cancella. **SHIFT** + **ERASE** svuota il nome.
- **B2** cambia le maiuscole: **Abc** (una maiuscola all'inizio di ogni
  parola), **ABC** o **abc**. La parola sottolineata cambia con esse.
- **B3** (**SAVE**) o la pressione della manopola salva. **B1** annulla.

## Progetti MPC Sample

Perfect'OS apre i progetti MPC Sample originali (`.xpj`), ovunque siano sulla
scheda. Quando la scheda ha la cartella `MPC-Sample/Projects` dell'app
originale, la lista dei progetti la mostra come la cartella **MPC Sample**.
Premi **B2** (**INTERNAL**) per i progetti sull'unità interna dell'MPC, con le
demo e i kit di fabbrica.

La loro scheda ha Load e Load kit. Load apre una copia. Il progetto originale
non cambia. **SAVE AS** sulla pagina Project crea un progetto Perfect'OS
(`.mldp`) con copie proprie dei campioni (vedi [I campioni di un
progetto](#i-campioni-di-un-progetto)).

- Ogni traccia Drum diventa una traccia kit. Ogni sequenza diventa la clip con
  quel numero, con il suo tempo. Il nome di una sequenza diventa il nome della
  scena su **Scenes** (un nome predefinito, come *Sequence 01*, resta vuoto).
- Ogni clip conserva il tempo in chiave della sua sequenza. Quando le sequenze
  ne hanno di diversi, **BPM per clip** è acceso, e con un solo tempo globale
  ogni clip ha quel tempo.
- Il brano diventa **Song** (vedi [Song](song.md)):
  - Ogni passaggio diventa una clip su ogni traccia che ha note nella sua
    sequenza. Una traccia senza note in quella sequenza non ha nessuna clip
    lì.
  - Una clip è lunga quanto la sequenza per le sue ripetizioni. I passaggi si
    susseguono dalla battuta 1.
  - Ogni passaggio ha un marker con il nome della sua sequenza, o **SCENE** e
    il suo numero.
  - Quando le sequenze hanno tempi propri, la corsia del tempo cambia il tempo
    dove il tempo di un passaggio è diverso da quello del passaggio prima. Con
    un solo tempo globale, o **Ignore Tempo** acceso, il brano non ha la
    corsia del tempo.
  - Perfect'OS ha un solo brano. Quando il progetto ha più di un brano con
    passaggi, si apre il primo. Il messaggio dopo il caricamento dice quando
    qualcosa è stato lasciato fuori.
- I progetti MPC 3 si aprono allo stesso modo. Le loro tracce Keygroup
  diventano tracce keygroup, e le loro tracce Audio diventano tracce audio
  (vedi [Tracce audio](audio-tracks.md)).
- Portati con sé: regioni dei pad, intonazione, volume, panoramica, tipo di
  riproduzione, mono, mute group, inviluppo, loop, Warp, filtro, e pad con
  più layer.
- Non portati con sé: Pad FX, effetti insert e send.

## I campioni di un progetto

Ogni salvataggio copia i campioni che il progetto suona in una cartella
accanto, `<name> Samples`, come fa l'app originale. Il progetto suona poi
quelle copie. Spostare, rinominare o cancellare i pacchetti di campioni sulla
scheda non cambia il progetto.

- Un campione con il nome di un altro già nella cartella è copiato come
  `<name> 2`.
- Un file già copiato è copiato di nuovo solo quando il file da cui viene è
  cambiato da allora.
- Un campione che nessun pad usa più viene tolto dalla cartella al
  salvataggio successivo. Dopo **Trim Sample**, la cartella ha solo il file
  tagliato. Quando quello più lungo era già nella cartella, ci resta fino al
  primo salvataggio dopo che riapri il progetto, così **UNDO** lo può
  riportare.
- Gli strumenti (`.sfz`, `.xpm`, `.sf2` e gli altri) non sono copiati.
  Nominano altri file propri, quindi il progetto li suona da dove sono.
- Un campione che si sta ancora scrivendo (una registrazione o un resample)
  viene copiato al salvataggio successivo.
- Quando un campione non si può copiare (la scheda è piena), il messaggio dice
  quanti. Il progetto viene allora salvato nominando i campioni dove sono.

La cartella segue il progetto: **Rename**, **Move** e **Duplicate** la portano
con sé, e cancellare il progetto la cancella. Una cartella con quel nome fatta
su un computer non viene mai svuotata né cancellata.

### Campioni spostati prima

Un progetto salvato prima che conservasse le copie nomina i suoi campioni dove
erano. Quando un progetto così si apre e un campione non c'è, Perfect'OS cerca
sulla scheda un file con lo stesso nome:

- La ricerca gira mentre lavori. Il messaggio dice quanti campioni sono stati
  trovati e quanti no.
- Tra più file con quel nome, vince quello in una cartella con lo stesso nome
  di prima (`Packs/Drums/Kick.wav` spostato in `User/Drums/Kick.wav`).
- Ogni file trovato suona subito sul suo pad. Il salvataggio successivo lo
  copia nella cartella del progetto.
- Un campione non trovato resta muto. Rimettilo sul suo pad a mano.

## Una scheda nuova

Per passare a una scheda nuova, copia le cartelle dalla vecchia scheda alla
nuova con gli stessi nomi, per esempio `PerfectOS/Projects`,
`PerfectOS/Samples` e `PerfectOS/Plugins`. I progetti e i file dei banchi
trovano allora i loro campioni e plug-in nello stesso posto sulla scheda
nuova.

## SD card access

Collega l'MPC a un computer per copiare file da e verso la scheda, senza
toglierla.

1. Collega l'MPC al computer con un cavo USB-C.
2. Apri la lista dei progetti (**SHIFT** + **Pad 16**, **B2**) e premi la
   manopola su **SD card access** in cima.
3. La scheda appare sul computer come un'unità. Copia i tuoi file.
4. Espelli l'unità sul computer. L'MPC si riprende da solo la scheda
   (**Ejected on the computer**) e la rilegge.

Perfect'OS chiude prima i suoi file sulla scheda, quindi le tracce audio e le
tracce congelate sono mute finché la scheda non è tornata. Se qualcos'altro ha
ancora un file aperto dopo 5 secondi, la pagina dice **IN USE**. Premi **B1**
e riprova.

![SD card access](../../images/screens/cardaccess.png)

Anche scollegare il cavo USB-C restituisce la scheda all'MPC. Puoi comunque
premere **B1** (**EJECT**) per riprenderla subito.

Mentre la scheda è prestata al computer, la pagina web non la può raggiungere:
la sua scheda **Files** e i suoi caricamenti dicono che la scheda è prestata al
computer (SD card access) invece di "nessuna scheda SD".

## Condivisione dei file

Mentre Perfect'OS gira, un computer collegato con USB-C può anche aprire la
scheda come un'unità di rete. Perfect'OS continua a funzionare e tiene la
scheda.

1. Accendila in **SETTINGS** > **SYSTEM** > **FILE SHARING**. È spenta quando
   Perfect'OS è nuovo.
2. Collega l'MPC al computer con un cavo USB-C.
3. Su un Mac, scegli **PERFECTOS** sotto **Network** nella barra laterale del
   Finder, oppure scegli **Go** > **Connect to Server** e inserisci
   **smb://perfectos.local**. Su Windows, apri `\\192.168.155.1` in File
   Explorer.
4. Collegati come **Guest**, o inserisci un nome qualsiasi con una password
   vuota.
5. Apri **SD Card**. Copia i tuoi file.
6. Espelli **SD Card** sul computer quando hai finito.

Chiunque usi il computer può leggere e cambiare ogni file sulla scheda finché la
condivisione dei file è accesa. Spegnila quando hai finito. Finché il computer ha **SD Card** aperta, SD
card access non parte; espelli prima sul computer. La condivisione dei file ha
bisogno del firmware MPC 1.3.0.12; sul firmware 1.4 non parte.

Mentre la scheda è montata sul computer, i pad suonano ancora la traccia
selezionata, e **PLAY**, **STOP** e **MAIN VOLUME** funzionano ancora. Gli
altri comandi aspettano. L'audio USB e il MIDI USB continuano a funzionare. Se
premi **B1** prima di espellere l'unità, la pagina mostra **STILL MOUNTED**.
Premi di nuovo **B1** e Perfect'OS chiede se espellere comunque.

## I file sulla scheda

| Cartella | Contenuto |
| --- | --- |
| `autorun/` | Perfect'OS stesso. Non cambiarlo. |
| `PerfectOS/Samples/` | I tuoi campioni. Perfect'OS qui scrive `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (programmi campionati in automatico) e `Stems/` (gli stem di un campione). |
| `PerfectOS/Projects/` | I progetti (`.mldp`), e le cartelle `Loops`, `Prints` e `Audio` di ogni progetto |
| `PerfectOS/Mixdowns/` | I mixdown dei brani |
| `PerfectOS/Stems/` | Gli stem di un brano |
| `PerfectOS/MIDI/` | I file MIDI esportati |
| `PerfectOS/MPC 3/` | I progetti MPC 3 esportati da Song |
| `PerfectOS/Ableton/` | I Live Set di Ableton esportati da Song, una cartella ciascuno |
| `PerfectOS/Progressions/` | Le progressioni di accordi che fai |
| `PerfectOS/Sounds/` | I suoni che salvi |
| `PerfectOS/Cache/` | I campioni di strumenti decodificati, e i campioni lunghi MP3, FLAC, Ogg e AIFF come WAV. Si può cancellare: Perfect'OS li rifà. |
| `PerfectOS/Plugins/` | Plug-in VST3, LV2, CLAP e VST2 |
| `PerfectOS/Plugin Data/` | Impostazioni e preset dei plug-in |
| `PerfectOS/iPhone/` | Quello che associa l'MPC a un iPhone per usare il suo internet. Cancellala per dimenticare tutti i telefoni. |
| `PerfectOS/Schwung/` | I moduli Schwung, i loro preset e quello che salvano (vedi [Dove i moduli tengono i loro file](plug-ins.md#dove-i-moduli-tengono-i-loro-file)) |
| `PerfectOS/Crashes/` | I rapporti di crash, un file per ogni crash (vedi [Risoluzione dei problemi](exit-and-troubleshooting.md#risoluzione-dei-problemi)) |
| `PerfectOS/SysEx/` | File `.syx` per le tracce MIDI |
| `PerfectOS/settings` | Le impostazioni di Perfect'OS |

Perfect'OS non crea altre cartelle in cima alla scheda. `Samples/` e `SysEx/`
lì, dove le tenevano le versioni più vecchie, sono ancora lette. Sposta quello
che c'è in `Samples/` dentro `PerfectOS/Samples`, e i progetti trovano i loro
campioni nel posto nuovo.

## La pagina web

Mentre Perfect'OS gira, collega l'MPC a un computer con USB-C e apri
**http://perfectos.local** (o **http://192.168.155.1**) in un browser. La sua
intestazione mostra **Perfect'OS** e la versione in esecuzione finché l'MPC
risponde. Mentre un Mac condivide internet con l'MPC, si apre solo
**http://perfectos.local** (vedi
[Condividere internet del computer](plug-ins.md#condividere-internet-del-computer)).

**Inizia**, in cima alla pagina iniziale, porta all'essenziale: tre schede
(Beat-Train, Brano → Kit, imparare) e il **progetto aperto sull'MPC**, con il
suo nome e se ha modifiche non salvate. **Nuovo progetto** ne apre uno nuovo
(con il kit di fabbrica sulla traccia 1), **Salva** salva quello aperto,
**Apri…** elenca i progetti della scheda. Prima di lasciare un progetto con
modifiche, la pagina chiede: **Prima salva**, **Continua senza salvare** o
**Annulla**. Il link **Foglio riassuntivo** apre il foglio stampabile.
Ha queste schede:

- **Dispositivo**: lo schermo dell'MPC, dal vivo (circa sei immagini al
  secondo), la versione in esecuzione, lo spazio libero della scheda e i
  plug-in in `PerfectOS/Plugins`. Trascina uno zip di versione di Perfect'OS su
  **Aggiornamento** e premi **Invia** (vedi
  [Aggiornare Perfect'OS](#aggiornare-perfectos)), oppure il `-mpc-sample.zip` di
  un plug-in su **Plug-ins** e premi **Installa** (vedi
  [Cosa funziona](plug-ins.md#cosa-funziona)).
- **File**: le cartelle sulla scheda. Ascolta i file audio nel browser, scarica
  file, carica file (con **Carica** o trascinandoli sulla lista), crea cartelle
  (**Cartella**) e cancella file o cartelle. Il browser chiede prima di
  cancellare. Un caricamento non sostituisce mai un file con lo stesso nome.
  La cartella `autorun` non è mostrata. Cartelle intere di kit, zip di kit ed
  espansioni MPC salgono in un colpo solo (vedi
  [Inviare un kit dalla pagina web](#inviare-un-kit-dalla-pagina-web)).
- **Get more**: la lista di plug-in di Ellic Studio e il catalogo di moduli di
  Schwung. Installali, aggiornali e rimuovili sulla scheda (vedi
  [Avere altri plug-in](plug-ins.md#avere-altri-plug-in) e
  [Moduli Schwung](plug-ins.md#moduli-schwung)).
- **Primi passi** e **Manuale**: pagine passo dopo passo (in francese; nelle
  altre lingue questa scheda apre l'avvio rapido) e questa guida, con una
  ricerca. Funzionano senza connessione a internet.

La pagina parla tredici lingue. Sceglierne una nell'elenco in alto a destra,
sotto la sua bandiera; il browser la ricorda. Il manuale e l'avvio rapido la
seguono.

Per Screen Mirror in un browser o in OBS, apri **perfectos.local/mirror**
(vedi [Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
mostra, come testo grezzo, come l'MPC vede la sua memoria e la scheda; aiuta
quando SD card access non trova nessuna scheda.

I caricamenti aspettano finché la scheda è su un computer con SD card access.
Quando Perfect'OS si ferma, torna la pagina web propria dell'MPC.

### Inviare un kit dalla pagina web

Su **File**, apri la cartella in cui va il kit (per esempio
**PerfectOS › Samples**), poi:

- **Cartella kit**: scegli la cartella del kit sul computer. Viene rifatta
  com'è, sottocartelle comprese (programmi `.xpm`, campioni, un'espansione MPC
  decompressa).
- Oppure trascina la cartella sulla lista dei file.
- Oppure invia lo **.zip** del kit. La pagina chiede di decomprimerlo qui;
  **Annulla** invia lo zip com'è.
- Oppure invia **espansioni MPC** (`.xpn`), una o più insieme. La pagina chiede
  una volta, poi installa ognuna qui, in una cartella con il suo nome.
  **Annulla** invia l'`.xpn` com'è. Un'espansione protetta (cifrata) va com'è:
  sull'MPC, selezionala nel browser dei campioni e premi la manopola per
  installarla (vedi
  [Espansioni e copertine](kits-and-sampling.md#espansioni-e-copertine)).

I file nascosti di macOS (`._…`, `__MACOSX`) sono lasciati fuori. Sull'MPC, il
kit appare poi nel browser dei campioni.

### Un adattatore Ethernet USB

Un adattatore Ethernet USB mette l'MPC sulla tua rete e online: **Get more**,
sull'MPC e sulla pagina web, scarica senza un computer, e qualsiasi computer,
telefono o tablet della rete può aprire la pagina web.

1. Collega l'adattatore a un hub USB alimentato e l'hub alla porta USB-C
   dell'MPC. La porta non dà corrente.
2. Collega l'adattatore al router con un cavo di rete.
3. In **Settings** > **SYSTEM**, metti **USB HOST** su **On**.
4. Aspetta che **NETWORK** mostri un indirizzo. Premi la manopola su di esso: la
   pagina mostra l'indirizzo e un **PIN**.
5. Apri **http://perfectos.local**, oppure **http://** e quell'indirizzo, su un
   dispositivo della stessa rete, e scrivi il PIN.

![NETWORK: l'indirizzo e il PIN](../../images/screens/network.png)

Il browser resta collegato finché l'MPC non riparte o non premi **B3 NEW PIN**.
Il PIN cambia a ogni avvio. Dopo cinque PIN sbagliati nessuno può collegarsi per
un minuto.

La pagina è in HTTP semplice, non cifrato: chi può leggere il traffico della tua
rete può leggere anche il PIN. Usa l'adattatore su una rete di cui ti fidi.

Finché USB HOST è On, l'audio USB, il MIDI e la condivisione dei file con un
computer sono spenti. Provato con un adattatore Realtek (il driver `r8152`) sul
firmware 1.3.

### Internet di un iPhone

Un iPhone che condivide il suo internet via USB (**Personal Hotspot**, Hotspot
personale) mette l'MPC online senza router né computer. I download usano i dati
mobili del telefono.

1. Collega un hub USB alimentato alla porta USB-C dell'MPC e l'iPhone all'hub, con
   il suo cavo. Un iPhone collegato direttamente all'MPC non funziona: la porta
   non dà corrente.
2. In **Settings** > **SYSTEM**, metti **USB HOST** su **On**.
3. Sull'iPhone, apri **Settings** (Impostazioni) > **Personal Hotspot** (Hotspot
   personale) e accendi **Allow Others to Join** (Consenti agli altri di
   accedere).
4. Quando **NETWORK** mostra **Tap Trust on the iPhone**, sblocca il telefono,
   tocca **Trust** (Autorizza) e scrivi il suo codice. L'MPC lo ricorda: la volta
   dopo il telefono si collega da solo.
5. Aspetta che **NETWORK** mostri un indirizzo.

**Turn on Personal Hotspot** vuol dire che manca il passo 3. Se hai toccato
**Don't Trust** (Non autorizzare), stacca il telefono e ricollegalo.

La pagina web chiede il **PIN** anche qui, come con un adattatore Ethernet USB.
Con tutti e due nell'hub, Perfect'OS mostra l'indirizzo dell'adattatore.

La scheda ricorda il telefono, in `PerfectOS/iPhone`, quindi tocchi **Trust** una
volta sola. I file lì sono chiavi del telefono: cancella la cartella prima di dare
la scheda a qualcun altro.

## Da un brano a un kit sulla pagina web

La scheda **Brano → Kit** della pagina web trasforma un brano (MP3, WAV, FLAC,
Ogg, AIFF o M4A, 10 minuti al massimo) nei suoi quattro stem e in un kit di
batteria da 16 pad, salvato come banco sulla scheda.

1. Apri **perfectos.local**, scheda **Brano → Kit**.
2. Scegli il brano e dai un nome al kit (altrimenti prende il nome del file).
3. **Separa su**: **questo PC** (il valore predefinito) o **la MPC**.
4. **Invia e crea il kit**. La barra mostra a che punto è.

**Su questo PC**, il browser separa il brano con il processore del computer:
lo stesso motore dell'MPC (Spleeter), ma qualche secondo per ogni minuto di
brano. La prima volta, la pagina carica il modello di separazione dalla scheda
(78 MB) e lo conserva. I quattro stem sono inviati all'MPC, che taglia il kit.
Tieni aperta la pagina fino alla fine.

**Sulla MPC**, il brano va in `PerfectOS/Samples/Imports` e la macchina lo
separa da sola: circa un minuto per ogni minuto di brano, tre volte tanto con
**Qualità migliore**. Puoi chiudere la pagina e continuare a suonare nel
frattempo.

**Cosa ottieni:**

- I quattro stem in `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` e
  `VOCALS`.
- I suoni del kit in `Samples/Song Kits/<name>`: i colpi dello stem della
  batteria, ordinati per suono: per ogni tipo, prima il suono che il brano usa
  di più.
- Un banco in `Samples/Banks`, chiamato `<name> <tempo> BPM`: il banco A è il
  kit con la cassa sul pad 1 (1 cassa, 2 rullante, 3 charleston, 4 piatto, 5
  tom, 6 un secondo rullante, 7 charleston aperto, 8 tom da terra, 9-16 altre
  varianti), il banco B i quattro stem sui pad 1-4, il banco C lo stesso kit
  come ordinato (1-2 casse, 3-4 e 8 rullanti, 5-6 charleston chiusi, 7
  charleston aperto), il banco G il kit disposto come Beat-Train (1 rullante,
  2 charleston, 3 tom, 4 piatto, 5 cassa, 8 tom da terra), i banchi D, E e F
  16 chop del basso, della musica e delle voci, battuta per battuta sul tempo
  (uno stem quasi muto non ha nessun banco). Aprilo dalla cartella **Banks**
  del browser dei campioni come un banco che hai salvato: la scheda LOAD KIT
  mette ogni banco al suo posto (da A a G). Il tempo nel suo nome decide quello
  del progetto.

La pagina mostra i 16 pad: cliccali per sentire ogni suono. **Scarica il kit
(.zip)** porta i suoni del kit sul computer, e ogni stem ha il suo link di
scaricamento. I kit fatti prima sono elencati in fondo alla pagina.

**Carica sull'MPC.** Questo pulsante, sotto i pad o nella lista dei kit, apre
un nuovo progetto sull'MPC con il kit sulla traccia 1: tutti i suoi banchi al
loro posto (A il kit, B gli stem, C il kit nell'ordine dell'MPC, da D a F i
chop), senza browser né LOAD KIT. Il progetto prende il nome del kit e il
tempo del suo banco. Quando il progetto aperto sull'MPC ha modifiche non
salvate, la pagina chiede prima: **Salva, poi carica**, **Carica senza
salvare** o **Annulla**.

**Tagliare un suono del kit.** Clicca un pad: la sua onda si apre nello stem
della batteria, attorno al colpo. Trascina la linea verde (inizio) e la linea
rossa (fine), ascolta con **Ascolta il taglio**, poi **Salva**: l'MPC taglia di
nuovo il suono dallo stem della batteria e sostituisce il file. Sull'MPC,
carica di nuovo il banco per sentire il suono nuovo.

**Beat-Train.** Ogni kit crea anche un brano in `BeatTrain/Songs/<name>`: il
suo spartito della batteria (4 livelli) dai colpi dello stem della batteria, i
quattro stem come audio, e una cartella `sounds` con i suoni del kit per ogni
pad. **Suona in Beat-Train** apre la pagina del gioco (vedi
[Beat-Train](beat-train.md)). Per un kit fatto prima, **Crea per Beat-Train**
nella lista lo crea.

**Cancellare un kit.** **Elimina**, nella lista, mostra prima tutto quello che
lascerà la scheda (i suoni del kit, il suo banco, i suoi quattro stem e il suo
brano Beat-Train), poi lo cancella quando confermi. Non si può annullare.

L'MPC separa una cosa alla volta: finché STEMS gira sulla macchina, la pagina
aspetta.

## Aggiornare Perfect'OS

1. Scarica lo zip della nuova versione (`PerfectOS-MPC-Sample-<version>.zip`).
   Non decomprimerlo.
2. Copia lo zip al livello più alto della scheda, con **SD card access** o un
   lettore di schede. Oppure invialo da un browser: con l'MPC collegato al
   computer via USB-C, apri **http://perfectos.local** (o
   **http://192.168.155.1**), scegli lo zip sotto **Aggiornamento** e premi
   **Invia**.
3. Quando la riproduzione è ferma, Perfect'OS chiede **Update to <version>?**.
   Premi **B3** (**INSTALL**). Per tenere questa versione per ora, premi **B1**
   (**LATER**). Perfect'OS chiede di nuovo dopo SD card access o la prossima
   volta che parte.
4. Perfect'OS salva il progetto, controlla lo zip, lo scrive sulla scheda e si
   riavvia. L'intestazione mostra poi **Updated to <version>**. Perfect'OS
   cancella lo zip dalla scheda.

![La domanda di aggiornamento](../../images/screens/updateask.png)

Perfect'OS offre solo versioni ufficiali più nuove di quella in esecuzione. Uno
zip che è stato cambiato, o che non viene dalla pagina delle versioni di
Perfect'OS, è ignorato. Se l'aggiornamento fallisce (per esempio, la scheda è
piena), lo schermo mostra il motivo e non cambia niente. Premi **B1** per
chiuderlo. La versione precedente resta sulla scheda in
`autorun/perfectos.prev`.

Melodee 0.1.0 non può aggiornarsi in questo modo. Per passare da 0.1.0,
installa la nuova versione a mano, come in [Install](../../../README.md#install).

### Aggiornamenti e menu di avvio

Un aggiornamento si installa dove gira Perfect'OS: in cima alla scheda
(`autorun/perfectos`), o nella cartella di un menu di avvio come quella di
SampleBoot (`autorun/mods/<name>/perfectos`). Sotto un menu di avvio, i file
`autorun.sh` propri del menu vengono lasciati stare. I passaggi sono gli
stessi nei due casi.

---

Previous: [MIDI e sincronizzazione](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)
