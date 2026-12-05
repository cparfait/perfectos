# Projets et fichiers

Précédent : [MIDI et synchronisation](midi-and-sync.md) · [Sommaire](../GUIDE.md) · Suivant : [Réglages](settings.md)

**En bref :** un projet, c'est tout ton travail (séquences, sons et réglages)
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

- **B1** (**SAVE AS**) : enregistre le projet sous un nouveau nom. L'ancien
  fichier reste tel qu'il était.
- **B2** (**OPEN**) : la liste des projets.
- **B3** (**NEW**) : commence un nouveau projet (Perfect'OS demande
  d'abord). La question indique si le projet ouvert est d'abord enregistré
  ou si ses modifications sont perdues. **B3** (**NEW**) le démarre sans
  aucune piste et ouvre les types de pistes sur la piste 1. **B2** (**KIT**)
  le démarre avec un des kits d'usine du MPC sur la piste 1, pour que les
  pads jouent tout de suite. **B1** annule.

Tu peux aussi tourner l'encodeur pour en choisir une et appuyer dessus.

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
- L'écran Exit enregistre avant d'éteindre ou de quitter.
- Les annulations (undo) et rétablissements (redo) ne sont pas enregistrés
  avec le projet.
- Pour garder un état antérieur, appuie sur **B1** (**SAVE AS**) avant de
  continuer.

Pour n'enregistrer que quand tu le décides, désactive **Autosave** dans
[Réglages](settings.md) (**SEQ**). Alors :

- **B1** affiche **SAVE** et écrit le projet dans son fichier. Un projet qui
  n'a pas encore de fichier garde **SAVE AS**.
- **SHIFT** + **B1** (**SAVE AS**) l'enregistre sous un nouveau nom.
- Pour revenir au dernier état enregistré, ouvre la liste, appuie sur le
  projet ouvert et choisis **REVERT** (**TO SAVED**). Appuie encore pour
  confirmer.
- **NEW**, **LOAD** d'un autre projet et l'écran Exit n'enregistrent pas.
  Tant que le projet a des modifications, ils affichent **DISCARDS**
  (**LOAD** : **CHANGES LOST**), et **LOAD** redemande une fois.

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
  Rename, Duplicate, Move to folder, New folder here, Open at start et
  Delete. Un autre projet propose d'abord Load et **Load kit** (sans les
  patterns), qui charge son premier kit sur la piste sélectionnée. Le
  tempo du projet prend alors celui du kit (voir
  [Le tempo d'un kit](kits-and-sampling.md#le-tempo-dun-kit)).
- Save (ou Load) est déjà choisi quand la fiche s'ouvre. Tourne l'encodeur
  pour choisir une autre carte et appuie dessus. **B1** ferme la fiche.
  Delete affiche **PRESS AGAIN** : appuie une fois de plus pour supprimer.
- **ERASE** sur un projet ouvre sa fiche sur Delete. Appuie encore sur
  **ERASE** pour le supprimer. **SHIFT** + **ERASE** le duplique.

> **Pour aller plus loin :** la liste s'ouvre sur le projet ouvert la
> première fois, puis là où tu l'as laissée. Un projet pas encore enregistré
> sur la carte l'ouvre tout en haut de la carte. Chaque disque garde son
> propre dossier et sa propre ligne.

![La fiche d'un projet](../../images/screens/filesheetscroll.png)

Pendant le chargement d'un projet, une fiche Loading montre la progression.
Le son baisse en fondu puis revient.

## Nommer

La fiche Name s'ouvre quand tu enregistres ou renommes un projet, un sample,
un son, une banque, un marqueur, une séquence ou une piste.

![La fiche Name](../../images/screens/nameproject.png)

- Les pads tapent comme les touches d'un téléphone. Chaque pad affiche la
  lettre qu'il tapera ensuite. Le pad 14 tape une espace, le pad 15 passe aux
  chiffres, le pad 16 efface.
- Tourne l'encodeur pour déplacer le curseur. **K1** choisit un nom
  suggéré.
- **K2**, ou **SHIFT** + encodeur, change le caractère sous le curseur.
- **ERASE** efface. **SHIFT** + **ERASE** vide le nom.
- **B2** passe des majuscules aux minuscules.
- **B3** (**SAVE**) ou Push sur l'encodeur enregistre. **B1** annule.

## Projets MPC Sample

Perfect'OS ouvre les projets de l'appli d'origine du MPC Sample (`.xpj`), où
qu'ils soient sur la carte. Quand la carte contient le dossier
`MPC-Sample/Projects` de l'appli d'origine, la liste des projets l'affiche
comme le dossier **MPC Sample**. Appuie sur **B2** (**INTERNAL**) pour les
projets du disque interne du MPC, avec les démos et les kits d'usine.

Leur fiche propose Load et Load kit. Load ouvre une copie. Le projet
d'origine n'est pas modifié. **SAVE AS** sur la page Project crée un projet
Perfect'OS (`.mldp`) qui joue les samples là où ils sont.

- Chaque piste Drum devient une piste de kit. Chaque séquence devient le
  pattern du même numéro, avec son tempo. Le nom d'une séquence devient son
  nom sur **Sequences** (un nom par défaut, comme *Sequence 01*, reste
  vide).
- Le morceau (song) devient **Song** (voir [Song](song.md)) :
  - Chaque étape devient un clip sur chaque piste qui a des notes dans sa
    séquence. Une piste sans notes dans cette séquence n'y reçoit pas de
    clip.
  - Un clip dure la longueur de la séquence multipliée par ses répétitions.
    Les étapes se suivent à partir de la mesure 1.
  - Chaque étape reçoit un marqueur avec le nom de sa séquence, ou **SEQ** et
    son numéro.
- Les projets MPC 3 s'ouvrent de la même façon. Leurs pistes Keygroup
  deviennent des pistes keygroup, et leurs pistes Audio deviennent des
  pistes audio (voir [Pistes audio](audio-tracks.md)).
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

## Une nouvelle carte

Un projet joue ses samples là où ils sont sur la carte. Il n'en garde aucune
copie. Pour passer à une nouvelle carte, copie les dossiers de l'ancienne
carte vers la nouvelle avec les mêmes noms, par exemple `PerfectOS/Projects`,
`PerfectOS/Samples` et `PerfectOS/Plugins`. Les projets et les fichiers de
banques retrouvent alors leurs samples et leurs plug-ins au même endroit sur
la nouvelle carte.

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

1. Relie le MPC à l'ordinateur avec un câble USB-C.
2. Sur un Mac, choisis **PERFECTOS** sous **Réseau** (**Network**) dans la
   barre latérale du Finder, ou choisis **Aller** > **Se connecter au
   serveur** (**Go** > **Connect to Server**) et saisis
   **smb://perfectos.local**. Sur Windows, ouvre `\\192.168.155.1` dans
   l'Explorateur de fichiers.
3. Connecte-toi en **Invité** (**Guest**), ou saisis n'importe quel nom
   avec un mot de passe vide.
4. Ouvre **SD Card**. Copie tes fichiers.
5. Éjecte **SD Card** sur l'ordinateur quand tu as fini.

Le partage de fichiers reste activé jusqu'à ce que tu le désactives dans
**SETTINGS** > **AUDIO** > **File sharing**. Tant que l'ordinateur a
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
| `PerfectOS/Plugins/` | Les plug-ins VST3, LV2, CLAP et VST2, dont `HS Effects.clap` que Perfect'OS y copie au démarrage (voir [Plug-ins](plug-ins.md#les-effets-hs-fournis-hs-effects)) |
| `PerfectOS/Plugin Data/` | Les réglages et presets des plug-ins |
| `PerfectOS/Crashes/` | Les rapports de plantage, un fichier par plantage (voir [Quitter et dépanner](exit-and-troubleshooting.md)) |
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
navigateur.

La page parle cinq langues : **FR**, **EN**, **DE**, **IT** et **ES**, en
haut à droite. Clique sur une langue pour changer : le navigateur s'en
souvient pour la prochaine fois. Le manuel n'existe qu'en français et en
anglais. Ce guide donne les noms de la page en français, avec les noms
anglais entre parenthèses.

La page a cinq onglets :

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
- **Premiers pas**, **Démarrage** (Quickstart) et **Manuel** (Manual) : le
  parcours pas à pas, le guide de démarrage rapide et ce guide. Ils marchent
  sans connexion internet.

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

## Beat-Train sur la page web

L'onglet **Beat-Train** de la page web transforme les pads du MPC en
batterie de jeu de rythme. Le morceau joue sur l'ordinateur, les notes
défilent à l'écran, et tu les frappes sur les pads au bon moment.

1. Relie le MPC à l'ordinateur en USB-C, Perfect'OS allumé, et ouvre
   **perfectos.local**, onglet **Beat-Train**.
2. Frappe quelques pads : le schéma des pads s'allume et le voyant dit
   **Pads : connectés**.
3. Choisis un morceau, puis **Jouer**. Trois secondes de décompte, et c'est
   parti.

**Le morceau démo.** Perfect'OS arrive avec « Le Cercle » de Cris Tof, prêt
à jouer : son morceau Beat-Train, ses stems (`PerfectOS/Samples/Stems`) et
son kit, la banque **Le Cercle** à charger avec **LOAD KIT** (banque A rangée
comme Beat-Train). Ils sont copiés une seule fois sur la carte au premier
démarrage : si tu les supprimes, ils ne reviennent pas.

**Les pads**, comme dans l'appli Beat-Train : pad 1 la caisse claire (rouge),
2 le charleston (jaune), 3 le tom (bleu), 4 la cymbale (vert), 5 la grosse
caisse (la barre orange qui traverse l'écran), 8 le tom basse (vert aussi).
Les autres pads ne jouent pas de note.

**Les morceaux** viennent du dossier `BeatTrain/Songs` de la carte, un
dossier par morceau, au format ouvert `song.ini` + `notes.mid` + fichiers
`.ogg` (celui de Clone Hero). Les mêmes morceaux marchent dans le système
BeatTrain du menu de démarrage. Le jeu lit la partie **PART DRUMS** du
`notes.mid`.

**Réglages :**

- **Difficulté** : Expert, Difficile, Moyen ou Facile, si le morceau les a.
- **Vitesse de défilement** : plus vite, les notes sont plus espacées.
- **Décalage audio** : si tes frappes tombent toujours un peu tôt ou tard,
  décale ici, par pas de 5 ms.
- **Couper la batterie du morceau** : le fichier `drums.ogg` se tait, c'est
  toi qui joues la batterie.
- **Sons des pads** : quand le morceau a un dossier `sounds` (un son par
  couleur : `kick`, `red`, `yellow`, `blue`, `orange`, `green`, comme ceux
  de Beat-Train et de Trackyard), l'ordinateur joue le bon son à chaque
  frappe.
- **Supprimer**, à côté de **Jouer**, efface le dossier du morceau de la
  carte, après confirmation.

Chaque frappe est jugée **Perfect** (à 45 ms près), **Bien** (90 ms) ou
**Juste** (150 ms). Une note passée sans frappe est **Ratée** et remet la
série à zéro. Toutes les 10 notes réussies d'affilée, le multiplicateur
monte, jusqu'à x4. Le meilleur score de chaque morceau reste dans le
navigateur.

Le MPC joue aussi les sons de ses pads pendant la partie : charge la banque
du kit (sa banque A est rangée comme Beat-Train), ou baisse le volume du MPC
pour n'entendre que l'ordinateur. Sans MPC, le clavier joue aussi : Espace pour la
grosse caisse, D F J K pour les couleurs.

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
  est le kit rangé comme Beat-Train (1 caisse claire, 2 charleston, 3 tom,
  4 cymbale, 5 grosse caisse, 6 deuxième caisse claire, 7 charleston ouvert,
  8 tom basse, 9 à 16 d'autres variantes), la banque B les quatre stems sur
  les pads 1 à 4, la banque C le même kit rangé façon MPC (1-2 grosses
  caisses, 3-4 et 8 caisses claires, 5-6 charleston fermé, 7 ouvert), les
  banques D, E et F 16 chops de la basse, de la musique et des voix, mesure
  par mesure sur le tempo (une piste presque muette n'a pas de banque).
  Ouvre-la depuis le navigateur de samples, dossier **Banks**, comme une
  banque que tu as sauvegardée : la fiche LOAD KIT met chaque banque à sa
  place (A à F).
  Le tempo de son nom règle celui du projet.

La page montre les 16 pads : clique-les pour écouter chaque son. **Télécharger
le kit (.zip)** récupère les sons du kit sur l'ordinateur, et chaque stem a son
lien de téléchargement. Les kits déjà créés sont listés en bas de la page.

**Recadrer un son du kit.** Clique un pad : sa forme d'onde s'ouvre dans la
piste de batterie, autour du coup. Glisse le trait vert (début) et le trait
rouge (fin), écoute avec **Écouter la découpe**, puis **Enregistrer** : la MPC
redécoupe le son dans la piste de batterie et remplace le fichier. Sur la MPC,
recharge la banque pour entendre le nouveau son.

**Beat-Train.** Chaque kit crée aussi un morceau dans `BeatTrain/Songs/<nom>` :
sa partition de batterie (4 niveaux) tirée des coups de la piste de batterie,
les quatre stems comme son, et un dossier `sounds` avec les sons du kit pour
chaque pad. **Jouer dans Beat-Train** ouvre la page du jeu. Pour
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

Précédent : [MIDI et synchronisation](midi-and-sync.md) · [Sommaire](../GUIDE.md) · Suivant : [Réglages](settings.md)
