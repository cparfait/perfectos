# Kit e campionamento

Previous: [Tracce](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-in](plug-ins.md)

Un kit ha 128 pad in 8 banchi (A–H). Ogni pad suona una regione di un
campione, o uno strumento campionato. Un progetto contiene tutti i campioni
che stanno in memoria. Quando la memoria è piena, un campione più lungo di 2
secondi suona invece dalla scheda. Uno più corto non viene caricato: il suo
pad resta muto e sullo schermo appare **Memory full**.

Per svuotare un pad, o per chiudere il buco che un pad vuoto lascia, vedi
[Cancellare e copiare](basics.md#cancellare-e-copiare).

## Stage su un kit

Premi **SAMPLE** per aprire Stage. Su un kit, Stage mostra le pagine
dell'ultimo pad che hai colpito. Colpisci un pad per modificarlo, oppure tieni
premuto **SAMPLE** e premi un pad per selezionarlo senza suonarlo.

| Tasto | Pagine |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-sui-kit) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Ogni traccia usa i tasti allo stesso modo: **B1** per la sorgente del suono,
**B2** per come suona, **B3** per dove va. Premi di nuovo il tasto acceso per
passare alla sua pagina successiva. Ogni traccia ricorda la sua ultima
pagina. Premi **SAMPLE** su Stage per tornare a **TRIM**. Premi **−** / **+**
per cambiare banco.

