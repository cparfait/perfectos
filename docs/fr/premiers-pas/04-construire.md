# 4. Construire un morceau en boucles

*Durée : environ 35 minutes · Niveau : débutant à intermédiaire*

## Ce que tu vas apprendre

- Ranger tes sons sur plusieurs pistes, une par famille de sons.
- Faire la différence entre un pattern et une séquence.
- Fabriquer une deuxième partie (un refrain) et passer de l'une à l'autre en
  direct.
- Couper et isoler des pistes avec **MUTE**.
- Faire en sorte que le charley fermé coupe le charley ouvert, avec un mute
  group.

## Avant de commencer

- Ta boucle de batterie du module 3 est enregistrée sur la piste 1, dans la
  séquence 1.
- Tu sais lancer et arrêter la lecture (**PLAY**, **STOP**) et enregistrer
  (**SEQ RECORD**).

## Comprendre

Pense à un petit groupe de musique. Chaque musicien a son instrument : c'est
une **piste**. Perfect'OS en a 16. On met en général une famille de sons par
piste : la batterie sur l'une, les percussions sur une autre, la basse sur
une troisième. Comme ça, tu peux régler, couper ou changer chacune sans
toucher aux autres.

Chaque musicien a aussi un classeur de partitions : une partition pour le
couplet, une pour le refrain, une pour le pont. Chacune de ces partitions,
c'est un **pattern** : les notes d'une seule piste. Une piste peut avoir
beaucoup de patterns et passer de l'un à l'autre.

Reste à dire à tout le monde quoi jouer en même temps. C'est le rôle de la
**séquence** : une fiche qui dit « batterie, partition 1 ; basse, partition
1 ». Une autre fiche dit « batterie, partition 2 ; basse, partition 1 ».
Lancer une séquence, c'est montrer une nouvelle fiche au groupe : chaque
piste passe au pattern indiqué, à la mesure suivante, pour rester en rythme.
Retiens bien : **le pattern, ce sont les notes d'une piste ; la séquence,
c'est la liste des patterns qui jouent ensemble.** Voir le
[glossaire](../glossaire.md).

Deux outils servent pendant que ça joue. **MUTE** coupe une piste sans
l'effacer, comme un musicien qui pose les mains sur ses genoux ; le **solo**
fait l'inverse, tu n'écoutes que lui. Et le **mute group** imite une vraie
batterie : quand le batteur referme le charley, la cymbale ouverte s'arrête
net.

## À toi de jouer

1. **Maintiens PAD BANK et appuie sur le pad 2.**
   Tu dois voir : la piste 2 sélectionnée. Elle est vide, donc Stage affiche
   les types de piste : **Drum**, **Keygroup**, **Plugin**, **MIDI** et
   **Audio**.

   ![Une piste vide](../../images/screens/stageemptytypes.png)

2. **Tourne l'encodeur jusqu'à Drum et enfonce-le, puis choisis Card et
   enfonce-le.**
   Tu dois voir : le navigateur de samples s'ouvrir. La piste 2 est
   maintenant un kit, pour une autre famille de sons.

3. **Charge deux ou trois sons de percussion (shaker, tambourin, conga…) sur
   des pads.** Va sur un fichier et maintiens **SHIFT** en appuyant sur un
   pad : le fichier se charge sur le prochain pad vide. Appuie sur **SAMPLE
   SELECT** pour fermer le navigateur.
   Tu dois entendre : tes nouveaux sons quand tu frappes les pads. Le module
   5 détaille le navigateur.

4. **Appuie sur PLAY, puis sur SEQ RECORD, et joue tes percussions
   par-dessus la batterie. Appuie sur SEQ RECORD pour arrêter, puis sur
   STOP.**
   Tu dois entendre : la batterie de la piste 1 et tes percussions ensemble.
   Chaque piste a enregistré dans son propre pattern.

5. **Appuie sur SEQ. Si la page n'est pas Sequences, appuie sur B1
   (SEQUENCES). Appuie encore une fois sur B1.**
   Tu dois voir : la page **Patterns** de la piste sélectionnée, avec **SEQ
   1** dans l'en-tête. À droite, la liste des pistes et le pattern que joue
   chacune. Les cases teintées contiennent des notes.

   ![Patterns](../../images/screens/patterns.png)

6. **Appuie sur B1 pour revenir à Sequences, puis sur SHIFT + B2 (CAPTURE),
   puis sur le pad 1.**
   Tu dois voir : la case de la séquence 1 teintée. La séquence 1 garde
   maintenant les patterns qui jouent : c'est ton couplet. Une seule
   annulation suffit si tu te trompes.

   ![La page Sequences](../../images/screens/scenes.png)

7. **Appuie sur le pad 2.**
   Tu dois entendre : rien de changé, et c'est normal. Une séquence neuve ne
   garde rien ; la lancer ne change aucun pattern. Elle est maintenant la
   **séquence en main** : la prochaine modification sera pour elle.

8. **Sélectionne la piste 1 (PAD BANK + pad 1). Maintiens SEQ, appuie sur
   SHIFT + ERASE, puis sur le pad 1 et sur le pad 2. Relâche, puis maintiens
   de nouveau SEQ et appuie sur le pad 2.**
   Tu dois voir : tant que **SEQ** est maintenu, le pad 2 faiblement allumé
   après la copie (un pattern qui contient des notes), puis vif une fois
   lancé (le pattern qui joue). La séquence 2 garde ce pattern 2, et garde
   la piste 2 sur le pattern qu'elle joue.

   ![SEQ maintenu](../../images/screens/seqchain.png)

