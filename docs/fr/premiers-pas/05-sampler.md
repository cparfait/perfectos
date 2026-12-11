# 5. Sampler : capturer et découper

*Durée : environ 40 minutes · Niveau : débutant à intermédiaire*

## Ce que tu vas apprendre

- Ce qu'est le sampling, et pourquoi c'est le cœur du MPC.
- Charger un sample depuis la carte ou les sons d'usine, et garder seulement
  la bonne partie (**TRIM**).
- Enregistrer ton propre son avec le micro ou une entrée.
- Découper un sample en tranches avec **CHOP** et les poser sur les pads.
- Rejouer ces tranches dans un nouveau rythme.

## Avant de commencer

- Une piste de kit sélectionnée, avec une bonne dizaine de pads vides : les
  tranches iront s'y poser. Pour vider un pad, à l'arrêt : **ERASE** + pad.
- Pour l'enregistrement : le micro intégré, ou une source branchée sur les
  entrées arrière. Un casque est conseillé.

## Comprendre

Imagine un magnétophone équipé de ciseaux. Tu enregistres n'importe quel son
: un disque, ta voix, une casserole. Ensuite tu coupes la bande en petits
morceaux et tu colles chaque morceau sous un bouton. Chaque fois que tu
appuies, le morceau rejoue. C'est exactement le **sampling** : capturer un
son, le découper, puis le rejouer à ta façon.

Le son capturé s'appelle un **sample** (un échantillon) : un enregistrement
audio, d'un simple coup de caisse claire à une boucle de plusieurs mesures.
Le **trim** règle son début et sa fin, pour enlever le silence ou ne garder
qu'un coup. Le **chop** le coupe en **slices** (tranches), chacune jouable
sur un pad. Tous ces mots sont aussi dans le [glossaire](../glossaire.md).

Pour couper, Perfect'OS peut écouter les **attaques** : le début de chaque
coup, là où le son change brusquement. Le **threshold** (seuil) dit à partir
de quelle force une attaque compte. Seuil haut, peu de tranches ; seuil bas,
beaucoup. Chaque coupe tombe sur un **zéro crossing**, l'endroit où l'onde
passe par zéro, donc les tranches ne claquent pas.

Le plus beau, c'est la suite : une boucle découpée devient un instrument. Tu
peux rejouer ses tranches dans le désordre, en sauter, en répéter, et
inventer un rythme qui n'existait pas.

## À toi de jouer

1. **Frappe un pad vide, puis appuie sur SAMPLE SELECT.**
   Tu dois voir : le navigateur de samples. L'en-tête montre le pad qui va
   recevoir le fichier (par exemple **→ A09**) : le dernier pad que tu as
   frappé.

   ![Le navigateur de samples](../../images/screens/samples.png)

2. **Appuie sur B2 (PREVIEW), puis sur B3 pour passer de la carte (CARD) aux
   sons d'usine (INTERNAL) si ta carte est vide.**
   Tu dois entendre : chaque fichier jouer quand tu arrives dessus. Le fader
   règle le niveau d'écoute.

3. **Tourne l'encodeur pour parcourir la liste. Enfonce-le pour ouvrir un
   dossier ; B1 remonte d'un dossier. Trouve une boucle de batterie de
   quelques secondes.**
   Tu dois voir : le curseur avancer ligne par ligne. Tes propres fichiers
   se rangent de préférence dans `PerfectOS/Samples` sur la carte.

4. **Enfonce l'encodeur sur la boucle, puis appuie sur SAMPLE SELECT pour
   fermer le navigateur. Frappe le pad.**
   Tu dois entendre : ta boucle sur ce pad.

5. **Appuie sur SAMPLE. Si la page n'est pas TRIM, appuie encore sur SAMPLE.**
   Tu dois voir : **TRIM** et la forme d'onde de ton sample.

   ![TRIM](../../images/screens/trim.png)

