# Avvio rapido di Perfect'OS

Questa guida ti porta dallo zip della versione a un beat salvato, con un kit e
uno strumento plug-in. Perfect'OS è un fork di Melodee 0.18.1 di Kerem Kilic
(Ellic Studio), con licenza AGPL-3.0. Per ogni pagina e ogni controllo, leggi
la [guida utente](GUIDE.md).

**Sei nuovo dell'MPC?** Installa con il passo 1, poi segui questo avvio rapido
e tieni accanto alla macchina il [promemoria](cheat-sheet.md) di una pagina.

1. [Installare](#1-installare)
2. [Imparare i controlli](#2-imparare-i-controlli)
3. [Scegliere una traccia](#3-scegliere-una-traccia)
4. [Caricare campioni in un kit](#4-caricare-campioni-in-un-kit)
5. [Modificare un pad](#5-modificare-un-pad)
6. [Registrare un beat](#6-registrare-un-beat)
7. [Aggiungere uno strumento plug-in](#7-aggiungere-uno-strumento-plug-in)
8. [Salvare il progetto](#8-salvare-il-progetto)
9. [Uscire da Perfect'OS](#9-uscire-da-perfectos)

## 1. Installare

Ti serve:

- Un Akai MPC Sample con firmware **1.3.0.12**, **1.4.0.7** o **1.4.0.8**. Con
  qualsiasi altro firmware Perfect'OS non parte e l'app originale continua a
  girare.
- Con il firmware 1.4: **Developer Mode** attiva, nelle Settings dell'app
  originale, nella pagina **DEV ENHANCEMENTS (BETA)**.
- Una scheda microSD.
- Lo zip della versione, `PerfectOS-MPC-Sample-<version>.zip`.

Lo zip contiene la cartella `autorun` e un file `autorun.sh`. Il `README.txt`
e le licenze sono in `autorun/perfectos/`.

Per installare Perfect'OS:

1. Fai una copia di sicurezza della scheda. Se ha una cartella `autorun` al
   livello principale, spostala in un posto sicuro. La cartella `autorun` di
   Perfect'OS la sostituisce.
2. Decomprimi la versione e copia la cartella `autorun` e `autorun.sh` al
   livello principale della scheda. Ora la scheda ha `autorun.sh`,
   `autorun/autorun.sh` e `autorun/perfectos/`. Non modificare né rinominare
   niente al loro interno: l'MPC non avvia un autorun i cui file sono
   cambiati.
3. Facoltativo: per usare i plug-in, crea una cartella chiamata `Plugins`
   dentro la cartella `PerfectOS` della scheda (`PerfectOS/Plugins`) e copiaci
   i tuoi plug-in. Lo zip di un plug-in può andare così com'è: Perfect'OS lo
   decomprime alla prossima apertura della scelta plug-in. Per sapere cosa
   funziona, vedi [Plug-in](guide/plug-ins.md).
4. Metti la scheda nell'MPC e accendilo. Prima parte l'app originale. Con il
   firmware 1.4 ti chiede se eseguire lo script autorun della scheda: premi
   Yes. Dopo qualche secondo parte Perfect'OS, con un nuovo progetto aperto
   sulla traccia 1.
5. La prima volta, Perfect'OS ti chiede la lingua delle lezioni: **English**
   (predefinita), **Français**, **Deutsch**, **Italiano**, **Español**,
   **Polski**, **简体中文** (cinese), **日本語** (giapponese), **한국어**,
   **Nederlands**, **Русский** (russo), **Українська** (ucraino) o
   **Português** (coreano). Gira la manopola su una lingua e premilo (**B1**
   tiene l'inglese). Poi si apre **LEARN**, l'elenco delle lezioni: premi per
   avviare la prima, oppure premi **B1** due volte per andare al tuo progetto.
   Puoi cambiare la lingua più tardi (vedi [Lingua delle
   lezioni](guide/basics.md#lingua-delle-lezioni)).

Perfect'OS non cambia niente nell'MPC. Per impedirgli di partire, cancella
dalla scheda la cartella `autorun` e `autorun.sh`.

Mentre Perfect'OS gira, collega l'MPC a un computer con USB-C e apri
**http://perfectos.local** in un browser. La pagina installa plug-in e
aggiornamenti, sposta file da e verso la scheda, e contiene questo avvio
rapido e la guida utente. Per aggiornare Perfect'OS più avanti, vedi
[Aggiornare Perfect'OS](guide/projects-and-files.md#aggiornare-perfectos).

> **E adesso?** Perfect'OS è installato. Continua con il passo 2 qui sotto,
> poi leggi [Le basi](guide/basics.md) nella guida utente. Sull'MPC, le
> lezioni con la voce (tieni premuto la manopola, **B3** **GO**, pad 16
> **LEARN**) ti accompagnano in ogni gesto. Se leggi il francese, il corso per
> principianti [Premiers pas](../fr/premiers-pas/README.md) ti guida passo passo
> dai primi suoni fino a un brano finito.

## 2. Imparare i controlli

I tasti stampati mantengono il loro significato sull'MPC. I compiti stampati
sotto i pad sono **SHIFT** + pad, come nell'app originale. La mappa qui sotto
mostra cosa fa ogni tasto in Perfect'OS.

![I controlli dell'MPC Sample in Perfect'OS](../images/guide/panel.png)

Ogni pagina usa la stessa disposizione:

![Le parti di una pagina di Perfect'OS](../images/guide/screen.png)

Questi controlli funzionano allo stesso modo in ogni pagina:

| Controllo | Azione |
| --- | --- |
| **B1**, **B2**, **B3** | Scelgono la pagina o l'azione scritta sopra ogni tasto. |
| **K1**, **K2**, **K3** | Impostano il valore della scheda sopra ogni potenziometro. |
| Manopola (gira) | Scorre un elenco, o regola con precisione la scheda evidenziata. |
| Manopola (premi) | Apre la voce sotto il cursore, o passa alla scheda successiva. |
| Manopola (tieni premuto) | Apre il **Menu**: i compiti della pagina (**HERE**) e i 16 posti (**GO**). |
| **SHIFT** + manopola (premi) | Torna indietro di una pagina. |
| **SHIFT** + **−** / **+** | Annulla / ripristina. |

Perfect'OS parte su **Full**, che mostra tutte le pagine. **Basic** mostra le
pagine dell'app originale più tracce, plug-in, mixer e Song. Per passare
dall'una all'altra, premi **SHIFT** + **Pad 8** (Settings) e gira **K1**
(**FEATURES**). Vedi [Basic e Full](guide/settings.md#basic-e-full).

Perfect'OS ha nove lezioni con la voce in **LEARN**: una voce spiega ogni
passo nella tua lingua e i pad che nomina si accendono. Gira la manopola a
sinistra per riascoltare un passo. Per aprire LEARN, tieni premuto la manopola,
premi **B3** (**GO**), poi il pad 16, oppure scegli la scheda **Learn** su una
traccia vuota. Vedi [Lezioni](guide/basics.md#lezioni).

## 3. Scegliere una traccia

Perfect'OS ha 16 tracce, una per ogni pad. Il pad 1 (in basso a sinistra) è la
traccia 1.

Per scegliere una traccia, tieni premuto **PAD BANK** e premi un pad. Funziona
in qualsiasi pagina.

Un nuovo progetto non ha tracce. Si apre sulla traccia 1 con i tipi di
traccia, così scegli prima cos'è ([il passo 4](#4-caricare-campioni-in-un-kit) ne
fa un kit). Le altre tracce restano vuote finché non scegli cosa sono (vedi
[il passo 7](#7-aggiungere-uno-strumento-plug-in)).

Per mixare le tracce, premi insieme **PAD FX** e **KNOB FX** per aprire il
mixer. Ogni traccia è una striscia; quella scelta è accesa. Tieni premuto
**+** per vedere la sua scheda (le sue mandate, l'EQ o il compressore), tieni
premuto **−** per tornare alle strisce. Premi un pad o gira la manopola per
scegliere una traccia. Il fader ne regola il livello, **K1**–**K3** le sue
mandate A–C. Premi **B2** per il suo EQ e **B3** per il suo compressore (vedi
[Il mixer](guide/mixer-and-effects.md#il-mixer)).

![Il mixer](../images/screens/mixer.png)

## 4. Caricare campioni in un kit

Perfect'OS legge file WAV (16, 24 o 32 bit), MP3, FLAC, Ogg Vorbis e AIFF
(qualsiasi frequenza di campionamento; un WAV fino a 6 ore) da
`PerfectOS/Samples` sulla scheda, o da qualsiasi altro punto della scheda. Può
anche leggere i campioni di fabbrica interni dell'MPC.

1. Scegli la traccia 1 (tieni premuto **PAD BANK**, premi il pad 1). In un
   nuovo progetto mostra i tipi di traccia.
2. Gira la manopola su **Drum** e premilo, poi premilo su **Card**. La traccia 1
   ora è un kit, e si apre il browser dei campioni. Su una traccia che è già
   un kit, premi **SAMPLE SELECT** per aprire il browser.
3. Gira la manopola per scorrere l'elenco. Premi la manopola per aprire una
   cartella. Premi **B1** per uscire da una cartella.
4. Premi **B2** per passare dalla scheda (**CARD**) ai campioni di fabbrica
   dell'MPC (**INTERNAL**).
5. Premi **B3** per attivare **PREVIEW**. Ogni file suona quando ci arrivi
   sopra. **PREVIEW** resta attivo finché non lo spegni.
6. Colpisci il pad su cui vuoi caricare, poi premi la manopola su un file. Il
   file si carica sull'ultimo pad che hai colpito.

Per caricare un file sul prossimo pad vuoto, tieni premuto **SHIFT** e premi un
pad qualsiasi.

![Il browser dei campioni](../images/screens/samples.png)

Il browser carica su un pad anche strumenti SFZ, programmi ed espansioni MPC,
EXS24, SoundFont e DecentSampler. Vedi
[Strumenti campionati](guide/kits-and-sampling.md#strumenti-campionati).
Premi su un kit MPC per aprire **LOAD KIT**: carica tutto il kit, o solo i
banchi che scegli. Vedi
[Caricare campioni](guide/kits-and-sampling.md#caricare-campioni).

## 5. Modificare un pad

Premi **SAMPLE** per aprire **Stage**. Stage contiene le pagine rapide della
traccia scelta. Su un kit, sono le pagine originali del modo Sample per
l'ultimo pad che hai colpito.

![Stage su un kit: TRIM](../images/screens/trim.png)

- **B1** scorre **TRIM**, **LAYERS**, **TUNE** e **AMP ENV** (su uno strumento
  campionato: **ZONES**, **TUNE** e **AMP ENV**).
- **B2** scorre **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** e **MIDI FX**
  (quelle dell'intero kit).
- **B3** scorre **MIX**, **SENDS**, **FX** (gli effetti propri del pad),
  **FILTER** e **FILT ENV**. Su **FILTER**, tieni premuto **SHIFT** per il
  filtro del kit.

Premi di nuovo il tasto con la barra per andare alla pagina successiva. I
puntini sotto un tasto sono le sue pagine; quello lungo è la pagina aperta.
Vedi [Lo schermo](guide/basics.md#lo-schermo) per gli altri segni sui tasti.

In Basic, un kit ha le sette pagine dell'app originale, **FX** e **MIDI FX**:
**TRIM**, **TUNE** e **AMP ENV** su **B1**, **PLAY** e **MIDI FX** su **B2**, e
**MIX**, **FX**, **FILTER** e **FILT ENV** su **B3**. Full aggiunge le altre
pagine.

Su **TRIM**, usa **K1** per impostare il punto di inizio, **K2** il punto di
fine e **K3** il punto del loop. Tieni premuto **SHIFT** e gira un potenziometro
per ingrandire in quel punto.

Per tagliare un campione in fette, premi **CHOP**. Vedi
[Chop](guide/kits-and-sampling.md#chop).

## 6. Registrare un beat

1. Premi **SEQ** per aprire **Clips**. Se si apre Roll o Motion, premi **B1**
   (**CLIPS**). Le clip del banco A della traccia scelta sono disposte come i
   pad: il pad 1 in basso a sinistra è **A1** (banco A, pad 1). Una nuova
   traccia è su **A1**. In Clips, un pad lancia la sua clip sulla traccia
   scelta. Non suona il kit.
2. Usa **K1** per impostare la lunghezza della clip in battute, **K2** la
   griglia (Q) e **K3** lo swing della clip della traccia scelta (50 % è
   dritto). Lo swing di tutte le tracce è **K2** nella pagina Tempo (tieni
   premuto **TAP TEMPO**). Una nuova clip è **Free**: lascia **K1** su **Free**
   e la prima registrazione imposta la lunghezza (vedi
   [Lunghezza libera](guide/sequencing.md#lunghezza-libera)). Per impostare queste
   schede in qualsiasi pagina, tieni premuto **SEQ** e gira **K1**–**K3**.
3. Premi **SAMPLE** per aprire **Stage**. I pad suonano di nuovo il kit.
4. Premi **SEQ RECORD**. Il tasto lampeggia e lo schermo mostra che la
   registrazione è pronta.
5. Premi **PLAY**. La registrazione parte. Suona i pad.

   ![SEQ RECORD pronto](../images/screens/recarmed.png)

6. Premi di nuovo **SEQ RECORD** per fermare la registrazione. La riproduzione
   continua.
7. Premi **STOP** per fermare.

Ogni registrazione è un passo di annullamento. Premi **SHIFT** + **−** per
annullarla.

Opzioni di registrazione:

- **SHIFT** + **Pad 4**: attiva o disattiva il conteggio iniziale di una
  battuta.
- **SHIFT** + **Pad 10**: attiva o disattiva **Rec Quantize**. All'inizio è
  attivo: le note registrate cadono sulla Q della clip.
- **SHIFT** + **TAP TEMPO**: imposta il metronomo su Off, On o Rec.

Per registrare in un'altra clip, tieni premuto **SEQ** e premi il suo pad, in
qualsiasi pagina. Durante la riproduzione, parte quando finisce la clip in
corso.

Le scene sono spente all'inizio. Una scena tiene una clip per ogni traccia,
così un solo pad cambia tutte le tracce. Per usarle, vedi
[Scene](guide/sequencing.md#scene).

Per modificare le note, premi **SEQ**, poi **B2** (**ROLL**) per il piano
roll, oppure premi **SHIFT** + **SEQ** per **Step Edit**. In Step Edit, premi
**SHIFT** + **B1** (**PADS**) per il modo **STEPS**: ogni pad accende o
spegne uno step della battuta. Su un kit, STEPS modifica l'ultimo pad che hai
colpito.

![Step Edit nel modo STEPS](../images/screens/stepeditsteps.png)

## 7. Aggiungere uno strumento plug-in

Perfect'OS carica strumenti VST3, LV2, CLAP e VST2 costruiti per il processore
ARM dell'MPC, compresi i sintetizzatori Melodee Poly, Melodee PD e Melodee
Chip. Mettili prima nella cartella `PerfectOS/Plugins` della scheda (vedi
[il passo 1](#1-installare)). I sintetizzatori Melodee sono scaricabili
gratis; vedi [Plug-in](guide/plug-ins.md).

1. Tieni premuto **PAD BANK** e premi il pad 2 per scegliere la traccia 2.
2. La traccia è vuota, quindi Stage si apre con i tipi di traccia, come
   sull'MPC: **Drum** (un kit vuoto, campioni dalla scheda, o una
   registrazione), **Keygroup** (uno strumento suonato sulla tastiera),
   **Plugin** (uno strumento plug-in), **MIDI** (uno strumento esterno sulla
   presa MIDI Out o USB) e **Audio** (una registrazione dell'ingresso).

   ![Stage su una traccia vuota](../images/screens/stageemptysynth.png)

3. Gira la manopola su **Plugin** e premilo. La scelta del plug-in si apre sulla
   cartella `PerfectOS/Plugins`.
4. Gira la manopola su un plug-in e premilo per caricarlo. I plug-in che non
   possono girare sull'MPC sono attenuati. Appena è caricato, Perfect'OS
   torna alla pagina in cui eri.

   ![La scelta del plug-in](../images/screens/plugins.png)

5. Premi **SAMPLE** per aprire Stage e suona i pad. Per impostare la tonalità
   e la scala in cui suonano i pad, tieni premuto **SAMPLE** per vedere
   **Keys** e gira **K1** per la fondamentale, **K2** per la scala e **K3**
   per la disposizione dei pad. Premi **−** / **+** per cambiare ottava.

   ![Keys](../images/screens/keys.png)

6. Premi di nuovo **SAMPLE** per **PRESETS**, la prima pagina di **B1**. Gira
   la manopola per scorrere i preset del plug-in, oppure premilo per l'elenco
   completo. **K1**–**K3** sono **FILTER**, **ECHO** e **SPACE** su ogni
   plug-in.

   ![Stage PRESETS su una traccia plug-in](../images/screens/stagepluginpresets.png)

7. Premi **B1** per **EDIT**, la sua pagina successiva: i parametri propri del
   plug-in arrivano su **K1**–**K3**, a gruppi di tre. Gira la manopola per
   muoverti tra i gruppi, e premi **−** / **+** per la pagina del plug-in
   prima o dopo.

   ![Stage EDIT: i parametri di un plug-in](../images/screens/stagepluginedit.png)

Registra la traccia plug-in come il kit al
[passo 6](#6-registrare-un-beat).

## 8. Salvare il progetto

Perfect'OS salva il progetto da solo, tre secondi dopo l'ultima volta che hai
usato un controllo, se non sta suonando niente. Un nuovo progetto si salva come
**Project 1**, **Project 2** e così via. Per dargli un nome tuo:

1. Premi **SHIFT** + **Pad 16** per aprire **Project**.
2. Premi **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS chiede un nome. I pad scrivono come i tasti di un telefono: premi
ogni tasto una volta per ogni lettera, e Perfect'OS trova la parola. I pad 1 e
3 scorrono le altre scelte, il pad 2 scrive uno spazio, il pad 12 passa alle
cifre e il pad 16 cancella. Gira la manopola per muovere il cursore. Premi
**B3** (**SAVE**) o premi la manopola per salvare. Premi **B1** per annullare.

![Dare un nome a un progetto](../images/screens/nameproject.png)

I progetti si salvano in `PerfectOS/Projects` sulla scheda. Per aprire un altro
progetto, premi **B2** (**OPEN**) nella pagina Project.

## 9. Uscire da Perfect'OS

Premi brevemente **POWER**. Si apre la schermata Exit:

- **B1** (**STAY**): torna a Perfect'OS.
- **B2** (**POWER OFF**): salva il progetto e spegne l'MPC.
- **B3** (**MPC APP**): salva il progetto e torna all'app originale, fino alla
  prossima accensione dell'MPC.
- **OTHER OS**: gira la manopola sulla riga sotto i tasti e premilo. L'MPC si
  riavvia sul menu di avvio della scheda, come SampleBoot, per far partire un
  altro sistema (vedi [Altri OS](guide/basics.md#altri-os)).

![La schermata Exit](../images/screens/exitcard.png)

Quando Perfect'OS riparte, apre il progetto che avevi aperto.

## Prossimi passi

- [Le basi](guide/basics.md): lo schermo, come muoversi, i tasti tenuti
  premuti, il Menu, le lezioni e l'annullamento.
- [Promemoria](cheat-sheet.md): i tasti e i gesti di base in una pagina da
  stampare.
- [Se vieni dall'MPC Sample originale](guide/coming-from-the-stock-mpc-sample.md):
  cosa è uguale e cosa è diverso.
- [Sequenza](guide/sequencing.md): clip, scene, Roll, Step Edit e blocchi dei
  parametri.
- [Song](guide/song.md): disponi le clip ed esporta un mixdown o un progetto
  MPC 3.
- [Tracce Keygroup](guide/instrument-and-midi-tracks.md#tracce-keygroup) e
  l'auto sampler, che campiona un plug-in o uno strumento esterno.
- [Tracce audio](guide/audio-tracks.md): registra l'ingresso in una clip.
- [Progressioni di accordi](guide/instrument-and-midi-tracks.md#progressioni-di-accordi):
  tieni premuto **16 LEVELS** e premi **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): arpeggia, ripeti o
  rendi casuali le note di una traccia, o suonale in un'altra scala.
- [Looper](guide/looper.md): premi insieme **LOOP** e **16 LEVELS** (in Full).
- [Effetti](guide/mixer-and-effects.md): catene di effetti, Knob FX e Pad FX.
- [Cosa aggiunge Perfect'OS](guide/overview.md#cosa-aggiunge-perfectos): cosa
  porta Perfect'OS in più rispetto a Melodee.
