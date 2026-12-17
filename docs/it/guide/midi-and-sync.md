# MIDI e sincronizzazione

Previous: [Mixer ed effetti](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Progetti e file](projects-and-files.md)

Premi **SHIFT** + **Pad 8**, poi apri **MIDI**. Gira la manopola su una riga.
**K1** la imposta: la sua scheda (**VALUE**) mostra il valore della riga.
**−** / **+** lo cambiano un valore alla volta. **MIDI panic** si fa con
**Push**. **Push** su una riga Remote CC la impara: muovi un controllo sul
controller, e la riga prende il suo CC e **Remote channel** il suo canale.
**B1** torna indietro. L'intestazione accende **IN** e **OUT** quando passa
MIDI.

![MIDI Config](../../images/screens/midiconfig.png)

| Riga | Impostazione |
| --- | --- |
| MIDI port | External (le prese MIDI) o USB |
| MIDI in channel | All o 1–16. Le note su questo canale suonano la traccia scelta. |
| MIDI out channel | Il canale per pad e clip |
| Track channel | Off o 1–16: il canale proprio della traccia scelta. Suona quella traccia qualunque traccia sia scelta, e le note della traccia escono su di esso. |
| Track MIDI in | Dove si sente il canale proprio della traccia: Any, External o USB |
| Pad MIDI in | On o off: se note e pressione in ingresso suonano le tracce |
| Scale on white keys | On o off. Su una traccia Scale o Chords, i tasti bianchi suonano la scala con la fondamentale su C4, e i tasti neri non suonano niente. Vedi [Suonare la scala sui tasti bianchi](#suonare-la-scala-sui-tasti-bianchi). |
| Pad MIDI out | Never, Always o Empty (solo i pad e le tracce senza un suono proprio inviano note) |
| MIDI sync in / out | Off, MIDI Clock o MTC |
| MIDI thru | On o off |
| Receive program change | Off, Scene o Plug-in. Scene: un program change lancia quella scena, come un pad in Scenes. Plug-in: carica quel preset nel plug-in della traccia che suona. Vedi [Esempio 5](#esempio-5-cambiare-i-preset-dei-plug-in-da-un-controller). |
| Send program change | On o off. On: quando scegli un preset su una traccia plug-in, esce come program change. Vedi [Inviare i program change](#inviare-i-program-change). |
| Remote channel | Off o 1–16: il canale dei Remote CC |
| Remote track CC | Sceglie una traccia. Il valore 0 è la traccia 1. CC predefinito 102. |
| Remote clip CC | Lancia una clip sulla traccia scelta. Il valore 0 è A1. CC predefinito 103. |
| Remote scene CC | Lancia una scena. Il valore 0 è la prima scena. CC predefinito 104. |
| Remote play CC | Off o un CC: una pressione suona, e ferma durante la riproduzione. Vedi [Esempio 7](#esempio-7-avviare-e-fermare-con-un-pedale). |
| Remote record CC | Off o un CC: una pressione fa ciò che fa **SEQ RECORD** |
| Remote loop record CC | Off o un CC: una pressione registra, chiude, fa overdub o suona il loop in uso, come fa il suo pad in alto in **LOOPER**. Con il Looper spento, la prima pressione lo accende. Vedi [Esempio 8](#esempio-8-usare-il-looper-con-i-pedali). |
| Remote loop play CC | Off o un CC: una pressione suona o ferma il loop in uso al prossimo limite |
| Remote loop undo CC | Off o un CC: una pressione annulla l'ultimo overdub, e la pressione dopo lo riporta |
| Remote next loop CC | Off o un CC: una pressione prende il loop successivo in uso, da L1 a L4 e di nuovo da capo |
| Remote preset CC | Off o un CC: un potenziometro che scorre i preset della traccia scelta. Vedi [Esempio 6](#esempio-6-scorrere-i-preset-con-un-potenziometro). |
| Remote preset knob | Come invia quel potenziometro: Absolute, Binary offset, 2's complement, Signed bit o Signed bit 2 |
| CV/sync out | On o off: impulsi di clock sull'uscita sync. **CV/sync base** (1–8) e **CV/sync division** (1–24) stabiliscono quanti per ogni quarto. |
| MIDI panic | Push: spegne ogni nota su ogni canale e porta |

Le righe della ripresa sono in Settings, **KNOBS**, e **Reset factory
settings** in Settings, **SYSTEM**.

- **MIDI in**: note, pressione, CC 1 (mod wheel), la pitch wheel, il pedale
  sustain e altri CC, e All Notes Off, in ogni pagina e con ogni tipo di
  traccia. Un kit suona la nota 36 come pad A01. Le note si registrano con
  **SEQ RECORD**.
  - La pitch wheel piega le tracce plug-in e i kit (2 semitoni per parte su un
    kit). La mod wheel e la pitch wheel si registrano come corsie Motion sulla
    traccia scelta, e lo stesso fa la pressione su una traccia plug-in o MIDI.
  - Il pedale sustain (CC 64) tiene le note di un kit. Le tracce plug-in
    ricevono ogni CC appena arriva. Le tracce MIDI inviano CC e program change
    sulla loro porta e sul loro canale. Con **Receive program change** su
    **Scene**, i program change che lanciano le scene non vengono inoltrati.
  - Ogni traccia può prendere il suo controller. Scegli la traccia
    (**PAD BANK** + pad), imposta **Track channel**, poi **Track MIDI in**. La
    traccia scelta, la sincronizzazione, Thru e i program change per le scene
    ascoltano su **MIDI port**; il canale proprio di una traccia usa il suo
    Track MIDI in. Seq Record registra insieme ogni traccia che un canale
    suona.
  - I Remote CC si sentono da qualsiasi porta e non vengono passati alle
    tracce. Un valore oltre l'ultima traccia, clip o scena non fa niente.
  - In **Step Edit** e **Roll**, i tasti scrivono note come i pad (in Roll con
    **SEQ RECORD** armato). Step Edit scrive al cursore e va avanti quando
    ogni tasto è stato lasciato. Con uno step tenuto sui pad di Step Edit, i
    tasti suonati vanno in quello step.
- **MIDI clock in**: Start, Continue, Stop, Song Position e tempo.
  L'intestazione mostra **EXT CLOCK**. Continue suona dal Song Position,
  contato alla velocità della traccia scelta (vedi
  [Velocità della traccia](tracks.md#velocità-della-traccia)), come lo conta **SHIFT** +
  **PLAY**. Finché il clock arriva, imposta il tempo: girare il tempo o
  toccare **TAP TEMPO** mostra un lucchetto e **MIDI SYNC**. Imposta **MIDI
  sync in** su **Off** per impostare il tempo sull'MPC.
- **MTC in** (24, 25, 29.97 drop-frame e 30 fps): Perfect'OS segue il
  timecode: la song in Song, altrimenti le clip. L'intestazione mostra **EXT
  MTC**. Un cue da fermo sposta lì la testina, contato allo stesso modo.
- **MIDI out**: pad, clip, l'arpeggiatore, il MIDI clock (con Start,
  Continue, Stop e Song Position), MTC e il clock CV. Ciò che suoni (pad,
  tasti, MIDI in, il fader, i potenziometri) esce subito. Le clip, l'arpeggiatore
  e i clock escono mentre il loro suono si sente, così gli apparecchi esterni
  suonano a tempo con le tracce di Perfect'OS.
  - Una traccia con [MIDI FX](instrument-and-midi-tracks.md#midi-fx) invia il
    risultato della sua catena. Le note che suoni su di essa escono fino a 3
    ms più tardi.

## Usare un controller MIDI

Gli esempi usano un Arturia MiniLab 3: 25 tasti, 8 pad in due banchi, una
striscia pitch, una striscia mod, 8 manopole, 4 fader e un ingresso per il
pedale sustain. Qualsiasi controller che invia note e CC funziona allo stesso
modo.

Cosa invia il MiniLab 3 di serie. I numeri di Shift e dei pad in questa
sezione sono i tasti del MiniLab 3, non quelli dell'MPC.

| Controllo | Invia |
| --- | --- |
| Tasti | Note sul canale 1. Per cambiare il canale, tieni premuto Shift del MiniLab 3 e premi un tasto: il primo F è il canale 1, ogni tasto in su è uno in più, fino al canale 16. |
| Pad, banco A | Note 36–43 sul canale 10 |
| Pad, banco B (Shift del MiniLab 3 + pad 2) | Note 44–51 sul canale 10 |
| Striscia pitch | Pitch bend |
| Striscia mod | CC 1 |
| Ingresso pedale | Il CC del pedale (CC 64 per un pedale sustain) |

### Collegarlo

La porta USB-C dell'MPC è per un computer; un controller non si può
collegare lì.

- **Presa MIDI In**: collega il MIDI Out a 5 pin del MiniLab 3 alla presa MIDI
  In dell'MPC con un adattatore MIDI da 5 pin a 3,5 mm. Alimenta il MiniLab 3
  con un alimentatore USB. Imposta **MIDI port** su **External**.
- **Tramite un computer**: collega il MiniLab 3 e l'MPC al computer. Instrada
  il MiniLab 3 verso la porta MIDI dell'MPC nel tuo DAW o nella tua app MIDI.
  Imposta **MIDI port** su **USB**.

### Esempio 1: suonare la traccia scelta

1. Imposta **MIDI in channel** su **All**.
2. Scegli una traccia e suona i tasti. Piega con la striscia pitch, usa la
   striscia mod, tieni le note con il pedale sustain.
3. Premi **SEQ RECORD** e **PLAY** per registrare. La striscia pitch e la
   striscia mod si registrano come corsie Motion.

In **Step Edit**, ogni tasto scrive una nota al cursore. In **Roll**, ferma e
premi **SEQ RECORD**: un tasto allora scrive al cursore. Con **SEQ RECORD**
spento, i tasti suonano soltanto.

#### Suonare la scala sui tasti bianchi

1. Tieni premuto **SAMPLE** su una traccia strumento per vedere **Keys**.
   Imposta la fondamentale con **K1**, la scala con **K2** e la disposizione
   su **Scale** o **Chords** con **K3**.
2. In **MIDI Config**, imposta **Scale on white keys** su **On**.
3. Suona i tasti bianchi. C4 suona la fondamentale, D4 la seconda nota della
   scala, e così via. I tasti neri non suonano niente.

In una scala di sette note, ogni C suona la fondamentale. Una scala con meno o
più note, come Minor pent, continua sui tasti bianchi una nota per tasto. Con
la scala Chromatic, ogni tasto suona com'è. I kit, e le tracce con la
disposizione Chromatic, Drums o Prog, non vengono cambiati.

### Esempio 2: tasti su una traccia synth, pad su un kit

I pad inviano le note 36–51 sul canale 10, e un kit suona la nota 36 come pad
A01. Il banco A suona A01–A08 e il banco B suona A09–A16.

1. Scegli la traccia del kit. Imposta **Track channel** su **10**.
2. Scegli la traccia synth o plug-in. Imposta **Track channel** su **1**.
3. Suona i pad e i tasti. Suonano entrambe le tracce, qualunque traccia sia
   scelta.
4. Premi **SEQ RECORD** e **PLAY**. Perfect'OS registra entrambe le tracce in
   un solo passaggio.

### Esempio 3: due controller su una presa MIDI In

L'MPC ha una sola presa MIDI In. Per suonare due controller, uniscili con un
merge box MIDI e collega la sua uscita alla presa MIDI In. Perfect'OS
distingue i controller dal canale, quindi ognuno ha bisogno di un suo canale.

Questo si basa sull'Esempio 2: il MiniLab 3 suona un synth (tasti, canale 1) e
un kit (pad, canale 10). Una seconda tastiera suona una traccia di basso.

1. Imposta la seconda tastiera sul canale 2.
2. Scegli la traccia del basso. Imposta **Track channel** su **2**.
3. Suona entrambi i controller. I tasti, i pad e la seconda tastiera suonano
   ognuno la propria traccia, qualunque traccia sia scelta, e **SEQ RECORD**
   registra tutte e tre le tracce.

**Track MIDI in** distingue la presa MIDI In da un computer su USB-C: una
traccia impostata su **External** non sente dal computer le note sul suo
canale, e una impostata su **USB** non sente la presa. La traccia scelta, la
sincronizzazione, Thru e i program change per le scene ascoltano solo su
**MIDI port**.

### Esempio 4: cambiare tracce, clip e scene dal MiniLab 3

Crea un programma User nel MIDI Control Center di Arturia e invialo al
MiniLab 3. Per sceglierlo, tieni premuto Shift del MiniLab 3 e premi il suo
pad 3: ogni pressione scorre Arturia, DAW e i programmi User sullo schermo del
MiniLab 3. I nomi delle opzioni possono differire tra le versioni di MIDI
Control Center.

| Controllo del MiniLab 3 | Impostalo per inviare | In Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, canale 16, intervallo 0–15 | Sceglie le tracce 1–16 |
| Pad 1–8, banco A | CC 103, canale 16, valori 0–7 | Lancia le clip A1–A8 sulla traccia scelta |
| Pad 1–8, banco B | CC 104, canale 16, valori 0–7 | Lancia le scene 1–8 |

1. In Perfect'OS, imposta **Remote channel** su **16**. **Remote track CC**,
   **Remote clip CC** e **Remote scene CC** sono già 102, 103 e 104.
2. Muovi il fader 1 per scegliere una traccia. Premi un pad del banco A per
   lanciare la clip di quella traccia, o un pad del banco B per lanciare una
   scena. Entrambi partono come dice Settings > **SEQ** > **Launch** (subito
   da fermo).

Usa per Remote un canale su cui nessuna traccia suona. I Remote CC non
arrivano alle tracce. Con **Receive program change** attivo, un pad impostato
per inviare Program Change lancia quella scena.

### Esempio 5: cambiare i preset dei plug-in da un controller

Imposta **Receive program change** su **Plug-in**. Un program change allora
carica un preset nel plug-in della traccia che suona, come farebbe una nota
sullo stesso canale: la traccia con quel **Track channel**, altrimenti la
traccia scelta. Funziona per i plug-in VST3, VST2, CLAP, LV2 e MPC, anche per
i plug-in che ignorano i program change MIDI.

| Messaggio | Carica |
| --- | --- |
| Program 1 (inviato come 0) | Il primo preset |
| Program 2–128 | I preset dopo di esso, nell'ordine in cui la manopola li scorre in **PRESETS** |
| Bank Select CC 32 = 1, poi program 1 | Il preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, poi program 1 | Il preset 16385 |

1. Scegli la traccia plug-in.
2. Dal controller, invia il program 5. Lo schermo mostra **Program 5** e il
   nome del quinto preset.
3. Premi **SHIFT** + **B2** (**PRESETS**) per vedere il preset nell'elenco.

Il banco resta impostato su quel canale fino al prossimo Bank Select. Un
program oltre l'ultimo preset mostra **No preset** e non cambia niente. Il
plug-in di una traccia congelata mantiene il suo preset.

I program change che arrivano in fretta, da un pulsante **PROG +** tenuto
premuto o da un potenziometro che ne invia uno a ogni passo, non si accodano. Il
caricamento del preset finisce, poi si carica l'ultimo inviato. Un singolo
program change si carica subito.

### Esempio 6: scorrere i preset con un potenziometro

Fai imparare un potenziometro del controller come **Remote preset CC**. Girarla a
destra carica il preset successivo della traccia scelta, girarla a sinistra
quello precedente, in qualsiasi pagina.

1. Apri **MIDI** (**SHIFT** + **Pad 8**). Gira la manopola su **Remote preset
   CC**.
2. Premi **Push**. La riga mostra **Learning**.
3. Gira il potenziometro lentamente a destra, poi lascialo. Lo schermo mostra il
   CC, il canale e come invia il potenziometro. **Remote channel** viene impostato
   sul canale del potenziometro. Le rotazioni che continuano dopo non fanno
   niente finché il potenziometro non è rimasta ferma per un momento.
4. Scegli una traccia plug-in e gira il potenziometro. Lo schermo mostra il nome di
   ogni preset. Il preset si carica quando il potenziometro si ferma.

| Traccia | Il potenziometro scorre |
| --- | --- |
| Plug-in | I suoi preset, come fa la manopola in **PRESETS** |
| MIDI | **PROGRAM** 1–128, inviato subito |

Se il potenziometro scorre nel verso sbagliato o salta, imposta **Remote preset
knob** su come invia il controller:

| Remote preset knob | Il controller invia | Per esempio |
| --- | --- | --- |
| Absolute | La sua posizione, 0–127 | Un potenziometro con i fine corsa. Smette di scorrere ai fine corsa. |
| Binary offset | 65 un passo a destra, 63 un passo a sinistra | Manopola del MiniLab 3 in Relative1, potenziometri dell'SMK-37 in modo DAW REL |
| 2's complement | 1 un passo a destra, 127 un passo a sinistra | Manopola del MiniLab 3 in Relative2 |
| Signed bit | 1 un passo a destra, 65 un passo a sinistra | |
| Signed bit 2 | 65 un passo a destra, 1 un passo a sinistra | |

Usa una manopola senza fine corsa in un modo relativo: continua a scorrere nei
due versi. **Push** di nuovo sulla riga ferma l'apprendimento.
L'apprendimento si ferma anche dopo 10 secondi, o quando esci da **MIDI**.

### Esempio 7: avviare e fermare con un pedale

Fai imparare un pedale (un footswitch su una tastiera o un controller MIDI che
invia un CC) come **Remote play CC**. Ogni pressione allora avvia la
riproduzione, e la successiva la ferma, mentre le tue mani restano sui tasti.

1. Apri **MIDI** (**SHIFT** + **Pad 8**). Gira la manopola su **Remote play
   CC**.
2. Premi **Push**. La riga mostra **Learning**.
3. Premi il pedale. Lo schermo mostra il CC e il canale. **Remote channel**
   viene impostato sul canale del pedale.
4. Premi il pedale per suonare. Premilo di nuovo per fermare.

Fai imparare un secondo pedale o pulsante come **Remote record CC** allo
stesso modo. Una pressione arma la registrazione, registra, o ferma la
registrazione, come fa **SEQ RECORD**.

Una pressione è un valore di 64 o più. Il rilascio del pedale (un valore
sotto 64) non fa niente. Un pedale impostato su latch invia 127 a una
pressione e 0 alla successiva, quindi agisce una pressione su due:
impostalo su momentaneo. I Remote CC non arrivano alle tracce, quindi usa un
pedale diverso dal pedale sustain, o un altro canale.

### Esempio 8: usare il Looper con i pedali

1. Apri **MIDI** (**SHIFT** + **Pad 8**). Gira la manopola su **Remote loop
   record CC**.
2. Premi **Push**, poi premi il pedale. La riga mostra il suo CC.
3. Fai lo stesso per **Remote loop play CC**, **Remote loop undo CC** e
   **Remote next loop CC**, se hai più pedali. Tutti devono inviare sullo
   stesso canale.
4. Premi il pedale di registrazione. Se il Looper è spento, lo accende;
   premi di nuovo per registrare. Le pressioni successive chiudono il loop,
   fanno overdub e suonano.

Un loop aspetta **PLAY** mentre la riproduzione è ferma, come fa dai pad,
quindi avvia prima la riproduzione, oppure fai imparare anche **Remote play
CC**.

I pedali funzionano in ogni pagina, sull'ultimo loop usato (all'inizio L1).
Nessun pedale svuota un loop: per quello tieni premuto il suo pad in basso in
**LOOPER**. Un CC fa un solo compito: una riga che lo impara lo toglie alla
riga che lo aveva.

### Inviare i program change

Imposta **Send program change** su **On**. Quando scegli un preset su una
traccia plug-in, Perfect'OS lo invia da **MIDI port** sul canale della
traccia: il suo **Track channel**, altrimenti **MIDI out channel**. Un
controller con uno schermo o un secondo strumento su quel canale può così
seguirlo.

| Inviato | Valore |
| --- | --- |
| Bank Select MSB (CC 0) | Il banco ÷ 128 |
| Bank Select LSB (CC 32) | Il resto del banco ÷ 128 |
| Program change | Il posto del preset nel banco, 1–128 |

I numeri sono gli stessi di **Receive program change**: il preset 1 è banco 0,
program 1, e il preset 129 è banco 1 (CC 32 = 1), program 1. Girare
la manopola in **PRESETS** o il potenziometro dei preset invia solo il preset su cui
ti fermi. Un program change arrivato via MIDI non viene rimandato indietro.

---

Previous: [Mixer ed effetti](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Progetti e file](projects-and-files.md)
