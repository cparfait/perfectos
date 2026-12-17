# Les pistes

Précédent : [Les bases](basics.md) · [Sommaire](../GUIDE.md) · Suivant : [Kits et sampling](kits-and-sampling.md)

**En bref :** un projet Perfect'OS a 16 pistes. Une piste est une ligne de
ton morceau, avec son propre son : un kit, un instrument, du MIDI ou de
l'audio (voir le [glossaire](../glossaire.md)). Ce chapitre t'explique
comment choisir une piste, la déplacer, la copier, changer sa couleur, sa
vitesse et son sens de lecture, en créer une nouvelle et la geler pour
soulager le processeur.

## Choisir une piste

Maintiens **PAD BANK** et appuie sur un pad. Ça marche sur n'importe quelle
page. Le pad 1, c'est la piste 1. Pour voir les pistes côte à côte, ouvre
le [mixer](mixer-and-effects.md) : ses pads choisissent aussi les pistes.

Tant que **PAD BANK** est maintenu, les pads sont les pistes, et l'écran
reste sur la page où tu es. Seules les touches changent : **TRACKS**,
**MOVE** et **COPY**. Maintenir **PAD BANK** ne change jamais la banque ;
seul un appui bref le fait. **K1**–**K3** règlent le niveau, le
panoramique et l'envoi vers le bus A de la piste sélectionnée tant que la
touche est maintenue, sur n'importe quelle page.

- Appuie sur **B1** (**TRACKS**) pour ouvrir le mixer sur les pistes.
- Appuie sur **B2** (**MOVE**), puis sur une piste, puis sur un pad, pour
  déplacer la piste à cet endroit. Une piste déjà présente échange sa place
  avec elle.
- Appuie sur **B3** (**COPY**) ou sur **SHIFT** + **ERASE**, puis sur une
  piste, puis sur un pad, pour copier la piste à cet endroit.
- Pendant un déplacement ou une copie, l'écran montre les pistes. **B1**
  (**BACK**) revient d'une étape.
- Appuie sur **ERASE** + pad pour vider cette piste (une annulation).
- Tourne l'encodeur ou appuie sur **−** / **+** pour changer la banque du
  kit.

> **Pour aller plus loin :** une piste déplacée emporte son son, ses
> clips et sa tranche de mixer, et tout ce qui la désigne : ses clips placés
> sur Song, les sources du Looper, les pistes de Knob FX, les entrées de
> sidechain (sidechain keys), les frappes de Pad FX gardées dans n'importe
> quel clip, et les lignes **MOD** et **MACRO**.

![Déplacer une piste](../../images/screens/movetrack.png)

## La couleur de piste

Chaque piste a une couleur : la piste 1 en corail, la piste 2 en ambre, et
ainsi de suite. Tu peux donner une autre couleur à une piste, par exemple
un bleu d'eau pour un son de nappe.

1. Choisis la piste.
2. Sur le mixer, maintiens l'encodeur pour ouvrir le Menu. Enfonce-le sur
   **TRACK COLOUR**.
3. Les pads s'allument dans les 16 couleurs. Appuie sur un pad, ou tourne
   l'encodeur, pour choisir une couleur. La piste l'affiche aussitôt : à
   l'écran, sur les pads et sur la lumière du fader.
4. Appuie sur **B3** (**DONE**) ou enfonce l'encodeur pour la garder.
   **B1** (**BACK**) garde la couleur que la piste avait avant. **B2**
   (**DEFAULT**) redonne à la piste la couleur de sa place.

Une piste garde sa couleur quand tu la déplaces ou la copies, et quand tu
la vides. Ses clips, ses clips placés sur Song et les pads de kit réglés sur la
couleur de la piste prennent aussi la nouvelle couleur. L'annulation remet
l'ancienne couleur. Le projet garde la couleur.

> **Pour aller plus loin :** une version plus ancienne de l'app ouvre le
> projet avec chaque piste dans la couleur de sa place.

## La vitesse de piste

Une piste peut jouer ses clips plus lentement ou plus vite : ×1/64,
×1/32, ×1/16, ×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 ou ×4. Règle-la sur Clips
avec **SHIFT** + **K3** (**SPEED**). À ×1/64, une mesure du clip dure 64
mesures. Les notes restent telles qu'elles sont écrites. L'en-tête de
Clips et la liste des pistes affichent la vitesse quand elle n'est pas
×1.

## Le sens de lecture

Une piste peut jouer les pas de ses clips vers l'avant (**FWD**), à
l'envers (**REV**) ou dans un nouvel ordre à chaque passage (**RND**).
Appuie sur **SHIFT** + **LOOP** sur Clips pour passer de l'un à l'autre.
Un pas, c'est un pas du Q du clip (sa grille de quantification) ; chaque
note garde sa place dans son pas et sa durée.

