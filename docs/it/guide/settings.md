# Impostazioni

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Uscita e risoluzione dei problemi](exit-and-troubleshooting.md)

Premi **SHIFT** + **Pad 8**. Gira la manopola su una pagina e premilo (oppure
premi **B3**, **OPEN**) per aprirla. **B1** torna indietro.

In una pagina, gira la manopola su una riga. **K1** la imposta: la sua scheda
(**VALUE**) mostra il valore della riga. **−** / **+** lo cambiano un valore
alla volta. Su una riga con due valori (On / Off), premi la manopola per
passare dall'uno all'altro; su **Language**, premere passa alla lingua
successiva. **Sample rate**, **Audio buffer** e le tre righe di Screen Mirror
cambiano quando **K1** smette di girare; fino ad allora il nuovo valore è in
ambra. Una pagina con più righe di quante ne stiano sullo schermo scorre: una
barra sul bordo destro mostra dove sei, con una freccia in alto o in basso
finché ci sono altre righe da quella parte. Nella prima pagina e in **AUDIO**,
l'intestazione mostra la frequenza di campionamento e il buffer (in ms) con
cui gira l'audio, e in ambra le interruzioni dell'audio da quando è partito
Perfect'OS.

![Settings](../../images/screens/settings.png)

| Pagina | Impostazioni |
| --- | --- |
| **PADS** | Risposta dei pad (leggera, morbida, media, dura, livello pieno; con leggera i tocchi delicati suonano più forti che con le altre), pressione dei pad, Repeat velocity (Strike: ogni ripetizione forte quanto è stato colpito il pad; Pressure: forte quanto il pad è premuto), luci dei pad (colori delle tracce, bianco, spente), **Pad colours** (Normal, o Vivid: gli stessi sedici colori senza il loro bianco, più facili da distinguere), **Pad fade** (quanto in fretta la luce di un pad sfuma dopo la fine del suo suono: 60, 100, 150 o 250 ms), **Slice fade** (quanto dura la dissolvenza in entrata e in uscita di una fetta o di un campione tagliato dove è tagliato: 2, 5, 10 o 20 ms; alzala se i tagli fanno ancora clic), **Tap Tempo light** (lampeggia a tempo durante la riproduzione, attiva o spenta) |
| **SEQ** | **Metronome** (il suo suono: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker o Pendulum, un metronomo a molla con una campana sulla battuta; ognuno si sente una volta quando lo scegli), **Scenes** (**Off**, predefinito: solo clip, nessuna pagina Scenes; **On**: scene, vedi [Sequenza](sequencing.md#scene)), **Rec quantize** (attivo o spento, come **SHIFT** + **Pad 10**: le note registrate cadono sulla **Q** della clip), **Follow** (Step Edit e Roll mentre la clip suona: Off, Page o Step; vedi [Sequenza](sequencing.md)), **Note preview** (attivo o spento: una nota che scrivi o sposti in Step Edit o Roll senza suonarla si sente una volta; vedi [Sequenza](sequencing.md)), **Mute** (**Audio**: una traccia o un pad in mute tace subito; **Notes**: non suona nuove note e ciò che suona si spegne da sé; vedi [Le basi](basics.md)), **Mute quantize** (attivo o spento: mentre una clip suona, mute e solo aspettano il prossimo step della sua **Q**; vedi [Le basi](basics.md#mute-e-solo)), **Launch** (**Clip end**: una clip o una scena che lanci durante la riproduzione parte quando finisce quella in corso, come nell'app originale; **Next bar**: alla battuta successiva; vedi [Sequenza](sequencing.md#quando-parte-un-lancio)), **Seq + pad** (**Clips**: **SEQ** + pad lancia una clip, **SEQ** + **SHIFT** + pad una scena; **Scenes**: al contrario; vedi [Sequenza](sequencing.md)), cosa copia Double Seq, lunghezza e griglia di Capture. **Autosave** è nella pagina Project (**SHIFT** + **B2**; vedi [Progetti e file](projects-and-files.md#salvare)) |
| **KNOBS** | Ripresa di potenziometri, Knob FX e fader: Pickup, Scaled o Instant. **Fader lock** (attivo o spento: il fader controlla il livello dell'ultimo pad in ogni pagina tranne il mixer; vedi [Mixer ed effetti](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (la lingua delle lezioni: English, Français, Deutsch, Italiano, Español, Polski, Chinese, Japanese, Korean, Nederlands, Russian, Ukrainian o Portugues; vedi [Lingua](#lingua)), **Language at start** (le schede della lingua a ogni avvio, attiva o spenta), **Last project** (**Ask at start** o **Open at start**; vedi [L'ultimo progetto all'avvio](basics.md#lultimo-progetto-allavvio)), **Palette** e **Font** (vedi sotto), **Brightness** (da 20 a 100 %), **Screensaver** (Off, 1, 2, 5, 10 o 30 min; vedi sotto), **Screensaver art** (Logo o Cover), **Expansions** (l'ordine delle espansioni nel browser: Track type, Name o Maker), barra della posizione in alto o in basso, **Plug-in screens** (lo schermo proprio di un plug-in e le immagini dei file delle sue pagine, attivo o spento), Screen mirror (attivo o spento), la sua risoluzione e la frequenza dei fotogrammi: lo schermo come telecamera USB per un computer |
| **AUDIO** | Frequenza di campionamento (44.1, 48 o 96 kHz; solo 44.1 kHz con il firmware MPC 1.4) e buffer audio (da 256 a 1024 frame). Un buffer più lungo dà meno crepitii in un progetto carico. Uno più corto risponde prima. **USB volume**: cosa registra un computer dall'MPC via USB-C (ingressi 1 e 2). **Full** (predefinito) invia il mix a livello pieno qualunque sia **MAIN VOLUME**; **Knob** segue **MAIN VOLUME**, come fanno le prese. **USB out**: cosa registra un computer sugli ingressi da 3 a 18 dopo il mix. **Tracks** (predefinito): le tracce da 1 a 16, un ingresso mono ciascuna. **Submixes**: i submix da 1 a 8 in stereo (3 e 4 il submix 1, fino a 17 e 18 il submix 8), ciascuno come entra nel master. Cambiarlo mantiene il computer collegato. **USB-C in**: **Direct** (predefinito) suona ciò che un computer invia direttamente alle prese, circa 3 ms dopo che arriva, ovunque Perfect'OS lo suonerebbe (l'ingresso **AUDIO** di una traccia MIDI su USB con **MONITOR** attivo, il monitor di Input Config, l'ingresso di una traccia audio, un loop), al livello e con la panoramica che avrebbe lì ma senza effetti; **Tracks** lo suona attraverso quelli, con i loro effetti, circa 8 ms dopo. **Direct level**: da −24 a +6 dB in più (0 dB: forte quanto **Tracks**), poi **MAIN VOLUME**. Accenderlo o spegnerlo, il mute e il potenziometro del volume lo fanno entrare e uscire in pochi millisecondi. Sotto le righe: **DSP**, il carico del processore dell'audio, con le interruzioni in ambra, e **PDC**, quanto la compensazione del ritardo dei plug-in trattiene il suono mentre un plug-in ne ha bisogno. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 o 4 min: quanto indietro arriva Audio Recall; vedi [Kit e campionamento](kits-and-sampling.md#audio-recall-e-resample)), le altre impostazioni di Audio Recall, quando una registrazione Free finisce da sola, e il livello che conta come silenzio (**Silence below**) |
| **MIDI** | MIDI Config (vedi [MIDI e sincronizzazione](midi-and-sync.md)) |
| **SYSTEM** | Come sta l'MPC: carico del processore, interruzioni dell'audio, spazio della scheda, carico dei plug-in. **USB HOST**: Minus/Plus fanno della porta USB-C un host USB per controller MIDI e altri dispositivi USB (la porta non dà corrente: usa un hub alimentato o un dispositivo con la sua alimentazione). La porta cambia un secondo dopo la tua ultima pressione, e almeno due secondi dopo il cambio precedente. Finché è On, l'audio USB, il MIDI e l'accesso ai file da un computer sono spenti. Ad ogni avvio è Off. Un dispositivo che è audio e MIDI insieme (un M-VAVE FM-1, per esempio) funziona nei due modi: il suo MIDI è una porta **USB** in MIDI Config, e la sorgente **USB** di Input Config registra il suo audio, con il nome del dispositivo. **DEVICES**: il nome del primo dispositivo, e quanti altri; **Push** apre **USB DEVICE**: gli indicatori di ingresso e uscita del dispositivo audio, **K1 OUT TO** (il mix principale sulle **Jacks**, il dispositivo, o **Both**), **K2 OUT LEVEL** (da −24 a +6 dB, dopo **MAIN VOLUME**) e **K3 IN GAIN** (da −24 a +24 dB su ciò che invia). **Minus**/**Plus** cambiano la scheda girata per ultima; la rotellina sceglie un altro dispositivo quando ce ne sono due o più. Le schede si tengono per nome di dispositivo. **NETWORK**: l'indirizzo dato da un adattatore Ethernet USB o da un iPhone, o quello che aspetta (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** o **Connecting**); **Push** apre **NETWORK** con l'indirizzo della pagina web e il suo **PIN**, e **B3 NEW PIN** ne fa un altro e scollega tutti i browser (vedi [Un adattatore Ethernet USB](projects-and-files.md#un-adattatore-ethernet-usb) e [Internet di un iPhone](projects-and-files.md#internet-di-un-iphone)). **FILE SHARING**: **Minus**/**Plus** accendono o spengono la scheda come unità di rete per un computer su USB-C (vedi [Progetti e file](projects-and-files.md#condivisione-dei-file)). **RESET**: **Push**, poi **B3** riporta ogni impostazione a quella di fabbrica, **B1** le mantiene. Progetti, suoni con la stella e Basic o Full vengono mantenuti. **B3** mostra la versione, il sito **perfectos.cparfait.ovh**, su cosa si basa Perfect'OS (Melodee di Kerem Kilic, Ellic Studio) e con cosa è costruito, e la sua licenza (AGPL-3.0). |

![SLICE FADE in PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST e DEVICES](../../images/screens/about.png)

![USB DEVICE: indicatori e schede di un FM-1](../../images/screens/usbdevice.png)

Le impostazioni sono le stesse per ogni progetto. Un cambio della frequenza di
campionamento ferma la riproduzione per circa un secondo mentre l'audio
riparte.

Perfect'OS tiene le impostazioni sulla scheda, in `PerfectOS/settings`. Anche
queste scelte fatte fuori da Settings vengono tenute lì:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**)
  e **Rec Quantize** (**SHIFT** + **Pad 10**)
- Il metronomo, acceso o spento, e il suo livello
- Input Config
- I tuoi suoni con la stella
- **PREVIEW** nel browser dei campioni, acceso o spento, e il suo livello (il
  fader)
- **BEST** (**B2**) sugli stems di un campione
- Come **TO PADS** di Chop suona le fette: **POLY**, **MONO**, **THRU** o
  **KIT**
- L'ultimo tipo di Chop scelto (**K3** in Chop)
- I corsi che hai finito in LEARN

## Basic e Full

Nella prima pagina di Settings, **K1** (**FEATURES**) passa tra **Basic** e
**Full**. Una nuova installazione di Perfect'OS parte su **Basic**, più
semplice per cominciare; passa a Full quando vuoi ogni pagina. Una
installazione precedente mantiene la sua impostazione.

**Full** mostra ogni pagina. **Basic** mostra le pagine dell'app originale più
tracce, plug-in, mixer e Song. Il passaggio non cancella né cambia niente: ciò
che un progetto contiene continua a suonare, e Full lo mostra di nuovo.

| Area | Basic lascia fuori |
| --- | --- |
| **GO** del MENU | **MOTION** e **LOOPER**. Gli altri posti mantengono i loro pad. |
| **HERE** del MENU | **LOOPER**, **FREEZE** e **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), a meno che la clip contenga Motion. Le azioni successive e **VARY**. |
| Il mixer | **EQ**, **COMP**, **FX** e i submix. **SENDS** mantiene la mandata A, **SHIFT** + **K1** la panoramica, e il fader il livello. |
| Le pagine **SAMPLE** di un pad del kit | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** e il filtro del kit (**SHIFT** su **FILTER**). Le sette pagine dell'app originale restano: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, gli **FX** del pad e i **MIDI FX** del kit. |
| **LOOP** | Il Looper: **LOOP** tenuto premuto e **LOOP** + **16 LEVELS**. Un tocco di **LOOP** mette ancora in loop l'ultimo pad. |

Queste cose funzionano ancora in Basic con i loro tasti: ogni tipo di traccia,
le schede **TRIG** e **EUCLID** di Step Edit, il congelamento
(**SAMPLE RECORD**, poi **B3**, su una traccia plug-in), l'auto sampler, gli stems di un campione
(**SHIFT** + **B3** su **TRIM**), gli stems e l'esportazione MPC in Song, le
catene di effetti dei bus.

## Lingua

In **SCREEN**, **Language** imposta la lingua delle lezioni: **English**
(predefinita), **Français**, **Deutsch**, **Italiano**, **Español**,
**Polski**, **Chinese**, **Japanese**, **Korean**, **Nederlands**,
**Russian**, **Ukrainian** o **Portugues**. La voce delle lezioni, i titoli
dei corsi in LEARN e l'aiuto delle pagine (**HELP**) la seguono. Il resto
dello schermo resta in inglese. Premi la manopola sulla riga, o gira **K1**,
per cambiarla.

Perfect'OS la chiede al primo avvio, e anche **B2** in LEARN la cambia (vedi
[Lingua delle lezioni](basics.md#lingua-delle-lezioni)).

**Language at start** (**On** all'inizio) mostra le schede della lingua, con
le loro bandiere, a ogni avvio. **B2** (**AT START**) su quelle schede lo
mette su **Off**; rimettilo su **On** qui per rivederle.

## Registro d'uso

Nella prima pagina di Settings, **K2** (**USAGE LOG**) accende o spegne il
registro d'uso. È spento finché non lo accendi.

Quando è acceso, Perfect'OS scrive ciò che fanno le tue mani in un file in
`PerfectOS/Usage` sulla scheda: le pagine che apri, le pressioni e le
rotazioni che non hanno fatto niente in una pagina, annulla, le scelte del
MENU e i passi delle lezioni. Non scrive nomi di progetti, campioni, plug-in o
file. Un nuovo file comincia a ogni avvio di Perfect'OS. Manda i file allo
sviluppatore per mostrare dove Perfect'OS è difficile da usare.
`tools/usage_report.py` nel codice sorgente elenca cosa contengono.

## Salvaschermo

Con **Screensaver** impostato, il logo di Perfect'OS rimbalza sullo schermo
quando i controlli sono rimasti fermi per quel tempo. Cambia colore a ogni
bordo, e lo schermo si abbassa al secondo gradino più basso di luminosità. Non
parte mentre il sequencer suona, una registrazione di campione è armata o in
corso, o gira un render. Qualsiasi tasto, potenziometro, pad o nota MIDI riporta la
pagina, e fa anche il suo compito. Spento all'inizio.

**Screensaver art** stabilisce cosa rimbalza: **Logo**, oppure **Cover**, la
copertina del kit o del keygroup della traccia scelta (vedi
[Espansioni e copertine](kits-and-sampling.md#espansioni-e-copertine)). Una
traccia senza copertina mostra il logo.

## Palette e Font

In **SCREEN**, premi **Push** su **Palette** o **Font** per mostrare le scelte
come schede. Gira la rotellina **Data** (o premi **−**/**+**) per spostarti
tra di loro. Tutto lo schermo cambia mentre vai, così vedi ognuna nella
pagina. Premi **Push** o **B3 KEEP** per tenerla, oppure **B1 BACK** per
tornare a quella che avevi.

Palette: NIGHT (predefinita), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY, LO-FI
e LCD. LCD sembra l'LCD retroilluminato di un vecchio sampler: lettere scure
su uno schermo grigio-verde, nessun colore, sempre nel font Melodee Pixel. Ogni
traccia mantiene la sua famiglia di colore in ogni palette, quindi la traccia
1 è sempre corallo; in DAY e CANDY i colori sono più scuri per leggersi sullo
schermo chiaro. I pad mantengono i loro colori.

Font: Rubik (predefinito), Inter Tight, Atkinson, Space Grotesk, IBM Plex e
Manrope, e due font pixel: Melodee Pixel e VT323. Melodee Pixel è disegnato
solo a misure intere della sua griglia, così i suoi bordi restano netti.

![Schede Palette](../../images/screens/settingspalette.png)

## Screen Mirror

Il modo più semplice, con ogni firmware: apri **http://perfectos.local** nel
browser del computer. La scheda **Dispositivo** mostra in alto lo schermo
dell'MPC dal vivo. Niente da impostare sull'MPC.

In **SCREEN**, con **Screen mirror** attivo, un computer collegato via USB-C
può mostrare lo schermo dell'MPC. Con il firmware 1.3.0.12 l'MPC è una
telecamera USB. Con il firmware 1.4 invia invece lo schermo sulla rete USB-C:
vedi [Via rete](#via-rete-firmware-14).

### Come telecamera (firmware 1.3.0.12)

Un computer collegato via USB-C vede l'MPC come una telecamera chiamata **MPC
Sample**. Sceglila in qualsiasi app per telecamere (QuickTime Player, OBS, una
videochiamata) per mostrare lo schermo. La accettano Mac, Windows, computer
Linux e iPad con USB-C; gli iPhone non accettano telecamere USB.

**Resolution** imposta la dimensione dell'immagine che riceve il computer, e
**Frame rate** quante immagini al secondo (30 o 60). Ogni dimensione è lo
schermo ingrandito di un numero intero, così i suoi pixel restano quadrati
netti:

| Risoluzione | Scala | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | non compressa | non compressa |
| 640 x 480 | 2 | non compressa | JPEG |
| 1280 x 720 | 3, barre nere ai lati | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Le immagini non compresse sono esatte al pixel; il JPEG si usa dove l'USB non
potrebbe trasportarle non compresse. Le immagini escono a intervalli regolari,
circa due fotogrammi dietro lo schermo dell'MPC. Se l'immagine sembra sfocata
in un'app, scegli una dimensione più grande: l'app allora la allunga meno.

Sotto le righe, finché è attivo: **READY** (il computer ha la telecamera),
**LIVE** (un'app la mostra), **CARD MOUNTED** (la telecamera si ferma mentre la
scheda è montata su un computer, e torna dopo). L'audio USB, il MIDI e la rete
si interrompono per circa un secondo quando lo accendi o spegni o cambi la
risoluzione.

L'MPC non stacca mai la telecamera mentre un'app la mostra. Spegnerla o
cambiare la risoluzione o la frequenza dei fotogrammi allora aspetta, con
**IN USE** sotto le righe, finché non chiudi la telecamera in quell'app.
L'accesso alla scheda SD dice **CAMERA IN USE** e non parte, e una nuova
frequenza di campionamento arriva al computer quando la telecamera è chiusa.
Se Perfect'OS riparte mentre un'app mostra la telecamera, l'immagine si ferma
per un momento e poi continua.

![Screen Mirror in SCREEN](../../images/screens/settingsmirror.png)

### Via rete (firmware 1.4)

Il firmware 1.4 non lascia che le app carichino il driver del kernel della
telecamera, quindi l'MPC invia invece lo schermo come flusso video sulla rete
USB-C:

- In un browser sul computer, apri **perfectos.local/mirror**. Lo schermo
  riempie la finestra, con i pixel netti. Nell'angolo ci sono i passi per OBS
  e l'indirizzo del flusso: fai clic per copiarlo. L'angolo si nasconde quando
  il mouse sta fermo; muovi il mouse per farlo tornare.
- In OBS, aggiungi una **Media Source**, disattiva **Local File** e incolla
  `http://perfectos.local:8090/stream.mjpg` come ingresso. Per pixel netti,
  fai clic destro sulla sorgente e scegli **Scale Filtering** > **Point**. VLC
  apre lo stesso indirizzo (**File** > **Open Network**).

Con un [adattatore Ethernet USB](projects-and-files.md#un-adattatore-ethernet-usb)
o [internet di un iPhone](projects-and-files.md#internet-di-un-iphone), apri
**perfectos.local/mirror** in un browser in cui hai già scritto il PIN. OBS e VLC
non possono darlo, quindi hanno bisogno del cavo USB-C.

Le app che accettano solo telecamere, come QuickTime Player o una
videochiamata, non lo vedono. La **Virtual Camera** di OBS può passarlo a
loro.

**Resolution** e **Frame rate** funzionano come sopra; ogni dimensione è JPEG.
L'MPC fa le immagini da sé, solo mentre un browser o un'app le mostra e solo
quando lo schermo è cambiato. Sotto le righe: **READY** (nessuno guarda) o
**LIVE** (un browser o un'app lo mostra), e l'indirizzo a destra. Niente si
ricollega quando lo accendi o spegni o cambi la risoluzione: l'audio USB e il
MIDI continuano.

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Uscita e risoluzione dei problemi](exit-and-troubleshooting.md)
