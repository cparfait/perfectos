# Pistes audio

Précédent : [Pistes d'instrument et MIDI](instrument-and-midi-tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Séquençage](sequencing.md)

**En bref :** une piste audio enregistre ce qui entre dans le MPC Sample : une
voix, une guitare, un synthé branché à l'arrière. Tu choisis un pattern,
tu armes la piste, tu lances la lecture, et une prise est enregistrée sur la
longueur du pattern. Ensuite, tu peux recadrer la prise, ajouter des fondus et
la caler sur le tempo.

Une piste audio enregistre ce qui entre dans le MPC Sample, comme une piste
audio sur le MPC 3. Chaque **prise** (take : un enregistrement d'un passage)
va dans le pattern où tu l'enregistres, et joue partout où ce pattern joue :
depuis les pages des pads, sur **Patterns** et dans le **Song**. Les pads ne
jouent rien sur une piste audio. (Pour « pattern » et « piste », voir le
[glossaire](../glossaire.md).)

## Créer une piste audio

1. Sélectionne une piste vide avec **PAD BANK** + pad. Stage affiche les
   [types de pistes](tracks.md). Un nouveau projet s'ouvre sur la piste 1
   avec les types de pistes.
2. Tourne l'encodeur jusqu'à **Audio**, la dernière carte, et appuie dessus.
   Stage s'ouvre sur **INPUT**.

![La carte Audio](../../images/screens/stageemptyaudio.png)

Le projet doit avoir été enregistré au moins une fois avant d'enregistrer de
l'audio : ses prises sont rangées à côté de lui, dans le dossier
`<projet> Audio`.

## Entrée

Appuie sur **SAMPLE RECORD** sur une piste audio, ou sur **B2** dans Stage,
pour ouvrir **INPUT**. Le cadre montre le pattern en cours, numéroté par
mesures. Les barres en dessous montrent le niveau de l'entrée, gauche
au-dessus de droite.

![INPUT](../../images/screens/stageaudioinput.png)

| Commande | Action |
| --- | --- |
| **K1** (**SOURCE**) | Ce que la piste enregistre : Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L ou USB R. |
| **K2** (**MONITOR**) | **Auto** : tu entends l'entrée pendant que la piste est armée ou enregistre. **On** : tu l'entends toujours, aussi pendant la lecture ou à l'arrêt, et quand une piste qui n'est pas audio est sélectionnée (la première piste audio réglée sur On). **Off** : tu ne l'entends jamais. |
| **K3** (**GAIN**) | Le gain de l'entrée, de −12 à +24 dB (le même gain que celui d'Input Config). |

Rear désigne les entrées à l'arrière de l'appareil, Mic le micro intégré, et
USB le son qui arrive par le câble USB.

Si la source est le micro intégré, le haut-parleur se tait pendant que tu
entends le micro, pour éviter le larsen. L'en-tête affiche alors
**SPEAKER OFF**. Branche un casque pour t'entendre.

> **Pour aller plus loin :** quand une piste MIDI ou une boucle du Looper
> utilise l'autre entrée (les entrées arrière pour Mic, le micro pour Rear),
> la source affiche **IN USE**, reste muette et n'enregistre pas.

## Enregistrer

1. Sélectionne le pattern dans lequel enregistrer. Un pattern vide est
   **Free** (longueur libre) : la prise fixe sa longueur (voir
   [Longueur libre](#longueur-libre)). Un pattern dont la longueur est réglée
   sur **Patterns** (**K1**), ou qui a déjà une prise, enregistre un passage
   de cette longueur. **INPUT** dit lequel : **RECORDS A1 BAR BY BAR** ou
   **RECORDS A1 ONCE**.
2. Appuie sur **SEQ RECORD**. La pastille du pattern devient rouge : la piste
   est armée (prête à enregistrer). Elle affiche **FREE** pour un pattern
   vide, et **REPLACES** quand le pattern a déjà une prise. Sur les autres
   pages, l'en-tête affiche en rouge **FREE**, **1 PASS** ou **REPLACES
   TAKE**.
3. Appuie sur **PLAY**. Après le décompte (s'il est activé), la prise démarre
   au début du pattern. Pour un seul passage : à la fin du passage,
   l'enregistrement s'arrête, **SEQ RECORD** s'éteint et le pattern continue
   avec sa nouvelle prise.

![Armée](../../images/screens/stageaudioarmed.png)

![Enregistrement](../../images/screens/stageaudiorec.png)

- Appuie sur **SEQ RECORD** pendant que le pattern joue : la prise commence au
  prochain retour du pattern à son début.
- Dans Song, **SEQ RECORD** enregistre dans un nouveau clip au niveau du
  curseur. Voir [Song](song.md).
- Appuie sur **STOP** pour terminer une prise plus tôt. Ce qui a été enregistré
  est conservé.
- Enregistrer dans un pattern qui a déjà une prise la remplace. Appuie sur
  **SHIFT** + **−** (Undo, annuler) pour retrouver l'ancienne prise.

### Longueur libre

Un pattern audio vide s'allonge pendant que tu enregistres, comme un pattern
de notes (voir [Longueur libre](sequencing.md#longueur-libre)).

1. Sélectionne un pattern vide et appuie sur **SEQ RECORD**, puis sur
   **PLAY**. La prise démarre au début du pattern, et le pattern s'allonge
   d'une mesure à la fois. Le cadre montre les mesures déjà enregistrées et
   **BAR 3**.
2. Appuie de nouveau sur **SEQ RECORD**, ou sur **STOP**. Le pattern se
   termine à la fin de la mesure en cours, et la prise avec lui. Un message
   donne la longueur : **A1 · 3 BARS**.

![Une prise Free](../../images/screens/stageaudiofree.png)

- Si tu appuies pendant la première croche d'une mesure, le pattern se
  termine sur la barre de mesure que tu viens de passer. La prise joue
  jusqu'à cette barre ; ce qui a été enregistré après reste dans le fichier,
  et **END** sur **CLIP** le fait revenir.
- Quand d'autres pistes jouent des patterns qui contiennent des notes, le
  pattern prend la longueur du plus long d'entre eux, et enregistre un
  passage de cette longueur.
- Une prise où rien n'a été enregistré laisse le pattern en Free. Une seule
  annulation retire la prise et remet le pattern en Free.

### Enregistrer une boucle du Looper

**COMMIT** sur la feuille du Looper met la boucle dans le pattern en main de
la piste audio sélectionnée, comme prise ; la feuille le nomme :
**TO 13 · A1**. Le pattern prend la longueur de la boucle en mesures
entières, et la boucle continue de jouer. Une boucle ne peut pas être
transférée (commit) pendant qu'elle enregistre ou fait un overdub. **SHIFT**
+ **−** (Undo) remet le pattern comme il était. Voir [Looper](looper.md).

## Modifier la prise

**B1** (**CLIP**) modifie la prise du pattern en cours. La prise joue toujours
depuis le début de son pattern ; **START** et **END** choisissent quelle partie
de l'enregistrement elle joue. Tourne l'encodeur pour des pas fins.

![CLIP](../../images/screens/stageaudioclip.png)

| Page | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (−60 à +12 dB) |
| **FADES** (**B1** une deuxième fois) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** une troisième fois) | **WARP** : Off, Stretch ou Repitch | **BPM** | **SEMI** (**SHIFT** : **FINE**) |

**FADE IN** et **FADE OUT** sont les fondus d'entrée et de sortie ;
**REVERSE** joue la prise à l'envers.

**B3** ouvre **FX**, comme sur les autres pistes : **−** / **+** passent
d'un effet à l'autre, un appui sur l'encodeur en modifie un, **MUTE** le
coupe ou le remet et **ERASE** le retire (voir
[Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)). Le niveau, le panoramique et
les envois de la piste sont sur le [mixer](mixer-and-effects.md).

## Patterns et Song

Une prise appartient à son pattern. Copie le pattern, ou toute la piste, et la
prise suit. Dans Song, place le pattern sur la ligne de la piste comme
n'importe quel autre pattern : chaque clip montre la forme d'onde de la prise,
et la joue à chaque départ du pattern.

![Prises dans Song](../../images/screens/songaudio.png)

## Warp

Une prise joue à la vitesse où elle a été enregistrée. Pour qu'elle suive le
tempo, active **WARP** (**B1** trois fois, puis **K1**), comme le Warp du MPC :

- **Stretch** la joue plus vite ou plus lentement en gardant sa hauteur.
  **SEMI** et **FINE** changent sa hauteur sans changer sa durée.
- **Repitch** la joue plus vite ou plus lentement, et sa hauteur change avec
  (comme un disque qu'on accélère).

**BPM** est le tempo auquel la prise a été enregistrée. Perfect'OS le règle à
l'enregistrement ; change-le si la prise a été jouée sur un autre tempo.

![WARP](../../images/screens/stageaudiowarp.png)

## Fichiers

Chaque prise est un fichier WAV 24 bits, à la fréquence d'échantillonnage où
tourne Perfect'OS. Les fichiers s'appellent `Take 001.wav`, `Take 002.wav`,
etc., dans `<projet> Audio` à côté du projet. Un fichier `.peaks` à côté de
chaque prise contient son aperçu pour l'écran. **Save As** copie le dossier
avec le projet.

À l'ouverture d'un projet, les fichiers de prises qu'aucun pattern ne joue
plus (prises annulées ou remplacées) sont supprimés.

> **Pour aller plus loin :** quand tu [exportes vers le MPC 3](song.md),
> chaque piste audio devient une piste Audio MPC 3, et la prise de chaque
> pattern une région audio dans sa séquence.
>
> Quand tu ouvres un projet MPC 3, chacune de ses pistes Audio devient une
> piste audio : la région au début de chaque séquence devient la prise de ce
> pattern, avec son niveau, ses fondus, son warp et son réglage de hauteur (tune). Un pattern
> joue une seule prise depuis son début : les autres régions sont laissées de
> côté (la note affichée après l'ouverture le signale). Tant que tu n'as pas
> enregistré le projet, ses prises attendent dans un dossier caché à côté des
> projets ; le premier enregistrement les copie dans le dossier Audio du
> projet.

---

Précédent : [Pistes d'instrument et MIDI](instrument-and-midi-tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Séquençage](sequencing.md)
