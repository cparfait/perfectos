# Song

Précédent : [Séquencement](sequencing.md) · [Sommaire](../GUIDE.md) · Suivant : [Looper](looper.md)

**En bref :** la page **Song** sert à construire un morceau entier à partir de
tes clips. Tu les poses les uns après les autres sur une ligne de temps, piste
par piste : intro, couplet, refrain... C'est l'**arrangement**. Quand le
morceau est prêt, tu l'exportes : en un seul fichier audio, en pistes
séparées, en MIDI ou en projet pour un autre logiciel.

Quelques mots utiles (voir aussi le [glossaire](../glossaire.md)) :

- **Morceau** (song) : tes clips mis bout à bout dans le temps, du début à
  la fin.
- **Arrangement** : l'ordre et la durée des parties d'un morceau.
- **Clip** : sur cette page, un bloc posé sur la ligne d'une piste, pour un
  nombre de mesures donné.
- **Clip source** : le clip de la piste (A1 à H16, ceux de la page Clips) que
  joue ce bloc.
- **Scène** : un ensemble de clips, un par piste (voir
  [Séquençage](sequencing.md#scènes)).
- **Marqueur** : un repère nommé sur la ligne de temps (par exemple
  « Refrain »).
- **Export** : la création d'un fichier sur la carte à partir de ton morceau.
- **Mixdown** : le morceau entier rendu en un seul fichier audio stéréo.
- **Stems** (à l'export) : un fichier audio par piste, par bus, par submix et
  par pad, pour les mixer ailleurs. Ne confonds pas avec la séparation de
  stems du glossaire : ici, rien n'est séparé, chaque partie est simplement
  écrite à part.

Appuie sur **SHIFT** + **Pad 12** pour ouvrir **Song**. Appuie à nouveau
dessus, sur Song, pour la fermer. Les touches propres à Song restent ses
actions : **B1** (**EXPORT**), **B2** (**MUTE**) et **B3** (**PLACE**, ou
**DUPLICATE** sur un clip). Chaque piste a une ligne (lane). Chaque ligne
contient des copies des clips de cette piste, placées sur la ligne de temps.
L'en-tête montre la mesure et le temps du curseur, et la boucle.

![Song](../../images/screens/song.png)

| Commande | Action |
| --- | --- |
| Encodeur | Déplace le curseur d'une mesure. |
| Pads | Sélectionnent une ligne. Une piste vide ouvre ses [cartes de nouvelle piste](tracks.md), puis revient à Song. |
| **K1** | Zoom (4–64 mesures). |
| **K2** / **K3** | Le clip source et la longueur (1–128 mesures) du prochain clip, ou ceux du clip sous le curseur. **K2** parcourt les clips sources de la piste qui contiennent des notes, plus le prochain vide (A1, A2 … H16). |
| **PAD BANK** | Montre les 16 pistes à la fois, ou de nouveau les lignes de la piste sélectionnée. Avec toutes les pistes affichées, copier, placer et effacer une plage de boucle agissent sur toutes les pistes. |
| **B3** | Place au curseur un clip avec le clip source de **K2** et la longueur de **K3**. Le curseur va à la fin du clip, là où ira le suivant. Sur un clip : le duplique juste après lui, le curseur sur la copie. |
| **B2** (**MUTE**) | Coupe (mute) ou réactive le clip. La lumière de la touche est allumée quand le clip est coupé. |
| **SHIFT** + **B2** (**MOTION**) | Ouvre le clip source sur la page Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Donne au clip sa propre copie de son clip source. |
| **SHIFT** + **B1** (**JAMS**) | Les jams que tu as jouées hors de Song, à placer après la fin du morceau (voir [Capture des jams](#capture-des-jams)). |
| Appui sur l'encodeur | Ouvre les notes du clip : Roll, ou Step Edit sur un kit. Sur un temps vide, place un clip, comme **B3**. Avec une partie en main : la place au curseur. |
| Encodeur maintenu | Le Menu, avec **COPY PART** (voir [Sections](#sections)) et, sur un clip, **MOVE CLIP** (voir [Déplacer un clip](#déplacer-un-clip)). |
| **CHOP** | Coupe le clip en deux au curseur. |
| **ERASE** | Supprime le clip. Avec une plage de boucle : retire ses mesures (voir [Sections](#sections)). |
| **SHIFT** + **ERASE** | Copie le clip, placé juste après lui. Avec une plage de boucle : copie ses mesures. |
| **NOTE REPEAT** | Répète le clip jusqu'au prochain marqueur. |
| **LOOP** | Appuie dessus sur la première mesure, déplace le curseur, appuie dessus sur la dernière mesure : c'est la boucle. Sur un clip, appuie deux fois sans bouger le curseur pour boucler les mesures du clip. Si une boucle est active, un appui la coupe. |
| **SHIFT** + appui sur l'encodeur | Ajoute un marqueur. Sur un marqueur : le nomme. |
| **−** / **+** | Sautent d'un marqueur à l'autre (sans marqueur, d'un bord de clip à l'autre). |
| **PLAY** | Joue le morceau depuis le curseur. |
| **SHIFT** + **PLAY** | Après l'arrêt du morceau : le reprend à la mesure où il s'est arrêté. |

Chaque modification de clip est une étape d'annulation. Pendant que la boucle
joue, à chaque tour, le clip de chaque piste joue son clip source depuis l'endroit
où en est le morceau : une boucle placée au milieu d'un clip plus long reste
donc en place. Un clip que tu modifies pendant qu'il joue s'entend à partir de
la mesure suivante.

Un clip qui se termine au milieu de son clip source coupe ses sons à sa fin : les
samples one-shot et les notes tenues ne débordent pas sur la mesure suivante.
Un clip qui se termine à la fin de son clip source les laisse résonner. Un clip
coupé (mute) placé après lui les arrête.

**Ligne de tempo** : **SHIFT** + **K1** (**BAR TEMPO**) règle le tempo à
partir de la mesure du curseur. Descends sous 30 (**Off**) pour retirer ce
point. **SHIFT** + **K2** (**SHAPE**) fait du changement un **Step** (un saut
net à sa mesure) ou une **Ramp** (une montée ou descente progressive depuis le
point précédent). Avant le premier point, c'est le tempo du projet qui joue :
appuyer sur une scène qui a son propre tempo le change.
Dès qu'il y a des points, la ligne s'affiche au-dessus des pistes avec le
tempo au curseur.

![La ligne de tempo](../../images/screens/songtempo.png)

## Déplacer un clip

1. Place le curseur sur le clip.
2. Maintiens l'encodeur pour ouvrir le Menu et choisis **MOVE CLIP**. Le
   curseur va à la première mesure du clip et l'en-tête affiche **MOVE** avec
   ses mesures.
3. Tourne l'encodeur jusqu'à la nouvelle première mesure. **−** et **+**
   sautent d'un marqueur à l'autre. Le clip montre où il atterrirait.
4. Pousse l'encodeur ou appuie sur **B3** (**PLACE**).

![Un clip en main sur Song](../../images/screens/songmove.png)

Un clip se déplace sur sa propre piste et rien d'autre ne bouge. Il ne se pose
que sur des mesures libres : par-dessus un autre clip, il a un contour rouge,
et le placer affiche **Bars not free**. **B1** (**CANCEL**) ou **ERASE** laisse
le clip où il était, et le pad d'une autre piste aussi. Le déplacement compte
pour une seule annulation.

## Insérer une scène

Tu peux mettre une scène entière dans le morceau, sur toutes les pistes à la
fois. Il faut que Settings > **SEQ** > **Scenes** soit sur **On**.

1. Sur [Scenes](sequencing.md#page-scenes), appuie sur le pad de la scène.
2. Maintiens l'encodeur pour ouvrir le Menu et pousse **INSERT INTO SONG**.
   Song s'ouvre avec le curseur à la fin du morceau. L'en-tête montre ce que
   tu as en main : **VERSE · 4 BARS**.
3. Tourne l'encodeur jusqu'à la mesure voulue, ou appuie sur **−** / **+**
   pour sauter d'un marqueur à l'autre. Pour l'ajouter à la fin, laisse le
   curseur où il est.
4. Pousse l'encodeur, ou appuie sur **B3** (**PLACE**). Ce qui se trouve au
   curseur et après se décale pour faire de la place, sur toutes les pistes.
   Le curseur va à la fin de la partie : pousse encore pour la placer une
   deuxième fois.
5. Appuie sur **B1** (**CANCEL**) ou **ERASE** pour la lâcher. Quitter Song la
   lâche aussi.

![Une scène en main sur Song](../../images/screens/songinsert.png)

- La partie a la longueur du plus long clip de la scène qui contient des
  notes, en mesures entières. Les clips plus courts se répètent.
- Chaque piste reçoit un clip qui joue le clip que la scène garde pour elle.
  Une piste éteinte, ou sur un clip vide, n'en reçoit pas. Une piste coupée
  (mute) dans la scène reçoit un clip coupé.
- Les clips de la scène eux-mêmes sont les clips sources : si tu en modifies
  un, les deux changent. **SHIFT** + **B3** (**OWN CLIP**) donne à un clip sa
  propre copie de son clip source.
- Le nom de la scène, ou **SCENE** et son numéro, devient un marqueur. Placée
  deux fois de suite, elle n'a qu'un marqueur.
- Le tempo propre de la scène va dans la ligne de tempo. Ce qui vient après
  garde le tempo qu'il avait.
- Une scène sans tempo joue au tempo du morceau. Placée là où le morceau n'a
  pas encore de point de tempo, elle garde le tempo que tu entends quand tu
  appuies sur son pad, si une autre scène a un tempo à elle.
- La plage de boucle se décale avec les mesures sur lesquelles elle est.
- Chaque placement compte pour une annulation. S'il n'y a plus de place (256
  clips ou 999 mesures), rien ne change et l'écran affiche **Song full**.

## Sections

**COPY PART** copie la partie où se trouve le curseur, de son marqueur jusqu'au
suivant (ou jusqu'à la fin du morceau), sur toutes les pistes :

1. Place le curseur dans la partie.
2. Maintiens l'encodeur pour ouvrir le Menu et pousse **COPY PART**. L'en-tête
   affiche le nom de la partie et ses mesures.
3. Déplace le curseur et pousse l'encodeur, ou appuie sur **B3** (**PLACE**),
   comme pour une scène.

Les marqueurs et les changements de tempo de la partie viennent avec elle.
Dans un morceau sans marqueurs, tout le morceau est une seule partie.

La plage de boucle marque n'importe quelle autre section à copier ou à
retirer.

1. Place le curseur sur la première mesure de la section et appuie sur
   **LOOP**. Place le curseur sur sa dernière mesure et appuie à nouveau sur
   **LOOP**. L'en-tête affiche **LOOP** avec les mesures.
2. Appuie sur **PAD BANK** pour agir sur toutes les pistes (l'en-tête affiche
   **ALL**), ou laisse tel quel pour agir sur la piste sélectionnée.
3. Appuie sur **SHIFT** + **ERASE** pour copier la section. L'en-tête affiche
   **COPY** et ses mesures.
4. Déplace le curseur et pousse l'encodeur, ou appuie sur **B3**
   (**PLACE**). Ce qui se trouve au curseur et après se décale pour faire de
   la place. Pousse à nouveau pour placer une autre copie à la suite, par
   exemple pour allonger une partie. Appuie sur **B1** (**CANCEL**) ou
   **ERASE** pour arrêter.

Pour retirer une section, règle la plage de boucle et appuie sur **ERASE**. Ce
qui vient après recule pour combler le trou. Avec toutes les pistes affichées,
les marqueurs et les points de tempo bougent aussi, et une copie apporte les
siens. Chaque placement et chaque effacement est une étape d'annulation.

Si tu lances la lecture depuis une mesure située après la plage de boucle, le
morceau joue jusqu'à sa fin et s'arrête.

## Enregistrer dans le morceau

Avec **SEQ RECORD** actif pendant que le morceau joue, chaque clip que tu
lances est placé dans le morceau.

1. Appuie sur **PLAY** sur Song. Le morceau joue depuis le curseur.
2. Appuie sur **SEQ RECORD**.
3. Lance des clips ou des scènes : sur Clips, sur Scenes, ou avec **SEQ**
   maintenu. Chaque lancement place un clip sur la ligne de cette piste là où
   il démarre : à la mesure suivante, ou, avec Settings > **SEQ** > **Launch**
   sur **Clip end**, quand le clip qui joue sur la piste (pour une scène, le
   plus long des clips qui jouent) se termine. En attendant, le clip en cours
   continue. Le clip placé s'allonge d'une mesure à la fois tant que son clip
   source joue. Après 128 mesures, un nouveau clip prend le relais.
4. Appuie à nouveau sur **SEQ RECORD**, ou sur **STOP**. Chaque clip se
   termine avec la mesure qui était en train de jouer.

Les punches de Pad FX que tu joues pendant l'enregistrement sont aussi écrits
dans le morceau. Ils s'arrêtent là où le morceau finit.

### Pistes audio

Sur la ligne d'une piste audio, **SEQ RECORD** enregistre l'entrée de la piste
sur la ligne. L'entrée est celle réglée sur **INPUT** (**B2**) dans Stage.

1. Appuie sur le pad de la piste pour sélectionner sa ligne. Place le curseur
   sur la mesure où commencer.
2. Appuie sur **SEQ RECORD**, puis sur **PLAY**. Après le décompte, la prise
   démarre au curseur, dans un nouveau clip qui a pour source le premier clip
   vide de la piste. Le clip a un cadre rouge et s'allonge d'une mesure à la
   fois.
3. Appuie à nouveau sur **SEQ RECORD**, ou sur **STOP**. Le clip se termine
   avec la mesure qui était en train de jouer. Son clip source a la même
   longueur.

- Appuie sur **SEQ RECORD** pendant que le morceau joue : la prise démarre à
  la mesure suivante.
- Les clips sous la prise lui cèdent la place.
- Si une boucle est active, la prise s'arrête quand la boucle revient au
  début. Une prise dure 128 mesures au maximum.
- **SHIFT** + **−** (Annuler) retire le clip et sa prise ensemble.

## Capture des jams

Perfect'OS garde chaque jam (chaque session où tu joues librement). De
**PLAY** à **STOP** hors de Song, il note pour chaque mesure le clip que
joue chaque piste, les pistes coupées, le tempo et les scènes que tu
lances. Tu n'as rien à armer. Chaque passage de **PLAY** à **STOP** est une
jam à part. Song affiche leur nombre en bas à droite (**3 JAMS**), avec un
point rouge pendant qu'une jam est en cours d'écriture.

1. Joue tes clips : lance des clips et des scènes, coupe et réactive
   des pistes, change le tempo.
2. Appuie sur **STOP**.
3. Ouvre Song (**SHIFT** + **Pad 12**) et appuie sur **SHIFT** + **B1**
   (**JAMS**).
4. Tourne l'encodeur pour choisir une jam, puis appuie sur **B3** (**TAKE**).

**JAMS** montre en grand la jam choisie : les scènes lancées, les mesures et
les clips de chaque piste. En dessous, chaque jam a une ligne avec une
petite image et sa durée, la plus récente en premier.

| Commande | Action |
| --- | --- |
| Encodeur, **−** / **+** | Choisissent une jam. |
| **K1** (**FROM**) / **K2** (**TO**) | La première et la dernière mesure à prendre. Le reste est grisé. |
| **B2** (**PLAY**), **PLAY** | Joue la jam de **FROM** à **TO**, comme Song la jouera. Appuie à nouveau, ou sur **STOP**, pour arrêter. |
| **B3** (**TAKE**), appui sur l'encodeur | Place les mesures après la fin du morceau. |
| **ERASE** | Supprime la jam. |
| **B1** (**BACK**) | Retour à Song. |

**TAKE** place les mesures après la fin du morceau, ou à la mesure 1 si le
morceau est vide, puis revient à Song :

- Chaque suite du même clip source sur une piste devient un seul clip. Une
  piste qui n'a rien joué, ou qui a joué un clip source vide, n'a pas de clip
  à cet endroit.
- Les mesures où une piste était coupée (ou où une autre piste était en solo)
  deviennent des clips coupés. **B2** (**MUTE**) en réactive un.
- Chaque scène lancée reçoit un marqueur avec son nom, ou **SCENE** et son
  numéro.
- Les changements de tempo deviennent des sauts (steps) dans la ligne de
  tempo.

> **Pour aller plus loin :** **TAKE** et **ERASE** sont chacun une étape
> d'annulation. Une jam reste dans la liste après que tu l'as prise.
> Perfect'OS garde les 8 jams les plus récentes et les enregistre avec le
> projet. Un passage de moins de 2 mesures n'est pas gardé. Une jam remplit
> Song jusqu'à 999 mesures et 256 clips ; un message te prévient quand une
> partie a été laissée de côté.

## Export

Exporter, c'est écrire ton morceau dans un fichier sur la carte, pour
l'écouter ailleurs ou le retravailler sur ordinateur. Appuie sur **B1**
(**EXPORT**) :

- **B2** exporte. Tourne d'abord l'encodeur pour choisir quoi :
  - un **MIXDOWN** : tout le morceau en un fichier WAV (32 bits flottant,
    24 bits ou 16 bits) ;
  - des **STEMS** : un WAV par piste et par bus, un par submix dans lequel des
    pistes jouent, un pour chaque pad de kit que le morceau joue, et le mix ;
  - un **MIDI FILE** : les notes, sans le son ;
  - un projet **MPC 3** ;
  - un **LIVE SET** Ableton.

  La touche affiche le choix. Nomme ensuite l'export (voir
  [Nommer](projects-and-files.md)). Un **MIDI FILE**, un projet **MPC 3** et
  un **LIVE SET** marchent aussi avec un morceau vide : ils prennent alors les
  clips.
- **B3** (**CLIP**) écrit le morceau dans un nouveau clip sur chaque piste,
  bout à bout.
- **B1** (**CANCEL**) revient au morceau.

![Export](../../images/screens/songexport.png)

Les exports vont dans `PerfectOS/Mixdowns`, `PerfectOS/Stems/<nom>/` et
`PerfectOS/MIDI` sur la carte. Un fichier `.mid` ouvert dans le navigateur
charge ses notes dans le clip de la piste sélectionnée.

> **Pour aller plus loin :** 32 bits flottant garde la meilleure qualité et ne
> sature pas ; 16 bits est le format du CD, le plus compatible.

### Stems des pads de kit

**STEMS** écrit aussi chaque pad de kit que le morceau joue dans un WAV à lui,
dans un dossier par kit placé à côté du WAV du kit : `03 Drums pads/A01
Kick.wav` est le pad A01 de la piste 3, nommé d'après son sample.

- Le WAV d'un pad est le pad après ses propres effets, son volume et son
  panoramique, avec le niveau, le panoramique et le mute de la piste de kit,
  comme ses envois de pad sont pris. Les effets, le filtre et la strip de
  mixer de la piste de kit ne s'y appliquent pas : si le kit n'en a aucun, ses
  pads additionnés donnent le WAV du kit.
- Le WAV propre du kit contient tous ses pads, comme avant. Utilise l'un ou
  l'autre, pas les deux.
- Un pad qui reste muet dans le morceau n'a pas de WAV. Les pads d'un kit figé
  ne sont pas séparés.
- Avec un plug-in actif dans les **MIDI FX** du kit (voir
  [Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)), les pads que
  seul le plug-in joue ont un WAV aussi. Perfect'OS regarde alors chaque pad
  de A01 à F12 qui a un son : l'écriture des stems peut donc être plus
  longue.

> **Pour aller plus loin :** quand il y a plus de stems qu'une seule lecture du
> morceau ne peut en écrire sur la carte, **STEMS** rejoue le morceau pour le
> reste des pads. La pastille de tâche de l'en-tête dit quel passage tourne
> (**STEMS 2/3**).
> Chaque lecture a exactement les mêmes coups.

### Projet MPC 3

**MPC 3** écrit `PerfectOS/MPC 3/<nom>.xpj` et son dossier
`<nom>_[ProjectData]` avec les samples. Les MPC One, Live, Key, X et le
logiciel MPC 3 l'ouvrent.

- Chaque piste de kit devient une piste de batterie (drum). Ses pads gardent
  leurs samples, couches, trim, boucle, accord, niveau, panoramique, mute
  group, enveloppe, filtre et warp.
- Un pad qui joue un instrument (SFZ, programme keygroup MPC, EXS,
  DecentSampler), ainsi qu'un pad de sample que ses clips jouent à d'autres
  hauteurs, devient une piste keygroup à part. Ses notes la suivent.
- Une piste keygroup devient une piste keygroup MPC.
- Une piste audio devient une piste audio MPC. La prise de chaque clip
  devient une région audio dans chaque séquence MPC qui le joue.
- Une piste plug-in devient une piste audio de ses rendus (prints). L'export
  rend d'abord chaque clip qui contient des notes, en sautant les rendus
  déjà à jour. Le projet doit avoir un fichier pour ses rendus : enregistre-le
  d'abord.
- Chaque scène devient une séquence MPC. Chaque piste joue le clip que la
  scène garde pour elle, rien là où la scène garde la piste éteinte, et le
  clip 3 dans la séquence 3 là où elle ne garde rien. Le morceau devient une
  seule séquence, **Song**, au premier numéro libre, et MPC 3 s'ouvre dessus.
- Une piste MIDI devient une piste MIDI MPC sur son canal, avec sa banque et
  son programme. Choisis son port de sortie sur le MPC.
- Une piste envoyée vers un submix joue dans le même submix dans MPC 3. Chaque
  submix dans lequel joue une piste garde son niveau, son panoramique, son
  mute et son solo.
- Les effets, les envois, les strips du mixer (trim, EQ, compresseur,
  largeur), le nom d'un submix, les bus coupés, les changements de tempo du
  morceau et les samples qui ne sont pas des fichiers WAV sont laissés de
  côté. Le message après l'export dit ce qui l'a été (**MIXER LEFT
  OUT** pour le mixer).

### Live Set Ableton

**LIVE SET** écrit `PerfectOS/Ableton/<nom> Project/` avec `<nom>.als`
dedans et une copie de chaque sample dans `Samples/Imported/`. Copie tout le
dossier sur un ordinateur et ouvre le `.als` dans Ableton Live 12.1 ou plus
récent.

- Chaque scène devient une scène de la Session View, avec son nom et son
  tempo. Le clip d'une piste dans cette scène est celui que la scène de
  Perfect'OS garde pour elle, aucun là où elle garde la piste éteinte, et le
  clip 3 dans la scène 3 là où elle ne garde rien.
- Le morceau est disposé dans l'Arrangement View. Ses marqueurs deviennent
  des locators, sa boucle devient la boucle de Live et ses changements de
  tempo deviennent de l'automation de tempo.
- Les notes jouent comme dans Perfect'OS : le swing, les ratchets, la vitesse
  du clip et la longueur propre de chaque ligne sont écrits.
- Chaque piste de kit devient un Drum Rack avec un Simpler sur chaque pad. Les
  pads gardent leur sample, trim, niveau, panoramique, accord, enveloppe, mode
  one shot ou gate, boucle, lecture inversée, warp et couches de vélocité. Un
  mute group devient un choke group.
- Un pad que ses clips jouent à d'autres hauteurs devient une piste à part
  avec un Simpler. Une piste keygroup devient un Simpler, ou un Sampler pour
  un instrument à plusieurs zones (Sampler demande Live Standard ou Suite).
- Une piste plug-in devient une piste MIDI de ses notes sans instrument, plus
  une piste audio de ses rendus à côté. L'export rend d'abord chaque clip
  qui contient des notes, comme pour MPC 3 : enregistre le projet d'abord.
- Une piste MIDI devient une piste MIDI. Chaque clip envoie son programme.
- Les prises d'une piste audio deviennent des clips audio.
- Chaque piste garde son niveau, son panoramique, son mute, son solo et ses
  envois. Les bus vers lesquels des pistes envoient deviennent des pistes de
  retour (return tracks).
- Les effets, la Motion, les filtres de pad, les envois de pad, les strips du
  mixer, les submixes et les bus coupés sont laissés de côté : une piste
  envoyée vers un submix joue vers le master. Le message après l'export dit
  **MIXER LEFT OUT** quand le mixer avait l'un d'eux.

---

Précédent : [Séquencement](sequencing.md) · [Sommaire](../GUIDE.md) · Suivant : [Looper](looper.md)
