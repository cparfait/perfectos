# Mixer ed effetti

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI e sincronizzazione](midi-and-sync.md)

## Percorso del segnale

Ogni traccia suona attraverso la sua catena di effetti (sei slot), poi la sua
**striscia**: trim, un EQ a nove bande, un compressore e l'ampiezza. Poi il
suo livello e la sua panoramica. Una traccia va al master o a uno degli otto
**submix**, e invia ai quattro bus (A–D).

Un submix ha le stesse parti di una traccia: una catena, una striscia,
livello, panoramica, mute, solo e quattro mandate. Suona nel master. Ogni bus
ha la sua catena, una striscia e un livello di ritorno. Il master ha una
striscia, la sua catena (sei slot), il compressore master e **MAIN VOLUME**.

Un pad del kit può avere una sua catena di quattro effetti prima della catena
della traccia, e le sue mandate ai quattro bus (vedi
[Mandate dei pad](#mandate-dei-pad)).

L'ingresso che ascolti passa attraverso Knob FX (quando **KNOB FX** di Record
è attivo), la sua catena (sei slot) e la sua striscia. L'ingresso di una
traccia audio poi suona attraverso quella traccia, come le sue registrazioni:
i suoi effetti, la striscia, il livello, la panoramica e le mandate (vedi
[Ascoltare gli effetti della traccia](audio-tracks.md#ascoltare-gli-effetti-della-traccia)).
Qualsiasi altro ingresso si unisce al mix prima della catena del master. Vedi
[Suonare una chitarra attraverso gli effetti](#suonare-una-chitarra-attraverso-gli-effetti).

### Indicatori di livello

Le luci degli indicatori a destra dello schermo mostrano il mix, sinistro e
destro, prima di **MAIN VOLUME**. In Record e Input Config, e mentre una
registrazione aspetta o è in corso, mostrano invece l'ingresso. Si accendono
come sull'MPC Sample originale:

| Luce, dal basso | Si accende sopra |
| --- | --- |
| 1, verde | −24,1 dBFS |
| 2, verde | −12,1 dBFS |
| 3, verde | −6,1 dBFS |
| 4, gialla | −3,1 dBFS |
| 5, rossa | −0,1 dBFS |

Un livello si vede subito e ricade di 60 dB al secondo.

## Il mixer

Premi insieme **PAD FX** e **KNOB FX**, da qualsiasi pagina, per aprire il
mixer. È anche il pad 9 (**MIXER**) in **GO** del Menu.

![Il mixer](../../images/screens/mixer.png)

Il mixer si apre sulle strisce: ogni canale della riga affiancato, ciascuno
con il suo numero, un indicatore stereo, il suo fader e **M** o **S** quando
attivi. La striscia del canale scelto è accesa. Il suo nome si vede nel suo
colore accanto a **SELECT**.

I segni a sinistra di un indicatore sono distanti 6 dB, da 0 dB in alto a
−48 dB. Il segno a destra del fader di una traccia o di un submix è 0 dB.

Tieni premuto **+** per aprire la scheda del canale scelto. Tieni premuto
**−** per tornare alle strisce. Il mixer resta sulla vista in cui l'hai
lasciato finché Perfect'OS non riparte.

![La scheda](../../images/screens/mixercard.png)

La scheda è al centro. Le sue vicine sono strisce strette a sinistra e a
destra. La scheda mostra il nome del canale, **M** e **S**, il suo indicatore,
il suo fader, la sua panoramica e un blocco: quello che illumina **B1**–**B3**.
Sulle strisce, **K1**–**K3** impostano comunque il blocco illuminato.

| Tasto | Blocco | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: le quattro mandate, con il primo effetto di ogni bus. | Mandata A, B, C. **SHIFT**: panoramica, uscita, mandata D. |
| **B1** di nuovo | **FX**: la catena di effetti del canale. | I valori dell'effetto acceso. **SHIFT**: la sua seconda riga. |
| **B2** | **EQ**: le nove bande come una curva. **B2** di nuovo: le tre bande successive. | Le tre bande in uso. **SHIFT**: trim, ampiezza. |
| **B3** | **COMP**: la curva del compressore e la sua riduzione di guadagno. | Amount, ratio, speed. **SHIFT**: key, mix, gain. |

I puntini sotto un tasto sono le sue pagine; quello lungo è la pagina in
vista. Il blocco che scegli resta quando scegli un altro canale.

### Controlli

| Controllo | Fa |
| --- | --- |
| Pad | Scelgono un canale. Nessun suono. Una traccia vuota viene solo scelta: premi la manopola per le sue [schede di nuova traccia](tracks.md#fare-una-nuova-traccia). Lì **B1** (**CANCEL**) torna al mixer. |
| Manopola | Gira: sceglie il canale successivo. |
| Manopola (premi) | EQ o COMP: acceso o spento. FX: modifica l'effetto acceso nella sua pagina FX; sul **+**, la scelta dell'effetto. Una traccia vuota: le sue schede di nuova traccia. |
| **SHIFT** + manopola (premi) | Dà un nome alla traccia scelta (vedi [Dare i nomi](projects-and-files.md#dare-i-nomi)). |
| **−** / **+** | Scorrono il blocco acceso: SENDS e COMP la loro prima e seconda riga, EQ i suoi tre gruppi, FX i suoi effetti e il **+**. Agiscono quando lasci andare. |
| Tieni premuto **+** | La scheda. |
| Tieni premuto **−** | Le strisce. |
| **SHIFT** + **−** / **+** | Annulla / ripristina, come in ogni pagina. |
| Fader | Il livello del canale scelto. |
| **PAD BANK** | Le tracce, oppure i submix, i bus, l'ingresso e il master (vedi [Submix, bus, ingresso e master](#submix-bus-ingresso-e-master)). |
| **MUTE** | Come stampato. Tenuto premuto o fissato: un pad mette in mute il suo canale, **SHIFT** + pad lo mette in solo. **SHIFT** + **MUTE**: toglie ogni mute. In FX, un tocco spegne o accende l'effetto acceso. |
| **ERASE** + pad | Svuota quella traccia (un annullamento). |
| **ERASE** | In FX: toglie l'effetto acceso. **SHIFT** + **ERASE** lo copia. |
| **SHIFT** + **KNOB FX** | La pagina completa degli effetti del canale scelto. **B1** (**MIXER**) torna indietro. |

Un pad si accende nel colore del suo canale, luminoso quanto il suo livello.
Il pad del canale scelto è acceso al massimo; uno in mute è rosso.

In Basic, il mixer mostra **SENDS** con la sola mandata A, e **SHIFT** +
**K1** la panoramica. Non ci sono EQ, COMP, FX né submix (vedi
[Basic e Full](settings.md#basic-e-full)).

### SENDS

Ogni colonna è un bus: la quantità della mandata, una barra, la lettera del bus
e il primo effetto del bus. **K1**–**K3** impostano le mandate A, B e C. Premi
**+** per la seconda riga: **K1** panoramica, **K2** uscita, **K3** mandata D.
**−** torna indietro. Tenere premuto **SHIFT** mostra l'altra riga finché è
tenuto premuto.

**OUTPUT** invia una traccia al master o al submix 1–8. Una traccia che va a un
submix mostra sulla sua scheda il numero del submix nel suo colore.

![Una traccia che suona nel submix 2](../../images/screens/mixerrouted.png)

### FX

Premi di nuovo **B1** per la catena di effetti del canale nella scheda.
L'effetto acceso è quello che impostano **K1**–**K3**; **−** / **+** passano
all'effetto successivo e al **+**.

![FX nel mixer](../../images/screens/mixerfx.png)

- Premi la manopola su un effetto per modificarlo nella sua pagina FX (ogni
  riga, e lo schermo proprio di un plug-in). **B1** (**MIXER**) torna
  indietro.
- Premi la manopola sul **+** per aprire la scelta dell'effetto. Quando aggiungi
  un effetto o un plug-in, o premi **B1** (**BACK**), torni al mixer.
- Tocca **MUTE** per spegnere o accendere l'effetto acceso. Un effetto spento
  è attenuato.
- Tocca **ERASE** per togliere l'effetto acceso. **SHIFT** + **ERASE** lo
  copia.

### EQ

Nove bande fisse, distanti un'ottava: 63, 125, 250 e 500 Hz, e 1, 2, 4, 8 e 16
kHz, ciascuna ±12 dB. **K1**–**K3** impostano tre bande alla volta:

| Premi | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** di nuovo, o **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** di nuovo, o **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** imposta il trim del canale (prima dell'EQ) e **SHIFT** +
**K2** la sua ampiezza. Sull'ingresso e sul master, **SHIFT** + **K1** non fa
niente: il trim dell'ingresso è **K1** di **INPUT**, quello del master è il suo
fader.

La curva mostra le nove bande; le tre in uso sono ombreggiate e disegnate nei
colori dei potenziometri. Dietro la curva, in grigio, c'è ciò che il canale
suona ora. Premi la manopola per spegnere o accendere l'EQ; i suoi valori
vengono tenuti. Una banda a 0 dB non usa nessuna elaborazione.

### COMP

**K1** amount: dove parte il compressore, in dB sotto il fondo scala (OFF a
0). **K2** ratio, da 1,5:1 a 20:1. **K3** speed: **FAST**, **MED**, **SLOW** o
**AUTO**. La seconda riga: **K1** key (il canale stesso, una traccia, un bus o
un submix), **K2** mix (secco contro compresso), **K3** gain dopo di esso.

![COMP](../../images/screens/mixercomp.png)

L'immagine mostra la curva con il punto del suono su di essa, e la riduzione
di guadagno negli ultimi secondi. Premi la manopola per spegnere o accendere il
compressore.

### Submix, bus, ingresso e master

Premi **PAD BANK** per la seconda riga: gli otto submix sui pad 1–8, i bus
A–D sui pad 9–12, l'ingresso sul pad 15 e il master sul pad 16. Premi di
nuovo **PAD BANK** per le tracce. Tieni premuto **PAD BANK** e premi un pad
per scegliere una traccia e rivedere le tracce.

![Un submix](../../images/screens/mixersub.png)

| Canale | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submix | Il suo livello | **SENDS**, di nuovo **FX** | **COMP** |
| Bus | Il suo ritorno | **FX** | **COMP** |
| Ingresso | Il guadagno di Input Config | **INPUT**, di nuovo **FX** | **COMP** |
| Master | Il suo trim | **FX** | Il compressore master |

Ogni canale ha **EQ** su **B2**. I submix hanno colori tutti loro; i bus hanno
quelli del Looper.

![Un bus](../../images/screens/mixerfxbus.png)

Sull'ingresso, **INPUT** mostra ciò che suona dopo la sua striscia, con il
picco in dB. **K1** trim, **K2** monitor (**OFF**, **AUTO**, **ON**, come in
Input Config), **K3** record: **DRY** (le registrazioni registrano l'ingresso
prima dei suoi effetti e della sua striscia) o **WET** (dopo). In **FX**,
l'intestazione mostra **REC DRY** o **REC WET**. Vedi
[Suonare una chitarra attraverso gli effetti](#suonare-una-chitarra-attraverso-gli-effetti).

![L'ingresso](../../images/screens/mixerinput.png)

![La catena di effetti dell'ingresso](../../images/screens/mixerinputfx.png)

Sul master, **B3** è il compressore master (**SHIFT** + **Pad 5**, vedi
[Compressore](#compressore)), con gli stessi valori: **K1** attack, **K2**
release, **K3** amount, **SHIFT** + **K3** In Boost. Premi la manopola per
accenderlo o spegnerlo.

![Il master](../../images/screens/mixermaster.png)

Nel modo mute su questa riga, un pad mette in mute il suo submix o bus, e
**SHIFT** + pad mette in solo un submix. Il solo di un submix mette in solo le
tracce che vanno a lui.

### Registrare i movimenti del mixer

Con **SEQ RECORD** attivo, il livello, la panoramica, le mandate e la
striscia (trim, ampiezza, le nove bande e i valori del compressore) della
traccia scelta vengono registrati come corsie Motion nella clip. Modificali o
cancellali nella pagina Motion. I movimenti di submix, bus, ingresso e master
non vengono registrati.

## Mandate dei pad

Su un kit, ogni pad ha una sua mandata a ciascuno dei quattro bus. Più pad
possono condividere un effetto su un bus. L'effetto gira una volta sola,
quanti che siano i pad che inviano a lui. La catena di effetti propria di ogni
pad funziona ancora come prima.

La mandata di un pad viene presa dopo la sua catena, il suo volume e la sua
panoramica, prima della catena della traccia del kit. Poi segue il livello, la
panoramica, il mute e il solo della traccia del kit: abbassa il kit e il suo
riverbero scende con lui.

Impostale in Stage del kit: premi **SAMPLE**, poi **B3** finché **SENDS** è
acceso.

![SENDS su un kit](../../images/screens/stagekitsends.png)

| Controllo | Fa |
|---|---|
| Colpisci un pad | Sceglie il pad. |
| **K1** | La mandata del pad scelto al bus mostrato. |
| **K2** | Sceglie il bus, A–D. |
| **K3** | Il ritorno del bus. |

Un pad si accende luminoso quanto la sua mandata al bus mostrato. Un pad che
non invia niente resta spento. Il pad scelto è bianco.

Le mandate proprie della traccia del kit sono in **SENDS** del mixer. Inviano
l'intero kit dopo la sua catena. La mandata di un pad invia un solo pad prima
di quella catena. Entrambe arrivano allo stesso bus e si sommano.

### Esempio: un riverbero per rullante e charleston, cassa asciutta

1. Metti il riverbero sul bus A. Premi insieme **PAD FX** e **KNOB FX**, premi
   **PAD BANK**, poi il pad 9 (bus A). Premi la manopola su **+** e scegli un
   riverbero.
2. Premi **SAMPLE** sulla traccia del kit per Stage. Premi **B3** finché
   **SENDS** è acceso.
3. Colpisci il pad del rullante. Gira **K1** a 30 %.
4. Colpisci il pad del charleston. Gira **K1** a 15 %.
5. Lascia la cassa a 0 %. Nel mixer, controlla che la mandata A del kit sia a
   0 %, altrimenti l'intero kit, cassa compresa, va al bus.

### Registrare i movimenti delle mandate

Con **SEQ RECORD** attivo, girare la mandata di un pad scrive una corsia di
quel pad nella clip, come fanno il volume e la panoramica del pad. Modificala o
cancellala nella pagina Motion.

### Congelamento

Un kit congelato mantiene le mandate dei suoi pad. Le stampe le contengono, e
il kit congelato le suona ai bus al suo livello, alla sua panoramica e al suo
mute. Vedi [Congelare una traccia](tracks.md#congelare-una-traccia).

### Programmi MPC

Caricare come kit un programma drum MPC (`.xpm` o `.xty`) porta le Send 1–4
dei suoi pad come mandate ai bus A–D, e le Send 1–4 del programma stesso come
mandate della traccia del kit. I progetti originali dell'MPC Sample (`.xpj`)
non portano nessuna mandata.

## Uscite dei pad

Su un kit, ogni pad può suonare in un submix invece che nel kit, come sull'MPC 3.
Nella pagina **SENDS** di Stage del kit, colpisci il pad, tieni premuto
**SHIFT** e gira **K2** (**OUTPUT**): **KIT** (predefinito) o da **SUB 1** a
**SUB 8**. La pagina mostra il submix sotto il nome del pad, nel colore del
submix.

![Un pad inviato al submix 3](../../images/screens/stagekitsends.png)

- Il pad va al submix dopo i suoi effetti, il volume e la panoramica, al
  livello, alla panoramica e al mute della traccia del kit, dove vengono prese
  le sue mandate dei pad. Gli effetti e la striscia della traccia del kit non ci
  sono.
- Mettere in solo il submix mantiene il kit udibile.
- **STEMS** scrive il pad nel WAV del submix, non in quello del kit. Un'esportazione
  **MPC 3** lo invia allo stesso submix in MPC 3. Un **LIVE SET** lo suona nel
  kit e dice **MIXER LEFT OUT**.
- Un kit con pad inviati ai submix non si può congelare: prima impostali su
  **KIT**.

## Catene di effetti

Ogni traccia, submix e bus, l'ingresso e il master ha una catena di effetti.
Nel mixer premi di nuovo **B1** per la catena del canale scelto nella scheda
(vedi [FX](#fx)), oppure **SHIFT** + **KNOB FX** per la sua pagina FX completa.
**SHIFT** + **KNOB FX** apre la catena della traccia scelta da qualsiasi altra
pagina. Per la catena dell'ingresso, premi **B2** (**FX**) in Record.

Nella pagina FX, **B1** (**MIXER**) torna al mixer su quel canale. La catena
dell'ingresso ha i suoi tasti (vedi
[Una catena sull'ingresso](#una-catena-sullingresso)). **B3** (**FX**) passa alla
catena successiva: quella della traccia, quella di un bus (l'ultimo in vista),
quella del master e, su un kit, la catena propria dell'ultimo pad (quattro
slot). L'intestazione nomina la catena in vista, e così fa il puntino lungo
sotto **FX**. La catena di un pad del kit è anche in Stage del kit: premi
**SAMPLE**, poi **B3** finché **FX** (vedi
[Kit e campionamento](kits-and-sampling.md)). **FX** di Stage di una traccia
synth o keygroup mostra la catena della traccia.

![La catena di effetti di una traccia](../../images/screens/rack.png)

![La catena di effetti di un submix](../../images/screens/fxsub.png)

![La catena di effetti di un pad](../../images/screens/padfx.png)

- **−** / **+** scelgono l'effetto prima o dopo e il **+**, come in FX del
  mixer e in **FX** di Stage: una sola mappa a ogni porta verso una catena.
- Gira la manopola per le righe dell'effetto scelto: la sua seconda riga e, su
  un Compressor o un Gate, **KEY**. Su un effetto plug-in scorre le righe del
  plug-in.
- Premi la manopola sul **+** per aprire la scelta dell'effetto. Scegli una
  famiglia, poi un effetto.
- Premi la manopola su un effetto per aprire il suo foglio: cambia, preset,
  bypass, sposta e rimuovi come schede, con bypass scelto. La luce dopo
  **BYPASS** (e **TRANSPORT**) è accesa finché è attivo. Gira la manopola per
  sceglierne una e premilo. **B1** lo chiude. Il foglio di un effetto plug-in
  ha anche **TRANSPORT**: se il plug-in sente **PLAY** e **STOP** (vedi
  [Effetti plug-in](plug-ins.md#plug-in-effetto)).
- **SHIFT** + **B3** (**OPTIONS**) apre anche il foglio dell'effetto scelto.
  Non sulla catena propria di un pad: lì premi la manopola.
- Tocca **MUTE** per spegnere o accendere l'effetto scelto (tenuto premuto,
  mette in mute come ovunque).
- **ERASE** premuto da solo toglie l'effetto scelto. **SHIFT** + **ERASE** lo
  copia, messo dopo se stesso.
- **K1**–**K3** impostano i valori dell'effetto; **SHIFT** + **K1**–**K3** la
  sua seconda riga. Su un Compressor i potenziometri vanno come in COMP del mixer:
  **K1** **THRESH**, **K2** **RATIO** (come **4:1**), **K3** **ATTACK**; la
  seconda riga **K1** **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**. Il
  **TYPE** del Filter è LPF2, BPF2 o HPF2, come il filtro di un pad.

![La scelta dell'effetto](../../images/screens/fxpick.png)

Perfect'OS ha 41 effetti in sei famiglie:

| Famiglia | Effetti |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

La settima famiglia, **Plug-ins**, carica un effetto plug-in (VST3, LV2, CLAP o
VST2). La catena propria di un pad non accetta plug-in. Per le catture di
amplificatori accanto all'**Amp sim**, carica il plug-in Neural Amp Modeler
(vedi [Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: l'ultima riga di un Compressor o di un Gate ha **KEY**.
  Impostala su una traccia o un bus, e quel suono controlla l'effetto. Per
  esempio, abbassa un basso sotto la cassa.
- **Sincronizzazione al tempo**: i delay hanno un'impostazione **SYNC**.
  Imposta un valore di nota (da 1/32 a 1/1, con terzine e puntate) e il tempo
  del delay segue il tempo.

![Un compressore con key su una traccia](../../images/screens/rackkey.png)

### Appiattire un pad

Su un kit, la pagina della catena propria del pad ha **SHIFT** + **B1**
(**FLATTEN**). Suona una volta l'ultimo pad colpito a velocity piena e salva il
suono come nuovo campione in `Samples/Flattened`: i suoi layer, l'intonazione,
il warp, gli inviluppi, il filtro, Cloud e i suoi effetti. Il nuovo campione
va sullo stesso pad, quelle impostazioni tornano ai valori predefiniti e la
catena viene svuotata, il che libera i suoi quattro slot e la CPU che
prendevano. Volume, panoramica, mandate, uscita, velocity, offset, gruppo
mute, Mono / Poly, Pad Link e colore restano com'erano. Un pad in loop
continua a girare in loop. Il Motion registrato per le impostazioni
incorporate viene cancellato.

**SHIFT** + **B1** di nuovo mentre lavora annulla. Annulla (**SHIFT** + **−**)
rimette il pad, i suoi effetti e il suo Motion.

## Knob FX

Premi **KNOB FX** per attivare il modo Knob FX. **K1**–**K3** controllano un
effetto da esibizione in qualsiasi pagina finché non premi di nuovo **KNOB
FX**. Una cornice arancione attorno alle schede mostra che i potenziometri sono
quelle dell'effetto.

![Knob FX](../../images/screens/knobfx.png)

- Gira la manopola o premi **−** / **+** per scegliere l'effetto: i 28 dell'MPC,
  poi i 15 di Perfect'OS. Premi la manopola per caricarlo. Gli effetti hanno i
  nomi che dà loro la scelta dell'effetto (**Room**, non Reverb Small); un
  filtro aggiunge il suo tipo (**Filter LPF2**). Con i controlli dell'app
  originale attivi, Knob FX mantiene i nomi dell'MPC.
- **B1** (**A**) e **B2** (**B**) contengono due impostazioni dei potenziometri.
  Il fader sposta l'effetto da A a B.
- Premi i pad per inviare attraverso l'effetto i pad del kit (su un kit) o le
  tracce. **SHIFT** + **B2** (**ALL**) sceglie tutte le tracce, o i 16 pad del
  banco del kit; di nuovo, nessuna. **B3** esclude l'effetto.

## Suonare una chitarra attraverso gli effetti

Funziona con qualsiasi strumento o microfono sugli ingressi. I passi usano una
chitarra sugli ingressi posteriori.

### Una catena sull'ingresso

1. Premi **SHIFT** + **SAMPLE** per aprire Record. Gira **K1** (**SOURCE**)
   sull'ingresso posteriore in cui c'è la chitarra.
2. Premi **B1** (**MONITOR**) finché è On.
3. Premi **B2** (**FX**) per aprire gli effetti dell'ingresso. Premi
   la manopola sul **+** e scegli un effetto o un [plug-in](plug-ins.md#plug-in-effetto).
   Aggiungine fino a sei.
4. Per registrare la chitarra con gli effetti, premi **B3** (**REC WET**). La
   sua luce è accesa finché le registrazioni hanno gli effetti. Da spenta,
   senti gli effetti ma le registrazioni non li hanno.
5. Premi **B1** (**RECORD**) per tornare indietro e registrare.

![Gli effetti dell'ingresso, aperti da Record](../../images/screens/fxinputrecord.png)

Negli effetti dell'ingresso, **B2** (**MONITOR**) scorre Off, Auto e On, come
in Record. Con Auto senti l'ingresso in Record e in questa pagina.

Gli stessi effetti sono nel canale Input del mixer: **B1** finché appare
**FX**. **REC WET** è **K3** (**RECORD**) nella sua pagina **INPUT**.

Un plug-in con latenza ritarda la chitarra che senti di quel tempo, e una
registrazione **WET** è in ritardo allo stesso modo. Le tracce non vengono
ritardate per questo. Con **WET** gli effetti girano sempre; con **DRY**,
solo mentre ascolti.

Su una traccia audio, puoi mettere gli effetti sulla traccia. Li senti mentre
suoni, e le sue registrazioni restano senza (vedi
[Ascoltare gli effetti della traccia](audio-tracks.md#ascoltare-gli-effetti-della-traccia)).

La catena non gira con **Resample** come sorgente, né su USB-C mentre **USB-C
in** è **Direct**.

### Un effetto: Knob FX

In Record, premi **SHIFT** + **B2** (**KNOB FX**). Con **SHIFT** tenuto premuto,
la sua luce mostra che Knob FX si sente sull'ingresso. Se Knob FX è spento,
questo lo accende con l'ultimo effetto che aveva. **K1**–**K3** allora
cambiano l'effetto, anche in Record: premi **KNOB FX** per riavere i potenziometri
di Record, il che toglie anche l'effetto dall'ingresso.

Knob FX sull'ingresso viene registrato con la registrazione, anche con **DRY**.
Non accetta plug-in.

## Pad FX

Premi **PAD FX**. Tieni premuti i pad per suonare colpi di effetto: fino a
quattro insieme. La pressione del pad stabilisce la profondità. Sopra i pad,
lo schermo disegna la battuta in cui si trova la clip: una riga per ogni
colpo, dove suona.

![Pad FX](../../images/screens/punch.png)

- 47 colpi in tre banchi: i 16 dell'MPC nell'ordine originale, poi Melodee 1 e
  Melodee 2. Premi **PAD BANK** o **−** / **+** per cambiare banco.
  L'intestazione nomina il banco.
- Sui colpi di Melodee, **K1** imposta la profondità, **K2** la griglia
  **SNAP** e **K3** la coda. Un colpo MPC ha i suoi **K1**–**K3**; con
  **SHIFT**, profondità, snap e coda.
- **B1** (**LATCH**) tiene acceso l'ultimo colpo.
- **B2** passa dal master alla traccia scelta e viceversa.
- **B3** (**KEEP**) registra nella clip i colpi dell'ultimo giro. Suonano
  insieme a lei e finiscono dove finisce la clip. **ERASE** + pad toglie i
  colpi tenuti di un pad. **ERASE** + **B3** li toglie tutti (un
  annullamento). I colpi tenuti su una traccia vanno con lei quando sposti la
  traccia (vedi [Scegliere una traccia](tracks.md#scegliere-una-traccia)).
- **SHIFT** + **B3** (**QUANTIZE**) accende o spegne il quantize. Acceso
  (predefinito), un colpo premuto mentre la scena suona parte alla linea
  successiva della griglia **SNAP**. Spento, parte subito, e l'intestazione
  mostra una calamita con **OFF**. I colpi si fermano sempre subito.

![Pad FX con il quantize spento](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** apre **Flex Beat**: il pad 1 è Empty, i pad 2–16 sono
15 effetti di tempo sul master. **K1** One Shot o Loop, **K3** mix, **B3**
quantize.

Con **SEQ RECORD** attivo e la scena in riproduzione, i pad che premi e il mix
vengono registrati come Motion nella clip della traccia scelta, sulle corsie
**FLEX BEAT** e **FLEX MIX**. One Shot, Loop e quantize non vengono
registrati. Vedi [Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Compressore

Premi **SHIFT** + **Pad 5** per il compressore master. È anche il **B3** del
master nel mixer.

![Compressor](../../images/screens/compressor.png)

- **K1** attack, **K2** release, **K3** amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (acceso finché il compressore
  lavora).
- Con Sidechain attivo, i pad scelgono la traccia che fa scattare il
  compressore. Su un kit, premi la manopola per scegliere un singolo pad (per
  esempio la cassa).

L'immagine mostra una battuta: la riduzione di guadagno lungo di essa e i
colpi di innesco lungo il fondo.

## Fader

Il fader controlla l'ultimo potenziometro che hai girato sulla traccia scelta: un
parametro del motore, un effetto, un valore di un pad, il livello, la
panoramica o una mandata. Alcune pagine gli danno un compito proprio: il
livello del canale scelto nel mixer, da A a B in Knob FX, la quantità nel
Compressor, il mix in Flex Beat e il livello dell'anteprima nel browser dei
campioni.

Premi **SHIFT** + **Pad 9** per aprire la pagina **Fader**. Mostra il valore
che il fader segue, il suo nome e il fader. Premi di nuovo **SHIFT** + **Pad
9** per chiuderla.

![La pagina Fader](../../images/screens/fader.png)

- **K1**–**K3** sono i valori preferiti della traccia. Gira un potenziometro e il
  fader la prende. Qualsiasi potenziometro in qualsiasi pagina fa lo stesso finché
  il fader non è fissato.
- **B1** (**LOCK**) blocca il fader sul livello dell'ultimo pad che hai
  suonato, in ogni pagina tranne il mixer, dove controlla ancora il livello
  del canale scelto. I potenziometri e i bersagli del fader non lo cambiano. Su una
  traccia senza pad controlla il livello della traccia. Il blocco vale per
  tutte le tracce ed è anche in Settings, **KNOBS**, Fader lock.
- **B2** (**PIN**) tiene il fader sul suo bersaglio attuale.
- **B3** (**FADER**) accende o spegne il fader.
- Gira la manopola per scegliere un bersaglio del fader. Il bersaglio che
  scegli viene fissato: **B2** lo libera. Su una traccia kit: Pad Level, Pad
  Pan, Pad Tune, Pad Attack, Pad Decay, Pad Cutoff, Kit Level. Su ogni
  traccia: Mod Wheel, Track Level, Track Pan, Send A, Send B, Send C, Send D.
  Su una traccia plug-in, keygroup o MIDI: Pitch Bend, dopo Mod Wheel.

Su Pitch Bend, il largo centro del fader è nessun bend. Quando lasci andare le
note e lasci il fader fermo per un secondo, il bend torna al centro; riporta il
fader attraverso il centro per piegare di nuovo. Il plug-in deve rispondere al
pitch bend (Melodee Poly, PD e Chip lo fanno).

La luce del fader mostra il valore. Con **SEQ RECORD** attivo, il fader
registra Motion.

---

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI e sincronizzazione](midi-and-sync.md)