6. **Tourne K1 pour avancer le début, et K2 pour reculer la fin. Frappe le
   pad après chaque réglage.**
   Tu dois entendre : seulement la partie gardée. Pour un réglage fin,
   tourne l'encodeur juste après **K1** ou **K2**. **SHIFT** + **K1** ou
   **K2** zoome sur ce point.

7. **Appuie sur SAMPLE RECORD.**
   Tu dois voir : la page **Record**. **K1** choisit la source, **K2** la
   durée, **K3** le seuil.

   ![Record](../../images/screens/record.png)

8. **Tourne K1 jusqu'à Mic (ou Rear, si une source est branchée derrière).
   Règle le gain avec SHIFT + K3.**
   Tu dois voir : avant une prise, la page Record dessine les entrées comme
   des prises jack ; celle que tu écoutes s'allume. **B2** (**INPUT FX**)
   ferait passer l'entrée dans les effets de Knob FX : n'y touche pas pour
   l'instant. **B1**
   (**MONITOR**) règle l'écoute de l'entrée : Off, Auto ou On. Avec le
   micro, branche un casque : quand tu choisis Mic pendant que le
   haut-parleur joue, Monitor passe sur Off, et pendant l'écoute du micro le
   haut-parleur se tait. Avec un casque branché, Monitor reste comme il est.

   ![Record avant une prise : les entrées](../../images/screens/inputconfig.png)

9. **Mets K2 sur Free. Tape un pad vide, puis fais ton son : claque
   des mains, tape sur une table, dis « tchak ».**
   Tu dois voir : l'enregistrement démarrer quand le son dépasse le seuil.
   Pour démarrer tout de suite, appuie de nouveau sur l'encodeur.

10. **Pour arrêter, tape de nouveau le pad, ou appuie sur STOP.**
    Tu dois entendre : ton son quand tu frappes le pad. Les prises vont dans
    `PerfectOS/Samples/Recorded`. Avec la durée Free, une prise s'arrête
    aussi d'elle-même après un moment de silence. Astuce : **SAMPLE RECORD**
    arrête la prise et ouvre directement **TRIM**.

11. **Frappe le pad de ta boucle de batterie, puis appuie sur CHOP.**
    Tu dois voir : la page **Chop**, la forme d'onde et ses coupes. Les pads
    jouent maintenant les tranches.

    ![Chop](../../images/screens/chop.png)

