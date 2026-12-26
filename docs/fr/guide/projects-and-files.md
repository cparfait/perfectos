# Projets et fichiers

Précédent : [MIDI et synchronisation](midi-and-sync.md) · [Sommaire](../GUIDE.md) · Suivant : [Beat-Train](beat-train.md)

**En bref :** un projet, c'est tout ton travail (clips, scènes, sons et
réglages)
rangé dans un fichier sur la carte SD, la petite carte mémoire glissée dans
le MPC. Perfect'OS enregistre ton projet tout seul pendant que tu travailles
(c'est l'autosave). Ce chapitre explique comment ouvrir, enregistrer et
nommer un projet, ouvrir les projets de l'appli d'origine du MPC, copier des
fichiers depuis un ordinateur et mettre à jour Perfect'OS.

Voir aussi le [glossaire](../glossaire.md) pour les mots **projet**,
**sample** et **kit**.

## La page Project

Appuie sur **SHIFT** + **Pad 16**.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**) : enregistre tout de suite le projet dans son fichier.
  Un projet qui n'a pas encore de fichier affiche **SAVE AS**. **SHIFT** +
  **B1** (**SAVE AS**) l'enregistre sous un nouveau nom ; l'ancien fichier
  reste tel qu'il était. **K3** (**FOLDER**) règle le dossier où il va (voir
  [Choisir le dossier](#choisir-le-dossier)).
- **B2** (**OPEN**) : la liste des projets.
- **B3** (**NEW**) : commence un nouveau projet (Perfect'OS demande
  d'abord). La question indique si le projet ouvert est d'abord enregistré
  ou si ses modifications sont perdues. **B3** (**NEW**) le démarre sans
  aucune piste et ouvre les types de pistes sur la piste 1. **B2** (**KIT**)
  le démarre avec un des kits d'usine du MPC sur la piste 1, pour que les
  pads jouent tout de suite. **B1** annule.

Tu peux aussi tourner l'encodeur pour en choisir une et appuyer dessus.

### Choisir le dossier

Quand tu donnes un nom à un projet pour l'enregistrer, **K3** (**FOLDER**)
règle où il va : **Projects** (tout en haut de `PerfectOS/Projects`), un
dossier qui s'y trouve, ou **New folder** (nouveau dossier). Il démarre sur le
dossier que montre la liste des projets. Si tu n'as pas encore ouvert la liste,
il démarre sur le dossier du projet ouvert.

![SAVE AS avec le dossier sur K3](../../images/screens/saveas.png)

Avec **New folder**, **B3** (**SAVE**) demande ensuite le nom du dossier, et y
enregistre le projet. Là, **B1** (**CANCEL**) n'enregistre rien.

### Un nom déjà pris

Quand un projet de ce dossier porte déjà ce nom, Perfect'OS demande :

![SAVE AS demande avant de remplacer un projet](../../images/screens/askreplace.png)

- **B1** (**CANCEL**) : revient au nom, pour le changer. Rien n'est enregistré.
- **B2** (**KEEP BOTH**) : enregistre avec un numéro après le nom (**Song 2**).
- **B3** (**REPLACE**) : enregistre par-dessus l'autre projet. Ses propres
  samples et boucles disparaissent aussi, et l'annulation (undo) ne peut pas
  les ramener. Pour le nom du projet ouvert lui-même, la touche affiche
  **SAVE**.

### Enregistrer

Perfect'OS enregistre le projet en arrière-plan, comme l'appli d'origine :
c'est l'**autosave** (enregistrement automatique). Trois secondes après ta
dernière action sur une commande, il écrit le projet dans son fichier, tant
que rien ne joue, n'enregistre ou ne fait de rendu (print). Un nouveau projet reçoit
son propre fichier la première fois : **Project 1**, **Project 2**, etc.

- La page Project affiche **SAVED** (enregistré), ou **UNSAVED** (non
  enregistré) jusqu'au prochain enregistrement.
- Pendant que le séquenceur joue, rien n'est enregistré. Arrête la lecture,
  et l'enregistrement suit.
- Un projet MPC que tu ouvres n'est pas enregistré en arrière-plan. Appuie
  sur **B1** (**SAVE AS**) pour lui donner son propre fichier.
- **B1** (**SAVE**) enregistre tout de suite, sans attendre l'enregistrement
  en arrière-plan.
- Dans le MENU (**GO**), la tuile **PROJECT** a un bord et un point orange
  tant que le projet a des modifications non enregistrées.
- L'écran Exit enregistre avant d'éteindre ou de quitter.
- **NEW** et **LOAD** d'un autre projet enregistrent d'abord le projet
  ouvert (**SAVES FIRST**). Un projet pas encore enregistré affiche
  **CHANGES LOST**, et **LOAD** demande d'abord.
- Les annulations (undo) et rétablissements (redo) ne sont pas enregistrés
  avec le projet.
- Pour garder un état antérieur, appuie sur **SHIFT** + **B1** (**SAVE AS**)
  avant de continuer.

Si la carte ne peut pas recevoir l'enregistrement (elle est pleine,
verrouillée ou retirée), rien n'est perdu :

- Le projet reste ouvert avec ses modifications et l'en-tête reste sur
  **UNSAVED**. Un projet sans modification reste enregistré comme avant. Un
  message dit pourquoi, par exemple **Unsaved · card full**, et la page Project
  l'explique en entier.
- L'enregistrement en arrière-plan réessaie toutes les dix secondes.
- **NEW**, **LOAD** et l'écran Exit ne continuent qu'une fois le projet
  enregistré. Un **SAVE** encore en cours est attendu lui aussi, même avec
  Autosave désactivé, avant toute question. Si la carte refuse, **NEW** et
  **LOAD** demandent : **B3** part sans les modifications, **B1** reste. Sur
  l'écran Exit, **POWER OFF** et **MPC APP** affichent alors **DISCARDS** :
  appuie une deuxième fois sur l'un d'eux pour partir sans enregistrer.
- Fais de la place sur la carte, puis appuie sur **B1** (**SAVE**).

Pour n'enregistrer que quand tu le décides, désactive **Autosave** : sur la
page Project, appuie sur **SHIFT** + **B2** (**AUTOSAVE**). Avec **SHIFT**
maintenu, la lumière de la touche est allumée tant que l'autosave est actif.
Le réglage est le même pour tous les projets. Un projet s'ouvre sur la piste
et la scène qui étaient sélectionnées à son dernier enregistrement. Il s'ouvre
aussi dans le mode où tu l'as enregistré : **SAMPLE**, ou **SEQ** (sur Scenes,
ou sur Clips avec **Scenes** désactivé). Changer de piste ou de mode n'est pas
une modification que l'autosave enregistre.