- **REV** joue le dernier pas en premier.
- **RND** joue chaque pas une fois par passage, dans un ordre différent à
  chaque passage.
- La tête de lecture des éditeurs montre le pas qui joue.
- Une piste audio joue toujours vers l'avant.

> **Pour aller plus loin :** en **RND**, les ordres sont les mêmes à chaque
> fois que le clip repart du début. Motion et ses verrous (locks) suivent
> les pas. Une ligne de kit qui a sa propre longueur tourne sur sa propre
> longueur.

L'en-tête de Clips affiche ◀ ou un dé à côté de la vitesse, tout comme
la case du clip en lecture.

## Créer une nouvelle piste

Un nouveau projet n'a aucune piste : il s'ouvre sur la piste 1, avec le
choix des types de piste.

Choisis une piste vide avec **PAD BANK** + pad (sur le mixer, enfonce
ensuite l'encodeur), ou appuie sur **SAMPLE** sur une piste vide. Stage affiche les types de piste comme sur le MPC :
**Drum**, **Keygroup**, **Plugin**, **MIDI** et **Audio**, puis une carte
**Learn** pour les leçons. Tourne
l'encodeur pour parcourir les cartes et enfonce-le pour choisir la carte du
milieu. Créer une piste compte pour une étape d'annulation.

Tant que cet écran est affiché, les raccourcis **SHIFT** + pad sont
bloqués, sauf deux : **SHIFT** + **Pad 8** ouvre Settings et **SHIFT** +
**Pad 16** ouvre Project (pour ouvrir un autre projet, par exemple).

![Une piste vide](../../images/screens/stageemptytypes.png)

| Type | Appui sur l'encodeur |
| --- | --- |
| **Drum** | Ouvre les sources Drum (plus bas). |
| **Keygroup** | Crée une [piste keygroup](instrument-and-midi-tracks.md) : un instrument ou un sample joué sur toutes les touches. Le navigateur Samples s'ouvre pour elle. **B1** (**CANCEL**) en haut de Samples laisse la piste vide. |
| **Plugin** | Crée une piste plug-in. Le sélecteur de plug-ins s'ouvre. La piste reste vide tant que tu n'as pas choisi de plug-in. |
| **MIDI** | Ouvre les ports MIDI (plus bas). |
| **Audio** | Crée une [piste audio](audio-tracks.md), qui enregistre l'entrée audio dans ses clips. Stage s'ouvre sur son **INPUT**. |
| **Learn** | Ne crée pas de piste : ouvre **LEARN**, la liste des leçons guidées à voix haute. **B1** referme la liste. |

Drum et MIDI affichent ensuite leurs sources. Un appui crée la carte du
milieu. **B1** (**BACK**) revient aux types.

![Les sources Drum](../../images/screens/stageemptykit.png)

| Source | Crée |
| --- | --- |
| **DRUM** Card | Un kit. Le navigateur Samples s'ouvre pour son premier sample. **B1** (**CANCEL**) en haut de Samples laisse la piste vide. |
| **DRUM** Empty | Un kit sans aucun sample. |
| **DRUM** Input | Un kit. Sample Record s'ouvre pour enregistrer son premier sample. |
| **MIDI** Out jack | Une piste MIDI sur la prise MIDI Out. |
| **MIDI** USB-C | Une piste MIDI sur le port USB-C. |
| **MIDI** All USB | Une piste MIDI sur tous les appareils MIDI USB. |

Tant que la piste n'est pas créée, les autres boutons attendent. **PLAY**,
**STOP** et **TAP TEMPO** marchent toujours, et **PAD BANK** + pad choisit
une autre piste. **SHIFT** + **Pad 16** ouvre Project et **SHIFT** +
**Pad 8** ouvre Settings, comme imprimé sur la machine. Le
[Menu](basics.md#le-menu) y mène aussi.

Sur l'écran des types, **B1** (**CANCEL**) choisit la piste non vide la
plus proche. Quand toutes les pistes sont vides, **B1** n'a pas de
fonction.

Quand tu choisis une piste vide avec un pad (sur le mixer, avec **PAD
BANK** maintenu, ou sur une ligne de Song), Stage s'ouvre et, une fois la
piste créée, tu reviens à la page d'où tu l'as choisie.

## Geler une piste

Geler (freeze) une piste, c'est rendre ses clips en fichiers audio (des
prints) sur la carte. La piste gelée joue les prints au lieu de son son et
de sa chaîne d'effets. Ça économise le processeur (CPU). Les pads, eux,
jouent toujours le son en direct.

1. Choisis la piste.
2. Appuie sur **SAMPLE RECORD** pour ouvrir le panneau **PRINT**. Sur un
   kit, appuie sur **SAMPLE RECORD** pour Record, puis sur **B3**
   (**PRINT**).
3. Les pads sont les clips de la piste. Les pads allumés seront rendus.
   Tape sur un pad pour exclure son clip ou le reprendre. **B2**
   (**ALL**) allume tous les clips qui ont des notes. **−** / **+**
   changent la banque de clips.
4. **K1** (**TAP**) : **Post FX** rend le son avec sa chaîne d'effets ;
   **Pre FX** rend le son seul, et la chaîne tourne en direct.
5. **K2** (**TAIL**) : **Loop** (la fin revient s'enrouler sur le début),
   **Ring** (un passage plus sa queue de résonance) ou **Cut** (un passage,
   coupé net).
6. Appuie sur **B3** (**FREEZE**).

![Le panneau PRINT](../../images/screens/print.png)

À côté des pads, deux barres montrent la carte et le CPU. **CARD** : la
place utilisée sur la carte, avec la part que prennent les prints en couleur
glace et leur taille en Mo. **CPU** : la charge de la piste, avec la part
que le gel fait gagner en couleur glace et combien (**−22 %**). Pendant la fabrication des prints, **B1** (**CANCEL**) les annule.
La piste joue en direct jusqu'à ce que les prints soient prêts, puis
bascule sur un début de mesure.

Pour geler des clips un par un, maintiens **SEQ** et appuie sur
**SAMPLE RECORD** : chaque pad de clip gèle ou dégèle ce clip. Les
prints sont fabriqués quand tu relâches **SEQ**. Les autres clips jouent
en direct.

**SHIFT** + **B3** (**DEEP FREEZE**) gèle tous les clips qui ont des
notes et décharge aussi les plug-ins de la piste pour économiser la
mémoire ; ses pads ne jouent alors plus rien. Ça marche sur le panneau
PRINT et sur le Stage d'une piste gelée.

Un plug-in placé dans les **MIDI FX** de la piste (voir
[Pistes d'instrument et MIDI](instrument-and-midi-tracks.md)) peut jouer dans
un clip qui n'a pas de notes. Tant qu'un tel plug-in est actif, **ALL** et
**DEEP FREEZE** prennent aussi les clips sans notes que la piste utilise :
celui sur lequel elle est, et ceux de sa chaîne de clips, d'une scène ou du
morceau (un clip coupé sur Song ne compte pas). Si une piste en deep freeze se
met plus tard à utiliser un autre clip de ce genre, Perfect'OS en fabrique le
print à ce moment. Le clip est muet jusqu'à ce que son print soit prêt.

Les pistes MIDI ne peuvent pas encore être gelées : leur panneau affiche
**MIDI TRACKS** Later.

Le niveau, le panoramique, les envois, le mute et le solo restent en direct
sur une piste gelée. Stage et l'en-tête du Menu affichent un flocon de
neige sur une piste gelée ; Stage montre le print du clip en lecture.
Les cartes dont la valeur est figée dans le print sont grisées, avec un
flocon.

> **Pour aller plus loin :** les envois de pads d'un kit sont rendus avec
> lui et atteignent toujours les bus.

Modifier quoi que ce soit dont un print est fait (le son, un pad, la
chaîne, les notes d'un clip gelé) demande d'abord **Unfreeze track N?** :
**B3** (**UNFREEZE**) ou **B1** (**CANCEL**).

- Une piste en deep freeze ne joue rien en direct : modifier n'importe lequel
  de ses clips pose donc la question, même un clip sans print.
- Sur les autres pistes gelées, tu peux modifier un clip sans print : il joue
  en direct.
- **SEQ RECORD** pose la question sur toutes les pistes gelées. Si tu l'armes
  sur une autre piste puis que tu appuies sur **PLAY** sur une piste gelée,
  les clips jouent, Perfect'OS pose la question, et rien n'est enregistré.

Une autre piste copiée sur une piste gelée est rendue de nouveau. Une piste en
deep freeze prend tous les clips arrivés. Une piste MIDI, ou un kit dont des
pads sont envoyés vers des submixes, y joue en direct.

Pour dégeler, ouvre le panneau **PRINT** et appuie sur **SHIFT** + **B1**
(**UNFREEZE**), ou appuie sur **B3** (**UNFREEZE**) sans aucun clip
allumé. Une piste en deep freeze affiche **THAWING** pendant que ses
plug-ins se rechargent ; les prints jouent en attendant. Les prints restent
sur la carte. Au prochain gel, seuls les clips que tu as modifiés sont
rendus de nouveau.

---

Précédent : [Les bases](basics.md) · [Sommaire](../GUIDE.md) · Suivant : [Kits et sampling](kits-and-sampling.md)
