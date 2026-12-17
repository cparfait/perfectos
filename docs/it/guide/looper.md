# Looper

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mixer ed effetti](mixer-and-effects.md)

Il Looper registra quattro loop audio, da L1 a L4, che seguono il tempo. Ogni
loop è una traccia con la sua striscia del mixer e la sua catena di effetti.

Il Looper è in Full. In Basic non si apre (vedi
[Basic e Full](settings.md#basic-e-full)).

Per aprire il Looper, premi insieme **LOOP** e **16 LEVELS**, in qualsiasi
ordine, da qualsiasi pagina. Puoi anche aprire il Menu, premere **B3**
(**GO**) e premere il pad 12. La prima volta il Looper è spento: premi **B3**
(**TURN ON**) o premi la manopola per accenderlo. **SHIFT** + **LOOP** tenuto
premuto per mezzo secondo accende o spegne il Looper (per spegnerlo chiede
prima, se un loop contiene audio, e cancella i loop).

![Il Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) mostra quattro anelli, uno per ogni loop: la sua forma
d'onda, una lancetta dove suona, il suo stato e la sua lunghezza. Rosso: in
registrazione. Ambra: overdub. Grigio: fermo. L'intestazione mostra
l'impostazione del quantize (una calamita con **BAR**, **BEAT** o **OFF**), il
loop scelto e i suoi strati.

- **K1** sceglie il loop, **K2** la sua lunghezza (Free, 1, 2, 4, 8, 16, 32,
  64 o 128 battute), **K3** il suo livello. Anche la manopola e **−** / **+**
  scelgono il loop.
- **SHIFT** + **K1** il feedback, **SHIFT** + **K2** il quantize (Bar, Beat,
  Off), **SHIFT** + **K3** cosa succede dopo una registrazione (Play,
  Overdub, Stop).

Per registrare un loop:

1. Premi **B3** (**MORE**) e gira **K1** (**SOURCE**) per scegliere cosa
   registra il loop: l'ingresso, una traccia, un altro loop, il mix, o un
   ingresso tutto suo (Rear, Rear L, Rear R, USB, USB L, USB R o Mic). I loop
   su ingressi diversi possono registrare insieme. Mic e Rear condividono un
   solo ingresso, quindi due loop non possono prenderne uno ciascuno. Un loop
   tiene il suo ingresso solo mentre aspetta, registra o fa overdub di una
   registrazione. Durante una registrazione da Mic, un loop su Rear non parte
   (**Mic in use**), e viceversa.
2. Premi **PLAY**, poi premi la manopola. Il loop comincia a registrare alla
   battuta successiva, o dove ricomincia il loop più lungo in riproduzione.
3. Premi di nuovo: il loop si chiude su battute intere, poi fa quello che dice
   **SHIFT** + **K3** (Play, Overdub o Stop).
4. Premi mentre suona per fare overdub. Premi di nuovo per fermare l'overdub.

Un loop registrato a un altro tempo mostra quel tempo in ambra. Premere prima
lo adatta al tempo attuale (premi di nuovo per annullare), poi fa overdub.

**ERASE** premuto da solo svuota il loop scelto (chiede prima). Nel modo mute,
i pad mettono in mute i loop, una colonna per loop; **SHIFT** mette in solo.

Anche i pad controllano i loop, una colonna per loop:

| Pad | Azione |
| --- | --- |
| 13–16 | Registra, overdub, suona |
| 9–12 | Suona o ferma alla battuta o al movimento successivo, come dice il quantize (**SHIFT**: subito) |
| 5–8 | Annulla, poi ripristina, l'ultimo overdub |
| 1–4 | Tieni premuto per svuotare il loop |

Tieni premuto **LOOP** in qualsiasi altra pagina: i pad sono questa griglia
finché non lasci andare.

**B3** (**MORE**) apre il foglio del loop. **B1** (**BACK**) lo chiude. **B2**
(**COMMIT**) mette il loop sul prossimo pad vuoto del kit scelto
(**TO B01**). Su una traccia audio mette il loop nella clip in uso, come sua
registrazione (**TO 13 · A1**): la clip prende la lunghezza del loop in
battute intere, e un annullamento la rimette com'era. Il progetto deve essere
stato salvato una volta (**SAVE FIRST**). **B3** suona o ferma il loop alla
battuta o al movimento successivo, come dice il quantize; premilo di nuovo per
annullare. Con **SHIFT** tenuto premuto: **CLEAR**, **+ NOTE** (solo kit:
conferma, aggiunge una nota alla battuta 1 lunga quanto il loop, e ferma il
loop) e **STOP** / **PLAY** subito.

![Il foglio del loop](../../images/screens/loopersheet.png)

![COMMIT su una traccia audio](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) mostra L1–L4 come strisce del mixer: **K1** livello, **K2**
panoramica, **K3** mandata, **SHIFT** + **K3** il bus. **SHIFT** + **KNOB FX**
apre la catena di effetti del loop scelto; **B1** (**LOOPER**) torna indietro.

I loop si salvano con il progetto, in una cartella accanto al file del
progetto. Per come è stato progettato il Looper, vedi le
[note di progettazione del Looper](../../LOOPER.md).

---

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mixer ed effetti](mixer-and-effects.md)
