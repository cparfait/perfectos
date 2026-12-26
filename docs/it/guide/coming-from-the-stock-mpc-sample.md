# Se vieni dall'MPC Sample originale

Previous: [Panoramica](overview.md) · [Contents](../GUIDE.md) · Next: [Le basi](basics.md)

Perfect'OS mantiene i controlli stampati dell'MPC Sample. Se conosci l'app
originale, quasi tutto quello che fai funziona ancora. Questo capitolo elenca
cosa è uguale, cosa è diverso, e come cambiare le tue abitudini.

Perfect'OS parte su **Full**, che mostra ogni pagina. **Basic** mostra le
pagine dell'app originale più tracce, plug-in, mixer e Song (vedi
[Basic e Full](settings.md#basic-e-full)).

## Cosa resta uguale

- I nomi dei tasti stampati mantengono il loro significato: **CHOP** taglia,
  **SAMPLE RECORD** registra un campione, **SAMPLE SELECT** apre il browser,
  **NOTE REPEAT** ripete, **16 LEVELS** distribuisce un pad su tutti i 16 pad,
  **MUTE** mette in mute, **LOOP** mette in loop il pad attuale.
- I compiti stampati di **SHIFT** funzionano come nell'app originale:
  **SHIFT** + **SAMPLE** apre Input Config, **SHIFT** + **SEQ** apre Step
  Edit, **SHIFT** + **ERASE** copia, **SHIFT** + **PAD FX** apre Flex Beat,
  **SHIFT** + **CHOP** imposta Note On, **SHIFT** + **LOOP** inverte il pad,
  **SHIFT** + **16 LEVELS** imposta il tipo, **SHIFT** + **TAP TEMPO** imposta
  il metronomo, **SHIFT** + **PLAY** continua, **SHIFT** + **−** / **+**
  annullano e ripristinano.
- I compiti **SHIFT** + pad stampati sotto i pad funzionano come nell'app
  originale. L'unico cambiamento è **Pad 8**: apre Settings, e MIDI Config è
  una delle sue pagine.
- Un kit ha 128 pad in 8 banchi (A–H). Premi **PAD BANK** per il banco
  successivo e **SHIFT** + **PAD BANK** per il precedente.
- Le pagine dei pad di un kit sono le pagine originali del modo Sample: Trim,
  Tune, Amp Env, Play, Mix, Filter e Filt Env. I potenziometri fanno gli stessi
  compiti. In Stage sono raggruppate per ciò che fanno: Trim, Tune e Amp Env
  su **B1**; Play su **B2**; Mix, Filter e Filt Env su **B3**.
- I kit MPC mantengono i colori dei loro pad.
- Tieni premuto **SAMPLE** e premi un pad per scegliere quel pad senza
  suonarlo.
- **SEQ RECORD** e **PLAY** registrano una clip. **ERASE** + pad cancella un
  pad o le sue note, come nell'app originale. **ERASE** + **SEQ RECORD**
  cancella subito le note del pad scelto; l'app originale chiede prima.
  **SHIFT** + **−** le riporta indietro.
- **SHIFT** + **Pad 12** apre Song. **SHIFT** + **Pad 16** apre Project, in
  ogni pagina, anche nel browser dei campioni.
- Premi **STOP** due volte per fermare tutte le note: la seconda pressione,
  da fermo, invia il comando all notes off.
- Tieni premuto **TAP TEMPO** e gira la manopola per impostare il tempo. Tenuto
  premuto senza girare, apre la pagina Tempo.
- Premi la manopola per passare alla scheda successiva dei potenziometri.
  Perfect'OS aggiunge una cosa alla manopola: tienila premuta per aprire il Menu
  (vedi [Il Menu](basics.md#il-menu)).
- Il progetto si salva in secondo piano. **SHIFT** + **Pad 16**, **B1**
  (**SAVE AS**) lo salva con un nuovo nome.
- Knob FX, Pad FX, Flex Beat e il compressore master funzionano come nell'app
  originale, con gli effetti originali nell'ordine originale.
- Gli indicatori di livello si accendono ai livelli dell'app originale.

## Cosa è diverso

| Nell'app originale | In Perfect'OS |
| --- | --- |
| Un progetto è un kit. | Un progetto ha 16 tracce. Ogni traccia può essere un kit, un keygroup, uno strumento plug-in, una traccia MIDI o una traccia audio. Un nuovo progetto non ne ha: si apre sulla traccia 1 con i tipi di traccia. Per cominciare con il kit di fabbrica dell'MPC sulla traccia 1, premi **B3** (**NEW**) nella pagina Project, poi **B2** (**KIT**). |
| **PAD BANK** tenuto premuto + Pad 1–8 salta al banco A–H. | **PAD BANK** tenuto premuto + pad sceglie la traccia 1–16. Per saltare tra i banchi, tieni premuto **PAD BANK** e gira la manopola o premi **−** / **+**. |
| **SAMPLE** apre il modo Sample. | **SAMPLE** apre **Stage**, le pagine del suono della traccia scelta, da qualsiasi pagina. Su un kit, Stage ha le pagine del modo Sample. In Stage, **SAMPLE** torna alla prima pagina di **B1**. Tieni premuto **SAMPLE** per vedere i pad della traccia: **Pads** su un kit, **Keys** su uno strumento. |
| Nel modo Sequence i pad scelgono le sequenze. | Con Settings > **SEQ** > **Scenes** attivo (all'inizio è spento: solo clip), lo stesso con le scene, la parola di Perfect'OS per le sequenze: **SEQ** apre **Scenes**, e i pad lanciano una scena su ogni traccia. **B2** e **B3** aprono **Roll** e **Motion**. Tieni premuto **SEQ** in qualsiasi pagina per le clip della traccia scelta; **SHIFT** + pad allora lancia una scena. |
| Una sequenza suona ogni pad del kit. | Una scena tiene una clip per ogni traccia. Ogni traccia ha le sue 128 clip, nei banchi A–H. Per mettere una traccia su un'altra clip nella scena, premi di nuovo **B1** per **Clips**, oppure tieni premuto **SEQ** e premi un pad. |
| Il modo Song è un elenco di sequenze. | **Song** è una linea del tempo con una corsia per traccia. Ci metti sopra le clip, aggiungi marcatori e cambi di tempo. La song di un progetto originale si apre come clip, un marcatore per passo. |
| I progetti sono sul disco interno. | I progetti di Perfect'OS sono sulla scheda in `PerfectOS/Projects`. Nell'elenco dei progetti, **B2** (**INTERNAL**) mostra il disco interno. I progetti originali si aprono come copie (vedi [Progetti dell'MPC Sample](projects-and-files.md#progetti-mpc-sample)). |
| **SHIFT** + **KNOB FX** (FX Select) sceglie gli effetti dei pad. | **SHIFT** + **KNOB FX** apre le catene di effetti: Track, Bus, Master e, su un kit, Pad. |
| **SHIFT** + **SEQ RECORD** porta l'ultimo loop nella sequenza. | **SHIFT** + **SEQ RECORD** (Recall) mette l'ultima frase che hai suonato su ogni traccia nella prossima clip vuota di ogni traccia. |
| **SAMPLE RECORD** registra un campione. | Su un kit, lo stesso. Su una traccia keygroup, plug-in o MIDI registra quello che suoni o canti come note (vedi [Registrare uno strumento o una voce come note](instrument-and-midi-tracks.md#registrare-uno-strumento-o-una-voce-come-note)). Su una traccia audio apre l'**INPUT** della traccia. |
| Nessun looper. | Premi insieme **LOOP** e **16 LEVELS** per aprire il **Looper** (in Full). |
| Nessun mixer. | Premi insieme **PAD FX** e **KNOB FX** per aprire il [mixer](mixer-and-effects.md#il-mixer): ogni traccia, submix, bus, l'ingresso e il master, con mandate, effetti, EQ e un compressore. |
| Si spegne con **POWER**. | Una pressione breve di **POWER** apre la schermata Exit: restare, spegnere, o tornare all'app originale. |

![Stage su un kit: AMP ENV, come nel modo Sample](../../images/screens/stagekitampenv.png)

## Cambia le tue abitudini

Queste sono le azioni che chi viene dall'app originale cerca per prime.

1. **Scegli una traccia prima di suonare.** I pad suonano la traccia scelta.
   Tieni premuto **PAD BANK** e premi un pad per sceglierne una.
   L'intestazione mostra la traccia scelta a destra.
2. **Fai un kit e usalo come prima.** In un nuovo progetto, la traccia 1
   mostra i tipi di traccia: premi la manopola su **Drum**, poi su una sorgente.
   **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** e **16 LEVELS**
   funzionano sul kit come nell'app originale.
3. **Tocca SEQ per le scene, tienilo premuto per le clip.** Le scene sono
   spente all'inizio: imposta prima Settings > **SEQ** > **Scenes** su **On**
   (da spento, **SEQ** apre Clips). Un tocco di **SEQ** apre **Scenes** (o
   Clips, Roll o Motion, se una di queste era aperta per ultima sulla
   traccia). Tenere premuto **SEQ** trasforma i pad nelle clip della traccia
   scelta, da qualsiasi pagina; **SHIFT** + pad lancia una scena su ogni
   traccia. Il cambio avviene quando finisce la clip o la scena in corso,
   come nell'app originale, oppure subito da fermo. Per cambiare alla battuta
   successiva, imposta Settings > **SEQ** > **Launch** su **Next bar**.

   ![SEQ tenuto premuto: il foglio](../../images/screens/seqsheet.png)

4. **Usa SHIFT + pressione dell'encoder per tornare indietro.** Le pagine di
   Perfect'OS si aprono l'una dall'altra. **SHIFT** + pressione torna indietro
   di una pagina. **B1** è BACK o CANCEL in ogni foglio. Una pagina che hai
   aperto con un compito **SHIFT** + pad si chiude quando premi di nuovo quel
   compito.
5. **Apri i tuoi progetti originali.** Nella pagina Project, premi **B2**
   (**OPEN**). Premi **B2** (**INTERNAL**) per i progetti sul disco interno,
   oppure apri la cartella **MPC Sample** per i progetti originali sulla
   scheda.

---

Previous: [Panoramica](overview.md) · [Contents](../GUIDE.md) · Next: [Le basi](basics.md)
