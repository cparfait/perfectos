# Tracce

Previous: [Le basi](basics.md) · [Contents](../GUIDE.md) · Next: [Kit e campionamento](kits-and-sampling.md)

## Scegliere una traccia

Tieni premuto **PAD BANK** e premi un pad. Funziona in qualsiasi pagina. Il
pad 1 è la traccia 1. Per vedere le tracce una accanto all'altra, apri il
[mixer](mixer-and-effects.md#il-mixer): anche i suoi pad scelgono le tracce.

Finché **PAD BANK** è tenuto premuto i pad sono le tracce, e lo schermo resta
sulla pagina in cui sei. Cambiano solo i tasti: **TRACKS**, **MOVE** e
**COPY**. Tenere premuto **PAD BANK** non cambia mai il banco; solo un tocco lo
fa. **K1**–**K3** impostano il livello, la panoramica e la mandata al bus A
della traccia scelta finché è tenuto premuto, in qualsiasi pagina.

- Premi **B1** (**TRACKS**) per aprire il mixer sulle tracce.
- Premi **B2** (**MOVE**), poi una traccia, poi un pad per spostare la traccia
  lì. Una traccia già presente scambia il posto con lei. La traccia porta con
  sé il suo suono, le clip e la striscia del mixer, e tutto ciò che si
  riferisce a lei: le sue clip della Song, le sorgenti del Looper, le tracce
  di Knob FX, le chiavi del sidechain, i colpi di Pad FX tenuti in qualsiasi
  clip, e le corsie **MOD** e **MACRO**.
- Premi **B3** (**COPY**) o **SHIFT** + **ERASE**, poi una traccia, poi un pad
  per copiare lì la traccia.
- Durante uno spostamento o una copia lo schermo mostra le tracce. **B1**
  (**BACK**) torna indietro di un passo.
- Premi **ERASE** + pad per svuotare quella traccia (un annullamento).
- Gira la manopola o premi **−** / **+** per cambiare il banco del kit.

![Spostare una traccia](../../images/screens/movetrack.png)

## Colore della traccia

Ogni traccia ha un colore: la traccia 1 corallo, la traccia 2 ambra e così
via. Puoi dare a una traccia un altro colore, per esempio un azzurro acquoso
per un suono di pad.

1. Scegli la traccia.
2. Nel mixer, tieni premuto la manopola per aprire il Menu. Premi
   **TRACK COLOUR**.
3. I pad si accendono nei 16 colori. Premi un pad, o gira la manopola, per
   scegliere un colore. La traccia lo mostra subito: sullo schermo, sui pad e
   sulla luce del fader.
4. Premi **B3** (**DONE**) o premi la manopola per tenerlo. **B1** (**BACK**)
   tiene il colore che aveva la traccia. **B2** (**DEFAULT**) ridà alla
   traccia il colore del suo posto.

Una traccia tiene il suo colore quando la sposti o la copi, e quando la
svuoti. Anche le sue clip, le clip della Song e i pad del kit impostati sul
colore della traccia lo prendono. Annulla rimette il colore. Il progetto lo
conserva; le versioni più vecchie di Melodee aprono il progetto con ogni
traccia del colore del suo posto.

## Velocità della traccia

Una traccia può suonare le sue clip più lente o più veloci: ×1/64, ×1/32,
×1/16, ×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 o ×4. Impostala in Clips con **SHIFT** +
**K3** (**SPEED**). A ×1/64 una battuta della clip dura 64 battute. Le note
restano come scritte. L'intestazione di Clips e l'elenco delle tracce
mostrano la velocità quando non è ×1.

## Direzione della traccia

Una traccia può suonare gli step delle sue clip in avanti (**FWD**),
all'indietro (**REV**) o in un nuovo ordine a ogni giro (**RND**). Premi
**SHIFT** + **LOOP** in Clips per scorrerli. Uno step è uno step della Q della
clip; ogni nota mantiene il suo posto nello step e la sua lunghezza.

- **REV** suona per primo l'ultimo step.
- **RND** suona ogni step una volta per giro, in un ordine suo a ogni giro.
  Gli ordini sono gli stessi ogni volta che la clip suona dall'inizio.
- Motion e i suoi blocchi seguono gli step. Una corsia del kit con una
  lunghezza propria gira sulla sua lunghezza.
- La testina degli editor mostra lo step che suona.
- Una traccia audio suona in avanti.

L'intestazione di Clips mostra ◀ o un dado accanto alla velocità, e lo stesso
fa la cella della clip in riproduzione.

## Fare una nuova traccia

Un nuovo progetto non ha tracce: si apre sulla traccia 1 con i tipi di
traccia.

Scegli una traccia vuota con **PAD BANK** + pad (nel mixer, poi premi
la manopola), oppure premi **SAMPLE** su una traccia vuota. Stage mostra i tipi
di traccia come sull'MPC: **Drum**, **Keygroup**, **Plugin**, **MIDI** e
**Audio**, poi **Learn** per le lezioni. Gira la manopola per scorrere le schede
e premilo per scegliere la scheda al centro. Fare una traccia è un solo passo
di annullamento.

![Una traccia vuota](../../images/screens/stageemptytypes.png)

| Tipo | Premi |
| --- | --- |
| **Drum** | Apre le sorgenti Drum (sotto). |
| **Keygroup** | Fa una [traccia keygroup](instrument-and-midi-tracks.md#tracce-keygroup): uno strumento o un campione suonato sui tasti. Si apre per lei il browser Samples. **B1** (**CANCEL**) in cima a Samples lascia la traccia vuota. |
| **Plugin** | Fa una traccia plug-in. Si apre la scelta del plug-in. La traccia resta vuota finché non scegli un plug-in. |
| **MIDI** | Apre le porte MIDI (sotto). |
| **Audio** | Fa una [traccia audio](audio-tracks.md), che registra l'ingresso nelle sue clip. Stage si apre sul suo **INPUT**. |
| **Learn** | Non fa nessuna traccia: apre **LEARN**, le lezioni con la voce (vedi [Lezioni](basics.md#lezioni)). **B1** torna a **GO** del Menu. |

Drum e MIDI mostrano poi le loro sorgenti. Premere fa la scheda al centro.
**B1** (**BACK**) torna ai tipi.

![Sorgenti Drum](../../images/screens/stageemptykit.png)

| Sorgente | Fa |
| --- | --- |
| **DRUM** Card | Un kit. Si apre il browser Samples per il suo primo campione. **B1** (**CANCEL**) in cima a Samples lascia la traccia vuota. |
| **DRUM** Empty | Un kit senza campioni. |
| **DRUM** Input | Un kit. Si apre Sample Record per registrare il suo primo campione. |
| **MIDI** Out jack | Una traccia MIDI sulla presa MIDI Out. |
| **MIDI** USB-C | Una traccia MIDI sulla porta USB-C. |
| **MIDI** All USB | Una traccia MIDI su ogni dispositivo MIDI USB. |

Finché la traccia non è fatta, gli altri tasti aspettano. **PLAY**, **STOP** e
**TAP TEMPO** funzionano ancora, e **PAD BANK** + pad sceglie un'altra
traccia. **SHIFT** + **Pad 16** apre Project e **SHIFT** + **Pad 8** apre
Settings, come stampato. Ci arrivi anche dal [Menu](basics.md#il-menu).

Sui tipi, **B1** (**CANCEL**) sceglie la traccia più vicina che non sia
vuota. Quando ogni traccia è vuota, **B1** non ha nessun compito.

Quando scegli una traccia vuota con un pad (nel mixer, con **PAD BANK** tenuto
premuto, o su una corsia della Song), Stage si apre e, una volta fatta la
traccia, torni alla pagina da cui l'avevi scelta.

## Congelare una traccia

Congelare rende le clip di una traccia in file audio (stampe) sulla scheda. La
traccia congelata suona le stampe invece del suo suono e della sua catena di
effetti. Questo risparmia CPU. I pad suonano ancora il suono dal vivo.

1. Scegli la traccia.
2. Premi **SAMPLE RECORD** per aprire il foglio **PRINT**. Su un kit, premi
   **SAMPLE RECORD** per Record, poi **B3** (**PRINT**).
3. I pad sono le clip della traccia. I pad accesi vengono stampati. Tocca un
   pad per lasciare fuori la sua clip o riprenderla. **B2** (**ALL**) accende
   ogni clip con note. **−** / **+** cambiano il banco delle clip.
4. **K1** (**TAP**): **Post FX** stampa il suono con la sua catena di effetti;
   **Pre FX** stampa il suono da solo, e la catena gira dal vivo.
5. **K2** (**TAIL**): **Loop** (la fine si avvolge sull'inizio), **Ring** (un
   passaggio e la sua coda) o **Cut** (un passaggio).
6. Premi **B3** (**FREEZE**).

![Il foglio PRINT](../../images/screens/print.png)

Accanto ai pad due barre mostrano la scheda e la CPU. **CARD**: lo spazio
usato della scheda, con la parte che prendono le stampe in azzurro ghiaccio e
la loro dimensione in MB. **CPU**: il carico della traccia, con la parte che
il congelamento risparmia in azzurro ghiaccio e quanta è (**−22 %**). Mentre
le stampe vengono fatte, **B1** (**CANCEL**) le annulla. La traccia suona dal
vivo finché le stampe non sono pronte, poi passa a esse su una linea di
battuta.

Per congelare singole clip, tieni premuto **SEQ** e premi **SAMPLE RECORD**:
ogni pad di clip congela o scongela quella clip. Le stampe vengono fatte
quando lasci andare **SEQ**. Le altre clip suonano dal vivo.

**SHIFT** + **B3** (**DEEP FREEZE**) congela ogni clip con note e scarica
anche i plug-in della traccia per risparmiare memoria; i suoi pad allora non
suonano niente. Funziona nel foglio PRINT e in Stage di una traccia congelata.

Un plug-in nei [MIDI FX](instrument-and-midi-tracks.md#midi-fx) della traccia
può suonare in una clip senza note. Finché c'è un plug-in così, **ALL** e
**DEEP FREEZE** prendono anche le clip senza note che la traccia usa: quella
in cui si trova, e quelle nella sua catena di clip, in una scena o nella song
(una clip della Song in mute non conta). Quando una traccia con congelamento
profondo comincia più tardi a usare un'altra clip così, Perfect'OS la stampa
in quel momento. La clip tace finché la sua stampa non è pronta.

Le tracce MIDI non si possono ancora congelare: il loro foglio dice
**MIDI TRACKS** Later.

Livello, panoramica, mandate, mute e solo restano dal vivo su una traccia
congelata. Le mandate dei pad di un kit vengono stampate con lei e arrivano
ancora ai bus. Stage e l'intestazione del Menu mostrano un fiocco di neve su
una traccia congelata; Stage mostra la stampa della clip in riproduzione. Le
schede i cui valori sono nella stampa sono attenuate con un fiocco di neve.

Cambiare qualsiasi cosa di cui è fatta una stampa (il suono, un pad, la
catena, le note di una clip congelata) chiede prima **Unfreeze track N?**:
**B3** (**UNFREEZE**) o **B1** (**CANCEL**). Una traccia con congelamento
profondo non suona niente dal vivo, quindi un cambio a qualsiasi sua clip
chiede, anche su una senza stampa. Sulle altre tracce congelate puoi cambiare
una clip senza stampa: suona dal vivo. **SEQ RECORD** chiede su ogni traccia
congelata. Se lo armi su un'altra traccia e poi premi **PLAY** su una
congelata, le clip suonano, Perfect'OS chiede, e non viene registrato niente.

Un'altra traccia copiata su una congelata viene stampata di nuovo. Una traccia
con congelamento profondo prende tutte le clip arrivate. Una traccia MIDI, o
un kit con pad inviati ai submix, lì suona dal vivo.

Per scongelare, apri il foglio **PRINT** e premi **SHIFT** + **B1**
(**UNFREEZE**), oppure premi **B3** (**UNFREEZE**) senza nessuna clip accesa.
Una traccia con congelamento profondo mostra **THAWING** mentre i suoi plug-in
si ricaricano; nel frattempo le stampe suonano. Le stampe restano sulla
scheda. Al prossimo congelamento, vengono stampate di nuovo solo le clip che
hai cambiato.

---

Previous: [Le basi](basics.md) · [Contents](../GUIDE.md) · Next: [Kit e campionamento](kits-and-sampling.md)