Avec **Autosave** désactivé :

- **B1** (**SAVE**) est le seul moyen d'écrire le projet dans son fichier.
- Pour revenir au dernier état enregistré, ouvre la liste, appuie sur le
  projet ouvert et choisis **REVERT** (**TO SAVED**). Perfect'OS demande
  d'abord : **B3** (**REVERT**) revient en arrière, **B1** annule.
- **NEW**, **LOAD** d'un autre projet et l'écran Exit n'enregistrent pas.
  Tant que le projet a des modifications, ils affichent **DISCARDS**
  (**LOAD** : **CHANGES LOST**), et **LOAD** demande d'abord.

L'en-tête affiche **UNSAVED** en orange tant que le projet a des
modifications.

> **Pour aller plus loin :** la découpe (chop) d'un sample est enregistrée
> dans le fichier WAV du sample, comme le MPC enregistre les tranches : les
> tranches, le type de chop et les coupes faites à la main. La découpe
> revient avec le sample dans n'importe quel projet.

![La liste des projets](../../images/screens/projectlist.png)

### La liste des projets

- Tourne l'encodeur pour te déplacer. **K1** fait des sauts, **K2** trie.
- Appuie sur l'encodeur ou sur **B3** pour ouvrir un dossier. **B1** revient
  en arrière. En haut de `PerfectOS/Projects`, **B1** remonte aux dossiers de
  la carte elle-même : tu peux ainsi charger un projet ou un kit rangé
  n'importe où sur la carte. Tout en haut de la carte, **B1** ferme la liste.
- **B2** passe de la carte au disque interne du MPC (**INTERNAL**). Le disque
  interne contient les projets de l'appli d'origine, son **Autosave**, et
  les **Demos** et **Kits** d'usine. Il est en lecture seule : ses projets
  proposent Load et Load kit.
