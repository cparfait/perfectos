# Quitter et dépanner

Précédent : [Settings](settings.md) · [Sommaire](../GUIDE.md) · Suivant : [Tableaux des raccourcis](shortcut-tables.md)

**En bref :** ce chapitre te montre comment quitter Perfect'OS proprement
(éteindre le MPC ou revenir à l'app d'origine), puis comment régler les
problèmes les plus courants : l'app ne démarre pas, l'app d'origine revient,
une page manque, le son craque, un plug-in ne se charge pas.

## Quitter

Appuie brièvement sur **POWER**. L'écran Exit s'ouvre.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), ou **POWER** de nouveau : revenir à Perfect'OS.
- **B2** (**POWER OFF**) : enregistrer le projet et éteindre le MPC.
- **B3** (**MPC APP**) : enregistrer le projet et lancer l'app d'origine
  jusqu'au prochain allumage du MPC.

Tu peux aussi tourner l'encodeur pour choisir, puis l'enfoncer. **STAY**
est choisi à l'ouverture de l'écran. L'en-tête affiche **UNSAVED** tant que
le projet a des modifications non enregistrées, et **SAVED** une fois
qu'elles sont gardées.

> **Pour aller plus loin :** avec **Autosave** désactivé dans Settings,
> **POWER OFF** et **MPC APP** n'enregistrent pas : ils affichent
> **DISCARDS** (« abandonne les changements ») tant que le projet a des
> modifications.

Au prochain démarrage, Perfect'OS ouvre le projet réglé pour s'ouvrir au
démarrage ou, à défaut, le dernier projet que tu as ouvert ou enregistré.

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

**Craquements ou coupures du son.** Ouvre Settings, page **ABOUT**. Elle
montre la charge du processeur par cœur, les coupures audio (dropouts) et
les problèmes de lecture de la carte, chacun en ambre avec un compteur dès
qu'il se produit. Choisis un buffer audio plus grand dans **AUDIO**, ou
retire des effets ou des plug-ins de la piste la plus chargée (l'en-tête du
Menu montre le CPU et la charge de la piste sélectionnée).

> **Pour aller plus loin :** le buffer audio est la réserve de son que le
> processeur calcule d'avance. Plus il est grand, moins il y a de coupures,
> mais plus la réponse des pads est retardée.

![About avec des coupures et des problèmes de lecture de la carte](../../images/screens/abouttrouble.png)

**Un plug-in ne se charge pas.** Le sélecteur affiche la raison, par
exemple « Windows and Mac builds only ». Perfect'OS ne fait tourner que les
versions Linux ARM. Un plug-in qui se charge mais ne s'ouvre pas affiche
**WON'T OPEN** ou **MISSING LIBRARY** sur la page **EDIT** de Stage. Si un
plug-in 32 bits plante, sa page affiche **STOPPED** : choisis-le de nouveau
pour le rouvrir.

**Un instrument ou un long sample se charge lentement.** Les samples FLAC,
Ogg, AIFF et SoundFont d'un instrument, ainsi que les longs samples MP3,
FLAC, Ogg et AIFF, sont décodés dans `PerfectOS/Cache` la première fois.
Les chargements suivants sont rapides. Les samples WAV n'ont pas besoin
d'être décodés.

Quand tu signales un problème, dis ce que tu as pressé, ce que tu as vu, et
la version (appuie sur **B3** sur la page **ABOUT**).

---

Précédent : [Settings](settings.md) · [Sommaire](../GUIDE.md) · Suivant : [Tableaux des raccourcis](shortcut-tables.md)
