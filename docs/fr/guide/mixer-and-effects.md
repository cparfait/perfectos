# Mixer et effets

Précédent : [Looper](looper.md) · [Sommaire](../GUIDE.md) · Suivant : [MIDI et synchronisation](midi-and-sync.md)

**En bref :** le mixer est la page où tu règles le volume de chaque piste, sa
place entre la gauche et la droite, et la quantité de son envoyée vers les
effets partagés. Les effets transforment le son : réverbération, délai,
distorsion, filtre, compression. Tu peux en mettre sur un pad, une piste, un
groupe de pistes ou sur tout le mix. Ce chapitre décrit aussi **KNOB FX**,
**PAD FX**, le compresseur du master et le fader.

Quelques mots utiles avant de commencer (voir aussi le
[glossaire](../glossaire.md)) :

- **Mixer** : la page des volumes, panoramiques et envois de toutes les pistes.
- **Volume** (niveau, level) : la force du son d'une piste dans le mix.
- **Panoramique** (pan) : la place du son entre le haut-parleur gauche et le
  droit.
- **Effet** (FX) : un traitement du son, comme une réverbération ou un délai.
- **Chaîne d'effets** : plusieurs effets à la suite ; le son passe dans le
  premier, puis dans le deuxième, et ainsi de suite.
- **Insert** : un effet placé directement dans la chaîne d'une piste ; tout le
  son de la piste le traverse.
- **Bus** : un canal à part qui reçoit le son de plusieurs pistes, pour leur
  appliquer un même effet (par exemple une seule réverbération pour tout le
  monde).
- **Envoi** (send) : la quantité de son qu'une piste envoie vers un bus, en
  plus de son son normal.
- **Retour** (return) : le volume du bus, c'est-à-dire du son traité qui
  revient dans le mix.
- **Submix** (sous-mix) : un groupe de pistes réunies sur un même canal, pour
  les régler ensemble (par exemple toutes les batteries).
- **Master** : la sortie finale, où tout le mix se rejoint avant d'aller aux
  haut-parleurs.

## Le trajet du son

Chaque piste passe d'abord dans sa chaîne d'effets (six emplacements), puis
dans sa **strip** (sa tranche de console) :

- le **trim** : un réglage de gain d'entrée, pour monter ou baisser le niveau
  avant le reste ;
- un **EQ** à neuf bandes : un égaliseur, qui monte ou baisse certaines
  fréquences (graves, médiums, aigus) ;
- un **compresseur** : il réduit l'écart entre les passages forts et faibles,
  pour un son plus régulier et plus dense ;
- la **largeur** (width) : l'ouverture stéréo du son, du plus étroit au plus
  large.

Viennent ensuite son niveau et son panoramique. Une piste va vers le master ou
vers un des huit **submixes**, et envoie du son vers les quatre bus (A–D).

Un submix a les mêmes éléments qu'une piste : une chaîne, une strip, un niveau,
un panoramique, mute, solo et quatre envois. Il joue vers le master. Chaque bus
a sa propre chaîne, une strip et un niveau de retour. Le master a une strip, sa
chaîne (six emplacements), le compresseur du master et **MAIN VOLUME** (le
volume général).