In Basic, un pad del kit ha le sette pagine dell'app originale e i suoi
effetti: **TRIM**, **TUNE** e **AMP ENV** su **B1**, **PLAY** su **B2**, e
**MIX**, **FX**, **FILTER** e **FILT ENV** su **B3**. I **MIDI FX** del kit
sono su **B2** dopo **PLAY**. Le altre pagine, e il filtro del kit su
**FILTER**, sono in Full (vedi [Basic e Full](settings.md#basic-e-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: inizio. **K2**: fine. **K3**: punto di loop.
- Dopo che giri **K1**–**K3**, gira la manopola per spostare quel punto a
  passi fini. Con lo zoom al massimo, un passo è un frame. Giralo in fretta
  per andare più lontano.
- **SHIFT** + **K1**–**K3**: zoom su quel punto.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (la forma
  d'onda cresce con lui). **SHIFT** + **B3**: Stems (vedi [Stems](#stems)).

La forma d'onda di un campione stereo mostra entrambi i lati, il sinistro
sopra il destro, su ogni pagina di Stage e su Chop.

**LAYERS**: fino a otto campioni su un pad. Un pad con uno strumento
campionato non ha la pagina **LAYERS** (vedi
[Strumenti campionati](#strumenti-campionati)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: il layer. La pagina ne mostra quattro alla volta e scorre. **K2** /
  **K3**: la velocity più bassa e più alta che lo suona.
- **SHIFT** + **K1**: come un colpo sceglie i layer: **Velocity** (suona ogni
  layer nell'intervallo), **Cycle** (il layer successivo a ogni colpo),
  **Random**, **Cycle hold** o **Random hold**, poi da **CC 1** a **CC 127**.
  Le scelte hold scelgono come Cycle e Random, ma mentre **NOTE REPEAT**
  ripete il pad, ogni ripetizione suona il layer scelto dalla prima finché non
  lasci.
- Con un **CC**, un controller MIDI sceglie il layer, per esempio un pedale
  di charleston sul CC 4 (la prima scelta **CC** dopo le scelte hold è CC 1;
  gira fino a **CC 4**). **K2** / **K3** (**CC LOW** / **CC HIGH**)
  impostano i valori del controller che suonano il layer, da 0 a 127. Quando
  scegli un **CC** per la prima volta e ogni layer suona ancora l'intero
  intervallo, l'intervallo viene diviso tra i layer in ordine: con quattro,
  0-31, 32-63, 64-95 e 96-127 (charleston chiuso, un quarto, metà e aperto).
  Finché il controller non si muove, suona il primo layer. Con **SEQ RECORD**
  acceso, il controller è registrato come una corsia **CC** su Motion e
  suona di nuovo con la clip.
- **SHIFT** + **K2** / **K3**: l'accordatura e il livello del layer.
- **SHIFT** + **B1** (**LOAD**): carica un campione sul layer. **SHIFT** +
  **B2** (**CLEAR**): toglie il layer.

**MIX**: **K1** livello (**LEVEL**), **K2** il livello del kit
(**KIT LEVEL**), **K3** panoramica.

**AMP ENV**: **K1** attack, **K2** decay (release nel modo Note On), **K3**
sensibilità alla velocity. Al 100 %, un colpo a velocity 64 suona 6 dB sotto
un colpo pieno, e i colpi più morbidi ancora più piano. **SHIFT** + **K2**
decide se il decay parte dall'inizio o dalla fine. Dall'inizio, un one shot
sfuma fino al silenzio durante il suo decay; il sustain è per il modo Note
On. **SHIFT** + **K1** imposta il sustain, **SHIFT** + **K3** il release (il
decay nel modo Note On).

**SENDS**: i send propri dell'ultimo pad. **K1** imposta il send del pad verso
il bus mostrato, **K2** seleziona il bus A–D, **K3** il ritorno del bus. I
send propri della traccia kit sono nel
[mixer](mixer-and-effects.md#sends). Il send di un pad è preso dopo i suoi Pad
FX, il suo livello e la sua panoramica, e segue il livello, la panoramica e il
mute del kit. I pad si accendono tanto quanto il loro send verso il bus
mostrato; i pad che non mandano niente restano scuri. Con Seq Record acceso,
girare il send di un pad scrive una corsia di quel pad. Vedi
[Send dei pad](mixer-and-effects.md#mandate-dei-pad) per un esempio.

![SENDS su un kit](../../images/screens/stagekitsends.png)

**FX**: gli effetti propri dell'ultimo pad (quattro slot), suonati prima della
catena della traccia. **K1**–**K3** regolano l'effetto in vista; tieni premuto
**SHIFT** per la sua seconda riga. **−** / **+** vanno all'effetto prima o
dopo e al **+**. Premi la manopola su un effetto per modificarlo sulla pagina
della catena del pad (ogni riga, e lo schermo proprio di un plug-in);
**SAMPLE** torna a Stage. Premila sul **+** per aprire la scelta degli
effetti: quando aggiungi un effetto, o premi **B1** (**BACK**), torni a
Stage. Tocca **MUTE** per spegnere o accendere l'effetto e **ERASE** per
toglierlo; **SHIFT** + **ERASE** lo copia. Sono i tasti FX del mixer (vedi
[FX](mixer-and-effects.md#fx)). La pagina della catena del pad in
[Catene di effetti](mixer-and-effects.md#catene-di-effetti) mostra la stessa
catena.

![FX su un kit: la catena propria del pad](../../images/screens/stagekitfx.png)

**TUNE**: **K1** semitoni, **K2** accordatura fine in cent (da −90 a +90),
**K3** Warp (Off, 50–200 %, o Seq per adattare il campione al tempo).
**SHIFT** + **K3** imposta il numero di battiti nel campione.

L'accordatore sotto la forma d'onda mostra la nota che suona un colpo del pad
e di quanti cent è lontano da quella nota (ambra stonato, verde entro 3 cent).
Premi **SHIFT** + **B1** (**TUNE**) per impostare **K2** in modo che quella
nota sia intonata; Undo (**SHIFT** + **−**) lo riprende. Un campione senza una
nota sola (una batteria, una frase, un accordo) mostra **No note**, e
**TUNE** non fa niente. Anche una traccia keygroup di un solo campione mostra
l'accordatore; uno strumento multicampionato no.

Su un pad tagliato su una parte del suo campione, l'accordatore legge solo
quella parte e la legge di nuovo quando sposti **START** o **END**. Due pad
che suonano parti diverse di un campione possono mostrare note diverse. 16
Levels, gli accordi e le tracce keygroup suonano poi da quella nota. Un pad
tagliato in una versione precedente mantiene lì la sua vecchia intonazione
finché non sposti **START** o **END** o premi **TUNE**.

![TUNE: l'accordatore legge La, 18 cent bemolle](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono o Poly, **K2** mute group, **K3** offset di partenza.
**SHIFT** + **K2**: Pad Link. **SHIFT** + **K3**: crossfade del loop. I pad
nuovi sono Mono: un nuovo colpo ferma l'ultimo del pad, anche in 16 Levels.
Metti Poly per suonare accordi. Uno strumento caricato su un pad vuoto è Poly.
Sotto la forma d'onda tre pannelli mostrano le impostazioni: **VOICES** una
testina per Mono, quattro per Poly; **MUTE GROUP** i pad del banco, i pad del
gruppo accesi e questo pad bianco; **OFFSET** un righello di un sedicesimo con
l'offset di partenza segnato.

**COLOUR**: i pad del banco, ognuno nel suo colore; l'ultimo pad che hai
colpito ha un anello. **K1** o la manopola cambia il colore di quel pad:
**Track** (il colore della traccia), uno di 16 colori, o **Kit** (il colore
con cui il pad è arrivato da un kit MPC; torna indietro fino alla fine della
lista per riaverlo). Colpisci un altro pad per colorarlo. I pad si accendono
nei loro colori su ogni pagina del kit.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: il kit segue il tempo del progetto. **K1** acceso o spento, **K2**
il modo (Beats, Tones o Tape), **K3** come segue l'intonazione. Seguono solo i
loop del kit, i campioni con un ritmo regolare; i colpi di batteria, anche
lunghi come un piatto, mantengono la loro velocità. Per adattare un pad senza
un ritmo regolare, imposta il suo Warp. La luce su **B2** è accesa mentre il
kit segue.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: il pad selezionato suona come una nuvola di grani. Ogni pad ha le
sue impostazioni Cloud. **K1** posizione, **K2** dimensione del grano, **K3**
densità. **SHIFT** + **K1** scan, **SHIFT** + **K2** spread, **SHIFT** +
**K3** Cloud acceso o spento. La luce su **B2** è accesa mentre il pad suona
come una nuvola.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: fino a quattro effetti che cambiano i colpi del kit mentre
suonano, o ne aggiungono di nuovi. Sono di tutto il kit, non dell'ultimo pad
(vedi [MIDI FX sui kit](instrument-and-midi-tracks.md#midi-fx-sui-kit)).

**FILTER**: il filtro del pad. **K1** cutoff, **K2** risonanza, **K3** tipo
(Off, Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Tieni premuto **SHIFT**
per il filtro del kit, un filtro dopo ogni pad del kit: **SHIFT** + **K1**
cutoff, **SHIFT** + **K2** risonanza, **SHIFT** + **K3** tipo (LPF2, BPF2,
HPF2). L'intestazione mostra **KIT** mentre tieni premuto **SHIFT**. La banda
sotto la forma d'onda disegna entrambi i filtri: quello che i potenziometri
regolano con una linea continua, l'altro tratteggiato. Il filtro del kit è in
Full.

![FILTER: il filtro del pad, il filtro del kit tratteggiato](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** attack, **K2** decay (release nel modo Note On), **K3**
profondità. **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay dall'inizio o
dalla fine, **SHIFT** + **K3** il release (il decay nel modo Note On).

## La pagina Pads

Tieni premuto **SAMPLE** su un kit per vedere **Pads**: il banco in vista, ogni
pad con la sua forma d'onda. Finché lo tieni premuto, premi un pad per
selezionarlo senza suonarlo, e gira **K1** intonazione, **K2** livello, **K3**
panoramica dell'ultimo pad. Tieni premuto **SHIFT** per vedere la tonalità del
progetto nell'intestazione. **B1**–**B3** aprono le pagine di Stage. Su
**Step Edit** e **Roll** l'editor resta in vista e l'intestazione nomina il
pad tenuto premuto.

![Pads](../../images/screens/pads.png)

## Caricare campioni

Premi **SAMPLE SELECT** su un kit per aprire il browser dei campioni.
Premilo di nuovo per chiuderlo. L'intestazione mostra il pad su cui si carica
un file (→ A09), l'ultimo pad che hai colpito.

Il browser si apre in cima alla scheda la prima volta. Dopo si apre dove
l'hai lasciato. I kit, i keygroup, le tracce audio e il resto conservano
ciascuno la propria cartella.

![Il browser dei campioni](../../images/screens/samples.png)

| Comando | Azione |
| --- | --- |
| Manopola, **−** / **+** | Scorri la lista. |
| **K1** (**JUMP**) | Salta lungo la lista. |
| **K2** (**END**) | Su un campione: apre la vista di taglio (vedi sotto). |
| Pressione della manopola | Apre una cartella, o carica il file sull'ultimo pad che hai colpito. Il pad mantiene le sue impostazioni. |
| **B1** | Esce da una cartella. In cima, **CANCEL** chiude il browser. |
| **B2** | **PREVIEW**: suona ogni file quando ci arrivi sopra, come **B2** su Chop. Perfect'OS ricorda questa impostazione quando riavvii. |
| **B3** | Passa tra la scheda (**CARD**) e i campioni di fabbrica dell'MPC (**INTERNAL**). Il tasto nomina l'altra unità. Ogni unità conserva la sua cartella e la sua riga. L'unità interna è in sola lettura. |
| Fader | Il livello dell'anteprima. Cambia anche il file che suona adesso. Perfect'OS ricorda il livello quando riavvii. |
| **SHIFT** + **B3** | **STAR**: mette la stella al file sotto il cursore, o gliela toglie. La luce del tasto mostra se ha la stella. |
| **SHIFT** + pad 1-15 | Carica il file sul pad vuoto successivo. Finché **SHIFT** è tenuto premuto, quel pad pulsa (**SHIFT** + Pad 16 apre comunque Project). |
| **ERASE** | Cancella dalla scheda il file o la cartella sotto il cursore. Perfect'OS chiede prima: **B3 DELETE**, **B1 CANCEL**. In **STARRED** o **RECENT**: toglie il file da quella lista. Il file resta sulla scheda. |

### Tagliare un campione prima di caricarlo

La vista di taglio imposta l'inizio e la fine del campione sotto il cursore
prima che vada su un pad. Gira **K2** (**END**) su un campione per aprirla
sopra la lista. Lì **K1** è **START** e **K2** **END**, come su Trim, e **K3**
salta a un altro file. Mostra l'intero campione e, sotto, una vista più
ravvicinata attorno al punto che hai girato per ultimo. Il file sulla scheda
non cambia: il pad riceve l'inizio e la fine.

![Tagliare nel browser](../../images/screens/samples-trim.png)

1. Vai su un campione e gira **K2** (**END**). Poi **K1** (**START**) sposta
   l'inizio.
2. Gira la manopola per spostare quel punto a passi più fini.
3. Premi la manopola per caricare il campione sull'ultimo pad che hai colpito,
   con il suo inizio e la sua fine impostati. **SHIFT** + pad 1-15 lo carica
   sul pad vuoto successivo.

Con **PREVIEW** acceso, la parte che tieni suona una volta ogni volta che ti
fermi di spostare **START**. Ogni volta che ti fermi di spostare **END**,
suona il suo ultimo secondo.

Finché la vista di taglio è aperta, un pad suona la parte che tieni, non il
suo suono, e diventa il pad su cui carica la pressione della manopola. Se è
aperta da **LOAD** di Layers, il campione va sul layer corrente di quel pad.
Con **SEQ RECORD**, 16 Levels, Note Repeat o l'arp accesi, i pad suonano come
sempre.

| Comando | Azione |
| --- | --- |
| **K1** / **K2** | Inizio e fine. Nella lista **K2** apre la vista di taglio. |
| **SHIFT** + **K1** / **K2** | Zoom sull'inizio o sulla fine, come su Trim. Entrambi aprono la vista di taglio. |
| **K3** (**JUMP**) | Passa a un altro file. La vista di taglio si chiude. |
| Manopola | Sposta il punto girato per ultimo, a passi più fini. |
| Pressione della manopola | Carica il campione tagliato sull'ultimo pad che hai colpito. |
| Pad | Suona la parte che tieni. Il pad diventa quello su cui carica la pressione della manopola. |
| **SHIFT** + pad 1-15 | Carica il campione tagliato sul pad vuoto successivo. |
| **−** / **+** | Passa a un altro file. La vista di taglio si chiude. |
| **B1** | Chiude la vista di taglio senza caricare. |
| **ERASE** | Riporta l'inizio e la fine all'intero campione. **ERASE** + **K1** o **K2**: solo quello. |

In una cartella, i kit MPC vengono per primi, poi gli strumenti, poi le
cartelle, poi i campioni.

Le prime due righe di `PerfectOS/Samples`, e della cartella in cima alla
scheda, sono **STARRED** e **RECENT**. Ognuna mostra quanti file contiene.
Premere ne apre una come una cartella; **B1** torna indietro.

- **STARRED**: i file a cui hai messo la stella, per nome. Un file con la
  stella mostra una stella in ogni cartella.
- **RECENT**: gli ultimi 16 file che hai caricato dal browser, dal più nuovo.

Ogni riga mostra la cartella in cui si trova il suo file. Un file cancellato o
spostato sulla scheda viene lasciato fuori. Perfect'OS conserva le due liste in
`PerfectOS/Starred.txt` e `PerfectOS/Recent.txt`. Premere su un file MIDI
(un'icona di nota, **MIDI**) mette le sue note sulla clip della traccia al
posto delle note che ci sono.

**ERASE** cancella per sempre; l'annullamento non riporta un file.

- Una cartella se ne va con tutto quello che contiene.
- Un file di traccia MPC 3 (`.xty`) o un programma se ne va con la sua
  cartella di dati, quindi un keygroup campionato in automatico se ne va per
  intero. Per cancellarne uno, premi **ERASE** sulla sua cartella in
  `PerfectOS/Samples/Keygroups`, o sul suo `.xty` al suo interno.
- Un file che il progetto aperto usa non viene cancellato (**IN USE**).
  Toglilo prima dal suo pad o dalla sua traccia, o apri un altro progetto.
- Si possono cancellare solo i file sulla scheda, e non le cartelle in cima
  alla scheda né niente nella cartella `PerfectOS` fuori da
  `PerfectOS/Samples`. I plug-in si cancellano nella scelta dei plug-in, i
  progetti sulla pagina Project.

Metti i tuoi campioni in `PerfectOS/Samples` sulla scheda, o in qualsiasi
altro posto su di essa. Perfect'OS legge file WAV (16, 24 o 32 bit), MP3,
FLAC, Ogg Vorbis e AIFF, a qualsiasi frequenza di campionamento. Un campione
può durare fino a 6 ore. Uno più lungo di 10 secondi suona dalla scheda, non
dalla memoria: un WAV direttamente dal suo file, un MP3, FLAC, Ogg o AIFF da
un WAV che Perfect'OS ne ricava in `PerfectOS/Cache` sulla scheda. Fare quel
WAV richiede un momento la prima volta che il campione si carica; i
caricamenti successivi lo riusano. Il tuo file non cambia. Senza una scheda, o
senza spazio su di essa, un MP3, FLAC, Ogg o AIFF lungo viene letto in
memoria per intero. Le righe MP3, FLAC, Ogg e AIFF mostrano il loro formato a
destra. Una riga con un chip di pad è un campione che questo kit suona già.
Perfect'OS scrive in `PerfectOS/Samples` anche le registrazioni e le
modifiche. Perfect'OS non crea cartelle in cima alla scheda: tutto quello che
scrive è in `PerfectOS`.

Le versioni più vecchie tenevano i campioni in una cartella `Samples` in cima
alla scheda. Quelli si caricano ancora. Per mettere in ordine la scheda,
sposta quello che c'è dentro in `PerfectOS/Samples`: i progetti trovano
allora i loro campioni nel posto nuovo.

Per spostare campioni senza togliere la scheda, collega l'MPC a un computer
con USB-C e apri **http://perfectos.local** mentre Perfect'OS gira. Su
**File**, apri una cartella, poi trascina i file sulla lista o premi
**Carica**. Premi un campione per sentirlo nel browser, la freccia per
scaricarlo, il cestino per cancellarlo. **Cartella** crea una nuova cartella.
**Cartella kit** invia un'intera cartella, e lo `.zip` di un kit o
un'espansione MPC (`.xpn`) si può decomprimere strada facendo (vedi
[Inviare un kit dalla pagina web](projects-and-files.md#inviare-un-kit-dalla-pagina-web)).

## Strumenti campionati

Per suonare uno strumento sui tasti, crea per lui una
[traccia keygroup](instrument-and-midi-tracks.md#tracce-keygroup). Su un kit,
il browser carica uno strumento su un pad. Ogni riga ha un'icona di tastiera e
il suo tipo a destra.

| Tipo | File |
| --- | --- |
| SFZ | `.sfz`, mostrato come **SFZ**. Le regioni scelte da un controller (`locc`, `hicc`, per esempio un charleston sul CC 4) lo seguono mentre suoni. |
| Programma keygroup MPC | `.xpm` (**XPM**), o `.xty` da MPC 3 (**XTY**) |
| Programma drum MPC | `.xpm`, `.xty` o il `.xtd` di un drum kit di MPC 3 (**XTD**), con un'icona di pad: premere apre **LOAD KIT** (vedi [Caricare i banchi di un kit MPC](#caricare-i-banchi-di-un-kit-mpc)) |
| Espansione MPC | `.xpn` con una freccia in giù: si installa in `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), con i suoi campioni nella stessa cartella |
| SoundFont | `.sf2` (**SF2**): si apre come una cartella di preset |
| DecentSampler | `.dspreset` (**DS**): si apre con i suoi controlli come li imposta il suo schermo |

![Strumenti nel browser](../../images/screens/samplesinstruments.png)

Uno strumento va in streaming dalla scheda. Uno fatto di file WAV si apre
subito: i suoi file sono suonati così come sono. I campioni FLAC, Ogg, AIFF e
SoundFont sono decodificati in `PerfectOS/Cache` sulla scheda la prima volta,
e può volerci un po' per una libreria grande. Dopo, lo strumento si apre
subito.

Fino a 256 note di strumento, su tutte le tracce insieme, sono lette dalla
scheda contemporaneamente. Oltre, una nota nuova prende il posto della nota
più vecchia già rilasciata, che sfuma.

Su un pad strumento, la pagina **TRIM** di Stage mostra **ZONES**: le zone di
tasti e di velocity dello strumento sopra una tastiera. Il tasto che suoni
seleziona la zona. **K1** seleziona una zona, **K2** la accorda e **K3**
imposta il suo livello, solo per questo pad. Se lo strumento chiede qualcosa
che Perfect'OS non suona, viene nominato su questa pagina.

Uno strumento ha i suoi layer di velocity nelle sue zone, quindi un pad
strumento non ha la pagina **LAYERS**: **B1** scorre **ZONES**, **TUNE** e
**AMP ENV**. Caricare uno strumento su un pad toglie i layer del pad.

![ZONES su uno strumento](../../images/screens/triminstrument.png)

Per suonare uno strumento intonato su un kit, usa **16 LEVELS** con il tipo
Scale o Tune (vedi [16 Levels](#16-levels)). Finché 16 Levels è acceso, una
tastiera MIDI suona lo strumento con il **TUNE** del pad: C4 (tasto 60) lo
suona come lo suona il pad. In Zones, la tastiera lo suona alla sua
intonazione reale, come fanno i pad.

Un progetto salvato prima delle tracce keygroup apre il pad strumento di ogni
kit come una traccia keygroup a sé, con le sue note. Un pad di un programma
drum MPC resta sul suo kit.

## Espansioni e copertine

Il browser mostra la copertina delle espansioni MPC, e di altre librerie di
suoni che hanno un'immagine.

In `PerfectOS/Samples/Expansions` mostra un'espansione alla volta: la sua
copertina, il suo nome, il suo autore, e quanti kit (icona di pad) e keygroup
(icona di tastiera) contiene. I puntini mostrano dove sei nella cartella. Gira
la rotella **Data** per scorrerle, e premi **Push** per aprirne una.
Un'espansione senza un'immagine mostra le sue iniziali. Un `.xpn` non ancora
installato mostra la sua copertina con una freccia in giù: **Push** lo
installa.

Qualsiasi altra cartella mostra la stessa vista quando almeno metà delle sue
righe sono espansioni (cartelle con un `Expansion.xml`, o file `.xpn`), quindi
anche i pacchetti tenuti in una cartella tua, come `Packs`, mostrano le loro
copertine. Una cartella di campioni con un'espansione in mezzo resta una
lista.

![La cartella Expansions](../../images/screens/samplesexpansions.png)

Su una traccia keygroup, le espansioni con keygroup vengono per prime, e in una
cartella i programmi keygroup vengono prima dei kit. Su qualsiasi altra
traccia, vengono prima i kit. Settings > SCREEN > **Expansions** decide
l'ordine delle espansioni: **Track type** (come sopra), **Name**, o **Maker**
(l'autore nell'`Expansion.xml` dell'espansione, poi il nome). Track type e
Maker richiedono che ogni espansione sia letta una volta: la prima volta che
una cartella si apre, è elencata per nome. Perfect'OS legge ogni programma per
distinguere un kit da un keygroup, quindi non importa come l'espansione si
chiami.

Dentro un'espansione, una fascia della sua copertina corre sopra la lista. Le
cartelle al suo interno mostrano la stessa fascia.

![Dentro un'espansione](../../images/screens/samplesexpansion.png)

Con il cursore su un `.xpn` in qualsiasi altra cartella, una scheda sotto la
sua riga mostra la sua copertina, il nome, l'autore, i programmi e la
dimensione prima che lo installi.

![Un'espansione prima di essere installata](../../images/screens/samplesxpn.png)

La copertina appare anche su **LOAD KIT**, accanto ai dati di un keygroup su
**ZONES**, e sulle righe di **STARRED** e **RECENT**, dove prende il posto del
nome della cartella. **Screensaver art** di Settings può farla rimbalzare per
lo schermo (vedi [Settings](settings.md#salvaschermo)).

Da dove viene una copertina:

| Cosa | La sua copertina |
| --- | --- |
| Un'espansione | L'immagine che nomina il suo `Expansion.xml`, altrimenti qualsiasi JPEG, PNG o GIF nella sua cartella principale |
| Qualsiasi altra cartella | Un'immagine chiamata `cover`, `folder` o `artwork` (`.jpg`, `.png` o `.gif`) |
| Un preset DecentSampler | La sua immagine di sfondo; una cartella di preset prende quella del primo |
| Un file | La copertina della sua cartella, o quella di una cartella sopra di essa dentro `PerfectOS/Samples` |

## Banchi

Un file di banco salva banchi del tuo kit, con le impostazioni e gli effetti
dei suoi pad: un banco di 16 pad, più banchi, o ogni banco riempito. I file di
banco sono salvati in `PerfectOS/Samples/Banks`.

### Salvare i banchi

1. Apri il browser dei campioni e premi **SHIFT** + **SAMPLE SELECT**.
   **SAVE BANK** si apre con il banco in vista scelto.
2. Per aggiungere un banco, gira sul suo riquadro e premi. Premi di nuovo per
   lasciarlo fuori.
3. Gira su **SAVE** e premi. Dai un nome al file e premi **B3** (**SAVE**).

| Riquadro | Cosa fa |
| --- | --- |
| **SAVE** | Salva in un solo file i banchi scelti sotto. |
| **WHOLE KIT** | Salva in un solo file ogni banco riempito del kit. |
| **BANK A** a **BANK H** | I banchi del tuo kit. Premere sceglie un banco o lo lascia fuori. Un banco vuoto non si può scegliere. |

Un kit con un solo banco riempito va direttamente al nome. **B1** (**BACK**)
chiude la scheda senza salvare.

### Caricare i banchi

- Un file di un banco: seleziona il banco con **PAD BANK**, poi premi la
  manopola sul file del banco (l'icona dei layer impilati) nel browser.
  Sostituisce il banco in vista.
- Un file di più banchi: premi la manopola su di esso. Si apre **LOAD KIT**, e
  ogni banco del file va nel banco da cui era stato salvato (`from A`,
  `from B`). Cambia i riquadri come per un kit MPC (sotto), poi gira su
  **LOAD** e premi. **WHOLE KIT** mette ogni banco del file nel suo banco e
  svuota gli altri banchi del tuo kit.

Un banco da un file sostituisce tutti i 16 pad del banco in cui va.

Un file di banco contiene i nomi dei suoi campioni, non i campioni. Quando uno
non è più dov'era, Perfect'OS cerca sulla scheda un file con lo stesso nome, come
per un progetto (vedi
[Campioni spostati prima](projects-and-files.md#campioni-spostati-prima)). Un
campione che non è più sulla scheda resta muto.

Su un kit senza ancora suoni, **LOAD KIT** si apre su **WHOLE KIT**: premi di
nuovo per caricarlo tutto, oppure scegli dei banchi. Un kit MPC con un solo
banco riempito si carica subito.

![File di banco nel browser](../../images/screens/banks.png)

### Caricare i banchi di un kit MPC

**LOAD KIT** mette i banchi di un programma drum MPC (`.xpm` o `.xty`, un'icona
di pad nel browser) nei banchi del tuo kit. Si caricano solo i pad riempiti del
programma: gli altri pad e banchi del tuo kit restano come sono.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Seleziona il banco C con **PAD BANK**.
2. Premi **SAMPLE SELECT**, vai sul kit MPC e premi la manopola. Si apre
   **LOAD KIT**. **BANK C** dice `from A · 16 pads`: il primo banco riempito
   del kit va nel banco in vista.
3. Per aggiungere il banco B del kit come tuo banco D, gira su **BANK D** e
   premi finché dice `from B`.
4. Gira su **LOAD** e premi (o premi **B3**, **LOAD**, da qualsiasi
   riquadro). **B1** (**BACK**) chiude la scheda e non carica niente.

L'intestazione mostra i banchi riempiti del kit e quanti pad ha ognuno. Gira
la manopola per spostarti tra i riquadri; premila per premerne uno.

| Riquadro | Cosa fa |
| --- | --- |
| **LOAD** | Mette nel tuo kit i banchi scelti sotto, come un solo annullamento. |
| **WHOLE KIT** | Carica l'intero programma come il kit della traccia, con i colori e i send dei suoi pad, al posto di ogni pad che hai. |
| **BANK A** a **BANK H** | I banchi del tuo kit. Premere scorre i banchi riempiti del programma, poi nessuno. |

Un riquadro in rosso sostituisce pad che hai già. **B1** (**BACK**) chiude la
scheda senza caricare.

Alcuni kit MPC distribuiscono i layer di velocity di un suono su più pad
collegati. Un pad collegato nello stesso banco diventa il **Pad Link** del pad
sulla pagina **PLAY**. I pad collegati in altri banchi cedono i loro layer al
primo pad, con la loro accordatura, il loro volume e la loro panoramica, così
tutti i layer suonano da quel pad. Un pad collegato in un altro banco con un
filtro, un inviluppo o dei send diversi viene lasciato fuori.

### I send effect di un kit

Un pad può mandare a un bus (da **A** a **D**) o suonare in un submix. Quando
carichi un kit così da un altro progetto o da un file di banco, gli effetti di
quei bus e submix arrivano con lui, con i loro livelli, EQ e compressore.

- Arrivano solo i bus e i submix che i pad caricati usano.
- Se il tuo progetto ne ha già uno uguale, i pad usano quello. Se no, va in un
  bus o submix libero, e i send dei pad lo seguono. Libero vuol dire che non
  ha effetti e che niente nel progetto lo usa.
- Se nessuno è libero, gli effetti del tuo progetto restano come sono. I pad
  suonano senza quell'effetto, e un messaggio dice quanti (`2 pads dry`).
- I plug-in su quei bus e submix non arrivano (`Plug-ins left out`).

Un solo **UNDO** riprende il kit e i suoi effetti.

Per caricare un kit senza di loro, premi **B2** (**SEND FX**) su **LOAD KIT**:
la sua luce si spegne. I pad mandano allora ai bus del tuo progetto. Il tasto
c'è solo quando il kit ha questi effetti.

![LOAD KIT con SEND FX](../../images/screens/samplesloadkitfx.png)

I file di banco hanno gli effetti se li hai salvati con questa versione o con
una successiva.

### Il tempo del kit

Quando carichi un kit, Perfect'OS imposta il tempo del progetto su quello del
kit, così la sua demo suona alla velocità per cui è stata fatta.
L'intestazione dice, per esempio, **Tempo 92 BPM, as the kit**.

- Il tempo viene prima dal nome del kit: un numero da 60 a 200 al suo interno,
  come in "Funk 92 BPM" o "Boom Bap 90". Se ce ne sono diversi, conta
  l'ultimo.
- Senza, Perfect'OS usa il tempo a cui è stato salvato il progetto del kit.
- Non cambia niente quando il kit non ha un tempo, quando il progetto suona già
  a quel tempo, o mentre il clock MIDI in ingresso guida il tempo (vedi
  [MIDI e sync](midi-and-sync.md)).

Per tornare al tuo tempo, impostalo di nuovo (tieni premuto **TAP TEMPO** per
la pagina Tempo, oppure tieni premuto **SEQ** e gira la manopola).

## Chop

Premi **CHOP** per tagliare a fette il campione dell'ultimo pad. I pad suonano
le fette: tocca un pad per suonare la sua fetta e selezionarla. Con Seq Record
acceso, le fette che tocchi vengono registrate (vedi
[Registrare le fette](#registrare-le-fette)). Premi di nuovo **CHOP** per tornare
a **TRIM**. Chop non funziona su uno strumento campionato.

![Chop](../../images/screens/chop.png)

| Comando | Azione |
| --- | --- |
| **K1** / **K2** | Inizio / fine della fetta selezionata. |
| **K3** | Tipo di chop: Threshold, Regions, Beats, Manual o Auto. Un campione senza ancora fette si apre sul tipo che hai scelto per ultimo. |
| **SHIFT** + **K3** | La quantità per quel tipo: soglia, numero di fette o divisione. Su Auto: **SLICES**. |
| Manopola | Sposta l'inizio della fetta selezionata a passi fini (la sua fine dopo **K2**). |
| **SHIFT** + manopola | Sposta quel taglio sul colpo successivo o precedente. |
| **−** / **+** | La fetta prima / dopo. |
| **SHIFT** + **K1** / **K2** | Zoom sull'inizio / sulla fine della fetta. |
| **PAD BANK** | Le 16 fette successive sui pad (A: 1–16, B: 17–32, fino a H). **SHIFT** + **PAD BANK**: le 16 prima. Sulla scheda **TO PADS**: il banco da cui partono le fette. |
| **B1** (**CANCEL**) | Esce da Chop e rimette le fette com'erano quando l'hai aperto, anche nel file WAV del campione. I pad non cambiano. **UNDO** riporta i tagli. Mentre **CLEAN** separa, **B1** lo annulla. Per tenere i tagli, esci con **CHOP** o con qualsiasi altra pagina. |
| **B2** (**PREVIEW**) | Accende o spegne l'ascolto di un taglio dopo che lo sposti. Il LED mostra acceso. Non su Auto, dove **B2** è **CLEAN**. |
| **B3** (**TO PADS**) | Premi: mette subito le fette sui pad, con la tua ultima scelta. Tieni premuto: apre la scheda **TO PADS** per scegliere Poly, Mono, Thru o Kit, il banco e la clip. |
| **SHIFT** + **B1** (**EXTRACT**) | Salva la fetta come nuovo file in `PerfectOS/Samples/Edits` e la mette sul pad vuoto successivo. **SHIFT** + **ERASE** fa lo stesso. |
| **SHIFT** + **B2** (**SPLIT**) | Divide la fetta in due. |
| **SHIFT** + **B3** (**MERGE**) | Unisce la fetta a quella prima. |
| **ERASE** + pad | Toglie una fetta: si unisce a quella prima (quella del pad 1 si unisce a quella dopo), e i pad dopo di lei scendono di uno. **ERASE** da solo toglie la fetta selezionata. |
| **ERASE** + **CHOP** | Toglie ogni taglio. |

Ogni taglio cade su un passaggio per lo zero, e ogni fetta sfuma in entrata e
in uscita per 2 ms, così le fette non fanno click. Se un taglio su un basso o
su un rumore fa ancora click, imposta una dissolvenza più lunga in Settings >
PADS > **Slice fade**.

Il pad di una fetta la suona con l'accordatura e il Warp del pad tagliato,
come la suona una volta che è su un pad. Una take Manual suona il campione alla
sua velocità.

Con più di 16 fette, i pad mostrano il banco della fetta selezionata. Le luci
dei banchi e l'intestazione (**BANK B**) mostrano quale. Selezionare una fetta
con **−** / **+** sposta i pad sul suo banco.

### Correggere un taglio

1. Tocca il pad della fetta. Suona una volta e il suo inizio è selezionato: la
   linea più larga, con **START** in basso a sinistra.
2. Gira la manopola per spostare l'inizio. Lo schermo ingrandisce il taglio.
   Quando ti fermi, senti il taglio una volta, da poco prima di esso dentro la
   fetta (con **B2** **PREVIEW** acceso).
3. Per far saltare il taglio da un colpo all'altro, tieni premuto **SHIFT** e
   gira la manopola. I colpi sono i piccoli segni lungo il fondo della forma
   d'onda.

![Correggere un taglio, ingrandito](../../images/screens/chopfine.png)

- Per spostare la fine della fetta, gira **K2**. La manopola sposta allora la
  fine (**END**) finché non selezioni un'altra fetta. Senti l'ultimo secondo
  della fetta.
- Un salto resta tra i tagli ai due lati. Se da quella parte non c'è più
  nessun colpo, il taglio resta dov'è.
- Il pad successivo, **−** / **+** o **K1** / **K2** tornano a rimpicciolire.
  **SHIFT** + **K1** / **K2** impostano uno zoom tuo, che resta.

### Tipi di chop

**Chop Threshold**: taglia a ogni colpo forte almeno quanto la soglia
(0–100 %: più è alta, meno fette ci sono). Un colpo è un cambiamento nel
suono: una batteria, un charleston su una nota tenuta, o un cambio di accordo
allo stesso volume. Ogni taglio cade appena prima dell'attacco del colpo.

**Chop Regions**: taglia la regione in da 2 a 64 fette uguali.

**Chop Beats**: Perfect'OS trova il tempo proprio del campione e dove cadono i
suoi movimenti quando si carica. Beats taglia una fetta a ogni divisione: 1/16,
1/8, 1/4 (un movimento), 1/2, 1 battuta, 2 battute o 4 battute (una battuta
segue il tempo in chiave del progetto). Conta dal movimento più vicino
all'inizio della regione, quindi un attacco prima del primo movimento riceve
una fetta a sé. Un'introduzione o un finale libero senza un ritmo regolare
resta una fetta. Il tempo appare in alto a destra. Ogni taglio cade sul colpo
che c'è in quel punto, se ce n'è uno. Per tagliare sulla battuta, metti
l'inizio della regione vicino al primo movimento della battuta. Un campione
senza un ritmo regolare usa il tempo del progetto.

**Chop Auto**: Perfect'OS capisce che cos'è il campione e lo taglia di
conseguenza. Quello che ha trovato appare in alto a destra:

- **DRUMS**: un ritmo regolare guidato dalla batteria.
- **MUSIC**: un ritmo regolare guidato da note o accordi.

  Entrambi sono tagliati sui movimenti che Perfect'OS trova nel campione, ogni
  taglio sul colpo che c'è lì: a ogni movimento, ogni 2, 4, 8 o 16 movimenti,
  o a ottavi (ogni movimento, e il suo colpo più forte a metà strada verso il
  successivo), quello che si avvicina di più a **SLICES**. Appare anche il
  tempo.
- **SHOTS**: suoni singoli con silenzio in mezzo. Una fetta per ogni suono.
  Ogni fetta finisce dove finisce il suo suono, e il silenzio è lasciato
  fuori.
- **HITS**: qualsiasi altra cosa. Un taglio sui colpi più forti, distribuiti
  sulla regione, ad almeno 150 ms di distanza.

**SHIFT** + **K3** imposta **SLICES**: 8, 16 (all'inizio), 32 o 64, il numero
di fette a cui punta Auto. SHOTS fa sempre una fetta per ogni suono. Nessuna
fetta è più corta dell'80 % di un ottavo (150 ms dove non c'è un movimento
regolare), e Auto tiene i suoi tagli a quella distanza dai tagli fatti a mano.

**B2** (**CLEAN**) su Auto trova i tagli sulla sola batteria del campione. La
prima volta, Perfect'OS separa il campione come fa **STEMS** (con **BEST**
spento: circa 15 secondi per 13 secondi di suono); l'intestazione mostra
**SEPARATING** e il tempo rimasto, e **B1** (**CANCEL**) lo annulla. Poi
l'immagine mostra lo stem della batteria e i tagli sono trovati su di esso,
quindi contano anche i colpi sotto gli accordi o una voce. I pad suonano
comunque il campione, e **KIT** dispone lo stem della batteria. Premi di nuovo
**B2** per tagliare dal campione. I quattro stem restano in
`PerfectOS/Samples/Stems`.

Un chop contiene al massimo 128 fette: se un tipo ne richiede di più,
l'ultima fetta arriva fino alla fine, e Perfect'OS lo dice.

### Chop Manual

Manual taglia dove tocchi i pad mentre il campione suona.

![Una take Manual](../../images/screens/chopmanual.png)

1. Metti **K3** su Manual. I tagli fatti dagli altri tipi vengono tolti; i
   tuoi tagli a mano restano (vedi [Tagli a mano](#tagli-a-mano)). Senza tagli, il
   pad 1 lampeggia in rosso. Per ricominciare su un chop con dei tagli, premi
   **ERASE** + **CHOP**.
2. Tocca il pad 1. Il campione suona e il pad 2 lampeggia in rosso.
3. Tocca il pad rosso a ogni colpo su cui vuoi tagliare. Il rosso passa al
   pad successivo. Dopo il pad 16 i pad passano al banco B e il suo pad 1
   lampeggia in rosso, fino al banco H (128 fette).
4. Lascia suonare il campione fino alla fine. La take è finita e i pad suonano
   le fette.

- Mentre la take suona, taglia solo il pad rosso. Ogni taglio si sposta sul
  colpo più forte appena prima del tuo tocco.
- Tocca un pad acceso per tornare indietro: il campione suona di nuovo da
  quella fetta, e i tagli dopo di essa vengono tolti.
- Per fermare una take prima della fine, premi un altro tasto, gira un
  potenziometro o esci da Chop. Il rosso resta sul pad successivo: toccalo per
  continuare a suonare dall'ultimo taglio.
- Undo (**SHIFT** + **−**) riprende un'intera take.

### Tagli a mano

Un taglio che fai o sposti con **K1**, **K2**, la manopola, **SHIFT** + **B2**
(**SPLIT**) o una take Manual è un taglio a mano. I tagli a mano restano
quando cambi il tipo di chop, la soglia, la divisione o il numero di fette.
Appaiono nel colore della traccia con una linguetta sopra. Un taglio che
togli con **ERASE** o con **SHIFT** + **B3** (**MERGE**) resta tolto. Dove un
taglio automatico cadrebbe proprio accanto a un taglio a mano, vince il taglio
a mano e non resta nessuna scheggia. **ERASE** + **CHOP** toglie anche i tagli
a mano.

### Fette sui pad

Premi **B3** (**TO PADS**) per mettere subito le fette sui pad, con la scelta
che hai fatto l'ultima volta, dal primo pad vuoto. Stage si apre e un
messaggio dice dove sono andate, quante e come suonano, come **B01 · 12
POLY**; con **CLIP** acceso, la clip scritta al posto di come suonano: **B01 ·
12 → A2**. **UNDO** lo riprende. Per scegliere prima, tieni premuto **B3**:

1. Tieni premuto **B3** (**TO PADS**). La scheda mostra il numero di fette e il
   primo pad vuoto su cui vanno, come **from A05**. Parte dalla tua ultima
   scelta.
2. Per partire da un altro banco, premi **PAD BANK** (**SHIFT** + **PAD BANK**
   per il banco prima). La scheda mostra il primo pad vuoto dal pad 1 di quel
   banco, come **from C01**.
3. Gira la manopola su **POLY**, **MONO**, **THRU** o **KIT**:
   - **POLY**: le fette suonano una sopra l'altra.
   - **MONO**: una fetta alla volta. Le fette condividono un mute group.
   - **THRU**: una fetta alla volta, e ognuna continua fino alla fine della
     regione, così il pad di una fetta porta avanti il loop da lì.
   - **KIT**: un pad per ogni suono. Le fette che suonano uguali (le casse di
     un break, per esempio) condividono un pad, che riceve la più lunga tra
     loro. Prima le casse, poi i rullanti, i charleston e il resto. I
     charleston condividono un mute group. Il riquadro mostra quanti suoni ci
     sono.
4. Premi la manopola. Le fette vanno sui pad vuoti da quel pad in poi, e Stage
   si apre.

I pad pieni vengono saltati: le fette girano attorno a loro. Senza nessun pad
vuoto dal banco in poi, la scheda mostra **FULL FROM C01** e resta aperta.

**B1** (**BACK**) chiude la scheda. MONO, THRU e i charleston di KIT usano il
mute group del pad tagliato, o il primo libero. Le fette messe sui pad
mantengono l'accordatura, il Warp, il mute group e le altre impostazioni del
pad tagliato. Con Warp su Seq e un numero di movimenti impostato, ogni fetta
mantiene il tempo che quei movimenti danno al pad tagliato, così suona alla
stessa velocità.

Il riquadro **CLIP** accende o spegne la clip (premi la manopola su di esso).
Quando è acceso, TO PADS scrive anche una clip con una nota per ogni fetta
dove cade, così **PLAY** ti restituisce il loop, ora su pad che puoi cambiare.
Con KIT, la nota di ogni fetta suona il pad del suo suono. La clip va nella
clip della traccia se è vuota, altrimenti nella prima vuota, che poi suona.
Le note seguono come suonano i pad: con Warp o Follow al tempo proprio del
loop, altrimenti come è stato registrato. Undo riprende in un solo passo i
pad, la clip e quale clip suona. Se Seq Record è acceso, TO PADS lo spegne
prima, così la registrazione è un passo a sé prima di lui.

### Registrare le fette

Puoi registrare le fette in una clip direttamente da Chop, come sull'MPC
Sample originale. I pad del kit restano come sono: nessun pad viene preso per
una fetta.

1. Seleziona il pad e premi **CHOP**.
2. Premi **SEQ RECORD**, poi **PLAY**.
3. Tocca i pad delle fette. Ogni fetta suona con il suono proprio del pad
   (accordatura, inviluppo, filtro, effetti) ed è registrata come una nota di
   quel pad. Una nota dura quanto tieni premuto il suo pad. **PAD BANK**
   raggiunge le fette 17–128.
4. Premi di nuovo **SEQ RECORD** per fermare la registrazione.

Mentre Seq Record è spento o il trasporto è fermo, i pad suonano solo le
fette, come prima. Durante una take Manual i pad tagliano ancora e non viene
registrato niente.

Una nota di fetta registrata suona la sua fetta come è adesso il chop.
Quando sposti un taglio con **K1**, **K2** o la manopola, le note su quella
fetta lo seguono. Su Step Edit e Roll la nota mostra il suo pad e la sua
fetta, come **A05 · 5**. Una nota di fetta su una fetta che il chop non ha più
è muta.

Cambiare il tipo o la quantità del chop, **SPLIT**, **MERGE**, **ERASE** +
pad e **ERASE** + **CHOP** cambiano quale parte del campione suona un numero di
fetta. Quando le note di fetta registrate usano le fette che cambierebbero,
Perfect'OS dice quante cambiano suono (`3 slice hits changed`), una volta a
ogni visita di Chop. Undo (**SHIFT** + **−**) riprende la modifica.

Un'esportazione MPC 3 mette ogni fetta che viene suonata su un pad libero del
kit e sposta lì le sue note, come farebbe TO PADS. Se il kit non ha più pad
liberi, le note suonano l'intero pad, e Perfect'OS dice quante.

### Le fette nel file WAV

Come sull'MPC, le fette appartengono al campione e sono salvate nel suo file
WAV. Perfect'OS salva lì anche il tipo di chop, la sua quantità e i tuoi tagli
a mano, così si conservano dopo un riavvio. Quando cambi le fette, Perfect'OS
le riscrive nel file WAV, così l'MPC e gli altri progetti che usano il file
vedono le stesse fette. Le fette fatte su un MPC si caricano con il file, da
un progetto MPC o dal browser dei campioni. Si aprono come un chop Manual,
con ogni taglio un taglio a mano. **CHOP** su qualsiasi pad di un campione
tagliato mostra le sue fette, con la fetta del pad selezionata. Un campione
che non è un file WAV conserva le sue fette solo finché il progetto è aperto.

Ogni fetta ha il suo inizio e la sua fine, quindi gli spazi tra le fette
restano. **K1** o **K2** sposta un bordo da solo attraverso uno spazio, e
sposta entrambe le fette dove due fette si toccano.

## Registrare un campione

Premi **SAMPLE RECORD** su un kit per aprire **Record**.

![Record](../../images/screens/record.png)

1. Usa **K1** per scegliere la sorgente, **K2** la lunghezza (Free, Seq, 1–16
   battute, o da 24 a 128 battute) e **K3** la soglia.
2. Tocca un pad, oppure premi la manopola per registrare sul primo pad vuoto.
   La registrazione parte alla soglia, o quando la clip ricomincia se la
   lunghezza è Seq. Per partire subito, premi di nuovo la manopola.
3. Tocca altri pad durante la take per tagliarla lì.
4. Per fermarti, tocca di nuovo il pad, premi **STOP** o premi la manopola.
   Per fermarti e aprire **TRIM**, premi **SAMPLE RECORD**.

Le take sono salvate in `PerfectOS/Samples/Recorded`. Con una scheda, una take
può durare fino a 6 ore; senza, 60 secondi. Con la lunghezza Free, una take
finisce anche da sola dopo un tratto di silenzio.

Su Record, **B1** (**MONITOR**) imposta il monitoraggio, **B2** (**FX**) apre
gli effetti dell'ingresso, e **B3** (**PRINT**) apre la scheda PRINT per
[congelare la traccia](tracks.md#congelare-una-traccia).

Record è anche la pagina degli ingressi. **SHIFT** + **SAMPLE** (Input Config,
come stampato) la apre; **SHIFT** + **SAMPLE** di nuovo torna indietro. Prima
di una take, e per un momento mentre giri **K1**, la pagina mostra gli
ingressi come prese: la sorgente in uso si illumina, con i suoi lati (MONO,
L + R, L, R) e una linea verso il meter. Dopo una take mostra la take. **K1**
sorgente: Mic, Rear (L, R o entrambi), USB (L, R o entrambi), Resample, o
qualsiasi traccia con un suono. **K2** lunghezza, **K3** soglia, **SHIFT** +
**K3** gain. Con una traccia come sorgente, **SHIFT** + **K1** la registra
**Post FX** (con la sua catena di effetti) o **Pre FX**. Su una traccia che
non è un kit i pad suonano la traccia.

Mentre Record aspetta, il pad su cui registra la pressione della manopola
pulsa. Con **SHIFT** tenuto premuto, pulsa il pad su cui va Audio Recall.
Una take su un pad che aveva un suono gli dà le impostazioni predefinite; il
messaggio dice **pad reset**, e **UNDO** le riporta.

- **B1** (**MONITOR**): Off, Auto o On. Senti l'ingresso forte quanto suonerà
  la take. Scegliere Mic mentre l'altoparlante suona imposta Monitor su Off;
  scegliere un'altra sorgente lo riporta a com'era. Con le cuffie o la line
  out collegate, Monitor resta com'è. Mentre il mic è monitorato,
  l'altoparlante tace.
- **B2** (**FX**): apre gli effetti dell'ingresso, fino a sei effetti e
  plug-in. Il LED è acceso finché ce n'è. Lì, **B1** (**RECORD**) torna,
  **B2** è **MONITOR** e **B3** (**REC WET**) registra le take con gli
  effetti. Vedi
  [Suonare una chitarra attraverso gli effetti](mixer-and-effects.md#suonare-una-chitarra-attraverso-gli-effetti).
- **SHIFT** + **B2** (**KNOB FX**): fa girare Knob FX sull'ingresso. Accende
  Knob FX se è spento. Con **SHIFT** tenuto premuto, il LED è acceso finché
  Knob FX si sente sull'ingresso. Lo senti mentre l'ingresso è monitorato, e
  viene registrato.

Il mic e gli ingressi posteriori non si possono usare insieme. Finché una
traccia MIDI usa gli ingressi posteriori, o un loop del Looper aspetta,
registra o sovraincide una take da essi, la sorgente Mic mostra **IN USE**, è
muta e non registra. Finché uno usa il mic e nessuno usa gli ingressi
posteriori, Rear mostra **IN USE** allo stesso modo. Un loop vuoto, che suona
o è fermo non tiene occupato il suo ingresso.

![Record prima di una take: gli ingressi](../../images/screens/inputconfig.png)

Per campionare una traccia di Perfect'OS, scegli **Track** come sorgente.
Durante la take i pad suonano quella traccia.

Su una traccia plug-in, keygroup o MIDI, **SAMPLE RECORD** registra invece quello
che suoni come note. Vedi
[Registrare uno strumento o una voce come note](instrument-and-midi-tracks.md#registrare-uno-strumento-o-una-voce-come-note).

## Audio Recall e Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): l'ingresso è sempre
  registrato in un buffer. Audio Recall mette l'ultima frase sul pad vuoto
  successivo all'ultimo pad che hai colpito (su Record, pulsa mentre
  **SHIFT** è tenuto premuto). Il buffer è lungo 25 secondi; imposta **Recall
  length** in Settings (**SAMPLING**) su 1, 2 o 4 minuti per averne di più.
  Un buffer più lungo prende più memoria (4 minuti a 48 kHz: circa 92 MB), e
  una nuova lunghezza fa partire il buffer vuoto. Su una traccia plug-in,
  keygroup o MIDI la frase diventa note in una clip.
- Con **Resample** come sorgente di Input Config, il buffer registra il mix
  prima di **MAIN VOLUME**: le clip che suonano, i cambi di effetti e di
  campioni mentre li fai, e un ingresso che monitori attraverso una traccia
  audio, un loop o l'ingresso **AUDIO** di una traccia MIDI. Il suono di un
  computer via USB-C c'è dentro solo con **USB-C in** su **Tracks**
  (Settings, **AUDIO**): **Direct** lo manda direttamente alle uscite.
- **Resample** (**SHIFT** + **Pad 11**, poi un pad): registra la clip
  selezionata con ogni traccia che suona sul pad che premi. Un pad che aveva
  un suono riceve le impostazioni predefinite (**pad reset**; **UNDO** le
  riporta). Sulla pagina Song, registra il brano. Su una traccia plug-in o
  MIDI, **SHIFT** + **Pad 11** apre invece **AUTO SAMPLE** (vedi
  [Auto sample di un plug-in](instrument-and-midi-tracks.md#auto-sample-di-un-plug-in)).
- **Trim Sample** (**SHIFT** + **Pad 13**): salva la regione del pad come
  nuovo file in `PerfectOS/Samples/Edits` e imposta il pad su tutta intera.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): salva il pad come nuovo
  campione per qualsiasi progetto. Scrivi un nome e premi **B3** (**SAVE**). Il
  file WAV va in `PerfectOS/Samples`, con un numero quando quel nome è già usato.
  I layer del pad, l'intonazione, il warp, gli inviluppi, il filtro, Cloud e i
  suoi effetti propri sono nel file, come se lo colpissi una volta a piena forza.
  Volume, panoramica e mandate no. Il pad non cambia. Il file di un pad in loop
  suona il loop due volte: riaccendi **LOOP** dove lo usi. Un pad più lungo di 2
  minuti viene salvato senza le sue impostazioni.

## Stems

Stems separa il campione di un pad in quattro nuovi campioni: la sua batteria,
il suo basso, la sua musica (tutti gli altri strumenti) e le sue voci.

1. Seleziona il pad e apri **TRIM**.
2. Premi **SHIFT** + **B3** (**STEMS**). La scheda STEMS mostra i pad vuoti su
   cui vanno gli stem, la lunghezza del campione e quanto dura il lavoro.
   **STEMS** nel Menu su Stage apre la stessa scheda.
3. **B2** (**BEST**) è acceso all'inizio: gli stem sono separati fino a
   16 kHz, in due passate. Spegnilo per un lavoro circa tre volte più veloce
   che separa fino a 11 kHz in una passata; le alte oltre quel limite sono
   distribuite come lo è la banda sotto di loro.
4. **K1** (**MAKE**) decide cosa ottieni. La scheda ricorda la tua scelta:
   - **4 stems**: batteria, basso, musica e voci, un pad ciascuno.
   - **Vocals + instr.**: le voci su un pad, e la batteria, il basso e la
     musica insieme sul successivo (la base strumentale).
   - **Vocals** o **Instrumental**: solo quello, su un pad.
   - **Drums + rest**: la batteria su un pad, e tutto il resto insieme sul
     successivo.
5. Premi **B3** (**SEPARATE**) o **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS che fa le voci e una base strumentale](../../images/screens/stemstwo.png)

Con **BEST** acceso, un campione di 13 secondi richiede circa 40 secondi e uno
di 60 secondi meno di 2 minuti; con lui spento, circa 15 e 40 secondi. Puoi
lasciare la scheda e continuare a suonare mentre il lavoro gira. Per fermarlo,
premi **B1** (**CANCEL**) sulla scheda.

Quando il lavoro è finito, gli stem sono sui pad vuoti successivi al pad del
campione. Ognuno suona come suona il pad del campione: lo stesso inizio, la
stessa fine, lo stesso loop, la stessa accordatura, lo stesso warp, lo stesso
inviluppo e lo stesso filtro, e le stesse fette in Chop. Suonate insieme, tutte
le parti restituiscono il campione. Un solo Undo le toglie tutte. I file sono
in `PerfectOS/Samples/Stems`.

Stems ha bisogno di un campione di un secondo o più e di un pad vuoto sulla
traccia per ogni parte. Non funziona su uno strumento campionato. **BEST** ha
bisogno di più memoria: quando un campione lungo non ci sta, l'avviso dice
**MEMORY FULL**, o **BEST OFF FITS** quando ci sta con **BEST** spento.

## 16 Levels

Tocca **16 LEVELS** per distribuire l'ultimo pad (o l'ultima nota di una
traccia plug-in) su tutti i 16 pad. Toccalo di nuovo per tornare indietro. 16
Levels non ha una pagina propria: la pagina in vista resta.

Tieni premuto **16 LEVELS** per impostarlo da qualsiasi pagina. I riquadri
mostrano **LEVELS** (il tipo) e i suoi due estremi, **LOW** e **HIGH**.

![Tenendo premuto 16 LEVELS: Velocity](../../images/screens/levels.png)

Gira **K1** mentre tieni premuto **16 LEVELS**, oppure premi **SHIFT** +
**16 LEVELS**, per scegliere il tipo:

- **Velocity**: ogni pad suona più forte, dal pad 1 al pad 16.
- **Filter** (kit): ogni pad apre di più il filtro.
- **Tune**: ogni pad suona un semitono più in alto. L'intonazione originale è
  sul pad 4.
- **Scale**: ogni pad suona la nota successiva della scala del progetto. **K2**
  (**ROOT**) imposta la tonica, **K3** (**SCALE**) la scala.
- **Zones** (un pad che contiene uno strumento): ogni pad suona un tasto che ha
  un suono nello strumento, il più basso sul pad 1, così uno strumento di
  batteria o percussioni ha ogni colpo su un pad. I tasti senza suono sono
  saltati. Con più di 16 tasti, tieni premuto **16 LEVELS** e premi **−** /
  **+** per i 16 successivi. Su uno strumento con un suono per tasto, come un
  drum kit, 16 Levels si apre in Zones quando era stato scelto Scale o Tune.
- **Chords**: ogni pad suona un accordo della progressione di accordi della
  traccia, con l'unico campione del pad a ogni nota dell'accordo. Tieni
  premuto **16 LEVELS** e gira la manopola per scegliere una progressione
  dalla scheda: quelle proprie di Perfect'OS in `PerfectOS/Progressions`, e i
  file `.progression` delle espansioni MPC. **K2** (**KEY**) sposta la
  progressione in un'altra tonalità e **K3** (**VOICING**) decide come sono
  distribuite le note. Un kit suona i primi 16 accordi; i pad senza accordo
  restano scuri. Su una traccia strumento gli accordi sono quelli del banco
  in vista, come sul layout Prog della pagina Keys.

Mentre tieni premuto **16 LEVELS**, **B1**–**B3** sono i suoi tasti. Cambiano
con il tipo:

| Tipo | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Qualsiasi tipo tranne Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** e **CHORDS** scelgono quel tipo e accendono 16 Levels, con una sola
  pressione.
- **FILE** elenca i file di progressione sulla scheda, una cartella alla volta:
  prima le sue cartelle, poi i suoi file. Si apre sulla cartella del file che
  la traccia suona. Gira la manopola su una cartella e premi, oppure premi
  **B3** (**OPEN**), per vedere cosa c'è dentro. **B1** (**BACK**) sale di una
  cartella; in cima chiude la lista e lascia la progressione com'era. Gira la
  manopola su un file e premi, oppure premi **B3** (**PICK**). Il file che la
  traccia suona ha una spunta. Le tue progressioni e le loro cartelle sono in
  cima, con **Progressions** (la cartella `Progressions` della scheda) e
  **Expansions**. Puoi lasciare **16 LEVELS** mentre la lista è aperta.
- **SET** fa un accordo tuo. Tocca il pad su cui va l'accordo. Poi **K1**
  (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 e così via) e **K3**
  (**INVERSION**) lo impostano; tocca il pad per sentirlo. **B3** (**DONE**)
  salva la progressione e aspetta il pad successivo. **B1** (**BACK**) rimette
  l'accordo com'era; premuto di nuovo esce da SET. Una traccia senza
  progressione ne inizia una nuova, chiamata Mine 1, Mine 2 e così via, in
  `PerfectOS/Progressions`. Una progressione di un'altra cartella viene salvata
  lì come copia.

Con Chords acceso, tenere premuto **16 LEVELS** mostra l'accordo di ogni pad,
disposto come i pad. Il primo chip dell'intestazione dice **CHORDS** su ogni
pagina finché i pad suonano accordi.

Per Velocity, Filter e Tune, **K2** (**LOW**) imposta il valore del pad 1 e
**K3** (**HIGH**) quello del pad 16. Tieni premuto **16 LEVELS** e premi
**−** / **+** per cambiare l'ottava in Scale, Tune e Chords. Lasciare dopo una
pressione lunga non accende né spegne 16 Levels.

In Scale e Chords, un campione che contiene una sola nota, come una nota di
basso, una nota cantata o una nota di sintetizzatore, suona da quella nota,
quindi il pad 1 suona la tonica della tonalità. Un colpo di accordo suona
dalla tonica del suo accordo. Perfect'OS trova la nota quando il campione è
caricato o registrato. Una batteria o una frase suona come se fosse un Do, come
i campioni dei progetti salvati con versioni più vecchie.

Finché 16 Levels è acceso su un pad del kit, una tastiera MIDI suona quel pad
su ogni tasto. Su un campione che contiene una sola nota, ogni tasto suona la
sua nota. Su altri campioni e su uno strumento, C4 (tasto 60) suona il
campione come lo suona il pad, con il **TUNE** del pad. In Zones, uno
strumento suona alla sua intonazione reale.

![Tenendo premuto 16 LEVELS: Scale](../../images/screens/levelsscale.png)

## Loop, inversione e Note On

Agiscono sull'ultimo pad da qualsiasi pagina:

- **LOOP**: il loop del pad. Ogni pressione passa al successivo: **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP**: inverte il pad.
- **SHIFT** + **CHOP**: passa tra Note On (suona finché è tenuto premuto) e
  One Shot.
- **SHIFT** + **Pad 15** (Warp): Time stretch o Pitch per il kit.

**On** suona fino a **END** e ricomincia dal punto di loop.

**Ping-pong** suona fino a **END**, torna indietro al punto di loop e riparte in
avanti. Quando gira non ha bisogno di dissolvenza incrociata, quindi **SHIFT** +
**K3** su **PLAY** è vuoto.

**Quantum** tiene la fine del suono. L'attacco e il decadimento suonano come
registrati, poi la coda continua al livello che aveva, finché il pad suona: finché
non lasci in modo Note On, finché non colpisci di nuovo il pad in One Shot. Usalo
per trasformare una nota di basso, un accordo o un piatto in un suono tenuto.

- **END** su **TRIM** decide dove si tiene la coda. Spostalo prima per una coda
  più forte e più brillante.
- Perfect'OS trova il loop da solo, e di nuovo quando sposti **START** o **END**.
  **TRIM** mostra come una fascia la parte tenuta. Il file del campione non
  cambia.
- Un suono senza una coda da tenere, come un colpo breve, mostra **No loop** e
  suona una volta. Lo stesso vale per un pad invertito e per uno con **CLOUD**
  acceso.
- Su un pad con più layer, si tiene solo il layer 1.

**TRIM** mostra il loop del pad in basso a sinistra: un anello per **On**, due
frecce per **Ping-pong**, **∞** per **Quantum**. Un progetto MPC 3 esportato da
Song ha questi ultimi due come loop semplici.

![TRIM: un loop Quantum tiene la coda](../../images/screens/trimquantum.png)

---

Previous: [Tracce](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-in](plug-ins.md)
