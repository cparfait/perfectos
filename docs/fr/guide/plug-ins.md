# Plug-ins

Précédent : [Kits et sampling](kits-and-sampling.md) · [Sommaire](../GUIDE.md) · Suivant : [Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)

**En bref :** un plug-in est un petit logiciel de son que Perfect'OS charge
depuis la carte SD : un synthé, un instrument ou un effet. Tu copies le
plug-in dans `PerfectOS/Plugins`, puis tu le choisis sur une piste vide ou
dans une chaîne d'effets. Ce chapitre explique quels plug-ins marchent, comment
les installer, les jouer, régler leurs paramètres et charger leurs presets.

Perfect'OS accueille des plug-ins aux formats VST3, LV2, CLAP et VST2, qu'il
s'agisse d'instruments ou d'effets. Les plug-ins CLAP et VST2 64 bits peuvent
aussi être des [MIDI FX](#plug-ins-midi-fx).
Perfect'OS joue aussi les [modules Schwung](#modules-schwung), des synthés et
des effets faits pour l'Ableton Move.

- Un **plug-in** est un module de son qu'on ajoute au système, comme une
  application qu'on installe.
- **VST3**, **VST2**, **LV2** et **CLAP** sont des formats de plug-ins : des
  « standards » différents pour la même idée. Perfect'OS les lit tous les
  quatre.
- Un **instrument** produit du son quand tu joues des notes (un synthé, par
  exemple : un instrument électronique qui fabrique son son lui-même). Un
  **effet** transforme un son qui existe déjà (voir le
  [glossaire](../glossaire.md)).

## Ce qui fonctionne

Mets les plug-ins dans `PerfectOS/Plugins` sur la carte (le dossier `Plugins`
à l'intérieur du dossier `PerfectOS`, à la racine de la carte). Tu peux les
ranger dans des sous-dossiers.

> **Pour aller plus loin :** les versions précédentes lisaient un dossier
> `Plugins` à la racine de la carte. Déplace son contenu dans
> `PerfectOS/Plugins`. Les projets enregistrés avec une version précédente y
> retrouvent leurs plug-ins.

Le sélecteur de plug-ins s'ouvre sur `PerfectOS/Plugins` (l'en-tête affiche
**PLUGINS**). Ensuite, il se rouvre sur le dossier et la ligne où tu l'as
laissé. Les instruments et les effets retiennent chacun leur dossier, et les
MIDI FX ont leur propre liste. Après un redémarrage, le sélecteur repart du
début. Appuie sur **B1** (**BACK**) pour remonter d'un dossier, jusqu'à la
racine de la carte : tu peux ainsi charger un plug-in rangé n'importe où
ailleurs sur la carte. À la racine, l'en-tête affiche **CARD** et **B1**
indique **CANCEL**.

Perfect'OS charge les plug-ins compilés pour le processeur ARM du MPC (le type
de puce qui équipe l'appareil) :

- Les bundles VST3 qui contiennent une version `Contents/aarch64-linux/`.
- Les bundles LV2 (dossiers `.lv2`) compilés pour Linux ARM 64 bits (aarch64).
- Les plug-ins CLAP (fichiers `.clap`) compilés pour Linux ARM 64 bits
  (aarch64). Surge XT a besoin de son dossier de données : mets `SurgeXTData`
  (le dossier `resources/data` des sources de Surge XT, de la même version) à
  côté de `Surge XT.clap`. Sans lui, Surge XT n'a ni presets ni tables d'ondes.
- Les dossiers de plug-ins MPC, nommés `Fabricant - VST - Nom` (sur la carte :
  `Maker - VST - Name`) : le dossier d'un `-mpc-sdk.zip` (le format de plug-in
  d'Akai, avec un `plugin.json`), ou un dossier
  [Open MPC](https://open-mpc.github.io) (un `.so` VST2 avec un
  `plugin-meta.xml`). Perfect'OS ouvre la version 64 bits quand le dossier en
  a une, sinon la version 32 bits. Les données du plug-in (samples, skins,
  presets) sont lues depuis la carte. Les plug-ins rangés dans `VST2 Plugins`
  à la racine de la carte, là où le MPC Sample 1.4 les lit, se chargent aussi :
  appuie sur **B1** (**BACK**) jusqu'à la racine de la carte et ouvre
  `VST2 Plugins`.
- Les fichiers VST2 `.so` pour ARM 64 bits (aarch64) ou ARM 32 bits (armv7).
  Les plug-ins 32 bits tournent dans un processus « pont » séparé. Si l'un
  d'eux plante, seul ce pont s'arrête.

La plupart des plug-ins commerciaux n'existent pas en version Linux ARM. Le
sélecteur affiche en grisé les plug-ins qui ne peuvent pas tourner, avec la
raison.

> **Pour aller plus loin :** Perfect'OS embarque les bibliothèques dont les
> plug-ins ont souvent besoin, à côté de leurs propres fichiers : libsndfile,
> libsamplerate et FFTW. Un plug-in qui a besoin d'une autre bibliothèque
> affiche **MISSING LIBRARY** à son ouverture.

Les synthés Melodee sont des plug-ins Open MPC :

| Plug-in | Son |
| --- | --- |
| **Melodee Poly** | Deux oscillateurs avec sync et bruit, filtre ladder 4 pôles, deux enveloppes, LFO, poly mod, glide, unison, drift. Huit voix. |
| **Melodee PD** | Distorsion de phase avec huit formes d'onde, deux lignes, enveloppes DCW et DCA. Huit voix. |
| **Melodee Chip** | Voix « chip » avec ring et sync, LFO de largeur d'impulsion, crush et filtre multimode. Six voix. |

Chacun a des presets d'usine (des réglages tout prêts, enregistrés sous un
nom), répond à la pression des pads et a sa propre matrice de modulation. Ils
sont gratuits :
[Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest),
[Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) et
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest).

Pour installer l'un d'eux :

1. Sur la page de la version (release), télécharge le fichier
   `-mpc-sample.zip`.
2. Copie-le dans `PerfectOS/Plugins`.
3. Ouvre le sélecteur de plug-ins. Perfect'OS décompresse le zip, le supprime
   et affiche le dossier du plug-in (par exemple
   `Ellic Studio - VST - Melodee Poly`).

Un zip qui ne se décompresse pas reste dans la liste, grisé, avec
**Won't unzip** (ou **Card full** quand la carte n'a plus de place pour lui).
Les zips rangés dans d'autres dossiers de la carte ne sont pas touchés. Les
autres plug-ins MPC s'installent de la même façon : copie leur `-mpc-sdk.zip`
dans `PerfectOS/Plugins`.

### Installer sans sortir la carte

Tu peux installer un plug-in sans retirer la carte :

1. Relie le MPC à un ordinateur en USB-C, Perfect'OS allumé.
2. Ouvre **http://perfectos.local** (ou **http://192.168.155.1**) dans un
   navigateur.
3. Sur **Appareil** (Device), dépose le `-mpc-sample.zip` sur **Plug-ins**
   et clique sur **Installer** (Install).

Perfect'OS le décompresse dans `PerfectOS/Plugins` et l'en-tête affiche
**Plug-in installed**. Un sélecteur de plug-ins ouvert le montre tout de
suite. Pour en retirer un, clique sur le bouton de suppression de sa ligne,
sous **Installés** (Installed).

