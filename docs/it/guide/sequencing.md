# Sequenza

Previous: [Tracce audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)

## Scene

Una clip sono le note e i Motion di una traccia. Una scena è un insieme di
clip, una per ogni traccia. Fino alla versione 0.4.5, Perfect'OS chiamava la
clip pattern e la scena sequence.

Le scene sono spente per impostazione predefinita: ogni traccia suona la clip
su cui l'hai messa, e nient'altro la cambia. Per usare le scene, metti
[Settings](settings.md) > **SEQ** > **Scenes** su **On**. Con **Scenes**
spento:

- **SEQ** apre Clips. Non c'è la pagina Scenes, e **B1** resta su Clips.
- Una clip che lanci e un mute che imposti non sono conservati in nessuna
  scena. L'intestazione di Clips non mostra nessuna scena, le celle non
  mostrano **S1** e la lista delle tracce non mostra il ≠.
- **SHIFT** + pad con **SEQ** tenuto premuto lancia una clip, come fa un pad.
- Spegnere **Scenes** lascia ogni traccia dov'è. Quello che le scene del
  progetto conservano resta nel file e torna quando riaccendi **Scenes**.

Durante una lezione, Perfect'OS mette **Scenes** su **On** e **Launch** su
**Next bar** (vedi [Quando parte un lancio](#quando-parte-un-lancio)), così
tutto risponde alla battuta successiva. Quando la lezione finisce, entrambe le
impostazioni tornano a come le avevi (vedi [Lezioni](basics.md#lezioni)).

Il resto di questa sezione è per **Scenes** acceso.

Una scena conserva una clip per ogni traccia, oppure conserva la traccia
spenta. Lanciare una scena mette ogni traccia sulla sua clip quando finisce la
scena che sta suonando, come sull'app originale (vedi
[Quando parte un lancio](#quando-parte-un-lancio)).

- La scena che hai lanciato per ultima è la scena corrente. Quando lanci una
  clip su una traccia (su Clips, o con **SEQ** tenuto premuto), la scena
  corrente la conserva.
- Una scena nuova non conserva niente: lanciarla non cambia nessuna clip, e
  ogni traccia continua a suonare. La prima clip che lanci al suo interno
  conserva le clip di tutte le tracce come suonano adesso.
- **SEQ** + **STOP** spegne la traccia selezionata nella scena corrente. Si
  ferma dove partirebbe un lancio. Premi di nuovo **SEQ** + **STOP**, o lancia
  una delle sue clip, per riaccenderla.
- Una scena conserva i mute delle tracce. Silenzia una traccia (**MUTE** +
  pad) e la scena corrente la conserva silenziata. Lanciare una scena
  silenzia e riattiva le sue tracce come le conserva, quando partono le sue
  clip. Una traccia per cui la scena non conserva niente mantiene il suo mute.
- Le clip sono condivise. Quando due scene conservano la stessa clip, una
  modifica cambia entrambe. Per cambiarne una sola, copia la clip (tieni
  premuto un pad e premine un altro) e lancia la copia. Una copia di scena
  (**SHIFT** + **ERASE** su Scenes) riceve copie delle clip.
- Le follow action, le catene e il brano non cambiano quello che una scena
  conserva.

### Quando parte un lancio

Mentre suona, [Settings](settings.md) > **SEQ** > **Launch** decide quando
parte un lancio:

- **Clip end** (il valore predefinito, come sull'app originale): una clip che
  lanci parte quando finisce la clip che sta suonando sulla sua traccia. Una
  scena parte quando finisce la clip più lunga che sta suonando su una
  qualsiasi traccia. Tutte le sue tracce partono insieme, con il tempo e i
  mute della scena. Anche una traccia spenta con **SEQ** + **STOP** si ferma
  lì.
- **Next bar**: il lancio parte alla battuta successiva.

Un lancio parte sempre su una linea di battuta. Quando la lunghezza di una
clip non è di battute intere, il lancio parte sulla prima linea di battuta
dopo la fine della clip. Mentre un lancio aspetta, la sua cella o il suo pad
lampeggia, la barra della posizione è color ambra e l'avviso ha un orologio.
Premi un altro pad per cambiare quello che viene dopo. Da fermo, un lancio
parte subito.

Le catene, il risultato di VARY, una nuova take, una cattura, un annullamento
e una clip aperta su Song partono alla battuta successiva. Mentre il brano
suona, Seq Record scrive un lancio dove parte (vedi [Song](song.md)).

Premi **SEQ** per aprire le pagine delle scene. **B1**–**B3** sono **SCENES**
(**CLIPS** con Settings > SEQ > **Scenes** Off), **ROLL** e **MOTION**.
**SEQ** apre l'ultima pagina aperta sulla traccia selezionata (Scenes, o
Clips con **Scenes** spento, finché non ne apri un'altra). Su una di queste
pagine, **SEQ** va a Scenes (Clips con **Scenes** spento). **SHIFT** + **SEQ**
apre Step Edit (vedi [Gli editor di clip](#gli-editor-di-clip)).

**Scenes** mostra le 16 scene del banco, disposte come i pad: il pad 1 in
basso a sinistra, il pad 13 in alto a sinistra. Premi un pad per lanciare la
sua scena alla battuta successiva (subito, da fermo). Vedi
[Pagina Scenes](#pagina-scenes) per il resto della pagina.

![Scenes](../../images/screens/scenes.png)

## Clip

Premi di nuovo **B1** su Scenes per aprire **Clips**. Il punto lungo sotto
**B1** mostra quale delle due pagine è aperta. Clips è la pagina per una
traccia: usala per scegliere la clip che la traccia suona nella scena
corrente.

**Clips** mostra le 16 clip della traccia selezionata, del banco in vista,
disposte come i pad. Premi un pad per lanciare la clip in quella cella solo
sulla traccia selezionata. La scena corrente la conserva. L'intestazione
mostra la scena corrente (**SCENE 2**), con il suo nome quando ne ha uno.
Quando c'è spazio, l'intestazione mostra anche il banco (**BANK A**) e Rec
Quantize: una calamita con **ON** o **OFF**. Una traccia a un'altra velocità
mostra la sua velocità (**×2**) a destra.

![Clips](../../images/screens/patterns.png)

Ogni cella mostra:

- Il nome della clip: il suo banco e il suo pad, da **A1** a **H16**. Ogni
  pagina e ogni avviso chiama una clip così. ▶ quando suona. Un orologio e un
  anello lampeggiante quando è in coda (vedi
  [Quando parte un lancio](#quando-parte-un-lancio)).
- Una tinta quando la clip ha note.
- Una freccia quando la clip ha una follow action.
- Le scene che conservano la clip: **S1 S2**, o **S1 +2** per più. Una
  modifica alla clip le cambia tutte.

Il lato destro elenca le otto tracce in vista: la direzione della traccia (▶
avanti, ◀ **REV**, un dado **RND**), la clip che ognuna suona, la velocità
della traccia quando non è ×1, e una barra di avanzamento (– quando non suona
niente). **OFF** segna una traccia spenta nella sua scena. Un segno ≠ mostra
una traccia che non è sulla clip che la scena corrente conserva per lei (una
follow action, una catena o Song l'ha spostata). Premi la manopola per
rimettere a posto ogni traccia. I pad si accendono come le celle.

| Comando | Azione |
| --- | --- |
| Pad | Lancia la clip della traccia selezionata (vedi [Quando parte un lancio](#quando-parte-un-lancio); subito, da fermo). |
| Tieni premuto un pad + pad | Copia la clip. Premi **PAD BANK** tra i due per copiare in un altro banco. |
| **ERASE** + pad | Cancella la clip: le sue note e i suoi Motion (un annullamento). |
| **ERASE** da solo | Cancella allo stesso modo la clip della traccia selezionata. |
| **SHIFT** + **ERASE** | Copia una clip: premi la clip, poi dove va (su questa traccia o su un'altra). |
| **SHIFT** + pad | I compiti **SHIFT** stampati. |
| Manopola | Seleziona la traccia precedente / successiva. |
| **SHIFT** + manopola | Sposta la testina di un passo della griglia. Da fermo, questo decide da dove continua **SHIFT** + **PLAY**. |
| Pressione della manopola | Lancia di nuovo la scena corrente: ogni traccia torna alla clip che conserva. |
| **PAD BANK** | Banco di clip A–H. I LED dei banchi lo mostrano. |
| **−** / **+** | Seleziona la traccia precedente / successiva. |
| **K1** | Lunghezza della clip: Free, da 1 a 16 battute una battuta alla volta, poi 24, 32, 48, 64, 96 e 128 battute. **Free** c'è per una clip vuota: la prima take decide la lunghezza (vedi [Lunghezza libera](#lunghezza-libera)). **SHIFT**: la lunghezza in sedicesimi, da 1 a 64 (fino a quattro battute di 4/4). Il riquadro mostra una lunghezza che non è di battute intere in sedicesimi: **7/16**. Le note oltre una lunghezza più corta sono conservate e suonano di nuovo quando la clip è più lunga. |
| **K2** | Griglia (Q): da 1/4 a 1/64, con le terzine. **SHIFT**: tempo in chiave: quello del progetto, oppure, con un tempo per ogni clip, quello proprio della clip selezionata (vedi [Tempo](#tempo)). |
| **K3** | Swing della clip della traccia selezionata (50–75 %, 50 % è dritto): ogni nota più vicina a uno step su due della griglia suona di quel tanto più tardi. **K3** di Time Correct imposta lo stesso swing. Lo swing di tutte le tracce è su [Tempo](#tempo). **SHIFT**: la velocità della traccia, da ×1/64 a ×4 (vedi [Velocità della traccia](tracks.md#velocità-della-traccia)). Il livello del metronomo è su [Tempo](#tempo). |
| **SHIFT** + **LOOP** | La direzione della traccia: **FWD**, **REV** o **RND** a turno (vedi [Direzione della traccia](tracks.md#direzione-della-traccia)). |
| **SHIFT** + **B1** | **SCENE**: il tempo e il nome della scena corrente. Non con **Scenes** spento. |
| **SHIFT** + **B2** | **FOLLOW**: la follow action della clip selezionata. |
| **SHIFT** + **B3** | **VARY**: la scheda delle variazioni. |

**SHIFT** + **B1** o **B2** di nuovo torna ai riquadri della clip. **B1**
va a Scenes (con **Scenes** spento, **B1** resta su Clips).

**SHIFT** + **PLAY** continua da dove si era fermata la riproduzione: il punto
della traccia selezionata nella sua clip, anche su una traccia a un'altra
velocità.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Gira la manopola per scegliere Thinner, Busier, Humanised, Reversed, Octave
  up o Octave down. Octave up e Octave down non sono disponibili su un kit.
  Il titolo della scheda nomina la clip in cui va il risultato (**Into A3**).
- **K1** imposta la quantità di Thinner, Busier e Humanised. Il suo riquadro
  resta in vista sotto la scheda.
- Premi la manopola o premi **B3** (**DO IT**) per scrivere il risultato nella
  prossima clip vuota. Suona dalla battuta successiva. **B1** (**BACK**)
  chiude la scheda.

## Tieni premuto SEQ

Tieni premuto **SEQ** su qualsiasi pagina. I pad diventano le clip della
traccia selezionata, come su Clips:

- La clip che suona è luminosa, una clip in coda lampeggia, le clip con note
  sono fioche.
- Premi un pad per lanciare quella clip sulla traccia selezionata (vedi
  [Quando parte un lancio](#quando-parte-un-lancio); subito, da fermo). Le altre
  tracce continuano a suonare. Una clip vuota parte lunga quanto quella che
  suona. La scena corrente la conserva.
- Ogni pad che premi lancia la sua clip: suona l'ultima premuta.
- Per fare una **catena** di clip (fino a otto), tieni premuto il primo pad e
  premi gli altri in ordine. Ognuna suona una volta, poi la successiva. Un pad
  che premi dopo lancia la sua clip e interrompe la catena.
- **SHIFT** + pad lancia quella **scena** su ogni traccia, come su Scenes.
  Finché **SHIFT** è tenuto premuto, i pad e la scheda mostrano le scene.
  Tieni premuto il pad della prima scena e premi gli altri per una catena di
  scene. Ogni scena suona quanto la clip della traccia selezionata al suo
  interno, poi parte la successiva.
- Per copiare una clip, usa **SHIFT** + **ERASE** (sotto), oppure tieni premuto
  un pad e premine un altro su Clips senza tenere premuto **SEQ**.
- **ERASE** + pad cancella le note e i Motion della clip (un annullamento).
  **SHIFT** + **ERASE** copia una clip: premi la clip, poi dove va.
- **−** / **+** lanciano la clip precedente / successiva.
- Per lanciare le scene con **SEQ** + pad e le clip con **SEQ** + **SHIFT** +
  pad, metti **Seq + pad** su **Scenes** in [Settings](settings.md) >
  **SEQ**. Una catena di clip è allora **SEQ** + **SHIFT** + pad tenuto +
  pad.
- **STOP** spegne la traccia selezionata dove partirebbe un lancio (con
  **Scenes** acceso, nella scena corrente). Premilo di nuovo per riaccendere la
  traccia.
- **K1**–**K3** impostano la lunghezza, la griglia e lo swing della clip della
  traccia selezionata. La manopola imposta il tempo. Premila per passare tra
  BPM interi e decimi.
- **B1**–**B3** aprono Scenes (Clips con **Scenes** spento), Roll e Motion.
- **PAD BANK** avanza di banco A–H (**SHIFT**: indietro).
- **SEQ RECORD** avvia una nuova take nella prossima clip vuota della traccia.
  Mentre suona, la registrazione parte subito e la take parte alla battuta
  successiva. Le note che suoni prima di quella battuta finiscono nell'ultima
  battuta della take.
- **SAMPLE RECORD** congela o scongela le clip. Vedi
  [Congelare una traccia](tracks.md#congelare-una-traccia).

Dopo 0,3 secondi la scheda mostra le clip della traccia selezionata e il
tempo. La clip che suona è accesa, quella che suona dopo lampeggia, e con una
catena un piccolo numero su un pad mostra il suo posto nella catena. Con
**SHIFT** tenuto premuto la scheda mostra le scene, e **OWN** mostra una
traccia che non è sulla clip che la scena corrente conserva per lei. **NOW**
**OFF** mostra una traccia spenta nella scena corrente.

![SEQ tenuto premuto: la scheda](../../images/screens/seqchain.png)

## Registrare

1. Seleziona una traccia e una clip.
2. Premi **SEQ RECORD**. Da fermo, questo arma la registrazione.
3. Premi **PLAY**. La registrazione parte. Mentre suona, **SEQ RECORD**
   registra subito.
4. Premi di nuovo **SEQ RECORD** per fermare la registrazione. La riproduzione
   continua.

![Registrazione armata](../../images/screens/recarmed.png)

La registrazione si aggiunge alle note già nella clip. Ogni take è un passo di
annullamento. Gira un potenziometro mentre registri per registrarlo come
Motion. Su Chop, registrano anche i pad delle fette (vedi
[Registrare le fette](kits-and-sampling.md#registrare-le-fette)).

- **SHIFT** + **Pad 4**: conteggio iniziale acceso o spento. Un pad colpito
  nell'ultimo sedicesimo del conteggio iniziale si registra all'inizio della
  take, finché lo tieni premuto.
- **SHIFT** + **TAP TEMPO**: metronomo Off, On, o Rec (solo mentre registri).
- **SHIFT** + **Pad 10**: **Rec Quantize** acceso o spento, come sull'MPC
  originale. Le note cadono sulla Q della clip (**K2** su Clips). Mentre la
  registrazione è armata, l'intestazione la mostra in rosso: una calamita e
  **Q 1/16** (la Q della clip), o **Q OFF**. Anche l'intestazione di Clips
  mostra una calamita con **ON** o **OFF** quando c'è spazio. I mute e i solo
  hanno la loro impostazione, **Mute quantize** (vedi
  [Mute e solo](basics.md#mute-e-solo)).
- Tieni premuto **PLAY** mentre suona: Fill. Suonano le note con una
  condizione FILL.
- **ERASE** + **SEQ RECORD** su un kit: cancella tutte le note del pad
  selezionato (un annullamento).

### Lunghezza libera

Una clip nuova è **Free**: non imposti la sua lunghezza prima di registrare. Il
riquadro **K1** mostra **Free**.

1. Seleziona una clip vuota. **K1** mostra **Free**.
2. Premi **SEQ RECORD** e suona. La clip cresce una battuta alla volta. Il
   riquadro mostra **A1 FREE** e le battute finora.
3. Premi di nuovo **SEQ RECORD**, o **STOP**. La clip finisce alla fine della
   battuta che sta suonando, e da lì va in loop.

- Se premi nel primo ottavo di una battuta, la clip finisce alla linea di
  battuta appena passata. Quello che hai suonato dopo la linea passa
  all'inizio.
- Quando altre tracce suonano clip con note, una clip nuova prende la
  lunghezza della più lunga tra loro, e **K1** mostra quella lunghezza. Per
  registrarla invece Free, gira **K1** sotto 1 battuta: il riquadro mostra
  **Free**, e la take cresce dalla battuta che sta suonando. La clip resta Free
  quando la lanci di nuovo.
- Una clip che lanci su Clips o con **SEQ** tenuto premuto prende la
  lunghezza della clip che suona, come prima.
- Gira **K1** su un numero di battute, o usa Half o Double Seq, per decidere
  tu la lunghezza. Su una clip vuota, gira **K1** sotto 1 battuta per avere di
  nuovo Free.
- Una take senza niente di registrato lascia la clip Free. Un annullamento
  toglie la take e rende di nuovo Free la clip.
- Una clip cresce fino a 128 battute al massimo. Mentre il brano suona, le
  take non crescono.

**Recall** (**SHIFT** + **SEQ RECORD**): Perfect'OS conserva sempre le note
che suoni, registrando o no. Recall mette l'ultima frase nelle clip: ogni
traccia che ha suonato va nella clip che suona quando quella è vuota,
altrimenti nella sua prossima clip vuota, e quelle clip iniziano a suonare.
In un progetto nuovo, un jam finisce in A1. È un passo di annullamento. In
[Settings](settings.md) (**SEQ**), **Capture bars** decide quante battute
prende Recall e **Capture quantize** come dispone le note.

Mentre il brano suona, **SEQ RECORD** scrive nel brano anche le clip che
lanci. Vedi [Registrare nel brano](song.md#registrare-nella-song).

## Gli editor di clip

**B2** (**ROLL**) e **B3** (**MOTION**) aprono gli editor di clip. Premi
**SHIFT** + **SEQ** per **Step Edit**, su qualsiasi pagina.

L'intestazione di Roll, Motion e Step Edit nomina la clip che modificano
(**B4**). Mentre la traccia suona un'altra clip (un lancio aspetta la fine
della clip), è color ambra, e accanto ci sono ▶ e la clip che senti: **B4**
**▶A1**. Su una traccia spenta il chip non ha la parte ▶ ed è disegnato come
un contorno. Anche i riquadri che appartengono a una clip la nominano:
**B4 LENGTH**, **B4 Q**.

Una tastiera MIDI che suona la traccia scrive note su Roll e Step Edit come
fanno i pad: su Roll con **SEQ RECORD** armato, su Step Edit sempre.

**Roll**

Roll è un piano roll. Su un kit, ogni riga è un pad.

![Roll](../../images/screens/roll.png)

- Gira la manopola per percorrere le note di uno step, dalla più bassa alla più
  alta, poi passa allo step successivo. **−** / **+** percorrono l'accordo
  nello step, poi spostano l'intonazione del cursore di un semitono.
- La nota sotto il cursore è bianca e nominata nell'intestazione. Il righello
  mostra il posto del cursore nel colore della traccia: battuta, movimento e
  step (**3.4.2**).
- Per scrivere note con i pad, fermati e premi **SEQ RECORD** (la sua luce
  lampeggia). Un pad scrive allora una nota al cursore, lunga uno step. Premi
  di nuovo **SEQ RECORD** quando hai finito. **PLAY** mentre lampeggia avvia
  una registrazione.
- Con **SEQ RECORD** spento, da fermo o mentre suona, un pad suona solo il suo
  suono e sposta il cursore sulla sua riga. Su una nota che parte al cursore,
  la sceglie.
- **PAD BANK** sposta i pad su di un'ottava (**SHIFT**: giù).
- **K1** lunghezza, **K2** velocity, **K3** probabilità della nota sotto il
  cursore. **SHIFT** + **K1**: sposta la nota in anticipo o in ritardo.
- Tieni premuto un pad sulla nota sotto il cursore e gira **K1**–**K3** per
  bloccare le corsie Motion su di essa. Tieni premuto anche **ERASE** e gira
  un potenziometro per togliere il blocco di quel potenziometro. La nota
  resta.
- **ERASE** premuto da solo cancella la nota sotto il cursore. **ERASE** + pad
  cancella ogni nota del tasto di quel pad (un annullamento).
- Premi la manopola per la scheda della nota: accent, slide, tie e cancella
  come riquadri. Una luce dopo la parola di un riquadro è accesa quando la
  nota ce l'ha. Gira la manopola per sceglierne uno e premila. **B1** la
  chiude.
- Premi di nuovo **B2** (**ROLL**) per i riquadri **TRIG** della nota: **K1**
  ratchet, **K2** ramp, **K3** condizione del trig, come su Step Edit. Il
  tasto diventa allora **TRIG**. Premilo di nuovo per tornare. **HERE** del
  Menu ha lo stesso interruttore: **TRIG CARDS** e **NOTE CARDS**. Roll
  mantiene i riquadri su cui l'hai lasciato: finché sono i riquadri **TRIG**,
  **B2** dice **TRIG** anche su Scenes, Clips, Motion, MOD e MACRO.
- Su un kit con 16 Levels acceso, Roll mostra il pad 16 Levels, una riga per
  ogni intonazione. Le righe prendono il nome dalla nota propria del campione
  quando ne ha una.

**Note marcate**: tieni premuto **SHIFT** e gira la manopola per marcare le
note una per una. L'intestazione mostra quante (**4 SEL**). Per marcare ogni
nota di un pad, tieni premuto il pad, poi premi **SHIFT**: tutte le sue note
nella clip sono marcate, aggiunte alle note già marcate. Tieni premuti altri
pad per marcare anche le loro. Lo stesso di nuovo le toglie. Con **SEQ
RECORD** armato, un pad premuto su un posto vuoto non scrive nessuna nota
quando **SHIFT** segue mentre è tenuto premuto. Su un pad tagliato la cui nota
sotto il cursore suona una fetta, il primo **SHIFT** marca le note di quella
fetta, il secondo tutte le note del pad, il terzo nessuna. Lascia **SHIFT**, e
i comandi agiscono su tutte le note marcate:

![Note marcate su Roll](../../images/screens/rollmarks.png)

- La manopola le sposta di uno step. **SHIFT** + manopola le sposta di una
  riga.
- **−** / **+** le spostano di un'ottava.
- **K1** e **K3** impostano la loro lunghezza e la loro probabilità.
- **SHIFT** + **K1** (**NUDGE**) le sposta tutte in anticipo o in ritardo dello
  stesso numero di tick, fuori dalla griglia. Il riquadro mostra quanto la
  nota sotto il cursore è lontana dalla sua linea della griglia (o la prima
  nota marcata). Quando una nota uscirebbe dalla clip o cadrebbe su un'altra
  nota della sua riga, non si sposta niente.
- **K2** sposta insieme le loro velocity: 60, 85 e 100 alzate di 10 diventano
  70, 95 e 110. Il riquadro mostra la più bassa e la più alta (**60-100**). Si
  ferma quando la più alta arriva a 127 o la più bassa a 1.
- **SHIFT** + **K2** (**VEL RAMP**) fa una rampa delle loro velocity dalla
  prima all'ultima. A 0 prendono tutte la velocity della prima nota, quindi
  **K2** le imposta allora tutte a un solo valore.
- **ERASE** + manopola le tira verso la griglia, di un quarto del percorso per
  ogni scatto.
- **ERASE** le cancella. **MUTE** le silenzia (disegnate vuote); premilo di
  nuovo per farle suonare.
- **NOTE REPEAT** passa al loro ratchet: 2, 3, 4, 6, 8, off.
- **SHIFT** + **ERASE** le copia. Sposta il cursore e premi la manopola per
  incollarle lì.
- Tocca **SHIFT** per togliere le marcature.

**SELECT**: per marcare note che non sono vicine, tocca **SHIFT** due volte
rapidamente. L'intestazione mostra **SELECT**, e le marcature che avevi
restano. La manopola e **−** / **+** spostano il cursore e lasciano le note
marcate dove sono; premi la manopola per marcare la nota sotto il cursore, o
per toglierle la marcatura. Tocca **SHIFT** una volta per uscire da
**SELECT**: le note marcate prendono allora i comandi come sopra.

I tasti stampati agiscono sulle note marcate, oppure sulla nota sotto il
cursore. Funzionano anche su Step Edit:

- **CHOP** divide ogni nota in due.
- **SHIFT** + **CHOP** rende le note legato: ognuna dura fino alla successiva.
- **SHIFT** + **LOOP** le inverte (senza nessuna marcata, le note in vista).
- **SHIFT** + **NOTE REPEAT** scrive l'arpeggio della traccia sopra ogni
  accordo come note. Non sui pad di un kit.
- **LOOP** suona in ripetizione solo le battute in vista (su Roll con note
  marcate, le loro battute), anche su una traccia a un'altra velocità. Si
  ferma quando premi di nuovo **LOOP**, esci dall'editor, o selezioni
  un'altra traccia o clip.

**Follow**: con **Follow** impostato in [Settings](settings.md) (**SEQ**),
Step Edit e Roll seguono la testina mentre la clip suona:

- **Off**: la vista resta dove l'hai lasciata.
- **Page**: quando la testina lascia la battuta in vista, entra in vista la
  battuta successiva. Il cursore mantiene il suo posto nella battuta.
- **Step**: il cursore va a ogni step mentre suona.

Mentre segue, la manopola non sposta il cursore. Fermati per spostarlo.
Finché tieni premuto uno step o una nota, o una scheda è aperta, la vista
resta ferma.

**Note preview**: con **Note preview** acceso in [Settings](settings.md)
(**SEQ**, acceso all'inizio), una nota che scrivi o sposti senza suonarla si
sente una volta:

- Step Edit in modo STEPS: uno step che imposti con un pad, e uno step tenuto
  premuto dopo che giri la manopola (la sua nuova intonazione, o su un kit il
  pad su cui si è spostato).
- Roll: le note marcate dopo che le sposti su o giù (**SHIFT** + manopola,
  **−** / **+** un'ottava) o le incolli (premi la manopola).

Uno spostamento con la manopola si sente quando la manopola si ferma. I pad e
i tasti MIDI si sentono mentre li suoni, con l'impostazione accesa o spenta.

**Step Edit**

Premi **SHIFT** + **SEQ** per aprire **Step Edit**, l'editor degli step.
Mostra la battuta del cursore: le note di ogni step si impilano per
intonazione e diventano più alte con la velocity. I colpi di ratchet stanno
affiancati. Uno step può mostrare un punto di accento, un arco di tie, un
segno di slide, un quadrato di blocco, un anello di condizione e il tick della
testina. Lo step del cursore è color ambra. Le battute della clip sono blocchi
in fondo. Il pannello sotto mostra i pad tenuti premuti, oppure le note dello
step e lo step successivo. L'intestazione mostra **STEP** e **BAR**.

![Step Edit](../../images/screens/stepedit.png)

I pad hanno due modi. **SHIFT** + **B1** (**PADS**) passa dall'uno all'altro.
Il LED su **PADS** è acceso nel modo **STEPS**. Ogni traccia conserva il suo
modo: Step Edit si apre nel modo in cui l'hai lasciato sulla traccia
selezionata. Caricare un progetto fa partire ogni traccia nel modo PLAY.

Modo PLAY (inserimento step):

- Suona un pad o un accordo. Viene scritto al cursore. Il cursore avanza
  quando rilasci i pad.
- **B2** (**REST**) avanza senza scrivere. **B3** (**BACKSPACE**) torna
  indietro e toglie quello step.
- La manopola sposta il cursore attraverso ogni battuta.
- **K1** lunghezza, **K2** velocity (Played usa la tua velocity), **K3**
  probabilità di quello che scrive un pad.
- Dopo che un pad scrive, **K1**-**K3** impostano la nota di quel pad sul suo
  step, la sua lunghezza, velocity e probabilità proprie: un pianoforte al
  100 % e una voce al 50 % possono dividere uno step. Il pad successivo
  riparte di nuovo dai valori sopra. Spostare il cursore con la manopola,
  **REST** o **BACKSPACE** riporta quei valori.
- **ERASE** + pad cancella tutti gli eventi di quel pad (un annullamento).
  **ERASE** premuto da solo cancella la nota al cursore.

Modo STEPS:

![Modo STEPS](../../images/screens/stepeditsteps.png)

- I pad sono i 16 step della battuta del cursore per un suono. Su un kit o una
  traccia Drums è l'ultimo pad che hai colpito; tieni premuto **SAMPLE** e
  premi un pad per sceglierne un altro. Su un sintetizzatore è l'ultima nota.
  L'intestazione mostra **STEPS** e il nome del suono.
- Premi un pad per impostare o cancellare uno step. I pad accendono gli step
  della battuta.
- **Tieni premuto uno step** e gira **K1**–**K3** per bloccare le corsie
  Motion su di esso (un blocco di parametro). Gira la manopola per cambiare la
  sua intonazione; su un kit questo sposta la nota sul pad successivo.
- **Togliere un blocco**: tieni premuto lo step, poi tieni premuto **ERASE** e
  gira il potenziometro del blocco. Le note dello step e i suoi altri blocchi
  restano. **SHIFT** + **−** riporta il blocco.
- **K1** lunghezza, **K2** velocity, **K3** probabilità dello step. Su un kit,
  **SHIFT** + **K1** (**LANE**) imposta la lunghezza della corsia del pad.
  Vedi [Corsie di lunghezza propria](#corsie-di-lunghezza-propria).
- **ERASE** + pad cancella lo step. **ERASE** premuto da solo cancella lo step
  del cursore.

![Un blocco di step](../../images/screens/stepslock.png)

In entrambi i modi:

- **B1** scorre i gruppi di riquadri: **NOTE**, **LOCK** (le corsie Motion
  bloccate sullo step del cursore; **ERASE** + potenziometro ne cancella
  una), **TRIG**, su un kit o un keygroup **SOUND** (vedi
  [Il suono proprio di uno step](#il-suono-proprio-di-uno-step)) e, su un kit o una
  corsia Drums, **EUCLID**.
- **TRIG**: **K1** ratchet (1–8 colpi), **K2** ramp, **K3** condizione del
  trig (Always, n:m, Fill, First, Pre, Nei e i loro opposti). Su un kit,
  **SHIFT** + **K2** imposta la rampa di intonazione di un pad.
- **EUCLID**: **K1** colpi, **K2** step, **K3** rotazione. **SHIFT** + **K1**
  imposta la lunghezza della corsia.
- **SHIFT** + **B2** (**TIE**) lega le note del cursore allo step successivo.
  Premilo di nuovo per slegarle.
- **SHIFT** + **B3** (**INSERT**) mette uno step vuoto al cursore e sposta il
  resto più avanti. Le note dell'ultimo step cadono oltre la fine.
- Altrimenti **SHIFT** + **K1**–**K3** impostano la lunghezza della clip in
  sedicesimi (il riquadro **STEPS**, fino a 64), la Q e il tempo in chiave.
- **−** / **+** cambiano l'ottava (su un kit, il banco).
- Pressione della manopola, **SEQ** o **SHIFT** + **SEQ** tornano a Scenes,
  Clips, Roll o Motion, qualunque sia stato aperto per ultimo sulla traccia.

![SHIFT tenuto premuto su Step Edit](../../images/screens/stepeditshift.png)

### Il suono proprio di uno step

Su una traccia kit o keygroup, **B1** su Step Edit ha un quarto gruppo di
riquadri, **SOUND**. Imposta cosa suona lo step del cursore, o lo step tenuto
premuto nel modo STEPS. Su un kit agisce sulla nota della corsia (quella
dell'ultimo pad).

| Riquadro | Valori |
| --- | --- |
| **K1** **SOUND** | **PAD** (il campione proprio del pad), o qualsiasi campione su un pad di kit o keygroup del progetto. Lo step lo suona attraverso il suo pad: l'accordatura, l'inviluppo, il filtro, i Pad FX e i send del pad. |
| **K2** **SLICE** | **PAD** (l'intera regione), una fetta del chop del campione, o **RND** (una fetta a caso a ogni colpo). |
| **K3** **PLAY** | **PAD** (come lo suona il pad), **FWD**, **REV**, o **RND** (avanti o invertito a caso a ogni colpo). |

- **ERASE** + potenziometro riporta quel riquadro su **PAD**.
- Uno step con un campione proprio ha un anello attorno alla sua nota. Le
  estremità di una nota mostrano **PLAY**: rivolte indietro per **REV**, in
  avanti per **FWD**, entrambe per **RND**.
- Il pannello mostra da dove viene il suono (la sua traccia e il suo pad), il
  suo nome, e l'intero campione con la fetta dello step accesa.
- **RND** sceglie nello stesso modo ogni volta che la clip suona dall'inizio,
  quindi una stampa o un render suona come l'hai sentita.

**SAMPLE SELECT** su Step Edit con uno step tenuto premuto (o sui riquadri
**SOUND**) mette i suoni sui pad:

| Comando | Azione |
| --- | --- |
| Pad | Lo step suona il campione di quel pad. Si sente una volta. |
| **−** / **+** | La traccia i cui pad sono mostrati (kit e keygroup). |
| **PAD BANK** | Il banco A–H (**SHIFT**: indietro). |
| Manopola | Il suono successivo o precedente di tutte le tracce. |
| **B1** (**CLEAR**) | Lo step suona di nuovo il suo pad: **SOUND**, **SLICE** e **PLAY** tornano a **PAD**. |
| **B2** (**SLICES**) | I pad diventano le fette del campione dello step. Premi un pad per impostare **SLICE**. |
| **SAMPLE SELECT** o pressione della manopola | Torna agli step. |

Uno step conserva il campione, non il pad: un pad caricato più tardi con un
altro campione lascia lo step com'è.

**Allungare la clip**: quando il cursore è sull'ultima battuta, un **+** e una
freccia compaiono sul bordo destro. La clip può crescere.

1. Gira la manopola oltre l'ultimo step, o premi **REST**, o continua a
   scrivere. Il cursore prosegue in una nuova battuta. I suoi step sono
   contorni e l'intestazione mostra **NEW BAR**.
2. Scrivi uno step lì: un pad nel modo PLAY, un pad nel modo STEPS, o un
   tasto di una tastiera MIDI. La clip cresce fino alla fine di quella
   battuta. Lo step e la nuova lunghezza sono un solo annullamento.

- Lascia vuota la nuova battuta e la clip resta com'era. Gira oltre e il
  cursore torna allo step 1.
- Nel modo STEPS, i pad oltre la fine della clip sono accesi fiocamente, come
  gli step vuoti. Premine uno per far crescere la clip.
- Una clip cresce fino a 128 battute al massimo.

![Una nuova battuta su Step Edit](../../images/screens/stepeditspare.png)

![I riquadri TRIG](../../images/screens/stepsratchet.png)

![I riquadri EUCLID](../../images/screens/stepseuclid.png)

**Motion**

Motion elenca ogni corsia della clip che contiene movimenti di potenziometro
registrati, una riga ciascuna: il nome della corsia a sinistra, la sua linea
lungo la clip a destra. L'intestazione mostra quante corsie contiene la clip.
Una corsia il cui slot di effetto è stato poi svuotato è elencata anch'essa,
con il suo slot e il suo parametro (**FX 2 PARAM 1**), così i suoi punti si
possono cancellare. Per registrare Motion, gira un potenziometro mentre
**SEQ RECORD** è acceso, su qualsiasi pagina. Un movimento registrato sopra
uno più vecchio lo sostituisce: i vecchi punti vanno via mentre il
potenziometro si muove, e restano dove lo lasci fermo. Su una traccia plug-in
o MIDI registra anche la pressione dei pad, una corsia **PRESSURE** per ogni
nota (**PRESSURE C4**). Una clip senza niente mostra **No motion**.

La corsia corrente ha la riga alta. **K1**–**K3** sono il suo gruppo di tre
corsie (corsie 1–3, 4–6 e così via), ognuna segnata nel colore del suo
potenziometro; le altre righe sono grigie. Si vedono sette righe alla volta.
Con di più, la lista segue la corsia corrente, e una freccia con un numero
mostra quante corsie ci sono sotto.

| Comando | Cosa fa |
|---|---|
| **−** / **+** | La corsia prima o dopo. Oltre **K3** le tre corsie successive passano sui potenziometri. |
| **K1**–**K3** | Gira: quella corsia corrente. Con **SEQ RECORD** acceso, il movimento è registrato al suo interno. La corsia di un pad di kit seleziona quel pad. |
| Pad (kit) | Suona il pad e mette la sua prima corsia come corrente. I pad con Motion sono accesi, il pad della corsia corrente bianco. |
| Manopola | Percorre i punti della corsia corrente. L'intestazione mostra dove si trova il punto sotto il cursore e il suo valore. |
| **ERASE** (da fermo) | Cancella il punto sotto il cursore. |
| **ERASE** tenuto premuto (mentre suona) | Cancella i punti della corsia corrente mentre la testina li supera, mostrati in rosso. Lascia per fermarti. Un annullamento. |
| **ERASE** + **K1**–**K3** | Cancella subito la corsia di quel potenziometro. **SHIFT** + **−** la riporta. |

Per cancellare un punto:

1. Scegli la corsia con **−** / **+**, il suo potenziometro o il suo pad.
2. Gira la manopola per percorrere i punti della corsia. Il punto sotto il
   cursore è bianco.
3. Premi **ERASE**. Il punto va via, e il cursore passa al successivo.

Su un kit, vengono registrati anche i mute dei pad. Con **SEQ RECORD**
acceso, tieni premuto **MUTE** e premi un pad: il mute entra nella clip sulla
corsia **MUTE** del pad, acceso o spento, senza passaggi intermedi. Ogni giro
della clip parte con i mute come li hai impostati, e **STOP** li rimette a
posto. La corsia appare su Motion come **A05 MUTE**; gira il suo
potenziometro per silenziare o riattivare lì il pad.

Il mute di un'intera traccia si registra allo stesso modo, su qualsiasi tipo
di traccia. Con **SEQ RECORD** acceso, apri il mixer, tieni premuto **MUTE** e
premi il pad della traccia. Il mute entra nella clip che quella traccia suona,
qualunque traccia sia selezionata, e appare su Motion di quella traccia come
**TRACK MUTE**. Un annullamento riprende l'intera registrazione, con i mute di
ogni traccia. Il mixer e i pad mostrano il mute che senti, e **MUTE** + pad lo
cambia. Le tracce congelate e le clip vuote non accettano mute, e i solo non
vengono registrati.

Viene registrato anche Flex Beat. Con **SEQ RECORD** acceso, premi un pad su
Flex Beat (**SHIFT** + **PAD FX**): l'effetto va sulla corsia **FLEX BEAT**
della traccia selezionata, e **K3** sulla sua corsia **FLEX MIX**. Ogni giro
della clip parte con Flex Beat su Empty e il mix come l'hai impostato, e
**STOP** rimette a posto entrambi. Con Loop acceso, un effetto che sta ancora
suonando quando la clip riparte riceve un punto all'inizio, così continua a
suonare. Un One Shot suona fino alla fine della sua battuta. Entrambe le
corsie cambiano il master, quindi usale su una traccia alla volta: quando due
tracce le hanno, conta l'ultimo punto. Un pad che premi a mano suona fino al
punto successivo della corsia.

![Motion](../../images/screens/motion.png)

Puoi anche disegnare Motion a mano, come punti uniti da linee rette, senza
**SEQ RECORD**. Tieni premuto **SHIFT** e premi **B3** (**DRAW**) per
accendere o spegnere il modo disegno. Finché è acceso, l'intestazione mostra
**DRAW** e dove si trova il cursore, e la luce del tasto è accesa mentre tieni
premuto **SHIFT**.

I punti vanno sulla corsia corrente. Per iniziare una nuova corsia, gira prima
il suo parametro, su qualsiasi pagina: con il modo disegno acceso, Motion la
elenca come una riga vuota, e **SHIFT** + **B3** la mette come corrente. Su
una clip senza ancora Motion, la prima corsia proposta è l'accordatura
dell'ultimo pad del kit, altrimenti il primo preferito della traccia.

| Comando | Cosa fa nel modo disegno |
|---|---|
| Manopola | Sposta il cursore di un passo di Q alla volta. Si ferma su ogni punto della corsia lungo la strada, e va fino alla fine della clip: un punto lì è il valore che la corsia raggiunge quando la clip riparte. |
| **PUSH** | Aggiunge un punto al cursore, al valore che la corsia ha lì. La corsia va in linea retta da lui al punto successivo. Prima del primo punto la corsia mantiene il valore del primo punto, dopo l'ultimo punto quello dell'ultimo. |
| **PUSH** su un punto | Lo fa passare tra una linea fino al punto successivo e un gradino che tiene (i punti registrati tengono). I punti su una corsia **MUTE** o **FLEX BEAT** tengono sempre. |
| **K1**–**K3** | Con **SEQ RECORD** spento: imposta il valore del punto sotto il cursore. Il riquadro mostra il valore del punto. Il fader fa lo stesso quando segue quel potenziometro. |
| **SHIFT** + manopola | Sposta il punto sotto il cursore lungo la clip. |
| **ERASE** | Cancella il punto sotto il cursore. |

I punti pieni sono punti con una linea, i punti cerchiati sono punti che
tengono. Ogni modifica è un passo di annullamento.

![Punti Motion](../../images/screens/motionpoints.png)

**B3** ha tre pagine: **MOTION**, **MOD** e **MACRO**. Premi di nuovo **B3**
per scorrerle. Il punto lungo sotto il tasto mostra quale è aperta. **B1** e
**B2** restano **SCENES** (**CLIPS** con Scenes Off) e **ROLL** (o **TRIG**)
su tutte e tre.

- **MOD**: otto modulatori. Ognuno è un LFO (sincronizzato o libero) o un
  envelope follower di una traccia o di un bus. Muove fino a quattro
  parametri ovunque nel progetto.
- **MACRO**: otto macro. Ognuna gira fino a otto parametri insieme, ciascuno
  tra il proprio valore minimo e massimo.
- **SHIFT** + **B3** (**ADD**) assegna l'ultimo potenziometro che hai girato
  al modulatore o alla macro in vista.
- **−** / **+** selezionano il modulatore o la macro. Gira la manopola per
  scegliere un bersaglio. Premi la manopola o premi **ERASE** per toglierlo.

| Pagina | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulatore 1–8 | Rate (un follower: rise) | La profondità del bersaglio |
| **MOD**, **SHIFT** | Off, LFO o Follow | Forma dell'LFO, o la sorgente del follower | Free o Sync (un follower: fall) |
| **MACRO** | Macro 1–8 | Il suo valore | L'estremo alto del bersaglio |
| **MACRO**, **SHIFT** | | | L'estremo basso del bersaglio |

![Un modulatore LFO](../../images/screens/modlfo.png)

## Corsie di lunghezza propria

Su un kit, la corsia di ogni pad può andare in loop con una lunghezza propria,
più corta della clip. Una corsia di charleston di 6 step in una clip di 16
step gira per conto suo contro gli altri pad.

![Una corsia di 6 step](../../images/screens/stepslane.png)

1. Premi **SHIFT** + **SEQ** per aprire Step Edit.
2. Premi **SHIFT** + **B1** (**PADS**) per il modo STEPS.
3. Tieni premuto **SAMPLE** e premi il pad di cui vuoi impostare la corsia.
4. Tieni premuto **SHIFT** e gira **K1** (**LANE**) per impostare la
   lunghezza della corsia in step. **All** è la lunghezza della clip.

L'intestazione mostra la lunghezza della corsia (**LANE 6**). Gli step oltre
la sua fine sono scuri, e la testina gira con la corsia.

| Comando | Azione |
| --- | --- |
| **SHIFT** + **K1** nel modo STEPS | Imposta la lunghezza della corsia: da 1 step a **All**. |
| **SHIFT** + **K1** sui riquadri **EUCLID** | Lo stesso. |

- La corsia parte con la clip, poi va in loop per conto suo. Le condizioni dei
  trig contano i giri propri della corsia.
- **SEQ RECORD** e Note Repeat scrivono le note della corsia dove la corsia le
  suona.
- Time Correct e il feeling della clip tengono le note della corsia dentro la
  corsia.
- Le note oltre la fine della corsia sono conservate ma non suonate.

## Clip di lunghezze dispari

La clip di ogni traccia va in loop alla sua lunghezza. Una clip di 7
sedicesimi su una traccia contro 16 su un'altra gira contro di lei: un
polimetro tra le tracce.

1. Su Clips, seleziona la traccia.
2. Tieni premuto **SHIFT** e gira **K1** per impostare la lunghezza in
   sedicesimi, da 1 a 64. Il riquadro mostra **7/16**.

- La clip parte sulla battuta in cui viene lanciata, poi va in loop per conto
  suo.
- Per battute intere, gira **K1** senza **SHIFT**.

## Time Correct

Premi **SHIFT** + **Pad 14**. Time Correct cambia il modo in cui la clip suona
senza spostare le note, finché non lo applichi.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** intensità, **K2** griglia (**Q**, su **K2** come su Clips), **K3**
  lo swing della clip, lo stesso swing di **K3** su Clips. L'intensità sposta
  le note verso la griglia; lo swing suona a qualsiasi intensità.
- **SHIFT** + **K1** humanize, **SHIFT** + **K2** humanize della velocity,
  **SHIFT** + **K3** quantità di groove.
- **ERASE** + un potenziometro riporta quel valore al suo valore predefinito.
- I pad suonano i suoni della traccia, quindi senti il timing mentre giri.
- **−** / **+** vanno alla clip precedente o successiva della traccia.
- **B3** (**QUANTIZE**) lo spegne e lo accende, per confrontare.
- **SHIFT** + **B2** (**ALL**) applica le stesse impostazioni alle altre clip
  della traccia.
- **B1** (**APPLY**) sposta le note dove Time Correct le suona, con le
  velocity che senti, e rimette Time Correct su spento. La clip suona uguale,
  e Roll e Step Edit mostrano le note sulla griglia. L'annullamento lo
  riprende. **APPLY** appare finché Time Correct cambia la clip.
- Premi di nuovo **SHIFT** + **Pad 14** per chiuderlo.

### Prendere il groove da un'altra clip

![Time Correct con B2 tenuto premuto](../../images/screens/timecorrectgroove.png)

1. Tieni premuto **B2** (**GROOVE**). I pad e lo schermo mostrano le clip
   della traccia: la clip del groove accesa, la clip che stai correggendo
   bianca, le clip con note fioche.
2. Premi un pad. Il timing e gli accenti della sua clip suonano subito sulle
   tue note. Premi di nuovo lo stesso pad per nessun groove.
3. Premi **PAD BANK** per il banco di clip successivo, **−** / **+** per le
   clip di un'altra traccia.
4. Lascia **B2**. I pad suonano di nuovo i suoni della traccia, e lo schermo
   mostra **GROOVE** con il nome della clip.

Una clip scritta sulla griglia (inserimento step, o registrata con Rec
Quantize acceso) dà un groove solo di accenti: le sue note non hanno timing da
prendere.

## Metà e doppio

| Comando | Azione |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Dimezza la lunghezza della clip. Quello che sta nella seconda metà viene tolto. |
| **SHIFT** + **Pad 3** (Double Seq) | Raddoppia la lunghezza della clip. La nuova metà è una copia della prima, o vuota: **Double Seq** in [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Ogni nota due volte più lontana dall'inizio e due volte più lunga. La lunghezza resta: le note spostate oltre la fine vengono tolte. |
| **SHIFT** + **Pad 7** (Double Speed) | Ogni nota a metà distanza dall'inizio e lunga la metà. La lunghezza resta. |

I Motion e i punch dei Pad FX conservati seguono le note. Ognuno è un passo di
annullamento.

## Scene e follow action

Una scena conserva una clip, o off, per ogni traccia (vedi
[Scene](#scene)). Clips mostra la scena corrente nella sua intestazione.

- Su Clips, premi la manopola per lanciare di nuovo la scena corrente: ogni
  traccia torna alla clip che conserva, al tempo della scena.
- **SHIFT** + **B1** (**SCENE**): **K1** imposta il tempo della scena
  corrente (sotto 30 è None), **K2** il suo colore. Premi la manopola per dare
  un nome alla scena. Premi **ERASE** per cancellare la scena (un
  annullamento). L'intestazione mostra **SCENE** e il numero della scena, e il
  suo nome.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) imposta la **follow action** della clip
selezionata: cosa fa la clip dopo che ha suonato per un po'.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop o Return. **Return**
  torna alla clip che la traccia suonava prima di questa, ovunque sia:
  impostalo su un fill, lancia il fill, e la traccia torna indietro da sola.
  Un fill lanciato da un'altra clip impostata su Return torna alla clip prima
  di entrambe. Se la traccia era spenta o ferma prima, torna di nuovo
  silenziosa. Se prima non suonava niente, la clip continua a suonare.
  Next, Previous e Any passano per le clip della traccia che hanno note. Conta
  anche una clip vuota, quando ha una follow action propria: la traccia tace per
  quanto dice **AFTER**. Con **Scenes** acceso, Next e Previous si fermano anche
  su una clip vuota che una scena conserva accanto a clip con note di altre
  tracce. Senza una follow action propria, lì la traccia resta muta finché non
  lanci una scena o una clip.
- **K2** (**AFTER**): dopo 1–64 battute, o 1–64 esecuzioni.
- **K3** (**CHANCE**): la probabilità della prima azione. **SHIFT** + **K1**
  (**OR**) imposta la seconda azione.
- Premi la manopola per mettere la follow action sulla clip su cui si trova
  ogni altra traccia.

### Pagina Scenes

Con **Scenes** acceso, **SEQ** apre **Scenes**. Su Clips, premi **B1**.

- I pad sono le 16 scene del banco, disposte come i pad. Premi un pad per
  lanciare la sua scena (vedi [Quando parte un lancio](#quando-parte-un-lancio)).
  **PAD BANK** avanza di banco.
- Una cella è tinta quando la scena conserva clip, e semplice quando non
  conserva niente (è nuova). Un trattino segna una scena che conserva solo
  silenzio: ogni traccia spenta o su una clip vuota.
- **ERASE** + pad cancella la scena: non conserva di nuovo niente e perde il
  suo nome, il suo tempo e il suo colore. L'annullamento la riporta.
- **SHIFT** + **ERASE**, poi due pad: copia la prima scena sulla seconda. La
  copia riceve il nome, il tempo, il colore e i mute. Ogni clip che la scena
  conserva viene copiata nella prossima clip libera della traccia (vuota,
  non conservata da nessun'altra scena e non nel brano), così le due scene si
  possono modificare separatamente. Una traccia senza clip libere conserva la
  stessa clip in entrambe: l'avviso dice quante (**2 CLIPS SHARED**). Un
  annullamento. Premi **ERASE** per fermarti.
- La scena lanciata per ultima è la scena corrente. La manopola imposta il suo
  tempo (sotto 30 è None). **SHIFT** + manopola imposta il suo colore: la sua
  cella e il suo pad si accendono con quel colore. Premi la manopola per dare
  un nome alla scena. **ERASE** la cancella.
- **Into the song**: tieni premuta la manopola per aprire il Menu e premi
  **INSERT INTO SONG**. Song si apre con la scena corrente, da piazzare con
  una pressione (vedi [Inserire una scena](song.md#inserire-una-scena)).
- **Scene colour**: tieni premuta la manopola per aprire il Menu e premi
  **COLOUR** (su Clips: **SCENE COLOUR**). I pad si accendono nei 16 colori.
  Premi un pad, o gira la manopola, per scegliere un colore per la scena
  corrente. **B3** (**DONE**) o una pressione lo conserva (un annullamento).
  **B1** (**BACK**) conserva il colore che aveva. **B2** (**NONE**) le toglie
  il colore.
- **K1**–**K3** impostano la follow action della clip selezionata, come su
  **FOLLOW**. **SHIFT** + **K1** imposta la seconda azione. **SHIFT** +
  **B3** (**ALL**) mette la follow action sulla clip su cui si trova ogni
  altra traccia. In Basic non ci sono follow action: **K1**–**K3** impostano
  la lunghezza, la griglia e lo swing della clip della traccia selezionata,
  come su Clips.
- **−** / **+** selezionano la traccia. I segni sulla destra sono le tracce:
  luminosi sulla clip che la scena corrente conserva, fiochi su un'altra clip,
  rossi quando silenziate, un quadrato quando spente, un anello rosso quando
  fermate da una follow action.
- **SHIFT** + **B2** (**CAPTURE**), poi un pad: quella scena conserva le clip
  che suonano adesso (una traccia ferma è conservata spenta), come un solo
  annullamento. Non viene copiata nessuna nota. **B1** (**CANCEL**) si ferma
  prima di un pad.

## Tempo

Tocca **TAP TEMPO** per impostare il tempo battendo. Con **BPM per clip** acceso,
i tocchi impostano i BPM della clip che suona, e lo schermo mostra quale:
**A2 · 128.5 BPM**. Tieni premuto **TAP
TEMPO** e gira la manopola per impostarlo a BPM interi, come sull'app
originale: la pagina **Tempo** appare mentre tieni premuto, e torna indietro
quando lasci.

Tieni premuto **TAP TEMPO** per mezzo secondo senza girare per aprire la
pagina Tempo e tenerla aperta. Tieni premuto di nuovo **TAP TEMPO** lì per
chiuderla.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing per tutte le tracce, **K3** livello del click. Si
  somma allo swing proprio di ogni clip (**K3** di Clips).
- L'intestazione mostra la tonalità del progetto (tonica e scala). Impostala
  su [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) o con
  [16 Levels](kits-and-sampling.md#16-levels) di tipo Scale (**K2**, **K3**).
- **B1** dimezza, **B3** raddoppia il tempo. **B2** (**CLICK**) imposta il
  metronomo su Off, On o Rec. Il suo suono è in Settings > **SEQ** >
  **Metronome**.
- La manopola cambia il tempo di 0,1 BPM, **−** / **+** di 1 BPM.
- Premi la manopola per passare tra un solo tempo per il progetto e un tempo
  per ogni clip.
- Con un tempo per ogni clip, ogni clip può avere anche il suo tempo in
  chiave: **SHIFT** + **K2** su Clips lo imposta per la clip selezionata su
  ogni traccia (il riquadro dice **A3 TIME SIG**). La clip lanciata per ultima
  decide i tempi e le battute del metronomo. Una clip che non hai mai
  impostato suona nel tempo in chiave del progetto, e Song conta le sue
  battute in quello del progetto.

![SHIFT su Clips: A2 STEPS e il TIME SIG proprio di A2](../../images/screens/patternssteps.png)

Ogni cambio di tempo è un passo di annullamento: un giro di **K1** o della
manopola, o una pressione di **B1**, **B3**, **−** / **+** o **TAP TEMPO**.

---

Previous: [Tracce audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)
