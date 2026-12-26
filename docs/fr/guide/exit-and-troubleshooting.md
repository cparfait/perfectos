# Quitter et dépanner

Précédent : [Settings](settings.md) · [Sommaire](../GUIDE.md) · Suivant : [Tableaux des raccourcis](shortcut-tables.md)

**En bref :** ce chapitre te montre comment quitter Perfect'OS proprement
(éteindre le MPC, revenir à l'app d'origine ou passer à un autre système
de la carte), puis comment régler les problèmes les plus courants : l'app ne
démarre pas, l'app d'origine revient, une page manque, le son craque, un
plug-in ne se charge pas, la carte ne revient pas de l'ordinateur.

## Quitter

Appuie brièvement sur **POWER**. L'écran Exit s'ouvre.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), ou **POWER** de nouveau : revenir à Perfect'OS.
- **B2** (**POWER OFF**) : enregistrer le projet et éteindre le MPC.
- **B3** (**MPC APP**) : enregistrer le projet et lancer l'app d'origine
  jusqu'au prochain allumage du MPC.

- Sous ces trois touches, une ligne **OTHER OS** : redémarrer le MPC sur le
  menu de démarrage de la carte (voir
  [Passer à un autre système](#passer-à-un-autre-système-other-os)). Elle
  n'a pas de touche : tourne l'encodeur jusqu'à elle (elle affiche alors
  **OTHER OS - PUSH TO RESTART**) et enfonce-le.

Tu peux aussi tourner l'encodeur pour choisir, puis l'enfoncer. **STAY**
est choisi à l'ouverture de l'écran. L'en-tête affiche **UNSAVED** tant que
le projet a des modifications non enregistrées, et **SAVED** une fois
qu'elles sont gardées.

> **Pour aller plus loin :** avec **Autosave** désactivé (page Project,
> **SHIFT** + **B2**), **POWER OFF** et **MPC APP** n'enregistrent pas : ils
> affichent **DISCARDS** (« abandonne les changements ») tant que le projet a
> des modifications.

Au prochain démarrage, Perfect'OS ouvre le projet réglé pour s'ouvrir au
démarrage ou, à défaut, le dernier projet que tu as ouvert ou enregistré.

## Passer à un autre système (OTHER OS)

Une même carte peut contenir plusieurs systèmes pour le MPC : Perfect'OS,
Beat-Train, l'app d'origine… Un **menu de démarrage** comme SampleBoot
s'affiche à l'allumage et te laisse choisir lequel lancer. **OTHER OS**
redémarre le MPC pour revenir à ce menu, sans éteindre ni débrancher.

Deux chemins mènent à **OTHER OS** :

- Dans le Menu (maintiens l'encodeur), **B3** (**GO**), puis le pad 10
  (**OTHER OS**). Perfect'OS demande **Switch to another OS?**. Appuie sur
  **B3** (**RESTART**) pour redémarrer, ou sur **B1** pour annuler.
- Sur l'écran Exit (appui bref sur **POWER**), la ligne **OTHER OS** sous
  les trois touches. Elle redémarre tout de suite, sans autre question.

Dans les deux cas, Perfect'OS arrête la lecture, enregistre le projet s'il a
des modifications, affiche **Restarting**, puis le MPC redémarre. Le menu de
démarrage de la carte s'affiche : choisis-y le système à lancer.

Sans menu de démarrage sur la carte (Perfect'OS installé seul, à la racine),
le MPC redémarre simplement sur Perfect'OS.

> **Pour aller plus loin :** l'enregistrement avant le redémarrage suit les
> mêmes règles que l'autosave. Un projet qui n'a encore jamais été enregistré
> (sans nom), ou un projet ouvert avec **Autosave** sur Off, n'est pas
> enregistré : enregistre-le d'abord toi-même (voir
> [Projets et fichiers](projects-and-files.md)).

Pour installer Perfect'OS dans SampleBoot, voir le
[Démarrage rapide](../QUICKSTART.md#1-installer). Pour le mettre à jour
là, voir
[Mise à jour avec un menu de démarrage](projects-and-files.md#mise-à-jour-avec-un-menu-de-démarrage-sampleboot).

## Dépannage

**Perfect'OS ne démarre pas.** Vérifie que le MPC a le firmware 1.3.0.12,
1.4.0.7 ou 1.4.0.8, et que le dossier `autorun` et le fichier `autorun.sh`
sont à la racine de la carte, sans modification de leurs fichiers. Sur le
firmware 1.4, le Developer Mode doit être activé (dans les Settings de
l'app d'origine, **DEV ENHANCEMENTS (BETA)**), et l'app d'origine demande
avant de lancer le script autorun de la carte : réponds Yes.

**L'app d'origine est revenue.** Si Perfect'OS plante ou ne démarre pas,
l'app d'origine démarre à sa place. Éteins puis rallume le MPC pour relancer
Perfect'OS. Sur le firmware 1.4, l'app d'origine demande à chaque démarrage
si elle doit lancer le script autorun de la carte : réponds Yes pour
relancer Perfect'OS. Un plantage écrit un rapport dans `PerfectOS/Crashes`
sur la carte, un fichier par plantage, avec les derniers boutons pressés et
les pages où ils l'ont été. Joins-le quand tu signales le problème.

**Une page ou une touche de ce guide n'existe pas.** Perfect'OS est en mode
Basic. Appuie sur **SHIFT** + **Pad 8** et tourne **K1** (**FEATURES**)
jusqu'à **Full** (voir [Basic et Full](settings.md)).

**Craquements ou coupures du son.** Ouvre Settings, page **SYSTEM**. Elle
montre la charge du processeur par cœur, les coupures audio (dropouts) et
les problèmes de lecture de la carte, chacun en ambre avec un compteur dès
qu'il se produit. Choisis un buffer audio plus grand dans **AUDIO**, ou
retire des effets ou des plug-ins de la piste la plus chargée (l'en-tête du
Menu montre le CPU et la charge de la piste sélectionnée).

> **Pour aller plus loin :** le buffer audio est la réserve de son que le
> processeur calcule d'avance. Plus il est grand, moins il y a de coupures,
> mais plus la réponse des pads est retardée.

![SYSTEM avec des coupures et des problèmes de lecture de la carte](../../images/screens/abouttrouble.png)

**Un plug-in ne se charge pas.** Le sélecteur affiche la raison, par
exemple « Windows and Mac builds only ». Perfect'OS ne fait tourner que les
versions Linux ARM. Un plug-in qui se charge mais ne s'ouvre pas affiche
**WON'T OPEN** ou **MISSING LIBRARY** sur la page **EDIT** de Stage. Un
emplacement dont le plug-in ou le module n'est plus sur la carte affiche
**NOT INSTALLED** : remets-le, ou installe-le de nouveau, puis recharge le
projet. Si un plug-in 32 bits plante, sa page affiche **STOPPED** : choisis-le de nouveau
pour le rouvrir. Un plug-in dont la ligne affiche **Stopped Perfect'OS** a
arrêté Perfect'OS pendant que la liste l'examinait (voir
[Instruments plug-ins](plug-ins.md#instruments-plug-ins)). Pour un module
Schwung, voir
[Quand un module ne se charge pas](plug-ins.md#quand-un-module-ne-se-charge-pas).

**perfectos.local ne s'ouvre plus quand un Mac arrête de partager son
internet.** Le Mac peut se retrouver sans adresse sur le câble. Quand rien ne
répond au sampleur sur le câble après l'arrêt du partage, Perfect'OS coupe le
réseau USB du sampleur pendant cinq secondes et le rallume, une seule fois,
comme si tu débranchais le câble. Cela arrive environ une demi-minute au plus
après l'arrêt du partage, sans rien toucher. Si perfectos.local ne s'ouvre
toujours pas ensuite, débranche le câble USB-C, attends quelques secondes et
rebranche-le.

**La carte ne revient pas de l'ordinateur.** Après SD card access, la
carte revient toute seule au MPC dès que tu l'éjectes sur l'ordinateur, ou
dès que tu débranches le câble USB-C. Si l'écran affiche encore **Mounted on
the computer**, l'ordinateur ne l'a pas lâchée : éjecte le disque sur
l'ordinateur. Pour la reprendre quand même, appuie deux fois sur **B1**,
puis sur **B3** (**EJECT**) (voir
[Accès à la carte SD](projects-and-files.md#accès-à-la-carte-sd)).

**Le tempo a changé tout seul.** Charger un kit règle le tempo sur celui du
kit (voir [Le tempo d'un kit](kits-and-sampling.md#le-tempo-dun-kit)).
Remets ton tempo avec **TAP TEMPO** ou sur la page Tempo (voir
[Tempo](sequencing.md#tempo)).

**Un instrument ou un long sample se charge lentement.** Les samples FLAC,
Ogg, AIFF et SoundFont d'un instrument, ainsi que les longs samples MP3,
FLAC, Ogg et AIFF, sont décodés dans `PerfectOS/Cache` la première fois.
Les chargements suivants sont rapides. Les samples WAV n'ont pas besoin
d'être décodés.

Quand tu signales un problème, dis ce que tu as pressé, ce que tu as vu, et
la version (appuie sur **B3** sur la page **SYSTEM**).

---

Précédent : [Settings](settings.md) · [Sommaire](../GUIDE.md) · Suivant : [Tableaux des raccourcis](shortcut-tables.md)
