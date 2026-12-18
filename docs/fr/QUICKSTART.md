# Démarrage rapide de Perfect'OS

**En bref :** ce guide t'emmène du fichier zip téléchargé jusqu'à un beat
enregistré, avec un kit de batterie et un instrument plug-in. Suis les étapes
dans l'ordre : chacune prend quelques minutes. Les mots techniques sont
expliqués au fil du texte et dans le [glossaire](glossaire.md). Pour chaque
page et chaque commande en détail, lis le [guide de l'utilisateur](GUIDE.md).

**Tu débutes ?** Installe Perfect'OS avec l'étape 1, puis suis le cours
[Premiers pas](premiers-pas/README.md) : il t'apprend chaque geste pas à pas.
Garde la [fiche mémo](fiche.md) à côté de la machine.

Perfect'OS est un fork (une version dérivée) de Melodee 0.18.1, créé par Kerem Kiliç
(Ellic Studio).

1. [Installer](#1-installer)
2. [Découvrir les commandes](#2-découvrir-les-commandes)
3. [Sélectionner une piste](#3-sélectionner-une-piste)
4. [Charger des samples dans un kit](#4-charger-des-samples-dans-un-kit)
5. [Modifier un pad](#5-modifier-un-pad)
6. [Enregistrer un beat](#6-enregistrer-un-beat)
7. [Ajouter un instrument plug-in](#7-ajouter-un-instrument-plug-in)
8. [Enregistrer le projet](#8-enregistrer-le-projet)
9. [Quitter Perfect'OS](#9-quitter-perfectos)

## 1. Installer

Il te faut :

- Un Akai MPC Sample avec le firmware (le logiciel interne de la machine)
  **1.3.0.12**, **1.4.0.7** ou **1.4.0.8**. Avec tout autre firmware,
  Perfect'OS ne démarre pas et l'app d'origine continue de tourner.
- Sur le firmware 1.4 : le **Developer Mode** activé, dans les Settings de
  l'app d'origine, sur la page **DEV ENHANCEMENTS (BETA)**.
- Une carte microSD.
- Le zip de la version, `PerfectOS-MPC-Sample-<version>.zip`.

Le zip contient le dossier `autorun` et un fichier `autorun.sh`. Le
`README.txt` et les licences sont dans `autorun/perfectos/`.

Pour installer Perfect'OS :

1. Sauvegarde la carte. Si elle a un dossier `autorun` à sa racine (tout en
   haut de la carte, hors de tout dossier), mets ce dossier en lieu sûr. Le
   dossier `autorun` de Perfect'OS le remplace.
2. Décompresse le zip et copie le dossier `autorun` et le fichier
   `autorun.sh` à la racine de la carte. La carte contient maintenant
   `autorun.sh`, `autorun/autorun.sh` et `autorun/perfectos/`. Ne modifie et
   ne renomme rien à l'intérieur : le MPC ne lance pas un autorun dont les
   fichiers ont changé.
3. Facultatif : pour utiliser des plug-ins (des instruments ou effets
   ajoutés), crée un dossier nommé `Plugins` dans le dossier `PerfectOS` de la
   carte (`PerfectOS/Plugins`) et copies-y tes plug-ins. Le zip d'un plug-in
   peut y aller tel quel : Perfect'OS le décompresse la prochaine fois que le
   choix de plug-in s'ouvre. Voir [Plug-ins](guide/plug-ins.md) pour savoir ce
   qui fonctionne.
4. Mets la carte dans le MPC et allume-le. L'app d'origine démarre d'abord.
   Sur le firmware 1.4, le MPC demande s'il doit lancer le script de la
   carte : réponds Yes. Quelques secondes plus tard, Perfect'OS démarre, avec
   un nouveau projet ouvert sur la piste 1.
5. Au tout premier démarrage, Perfect'OS te demande la langue des leçons
   (**WELCOME** / **LANGUAGE**) : English, Français, Deutsch, Italiano,
   Español, Polski, chinois, japonais, coréen, néerlandais, russe, ukrainien
   ou portugais. Tourne l'encodeur jusqu'à ta langue et enfonce-le. La liste
   des leçons (**LEARN**) s'ouvre ensuite : enfonce l'encodeur pour suivre le
   premier cours, ou appuie sur **SAMPLE** pour la fermer et commencer à
   jouer. Les pages du MPC restent en anglais. Tu peux changer de langue plus
   tard (voir [La langue des leçons](guide/settings.md#la-langue-des-leçons)).

> **Pour aller plus loin :** si tu utilises le menu de démarrage SampleBoot,
> ne copie pas `autorun.sh` à la racine. Copie seulement le dossier `autorun`
> du zip dans le dossier `autorun/mods/` de SampleBoot, sous le nom de ton
> choix. Les mises à jour se font ensuite là, comme d'habitude (voir
> [Mise à jour avec un menu de démarrage](guide/projects-and-files.md#mise-à-jour-avec-un-menu-de-démarrage-sampleboot)).
> Pour passer de Perfect'OS à un autre système de la carte sans éteindre,
> utilise **OTHER OS** (voir
> [Passer à un autre système](guide/exit-and-troubleshooting.md#passer-à-un-autre-système-other-os)).

Perfect'OS ne modifie rien sur le MPC lui-même. Pour l'empêcher de démarrer,
supprime le dossier `autorun` et le fichier `autorun.sh` de la carte.

Pendant que Perfect'OS tourne, branche le MPC à un ordinateur en USB-C et
ouvre **http://perfectos.local** dans un navigateur. Cette page installe des
plug-ins et des mises à jour, transfère des fichiers vers la carte et depuis
elle, et contient ce démarrage rapide et le guide de l'utilisateur. Pour
mettre Perfect'OS à jour plus tard, voir
[Projets et fichiers](guide/projects-and-files.md).

> **Et maintenant ?** Perfect'OS est installé. Si tu débutes, passe aux
> [Premiers pas](premiers-pas/README.md) : neuf modules courts, de
> « Bienvenue » à « Faire un morceau ». Si tu connais déjà un MPC, continue
> ce démarrage rapide à l'étape 2.

## 2. Découvrir les commandes

Les boutons imprimés gardent leur sens MPC. Les fonctions imprimées sous les
pads s'obtiennent avec **SHIFT** + pad, comme dans l'app d'origine. Le plan
ci-dessous montre ce que fait chaque bouton dans Perfect'OS.

![Les commandes du MPC Sample dans Perfect'OS](../images/guide/panel.png)

Toutes les pages suivent la même disposition :

![Les parties d'une page Perfect'OS](../images/guide/screen.png)

Ces commandes marchent de la même façon sur toutes les pages :

| Commande | Action |
| --- | --- |
| **B1**, **B2**, **B3** | Choisissent la page ou l'action nommée au-dessus de chaque touche. |
| **K1**, **K2**, **K3** | Règlent la valeur de la carte au-dessus de chaque potentiomètre. |
| Encodeur (tourner) | Parcourt une liste, ou règle finement la carte encadrée. |
| Encodeur (appuyer) | Ouvre l'élément sous le curseur, ou passe à la carte suivante. |
| Encodeur (maintenir) | Ouvre le **Menu** : les fonctions de la page (**HERE**) et les 16 destinations (**GO**). |
| **SHIFT** + appui sur l'encodeur | Revient d'une page en arrière. |
| **SHIFT** + **−** / **+** | Annuler / rétablir. |

L'encodeur est le bouton rotatif cliquable ; **K1**–**K3** sont les trois
potentiomètres sous l'écran, et **B1**–**B3** les trois touches au-dessus de l'écran.

Perfect'OS démarre en mode **Full**, qui montre toutes les pages. **Basic**
montre les pages de l'app d'origine, plus les pistes, les plug-ins, le mixer et
Song. Pour changer, appuie sur **SHIFT** + **Pad 8** (Settings) et tourne
**K1** (**FEATURES**). Voir [Basic et Full](guide/settings.md).

Perfect'OS propose neuf cours guidés à voix haute, de « Bienvenue » à
« Faire un morceau ». Maintiens l'encodeur, appuie sur **B3** (**GO**), puis
sur le pad 16 (**LEARN**). Voir [Les leçons](guide/basics.md#les-leçons).

## 3. Sélectionner une piste

Une **piste** est une ligne de ta musique avec son propre son (un kit, un
instrument, du MIDI ou de l'audio). Perfect'OS a 16 pistes, une par pad. Le
pad 1 (en bas à gauche) est la piste 1.

Pour sélectionner une piste, maintiens **PAD BANK** et appuie sur un pad. Ça
marche sur toutes les pages.

Un nouveau projet n'a aucune piste. Il s'ouvre sur la piste 1 avec les types de
piste, pour que tu choisisses d'abord ce qu'elle sera
([l'étape 4](#4-charger-des-samples-dans-un-kit) en fait un kit). Les autres
pistes restent vides jusqu'à ce que tu choisisses ce qu'elles sont (voir
[l'étape 7](#7-ajouter-un-instrument-plug-in)).

Pour mixer les pistes, appuie sur **PAD FX** et **KNOB FX** ensemble : le
**mixer** s'ouvre, la page des volumes, panoramiques et envois de toutes les
pistes. Chaque piste est une strip (une tranche verticale) ; celle
sélectionnée est allumée. Maintiens **+** pour voir sa carte (ses envois, son
EQ ou son compresseur), maintiens **−** pour revenir aux strips. Appuie sur un
pad ou tourne l'encodeur pour choisir une piste. Le fader règle son niveau
(volume), **K1**–**K3** ses envois A–C : la quantité de son envoyée vers les
effets partagés. Appuie sur **B2** pour son EQ (l'égaliseur, qui règle graves,
médiums et aigus) et sur **B3** pour son compresseur (qui rend le niveau plus
régulier). Voir [Mixer et effets](guide/mixer-and-effects.md).

![Le mixer](../images/screens/mixer.png)

## 4. Charger des samples dans un kit

Un **sample** est un enregistrement audio (un coup de caisse claire, une
boucle...). Un **kit** est un jeu de 16 sons, un par pad, comme une batterie.

Perfect'OS lit les fichiers WAV (16, 24 ou 32 bits), MP3, FLAC, Ogg Vorbis et
AIFF (toute fréquence d'échantillonnage ; un WAV jusqu'à 6 heures) depuis
`PerfectOS/Samples` sur la carte, ou depuis n'importe où ailleurs sur la
carte. Il lit aussi les samples d'usine internes du MPC.

1. Sélectionne la piste 1 (maintiens **PAD BANK**, appuie sur le pad 1). Dans
   un nouveau projet, elle affiche les types de piste.
2. Tourne l'encodeur jusqu'à **Drum** et appuie dessus, puis appuie sur
   **Card**. La piste 1 est maintenant un kit, et le navigateur de samples
   s'ouvre. Sur une piste qui est déjà un kit, appuie sur **SAMPLE SELECT**
   pour ouvrir le navigateur.
3. Tourne l'encodeur pour parcourir la liste. Appuie sur l'encodeur pour
   ouvrir un dossier. Appuie sur **B1** pour sortir d'un dossier.
4. Appuie sur **B2** pour passer de la carte (**CARD**) aux samples d'usine du
   MPC (**INTERNAL**) et inversement.
5. Appuie sur **B3** pour activer **PREVIEW** (pré-écoute). Chaque fichier se
   joue quand tu arrives dessus. **PREVIEW** reste actif jusqu'à ce que tu le
   coupes.
6. Frappe le pad sur lequel tu veux charger, puis appuie sur l'encodeur sur un
   fichier. Le fichier se charge sur le dernier pad frappé.

Pour charger un fichier sur le prochain pad vide, maintiens **SHIFT** et
appuie sur n'importe quel pad.

![Le navigateur de samples](../images/screens/samples.png)

> **Pour aller plus loin :** le navigateur charge aussi sur un pad des
> instruments SFZ, des programmes et expansions MPC, EXS24, SoundFont et
> DecentSampler. Voir [Kits et sampling](guide/kits-and-sampling.md). Appuie
> sur un kit MPC pour ouvrir **LOAD KIT** : il charge tout le kit, ou seulement
> les banques que tu choisis. Charger un kit règle aussi le tempo sur
> celui du kit (voir
> [Le tempo d'un kit](guide/kits-and-sampling.md#le-tempo-dun-kit)).

## 5. Modifier un pad

Appuie sur **SAMPLE** pour ouvrir **Stage**. Stage regroupe les pages rapides
de la piste sélectionnée. Sur un kit, ce sont les pages du mode Sample
d'origine, pour le dernier pad frappé.

![Stage sur un kit : TRIM](../images/screens/trim.png)

- **B1** fait défiler **TRIM**, **LAYERS**, **TUNE** et **AMP ENV** (sur un
  instrument échantillonné : **ZONES**, **TUNE** et **AMP ENV**).
- **B2** fait défiler **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** et
  **MIDI FX** (ceux de tout le kit).
- **B3** fait défiler **MIX**, **SENDS**, **FX** (les effets propres au
  pad), **FILTER** et **FILT ENV**. Sur **FILTER**, maintiens **SHIFT** pour
  le filtre du kit.

Appuie à nouveau sur la touche marquée d'une barre pour passer à sa page
suivante. Les points sous une touche sont ses pages ; le point allongé est
celle qui est ouverte. Voir [L'écran](guide/basics.md#lécran) pour les autres
repères des touches.

En mode Basic, un kit a les sept pages de l'app d'origine, **FX** et
**MIDI FX** : **TRIM**, **TUNE** et **AMP ENV** sur **B1**, **PLAY** et
**MIDI FX** sur **B2**, et **MIX**, **FX**, **FILTER** et **FILT ENV** sur
**B3**. Full ajoute les autres pages et le filtre du kit.

Sur **TRIM** (le réglage du début et de la fin du sample), utilise **K1** pour
le point de départ, **K2** pour le point de fin et **K3** pour le point de
boucle. Maintiens **SHIFT** et tourne un potentiomètre pour zoomer sur ce
point.

Pour découper un sample en tranches (slices), appuie sur **CHOP**. Voir
[Kits et sampling](guide/kits-and-sampling.md).

## 6. Enregistrer un beat

Un **clip** contient les notes d'une piste : quelques mesures que le
sampleur rejoue en boucle. Chaque piste a ses propres clips.

1. Appuie sur **SEQ** pour ouvrir **Clips**. Si Roll ou Motion s'ouvre à
   la place, appuie sur **B1** (**CLIPS**). Les clips de la banque A de
   la piste sélectionnée sont disposés comme les pads : le pad 1 en bas à
   gauche est **A1** (banque A, pad 1). Une nouvelle piste est sur **A1**.
   Sur Clips, un pad lance son clip sur la piste sélectionnée. Il ne
   joue pas le kit.
2. Utilise **K1** pour régler la longueur du clip en mesures, **K2** la
   grille (Q) et **K3** le swing du clip de la piste sélectionnée (le
   décalage d'un coup sur deux qui donne du groove ; 50 % = pas de swing). Le
   swing de toutes les pistes est **K2** sur la page Tempo (maintiens
   **TAP TEMPO**). Un nouveau clip est **Free** (longueur libre) : laisse
   **K1** sur **Free** et la première prise fixe la longueur (voir
   [Longueur libre](guide/sequencing.md#longueur-libre)). Pour régler ces
   cartes depuis n'importe quelle page, maintiens **SEQ** et tourne
   **K1**–**K3**.
3. Appuie sur **SAMPLE** pour ouvrir **Stage**. Les pads jouent à nouveau le
   kit.
4. Appuie sur **SEQ RECORD**. Le bouton clignote et l'écran montre que
   l'enregistrement est armé (prêt à démarrer).
5. Appuie sur **PLAY**. L'enregistrement démarre. Joue sur les pads.

   ![SEQ RECORD armé](../images/screens/recarmed.png)

6. Appuie à nouveau sur **SEQ RECORD** pour arrêter l'enregistrement. La
   lecture continue.
7. Appuie sur **STOP** pour arrêter.

Chaque prise est une étape d'annulation. Appuie sur **SHIFT** + **−** pour
l'annuler.

Options d'enregistrement :

- **SHIFT** + **Pad 4** : active ou coupe le décompte d'une mesure (une mesure
  de métronome avant l'enregistrement).
- **SHIFT** + **Pad 10** : active ou coupe **Rec Quantize** (la
  quantification). Elle est active au départ : les notes enregistrées se
  calent sur le Q du clip.
- **SHIFT** + **TAP TEMPO** : règle le métronome sur Off, On ou Rec.

Pour enregistrer dans un autre clip, maintiens **SEQ** et appuie sur son
pad, depuis n'importe quelle page. Pendant la lecture, il démarre quand le
clip en cours se termine.

Les scènes sont désactivées par défaut. Une scène garde un clip pour
chaque piste : un seul pad change alors toutes les pistes. Pour les utiliser,
voir [Scènes](guide/sequencing.md#scènes).

![Scenes](../images/screens/scenes.png)

Pour modifier les notes, appuie sur **SEQ**, puis sur **B2** (**ROLL**) pour
le piano roll, ou appuie sur **SHIFT** + **SEQ** pour **Step Edit**. Dans Step Edit, appuie sur
**SHIFT** + **B1** (**PADS**) pour le mode **STEPS** : chaque pad pose ou
retire un pas de la mesure. Sur un kit, STEPS modifie le dernier pad frappé.

![Step Edit en mode STEPS](../images/screens/stepeditsteps.png)

## 7. Ajouter un instrument plug-in

Un **plug-in** est un instrument ou un effet logiciel que tu ajoutes sur la
carte. Perfect'OS charge les instruments VST3, LV2, CLAP et VST2 compilés pour
le processeur ARM du MPC, dont les synthés Melodee Poly, Melodee PD et Melodee
Chip. Mets-les d'abord dans le dossier `PerfectOS/Plugins` de la carte (voir
[l'étape 1](#1-installer)). Les synthés Melodee sont des téléchargements
gratuits ; voir [Plug-ins](guide/plug-ins.md).

1. Maintiens **PAD BANK** et appuie sur le pad 2 pour sélectionner la piste 2.
2. La piste est vide, donc Stage s'ouvre avec les types de piste, comme sur le
   MPC :
   - **Drum** : un kit vide, des samples de la carte ou un enregistrement ;
   - **Keygroup** : un instrument joué sur toute l'étendue des notes ;
   - **Plugin** : un instrument plug-in ;
   - **MIDI** : un instrument externe sur la prise MIDI Out ou en USB ;
   - **Audio** : un enregistrement de l'entrée.

   ![Stage sur une piste vide](../images/screens/stageemptysynth.png)

3. Tourne l'encodeur jusqu'à **Plugin** et appuie dessus. Le choix de plug-in
   s'ouvre sur le dossier `PerfectOS/Plugins`.
4. Tourne l'encodeur jusqu'à un plug-in et appuie sur l'encodeur pour le
   charger. Les plug-ins qui ne peuvent pas tourner sur le MPC sont grisés.
   Une fois chargé, Perfect'OS revient à la page où tu étais.

   ![Le choix de plug-in](../images/screens/plugins.png)

5. Appuie sur **SAMPLE** pour ouvrir Stage, et joue sur les pads. Pour régler
   la tonalité et la gamme que jouent les pads, maintiens **SAMPLE** pour voir
   **Keys** et tourne **K1** pour la fondamentale (root), **K2** pour la gamme
   et **K3** pour la disposition des pads. Appuie sur **−** / **+** pour
   changer d'octave.

   ![Keys](../images/screens/keys.png)

6. Appuie à nouveau sur **SAMPLE** pour **PRESETS**, la première page de
   **B1**. Tourne l'encodeur pour passer d'un preset (son préréglé) du plug-in
   à l'autre, ou appuie dessus pour la liste complète. **K1**–**K3** sont
   **FILTER**, **ECHO** et **SPACE** sur tous les plug-ins.

   ![Stage PRESETS sur une piste plug-in](../images/screens/stagepluginpresets.png)

7. Appuie sur **B1** pour **EDIT**, sa page suivante : les paramètres propres
   du plug-in arrivent sur **K1**–**K3**, par rangées de trois. Tourne
   l'encodeur pour parcourir les rangées, et appuie sur **−** / **+** pour la
   page précédente ou suivante du plug-in.

   ![Stage EDIT : les paramètres d'un plug-in](../images/screens/stagepluginedit.png)

Enregistre la piste plug-in de la même façon que le kit à
[l'étape 6](#6-enregistrer-un-beat).

## 8. Enregistrer le projet

Un **projet** contient tout ton travail : clips, scènes, sons et réglages.
Perfect'OS enregistre le projet tout seul, trois secondes après ta dernière
action sur une commande, quand rien ne joue. Un nouveau projet est enregistré
sous **Project 1**, **Project 2** et ainsi de suite. Pour lui donner un nom à
toi :

1. Appuie sur **SHIFT** + **Pad 16** pour ouvrir **Project**.
2. Appuie sur **B1** (**SAVE AS**).

![Project : SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS demande un nom. Les pads sont le clavier d'un téléphone : tape une
fois la touche de chaque lettre, et Perfect'OS propose le mot. Le pad 3 (**›**)
montre le mot suivant, le pad 1 (**‹**) le précédent. Le pad 2 (**0**) tape une
espace, le pad 12 (**123**) passe aux chiffres et le pad 16 efface (voir
[Nommer](guide/projects-and-files.md#nommer)). Tourne l'encodeur pour déplacer
le curseur. Appuie sur **B3** (**SAVE**) ou sur l'encodeur pour
enregistrer. Appuie sur **B1** pour annuler.

![Nommer un projet](../images/screens/nameproject.png)

Les projets sont enregistrés dans `PerfectOS/Projects` sur la carte. Pour
ouvrir un autre projet, appuie sur **B2** (**OPEN**) sur la page Project.

## 9. Quitter Perfect'OS

Appuie brièvement sur **POWER**. L'écran de sortie s'ouvre :

- **B1** (**STAY**) : revient à Perfect'OS.
- **B2** (**POWER OFF**) : enregistre le projet et éteint le MPC.
- **B3** (**MPC APP**) : enregistre le projet et revient à l'app d'origine
  jusqu'au prochain allumage du MPC.
- **OTHER OS**, la ligne du bas (tourne l'encodeur jusqu'à elle et
  enfonce-le) : redémarre le MPC sur le menu de démarrage de la carte, par
  exemple SampleBoot, pour lancer un autre système.

![L'écran de sortie](../images/screens/exitcard.png)

Quand Perfect'OS redémarre, il rouvre le projet que tu avais ouvert.

## Pour la suite

- [Premiers pas](premiers-pas/README.md) : le cours pour débutants, module
  par module, la machine sous les mains.
- [Fiche mémo](fiche.md) : les boutons et les gestes de base sur une page à
  imprimer.
- [Si tu viens du MPC Sample d'origine](guide/coming-from-the-stock-mpc-sample.md) :
  ce qui est pareil et ce qui change.
- [Séquencement](guide/sequencing.md) : clips, scènes, Roll, Step Edit
  et verrouillage de paramètres (parameter locks).
- [Song](guide/song.md) : arranger tes clips en morceau et exporter un
  mixdown (le morceau en un seul fichier audio) ou un projet MPC 3.
- [Pistes keygroup](guide/instrument-and-midi-tracks.md) et l'auto-sampleur,
  qui échantillonne un plug-in ou un instrument externe.
- [Pistes audio](guide/audio-tracks.md) : enregistrer l'entrée dans un
  clip.
- [Progressions d'accords](guide/instrument-and-midi-tracks.md) : maintiens
  **16 LEVELS** et appuie sur **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx) : égrener, répéter ou
  rendre aléatoires les notes d'une piste, ou les jouer dans une autre gamme.
- [Looper](guide/looper.md) : appuie sur **LOOP** et **16 LEVELS** ensemble
  (en mode Full).
- [Effets](guide/mixer-and-effects.md) : chaînes d'effets, Knob FX et Pad FX.
