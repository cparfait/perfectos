# Uscita e risoluzione dei problemi

Previous: [Impostazioni](settings.md) · [Contents](../GUIDE.md) · Next: [Tabelle delle scorciatoie](shortcut-tables.md)

## Uscita

Premi brevemente **POWER**. Si apre la schermata Exit.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), o di nuovo **POWER**: torna a Perfect'OS.
- **B2** (**POWER OFF**): salva il progetto e spegne l'MPC.
- **B3** (**MPC APP**): salva il progetto e fa girare l'app originale fino alla
  prossima accensione dell'MPC.
- **OTHER OS**, la riga sotto di loro: riavvia l'MPC sul menu di avvio della
  scheda, come SampleBoot, per far partire un altro sistema. Gira la manopola
  oltre **MPC APP** finché la riga dice **OTHER OS - PUSH TO RESTART**, poi
  premilo. Con **Autosave** attivo, prima il progetto viene salvato. Senza un
  menu di avvio sulla scheda, Perfect'OS riparte (vedi
  [Altri OS](basics.md#altri-os)).

Oppure gira la manopola per sceglierne uno e premilo. **STAY** è scelto quando si
apre la schermata. L'intestazione mostra **UNSAVED** finché il progetto ha
modifiche, e **SAVED** quando sono conservate. Con **Autosave** spento (pagina
Project, **SHIFT** + **B2**), **POWER OFF** e **MPC APP** non salvano: dicono
**DISCARDS** finché il progetto ha modifiche.

La prossima volta che Perfect'OS parte, apre il progetto impostato per
aprirsi all'avvio, oppure l'ultimo progetto che hai aperto o salvato.

## Risoluzione dei problemi

**Perfect'OS non parte.** Controlla che l'MPC abbia il firmware 1.3.0.12,
1.4.0.7 o 1.4.0.8, e che la cartella `autorun` e `autorun.sh` siano al livello
principale della scheda, con i loro file invariati. Con il firmware 1.4, il
Developer Mode deve essere attivo (Settings dell'app originale,
**DEV ENHANCEMENTS (BETA)**), e l'app originale chiede prima di eseguire lo
script autorun della scheda: premi Yes.

**È tornata l'app originale.** Se Perfect'OS si blocca o non riesce a
partire, parte invece l'app originale. Spegni e riaccendi l'MPC per far
ripartire Perfect'OS. Con il firmware 1.4 l'app originale chiede di eseguire lo
script autorun della scheda a ogni avvio: premi Yes per far ripartire
Perfect'OS. Un blocco scrive un rapporto in `PerfectOS/Crashes` sulla scheda,
un file per blocco, con gli ultimi tasti premuti e le pagine in cui erano.
Aggiungilo quando segnali il problema.

**Una pagina o un tasto di questa guida non c'è.** Perfect'OS è su Basic.
Premi **SHIFT** + **Pad 8** e gira **K1** (**FEATURES**) su **Full** (vedi
[Basic e Full](settings.md#basic-e-full)).

**Crepitii o interruzioni.** Apri Settings, **SYSTEM**. Mostra il carico del
processore per ogni core, le interruzioni dell'audio e i problemi di lettura
della scheda, ognuno in ambra con un conteggio quando succede. Usa un buffer
audio più grande in **AUDIO**, oppure togli effetti o plug-in dalla traccia
più carica (l'intestazione del Menu mostra la CPU e il carico della traccia
scelta).

![System con interruzioni e problemi di lettura della scheda](../../images/screens/abouttrouble.png)

**Un plug-in non si carica.** La scelta mostra il motivo, per esempio
"Windows and Mac builds only". Perfect'OS fa girare solo versioni Linux ARM.
Un plug-in che si carica ma non si può aprire mostra **WON'T OPEN** o
**MISSING LIBRARY** nella pagina **EDIT** di Stage. Uno slot il cui plug-in o
modulo non è più sulla scheda mostra **NOT INSTALLED**: rimettilo, o installalo
di nuovo, poi carica di nuovo il progetto. Se un plug-in a 32 bit si
blocca, la sua pagina dice **STOPPED**: sceglilo di nuovo per riaprirlo. Un
plug-in con **Stopped Perfect'OS** sulla sua riga ha fermato Perfect'OS mentre
l'elenco lo guardava (vedi
[Strumenti plug-in](plug-ins.md#plug-in-strumento)). Per un modulo Schwung, vedi
[Quando un modulo non si carica](plug-ins.md#quando-un-modulo-non-si-carica).

**perfectos.local non si apre dopo che un Mac smette di condividere internet.**
Il Mac può restare senza un indirizzo sul cavo. Quando niente sul cavo risponde
all'MPC dopo la fine della condivisione, Perfect'OS spegne la rete USB dell'MPC
per cinque secondi e la riaccende, una volta sola, come se staccassi il cavo.
Succede entro circa mezzo minuto da quando spegni la condivisione, senza premere
niente. Se dopo perfectos.local non si apre ancora, stacca il cavo USB-C, aspetta
qualche secondo e ricollegalo.

**Uno strumento o un campione lungo si carica lentamente.** I campioni FLAC,
Ogg, AIFF e SoundFont di uno strumento, e i campioni lunghi MP3, FLAC, Ogg e
AIFF, vengono decodificati in `PerfectOS/Cache` la prima volta. I caricamenti
successivi sono veloci. I campioni WAV non hanno bisogno di decodifica.

**L'accesso alla scheda SD non trova nessuna scheda.** Apri
**perfectos.local/storage** nel browser del computer. Mostra, come testo
grezzo, come l'MPC vede la sua memoria e l'ultima parola dell'accesso alla
scheda SD. Aggiungilo quando segnali il problema.

**La pagina web dice che la scheda è prestata al computer.** L'accesso alla
scheda SD è attivo. Espelli la scheda dal computer, o stacca il cavo: l'MPC la
riprende da solo (vedi
[Accesso alla scheda SD](projects-and-files.md#sd-card-access)).

**Una lezione non parte.** Le lezioni richiedono la scheda e i kit di fabbrica
dell'MPC nella sua memoria interna, e non partono durante una registrazione.
Un progetto dell'MPC Sample appena aperto va prima salvato (vedi
[Lezioni](basics.md#lezioni)).

Quando segnali un problema, di' cosa hai premuto, cosa hai visto, e la
versione (premi **B3** nella pagina **SYSTEM**).

---

Previous: [Impostazioni](settings.md) · [Contents](../GUIDE.md) · Next: [Tabelle delle scorciatoie](shortcut-tables.md)
