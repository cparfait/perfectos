# Le basi

Previous: [Se vieni dall'MPC Sample originale](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Tracce](tracks.md)

## Il pannello

![I controlli dell'MPC Sample in Perfect'OS](../../images/guide/panel.png)

Gli indicatori di livello a destra dello schermo mostrano il mix, sinistro e
destro, prima di **MAIN VOLUME**. In Record e Input Config, e mentre una
registrazione aspetta o è in corso, mostrano invece l'ingresso. Si accendono
come nell'app originale: le tre luci verdi e la luce gialla oltre −24, −12, −6
e −3 dBFS, la luce rossa oltre −0,1 dBFS.

## Lo schermo

![Le parti di una pagina di Perfect'OS](../../images/guide/screen.png)

L'intestazione mostra uno stato con un simbolo e una parola breve: un
triangolo di play, un quadrato di stop, un punto rosso durante la
registrazione, un anello rosso quando la registrazione è pronta. La **barra
della posizione** sotto i tasti funzione mostra dov'è la riproduzione: verde
mentre suona, rossa mentre registra, ambra mentre aspetta l'inizio di una
battuta.

Dopo una pressione, un riquadro bianco nell'intestazione dice per un momento
cosa è successo: un simbolo e da una a tre parole. Una spunta è un risultato
(**B01 · 3 CUTS**), un anello barrato è una pressione che qui non fa niente
(**SCENES OFF**). Un limite mostra il simbolo di ciò di cui si tratta
(forbici e **128 MAX**). Un cestino con **SHIFT** **−** accanto dice cosa ha
tolto una cancellazione; **SHIFT** + **−** lo riporta indietro. Un lavoro in
corso (una stampa, un render, Stems, un file che si scrive) ha una pillola
grigia con un anello nell'intestazione finché non finisce: **PRINTING T3**,
**STEMS 2/4**. Perché una pressione non fa niente, e dove cambiarlo, è spiegato
in questa guida.

Quando i pad non suonano la traccia scelta, il primo riquadro
nell'intestazione dice cosa fanno: **TRACKS**, **CLIPS**, **SCENES**,
**STEPS**, **PAD FX**, **LOOPS**, **LEVELS** o **CHORDS**. Il tasto di quel
compito è luminoso; nel mixer, dove i pad scelgono i canali, è **PAD BANK**.
Premi **SAMPLE** per aprire la pagina del suono, dove i pad suonano di nuovo.

Gli elenchi funzionano allo stesso modo in ogni pagina: il simbolo prima di un
nome mostra cos'è la riga (cartella, campione, strumento, plug-in), e le sue
informazioni sono sul bordo destro. **K1** salta lungo qualsiasi elenco.

Questi segni sui tasti (**B1**–**B3**) e sulle schede (**K1**–**K3**) sono
uguali in ogni pagina:

| Segno | Significato |
| --- | --- |
| Una barra sopra un tasto | La pagina, la vista o il modo in cui sei, o il valore in uso (una velocità di Note Repeat). |
| Puntini sotto un tasto | Le sue pagine, un puntino ciascuna. Il puntino lungo è la pagina in vista. Senza puntino lungo, nessuna è in vista, e una pressione apre la pagina che il tasto nomina. |
| Una freccia in su dopo un nome | Il tasto o la scheda ha un secondo compito con **SHIFT**. Tieni premuto **SHIFT**: il nome è il secondo compito e la freccia è piena. |
| Una freccia a destra prima di un nome | Il tasto va in un altro posto, o passa a ciò che nomina (**INTERNAL**). |
| Una luce dopo un nome | Acceso (luce piena) o spento (un anello). |
| Un tasto o una scheda più scuri degli altri | Ora non fa niente. |
| Una cornice arancione attorno alle schede | Knob FX ha **K1**–**K3** (vedi [Knob FX](mixer-and-effects.md#knob-fx)). |

## Navigazione

| Controllo | Azione |
| --- | --- |
| **B1**, **B2**, **B3** | Scelgono la pagina o l'azione scritta sopra ogni tasto. Il tasto con la barra, premuto di nuovo, va alla pagina successiva. Un tasto con più pagine le elenca per nome per un momento dopo ogni pressione. |
| **K1**, **K2**, **K3** | Impostano il valore della scheda sopra ogni potenziometro. |
| **SHIFT** + **K1**–**K3** | Impostano il secondo valore di una scheda con una freccia. |
| Manopola (gira) | Scorre un elenco, o regola con precisione la scheda evidenziata. |
| Manopola (premi) | Apre la voce sotto il cursore, o passa alla scheda successiva. Agisce quando lo lasci. |
| Manopola (tieni premuto) | Apre il **Menu** (vedi sotto). |
| **SHIFT** + manopola (premi) | Torna indietro di una pagina. |
| Il tasto che ha aperto una pagina | In Fader, Time Correct, Compressor, Settings, Song, Project, Input Config, Step Edit, nel browser dei campioni e nel foglio PRINT, premilo di nuovo per chiudere la pagina. |
| **−** / **+** | Cambiano l'ottava nelle pagine di suono, il banco nelle pagine del kit, o scorrono un elenco. |
| **SHIFT** + **−** / **+** | Annulla / ripristina. |

![Le pagine di un tasto, elencate dopo una pressione](../../images/screens/keylist.png)

## Tasti tenuti premuti

Tre tasti funzionano allo stesso modo quando li tieni premuti, in qualsiasi
pagina: i pad scelgono qualcosa e **K1**–**K3** lo regolano. Lascia andare e
tornano le schede della pagina. Le schede di un tasto tenuto premuto prendono
il posto anche di Knob FX.

| Tieni premuto | I pad scelgono | K1–K3 regolano |
| --- | --- | --- |
| **SAMPLE** | Un pad del kit, senza suonarlo | La sua intonazione, il livello e la panoramica |
| **SEQ** | Una clip della traccia scelta (**SHIFT** + pad, con **Scenes** attivo: una scena, su ogni traccia) | La lunghezza, la Q e lo swing della clip della traccia scelta |
| **PAD BANK** | Una traccia | Il suo livello, la panoramica e la mandata al bus A |

Su una traccia strumento, **SAMPLE** tenuto premuto mostra invece i tasti con
la loro fondamentale, la scala e la disposizione.

## Il Menu

Tieni premuto la manopola per un momento per aprire il **Menu** sopra qualsiasi
pagina. Ha due metà. **B1** (**BACK**) lo chiude.

**B2** (**HERE**) elenca, come schede, ciò che la pagina aperta sa fare e che
nessun tasto stampato dice. Ogni scheda mostra la sua scorciatoia sotto il
nome, così il Menu insegna anche le scorciatoie. Gira la manopola per scegliere
una scheda e premilo.

![Il Menu: HERE](../../images/screens/menuhere.png)

**B3** (**GO**) mostra i 16 posti, disposti come i pad. Premi un pad per
aprire il suo posto, oppure gira la manopola e premi. I pad si accendono in
quattro colori: suono, scena, mix e progetto. La riga in fondo mostra come si
apre il posto acceso senza il Menu.

![Il Menu: GO](../../images/screens/menugo.png)

| Pad | Posto | Pad | Posto |
| --- | --- | --- | --- |
| 1 | Stage | 9 | Mixer |
| 2 | Browser | 10 | Other OS |
| 3 | Record | 11 | Effects |
| 4 | Chop | 12 | Looper |
| 5 | Scene | 13 | Song |
| 6 | Roll | 14 | Project |
| 7 | Step Edit | 15 | Settings |
| 8 | Motion | 16 | Learn |

Il Menu si apre sempre su **GO**. **B2** mostra **HERE** quando la pagina ha qualcosa da elencare (Stage,
le pagine del mixer, Scenes, Clips, Roll, Motion, MOD e Step Edit), e **HELP**. Qualsiasi altro tasto chiude il Menu e fa il suo
compito. In Basic (vedi [Impostazioni](settings.md#basic-e-full)), i pad 8 e
12 sono vuoti.

**L'aiuto della pagina.** Nel Menu, premi **B2** fino a **HELP**: quattro
schede danno l'essenziale della pagina aperta (a cosa serve, i gesti di base).
**B2** va da **HERE** a **HELP** e ritorno; premi la manopola per tornare alla
pagina. L'aiuto è nella lingua delle lezioni.

L'intestazione del Menu mostra quanto processore usano le tracce (**CPU**), e
la parte della traccia scelta (fiocco di neve: congelata).

## Altri OS

Il pad 10 su **GO**, **Other OS**, passa a un altro sistema sulla scheda,
attraverso il menu di avvio della scheda.

1. Tieni premuto la manopola, premi **B3** (**GO**), poi il pad 10.
2. Perfect'OS chiede **Switch to another OS?**. Premi **B3** (**RESTART**),
   oppure **B1** per restare.
3. Con **Autosave** attivo, prima il progetto viene salvato. Poi l'MPC si
   riavvia.

L'MPC riparte sul menu di avvio della scheda, come SampleBoot, dove scegli il
sistema. Senza un menu di avvio sulla scheda, riparte Perfect'OS.

La schermata Exit ha la stessa scelta: premi **POWER**, poi gira la manopola
oltre **STAY**, **POWER OFF** e **MPC APP** fino alla riga **OTHER OS** e
premilo (vedi [Uscita](exit-and-troubleshooting.md#uscita)).

## Lezioni

Il pad 16 su **GO** apre **LEARN**, le lezioni con la voce. Sono anche
nell'ultima scheda di una traccia vuota, **Learn**, dopo **Audio** (vedi
[Fare una nuova traccia](tracks.md#fare-una-nuova-traccia)).

LEARN mostra i corsi come schede, con quanto dura ciascuno. Gira la manopola per
sceglierne uno e premilo, oppure premi **B3** (**START**). **B1** torna a
**GO**. Un corso finito tiene una spunta e dice **DONE**.

| Corso | Cosa tratta |
| --- | --- |
| Welcome | Come funzionano le lezioni, l'MPC e Perfect'OS, i tuoi primi suoni. |
| The Machine | Le pagine, **B1**–**B3**, **K1**–**K3**, **SHIFT**, annulla, il Menu e l'uscita. |
| Playing | I pad, la velocity, i banchi, cambiare kit, 16 Levels, l'intonazione e il volume di un pad. |
| Record | Tempo e metronomo, un beat in loop, quantize e swing, Step Edit. |
| Build | Una traccia per famiglia, una strofa e un ritornello, mute e solo, due charleston che si escludono. |
| Sample | Caricare un loop, tenere la parte buona, registrare il tuo suono, tagliarlo in fette, un nuovo beat. |
| Stems | Dividere un loop in batteria, basso, musica e voci, mute e solo, congelare un pad, resample. |
| Mixer | Volume e panoramica, un riverbero condiviso, effetti di traccia e master, effetti dal vivo. |
| Make a song | Scene dal vivo, la pagina Song, salvare ed esportare, portarlo sul computer. |

Durante un corso:

- Una voce dice ogni passo nella lingua delle lezioni. Il primo corso comincia
  spiegando come funzionano le lezioni.
- L'intestazione mostra il numero del passo e cosa fare. Il tasto o il pad del
  passo lampeggia, e i pad che la voce nomina si accendono. **B1**–**B3** e
  **K1**–**K3** non hanno luce: sullo schermo pulsa invece l'etichetta del
  tasto o la scheda del potenziometro.
- La maggior parte dei passi richiede un solo controllo, e qualsiasi altra
  pressione non fa niente. In una spiegazione, premi la manopola per andare
  avanti. In un passo dove suoni liberamente, funzionano tutti i controlli;
  premi la manopola quando hai finito. Alcuni passi aspettano un risultato,
  come quattro fette in Chop.
- Gira la manopola a sinistra per riascoltare il passo. Non funziona in un passo
  che usa la manopola stesso.
- Il corso gira su un suo progetto, con il kit di fabbrica dell'MPC. Prima il
  tuo progetto viene salvato e si riapre quando il corso finisce. Il progetto
  del corso non viene mai salvato.
- Perfect'OS imposta Settings > **SEQ** > **Scenes** su **On** e **Launch** su
  **Next bar**, così scene e clip cambiano alla battuta successiva. Le tue due
  impostazioni tornano quando il corso finisce (vedi
  [Scene](sequencing.md#scene)).
- Il corso mostra le pagine di Basic, anche quando Perfect'OS è su Full.
- Per uscire, tieni premuto la manopola e premi il pad 16 (**LEAVE**).

Alla fine, **DONE** appare per un momento e il tuo progetto si riapre, con il
Menu chiuso. Un corso che lasci fa lo stesso.

I corsi Sample e Stems usano due loop liberi da diritti, **Lesson Drum Loop** e
**Lesson Stems Loop**. Perfect'OS li copia in `PerfectOS/Samples` quando
parte.

Le lezioni richiedono la scheda e i kit di fabbrica dell'MPC nella sua
memoria interna. Non partono durante una registrazione. Un progetto dell'MPC
Sample appena aperto va prima salvato (Project, **B1**).

### Lingua delle lezioni

Le lezioni parlano English, Français, Deutsch, Italiano, Español, Polski,
简体中文 (cinese), 日本語 (giapponese), 한국어 (coreano), Nederlands, Русский (russo),
Українська (ucraino) o Português. L'inglese è la lingua predefinita. La voce,
i titoli dei corsi e l'aiuto delle pagine la seguono; il resto dello schermo
resta in inglese.

Al primo avvio, Perfect'OS chiede la lingua: le schede **LANGUAGE** mostrano
ogni lingua con le sue parole. Gira la manopola su una e premilo, oppure premi
**B3** (**PICK**). **B1** tiene l'inglese. Le schede **WELCOME** offrono poi
tre modi di cominciare, nella lingua delle lezioni: **Play the demo** (un
nuovo progetto con il kit di "Le Cercle" sui pad), **First lesson** (la
lezione Welcome) o **A kit from a song** (un promemoria per aprire
perfectos.local sul computer). Gira la manopola, poi premilo o premi **B3**
(**OK**). **B1** (**SKIP**) salta. Al primo avvio Perfect'OS passa anche a
**Basic** (vedi [Basic e Full](settings.md#basic-e-full)).

Ogni scheda della lingua mostra la sua bandiera. Dopo il primo avvio, le
schede tornano a ogni avvio, come **START** / **LANGUAGE**, sulla lingua in
uso: premi la manopola o premi **B3** (**PICK**) per prendere in mano la
scheda, oppure **B1** (**BACK**) per tenere la lingua. **B2** (**AT START**)
le nasconde ai prossimi avvii: la sua luce si spegne e l'intestazione mostra
**HIDDEN AT NEXT START** (un'altra pressione le tiene). Per ritrovarle, metti
Settings > **SCREEN** > **Language at start** su **On**.

Per cambiarla più tardi:

- In LEARN, premi **B2**. Mostra la lingua in uso; ogni pressione passa alla
  successiva.
- Oppure apri Settings > **SCREEN** > **Language** (vedi
  [Lingua](settings.md#lingua)).

### L'ultimo progetto all'avvio

Perfect'OS non apre da solo il tuo ultimo progetto: te lo chiede, dopo le
schede della lingua. **Continua** apre il progetto con il nome scritto sulla
scheda, **Nuovo progetto** ne comincia uno vuoto e **Altro progetto** mostra
l'elenco dei progetti. Gira la manopola, poi premila o premi **B3** (**OK**).
**B1** (**SKIP**) resta su un progetto vuoto. Perché l'ultimo progetto si apra
senza la domanda, premi **B2** (**AT START**) oppure metti Settings >
**SCREEN** > **Last project** su **Open at start**. Un progetto messo su
**OPEN AT START** nell'elenco dei progetti si apre sempre senza chiedere.

## MPC Quest

L'ultima scheda di **LEARN**, **MPC Quest**, apre otto giochi di allenamento
di mattaereal: esercizi brevi con un punteggio, da fare tra due corsi. Il
gioco è nella lingua delle lezioni. Non ha voce; i nomi dei giochi, dei tasti
e degli effetti restano in inglese.

![MPC Quest: i giochi](../../images/screens/quest-it.png)

| Pad | Gioco | Che cosa allena |
| --- | --- | --- |
| 1 | Beat Highway | Colpisci a tempo le note che cadono. |
| 2 | Ear Detective | Ascolta un beat e rifallo. |
| 3 | Beat Builder | Costruisci un loop, uno strato alla volta. |
| 4 | Posture Lab | Quale mano e quale dito va su ogni pad. |
| 5 | Shortcut Dojo | Che cosa fanno i tasti e le scorciatoie dell'app MPC di Akai. |
| 6 | Knob & FX Lab | Che cosa fanno a un suono filtri, panorama e gate. |
| 7 | Chop Lab | Taglia un sample in fette pulite e suonale. |
| 8 | 16-Levels Scale Lab | Suona un basso o una melodia in tonalità. |

- **Inizio**: gira l'encoder su un gioco e premilo, o premi due volte il suo
  pad. In basso c'è che cosa fanno **B1**, **B2** e **B3**.
- **Pad**: cassa sul pad 1, rullante sul pad 2, charleston chiuso sul pad 3.
  **PAD BANK** passa alla disposizione a specchio, per due mani.
- **Uscire**: **SHIFT** + **STOP**, o **POWER**. In Shortcut Dojo premi prima
  **B1**, o usa **POWER**.
- **Il tuo progetto** si ferma, resta caricato e poi è come lo avevi lasciato.
  Il gioco non si apre durante una registrazione.
- **Pacchetti**: **B2** nella prima schermata cambia pacchetto; sono tre.
- **File**: punteggi in `PerfectOS/Quest/progress.json`, esportazioni in
  `PerfectOS/Samples/Quest`.

## Ripresa dei potenziometri

**K1**–**K3** sono potenziometri assoluti. Quando un potenziometro non è sul valore
della sua scheda, la scheda mostra il valore attenuato con un segno dove si
trova il potenziometro. Di serie i potenziometri usano la ripresa **Scaled**: il valore
si muove verso il potenziometro finché non si incontrano. Cambialo nelle
[Impostazioni](settings.md) (**KNOBS**).

## Annulla

**SHIFT** + **−** annulla, **SHIFT** + **+** ripristina. Perfect'OS tiene gli
ultimi 512 passi.

Tieni premuto **SHIFT** + **−** per un momento per aprire l'elenco degli
annullamenti. Mostra i passi, il più recente in alto, ognuno con la sua
traccia e quanto tempo fa. **NOW** segna dove sei; i passi che hai annullato
sono sopra, attenuati.

- Gira la manopola, o premi **−** / **+**, per scegliere un passo. I passi sopra
  diventano attenuati: vengono annullati quando ci vai.
- Premi la manopola, o premi **B3** (**UNDO** o **REDO** e quanti), per tornare
  indietro o avanti allo stato dopo quel passo. **START** è lo stato prima di
  ogni passo dell'elenco.
- **B1** (**BACK**) chiude l'elenco senza cambiare niente. Qualsiasi altro
  tasto lo chiude e fa il suo compito. Una registrazione è un solo passo.
Girare un potenziometro è un passo per
ogni controllo. Mute, solo e il trasporto non sono passi di annullamento, e
neanche il tempo in chiave, la velocità di una traccia e lo swing del
progetto. Caricare o creare un progetto cancella la cronologia degli
annullamenti.

## Cancellare e copiare

- **ERASE** + pad su un kit, fermo: svuota il pad.
- **ERASE** + un pad vuoto su un kit, fermo: chiude il buco. I pad dopo di
  esso scendono di uno, con le loro note, lungo il suo banco e il successivo:
  nel banco A, il pad 1 di B passa su A16 e i pad di B scendono di uno,
  lasciando B16 vuoto. Il banco C resta com'è, e un buco nel banco H non
  attinge mai da A. Per togliere un pad e chiudere il buco, premi **ERASE** +
  quel pad due volte: la prima pressione mostra un cestino e `A05`, la seconda
  una freccia e quali pad si sono spostati, come `A06-B01 down one`. Ogni
  pressione è un annullamento.
- **ERASE** + pad su un kit, in riproduzione: tieni premuti entrambi per
  cancellare le note di quel pad mentre la testina le attraversa. Le note
  fuori dalla pressione restano. Un annullamento.
- **ERASE** + pad su una traccia keygroup, plug-in o MIDI: cancella le note di
  quel tasto. Un annullamento.
- **ERASE** + **CHOP** in Chop: toglie ogni taglio, così la regione torna a
  essere una sola fetta. Un annullamento.
- **ERASE** + **SEQ RECORD** su un kit: cancella dalla clip tutte le note del
  pad scelto. Un annullamento. Con 16 Levels attivo, questo è il pad di 16
  Levels, quindi se ne va ogni livello.
- **ERASE** + potenziometro: riporta il valore a quello predefinito.
- **ERASE** + fader: svuota la corsia Motion del fader. Un annullamento.
- **ERASE** premuto da solo cancella ciò che la pagina ha selezionato:

| Pagina | ERASE da solo |
| --- | --- |
| Roll | La nota scelta, o le note segnate |
| Step Edit | L'evento scelto. In modo STEPS: lo step del cursore |
| Scenes | Il nome e il tempo della scena scelta |
| Clips | La clip. Nelle schede **SCENE**: il nome e il tempo della scena |
| Tracks | La traccia |
| Looper | Il loop scelto (chiede prima) |
| Effect chains | L'effetto scelto |
| Chop | La fetta scelta: si unisce alla fetta prima di lei (la fetta 1 si unisce alla successiva) |
| Layers | Il layer scelto |
| Mod | Il bersaglio scelto |
| Project | Il progetto scelto (chiede prima) |
| Song | La clip sotto il cursore |
| Browser dei campioni, scelta del plug-in | Il file o la cartella sotto il cursore, cancellati dalla scheda (chiede prima) |

- **SHIFT** + **ERASE** copia. Dove sceglie, premi l'origine, poi la
  destinazione. Premi **ERASE** per fermare.

| Dove | SHIFT + ERASE |
| --- | --- |
| **PAD BANK** tenuto premuto, o Tracks | Tracce |
| **SEQ** tenuto premuto, o Clips | Le clip della traccia scelta |
| Scenes | Una scena, con le copie delle sue clip (vedi [Pagina Scenes](sequencing.md#pagina-scenes)) |
| Step Edit in modo STEPS | Uno step su un altro step |
| Roll con note segnate | Le note segnate: premi la manopola per incollarle al cursore |
| Roll, Step Edit in modo PLAY, le pagine di suono di una traccia keygroup, plug-in o MIDI | Le note di un tasto su un altro tasto |
| Le pagine di suono di un kit | Pad del kit. Per copiare su un altro kit, tieni premuto **PAD BANK** e premi il suo pad tra l'origine e la destinazione. |
| Song | La clip, messa dopo se stessa |
| Project | Il progetto scelto |
| Effect chains | L'effetto scelto, messo dopo se stesso |
| Chop | La fetta scelta, sul prossimo pad vuoto |

Perfect'OS chiede prima solo davanti a una perdita che l'annullamento non può
recuperare: un file cancellato dalla scheda, le modifiche non salvate di un
progetto, l'audio del Looper, le impostazioni. La domanda dice cosa si perde.
**B1** annulla, **B3** lo fa. Oppure gira la manopola per sceglierne una e
premilo.

Tutto il resto avviene subito: una clip o una traccia svuotata, note o una
corsia Motion cancellate, un pad di un kit svuotato, un effetto tolto, un
plug-in sostituito, un nuovo taglio. L'intestazione nomina ciò che è sparito,
con i tasti di annullamento accanto per 3 secondi. **SHIFT** + **−** lo
riporta indietro, i plug-in con le loro impostazioni.

![Svuotato subito, con i tasti di annullamento](../../images/screens/seqclear.png)

## Mute e solo

Premi **MUTE** per attivare il modo mute. Tieni premuto **MUTE** per il modo
mute solo finché è tenuto premuto.

- In una pagina del kit, i pad mettono in mute i pad del kit.
- Nelle altre pagine, i pad mettono in mute le tracce.
- Nella seconda riga del mixer (**PAD BANK**), i pad mettono in mute submix e
  bus.
- **SHIFT** + pad mette in solo.
- **SHIFT** + **MUTE** toglie ogni mute.

I pad in mute sono rossi. I pad in solo sono bianchi.

Mentre una clip suona con **Mute quantize** attivo (Settings > **SEQ**), un
mute o un solo aspetta il prossimo step della **Q** della clip, così le pause
cadono a tempo. Il suo pad lampeggia fino ad allora. Premi di nuovo il pad
prima per annullarlo. Con **Mute quantize** spento, un mute si sente subito.
Fermando, ogni mute ancora in attesa viene applicato.

Con **Scenes** attivo (Settings > **SEQ**), il mute di una traccia viene
tenuto nella scena in uso. Lanciare una scena imposta il mute di ogni traccia
come lo tiene la scena, quando partono le sue clip. Vedi
[Scene](sequencing.md#scene). Solo e mute dei pad del kit non vengono tenuti.

**Mute** nelle [Impostazioni](settings.md) (**SEQ**) stabilisce cosa fa un
mute:

- **Audio**: la traccia o il pad tace subito, come sull'MPC.
- **Notes**: la traccia o il pad non suona nuove note. Ciò che suona si
  spegne da sé. Una traccia MIDI invia il Note Off di ogni nota quando è il
  momento.

Con **SEQ RECORD** attivo, i mute dei pad del kit vengono registrati nella
clip. Vedi [Sequenza](sequencing.md) (**Motion**).

## Luci dei pad

I pad mostrano cosa fa una pressione nella pagina:

- Il colore di una traccia: le note o i pad della traccia. Un pad del kit con
  un colore suo si accende di quel colore (vedi **COLOUR**).
- Bianco: il pad scelto, o un compito del pannello (per esempio mentre
  **SHIFT** è tenuto premuto).
- Rosso: in mute, sul punto di essere cancellato, o in registrazione.
- Più luminoso vuol dire più importante: il pad scelto, la velocity di una
  nota, una clip in riproduzione.
- Un lampeggio vuol dire che il pad aspetta che il suo lancio parta.

Puoi portare le luci dei pad a bianco o spente, rendere più forti i loro
colori (**Pad colours** su Vivid) e stabilire quanto in fretta un pad si
spegne dopo la fine del suo suono, nelle [Impostazioni](settings.md)
(**PADS**).

## Gioco di luci

Tieni premuto **SAMPLE** e premi **MUTE** per attivare o disattivare il gioco
di luci. Ogni luce del pannello va a tempo con il tempo, e un pad che premi
lampeggia di bianco. I pad, i tasti e le pagine funzionano come al solito.
Mentre il gioco di luci è attivo, tieni premuto **SAMPLE** e premi **−** /
**+** per scegliere il suo stile: **Pulse**, **Sweep**, **Chase**, **Ripple**
o **Levels** (i pad mostrano il mix come un indicatore). Il gioco di luci è
spento quando parte Perfect'OS.

---

Previous: [Se vieni dall'MPC Sample originale](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Tracce](tracks.md)