9. **Appuie sur PLAY, puis sur SEQ RECORD, et ajoute des coups de caisse
   claire ou de crash. Arrête avec SEQ RECORD.**
   Tu dois entendre : une batterie plus chargée. C'est ton refrain. Le
   pattern 1 n'a pas bougé, puisque tu travailles sur sa copie.

10. **Pendant la lecture, appuie sur SEQ pour la page Sequences (si c'est
    Patterns qui s'ouvre, appuie sur B1). Appuie sur le pad 1. Attends, puis
    appuie sur le pad 2.**
    Tu dois voir : le pad clignoter en attendant, puis le changement arriver
    à la mesure suivante. Tu entends le couplet, puis le refrain. Depuis
    n'importe quelle autre page, **SEQ** maintenu + **SHIFT** + pad lance
    aussi une séquence.

11. **Ouvre le mixer : appuie ensemble sur PAD FX et KNOB FX. Appuie sur
    MUTE, puis sur le pad 2.**
    Tu dois voir : le pad 2 rouge, et tu n'entends plus les percussions. Sur
    le mixer, les pads coupent des pistes. Appuie de nouveau sur le pad 2
    pour les rétablir.

12. **Toujours en mode mute, appuie sur SHIFT + pad 1.**
    Tu dois voir : le pad 1 blanc. Tu n'entends plus que la batterie : c'est
    le solo. **SHIFT** + **MUTE** réactive tout. Appuie sur **MUTE** pour
    quitter le mode mute.

13. **Sélectionne la piste 1, appuie sur SAMPLE, puis frappe le pad de ton
    charley fermé.**
    Tu dois voir : Stage, avec les pages du pad que tu viens de frapper.

14. **Appuie sur B2 jusqu'à la page PLAY.** **B2** fait défiler **PLAY**,
    **COLOUR**, **FOLLOW** et **CLOUD**.
    Tu dois voir : **PLAY**. **K1** règle Mono ou Poly, **K2** le mute group.

15. **Tourne K2 jusqu'au groupe 1.**
    Tu dois voir : la carte de **K2** sur 1. Le groupe 0 veut dire « aucun
    groupe ».

16. **Frappe le pad de ton charley ouvert et mets-le aussi dans le groupe 1
    avec K2.** Si ton kit n'a pas de charley ouvert, prends un son long,
    comme une cymbale.
    Tu dois voir : la carte de **K2** sur 1 pour ce pad aussi.

17. **Frappe le charley ouvert, puis tout de suite le charley fermé.**
    Tu dois entendre : le charley ouvert s'arrêter net dès que le fermé
    joue. Sans le groupe, les deux sons se superposaient.

## Ça ne marche pas ?

- **Je lance une séquence et rien ne change.** Elle est neuve et ne garde
  rien. Lance-y un pattern (**SEQ** maintenu + pad), ou utilise **SHIFT** +
  **B2** (**CAPTURE**) sur Sequences.
- **J'ai modifié le refrain et le couplet a changé aussi.** Les deux
  séquences gardaient le même pattern : les patterns sont partagés. Annule
  (**SHIFT** + **−**), copie le pattern (**SEQ** maintenu, **SHIFT** +
  **ERASE**, puis le pattern et sa destination) et lance la copie.
- **MUTE coupe des pads au lieu des pistes.** Tu es sur une page de kit.
  Ouvre le mixer (**PAD FX** + **KNOB FX**) : là, les pads coupent des
  pistes.
- **Le mute attend avant de s'entendre.** **Mute quantize** est activé
  (Settings > **SEQ**) : le mute attend le prochain pas de la grille, et son
  pad clignote. C'est fait pour que tes coupures tombent en rythme.

## Récapitulatif

- Une piste par famille de sons : **PAD BANK** + pad la sélectionne, ou la
  crée si elle est vide.
- Un pattern, ce sont les notes d'une piste ; une séquence dit quel pattern
  joue sur chaque piste.
- **SEQ** ouvre Sequences : un pad lance une séquence à la mesure suivante.
  **SEQ** maintenu + pad lance un pattern de la piste.
- **MUTE** + pad coupe, **SHIFT** + pad met en solo, **SHIFT** + **MUTE**
  réactive tout.
- Un mute group (page **PLAY**, **K2**) fait se couper des pads entre eux.

## Petit défi

Crée une séquence 3 pour un pont : la batterie de la piste 1 éteinte
(sélectionne-la et appuie sur **SEQ** + **STOP**) et seulement tes
percussions. Puis enchaîne en direct couplet, refrain, pont, refrain, sans
t'arrêter.

## Pour aller plus loin

- [Séquençage](../guide/sequencing.md) : « Séquences », « Patterns », «
  Maintenir SEQ » et « Page Sequences ».
- [Les pistes](../guide/tracks.md) : choisir, créer, copier une piste.
- [Les bases](../guide/basics.md) : « Mute et solo ».
- [Kits et sampling](../guide/kits-and-sampling.md) : la page **PLAY** et
  les mute groups.
- Sur la machine : Menu (maintiens l'encodeur) → **B3** (**GO**) → pad 16
  (**LEARN**) → « Construire ». La leçon reprend les pistes, le couplet et
  le refrain, les mutes et le charley qui se coupe.

[← Précédent](03-enregistrer.md) · [Sommaire](README.md) · [Suivant →](05-sampler.md)
