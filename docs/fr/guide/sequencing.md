# Séquençage

Précédent : [Pistes audio](audio-tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Song](song.md)

## En bref

Ce chapitre explique comment Perfect'OS enregistre et rejoue ta musique. Chaque
piste joue un **pattern** (ses notes), et une **séquence** retient quel pattern
joue sur chaque piste. Tu enregistres en jouant sur les pads pendant que ça
tourne, puis tu retouches les notes dans les éditeurs (Roll, Step Edit,
Motion). Si tu débutes, lis « Séquences », « Patterns » et « Enregistrer » ;
le reste peut attendre.

Quelques mots à connaître (voir aussi le [glossaire](../glossaire.md)) :

- **Piste** : une ligne de ton morceau, avec son propre son (un kit, un
  instrument, du MIDI ou de l'audio).
- **Pattern** : les notes d'une piste. Une piste a plusieurs patterns et
  passe de l'un à l'autre.
- **Séquence** : la liste qui dit quel pattern joue sur chaque piste. Lancer
  une séquence change tous les patterns d'un coup.
- **Mesure** et **temps** : une mesure dure le plus souvent 4 temps. Les
  changements de pattern ou de séquence arrivent toujours au début d'une
  mesure, pour rester en rythme.

## Séquences

Les séquences sont désactivées par défaut : chaque piste joue le pattern sur
lequel tu la mets, et rien d'autre ne le change. Pour utiliser les séquences,
mets [Settings](settings.md) > **SEQ** > **Sequences** sur **On**. Avec
**Sequences** sur Off :

- **SEQ** ouvre Patterns. Il n'y a pas de page Sequences, et **B1** reste
  sur Patterns.
- Un pattern que tu lances et un mute que tu règles ne sont gardés dans
  aucune séquence. L'en-tête de Patterns n'affiche pas de séquence, les
  cases n'affichent pas **S1** et la liste des pistes n'affiche pas de ≠.
- **SHIFT** + pad avec **SEQ** maintenu lance un pattern, comme un pad seul.
- Passer **Sequences** sur Off laisse chaque piste où elle en est. Ce que
  gardent les séquences du projet reste dans le fichier et revient quand tu
  remets **Sequences** sur **On**.

> **Pendant une leçon :** pendant une leçon (carte **Learn**), Perfect'OS
> met **Sequences** sur **On** et **Launch** sur
> **Next bar** (voir [Quand un lancement démarre](#quand-un-lancement-démarre)),
> pour que tout réponde à la mesure suivante. À la fin de la leçon,
> Perfect'OS remet ces deux réglages comme tu les avais.

La suite de cette section vaut pour **Sequences** sur **On**.

Une séquence garde un pattern pour chaque piste, ou garde la piste éteinte.
Lancer une séquence met chaque piste sur son pattern quand la séquence qui
joue se termine, comme sur l'appli d'origine du MPC (voir
[Quand un lancement démarre](#quand-un-lancement-démarre)).

- La séquence que tu as lancée en dernier est la **séquence en main**. Quand
  tu lances un pattern sur une piste (sur la page Patterns, ou en maintenant
  **SEQ**), la séquence en main le garde.
- Une séquence neuve ne garde rien : la lancer ne change aucun pattern, et
  chaque piste continue de jouer. Le premier pattern que tu y lances lui fait
  garder les patterns de toutes les pistes, tels qu'ils jouent à ce moment.
- **SEQ** + **STOP** éteint la piste sélectionnée dans la séquence en main.
  Elle s'arrête là où un lancement démarrerait. Appuie de nouveau sur **SEQ** +
  **STOP**, ou lance un de ses patterns, pour la rallumer.
- Une séquence garde les mutes des pistes (une piste « mutée » est coupée,
  sans être effacée). Coupe une piste (**MUTE** + pad) et la séquence en main
  la garde coupée. Lancer une séquence coupe et rétablit ses pistes comme
  elle les garde, quand ses patterns démarrent. Une piste pour laquelle la séquence
  ne garde rien conserve son mute.
- Les patterns sont partagés. Quand deux séquences gardent le même pattern,
  une modification change les deux. Pour n'en changer qu'une, copie le
  pattern (maintiens un pad et appuie sur un autre) et lance la copie. Une
  copie de séquence (**SHIFT** + **ERASE** sur Sequences) reçoit des copies
  des patterns.
- Les follow actions, les chaînes et la song ne changent pas ce que garde une
  séquence (ces trois outils sont expliqués plus bas et dans le chapitre
  [Song](song.md)).

### Quand un lancement démarre

Pendant la lecture, [Settings](settings.md) > **SEQ** > **Launch** décide
quand un lancement démarre :

- **Pattern end** (par défaut, comme sur l'appli d'origine) : un pattern que
  tu lances démarre quand le pattern qui joue sur sa piste se termine. Une
  séquence démarre quand le plus long des patterns qui jouent, toutes pistes
  confondues, se termine. Toutes ses pistes démarrent ensemble, avec le
  tempo et les mutes de la séquence. Une piste éteinte avec **SEQ** +
  **STOP** s'arrête au même moment.
- **Next bar** : le lancement démarre à la mesure suivante.

Un lancement démarre toujours au début d'une mesure. Quand la longueur d'un
pattern n'est pas un nombre entier de mesures, le lancement démarre au
premier début de mesure après la fin du pattern. Pendant qu'un lancement
attend, sa case ou son pad clignote, la barre de position est ambre et le
message porte une horloge. Appuie sur un autre pad pour changer ce
qui vient ensuite. À l'arrêt, un lancement démarre tout de suite.

Les chaînes, le résultat de VARY, une nouvelle prise, une capture, une
annulation et un clip ouvert sur Song démarrent à la mesure suivante.
Pendant que la song joue, Seq Record écrit un lancement là où il démarre
(voir [Song](song.md)).

Pendant une leçon, Perfect'OS met **Launch** sur **Next bar**, puis le remet
comme avant à la fin.

Appuie sur **SEQ** pour ouvrir les pages de séquence. **B1** à **B3** sont
**SEQUENCES** (**PATTERNS** avec Settings > SEQ > **Sequences** sur Off),
**ROLL** et **MOTION**. **SEQ** ouvre la dernière de ces pages
ouverte sur la piste sélectionnée (Sequences, ou Patterns avec **Sequences**
désactivé, tant que tu n'en as pas ouvert une autre). Sur l'une de ces pages,
**SEQ** va à Sequences (à Patterns avec **Sequences** désactivé). **SHIFT** +
**SEQ** ouvre Step Edit (voir [Les éditeurs de pattern](#les-éditeurs-de-pattern)).

**Sequences** affiche les 16 séquences de la banque, disposées comme les pads :
pad 1 en bas à gauche, pad 13 en haut à gauche. Appuie sur un pad pour lancer
sa séquence (voir [Quand un lancement démarre](#quand-un-lancement-démarre) ;
tout de suite si la lecture est arrêtée).
Voir [Page Sequences](#page-sequences) pour le reste de la page.

![Sequences](../../images/screens/scenes.png)

## Patterns

Appuie de nouveau sur **B1** sur Sequences pour ouvrir **Patterns**. Les
points sous **B1** montrent laquelle des deux pages est ouverte. Patterns est
la page d'une seule piste : elle sert à choisir le pattern que la piste joue
dans la séquence en main.

**Patterns** affiche les 16 patterns de la piste sélectionnée, pour la banque
affichée, disposés comme les pads. Appuie sur un pad pour lancer le pattern de
cette case sur la piste sélectionnée seulement. La séquence en main le garde.
L'en-tête affiche la séquence en main (**SEQ 2**), avec son nom si elle en a
un. S'il y a la place, l'en-tête affiche aussi la banque (**BANK A**) et Rec
Quantize : un aimant avec **ON** ou **OFF** (Rec Quantize est expliqué dans
[Enregistrer](#enregistrer)). Une piste qui tourne à une autre vitesse affiche
sa vitesse (**×2**) à droite.

![Patterns](../../images/screens/patterns.png)

Chaque case affiche :

- Le nom du pattern : sa banque et son pad, de **A1** à **H16**. Toutes les
  pages et tous les messages nomment un pattern ainsi. ▶ quand il joue. Une
  horloge et un anneau qui clignote quand il est en attente (voir [Quand un lancement démarre](#quand-un-lancement-démarre)).
- Une teinte quand le pattern contient des notes.
- Une flèche quand le pattern a une follow action.
- Les séquences qui gardent le pattern : **S1 S2**, ou **S1 +2** s'il y en a
  plus. Une modification du pattern les change toutes.

La partie droite liste les huit pistes affichées : le sens de lecture de la
piste (▶ en avant, ◀ **REV** à l'envers, un dé **RND** au hasard), le
pattern que joue chacune, la vitesse de la piste quand elle n'est pas ×1, et
une barre de progression (– quand rien ne joue). **OFF** marque une piste
éteinte dans sa séquence. Un signe ≠ montre une piste qui n'est pas sur le
pattern que la séquence en main garde pour elle (une follow action, une chaîne
ou la song l'a déplacée). Pousse l'encodeur pour remettre toutes les pistes en
place. Les pads s'allument comme les cases.

| Commande | Action |
| --- | --- |
| Pad | Lance le pattern de la piste sélectionnée (voir [Quand un lancement démarre](#quand-un-lancement-démarre) ; tout de suite si la lecture est arrêtée). |
| Maintenir un pad + pad | Copie le pattern. Appuie sur **PAD BANK** entre les deux pour copier vers une autre banque. |
| **ERASE** + pad | Vide le pattern : ses notes et son Motion (une annulation). |
| **ERASE** seul | Vide de la même façon le pattern de la piste sélectionnée. |
| **SHIFT** + **ERASE** | Copie un pattern : appuie sur le pattern, puis sur sa destination (sur cette piste ou une autre). |
| **SHIFT** + pad | Les fonctions **SHIFT** imprimées sous les pads. |
| Encodeur | Sélectionne la piste précédente / suivante. |
| **SHIFT** + encodeur | Déplace la tête de lecture d'un pas de grille. À l'arrêt, cela règle l'endroit d'où **SHIFT** + **PLAY** reprend. |
| Pousser l'encodeur | Relance la séquence en main : chaque piste revient au pattern qu'elle garde. |
| **PAD BANK** | Banque de patterns A à H. Les LED de banque l'indiquent. |
| **−** / **+** | Sélectionne la piste précédente / suivante. |
| **K1** | Longueur du pattern : Free, de 1 à 16 mesures une mesure à la fois, puis 24, 32, 48, 64, 96 et 128 mesures. **Free** est proposé pour un pattern vide : la première prise fixe la longueur (voir [Longueur libre](#longueur-libre)). Avec **SHIFT** : la longueur en doubles croches, de 1 à 64 (jusqu'à quatre mesures en 4/4). La carte affiche une longueur qui n'est pas un nombre entier de mesures en doubles croches : **7/16**. Les notes au-delà d'une longueur plus courte sont gardées et rejouent quand le pattern redevient plus long. |
| **K2** | Grille (Q) : de 1/4 à 1/64, avec les triolets. Avec **SHIFT** : la signature rythmique du pattern (time signature, voir [Signature rythmique d'un pattern](#signature-rythmique-dun-pattern)). |
| **K3** | Swing du pattern de la piste sélectionnée (de 50 à 75 %, 50 % est droit) : chaque note la plus proche d'un pas sur deux de la grille joue d'autant plus tard. Le **K3** de Time Correct règle le même swing. Le swing de toutes les pistes est sur la page [Tempo](#tempo). Avec **SHIFT** : la vitesse de la piste, de ×1/64 à ×4 (voir [Pistes](tracks.md), « Track speed »). Le niveau du métronome est sur la page [Tempo](#tempo). |
| **SHIFT** + **LOOP** | Le sens de lecture de la piste : **FWD**, **REV** ou **RND** à tour de rôle (voir [Pistes](tracks.md), « Track direction »). |
| **SHIFT** + **B1** | **SEQUENCE** : le tempo et le nom de la séquence en main. Pas avec **Sequences** désactivé. |
| **SHIFT** + **B2** | **FOLLOW** : la follow action du pattern sélectionné. |
| **SHIFT** + **B3** | **VARY** : la feuille de variations. |

> **Pour aller plus loin :** quelques mots du tableau. La **grille** (Q) est
> le découpage du temps sur lequel les notes se calent : 1/16 veut dire la
> double croche. Le **swing** décale une note sur deux de la grille pour
> donner du groove : 50 % est droit, au-delà ça balance. La **signature
> rythmique** dit combien de temps compte une mesure (4/4, 3/4...).

Appuyer de nouveau sur **SHIFT** + **B1** ou **B2** ramène aux cartes du
pattern. **B1** va à Sequences (avec **Sequences** désactivé, **B1** reste
sur Patterns).

**SHIFT** + **PLAY** reprend là où la lecture s'est arrêtée : à l'endroit où
la piste sélectionnée en était dans son pattern, y compris sur une piste qui
tourne à une autre vitesse.

**VARY**

VARY crée une variante du pattern sélectionné, sans toucher à l'original.

![VARY](../../images/screens/patternsvary.png)

- Tourne l'encodeur pour choisir Thinner (plus clairsemé), Busier (plus
  chargé), Humanised (moins mécanique), Reversed (à l'envers), Octave up
  (une octave plus haut) ou Octave down (une octave plus bas). Octave up et
  Octave down ne sont pas proposés sur un kit.
  Le titre de la feuille nomme le pattern où va le résultat (**Into A3**).
- **K1** règle la dose de Thinner, Busier et Humanised. Sa carte reste
  visible sous la feuille.
- Pousse l'encodeur ou appuie sur **B3** (**DO IT**) pour écrire le résultat
  dans le prochain pattern vide. Il joue à partir de la mesure suivante.
  **B1** (**BACK**) ferme la feuille.

## Maintenir SEQ

Maintiens **SEQ** sur n'importe quelle page. Les pads deviennent les patterns
de la piste sélectionnée, comme sur Patterns :

- Le pattern qui joue est vif, un pattern en attente clignote, les patterns
  qui contiennent des notes sont faiblement allumés.
- Appuie sur un pad pour lancer ce pattern sur la piste sélectionnée (voir
  [Quand un lancement démarre](#quand-un-lancement-démarre) ; tout de suite si la lecture est arrêtée). Les autres
  pistes continuent de jouer. Un pattern vide démarre avec la longueur de
  celui qui joue. La séquence en main le garde.
- Chaque pad sur lequel tu appuies lance son pattern : c'est le dernier
  appuyé qui joue.
- Pour faire une **chaîne** de patterns (jusqu'à huit), maintiens le premier
  pad et appuie sur les autres dans l'ordre. Une chaîne, c'est une file
  d'attente : chacun joue une fois, puis le suivant. Un pad sur lequel tu
  appuies plus tard lance son pattern et met fin à la chaîne.
- **SHIFT** + pad lance cette **séquence** sur toutes les pistes, comme sur
  Sequences. Tant que **SHIFT** est maintenu, les pads et la feuille
  affichent les séquences. Maintiens le pad de la première séquence et
  appuie sur d'autres pour une chaîne de séquences. Chaque séquence joue
  aussi longtemps que le pattern de la piste sélectionnée qu'elle contient,
  puis la suivante démarre.
- Pour copier un pattern, utilise **SHIFT** + **ERASE** (plus bas), ou
  maintiens un pad et appuie sur un autre sur Patterns, sans maintenir
  **SEQ**.
- **ERASE** + pad vide les notes et le Motion du pattern (une annulation).
  **SHIFT** + **ERASE** copie un pattern : appuie sur le
  pattern, puis sur sa destination.
- **−** / **+** lancent le pattern précédent / suivant.
- Pour lancer les séquences avec **SEQ** + pad et les patterns avec **SEQ** +
  **SHIFT** + pad, règle **Seq + pad** sur **Sequences** dans
  [Réglages](settings.md) > **SEQ**. Une chaîne de patterns se fait alors avec
  **SEQ** + **SHIFT** + pad maintenu + pad.
- **STOP** éteint la piste sélectionnée là où un lancement démarrerait (avec
  **Sequences** actif, dans la séquence en main). Appuie de nouveau pour
  rallumer la piste.
- **K1** à **K3** règlent la longueur, la grille et le swing du pattern de la
  piste sélectionnée. L'encodeur règle le tempo. Pousse-le pour passer des
  BPM entiers aux dixièmes, et inversement.
- **B1** à **B3** ouvrent Sequences (Patterns avec **Sequences** désactivé),
  Roll et Motion.
- **PAD BANK** fait défiler les banques A à H (avec **SHIFT** : en arrière).
- **SEQ RECORD** démarre une nouvelle prise dans le prochain pattern vide de
  la piste. Pendant la lecture, l'enregistrement démarre tout de suite et la
  prise commence à la mesure suivante. Les notes jouées avant cette mesure
  atterrissent dans la dernière mesure de la prise.
- **SAMPLE RECORD** gèle ou dégèle des patterns. Voir [Pistes](tracks.md),
  « Freeze a track ».

Au bout de 0,3 seconde, la feuille affiche les patterns de la piste
sélectionnée et le tempo. Le pattern qui joue est allumé, celui qui joue
ensuite clignote, et avec une chaîne un petit numéro sur un pad montre sa
place dans la chaîne. Avec **SHIFT** maintenu, la feuille affiche les
séquences, et **OWN** signale une piste qui n'est pas sur le pattern que la
séquence en main garde pour elle. **NOW** **OFF** signale une piste éteinte
dans la séquence en main.

![SEQ maintenu : la feuille](../../images/screens/seqchain.png)

## Enregistrer

Ici, on parle d'**enregistrement en temps réel** : le pattern tourne en boucle
et tout ce que tu joues sur les pads est enregistré.

1. Sélectionne une piste et un pattern.
2. Appuie sur **SEQ RECORD**. À l'arrêt, cela arme l'enregistrement (il
   attend que la lecture démarre).
3. Appuie sur **PLAY**. L'enregistrement commence. Si la lecture tourne déjà,
   **SEQ RECORD** enregistre tout de suite.
4. Appuie de nouveau sur **SEQ RECORD** pour arrêter l'enregistrement. La
   lecture continue.

![Enregistrement armé](../../images/screens/recarmed.png)

L'enregistrement s'ajoute aux notes déjà présentes dans le pattern (on dit
qu'il se fait en « overdub », par-dessus). Chaque prise compte comme une
étape d'annulation (undo). Tourne un bouton pendant l'enregistrement pour
enregistrer son mouvement comme Motion (les mouvements de boutons rejoués par
le pattern, voir [Motion](#les-éditeurs-de-pattern) plus bas). Sur Chop, les
pads de slices enregistrent aussi (voir [Kits et sampling](kits-and-sampling.md),
« Recording slices »).

- **SHIFT** + **Pad 4** : décompte activé ou non. Le décompte, c'est une
  mesure de métronome avant l'enregistrement, pour te caler. Un coup de pad
  joué dans la dernière double croche du décompte est enregistré au début de
  la prise, avec la durée pendant laquelle tu l'as tenu.
- **SHIFT** + **TAP TEMPO** : métronome Off, On, ou Rec (seulement pendant
  l'enregistrement).
- **SHIFT** + **Pad 10** : **Rec Quantize** activé ou non, comme sur le MPC
  d'origine. La quantification recale les notes que tu joues sur la grille la
  plus proche. Les notes tombent sur le Q du pattern (**K2** sur Patterns).
  Tant que l'enregistrement est armé, l'en-tête l'affiche en rouge : un
  aimant et **Q 1/16** (le Q du pattern), ou **Q OFF**. L'en-tête de
  Patterns affiche aussi un aimant avec **ON** ou **OFF** s'il y a la place.
  Les mutes
  et solos ont leur propre réglage, **Mute quantize** (voir
  [Les bases](basics.md), « Mute and solo »).
- Maintiens **PLAY** pendant la lecture : Fill. Les notes qui ont la
  condition FILL jouent (les conditions sont expliquées avec les cartes
  **TRIG** de Step Edit).
- **ERASE** + **SEQ RECORD** sur un kit : efface toutes les notes du pad
  sélectionné (une annulation).

### Longueur libre

Un nouveau pattern est **Free** (libre) : tu n'as pas à régler sa longueur
avant d'enregistrer. La carte **K1** affiche **Free**.

1. Sélectionne un pattern vide. **K1** affiche **Free**.
2. Appuie sur **SEQ RECORD** et joue. Le pattern s'allonge d'une mesure à la
   fois. La carte affiche **A1 FREE** et le nombre de mesures déjà jouées.
3. Appuie de nouveau sur **SEQ RECORD**, ou sur **STOP**. Le pattern se
   termine à la fin de la mesure en cours, et boucle à partir de là.

- Si tu appuies pendant la première croche d'une mesure, le pattern se
  termine sur la barre de mesure que tu viens de passer. Ce que tu as joué
  après cette barre est déplacé au début.
- Quand d'autres pistes jouent des patterns qui contiennent des notes, un
  pattern Free prend la longueur du plus long d'entre eux, et **K1** affiche
  cette longueur. Free n'est alors pas proposé : la première prise fixe la
  longueur et les autres pistes la suivent.
- Un pattern que tu lances sur Patterns ou en maintenant **SEQ** prend la
  longueur du pattern qui joue, comme avant.
- Tourne **K1** sur un nombre de mesures, ou utilise Half Seq ou Double Seq,
  pour régler la longueur toi-même. Sur un pattern vide, tourne **K1** sous
  1 mesure pour revenir à Free.
- Une prise où rien n'a été enregistré laisse le pattern en Free. Une seule
  annulation retire la prise et remet le pattern en Free.
- Un pattern grandit jusqu'à 128 mesures au plus. Pendant que la song joue,
  les prises ne s'allongent pas.

**Recall** (**SHIFT** + **SEQ RECORD**) : Perfect'OS garde toujours les notes
que tu joues, que tu enregistres ou non. Recall place la dernière phrase
jouée dans des patterns : chaque piste qui a joué va dans le pattern qu'elle
joue s'il est vide, sinon dans son prochain pattern vide, et ces patterns se
mettent à jouer. Dans un nouveau projet, une impro atterrit dans A1. C'est une
seule étape d'annulation. Dans les [Réglages](settings.md) (**SEQ**),
**Capture bars** règle combien de mesures Recall reprend et **Capture
quantize** comment il place les notes.

Pendant que la song joue, **SEQ RECORD** écrit aussi dans la song les
patterns que tu lances. Voir [Song](song.md), « Record into the song ».

## Les éditeurs de pattern

**B2** (**ROLL**) et **B3** (**MOTION**) ouvrent les éditeurs de pattern.
Appuie sur **SHIFT** + **SEQ** pour **Step Edit**, depuis n'importe quelle
page.

- **Roll** est un piano roll : une grille où le temps avance de gauche à
  droite et où chaque ligne est une hauteur de note.
- **Step Edit** est l'éditeur pas à pas : tu poses les notes une par une sur
  les pas (steps) d'une mesure, sans jouer en rythme.
- **Motion** montre les mouvements de boutons enregistrés dans le pattern.

L'en-tête de Roll, Motion et Step Edit nomme le pattern qu'ils modifient
(**B4**). Quand la piste joue un autre pattern (un lancement attend la fin
du pattern), il est orange (ambre), et à côté s'affichent ▶ et le pattern
que tu entends : **B4** **▶A1**. Sur une piste éteinte, la pastille n'a pas
de partie ▶ et n'est dessinée qu'en contour. Les cartes qui appartiennent à
un pattern le nomment aussi : **B4 LENGTH**, **B4 Q**.

Un clavier MIDI qui joue la piste écrit des notes sur Roll et Step Edit, comme
les pads.

**Roll**

Roll est un piano roll. Sur un kit, chaque ligne est un pad.

![Roll](../../images/screens/roll.png)

- Tourne l'encodeur pour parcourir les notes d'un pas, de la plus grave à la
  plus aiguë, puis passer au pas suivant. **−** / **+** parcourent l'accord du
  pas, puis déplacent la hauteur du curseur d'un demi-ton.
- La note sous le curseur est blanche et nommée dans l'en-tête.
- Un pad écrit une note au curseur, longue d'un pas. **PAD BANK** monte les
  pads d'une octave (avec **SHIFT** : les descend).
- **K1** longueur, **K2** vélocité (la force de la note), **K3** probabilité
  (chance) de la note sous le curseur. **SHIFT** + **K1** : avance ou retarde
  légèrement la note (nudge).
- Maintiens un pad sur la note sous le curseur et tourne **K1** à **K3** pour
  verrouiller des lignes de Motion sur cette note. Maintiens aussi **ERASE**
  et tourne un bouton pour effacer le verrou de ce bouton. La note reste.
- **ERASE** seul supprime la note sous le curseur. **ERASE** + pad supprime
  toutes les notes de la hauteur de ce pad (une annulation).
- Pousse l'encodeur pour la feuille de note : accent, slide (glissé), tie
  (liaison) et suppression, sous forme de cartes. Une lumière après le mot
  d'une carte est allumée quand la note l'a. Tourne l'encodeur pour en
  choisir une et pousse-le. **B1** la ferme.
- Appuie de nouveau sur **ROLL** pour les cartes **TRIG** de la note : **K1**
  ratchet, **K2** rampe, **K3** condition de déclenchement, comme sur Step
  Edit. Appuie encore sur **ROLL** pour revenir.
- Sur un kit avec 16 Levels activé, Roll montre le pad de 16 Levels, avec une
  ligne pour chaque hauteur. Les lignes sont nommées d'après la note propre du
  sample quand il en a une.

**Notes marquées** : maintiens **SHIFT** et tourne l'encodeur pour marquer des
notes une par une. L'en-tête indique combien (**4 SEL**). Pour marquer toutes
les notes d'un pad, maintiens le pad, puis appuie sur **SHIFT** : toutes ses
notes du pattern sont marquées, en plus des notes déjà marquées. Maintiens
d'autres pads pour marquer les leurs aussi. Le même geste les démarque. Un
pad appuyé sur une place vide n'écrit pas de note si tu appuies sur
**SHIFT** pendant que tu le tiens. Sur un pad découpé (chop) dont la note
sous le curseur joue une slice, le premier **SHIFT** marque les notes de
cette slice, le deuxième toutes les notes du pad, le troisième aucune.
Relâche **SHIFT**, et les commandes agissent sur toutes les notes marquées :

![Notes marquées sur Roll](../../images/screens/rollmarks.png)

- L'encodeur les déplace d'un pas. **SHIFT** + encodeur les déplace d'une
  ligne.
- **−** / **+** les déplacent d'une octave.
- **K1** et **K3** règlent leur longueur et leur probabilité.
- **SHIFT** + **K1** (**NUDGE**) les avance ou les retarde toutes du même
  nombre de ticks, hors de la grille. La carte montre l'écart entre la note
  sous le curseur (ou la première note marquée) et sa ligne de grille. Si
  une note sortait du pattern ou tombait sur une autre note de sa ligne, rien
  ne bouge.
- **K2** déplace leurs vélocités ensemble : 60, 85 et 100 montées de 10
  deviennent 70, 95 et 110. La carte affiche la plus basse et la plus haute
  (**60-100**). Ça s'arrête quand la plus haute atteint 127 ou la plus basse 1.
- **SHIFT** + **K2** (**VEL RAMP**) fait une rampe de vélocité de la première
  à la dernière note. À 0, elles prennent toutes la vélocité de la première
  note, donc **K2** les règle alors toutes sur une même valeur.
- **ERASE** + encodeur les rapproche de la grille, d'un quart du chemin à
  chaque cran.
- **ERASE** les supprime. **MUTE** les coupe (dessinées en creux) ; appuie de
  nouveau pour les rejouer.
- **NOTE REPEAT** fait défiler leur ratchet : 2, 3, 4, 6, 8, off.
- **SHIFT** + **ERASE** les copie. Déplace le curseur et pousse l'encodeur
  pour les coller là.
- Tape brièvement sur **SHIFT** pour effacer les marques.

**SELECT** : pour marquer des notes qui ne se suivent pas, tape deux fois
vite sur **SHIFT**. L'en-tête affiche **SELECT**, et les marques que tu avais
restent. L'encodeur et **−** / **+** déplacent le curseur sans bouger les
notes marquées ; pousse l'encodeur pour marquer la note sous le curseur, ou
pour la démarquer. Tape une fois sur **SHIFT** pour quitter **SELECT** : les
notes marquées prennent alors les commandes comme plus haut.

> **Pour aller plus loin :** un **ratchet** rejoue une note plusieurs fois,
> très vite, dans la durée d'un seul pas (un roulement). La **probabilité**
> (chance) est le pourcentage de fois où la note joue réellement à chaque
> passage. Hors Roll, **NOTE REPEAT** est le bouton qui répète une note en
> rafale, au rythme de la grille, tant que tu tiens le pad.

Les boutons imprimés agissent sur les notes marquées, sinon sur la note sous
le curseur. Ils fonctionnent aussi sur Step Edit :

- **CHOP** coupe chaque note en deux.
- **SHIFT** + **CHOP** rend les notes legato : chacune dure jusqu'à la
  suivante.
- **SHIFT** + **LOOP** les inverse (sans notes marquées : les notes
  affichées).
- **SHIFT** + **NOTE REPEAT** écrit l'arpège de la piste sur chaque accord,
  sous forme de notes. Pas sur les pads d'un kit.
- **LOOP** rejoue en boucle seulement les mesures affichées (sur Roll avec des
  notes marquées : leurs mesures), y compris sur une piste qui tourne à une
  autre vitesse. Ça s'arrête quand tu appuies de nouveau sur **LOOP**, que tu
  quittes l'éditeur, ou que tu sélectionnes une autre piste ou un autre
  pattern.

**Follow** : avec **Follow** réglé dans les [Réglages](settings.md) (**SEQ**),
Step Edit et Roll suivent la tête de lecture pendant que le pattern joue :

- **Off** : la vue reste là où tu l'as laissée.
- **Page** : quand la tête de lecture quitte la mesure affichée, la mesure
  suivante s'affiche. Le curseur garde sa place dans la mesure.
- **Step** : le curseur va sur chaque pas au moment où il joue.

Tant que la vue suit, l'encodeur ne déplace pas le curseur. Arrête la lecture
pour le déplacer. Tant que tu maintiens un pas ou une note, ou qu'une feuille
est ouverte, la vue reste immobile.

**Note preview** : avec **Note preview** activé dans les
[Réglages](settings.md) (**SEQ**, activé au départ), une note que tu écris ou
déplaces sans la jouer est entendue une fois :

- Step Edit en mode STEPS : un pas que tu poses avec un pad, et un pas
  maintenu après que tu as tourné l'encodeur (sa nouvelle hauteur, ou sur un
  kit le pad vers lequel il est passé).
- Roll : les notes marquées après que tu les as déplacées vers le haut ou le
  bas (**SHIFT** + encodeur, **−** / **+** d'une octave) ou collées (en
  poussant l'encodeur).

Un déplacement à l'encodeur est entendu quand l'encodeur s'arrête. Les pads et
les touches MIDI s'entendent quand tu les joues, que le réglage soit activé ou
non.

**Step Edit**

Appuie sur **SHIFT** + **SEQ** pour ouvrir **Step Edit**, l'éditeur pas à pas.
Il affiche la mesure du curseur : les notes de chaque pas s'empilent par
hauteur et grandissent avec la vélocité. Les coups d'un ratchet sont côte à
côte. Un pas peut montrer un point d'accent, un arc de liaison (tie), un signe
de slide, un carré de verrou, un anneau de condition et le trait de la tête de
lecture. Le pas du curseur est orange (ambre). Les mesures du pattern sont des
blocs en bas. Le panneau du dessous montre les pads maintenus, ou les notes du
pas et le pas suivant. L'en-tête affiche **STEP** et **BAR**.

![Step Edit](../../images/screens/stepedit.png)

Les pads ont deux modes. **SHIFT** + **B1** (**PADS**) passe de l'un à
l'autre. La LED de **PADS** est allumée en mode **STEPS**. Chaque piste
garde son mode : Step Edit s'ouvre dans le mode où tu l'as laissé sur la
piste sélectionnée. Charger un projet remet toutes les pistes en mode PLAY.

Mode PLAY (saisie pas à pas) :

- Joue un pad ou un accord. Il est écrit au curseur. Le curseur avance quand
  tu relâches les pads.
- **B2** (**REST**, un silence) avance sans rien écrire. **B3**
  (**BACKSPACE**) recule et retire ce pas.
- L'encodeur déplace le curseur dans toutes les mesures.
- **K1** longueur, **K2** vélocité (Played garde la force de ta frappe),
  **K3** probabilité : la valeur avec laquelle un pad écrit. Dès qu'un pad a
  écrit son pas, ces trois cartes règlent **ce pas-là** : sa longueur, sa
  vélocité et sa chance, propres à ce pad. Un piano à 100 % et une voix à
  50 % peuvent partager le même pas. Le pad suivant repart des valeurs de
  saisie ; déplacer le curseur avec l'encodeur, **REST** ou **BACKSPACE** les
  ramène sur les cartes.
- **ERASE** + pad efface tous les événements de ce pad (une annulation). **ERASE** seul supprime la note au curseur.

Mode STEPS :

![Mode STEPS](../../images/screens/stepeditsteps.png)

- Les pads sont les 16 pas de la mesure du curseur, pour un seul son. Sur une
  piste de kit ou de Drums, c'est le dernier pad frappé ; maintiens
  **SAMPLE** et appuie sur un pad pour en choisir un autre. Sur un synthé,
  c'est la dernière note. L'en-tête affiche **STEPS** et le nom du son.
- Appuie sur un pad pour poser ou retirer un pas. Les pads allument les pas
  de la mesure.
- **Maintiens un pas** et tourne **K1** à **K3** pour verrouiller des lignes
  de Motion sur ce pas (un « parameter lock » : un réglage propre à ce seul
  pas). Tourne l'encodeur pour changer sa hauteur ; sur un kit, cela déplace
  la note vers le pad suivant.
- **Effacer un verrou** : maintiens le pas, puis maintiens **ERASE** et
  tourne le bouton du verrou. Les notes du pas et ses autres verrous restent.
  **SHIFT** + **−** rétablit le verrou.
- **K1** longueur, **K2** vélocité, **K3** probabilité du pas. Sur un kit,
  **SHIFT** + **K1** (**LANE**) règle la longueur de la ligne du pad. Voir
  [Lignes de longueur propre](#lignes-de-longueur-propre).
- **ERASE** + pad vide le pas. **ERASE** seul vide le pas du curseur.

![Un verrou de pas](../../images/screens/stepslock.png)

Dans les deux modes :

- **B1** fait défiler les jeux de cartes : **NOTE**, **LOCK** (les lignes de
  Motion verrouillées sur le pas du curseur ; **ERASE** + bouton en efface
  une), **TRIG**, sur un kit ou un keygroup **SOUND** (voir
  « Le son propre d'un pas » plus bas) et, sur une ligne de kit
  ou de Drums, **EUCLID**.
- **TRIG** : **K1** ratchet (de 1 à 8 coups), **K2** rampe, **K3** condition
  de déclenchement (Always, n:m, Fill, First, Pre, Nei et leurs contraires).
  Sur un kit, **SHIFT** + **K2** règle la rampe de hauteur d'un pad.
- **EUCLID** : **K1** coups, **K2** pas, **K3** rotation. **SHIFT** + **K1**
  règle la longueur de la ligne.
- **SHIFT** + **B2** (**TIE**) lie les notes du curseur au pas suivant.
  Appuie de nouveau pour délier.
- **SHIFT** + **B3** (**INSERT**) insère un pas vide au curseur et décale le
  reste plus tard. Les notes du dernier pas tombent hors de la fin.
- Sinon, **SHIFT** + **K1** à **K3** règlent la longueur du pattern, le Q et
  la signature rythmique.
- **−** / **+** changent l'octave (sur un kit : la banque).
- Pousser l'encodeur, **SEQ** ou **SHIFT** + **SEQ** ramènent à Sequences,
  Patterns, Roll ou Motion, celle de ces pages ouverte en dernier sur la
  piste.

> **Pour aller plus loin :** une **condition de déclenchement** (trig
> condition) décide si un pas joue ou non à un passage donné. Par exemple,
> Fill joue quand tu maintiens **PLAY** pendant la lecture. Les noms (Always,
> n:m, Fill, First, Pre, Nei) sont affichés tels quels sur l'écran. Un rythme **euclidien** répartit un nombre de coups le plus
> régulièrement possible sur un nombre de pas ; la rotation le décale.

![SHIFT maintenu sur Step Edit](../../images/screens/stepeditshift.png)

**Le son propre d'un pas**

Sur une piste de kit ou de keygroup, **B1** sur Step Edit a un quatrième jeu
de cartes, **SOUND**. Il règle ce que joue le pas du curseur, ou le pas
maintenu en mode STEPS. Sur un kit, il agit sur la note de la ligne (celle du
dernier pad).

| Carte | Valeurs |
| --- | --- |
| **K1** **SOUND** | **PAD** (le sample propre du pad), ou n'importe quel sample d'un pad de kit ou de keygroup du projet. Le pas le joue à travers son propre pad : l'accordage, l'enveloppe, le filtre, les Pad FX et les envois du pad. |
| **K2** **SLICE** | **PAD** (toute la région), une slice du découpage (chop) du sample, ou **RND** (une slice au hasard à chaque coup). |
| **K3** **PLAY** | **PAD** (comme le pad le joue), **FWD** (en avant), **REV** (à l'envers), ou **RND** (en avant ou à l'envers au hasard à chaque coup). |

- **ERASE** + bouton remet cette carte sur **PAD**.
- Un pas qui a un sample à lui a un anneau autour de sa note. Les extrémités
  d'une note montrent **PLAY** : pointées vers l'arrière pour **REV**, vers
  l'avant pour **FWD**, des deux côtés pour **RND**.
- Le panneau montre d'où vient le son (sa piste et son pad), son nom, et tout
  le sample avec la slice du pas allumée.
- **RND** choisit de la même façon chaque fois que le pattern rejoue depuis le
  début : un enregistrement figé (print) ou un rendu joue comme tu l'as
  entendu.

**SAMPLE SELECT** sur Step Edit avec un pas maintenu (ou sur les cartes
**SOUND**) place les sons sur les pads :

| Commande | Action |
| --- | --- |
| Pad | Le pas joue le sample de ce pad. Il est entendu une fois. |
| **−** / **+** | La piste dont les pads sont affichés (kits et keygroups). |
| **PAD BANK** | La banque A à H (avec **SHIFT** : en arrière). |
| Encodeur | Le son suivant ou précédent parmi toutes les pistes. |
| **B1** (**CLEAR**) | Le pas rejoue son propre pad : **SOUND**, **SLICE** et **PLAY** reviennent sur **PAD**. |
| **B2** (**SLICES**) | Les pads deviennent les slices du sample du pas. Appuie sur un pad pour régler **SLICE**. |
| **SAMPLE SELECT** ou pousser l'encodeur | Retour aux pas. |

Un pas garde le sample, pas le pad : si tu charges plus tard un autre sample
sur le pad, le pas ne change pas.

**Allonger le pattern** : quand le curseur est sur la dernière mesure, un
**+** et une flèche s'affichent au bord droit. Le pattern peut s'allonger.

1. Tourne l'encodeur au-delà du dernier pas, ou appuie sur **REST**, ou
   continue d'écrire. Le curseur entre dans une nouvelle mesure. Ses pas sont
   dessinés en contour et l'en-tête affiche **NEW BAR**.
2. Écris un pas dans cette mesure : un pad en mode PLAY, un pad en mode
   STEPS, ou une touche d'un clavier MIDI. Le pattern s'allonge jusqu'à la fin
   de cette mesure. Le pas et la nouvelle longueur forment une seule
   annulation.

- Laisse la nouvelle mesure vide et le pattern reste comme il était. Continue
  au-delà et le curseur revient au pas 1.
- En mode STEPS, les pads au-delà de la fin du pattern s'allument faiblement,
  comme les pas vides. Appuie sur l'un d'eux pour allonger le pattern.
- Un pattern grandit jusqu'à 128 mesures au plus.

![Une nouvelle mesure sur Step Edit](../../images/screens/stepeditspare.png)

![Les cartes TRIG](../../images/screens/stepsratchet.png)

![Les cartes EUCLID](../../images/screens/stepseuclid.png)

**Motion**

Motion liste chaque ligne (lane) du pattern qui contient des mouvements de
boutons enregistrés, une rangée par ligne : le nom de la ligne à gauche, sa
courbe sur toute la longueur du pattern à droite. L'en-tête affiche combien de
lignes contient le pattern. Une ligne dont l'emplacement d'effet a été vidé
depuis est listée aussi, par son emplacement et son paramètre
(**FX 2 PARAM 1**), pour que tu puisses effacer ses points. Pour enregistrer
du Motion, tourne un bouton pendant que **SEQ RECORD** est actif, sur
n'importe quelle page. Sur une piste de plug-in ou une piste MIDI, la pression
sur les pads s'enregistre aussi, une ligne **PRESSURE** par note
(**PRESSURE C4**). Un pattern sans Motion affiche **No motion**.

La ligne en main a la rangée haute. **K1**–**K3** sont son groupe de trois
lignes (lignes 1–3, 4–6, etc.), chacune marquée de la couleur de son bouton ;
les autres rangées sont grises. Sept rangées s'affichent à la fois. S'il y en
a plus, la liste suit la ligne en main, et une flèche avec un nombre indique
combien de lignes restent en dessous.

| Commande | Action |
| --- | --- |
| **−** / **+** | La ligne précédente ou suivante. Après **K3**, les trois lignes suivantes passent sur les boutons. |
| **K1**–**K3** | Tourner : met cette ligne en main. Avec **SEQ RECORD** actif, le mouvement s'enregistre dedans. La ligne d'un pad de kit sélectionne ce pad. |
| Pad (kit) | Joue le pad et met sa première ligne en main. Les pads qui ont du Motion sont allumés, celui de la ligne en main en blanc. |
| Encodeur | Parcourt les points de la ligne en main. L'en-tête affiche où se trouve le point sous le curseur et sa valeur. |
| **ERASE** (à l'arrêt) | Efface le point sous le curseur. |
| **ERASE** maintenu (en lecture) | Efface les points de la ligne en main au passage de la tête de lecture, affichés en rouge. Relâche pour arrêter. Une seule annulation. |
| **ERASE** + **K1**–**K3** | Efface tout de suite la ligne de ce bouton. **SHIFT** + **−** la rétablit. |

Pour effacer un point :

1. Choisis la ligne avec **−** / **+**, son bouton ou son pad.
2. Tourne l'encodeur pour parcourir les points de la ligne. Le point sous le
   curseur est blanc.
3. Appuie sur **ERASE**. Le point disparaît, et le curseur passe au suivant.

Sur un kit, les mutes de pads sont enregistrés aussi. Avec **SEQ RECORD**
actif, maintiens **MUTE** et appuie sur un pad : le mute entre dans le pattern
sur la ligne **MUTE** du pad, coupé ou non, sans étapes intermédiaires. Chaque
passage du pattern commence avec les mutes tels que tu les as réglés, et
**STOP** les remet en place. La ligne apparaît sur Motion sous le nom
**A05 MUTE** ; tourne son bouton pour couper ou rétablir le pad à cet
endroit.

![Motion](../../images/screens/motion.png)

Tu peux aussi dessiner du Motion à la main, sous forme de points reliés par
des lignes droites, sans **SEQ RECORD**. Maintiens **SHIFT** et appuie sur
**B3** (**DRAW**) pour activer ou couper le mode dessin. Tant qu'il est
actif, l'en-tête affiche **DRAW** et la position du curseur.

Les points vont sur la ligne en main. Pour commencer une nouvelle ligne,
tourne d'abord son paramètre, sur n'importe quelle page : en mode dessin,
Motion la liste comme une rangée vide, et **SHIFT** + **B3** la met en main.
Sur un pattern qui n'a pas encore de Motion, la première ligne proposée est
le tune du dernier pad du kit, sinon le premier favori de la piste.

| Commande | Action en mode dessin |
| --- | --- |
| Encodeur | Déplace le curseur d'un pas de Q à la fois. Il s'arrête sur chaque point de la ligne en chemin, et va jusqu'à la fin du pattern : un point à cet endroit est la valeur que la ligne atteint quand le pattern recommence. |
| **PUSH** | Ajoute un point au curseur, à la valeur qu'a la ligne à cet endroit. La ligne va en ligne droite de ce point au suivant. Avant le premier point, la ligne garde la valeur du premier point ; après le dernier, celle du dernier. |
| **PUSH** sur un point | Le fait passer d'une ligne droite vers le point suivant à une marche qui tient la valeur (les points enregistrés tiennent leur valeur). Les points d'une ligne **MUTE** tiennent toujours. |
| **K1**–**K3** | Avec **SEQ RECORD** coupé : règle la valeur du point sous le curseur. La carte affiche la valeur du point. Le fader fait de même quand il suit ce bouton. |
| **SHIFT** + encodeur | Déplace le point sous le curseur le long du pattern. |
| **ERASE** | Efface le point sous le curseur. |

Les points pleins sont reliés par une ligne, les points cerclés tiennent leur
valeur. Chaque modification compte pour une étape d'annulation.

![Les points de Motion](../../images/screens/motionpoints.png)

**B3** a trois pages : **MOTION**, **MOD** et **MACRO**. Appuie de nouveau
sur **B3** pour passer de l'une à l'autre. Les points sous la touche montrent
laquelle est ouverte. **B1** et **B2** restent **SEQUENCES** et **ROLL** sur
les trois.

- **MOD** : huit modulateurs. Chacun est un LFO (un oscillateur lent qui fait
  bouger un réglage en continu, calé sur le tempo ou libre) ou un suiveur
  d'enveloppe d'une piste ou d'un bus (il suit le volume de cette source). Il
  fait bouger jusqu'à quatre paramètres n'importe où dans le projet.
- **MACRO** : huit macros. Chacune tourne jusqu'à huit paramètres à la fois,
  chacun entre sa propre valeur basse et sa propre valeur haute.
- **SHIFT** + **B3** (**ADD**) assigne le dernier bouton que tu as tourné au
  modulateur ou à la macro affiché.
- **−** / **+** sélectionnent le modulateur ou la macro. Tourne l'encodeur
  pour choisir une cible. Pousse l'encodeur ou appuie sur **ERASE** pour la
  retirer.

| Page | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulateur 1 à 8 | Vitesse (suiveur : montée) | La profondeur sur la cible |
| **MOD**, **SHIFT** | Off, LFO ou Follow | Forme du LFO, ou source du suiveur | Free ou Sync (suiveur : descente) |
| **MACRO** | Macro 1 à 8 | Sa valeur | Le haut de la plage de la cible |
| **MACRO**, **SHIFT** | | | Le bas de la plage de la cible |

![Un modulateur LFO](../../images/screens/modlfo.png)

## Lignes de longueur propre

Sur un kit, la ligne (lane) de chaque pad peut boucler sur une longueur à
elle, plus courte que le pattern. Une ligne de charley de 6 pas dans un
pattern de 16 pas tourne de son côté, en décalage avec les autres pads.

![Une ligne de 6 pas](../../images/screens/stepslane.png)

1. Appuie sur **SHIFT** + **SEQ** pour ouvrir Step Edit.
2. Appuie sur **SHIFT** + **B1** (**PADS**) pour le mode STEPS.
3. Maintiens **SAMPLE** et appuie sur le pad dont tu veux régler la ligne.
4. Maintiens **SHIFT** et tourne **K1** (**LANE**) pour régler la longueur de
   la ligne en pas. **All** correspond à la longueur du pattern.

L'en-tête affiche la longueur de la ligne (**LANE 6**). Les pas au-delà de sa
fin sont sombres, et la tête de lecture tourne avec la ligne.

| Commande | Action |
| --- | --- |
| **SHIFT** + **K1** en mode STEPS | Règle la longueur de la ligne : de 1 pas à **All**. |
| **SHIFT** + **K1** sur les cartes **EUCLID** | La même chose. |

- La ligne démarre avec le pattern, puis boucle de son côté. Les conditions
  de déclenchement comptent les passages propres de la ligne.
- **SEQ RECORD** et Note Repeat écrivent les notes de la ligne là où la ligne
  les joue.
- Time Correct et le feel (le ressenti rythmique) du pattern gardent les
  notes de la ligne à l'intérieur de la ligne.
- Les notes au-delà de la fin de la ligne sont gardées mais ne jouent pas.

## Patterns de longueurs inhabituelles

Le pattern de chaque piste boucle sur sa propre longueur. Un pattern de 7
doubles croches sur une piste, face à 16 sur une autre, tourne en décalage :
c'est une polymétrie entre pistes (des boucles de longueurs différentes qui
se recroisent).

1. Sur Patterns, sélectionne la piste.
2. Maintiens **SHIFT** et tourne **K1** pour régler la longueur en doubles
   croches, de 1 à 64. La carte affiche **7/16**.

- Le pattern démarre sur la mesure où il est lancé, puis boucle de son côté.
- Pour des mesures entières, tourne **K1** sans **SHIFT**.

## Time Correct

Time Correct, c'est la quantification après coup : il recale le timing d'un
pattern déjà enregistré. Appuie sur **SHIFT** + **Pad 14**. Time Correct
change la façon dont le pattern joue sans déplacer les notes, jusqu'à ce que
tu l'appliques.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** force (strength), **K2** grille (**Q**, sur **K2** comme sur
  Patterns), **K3** le swing du pattern, le même swing que **K3** sur
  Patterns. La force rapproche les notes de la grille ; le swing joue quelle
  que soit la force.
- **SHIFT** + **K1** humanize, **SHIFT** + **K2** humanize de vélocité,
  **SHIFT** + **K3** dose de groove. Humanize ajoute de petits écarts au
  hasard pour un jeu moins mécanique.
- **ERASE** + un bouton remet cette valeur à sa valeur par défaut.
- Les pads jouent les sons de la piste : tu entends le timing pendant que tu
  tournes.
- **−** / **+** vont au pattern précédent ou suivant de la piste.
- **B3** (**QUANTIZE**) le désactive et le réactive, pour comparer.
- **SHIFT** + **B2** (**ALL**) applique les mêmes réglages aux autres patterns
  de la piste.
- **B1** (**APPLY**) déplace les notes là où Time Correct les joue, avec les
  vélocités que tu entends, et remet Time Correct sur off. Le pattern sonne
  pareil, et Roll et Step Edit montrent les notes sur la grille. Undo annule
  l'opération. **APPLY** s'affiche tant que Time Correct modifie le pattern.
- Appuie de nouveau sur **SHIFT** + **Pad 14** pour le fermer.

> **Pour aller plus loin :** la **force** dit de combien les notes se
> rapprochent de la grille : à 100 % elles tombent pile dessus, plus bas
> elles gardent une partie de ton jeu.

### Prendre le groove d'un autre pattern

![Time Correct avec B2 maintenu](../../images/screens/timecorrectgroove.png)

1. Maintiens **B2** (**GROOVE**). Les pads et l'écran montrent les patterns
   de la piste : le pattern du groove allumé, le pattern que tu corriges en
   blanc, les patterns qui contiennent des notes faiblement allumés.
2. Appuie sur un pad. Le timing et les accents de son pattern s'appliquent
   tout de suite à tes notes. Appuie de nouveau sur le même pad pour ne plus
   avoir de groove.
3. Appuie sur **PAD BANK** pour la banque de patterns suivante, sur **−** /
   **+** pour les patterns d'une autre piste.
4. Relâche **B2**. Les pads rejouent les sons de la piste, et l'écran affiche
   **GROOVE** avec le nom du pattern.

> **Pour aller plus loin :** un pattern écrit sur la grille (saisie pas à
> pas, ou enregistré avec Rec Quantize activé) donne un groove fait seulement
> d'accents : ses notes n'ont pas de timing à transmettre.

## Moitié et double

| Commande | Action |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Divise par deux la longueur du pattern. Ce qui se trouve dans la seconde moitié est supprimé. |
| **SHIFT** + **Pad 3** (Double Seq) | Double la longueur du pattern. La nouvelle moitié est une copie de la première, ou vide : réglage **Double Seq** dans les [Réglages](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Chaque note deux fois plus loin du début et deux fois plus longue. La longueur ne change pas : les notes poussées au-delà de la fin sont supprimées. |
| **SHIFT** + **Pad 7** (Double Speed) | Chaque note deux fois plus près du début et deux fois plus courte. La longueur ne change pas. |

Le Motion et les coups de Pad FX gardés suivent les notes. Chaque opération
est une étape d'annulation.

## Séquences et follow actions

Une séquence garde un pattern, ou off, pour chaque piste (voir
[Séquences](#séquences)). Patterns affiche la séquence en main dans son
en-tête.

- Sur Patterns, pousse l'encodeur pour relancer la séquence en main : chaque piste revient au pattern qu'elle garde, au tempo
  de la séquence.
- **SHIFT** + **B1** (**SEQUENCE**) : **K1** règle le tempo de la séquence en
  main (sous 30, c'est **None**), **K2** sa couleur. Pousse l'encodeur pour
  nommer la séquence. Appuie sur **ERASE** pour vider la séquence (une
  annulation). L'en-tête affiche **SEQ**, le numéro de la séquence et son
  nom.

![SEQUENCE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) règle la **follow action** du pattern
sélectionné : ce que fait le pattern après avoir joué un certain temps (passer
au suivant, rejouer, s'arrêter...).

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**) : Next (suivant), Previous (précédent), Any (n'importe
  lequel), Again (encore) ou Stop (arrêt).
- **K2** (**AFTER**) : après 1 à 64 mesures, ou 1 à 64 lectures.
- **K3** (**CHANCE**) : la probabilité de la première action. **SHIFT** +
  **K1** (**OR**) règle la seconde action.
- Pousse l'encodeur pour mettre la follow action sur le pattern où se trouve
  chacune des autres pistes.

### Page Sequences

Avec **Sequences** actif, **SEQ** ouvre **Sequences**. Sur Patterns, appuie
sur **B1**.

- Les pads sont les 16 séquences de la banque, disposées comme les pads.
  Appuie sur un pad pour lancer sa séquence (voir
  [Quand un lancement démarre](#quand-un-lancement-démarre)). **PAD BANK** fait défiler les banques.
- Une case est teintée quand la séquence garde des patterns, et unie quand
  elle ne garde rien (elle est neuve). Un tiret marque une séquence qui ne
  garde que du silence : toutes les pistes éteintes ou sur un pattern vide.
- **ERASE** + pad vide la séquence : elle ne garde plus rien et perd son nom,
  son tempo et sa couleur. Undo la rétablit.
- **SHIFT** + **ERASE**, puis deux pads : copie la première séquence sur la
  seconde. La copie reçoit le nom, le tempo, la couleur et les mutes. Chaque
  pattern que garde la séquence est copié dans le prochain pattern libre de la
  piste (vide, gardé par aucune autre séquence et absent de la song), pour
  que les deux séquences se modifient séparément. Une piste sans pattern libre
  garde le même pattern dans les deux : le message indique combien (**2 PATTERNS
  SHARED**). Une seule annulation. Appuie sur **ERASE** pour abandonner.
- La séquence lancée en dernier est la séquence en main. L'encodeur règle son
  tempo (sous 30, c'est **None**). **SHIFT** + encodeur règle sa couleur : sa
  case et son pad s'allument de cette couleur. Pousse l'encodeur pour la
  nommer. **ERASE** la vide.
- **Couleur de séquence** : maintiens l'encodeur pour ouvrir le Menu et
  pousse **COLOUR** (sur Patterns : **SEQUENCE COLOUR**). Les pads s'allument
  dans les 16 couleurs. Appuie sur un pad, ou tourne l'encodeur, pour choisir
  une couleur pour la séquence en main. **B3** (**DONE**) ou une poussée la
  garde (une annulation). **B1** (**BACK**) garde la couleur qu'elle avait.
  **B2** (**NONE**) lui retire sa couleur.
- **K1** à **K3** règlent la follow action du pattern sélectionné, comme sur
  **FOLLOW**. **SHIFT** + **K1** règle la seconde action. **SHIFT** + **B3**
  (**ALL**) met la follow action sur le pattern où se trouve chacune des
  autres pistes. En mode Basic, il n'y a pas de follow actions : **K1** à
  **K3** règlent la longueur, la grille et le swing du pattern de la piste
  sélectionnée, comme sur Patterns.
- **−** / **+** sélectionnent la piste. Les repères à droite sont les pistes :
  vifs sur le pattern que garde la séquence en main, faibles sur un autre
  pattern, rouges quand la piste est coupée (mute), un carré quand elle est
  éteinte, un anneau rouge quand une follow action l'a arrêtée.
- **SHIFT** + **B2** (**CAPTURE**), puis un pad : cette séquence garde les
  patterns qui jouent maintenant (une piste arrêtée est gardée éteinte), en
  une seule annulation. Aucune note n'est copiée. **B1** (**CANCEL**)
  abandonne avant le choix du pad.

## Tempo

Le tempo, c'est la vitesse du morceau, en BPM (battements par minute). Tape
sur **TAP TEMPO** en rythme pour régler le tempo. Maintiens **TAP TEMPO** et
tourne l'encodeur pour le régler par BPM entier, comme sur l'appli d'origine :
la page **Tempo** s'affiche pendant que tu maintiens, puis disparaît quand tu
relâches.

Maintiens **TAP TEMPO** une demi-seconde sans tourner pour ouvrir la page
Tempo et la garder ouverte. Maintiens de nouveau **TAP TEMPO** sur cette page
pour la fermer.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing de toutes les pistes, **K3** niveau du
  métronome (click). Ce swing s'ajoute au swing propre de chaque pattern
  (**K3** sur Patterns).
- L'en-tête affiche la tonalité du projet (tonique et gamme). Règle-la sur
  [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) ou avec
  [16 Levels](kits-and-sampling.md#16-levels) de type Scale (**K2**, **K3**).
- **B1** divise le tempo par deux, **B3** le double. **B2** (**CLICK**) règle
  le métronome sur Off, On ou Rec.
- L'encodeur change le tempo de 0,1 BPM, **−** / **+** de 1 BPM.
- Pousse l'encodeur pour passer d'un tempo unique pour le projet à un tempo
  par pattern, et inversement.

Chaque changement de tempo est une étape d'annulation : un tour de **K1** ou
de l'encodeur, ou un appui sur **B1**, **B3**, **−** / **+** ou **TAP TEMPO**.

### Signature rythmique d'un pattern

Avec un tempo par pattern (pousse l'encodeur sur la page Tempo), **SHIFT** +
**K2** sur Patterns donne au pattern sélectionné sa propre signature
rythmique (4/4, 3/4, 6/8...). Elle vaut pour ce pattern sur toutes les
pistes (la carte affiche **A3 TIME SIG**). Le pattern lancé en dernier fixe les temps et les mesures du
métronome. Un pattern que tu n'as jamais réglé joue dans la signature du
projet, et la page Song compte dans celle du projet. Les projets MPC Sample
ouvrent et enregistrent la signature de chaque séquence.

![SHIFT sur Patterns : A2 STEPS et la signature propre de A2](../../images/screens/patternssteps.png)

Charger un kit change aussi le tempo : le projet prend le tempo du kit (voir
[Le tempo d'un kit](kits-and-sampling.md#le-tempo-dun-kit)).

---

Précédent : [Pistes audio](audio-tracks.md) · [Sommaire](../GUIDE.md) · Suivant : [Song](song.md)
