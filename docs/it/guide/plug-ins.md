# Plug-in

Previous: [Kit e campionamento](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Tracce strumento e MIDI](instrument-and-midi-tracks.md)

Perfect'OS ospita plug-in VST3, LV2, CLAP e VST2, strumenti ed effetti. I
plug-in CLAP e VST2 a 64 bit possono essere anche [MIDI FX](#plug-in-midi-fx).
Perfect'OS suona anche i [moduli Schwung](#moduli-schwung), sintetizzatori ed
effetti fatti per Ableton Move.

## Cosa funziona

Metti i plug-in in `PerfectOS/Plugins` sulla scheda (la cartella `Plugins`
dentro la cartella `PerfectOS` al livello più alto), in qualsiasi
sottocartella. Le versioni precedenti leggevano una cartella `Plugins` al
livello più alto della scheda: sposta il suo contenuto in
`PerfectOS/Plugins`. I progetti salvati con una versione precedente trovano
lì i loro plug-in.

La scelta dei plug-in si apre su `PerfectOS/Plugins` (l'intestazione dice
**PLUGINS**), e dopo si apre sulla cartella e sulla riga dove l'hai lasciata.
Strumenti ed effetti ricordano ognuno la propria cartella, e i MIDI FX hanno una
lista propria. Dopo un riavvio la scelta riparte dall'inizio.
Premi **B1** (**BACK**) per salire di una cartella, fino alla cima della
scheda, per caricare un plug-in tenuto altrove sulla scheda. In cima alla
scheda l'intestazione dice **CARD** e **B1** diventa **CANCEL**.

Perfect'OS carica plug-in fatti per il processore ARM dell'MPC:

- Bundle VST3 con una versione `Contents/aarch64-linux/`.
- Bundle LV2 (cartelle `.lv2`) fatti per Linux ARM a 64 bit (aarch64).
- Plug-in CLAP (file `.clap`) fatti per Linux ARM a 64 bit (aarch64).
  Surge XT ha bisogno della sua cartella dati: metti `SurgeXTData` (la cartella
  `resources/data` del sorgente di Surge XT, della stessa versione) accanto a
  `Surge XT.clap`. Senza, Surge XT non ha preset né wavetable.
- Cartelle di plug-in MPC, chiamate `Maker - VST - Name`: la cartella di un
  `-mpc-sdk.zip` (il formato di plug-in di Akai, con un `plugin.json`), o una
  cartella [Open MPC](https://open-mpc.github.io) (un `.so` VST2 con un
  `plugin-meta.xml`). Perfect'OS apre la versione a 64 bit quando la cartella
  ce l'ha, altrimenti quella a 32 bit. I dati del plug-in (campioni, skin,
  preset) sono letti dalla scheda. Si caricano anche i plug-in tenuti in
  `VST2 Plugins` in cima alla scheda, dove li legge MPC Sample 1.4: premi
  **B1** (**BACK**) fino in cima alla scheda e apri `VST2 Plugins`.
- File `.so` VST2 per ARM a 64 bit (aarch64), o ARM a 32 bit (armv7). I
  plug-in a 32 bit girano in un processo bridge separato. Se uno va in crash,
  si ferma solo il bridge.

La maggior parte dei plug-in commerciali non ha una versione per Linux ARM. La
scelta mostra attenuati i plug-in che non possono girare, con il motivo.

Perfect'OS porta con sé, accanto ai suoi file, le librerie di cui i plug-in
hanno spesso bisogno: libsndfile, libsamplerate e FFTW. Un plug-in che ha
bisogno di un'altra libreria mostra **MISSING LIBRARY** quando si apre.

I sintetizzatori Melodee sono plug-in Open MPC:

| Plug-in | Suono |
| --- | --- |
| **Melodee Poly** | Due oscillatori con sync e rumore, filtro a scala a quattro poli, due inviluppi, LFO, poly mod, glide, unison, drift. Otto voci. |
| **Melodee PD** | Phase distortion con otto forme d'onda, due linee, inviluppi DCW e DCA. Otto voci. |
| **Melodee Chip** | Voce chip con ring e sync, LFO della larghezza d'impulso, crush e un filtro multimodo. Sei voci. |

Ognuno ha preset di fabbrica, la pressione dei pad e la sua matrice di
modulazione. Sono download gratuiti: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) e
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). Da ogni release, scarica il
`-mpc-sample.zip` e copialo in `PerfectOS/Plugins`. La prossima volta che si
apre la scelta dei plug-in, Perfect'OS lo decomprime, cancella lo zip ed
elenca la cartella del plug-in (per esempio `Ellic Studio - VST - Melodee Poly`).
Uno zip che non si può decomprimere resta, attenuato, con **Won't unzip** (o
**Card full** quando la scheda non ha spazio per lui). Gli zip in altre
cartelle della scheda sono lasciati come sono. Le altre release di plug-in MPC
si installano allo stesso modo: copia il loro `-mpc-sdk.zip` in
`PerfectOS/Plugins`.

Per installare un plug-in senza spostare la scheda, collega l'MPC a un
computer con USB-C e apri **http://perfectos.local** (o **http://192.168.155.1**) mentre Perfect'OS gira. Su
**Device**, trascina il `-mpc-sample.zip` su **Plug-ins** e premi **Install**. Perfect'OS
lo decomprime in `PerfectOS/Plugins` e l'intestazione mostra **Plug-in installed**.
Una scelta di plug-in aperta lo elenca subito.
Per rimuoverne uno, premi il pulsante di cancellazione sulla sua riga sotto **Installed**.
La stessa pagina aggiorna Perfect'OS: trascina lo zip della release su **Update**,
premi **Send**, poi premi **INSTALL** sull'MPC. Le sue schede **First steps** e
**Manual** contengono questa guida.

Una nuova versione di un plug-in usato da una traccia subentra da sola.
Copiala sopra il vecchio file sulla scheda (da questa pagina, tramite l'accesso
alla scheda, o in qualsiasi altro modo) e un attimo dopo la fine della copia
Perfect'OS lo riapre, con il suono che aveva. L'intestazione mostra il nome
del plug-in e **RELOADED**. Quella traccia è muta mentre il plug-in si apre.
Perfect'OS guarda solo il file proprio del plug-in (la libreria di un
bundle), non le cartelle accanto: dopo averle cambiate, scegli di nuovo il
plug-in con **SAMPLE SELECT**.

### Avere altri plug-in

Perfect'OS scarica plug-in dalla lista di Ellic Studio: i sintetizzatori Melodee,
MPC Plaits, Neural Amp Modeler e gli effetti di GreasyCratez con i loro pannelli.
La lista è firmata, e Perfect'OS controlla la firma e ogni download prima di
installare qualcosa.

