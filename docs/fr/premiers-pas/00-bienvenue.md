# 0. Bienvenue

*Durée : environ 10 minutes · Niveau : débutant*

## Ce que tu vas apprendre

- Ce qu'est un MPC, et pourquoi tant de musiciens l'utilisent.
- Ce que Perfect'OS ajoute à ton MPC Sample.
- Ce que tu sauras faire à la fin de ce cours.
- Comment le cours est organisé, et ce qu'il te faut pour le suivre.

## Avant de commencer

- Tu as un Akai MPC Sample avec Perfect'OS installé sur sa carte microSD. Si
  ce n'est pas encore fait, suis l'étape [Installer](../QUICKSTART.md#1-installer)
  du démarrage rapide.
- Tu n'as besoin d'aucune connaissance en musique ni en matériel. Vraiment
  aucune.

## Comprendre

### Un MPC, c'est trois machines dans une boîte

Imagine une cuisine. Tu as un frigo pour garder les ingrédients, un plan de
travail pour les préparer, et un four qui cuit le plat pendant que tu fais
autre chose. Un MPC, c'est pareil pour la musique :

- **Un sampleur** (le frigo et le plan de travail). Il garde des sons
  enregistrés, qu'on appelle des [samples](../glossaire.md) : un coup de
  grosse caisse, une note de piano, une phrase de chanson. Tu peux les
  couper, les accorder, les transformer.
- **Une boîte à rythmes** (les ustensiles). Tu joues ces sons en frappant
  16 carrés en caoutchouc, les [pads](../glossaire.md), comme on tape sur une
  table du bout des doigts.
- **Un séquenceur** (le four). Il enregistre ce que tu joues et le rejoue en
  boucle, tout seul, pendant que tu ajoutes autre chose par-dessus. C'est
  ce qui te permet de construire un morceau couche après couche, même si tu
  n'as que deux mains.

Un peu d'histoire : Akai a lancé le premier MPC à la fin des années 1980.
Les producteurs de hip-hop l'ont adopté pour découper des disques et rejouer
les morceaux sur les pads ; depuis, on en trouve dans presque tous les styles.

### Ce que Perfect'OS ajoute

Perfect'OS est une app de groovebox pour le MPC Sample. C'est un fork (une
version dérivée) de Melodee, l'app créée par Kerem Kiliç (Ellic Studio).
Elle tourne depuis la carte microSD, à la place de l'app d'origine, et ne
change rien sur le MPC lui-même : retire-la de la carte, et ton MPC
redevient comme avant.

Perfect'OS garde les boutons et les gestes de l'app d'origine, et ajoute
notamment :

- **16 pistes** dans un projet, au lieu d'un seul kit. Chaque piste peut être
  un kit de batterie, un instrument, une piste MIDI ou une piste audio.
- Des **instruments plug-in** (des synthés ajoutés sur la carte), un
  **mixer**, des chaînes d'**effets**, un **Looper** et un mode **Song** pour
  arranger un morceau.
- La séparation d'un morceau en **stems** (batterie, basse, musique, voix)
  directement sur le MPC.
- Des **leçons guidées** sur l'appareil.
- Une **page web**, **http://perfectos.local**, pour transférer des fichiers
  et lire le manuel depuis un ordinateur.

## À toi de jouer

Ce premier module est surtout là pour te préparer. Fais quand même ces
quelques vérifications.

1. **Allume le MPC** avec la carte Perfect'OS dedans.
   Tu dois voir : l'app d'origine démarre d'abord. Sur le firmware 1.4, le
   MPC demande s'il doit lancer le script de la carte : réponds Yes.
   Quelques secondes plus tard, Perfect'OS démarre, avec un projet ouvert.

2. **Branche ton casque ou tes enceintes** au MPC, et mets **MAIN VOLUME**
   (le gros bouton à gauche de l'écran) à peu près au quart.
   Tu dois entendre : rien pour l'instant, c'est normal. Monte le volume
   doucement plus tard, quand un son jouera.

3. **Facultatif : branche le MPC à un ordinateur en USB-C**, et ouvre
   **http://perfectos.local** dans un navigateur pendant que Perfect'OS
   tourne.
   Tu dois voir : la page de Perfect'OS, avec ses onglets **Appareil**,
   **Fichiers**, **Premiers pas**, **Manuel**, **Beat-Train** et
   **Morceau → Kit**, et l'écran du
   MPC en direct. Tu pourras y lire ce cours à côté de la machine. Les
   boutons **FR**, **EN**, **DE**, **IT** et **ES**, en haut à droite,
   changent la langue de la page.

### Comment le cours fonctionne

- Le cours est fait de **modules courts**, d'environ 10 minutes chacun.
  Fais-les **dans l'ordre** : chacun s'appuie sur le précédent.
- Chaque module suit le même plan : ce que tu vas apprendre, ce qu'il faut
  avant de commencer, l'idée expliquée simplement, puis des étapes à faire
  sur la machine. Chaque étape te dit ce que tu dois voir ou entendre :
  vérifie-le avant de passer à la suivante.
- Les noms en **gras capitales** (**SHIFT**, **B1**, **PAD BANK**…) sont
  écrits exactement comme sur la machine ou sur l'écran.
- Un mot nouveau est expliqué une fois, et toujours dans le
  [glossaire](../glossaire.md).
- Perfect'OS contient aussi des **leçons sur l'appareil**, une par module
  de ce cours, de « Bienvenue » à « Faire un morceau ». Elles te guident
  geste par geste : une voix t'explique ce qui se passe, et les pads dont
  elle parle s'allument. Tu les ouvres depuis le Menu (maintiens
  l'encodeur), page **GO** (**B3**), pad 16 **LEARN**. Le cours te dira
  quand les faire.
- Au tout premier démarrage, Perfect'OS te demande la langue des leçons :
  tourne l'encodeur jusqu'à **Français** et enfonce-le. Tu peux la changer
  plus tard avec **B2** dans la liste **LEARN** (voir
  [La langue des leçons](../guide/settings.md#la-langue-des-leçons)). Les
  pages du MPC, elles, restent en anglais.

### À la fin du cours, tu sauras

- jouer un kit de batterie et choisir tes sons ;
- enregistrer un rythme et le recaler sur le tempo ;
- charger tes propres samples, les couper et les découper en tranches ;
- enchaîner des séquences, mixer tes pistes et ajouter des effets ;
- enregistrer ton projet et retrouver ton travail.

## Ça ne marche pas ?

- **Perfect'OS ne démarre pas, l'app d'origine reste à l'écran.** Vérifie
  que le MPC a le firmware 1.3.0.12, 1.4.0.7 ou 1.4.0.8, et que le dossier
  `autorun` et le fichier `autorun.sh` sont à la racine de la carte, sans
  modification. Sur le firmware 1.4, le **Developer Mode** doit être activé
  (Settings de l'app d'origine, **DEV ENHANCEMENTS (BETA)**).
- **L'app d'origine est revenue pendant que tu travaillais.** Perfect'OS a
  peut-être planté. Éteins puis rallume le MPC (sur le firmware 1.4, réponds
  Yes à la question du démarrage).
- **http://perfectos.local ne s'ouvre pas.** La page ne répond que pendant
  que Perfect'OS tourne et que le MPC est branché en USB-C.

## Récapitulatif

- Un MPC réunit un sampleur, une boîte à rythmes et un séquenceur.
- Perfect'OS tourne depuis la carte microSD et ne modifie pas le MPC.
- Il ajoute des pistes, des plug-ins, un mixer, des effets, Song et des
  leçons.
- Le cours se fait module par module, dans l'ordre, la machine sous les
  mains.

## Petit défi

Retrouve sur ta carte microSD, depuis l'onglet **Fichiers** de
http://perfectos.local ou en lisant la carte sur un ordinateur, le dossier
`PerfectOS`. C'est là que Perfect'OS range tout ce qu'il crée : tes projets
dans `PerfectOS/Projects`, tes samples dans `PerfectOS/Samples`.

## Pour aller plus loin

- [Vue d'ensemble](../guide/overview.md) : de quoi est fait un projet.
- [Démarrage rapide](../QUICKSTART.md) : l'installation en détail.
- [Si tu viens de l'app d'origine du MPC Sample](../guide/coming-from-the-stock-mpc-sample.md)
  si tu la connais déjà.

[Sommaire](README.md) · [Suivant →](01-la-machine.md)