La même page met Perfect'OS à jour : dépose le zip de la version sur
**Mise à jour** (Update), clique sur **Envoyer** (Send), puis appuie sur
**INSTALL** sur le MPC. Ses onglets **Premiers pas** et **Manuel**
(Manual) contiennent le cours et ce guide.

> **Pour aller plus loin :** une nouvelle version d'un plug-in utilisé par une
> piste se met en place toute seule. Copie-la par-dessus l'ancien fichier sur
> la carte (depuis cette page, via l'accès à la carte, ou autrement). Un
> instant après la fin de la copie, Perfect'OS la rouvre, avec le son qu'elle
> avait. L'en-tête affiche le nom du plug-in et **RELOADED**. La piste est
> muette pendant l'ouverture. Perfect'OS ne surveille que le fichier du
> plug-in lui-même (la bibliothèque d'un bundle), pas les dossiers à côté :
> si tu modifies ceux-ci, choisis à nouveau le plug-in avec **SAMPLE SELECT**.

### Obtenir d'autres plug-ins

Perfect'OS télécharge des plug-ins depuis la liste d'Ellic Studio : les synthés
Melodee, MPC Plaits, Neural Amp Modeler et les effets de GreasyCratez avec
leurs panneaux. La liste est signée, et Perfect'OS vérifie la signature et
chaque téléchargement avant d'installer quoi que ce soit.

Il faut une carte dans le sampleur et internet, soit par l'ordinateur (voir
[Partager l'internet de ton ordinateur](#partager-linternet-de-ton-ordinateur)),
soit par [un adaptateur Ethernet USB](projects-and-files.md#un-adaptateur-ethernet-usb),
soit par [un iPhone](projects-and-files.md#linternet-dun-iphone).

**Sur le sampleur**, ouvre le sélecteur de plug-ins pour un instrument ou un
emplacement d'effet. La liste principale se termine par **Get more**. Appuie
sur l'encodeur dessus : le sampleur liste les plug-ins pour cet emplacement.
Les effets de GreasyCratez sont dans le dossier **GreasyCratez**.

![Get more, avec un téléchargement en cours](../../images/screens/getmore.png)

- Tourne l'encodeur pour parcourir la liste. Appuie dessus pour lire la
  description du plug-in ; appuie de nouveau pour revenir.
- **B3** (**INSTALL**) installe le plug-in pendant que le morceau joue. Sa
  ligne montre où il en est.
- Une fois le plug-in installé, **B3** affiche **LOAD** : il charge le plug-in
  dans l'emplacement pour lequel tu as ouvert le sélecteur.
- **B3** affiche **UPDATE** quand il y a une autre version. Les fichiers que tu
  as ajoutés au dossier du plug-in restent.
- **B2** (**REMOVE**) supprime le plug-in de la carte, après ta confirmation.
  La question dit si les fichiers que tu as ajoutés restent ou partent aussi.
  Ils partent avec un plug-in que tu as copié toi-même sur la carte. Si la
  question dit qu'ils restent et que la carte change avant ta confirmation, au
  point qu'ils partiraient, rien n'est supprimé : le sampleur affiche **Card
  changed** ou **Not removed**. Appuie de nouveau sur **B2**.
- **B1** (**BACK**) revient en arrière.

**Dans le navigateur**, ouvre **http://perfectos.local** et clique sur
**Plus de plug-ins** (Get more), puis sur **Ellic Studio**. Fais une recherche,
ou clique sur **Instruments**, **Effects**, **GreasyCratez**, **Installed** ou
**Updates** pour réduire la liste. **Install**, **Update** et **Remove** font la
même chose que sur le sampleur, et **Update all** installe les mises à jour,
sauf celles des plug-ins que tu as copiés toi-même sur la carte : clique sur
**Update** pour chacun d'eux. Charge le plug-in sur le sampleur, depuis le
sélecteur de plug-ins.

Si une ligne dit **Its panel is missing**, l'effet marche sans son propre
écran. Clique sur **Install again** pour télécharger le panneau ; sur le
sampleur, appuie sur l'encodeur sur le plug-in, puis sur **B3**
(**INSTALL AGAIN**).

**Mise à jour d'un plug-in utilisé.** Un instant après la mise à jour,
Perfect'OS rouvre le plug-in, avec ses réglages, et l'en-tête affiche son nom et
**RELOADED**. Pendant l'ouverture, une piste qui le joue est muette, et un effet
laisse passer le son tel quel.

**Suppression d'un plug-in utilisé.** Le projet ouvert continue de jouer le
plug-in jusqu'à ce qu'il doive le rouvrir, par exemple quand tu recharges le
projet. Son emplacement reste alors et affiche **NOT INSTALLED** : un instrument
est muet, un effet laisse passer le son tel quel. Le projet garde les réglages
du plug-in. Réinstalle le plug-in et recharge le projet pour le retrouver.

Sans internet, la liste est la dernière que le sampleur a lue, et elle dit de
quand elle date.

## Instruments plug-ins

1. Sélectionne une piste vide avec **PAD BANK** + pad. Stage affiche les types
   de pistes. Un nouveau projet s'ouvre sur la piste 1 avec les types de
   pistes.
2. Tourne l'encodeur jusqu'à **Plugin** et appuie dessus. Le sélecteur de
   plug-ins s'ouvre.
3. Tourne l'encodeur jusqu'à un plug-in et appuie pour le charger.

![Le sélecteur de plug-ins](../../images/screens/plugins.png)

Le sélecteur indique le format de chaque plug-in (VST3, LV2, CLAP, VST2,
ARMV7, SCHWUNG). Il affiche un clavier pour les instruments et des curseurs pour les
effets. Une coche marque le plug-in chargé. Un bundle qui contient plusieurs
plug-ins tient sur une seule ligne, avec leur nombre : appuie pour l'ouvrir.
**K1** fait défiler la liste rapidement.

**ERASE** supprime de la carte le plug-in ou le dossier sous le curseur.
Perfect'OS demande d'abord confirmation (**B3 DELETE**, **B1 CANCEL**), et
l'annulation ne le ramène pas. Un plug-in utilisé par le projet ouvert n'est
pas supprimé. Pour retirer un plug-in avec ses données (Surge XT avec ses
patches), supprime son dossier. Dans la liste MIDI FX, **ERASE** sur une ligne
marquée d'une épingle retire seulement le plug-in de la liste (voir
[Plug-ins MIDI FX](#plug-ins-midi-fx)).

**Stopped Perfect'OS** sur une ligne : Perfect'OS s'est arrêté pendant que le
sélecteur examinait ce plug-in. Le sélecteur ne l'ouvre plus de lui-même. Un
appui sur l'encodeur le charge quand même. S'il s'ouvre, la ligne redevient
comme avant.

![Un bundle de plug-ins, ouvert](../../images/screens/pluginsbundle.png)

Pour changer le plug-in d'une piste, appuie sur **SAMPLE SELECT** sur la
piste.

Sur la page **PRESETS** de Stage, **K1**–**K3** sont **FILTER**, **ECHO** et
**SPACE** sur tous les plug-ins (voir
[Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)).

**EDIT** : une fois le plug-in choisi, Stage s'ouvre sur **EDIT**, la dernière
page sous **B1**. Un plug-in qui dessine son propre écran l'affiche sur
**PANEL**, la première page sous **B1**, et Stage y passe dès que le plug-in
est ouvert (voir [L'écran propre d'un plug-in](#lécran-propre-dun-plug-in)).

![EDIT : les paramètres d'un plug-in](../../images/screens/pluginedit.png)

- La page montre les paramètres du plug-in par rangées de trois, chacun
  au-dessus de son potentiomètre : **K1**, **K2**, **K3**. La rangée que les
  potentiomètres tournent est en relief, à leurs couleurs. Un potentiomètre
  qui n'a pas encore rejoint la valeur de son paramètre s'affiche pâle, avec
  un point blanc à la position du potentiomètre.
- Les paramètres sont rangés en pages, dont le nom est en haut à gauche ; les
  points à droite indiquent la page ouverte. Viennent d'abord les pages du
  plug-in lui-même (les onglets de skin d'un plug-in Open MPC, les pages d'un
  plug-in CLAP), puis ses groupes de paramètres.
- Tourne l'encodeur pour passer à la rangée de trois suivante. Appuie sur
  **−** / **+** pour aller à la page précédente ou suivante.
- Une page avec une enveloppe (attaque, déclin, maintien, relâchement) ou un
  filtre (fréquence de coupure et résonance) la dessine au-dessus de la
  rangée.
- **SHIFT** + encodeur fait avancer le dernier paramètre tourné d'une de ses
  propres valeurs.
- **ERASE** + un potentiomètre remet son paramètre à la valeur par défaut du
  plug-in.
- Maintiens **SHIFT** sur **PRESETS**, **PANEL** ou **EDIT** pour les touches
  propres au plug-in. **SHIFT** + **B1** (**PLUG-INS**) ouvre le sélecteur,
  comme **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) ouvre les presets
  du plug-in, s'il en a. Choisir un autre plug-in dans le sélecteur
  remplace tout de suite celui en place, sur une piste ou sur un emplacement
  d'effet. **SHIFT** + **−** (annuler) ramène l'ancien avec ses réglages.
- Chaque plug-in entend le Play et le Stop de Perfect'OS, le tempo et la
  position dans le morceau. Son propre séquenceur ne joue donc que pendant que
  Perfect'OS joue. **SHIFT** + **B3** (**TRANSPORT**) règle si le plug-in
  entend Play et Stop. Son voyant est allumé par défaut. Éteins-le pour un
  plug-in qui a son propre séquenceur ou arpégiateur : seules les notes de la
  piste le feront jouer. Il suit toujours le tempo.

> **Pour aller plus loin :**
>
> - Un fichier de pages définit les pages à la main : quels paramètres, leur
>   ordre, des noms plus courts et une image. Mets-le dans
>   `PerfectOS/Plugin Pages/` sur la carte. Certains plug-ins apportent le
>   leur, et Perfect'OS en a un pour Neural Amp Modeler. Le format est décrit
>   dans [Plug-in page files](../../PLUGIN_PAGES.md).
> - Un fichier de pages peut apporter une skin : le visuel du fabricant pour
>   la page, avec ses boutons et curseurs qui tournent avec les valeurs. Sur
>   les commandes que tournent **K1**–**K3**, un point blanc montre la
>   position d'un potentiomètre tant qu'il n'a pas rejoint la valeur.
>   Settings > SCREEN > **Plug-in screens** désactive les skins et les écrans
>   propres des plug-ins, pour tous les plug-ins.

**Presets** : tourne l'encodeur jusqu'à un preset et appuie pour le charger.
La page reste ouverte : tu peux essayer chaque preset à la suite. **K1**–**K3**
règlent toujours les trois paramètres affichés sur **EDIT**. **B1** revient en
arrière. Appuie sur l'encodeur sur la page **PRESETS** de Stage, ou sur
**SHIFT** + **B2**, pour ouvrir la même liste. Chaque chargement de preset
est une étape d'annulation : **SHIFT** + **−** (annuler) ramène le son
d'avant, retouches à la main comprises, une fois le plug-in rouvert.

![Presets d'un plug-in](../../images/screens/pluginpresets.png)

Un plug-in qui range ses presets dans des dossiers (la plupart des plug-ins
CLAP) affiche d'abord les dossiers, chacun avec son nombre de presets. Appuie
pour ouvrir un dossier ; **B1** en ressort. Une coche marque le preset chargé
et le dossier qui le contient. La liste s'ouvre dans le dossier du dernier
preset choisi.

![Presets dans des dossiers](../../images/screens/pluginpresetfolders.png)

> **Pour aller plus loin :** les plug-ins LV2 affichent aussi leurs presets.
> Les fichiers de presets propres à un dossier de plug-in MPC (les fichiers
> `.xpl` de son dossier `Presets`) s'affichent après les programmes du
> plug-in, dans un dossier **Presets**, ou en haut quand le plug-in n'a pas de
> programmes à lui. Un fichier de preset qui porte le même nom qu'un des
> programmes du plug-in n'apparaît pas deux fois. Les presets d'un plug-in
> CLAP, et les fichiers de presets d'un plug-in MPC, apparaissent un instant
> après son chargement ; en attendant, la page affiche **LOOKING**. La
> première fois, Perfect'OS lit tous les fichiers de presets, ce qui prend du
> temps pour un plug-in qui en a des milliers. Il garde ce qu'il a lu dans
> `PerfectOS/Plugin Data/.cache` : ensuite, il ne lit que les fichiers
> nouveaux ou modifiés.

Le projet enregistre l'état de chaque plug-in : presets et réglages reviennent
quand tu recharges le projet.

## Plug-ins de boîte à rythmes

Un plug-in de boîte à rythmes qui nomme ses voix (par exemple les boîtes à
rythmes Open MPC) règle les pads de sa piste sur **Drums** : le pad 1 de la
banque A joue la note 36, la disposition « drum rack » du MPC et de la
plupart des logiciels de musique (DAW). Chaque pad affiche la voix qu'il joue.
Pour tout autre plug-in de batterie, règle **K3** sur Drums dans **Keys**.

> Une **note** est ici un numéro de 0 à 127 qui désigne une hauteur (C4, la
> note 60, est le do du milieu). C'est la façon dont le MIDI nomme les notes.

![Keys avec la disposition Drums](../../images/screens/keysdrums.png)

## Effets plug-ins

Sur une chaîne d'effets (voir
[Chaînes d'effets](mixer-and-effects.md#chaînes-deffets)), ouvre le sélecteur
d'effets et choisis la dernière famille, **Plug-ins**. Les chaînes de piste,
de submix, de bus, d'entrée, du master et de boucle acceptent des plug-ins.

![Un effet plug-in sur la chaîne d'une piste](../../images/screens/rackplugin.png)

Appuie sur l'encodeur sur l'emplacement d'un effet plug-in pour ouvrir sa
fiche. **PRESETS** ouvre ses presets, s'il en a. **TRANSPORT** fonctionne
comme **SHIFT** + **B3** sur la page Stage d'une piste plug-in. La chaîne
propre d'un pad de kit et Knob FX n'acceptent pas de plug-ins.

Un effet plug-in qui dessine son propre écran le dessine sous les
emplacements à la place (voir
[L'écran propre d'un plug-in](#lécran-propre-dun-plug-in)).

Une boucle, un écho ou une réverbération dans un effet plug-in continue de
sonner après l'arrêt du morceau. Appuie de nouveau sur **STOP** pour l'arrêter.

![La fiche d'un effet plug-in](../../images/screens/rackpluginsheet.png)

### Sidechain

Un effet plug-in qui a une entrée sidechain peut y écouter une autre piste ou un
bus : par exemple, un égaliseur dynamique sur la piste 3 qui suit le kick de la
piste 1.

1. Ouvre les paramètres de l'effet plug-in.
2. Tourne l'encodeur après la dernière ligne, jusqu'à la page **SIDECHAIN**.
3. Tourne **K1**, **KEY** : **Off**, une piste de 1 à 16 ou un bus de A à D.

La source est entendue comme par un Compressor piloté par une autre piste : une
piste telle qu'elle sort de sa chaîne et de son niveau, un bus après sa chaîne.
Tant que **KEY** est sur **Off**, l'entrée sidechain est muette.

| Format | Entrée sidechain |
| --- | --- |
| CLAP | Sa deuxième entrée audio |
| Effet VST2 à quatre entrées, 32 bits compris | Entrées 3 et 4 |
| VST3, LV2 | Aucune pour l'instant |

## Plug-ins MIDI FX

Un plug-in peut être un des [MIDI FX](instrument-and-midi-tracks.md#midi-fx)
d'une piste. Il reçoit les notes de la piste et envoie les notes à jouer. Il
peut les changer, en ajouter ou jouer ses propres notes.

1. Sur le Stage d'un kit ou d'une piste plug-in, keygroup ou MIDI, appuie sur
   **B2** jusqu'à **MIDI FX**.
2. Appuie sur l'encodeur sur le **+**.
3. Tourne l'encodeur jusqu'à **Plug-ins** et appuie. La liste MIDI FX s'ouvre.
4. Tourne l'encodeur jusqu'à un plug-in et appuie pour le charger. **B1**
   (**CANCEL**) ferme la liste.

![La liste MIDI FX](../../images/screens/pluginsmidifx.png)

La liste contient les plug-ins de `PerfectOS/Plugins` qui se déclarent comme
MIDI FX. La première fois, Perfect'OS ouvre les plug-ins de la carte pour les
trouver, ce qui prend environ 5 secondes. Les lignes arrivent à mesure qu'il
les trouve. Ensuite, il n'ouvre que les plug-ins nouveaux ou modifiés.

**ALL PLUG-INS**, la dernière ligne, ouvre le dossier `Plugins`, pour un MIDI
FX qui n'est pas dans la liste. Celui que tu y choisis est ajouté à la liste,
avec une épingle. **ERASE** sur une ligne avec une épingle retire le plug-in de
la liste. Le fichier reste sur la carte. **ERASE** sur une ligne sans épingle
supprime le plug-in de la carte, après confirmation. Un plug-in utilisé par le
projet n'est pas supprimé, ni un plug-in qui est dans un bundle avec d'autres.

Les plug-ins CLAP et VST2 64 bits marchent comme MIDI FX. Les plug-ins VST3,
LV2 et VST2 32 bits, pas encore. **ALL PLUG-INS** les affiche en grisé.

![L'écran propre d'un plug-in MIDI FX, sous les emplacements](../../images/screens/stagemidifxplugin.png)

Un plug-in qui dessine son propre écran le dessine sous les emplacements. Les
autres montrent leurs paramètres, trois à la fois. Tourne l'encodeur pour les
trois suivants.

| Commande | Action |
| --- | --- |
| **K1**–**K3** | Les trois paramètres à l'écran |
| **SHIFT** + **K1**–**K3** | Les deuxièmes valeurs du plug-in, si son écran en a ; sinon les trois mêmes |
| Appui sur l'encodeur | La page entière du plug-in. Appuie sur **B2** pour la fermer. |
| **SHIFT** + appui sur l'encodeur | La fiche : **CHANGE**, **PRESETS** (si le plug-in en a), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE**, appui bref | Coupe ou remet le plug-in |
| **ERASE**, appui bref | Retire le plug-in de la chaîne |

Sur sa page entière, l'encodeur, son appui et **−** / **+** sont ceux du
plug-in. Sur la page entière d'un module Schwung, **SHIFT** + appui sur
l'encodeur est aussi au module : ouvre la fiche depuis la page MIDI FX. Une page peut aussi prendre les appuis brefs sur **MUTE** et
**ERASE**, et allumer les pads (les pads d'un kit gardent leurs propres
lumières). Les pads jouent toujours la piste. Un plug-in sans écran propre y
montre ses pages de paramètres, et un appui sur l'encodeur ferme la page.

**TRANSPORT** règle si le plug-in entend Play et Stop, comme **SHIFT** +
**B3** sur une piste plug-in.

- Un plug-in peut jouer ses propres notes, même quand Perfect'OS est arrêté.
  Stop arrête les notes qui sonnent ; un plug-in qui ne suit pas Stop peut en
  lancer d'autres après. **BYPASS**, **REMOVE** ou couper la piste les fait
  taire.
- Sur un kit, un plug-in joue les pads (voir
  [MIDI FX sur un kit](instrument-and-midi-tracks.md#midi-fx-sur-un-kit)).
- Sur une piste MIDI avec un **DELAY** négatif (−), les notes propres d'un
  plug-in peuvent sortir moins en avance que celles du clip.
- Un plug-in qui n'envoie aucune note rend la piste muette. C'est ce que fait
  un instrument ou un effet audio choisi dans **ALL PLUG-INS**.
- Un plug-in absent de la carte, ou qui ne s'ouvre pas, laisse passer les notes
  telles quelles. Le projet garde ses réglages.
- Un plug-in MIDI FX tourne à la fréquence d'échantillonnage de Perfect'OS. Un
  plug-in MPC qui compte son temps à 44,1 kHz va trop vite à 48 ou 96 kHz.
  Règle Settings > AUDIO > **Sample rate** sur 44,1 kHz.

Fabricants de plug-ins : [MIDI
FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md),
dans le Sample Plugin SDK (en anglais), a trois exemples : Octaver, Pulse et
Drum Euclid, qui joue un kit.

## Les plug-ins fournis

Au premier démarrage avec une carte, Perfect'OS installe ces plug-ins gratuits
dans `PerfectOS/Plugins`. Tu n'as rien à télécharger.

| Plug-in | À quoi il sert |
| --- | --- |
| **SLIP** (instrument) | Scratcher un sample avec le fader. |
| **Orbit** (instrument) | Un pad joue un accord entier : 100 styles, arpèges, strums. Sans sample. |
| **Melodee Poly** (instrument) | Synthé façon analogique pour basses et nappes, avec presets. |
| **Melodee PD** (instrument) | Synthé à distorsion de phase : basses, piano électrique, cordes. |
| **Melodee Chip** (instrument) | Les sons des vieilles consoles de jeu. |
| **hdslave MoonBass** (instrument) | Synthé de basse. |
| **hdslave TB-MPC-3-P-0** (instrument) | Ligne de basse acid qui s'écrit toute seule, dans le dossier `hdslave TB-303`. |
| **Rhythm Slicer** (effet) | Découpe un son tenu ou une boucle en rythme : **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (effet) | Looper à huit couches, avec annulation et usure de bande. |
| **Neural Amp Modeler** (effet) | Captures d'amplis de guitare (voir [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (effets) | Saturateur, tranche de console, compresseur de bus et d'autres (voir juste après). |

Par où commencer ? **Orbit** pour jouer des accords tout de suite, **SLIP**
pour scratcher, **Rhythm Slicer** pour transformer une boucle en motif.

- Si tu supprimes le dossier d'un plug-in, il ne revient pas. Si tu avais déjà
  mis ce plug-in toi-même, ta version reste. Une mise à jour de Perfect'OS
  apporte les nouvelles versions.
- La licence et le mode d'emploi de chaque plug-in sont dans son dossier. Ce
  sont les œuvres de leurs auteurs, qui ne font ni ne soutiennent Perfect'OS.

Pour scratcher avec **SLIP** :

1. Charge **SLIP** sur une piste plug-in. Au départ, il est vide.
2. Joue un pad, pousse l'encodeur, choisis un fichier WAV et pousse encore :
   il est chargé sur ce pad.
   Dans le navigateur, chaque WAV joue quand tu t'arrêtes dessus.
3. Fais **SHIFT** + pad 9 et tourne l'encodeur jusqu'à **Mod Wheel** : le fader le
   garde (**B2** le libérerait). Si le fader est coupé, **B3** le remet. **SHIFT**
   + pad 9 referme la page.
4. Tiens le pad et bouge le fader.

Perfect'OS installe aussi **GeneralUser GS** dans
`PerfectOS/Samples/Instruments` : une SoundFont de S. Christian Collins avec
les 128 instruments General MIDI et des kits de batterie. Ouvre-la dans le
navigateur comme un dossier et charge un preset sur une piste keygroup.

### Les effets HS fournis (HS Effects)

Les effets **HS Effects** sont les effets de studio de HenrySkillz D.S.B
(Drums. Sample. Bass.), par Henry Skillz, sous licence MIT. Tu n'as rien à télécharger : au
démarrage, Perfect'OS copie le fichier `HS Effects.clap` dans
`PerfectOS/Plugins` sur la carte, s'il n'y est pas encore (ou s'il y est dans
une autre version).

Ce seul fichier contient plusieurs effets, par exemple **HS Saturator**,
**HS Channel Strip**, **HS Bus Compressor**, **HS Pump**, **HS Heat**,
**HS Para EQ**, **HS Crush**, **HS Bass Focus** et **HS Tube Strip**. Charge
l'un d'eux comme n'importe quel effet plug-in : sur une chaîne d'effets,
ouvre le sélecteur d'effets, choisis la famille **Plug-ins**, puis l'effet
HS voulu.

> **Pour aller plus loin :** si tu supprimes `HS Effects.clap` de la carte,
> Perfect'OS le remet au démarrage suivant. Perfect'OS n'est ni fait ni
> soutenu par Henry Skillz. La licence des effets est dans
> `autorun/perfectos/licenses/henryskillz`.

## L'écran propre d'un plug-in

Certains plug-ins dessinent leur propre page sur le MPC Sample. Perfect'OS
garde **B1**–**B3** et ne dessine rien par-dessus les boutons du plug-in :
c'est le plug-in qui montre la position d'un potentiomètre tant qu'il n'a pas
rejoint sa valeur. **K1**–**K3** tournent les trois paramètres que le plug-in
désigne.

- **Sur une piste plug-in** : sur Stage, **B1** passe par **PANEL** (sa page),
  **PRESETS**, **EDIT** (les pages de Perfect'OS pour ses paramètres).
  **PANEL** vient en premier : la piste s'ouvre sur la page du plug-in, presets
  compris, quand tu choisis le plug-in et quand tu reviens sur la piste. Sur
  sa page, l'encodeur, sa pression et **−** / **+** appartiennent au plug-in.
- Un plug-in peut allumer les 16 pads de ses propres couleurs pendant que sa
  piste est sélectionnée, par exemple pour montrer quels pads portent un
  sample ; son écran sait aussi quelle banque de pads est affichée. Les
  éclairages de Perfect'OS (**MUTE** maintenu, Pad FX, les pads de **SHIFT**)
  restent les mêmes.

> **Pour aller plus loin :** une page qui a sa propre liste (une chaîne
> d'effets à l'intérieur du plug-in) peut aussi recevoir des appuis sur
> **MUTE** et **ERASE** : **MUTE** coupe ou rallume l'élément éclairé,
> **ERASE** le supprime, et **ERASE** s'allume quand c'est possible. Maintenu
> avec des pads, **MUTE** coupe toujours des pistes.

![PANEL : la page propre d'un plug-in](../../images/screens/stagepluginpanel.png)

- **Comme effet** : sur une chaîne, le plug-in dessine tout sous les
  emplacements, sans cartes. Appuyer sur l'encodeur ouvre sa page entière ;
  **B3** ou **SHIFT** + appui revient en arrière (sur la page d'un module
  Schwung, **B3** seulement). **SHIFT** + **B3** (**OPTIONS**)
  ouvre la fiche de l'emplacement, comme sur tous les effets d'une piste, d'un
  submix, d'un bus, d'une boucle ou du master.

![La bande propre d'un effet plug-in](../../images/screens/rackpluginscreen.png)

![Appui : sa page entière](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** désactivé : les pages de Perfect'OS
  pour tous les plug-ins.

La page d'un module Schwung (ses menus, ses listes et jusqu'à huit boutons) se
règle avec les commandes du sampleur, sur **PANEL**, sur la page entière d'un
effet et sur celle d'un MIDI FX :

| Commande | Action |
| --- | --- |
| Encodeur | La page suivante ; dans un menu ou une liste, la ligne suivante |
| Appui sur l'encodeur | Ouvre ce qui est dessous : un menu, une liste, les sections de la page |
| **B1** | **BACK** tant qu'un menu, une liste ou les sections sont ouverts : remonte d'un niveau. Tout en haut, **B1** garde son propre rôle. |
| **K1**–**K3** | Trois des boutons de la page. Les cartes sous la page donnent leur nom ; les pastilles montrent lesquels : 1–3, 4–6, 7–8. Un potentiomètre doit d'abord rejoindre la valeur avant de la changer. Dans une liste, il la fait défiler. Sur un fichier, il ouvre les fichiers du même dossier, et celui où il s'arrête se charge une seconde après. |
| **−** / **+** | Les trois boutons d'avant ou d'après, sur une page ou sur une page dessinée ouverte par l'appui ; après les derniers, la page suivante (avant les premiers, la page précédente). Dans un menu ou une liste, une ligne. |
| **SHIFT** + encodeur, appui, **K1**–**K3** | Les fonctions **SHIFT** du module lui-même |

Quand la page demande un texte, pour une recherche ou le nom d'un preset, elle
ouvre l'écran de Perfect'OS pour taper un nom : **OK** donne le nom à la page,
**CANCEL** la laisse comme elle était. Un texte que cet écran ne peut pas
contenir en entier (une lettre accentuée, ou plus de 31 caractères) ouvre à la
place le clavier du module, pour ne jamais être coupé. L'enregistrement dans My
Presets utilise encore le clavier du module : l'encodeur choisit une lettre,
l'appui la tape, **B1** annule.

Fabricants de plug-ins : [Plug-in screens](../../PLUGIN_SCREENS.md).

### Un écran installé à part du plug-in

Un écran compagnon donne une page à un plug-in VST2 sans modifier le plug-in.
Installe le zip de l'écran comme celui d'un plug-in : sur **Plug-ins** à
l'adresse **http://perfectos.local**, ou copié dans `PerfectOS/Plugins/`.
Perfect'OS met le dossier de l'écran dans `PerfectOS/Plugin Screens/` sur la
carte. Un zip qui contient le plug-in et son écran installe les deux. Tu peux
aussi y copier les dossiers toi-même.

- Il s'affiche sur **PANEL** comme l'écran propre d'un plug-in, quand le
  plug-in n'en a pas lui-même.
- Perfect'OS vérifie que l'écran est bien fait pour ce plug-in et que chaque
  paramètre qu'il utilise est là où il l'attend. Si ce n'est pas le cas,
  Perfect'OS affiche ses propres pages et explique pourquoi dans
  `PerfectOS/Plugin Screens/problems.txt`.
- Un écran qui cesse de fonctionner est fermé : les pages de Perfect'OS
  reviennent avec un avertissement, et le plug-in continue de jouer.
- Supprime le dossier de l'écran pour revenir aux pages de Perfect'OS. Les
  projets n'ont jamais besoin de l'écran.

Créateurs d'écrans : [Companion screens](../../PLUGIN_COMPANIONS.md).

## Modules Schwung

[Schwung](https://github.com/charlesvestal/schwung) est un système de modules
pour l'Ableton Move. Ses synthés, ses effets audio et ses effets MIDI jouent
dans Perfect'OS. Installe-les sur le sampleur lui-même, depuis **Get more** dans
le sélecteur de plug-ins, ou depuis l'onglet **Plus de plug-ins** (Get more) de
la page web, puis choisis-les comme un plug-in.

### Installer un module

1. Relie le sampleur à ton ordinateur en USB-C, et partage l'internet de
   l'ordinateur avec le sampleur (voir
   [Partager l'internet de ton ordinateur](#partager-linternet-de-ton-ordinateur)).
2. Ouvre **http://perfectos.local** et clique sur **Plus de plug-ins**
   (Get more), puis sur **Schwung**. L'onglet affiche le catalogue de Schwung.
3. Fais une recherche, ou clique sur **Synths**, **Audio FX**, **MIDI FX**,
   **Installed** ou **Updates** pour réduire la liste.
4. Clique sur **Install**. Les modules dont il a besoin s'installent d'abord.

Le sampleur installe un module à la fois, sur la carte, et l'onglet montre où il
en est. Tu peux fermer la page pendant ce temps, et continuer à jouer :
installer, mettre à jour et supprimer des modules n'arrête pas le morceau. Les
modules ne s'installent que lorsque la carte est dans le sampleur, pas quand SD
card access la prête à l'ordinateur.

- **Update** installe la version plus récente d'un module, **Update all**
  toutes. Les fichiers que tu as ajoutés au dossier d'un module restent.
- **Remove** supprime de la carte le dossier d'un module, avec les fichiers que
  tu y as ajoutés, après ta confirmation. Un module dont un autre module
  installé a besoin reste : supprime d'abord l'autre. Un projet ouvert avec le
  module continue de le jouer jusqu'à ce que tu fermes le projet. Rouvert, le
  projet garde l'emplacement du module, muet, avec **NOT INSTALLED** : réinstalle
  le module et rouvre le projet pour le retrouver avec ses réglages.
- **Check again** relit le catalogue. Sans internet, l'onglet montre le dernier
  catalogue que le sampleur a lu, et de quand il date.

Les modules ont besoin d'internet pour être trouvés et installés, pas pour
jouer. Un module qui utilise lui-même internet, comme Radio Garden, a besoin de
l'internet de l'ordinateur pendant qu'il joue.

**Install from a file**, sous la liste, accepte l'archive d'un module (`.tar.gz`
ou `.tgz`) que tu as téléchargée sur l'ordinateur : dépose-la sur la page ou
clique pour la choisir. Le sampleur n'a pas besoin d'internet pour ça. Les
modules dont il a besoin ne viennent pas avec : installe-les aussi.

### Installer depuis le sampleur

Le dossier **Schwung** du sélecteur de plug-ins se termine par **Get more**,
même avant qu'un module soit installé. Appuie sur l'encodeur dessus : le
sampleur liste les modules de Schwung pour l'emplacement pour lequel tu as
ouvert le sélecteur. L'instrument d'une piste liste les synthés, un emplacement
d'effet les effets audio, un emplacement MIDI FX les effets MIDI. Les modules
déjà installés sont aussi dans la liste et, à la fin, ceux qui ne peuvent pas
tourner dans cet emplacement, comme ceux qui ne marchent que sur le Move.

- Tourne l'encodeur pour parcourir la liste. Appuie dessus pour lire la
  description du module : ce qu'il fait, qui l'a créé, sa version et ce dont il
  a besoin (des fichiers à toi, un Python à lui et sa taille, un autre module
  qu'il installe d'abord). Tourne l'encodeur pour lire la suite ; appuie de
  nouveau pour revenir.
- **B3** (**INSTALL**) installe le module. Sa ligne montre où il en est
  (**Downloading 1.3 of 3.4 MB**, puis **Installing**). Le morceau continue de
  jouer. Installe-en d'autres pendant ce temps : ils attendent leur tour
  (**Queued**). Tu peux aussi quitter la liste ; l'en-tête affiche
  **Installing** jusqu'à la fin.
- Une fois un module installé, la même touche affiche **LOAD** : elle charge le
  module dans l'emplacement pour lequel tu as ouvert le sélecteur. Rien ne se
  charge tout seul.
- **B3** affiche **UPDATE** pour un module qui a une version plus récente.
- **B2** (**REMOVE**) supprime de la carte un module installé, après ta
  confirmation. Un module dont un autre module installé a besoin reste : le
  sampleur dit lequel, et tu supprimes celui-là d'abord. Un projet qui joue le
  module continue comme après une suppression sur la page web.
- **B1** (**BACK**) revient au sélecteur.

Un module qui ne marche que sur le Move, ou qui ne marche pas sur le sampleur,
est grisé et dit pourquoi quand tu l'ouvres. Il n'a pas de touche pour
l'installer.

Sans internet, la liste est le dernier catalogue que le sampleur a lu, et elle
dit de quand il date. **INSTALL** explique alors comment mettre le sampleur en
ligne : avec le câble USB branché, et ton ordinateur qui partage son internet
(voir plus bas). **TRY AGAIN** redemande. Si aucun catalogue n'a encore été lu,
la liste montre les mêmes étapes.

Sans carte, **Get more** affiche **Needs a card** : les modules sont gardés sur
la carte.

### Partager l'internet de ton ordinateur

Le sampleur n'a pas de Wi-Fi : il va en ligne par l'ordinateur auquel il est
relié en USB-C. Active le partage une seule fois. L'onglet **Plus de plug-ins**
(Get more) montre ces étapes quand le sampleur n'a pas internet.

Partage seulement vers le réseau USB du sampleur : pas vers le Wi-Fi en plus, et
pas sous forme de pont (bridge). Tous les appareils du réseau vers lequel tu
partages pourraient atteindre le sampleur.

**macOS**

1. Ouvre **Réglages Système** (**System Settings**), puis **Général**
   (**General**), puis **Partage** (**Sharing**).
2. Clique sur le **i** à côté de **Partage Internet** (**Internet Sharing**).
3. Sous **Partager votre connexion depuis** (**Share your connection from**),
   choisis comment ton Mac est en ligne, par exemple le Wi-Fi.
4. Dans la liste des appareils (**To devices using**), active seulement le
   réseau USB qui est apparu quand tu as branché le sampleur.
5. Clique sur **Terminé** (**Done**), puis active **Partage Internet**
   (**Internet Sharing**).

**Windows**

1. Appuie sur Windows+R, tape `ncpa.cpl` et appuie sur Entrée.
2. Fais un clic droit sur la connexion par laquelle ton ordinateur est en ligne,
   par exemple le Wi-Fi, et choisis **Propriétés** (**Properties**).
3. Dans l'onglet **Partage** (**Sharing**), coche la case qui autorise d'autres
   utilisateurs du réseau à se connecter par la connexion Internet de cet
   ordinateur (**Allow other network users to connect through this computer's
   Internet connection**). N'utilise pas les ponts réseau (**Bridge
   Connections**).
4. S'il demande une connexion réseau domestique (**Home networking
   connection**), choisis le réseau USB qui est apparu quand tu as branché le
   sampleur. Clique sur **OK**.

**Linux**

1. Ouvre les réglages réseau et trouve la connexion filaire qui est apparue quand
   tu as branché le sampleur (`nm-connection-editor` la montre sur la plupart
   des bureaux).
2. Dans ses réglages **IPv4**, mets la méthode sur **Partagé avec d'autres
   ordinateurs** (**Shared to other computers**) et enregistre.
3. Coupe cette connexion et rallume-la, ou débranche le câble et rebranche-le.

Le sampleur trouve internet en une minute environ. **Try again** sur l'onglet
vérifie tout de suite.

- L'adresse de ton ordinateur sur le câble change quand le partage commence ou
  s'arrête. **http://perfectos.local** s'ouvre dans les deux cas, jusqu'à une
  minute environ après le changement. Pendant qu'un Mac partage,
  **http://192.168.155.1** ne s'ouvre pas.
- Un Mac peut se retrouver sans adresse sur le câble quand tu coupes le partage.
  Perfect'OS coupe alors le réseau USB du sampleur et le rallume une fois, en une
  demi-minute environ, comme si tu débranchais le câble. Si perfectos.local ne
  s'ouvre toujours pas, voir
  [Dépannage](exit-and-troubleshooting.md#dépannage).
- Pendant que ton ordinateur partage, la page web ne répond qu'à cet ordinateur.
  Le partage de fichiers, et Screen Mirror par le réseau tant qu'il est activé,
  répondent à tous les appareils du réseau vers lequel ton ordinateur partage. Un
  appareil réglé pour copier les adresses de ton ordinateur pourrait quand même
  atteindre la page.

### Jouer un module

Les modules installés sont dans le dossier **Schwung** du sélecteur de plug-ins,
en haut de **PLUGINS** : **Synths**, **Audio FX** et **MIDI FX**, chacun présent
tant qu'un module de ce type est installé. Leurs lignes affichent **SCHWUNG**.

- Un synthé est l'instrument d'une piste : choisis-le comme n'importe quel
  [instrument plug-in](#instruments-plug-ins).
- Un effet audio va sur une chaîne d'effets : ouvre **Plug-ins** dans le
  sélecteur d'effets, puis **Schwung** (voir
  [Effets plug-ins](#effets-plug-ins)).
- Un effet MIDI va dans les MIDI FX d'une piste : la liste MIDI FX contient tous
  ceux qui sont installés (voir [Plug-ins MIDI FX](#plug-ins-midi-fx)). Dans le
  sélecteur de plug-ins, il est grisé, avec **MIDI FX only**.

Les modules dessinent leurs propres pages, qui se règlent avec les commandes du
sampleur (voir [L'écran propre d'un plug-in](#lécran-propre-dun-plug-in)). Le
projet garde les réglages de chaque module. Comme pour tout plug-in,
l'annulation (undo) et Motion ne s'appliquent pas aux boutons d'un module. Les
synthés et les effets audio tournent à 44,1 kHz : à 48 ou 96 kHz, Perfect'OS les
convertit, comme les plug-ins Open MPC. Les effets MIDI tournent à la fréquence
de Perfect'OS.

Un module qui écoute l'entrée, comme Belt-In ou Smack-In, entend la source que tu
as choisie sur Record (**Mic**, **Rear** ou **USB**, gauche ou droite) au gain
réglé là (voir [Kits et sampling](kits-and-sampling.md)). Cela ne marche que si
Settings > AUDIO > **Sample rate** est sur 44,1 kHz : à 48 ou 96 kHz, il n'entend
que du silence. Avec **Resample** ou une piste comme source, il n'entend que du
silence aussi, et les effets de l'entrée ne sont pas dans ce qu'il entend.

Les gros synthés faits pour le Move, comme Helm, Vial et Surge XT, peuvent
prendre presque toute la puissance du sampleur : si le son craque, joue moins de
notes ou [gèle la piste](tracks.md#geler-une-piste).

### Webstream

Webstream cherche dans YouTube, SoundCloud, archive.org et Freesound, fouille
les bacs à disques de Discogs, et joue ce qu'il trouve. Il a besoin de Python à
chaque recherche et à chaque lecture, et le sampleur n'en a pas : Webstream vient
donc avec son propre Python. L'installer installe aussi ce Python, dans son
dossier sur la carte. Ses **Details** disent ce qui vient avec : environ 26 Mo de
plus à télécharger, et environ 41 Mo sur la carte. Mettre Webstream à jour
retélécharge ce Python ; supprimer Webstream le supprime. Perfect'OS le prépare
une fois, pendant l'installation, qui dure donc un peu plus longtemps que le
téléchargement. Cette préparation prend environ 160 Mo de la mémoire du sampleur
pendant un moment, en plus des 300 Mo que Perfect'OS garde libres ; s'ils
manquent, l'installation s'arrête avec **Not enough memory to prepare its
Python** : réessaie avec moins de modules et de plug-ins chargés.

Un Webstream installé par une version plus ancienne de Perfect'OS, ou copié sur
la carte, n'a pas de Python : il se charge, mais ne peut ni chercher ni jouer. Sa
ligne le dit : clique sur **Install again**.

Webstream a besoin de l'internet de l'ordinateur (voir
[Partager l'internet de ton ordinateur](#partager-linternet-de-ton-ordinateur))
pendant qu'il cherche et joue : il contacte les sites où il cherche et, pendant
son installation, GitHub, d'où vient son Python. Même installé depuis un fichier,
il va chercher son Python : partage donc internet d'abord.

Deux de ses sources ont besoin d'une clé à toi, gratuite, à taper dans les
réglages du module : dans l'onglet **Plus de plug-ins** (Get more), sous
**Schwung**, clique sur **Details** sur la ligne de Webstream, tape-la sous
**Settings**, puis clique sur **Save**. Perfect'OS la garde sur la carte, dans le
dossier `secrets` de Webstream, et ne la montre plus ; **Clear** la supprime.
Mettre Webstream à jour la garde. Webstream la lit à son démarrage : une clé que
tu enregistres sert donc à partir du prochain chargement de Webstream.

- **Crate Dig** a besoin d'un jeton (token) Discogs : sans lui, Discogs refuse
  ses recherches. L'aide de Webstream le dit facultatif, mais sur le sampleur il
  ne l'est pas. Crée-le sur discogs.com, une fois connecté : **Settings**,
  **Developers**, **Generate new token**. Tape-le sous **Discogs Token**.
- **Freesound** a besoin d'une clé d'API. Demande-la, une fois connecté à
  freesound.org, sur freesound.org/apiv2/apply, puis tape-la sous
  **FreeSound API Key**.

YouTube, SoundCloud et archive.org n'ont besoin d'aucune clé.

Webstream est gros : à son chargement, ses programmes (ffmpeg, son Python et les
autres) sont copiés dans la mémoire du sampleur, environ 390 Mo. S'il affiche
**Not enough memory for it**, voir
[Quand un module ne se charge pas](#quand-un-module-ne-se-charge-pas).

### Où les modules rangent leurs fichiers

Les modules, et tout ce qu'ils enregistrent, sont sur la carte dans
`PerfectOS/Schwung`, jamais dans la mémoire interne du sampleur. Sans carte, rien
ne s'installe.

| Dossier | Contenu |
| --- | --- |
| `PerfectOS/Schwung/modules/` | Les modules, un dossier chacun, dans `sound_generators`, `audio_fx` et `midi_fx` |
| `PerfectOS/Schwung/presets/` | Ce que tu enregistres dans **My Presets** d'un module, un dossier par module |
| `PerfectOS/Schwung/UserData/` | Ce que les modules gardent à côté de Schwung sur le Move, comme `UserLibrary` |
| `PerfectOS/Schwung/` | Les réglages et les données que les modules enregistrent, dans `config`, `cache` et d'autres dossiers |

Un module qui a besoin de fichiers à toi (banques de sons, copies de ROM,
samples) le dit sur sa ligne dans l'onglet, avec le dossier où les mettre : son
propre dossier, `PerfectOS/Schwung/modules/<kind>/<module>/`. Une fois le module
installé, **Open the folder in Files** ouvre ce dossier dans l'onglet
**Fichiers** (Files). Copie les fichiers là, ou avec SD card access ou le partage
de fichiers. Les modules qui lisent la User Library du Move la trouvent dans
`PerfectOS/Schwung/UserData/UserLibrary`.

### Ce qui ne marche pas sur le sampleur

- **Move only** : les modules de type « tool » et « overtake » prennent le
  contrôle des pads, des pas et de l'écran du Move. L'onglet les liste à la fin,
  sous **Move only**, et ne les installe pas.
- **Can't run here** : quelques modules affichent ceci sur leur ligne, avec la
  raison. Par exemple, l'un fait planter Perfect'OS, un autre a besoin d'une
  partie du Move que le sampleur n'a pas, ou d'un Schwung plus récent que celui
  de Perfect'OS. L'onglet ne les installe pas. Structor, StreamRTSP et AirPlay en
  font partie. Le sampleur n'a pas Avahi, dont AirPlay a besoin.

### Quand un module ne se charge pas

Le sélecteur montre en grisé un module qui ne peut pas se charger, avec la
raison. Un module qui ne s'ouvre pas affiche **WON'T OPEN** sur sa page, avec la
raison. Un emplacement dont le module n'est plus sur la carte affiche
**NOT INSTALLED**, sur la page FX, la page MIDI FX et la page du module.
**WON'T OPEN** concerne un module qui est bien là mais ne s'ouvre pas.

- **NOT INSTALLED** : le dossier du module n'est pas sur la carte, par exemple
  parce qu'il a été supprimé, ou que c'est une autre carte. Remets-le, ou
  installe-le de nouveau (voir [Installer un module](#installer-un-module)),
  puis recharge le projet. L'emplacement garde ses réglages en attendant.

- **Not enough memory for it** : un module est copié dans la mémoire du sampleur
  quand il se charge, et Perfect'OS garde 300 Mo libres. La plupart des modules
  sont petits ; Radio Garden prend environ 133 Mo, Webstream environ 390 Mo.
  Retire les modules ou les plug-ins dont le projet n'a pas besoin (un module
  chargé sur deux pistes n'est copié qu'une fois), puis choisis-le de nouveau.
- **Needs Schwung's v2 API** : le module est fait pour un Schwung plus ancien.
  Cherche une version plus récente du module.
- **No dsp library** : il manque au dossier du module le code qui fait son son.
  Installe-le de nouveau.

## Neural Amp Modeler

Le simulateur d'ampli de Perfect'OS est l'effet **Amp sim**, dans la famille
Dirt. Pour des captures d'amplis et de pédales, le plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
est fourni avec Perfect'OS. Il joue des fichiers `.nam` avec une réponse
impulsionnelle de baffle (IR de « cab »). Il est livré sans captures.

Mets les fichiers qu'il joue dans `PerfectOS/Plugin Data/Neural Amp Modeler` :

- `Models` : les captures `.nam`, dans des dossiers si tu veux.
- `IRs` : les réponses impulsionnelles de baffle (`.wav`).

Perfect'OS crée les deux dossiers à la première ouverture du plug-in. Les
fichiers ajoutés ensuite apparaissent à l'ouverture suivante.

Charge-le comme effet plug-in sur la chaîne d'une piste. Sa première rangée
est **Model**, **Cab** et **Output** ; tourne **K1** ou **K2** pour choisir un
fichier. La deuxième rangée est **Bass**, **Middle** et **Treble**.

> **Pour aller plus loin :** **Slim** règle la taille à laquelle joue une
> capture A2 : 0 (lite) tourne en environ un sixième d'un bloc audio sur le
> MPC, la taille pleine coûte environ quatre fois plus. Perfect'OS le laisse
> comme tu l'as réglé. Une IR de baffle de plus de 8192 échantillons est
> coupée à cette longueur.
>
> Le plug-in TONE3000 joue ses captures d'amplis à la taille que donne son
> preset ou le projet enregistré, lite ou pleine. La taille pleine demande
> environ trois fois plus de processeur que lite et peut craquer. TONE3000 lit
> ses presets dans `.config/TONE3000/Presets` à l'intérieur de
> `PerfectOS/Plugin Data`.

## Plugin Data

Les plug-ins enregistrent leurs réglages et leurs presets dans
`PerfectOS/Plugin Data` sur la carte, organisé comme un dossier personnel
Linux. La plupart utilisent un dossier caché `.config` à cet endroit. Sur Mac,
appuie sur Cmd-Maj-. dans le Finder pour l'afficher.

## Latence et fréquence d'échantillonnage

> **Pour aller plus loin :** Perfect'OS compense la latence des plug-ins (le
> petit retard que met un plug-in à rendre son son) : les pistes, les bus et
> le MIDI séquencé sortant sont retardés pour s'aligner sur le chemin le plus
> lent. Le MIDI que tu joues sort immédiatement. La page **AUDIO** de Settings
> affiche la compensation (**PDC**). Les plug-ins Open MPC tournent à
> 44,1 kHz. À 48 ou 96 kHz, Perfect'OS convertit leur audio : ils jouent juste
> à toutes les fréquences. Comme MIDI FX, ils tournent à la fréquence de
> Perfect'OS (voir [Plug-ins MIDI FX](#plug-ins-midi-fx)).

---

Précédent : [Kits et sampling](kits-and-sampling.md) · [Sommaire](../GUIDE.md) · Suivant : [Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)