Servono una scheda nell'MPC e internet, attraverso il computer (vedi
[Condividere internet del computer](#condividere-internet-del-computer)),
attraverso
[un adattatore Ethernet USB](projects-and-files.md#un-adattatore-ethernet-usb) o
attraverso [un iPhone](projects-and-files.md#internet-di-un-iphone).

**Sull'MPC**, apri la scelta dei plug-in per uno strumento o per uno slot di
effetto. La lista principale finisce con **Get more**. Premi la manopola su di
esso: l'MPC elenca i plug-in per quello slot. Gli effetti di GreasyCratez sono
nella cartella **GreasyCratez**.

![Get more, con un download in corso](../../images/screens/getmore.png)

- Gira la manopola per muoverti nella lista. Premila per leggere la descrizione
  del plug-in; premila di nuovo per tornare.
- **B3** (**INSTALL**) installa il plug-in mentre il brano suona. La sua riga
  mostra a che punto è.
- Quando il plug-in è installato, **B3** dice **LOAD**: carica il plug-in nello
  slot per cui hai aperto la scelta.
- **B3** dice **UPDATE** quando c'è un'altra versione. I file che hai aggiunto
  alla cartella del plug-in restano.
- **B2** (**REMOVE**) rimuove il plug-in dalla scheda, dopo la tua conferma. La
  domanda dice se i file che hai aggiunto restano o vanno via anche loro. Vanno
  via con un plug-in che hai copiato tu sulla scheda. Se la domanda dice che
  restano e la scheda cambia prima della conferma, così che andrebbero via, non
  viene rimosso niente: l'MPC dice **Card changed** o **Not removed**. Premi di
  nuovo **B2**.
- **B1** (**BACK**) torna indietro.

**Nel browser**, apri **http://perfectos.local** e fai clic su **Altri plug-in** (Get more), poi
su **Ellic Studio**. Cerca, o fai clic su **Instruments**, **Effects**,
**GreasyCratez**, **Installed** o **Updates** per restringere la lista.
**Install**, **Update** e **Remove** fanno le stesse cose che sull'MPC, e
**Update all** installa gli aggiornamenti, tranne quelli dei plug-in che hai
copiato tu sulla scheda: fai clic su **Update** per ognuno di quelli. Carica il
plug-in sull'MPC, dalla scelta dei plug-in.

Se una riga dice **Its panel is missing**, l'effetto funziona senza il suo
schermo proprio. Fai clic su **Install again** per scaricare il pannello;
sull'MPC, premi la manopola sul plug-in e poi **B3** (**INSTALL AGAIN**).

**Aggiornare un plug-in in uso.** Un attimo dopo l'aggiornamento Perfect'OS
riapre il plug-in, con le sue impostazioni, e l'intestazione mostra il suo nome e
**RELOADED**. Mentre si apre, una traccia che lo suona è muta, e un effetto lascia
passare il suono invariato.

**Rimuovere un plug-in in uso.** Il progetto aperto continua a suonare il plug-in
finché non deve riaprirlo, per esempio quando carichi di nuovo il progetto. Allora
il suo slot resta e mostra **NOT INSTALLED**: uno strumento è muto, un effetto
lascia passare il suono invariato. Il progetto conserva le impostazioni del
plug-in. Installa di nuovo il plug-in e carica di nuovo il progetto per riaverlo.

Senza internet la lista è l'ultima che l'MPC ha letto, e dice quanto è vecchia.

## Plug-in strumento

1. Seleziona una traccia vuota con **PAD BANK** + pad. Stage mostra i tipi di
   traccia. Un progetto nuovo si apre sulla traccia 1 con i tipi di traccia.
2. Gira la manopola su **Plugin** e premila. Si apre la scelta dei plug-in.
3. Gira la manopola su un plug-in e premi per caricarlo.

![La scelta dei plug-in](../../images/screens/plugins.png)

La scelta segna ogni plug-in con il suo formato (VST3, LV2, CLAP, VST2, ARMV7,
SCHWUNG)
e mostra una tastiera per gli strumenti o dei cursori per gli effetti. Una
spunta segna il plug-in caricato. Un bundle con molti plug-in appare come una
sola riga con un numero; premi per aprirlo. **K1** salta lungo la lista.

**ERASE** cancella dalla scheda il plug-in o la cartella sotto il cursore.
Perfect'OS chiede prima (**B3 DELETE**, **B1 CANCEL**) e l'annullamento non lo
riporta indietro. Un plug-in usato dal progetto aperto non viene cancellato.
Per togliere un plug-in con i suoi dati (Surge XT con le sue patch), cancella
la sua cartella. Nella lista dei MIDI FX, **ERASE** su una riga con una puntina
toglie il plug-in solo dalla lista (vedi
[Plug-in MIDI FX](#plug-in-midi-fx)).

**Stopped Perfect'OS** su una riga: Perfect'OS si è fermato mentre la scelta
guardava quel plug-in. La scelta non lo riapre più da sola. Premere lo
carica comunque. Se si apre, la riga appare come prima.

![Un bundle di plug-in, aperto](../../images/screens/pluginsbundle.png)

Per cambiare il plug-in di una traccia, premi **SAMPLE SELECT** sulla traccia.

Sulla pagina **PRESETS** di Stage, **K1**–**K3** sono **FILTER**, **ECHO** e
**SPACE** su ogni plug-in (vedi
[Stage su una traccia plug-in](instrument-and-midi-tracks.md#stage-su-una-traccia-plug-in)).

**EDIT**: quando scegli un plug-in, Stage si apre su **EDIT**, l'ultima pagina
sotto **B1**. Un plug-in che disegna il proprio schermo lo mostra su
**PANEL**, la prima pagina sotto **B1**, e Stage si sposta lì appena il
plug-in è aperto (vedi [Lo schermo proprio di un plug-in](#lo-schermo-proprio-di-un-plug-in)).

![EDIT: i parametri di un plug-in](../../images/screens/pluginedit.png)

- La pagina mostra i parametri del plug-in in righe da tre, ognuno sopra il
  suo potenziometro: **K1**, **K2**, **K3**. La riga che i potenziometri
  girano è alzata, nei loro colori. Un potenziometro che non ha ancora
  raggiunto il valore del suo parametro appare tenue, con un punto bianco dove
  si trova il potenziometro.
- I parametri del plug-in sono divisi in pagine, con il nome in alto a
  sinistra; i puntini a destra mostrano quale pagina è aperta. Le pagine sono
  quelle proprie del plug-in (le schede della skin di un plug-in Open MPC, le
  pagine di un plug-in CLAP), poi i suoi gruppi di parametri.
- Gira la manopola per passare alla riga di tre successiva. Premi **−** / **+**
  per andare alla pagina prima o dopo.
- Una pagina con un inviluppo (attack, decay, sustain, release) o un filtro
  (cutoff e risonanza) lo disegna sopra la riga.
- Un file di pagina imposta le pagine a mano: quali parametri, il loro ordine,
  nomi più corti e un'immagine. Mettilo in `PerfectOS/Plugin Pages/` sulla
  scheda; alcuni plug-in portano il loro, e Perfect'OS ne ha uno per Neural Amp
  Modeler. Il formato è in [File di pagina dei plug-in](../../PLUGIN_PAGES.md).
- Un file di pagina può portare una skin: la grafica del costruttore per la
  pagina, con le sue manopole e i suoi cursori che girano con i valori. Sui
  controlli che **K1**–**K3** girano, un punto bianco mostra dove si trova un
  potenziometro finché non raggiunge il valore. Settings > SCREEN >
  **Plug-in screens** spegne le skin e gli schermi propri dei plug-in per tutti
  i plug-in.
- **SHIFT** + manopola fa avanzare di uno dei suoi valori il parametro girato
  per ultimo.
- **ERASE** + un potenziometro riporta il suo parametro al valore predefinito
  del plug-in.
- Tieni premuto **SHIFT** su **PRESETS**, **PANEL** o **EDIT** per i tasti
  propri del plug-in. **SHIFT** + **B1** (**PLUG-INS**) apre la scelta, come
  **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) apre i preset del
  plug-in, quando ne ha. Scegliere un altro plug-in nella scelta sostituisce
  subito quello in uso, su una traccia o su uno slot di effetto. **SHIFT** +
  **−** (annulla) riporta indietro quello vecchio con le sue impostazioni.
- Ogni plug-in sente Play e Stop di Perfect'OS, il tempo e il punto nel
  brano, quindi il suo sequencer suona solo mentre suona Perfect'OS.
  **SHIFT** + **B3** (**TRANSPORT**) decide se il plug-in sente Play e Stop.
  La sua luce è accesa per impostazione predefinita. Spegnila per un plug-in
  con un sequencer o un arpeggiatore proprio, così lo suonano solo le note
  della traccia. Segue comunque il tempo.

**Presets**: gira la manopola su un preset e premi per caricarlo. La pagina
resta aperta, così puoi suonare ogni preset a turno. **K1**–**K3** regolano
ancora i tre parametri mostrati su **EDIT**. **B1** torna indietro. Premi la
manopola sulla pagina **PRESETS** di Stage, o premi **SHIFT** + **B2**, per
aprire la stessa lista. Ogni caricamento di preset è un passo di
annullamento: **SHIFT** + **−** (annulla) riporta il suono di prima, comprese
le modifiche fatte a mano, dopo che il plug-in si è riaperto.

![Preset di un plug-in](../../images/screens/pluginpresets.png)

Un plug-in che tiene i suoi preset in cartelle (la maggior parte dei plug-in
CLAP) elenca prima le cartelle, ognuna con il numero di preset che contiene.
Premi per aprire una cartella; **B1** esce. Una spunta segna il preset caricato
e la cartella in cui si trova. La lista si apre nella cartella dell'ultimo
preset scelto.

![Preset in cartelle](../../images/screens/pluginpresetfolders.png)

Anche i plug-in LV2 elencano i loro preset. I file di preset propri di una
cartella di plug-in MPC (i file `.xpl` nella sua cartella `Presets`) sono
elencati dopo i programmi del plug-in, in una cartella **Presets**, o in cima
quando il plug-in non ha programmi propri. Un file di preset con lo stesso
nome di uno dei programmi del plug-in non è elencato due volte. I preset di un
plug-in CLAP, e i file di preset di un plug-in MPC, appaiono un attimo dopo
che si carica; fino ad allora la pagina dice **LOOKING**. La prima volta,
Perfect'OS legge ogni file di preset, e ci mette un po' per un plug-in con
migliaia di preset. Conserva quello che ha letto in
`PerfectOS/Plugin Data/.cache`, così in seguito legge solo i file nuovi o
cambiati.

Il progetto salva lo stato di ogni plug-in, quindi preset e modifiche
tornano quando carichi il progetto.

## Plug-in drum machine

Un plug-in drum machine che dà un nome alle sue voci (per esempio le drum
machine Open MPC) imposta i pad della sua traccia su **Drums**: il pad 1 del
banco A suona la nota 36, la disposizione drum rack dell'MPC e della maggior
parte delle DAW. Ogni pad mostra la voce che suona. Per qualsiasi altro
plug-in di batteria, metti **K3** su Drums in **Keys**.

![Keys con il layout Drums](../../images/screens/keysdrums.png)

## Plug-in effetto

Su una catena di effetti (vedi [Catene di effetti](mixer-and-effects.md#catene-di-effetti)),
apri la scelta degli effetti e scegli l'ultima famiglia, **Plug-ins**. Le
catene di traccia, submix, bus, ingresso, master e loop accettano plug-in.

![Un plug-in effetto su una catena di traccia](../../images/screens/rackplugin.png)

Premi la manopola sullo slot di un plug-in effetto per aprire la sua scheda.
**PRESETS** apre i suoi preset, quando ne ha. **TRANSPORT** funziona come
**SHIFT** + **B3** su Stage di una traccia plug-in. La catena propria di un
pad del kit e Knob FX non accettano plug-in.

Un plug-in effetto che disegna il proprio schermo lo disegna invece sotto
gli slot (vedi [Lo schermo proprio di un plug-in](#lo-schermo-proprio-di-un-plug-in)).

Un loop, un'eco o un riverbero in un plug-in effetto continua a suonare dopo che
il brano si ferma. Premi di nuovo **STOP** per finirlo.

![La scheda di un plug-in effetto](../../images/screens/rackpluginsheet.png)

### Sidechain

Un plug-in effetto con un ingresso sidechain può ascoltare lì un'altra traccia o
un bus, per esempio un EQ dinamico sulla traccia 3 che segue la cassa sulla
traccia 1.

1. Apri i parametri del plug-in effetto.
2. Gira la manopola oltre l'ultima riga, fino alla pagina **SIDECHAIN**.
3. Gira **K1**, **KEY**: **Off**, una traccia 1-16 o un bus A-D.

La sorgente si sente come in un Compressor comandato da un'altra traccia: una
traccia come esce dalla sua catena e dal suo livello, un bus dopo la sua catena.
Finché **KEY** è **Off**, l'ingresso sidechain è muto.

| Formato | Ingresso sidechain |
| --- | --- |
| CLAP | Il suo secondo ingresso audio |
| Effetto VST2 con quattro ingressi, anche a 32 bit | Ingressi 3 e 4 |
| VST3, LV2 | Ancora nessuno |

## Plug-in MIDI FX

Un plug-in può essere uno dei [MIDI FX](instrument-and-midi-tracks.md#midi-fx)
di una traccia. Riceve le note della traccia e manda avanti le note da
suonare. Può cambiarle, aggiungerne o suonare note proprie.

1. Su Stage di un kit o di una traccia plug-in, keygroup o MIDI, premi **B2**
   finché appare **MIDI FX**.
2. Premi la manopola sul **+**.
3. Gira la manopola su **Plug-ins** e premi. Si apre la lista dei MIDI FX.
4. Gira la manopola su un plug-in e premi per caricarlo. **B1** (**CANCEL**)
   chiude la lista.

![La lista dei MIDI FX](../../images/screens/pluginsmidifx.png)

La lista contiene i plug-in in `PerfectOS/Plugins` che dichiarano di essere
MIDI FX. La prima volta, Perfect'OS apre i plug-in della scheda per
trovarli, e ci mette circa 5 secondi. Le righe arrivano man mano che sono
trovate. In seguito apre solo quelli nuovi e cambiati.

**ALL PLUG-INS**, l'ultima riga, apre la cartella `Plugins`, per un MIDI FX
che non è nella lista. Uno che scegli lì viene aggiunto alla lista, con una
puntina. **ERASE** su una riga con una puntina toglie il plug-in dalla lista.
Il file resta sulla scheda. **ERASE** su una riga senza puntina cancella il
plug-in dalla scheda, e chiede prima. Un plug-in usato dal progetto non viene
cancellato, e nemmeno uno tra molti in un bundle.

I plug-in CLAP e VST2 a 64 bit funzionano come MIDI FX. I plug-in VST3, LV2 e
VST2 a 32 bit non ancora. **ALL PLUG-INS** li mostra attenuati.

![Lo schermo proprio di un plug-in MIDI FX sotto gli slot](../../images/screens/stagemidifxplugin.png)

Un plug-in che disegna il proprio schermo lo disegna sotto gli slot. Ogni
altro mostra i suoi parametri, tre alla volta. Gira la manopola per i tre
successivi.

| Comando | Azione |
| --- | --- |
| **K1**–**K3** | I tre parametri sullo schermo |
| **SHIFT** + **K1**–**K3** | I secondi valori del plug-in, quando il suo schermo ne ha; altrimenti gli stessi tre |
| Pressione della manopola | La pagina intera del plug-in. Premi **B2** per chiuderla. |
| **SHIFT** + pressione della manopola | La scheda: **CHANGE**, **PRESETS** (quando il plug-in ne ha), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** tocco | Plug-in spento o acceso |
| **ERASE** tocco | Toglie il plug-in dalla catena |

Sulla sua pagina intera la manopola, la sua pressione e **−** / **+** sono del
plug-in. Sulla pagina intera di un modulo Schwung anche **SHIFT** + pressione
della manopola è del modulo: apri la scheda dalla pagina MIDI FX. Una pagina può anche accettare i tocchi di **MUTE** e **ERASE** e
accendere i pad (i pad di un kit mantengono le loro luci). I pad suonano
comunque la traccia. Un plug-in senza schermo proprio mostra lì le sue pagine
di parametri, e premere chiude la pagina.

**TRANSPORT** decide se il plug-in sente Play e Stop, come fa **SHIFT** +
**B3** su una traccia plug-in.

- Un plug-in può suonare note proprie, anche mentre Perfect'OS è fermo. Stop
  chiude le note che suonano; un plug-in che non segue Stop può farne partire
  di nuove dopo. **BYPASS**, **REMOVE** o silenziare la traccia le fa
  tacere.
- Su un kit un plug-in suona i pad (vedi
  [MIDI FX sui kit](instrument-and-midi-tracks.md#midi-fx-sui-kit)).
- Su una traccia MIDI con un **DELAY** negativo, le note proprie di un plug-in
  possono uscire meno in anticipo di quelle della clip.
- Un plug-in che non manda note silenzia la traccia. Lo fa uno strumento o un
  effetto audio scelto da **ALL PLUG-INS**.
- Un plug-in che non è sulla scheda, o non si apre, lascia passare le note
  invariate. Il progetto conserva le sue impostazioni.
- Un plug-in MIDI FX gira alla frequenza di campionamento di Perfect'OS. Un
  plug-in MPC che conta il proprio tempo a 44.1 kHz va troppo veloce a 48 o
  96 kHz. Metti Settings > AUDIO > **Sample rate** su 44.1 kHz.

Per chi fa plug-in: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
nel Sample Plugin SDK ha tre esempi: Octaver, Pulse e Drum Euclid, che suona
un kit.

## I plug-in che arrivano con Perfect'OS

Quando parte per la prima volta con una scheda, Perfect'OS mette questi
plug-in gratuiti in `PerfectOS/Plugins`. Non c'è niente da scaricare.

| Plug-in | A cosa serve |
| --- | --- |
| **SLIP** (strumento) | Fa lo scratch di un campione con il fader. |
| **Orbit** (strumento) | Un pad suona un accordo intero: 100 stili, arpeggi, strum. Non servono campioni. |
| **Melodee Poly** (strumento) | Sintetizzatore in stile analogico per bassi e pad, con preset. |
| **Melodee PD** (strumento) | Sintetizzatore a phase distortion: bassi, piano elettrico, archi. |
| **Melodee Chip** (strumento) | Suoni da console di videogiochi. |
| **hdslave MoonBass** (strumento) | Sintetizzatore di basso. |
| **hdslave TB-MPC-3-P-0** (strumento) | Linea di basso acid che si scrive da sola, nella cartella `hdslave TB-303`. |
| **Rhythm Slicer** (effetto) | Taglia un suono tenuto o un loop in un ritmo: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (effetto) | Looper con fino a otto layer, annullamento e invecchiamento del nastro. |
| **Neural Amp Modeler** (effetto) | Cattura di amplificatori per chitarra (vedi [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (effetti) | Saturatore, channel strip, compressore di bus e altro (vedi [HS Effects](#hs-effects)). |

- Una cartella di plug-in che cancelli non torna, e una che avevi già messo lì
  non viene sostituita. Un aggiornamento di Perfect'OS porta le versioni più
  nuove.
- La licenza e il manuale di ogni plug-in sono nella sua cartella. Sono opera
  dei loro autori: Perfect'OS non è fatto né approvato da loro.

Per fare scratch con **SLIP**:

1. Carica **SLIP** su una traccia plug-in. All'inizio è vuoto.
2. Suona un pad, premi la manopola, scegli un file WAV e premi di nuovo per
   caricarlo su quel pad.
   Nel browser, ogni WAV suona quando ti fermi su di esso.
3. Premi **SHIFT** + pad 9 e gira la manopola fino a **Mod Wheel**: il fader lo
   tiene (**B2** lo libererebbe). Se il fader è spento, **B3** lo accende.
   **SHIFT** + pad 9 chiude la pagina.
4. Tieni premuto il pad e muovi il fader.

Perfect'OS mette anche **GeneralUser GS** in `PerfectOS/Samples/Instruments`,
un SoundFont di S. Christian Collins con i 128 strumenti General MIDI e i kit
di batteria. Aprilo nel browser come una cartella e carica un preset su una
traccia keygroup.

## HS Effects

Gli **HS Effects** sono gli effetti da studio di
HenrySkillz D.S.B (Drums. Sample. Bass.), di Henry Skillz, con licenza MIT.
Comprendono HS Saturator, HS Channel Strip, HS Bus Compressor,
HS Pump, HS Heat, HS Para EQ, HS Crush, HS Bass Focus e HS Tube Strip.

Quando parte, Perfect'OS copia `HS Effects.clap` in `PerfectOS/Plugins`
sulla scheda, se non c'è ancora o se la copia che c'è non ha la stessa
dimensione (una più vecchia). Trovi gli effetti con gli altri plug-in effetto: su una catena di effetti,
nella famiglia **Plug-ins** della scelta degli effetti.

Perfect'OS non è fatto né approvato da Henry Skillz. Vedi `THIRD_PARTY.md`
nel sorgente per sapere da dove viene HS Effects.

## Lo schermo proprio di un plug-in

Alcuni plug-in disegnano una loro pagina sull'MPC Sample. Perfect'OS mantiene
**B1**–**B3** e non disegna niente sopra le manopole del plug-in: il plug-in
mostra dove si trova un potenziometro finché non raggiunge il suo valore.
**K1**–**K3** girano i tre parametri che il plug-in indica. Con Knob FX
acceso, **K1**–**K3** restano del plug-in sulla sua pagina intera e tornano
di Knob FX quando la lasci.

- **Su una traccia plug-in**: su Stage, **B1** passa per **PANEL** (la sua
  pagina), **PRESETS**, **EDIT** (le pagine di Perfect'OS dei suoi parametri).
  **PANEL** viene per prima: la traccia si apre sulla pagina propria del
  plug-in, preset compresi, quando scegli il plug-in e quando torni sulla
  traccia. Sulla sua pagina la manopola, la sua pressione e **−** / **+**
  sono del plug-in. Una pagina con una lista propria (una catena di effetti
  dentro il plug-in) può accettare anche i tocchi di **MUTE** e **ERASE**:
  **MUTE** spegne o accende l'elemento illuminato, **ERASE** lo toglie, e
  **ERASE** si accende quando può. Tenuto premuto insieme ai pad, **MUTE**
  silenzia ancora le tracce. Un plug-in può anche accendere lui i pad, per
  esempio per mostrare quali pad contengono un campione; i compiti dei pad di
  Perfect'OS (**MUTE** tenuto, Pad FX, i pad **SHIFT**) si accendono comunque
  come al solito.

![PANEL: la pagina propria di un plug-in](../../images/screens/stagepluginpanel.png)

- **Come effetto**: su una catena il plug-in disegna tutto sotto gli slot,
  senza riquadri. Premere apre la sua pagina intera; **B3** o **SHIFT** +
  premere torna indietro (sulla pagina di un modulo Schwung, solo **B3**).
  **SHIFT** + **B3** (**OPTIONS**) apre la scheda
  dello slot, come su ogni effetto di una traccia, di un submix, di un bus, di
  un loop o del master.

![La striscia propria di un plug-in effetto](../../images/screens/rackpluginscreen.png)

![Premere: la sua pagina intera](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** spento: le pagine proprie di
  Perfect'OS per ogni plug-in.

La pagina di un modulo Schwung (i suoi menu, le liste e fino a otto potenziometri) si
usa con i comandi dell'MPC, su **PANEL**, sulla pagina intera di un effetto e su
quella di un MIDI FX:

| Comando | Azione |
| --- | --- |
| Manopola | La pagina successiva; in un menu o in una lista, la riga successiva |
| Pressione della manopola | Apre quello che c'è sotto: un menu, una lista, le sezioni della pagina |
| **B1** | **BACK** finché un menu, una lista o le sezioni sono aperti: sale di un livello. In cima **B1** mantiene il suo compito. |
| **K1**–**K3** | Tre dei potenziometri della pagina. I riquadri sotto la pagina li nominano; le etichette mostrano quali tre: 1–3, 4–6, 7–8. Un potenziometro raggiunge un valore prima di cambiarlo. In una lista un potenziometro la scorre. Su un file un potenziometro apre i file della sua cartella, e quello su cui si trova si carica un secondo dopo che il potenziometro si ferma. |
| **−** / **+** | I tre prima o dopo, su una pagina o su una pagina disegnata aperta dalla pressione; dopo gli ultimi, la pagina successiva (prima dei primi, la pagina precedente). In un menu o in una lista, una riga. |
| **SHIFT** + manopola, pressione, **K1**–**K3** | I compiti **SHIFT** propri del modulo |

Un testo che la pagina chiede, una ricerca o il nome di un preset, apre la
schermata dei nomi di Perfect'OS: **OK** dà il nome alla pagina, **CANCEL** la
lascia com'era. Un testo che la schermata dei nomi non può contenere intero (una
lettera accentata, o più di 31 caratteri) apre invece la tastiera propria del
modulo, così non viene mai tagliato. Salvare in My Presets usa ancora la tastiera
propria del modulo: la manopola sceglie una lettera, la pressione la scrive,
**B1** annulla.

Per chi fa plug-in: [Plug-in screens](../../PLUGIN_SCREENS.md).

### Uno schermo installato a parte dal plug-in

Uno schermo di accompagnamento dà a un plug-in VST2 una pagina propria senza
cambiare il plug-in. Installa lo zip dello schermo come quello di un plug-in:
su **Plug-ins** a **http://perfectos.local**, o copiato in
`PerfectOS/Plugins/`. Perfect'OS mette la cartella dello schermo in
`PerfectOS/Plugin Screens/` sulla scheda. Uno zip con sia il plug-in sia il
suo schermo installa entrambi. Puoi anche copiare tu le cartelle lì.

- Appare su **PANEL** come lo schermo proprio di un plug-in, quando il plug-in
  non ne ha uno suo.
- Perfect'OS controlla che lo schermo sia per quel plug-in e che ogni
  parametro che usa sia dove se lo aspetta. Quando uno non lo è, Perfect'OS
  mostra le sue pagine e dice perché in `PerfectOS/Plugin Screens/problems.txt`.
- Uno schermo che smette di funzionare viene chiuso: le pagine di Perfect'OS
  tornano con un avviso, e il plug-in continua a suonare.
- Cancella la cartella dello schermo per tornare alle pagine di Perfect'OS. I
  progetti non hanno mai bisogno dello schermo.

Per chi fa schermi: [Companion screens](../../PLUGIN_COMPANIONS.md).

## Moduli Schwung

[Schwung](https://github.com/charlesvestal/schwung) è un sistema di moduli per
Ableton Move. I suoi sintetizzatori, effetti audio ed effetti MIDI suonano in
Perfect'OS. Installali sull'MPC stesso, da **Get more** nella scelta dei plug-in,
o dalla scheda **Get more** della pagina web, poi sceglili come scegli un plug-in.

### Installare un modulo

1. Collega l'MPC al computer con USB-C, e condividi internet del computer con
   l'MPC (vedi
   [Condividere internet del computer](#condividere-internet-del-computer)).
2. Apri **http://perfectos.local** e fai clic su **Altri plug-in** (Get more), poi su
   **Schwung**. La scheda elenca il catalogo di Schwung.
3. Cerca, o fai clic su **Synths**, **Audio FX**, **MIDI FX**, **Installed** o
   **Updates** per restringere la lista.
4. Fai clic su **Install**. I moduli di cui ha bisogno si installano per primi.

L'MPC installa un modulo alla volta, sulla scheda SD, e la pagina mostra a che
punto è. Intanto puoi chiudere la pagina, e continuare a suonare: installare,
aggiornare e rimuovere moduli non ferma il brano. I moduli si installano solo
mentre la scheda SD è nell'MPC, non mentre SD card access la presta al computer.

- **Update** installa la versione più nuova di un modulo, **Update all** tutte. I
  file che hai aggiunto alla cartella di un modulo restano.
- **Remove** cancella dalla scheda la cartella di un modulo, compresi i file che
  hai aggiunto, dopo la tua conferma. Un modulo di cui un altro modulo installato
  ha bisogno resta: rimuovi prima l'altro. Un progetto aperto con il modulo
  continua a suonarlo finché non chiudi il progetto. Riaperto, il progetto
  conserva lo slot del modulo, muto, con **NOT INSTALLED**: installa di nuovo il
  modulo e riapri il progetto per riaverlo con le sue impostazioni.
- **Check again** legge di nuovo il catalogo. Senza internet la scheda mostra
  l'ultimo catalogo che l'MPC ha letto, e quanto è vecchio.

I moduli hanno bisogno di internet per essere trovati e installati, non per
suonare. Un modulo che usa internet, come Radio Garden, ha bisogno di internet del
computer mentre suona.

**Install from a file**, sotto la lista, prende l'archivio di un modulo
(`.tar.gz` o `.tgz`) che hai scaricato sul computer: trascinalo sulla pagina o fai
clic per sceglierlo. Per questo l'MPC non ha bisogno di internet. I moduli di cui
ha bisogno non arrivano con lui: installa anche quelli.

### Installare dall'MPC

La cartella **Schwung** della scelta dei plug-in finisce con **Get more**, anche
prima che sia installato un modulo. Premi la manopola su di esso: l'MPC elenca i
moduli di Schwung per lo slot per cui hai aperto la scelta. Lo strumento di una
traccia elenca i sintetizzatori, uno slot di effetto gli effetti audio, uno slot
MIDI FX gli effetti MIDI. Nella lista ci sono anche i moduli già installati e,
alla fine, quelli che non possono girare in quello slot, come quelli che girano
solo sul Move.

- Gira la manopola per muoverti nella lista. Premila per leggere la descrizione
  del modulo: cosa fa, chi l'ha fatto, la sua versione e di cosa ha bisogno (file
  tuoi, un Python proprio e la sua dimensione, un altro modulo che installa
  prima). Gira la manopola per leggere il resto; premila di nuovo per tornare.
- **B3** (**INSTALL**) installa il modulo. La sua riga mostra a che punto è
  (**Downloading 1.3 of 3.4 MB**, poi **Installing**). Il brano continua a
  suonare. Intanto installane altri: aspettano il loro turno (**Queued**). Puoi
  anche lasciare la lista; l'intestazione dice **Installing** finché non ha
  finito.
- Quando un modulo è installato, lo stesso tasto dice **LOAD**: carica il modulo
  nello slot per cui hai aperto la scelta. Niente si carica da solo.
- **B3** dice **UPDATE** per un modulo che ha una versione più nuova.
- **B2** (**REMOVE**) rimuove dalla scheda un modulo installato, dopo la tua
  conferma. Un modulo di cui un altro modulo installato ha bisogno resta: l'MPC
  dice quale, e rimuovi prima quello. Un progetto che suona il modulo continua
  come dopo averlo rimosso sulla pagina web.
- **B1** (**BACK**) torna alla scelta dei plug-in.

Un modulo che gira solo sul Move, o che non gira sull'MPC, è attenuato e dice
perché quando lo apri. Non ha il tasto per installarlo.

Senza internet la lista è l'ultimo catalogo che l'MPC ha letto, e dice quanto è
vecchio. **INSTALL** dice allora come l'MPC va online: con il cavo USB collegato,
e il computer che condivide internet (sotto). **TRY AGAIN** chiede di nuovo. Se
non è ancora stato letto nessun catalogo, la lista mostra gli stessi passi.

Senza una scheda, **Get more** dice **Needs a card**: i moduli si tengono sulla
scheda.

### Condividere internet del computer

L'MPC non ha il Wi-Fi: va online attraverso il computer a cui è collegato con
USB-C. Accendi la condivisione una volta sola. La scheda **Get more** mostra
questi passi quando l'MPC non ha internet.

Condividi solo con la rete USB dell'MPC: non anche con il Wi-Fi, e non come
bridge. Ogni dispositivo della rete con cui condividi potrebbe raggiungere l'MPC.

**macOS**

1. Apri **System Settings** (Impostazioni di Sistema), poi **General** (Generali),
   poi **Sharing** (Condivisione).
2. Fai clic sulla **i** accanto a **Internet Sharing** (Condivisione Internet).
3. Sotto **Share your connection from** (Condividi la tua connessione da), scegli
   come il tuo Mac è online, per esempio Wi-Fi.
4. Sotto **To devices using** (i dispositivi con cui condividi), accendi solo la
   rete USB apparsa quando hai collegato l'MPC.
5. Fai clic su **Done** (Fine), poi accendi **Internet Sharing**.

**Windows**

1. Premi Windows+R, scrivi `ncpa.cpl` e premi Invio.
2. Fai clic destro sulla connessione con cui il computer è online, per esempio
   Wi-Fi, e scegli **Properties** (Proprietà).
3. Nella scheda **Sharing** (Condivisione), spunta **Allow other network users to
   connect through this computer's Internet connection**, la casella che consente
   ad altri utenti della rete di collegarsi con la connessione Internet di questo
   computer. Non usare **Bridge Connections**.
4. Se chiede una **Home networking connection** (connessione alla rete domestica),
   scegli la rete USB apparsa quando hai collegato l'MPC. Fai clic su **OK**.

**Linux**

1. Apri le impostazioni di rete e trova la connessione cablata apparsa quando hai
   collegato l'MPC (`nm-connection-editor` la mostra sulla maggior parte dei
   desktop).
2. Nelle sue impostazioni **IPv4**, metti il metodo su **Shared to other
   computers** (condivisa con altri computer) e salva.
3. Spegni e riaccendi quella connessione, o stacca il cavo e ricollegalo.

L'MPC trova internet entro circa un minuto. **Try again** nella scheda chiede
subito.

- L'indirizzo del computer sul cavo cambia quando la condivisione inizia o
  finisce. **http://perfectos.local** si apre in ogni caso, fino a circa un minuto
  dopo il cambio. Mentre un Mac condivide, **http://192.168.155.1** non si apre.
- Un Mac può restare senza un indirizzo sul cavo quando spegni la condivisione.
  Allora Perfect'OS spegne e riaccende una volta la rete USB dell'MPC, entro circa
  mezzo minuto, come se staccassi il cavo. Se perfectos.local non si apre ancora,
  vedi
  [Risoluzione dei problemi](exit-and-troubleshooting.md#risoluzione-dei-problemi).
- Mentre il computer condivide, la pagina web risponde solo a quel computer. La
  condivisione dei file, e Screen Mirror via rete mentre è acceso, rispondono a
  qualsiasi dispositivo della rete con cui il computer condivide. Un dispositivo
  fatto per copiare gli indirizzi del computer potrebbe comunque raggiungere la
  pagina.

### Suonare un modulo

I moduli installati sono nella cartella **Schwung** della scelta dei plug-in, in
cima a **PLUGINS**: **Synths**, **Audio FX** e **MIDI FX**, ognuna presente finché
ne è installato uno del suo tipo. Le loro righe dicono **SCHWUNG**.

- Un sintetizzatore è lo strumento di una traccia: sceglilo come qualsiasi
  [plug-in strumento](#plug-in-strumento).
- Un effetto audio va su una catena di effetti: apri **Plug-ins** nella scelta
  degli effetti, poi **Schwung** (vedi [Plug-in effetto](#plug-in-effetto)).
- Un effetto MIDI va nei MIDI FX di una traccia: la lista dei MIDI FX li ha tutti
  quelli installati (vedi [Plug-in MIDI FX](#plug-in-midi-fx)). Nella scelta dei
  plug-in è attenuato, con **MIDI FX only**.

I moduli disegnano le loro pagine, che si usano con i comandi dell'MPC (vedi
[Lo schermo proprio di un plug-in](#lo-schermo-proprio-di-un-plug-in)). Il progetto
conserva le impostazioni di ogni modulo. Come per qualsiasi plug-in, annulla e
Motion non valgono per i potenziometri di un modulo. Sintetizzatori ed effetti audio
girano a 44.1 kHz: a 48 o 96 kHz Perfect'OS li converte, come fa con i plug-in
Open MPC. Gli effetti MIDI girano alla frequenza di Perfect'OS.

Un modulo che ascolta l'ingresso, come Belt-In o Smack-In, sente la sorgente che
hai scelto su Record (**Mic**, **Rear** o **USB**, sinistra o destra) al gain
impostato lì (vedi [Kit e campionamento](kits-and-sampling.md)). Lo fa solo finché
Settings > AUDIO > **Sample rate** è 44.1 kHz: a 48 o 96 kHz sente silenzio. Anche
con **Resample** o una traccia come sorgente sente silenzio, e gli effetti
sull'ingresso non sono in quello che sente.

I grandi sintetizzatori fatti per il Move, come Helm, Vial e Surge XT, possono
usare quasi tutta la potenza dell'MPC: se il suono si interrompe, suona meno note
o [congela la traccia](tracks.md#congelare-una-traccia).

### Webstream

Webstream cerca su YouTube, SoundCloud, archive.org e Freesound, scava tra i
dischi di Discogs, e suona quello che trova. Ha bisogno di Python per ogni ricerca
e ogni riproduzione, e l'MPC non ce l'ha, quindi Webstream arriva con un Python
suo: installarlo installa anche quel Python, nella sua cartella sulla scheda. I
suoi **Details** dicono cosa arriva con lui: circa 26 MB in più da scaricare, e
circa 41 MB sulla scheda. Aggiornare Webstream scarica di nuovo quel Python;
rimuovere Webstream lo rimuove. Perfect'OS lo prepara una volta, mentre installa,
quindi l'installazione dura un po' più del download. Prepararlo usa per un momento
circa 160 MB della memoria dell'MPC, oltre ai 300 MB che Perfect'OS tiene liberi;
se non ci sono, l'installazione si ferma con **Not enough memory to prepare its
Python**: riprova con meno moduli e plug-in caricati.

Un Webstream installato da un Perfect'OS precedente, o copiato sulla scheda, non
ha Python: si carica, ma non può cercare né suonare. La sua riga lo dice: fai clic
su **Install again**.

Webstream ha bisogno di internet del computer (vedi
[Condividere internet del computer](#condividere-internet-del-computer)) mentre
cerca e suona: raggiunge i siti in cui cerca e, mentre si installa, GitHub, da dove
viene il suo Python. Anche installato da un file, scarica il suo Python, quindi
condividi prima internet.

Due delle sue fonti hanno bisogno di una chiave tua, gratuita, scritta nelle
impostazioni del modulo: nella scheda **Get more**, sotto **Schwung**, fai clic su
**Details** nella riga di Webstream e scrivila sotto **Settings**, poi fai clic su
**Save**. Perfect'OS la tiene sulla scheda SD, nella cartella `secrets` di
Webstream, e non la mostra più; **Clear** la cancella. Aggiornare Webstream la
conserva. Webstream la legge quando parte, quindi una chiave che salvi si usa dalla
prossima volta che Webstream viene caricato.

- **Crate Dig** ha bisogno di un token Discogs: senza, Discogs rifiuta le sue
  ricerche. L'aiuto di Webstream lo dice facoltativo, ma sull'MPC non lo è. Fanne
  uno su discogs.com, dopo l'accesso: **Settings**, **Developers**, **Generate new
  token**. Scrivilo sotto **Discogs Token**.
- **Freesound** ha bisogno di una chiave API. Chiedila, dopo l'accesso a
  freesound.org, su freesound.org/apiv2/apply, poi scrivila sotto **FreeSound API
  Key**.

YouTube, SoundCloud e archive.org non hanno bisogno di chiavi.

Webstream è grande: quando si carica, i suoi programmi (ffmpeg, il suo Python e gli
altri) vengono copiati nella memoria dell'MPC, circa 390 MB. Se mostra **Not enough
memory for it**, vedi
[Quando un modulo non si carica](#quando-un-modulo-non-si-carica).

### Dove i moduli tengono i loro file

I moduli, e tutto quello che salvano, sono sulla scheda in `PerfectOS/Schwung`, mai
nella memoria interna dell'MPC. Senza una scheda non si installa niente.

| Cartella | Contenuto |
| --- | --- |
| `PerfectOS/Schwung/modules/` | I moduli, una cartella ciascuno, in `sound_generators`, `audio_fx` e `midi_fx` |
| `PerfectOS/Schwung/presets/` | Quello che salvi in **My Presets** di un modulo, una cartella per modulo |
| `PerfectOS/Schwung/UserData/` | Quello che i moduli tengono accanto a Schwung sul Move, come `UserLibrary` |
| `PerfectOS/Schwung/` | Impostazioni e dati salvati dai moduli, in `config`, `cache` e altre cartelle |

Un modulo che ha bisogno di file tuoi (banchi di suoni, copie di ROM, campioni) lo
dice sulla sua riga nella scheda, con la cartella in cui vanno: la sua cartella
propria, `PerfectOS/Schwung/modules/<kind>/<module>/`. Quando è installato, **Open
the folder in Files** apre quella cartella nella scheda **File**. Copia lì i file,
oppure con SD card access o con la condivisione dei file. I moduli che leggono la
User Library del Move la trovano in `PerfectOS/Schwung/UserData/UserLibrary`.

### Cosa non va sull'MPC

- **Move only**: i moduli di tipo tool e overtake prendono il controllo dei pad,
  degli step e dello schermo del Move. La scheda li elenca alla fine, sotto **Move
  only**, e non li installa.
- **Can't run here**: alcuni moduli lo mostrano sulla loro riga, con il motivo, per
  esempio uno che manda in crash Perfect'OS, che ha bisogno di una parte del Move
  che l'MPC non ha, o che ha bisogno di uno Schwung più nuovo di quello di
  Perfect'OS. La scheda non li installa. Structor, StreamRTSP e AirPlay sono tra
  questi. L'MPC non ha Avahi, di cui AirPlay ha bisogno.

### Quando un modulo non si carica

La scelta dei plug-in mostra attenuato un modulo che non si può caricare, con il
motivo. Un modulo che non si apre mostra **WON'T OPEN** sulla sua pagina, con il
motivo. Uno slot il cui modulo non è più sulla scheda mostra **NOT INSTALLED**,
sulla pagina FX, sulla pagina MIDI FX e sulla pagina propria del modulo. **WON'T
OPEN** è per un modulo che c'è ma non si apre.

- **NOT INSTALLED**: la cartella del modulo non è sulla scheda, per esempio perché è
  stato rimosso, o la scheda è un'altra. Rimettila, o installalo di nuovo (vedi
  [Installare un modulo](#installare-un-modulo)), poi carica di nuovo il progetto.
  Intanto lo slot conserva le sue impostazioni.

- **Not enough memory for it**: un modulo viene copiato nella memoria dell'MPC quando
  si carica, e Perfect'OS tiene liberi 300 MB. La maggior parte dei moduli è piccola;
  Radio Garden prende circa 133 MB, Webstream circa 390 MB. Togli i moduli o i
  plug-in di cui il progetto non ha bisogno (un modulo caricato su due tracce è
  copiato una volta sola), poi sceglilo di nuovo.
- **Needs Schwung's v2 API**: il modulo è fatto per uno Schwung più vecchio. Cerca
  una sua versione più nuova.
- **No dsp library**: nella cartella del modulo manca il codice che fa il suono.
  Installalo di nuovo.

## Neural Amp Modeler

Il simulatore di amplificatore di Perfect'OS è l'effetto **Amp sim** nella
famiglia Dirt. Per le catture di amplificatori e pedali, il plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
arriva con Perfect'OS. Suona file `.nam` con una IR di cassa, e arriva senza
catture. Metti i file che suona in
`PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: catture `.nam`, in cartelle se vuoi.
- `IRs`: risposte all'impulso di cassa (`.wav`).

Perfect'OS crea entrambe le cartelle la prima volta che il plug-in si apre. I
file aggiunti dopo appaiono la volta successiva che si apre.

Caricalo come plug-in effetto su una catena di traccia. La sua prima riga è
**Model**, **Cab** e **Output**; gira **K1** o **K2** per scegliere un file.
La seconda riga è **Bass**, **Middle** e **Treble**. **Slim** imposta la
dimensione a cui suona una cattura A2: 0 (lite) gira in circa un sesto di un
blocco sull'MPC, quella piena costa circa quattro volte tanto. Perfect'OS la
lascia come l'hai impostata. Una IR di cassa più lunga di 8192 campioni viene
tagliata lì.

Il plug-in TONE3000 suona le sue catture di amplificatori alla dimensione che
dà il suo preset o il progetto salvato, lite o piena. La piena prende circa
tre volte il processore della lite e può scricchiolare. TONE3000 legge i suoi
preset da `.config/TONE3000/Presets` in `PerfectOS/Plugin Data`.

## Plugin Data

I plug-in salvano le loro impostazioni e i loro preset in
`PerfectOS/Plugin Data` sulla scheda, organizzata come una cartella home di
Linux. La maggior parte usa lì una cartella nascosta `.config`. Su un Mac,
premi Cmd-Shift-. nel Finder per mostrarla.

## Latenza e frequenza di campionamento

Perfect'OS compensa la latenza dei plug-in: le tracce, i bus e il MIDI
sequenziato in uscita sono ritardati per allinearsi al percorso più lento. Il
MIDI che suoni esce subito. La pagina **AUDIO** di Settings mostra la
compensazione (**PDC**). I plug-in Open MPC girano a 44.1 kHz. A 48 o 96
kHz Perfect'OS converte il loro audio, così suonano intonati a qualsiasi
frequenza. Come MIDI FX girano alla frequenza propria di Perfect'OS (vedi
[Plug-in MIDI FX](#plug-in-midi-fx)).

---

Previous: [Kit e campionamento](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Tracce strumento e MIDI](instrument-and-midi-tracks.md)
