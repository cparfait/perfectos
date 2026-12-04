# Vue d'ensemble

[Sommaire](../GUIDE.md) · Suivant : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md)

**En bref :** ce chapitre te montre de quoi est fait Perfect'OS. Tu y vois
ce que contient un projet (pistes, patterns, séquences, morceau, mixer,
effets) et ce qui l'entoure (le Menu, la carte SD, la page web, les mises à
jour). Lis-le une fois : les autres chapitres reprennent chaque partie en
détail.

Perfect'OS est une app de groovebox pour le MPC Sample. Elle tourne depuis
la carte microSD, à la place de l'app d'origine. Elle ne change rien sur le
MPC lui-même.

Perfect'OS est un fork de Melodee, l'app créée par Kerem Kiliç (Ellic
Studio).

Un **projet** Perfect'OS (tout ton travail, enregistré sur la carte SD) contient :

- **16 pistes**, une par pad. Une piste est une ligne de la séquence, avec
  son propre son ; un pad est un des 16 carrés en caoutchouc (voir le
  [glossaire](../glossaire.md)). Un nouveau projet n'a aucune piste : il
  s'ouvre sur la piste 1, avec le choix des types de piste (voir
  [Créer une nouvelle piste](tracks.md)). Une piste est d'un de ces types :
  - **Kit** (SAMPLER) : 128 pads répartis en 8 banques (A–H). Chaque pad
    joue un sample (un enregistrement audio) ou un instrument samplé. Un
    kit, c'est un jeu de sons, un par pad, comme une batterie.
  - **Keygroup** (KEYGROUP) : un seul instrument samplé, ou un seul sample,
    joué sur toute l'étendue des pads et des touches, à différentes
    hauteurs.
  - **Plug-in** (PLUGIN) : un instrument VST3, LV2, CLAP ou VST2 chargé
    depuis la carte.
  - **MIDI** : des notes, des CC et des program changes envoyés à un
    instrument externe.
  - **Audio** : un enregistrement de l'entrée audio dans chaque pattern.
- **128 patterns par piste**, en 8 banques (A–H) de 16. Un pattern, ce sont
  les notes d'une piste pour une séquence. Il contient des notes et des
  mouvements de potards (Motion), jusqu'à 128 mesures. Chaque piste joue un
  seul pattern à la fois et peut changer de pattern de son côté.
- **128 séquences**. Une séquence, c'est ce que le MPC rejoue en boucle :
  toutes tes pistes ensemble. Elle garde un pattern pour chaque piste, ou
  garde la piste coupée (off). Lance une séquence pour changer toutes les
  pistes d'un coup.
- **Un morceau** (Song) : un arrangement de clips de patterns sur une ligne
  de temps, avec une ligne (lane) par piste.
- **Un mixer** : un niveau, un panoramique et quatre envois (sends) par
  piste, quatre bus (A–D) et le master. Sur un kit, chaque pad a aussi ses
  quatre envois à lui.
- **Des effets** : une chaîne de six emplacements (slots) sur chaque piste,
  chaque bus et le master. Un emplacement accueille un effet intégré ou un
  effet plug-in.
- **Le Looper** : quatre boucles audio (L1–L4) qui suivent le tempo.
- **Les prints** : une piste peut être gelée (freeze). Ses patterns sont
  alors rendus en audio sur la carte et joués depuis là, ce qui économise
  le processeur (CPU). Voir [Geler une piste](tracks.md).

Autour du projet :

- **Le Menu** : maintiens l'encodeur enfoncé sur n'importe quelle page. Il
  liste les actions de la page et les 16 lieux, et ouvre les leçons (voir
  [Le Menu](basics.md)).
- **Basic et Full** : Perfect'OS démarre en mode Full, qui montre toutes les
  pages de ce guide. Basic montre les pages de l'app d'origine, plus les
  pistes, les plug-ins, le mixer et Song (voir
  [Basic et Full](settings.md)).
- **Les plug-ins** se rangent dans `PerfectOS/Plugins` sur la carte. Le
  sélecteur de plug-ins peut aussi en charger un depuis n'importe quel
  dossier de la carte (voir [Plug-ins](plug-ins.md)).
- **La carte** : tout ce que Perfect'OS crée est dans le dossier
  `PerfectOS`, par exemple les projets dans `PerfectOS/Projects` et les
  samples dans `PerfectOS/Samples`. Le seul autre dossier dont Perfect'OS a
  besoin à la racine de la carte, c'est `autorun` (voir
  [Les fichiers sur la carte](projects-and-files.md)).
- **La page web** : branche le MPC à un ordinateur en USB-C et ouvre
  **http://perfectos.local** pendant que Perfect'OS tourne. Ses onglets
  sont **Device** (mises à jour et zips de plug-ins), **Files** (les
  fichiers de la carte), **Quickstart** et **Manual** (ce guide).
- **Les mises à jour** : un zip de version copié sur la carte, ou envoyé
  depuis la page web, met Perfect'OS à jour (voir
  [Mettre Perfect'OS à jour](projects-and-files.md)).

---

[Sommaire](../GUIDE.md) · Suivant : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md)
