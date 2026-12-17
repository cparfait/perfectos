# Beat-Train

Previous: [Progetti e file](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Impostazioni](settings.md)

Beat-Train è un gioco di ritmo sulla pagina web di Perfect'OS. Il brano suona
sul computer, le note della batteria scendono sullo schermo, e tu le colpisci
a tempo sui pad dell'MPC. Perfect'OS include un brano dimostrativo, e la
scheda **Brano → Kit** fa un brano di Beat-Train da qualsiasi brano.

## Giocare

1. Collega l'MPC al computer con USB-C con Perfect'OS acceso, e apri
   **perfectos.local**, scheda **Beat-Train**.
2. Colpisci qualche pad: la mappa dei pad si accende e la luce dice **Pad:
   collegati**.
3. Scegli un brano nell'elenco (con la sua copertina, se ne ha una), poi
   **Gioca**. La pagina chiede su quali pad suoni (vedi [I pad](#i-pad)):
   scegli, tre secondi di conto alla rovescia, poi via.
4. **STOP** sull'MPC (o **Pausa** sulla pagina) mette in pausa il gioco: la
   musica e le note si fermano. **STOP** o **PLAY** continua.
5. **Ferma** finisce il gioco. Alla fine, **Rigioca** fa ripartire lo stesso
   brano, **Altro brano** torna all'elenco.

Senza l'MPC si può giocare anche con la tastiera: Spazio per la cassa, D F J K
per i colori.

## I pad

Due disposizioni tra cui scegliere. La pagina lo chiede a ogni **Gioca**, e
l'impostazione **Disposizione dei pad** la ricorda per la volta dopo:

| Pad | **Cassa sul pad 1** (all'inizio) | **Come in Beat-Train** |
|---|---|---|
| 1 | Cassa | Rullante |
| 2 | Rullante | Charleston |
| 3 | Charleston | Tom |
| 4 | Piatto | Piatto |
| 5 | Tom | Cassa |
| 8 | Timpano | Timpano |

Lo schermo segue la disposizione che hai scelto: le sue colonne sono
nell'ordine dei pad, ogni bersaglio con il numero del suo pad sotto. Con
**Cassa sul pad 1** lo schermo ha quattro colonne, come i pad da 1 a 4: la
cassa (rossa), il rullante (gialla), il charleston (blu), poi il piatto e i
tom (verde, pad 4, 5 e 8). Con **Come in Beat-Train** la cassa è una barra
arancione che attraversa lo schermo. Gli altri pad non suonano nessuna nota.

Durante il gioco l'MPC suona anche i suoni dei suoi pad. Quando il brano
parte, l'MPC carica il kit del brano sulla traccia 1 e mette i suoi pad sul
banco che va con la tua disposizione: il **banco A** ha la cassa sul pad 1, il
**banco G** è disposto come Beat-Train. Prima viene salvato il progetto
aperto; uno mai salvato chiede prima. Quando il kit è già aperto, cambia solo
il banco. Oppure abbassa l'MPC per sentire solo il computer.

## Impostazioni

- **Difficoltà**: Facile (all'inizio), Medio, Difficile o Esperto, quando il
  brano le ha.
- **Principiante: solo cassa e rullante** (attivo all'inizio): scendono solo
  le note della cassa e del rullante.
- **Velocità di scorrimento**: più veloce distanzia di più le note.
- **Ritardo audio**: se i tuoi colpi cadono sempre un po' in anticipo o in
  ritardo, spostali qui, a passi di 5 ms.
- **Togli la batteria del brano**: la traccia della batteria (`drums.ogg`)
  tace e la batteria la suoni tu.
- **Suoni dei pad**: quando il brano ha una cartella `sounds`, il computer
  suona il suono giusto a ogni colpo (vedi [Brani](#brani)).

## Punteggio

Ogni colpo è giudicato **Perfetto** (entro 45 ms), **Ottimo** (90 ms) o
**Buono** (150 ms). Una nota che passa senza essere colpita è **Mancato** e
azzera la serie. Ogni 10 note di fila il moltiplicatore sale, fino a x4. Alla
fine la pagina mostra la precisione e il conteggio di ogni giudizio. Il
miglior punteggio di ogni brano resta nel browser e si vede nell'elenco.

Con una precisione dell'80 % o più alla fine di un brano, la pagina propone il
passo successivo: prima **Tutti i pad** (Principiante si spegne), poi
**Livello successivo**. Una pressione fa ripartire il brano a quel livello.

## Il brano dimostrativo

Perfect'OS include "Le Cercle" di Cris Tof, pronto da suonare:

- il suo brano di Beat-Train, con la sua copertina e i suoi suoni dei pad;
- i suoi quattro stems in `PerfectOS/Samples/Stems`;
- il suo kit, il banco **Le Cercle 91 BPM** in `PerfectOS/Samples/Banks`, da
  aprire con **LOAD KIT** (banco A cassa sul pad 1, banco B gli stems, banco C
  il kit come ordinato, banchi da D a F chop, banco G disposto come
  Beat-Train). La sua copertina si vede anche sull'MPC.

Vengono copiati sulla scheda una sola volta, al primo avvio: se li cancelli
restano cancellati. Il brano è opera di Cris Tof, tutti i diritti riservati,
condiviso con Perfect'OS con il permesso dell'autore.

## Fare un brano

La scheda **Brano → Kit** della pagina web (vedi
[Da un brano a un kit](projects-and-files.md#da-un-brano-a-un-kit-sulla-pagina-web))
fa un brano di Beat-Train per ogni kit: la partitura della batteria (4
livelli) presa dai colpi della traccia della batteria, i quattro stems come
suo audio e una cartella `sounds` con i suoni principali del kit.
**Suona in Beat-Train** apre il gioco su quel brano. Per un kit fatto prima,
**Crea per Beat-Train** nell'elenco dei kit lo crea.

## Brani

I brani vengono dalla cartella `BeatTrain/Songs` della scheda, una cartella per
brano, nel formato aperto di Clone Hero:

- `song.ini`: il titolo, l'artista e lo scarto;
- `notes.mid`: la partitura, di cui il gioco legge la parte **PART DRUMS**;
- i file audio (`.ogg`, `.opus`, `.mp3` o `.wav`), `drums` per la batteria;
- `album.jpg` o `album.png`: la copertina mostrata nell'elenco. Il pulsante
  **Copertina** di un brano ne imposta una dal computer: l'immagine viene
  ritagliata quadrata e salvata come `album.jpg`. **Brano → Kit** prende da
  solo la copertina conservata nel file del brano (MP3, FLAC, Ogg, WAV);
- `sounds/`: un suono per colore, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, come li tengono Beat-Train e Trackyard.

Gli stessi brani funzionano nel sistema BeatTrain del menu di avvio. Per
aggiungere brani, copia la loro cartella in `BeatTrain/Songs` (con l'accesso
alla scheda SD o la pagina web), poi **Aggiorna**.

**Elimina**, accanto a **Gioca**, toglie la cartella del brano dalla scheda
dopo la tua conferma. Non si può annullare.

Previous: [Progetti e file](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Impostazioni](settings.md)