- Push sur l'encodeur ou **B3** sur un projet ouvre sa fiche (sheet). Ses
  actions sont des cartes. Le projet ouvert propose Save, Save as new,
  Rename, Duplicate, Move to folder, New folder here, Open at start (une
  lumière après le mot est allumée quand il s'ouvre au démarrage) et
  Delete. Un autre projet propose d'abord Load et **Load kit** (sans les
  clips), qui charge son premier kit sur la piste sélectionnée, avec
  les [effets d'envoi](kits-and-sampling.md#les-effets-denvoi-dun-kit) que ses
  pads utilisent. Le
  tempo du projet prend alors celui du kit (voir
  [Le tempo d'un kit](kits-and-sampling.md#le-tempo-dun-kit)).
- Save (ou Load) est déjà choisi quand la fiche s'ouvre. Tourne l'encodeur
  pour choisir une autre carte et appuie dessus. **B1** ferme la fiche.
  Delete demande d'abord : **B3** (**DELETE**) supprime le fichier, **B1**
  annule. L'annulation (undo) ne peut pas le ramener.
- **ERASE** sur un projet demande de le supprimer, comme Delete. **SHIFT** +
  **ERASE** le duplique. Dans **STARRED** ou **RECENT**, **ERASE** retire le
  projet de la liste et garde son fichier.
- **SHIFT** + **B2** (**FIND**) trouve un projet par son nom (voir
  [Trouver un projet](#trouver-un-projet)).

> **Pour aller plus loin :** la liste s'ouvre sur le projet ouvert la
> première fois et après le chargement d'un projet, sinon là où tu l'as
> laissée. Un projet pas encore enregistré sur la carte l'ouvre tout en haut
> de la carte. Chaque disque garde son propre dossier et sa propre ligne.

![La fiche d'un projet](../../images/screens/filesheetscroll.png)

![Delete demande d'abord](../../images/screens/askdelete.png)

Pendant le chargement d'un projet, une fiche Loading montre la progression.
Le son baisse en fondu puis revient.

### Projets favoris et récents

Les deux premières lignes de `PerfectOS/Projects`, et du dossier racine de la
carte (après **SD card access**), sont **STARRED** et **RECENT**. Chacune
indique combien de projets elle contient. Un appui sur l'encodeur l'ouvre comme
un dossier ; **B1** revient en arrière.

![STARRED et RECENT en haut de la liste](../../images/screens/projectlisttop.png)

- **STARRED** : les projets marqués d'une étoile. **SHIFT** + **B3**
  (**STAR**) met une étoile au projet sous le curseur, ou la retire. La lumière
  de la touche est allumée sur un projet étoilé, et un projet étoilé montre une
  étoile dans tous les dossiers.
- **RECENT** : les 16 derniers projets ouverts ou enregistrés, du plus récent
  au plus ancien.

Un projet rangé dans un autre dossier affiche le nom de ce dossier. Un projet
que tu renommes ou déplaces reste dans les listes. Perfect'OS les garde dans
`PerfectOS/StarredProjects.txt` et `PerfectOS/RecentProjects.txt`.

### Trouver un projet

1. Dans la liste, appuie sur **SHIFT** + **B2** (**FIND**).
2. Tape une touche pour chaque lettre d'une partie du nom, comme sur la fiche
   Name : **3** **7** trouve Drive home et Night Drive. Les lettres trouvées
   sont soulignées dans la liste, et la liste raccourcit pendant que tu tapes.
   Les touches cherchent le début d'un mot. Si aucun mot ne commence ainsi,
   trois touches ou plus cherchent aussi à l'intérieur des mots. Les noms qui
   commencent par ces lettres viennent en premier. Si tu n'as rien tapé, le
   projet le plus récent est en premier.
3. Tourne l'encodeur, ou appuie sur le pad 1 ou 3, pour en choisir un.
   **FOLDER** montre où il se trouve. **−** et **+** avancent de cinq en cinq.
4. Appuie sur l'encodeur ou sur **B3** (**OPEN**). La fiche du projet s'ouvre
   avec Load déjà choisi : appuie encore pour le charger.

![FIND avec DR tapé](../../images/screens/projectfind.png)

Sur la carte, FIND cherche dans `PerfectOS/Projects` et dans le dossier
`MPC-Sample/Projects` de l'appli d'origine, sous-dossiers compris. Sur le
disque interne, il cherche là. **ERASE** efface une lettre, **SHIFT** +
**ERASE** les efface toutes, et **B1** (**CANCEL**) revient à la liste.

### Supprimer un projet

1. Ouvre la liste des projets : **SHIFT** + **Pad 16**, puis **B2**
   (**OPEN**).
2. Tourne l'encodeur jusqu'au projet.
3. Appuie sur **ERASE** : sa fiche s'ouvre sur Delete.
4. Appuie encore sur **ERASE** pour le supprimer.

La suppression est définitive : l'annulation (undo) ne ramène pas un
projet. Depuis l'ordinateur, c'est aussi possible sur la page web : onglet
**Fichiers**, dossier `PerfectOS/Projects`, puis supprime le fichier
`.mldp` du projet.

## Nommer

La fiche Name s'ouvre quand tu enregistres ou renommes un projet, un sample,
un son, une banque, un marqueur, une scène ou une piste.

![La fiche Name](../../images/screens/nameproject.png)

- Les pads sont le clavier d'un téléphone : **1** **2** **3** sur les pads 13 à
  15, **4** **5** **6** sur les pads 9 à 11, **7** **8** **9** sur les pads 5 à
  7 et **0** sur le pad 2. Tape chaque touche une seule fois par lettre : **3**
  **7** **8** **6** écrit Drum. Tu n'as pas besoin d'attendre entre deux
  touches.
- Le mot que tu tapes est souligné. `1/4` à droite du nom veut dire : le
  premier de quatre choix, c'est-à-dire les mots que donnent les mêmes touches,
  puis les autres lettres de la dernière touche. Le pad 3 (**›**) montre le
  suivant, le pad 1 (**‹**) le précédent.
- Si aucun mot ne convient, seule la dernière lettre est soulignée. Le pad 3 la
  change pour la lettre suivante de sa touche, le chiffre venant en dernier. Tu
  peux taper n'importe quel nom de cette façon.
- **0** tape une espace et termine le mot. **1** porte les signes `-` `_` `.`
  `&` `'` `(` `)` : tape-le, puis le pad 3 pour le signe suivant.
- Maintiens une touche pour son chiffre. Le pad 12 (**123**) passe aux
  chiffres, un par appui. Appuie de nouveau dessus (**ABC**) pour les lettres.
- Le pad 8 (**T9**) désactive et réactive T9. Il brille tant que T9 est activé.
  Avec T9 désactivé, tape de nouveau une touche pour changer sa lettre :
  **2** donne A, **2** **2** donne B, **2** **2** **2** donne C, puis 2. Pour
  deux lettres de la même touche, attends un instant ou appuie sur le pad 3
  entre les deux. Le reste du temps, les pads 1 et 3 déplacent le curseur. Les
  lettres tapées ainsi ne sont jamais changées en mot. FIND n'a pas de pad
  **T9**.
- Le pad 16 efface une lettre. Maintiens-le pour en effacer d'autres, puis des
  mots entiers. Reviens ainsi jusqu'à un mot pour le changer avec les pads 1
  et 3.
- Tant qu'un mot est souligné, **K1** (**WORD**) choisit parmi les mêmes mots,
  puis parmi des mots plus longs qui commencent pareil. Le reste du temps,
  **K1** (**SUGGEST**) choisit un nom tout prêt, par exemple le même nom avec
  le numéro suivant.
- Perfect'OS garde les mots des noms que tu enregistres et les propose en
  premier la fois d'après. Il trouve aussi des mots dans les noms de ton
  projet, de tes pistes, scènes, marqueurs et sons.
- Tourne l'encodeur pour déplacer le curseur.
- **K2**, ou **SHIFT** + encodeur, change le caractère sous le curseur.
- **ERASE** efface. **SHIFT** + **ERASE** vide le nom.
- **B2** change les majuscules : **Abc** (une majuscule au début de chaque mot),
  **ABC** ou **abc**. Le mot souligné change avec.
- **B3** (**SAVE**) ou Push sur l'encodeur enregistre. **B1** annule.

## Projets MPC Sample

Perfect'OS ouvre les projets de l'appli d'origine du MPC Sample (`.xpj`), où
qu'ils soient sur la carte. Quand la carte contient le dossier
`MPC-Sample/Projects` de l'appli d'origine, la liste des projets l'affiche
comme le dossier **MPC Sample**. Appuie sur **B2** (**INTERNAL**) pour les
projets du disque interne du MPC, avec les démos et les kits d'usine.

Leur fiche propose Load et Load kit. Load ouvre une copie. Le projet
d'origine n'est pas modifié. **SAVE AS** sur la page Project crée un projet
Perfect'OS (`.mldp`) avec ses propres copies des samples (voir
[Les samples d'un projet](#les-samples-dun-projet)).

- Chaque piste Drum devient une piste de kit. Chaque séquence du MPC
  devient le clip du même numéro, avec son tempo. Le nom d'une séquence devient
  le nom de la scène sur **Scenes** (un nom par défaut, comme *Sequence 01*,
  reste vide).
- Chaque clip garde la signature rythmique de sa séquence. Quand les séquences
  en ont des différentes, **BPM per clip** est activé, et avec un seul tempo
  global chaque clip a ce tempo.
- Le morceau (song) devient **Song** (voir [Song](song.md)) :
  - Chaque étape devient un clip sur chaque piste qui a des notes dans sa
    séquence. Une piste sans notes dans cette séquence n'y reçoit pas de
    clip.
  - Un clip dure la longueur de la séquence multipliée par ses répétitions.
    Les étapes se suivent à partir de la mesure 1.
  - Chaque étape reçoit un marqueur avec le nom de sa séquence, ou **SCENE** et
    son numéro.
- Les projets MPC 3 s'ouvrent de la même façon. Leurs pistes Keygroup
  deviennent des pistes keygroup, et leurs pistes Audio deviennent des
  pistes audio (voir [Pistes audio](audio-tracks.md)).
- Un projet MPC en mode Clip Matrix ouvre chaque rangée Clip Matrix comme une
  scène, avec son nom et ses clips : les clips audio deviennent des prises
  sur une piste audio, les clips drum et keygroup des clips Perfect'OS, chacun
  à sa longueur. Les pistes sur des plug-ins AIR sont toujours laissées de
  côté.
- Repris : zones des pads (regions), accordage (tune), volume, panoramique,
  type de lecture (play type), mono, mute group, enveloppe, boucle, Warp,
  filtre, et les pads à plusieurs couches (layers).
- Non repris : Pad FX, effets d'insert et envois (sends).

> **Pour aller plus loin, sur le morceau importé :** quand les séquences ont
> chacune leur tempo, la ligne de tempo change le tempo là où le tempo d'une
> étape diffère de celui de l'étape d'avant. Avec un seul tempo global, ou
> avec **Ignore Tempo** activé, le morceau n'a pas de ligne de tempo.
> Perfect'OS n'a qu'un seul morceau. Quand le projet contient plus d'un
> morceau avec des étapes, c'est le premier qui s'ouvre. Le message affiché
> après le chargement indique quand quelque chose a été laissé de côté.

## Les samples d'un projet

Un projet garde ses propres copies des samples qu'il joue, comme l'appli
d'origine. Chaque enregistrement copie les samples du projet dans un dossier
`<nom> Samples` à côté de son fichier `.mldp`, et le projet joue ces copies :
déplacer, renommer ou supprimer un pack de samples ne casse donc plus le
projet. Renommer, déplacer ou dupliquer un projet emmène ce dossier avec lui.

Un sample qu'aucun pad n'utilise plus est retiré du dossier à l'enregistrement
suivant. Après **Trim Sample**, le dossier ne contient que le fichier raccourci.
Si le fichier plus long était déjà dans le dossier, il y reste jusqu'au premier
enregistrement après la réouverture du projet, pour que **UNDO** puisse le
ramener.

Les instruments (`.sfz`, `.xpm`, `.sf2`) restent où ils sont : un projet les
lit sur la carte et ne les copie pas.

Un projet fait avec une version précédente, dont les samples ont bougé,
retrouve ses samples sur la carte par leur nom à l'ouverture, puis prend ses
copies à son prochain enregistrement. Cela prend un moment la première fois,
le temps des copies.

> **Pour aller plus loin :** les copies prennent de la place sur la carte.
> Le dossier `<nom> Samples` d'un projet peut être copié sur un ordinateur
> avec le projet ; c'est ce dossier qui rend le projet complet à lui seul.

## Une nouvelle carte

Un projet garde ses samples dans son dossier `<nom> Samples` : pour passer à
une nouvelle carte, copie les dossiers de l'ancienne carte vers la nouvelle
avec les mêmes noms, par exemple `PerfectOS/Projects`, `PerfectOS/Samples` et
`PerfectOS/Plugins`. Les projets retrouvent alors leurs copies, leurs
samples et leurs plug-ins au même endroit sur la nouvelle carte.

## Accès à la carte SD

Branche le MPC sur un ordinateur pour copier des fichiers vers la carte ou
depuis la carte, sans la sortir.

1. Relie le MPC à l'ordinateur avec un câble USB-C.
2. Ouvre la liste des projets (**SHIFT** + **Pad 16**, **B2**) et appuie
   sur l'encodeur sur **SD card access**, tout en haut.
3. La carte apparaît sur l'ordinateur comme un disque. Pendant ce temps,
   on dit que la carte est « prêtée » à l'ordinateur. Copie tes fichiers.
4. Éjecte le disque sur l'ordinateur. La carte revient toute seule au MPC
   (l'écran affiche **Ejected: it comes back now.**) et Perfect'OS relit
   ses projets et ses samples. Tu n'as rien à presser sur le MPC.

Perfect'OS ferme d'abord ses propres fichiers sur la carte : les pistes audio
et les pistes gelées sont donc muettes jusqu'au retour de la carte. Si autre
chose garde encore un fichier ouvert après 5 secondes, la page affiche
**IN USE**. Appuie sur **B1** et réessaie.

![SD card access](../../images/screens/cardaccess.png)

La carte revient aussi toute seule si tu débranches le câble USB-C pendant
qu'elle est prêtée. Éjecte quand même toujours le disque avant, pour ne pas
abîmer un fichier en cours de copie.

Tu peux aussi reprendre la carte depuis le MPC : appuie sur **B1**
(**EJECT**). Si l'ordinateur ne l'a pas encore lâchée, l'écran affiche
**Still mounted. Eject it there, or press B1 again.** Appuie de nouveau sur
**B1** : Perfect'OS demande **Eject anyway?**. **B3** la reprend quand même,
**B1** la laisse à l'ordinateur.

Pendant que la carte est prêtée, l'onglet **Fichiers** de la page web le dit
(« La carte est prêtée à l'ordinateur ») au lieu de parler d'une carte
absente.

## Partage de fichiers

Le partage de fichiers (SMB, le protocole des dossiers partagés en réseau)
est une deuxième façon d'accéder à la carte. Pendant que Perfect'OS tourne,
un ordinateur branché en USB-C peut aussi ouvrir la carte comme un disque
réseau. Perfect'OS continue de fonctionner et garde la carte.

1. Active-le dans **SETTINGS** > **SYSTEM** > **FILE SHARING**. Il est
   désactivé quand Perfect'OS est tout neuf.
2. Relie le MPC à l'ordinateur avec un câble USB-C.
3. Sur un Mac, choisis **PERFECTOS** sous **Réseau** (**Network**) dans la
   barre latérale du Finder, ou choisis **Aller** > **Se connecter au
   serveur** (**Go** > **Connect to Server**) et saisis
   **smb://perfectos.local**. Sur Windows, ouvre `\\192.168.155.1` dans
   l'Explorateur de fichiers.
4. Connecte-toi en **Invité** (**Guest**), ou saisis n'importe quel nom
   avec un mot de passe vide.
5. Ouvre **SD Card**. Copie tes fichiers.
6. Éjecte **SD Card** sur l'ordinateur quand tu as fini.

Toute personne qui utilise l'ordinateur peut lire et modifier tous les
fichiers de la carte tant que le partage est activé. Désactive-le quand tu as
fini. Tant que l'ordinateur a
**SD Card** ouvert, l'accès à la carte SD (SD card access) ne démarre pas ;
éjecte d'abord le disque sur l'ordinateur. Le partage de fichiers demande le
firmware MPC 1.3.0.12 ; avec le firmware 1.4, il ne démarre pas.

> **Pour aller plus loin :** pendant que la carte est montée sur
> l'ordinateur, les pads jouent toujours la piste
> sélectionnée, et **PLAY**, **STOP** et **MAIN VOLUME** marchent toujours.
> Les autres commandes attendent. L'audio USB et le MIDI USB continuent de
> marcher. Si tu appuies sur **B1** avant d'éjecter le disque, la page
> affiche **STILL MOUNTED**. Appuie encore sur **B1** et Perfect'OS demande
> s'il faut éjecter quand même.

## Les fichiers sur la carte

| Dossier | Contenu |
| --- | --- |
| `autorun/` | Perfect'OS lui-même. N'y touche pas. |
| `PerfectOS/Samples/` | Tes samples. Perfect'OS y écrit `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (programmes créés par l'auto-sampleur) et `Stems/` (les stems d'un sample). Perfect'OS y copie aussi les deux boucles des leçons, **Lesson Drum Loop** et **Lesson Stems Loop**. |
| `PerfectOS/Projects/` | Les projets (`.mldp`), et les dossiers `Loops`, `Prints` et `Audio` de chaque projet |
| `PerfectOS/Mixdowns/` | Les mixdowns (mix finaux) des morceaux |
| `PerfectOS/Stems/` | Les stems d'un morceau |
| `PerfectOS/MIDI/` | Les fichiers MIDI exportés |
| `PerfectOS/MPC 3/` | Les projets MPC 3 exportés depuis Song |
| `PerfectOS/Ableton/` | Les Live Sets Ableton exportés depuis Song, un dossier chacun |
| `PerfectOS/Progressions/` | Les progressions d'accords que tu crées |
| `PerfectOS/Sounds/` | Les sons que tu enregistres |
| `PerfectOS/Cache/` | Les samples d'instruments décodés, et les longs samples MP3, FLAC, Ogg et AIFF convertis en WAV. Tu peux le supprimer sans risque : Perfect'OS les refait. |
| `PerfectOS/Plugins/` | Les plug-ins VST3, LV2, CLAP et VST2, dont ceux que Perfect'OS fournit et y copie au démarrage (voir [Plug-ins](plug-ins.md#les-effets-hs-fournis-hs-effects)) |
| `PerfectOS/Plugin Data/` | Les réglages et presets des plug-ins |
| `PerfectOS/iPhone/` | Ce qui associe le sampleur à un iPhone pour utiliser son internet. Supprime-le pour oublier tous les téléphones. |
| `PerfectOS/Schwung/` | Les modules Schwung, leurs presets et ce qu'ils enregistrent (voir [Où les modules rangent leurs fichiers](plug-ins.md#où-les-modules-rangent-leurs-fichiers)) |
| `PerfectOS/Crashes/` | Les rapports de plantage, un fichier par plantage (voir [Quitter et dépanner](exit-and-troubleshooting.md)) |
| `PerfectOS/Quest/` | Tes scores dans [MPC Quest](basics.md#mpc-quest). Ses exports vont dans `PerfectOS/Samples/Quest/`. |
| `PerfectOS/SysEx/` | Les fichiers `.syx` pour les pistes MIDI |
| `PerfectOS/settings` | Les réglages de Perfect'OS |

Perfect'OS ne crée aucun autre dossier en haut de la carte.

> **Pour aller plus loin :** les dossiers `Samples/` et `SysEx/` placés en
> haut de la carte, là où les anciennes versions les rangeaient, sont
> toujours lus. Déplace le contenu de `Samples/` dans `PerfectOS/Samples`, et
> les projets retrouveront leurs samples au nouvel endroit.

## La page web

Pendant que Perfect'OS tourne, relie le MPC à un ordinateur en USB-C et
ouvre **http://perfectos.local** (ou **http://192.168.155.1**) dans un
navigateur. Pendant qu'un Mac partage son internet avec le sampleur, seul
**http://perfectos.local** s'ouvre (voir
[Partager l'internet de ton ordinateur](plug-ins.md#partager-linternet-de-ton-ordinateur)).

**Démarrer**, en haut de la page d'accueil, mène à l'essentiel : trois
cartes (Beat-Train, Morceau → Kit, Premiers pas) et le **projet ouvert sur la
MPC**, avec son nom et s'il a des changements non enregistrés. **Nouveau
projet** en ouvre un neuf (avec le kit d'usine sur la piste 1),
**Enregistrer** sauvegarde celui en cours, **Ouvrir…** liste les projets de
la carte. Avant de quitter un projet qui a des changements, la page demande :
**Enregistrer d'abord**, **Continuer sans enregistrer** ou **Annuler**. Le
lien **Fiche d'une page** ouvre le mémo à imprimer.

La page parle treize langues : choisis la tienne dans la liste en haut à
droite, sous son drapeau : le navigateur s'en souvient pour la prochaine fois.
Le manuel suit la langue choisie ; les Premiers pas n'existent qu'en français.
Ce guide donne les noms de la page en français, avec les noms anglais entre
parenthèses.

La page a ces onglets :

- **Appareil** (Device) : en haut, la **Version** de Perfect'OS qui tourne,
  la place libre sur la **Carte SD** et le nombre de **Plug-ins**. Dessous,
  l'**écran du MPC en direct** (environ six images par seconde, seulement
  pendant que la page est affichée). Dépose un zip de version de Perfect'OS
  sur **Mise à jour** (Update) et clique sur **Envoyer** (Send) (voir
  [Mettre à jour Perfect'OS](#mettre-à-jour-perfectos)), ou le fichier
  `-mpc-sample.zip` d'un plug-in sur **Plug-ins** et clique sur
  **Installer** (Install) (voir [Plug-ins](plug-ins.md)). **Installés**
  liste les plug-ins de `PerfectOS/Plugins`.
- **Fichiers** (Files) : les dossiers de la carte. Écoute les fichiers audio
  dans le navigateur, télécharge des fichiers, envoie des fichiers (avec
  **Envoyer** ou en les déposant sur la liste), crée des dossiers avec
  **Dossier**, et supprime des fichiers ou des dossiers. Le navigateur
  demande confirmation avant de supprimer. Un envoi ne remplace jamais un
  fichier du même nom. Le dossier `autorun` n'est pas affiché. Pour envoyer
  un kit entier, voir juste après.
- **Plus de plug-ins** (Get more) : la liste de plug-ins d'Ellic Studio et le
  catalogue de modules de Schwung. Installe-les, mets-les à jour et
  supprime-les sur la carte (voir
  [Obtenir d'autres plug-ins](plug-ins.md#obtenir-dautres-plug-ins) et
  [Modules Schwung](plug-ins.md#modules-schwung)).
- **Premiers pas** et **Manuel** (Manual) : le parcours pas à pas (avec le
  démarrage rapide) et ce guide, avec une recherche. Ils marchent sans
  connexion internet.

Les envois attendent tant que la carte est prêtée à l'ordinateur avec SD
card access. Quand Perfect'OS s'arrête, la page web d'origine du MPC
revient.

> **Pour aller plus loin :** deux autres adresses existent.
> **perfectos.local/mirror** montre l'écran du MPC en grand, pour une vidéo
> ou OBS (voir [Screen Mirror](settings.md#screen-mirror)).
> **perfectos.local/storage** affiche, en texte brut (JSON), ce que le MPC sait de
> ses disques et de la carte. Elle sert à comprendre pourquoi la carte n'est
> pas trouvée, par exemple pour un rapport de problème.

### Envoyer un kit MPC depuis la page web

Dans l'onglet **Fichiers**, ouvre le dossier où ranger le kit (par exemple
**PerfectOS › Samples**), puis :

- **Dossier de kit** : choisis le dossier du kit sur l'ordinateur. Il est
  recréé tel quel, sous-dossiers compris (programmes `.xpm`, samples, une
  extension MPC dézippée…).
- ou **glisse le dossier** directement sur la liste des fichiers ;
- ou envoie le **.zip** du kit : la page propose de le décompresser sur place
  (**Annuler** l'envoie tel quel).
- ou envoie une **extension MPC (.xpn)**, ou plusieurs à la fois : la page
  propose de les installer, chacune dans un dossier à son nom, avec sa
  pochette (**Annuler** les envoie telles quelles).
  Une extension protégée (chiffrée) part telle quelle : sur le MPC,
  sélectionne-la dans le navigateur (**SAMPLE SELECT**) et appuie sur
  l'encodeur pour l'installer.

Les fichiers cachés de macOS (`._…`, `__MACOSX`) sont laissés de côté. Sur le
MPC, le kit apparaît ensuite dans le navigateur (**SAMPLE SELECT**).

### Un adaptateur Ethernet USB

Un adaptateur Ethernet USB met le sampleur sur ton réseau et en ligne :
**Get more**, sur le sampleur et sur la page web, télécharge sans ordinateur,
et n'importe quel ordinateur, téléphone ou tablette du réseau peut ouvrir la
page web.

1. Branche l'adaptateur sur un hub USB alimenté, et le hub sur le port USB-C du
   sampleur. Le port ne fournit pas de courant.
2. Relie l'adaptateur à ta box (routeur) avec un câble réseau.
3. Dans **Settings** > **SYSTEM**, mets **USB HOST** sur **On**.
4. Attends que **NETWORK** affiche une adresse. Appuie sur l'encodeur dessus :
   la page affiche l'adresse et un **PIN**.
5. Ouvre **http://perfectos.local**, ou **http://** suivi de cette adresse, sur
   un appareil du même réseau, et tape le PIN.

![NETWORK : l'adresse et le PIN](../../images/screens/network.png)

Le navigateur reste connecté jusqu'à ce que le sampleur redémarre ou que tu
appuies sur **B3 NEW PIN**. Le PIN change à chaque démarrage. Après cinq PIN
faux, personne ne peut se connecter pendant une minute.

La page est en HTTP simple, sans chiffrement : quelqu'un qui peut lire le
trafic de ton réseau peut aussi lire le PIN. Utilise l'adaptateur sur un réseau
de confiance.

Tant que USB HOST est sur On, l'audio USB, le MIDI et le partage de fichiers
avec un ordinateur sont coupés. Essayé avec un adaptateur Realtek (pilote
`r8152`) sur le firmware 1.3.

### L'internet d'un iPhone

Un iPhone qui partage son internet par USB (**Partage de connexion**,
**Personal Hotspot**) met le sampleur en ligne sans box ni ordinateur. Les
téléchargements utilisent les données mobiles du téléphone.

1. Branche un hub USB alimenté sur le port USB-C du sampleur, et l'iPhone sur
   le hub, avec son propre câble. Un iPhone branché directement sur le sampleur
   ne marche pas : le port ne fournit pas de courant.
2. Dans **Settings** > **SYSTEM**, mets **USB HOST** sur **On**.
3. Sur l'iPhone, ouvre **Réglages** > **Partage de connexion** (**Settings** >
   **Personal Hotspot**) et active **Autoriser d'autres utilisateurs**
   (**Allow Others to Join**).
4. Quand **NETWORK** affiche **Tap Trust on the iPhone**, déverrouille le
   téléphone, touche **Se fier** (**Trust**) et tape son code. Le sampleur s'en
   souvient : la fois suivante, le téléphone se connecte tout seul.
5. Attends que **NETWORK** affiche une adresse.

**Turn on Personal Hotspot** veut dire que l'étape 3 manque. Si tu as touché
**Ne pas se fier** (**Don't Trust**), débranche le téléphone et rebranche-le.

La page web demande le **PIN** ici aussi, comme avec un adaptateur Ethernet
USB. Avec les deux sur le hub, Perfect'OS affiche l'adresse de l'adaptateur.

La carte se souvient du téléphone, dans `PerfectOS/iPhone` : tu ne touches donc
**Se fier** qu'une fois. Les fichiers de ce dossier sont des clés du téléphone :
supprime le dossier avant de donner la carte à quelqu'un d'autre.

## D'un morceau à un kit, sur la page web

L'onglet **Morceau → Kit** de la page web fait d'un morceau (MP3, WAV,
FLAC, Ogg, AIFF ou M4A, 10 minutes au plus) ses quatre stems et un kit de
batterie de 16 pads, sauvegardé comme banque sur la carte.

1. Ouvre **perfectos.local**, onglet **Morceau → Kit**.
2. Choisis le morceau et donne un nom au kit (sinon, celui du fichier).
3. **Séparer sur** : **ce PC** (par défaut) ou **la MPC**.
4. **Envoyer et créer le kit**. La barre dit où il en est.

**Sur ce PC**, c'est le navigateur qui sépare le morceau, avec le
processeur de l'ordinateur : le même moteur que la MPC (Spleeter), mais
quelques secondes par minute de morceau. La première fois, la page charge
le modèle de séparation depuis la carte (78 Mo) et le garde ensuite. Les
quatre stems sont envoyés au MPC, qui découpe le kit. Garde la page ouverte
jusqu'à la fin.

**Sur la MPC**, le morceau va dans `PerfectOS/Samples/Imports` et la machine
le sépare elle-même : environ une minute par minute de morceau, trois fois
plus avec **Meilleure qualité**. Tu peux fermer la page et continuer à jouer
pendant ce temps.

**Ce que tu obtiens :**

- Les quatre stems dans `Samples/Stems` : `<nom> DRUMS`, `BASS`, `MUSIC`
  et `VOCALS`.
- Les sons du kit dans `Samples/Song Kits/<nom>` : les coups de la piste de
  batterie, triés par leur son : pour chaque type, d'abord le son qui revient
  le plus dans le morceau.
- Une banque dans `Samples/Banks`, nommée `<nom> <tempo> BPM` : la banque A
  est le kit avec la grosse caisse sur le pad 1 (1 grosse caisse, 2 caisse
  claire, 3 charleston, 4 cymbale, 5 tom, 6 deuxième caisse claire,
  7 charleston ouvert, 8 tom basse, 9 à 16 d'autres variantes), la banque B
  les quatre stems sur les pads 1 à 4, la banque C le même kit trié (1-2
  grosses caisses, 3-4 et 8 caisses claires, 5-6 charleston fermé, 7 ouvert),
  la banque G le kit rangé comme Beat-Train (1 caisse claire, 2 charleston,
  3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse), les banques D, E et F 16 chops de la basse, de la musique et des voix, mesure
  par mesure sur le tempo (une piste presque muette n'a pas de banque).
  Ouvre-la depuis le navigateur de samples, dossier **Banks**, comme une
  banque que tu as sauvegardée : la fiche LOAD KIT met chaque banque à sa
  place (A à G).
  Le tempo de son nom règle celui du projet.

La page montre les 16 pads : clique-les pour écouter chaque son. **Télécharger
le kit (.zip)** récupère les sons du kit sur l'ordinateur, et chaque stem a son
lien de téléchargement. Les kits déjà créés sont listés en bas de la page.

**Charger sur la MPC.** Ce bouton, sous les pads ou dans la liste des kits,
ouvre sur la MPC un nouveau projet avec le kit sur la piste 1 : toutes ses
banques à leur place (A le kit, B les stems, C le kit façon MPC, D à F les
chops), sans passer par le navigateur ni LOAD KIT. Le projet prend le nom du
kit et le tempo de sa banque. Si le projet ouvert sur la MPC a des changements
non enregistrés, la page demande d'abord : **Enregistrer puis charger**,
**Charger sans enregistrer** ou **Annuler**.

**Recadrer un son du kit.** Clique un pad : sa forme d'onde s'ouvre dans la
piste de batterie, autour du coup. Glisse le trait vert (début) et le trait
rouge (fin), écoute avec **Écouter la découpe**, puis **Enregistrer** : la MPC
redécoupe le son dans la piste de batterie et remplace le fichier. Sur la MPC,
recharge la banque pour entendre le nouveau son.

**Beat-Train.** Chaque kit crée aussi un morceau dans `BeatTrain/Songs/<nom>` :
sa partition de batterie (4 niveaux) tirée des coups de la piste de batterie,
les quatre stems comme son, et un dossier `sounds` avec les sons du kit pour
chaque pad. **Jouer dans Beat-Train** ouvre la page du jeu (voir [Beat-Train](beat-train.md)). Pour
un kit créé avant, **Créer pour Beat-Train** dans la liste le fabrique.

**Supprimer un kit.** **Supprimer**, dans la liste, montre d'abord tout ce qui
partira de la carte (les sons du kit, sa banque, ses quatre stems et son morceau
Beat-Train), puis le supprime si tu confirmes. On ne peut pas l'annuler.

Le MPC ne sépare qu'une chose à la fois : pendant un STEMS sur la machine, la
page attend qu'il finisse.

## Mettre à jour Perfect'OS

1. Télécharge le zip de la nouvelle version
   (`PerfectOS-MPC-Sample-<version>.zip`). Ne le décompresse pas.
2. Copie le zip à la racine (tout en haut) de la carte, avec **SD card
   access** ou un lecteur de cartes. Ou envoie-le depuis un navigateur : avec
   le MPC relié à l'ordinateur en USB-C, ouvre **http://perfectos.local** (ou
   **http://192.168.155.1**), dépose le zip sur **Mise à jour** (Update)
   dans l'onglet **Appareil** et clique sur **Envoyer** (Send).
3. Quand la lecture est arrêtée, Perfect'OS demande **Update to
   <version>?**. Il ne le propose que pour une version plus récente que
   celle qui tourne. Appuie sur **B3** (**INSTALL**). Pour garder cette version
   pour l'instant, appuie sur **B1** (**LATER**). Perfect'OS redemande après
   SD card access ou au prochain démarrage.
4. Perfect'OS enregistre le projet, vérifie le zip, l'écrit sur la carte et
   redémarre. L'en-tête affiche alors **Updated to <version>**. Perfect'OS
   supprime le zip de la carte.

![Question de mise à jour](../../images/screens/updateask.png)

Perfect'OS ne propose que les versions officielles. Un zip modifié, ou qui
ne vient pas de la page des versions (releases) de Perfect'OS, est ignoré.
Si la mise à jour échoue (par exemple parce que la carte est pleine),
l'écran affiche la raison et rien n'est changé. Appuie sur **B1** pour le
fermer.

### Mise à jour avec un menu de démarrage (SampleBoot)

La mise à jour marche de la même façon si Perfect'OS démarre depuis un menu
de démarrage comme SampleBoot (voir
[Passer à un autre système](exit-and-troubleshooting.md#passer-à-un-autre-système-other-os)).
Envoie le zip par la page web, ou copie-le à la racine de la carte, puis
réponds **B3** (**INSTALL**) comme d'habitude.

Perfect'OS se met à jour là où il démarre : à la racine de la carte
(`autorun/perfectos`), ou dans son dossier du menu de démarrage (par exemple
`autorun/mods/PerfectOS/perfectos`). Dans ce cas, les fichiers du menu
(`autorun.sh`, `autorun.json`, `autorun.check`) ne sont pas touchés : le
menu reste en place et les autres systèmes aussi.

> **Pour aller plus loin :** la version précédente reste sur la carte, dans
> `autorun/perfectos.prev` (avec un menu de démarrage : `perfectos.prev`, à
> côté du dossier `perfectos` de Perfect'OS). La version 0.1.0 ne peut pas se mettre à jour de
> cette façon. Pour passer de la 0.1.0 à une version plus récente, installe
> la nouvelle version à la main, comme expliqué dans
> [Install](../../../README.md#install).

---

Précédent : [MIDI et synchronisation](midi-and-sync.md) · [Sommaire](../GUIDE.md) · Suivant : [Beat-Train](beat-train.md)