12. **Tourne K3 jusqu'à Threshold.** **K3** choisit le type de découpe :
    Threshold (à chaque attaque), Regions (en parts égales), Beats (sur les
    temps), Manual (là où tu tapes) ou Auto (Perfect'OS choisit).
    Tu dois voir : de nouvelles coupes sur la forme d'onde.

13. **Maintiens SHIFT et tourne K3 pour régler le seuil. Vise environ 8
    tranches.**
    Tu dois voir : le nombre de coupes diminuer quand le seuil monte,
    augmenter quand il descend.

14. **Frappe les pads un par un.**
    Tu dois entendre : chaque pad jouer une tranche, dans l'ordre de la
    boucle. Une coupe mal placée ? Frappe son pad, puis tourne l'encodeur
    pour déplacer son début. **SHIFT** + encodeur la fait sauter d'une
    attaque à l'autre.

    ![Corriger une coupe](../../images/screens/chopfine.png)

15. **Appuie sur B3 (TO PADS).**
    Tu dois voir : les tranches posées tout de suite sur les pads vides, puis
    Stage s'ouvrir. L'en-tête dit où elles sont allées et combien il y en a
    (par exemple **B01 · 12 POLY**). **SHIFT** + **−** annule.

16. **Lis sans rien toucher : au départ, les tranches sont en POLY.**
    **POLY** : les tranches peuvent se superposer. **MONO** joue une tranche
    à la fois ; **KIT** regroupe les sons qui se ressemblent sur un même pad.
    Pour choisir autre chose (ou une autre banque), maintiens **B3** sur la
    page Chop au lieu d'appuyer : la fenêtre **TO PADS** s'ouvre. Quand sa
    carte **PATTERN** est allumée, TO PADS écrit aussi un pattern qui rejoue
    la boucle d'origine.

17. **Frappe les pads de tes tranches.**
    Tu dois entendre : chaque tranche sur son pad. Si **PATTERN** était
    allumé, appuie sur **PLAY** : tu entends ta boucle, rejouée par les
    pads.

18. **Lance un pattern vide : maintiens SEQ et appuie sur un pad de pattern
    éteint.**
    Tu dois voir : ce pad vif, le pattern est lancé. Un pattern vide démarre
    avec la longueur de celui qui jouait.

19. **Appuie sur SEQ RECORD, puis sur PLAY, et joue les tranches dans un
    autre ordre. Arrête avec SEQ RECORD, puis STOP.**
    Tu dois entendre : un rythme nouveau, fait avec les morceaux de
    l'ancien. Tu viens de sampler pour de vrai.

## Ça ne marche pas ?

- **Le fichier s'est chargé sur le mauvais pad.** Le navigateur charge sur
  le dernier pad frappé, indiqué dans l'en-tête. Annule (**SHIFT** + **−**),
  frappe le bon pad et recharge. **SHIFT** + pad charge sur le prochain pad
  vide.
- **Je ne trouve pas mes fichiers.** Vérifie le lecteur avec **B3**
  (**CARD** ou **INTERNAL**). Pour copier des sons depuis un ordinateur sans
  retirer la carte, branche le MPC en USB-C et ouvre
  **http://perfectos.local**, onglet **Fichiers**.
- **L'enregistrement ne démarre pas.** Le son ne dépasse pas le seuil :
  baisse **K3** sur Record, monte le gain (**SHIFT** + **K3** sur
  Record), ou appuie de nouveau sur l'encodeur pour démarrer tout de suite.
  Si la source Mic affiche **IN USE**, les entrées arrière sont déjà
  utilisées (par une piste MIDI ou le Looper) : le micro et les entrées
  arrière ne servent pas en même temps.
- **Trop de tranches, ou pas assez.** Change le seuil avec **SHIFT** +
  **K3**. Pour repartir de zéro, **ERASE** + **CHOP** retire toutes les
  coupes. Chop ne fonctionne pas sur un instrument échantillonné.

## Récapitulatif

- **SAMPLE SELECT** ouvre le navigateur ; l'encodeur charge le fichier sur
  le dernier pad frappé.
- Sur **TRIM** (**SAMPLE**), **K1** règle le début et **K2** la fin.
- **SAMPLE RECORD** ouvre Record ; **K1** choisit la source ; un pad lance
  la prise.
- **CHOP** découpe : **K3** le type, **SHIFT** + **K3** le seuil, **B3**
  (**TO PADS**) pose les tranches (maintenu : la fenêtre pour choisir).
- Les tranches posées se jouent et s'enregistrent comme n'importe quels pads.

## Petit défi

Enregistre trois sons de ta cuisine (un verre, un tiroir, une cuillère).
Trime chacun pour garder un seul coup, puis enregistre une boucle de 2
mesures uniquement avec eux. Bonus : découpe la boucle en **Regions** de 8
parts égales et remélange-les.

## Pour aller plus loin

- [Kits et sampling](../guide/kits-and-sampling.md) : « Charger des samples
  », « TRIM », « Chop », « Les slices sur les pads » et « Enregistrer un
  sample ».
- [Projets et fichiers](../guide/projects-and-files.md) : où sont rangés tes
  fichiers sur la carte.
- Sur la machine : Menu (maintiens l'encodeur) → **B3** (**GO**) → pad 16
  (**LEARN**) → « Sampler ». La leçon reprend le chargement, le trim,
  l'enregistrement et le chop, avec la boucle **Lesson Drum Loop** que
  Perfect'OS copie dans `PerfectOS/Samples`.

[← Précédent](04-construire.md) · [Sommaire](README.md) · [Suivant →](06-stems.md)
