# Les bases

Précédent : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md) · [Sommaire](../GUIDE.md) · Suivant : [Les pistes](tracks.md)

**En bref :** ce chapitre t'apprend à lire l'écran et à te déplacer dans
Perfect'OS. Tu y trouves les boutons de navigation, les touches qu'on
maintient, le Menu, les leçons intégrées, l'annulation, l'effacement, la
copie, le mute et le solo, et ce que veulent dire les lumières des pads.
C'est le chapitre à garder sous la main au début. Un mot inconnu ? Regarde
le [glossaire](../glossaire.md).

## Le panneau

![Les commandes du MPC Sample dans Perfect'OS](../../images/guide/panel.png)

Les vumètres, à droite de l'écran, montrent le mix, gauche et droite, avant
**MAIN VOLUME** (le volume général). Sur Record et Input Config, et pendant
qu'un enregistrement attend ou tourne, ils montrent l'entrée audio à la
place. Ils s'allument comme sur l'app d'origine : les trois lumières vertes
et la jaune au-delà de −24, −12, −6 et −3 dBFS, la rouge au-delà de
−0,1 dBFS.

## L'écran

![Les parties d'une page Perfect'OS](../../images/guide/screen.png)

L'en-tête affiche un état, avec un symbole et un mot court : un triangle
pendant la lecture, un carré à l'arrêt, un point rouge pendant
l'enregistrement, un anneau rouge quand l'enregistrement est armé (prêt à
démarrer). La **barre de position** (place bar), sous les touches de
fonction, montre où en est la lecture : verte pendant la lecture, rouge
pendant l'enregistrement, ambre quand elle attend le début d'une mesure.

Après un appui, une pastille blanche dans l'en-tête dit un instant ce qui
s'est passé : un pictogramme et un à trois mots. Une coche est un résultat
(**B01 · 3 CUTS**), un anneau barré un appui qui ne fait rien ici
(**SCENES OFF**). Une limite montre le pictogramme de ce qu'elle concerne
(des ciseaux et **128 MAX**). Une poubelle avec **SHIFT** **−** à côté nomme
ce qu'un effacement a enlevé ; **SHIFT** + **−** le ramène. Une tâche en
cours (un print, un rendu, Stems, un fichier en cours d'écriture) a une
pastille grise avec un anneau dans l'en-tête jusqu'à la fin : **PRINTING
T3**, **STEMS 2/4**. Ce guide explique pourquoi un appui ne fait rien, et où
le changer.

Quand les pads ne jouent pas la piste sélectionnée, la première pastille de
l'en-tête dit ce qu'ils font : **TRACKS**, **CLIPS**, **SCENES**,
**STEPS**, **PAD FX**, **LOOPS**, **LEVELS** ou **CHORDS**. Le bouton de
cette fonction est allumé fort ; sur le mixer, où les pads choisissent des
voies, c'est **PAD BANK**. Appuie sur **SAMPLE** pour ouvrir la page du son :
les pads y jouent de nouveau.

Les listes marchent de la même façon sur toutes les pages : le symbole
devant un nom dit ce qu'est la ligne (dossier, sample, instrument, plug-in),
et les infos sur l'élément sont sur le bord droit. **K1** fait défiler
rapidement n'importe quelle liste.

Ces marques sur les touches (**B1**–**B3**) et les cartes (**K1**–**K3**) sont
les mêmes sur toutes les pages :

| Marque | Sens |
| --- | --- |
| Une barre au-dessus d'une touche | La page, la vue ou le mode où tu es, ou la valeur utilisée (une cadence de Note Repeat). |
| Des points sous une touche | Ses pages, un point chacune. Le point long est la page affichée. Sans point long, aucune d'elles n'est affichée, et un appui ouvre la page que la touche nomme. |
| Une flèche vers le haut après un nom | La touche ou la carte a une seconde fonction avec **SHIFT**. Maintiens **SHIFT** : le nom devient celui de la seconde fonction et la flèche est pleine. |
| Une flèche vers la droite avant un nom | La touche mène ailleurs, ou passe à ce qu'elle nomme (**INTERNAL**). |
| Une lumière après un nom | Activé (allumée) ou désactivé (un anneau). |
| Une touche ou une carte plus sombre que les autres | Elle ne fait rien pour l'instant. |
| Un cadre orange autour des cartes | Knob FX utilise **K1**–**K3** (voir [Knob FX](mixer-and-effects.md#knob-fx)). |

## Navigation

| Commande | Action |
| --- | --- |
| **B1**, **B2**, **B3** | Choisissent la page ou l'action écrite au-dessus de chaque touche. La touche qui a la barre, pressée de nouveau, passe à sa page suivante. Une touche qui a plusieurs pages affiche leurs noms un instant après chaque appui. |
| **K1**, **K2**, **K3** | Règlent la valeur de la carte au-dessus de chaque potard. |
| **SHIFT** + **K1**–**K3** | Règlent la seconde valeur d'une carte qui porte une flèche. |
| Encodeur (tourner) | Parcourt une liste, ou règle finement la carte entourée. |
| Encodeur (appuyer) | Ouvre l'élément sous le curseur, ou passe à la carte suivante. L'action a lieu quand tu relâches. |
| Encodeur (maintenir) | Ouvre le **Menu** (voir plus bas). |
| **SHIFT** + appui sur l'encodeur | Revient d'une page en arrière. |
| Le bouton qui a ouvert une page | Sur Fader, Time Correct, Compressor, Settings, Song, Project, Input Config, Step Edit, le navigateur de samples et le panneau PRINT, appuie de nouveau dessus pour fermer la page. |
| **−** / **+** | Changent l'octave sur les pages de jeu, la banque sur les pages de kit, ou parcourent une liste. |
| **SHIFT** + **−** / **+** | Annuler / rétablir. |

![Les pages d'une touche, affichées après un appui](../../images/screens/keylist.png)

## Les touches maintenues

Trois touches font la même chose quand tu les maintiens, sur n'importe
quelle page : les pads choisissent quelque chose et **K1**–**K3** le
règlent. Relâche, et les cartes de la page reviennent. Les cartes d'une
touche maintenue passent aussi devant celles de Knob FX.

| Maintiens | Les pads choisissent | K1–K3 règlent |
| --- | --- | --- |
| **SAMPLE** | Un pad du kit, sans le jouer | Sa hauteur, son niveau et son panoramique |
| **SEQ** | Un clip de la piste sélectionnée (**SHIFT** + pad, avec **Scenes** actif : une scène, sur toutes les pistes) | La longueur, le Q et le swing du clip de la piste sélectionnée |
| **PAD BANK** | Une piste | Son niveau, son panoramique et son envoi vers le bus A |

Rappel : le Q est le pas de quantification, la grille sur laquelle les
notes se recalent ; le swing décale un coup sur deux de cette grille pour
donner du groove (voir le [glossaire](../glossaire.md)).

Sur une piste d'instrument, **SAMPLE** maintenu montre les touches (keys)
avec leur note de base (root), leur gamme et leur disposition, à la place
des pads.

## Le Menu

Maintiens l'encodeur enfoncé un instant pour ouvrir le **Menu** par-dessus
n'importe quelle page. Il a deux moitiés. **B1** (**BACK**) le ferme.

**B2** (**HERE**) liste, sous forme de cartes, ce que la page ouverte sait
faire et qu'aucun bouton imprimé n'indique. Chaque carte affiche son
raccourci sous son nom : le Menu t'apprend donc aussi les raccourcis.
Tourne l'encodeur pour choisir une carte, puis enfonce-le.

![Le Menu : HERE](../../images/screens/menuhere.png)

**B3** (**GO**) montre les 16 lieux, disposés comme les pads. Appuie sur un
pad pour ouvrir son lieu, ou tourne l'encodeur et enfonce-le. Les pads
s'allument en quatre couleurs : son, séquençage, mix et projet. La ligne du
bas indique comment ouvrir le lieu allumé sans passer par le Menu.

![Le Menu : GO](../../images/screens/menugo.png)

| Pad | Lieu | Pad | Lieu |
| --- | --- | --- | --- |
| 1 | Stage | 9 | Mixer |
| 2 | Browser | 10 | Other OS |
| 3 | Record | 11 | Effects |
| 4 | Chop | 12 | Looper |
| 5 | Scene | 13 | Song |
| 6 | Roll | 14 | Project |
| 7 | Step Edit | 15 | Settings |
| 8 | Motion | 16 | Learn |

Le Menu s'ouvre toujours sur **GO**. **B2** affiche **HERE** quand la page a quelque chose à lister (Stage,
les pages du mixer, Scenes, Clips, Roll, Motion, MOD et Step Edit), et **HELP**. N'importe quel autre bouton ferme le Menu et fait sa
propre action. En mode Basic (voir [Settings](settings.md)), les pads 8 et
12 sont vides.

**L'aide de la page.** Dans le Menu, appuie sur **B2** jusqu'à **HELP** :
quatre cartes disent l'essentiel de la page ouverte (à quoi elle sert, les
gestes de base). **B2** passe de **HERE** à **HELP** et retour ; enfonce
l'encodeur pour revenir à la page. L'aide est en français quand les cours
sont en français, en anglais sinon.

Le pad 10, **Other OS**, sert à passer à un autre système présent sur la
carte (Beat-Train, l'app d'origine…). Perfect'OS demande confirmation
(**B3**, **RESTART**), enregistre le projet s'il a des modifications, puis
le MPC redémarre sur le menu de démarrage de la carte, par exemple
SampleBoot (voir
[Passer à un autre système](exit-and-troubleshooting.md#passer-à-un-autre-système-other-os)). Sans menu de
démarrage sur la carte, le MPC redémarre simplement sur Perfect'OS.
La même option est proposée quand tu appuies sur le bouton d'alimentation :
sous **STAY**, **POWER OFF** et **MPC APP**, tourne la molette jusqu'à la
ligne **OTHER OS** et enfonce-la.

L'en-tête du Menu montre quelle part du processeur les pistes utilisent
(**CPU**), et la part de la piste sélectionnée (flocon de neige : piste
gelée).

## Les leçons

Le pad 16 de **GO** ouvre **LEARN**, les cours guidés à voix haute. On les
trouve aussi sur la dernière carte, **Learn**, de l'écran d'une piste vide
(après **Audio**). Tourne l'encodeur pour en choisir un et enfonce-le, ou
appuie sur **B3** (**START**). **B1** revient en arrière. Un cours terminé
garde une coche. Pendant un cours, tourne l'encodeur vers la gauche pour
réécouter l'étape (sauf dans une étape où tu te sers de l'encodeur, par
exemple pour parcourir une liste). Les pads dont parle la voix s'allument
tant que l'étape t'attend. À la fin d'un cours, ou si tu le quittes, ton projet revient et le
Menu se ferme.

Pour les cours Sampler et Stems, Perfect'OS copie deux boucles libres de
droits dans `PerfectOS/Samples` : **Lesson Drum Loop** et **Lesson Stems
Loop**. Tu peux les garder pour t'entraîner.

Au premier démarrage, Perfect'OS demande la langue des cours : **English**
(par défaut), **Français**, **Deutsch**, **Italiano**, **Español**, **Polski**,
**简体中文** (chinois), **日本語** (japonais), **한국어** (coréen), **Nederlands**,
**Русский** (russe), **Українська** (ukrainien) ou **Português**. Pour la
changer ensuite : **B2** dans la liste LEARN (il affiche la langue en cours),
ou Settings, **SCREEN**, **Language** (voir [La langue des
leçons](settings.md#la-langue-des-leçons)). Les pages du MPC restent en
anglais.

Juste après la langue, l'écran **WELCOME** propose trois entrées, dans la
langue des cours : **Jouer la démo** (un nouveau projet avec le kit de « Le
Cercle » sur les pads), **Premier cours** (le cours Bienvenue) ou **Un kit
depuis un morceau** (rappelle d'ouvrir perfectos.local sur l'ordinateur).
Tourne l'encodeur, puis enfonce-le ou appuie sur **B3** (**OK**). **B1**
(**SKIP**) passe. Au premier démarrage, Perfect'OS se met aussi en mode
**Basic** (voir [Basic et Full](settings.md#basic-et-full)).

Chaque carte de langue montre son drapeau. Après le premier démarrage, les
cartes reviennent à chaque démarrage, sous **START** / **LANGUAGE**, sur la
langue en cours : enfonce l'encodeur ou appuie sur **B3** (**PICK**) pour
prendre la carte en main, ou sur **B1** (**BACK**) pour garder la langue.
**B2** (**AT START**) les cache aux prochains démarrages : son voyant
s'éteint et l'en-tête affiche **HIDDEN AT NEXT START** (un nouvel appui les
garde). Pour les retrouver, mets Settings > **SCREEN** > **Language at
start** sur **On**.

| Cours | Ce qu'il t'apprend |
| --- | --- |
| Bienvenue | Le MPC, Perfect'OS, tes premiers sons et le fonctionnement des leçons. |
| La machine | Les pages, B1 à B3, K1 à K3, Shift, le Menu et l'annulation. |
| Jouer | Un kit, la force de frappe, banques et kits, 16 Levels, hauteur et volume d'un pad. |
| Enregistrer | Le tempo, un rythme en boucle, le corriger, le recaler, Step Edit. |
| Construire | Plusieurs pistes, un couplet et un refrain, les mutes, deux charleys qui se coupent. |
| Sampler | Charger une boucle, la trimer, enregistrer ton son, la découper en tranches. |
| Stems | Séparer une boucle en batterie, basse, musique et voix ; figer un pad. |
| Mixer | Volume, panoramique, réverbération partagée, effets de piste, effets en direct. |
| Faire un morceau | Scènes en direct, la page Song, enregistrer, exporter, récupérer sur l'ordinateur. |

Pendant un cours, Perfect'OS met Settings > **SEQ** > **Scenes** sur
**On** et **Launch** sur **Next bar**, pour que les scènes et les
clips changent à la mesure suivante. À la fin du cours, il remet ces deux
réglages comme tu les avais (voir [Scènes](sequencing.md#scènes)).

### Le dernier projet au démarrage

Perfect'OS n'ouvre pas ton dernier projet tout seul : il te le propose, après
les cartes de langue. **Continuer** ouvre le projet dont le nom est sur la
carte, **Nouveau projet** en commence un vide, et **Autre projet** affiche la
liste des projets. Tourne l'encodeur, puis enfonce-le ou appuie sur **B3**
(**OK**). **B1** (**SKIP**) reste sur un projet vide. Pour que le dernier
projet s'ouvre sans la question, appuie sur **B2** (**AT START**), ou mets
Settings > **SCREEN** > **Last project** sur **Open at start**. Un projet
réglé sur **OPEN AT START** dans la liste des projets s'ouvre toujours sans
question.

## MPC Quest

La dernière carte de **LEARN**, **MPC Quest**, ouvre huit jeux d'entraînement
créés par mattaereal. Ce sont des exercices courts, avec un score, à faire
entre deux cours. Le jeu suit la langue des leçons (**B2** dans LEARN). Il n'a
pas de voix, et les noms des jeux, des touches et des effets restent en
anglais.

![MPC Quest : les jeux](../../images/screens/quest-fr.png)

| Pad | Jeu | Ce qu'il fait travailler |
| --- | --- | --- |
| 1 | Beat Highway | Frapper les pads en rythme, quand les notes tombent. |
| 2 | Ear Detective | Écouter un rythme et le rejouer à l'oreille. |
| 3 | Beat Builder | Construire une boucle, une couche à la fois. |
| 4 | Posture Lab | Quelle main et quel doigt sur quel pad. |
| 5 | Shortcut Dojo | Le rôle des boutons et des raccourcis dans l'app MPC d'origine. |
| 6 | Knob & FX Lab | L'effet des filtres, du panoramique et d'un gate sur un son. |
| 7 | Chop Lab | Découper un sample en tranches propres et les jouer. |
| 8 | 16-Levels Scale Lab | Jouer une basse ou une mélodie dans la gamme. |

- **Commencer** : tourne l'encodeur jusqu'à un jeu et enfonce-le, ou frappe
  deux fois son pad. Le bas de l'écran indique le rôle de **B1**, **B2** et **B3**.
- **Les pads** : le kick est sur le pad 1, la snare sur le pad 2, le charley
  fermé sur le pad 3. **PAD BANK** passe à une disposition en miroir, pour
  jouer à deux mains, et en revient.
- **Quitter** : **SHIFT** + **STOP**, **SHIFT** + appui sur l'encodeur, ou
  **POWER**. Shortcut Dojo demande certains de ces raccourcis comme
  réponses : là, appuie d'abord sur **B1**, ou utilise **POWER**. Tu reviens sur ta page, Menu fermé.
- **Ton projet** s'arrête quand le jeu s'ouvre et reste chargé derrière. Tu
  le retrouves tel que tu l'as laissé, même s'il n'était pas enregistré. MPC
  Quest ne s'ouvre pas pendant une prise : arrête d'abord l'enregistrement.
- **Les cartouches** : les exercices sont répartis en trois packs. **B2**
  (**NEXT CART**), sur le premier écran du jeu, passe au suivant ; **SHIFT** +
  **Pad 16** ouvre les réglages du jeu.
- **Les fichiers** : tes scores sont dans `PerfectOS/Quest/progress.json`.
  Les rythmes, tranches et phrases que tu exportes vont dans
  `PerfectOS/Samples/Quest`, où le navigateur de samples les trouve.

## La reprise des potards

**K1**–**K3** sont des potards absolus : leur position physique correspond
à une valeur. Quand un potard n'est pas à la valeur de sa carte, la carte
affiche la valeur en grisé, avec un petit trait là où se trouve le potard.
Par défaut, les potards utilisent la reprise **Scaled** : la valeur se
rapproche du potard jusqu'à ce qu'ils se rejoignent. Tu changes ce réglage
dans [Settings](settings.md) (**KNOBS**).

## Annuler

**SHIFT** + **−** annule, **SHIFT** + **+** rétablit. Perfect'OS garde les
512 dernières étapes.

Maintiens **SHIFT** + **−** un instant pour ouvrir la liste d'annulation.
Elle montre les étapes, la plus récente en haut, chacune avec sa piste et
depuis combien de temps elle date. **NOW** marque où tu en es ; les étapes
que tu as annulées sont au-dessus, en grisé.

- Tourne l'encodeur, ou appuie sur **−** / **+**, pour choisir une étape.
  Les étapes au-dessus passent en grisé : elles seront annulées si tu y
  vas.
- Enfonce l'encodeur, ou appuie sur **B3** (**UNDO** ou **REDO**, avec le
  nombre d'étapes), pour revenir en arrière ou en avant, à l'état qui suit
  cette étape. **START** est l'état d'avant toutes les étapes de la liste.
- **B1** (**BACK**) ferme la liste sans rien changer. Tout autre bouton la
  ferme et fait sa propre action.

> **Pour aller plus loin :** une prise d'enregistrement compte pour une
> étape. Tourner un potard compte pour une étape par commande. Le mute, le
> solo et le transport (lecture, arrêt...) ne sont pas des étapes
> d'annulation, pas plus que la signature rythmique, la vitesse d'une piste et
> le swing du projet. Charger ou créer un projet vide l'historique d'annulation.

## Effacer et copier

Les gestes d'effacement avec **ERASE** :

- **ERASE** + pad sur un kit, à l'arrêt : vide le pad.
- **ERASE** + un pad vide sur un kit, à l'arrêt : comble le trou. Les pads
  qui suivent descendent d'une place, avec leurs notes, dans sa banque et la
  suivante.
- **ERASE** + pad sur un kit, en lecture : maintiens les deux pour effacer
  les notes de ce pad au passage de la tête de lecture. Les notes hors du
  temps de maintien restent. Le tout compte pour une seule annulation.
- **ERASE** + pad sur une piste keygroup, plug-in ou MIDI : efface les notes
  de cette touche. Une annulation.
- **ERASE** + **CHOP** sur Chop : enlève toutes les coupes, pour que la
  région redevienne une seule slice (tranche). Une annulation.
- **ERASE** + **SEQ RECORD** sur un kit : efface toutes les notes du pad
  sélectionné dans le clip. Une annulation. Avec 16 Levels
  actif, c'est le pad de 16 Levels : tous les niveaux sont effacés.
- **ERASE** + potard : remet la valeur à son réglage par défaut.
- **ERASE** + fader : vide la ligne Motion du fader. Une annulation.

> **Pour aller plus loin :** combler un trou décale les pads sur deux
> banques. Dans la banque A, le pad 1 de B vient sur A16 et les pads de B
> descendent d'une place, ce qui laisse B16 vide. La banque C ne bouge pas,
> et un trou dans la banque H ne tire jamais de pad depuis A. Pour enlever
> un pad et combler le trou, appuie deux fois sur **ERASE** + ce pad : le
> premier appui affiche une poubelle et `A05`, le second une flèche et les
> pads qui ont bougé, par exemple `A06-B01 down one`. Chaque appui est une
> annulation.

**ERASE** pressé seul efface ce que la page a sélectionné :

| Page | ERASE seul |
| --- | --- |
| Roll | La note sélectionnée, ou les notes marquées |
| Step Edit | L'événement sélectionné. En mode STEPS : le pas sous le curseur |
| Scenes | Le nom et le tempo de la scène sélectionnée |
| Clips | Le clip. Sur les cartes **SCENE** : le nom et le tempo de la scène |
| Tracks | La piste |
| Looper | La boucle sélectionnée (demande confirmation d'abord) |
| Chaînes d'effets | L'effet sélectionné |
| Chop | La slice sélectionnée : elle se fond dans celle d'avant (la slice 1 se fond dans la suivante) |
| Layers | La couche (layer) sélectionnée |
| Mod | La cible sélectionnée |
| Project | Le projet sélectionné (demande confirmation d'abord) |
| Song | Le clip sous le curseur |
| Navigateur de samples, sélecteur de plug-ins | Le fichier ou le dossier sous le curseur, supprimé de la carte (demande confirmation d'abord) |

**SHIFT** + **ERASE** copie. Là où il faut choisir, appuie sur la source,
puis sur la destination. Appuie sur **ERASE** pour arrêter.

| Où | SHIFT + ERASE copie |
| --- | --- |
| **PAD BANK** maintenu, ou Tracks | Des pistes |
| **SEQ** maintenu, ou Clips | Les clips de la piste sélectionnée |
| Scenes | Une scène, avec des copies de ses clips (voir [La page Scenes](sequencing.md)) |
| Step Edit en mode STEPS | Un pas vers un autre pas |
| Roll avec des notes marquées | Les notes marquées : enfonce l'encodeur pour les coller au curseur |
| Roll, Step Edit en mode PLAY, les pages de jeu d'une piste keygroup, plug-in ou MIDI | Les notes d'une touche vers une autre touche |
| Les pages de jeu d'un kit | Des pads de kit. Pour copier vers un autre kit, maintiens **PAD BANK** et appuie sur le pad de ce kit entre la source et la destination. |
| Song | Le clip, placé juste après lui-même |
| Project | Le projet sélectionné |
| Chaînes d'effets | L'effet sélectionné, placé juste après lui-même |
| Chop | La slice sélectionnée, sur le prochain pad vide |

Perfect'OS ne demande d'abord que devant une perte que l'annulation ne peut
pas récupérer : un fichier supprimé de la carte, les changements non
enregistrés d'un projet, l'audio du Looper, les réglages. La question dit ce
qui sera perdu. **B1** annule, **B3** confirme. Tu peux aussi tourner
l'encodeur pour choisir et l'enfoncer.

Tout le reste se fait tout de suite : un clip ou une piste vidés, des
notes ou une ligne Motion effacées, un pad de kit vidé, un effet retiré, un
plug-in remplacé, un nouveau découpage (rechop). L'en-tête nomme ce qui est
parti, avec les touches d'annulation à côté pendant 3 secondes. **SHIFT** +
**−** le ramène, les plug-ins avec leurs réglages.

![Effacé tout de suite, avec les touches d'annulation](../../images/screens/seqclear.png)

## Mute et solo

Le mute coupe une piste ou un pad ; le solo fait l'inverse, tu n'écoutes
que lui. Rien n'est effacé : tu le remets d'un geste.

Appuie sur **MUTE** pour activer le mode mute. Maintiens **MUTE** pour
n'être en mode mute que tant que tu le tiens.

- Sur une page de kit, les pads coupent des pads du kit.
- Sur les autres pages, les pads coupent des pistes.
- Sur la deuxième rangée du mixer (**PAD BANK**), les pads coupent des
  sous-mix et des bus.
- **SHIFT** + pad met en solo.
- **SHIFT** + **MUTE** réactive tout.

Les pads coupés s'allument en rouge. Les pads en solo s'allument en blanc.

Pendant qu'un clip joue avec **Mute quantize** activé (Settings >
**SEQ**), un mute ou un solo attend le prochain pas du **Q** du clip :
tes breaks tombent en rythme. Son pad clignote en attendant. Appuie de
nouveau sur le pad avant pour l'annuler. Avec **Mute quantize** désactivé,
le mute s'entend tout de suite. Arrêter la lecture applique tout mute
encore en attente.

Avec **Scenes** activé (Settings > **SEQ**), le mute d'une piste est gardé
dans la scène en cours. Lancer une scène remet le mute de chaque piste tel que
la scène l'a gardé, quand ses clips démarrent. Voir
[Les scènes](sequencing.md). Le solo et les mutes de pads de kit ne sont pas
gardés.

Le réglage **Mute** dans [Settings](settings.md) (**SEQ**) décide de ce que
fait un mute :

- **Audio** : la piste ou le pad se tait tout de suite, comme sur le MPC.
- **Notes** : la piste ou le pad ne joue plus de nouvelles notes. Ce qui
  sonne déjà résonne jusqu'au bout.

> **Pour aller plus loin :** en mode **Notes**, une piste MIDI envoie le
> Note Off de chaque note au moment prévu. Avec **SEQ RECORD** actif, les
> mutes de pads de kit sont enregistrés dans le clip. Voir
> [Le séquençage](sequencing.md) (**Motion**).

## Les lumières des pads

Les pads montrent ce que fait un appui sur la page :

- La couleur d'une piste : les notes ou les pads de la piste. Un pad de kit
  qui a sa propre couleur s'allume dans cette couleur (voir **COLOUR**).
- Blanc : le pad sélectionné, ou une fonction du panneau (par exemple
  pendant que **SHIFT** est maintenu).
- Rouge : coupé (mute), sur le point d'être effacé, ou en enregistrement.
- Plus c'est lumineux, plus c'est important : le pad sélectionné, la
  vélocité d'une note (la force de frappe, de 1 à 127), un clip en
  lecture.
- Un clignotement veut dire que le pad attend que son lancement démarre.

Tu peux passer les lumières des pads en blanc ou les éteindre, rendre leurs
couleurs plus fortes (**Pad colours** sur Vivid), et régler la
vitesse à laquelle un pad s'éteint après la fin de son son, dans
[Settings](settings.md) (**PADS**).

## Le light show

Maintiens **SAMPLE** et appuie sur **MUTE** pour activer ou couper le light
show. Toutes les lumières du panneau battent au tempo, et un pad que tu
frappes clignote en blanc. Les pads, les boutons et les pages marchent
normalement. Pendant le light show, maintiens **SAMPLE** et appuie sur
**−** / **+** pour choisir son style : **Pulse**, **Sweep**, **Chase**,
**Ripple** ou **Levels** (les pads affichent le mix comme un vumètre). Le
light show est éteint au démarrage de Perfect'OS.

---

Précédent : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md) · [Sommaire](../GUIDE.md) · Suivant : [Les pistes](tracks.md)
