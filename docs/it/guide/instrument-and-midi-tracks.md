# Tracce strumento e MIDI

Previous: [Plug-in](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Tracce audio](audio-tracks.md)

## Stage su una traccia plug-in

| Tasto | Pagine |
| --- | --- |
| **B1** | **PANEL** (un plug-in che disegna il proprio schermo), **PRESETS** (o **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Tieni premuto **SHIFT** su una pagina di **B1** per i tasti propri del plug-in:

| Tasto | Con **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: la scelta del plug-in |
| **B2** | **PRESETS**: l'intera lista dei preset |
| **B3** | **TRANSPORT**: se il plug-in sente Play e Stop |

**PRESETS**: i preset del plug-in. Il nome di quello che suona è grande, con
quelli prima e dopo agli angoli. Gira la manopola per caricare il successivo:
si carica quando smetti di girare. Premi la manopola per vedere l'intera
lista. Un plug-in senza preset mostra invece **PLUG-IN**: il suo nome, il suo
formato e quanta parte di ogni blocco audio usa.

**K1**–**K3** sono gli stessi tre potenziometri su ogni plug-in, applicati a
quello che suona:

- **K1** (**FILTER**): a sinistra del centro un passa-basso, a destra un
  passa-alto, spento al centro.
- **K2** (**ECHO**): quanto va in un eco di croma puntata al tempo.
- **K3** (**SPACE**): quanto va in un riverbero.

Le ripetizioni dell'eco e la coda del riverbero continuano a suonare quando
riporti indietro il loro potenziometro. I potenziometri sono salvati con la
traccia e si registrano come Motion. **ERASE** + potenziometro lo riporta su
spento.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: la pagina propria del plug-in, quando ne disegna una (vedi
[Lo schermo proprio di un plug-in](plug-ins.md#lo-schermo-proprio-di-un-plug-in)). È la
prima pagina sotto **B1**; un plug-in che non l'ha parte da **PRESETS**.

**EDIT**: tutti i parametri del plug-in. Gira la manopola o premi
**−** / **+** per spostarti tra loro. Scegliere un plug-in apre questa pagina,
oppure **PANEL** quando il plug-in è già aperto e disegna il proprio schermo.

Il livello, la panoramica e i send della traccia sono nel
[mixer](mixer-and-effects.md#il-mixer).

**ARP**: **K1** modo (Up, Down, Up-down, Random, Order), **K2** velocità (da
1/4 a 1/64T), **K3** ottave (1–4). **SHIFT** + **K1** gate, **SHIFT** + **K2**
accende o spegne l'arpeggiatore, **SHIFT** + **K3** hold. L'arpeggiatore è
separato da **NOTE REPEAT**: Note Repeat suona a ogni step tutti i pad tenuti
premuti insieme. La luce del tasto della pagina è accesa finché
l'arpeggiatore è acceso.

![ARP](../../images/screens/stagearp.png)

**CHORD**: un pad suona un accordo della scala. **K1** tipo (Triad, Dia 7,
Sus2, Sus4, Power, Dia 9), **K2** disposizione (Close, Open, Drop 2, Spread),
**K3** rivolto. **SHIFT** + **K1** accende o spegne gli accordi. **SHIFT** +
**K3** hold. La luce del tasto della pagina è accesa finché gli accordi sono
accesi.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** è l'ultima pagina su **B2** di una traccia plug-in, keygroup o
MIDI. Contiene una catena di al massimo quattro effetti che cambiano le note
della traccia prima che arrivino al suo suono o alla sua uscita MIDI. Le note
passano negli effetti da sinistra a destra, dopo **CHORD**, **ARP** e
**NOTE REPEAT**. Clip, pad e ingresso MIDI suonano tutti attraverso la
catena. Anche un kit ha la pagina, con qualche differenza (vedi
[MIDI FX sui kit](#midi-fx-sui-kit)).

Un effetto è uno dei quattro integrati qui sotto oppure un plug-in (vedi
[Plug-in MIDI FX](plug-ins.md#plug-in-midi-fx)).

La luce del tasto della pagina è accesa finché un effetto della catena è
acceso.

1. Premi **B2** finché appare **MIDI FX**.
2. Premi la manopola sul **+**.
3. Gira la manopola su un effetto e premi **B3** (**ADD**) o premi la
   manopola. **Plug-ins** apre la lista dei plug-in MIDI FX. **B1**
   (**BACK**) chiude la lista.
4. Regola l'effetto con **K1**–**K3**.

| Comando | Azione |
| --- | --- |
| **K1**–**K3** | I valori dell'effetto. **SHIFT**: la sua seconda riga. |
| **ERASE** + potenziometro | Il valore torna al predefinito |
| **−** / **+** | L'effetto prima o dopo, e il **+** |
| Pressione della manopola | La pagina intera dell'effetto. Premi di nuovo o premi **B2** per chiuderla. |
| **SHIFT** + pressione della manopola | La scheda dell'effetto: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Un plug-in ha anche **TRANSPORT**, e **PRESETS** quando ne ha. |
| **MUTE** tocco | Effetto spento o acceso |
| **ERASE** tocco | Toglie l'effetto |
| **SHIFT** + **ERASE** | Copia l'effetto, messo dopo se stesso |

| Effetto | K1 | K2 | K3 | Con **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms tra le note | **DIR**: Up, Down o Alternate | **TILT**: variazione di velocity dalla prima nota all'ultima, da −100 a 100 % | Nessuno |
| **ECHO** | **TIME**: da 1/32 a 1/1, con terzine e puntati | **REPEATS**: 1–8 | **DECAY**: velocity persa a ogni ripetizione, 0–100 % | **K1** **PITCH**: da −12 a +12 semitoni a ogni ripetizione. **K2** **GATE**: la ripetizione più lunga, 10–100 % di **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down o Drop | **KEY**: Project o da C a B | **SCALE**: Project o una scala | **K1** **MOVE**: da −14 a +14 gradi lungo la scala, dopo **MODE**. **K2** **HOME**: il tasto che suona la tonica in **Steps** |
| **RANDOM** | **VELOCITY**: la variazione massima in su o in giù, 0–100 % | **CHANCE**: quanto spesso suona una nota, 0–100 % | **OCTAVE**: quanto spesso una nota si sposta di ottave, 0–100 % | **K1** **RANGE**: il massimo che si sposta, 1–3 ottave in su o in giù |

**STRUM** suona le note di un accordo una dopo l'altra, in ordine di altezza.
La prima nota non è ritardata. Una nota fino a 30 ms dopo la prima si unisce
all'accordo. **DIR** su **Alternate** cambia direzione a ogni accordo. Una
nota singola conta come un accordo, quindi cambia anche lei la direzione.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** ripete ogni nota al tempo. Ogni ripetizione è lunga quanto la nota,
al massimo fino a **GATE**. L'immagine è la sua pagina intera.

![La pagina intera di ECHO](../../images/screens/stagemidifxechopage.png)

**SCALE** suona la traccia in un'altra tonalità e scala. **KEY** e **SCALE**
decidono quella che senti. **Project** è la tonalità e la scala impostate su
[Keys](#keys). L'immagine mostra quale tasto suona quale nota.

- **Steps**: ogni tasto suona la nota successiva della scala, anche i tasti
  neri. Usalo quando i pad o la tastiera suonano tutte e dodici le note.
  Dodici tasti coprono più di un'ottava: con una scala di sette note, un'ottava
  sui tasti è un'ottava e cinque note della scala. **HOME** è il tasto che
  suona la tonica. I tasti lontani da **HOME** sono muti, perché le loro note
  supererebbero i limiti del MIDI. In una **SCALE** nuova il pad 1 suona la
  tonica. Dopo aver cambiato l'ottava della traccia con **−** / **+** o la sua
  trasposizione, imposta di nuovo **HOME** o **MOVE**.
- **Convert**: per pad e clip che sono già nella tonalità e nella scala del
  progetto. Ogni nota diventa lo stesso grado della nuova tonalità e scala: una
  melodia in Do maggiore suona in Do minore. Legge le note nella tonalità del
  progetto, quindi tieni la trasposizione della traccia a 0. Due tasti possono
  suonare la stessa nota quando uno non è nella scala del progetto, o quando
  le due scale non hanno lo stesso numero di note.
- **Nearest**, **Up** e **Down** spostano solo le note che non sono nella
  scala, su una che lo è. Due tasti possono allora suonare la stessa nota.
  **Nearest** scende quando due sono ugualmente vicine. **Drop** lascia fuori
  la nota.

**MOVE** sposta il risultato lungo la scala: +2 è una terza in su in una scala
di sette note. Una **SCALE** nuova parte in **Steps** se la scala del progetto
è Chromatic, altrimenti in **Convert**. Sul layout Drums **SCALE** non fa
niente, e da sola non accende la luce del tasto della pagina.

![SCALE in Steps](../../images/screens/stagemidifxscale.png)

![SCALE in Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** cambia ogni nota di un accordo separatamente.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- I MIDI FX non cambiano mai una clip. Con gli effetti spenti o tolti, la
  traccia suona le note della clip così come sono.
- **SEQ RECORD** scrive le note prima dei MIDI FX, insieme a quelle di **ARP**
  e **NOTE REPEAT**.
- Le esportazioni MIDI file, Live Set e MPC scrivono le note senza i MIDI FX.
  Le stampe di una traccia plug-in in un'esportazione Live Set o MPC hanno il
  suono con i MIDI FX.
- Una traccia congelata ha il suono con i MIDI FX. Cambiare la catena chiede
  prima **Unfreeze track N?** (vedi
  [Congelare una traccia](tracks.md#congelare-una-traccia)).
- Su una traccia con MIDI FX, una nota che suoni a mano esce dal MIDI fino a
  3 ms dopo.
- Finché un effetto è acceso, **STOP** chiude anche una nota che tieni a mano,
  su un kit un pad Note On.

### MIDI FX sui kit

La pagina **MIDI FX** di un kit è la quinta su **B2**, dopo **CLOUD**. In
Basic viene subito dopo **PLAY**. I suoi effetti sono di tutto il kit, non di
un singolo pad. In questa pagina **−** / **+** si spostano tra gli effetti e
non cambiano il banco.

![STRUM su un kit, con un plug-in dopo](../../images/screens/stagekitmidifx.png)

- I pad da A01 a F12 passano negli effetti. I pad da F13 a H16 suonano senza
  passarci, invariati.
- **STRUM** suona uno dopo l'altro i pad colpiti insieme, in ordine di pad:
  **DIR** su **Up** parte dal pad più basso, **Down** dal più alto, e
  **Alternate** cambia direzione ogni volta.
- **ECHO** non ha **PITCH**, **RANDOM** non ha **OCTAVE** né **RANGE**, e
  **SCALE** non è nella lista. Su un kit un'altra nota è un altro pad.
- Un colpo mantiene la sua intonazione, il suo filtro e la sua fetta, e il
  suono che ha il suo step. Le ripetizioni di **ECHO** li hanno anche loro.
- Un pad One Shot che va in loop si ferma al colpo successivo, quindi ogni
  ripetizione di **ECHO** lo spegne o lo accende.
- Un plug-in suona i pad da A01 a F12 con le note da 36 a 127: 36 è A01, 52 è
  B01. Le sue note suonano i pad come sono impostati. Un colpo che manda
  avanti con la stessa nota e nello stesso momento mantiene la sua intonazione,
  il suo filtro, la sua fetta e il suono dello step; uno che ritarda suona il
  pad come è impostato.
- Le note proprie di un plug-in sono nel mixdown e negli stem del brano. Non
  sono nelle esportazioni MIDI file, Live Set e MPC.
- Una traccia che diventa un kit perde i suoi MIDI FX, per esempio una traccia
  keygroup su cui carichi un kit MPC.

![RANDOM su un kit](../../images/screens/stagekitmidifxrandom.png)

Limiti mentre i MIDI FX di un kit sono accesi:

- Quando due pad dello stesso mute group suonano nello stesso step e uno dei
  due è oltre F12, senti quello fino a F12.
- Finché un plug-in nella catena è acceso e manda note, un pad Note On tiene
  una sola intonazione alla volta. In **16 LEVELS** una seconda intonazione
  chiude la prima.
- Un plug-in che non chiude una nota lascia un pad Note On che suona. Premi
  **STOP**, silenzia la traccia o escludi il plug-in per chiuderla.
- Finché è acceso un plug-in con latenza, i pad da F13 a H16 suonano prima
  degli altri.

### FX

**FX**: la catena di effetti della traccia. **K1**–**K3** regolano l'effetto
in vista; tieni premuto **SHIFT** per la sua seconda riga. **−** / **+** vanno
all'effetto prima o dopo e al **+**. Premi la manopola su un effetto per
modificarlo sulla pagina della catena della traccia (ogni riga, e lo schermo
proprio di un plug-in); **SAMPLE** torna a Stage. Premila sul **+** per aprire
la scelta degli effetti: quando aggiungi un effetto, o premi **B1**
(**BACK**), torni a Stage. Tocca **MUTE** per spegnere o accendere l'effetto
e **ERASE** per toglierlo; **SHIFT** + **ERASE** lo copia. Sono i tasti FX del
mixer (vedi [FX](mixer-and-effects.md#fx)).

## Tracce keygroup

Una traccia keygroup suona un solo strumento su tutti i suoi pad e tasti: un
SFZ, un programma keygroup MPC, un EXS, un preset DecentSampler, un preset
SoundFont, o un singolo campione. I suoi pad suonano note, come su una traccia
plug-in.

Per crearne una: seleziona una traccia vuota, gira su **Keygroup** e premi la
manopola. Scegli lo strumento o il campione nel browser. **SAMPLE SELECT**
sulla traccia riapre il browser per cambiarlo. **B2** (**PREVIEW**) suona ogni
campione, programma o strumento quando ci arrivi sopra, come su un kit. Il
fader regola il livello dell'anteprima. Perfect'OS ricorda entrambi quando
riavvii.

| Tasto | Pagine |
| --- | --- |
| **B1** | **TRIM** (**ZONES** su uno strumento), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES su una traccia keygroup](../../images/screens/keygroupzones.png)

**TUNE** sposta ogni nota. **AMP ENV** e **FILT ENV** hanno la riga **SHIFT**
di un pad del kit: **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay
dall'inizio o dalla fine, **SHIFT** + **K3** il release (il decay nel modo
Note On).

Il fader parte dal volume del suono e può prendere il pitch bend. Anche la
rotella dell'intonazione e il pedale di sustain di una tastiera MIDI lo
suonano.

In un'esportazione MPC 3 una traccia keygroup è una traccia keygroup MPC, e
le tracce keygroup di un progetto MPC 3 si aprono come tracce keygroup.

### La nota di un singolo campione

Quando un campione è caricato o registrato, Perfect'OS trova la nota che
contiene: una nota di basso, una nota cantata, una nota di sintetizzatore, o
la tonica di un colpo di accordo. Una traccia keygroup di quel solo campione
lo suona alla sua intonazione sul tasto di quella nota, tra G3 e F#4. I pad e
una tastiera MIDI suonano poi le note che portano scritte.

1. Crea una traccia keygroup e carica una nota di basso suonata in Mi.
2. Suona E4 sui pad o su una tastiera MIDI. Il campione suona com'è stato
   registrato.
3. Suona D4. Il campione suona un tono più basso.

- Una batteria, una frase, un rumore o un'intonazione che scivola non ha una
  nota. Suona alla sua intonazione su C4 (nota 60).
- Uno strumento (SFZ, programma, EXS, DecentSampler, SoundFont) mantiene le
  note impostate nel suo file.
- I campioni nei progetti salvati con versioni più vecchie suonano su C4,
  come prima.
- **TUNE** sposta il campione da lì.
- Un'esportazione MPC 3 suona il campione dalla stessa nota.

### Auto sample di un plug-in

Auto sample suona una traccia plug-in un tasto alla volta e registra ogni
nota. Il risultato è un programma keygroup MPC su una nuova traccia keygroup,
che usa quasi niente CPU e si apre su MPC One, Live, Key, X, Force e MPC
Beats.

1. Seleziona la traccia plug-in e imposta il suono che vuoi.
2. Premi **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** di nuovo
   chiude la scheda.
3. Aspetta il controllo (**CHECKING**, qualche secondo). Suona qualche nota e
   scopre che cos'è il plug-in. Finché il plug-in si sta ancora aprendo, la
   scheda mostra **OPENING** e avvia il controllo quando è pronto;
   **WAITING** significa che una stampa è in corso.
4. Imposta i riquadri. **B2** (o la manopola) mostra la riga successiva.
5. Premi **B3 SAMPLE** (o premi la manopola). Per mettere ogni nota su un pad
   di un kit invece, tieni premuto **SHIFT**: **B3** diventa **TO PADS** (vedi
   [Auto sample sui pad](#auto-sample-sui-pad)).

| Riga | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: la nota più bassa | **HIGH**: la nota più alta | **STEP**: semitoni tra le note, 1–24 |
| **NOTE** | **LAYERS**: layer di velocity, Auto o 1–8 | **HOLD**: per quanto tempo è tenuto ogni tasto (fino a 20 s), o Auto | **TAIL**: il release più lungo misurato |
| **SOUND** | **TAP**: Pre FX o Post FX | **LOOP**: Auto, On o Off | **LEVEL**: come suonato, o il più forte a −1 dB |

![La scheda AUTO SAMPLE](../../images/screens/autosample.png)

Sotto i tasti la scheda mostra quanti campioni fa, i tasti, circa quanto dura
il campionamento (**TIME**, dopo che il controllo ha suonato il plug-in) e il
massimo che occupa sulla scheda (**CARD**).

I pad suonano il plug-in, così puoi provare prima il suono; **−** / **+**
spostano la loro ottava. Mentre campiona, i segni sopra i tasti si accendono
man mano che ogni nota è fatta, e la nota in registrazione è disegnata mentre
suona: la parte tenuta, poi il release. **B1 CANCEL** lo ferma e cancella
quello che è stato fatto.

Quando ha finito, il programma è in **PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: il file della traccia per MPC 3. Il browser di Perfect'OS
  mostra questo.
- **<name>_[TrackData]**: i campioni, e **<name>.xpm**, il programma per un
  MPC con la versione 2 e per MPC Beats. Per usarlo lì, copia l'intera cartella
  **<name>** e carica l'.xpm da dentro **<name>_[TrackData]**. Un .xpm contiene
  4 layer di velocity per keygroup. Con di più, ciascuno dei suoi 4 suona le
  velocity di due (8 layer: i layer 2, 4, 6 e 8). L'.xty e la traccia keygroup
  in Perfect'OS li hanno tutti.

La prima traccia vuota diventa una traccia keygroup con le clip della traccia
plug-in, le clip Song, il mix e il pitch bend. Con **TAP** su Pre FX prende
anche gli effetti della traccia plug-in (non gli effetti plug-in); su Post FX
gli effetti sono nei campioni. La traccia plug-in resta com'era. **SHIFT** +
**−** annulla la nuova traccia; i file restano sulla scheda.

Il controllo imposta queste cose per te; il chip della scheda mostra il tipo:

| Trovato | Cosa fa Auto sample |
| --- | --- |
| **KEYS** | Campiona ogni **STEP** tasti, come impostato. |
| **MONO** | Il programma suona una nota alla volta e fa il glide come il plug-in (**GLIDE** mostra il tempo). **Mono, legato**: un tasto premuto mentre un altro è tenuto porta avanti la nota. **Mono, retrigger**: fa ripartire la nota. |
| **SPLIT** | Il plug-in ha due suoni affiancati sulla tastiera (un basso sotto un lead). Una linea sui tasti mostra dove parte quello alto. Ogni lato è controllato da solo e ha il suo modo mono o poli, hold, loop, release e risposta di velocity. |
| **DRUMS** | Campiona ogni tasto che fa un suono, un campione per tasto. **STEP** non è usato. Ogni batteria suona intera per quanto breve sia il tocco. |
| **VELOCITY** | Quanti layer di velocity servono al suono: **Tone, 5 layers** dove il suo timbro cambia con la velocity, **Accent at 101** dove salta (da lì parte un layer), **Level only** dove cambia solo il suo livello (un layer: la Velocity del keygroup lo segue). **LAYERS** su Auto ne prende quanti servono, fino a 8. |
| **TAKES ×3** | Ogni tasto è registrato tre volte e il programma le suona a turno. |
| **LOOPS** | Il suono continua a suonare finché un tasto è tenuto, quindi ogni nota va in loop e suona finché tieni il pad. Con **LOOP** su Auto questo segue il controllo; mettilo su On o Off per scegliere tu. |
| **HOLD Auto** | Un suono stabile è tenuto 2 s. Un suono che si muove mentre è tenuto (un LFO lento, oscillatori scordati) è tenuto 8 s e ha un loop lungo, così il suo movimento continua. Un suono che sfuma è tenuto finché si è spento. |

Su una traccia keygroup di un programma **MONO**, un tasto premuto mentre un
altro è tenuto fa quello che faceva il plug-in: porta avanti la nota sul nuovo
tasto (legato), o fa ripartire la nota (retrigger). Se rilasci quel tasto
mentre il primo è ancora tenuto, la nota torna al primo. Uno step **Slide**
porta sempre avanti la nota, su qualsiasi traccia keygroup. Il glide è
salvato nel programma, quindi funziona anche su un MPC. Le esportazioni MPC 3
impostano **Mono Retrig** di conseguenza. Un MPC con la versione 2 non ha
questa impostazione e fa sempre ripartire la nota.

- Ogni tasto copre le note fino a metà strada dal successivo tasto campionato.
- **LOOP** trova un loop nella parte tenuta di ogni nota e lo sfuma, così pad
  e organi sostengono. I suoni che si muovono mentre sono tenuti hanno un loop
  lungo diversi secondi. I suoni che sfumano mentre sono tenuti (pizzicati, un
  303) non vanno in loop su Auto; metti **LOOP** su On per tenerli.
- Quando lasci un tasto, la nota sfuma come sfumava quella del plug-in: Auto
  sample misura quanto in fretta cade il plug-in e quanto continua a suonare
  (eco, riverbero), e imposta di conseguenza il release del programma. Un
  suono che continua a suonare viene suonato come due keygroup sugli stessi
  tasti, uno con il release corto e uno con il lungo.
- **VEL**, nella riga sopra i riquadri, mostra i 16 colpi del controllo su un
  tasto, da piano a forte, ogni barra alta quanto il suo timbro. I layer si
  alternano pieni e tenui; quelli di un accento sono color ambra. Ogni layer è
  registrato alla sua velocity massima.
- **LEVEL** parte come suonato: la traccia keygroup è forte quanto la traccia
  plug-in con le stesse impostazioni. A −1 dB ogni campione è alzato della
  stessa quantità (il più forte a −1 dB), così i layer di velocity mantengono
  il loro equilibrio.
- Il programma segue la velocity quanto la seguiva il plug-in. Un plug-in che
  suona ogni nota allo stesso livello dà un programma che fa lo stesso.
- Un tasto su cui il plug-in non fa suono è lasciato fuori.
- Un campione uguale sui due lati (un sintetizzatore mono) è salvato come WAV
  mono. Occupa metà dello spazio sulla scheda e in memoria e suona uguale.

Alcune cose i campioni non le possono contenere, quindi il programma non le
ha:

- Quello che fanno nel plug-in la rotella di modulazione, l'aftertouch e gli
  altri controller.
- Il movimento che segue il tempo (un arpeggio, un LFO o un delay sincronizzati).
  È registrato al tempo a cui è stato campionato.
- Più di uno split. Se ne trova uno; un plug-in con tre suoni affiancati ne
  ottiene due.
- Su un MPC, il lato mono di uno split taglia la sua ultima nota ma non fa il
  glide, e un programma suona mono o poli nel suo insieme. In Perfect'OS ogni
  lato suona come il plug-in, a meno che il programma abbia più di 4 layer di
  velocity: la traccia suona allora l'.xty, dove il lato mono non fa il glide
  neanche lui.

### Auto sample di uno strumento esterno

Auto sample funziona anche su una traccia MIDI. Perfect'OS suona lo
strumento via MIDI e registra il suo suono da un ingresso. Avviene in tempo
reale: ogni nota suona per il suo hold e il suo release.

1. Collega lo strumento: il MIDI dall'MPC (la presa MIDI Out o l'USB) e il suo
   audio agli ingressi posteriori.
2. Seleziona la traccia MIDI e suona i pad per controllare che lo strumento
   risponda.
3. Premi **SHIFT** + **Pad 11** (Resample).
4. Sulla riga **SOUND**, imposta **SOURCE** (**K1**) sull'ingresso a cui è
   collegato lo strumento: Rear, Rear L, Rear R, Mic o USB. Parte su Rear.
5. Suona un pad e guarda il meter **IN**. L'ambra è vicino alla saturazione:
   abbassa lo strumento.
6. Imposta gli altri riquadri come per un plug-in e premi **B3 SAMPLE**.

![La scheda AUTO SAMPLE su una traccia MIDI](../../images/screens/autosamplemidi.png)

Perfect'OS prima ascolta l'ingresso una volta senza suonare niente, poi suona
una nota breve per misurare quanto ci mette lo strumento a rispondere. Segue
il controllo (**CHECKING**), e il campionamento parte subito dopo senza
ascoltare di nuovo l'ingresso. Ogni campione parte dove parte il suo suono.

- Non suonare lo strumento mentre campiona. Premere **PLAY** lo ferma.
- **SOURCE** è l'ingresso audio proprio della traccia (la pagina **AUDIO** in
  Edit; vedi
  [Sentire lo strumento attraverso la traccia](#sentire-lo-strumento-attraverso-la-traccia)),
  quindi senti lo strumento attraverso la traccia. La sorgente di Input Config
  non è usata e non cambia; il suo gain vale.
- **No sound at the input** (**NO SOURCE** quando non ne è impostata una):
  controlla i cavi, il canale MIDI e **SOURCE**.
- **The input is not quiet**: qualcosa suona o ronza all'ingresso prima della
  prima nota.
- **G#3 clips** (il tasto indicato): lo strumento ha raggiunto il fondo scala
  su quel tasto, per tre campioni di fila o più. Abbassa lo strumento e
  campiona di nuovo. Un picco che tocca il fondo scala per uno o due campioni
  viene tenuto.
- Quando il campionamento si ferma, il motivo resta in cima alla scheda in
  ambra, con il tasto su cui si è fermato in ambra sui tasti, finché premi di
  nuovo **SAMPLE**.
- Il programma va sulla prima traccia vuota come traccia keygroup con le clip
  della traccia MIDI, le clip Song e il mix. La traccia MIDI resta com'era.

### Auto sample sui pad

Come fa l'auto sampler di DFOS, Perfect'OS può mettere ogni nota campionata
sul suo pad di un nuovo kit, invece di fare un keygroup. Funziona su una
traccia plug-in e su una traccia MIDI.

1. Apri la scheda AUTO SAMPLE e impostala come sopra.
2. Tieni premuto **SHIFT**. **B3** ora diventa **TO PADS**.
3. Premi **SHIFT** + **B3** (o **SHIFT** + premi la manopola).

Il campionamento è lo stesso. Poi la prima traccia vuota diventa un kit, con
il nome del programma. Ogni nota va sul suo pad, la nota più bassa sul pad
A01, poi in su da lì. Quando una nota ha più layer di velocity, si usa il suo
layer più forte. L'intestazione dice quanti pad sono stati riempiti.

Va bene per una drum machine campionata suono per suono (una nota MIDI per
suono, **STEP** a 1), o per one-shot di sintetizzatore. I campioni restano in
**PerfectOS/Samples/Keygroups/<name>/** con il programma. Senza una traccia
vuota, i file sono salvati e non si crea nessun kit.

## Keys

Tieni premuto **SAMPLE** su una traccia strumento per vedere **Keys**. I 16
pad riempiono lo schermo. Ogni pad mostra la sua nota e il suo grado nella
scala. Le toniche sono nel colore della traccia. Finché tieni premuto
**SAMPLE**, **K1** imposta la tonica, **K2** la scala e **K3** la disposizione
dei pad.

![Keys](../../images/screens/keys.png)

- **K1**: tonica. **K2**: scala. **K3**: disposizione (Scale, Chromatic,
  Chords, 16 Levels, Drums o Prog). Chromatic suona ogni semitono dalla
  tonica, quindi non ha **K2**. Drums dispone i pad come quelli di un kit,
  con il solo **K3**; vedi
  [Plug-in drum machine](plug-ins.md#plug-in-drum-machine). Prog suona
  progressioni di accordi; vedi
  [Progressioni di accordi](#progressioni-di-accordi).
- **−** / **+**: ottava.
- **SHIFT** + **K3**: trasporta i pad da −12 a +12 semitoni.
- Pressione della manopola: apre Edit.

La tonalità e la scala appartengono al progetto. La disposizione appartiene a
ogni traccia. Per suonare la scala sui tasti bianchi di una tastiera MIDI,
vedi
[Suonare la scala sui tasti bianchi](midi-and-sync.md#suonare-la-scala-sui-tasti-bianchi).

## Progressioni di accordi

Il modo più rapido per fare accordi, su qualsiasi traccia tranne una traccia
audio o una sul layout Drums: tieni premuto **16 LEVELS** e premi
**B2** (**CHORDS**). I pad suonano allora la progressione di accordi della
traccia. Tieni premuto di nuovo **16 LEVELS** per **B2** (**FILE**), i file
di progressione sulla scheda, e **B3** (**SET**), per fare accordi tuoi. Vedi
[16 Levels](kits-and-sampling.md#16-levels). Anche **HERE** del Menu della
manopola su Stage ha **CHORDS** e **CHORD FILE**.

Il layout **Prog** suona una progressione di accordi: ogni pad suona un
accordo. Perfect'OS legge i file di progressione di MPC 3 (`.progression`).
Una progressione ha fino a 48 accordi, 16 in ciascuno dei banchi di pad da A
a C.

![Il layout Prog](../../images/screens/keysprog.png)

1. Tieni premuto **SAMPLE** su una traccia strumento per vedere **Keys**.
2. Gira **K3** su **Prog**.
3. Gira la manopola per selezionare una progressione. Il suo nome appare sullo
   schermo.
4. Suona i pad. Premi **PAD BANK** per i banchi B e C.

L'accordo segnato come tonica nel file è nel colore della traccia. Un pad
senza accordo è scuro.

| Comando | Azione |
| --- | --- |
| Manopola | Seleziona la progressione |
| **K1** | Tonalità. Tutti gli accordi si spostano nella nuova tonalità. |
| **K2** | Disposizione delle note: File (come nel file), Close, Open o Spread |
| **K3** | Layout |
| **−** / **+** | Ottava |
| **PAD BANK** | Banchi A–C |

Perfect'OS cerca le progressioni in queste cartelle sulla scheda SD, e nelle
loro sottocartelle fino a quattro livelli (per esempio una cartella per ogni
genere):

- `PerfectOS/Progressions` (le tue progressioni)
- `Progressions`
- `PerfectOS/Samples/Expansions` (nelle cartelle di ogni espansione)

### Fare i tuoi accordi

1. Su **Keys**, metti **K3** su Scale, Chromatic o Chords.
2. Tieni premuti i pad dell'accordo. **B2** mostra **STORE**.
3. Premi **B2**. Il layout passa a **Prog**. I pad vuoti hanno il contorno.
4. Premi il pad per l'accordo. Per annullare, premi **B1** (**BACK**).

![Salvare un accordo](../../images/screens/keysprogstore.png)

Perfect'OS salva la progressione in `PerfectOS/Progressions` sulla scheda SD.
Una nuova progressione si chiama Mine 1, Mine 2 e così via. Quando aggiungi
un accordo a una progressione di un'altra cartella, Perfect'OS salva la copia
modificata in `PerfectOS/Progressions` e non cambia il file originale.

Il progetto ricorda la progressione di ogni traccia, la sua tonalità e la sua
disposizione delle note.

## Tracce MIDI

Una traccia MIDI manda i suoi pad, le sue clip e il suo arpeggiatore a uno
strumento esterno, sulla sua porta e sul suo canale.

Per crearne una: seleziona una traccia vuota, gira su **MIDI** e premi la
manopola. Gira su **Out jack**, **USB-C** o **All USB** e premi di nuovo.

| Tasto | Pagine |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: apre le pagine Edit. |

**DEVICE**: **K1** porta (la presa MIDI Out, USB-C, tutti i dispositivi USB,
o un dispositivo USB per nome), **K2** canale. L'immagine mostra le note in
uscita.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: bank MSB, bank LSB e numero di programma. Perfect'OS li manda
quando cambiano e quando la traccia si carica. **Off** non ne manda nessuno.
L'immagine mostra i 128 programmi, sedici per riga, con quello mandato
acceso; i riquadri dicono i numeri.

**EDIT** (**B3**): ogni pagina della traccia MIDI (vedi
[Pagine Edit su una traccia MIDI](#pagine-edit-su-una-traccia-midi)). Premi
**SAMPLE** per tornare a Stage.

**CC**: tre CC MIDI su **K1**–**K3**. **SHIFT** + potenziometro imposta cosa
manda il potenziometro: un numero di CC, un CC a 14 bit, il pitch bend, la
pressione di canale o un NRPN. I movimenti dei potenziometri si registrano
come Motion. Ogni controller mostra il suo nome General MIDI sopra una barra
del suo livello; i riquadri dicono i numeri.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** campiona lo strumento in un programma keygroup; vedi
[Auto sample di uno strumento esterno](#auto-sample-di-uno-strumento-esterno).
Per sapere come sono state progettate le tracce MIDI, vedi le
[note di progetto delle tracce MIDI](../../MIDI_TRACKS.md).

### Pagine Edit su una traccia MIDI

Premi **B3** (**EDIT**) su Stage. **B1** e **B3** vanno alla pagina prima e
dopo. **B2** (**MAP**) elenca ogni pagina: gira la manopola su una e premi
per aprirla. Su una pagina con due righe di riquadri, gira la manopola per
cambiare riga.

| Pagina | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: da −50 a +50 ms. − manda le note della clip così tanto in anticipo, per uno strumento che si sente in ritardo (uno su un computer: circa −12 ms); + più tardi. Quello che suoni esce subito (fino a 3 ms dopo con i MIDI FX), più tardi solo con un delay + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Seconda riga: il programma proprio di questa clip, mandato quando la clip parte |
| **SLOTS 1**–**8** | Tre potenziometri a pagina, 24 in tutto. Seconda riga: cosa manda ciascuno (CC, CC a 14 bit, pitch bend, pressione di canale o NRPN). | | |
| **PADS** | **LAYOUT**, come su Keys | **NOTE**: su Drums, la nota dell'ultimo pad suonato, con il suo nome di batteria General MIDI | |
| **EXPRESS** | **BEND** | **PRESSURE**: come esce la pressione dei pad (Poly, Channel o Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: un file `.syx` in `PerfectOS/SysEx` sulla scheda | **ON LOAD**: mandalo quando il progetto si carica | Premi la manopola per mandarlo ora |

I primi tre slot sono i potenziometri della pagina **CC** su Stage.

### Sentire lo strumento attraverso la traccia

La pagina **AUDIO** riporta il suono dello strumento dentro Perfect'OS sulla
traccia MIDI. Suona allora attraverso il livello, la panoramica, gli effetti e
i send della traccia, come il suono di qualsiasi altra traccia.

1. Collega l'audio dello strumento agli ingressi posteriori (o all'ingresso
   mic, o all'USB).
2. Seleziona la traccia MIDI e premi **B3** (**EDIT**) su Stage.
3. Premi **B2** (**MAP**), gira su **Audio** e premi la manopola.
4. Gira **K1** (**SOURCE**) sull'ingresso a cui è collegato lo strumento,
   come il **SOURCE** di Record e di una traccia audio.
5. Suona i pad. Lo strumento suona attraverso la traccia.

| Comando | Azione |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic o USB. |
| **K2** (**MONITOR**) | On: l'ingresso suona attraverso la traccia. Off: la traccia è muta. |
| **K3** (**LEVEL**) | Il livello dell'ingresso nella traccia. |

L'USB da un computer suona direttamente sulle uscite finché **USB-C in** di
Settings è su **Direct** (il valore predefinito), al **LEVEL** della traccia,
livello e panoramica ma senza i suoi effetti, così uno strumento sul computer
risponde prima ai pad. **MONITOR** lo accende e lo spegne comunque, e
silenziare la traccia lo fa sfumare. Metti **USB-C in** su **Tracks** per
sentirlo attraverso gli effetti della traccia.

L'MPC prende il suono dal mic o dagli ingressi posteriori, non da entrambi
insieme, e gli ingressi posteriori hanno la precedenza. Finché un'altra
traccia MIDI o un loop del Looper usa gli ingressi posteriori, una traccia
impostata su **Mic** mostra **IN USE** ed è muta. Due tracce MIDI possono
prendere Rear L e Rear R. Input Config e le tracce audio seguono la stessa
regola.

## Registrare uno strumento o una voce come note

Su una traccia plug-in, keygroup o MIDI, Record ascolta quello che suoni o canti
e lo scrive come note in una clip della traccia.

1. Seleziona la traccia e premi **SAMPLE RECORD**.
2. Scegli l'ingresso con **K1** (**SOURCE**), la lunghezza con **K2**
   (**REC LENGTH**) e il livello che fa partire la take con **K3**
   (**THRESHOLD**), come [su un kit](kits-and-sampling.md#registrare-un-campione).
3. Premi **SHIFT** + **B1** (**NOTES**) e imposta quello che suoni (vedi sotto).
   **SHIFT** + **B1** di nuovo riporta **SOURCE**.
4. Premi la manopola e suona. La take parte alla soglia; premi di nuovo per
   partire subito.
5. Premi la manopola o **STOP** per finirla. Con una **REC LENGTH** finisce da
   sola.

![Una take su una traccia plug-in](../../images/screens/record_notes_take.png)

Le note vanno nella clip selezionata se è vuota, altrimenti nella prossima clip
vuota. Non sono quantizzate. Un solo **UNDO** le toglie. Una take può durare 60
secondi, e il suo suono non viene conservato.

| **NOTES** | Valori |
| --- | --- |
| **K1** (**SOUND**) | **Voice** (voce), **Guitar** (chitarra), **Bass** (basso), **Piano**, o **Other** per un flauto, una tromba e il resto. |
| **K2** (**PLAY**) | **Mono**: una nota alla volta. **Poly**: accordi. Voice è sempre Mono. |
| **K3** (**BENDS**) | **Off**: una corda tirata è una nota sola, all'altezza da cui parte. **Steps**: ogni semitono tenuto da un bend è una nota a sé. **Bend**: una nota sola, con il bend nella corsia del pitch bend della clip. Piano è sempre Off. |
| **SHIFT** + **K3** (**RANGE**) | Fin dove arriva **Bend**: 2, 3, 4 o 12 semitoni. Impostalo come l'estensione del pitch bend del sintetizzatore. Quella di un keygroup è sempre 2. |

Gli accordi sono una bozza. Aspettati che qualche nota manchi o sia sbagliata, e
correggile su [Roll](sequencing.md#gli-editor-di-clip). **Piano** e **Guitar**
indovinano più note degli accordi, e le melodie a una nota vengono più fedeli
degli accordi. In **Poly**, **Bend** scrive un bend solo mentre una nota suona da
sola.

### Guitar e Piano richiedono più tempo

Con **SOUND** su **Guitar** o **Piano**, una rete neurale addestrata su quello
strumento trova le note. Gira sull'MPC stesso e non manda niente da nessuna
parte.

- Per leggere una take ci vuole circa la sua durata, fino al doppio in un
  progetto carico. La riga in alto mostra la percentuale. Gli altri suoni
  richiedono qualche secondo.
- Puoi lasciare Record e continuare a lavorare. Le note vanno nella clip quando
  sono pronte.
- Premi la manopola per annullare. La take allora è persa.
- Se il messaggio dice **basic**, come in **A1 · 12 basic**, la rete non ha
  girato, e le note sono state trovate come per gli altri suoni. Il progetto
  lascia troppa poca memoria libera (servono circa 600 MB), oppure manca la
  cartella `notes` in `autorun/perfectos` sulla scheda.

### Dopo la take

L'immagine mostra le note sopra il suono. Le note deboli lasciate fuori sono
solo contorni. I potenziometri cambiano la clip fatta dalla take:

- **K1** (**SENSITIVITY**): alzalo per far entrare le note deboli, abbassalo per
  lasciarne fuori di più. Se il messaggio dice **Only faint notes**, nella clip
  non c'è ancora niente: alzalo.
- **K2** (**PLAY**) e **K3** (**BENDS**), come sopra.
- **SHIFT** + **B1** passa a **SOUND**, poi a **SOURCE**. Un nuovo **SOUND** o
  **PLAY** legge di nuovo la take.

Questo dura fino alla prossima take, o finché non lasci Record o selezioni
un'altra traccia. Se modifichi tu la clip, i potenziometri non la cambiano più.

### Una frase che hai già suonato

**SHIFT** + **SAMPLE RECORD** (Audio Recall) trasforma in note l'ultima frase
dell'ingresso, con le stesse impostazioni. Torna indietro quanto dice
**Recall length** in Settings, al massimo 60 secondi.

### Suonare la traccia dal vivo con una chitarra o un basso

Con **LIVE** acceso, la chitarra o il basso all'ingresso suona la traccia mentre
lo suoni.

1. Su Record, premi **SHIFT** + **B1** (**NOTES**) e metti **SOUND** su
   **Guitar** o **Bass**. **LIVE** funziona con questi due.
2. Premi **SHIFT** + **B3** (**LIVE**) e suona una nota alla volta, senza
   accordi.
3. Se le note leggere non suonano, abbassa **THRESHOLD**. Se il rumore suona
   delle note, alzalo.

Lo schermo mostra la nota, di quanto è stonata e le ultime otto note.

- Con **SEQ RECORD** acceso, le note vanno nella clip, come fanno i pad.
- **SENSITIVITY**: più alta è più rapida, con più note sbagliate. Premi
  **SHIFT** + **B1** con **LIVE** acceso finché non appare.
- Per trovare le note basse ci vuole più tempo che per quelle alte, quindi un
  basso risponde più tardi di una chitarra.
- Una corda tirata suona le note più vicine. **PLAY** e **BENDS** qui non fanno
  niente.
- **SHIFT** + **B3** di nuovo lo spegne. Lo spegne anche lasciare Record, far
  partire una take o selezionare un'altra traccia.

---

Previous: [Plug-in](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Tracce audio](audio-tracks.md)
