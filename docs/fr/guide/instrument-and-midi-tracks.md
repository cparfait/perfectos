# Pistes d'instrument et MIDI

Précédent : [Plug-ins](plug-ins.md) · [Sommaire](../GUIDE.md) · Suivant : [Pistes audio](audio-tracks.md)

**En bref :** une piste d'instrument joue des notes avec les pads, comme un
petit clavier. Le son vient d'un plug-in (un synthé chargé depuis la carte)
ou d'un keygroup (un instrument fait de samples). Une piste MIDI, elle, ne
fait aucun son : elle envoie les notes à un instrument externe branché au MPC.
Ce chapitre décrit les pages de ces pistes, l'échantillonnage automatique, la
page **Keys** et les progressions d'accords.

Quelques mots utiles pour ce chapitre :

- Un **instrument** joue des notes de hauteurs différentes (un synthé, un
  piano), alors qu'un kit joue un son par pad (voir le
  [glossaire](../glossaire.md)).
- Un **plug-in** est un module de son chargé depuis la carte (voir
  [Plug-ins](plug-ins.md)).
- Un **preset** est un réglage tout prêt d'un plug-in, enregistré sous un nom.
- Une **note** est une hauteur, nommée par une lettre et une octave (C4 est le
  do du milieu, E4 le mi juste au-dessus) ou par un numéro de 0 à 127 (C4 est
  la note 60).
- Le **MIDI** est le langage que les instruments électroniques utilisent pour
  s'envoyer des notes et des réglages, par câble MIDI ou par USB. Il ne
  transporte pas de son, seulement des ordres (« joue telle note, à telle
  force »).

## Stage sur une piste plug-in

