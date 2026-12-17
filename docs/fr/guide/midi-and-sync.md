# MIDI et synchronisation

Précédent : [Mixer et effets](mixer-and-effects.md) · [Sommaire](../GUIDE.md) · Suivant : [Projets et fichiers](projects-and-files.md)

**En bref :** le MIDI est un langage qui permet à des instruments de musique
électroniques de se parler : un clavier dit au MPC « joue telle note », le MPC
dit à un synthé « démarre maintenant ». Cette page **MIDI** règle tout ça :
par où arrivent les notes, sur quel canal, et comment le MPC se cale sur
d'autres machines (ou les cale sur lui). Tu y apprends aussi à brancher un
clavier maître et à piloter Perfect'OS depuis ses boutons et ses pédales.

Quelques mots à connaître avant de commencer :

- **MIDI** : des messages (notes, boutons, molettes) envoyés d'une machine à
  une autre par un câble. Le MIDI ne transporte pas de son, seulement des
  ordres.
- **Canal** (channel) : le MIDI a 16 canaux, numérotés de 1 à 16, comme 16
  « fréquences radio » sur un même câble. Une machine n'écoute que les canaux
  qu'on lui demande.
- **CC** (Control Change) : un message MIDI envoyé par un bouton, un
  potentiomètre ou une pédale. Chaque CC a un numéro (0 à 127) et une valeur
  (0 à 127).
- **Horloge** (MIDI Clock) : des tops envoyés en continu par une machine
  « maître » pour que les autres jouent au même tempo et démarrent ensemble.
- **Synchronisation** (sync) : le fait que plusieurs machines jouent en
  même temps, au même tempo.
- **MTC** (MIDI Time Code) : une autre façon de se synchroniser, qui envoie
  une position en heures, minutes, secondes et images, comme un code
  temporel vidéo.
- **Program change** : un message MIDI qui demande de changer de son
  (preset) ou de scène (une scène dit quel clip joue sur chaque piste).

D'autres mots (piste, scène, clip…) sont expliqués dans le
[glossaire](../glossaire.md).

## La page MIDI Config

