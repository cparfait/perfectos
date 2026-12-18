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
laissé. Appuie sur **B1** (**BACK**) pour remonter d'un dossier, jusqu'à la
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

## Instruments plug-ins

1. Sélectionne une piste vide avec **PAD BANK** + pad. Stage affiche les types
   de pistes. Un nouveau projet s'ouvre sur la piste 1 avec les types de
   pistes.
2. Tourne l'encodeur jusqu'à **Plugin** et appuie dessus. Le sélecteur de
   plug-ins s'ouvre.
3. Tourne l'encodeur jusqu'à un plug-in et appuie pour le charger.

![Le sélecteur de plug-ins](../../images/screens/plugins.png)

Le sélecteur indique le format de chaque plug-in (VST3, LV2, CLAP, VST2,
ARMV7). Il affiche un clavier pour les instruments et des curseurs pour les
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

![La fiche d'un effet plug-in](../../images/screens/rackpluginsheet.png)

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
plug-in. Une page peut aussi prendre les appuis brefs sur **MUTE** et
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
  **B3** ou **SHIFT** + appui revient en arrière. **SHIFT** + **B3** (**OPTIONS**)
  ouvre la fiche de l'emplacement, comme sur tous les effets d'une piste, d'un
  submix, d'un bus, d'une boucle ou du master.

![La bande propre d'un effet plug-in](../../images/screens/rackpluginscreen.png)

![Appui : sa page entière](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** désactivé : les pages de Perfect'OS
  pour tous les plug-ins.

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
