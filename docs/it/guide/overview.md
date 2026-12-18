# Panoramica

[Contents](../GUIDE.md) · Next: [Se vieni dall'MPC Sample originale](coming-from-the-stock-mpc-sample.md)

Perfect'OS è un'app groovebox per l'MPC Sample. Gira dalla scheda microSD al
posto dell'app originale. Non cambia niente nell'MPC stesso.

Perfect'OS è un fork di Melodee 0.18.1, l'app groovebox di Kerem Kilic
(Ellic Studio), con la stessa licenza (AGPL-3.0). Tutto quello che fa
Melodee, lo fa anche Perfect'OS. Per il resto vedi
[Cosa aggiunge Perfect'OS](#cosa-aggiunge-perfectos).

Un **progetto** di Perfect'OS ha:

- **16 tracce**, una per ogni pad. Un nuovo progetto non ne ha: si apre sulla
  traccia 1 con i tipi di traccia (vedi
  [Fare una nuova traccia](tracks.md#fare-una-nuova-traccia)). Una traccia è di uno
  di questi tipi:
  - **Kit** (SAMPLER): 128 pad in 8 banchi (A–H), ogni pad suona un campione
    o uno strumento campionato.
  - **Keygroup** (KEYGROUP): uno strumento campionato, o un campione, suonato
    sui pad e sui tasti.
  - **Plug-in** (PLUGIN): uno strumento VST3, LV2, CLAP o VST2 dalla scheda.
  - **MIDI**: note, CC e cambi di programma inviati a uno strumento esterno.
  - **Audio**: una registrazione dell'ingresso in ogni clip.
- **128 clip per traccia**, in 8 banchi (A–H) da 16. Una clip contiene note e
  movimenti dei potenziometri (Motion), fino a 128 battute di lunghezza. Ogni
  traccia suona una clip alla volta e può cambiare clip da sola.
- **128 scene**. Una scena tiene una clip per ogni traccia, oppure tiene la
  traccia spenta. Lancia una scena per cambiare tutte le tracce insieme.
- **Una song**: una disposizione di clip su una linea del tempo, una corsia
  per traccia.
- **Un mixer**: un livello, una panoramica e quattro mandate per traccia,
  quattro bus (A–D) e il master. Su un kit, anche ogni pad ha le sue quattro
  mandate.
- **Effetti**: una catena a sei slot su ogni traccia, bus e sul master. Uno
  slot contiene un effetto integrato o un effetto plug-in.
- **Il Looper**: quattro loop audio (L1–L4) che seguono il tempo.
- **Stampe**: una traccia si può congelare. Le sue clip vengono rese in audio
  sulla scheda e suonano da lì, il che risparmia CPU (vedi
  [Congelare una traccia](tracks.md#congelare-una-traccia)).

Intorno al progetto:

- **Il Menu**: tieni premuto la manopola in qualsiasi pagina. Elenca i compiti
  della pagina e i 16 posti, apre le lezioni e riavvia su un altro OS (vedi
  [Il Menu](basics.md#il-menu)).
- **Basic e Full**: Perfect'OS parte su Full, che mostra ogni pagina di questa
  guida. Basic mostra le pagine dell'app originale più tracce, plug-in, mixer
  e Song (vedi [Basic e Full](settings.md#basic-e-full)).
- **I plug-in** vanno in `PerfectOS/Plugins` sulla scheda. La scelta del
  plug-in può anche caricarne uno da qualsiasi cartella della scheda (vedi
  [Plug-in](plug-ins.md)).
- **La scheda**: tutto ciò che Perfect'OS crea è nella cartella `PerfectOS`,
  come i progetti in `PerfectOS/Projects` e i campioni in
  `PerfectOS/Samples`. L'unica altra cartella di cui Perfect'OS ha bisogno in
  cima alla scheda è `autorun` (vedi
  [I file sulla scheda](projects-and-files.md#i-file-sulla-scheda)).
- **La pagina web**: collega l'MPC a un computer con USB-C e apri
  **http://perfectos.local** mentre Perfect'OS gira. Le sue schede sono
  **Dispositivo** (lo schermo dell'MPC dal vivo, gli aggiornamenti e gli zip dei
  plug-in), **File** (i file della scheda, kit ed espansioni),
  **Primi passi** (l'avvio rapido) e **Manuale** (questa guida). La pagina
  parla tredici lingue (vedi
  [La pagina web](projects-and-files.md#la-pagina-web)).
- **Aggiornamenti**: uno zip di versione copiato sulla scheda, o inviato dalla
  pagina web, aggiorna Perfect'OS (vedi
  [Aggiornare Perfect'OS](projects-and-files.md#aggiornare-perfectos)).

## Cosa aggiunge Perfect'OS

In più rispetto a Melodee 0.18.1, Perfect'OS aggiunge:

- **Tredici lingue per le lezioni**: English (predefinita), Français, Deutsch,
  Italiano, Español, Polski, cinese, giapponese, coreano, olandese, russo,
  ucraino e portoghese. Ne scegli una al primo avvio (vedi [Lingua delle
  lezioni](basics.md#lingua-delle-lezioni) e [Lingua](settings.md#lingua)).
- **Lezioni con la voce**: nove corsi su **LEARN**, parlati nella tua lingua,
  con i pad che la voce nomina accesi (vedi [Lezioni](basics.md#lezioni)).
- **Other OS**: riavvia l'MPC sul menu di avvio della scheda, come SampleBoot,
  per far partire un altro sistema (vedi [Altri OS](basics.md#altri-os) e
  [Uscita](exit-and-troubleshooting.md#uscita)).
- **SHIFT + Pad 16 ovunque**: apre Project in ogni pagina, anche nel browser
  dei campioni e su una traccia vuota (vedi
  [La pagina Project](projects-and-files.md#la-pagina-project)).
- **Auto sample sui pad**: campiona un plug-in o uno strumento con ogni nota
  sul suo pad in un nuovo kit (vedi
  [Auto sample sui pad](instrument-and-midi-tracks.md#auto-sample-sui-pad)).
- **Tempo del kit**: caricare un kit porta il tempo del progetto a quello del
  kit (vedi [Tempo del kit](kits-and-sampling.md#il-tempo-del-kit)).
- **Accesso alla scheda SD che finisce da solo**: espelli la scheda dal
  computer, o stacca il cavo, e l'MPC la riprende (vedi
  [Accesso alla scheda SD](projects-and-files.md#sd-card-access)).
- **Una pagina web più ricca**: tredici lingue, la versione nell'intestazione, lo
  schermo dell'MPC dal vivo, intere cartelle di kit, zip di kit ed espansioni
  MPC inviati in un colpo solo (vedi
  [La pagina web](projects-and-files.md#la-pagina-web)).
- **Undici plug-in e 128 strumenti**, installati sulla scheda per te: scratch,
  accordi, sintetizzatori, effetti e il SoundFont GeneralUser GS (vedi
  [I plug-in inclusi in Perfect'OS](plug-ins.md#i-plug-in-che-arrivano-con-perfectos)).
- **Aggiornamenti sotto un menu di avvio**: un aggiornamento si installa dove
  gira Perfect'OS, in cima alla scheda o sotto un menu di avvio (vedi
  [Aggiornamenti e menu di avvio](projects-and-files.md#aggiornamenti-e-menu-di-avvio)).

---

[Contents](../GUIDE.md) · Next: [Se vieni dall'MPC Sample originale](coming-from-the-stock-mpc-sample.md)