Appuie sur **SHIFT** + **Pad 8**, puis ouvre **MIDI**. Tourne l'encodeur
jusqu'à une ligne. **K1** la règle : sa carte (**VALUE**) affiche la valeur
de la ligne. **−** / **+** la font avancer d'une valeur à la fois. **MIDI
panic** se déclenche avec **Push** (appui sur l'encodeur). **Push** sur une ligne Remote CC lance l'apprentissage
(learn) : bouge une commande sur ton contrôleur, et la ligne prend son CC,
tandis que **Remote channel** prend son canal. **B1** revient en arrière.
En haut de l'écran, **IN** et **OUT** s'allument quand du MIDI entre ou
sort.

![MIDI Config](../../images/screens/midiconfig.png)

| Ligne | Réglage |
| --- | --- |
| MIDI port | External (les prises MIDI) ou USB |
| MIDI in channel | All (tous) ou 1–16. Les notes reçues sur ce canal jouent la piste sélectionnée. |
| MIDI out channel | Le canal sur lequel sortent les pads et les clips |
| Track channel | Off ou 1–16 : le canal propre à la piste sélectionnée. Il joue cette piste quelle que soit la piste sélectionnée, et les notes de la piste sortent sur ce canal. |
| Track MIDI in | Par où le canal propre de la piste est écouté : Any (n'importe où), External ou USB |
| Pad MIDI in | On ou off : si les notes et la pression reçues jouent les pistes |
| Scale on white keys | On ou off. Sur une piste en Scale ou Chords, les touches blanches jouent la gamme avec la fondamentale sur C4 (do 4), et les touches noires ne jouent rien. Voir [Jouer la gamme sur les touches blanches](#jouer-la-gamme-sur-les-touches-blanches). |
| Pad MIDI out | Never (jamais), Always (toujours) ou Empty (seuls les pads et les pistes sans son à eux envoient des notes) |
| MIDI sync in / out | Off, MIDI Clock ou MTC |
| MIDI thru | On ou off |
| Receive program change | Off, Scene ou Plug-in. Scene : un program change lance cette scène, comme un pad sur Scenes. Plug-in : il charge ce preset dans le plug-in de la piste qu'il joue. Voir [Exemple 5](#exemple-5--changer-les-presets-dun-plug-in-depuis-un-contrôleur). |
| Send program change | On ou off. On : quand tu choisis un preset sur une piste de plug-in, il sort en program change. Voir [Envoyer des program changes](#envoyer-des-program-changes). |
| Remote channel | Off ou 1–16 : le canal des Remote CC |
| Remote track CC | Sélectionne une piste. La valeur 0 est la piste 1. CC 102 par défaut. |
| Remote clip CC | Lance un clip sur la piste sélectionnée. La valeur 0 est A1. CC 103 par défaut. |
| Remote scene CC | Lance une scène. La valeur 0 est la première scène. CC 104 par défaut. |
| Remote play CC | Off ou un CC : un appui lance la lecture, et l'arrête pendant la lecture. Voir [Exemple 7](#exemple-7--démarrer-et-arrêter-avec-une-pédale). |
| Remote record CC | Off ou un CC : un appui fait ce que fait **SEQ RECORD** |
| Remote loop record CC | Off ou un CC : un appui enregistre, ferme, superpose (overdub) ou lance la boucle en main, comme son pad du haut sur **LOOPER**. Si le Looper est éteint, le premier appui l'allume. Voir [Exemple 8](#exemple-8--piloter-le-looper-avec-des-pédales). |
| Remote loop play CC | Off ou un CC : un appui lance ou arrête la boucle en main à la prochaine limite |
| Remote loop undo CC | Off ou un CC : un appui annule le dernier overdub, et l'appui suivant le ramène |
| Remote next loop CC | Off ou un CC : un appui prend la boucle suivante en main, de L1 à L4, puis recommence |
| Remote preset CC | Off ou un CC : un bouton rotatif qui fait défiler les presets de la piste sélectionnée. Voir [Exemple 6](#exemple-6--faire-défiler-les-presets-avec-un-bouton-rotatif). |
| Remote preset knob | Comment ce bouton envoie ses valeurs : Absolute, Binary offset, 2's complement, Signed bit ou Signed bit 2 |
| CV/sync out | On ou off : des impulsions d'horloge sur la sortie sync pendant la lecture, et la sortie reste basse à **STOP**. **CV/sync base** (1–8) × **CV/sync division** (1–24) donnent le nombre d'impulsions par noire ; chaque impulsion reste haute la moitié de sa durée. À cadence élevée, le panneau du MPC peut laisser passer des impulsions. |
| MIDI panic | Push : arrête toutes les notes, sur tous les canaux et tous les ports |

Les lignes de reprise (takeover) sont dans Settings, **KNOBS**, et **Reset
factory settings** dans Settings, **SYSTEM**.

## Ce que Perfect'OS reçoit et envoie

- **Entrée MIDI** (MIDI in) : les notes, la pression, le CC 1 (molette de
  modulation), la molette de pitch (pitch bend), la pédale de sustain et les
  autres CC, ainsi que All Notes Off, sur toutes les pages et pour tous les
  types de pistes. Un kit joue la note 36 sur le pad A01. Les notes
  s'enregistrent avec **SEQ RECORD**.
  - La molette de pitch fait varier la hauteur des pistes de plug-in et des
    kits (2 demi-tons dans chaque sens sur un kit). La molette de modulation
    et la molette de pitch s'enregistrent comme des lignes Motion
    (automations) sur la piste sélectionnée, comme la pression sur une piste
    de plug-in ou une piste MIDI.
  - La pédale de sustain (CC 64) tient les notes d'un kit. Les pistes de
    plug-in reçoivent tous les CC tels qu'ils arrivent. Les pistes MIDI
    renvoient les CC et les program changes sur leur propre port et leur propre
    canal. Avec **Receive program change** sur **Scene**, les program changes
    qui lancent des scènes ne sont pas renvoyés.
  - Chaque piste peut avoir son propre contrôleur. Sélectionne la piste
    (**PAD BANK** + pad), règle **Track channel**, puis **Track MIDI in**.

> **Pour aller plus loin :** la piste sélectionnée, la synchronisation, le
> Thru et les program changes de scènes écoutent sur **MIDI port** ; le
> canal propre d'une piste utilise son Track MIDI in. Seq Record enregistre
> en même temps toutes les pistes jouées par un canal.
>
> Les Remote CC sont écoutés sur tous les ports et ne sont pas transmis aux
> pistes. Une valeur au-delà de la dernière piste, du dernier clip ou de
> la dernière scène ne fait rien.
>
> Sur **Step Edit** et **Roll**, les touches écrivent des notes comme les
> pads (sur Roll, avec **SEQ RECORD** armé). Step Edit écrit au curseur
> (caret) et avance quand toutes les touches sont relâchées. Si tu tiens un
> pas sur les pads de Step Edit, les touches jouées vont dans ce pas.

- **Horloge MIDI en entrée** (MIDI clock in) : Start, Continue, Stop, Song
  Position et tempo. L'en-tête affiche **EXT CLOCK**. Tant que l'horloge
  arrive, c'est elle qui fixe le tempo : si tu tournes le tempo ou tapes
  **TAP TEMPO**, l'écran affiche un cadenas et **MIDI SYNC**. Règle
  **MIDI sync in** sur **Off** pour régler le tempo sur le MPC.

> **Pour aller plus loin :** Continue reprend la lecture à partir de la Song
> Position, comptée à la vitesse de la piste sélectionnée (voir
> [Pistes](tracks.md), vitesse de piste), comme la compte **SHIFT** +
> **PLAY**.

- **MTC en entrée** (24, 25, 29,97 drop-frame et 30 images/s) : Perfect'OS
  suit le code temporel : le morceau sur Song, sinon les clips.
  L'en-tête affiche **EXT MTC**.

> **Pour aller plus loin :** un repère (cue) reçu à l'arrêt déplace la tête
> de lecture à cet endroit, comptée de la même façon.

- **Sortie MIDI** (MIDI out) : les pads, les clips, l'arpégiateur,
  l'horloge MIDI (avec Start, Continue, Stop et Song Position), le MTC et
  l'horloge CV. Ce que tu joues (pads, touches, entrée MIDI, fader, boutons)
  sort tout de suite. Les clips, l'arpégiateur et les horloges sortent au
  moment où leur son est entendu : les machines externes jouent donc en
  rythme avec les pistes de Perfect'OS.
  - Une piste avec des [MIDI FX](instrument-and-midi-tracks.md#midi-fx) envoie
    le résultat de sa chaîne. Les notes que tu y joues sortent jusqu'à 3 ms
    plus tard.

## Utiliser un contrôleur MIDI

Un contrôleur MIDI est un clavier ou une boîte à boutons qui ne fait pas de
son lui-même : il envoie des messages MIDI au MPC. Les exemples utilisent un
Arturia MiniLab 3 : 25 touches, 8 pads en deux banques, une bande de pitch,
une bande de modulation, 8 encodeurs, 4 faders et une entrée pour pédale de
sustain. Tout contrôleur qui envoie des notes et des CC fonctionne de la même
façon.

Voici ce que le MiniLab 3 envoie d'origine. Dans cette partie, Shift et les
numéros de pads sont ceux des boutons du MiniLab 3, pas ceux du MPC.

| Commande | Envoie |
| --- | --- |
| Touches | Des notes sur le canal 1. Pour changer de canal, tiens le Shift du MiniLab 3 et appuie sur une touche : le premier fa (F) est le canal 1, chaque touche au-dessus ajoute un, jusqu'au canal 16. |
| Pads, banque A | Notes 36–43 sur le canal 10 |
| Pads, banque B (Shift du MiniLab 3 + pad 2) | Notes 44–51 sur le canal 10 |
| Bande de pitch | Pitch bend |
| Bande de modulation | CC 1 |
| Entrée pédale | Le CC de la pédale (CC 64 pour une pédale de sustain) |

### Le brancher

Le port USB-C du MPC sert à brancher un ordinateur ; on ne peut pas y
brancher un contrôleur.

- **Prise MIDI In** : relie la sortie MIDI Out à 5 broches du MiniLab 3 à la
  prise MIDI In du MPC avec un adaptateur MIDI 5 broches vers jack 3,5 mm.
  Alimente le MiniLab 3 avec un chargeur USB. Règle **MIDI port** sur
  **External**.
- **Par un ordinateur** : branche le MiniLab 3 et le MPC sur l'ordinateur.
  Dans ton logiciel de musique (DAW) ou ton appli MIDI, envoie le MiniLab 3
  vers le port MIDI du MPC. Règle **MIDI port** sur **USB**.

### Exemple 1 : jouer la piste sélectionnée

1. Règle **MIDI in channel** sur **All**.
2. Sélectionne une piste et joue sur les touches. Fais varier la hauteur avec
   la bande de pitch, utilise la bande de modulation, tiens les notes avec la
   pédale de sustain.
3. Appuie sur **SEQ RECORD** et **PLAY** pour enregistrer. La bande de pitch
   et la bande de modulation s'enregistrent comme des lignes Motion.

Sur **Step Edit**, chaque touche écrit une note au curseur (caret). Sur
**Roll**, arrête la lecture et appuie sur **SEQ RECORD** : une touche écrit
alors au curseur. Avec **SEQ RECORD** éteint, les touches jouent seulement.

#### Jouer la gamme sur les touches blanches

1. Tiens **SAMPLE** sur une piste d'instrument pour voir **Keys**. Règle la
   fondamentale avec **K1**, la gamme avec **K2** et la disposition
   (layout) sur **Scale** ou **Chords** avec **K3**.
2. Sur **MIDI Config**, règle **Scale on white keys** sur **On**.
3. Joue les touches blanches. C4 (do 4) joue la fondamentale, D4 (ré 4) la
   deuxième note de la gamme, et ainsi de suite. Les touches noires ne jouent
   rien.

> **Pour aller plus loin :** dans une gamme de sept notes, chaque do (C)
> joue la fondamentale. Une gamme qui a moins ou plus de notes, comme Minor
> pent, continue à monter sur les touches blanches, une note par touche.
> Avec la gamme Chromatic, chaque touche joue telle quelle. Les kits, et les
> pistes en disposition Chromatic, Drums ou Prog, ne sont pas modifiés.

### Exemple 2 : les touches sur une piste de synthé, les pads sur un kit

Les pads envoient les notes 36–51 sur le canal 10, et un kit joue la note 36
sur le pad A01. La banque A joue A01–A08 et la banque B joue A09–A16.

1. Sélectionne la piste de kit. Règle **Track channel** sur **10**.
2. Sélectionne la piste de synthé ou de plug-in. Règle **Track channel** sur
   **1**.
3. Joue sur les pads et sur les touches. Les deux pistes jouent, quelle que
   soit la piste sélectionnée.
4. Appuie sur **SEQ RECORD** et **PLAY**. Perfect'OS enregistre les deux
   pistes en une seule passe.

### Exemple 3 : deux contrôleurs sur une seule prise MIDI In

Le MPC n'a qu'une prise MIDI In. Pour jouer avec deux contrôleurs, réunis-les
avec un boîtier de fusion MIDI (MIDI merge) et branche sa sortie sur la prise
MIDI In. Perfect'OS distingue les contrôleurs par leur canal : chacun doit
donc avoir son propre canal.

Cet exemple reprend l'exemple 2 : le MiniLab 3 joue un synthé (touches,
canal 1) et un kit (pads, canal 10). Un second clavier joue une piste de
basse.

1. Règle le second clavier sur le canal 2.
2. Sélectionne la piste de basse. Règle **Track channel** sur **2**.
3. Joue sur les deux contrôleurs. Les touches, les pads et le second clavier
   jouent chacun leur piste, quelle que soit la piste sélectionnée, et
   **SEQ RECORD** enregistre les trois pistes.

> **Pour aller plus loin :** **Track MIDI in** distingue la prise MIDI In
> d'un ordinateur branché en USB-C : une piste réglée sur **External**
> n'entend pas les notes de son canal venant de l'ordinateur, et une piste
> réglée sur **USB** n'entend pas la prise. La piste sélectionnée, la
> synchronisation, le Thru et les program changes de scènes écoutent
> uniquement sur **MIDI port**.

### Exemple 4 : changer de piste, de clip et de scène depuis le MiniLab 3

Crée un programme User dans le logiciel MIDI Control Center d'Arturia et
envoie-le au MiniLab 3. Pour le choisir, tiens le Shift du MiniLab 3 et
appuie sur son pad 3 : chaque appui passe d'Arturia à DAW puis aux
programmes User, sur l'écran du MiniLab 3. Le nom des options peut changer
selon la version de MIDI Control Center.

| Commande du MiniLab 3 | Règle-la pour envoyer | Dans Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, canal 16, plage 0–15 | Sélectionne les pistes 1–16 |
| Pads 1–8, banque A | CC 103, canal 16, valeurs 0–7 | Lance les clips A1–A8 sur la piste sélectionnée |
| Pads 1–8, banque B | CC 104, canal 16, valeurs 0–7 | Lance les scènes 1–8 |

1. Dans Perfect'OS, règle **Remote channel** sur **16**. **Remote track
   CC**, **Remote clip CC** et **Remote scene CC** sont déjà sur 102,
   103 et 104.
2. Bouge le fader 1 pour choisir une piste. Appuie sur un pad de la banque A
   pour lancer le clip de cette piste, ou sur un pad de la banque B pour
   lancer une scène. Les deux démarrent comme le dit Settings > **SEQ** >
   **Launch** (tout de suite à l'arrêt).

Utilise pour Remote un canal sur lequel aucune piste ne joue. Les Remote CC
n'arrivent pas jusqu'aux pistes.

> **Pour aller plus loin :** avec **Receive program change** activé, un pad
> réglé pour envoyer un Program Change lance cette scène.

### Exemple 5 : changer les presets d'un plug-in depuis un contrôleur

Un preset est un son enregistré d'un plug-in (un instrument virtuel). Règle
**Receive program change** sur **Plug-in**. Un program change charge alors
un preset dans le plug-in de la piste qu'il joue, comme le ferait une note
sur le même canal : la piste qui a ce **Track channel**, sinon la piste
sélectionnée. Ça marche pour les plug-ins VST3, VST2, CLAP, LV2 et MPC, y
compris ceux qui ignorent les program changes MIDI.

| Message | Charge |
| --- | --- |
| Program 1 (envoyé comme 0) | Le premier preset |
| Program 2–128 | Les presets suivants, dans l'ordre où l'encodeur les parcourt sur **PRESETS** |
| Bank Select CC 32 = 1, puis program 1 | Le preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, puis program 1 | Le preset 16385 |

1. Sélectionne la piste de plug-in.
2. Sur le contrôleur, envoie le program 5. L'écran affiche **Program 5** et
   le nom du cinquième preset.
3. Appuie sur **SHIFT** + **B2** (**PRESETS**) pour voir le preset dans la
   liste.

> **Pour aller plus loin :** la banque reste réglée sur ce canal jusqu'au
> Bank Select suivant. Un program au-delà du dernier preset affiche **No
> preset** et ne change rien. Le plug-in d'une piste gelée (frozen) garde
> son preset.
>
> Les program changes qui arrivent vite, depuis un bouton **PROG +** tenu ou
> un bouton rotatif qui en envoie un par cran, ne s'empilent pas : le
> chargement en cours se termine, puis c'est le dernier envoyé qui se charge.
> Un program change seul se charge tout de suite.

### Exemple 6 : faire défiler les presets avec un bouton rotatif

Fais apprendre un bouton rotatif du contrôleur comme **Remote preset CC**.
Le tourner vers la droite charge le preset suivant de la piste sélectionnée,
vers la gauche le précédent, sur n'importe quelle page.

1. Ouvre **MIDI** (**SHIFT** + **Pad 8**). Tourne l'encodeur jusqu'à
   **Remote preset CC**.
2. Appuie sur **Push**. La ligne affiche **Learning**.
3. Tourne le bouton lentement vers la droite, puis lâche-le. L'écran affiche
   le CC, le canal et la façon dont le bouton envoie ses valeurs. **Remote
   channel** prend le canal du bouton. Les mouvements qui continuent après ne
   font rien tant que le bouton n'est pas resté immobile un instant.
4. Sélectionne une piste de plug-in et tourne le bouton. L'écran affiche le
   nom de chaque preset. Le preset se charge quand le bouton s'arrête.

| Piste | Le bouton fait défiler |
| --- | --- |
| Plug-in | Ses presets, comme l'encodeur sur **PRESETS** |
| MIDI | **PROGRAM** 1–128, envoyé tout de suite |

Si le bouton tourne dans le mauvais sens ou saute des presets, règle
**Remote preset knob** selon la façon dont le contrôleur envoie :

| Remote preset knob | Le contrôleur envoie | Par exemple |
| --- | --- | --- |
| Absolute | Sa position, 0–127 | Un bouton avec des butées. Il s'arrête de défiler aux butées. |
| Binary offset | 65 pour un cran à droite, 63 pour un cran à gauche | Encodeurs du MiniLab 3 en Relative1, boutons du SMK-37 en mode DAW REL |
| 2's complement | 1 pour un cran à droite, 127 pour un cran à gauche | Encodeurs du MiniLab 3 en Relative2 |
| Signed bit | 1 pour un cran à droite, 65 pour un cran à gauche | |
| Signed bit 2 | 65 pour un cran à droite, 1 pour un cran à gauche | |

Utilise un encodeur sans fin (qui tourne sans butée) en mode relatif : il
continue à défiler dans les deux sens.

> **Pour aller plus loin :** un nouveau **Push** sur la ligne arrête
> l'apprentissage. L'apprentissage s'arrête aussi au bout de 10 secondes, ou
> quand tu quittes **MIDI**.

### Exemple 7 : démarrer et arrêter avec une pédale

Fais apprendre une pédale (un footswitch branché sur un clavier ou un
contrôleur MIDI, qui envoie un CC) comme **Remote play CC**. Chaque appui
lance alors la lecture, et l'appui suivant l'arrête, sans que tes mains
quittent le clavier.

1. Ouvre **MIDI** (**SHIFT** + **Pad 8**). Tourne l'encodeur jusqu'à
   **Remote play CC**.
2. Appuie sur **Push**. La ligne affiche **Learning**.
3. Appuie sur la pédale. L'écran affiche le CC et le canal. **Remote
   channel** prend le canal de la pédale.
4. Appuie sur la pédale pour lancer la lecture. Appuie encore pour arrêter.

Fais apprendre de la même façon une seconde pédale ou un bouton comme
**Remote record CC**. Un appui arme l'enregistrement, enregistre ou arrête
l'enregistrement, comme **SEQ RECORD**.

> **Pour aller plus loin :** un appui, c'est une valeur de 64 ou plus. Le
> relâchement de la pédale (une valeur sous 64) ne fait rien. Une pédale en
> mode bascule (latch) envoie 127 à un appui et 0 au suivant : elle n'agit
> donc qu'un appui sur deux. Règle-la en mode momentané (momentary). Les
> Remote CC n'arrivent pas aux pistes : utilise une autre pédale que celle de
> sustain, ou un autre canal.

### Exemple 8 : piloter le Looper avec des pédales

1. Ouvre **MIDI** (**SHIFT** + **Pad 8**). Tourne l'encodeur jusqu'à
   **Remote loop record CC**.
2. Appuie sur **Push**, puis sur la pédale. La ligne affiche son CC.
3. Fais de même pour **Remote loop play CC**, **Remote loop undo CC** et
   **Remote next loop CC**, si tu as d'autres pédales. Elles doivent toutes
   envoyer sur le même canal.
4. Appuie sur la pédale d'enregistrement. Si le Looper est éteint, cela
   l'allume ; appuie encore pour enregistrer. Les appuis suivants ferment la
   boucle, superposent une couche (overdub) et la jouent.

Une boucle attend **PLAY** tant que la lecture est arrêtée, comme depuis les
pads : lance donc la lecture d'abord, ou fais apprendre aussi **Remote play
CC**.

> **Pour aller plus loin :** les pédales marchent sur toutes les pages, sur la
> dernière boucle utilisée (L1 au départ). Aucune pédale ne vide une boucle :
> pour ça, maintiens son pad du bas sur **LOOPER**. Un CC n'a qu'un seul
> rôle : une ligne qui l'apprend le retire à la ligne qui l'avait.

### Envoyer des program changes

Règle **Send program change** sur **On**. Quand tu choisis un preset sur une
piste de plug-in, Perfect'OS l'envoie par **MIDI port** sur le canal de la
piste : son **Track channel**, sinon **MIDI out channel**. Un contrôleur avec
écran, ou un second instrument sur ce canal, peut alors suivre.

| Envoyé | Valeur |
| --- | --- |
| Bank Select MSB (CC 0) | La banque ÷ 128 |
| Bank Select LSB (CC 32) | Le reste de la banque ÷ 128 |
| Program change | La place du preset dans la banque, 1–128 |

> **Pour aller plus loin :** les numéros sont les mêmes que pour **Receive
> program change** : le preset 1 est banque 0, program 1, et le preset 129
> est banque 1 (CC 32 = 1), program 1. Tourner l'encodeur sur **PRESETS** ou
> le bouton de presets n'envoie que le preset sur lequel tu t'arrêtes. Un
> program change arrivé par MIDI n'est pas renvoyé.

---

Précédent : [Mixer et effets](mixer-and-effects.md) · [Sommaire](../GUIDE.md) · Suivant : [Projets et fichiers](projects-and-files.md)
