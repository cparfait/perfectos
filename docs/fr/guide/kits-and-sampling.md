# Kits et sampling

Précédent : [Pistes](tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Plug-ins](plug-ins.md)

**En bref :** une piste de kit joue des sons posés sur les pads. Ce chapitre
explique comment charger un sample sur un pad, le régler (début, fin, hauteur,
volume, filtre), le découper en tranches avec **CHOP**, enregistrer tes propres
sons et séparer un morceau en stems. Si un mot te bloque, le
[glossaire](../glossaire.md) l'explique en deux phrases.

Un kit a 128 pads répartis en 8 banques (A à H). Un **pad** est un des carrés
en caoutchouc que tu frappes ; une **banque** est une page de 16 pads. Un
**kit** est l'ensemble des sons posés sur ces pads, comme une batterie. Chaque
pad joue une région d'un **sample** (un enregistrement audio), ou un instrument
échantillonné. Un projet garde autant de samples que la mémoire en contient.
Quand la mémoire est pleine, un sample de plus de 2 secondes est lu depuis la
carte à la place. Un sample plus court n'est pas chargé : son pad reste muet et
**Memory full** s'affiche à l'écran.

Pour vider un pad, ou pour refermer le trou qu'un pad vide laisse, voir
[Effacer et copier](basics.md).

## Stage sur un kit

Appuie sur **SAMPLE** pour ouvrir Stage, la page de réglage du son. Sur un kit,
Stage montre les pages du dernier pad que tu as frappé. Frappe un pad pour le
régler, ou maintiens **SAMPLE** et appuie sur un pad pour le sélectionner sans
le jouer.

| Touche | Pages |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-sur-un-kit) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Toutes les pistes utilisent ces touches de la même façon : **B1** pour la
source du son, **B2** pour la façon dont il joue, **B3** pour l'endroit où il
part. Appuie de nouveau sur la touche allumée pour passer à sa page suivante.
Chaque piste se souvient de sa dernière page. Appuie sur **SAMPLE** dans Stage
pour revenir à **TRIM**. Appuie sur **−** / **+** pour changer de banque.