Un pad de kit peut avoir sa propre chaîne de quatre effets avant la chaîne de
la piste, et ses propres envois vers les quatre bus (voir
[Envois de pad](#envois-de-pad)).

L'entrée que tu écoutes (le monitoring) passe par Knob FX (quand **KNOB FX**
est actif sur Record), par sa propre chaîne (six emplacements), puis par sa
propre strip. L'entrée d'une piste audio joue ensuite à travers cette piste,
comme ses prises : ses effets, sa strip, son niveau, son panoramique et ses
envois (voir
[Entendre les effets de la piste](audio-tracks.md#entendre-les-effets-de-la-piste)).
Toute autre entrée rejoint le mix avant la chaîne du master. Voir
[Jouer de la guitare à travers des
effets](#jouer-de-la-guitare-à-travers-des-effets).

### Vumètres

Les voyants à droite de l'écran montrent le mix, gauche et droite, avant
**MAIN VOLUME**. Sur Record et Input Config, et pendant qu'une prise attend ou
tourne, ils montrent l'entrée à la place. Ils s'allument comme sur le MPC
Sample d'origine :

| Voyant, depuis le bas | S'allume au-dessus de |
| --- | --- |
| 1, vert | −24,1 dBFS |
| 2, vert | −12,1 dBFS |
| 3, vert | −6,1 dBFS |
| 4, jaune | −3,1 dBFS |
| 5, rouge | −0,1 dBFS |

Un niveau s'affiche tout de suite et redescend de 60 dB par seconde.

> **Pour aller plus loin :** le dBFS (décibel pleine échelle) mesure le niveau
> par rapport au maximum numérique, 0 dBFS. Le voyant rouge veut dire que tu
> es tout près de la saturation.

## Le mixer

Appuie sur **PAD FX** et **KNOB FX** ensemble, depuis n'importe quelle page,
pour ouvrir le mixer. Il est aussi sur le pad 9 (**MIXER**) du **GO** du Menu.

![Le mixer](../../images/screens/mixer.png)

Le mixer s'ouvre sur les strips : tous les canaux de la rangée côte à côte,
chacun avec son numéro, un vumètre stéréo, son fader et **M** ou **S** quand
mute ou solo est actif. La strip du canal sélectionné est allumée. Son nom
s'affiche dans sa couleur à côté de **SELECT**.

Les repères à gauche d'un vumètre sont espacés de 6 dB, de 0 dB en haut à
−48 dB. Le repère à droite du fader d'une piste ou d'un submix est 0 dB.

Maintiens **+** pour ouvrir la carte du canal sélectionné. Maintiens **−**
pour revenir aux strips. Le mixer reste sur la vue que tu as quittée jusqu'au
prochain redémarrage de Perfect'OS.

![La carte](../../images/screens/mixercard.png)

La carte est au milieu. Ses voisins sont des strips étroites, à gauche et à
droite. La carte montre le nom du canal, **M** et **S**, son vumètre, son
fader, son panoramique et un bloc : celui que **B1**–**B3** allument. Sur les
strips, **K1**–**K3** règlent toujours le bloc allumé.

| Touche | Bloc | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS** : les quatre envois, avec le premier effet de chaque bus. | Envoi A, B, C. **SHIFT** : panoramique, sortie, envoi D. |
| **B1** à nouveau | **FX** : la chaîne d'effets du canal. | Les valeurs de l'effet allumé. **SHIFT** : sa deuxième rangée. |
| **B2** | **EQ** : les neuf bandes sous forme de courbe. **B2** à nouveau : les trois bandes suivantes. | Les trois bandes en main. **SHIFT** : trim, largeur (width). |
| **B3** | **COMP** : la courbe du compresseur et sa réduction de gain. | Quantité, ratio, vitesse. **SHIFT** : key, mix, gain. |

Les points sous une touche sont ses pages ; le point allongé est celle qui est
affichée. Le bloc que tu choisis reste quand tu choisis un autre canal.

### Commandes

| Commande | Action |
| --- | --- |
| Pads | Sélectionnent un canal. Pas de son. Une piste vide est seulement sélectionnée : enfonce l'encodeur pour ouvrir ses [cartes de nouvelle piste](tracks.md). **B1** (**CANCEL**) sur ces cartes te ramène au mixer. |
| Encodeur | Tourner : sélectionne le canal suivant. |
| Appui sur l'encodeur | Sur EQ ou COMP : active ou coupe. Sur FX : édite l'effet allumé sur sa page FX ; sur le **+**, ouvre le choix d'effet. Sur une piste vide : ses cartes de nouvelle piste. |
| **SHIFT** + appui sur l'encodeur | Nomme la piste sélectionnée (voir [Nommer](projects-and-files.md)). |
| **−** / **+** | Parcourent le bloc allumé : première et deuxième rangée de SENDS et COMP, les trois groupes de l'EQ, les effets et le **+** de FX. Agissent quand tu relâches. |
| Maintenir **+** | La carte. |
| Maintenir **−** | Les strips. |
| **SHIFT** + **−** / **+** | Annuler / rétablir, comme sur toutes les pages. |
| Fader | Le niveau du canal sélectionné. |
| **PAD BANK** | Les pistes, ou bien les submixes, bus, entrée et master (voir [Submixes, bus, entrée et master](#submixes-bus-entrée-et-master)). |
| **MUTE** | Comme imprimé. Maintenu ou verrouillé : un pad coupe son canal, **SHIFT** + pad le met en solo. **SHIFT** + **MUTE** : tout réactiver. Sur FX, un appui coupe ou réactive l'effet allumé. |
| **ERASE** + pad | Vide cette piste (une annulation). |
| **ERASE** | Sur FX : retire l'effet allumé. **SHIFT** + **ERASE** le copie. |
| **SHIFT** + **KNOB FX** | La page d'effets complète du canal sélectionné. **B1** (**MIXER**) revient au mixer. |

Un pad s'allume dans la couleur de son canal, d'autant plus fort que son
niveau est haut. Le pad du canal sélectionné est allumé à fond ; un canal
coupé (mute) est rouge.

En mode Basic, le mixer montre **SENDS** avec l'envoi A seulement, et
**SHIFT** + **K1** pour le panoramique. Il n'y a ni EQ, ni COMP, ni FX, ni
submixes (voir [Basic et Full](settings.md)).

### SENDS

Chaque colonne est un bus : la quantité envoyée, une barre, la lettre du bus et
le premier effet du bus. **K1**–**K3** règlent les envois A, B et C. Appuie
sur **+** pour la deuxième rangée : **K1** panoramique, **K2** sortie, **K3**
envoi D. **−** revient. Maintenir **SHIFT** montre l'autre rangée tant que tu
le tiens.

**OUTPUT** (sortie) envoie une piste vers le master ou vers le submix 1–8. Une
piste qui va vers un submix affiche le numéro du submix, dans sa couleur, sur
sa carte.

![Une piste qui joue dans le submix 2](../../images/screens/mixerrouted.png)

### FX

Appuie à nouveau sur **B1** pour voir la chaîne d'effets du canal dans la
carte. L'effet allumé est celui que règlent **K1**–**K3** ; **−** / **+**
passent à l'effet suivant et au **+**.

![FX dans le mixer](../../images/screens/mixerfx.png)

- Appuie sur l'encodeur sur un effet pour l'éditer sur sa page FX (toutes les
  rangées, et l'écran propre d'un plug-in). **B1** (**MIXER**) revient.
- Appuie sur l'encodeur sur le **+** pour ouvrir le choix d'effet. Dès que tu
  ajoutes un effet ou un plug-in, ou que tu appuies sur **B1** (**BACK**), tu
  reviens au mixer.
- Appuie brièvement sur **MUTE** pour couper ou réactiver l'effet allumé. Un
  effet coupé est grisé.
- Appuie brièvement sur **ERASE** pour retirer l'effet allumé. **SHIFT** +
  **ERASE** le copie.

### EQ

L'**EQ** (égaliseur) monte ou baisse le volume de certaines fréquences : les
graves, les médiums ou les aigus. Ici, neuf bandes fixes, espacées d'une
octave : 63, 125, 250 et 500 Hz, et 1, 2, 4, 8 et 16 kHz, chacune à ±12 dB.
**K1**–**K3** règlent trois bandes à la fois :

| Appui | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** à nouveau, ou **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** à nouveau, ou **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** règle le trim du canal (le niveau avant l'EQ) et **SHIFT**
+ **K2** sa largeur stéréo (width). Sur l'entrée et le master, **SHIFT** +
**K1** ne fait rien : le trim de l'entrée est le **K1** d'**INPUT**, celui du
master est son fader.

La courbe montre les neuf bandes ; les trois en main sont ombrées et tracées
dans les couleurs des potentiomètres. Derrière la courbe, en gris, tu vois ce
que le canal joue en ce moment. Appuie sur l'encodeur pour couper ou activer
l'EQ ; ses valeurs sont gardées. Une bande à 0 dB ne fait aucun traitement.

### COMP

Le **compresseur** baisse le son quand il devient trop fort, pour rendre le
niveau plus régulier.

**K1** quantité (amount) : le niveau où le compresseur commence à agir, en dB
sous la pleine échelle (OFF à 0). **K2** ratio, de 1,5:1 à 20:1. **K3**
vitesse : **FAST**, **MED**, **SLOW** ou **AUTO**. La deuxième rangée : **K1**
key (le son qui commande le compresseur : le canal lui-même, une piste, un bus
ou un submix), **K2** mix (son d'origine contre son compressé), **K3** gain
après le compresseur.

![COMP](../../images/screens/mixercomp.png)

L'image montre la courbe avec le point du son dessus, et la réduction de gain
des dernières secondes. Appuie sur l'encodeur pour couper ou activer le
compresseur.

> **Pour aller plus loin :** le ratio dit de combien le son est réduit
> au-dessus du seuil. À 4:1, 4 dB qui dépassent n'en donnent plus que 1. Le
> mix permet une compression « parallèle » : tu mélanges le son brut et le
> son compressé.

### Submixes, bus, entrée et master

Appuie sur **PAD BANK** pour la deuxième rangée : les huit submixes sur les
pads 1–8, les bus A–D sur les pads 9–12, l'entrée sur le pad 15 et le master
sur le pad 16. Appuie à nouveau sur **PAD BANK** pour revenir aux pistes.
Maintiens **PAD BANK** et appuie sur un pad pour sélectionner une piste et
revoir les pistes.

![Un submix](../../images/screens/mixersub.png)

| Canal | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submix | Son niveau | **SENDS**, à nouveau **FX** | **COMP** |
| Bus | Son retour | **FX** | **COMP** |
| Entrée | Le gain d'Input Config | **INPUT**, à nouveau **FX** | **COMP** |
| Master | Son trim | **FX** | Le compresseur du master |

Chaque canal a l'**EQ** sur **B2**. Les submixes ont leurs propres couleurs ;
les bus ont celles du Looper.

![Un bus](../../images/screens/mixerfxbus.png)

Sur l'entrée, **INPUT** montre ce qu'elle joue après sa strip, avec la crête
(peak) en dB. **K1** trim, **K2** monitor (écoute : **OFF**, **AUTO**, **ON**,
comme sur Input Config), **K3** record (enregistrement) : **DRY** (les prises
enregistrent l'entrée avant ses effets et sa strip) ou **WET** (après). Sur
**FX**, l'en-tête affiche **REC DRY** ou **REC WET**. Voir
[Jouer de la guitare à travers des
effets](#jouer-de-la-guitare-à-travers-des-effets).

![L'entrée](../../images/screens/mixerinput.png)

![La chaîne d'effets de l'entrée](../../images/screens/mixerinputfx.png)

Sur le master, **B3** est le compresseur du master (**SHIFT** + **Pad 5**,
voir [Compresseur](#compresseur)), avec les mêmes valeurs : **K1** attaque,
**K2** relâchement (release), **K3** quantité, **SHIFT** + **K3** In Boost.
Appuie sur l'encodeur pour l'activer ou le couper.

![Le master](../../images/screens/mixermaster.png)

En mode mute sur cette rangée, un pad coupe son submix ou son bus, et
**SHIFT** + pad met un submix en solo. Le solo d'un submix met en solo les
pistes qui y vont.

### Enregistrer les mouvements du mixer

Avec **SEQ RECORD** actif, le niveau, le panoramique, les envois et la strip
(trim, largeur, les neuf bandes et les valeurs du compresseur) de la piste
sélectionnée sont enregistrés comme lignes de Motion (automation) dans le
clip. Tu les modifies ou les effaces sur la page Motion. Les mouvements des
submixes, des bus, de l'entrée et du master ne sont pas enregistrés.

## Envois de pad

Sur un kit, chaque pad a son propre envoi vers chacun des quatre bus. Plusieurs
pads peuvent ainsi partager un même effet sur un bus. L'effet ne tourne qu'une
fois, quel que soit le nombre de pads qui y envoient. La chaîne d'effets propre
à chaque pad fonctionne toujours comme avant.

L'envoi d'un pad est pris après sa propre chaîne, son volume et son
panoramique, avant la chaîne de la piste de kit. Il suit ensuite le niveau, le
panoramique, le mute et le solo de la piste de kit : baisse le kit, et sa
réverbération baisse avec lui.

Règle-les sur le Stage du kit : appuie sur **SAMPLE**, puis sur **B3** jusqu'à
ce que **SENDS** soit allumé.

![SENDS sur un kit](../../images/screens/stagekitsends.png)

| Commande | Action |
|---|---|
| Frapper un pad | Sélectionne le pad. |
| **K1** | L'envoi du pad sélectionné vers le bus affiché. |
| **K2** | Sélectionne le bus, A–D. |
| **K3** | Le retour du bus. |

Un pad s'allume d'autant plus fort que son envoi vers le bus affiché est haut.
Un pad qui n'envoie rien reste éteint. Le pad sélectionné est blanc.

Les envois propres de la piste de kit sont sur **SENDS** dans le mixer. Ils
envoient tout le kit après sa chaîne. Un envoi de pad envoie un seul pad avant
cette chaîne. Les deux arrivent au même bus et s'additionnent.

### Exemple : une réverbération pour la caisse claire et le charley, grosse caisse sans effet

La **réverbération** imite l'écho d'une pièce ou d'une salle et donne de
l'espace au son.

1. Mets la réverbération sur le bus A. Appuie sur **PAD FX** et **KNOB FX**
   ensemble, appuie sur **PAD BANK**, puis sur le pad 9 (bus A). Appuie sur
   l'encodeur sur **+** et choisis une réverbération.
2. Appuie sur **SAMPLE** sur la piste de kit pour ouvrir Stage. Appuie sur
   **B3** jusqu'à ce que **SENDS** soit allumé.
3. Frappe le pad de la caisse claire. Tourne **K1** jusqu'à 30 %.
4. Frappe le pad du charley. Tourne **K1** jusqu'à 15 %.
5. Laisse la grosse caisse à 0 %. Dans le mixer, vérifie que l'envoi A du kit
   est à 0 %, sinon tout le kit, grosse caisse comprise, part vers le bus.

### Enregistrer les mouvements d'envoi

Avec **SEQ RECORD** actif, tourner l'envoi d'un pad écrit une ligne de ce pad
dans le clip, comme le font son volume et son panoramique. Tu la modifies
ou l'effaces sur la page Motion.

### Freeze

Un kit figé (frozen) garde ses envois de pad. Les rendus (prints) les
contiennent, et le kit figé les joue vers les bus avec son niveau, son
panoramique et son mute. Voir [Figer une piste](tracks.md#geler-une-piste).

### Programmes MPC

Charger un programme de batterie MPC (`.xpm` ou `.xty`) comme kit reprend les
Send 1–4 de ses pads comme envois vers les bus A–D, et les Send 1–4 du
programme comme envois de la piste de kit. Les projets du MPC Sample d'origine
(`.xpj`) n'apportent aucun envoi.

## Sorties de pad

Sur un kit, chaque pad peut jouer dans un submix au lieu du kit, comme
sur MPC 3. Sur la page **SENDS** du Stage du kit, frappe le pad, maintiens **SHIFT**
et tourne **K2** (**OUTPUT**) : **KIT** (par défaut) ou **SUB 1** à **SUB 8**.
La page affiche le submix sous le nom du pad, dans la couleur du submix.

![Un pad envoyé vers le submix 3](../../images/screens/stagekitsends.png)

- Le pad va vers le submix après ses propres effets, son volume et son
  panoramique, avec le niveau, le panoramique et le mute de la piste de kit, à
  l'endroit où ses envois de pad sont pris. Les effets et la strip de la piste
  de kit ne s'appliquent pas à lui.
- Mettre le submix en solo laisse le kit audible.
- **STEMS** écrit le pad dans le WAV du submix, pas dans celui du kit. Un
  export **MPC 3** l'envoie vers le même submix dans MPC 3. Un **LIVE SET** le
  joue dans le kit et affiche **MIXER LEFT OUT** (réglages du mixer laissés
  de côté).
- Un kit dont des pads vont vers des submixes ne peut pas être figé : remets-les
  d'abord sur **KIT**.

## Chaînes d'effets

Chaque piste, submix et bus, ainsi que l'entrée et le master, a une chaîne
d'effets. Dans
le mixer, appuie à nouveau sur **B1** pour voir la chaîne du canal sélectionné
dans la carte (voir [FX](#fx)), ou sur **SHIFT** + **KNOB FX** pour sa page FX
complète. **SHIFT** + **KNOB FX** ouvre la chaîne de la piste sélectionnée
depuis n'importe quelle autre page. Pour la chaîne de l'entrée, appuie sur
**B2** (**FX**) sur Record.

Sur la page FX, **B1** (**MIXER**) revient au mixer sur ce canal. La chaîne de
l'entrée a ses propres touches (voir
[Une chaîne sur l'entrée](#une-chaîne-sur-lentrée)). **B3**
(**FX**) passe à la chaîne suivante : celle de la piste, celle d'un bus (le
dernier affiché), celle du master et, sur un kit, la chaîne propre du dernier
pad (quatre emplacements). L'en-tête nomme la chaîne affichée, et le point
allongé sous **FX** la montre aussi. La chaîne d'un pad de kit est aussi sur le
Stage du kit : appuie sur **SAMPLE**, puis sur **B3** jusqu'à **FX** (voir
[Kits et sampling](kits-and-sampling.md)). Le **FX** du Stage d'une piste
synthé ou keygroup montre la chaîne de la piste.

![La chaîne d'effets d'une piste](../../images/screens/rack.png)

![La chaîne d'effets d'un submix](../../images/screens/fxsub.png)

![La chaîne d'effets d'un pad](../../images/screens/padfx.png)

- **−** / **+** sélectionnent l'effet d'avant ou d'après, et le **+**, comme
  sur le FX du mixer et le **FX** de Stage : le même plan à chaque entrée
  dans une chaîne.
- Tourne l'encodeur pour parcourir les rangées de l'effet sélectionné : sa
  deuxième rangée et, sur un Compressor ou un Gate, **KEY**. Sur un effet
  plug-in, il fait défiler les rangées du plug-in.
- Appuie sur l'encodeur sur le **+** pour ouvrir le choix d'effet. Choisis une
  famille, puis un effet.
- Appuie sur l'encodeur sur un effet pour ouvrir sa fiche : changer, presets,
  bypass (contourner), déplacer et retirer, sous forme de cartes, avec bypass
  présélectionné. La lumière après **BYPASS** (et **TRANSPORT**) est allumée
  quand il est actif. Tourne l'encodeur pour en choisir une et appuie dessus.
  **B1** la ferme. La fiche d'un effet plug-in a aussi **TRANSPORT** : le
  plug-in entend-il ou non **PLAY** et **STOP** (voir
  [Effets plug-in](plug-ins.md)).
- **SHIFT** + **B3** (**OPTIONS**) ouvre aussi la fiche de l'effet
  sélectionné. Pas sur la chaîne propre d'un pad : là, appuie sur l'encodeur.
- Tape sur **MUTE** pour couper ou remettre l'effet sélectionné (maintenu,
  il coupe comme partout).
- **ERASE** seul retire l'effet sélectionné. **SHIFT** + **ERASE** le copie,
  placé juste après lui.
- **K1**–**K3** règlent les valeurs de l'effet ; **SHIFT** + **K1**–**K3** sa
  deuxième rangée. Sur un Compressor, les potards suivent le COMP du mixer :
  **K1** **THRESH**, **K2** **RATIO** (affiché **4:1**), **K3** **ATTACK** ;
  la deuxième rangée **K1** **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**.
  Le **TYPE** du Filter est LPF2, BPF2 ou HPF2, comme le filtre d'un pad.

![Le choix d'effet](../../images/screens/fxpick.png)

Perfect'OS a 41 effets répartis en six familles :

| Famille | Effets |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

En clair : **Space** donne de l'espace (réverbérations), **Time** répète le son
(délais, c'est-à-dire des échos), **Motion** le fait bouger (modulations),
**Dirt** le salit (saturation, distorsion), **Tone** change sa couleur
(égaliseur, filtre) et **Dynamics** agit sur son volume (compression, gate).

La septième famille, **Plug-ins**, charge un effet plug-in (VST3, LV2, CLAP ou
VST2). La chaîne propre d'un pad n'accepte pas de plug-in. Pour des captures
d'amplis en plus de l'**Amp sim**, charge le plug-in Neural Amp Modeler (voir
[Neural Amp Modeler](plug-ins.md)).

- **Sidechain** : la dernière rangée d'un Compressor ou d'un Gate a **KEY**.
  Règle-le sur une piste ou un bus, et ce son commande l'effet. Par exemple,
  fais baisser une basse à chaque coup de grosse caisse.
- **Synchro au tempo** : les délais ont un réglage **SYNC**. Choisis une
  valeur de note (1/32 à 1/1, avec triolets et pointées) et le temps du délai
  suit le tempo.

![Un compresseur commandé par une autre piste](../../images/screens/rackkey.png)

### Aplatir un pad (Flatten)

Sur un kit, la page de la chaîne propre du pad a **SHIFT** + **B1**
(**FLATTEN**). Elle joue une fois le dernier pad frappé, à vélocité maximale,
et enregistre le son comme nouveau sample dans `Samples/Flattened` : avec ses
couches (layers), son accord (tune), son warp, ses enveloppes, son filtre,
Cloud et ses propres effets. Le nouveau sample va sur le même pad, ces
réglages reviennent à leurs valeurs par défaut et la chaîne est vidée, ce qui
libère ses quatre emplacements et le processeur qu'ils utilisaient. Volume,
panoramique, envois, sortie, vélocité, offset, mute group, Mono / Poly, Pad
Link et couleur ne changent pas. Un pad qui boucle continue de boucler. La
Motion enregistrée pour les réglages intégrés au son est effacée.

**SHIFT** + **B1** à nouveau pendant le travail annule. Annuler (**SHIFT** +
**−**) remet le pad, ses effets et sa Motion.

## Knob FX

Appuie sur **KNOB FX** pour activer le mode Knob FX. **K1**–**K3** commandent
un effet de performance (à jouer en direct) sur n'importe quelle page, jusqu'à
ce que tu appuies à nouveau sur **KNOB FX**. Un cadre orange autour des cartes
montre que les boutons sont ceux de l'effet.

![Knob FX](../../images/screens/knobfx.png)

- Tourne l'encodeur ou appuie sur **−** / **+** pour choisir l'effet : les 28
  du MPC, puis les 15 de Perfect'OS. Appuie sur l'encodeur pour le charger.
  Les effets portent les noms que leur donne le choix d'effet (**Room**, pas
  Reverb Small) ; un filtre ajoute son type (**Filter LPF2**). Avec les
  commandes de l'app d'origine activées, Knob FX garde les noms du MPC.
- **B1** (**A**) et **B2** (**B**) gardent deux réglages des potentiomètres.
  Le fader fait passer l'effet de A à B.
- Appuie sur des pads pour faire passer des pads de kit (sur un kit) ou des
  pistes dans l'effet. **SHIFT** + **B2** (**ALL**) sélectionne toutes les
  pistes, ou les 16 pads de la banque du kit ; à nouveau, aucun. **B3**
  contourne (bypass) l'effet.

## Jouer de la guitare à travers des effets

Cela marche pour n'importe quel instrument ou micro branché sur les entrées.
Les étapes prennent l'exemple d'une guitare sur les entrées arrière.

### Une chaîne sur l'entrée

1. Appuie sur **SHIFT** + **SAMPLE** pour ouvrir Record. Tourne **K1**
   (**SOURCE**) jusqu'à l'entrée arrière où est branchée la guitare.
2. Appuie sur **B1** (**MONITOR**) jusqu'à On.
3. Appuie sur **B2** (**FX**) pour ouvrir les effets de l'entrée. Appuie sur
   l'encodeur sur le **+** et choisis un effet ou un
   [plug-in](plug-ins.md#effets-plug-ins). Tu peux en mettre jusqu'à six.
4. Pour enregistrer la guitare avec les effets, appuie sur **B3**
   (**REC WET**). Sa lumière est allumée tant que les prises ont les effets.
   Éteinte, tu entends les effets mais les prises ne les ont pas.
5. Appuie sur **B1** (**RECORD**) pour revenir et enregistrer.

![Les effets de l'entrée, ouverts depuis Record](../../images/screens/fxinputrecord.png)

Sur les effets de l'entrée, **B2** (**MONITOR**) passe par Off, Auto et On,
comme sur Record. En Auto, tu entends l'entrée sur Record et sur cette page.

Les mêmes effets sont sur le canal Entrée du mixer : appuie sur **B1** jusqu'à
**FX**. **REC WET** y est le **K3** (**RECORD**) de la page **INPUT**.

Un plug-in qui a de la latence (un petit retard) retarde d'autant la guitare
que tu entends, et une prise en **WET** est en retard d'autant. Les pistes ne
sont pas retardées pour lui. En **WET**, les effets tournent tout le temps ; en
**DRY**, seulement pendant que tu écoutes l'entrée.

Sur une piste audio, tu peux mettre les effets sur la piste à la place. Tu les
entends pendant que tu joues, et ses prises restent sans eux (voir
[Entendre les effets de la piste](audio-tracks.md#entendre-les-effets-de-la-piste)).

La chaîne ne tourne pas avec **Resample** comme source, ni sur l'USB-C tant que
**USB-C in** est sur **Direct**.

### Un seul effet : Knob FX

Sur Record, appuie sur **SHIFT** + **B2** (**KNOB FX**). Avec **SHIFT**
maintenu, sa lumière montre que Knob FX s'entend sur l'entrée. Si Knob FX est
éteint, cela l'active avec le dernier effet qu'il avait. **K1**–**K3** règlent
alors l'effet, sur Record aussi : appuie sur **KNOB FX** pour retrouver les
boutons de Record, ce qui retire aussi l'effet de l'entrée.

Knob FX sur l'entrée est enregistré avec la prise, en **DRY** aussi. Il
n'accepte pas de plug-ins.

## Pad FX

Appuie sur **PAD FX**. Maintiens des pads pour jouer des effets ponctuels
(punches) : jusqu'à quatre à la fois. La pression sur le pad règle la
profondeur. Au-dessus des pads, l'écran dessine la mesure où se trouve le
clip : une ligne par punch, là où il sonne.

![Pad FX](../../images/screens/punch.png)

- 47 punches en trois banques : les 16 du MPC dans l'ordre d'origine, puis
  **PERFECT 1** et **PERFECT 2**. Appuie sur **PAD BANK** ou sur **−** / **+** pour
  changer de banque. L'en-tête nomme la banque.
- Sur les punches de Perfect'OS, **K1** règle la profondeur, **K2** la grille
  **SNAP** et **K3** la queue (tail, la fin du son). Un punch du MPC a ses
  propres **K1**–**K3** ; avec **SHIFT**, profondeur, snap et queue.
- **B1** (**LATCH**) garde le dernier punch actif.
- **B2** bascule entre le master et la piste sélectionnée.
- **B3** (**KEEP**) enregistre dans le clip les punches du dernier passage.
  Ils sont rejoués avec lui et s'arrêtent là où le clip finit. **ERASE** +
  pad retire les punches gardés d'un pad. **ERASE** + **B3** les retire tous
  (une annulation). Les punches gardés sur une piste la suivent quand tu
  déplaces la piste (voir [Sélectionner une piste](tracks.md)).
- **SHIFT** + **B3** (**QUANTIZE**) active ou coupe la quantification. Activée
  (par défaut), un punch pressé pendant que la scène joue démarre sur la
  prochaine ligne de la grille **SNAP**. Coupée, il démarre tout de suite, et
  l'en-tête affiche un aimant avec **OFF**. Les punches s'arrêtent toujours
  tout de suite.

![Pad FX avec la quantification coupée](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** ouvre **Flex Beat** : le pad 1 est Empty (vide), les
pads 2–16 sont 15 effets temporels sur le master. **K1** One Shot ou Loop,
**K3** mix, **B3** quantification.

Avec **SEQ RECORD** actif et la scène en lecture, les pads que tu presses et
le mix sont enregistrés en Motion dans le clip de la piste sélectionnée, sur
les lignes **FLEX BEAT** et **FLEX MIX**. One Shot, Loop et la quantification
ne sont pas enregistrés. Voir [Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Compresseur

Appuie sur **SHIFT** + **Pad 5** pour le compresseur du master. C'est aussi le
**B3** du master dans le mixer.

![Compresseur](../../images/screens/compressor.png)

- **K1** attaque, **K2** relâchement, **K3** quantité. **SHIFT** + **K3** In
  Boost.
- **B1** Sidechain, **B2** Color, **B3** On (allumé tant que le compresseur
  agit).
- Avec Sidechain actif, les pads sélectionnent la piste qui déclenche le
  compresseur. Sur un kit, appuie sur l'encodeur pour sélectionner un seul pad
  (par exemple la grosse caisse).

L'image montre une mesure : la réduction de gain tout du long et les coups
déclencheurs en bas.

> **Pour aller plus loin :** l'attaque est le temps que met le compresseur à
> réagir, le relâchement le temps qu'il met à relâcher le son.

## Fader

Le fader commande le dernier potentiomètre que tu as tourné sur la piste
sélectionnée : un paramètre de moteur sonore, un effet, une valeur de pad, le
niveau, le panoramique ou un envoi. Certaines pages lui donnent un rôle à
elles : le niveau du canal sélectionné dans le mixer, A vers B sur Knob FX, la
quantité sur le Compresseur, le mix sur Flex Beat et le niveau d'écoute dans le
navigateur de samples.

Appuie sur **SHIFT** + **Pad 9** pour ouvrir la page **Fader**. Elle montre la
valeur que suit le fader, son nom et le fader. Appuie à nouveau sur **SHIFT** +
**Pad 9** pour la fermer.

![La page Fader](../../images/screens/fader.png)

- **K1**–**K3** sont les valeurs favorites de la piste. Tournes-en une et le
  fader la prend. N'importe quel potentiomètre de n'importe quelle page fait
  de même tant que le fader n'est pas épinglé.
- **B1** (**LOCK**) verrouille le fader sur le niveau du dernier pad que tu
  as joué, sur toutes les pages sauf le mixer, où il commande toujours le
  niveau du canal sélectionné. Les potards et les cibles du fader ne le
  changent pas. Sur une piste sans pads, il commande le niveau de la piste.
  Le verrou vaut pour toutes les pistes. Tu le trouves aussi dans Settings,
  **KNOBS**, **Fader lock**.
- **B2** (**PIN**) garde le fader sur sa cible actuelle.
- **B3** (**FADER**) active ou coupe le fader.
- Tourne l'encodeur pour choisir une cible du fader. La cible que tu choisis
  est épinglée : **B2** la libère. Sur une piste de kit : Pad Level, Pad Pan,
  Pad Tune, Pad Attack, Pad Decay, Pad Cutoff, Kit Level. Sur toutes les
  pistes : Mod Wheel, Track Level, Track Pan, Send A, Send B, Send C, Send D.
  Sur une piste plug-in, keygroup ou MIDI : Pitch Bend, après Mod Wheel.

Sur Pitch Bend (le glissement de hauteur), le large milieu du fader veut dire
« pas de bend ». Quand tu lâches tes notes et laisses le fader immobile une
seconde, le bend revient au milieu ; repasse le fader par le milieu pour
bender à nouveau. Le plug-in doit réagir au pitch bend (Melodee Poly, PD et
Chip le font).

Le voyant du fader montre la valeur. Avec **SEQ RECORD** actif, le fader
enregistre de la Motion.

---

Précédent : [Looper](looper.md) · [Sommaire](../GUIDE.md) · Suivant : [MIDI et synchronisation](midi-and-sync.md)