| Touche | Pages |
| --- | --- |
| **B1** | **PANEL** (un plug-in qui dessine son propre écran), **PRESETS** (ou **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Maintiens **SHIFT** sur une page de **B1** pour les touches propres au
plug-in :

| Touche | Avec **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS** : le sélecteur de plug-ins |
| **B2** | **PRESETS** : toute la liste des presets |
| **B3** | **TRANSPORT** : si le plug-in entend Play et Stop |

**PRESETS** : les presets du plug-in. Le nom de celui qui joue est en grand,
avec le précédent et le suivant dans les coins. Tourne l'encodeur pour charger
le suivant ; il se charge quand tu t'arrêtes de tourner. Appuie sur l'encodeur
pour toute la liste. Un plug-in sans presets affiche **PLUG-IN** à la place :
son nom, son format et la part de chaque bloc audio qu'il utilise.

**K1**–**K3** sont les trois mêmes boutons sur tous les plug-ins, appliqués à
ce que joue le plug-in :

- **K1** (**FILTER**) : à gauche du milieu un passe-bas (garde les graves), à
  droite un passe-haut (garde les aigus), coupé au milieu.
- **K2** (**ECHO**) : la quantité envoyée dans un écho en croche pointée, au
  tempo.
- **K3** (**SPACE**) : la quantité envoyée dans une réverbération.

Les répétitions de l'écho et la queue de la réverb continuent de sonner quand
tu ramènes leur bouton. Les boutons sont enregistrés avec la piste et
s'enregistrent en Motion (l'automation des mouvements de boutons). **ERASE** +
bouton en remet un sur off.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL** : la page propre du plug-in, quand il en dessine une (voir
[Plug-ins](plug-ins.md#lécran-propre-dun-plug-in)). C'est la première page
sous **B1** ; un plug-in qui n'en a pas commence sur **PRESETS**.

**EDIT** : tous les paramètres du plug-in. Tourne l'encodeur ou appuie sur
**−** / **+** pour les parcourir. Choisir un plug-in ouvre cette page, ou
**PANEL** une fois le plug-in ouvert s'il dessine son propre écran.

Le niveau, le panoramique et les envois de la piste sont sur le
[mixer](mixer-and-effects.md).

**ARP** : l'arpégiateur, qui joue les notes d'un accord tenu l'une après
l'autre. **K1** mode (Up, Down, Up-down, Random, Order), **K2** vitesse (1/4 à
1/64T), **K3** octaves (1–4). **SHIFT** + **K1** gate (durée des notes),
**SHIFT** + **K2** active ou coupe l'arpégiateur, **SHIFT** + **K3** hold
(maintien). L'arpégiateur est distinct de **NOTE REPEAT** : Note Repeat joue
ensemble, à chaque pas, tous les pads tenus. La lumière de la touche de la
page est allumée tant que l'arpégiateur est actif.

![ARP](../../images/screens/stagearp.png)

**CHORD** : un seul pad joue un accord tiré de la gamme. **K1** type (Triad,
Dia 7, Sus2, Sus4, Power, Dia 9), **K2** voicing, c'est-à-dire la façon de
répartir les notes (Close, Open, Drop 2, Spread), **K3** renversement.
**SHIFT** + **K1** active ou coupe les accords. **SHIFT** + **K3** hold
(maintien). La lumière de la touche de la page est allumée tant que les
accords sont actifs.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** est la dernière page sous **B2** d'une piste plug-in, keygroup ou
MIDI. Un **effet MIDI** ne traite pas le son : il change les notes de la piste
avant qu'elles arrivent à son instrument ou à sa sortie MIDI. La page contient
une chaîne de quatre effets au plus. Les notes les traversent de gauche à
droite, après **CHORD**, **ARP** et **NOTE REPEAT**. Les clips, les pads et
l'entrée MIDI passent tous par la chaîne. Un kit a aussi cette page, avec
quelques différences (voir [MIDI FX sur un kit](#midi-fx-sur-un-kit)).

Un effet est soit un des quatre effets intégrés ci-dessous, soit un plug-in
(voir [Plug-ins MIDI FX](plug-ins.md#plug-ins-midi-fx)).

La lumière de la touche de la page est allumée tant qu'un effet de la chaîne
est actif.

1. Appuie sur **B2** jusqu'à **MIDI FX**.
2. Appuie sur l'encodeur sur le **+**.
3. Tourne l'encodeur jusqu'à un effet et appuie sur **B3** (**ADD**) ou sur
   l'encodeur. **Plug-ins** ouvre la liste des plug-ins MIDI FX. **B1**
   (**BACK**) ferme la liste.
4. Règle l'effet avec **K1**–**K3**.

| Commande | Action |
| --- | --- |
| **K1**–**K3** | Les valeurs de l'effet. **SHIFT** : sa deuxième rangée. |
| **ERASE** + bouton | Remet la valeur par défaut |
| **−** / **+** | L'effet d'avant ou d'après, et le **+** |
| Appui sur l'encodeur | La page entière de l'effet. Appuie de nouveau, ou sur **B2**, pour la fermer. |
| **SHIFT** + appui sur l'encodeur | La fiche de l'effet : **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Un plug-in a aussi **TRANSPORT**, et **PRESETS** s'il en a. |
| **MUTE**, appui bref | Coupe ou remet l'effet |
| **ERASE**, appui bref | Retire l'effet |
| **SHIFT** + **ERASE** | Copie l'effet, placé juste après lui |

| Effet | K1 | K2 | K3 | Avec **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME** : 0 à 120 ms entre les notes | **DIR** : Up, Down ou Alternate | **TILT** : changement de vélocité de la première note à la dernière, −100 à 100 % | Rien |
| **ECHO** | **TIME** : 1/32 à 1/1, avec triolets et pointées | **REPEATS** : 1 à 8 répétitions | **DECAY** : vélocité perdue à chaque répétition, 0 à 100 % | **K1** **PITCH** : −12 à +12 demi-tons à chaque répétition. **K2** **GATE** : durée maximale d'une répétition, 10 à 100 % de **TIME** |
| **SCALE** | **MODE** : Steps, Convert, Nearest, Up, Down ou Drop | **KEY** : Project ou C à B | **SCALE** : Project ou une gamme | **K1** **MOVE** : −14 à +14 degrés le long de la gamme, après **MODE**. **K2** **HOME** : la touche qui joue la fondamentale en **Steps** |
| **RANDOM** | **VELOCITY** : changement maximal, vers le haut ou le bas, 0 à 100 % | **CHANCE** : la chance qu'une note joue, 0 à 100 % | **OCTAVE** : la chance qu'une note change d'octave, 0 à 100 % | **K1** **RANGE** : jusqu'où elle bouge, 1 à 3 octaves vers le haut ou le bas |

**STRUM** joue les notes d'un accord l'une après l'autre, dans l'ordre des
hauteurs, comme une main qui gratte une guitare. La première note n'est pas
retardée. Une note jouée jusqu'à 30 ms après la première fait partie de
l'accord. Avec **DIR** sur **Alternate**, le sens change à chaque accord. Une
note seule compte comme un accord : elle inverse donc aussi le sens.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** répète chaque note au tempo. Chaque répétition dure autant que la
note, dans la limite de **GATE**. L'image montre sa page entière.

![La page entière d'ECHO](../../images/screens/stagemidifxechopage.png)

**SCALE** joue la piste dans une autre tonalité et une autre gamme. **KEY** et
**SCALE** règlent celles que tu entends. **Project** est la tonalité et la
gamme réglées dans [Keys](#keys). L'image montre quelle touche joue quelle
note.

- **Steps** : chaque touche joue la note suivante de la gamme, touches noires
  comprises. Utilise-le quand les pads ou le clavier jouent les douze notes.
  Douze touches couvrent plus d'une octave : avec une gamme de sept notes, une
  octave de touches donne une octave et cinq notes de la gamme. **HOME** est la
  touche qui joue la fondamentale. Les touches très loin de **HOME** sont
  muettes, parce que leurs notes sortiraient de la plage du MIDI. Dans un
  nouveau **SCALE**, le pad 1 joue la fondamentale. Après avoir changé l'octave
  de la piste avec **−** / **+**, ou sa transposition, règle de nouveau
  **HOME** ou **MOVE**.
- **Convert** : pour des pads et des clips qui sont déjà dans la tonalité et la
  gamme du projet. Chaque note devient le même degré de la nouvelle tonalité et
  de la nouvelle gamme : une mélodie en C Major joue en C Minor. Il lit les
  notes dans la tonalité du projet : laisse donc la transposition de la piste à
  0. Deux touches peuvent jouer la même note quand l'une n'est pas dans la
  gamme du projet, ou quand les deux gammes n'ont pas le même nombre de notes.
- **Nearest**, **Up** et **Down** ne déplacent que les notes qui ne sont pas
  dans la gamme, vers une note qui y est. Deux touches peuvent alors jouer la
  même note. **Nearest** descend quand deux notes sont aussi proches. **Drop**
  supprime la note.

**MOVE** déplace le résultat le long de la gamme : +2 monte d'une tierce dans
une gamme de sept notes. Un nouveau **SCALE** démarre en **Steps** si la gamme
du projet est Chromatic, sinon en **Convert**. En disposition Drums, **SCALE**
ne fait rien, et à lui seul il n'allume pas la touche de la page.

![SCALE en Steps](../../images/screens/stagemidifxscale.png)

![SCALE en Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** ajoute du hasard. Il change chaque note d'un accord séparément.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- Les MIDI FX ne modifient jamais un clip. Effets coupés ou retirés, la piste
  joue les notes du clip telles quelles.
- **SEQ RECORD** écrit les notes d'avant les MIDI FX, avec celles d'**ARP** et
  de **NOTE REPEAT**.
- Les exports en fichier MIDI, Live Set et MPC écrivent les notes sans les MIDI
  FX. Les rendus (prints) d'une piste plug-in dans un export Live Set ou MPC
  ont le son avec les MIDI FX.
- Une piste gelée a le son avec les MIDI FX. Changer la chaîne demande d'abord
  **Unfreeze track N?** (voir [Geler une piste](tracks.md#geler-une-piste)).
- Sur une piste avec des MIDI FX, une note que tu joues à la main sort en MIDI
  jusqu'à 3 ms plus tard.
- Tant qu'un effet est actif, **STOP** arrête aussi une note que tu tiens à la
  main ; sur un kit, un pad en Note On.

### MIDI FX sur un kit

La page **MIDI FX** d'un kit est la cinquième sous **B2**, après **CLOUD**. En
mode Basic, elle vient juste après **PLAY**. Ses effets valent pour tout le
kit, pas pour un seul pad. Sur cette page, **−** / **+** passent d'un effet à
l'autre et ne changent pas de banque.

![STRUM sur un kit, suivi d'un plug-in](../../images/screens/stagekitmidifx.png)

- Les pads A01 à F12 passent par les effets. Les pads F13 à H16 jouent sans
  passer par eux, inchangés.
- **STRUM** joue l'un après l'autre les pads frappés ensemble, dans l'ordre des
  pads : **DIR** sur **Up** commence par le pad le plus bas, **Down** par le
  plus haut, et **Alternate** change de sens à chaque fois.
- **ECHO** n'a pas de **PITCH**, **RANDOM** n'a ni **OCTAVE** ni **RANGE**, et
  **SCALE** n'est pas dans la liste. Sur un kit, une autre note est un autre
  pad.
- Un coup garde sa hauteur, son filtre et sa slice, et le son propre à son pas.
  Les répétitions d'**ECHO** les ont aussi.
- Un pad One Shot en boucle s'arrête au coup suivant : chaque répétition
  d'**ECHO** l'arrête ou le relance donc.
- Un plug-in joue les pads A01 à F12 avec les notes 36 à 127 : 36 est A01, 52
  est B01. Ses propres notes jouent les pads tels qu'ils sont réglés. Un coup
  qu'il renvoie avec la même note et au même moment garde sa hauteur, son
  filtre, sa slice et le son de son pas ; un coup qu'il retarde joue le pad tel
  qu'il est réglé.
- Les notes propres d'un plug-in sont dans le mixdown et les stems du morceau.
  Elles ne sont pas dans les exports en fichier MIDI, Live Set et MPC.
- Une piste qui devient un kit perd ses MIDI FX, par exemple une piste keygroup
  sur laquelle tu charges un kit MPC.

![RANDOM sur un kit](../../images/screens/stagekitmidifxrandom.png)

> **Pour aller plus loin :** les limites tant que les MIDI FX d'un kit sont
> actifs :
>
> - Quand deux pads d'un même mute group jouent sur le même pas et que l'un
>   d'eux est après F12, tu entends celui qui va jusqu'à F12.
> - Tant qu'un plug-in de la chaîne est actif et envoie des notes, un pad en
>   Note On ne tient qu'une hauteur à la fois. En **16 LEVELS**, une deuxième
>   hauteur arrête la première.
> - Un plug-in qui ne termine pas une note laisse sonner un pad en Note On.
>   Appuie sur **STOP**, coupe la piste ou mets le plug-in en bypass pour
>   l'arrêter.
> - Tant qu'un plug-in qui a de la latence est actif, les pads F13 à H16
>   sonnent plus tôt que les autres.

### FX

**FX** : la chaîne d'effets de la piste. **K1**–**K3** règlent l'effet
affiché ; maintiens **SHIFT** pour sa deuxième rangée. **−** / **+** passent
à l'effet d'avant ou d'après, et au **+**. Un appui sur l'encodeur sur un
effet l'ouvre sur la page de chaîne de la piste (toutes ses rangées, et
l'écran propre d'un plug-in) ; **SAMPLE** ramène à Stage. Un appui sur le
**+** ouvre le sélecteur d'effets : une fois l'effet ajouté, ou avec **B1**
(**BACK**), tu reviens sur Stage. Tape sur **MUTE** pour couper ou remettre
l'effet et sur **ERASE** pour le retirer ; **SHIFT** + **ERASE** le copie.
Ce sont les touches FX du mixer (voir [FX](mixer-and-effects.md#fx)).

## Pistes keygroup

Un **keygroup** est un instrument fait de samples, répartis sur les notes :
chaque note joue le sample le plus proche, transposé à la bonne hauteur. Une
piste keygroup joue un seul instrument sur ses pads et ses touches : un SFZ,
un programme keygroup MPC, un EXS, un preset DecentSampler, un preset
SoundFont ou un seul sample. Ses pads jouent des notes, comme sur une piste
plug-in.

Pour en créer une : sélectionne une piste vide, tourne jusqu'à **Keygroup** et
appuie sur l'encodeur. Choisis l'instrument ou le sample dans le navigateur.
**SAMPLE SELECT** sur la piste rouvre le navigateur pour le changer. **B2**
(**PREVIEW**) joue chaque sample, programme ou instrument quand tu passes
dessus, comme sur un kit. Le fader règle le niveau de pré-écoute. Perfect'OS
garde ces deux réglages au redémarrage.

| Touche | Pages |
| --- | --- |
| **B1** | **TRIM** (**ZONES** sur un instrument), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES sur une piste keygroup](../../images/screens/keygroupzones.png)

**TUNE** décale toutes les notes. **AMP ENV** et **FILT ENV** ont la rangée
**SHIFT** d'un pad de kit : **SHIFT** + **K1** le sustain (maintien),
**SHIFT** + **K2** le decay compté depuis le début ou depuis la fin,
**SHIFT** + **K3** le release (le decay en mode Note On).

Le fader démarre sur le volume du son et peut servir de pitch bend (variation
de hauteur). La molette de pitch et la pédale de sustain d'un clavier MIDI le
jouent aussi.

> **Pour aller plus loin :** dans un export MPC 3, une piste keygroup devient
> une piste keygroup MPC, et les pistes keygroup d'un projet MPC 3 s'ouvrent
> comme pistes keygroup.

### La note d'un sample seul

Quand un sample est chargé ou enregistré, Perfect'OS trouve la note qu'il
contient : une note de basse, une note chantée, une note de synthé, ou la
fondamentale d'un accord plaqué (stab). Une piste keygroup faite de ce seul
sample le joue à sa hauteur d'origine sur la touche de cette note, entre G3 et
F#4. Les pads et un clavier MIDI jouent alors les notes qu'ils indiquent.

1. Crée une piste keygroup et charge une note de basse jouée en mi (E).
2. Joue E4 sur les pads ou sur un clavier MIDI. Le sample joue tel
   qu'enregistré.
3. Joue D4. Le sample joue un ton plus bas.

- Une batterie, une phrase, un bruit ou une hauteur qui glisse n'a pas de
  note. Le sample joue à sa hauteur d'origine sur C4 (note 60).
- Un instrument (SFZ, programme, EXS, DecentSampler, SoundFont) garde les
  notes définies dans son fichier.
- Les samples des projets enregistrés avec des versions plus anciennes jouent
  sur C4, comme avant.
- **TUNE** décale le sample à partir de là.
- Un export MPC 3 joue le sample à partir de la même note.

### Échantillonner automatiquement un plug-in

Auto sample joue une piste plug-in une touche à la fois et enregistre chaque
note. Le résultat est un programme keygroup MPC sur une nouvelle piste
keygroup. Il ne demande presque pas de processeur et s'ouvre sur MPC One,
Live, Key, X, Force et MPC Beats.

1. Sélectionne la piste plug-in et règle le son voulu.
2. Appuie sur **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** à
   nouveau ferme la fiche.
3. Attends la vérification (**CHECKING**, quelques secondes). Elle joue
   quelques notes et découvre quel genre de plug-in c'est. Si le plug-in est
   encore en train de s'ouvrir, la fiche affiche **OPENING** et lance la
   vérification quand il est prêt ; **WAITING** signifie qu'un rendu (print)
   est en cours.
4. Règle les cartes. **B2** (ou l'encodeur) affiche la rangée suivante.
5. Appuie sur **B3 SAMPLE** (ou appuie sur l'encodeur).

| Rangée | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW** : note la plus grave | **HIGH** : note la plus aiguë | **STEP** : demi-tons entre les notes, 1–24 |
| **NOTE** | **LAYERS** : couches de vélocité, Auto ou 1–8 | **HOLD** : durée de maintien de chaque touche (jusqu'à 20 s), ou Auto | **TAIL** : plus long relâchement mesuré |
| **SOUND** | **TAP** : Pre FX ou Post FX | **LOOP** : Auto, On ou Off | **LEVEL** : tel que joué, ou le plus fort à −1 dB |

Une **couche de vélocité** est un enregistrement de la même note jouée à une
certaine force : plus il y a de couches, plus le son réagit finement à la
frappe.

![La fiche AUTO SAMPLE](../../images/screens/autosample.png)

> **Sur des pads, comme DFOS :** maintiens **SHIFT** et appuie sur **B3**
> (**TO PADS**) au lieu de **B3** (**SAMPLE**), ou maintiens **SHIFT** et
> enfonce l'encodeur. L'échantillonnage est le même, mais chaque note
> enregistrée va sur son propre pad d'un nouveau kit, sur la première piste
> vide (la note la plus grave sur A01, puis les suivantes ; pour chaque note,
> la couche la plus forte), au lieu d'un keygroup. Les samples restent
> rangés dans `PerfectOS/Samples/Keygroups/<nom>/`. Sans piste vide, ils y
> sont enregistrés, mais aucun kit n'est créé. Pratique pour sampler une
> boîte à rythmes son par son (une note MIDI par son, **STEP** à 1) ou des
> one-shots de synthé.

Sous les touches, la fiche indique combien de samples elle va créer, les
touches, la durée approximative de l'échantillonnage (**TIME**, une fois que
la vérification a joué le plug-in) et la place maximale prise sur la carte
(**CARD**).

Les pads jouent le plug-in, pour essayer le son d'abord ; **−** / **+**
changent leur octave. Pendant l'échantillonnage, les repères au-dessus des
touches s'allument à mesure que chaque note est faite, et la note en cours
d'enregistrement se dessine pendant qu'elle joue : la partie tenue, puis le
relâchement. **B1 CANCEL** l'arrête et supprime ce qui a été créé.

Une fois terminé, le programme est dans **PerfectOS/Samples/Keygroups/<nom>/** :

- **<nom>.xty** : le fichier de piste pour MPC 3. C'est celui que montre le
  navigateur de Perfect'OS.
- **<nom>_[TrackData]** : les samples, et **<nom>.xpm**, le programme pour
  un MPC en version 2 et pour MPC Beats. Pour l'utiliser là-bas, copie tout
  le dossier **<nom>** et charge le .xpm depuis **<nom>_[TrackData]**.

> **Pour aller plus loin :** un .xpm contient 4 couches de vélocité par
> keygroup. S'il y en a plus, chacune de ses 4 couches joue les vélocités de
> deux couches (pour 8 couches : les couches 2, 4, 6 et 8). Le .xty et la
> piste keygroup dans Perfect'OS les ont toutes.

La première piste vide devient une piste keygroup, avec les clips, les clips
du Song, le mixage et le pitch bend de la piste plug-in. Avec **TAP** sur Pre
FX, elle reçoit aussi les effets de la piste plug-in (pas les effets
plug-ins) ; sur Post FX, les effets sont dans les samples. La piste plug-in
reste telle quelle. **SHIFT** + **−** annule la nouvelle piste ; les fichiers
restent sur la carte.

La vérification règle ces points pour toi ; la pastille de la fiche affiche le
type trouvé :

| Trouvé | Ce que fait Auto sample |
| --- | --- |
| **KEYS** | Échantillonne toutes les **STEP** touches, comme réglé. |
| **MONO** | Le programme joue une note à la fois et glisse (glide) comme le plug-in (**GLIDE** affiche la durée). **Mono, legato** : une touche enfoncée pendant qu'une autre est tenue prolonge la note. **Mono, retrigger** : elle relance la note. |
| **SPLIT** | Le plug-in a deux sons côte à côte sur le clavier (une basse sous un lead). Une ligne sur les touches montre où commence le son du haut. Chaque côté est vérifié à part et reçoit son propre jeu mono ou poly, son maintien, ses boucles, son relâchement et sa réponse à la vélocité. |
| **DRUMS** | Échantillonne chaque touche qui produit un son, un sample par touche. **STEP** n'est pas utilisé. Chaque son de batterie joue en entier, même sur une frappe très courte. |
| **VELOCITY** | Combien de couches de vélocité le son demande : **Tone, 5 layers** quand son timbre change avec la vélocité, **Accent at 101** quand il fait un saut (une couche commence là), **Level only** quand seul son niveau change (une couche : la Velocity du keygroup la suit). **LAYERS** sur Auto prend ce nombre, jusqu'à 8. |
| **TAKES ×3** | Chaque touche est enregistrée trois fois et le programme joue les prises à tour de rôle. |
| **LOOPS** | Le son continue tant qu'une touche est tenue : chaque note boucle et joue aussi longtemps que tu tiens le pad. Avec **LOOP** sur Auto, ce réglage suit la vérification ; mets-le sur On ou Off pour choisir toi-même. |
| **HOLD Auto** | Un son stable est tenu 2 s. Un son qui bouge pendant qu'il est tenu (un LFO lent, des oscillateurs désaccordés) est tenu 8 s et reçoit une longue boucle, pour que son mouvement continue. Un son qui s'éteint est tenu jusqu'à ce qu'il ait disparu. |

> **Pour aller plus loin :** sur une piste keygroup issue d'un programme
> **MONO**, une touche enfoncée pendant qu'une autre est tenue fait ce que
> faisait le plug-in : elle prolonge la note sur la nouvelle touche (legato)
> ou relance la note (retrigger). Relâche cette touche pendant que la première
> est encore tenue, et la note revient à la première. Un pas **Slide**
> prolonge toujours la note, sur n'importe quelle piste keygroup. Le glide est
> enregistré dans le programme, il marche donc aussi sur un MPC. Les exports
> MPC 3 règlent **Mono Retrig** en conséquence. Un MPC en version 2 n'a pas
> ce réglage et relance toujours la note.

> **Pour aller plus loin :**
>
> - Chaque touche couvre les notes jusqu'à mi-chemin de la touche
>   échantillonnée suivante.
> - **LOOP** trouve une boucle dans la partie tenue de chaque note et la
>   fond en fondu enchaîné (crossfade) : les nappes et les orgues tiennent.
>   Les sons qui bougent pendant qu'ils sont tenus reçoivent une boucle de
>   plusieurs secondes. Les sons qui s'éteignent pendant qu'ils sont tenus
>   (cordes pincées, une 303) ne sont pas bouclés en Auto ; mets **LOOP** sur
>   On pour les tenir.
> - Quand tu relâches une touche, la note s'éteint comme celle du plug-in :
>   Auto sample mesure la vitesse à laquelle le plug-in décroît et ce qui
>   continue de sonner (échos, réverb), et règle le relâchement du programme
>   en conséquence. Un son qui continue de sonner joue comme deux keygroups
>   sur les mêmes touches, l'un avec le relâchement court, l'autre avec le
>   long.
> - **VEL**, dans la rangée au-dessus des cartes, montre les 16 frappes d'une
>   touche jouées par la vérification, de douce à forte, chaque barre aussi
>   haute que son timbre. Les couches alternent pleines et pâles ; celles d'un
>   accent sont ambre. Chaque couche est enregistrée à sa vélocité la plus
>   haute.
> - **LEVEL** démarre sur « tel que joué » : la piste keygroup est aussi forte
>   que la piste plug-in avec les mêmes réglages. À −1 dB, tous les samples
>   sont montés de la même quantité (le plus fort à −1 dB), pour que les
>   couches de vélocité gardent leur équilibre.
> - Le programme suit la vélocité autant que le faisait le plug-in. Un
>   plug-in qui joue toutes les notes au même niveau donne un programme qui
>   fait pareil.
> - Une touche où le plug-in ne fait aucun son est laissée de côté.
> - Un sample identique des deux côtés (un synthé mono) est enregistré en WAV
>   mono. Il prend moitié moins de place sur la carte et en mémoire, et sonne
>   pareil.

Certaines choses ne tiennent pas dans des samples ; le programme ne les a donc
pas :

- Ce que font la molette de modulation, l'aftertouch et les autres
  contrôleurs dans le plug-in.
- Les mouvements qui suivent le tempo (un arpège, un LFO ou un délai
  synchronisés). Ils sont enregistrés au tempo de l'échantillonnage.
- Plus d'un split. Un seul est trouvé ; un plug-in avec trois sons côte à côte
  en donne deux.
- Sur un MPC, le côté mono d'un split coupe sa note précédente mais ne glisse
  pas, et un programme joue en mono ou en poly dans son ensemble. Dans
  Perfect'OS, chaque côté joue comme le plug-in, sauf si le programme a plus
  de 4 couches de vélocité : la piste joue alors le .xty, où le côté mono ne
  glisse pas non plus.

### Échantillonner automatiquement un instrument externe

Auto sample marche aussi sur une piste MIDI. Perfect'OS joue l'instrument en
MIDI et enregistre son son depuis une entrée. Cela se fait en temps réel :
chaque note joue pendant son maintien et son relâchement.

1. Branche l'instrument : le MIDI depuis le MPC (la prise MIDI Out ou l'USB)
   et son audio sur les entrées arrière.
2. Sélectionne la piste MIDI et joue les pads pour vérifier que l'instrument
   répond.
3. Appuie sur **SHIFT** + **Pad 11** (Resample).
4. Sur la rangée **SOUND**, règle **SOURCE** (**K1**) sur l'entrée où est
   branché l'instrument : Rear, Rear L, Rear R, Mic ou USB. Elle démarre sur
   Rear.
5. Joue un pad et regarde le vu-mètre **IN**. Ambre signifie proche de la
   saturation : baisse le volume de l'instrument.
6. Règle les autres cartes comme pour un plug-in et appuie sur
   **B3 SAMPLE**.

![La fiche AUTO SAMPLE sur une piste MIDI](../../images/screens/autosamplemidi.png)

Perfect'OS écoute d'abord l'entrée une fois sans rien jouer, puis joue une
note courte pour mesurer le temps de réponse de l'instrument. La vérification
(**CHECKING**) suit, et l'échantillonnage démarre juste après sans réécouter
l'entrée. Chaque sample commence là où son son commence.

- Ne joue pas de l'instrument pendant l'échantillonnage. Appuyer sur **PLAY**
  l'arrête.
- **SOURCE** est l'entrée audio propre de la piste (la page **AUDIO** dans
  Edit ; voir [Entendre l'instrument dans la piste](#entendre-linstrument-dans-la-piste)) :
  tu entends donc l'instrument à travers la piste. La source d'Input Config
  n'est pas utilisée et ne change pas ; son gain s'applique.
- **No sound at the input** (aucun son à l'entrée ; **NO SOURCE** quand
  aucune n'est réglée) : vérifie les câbles, le canal MIDI et **SOURCE**.
- **The input is not quiet** (l'entrée n'est pas silencieuse) : quelque chose
  sonne ou ronfle sur l'entrée avant la première note.
- **G#3 clips** (la touche est nommée) : l'instrument a atteint la pleine
  échelle sur cette touche, sur trois échantillons d'affilée ou plus. Baisse
  l'instrument et recommence. Un pic qui touche la pleine échelle sur un ou
  deux échantillons est conservé.
- Quand l'échantillonnage s'arrête, la raison reste en haut de la fiche en
  ambre, avec la touche où il s'est arrêté en ambre sur les touches, jusqu'à
  ce que tu appuies à nouveau sur **SAMPLE**.
- Le programme va sur la première piste vide, comme piste keygroup, avec les
  clips, les clips du Song et le mixage de la piste MIDI. La piste MIDI
  reste telle quelle.

## Keys

Maintiens **SAMPLE** sur une piste d'instrument pour voir **Keys**. Les 16
pads remplissent l'écran. Chaque pad affiche sa note et son degré dans la
gamme. Les fondamentales (la note qui donne son nom à la gamme) sont à la
couleur de la piste. Tant que tu maintiens **SAMPLE**, **K1** règle la
fondamentale, **K2** la gamme et **K3** la disposition des pads.

![Keys](../../images/screens/keys.png)

- **K1** : fondamentale. **K2** : gamme. **K3** : disposition (Scale,
  Chromatic, Chords, 16 Levels, Drums ou Prog). Chromatic joue tous les
  demi-tons à partir de la fondamentale : il n'a donc pas de **K2**. Drums
  dispose les pads comme ceux d'un kit, avec **K3** seul ; voir [Plug-ins](plug-ins.md#plug-ins-de-boîte-à-rythmes).
  Prog joue des progressions d'accords ; voir
  [Progressions d'accords](#progressions-daccords).
- **−** / **+** : octave.
- **SHIFT** + **K3** : transpose les pads de −12 à +12 demi-tons.
- Appui sur l'encodeur : ouvre Edit.

La tonalité et la gamme appartiennent au projet. La disposition appartient à
chaque piste. Pour jouer la gamme sur les touches blanches d'un clavier MIDI,
voir [MIDI et synchro](midi-and-sync.md).

## Progressions d'accords

Le moyen le plus rapide d'avoir des accords, sur toute piste sauf une piste
audio ou une piste en disposition Drums : maintiens **16 LEVELS** et appuie sur
**B2** (**CHORDS**). Les pads jouent alors la progression d'accords de la
piste. Maintiens à nouveau **16 LEVELS** pour **B2** (**FILE**), les fichiers
de progressions sur la carte, et **B3** (**SET**), pour créer tes propres
accords. Voir [Kits et sampling](kits-and-sampling.md). L'élément **HERE** du
menu de l'encodeur sur Stage propose aussi **CHORDS** et **CHORD FILE**.

La disposition **Prog** joue une progression d'accords (une suite d'accords) :
chaque pad joue un accord. Perfect'OS lit les fichiers de progressions MPC 3
(`.progression`). Une progression a jusqu'à 48 accords, 16 dans chacune des
banques de pads A à C.

![Disposition Prog](../../images/screens/keysprog.png)

1. Maintiens **SAMPLE** sur une piste d'instrument pour voir **Keys**.
2. Tourne **K3** jusqu'à **Prog**.
3. Tourne l'encodeur pour choisir une progression. Son nom s'affiche à
   l'écran.
4. Joue les pads. Appuie sur **PAD BANK** pour les banques B et C.

L'accord marqué comme fondamental dans le fichier est à la couleur de la
piste. Un pad sans accord est sombre.

| Commande | Action |
| --- | --- |
| Encodeur | Choisit la progression |
| **K1** | Tonalité. Tous les accords passent dans la nouvelle tonalité. |
| **K2** | Voicing : File (comme dans le fichier), Close, Open ou Spread |
| **K3** | Disposition |
| **−** / **+** | Octave |
| **PAD BANK** | Banques A–C |

Perfect'OS cherche les progressions dans ces dossiers de la carte SD, et dans
leurs sous-dossiers jusqu'à quatre niveaux (par exemple un dossier par style) :

- `PerfectOS/Progressions` (tes propres progressions)
- `Progressions`
- `PerfectOS/Samples/Expansions` (dans les dossiers de chaque expansion)

### Créer tes propres accords

1. Dans **Keys**, règle **K3** sur Scale, Chromatic ou Chords.
2. Maintiens les pads de l'accord. **B2** affiche **STORE**.
3. Appuie sur **B2**. La disposition passe à **Prog**. Les pads vides sont
   entourés.
4. Appuie sur le pad où ranger l'accord. Pour annuler, appuie sur **B1**
   (**BACK**).

![Ranger un accord](../../images/screens/keysprogstore.png)

Perfect'OS enregistre la progression dans `PerfectOS/Progressions` sur la
carte SD. Une nouvelle progression s'appelle Mine 1, Mine 2, etc. Quand tu
ajoutes un accord à une progression d'un autre dossier, Perfect'OS enregistre
la copie modifiée dans `PerfectOS/Progressions` et ne touche pas au fichier
d'origine.

Le projet garde la progression de chaque piste, sa tonalité et son voicing.

## Pistes MIDI

Une piste MIDI envoie ses pads, ses clips et son arpégiateur à un
instrument externe, sur son propre port et son propre canal. Un **canal
MIDI** (1 à 16) est comme une adresse : un instrument réglé sur le canal 2
n'écoute que les messages du canal 2.

Pour en créer une : sélectionne une piste vide, tourne jusqu'à **MIDI** et
appuie sur l'encodeur. Tourne jusqu'à **Out jack**, **USB-C** ou **All USB**
et appuie à nouveau.

| Touche | Pages |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT** : ouvre les pages Edit. |

**DEVICE** : **K1** port (la prise MIDI Out, l'USB-C, tous les appareils USB,
ou un appareil USB par son nom), **K2** canal. L'image montre les notes qui
sortent.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM** : bank MSB, bank LSB et numéro de programme (les numéros qui
choisissent un son dans la mémoire de l'instrument). Perfect'OS les envoie
quand ils changent et au chargement de la piste. **Off** n'envoie rien. Le
dessin montre les 128 programmes, seize par rangée, avec celui envoyé
allumé ; les cartes donnent les numéros.

**EDIT** (**B3**) : toutes les pages de la piste MIDI (voir
[Pages Edit sur une piste MIDI](#pages-edit-sur-une-piste-midi)). Appuie sur
**SAMPLE** pour revenir à Stage.

**CC** : trois CC MIDI sur **K1**–**K3**. Un **CC** (Control Change) est un
message MIDI qui fait bouger un réglage de l'instrument, comme un bouton à
distance. **SHIFT** + bouton règle ce que le bouton envoie : un numéro de CC,
un CC 14 bits, du pitch bend, de la pression de canal ou un NRPN. Les
mouvements de boutons s'enregistrent en Motion. Chaque contrôleur affiche son
nom General MIDI au-dessus d'une barre de son niveau ; les cartes donnent les
numéros.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** échantillonne l'instrument dans un programme keygroup ;
voir
[Échantillonner automatiquement un instrument externe](#échantillonner-automatiquement-un-instrument-externe).

> **Pour aller plus loin :** pour la conception des pistes MIDI, voir les
> [notes de conception des pistes MIDI](../../MIDI_TRACKS.md) (en anglais).

### Pages Edit sur une piste MIDI

Appuie sur **B3** (**EDIT**) dans Stage. **B1** et **B3** vont à la page
précédente et suivante. **B2** (**MAP**) liste toutes les pages : tourne
l'encodeur jusqu'à l'une d'elles et appuie pour l'ouvrir. Sur une page à deux
rangées de cartes, tourne l'encodeur pour changer de rangée.

| Page | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY** : −50 à +50 ms. − envoie les notes du clip autant en avance, pour un instrument entendu en retard (un instrument sur ordinateur : environ −12 ms) ; + les retarde. Ce que tu joues sort tout de suite (jusqu'à 3 ms plus tard avec des MIDI FX), retardé seulement par un délai + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Deuxième rangée : le programme propre à ce clip, envoyé quand le clip démarre |
| **SLOTS 1**–**8** | Trois boutons par page, 24 en tout. Deuxième rangée : ce que chacun envoie (CC, CC 14 bits, pitch bend, pression de canal ou NRPN). | | |
| **PADS** | **LAYOUT**, comme dans Keys | **NOTE** : en Drums, la note du dernier pad joué, avec son nom de batterie General MIDI | |
| **EXPRESS** | **BEND** | **PRESSURE** : comment la pression des pads est envoyée (Poly, Channel ou Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE** : un fichier `.syx` dans `PerfectOS/SysEx` sur la carte | **ON LOAD** : l'envoyer au chargement du projet | Appuie sur l'encodeur pour l'envoyer tout de suite |

Les trois premiers slots sont les boutons de la page **CC** dans Stage.

> **Pour aller plus loin :** un fichier SysEx (`.syx`) contient des messages
> MIDI propres à un modèle d'instrument, souvent un ensemble de sons ou de
> réglages à lui envoyer.

### Entendre l'instrument dans la piste

La page **AUDIO** ramène le son de l'instrument dans Perfect'OS, sur la piste
MIDI. Il passe alors par le niveau, le panoramique, les effets et les envois
de la piste, comme le son de n'importe quelle autre piste.

1. Branche l'audio de l'instrument sur les entrées arrière (ou l'entrée micro,
   ou l'USB).
2. Sélectionne la piste MIDI et appuie sur **B3** (**EDIT**) dans Stage.
3. Appuie sur **B2** (**MAP**), tourne jusqu'à **Audio** et appuie sur
   l'encodeur.
4. Tourne **K1** (**SOURCE**) jusqu'à l'entrée où est branché l'instrument,
   comme la **SOURCE** de Record et d'une piste audio.
5. Joue les pads. L'instrument joue à travers la piste.

| Commande | Action |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic ou USB. |
| **K2** (**MONITOR**) | On : l'entrée joue à travers la piste. Off : la piste est muette. |
| **K3** (**LEVEL**) | Le niveau de l'entrée dans la piste. |

> **Pour aller plus loin :** l'USB venant d'un ordinateur part directement
> vers les sorties tant que **USB-C in** dans Settings est sur **Direct** (par
> défaut), au **LEVEL** de la piste, avec son niveau et son panoramique mais
> sans ses effets : un instrument sur l'ordinateur répond ainsi plus vite aux
> pads. **MONITOR** l'active et le coupe toujours, et couper (mute) la piste
> le fait disparaître en fondu. Règle **USB-C in** sur **Tracks** pour
> l'entendre à travers les effets de la piste.
>
> Le MPC prend le son du micro ou des entrées arrière, pas des deux à la fois,
> et les entrées arrière passent en premier. Quand une autre piste MIDI ou une
> boucle du Looper utilise les entrées arrière, une piste réglée sur **Mic**
> affiche **IN USE** et reste muette. Deux pistes MIDI peuvent prendre Rear L
> et Rear R. Input Config et les pistes audio suivent la même règle.

## Enregistrer un instrument ou une voix en notes

Sur une piste plug-in, keygroup ou MIDI, Record écoute ce que tu joues ou
chantes et l'écrit sous forme de notes dans un clip de la piste.

1. Sélectionne la piste et appuie sur **SAMPLE RECORD**.
2. Choisis l'entrée avec **K1** (**SOURCE**), la durée avec **K2**
   (**REC LENGTH**) et le niveau qui démarre la prise avec **K3**
   (**THRESHOLD**), comme
   [sur un kit](kits-and-sampling.md#enregistrer-un-sample).
3. Appuie sur **SHIFT** + **B1** (**NOTES**) et indique ce que tu joues (voir
   plus bas). **SHIFT** + **B1** à nouveau ramène **SOURCE**.
4. Appuie sur l'encodeur et joue. La prise démarre quand le son atteint le
   seuil ; appuie de nouveau pour démarrer tout de suite.
5. Appuie sur l'encodeur ou sur **STOP** pour la terminer. Avec une
   **REC LENGTH**, elle se termine toute seule.

![Une prise sur une piste plug-in](../../images/screens/record_notes_take.png)

Les notes vont dans le clip sélectionné s'il est vide, sinon dans le prochain
clip vide. Elles ne sont pas quantifiées (calées sur la grille). Un seul
**UNDO** les retire. Une prise peut durer 60 secondes, et son audio n'est pas
gardé.

| **NOTES** | Valeurs |
| --- | --- |
| **K1** (**SOUND**) | **Voice** (voix), **Guitar** (guitare), **Bass** (basse), **Piano**, ou **Other** pour une flûte, une trompette et le reste. |
| **K2** (**PLAY**) | **Mono** : une note à la fois. **Poly** : des accords. Voice est toujours en Mono. |
| **K3** (**BENDS**) | **Off** : une corde tirée donne une seule note, à la hauteur où elle commence. **Steps** : chaque demi-ton tenu pendant le bend devient une note. **Bend** : une seule note, avec le bend dans la ligne de pitch bend du clip. Piano est toujours sur Off. |
| **SHIFT** + **K3** (**RANGE**) | Jusqu'où va **Bend** : 2, 3, 4 ou 12 demi-tons. Mets la même valeur que la plage de pitch bend du synthé. Celle d'un keygroup est toujours de 2. |

Les accords sont un brouillon. Attends-toi à des notes manquantes ou fausses,
et corrige-les sur [Roll](sequencing.md#les-éditeurs-de-clip). **Piano** et
**Guitar** trouvent le plus de notes justes dans les accords, et une mélodie
note par note est plus fidèle que des accords. En **Poly**, **Bend** n'écrit
un bend que pendant qu'une note sonne seule.

### Guitar et Piano prennent plus de temps

Avec **SOUND** sur **Guitar** ou **Piano**, un réseau de neurones entraîné sur
cet instrument trouve les notes. Il tourne sur le sampleur lui-même et
n'envoie rien nulle part.

- Une prise demande à peu près sa propre durée pour être lue, jusqu'au double
  dans un projet chargé. La ligne du haut affiche le pourcentage. Les autres
  sons demandent quelques secondes.
- Tu peux quitter Record et continuer à travailler. Les notes vont dans le
  clip quand elles sont prêtes.
- Appuie sur l'encodeur pour abandonner. La prise est alors perdue.
- Si le message dit **basic**, comme dans **A1 · 12 basic**, le réseau n'a pas
  tourné, et les notes ont été trouvées comme pour les autres sons. Le projet
  laisse trop peu de mémoire libre (il en faut environ 600 Mo), ou le dossier
  `notes` manque dans `autorun/perfectos` sur la carte.

### Après la prise

L'image montre les notes par-dessus le son. Les notes faibles laissées de côté
sont dessinées en contour. Les boutons modifient le clip que la prise a créé :

- **K1** (**SENSITIVITY**) : monte-le pour faire entrer les notes faibles,
  baisse-le pour en écarter plus. Si le message dit **Only faint notes**, il
  n'y a encore rien dans le clip : monte-le.
- **K2** (**PLAY**) et **K3** (**BENDS**), comme plus haut.
- **SHIFT** + **B1** passe à **SOUND**, puis à **SOURCE**. Un nouveau
  **SOUND** ou **PLAY** relit la prise.

Cela dure jusqu'à la prochaine prise, ou jusqu'à ce que tu quittes Record ou
sélectionnes une autre piste. Si tu modifies le clip toi-même, les boutons ne
le changent plus.

### Une phrase que tu as déjà jouée

**SHIFT** + **SAMPLE RECORD** (Audio Recall) transforme en notes la dernière
phrase venue de l'entrée, avec les mêmes réglages. Il remonte aussi loin que
**Recall length** dans Settings, 60 secondes au plus.

### Jouer la piste en direct avec une guitare ou une basse

Avec **LIVE** activé, la guitare ou la basse branchée à l'entrée joue la piste
en même temps que toi.

1. Sur Record, appuie sur **SHIFT** + **B1** (**NOTES**) et mets **SOUND** sur
   **Guitar** ou **Bass**. **LIVE** marche avec ces deux-là.
2. Appuie sur **SHIFT** + **B3** (**LIVE**) et joue une note à la fois, sans
   accords.
3. Si les notes douces ne sortent pas, baisse **THRESHOLD**. Si le bruit joue
   des notes, monte-le.

L'écran affiche la note, de combien elle est fausse, et les huit dernières
notes.

- Avec **SEQ RECORD** activé, les notes vont dans le clip, comme avec les pads.
- **SENSITIVITY** : plus haut, c'est plus rapide, avec plus de fausses notes.
  Appuie sur **SHIFT** + **B1** pendant que **LIVE** est activé jusqu'à ce
  qu'il s'affiche.
- Les notes graves sont plus longues à trouver que les aiguës : une basse
  répond donc plus tard qu'une guitare.
- Une corde tirée joue les notes les plus proches. **PLAY** et **BENDS** ne
  font rien ici.
- **SHIFT** + **B3** à nouveau l'arrête. Quitter Record, lancer une prise ou
  sélectionner une autre piste aussi.

---

Précédent : [Plug-ins](plug-ins.md) · [Sommaire](../GUIDE.md) · Suivant : [Pistes audio](audio-tracks.md)