En mode Basic, un pad de kit a les sept pages de l'application d'origine et
ses effets : **TRIM**, **TUNE** et **AMP ENV** sur **B1**, **PLAY** sur
**B2**, et **MIX**, **FX**, **FILTER** et **FILT ENV** sur **B3**. Les
**MIDI FX** du kit sont sur **B2**, après **PLAY**. Les autres pages, et le
filtre du kit sur **FILTER**, sont en mode Full (voir
[Basic et Full](settings.md#basic-et-full)).

### TRIM

Le **trim** consiste à régler le début et la fin du sample, pour enlever un
silence ou ne garder qu'un coup.

![TRIM](../../images/screens/trim.png)

- **K1** : le début. **K2** : la fin. **K3** : le point de boucle (l'endroit
  où la lecture repart quand le pad boucle).
- Après avoir tourné **K1**–**K3**, tourne l'encodeur (la grande molette) pour
  déplacer ce point par petits pas. Avec le zoom au maximum, un pas vaut une
  frame (un seul échantillon audio). Tourne vite pour aller plus loin.
- **SHIFT** + **K1**–**K3** : zoomer sur ce point.
- **SHIFT** + **B1** : Loop Lock. **SHIFT** + **B2** : Normalize (monte le
  volume du sample jusqu'au maximum sans saturer ; la forme d'onde grandit
  avec lui).
  **SHIFT** + **B3** : Stems (voir [Stems](#stems)).

La forme d'onde d'un sample stéréo montre les deux côtés, le gauche au-dessus
du droit, sur toutes les pages de Stage et sur Chop.

### LAYERS

**LAYERS** : jusqu'à huit samples sur un même pad. Une **layer** (couche) est
un sample de plus empilé sur le pad, joué selon la force de frappe ou à tour de
rôle. Un pad qui porte un instrument échantillonné n'a pas de page **LAYERS**
(voir [Instruments échantillonnés](#instruments-échantillonnés)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1** : la layer. La page en montre quatre à la fois et défile. **K2** /
  **K3** : la **vélocité** (la force de frappe, de
  1 à 127) la plus basse et la plus haute qui la jouent.
- **SHIFT** + **K1** : la façon dont un coup choisit les layers : **Velocity**
  (toutes les layers dont la plage contient la vélocité jouent), **Cycle** (la
  layer suivante à chaque coup), **Random** (au hasard), **Cycle hold** ou
  **Random hold**, puis **CC 1** à **CC 127**. Les choix « hold » choisissent
  comme Cycle et Random, mais tant que **NOTE REPEAT** répète le pad, chaque
  répétition joue la layer choisie par la première, jusqu'à ce que tu lâches.
- Avec un **CC**, c'est un contrôleur MIDI qui choisit la layer, par exemple
  une pédale de charley sur le CC 4 (le premier choix **CC** après les choix
  « hold » est CC 1 ; tourne jusqu'à **CC 4**). **K2** / **K3** (**CC LOW** /
  **CC HIGH**) règlent les valeurs du contrôleur qui jouent la layer, de 0 à
  127. Quand tu choisis un **CC** pour la première fois et que toutes les
  layers jouent encore sur toute la plage, la plage est partagée entre les
  layers dans l'ordre : avec quatre layers, 0-31, 32-63, 64-95 et 96-127
  (charley fermé, quart ouvert, mi-ouvert et ouvert). Tant que le contrôleur
  n'a pas bougé, c'est la première layer qui joue. Avec **SEQ RECORD** allumé,
  le contrôleur est enregistré comme une ligne **CC** sur Motion et rejoue
  avec le clip.
- **SHIFT** + **K2** / **K3** : la hauteur et le niveau de la layer.
- **SHIFT** + **B1** (**LOAD**) : charger un sample sur la layer. **SHIFT** +
  **B2** (**CLEAR**) : retirer la layer.

### MIX

**MIX** : **K1** le niveau du pad (**LEVEL**), **K2** le niveau du kit
(**KIT LEVEL**), **K3** le panoramique (la place du son entre gauche et
droite).

### AMP ENV

L'**enveloppe** d'amplitude décrit comment le volume du son évolue dans le
temps : l'attaque (la montée au début) et le decay (la retombée).

**AMP ENV** : **K1** l'attaque, **K2** le decay (le release en mode Note On),
**K3** la sensibilité à la vélocité. À 100 %, un coup à la vélocité 64 joue
6 dB plus bas qu'un coup à pleine force, et les coups plus doux encore plus
bas. **SHIFT** + **K2** règle si le decay part du début ou de la fin. S'il part
du début, un one shot s'éteint jusqu'au silence pendant son decay ; le sustain
sert au mode Note On. **SHIFT** + **K1** règle le sustain, **SHIFT** + **K3**
le release (le decay en mode Note On).

### SENDS

Un **send** (envoi) dirige une partie du son vers un bus d'effets (par exemple
une réverbération partagée).

**SENDS** : les envois propres au dernier pad. **K1** règle l'envoi du pad vers
le bus affiché, **K2** choisit le bus A–D, **K3** le retour du bus. Les envois
de la piste de kit elle-même sont sur le [mixer](mixer-and-effects.md). L'envoi
d'un pad est pris après ses Pad FX, son niveau et son panoramique, et suit le
niveau, le panoramique et le mute du kit. Les pads s'allument d'autant plus
fort que leur envoi vers le bus affiché est fort ; les pads qui n'envoient rien
restent éteints. Avec Seq Record allumé, tourner l'envoi d'un pad écrit une
ligne d'automation de ce pad. Voir [Envois de pad](mixer-and-effects.md) pour
un exemple.

![SENDS sur un kit](../../images/screens/stagekitsends.png)

### FX

**FX** : les effets propres au dernier pad (quatre emplacements), joués avant
la chaîne de la piste. **K1**–**K3** règlent l'effet affiché ; maintiens
**SHIFT** pour sa deuxième rangée. **−** / **+** passent à l'effet d'avant ou
d'après, et au **+**. Un appui sur l'encodeur sur un effet l'ouvre sur la page
de chaîne du pad (toutes ses rangées, et l'écran propre d'un plug-in) ;
**SAMPLE** ramène à Stage. Un appui sur le **+** ouvre le sélecteur
d'effets : une fois l'effet ajouté, ou avec **B1** (**BACK**), tu reviens sur
Stage. Tape sur **MUTE** pour couper ou remettre l'effet et sur **ERASE** pour
le retirer ; **SHIFT** + **ERASE** le copie. Ce sont les touches FX du mixer
(voir [FX](mixer-and-effects.md#fx)). La page de chaîne du pad, dans
[Chaînes d'effets](mixer-and-effects.md#chaînes-deffets), montre la même
chaîne.

![FX sur un kit : la chaîne propre au pad](../../images/screens/stagekitfx.png)

### TUNE

**TUNE** : **K1** les demi-tons, **K2** l'accord fin en cents (−90 à +90),
**K3** Warp (Off, 50–200 %, ou Seq pour caler le sample sur le tempo).
**SHIFT** + **K3** règle le nombre de temps contenus dans le sample.

L'accordeur (tuner) sous la forme d'onde montre la note que joue un coup sur
le pad, et de combien de cents elle est à côté de cette note (en orange quand
elle est fausse, en vert à moins de 3 cents). Appuie sur **SHIFT** + **B1**
(**TUNE**) pour régler **K2** de façon que cette note soit juste ; l'annulation
(**SHIFT** + **−**) revient en arrière. Un sample sans note unique (une
batterie, une phrase, un accord) affiche **No note**, et **TUNE** ne fait rien.
Sur une piste keygroup qui ne joue qu'un sample, **TUNE** montre aussi
l'accordeur, et **SHIFT** + **B1** (**TUNE**) l'accorde comme un pad de kit.

Sur un pad réglé pour ne jouer qu'une partie de son sample, l'accordeur lit
seulement cette partie, et la relit quand tu déplaces **START** ou **END**.
Deux pads qui jouent des parties différentes d'un même sample peuvent donc
montrer des notes différentes. 16 Levels, les accords et les pistes keygroup
jouent alors à partir de cette note. Un pad réglé ainsi dans une version
précédente y garde son ancienne hauteur jusqu'à ce que tu déplaces **START**
ou **END**, ou que tu appuies sur **TUNE**.

![TUNE : l'accordeur lit A, 18 cents trop bas](../../images/screens/tunenote.png)

### PLAY

**PLAY** : **K1** Mono ou Poly, **K2** le mute group, **K3** le décalage de
départ. **SHIFT** + **K2** : Pad Link. **SHIFT** + **K3** : le fondu de boucle
(crossfade).

En **Mono**, un pad qui rejoue coupe son coup précédent ; en **Poly**, les
coups se superposent. Un **mute group** (groupe de coupure) rassemble des pads
qui se coupent entre eux, comme le charley fermé qui coupe le charley ouvert.
Les nouveaux pads sont en Mono : un nouveau coup arrête le dernier coup du pad,
aussi en 16 Levels. Mets Poly pour jouer des accords. Un instrument chargé sur
un pad vide est en Poly. Sous la forme d'onde, trois panneaux montrent les
réglages : **VOICES** une tête pour Mono, quatre pour Poly ; **MUTE GROUP**
les pads de la banque, ceux du groupe allumés et ce pad en blanc ; **OFFSET**
une règle d'une double croche avec le décalage de départ marqué.

### COLOUR

**COLOUR** : les pads de la banque, chacun dans sa couleur ; le dernier pad
frappé a un anneau. **K1** ou l'encodeur change la couleur de ce pad :
**Track** (la couleur de la piste), une des 16 couleurs, ou **Kit** (la couleur
avec laquelle le pad est arrivé d'un kit MPC ; reviens tout au bout de la liste
pour la retrouver). Frappe un autre pad pour le colorer. Les pads s'allument
dans leurs couleurs sur toutes les pages du kit.

![COLOUR](../../images/screens/stagekitcolour.png)

### FOLLOW

**FOLLOW** : le kit suit le tempo du projet. **K1** allumé ou éteint, **K2** le
mode (Beats, Tones ou Tape), **K3** la façon dont la hauteur suit. La lumière
de **B2** est allumée tant que le kit suit.

![FOLLOW](../../images/screens/stagekitfollow.png)

### CLOUD

**CLOUD** : le pad sélectionné joue comme un nuage de grains (de tout petits
morceaux du sample rejoués en grand nombre). Chaque pad a ses propres réglages
Cloud. **K1** la position, **K2** la taille des grains, **K3** la densité.
**SHIFT** + **K1** le balayage (scan), **SHIFT** + **K2** l'étalement (spread),
**SHIFT** + **K3** Cloud allumé ou éteint. La lumière de **B2** est allumée
tant que le pad joue en nuage.

![CLOUD](../../images/screens/stagekitcloud.png)

### MIDI FX

**MIDI FX** : jusqu'à quatre effets qui changent les coups du kit pendant
qu'ils jouent, ou qui en ajoutent. Ils valent pour tout le kit, pas pour le
dernier pad (voir
[MIDI FX sur un kit](instrument-and-midi-tracks.md#midi-fx-sur-un-kit)).

### FILTER et FILT ENV

Un **filtre** enlève une partie des fréquences. Un passe-bas (LPF) garde les
graves, un passe-haut (HPF) garde les aigus, un passe-bande (BPF) garde le
milieu ; la fréquence de coupure (cutoff) dit où il coupe.

**FILTER** : le filtre du pad. **K1** la fréquence de coupure, **K2** la
résonance, **K3** le type (Off, Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4).
Maintiens **SHIFT** pour le filtre du kit, un seul filtre après tous les pads
du kit : **SHIFT** + **K1** la fréquence de coupure, **SHIFT** + **K2** la
résonance, **SHIFT** + **K3** le type (LPF2, BPF2, HPF2). L'en-tête affiche
**KIT** tant que tu maintiens **SHIFT**. La bande sous la forme d'onde dessine
les deux filtres : celui que règlent les boutons en trait plein, l'autre en
pointillé. Le filtre du kit est en mode Full.

![FILTER : le filtre du pad, le filtre du kit en pointillé](../../images/screens/stagekitfilter.png)

**FILT ENV** : l'enveloppe du filtre. **K1** l'attaque, **K2** le decay (le
release en mode Note On), **K3** la profondeur. **SHIFT** + **K1** le
sustain, **SHIFT** + **K2** le decay compté depuis le début ou depuis la fin,
**SHIFT** + **K3** le release (le decay en mode Note On).

## La page Pads

Maintiens **SAMPLE** sur un kit pour voir **Pads** : la banque affichée, chaque
pad avec sa propre forme d'onde. Tant que tu maintiens, appuie sur un pad pour
le sélectionner sans le jouer, et tourne **K1** pour la hauteur, **K2** pour le
niveau, **K3** pour le panoramique du dernier pad. Maintiens **SHIFT** pour
voir la tonalité du projet dans l'en-tête. **B1**–**B3** ouvrent les
pages de Stage. Sur **Step Edit** et **Roll**, l'éditeur reste affiché et
l'en-tête nomme le pad maintenu.

![Pads](../../images/screens/pads.png)

## Charger des samples

Appuie sur **SAMPLE SELECT** sur un kit pour ouvrir le navigateur de samples.
Appuie de nouveau pour le fermer. L'en-tête montre le pad sur lequel un fichier
se charge (→ A09) : le dernier pad que tu as frappé.

La première fois, le navigateur s'ouvre en haut de la carte. Ensuite, il
s'ouvre là où tu l'as laissé. Les kits, les keygroups, les pistes audio et les
autres gardent chacun leur propre dossier.

![Le navigateur de samples](../../images/screens/samples.png)

| Commande | Action |
| --- | --- |
| Encodeur, **−** / **+** | Parcourir la liste. |
| **K1** (**JUMP**) | Sauter dans la liste. |
| **K2** (**END**) | Sur un sample : ouvrir la vue de trim (voir plus bas). |
| Appui sur l'encodeur | Ouvrir un dossier, ou charger le fichier sur le dernier pad frappé. Le pad garde ses réglages. |
| **B1** | Remonter d'un dossier. Tout en haut, **CANCEL** ferme le navigateur. |
| **B2** | **PREVIEW** : écouter chaque fichier quand tu arrives dessus, comme **B2** sur Chop. Perfect'OS garde ce réglage au redémarrage. |
| **B3** | Passer de la carte (**CARD**) aux samples d'usine du MPC (**INTERNAL**) et inversement. La touche affiche le nom de l'autre lecteur. Chaque lecteur garde son dossier et sa ligne. Le lecteur interne est en lecture seule. |
| Fader | Le niveau d'écoute. Il change aussi le fichier en cours de lecture. Perfect'OS garde ce niveau au redémarrage. |
| **SHIFT** + **B3** | **STAR** : mettre une étoile au fichier sous le curseur, ou la retirer. La lumière de la touche montre s'il a une étoile. |
| **SHIFT** + pad 1 à 15 | Charger le fichier sur le prochain pad vide. Tant que **SHIFT** est maintenu, ce pad pulse (**SHIFT** + Pad 16 ouvre toujours Project). |
| **ERASE** | Supprimer de la carte le fichier ou le dossier sous le curseur. Perfect'OS demande d'abord : **B3 DELETE**, **B1 CANCEL**. Dans **STARRED** ou **RECENT** : retirer le fichier de cette liste. Le fichier reste sur la carte. |

### Trimer un sample avant de le charger

La vue de trim règle le début et la fin du sample sous le curseur avant qu'il
arrive sur un pad. Tourne **K2** (**END**) sur un sample pour l'ouvrir
par-dessus la liste. Là, **K1** est **START** et **K2** **END**, comme sur
Trim, et **K3** saute à un autre fichier. Elle montre le sample entier et, en dessous, une vue
rapprochée autour du point que tu as tourné en dernier. Le fichier sur la carte
n'est pas modifié : c'est le pad qui reçoit le début et la fin.

![Trim dans le navigateur](../../images/screens/samples-trim.png)

1. Va sur un sample et tourne **K2** (**END**). Ensuite, **K1** (**START**)
   déplace le début.
2. Tourne l'encodeur pour déplacer ce point par pas plus fins.
3. Appuie sur l'encodeur pour charger le sample sur le dernier pad frappé,
   avec son début et sa fin réglés. **SHIFT** + pad le charge sur le prochain
   pad vide.

Avec **PREVIEW** allumé, la partie gardée joue une fois chaque fois que tu
arrêtes de bouger **START**. Chaque fois que tu arrêtes de bouger **END**, sa
dernière seconde joue.

Tant que la vue de trim est ouverte, un pad joue la partie gardée, pas son
propre son, et devient le pad sur lequel l'appui sur l'encodeur charge.
Ouverte depuis **LOAD** de Layers, le sample va sur la layer en main de ce
pad. Avec **SEQ RECORD**, 16 Levels, Note Repeat ou l'arpégiateur actifs, les
pads jouent comme d'habitude.

| Commande | Action |
| --- | --- |
| **K1** / **K2** | Début et fin. Dans la liste, **K2** ouvre la vue de trim. |
| **SHIFT** + **K1** / **K2** | Zoomer sur le début ou la fin, comme sur Trim. L'un ou l'autre ouvre la vue de trim. |
| **K3** (**JUMP**) | Aller à un autre fichier. La vue de trim se ferme. |
| Encodeur | Déplacer le dernier point tourné, par pas plus fins. |
| Appui sur l'encodeur | Charger le sample trimé sur le dernier pad frappé. |
| Pad | Jouer la partie gardée. Le pad devient celui sur lequel l'appui sur l'encodeur charge. |
| **SHIFT** + pad 1 à 15 | Charger le sample trimé sur le prochain pad vide. |
| **−** / **+** | Aller à un autre fichier. La vue de trim se ferme. |
| **B1** | Fermer la vue de trim sans charger. |
| **ERASE** | Remettre le début et la fin sur le sample entier. **ERASE** + **K1** ou **K2** : seulement celui-là. |

### Ordre, favoris et fichiers récents

Dans un dossier, les kits MPC viennent en premier, puis les instruments, puis
les dossiers, puis les samples.

Les deux premières lignes de `PerfectOS/Samples`, et du dossier racine de la
carte, sont **STARRED** et **RECENT**. Chacune indique combien de fichiers elle
contient. Un appui (Push) l'ouvre comme un dossier ; **B1** revient en arrière.

- **STARRED** : les fichiers marqués d'une étoile, par nom. Un fichier étoilé
  montre une étoile dans tous les dossiers.
- **RECENT** : les 16 derniers fichiers chargés depuis le navigateur, du plus
  récent au plus ancien.

Chaque ligne indique le dossier où se trouve son fichier. Un fichier supprimé
ou déplacé sur la carte n'apparaît plus. Perfect'OS garde ces deux listes dans
`PerfectOS/Starred.txt` et `PerfectOS/Recent.txt`. Un appui sur un fichier
MIDI (une icône de note, **MIDI**) pose ses notes sur le clip de la piste,
à la place des notes déjà présentes.

### Supprimer un fichier

**ERASE** supprime définitivement ; l'annulation (undo) ne ramène pas un
fichier.

- Un dossier part avec tout son contenu.
- Un fichier de piste MPC 3 (`.xty`) ou un programme part avec son propre
  dossier de données, donc un keygroup auto-échantillonné part en entier. Pour
  en supprimer un, appuie sur **ERASE** sur son dossier dans
  `PerfectOS/Samples/Keygroups`, ou sur son `.xty` à l'intérieur.
- Un fichier utilisé par le projet ouvert n'est pas supprimé (**IN USE**). Retire-le d'abord de son pad ou de sa piste, ou ouvre un autre
  projet.
- Seuls les fichiers de la carte peuvent être supprimés, et ni les dossiers à
  la racine de la carte, ni ce qui se trouve dans le dossier `PerfectOS` en
  dehors de `PerfectOS/Samples`. Les plug-ins se suppriment dans le sélecteur
  de plug-ins, les projets sur la page Project.

### Formats et emplacement des fichiers

Range tes samples dans `PerfectOS/Samples` sur la carte, ou n'importe où
ailleurs sur la carte. Perfect'OS lit les fichiers WAV (16, 24 ou 32 bits),
MP3, FLAC, Ogg Vorbis et AIFF, à n'importe quelle fréquence d'échantillonnage.
Un sample peut durer jusqu'à 6 heures. Un sample de plus de 10 secondes est lu
depuis la carte, pas depuis la mémoire : un WAV directement depuis son fichier,
un MP3, FLAC, Ogg ou AIFF depuis un WAV que Perfect'OS en fabrique dans
`PerfectOS/Cache` sur la carte. Fabriquer ce WAV prend un moment la première
fois que le sample se charge ; les chargements suivants le réutilisent. Ton
fichier d'origine n'est pas modifié. Sans carte, ou sans place sur la carte, un
long MP3, FLAC, Ogg ou AIFF est lu entièrement en mémoire. Les lignes MP3,
FLAC, Ogg et AIFF affichent leur format à droite. Une ligne avec une pastille
de pad est un sample que ce kit joue déjà. Perfect'OS écrit aussi les
enregistrements et les éditions dans `PerfectOS/Samples`. Perfect'OS ne crée
aucun dossier à la racine de la carte : tout ce qu'il écrit est dans
`PerfectOS`.

> **Pour aller plus loin :** les anciennes versions rangeaient les samples dans
> un dossier `Samples` à la racine de la carte. Ils se chargent toujours. Pour
> mettre de l'ordre sur la carte, déplace son contenu dans `PerfectOS/Samples` :
> les projets retrouvent alors leurs samples au nouvel endroit.

### Transférer des fichiers depuis un ordinateur

Pour transférer des samples sans retirer la carte, branche le MPC à un
ordinateur en USB-C et ouvre **http://perfectos.local** pendant que Perfect'OS
tourne. Sur **Fichiers** (Files), ouvre un dossier, puis dépose des fichiers
sur la liste ou clique sur **Envoyer** (Upload). Clique sur un sample pour
l'écouter dans le navigateur web, sur la flèche pour le télécharger, sur la
corbeille pour le supprimer. **Dossier** (Folder) crée un nouveau dossier.
**Dossier de kit** envoie un kit entier, sous-dossiers compris, et un `.zip`
de kit ou une extension `.xpn` peuvent être décompressés sur place (voir
[Envoyer un kit MPC depuis la page web](projects-and-files.md#envoyer-un-kit-mpc-depuis-la-page-web)).

## Instruments échantillonnés

Un instrument échantillonné est un ensemble de samples répartis sur les notes
d'un clavier (un piano enregistré note par note, par exemple). Pour jouer un
instrument sur toute l'étendue du clavier, crée une
[piste keygroup](instrument-and-midi-tracks.md) pour lui : un **keygroup** est
une piste qui joue un instrument échantillonné en hauteur, note par note. Sur
un kit, le navigateur charge un instrument sur un seul pad. Chaque ligne a une
icône de clavier et son type à droite.

| Type | Fichiers |
| --- | --- |
| SFZ | `.sfz`, affiché **SFZ**. Les régions choisies par un contrôleur (`locc`, `hicc`, par exemple un charley sur le CC 4) le suivent pendant que tu joues. |
| Programme keygroup MPC | `.xpm` (**XPM**), ou `.xty` de MPC 3 (**XTY**) |
| Programme de batterie MPC | `.xpm`, `.xty` ou le `.xtd` d'un kit de batterie MPC 3 (**XTD**), avec une icône de pads : un appui ouvre **LOAD KIT** (voir [Charger des banques d'un kit MPC](#charger-des-banques-dun-kit-mpc)) |
| Expansion MPC | `.xpn` avec une flèche vers le bas : s'installe dans `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), avec ses samples dans le même dossier |
| SoundFont | `.sf2` (**SF2**) : s'ouvre comme un dossier de presets |
| DecentSampler | `.dspreset` (**DS**) : s'ouvre avec ses commandes, telles que son propre écran les définit |

![Instruments dans le navigateur](../../images/screens/samplesinstruments.png)

Un instrument est lu depuis la carte en continu (streaming). Un instrument fait
de fichiers WAV s'ouvre tout de suite : ses fichiers sont lus tels quels. Les
samples FLAC, Ogg, AIFF et SoundFont sont décodés dans `PerfectOS/Cache` sur la
carte la première fois, ce qui peut prendre un moment pour une grosse
bibliothèque. Ensuite, l'instrument s'ouvre tout de suite.

Sur un pad d'instrument, la page **TRIM** de Stage affiche **ZONES** : les
zones de notes et de vélocité de l'instrument, au-dessus d'un clavier. La note
que tu joues sélectionne la zone. **K1** sélectionne une zone, **K2** l'accorde
et **K3** règle son niveau, pour ce pad seulement. Si l'instrument demande
quelque chose que Perfect'OS ne joue pas, c'est indiqué sur cette page.

Un instrument porte ses couches de vélocité dans ses zones, donc un pad
d'instrument n'a pas de page **LAYERS** : **B1** passe par **ZONES**, **TUNE**
et **AMP ENV**. Charger un instrument sur un pad retire les layers du pad.

![ZONES sur un instrument](../../images/screens/triminstrument.png)

Pour jouer un instrument en hauteur sur un kit, utilise **16 LEVELS** avec le
type Scale ou Tune (voir [16 Levels](#16-levels)). Tant que 16 Levels est
allumé, un clavier MIDI joue l'instrument avec le **TUNE** du pad : le Do 4
(C4, note 60) le joue comme le pad le joue. En Zones, le clavier le joue à sa
vraie hauteur, comme les pads.

> **Pour aller plus loin :** un projet enregistré avant l'arrivée des pistes
> keygroup ouvre le pad d'instrument de chaque kit comme une piste keygroup à
> part, avec ses notes. Un pad issu d'un programme de batterie MPC reste sur
> son kit.

## Expansions et pochettes

Le navigateur affiche la pochette (cover) des expansions MPC, et des autres
bibliothèques de sons qui ont une image. Une **expansion** est un pack de sons
pour MPC, avec des kits et des keygroups.

Dans `PerfectOS/Samples/Expansions`, il montre une expansion à la fois : sa
pochette, son nom, son créateur (maker), et combien de kits (icône de pads) et
de keygroups (icône de clavier) elle contient. Les points montrent où tu es
dans le dossier. Tourne la molette **Data** pour passer de l'une à l'autre, et
appuie sur **Push** pour en ouvrir une. Une expansion sans image affiche ses
initiales. Un `.xpn` qui n'est pas encore installé affiche sa pochette avec une
flèche vers le bas : **Push** l'installe.

N'importe quel autre dossier prend la même vue quand au moins la moitié de ses
lignes sont des expansions (des dossiers avec un `Expansion.xml`, ou des
fichiers `.xpn`). Les packs rangés dans un dossier à toi, par exemple `Packs`,
montrent donc aussi leur pochette. Un dossier de samples avec une seule
expansion au milieu reste une liste.

![Le dossier Expansions](../../images/screens/samplesexpansions.png)

Sur une piste keygroup, les expansions qui ont des keygroups viennent en
premier, et dans un dossier les programmes keygroup passent avant les kits.
Sur toutes les autres pistes, les kits viennent en premier. Settings >
**SCREEN** > **Expansions** règle l'ordre des expansions : **Track type**
(comme ci-dessus), **Name** (le nom) ou **Maker** (le créateur indiqué dans
l'`Expansion.xml` de l'expansion, puis le nom). Track type et Maker ont besoin
de lire chaque expansion une fois : la première fois qu'un dossier s'ouvre, il
est trié par nom. Perfect'OS lit chaque programme pour distinguer un kit d'un
keygroup : peu importe comment l'expansion se décrit elle-même.

À l'intérieur d'une expansion, une bande de sa pochette passe au-dessus de la
liste. Les dossiers qu'elle contient montrent la même bande.

![Dans une expansion](../../images/screens/samplesexpansion.png)

Quand le curseur est sur un `.xpn` dans n'importe quel autre dossier, une
fenêtre sous sa ligne montre sa pochette, son nom, son créateur, ses programmes
et sa taille avant que tu l'installes.

![Une expansion avant son installation](../../images/screens/samplesxpn.png)

La pochette s'affiche aussi sur **LOAD KIT**, à côté des infos d'un keygroup
sur **ZONES**, et sur les lignes de **STARRED** et **RECENT**, où elle prend la
place du nom du dossier. Le réglage **Screensaver art** peut la faire rebondir
sur l'écran (voir [Réglages](settings.md#économiseur-décran)).

D'où vient une pochette :

| Quoi | Sa pochette |
| --- | --- |
| Une expansion | L'image que nomme son `Expansion.xml`, sinon n'importe quel JPEG, PNG ou GIF dans son dossier principal |
| Un autre dossier | Une image appelée `cover`, `folder` ou `artwork` (`.jpg`, `.png` ou `.gif`) |
| Un preset DecentSampler | Son image de fond ; un dossier de presets prend celle du premier |
| Un fichier | La pochette de son dossier, ou celle d'un dossier au-dessus, dans `PerfectOS/Samples` |

## Banques

Un fichier de banque enregistre des banques de ton kit, avec les réglages et
les effets de leurs pads : une banque de 16 pads, plusieurs banques, ou toutes
les banques remplies. Les fichiers de banque sont enregistrés dans
`PerfectOS/Samples/Banks`.

### Enregistrer des banques

1. Ouvre le navigateur de samples et appuie sur **SHIFT** + **SAMPLE SELECT**.
   **SAVE BANK** s'ouvre, avec la banque affichée déjà choisie.
2. Pour ajouter une banque, tourne jusqu'à sa carte et appuie. Appuie de
   nouveau pour la retirer.
3. Tourne jusqu'à **SAVE** et appuie. Donne un nom au fichier et appuie sur
   **B3** (**SAVE**).

| Carte | Ce qu'elle fait |
| --- | --- |
| **SAVE** | Enregistre les banques choisies en dessous dans un seul fichier. |
| **WHOLE KIT** | Enregistre toutes les banques remplies du kit dans un seul fichier. |
| **BANK A** à **BANK H** | Les banques de ton kit. Un appui choisit une banque ou la retire. Une banque vide ne peut pas être choisie. |

Un kit qui n'a qu'une banque remplie passe directement au nom. **B1**
(**BACK**) ferme la fenêtre sans enregistrer.

### Charger des banques

- Un fichier d'une seule banque : choisis la banque avec **PAD BANK**, puis
  appuie sur l'encodeur sur le fichier de banque (l'icône de couches
  empilées) dans le navigateur. Il remplace la banque affichée.
- Un fichier de plusieurs banques : appuie sur l'encodeur dessus. **LOAD KIT**
  s'ouvre, et chaque banque du fichier va dans la banque d'où elle a été
  enregistrée (`from A`, `from B`). Change les cartes comme pour un kit MPC
  (voir plus bas), puis tourne jusqu'à **LOAD** et appuie. **WHOLE KIT** met
  chaque banque du fichier dans sa propre banque et vide les autres banques
  de ton kit.

Une banque venue d'un fichier remplace les 16 pads de la banque où elle va.

Un fichier de banque contient le nom de ses samples, pas les samples
eux-mêmes. Quand l'un d'eux n'est plus à sa place, Perfect'OS cherche sur la
carte un fichier du même nom, comme pour un projet (voir
[Les samples d'un projet](projects-and-files.md#les-samples-dun-projet)). Un
sample qui n'est plus sur la carte reste muet.

Sur un kit qui n'a encore aucun son, **LOAD KIT** s'ouvre sur **WHOLE KIT** :
appuie de nouveau pour tout charger, ou choisis des banques. Un kit MPC qui
n'a qu'une banque remplie se charge tout de suite.

![Fichiers de banque dans le navigateur](../../images/screens/banks.png)

### Charger des banques d'un kit MPC

**LOAD KIT** place des banques d'un programme de batterie MPC (`.xpm` ou
`.xty`, une icône de pads dans le navigateur) dans des banques de ton kit.
Seuls les pads remplis du programme sont chargés : les autres pads et banques
de ton kit restent tels quels.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Choisis la banque C avec **PAD BANK**.
2. Appuie sur **SAMPLE SELECT**, va sur le kit MPC et appuie sur l'encodeur.
   **LOAD KIT** s'ouvre. **BANK C** affiche `from A · 16 pads` : la première
   banque remplie du kit va dans la banque affichée.
3. Pour ajouter la banque B du kit comme ta banque D, tourne jusqu'à
   **BANK D** et appuie jusqu'à ce qu'elle affiche `from B`.
4. Tourne jusqu'à **LOAD** et appuie (ou appuie sur **B3**, **LOAD**, de
   n'importe quelle carte). **B1** (**BACK**) ferme la fiche sans rien charger.

L'en-tête montre les banques remplies du kit et combien de pads chacune
contient. Tourne l'encodeur pour passer d'une carte à l'autre ; appuie dessus
pour en activer une.

| Carte | Ce qu'elle fait |
| --- | --- |
| **LOAD** | Place les banques choisies en dessous dans ton kit, en une seule annulation. |
| **WHOLE KIT** | Charge tout le programme comme kit de la piste, avec ses couleurs de pads et ses envois, à la place de tous tes pads. |
| **BANK A** à **BANK H** | Les banques de ton kit. Un appui fait défiler les banques remplies du programme, puis aucune. |

Une carte en rouge remplace des pads que tu as déjà. **B1** (**BACK**) ferme
la fenêtre sans charger.

Certains kits MPC répartissent les couches de vélocité d'un son sur plusieurs
pads liés. Un pad lié dans la même banque devient le **Pad Link** du pad, sur
la page **PLAY**. Des pads liés dans d'autres banques donnent leurs couches au
premier pad, avec leur propre accord, volume et panoramique : toutes les
couches jouent alors depuis ce pad. Un pad lié dans une autre banque qui a un
filtre, une enveloppe ou des envois différents est laissé de côté.

### Les effets d'envoi d'un kit

Un pad peut envoyer du son vers un bus (**A** à **D**) ou jouer dans un
submix. Quand tu charges un tel kit depuis un autre projet ou depuis un
fichier de banque, les effets de ces bus et de ces submixes viennent avec lui,
avec leurs niveaux, leur EQ et leur compresseur.

- Seuls viennent les bus et les submixes que les pads chargés utilisent.
- Si ton projet a déjà le même, les pads l'utilisent. Sinon, il va dans un bus
  ou un submix libre, et les envois des pads le suivent. Libre veut dire qu'il
  n'a aucun effet et que rien dans le projet ne l'utilise.
- Si aucun n'est libre, les effets de ton projet restent tels quels. Les pads
  jouent sans cet effet, et un message dit combien sont concernés
  (`2 pads dry`).
- Les plug-ins de ces bus et submixes ne viennent pas avec
  (`Plug-ins left out`).

Un seul **UNDO** annule le kit et ses effets.

Pour charger un kit sans ces effets, appuie sur **B2** (**SEND FX**) sur
**LOAD KIT** : sa lumière s'éteint. Les pads envoient alors vers les bus de
ton projet. La touche n'est là que si le kit a de tels effets.

![LOAD KIT avec SEND FX](../../images/screens/samplesloadkitfx.png)

Un fichier de banque contient les effets s'il a été enregistré avec cette
version ou une plus récente.

## Le tempo d'un kit

Quand tu charges un kit, Perfect'OS règle le tempo du projet sur celui du
kit. Sa démo joue ainsi à la vitesse pour laquelle elle a été faite.
L'en-tête affiche par exemple **Tempo 92 BPM, as the kit**.

Perfect'OS trouve le tempo du kit ainsi :

1. Dans le nom du kit. Un nombre de 60 à 200 écrit à part, comme dans
   « Funk 92 BPM » ou « Boom Bap 90 », donne le tempo. S'il y a plusieurs
   nombres, c'est le dernier qui compte. Un nombre collé à des lettres
   (« Kit808 ») ne compte pas.
2. Sinon, dans le projet d'où vient le kit : le tempo auquel il a été
   enregistré (avec un tempo par clip, celui du clip 1).

Ça marche quand tu charges un kit depuis le navigateur de samples (**LOAD**
ou **WHOLE KIT** sur **LOAD KIT**), avec **Load kit** sur la liste des
projets, ou avec **B2** (**KIT**) pour un nouveau projet. Charger un fichier
de banque ne change pas le tempo.

Le tempo ne change pas s'il est déjà le bon, ni quand une horloge MIDI
mène le tempo (**MIDI sync in** sur **MIDI Clock**, voir
[MIDI et synchronisation](midi-and-sync.md)). Si tu veux un autre tempo,
règle-le ensuite comme d'habitude (voir [Tempo](sequencing.md#tempo)).

> **Pour aller plus loin :** un programme de batterie MPC (`.xpm`) ne garde
> pas de tempo. Sans nombre dans son nom, il ramène le tempo à 120 BPM, la
> valeur de départ d'un projet.

## Chop

Le **chop** consiste à découper un sample en **slices** (tranches), chacune
jouable sur un pad. C'est le geste central du sampling sur MPC.

Appuie sur **CHOP** pour découper le sample du dernier pad. Les pads jouent les
slices : tape un pad pour jouer sa slice et la sélectionner. Avec Seq Record
allumé, les slices que tu tapes sont enregistrées (voir
[Enregistrer des slices](#enregistrer-des-slices)). Appuie de nouveau sur
**CHOP** pour revenir à **TRIM**. Chop ne fonctionne pas sur un instrument
échantillonné.

![Chop](../../images/screens/chop.png)

| Commande | Action |
| --- | --- |
| **K1** / **K2** | Début / fin de la slice sélectionnée. |
| **K3** | Type de découpe : Threshold, Regions, Beats, Manual ou Auto. Un sample encore sans slices s'ouvre sur le dernier type choisi. |
| **SHIFT** + **K3** | La valeur pour ce type : seuil, nombre de slices ou division. Sur Auto : **SLICES**. |
| Encodeur | Déplacer le début de la slice sélectionnée par petits pas (sa fin après **K2**). |
| **SHIFT** + encodeur | Déplacer cette coupe jusqu'à l'attaque suivante ou précédente. |
| **−** / **+** | La slice d'avant / d'après. |
| **SHIFT** + **K1** / **K2** | Zoomer sur le début / la fin de la slice. |
| **PAD BANK** | Les 16 slices suivantes sur les pads (A : 1–16, B : 17–32, jusqu'à H). **SHIFT** + **PAD BANK** : les 16 précédentes. Sur la fenêtre **TO PADS** : la banque où commencent les slices. |
| **B1** (**CANCEL**) | Quitter Chop et remettre les slices comme à l'ouverture, aussi dans le fichier WAV du sample. Les pads ne changent pas. **UNDO** ramène les coupes. Pendant que **CLEAN** sépare, **B1** l'annule. Pour garder les coupes, quitte avec **CHOP** ou n'importe quelle autre page. |
| **B2** (**PREVIEW**) | Active ou coupe l'écoute d'une coupe après l'avoir déplacée. La LED s'allume quand c'est actif. Pas en Auto, où **B2** est **CLEAN**. |
| **B3** (**TO PADS**) | Appui : poser tout de suite les slices sur des pads, avec ton dernier choix. Maintien : ouvrir la fenêtre **TO PADS** pour choisir Poly, Mono, Thru ou Kit, la banque et le clip. |
| **SHIFT** + **B1** (**EXTRACT**) | Enregistrer la slice comme nouveau fichier dans `PerfectOS/Samples/Edits` et la poser sur le prochain pad vide. **SHIFT** + **ERASE** fait la même chose. |
| **SHIFT** + **B2** (**SPLIT**) | Couper la slice en deux. |
| **SHIFT** + **B3** (**MERGE**) | Joindre la slice à celle d'avant. |
| **ERASE** + pad | Retirer une slice : elle rejoint celle d'avant (celle du pad 1 rejoint celle d'après), et les pads suivants descendent d'un cran. **ERASE** seul retire la slice sélectionnée. |
| **ERASE** + **CHOP** | Retirer toutes les coupes. |

Chaque coupe tombe sur un **zéro crossing** (l'endroit où l'onde passe par
zéro), donc les slices ne font pas de clic.

Le pad d'une slice la joue avec l'accord (tune) et le Warp du pad découpé,
comme elle jouera une fois posée sur un pad. Une prise Manual joue le sample à
sa propre vitesse.

Avec plus de 16 slices, les pads montrent la banque de la slice sélectionnée.
Les lumières de banque et l'en-tête (**BANK B**) indiquent laquelle.
Sélectionner une slice avec **−** / **+** amène les pads sur sa banque.

### Corriger une coupe

1. Tape le pad de la slice. Elle joue une fois et son début est sélectionné :
   c'est la ligne la plus large, avec **START** en bas à gauche.
2. Tourne l'encodeur pour déplacer le début. L'écran zoome sur la coupe. Quand
   tu t'arrêtes, tu entends la coupe une fois, d'un peu avant jusque dans la
   slice (avec **B2** **PREVIEW** actif).
3. Pour faire sauter la coupe d'une attaque à l'autre, maintiens **SHIFT** et
   tourne l'encodeur. Les attaques (hits) sont les petites marques le long du
   bas de la forme d'onde.

![Corriger une coupe, zoom avant](../../images/screens/chopfine.png)

- Pour déplacer la fin de la slice, tourne **K2**. L'encodeur déplace alors la
  fin (**END**) jusqu'à ce que tu sélectionnes une autre slice. Tu entends la
  dernière seconde de la slice.
- Un saut reste entre les coupes de chaque côté. S'il n'y a plus d'attaque
  dans ce sens, la coupe reste où elle est.
- Le pad suivant, **−** / **+** ou **K1** / **K2** font revenir le zoom en
  arrière. **SHIFT** + **K1** / **K2** règlent un zoom à toi, qui reste.

### Types de découpe

**Threshold chop** : coupe à chaque attaque au moins aussi forte que le
**threshold** (seuil), de 0 à 100 % : plus il est haut, moins il y a de slices.
Une attaque est un changement dans le son : un coup de batterie, un charley
par-dessus une note tenue, ou un changement d'accord au même volume. Chaque
coupe tombe juste avant l'attaque.

**Regions chop** : coupe la région en 2 à 64 slices égales.

**Beats chop** : au chargement, Perfect'OS trouve le tempo propre du sample et
l'endroit où tombent ses temps. Beats coupe une slice à chaque division :
1/16, 1/8, 1/4 (un temps), 1/2, 1 mesure, 2 mesures ou 4 mesures (une mesure
suit la signature rythmique du projet). Il compte à partir du temps le plus
proche du début de la région, donc une amorce avant le premier temps a sa
propre slice. Une intro ou une fin libre, sans temps régulier, reste une seule
slice. Le tempo s'affiche en haut à droite. Chaque coupe tombe sur l'attaque à
cet endroit, s'il y en a une. Pour couper sur la mesure, place le début de la
région près du premier temps de la mesure. Un sample sans temps régulier
utilise le tempo du projet.

**Auto chop** : Perfect'OS détermine ce qu'est le sample et le découpe en
conséquence. Ce qu'il a trouvé s'affiche en haut à droite :

- **DRUMS** : un rythme régulier mené par la batterie.
- **MUSIC** : un rythme régulier mené par des notes ou des accords.

  Les deux sont coupés sur les temps que Perfect'OS trouve dans le sample,
  chaque coupe sur l'attaque à cet endroit : chaque temps, tous les 2, 4, 8 ou
  16 temps, ou en croches (chaque temps, plus son attaque la plus forte à
  mi-chemin du suivant), selon ce qui s'approche le plus de **SLICES**. Le
  tempo s'affiche aussi.
- **SHOTS** : des sons isolés séparés par du silence. Une slice par son.
  Chaque slice finit là où son son finit, et le silence est laissé de côté.
- **HITS** : tout le reste. Une coupe sur les attaques les plus fortes,
  réparties sur la région, à au moins 150 ms d'écart.

**SHIFT** + **K3** règle **SLICES** : 8, 16 (au départ), 32 ou 64, le nombre de
slices que vise Auto. SHOTS fait toujours une slice par son.

> **Pour aller plus loin :** aucune slice n'est plus courte que 80 % d'une
> croche (150 ms là où il n'y a pas de temps), et Auto garde ses coupes à cette
> distance de tes coupes à la main.

**B2** (**CLEAN**) sur Auto cherche les coupes sur la batterie seule du sample.
La première fois, Perfect'OS sépare le sample comme le fait **STEMS** (avec
**BEST** éteint : environ 15 secondes pour 13 secondes de son) ; l'en-tête
affiche **SEPARATING** et le temps restant, et **B1** (**CANCEL**) annule.
Ensuite, l'image montre le stem de batterie et les coupes sont trouvées dessus,
donc les coups cachés sous des accords ou une voix comptent aussi. Les pads
jouent toujours le sample, et **KIT** pose le stem de batterie. Appuie de
nouveau sur **B2** pour découper à partir du sample. Les quatre stems restent
dans `PerfectOS/Samples/Stems`.

> **Pour aller plus loin :** un chop contient au maximum 128 slices : si un
> type en demande plus, la dernière slice va jusqu'à la fin, et Perfect'OS le
> signale.

### Manual chop

Manual coupe là où tu tapes les pads pendant que le sample joue.

![Une prise Manual](../../images/screens/chopmanual.png)

1. Mets **K3** sur Manual. Les coupes faites par les autres types sont
   retirées ; tes coupes à la main restent (voir
   [Coupes à la main](#coupes-à-la-main)). S'il n'y a aucune coupe, le pad 1
   clignote en rouge. Pour repartir de zéro sur un chop qui a des coupes,
   appuie sur **ERASE** + **CHOP**.
2. Tape le pad 1. Le sample joue et le pad 2 clignote en rouge.
3. Tape le pad rouge sur chaque attaque où tu veux couper. Le rouge passe au
   pad suivant. Après le pad 16, les pads passent à la banque B et son pad 1
   clignote en rouge, jusqu'à la banque H (128 slices).
4. Laisse le sample jouer jusqu'au bout. La prise est finie et les pads jouent
   les slices.

- Pendant la prise, seul le pad rouge coupe. Chaque coupe se cale sur
  l'attaque la plus forte juste avant ton tap.
- Tape un pad allumé pour revenir en arrière : le sample rejoue à partir de
  cette slice, et les coupes qui suivent sont retirées.
- Pour arrêter une prise avant la fin, appuie sur un autre bouton, tourne un
  bouton ou quitte Chop. Le rouge reste sur le pad suivant : tape-le pour
  reprendre à partir de la dernière coupe.
- Undo (**SHIFT** + **−**) annule une prise entière.

### Coupes à la main

Une coupe que tu fais ou déplaces avec **K1**, **K2**, l'encodeur, **SHIFT** +
**B2** (**SPLIT**) ou une prise Manual est une coupe à la main (hand cut). Les
coupes à la main restent quand tu changes le type de découpe, le seuil, la
division ou le nombre de slices. Elles s'affichent dans la couleur de la piste,
avec un onglet en haut. Une coupe que tu retires avec **ERASE** ou **SHIFT** +
**B3** (**MERGE**) reste retirée. Là où une coupe automatique tomberait juste à
côté d'une coupe à la main, la coupe à la main l'emporte et il ne reste pas de
mini-tranche. **ERASE** + **CHOP** retire aussi les coupes à la main.

### Les slices sur les pads

Appuie sur **B3** (**TO PADS**) pour poser tout de suite les slices sur des
pads, avec le choix que tu as fait la dernière fois, à partir du premier pad
vide. Stage s'ouvre et un message dit où elles sont allées, combien il y en a
et comment elles jouent, par exemple **B01 · 12 POLY** ; avec **CLIP**
actif, le clip écrit à la place de la façon de jouer : **B01 · 12 → A2**.
**UNDO** l'annule. Pour choisir d'abord, maintiens **B3** :

1. Maintiens **B3** (**TO PADS**). La fenêtre montre le nombre de slices et le
   premier pad vide où elles iront, par exemple **from A05**. Elle démarre sur
   ton dernier choix.
2. Pour commencer dans une autre banque, appuie sur **PAD BANK** (**SHIFT** +
   **PAD BANK** pour la banque d'avant). La fenêtre montre le premier pad vide
   à partir du pad 1 de cette banque, par exemple **from C01**.
3. Tourne l'encodeur jusqu'à **POLY**, **MONO**, **THRU** ou **KIT** :
   - **POLY** : les slices jouent les unes par-dessus les autres.
   - **MONO** : une slice à la fois. Les slices partagent un mute group.
   - **THRU** : une slice à la fois, et chacune joue jusqu'à la fin de la
     région, donc le pad d'une slice poursuit la boucle à partir de là.
   - **KIT** : un pad par son. Les slices qui sonnent pareil (les grosses
     caisses d'un break, par exemple) partagent un pad, qui reçoit la plus
     longue d'entre elles. Les grosses caisses viennent d'abord, puis les
     caisses claires, les charleys et le reste. Les charleys partagent un mute
     group. La carte indique combien il y a de sons.
4. Appuie sur l'encodeur. Les slices vont sur les pads vides à partir de ce
   pad, et Stage s'ouvre.

Les pads déjà remplis sont sautés : les slices passent autour. S'il n'y a plus
de pad vide à partir de la banque choisie, la fenêtre affiche
**FULL FROM C01** et reste ouverte.

**B1** (**BACK**) ferme la fenêtre. MONO, THRU et les charleys de KIT utilisent
le mute group du pad découpé, ou le premier libre. Les slices posées sur des
pads gardent l'accord, le Warp, le mute group et les autres réglages du pad
découpé.

> **Pour aller plus loin :** avec Warp sur Seq et un nombre de temps réglé,
> chaque slice garde le tempo que ces temps donnent au pad découpé, donc elle
> joue à la même vitesse.

La carte **CLIP** allume ou éteint le clip (appuie sur l'encodeur
dessus). Quand elle est allumée, TO PADS écrit aussi un clip avec une note
pour chaque slice, là où elle tombe : **PLAY** te rend la boucle, maintenant
sur des pads que tu peux modifier. Avec KIT, la note de chaque slice joue le
pad de son son. Le clip va dans le clip de la piste s'il est vide, sinon
dans le premier clip vide, qui se met alors à jouer.

> **Pour aller plus loin :** les notes suivent la façon dont les pads jouent :
> au tempo propre de la boucle avec Warp ou Follow, sinon telles qu'elles ont
> été enregistrées. L'annulation reprend les pads, le clip et le choix du
> clip qui joue en une seule étape. Si Seq Record est allumé, TO PADS
> l'éteint d'abord, donc l'enregistrement est une étape à part, juste avant.

### Enregistrer des slices

Tu peux enregistrer des slices dans un clip directement depuis Chop, comme
sur le MPC Sample d'origine. Les pads du kit restent tels quels : aucun pad
n'est pris pour une slice.

1. Sélectionne le pad et appuie sur **CHOP**.
2. Appuie sur **SEQ RECORD**, puis sur **PLAY**.
3. Tape les pads des slices. Chaque slice joue avec le son propre du pad
   (accord, enveloppe, filtre, effets) et est enregistrée comme une note de ce
   pad. Une note dure aussi longtemps que tu maintiens son pad. **PAD BANK**
   donne accès aux slices 17–128.
4. Appuie de nouveau sur **SEQ RECORD** pour arrêter l'enregistrement.

Tant que Seq Record est éteint ou que le transport est arrêté, les pads jouent
seulement les slices, comme avant. Pendant une prise Manual, les pads coupent
toujours et rien n'est enregistré.

Une note de slice enregistrée joue sa slice telle que le chop est maintenant.
Quand tu déplaces une coupe avec **K1**, **K2** ou l'encodeur, les notes de
cette slice la suivent. Sur Step Edit et Roll, la note montre son pad et sa
slice, par exemple **A05 · 5**. Une note de slice sur une slice que le chop n'a
plus reste muette.

Changer le type ou la valeur de découpe, **SPLIT**, **MERGE**, **ERASE** + pad
et **ERASE** + **CHOP** changent la partie du sample qu'un numéro de slice
joue. Quand des notes de slice enregistrées utilisent les slices qui
changeraient, Perfect'OS dit combien ont changé de son
(`3 slice hits changed`), une fois par visite dans Chop. Undo (**SHIFT** +
**−**) annule le changement.

> **Pour aller plus loin :** un export MPC 3 pose chaque slice jouée sur un pad
> libre du kit et y déplace ses notes, comme le ferait TO PADS. Si le kit n'a
> plus de pad libre, les notes jouent le pad entier, et Perfect'OS indique
> combien.

### Les slices dans le fichier WAV

Comme sur le MPC, les slices appartiennent au sample et sont stockées dans son
fichier WAV. Perfect'OS y stocke aussi le type de découpe, sa valeur et tes
coupes à la main, donc ils sont conservés après un redémarrage. Quand tu
changes les slices, Perfect'OS les réécrit dans le fichier WAV, donc le MPC et
les autres projets qui utilisent ce fichier voient les mêmes slices. Les slices
faites sur un MPC se chargent avec le fichier, depuis un projet MPC ou depuis
le navigateur de samples. Elles s'ouvrent comme un chop Manual, chaque coupe
étant une coupe à la main. **CHOP** sur n'importe quel pad d'un sample découpé
montre ses slices, avec la slice du pad sélectionnée. Un sample qui n'est pas
un fichier WAV ne garde ses slices que tant que le projet est ouvert.

> **Pour aller plus loin :** chaque slice a son propre début et sa propre fin,
> donc les trous entre les slices restent. **K1** ou **K2** déplace un bord seul
> à travers un trou, et déplace les deux slices là où deux slices se touchent.

## Enregistrer un sample

Appuie sur **SAMPLE RECORD** sur un kit pour ouvrir **Record**.

![Record](../../images/screens/record.png)

1. Utilise **K1** pour choisir la source, **K2** la durée (Free, Seq, 1–16
   mesures, ou 24 à 128 mesures) et **K3** le seuil (threshold).
2. Tape un pad, ou appuie sur l'encodeur pour enregistrer sur le premier pad
   vide. L'enregistrement démarre quand le son dépasse le seuil, ou quand le
   clip revient au début si la durée est Seq. Pour démarrer tout de suite,
   appuie de nouveau sur l'encodeur.
3. Tape d'autres pads pendant la prise pour la couper à ces endroits.
4. Pour arrêter, tape de nouveau le pad, appuie sur **STOP** ou appuie sur
   l'encodeur. Pour arrêter et ouvrir **TRIM**, appuie sur **SAMPLE RECORD**.

Les prises sont enregistrées dans `PerfectOS/Samples/Recorded`. Avec une carte,
une prise peut durer jusqu'à 6 heures ; sans carte, 60 secondes. Avec la durée
Free, une prise s'arrête aussi d'elle-même après un moment de silence.

Sur Record, **B1** (**MONITOR**) règle l'écoute de contrôle (monitoring),
**B2** (**FX**) ouvre les effets de l'entrée, et **B3** (**PRINT**)
ouvre la fenêtre PRINT pour [figer la piste](tracks.md#geler-une-piste).

Record est aussi la page de l'entrée. **SHIFT** + **SAMPLE** (Input Config,
comme imprimé sur la machine) l'ouvre ;
**SHIFT** + **SAMPLE** à nouveau revient en arrière. Avant une prise, et un
instant pendant que tu tournes **K1**, la page montre les entrées comme des
prises : la source utilisée brille, avec ses côtés (MONO, L + R, L, R) et un
trait jusqu'au vumètre. Après une prise, elle montre la prise. **K1** la
source : Mic, Rear (L, R ou les deux), USB (L, R ou les deux), Resample, ou
n'importe quelle piste qui produit un son. **K2** la durée, **K3** le seuil,
**SHIFT** + **K3** le gain. Avec une piste comme source, **SHIFT** + **K1**
l'enregistre **Post FX** (avec sa chaîne d'effets) ou **Pre FX** (sans). Sur
une piste qui n'est pas un kit, les pads jouent la piste.

Pendant que Record attend, le pad sur lequel l'appui sur l'encodeur
enregistre pulse. Avec **SHIFT** maintenu, c'est le pad où va Audio Recall
qui pulse. Une prise sur un pad qui avait un son lui donne les réglages par
défaut ; le message dit **pad reset**, et **UNDO** ramène les anciens
réglages.

- **B1** (**MONITOR**) : Off, Auto ou On. Tu entends l'entrée aussi fort que la
  prise rejouera. Choisir Mic pendant que le haut-parleur joue met Monitor sur
  Off ; choisir une autre source le remet comme il était. Avec un casque ou la
  sortie ligne branchés, Monitor reste comme il est. Pendant l'écoute du micro,
  le haut-parleur se tait.
- **B2** (**FX**) : ouvrir les effets de l'entrée, jusqu'à six effets et
  plug-ins. La LED est allumée tant qu'il y en a. Là, **B1** (**RECORD**)
  revient en arrière, **B2** est **MONITOR** et **B3** (**REC WET**)
  enregistre les prises avec les effets. Voir
  [Jouer de la guitare à travers des
  effets](mixer-and-effects.md#jouer-de-la-guitare-à-travers-des-effets).
- **SHIFT** + **B2** (**KNOB FX**) : faire passer l'entrée dans Knob FX. Cela
  active Knob FX s'il est éteint. Avec **SHIFT** maintenu, la LED est allumée
  tant que Knob FX s'entend sur l'entrée. Tu l'entends pendant l'écoute de
  l'entrée, et il est enregistré.

> **Pour aller plus loin :** le micro et les entrées arrière (Rear) ne peuvent
> pas servir en même temps. Tant qu'une piste MIDI utilise les entrées arrière,
> ou qu'une boucle du Looper y attend, enregistre ou superpose une prise, la
> source Mic affiche **IN USE**, reste muette et n'enregistre pas. Tant qu'une
> d'elles utilise le micro et qu'aucune n'utilise les entrées arrière, Rear
> affiche **IN USE** de la même façon. Une boucle vide, en lecture ou arrêtée
> ne retient pas son entrée.

![Record avant une prise : les entrées](../../images/screens/inputconfig.png)

Pour sampler une piste Perfect'OS, choisis **Track** comme source. Pendant la
prise, les pads jouent cette piste.

Sur une piste plug-in, keygroup ou MIDI, **SAMPLE RECORD** enregistre plutôt
ce que tu joues sous forme de notes. Voir
[Enregistrer un instrument ou une voix en notes](instrument-and-midi-tracks.md#enregistrer-un-instrument-ou-une-voix-en-notes).

## Audio Recall et Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**) : l'entrée est toujours
  enregistrée dans une mémoire tampon. Audio Recall pose la dernière phrase
  sur le prochain pad vide après le dernier pad frappé (sur Record, il pulse
  tant que **SHIFT** est maintenu). Pratique pour garder une idée que tu viens de
  jouer sans avoir lancé l'enregistrement. La mémoire tampon dure
  25 secondes ; règle **Recall length** dans Settings (**SAMPLING**) sur 1, 2
  ou 4 minutes pour en avoir plus. Une mémoire plus longue prend plus de
  mémoire vive (4 minutes à 48 kHz : environ 92 Mo), et une nouvelle durée
  repart d'une mémoire vide. Sur une piste plug-in, keygroup ou MIDI, la
  phrase devient des notes dans un clip.
- Avec **Resample** comme source dans Input Config, la mémoire tampon
  enregistre le mix avant **MAIN VOLUME** : les clips qui jouent, les
  changements d'effets et de samples au moment où tu les fais, et une entrée
  que tu écoutes par une piste audio, une boucle ou l'entrée **AUDIO** d'une
  piste MIDI. Le son d'un ordinateur par l'USB-C n'y est que si **USB-C in**
  est sur **Tracks** (Settings, **AUDIO**) : en **Direct**, il part tout
  droit vers les prises jack.
- **Resample** (**SHIFT** + **Pad 11**, puis un pad) : le **resample**
  enregistre ce que le MPC joue pour en faire un nouveau sample. Ici, il
  enregistre le clip sélectionné, avec toutes les pistes qui jouent, sur le
  pad sur lequel tu appuies. Un pad qui avait un son reçoit les réglages par
  défaut (**pad reset** ; **UNDO** ramène les anciens). Sur la page Song, il
  enregistre le morceau. Sur
  une piste plug-in ou MIDI, **SHIFT** + **Pad 11** ouvre **AUTO SAMPLE** à la
  place (voir [Auto-échantillonner un plug-in](instrument-and-midi-tracks.md)).
- **Trim Sample** (**SHIFT** + **Pad 13**) : enregistrer la région du pad comme
  nouveau fichier dans `PerfectOS/Samples/Edits` et régler le pad sur tout ce
  fichier.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**) : enregistrer le pad comme
  un nouveau sample, utilisable dans n'importe quel projet. Tape un nom et
  appuie sur **B3** (**SAVE**). Le fichier WAV va dans `PerfectOS/Samples`,
  avec un numéro si ce nom est déjà pris. Les couches du pad, son accordage
  (tune), son warp, ses enveloppes, son filtre, Cloud et ses propres effets
  sont dans le fichier, comme si tu frappais le pad une fois à pleine force. Le
  volume, le panoramique et les envois n'y sont pas. Le pad lui-même ne change
  pas. Le fichier d'un pad en boucle joue la boucle deux fois : rallume
  **LOOP** là où tu l'utilises. Un pad de plus de 2 minutes est enregistré
  sans ses réglages.

## Stems

Les **stems** sont les parties séparées d'un morceau. Stems sépare le sample
d'un pad en nouveaux samples, quatre au départ : sa batterie, sa basse, sa
musique (tous les autres instruments) et ses voix. Tout se fait sur
l'appareil, sans ordinateur.

1. Sélectionne le pad et ouvre **TRIM**.
2. Appuie sur **SHIFT** + **B3** (**STEMS**). La fenêtre STEMS montre les
   pads vides où iront les stems, la durée du sample et le temps que
   prend le travail. **STEMS** dans le Menu de Stage ouvre la même fenêtre.
3. **B2** (**BEST**) est allumé au départ : les stems sont séparés jusqu'à
   16 kHz, en deux passes. Éteins-le pour un travail environ trois fois plus
   rapide, qui sépare jusqu'à 11 kHz en une passe ; les aigus au-dessus sont
   répartis comme la bande juste en dessous.
4. **K1** (**MAKE**) règle ce que tu obtiens. La fenêtre garde ton choix :
   - **4 stems** : batterie, basse, musique et voix, un pad chacune.
   - **Vocals + instr.** : les voix sur un pad, et la batterie, la basse et la
     musique ensemble sur le suivant (l'instrumental).
   - **Vocals** ou **Instrumental** : seulement cette partie, sur un pad.
   - **Drums + rest** : la batterie sur un pad, et tout le reste ensemble sur
     le suivant.
5. Appuie sur **B3** (**SEPARATE**) ou sur **Push** (l'encodeur).

![STEMS](../../images/screens/stems.png)

![STEMS avec les voix et un instrumental](../../images/screens/stemstwo.png)

Avec **BEST** allumé, un sample de 13 secondes prend environ 40 secondes, et un
sample de 60 secondes moins de 2 minutes ; avec **BEST** éteint, environ 15 et
40 secondes. Tu peux quitter la fenêtre et continuer à jouer pendant le
travail. Pour l'arrêter, appuie sur **B1** (**CANCEL**) dans la fenêtre.

Quand le travail est fini, les stems sont sur les pads vides qui suivent le
pad du sample. Chacun joue comme le
pad du sample : même début, même fin, même boucle, même accord, même warp, même
enveloppe et même filtre, et les mêmes slices dans Chop. Joués ensemble, tous
les stems redonnent le sample. Un seul Undo les retire tous. Les fichiers sont
dans `PerfectOS/Samples/Stems`.

> **Pour aller plus loin :** Stems demande un sample d'au moins une seconde et
> un pad vide sur la piste pour chaque partie. Il ne fonctionne pas sur un
> instrument échantillonné. **BEST** demande plus de mémoire : quand un long
> sample ne tient pas, le message affiche **MEMORY FULL**, ou **BEST OFF
> FITS** s'il tiendrait avec **BEST** éteint.

## 16 Levels

Tape **16 LEVELS** pour étaler le dernier pad (ou la dernière note d'une piste
plug-in) sur les 16 pads : chaque pad joue le même son, avec une valeur
différente (volume, filtre, hauteur...). Tape de nouveau pour revenir. 16
Levels n'a pas de page à lui : la page affichée reste.

Maintiens **16 LEVELS** pour le régler depuis n'importe quelle page. Les cartes
montrent **LEVELS** (le type) et ses deux extrémités, **LOW** et **HIGH**.

![Maintenir 16 LEVELS : Velocity](../../images/screens/levels.png)

Tourne **K1** en maintenant **16 LEVELS**, ou appuie sur **SHIFT** +
**16 LEVELS**, pour choisir le type :

- **Velocity** : chaque pad joue plus fort, du pad 1 au pad 16.
- **Filter** (kits) : chaque pad ouvre davantage le filtre.
- **Tune** : chaque pad joue un demi-ton plus haut. La hauteur d'origine est
  sur le pad 4.
- **Scale** : chaque pad joue la note suivante de la gamme du projet. **K2**
  (**ROOT**) règle la fondamentale, **K3** (**SCALE**) la gamme.
- **Zones** (un pad qui porte un instrument) : chaque pad joue une note qui a
  un son dans l'instrument, la plus grave sur le pad 1, donc un instrument de
  batterie ou de percussion a chaque coup sur un pad. Les notes sans son sont
  sautées. Avec plus de 16 notes, maintiens **16 LEVELS** et appuie sur
  **−** / **+** pour les 16 suivantes. Sur un instrument avec un son par note,
  comme un kit de batterie, 16 Levels s'ouvre en Zones quand Scale ou Tune
  était choisi.
- **Chords** : chaque pad joue un accord de la grille d'accords de la piste,
  avec l'unique sample du pad sur chaque note de l'accord. Maintiens
  **16 LEVELS** et tourne l'encodeur pour choisir une grille sur la carte :
  celles de Perfect'OS dans `PerfectOS/Progressions`, et les fichiers
  `.progression` des expansions MPC. **K2** (**KEY**) transpose la grille dans
  une autre tonalité et **K3** (**VOICING**) règle la façon dont les notes sont
  réparties. Un kit joue les 16 premiers accords ; les pads sans accord restent
  éteints. Sur une piste d'instrument, les accords sont ceux de la banque
  affichée, comme dans la disposition Prog de la page Keys.

Tant que tu maintiens **16 LEVELS**, **B1**–**B3** sont ses touches. Elles
changent selon le type :

| Type | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Tous les types sauf Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** et **CHORDS** choisissent ce type et allument 16 Levels, en un seul
  appui.
- **FILE** liste les fichiers de grilles d'accords de la carte, un dossier à la
  fois : ses dossiers d'abord, puis ses fichiers. La liste s'ouvre sur le
  dossier du fichier que joue la piste. Tourne l'encodeur jusqu'à un dossier et
  appuie dessus, ou appuie sur **B3** (**OPEN**), pour voir son contenu. **B1**
  (**BACK**) remonte d'un dossier ; tout en haut, il ferme la liste et laisse la
  grille comme elle était. Tourne l'encodeur jusqu'à un fichier et appuie
  dessus, ou appuie sur **B3** (**PICK**). Le fichier que joue la piste a une
  coche. Tes propres grilles et leurs dossiers sont en haut, avec
  **Progressions** (le dossier `Progressions` de la carte) et **Expansions**.
  Tu peux lâcher **16 LEVELS** pendant que la liste est ouverte.
- **SET** crée un accord à toi. Tape le pad où va l'accord. Ensuite **K1**
  (**ROOT**), **K2** (**CHORD** : m7, maj9, 7sus4, etc.) et **K3**
  (**INVERSION**) le règlent ; tape le pad pour l'entendre. **B3** (**DONE**)
  enregistre la grille et attend le pad suivant. **B1** (**BACK**) remet
  l'accord comme il était ; appuyé une seconde fois, il quitte SET. Une piste
  sans grille en commence une nouvelle, nommée Mine 1, Mine 2, etc., dans
  `PerfectOS/Progressions`. Une grille venant d'un autre dossier y est
  enregistrée comme copie.

Avec Chords allumé, maintenir **16 LEVELS** montre l'accord de chaque pad,
disposé comme les pads. La première pastille de l'en-tête affiche **CHORDS** sur
toutes les pages tant que les pads jouent des accords.

Pour Velocity, Filter et Tune, **K2** (**LOW**) règle la valeur du pad 1 et
**K3** (**HIGH**) celle du pad 16. Maintiens **16 LEVELS** et appuie sur
**−** / **+** pour changer d'octave en Scale, Tune et Chords. Lâcher après un
maintien n'allume ni n'éteint 16 Levels.

> **Pour aller plus loin :** en Scale et Chords, un sample qui contient une
> seule note, comme une note de basse, une note chantée ou une note de synthé,
> joue à partir de cette note, donc le pad 1 joue la fondamentale de la
> tonalité. Un accord plaqué (stab) joue à partir de la fondamentale de son
> accord. Perfect'OS trouve la note quand le sample est chargé ou enregistré.
> Un son de batterie ou une phrase joue comme si c'était un Do, de même que les
> samples des projets enregistrés avec d'anciennes versions.

> **Pour aller plus loin :** tant que 16 Levels est allumé sur un pad de kit,
> un clavier MIDI joue ce pad sur toutes les touches. Sur un sample qui
> contient une seule note, chaque touche joue sa propre note. Sur les autres
> samples et sur un instrument, le Do 4 (C4, note 60) joue le sample comme le
> pad le joue, avec le **TUNE** du pad. En Zones, un instrument joue à sa vraie
> hauteur.

![Maintenir 16 LEVELS : Scale](../../images/screens/levelsscale.png)

## Boucle, inversion et Note On

Ces commandes agissent sur le dernier pad, depuis n'importe quelle page :

- **LOOP** : la boucle du pad. Chaque appui passe à la suivante : **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP** : inverser le pad (lecture à l'envers).
- **SHIFT** + **CHOP** : passer de Note On (le son joue tant que tu maintiens
  le pad) à One Shot (le son joue en entier dès que tu frappes), et
  inversement.
- **SHIFT** + **Pad 15** (Warp) : Time stretch (changer la durée sans changer
  la hauteur) ou Pitch (la hauteur suit la vitesse) pour le kit.

**On** joue jusqu'à **END**, puis repart du point de boucle.

**Ping-pong** joue jusqu'à **END**, revient en arrière jusqu'au point de
boucle, puis repart en avant. Ses demi-tours n'ont pas besoin de fondu
enchaîné (crossfade) : **SHIFT** + **K3** sur **PLAY** est donc vide.

**Quantum** tient la fin du son. L'attaque et le déclin (decay) jouent comme
enregistrés, puis la fin du son continue au niveau qu'elle avait, aussi
longtemps que le pad joue : jusqu'à ce que tu relâches en mode Note On, jusqu'à
ce que tu frappes de nouveau le pad en One Shot. Sers-t'en pour transformer une
note de basse, un accord ou une cymbale en son tenu.

- **END** sur **TRIM** règle l'endroit où la fin du son est tenue. Avance-le
  pour une fin plus forte et plus brillante.
- Perfect'OS trouve la boucle tout seul, et recommence quand tu déplaces
  **START** ou **END**. **TRIM** montre la partie tenue par une bande. Le
  fichier du sample ne change pas.
- Un son sans fin à tenir, comme une frappe courte, affiche **No loop** et joue
  une seule fois. Un pad inversé et un pad avec **CLOUD** activé aussi.
- Sur un pad avec des couches, seule la couche 1 est tenue.

**TRIM** montre la boucle du pad en bas à gauche : un anneau pour **On**, deux
flèches pour **Ping-pong**, **∞** pour **Quantum**. Un projet MPC 3 exporté
depuis Song contient ces deux dernières comme de simples boucles.

![TRIM : une boucle Quantum tient la fin du son](../../images/screens/trimquantum.png)

---

Précédent : [Pistes](tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Plug-ins](plug-ins.md)
