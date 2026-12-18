# Vue d'ensemble

[Sommaire](../GUIDE.md) · Suivant : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md)

**En bref :** ce chapitre te montre de quoi est fait Perfect'OS. Tu y vois
ce que contient un projet (pistes, clips, scènes, morceau, mixer,
effets) et ce qui l'entoure (le Menu, la carte SD, la page web, les mises à
jour). Lis-le une fois : les autres chapitres reprennent chaque partie en
détail.

Perfect'OS est une app de groovebox pour le MPC Sample. Elle tourne depuis
la carte microSD, à la place de l'app d'origine. Elle ne change rien sur le
MPC lui-même.

Perfect'OS (version 0.4.6) est un fork de Melodee 0.18.1, l'app créée par Kerem
Kiliç (Ellic Studio), sous la même licence (AGPL-3.0).

Un **projet** Perfect'OS (tout ton travail, enregistré sur la carte SD) contient :

- **16 pistes**, une par pad. Une piste est une ligne de ton morceau, avec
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
  - **Audio** : un enregistrement de l'entrée audio dans chaque clip.
- **128 clips par piste**, en 8 banques (A–H) de 16. Un clip, ce sont
  les notes d'une piste pour une scène. Il contient des notes et des
  mouvements de potards (Motion), jusqu'à 128 mesures. Chaque piste joue un
  seul clip à la fois et peut changer de clip de son côté.
- **128 scènes**. Une scène, c'est ce que le MPC rejoue en boucle :
  toutes tes pistes ensemble. Elle garde un clip pour chaque piste, ou
  garde la piste coupée (off). Lance une scène pour changer toutes les
  pistes d'un coup.
- **Un morceau** (Song) : un arrangement de clips sur une ligne de temps, avec
  une ligne (lane) par piste.
- **Un mixer** : un niveau, un panoramique et quatre envois (sends) par
  piste, quatre bus (A–D) et le master. Sur un kit, chaque pad a aussi ses
  quatre envois à lui.
- **Des effets** : une chaîne de six emplacements (slots) sur chaque piste,
  chaque bus et le master. Un emplacement accueille un effet intégré ou un
  effet plug-in.
- **Le Looper** : quatre boucles audio (L1–L4) qui suivent le tempo.
- **Les prints** : une piste peut être gelée (freeze). Ses clips sont
  alors rendus en audio sur la carte et joués depuis là, ce qui économise
  le processeur (CPU). Voir [Geler une piste](tracks.md).

Autour du projet :

- **Le Menu** : maintiens l'encodeur enfoncé sur n'importe quelle page. Il
  liste les actions de la page et les 16 lieux, et ouvre les leçons (voir
  [Le Menu](basics.md)).
- **Les leçons** (**LEARN**) : des cours guidés à voix haute, sur le MPC, en
  treize langues (English, Français, Deutsch, Italiano, Español, Polski,
  chinois, japonais, coréen, néerlandais, russe, ukrainien et portugais). Perfect'OS
  te demande la langue au premier démarrage (voir
  [La langue des leçons](settings.md#la-langue-des-leçons)). Les pages du MPC
  restent en anglais.
- **MPC Quest** : huit jeux d'entraînement sur les pads, sur la dernière
  carte de **LEARN** (voir [MPC Quest](basics.md#mpc-quest)).
- **Project depuis partout** : **SHIFT** + **Pad 16** ouvre la page Project
  depuis n'importe quelle page, même le navigateur de samples (voir
  [Projets et fichiers](projects-and-files.md)).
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
- **Les kits et le tempo** : charger un kit règle le tempo du projet sur
  celui du kit, lu dans son nom (« Funk 92 BPM ») ou dans son projet (voir
  [Le tempo d'un kit](kits-and-sampling.md#le-tempo-dun-kit)).
- **Onze plug-ins et 128 instruments** installés tout seuls sur la carte :
  scratch, accords, synthés, effets et la SoundFont GeneralUser GS (voir
  [Les plug-ins fournis](plug-ins.md#les-plug-ins-fournis)).
- **La carte sur l'ordinateur** : avec SD card access, la carte apparaît
  comme un disque sur l'ordinateur. Éjecte-la sur l'ordinateur et elle
  revient toute seule au MPC (voir
  [Accès à la carte SD](projects-and-files.md#accès-à-la-carte-sd)).
- **La page web** : branche le MPC à un ordinateur en USB-C et ouvre
  **http://perfectos.local** pendant que Perfect'OS tourne. Elle parle cinq
  langues. Ses onglets sont **Appareil** (la version, l'écran du MPC en
  direct, les mises à jour et les zips de plug-ins), **Fichiers** (les
  fichiers de la carte, et l'envoi de kits entiers et d'extensions MPC),
  **Premiers pas** (avec le démarrage rapide) et **Manuel** (ce guide). Voir
  [La page web](projects-and-files.md#la-page-web).
- **Les mises à jour** : un zip de version copié sur la carte, ou envoyé
  depuis la page web, met Perfect'OS à jour, même installé sous un menu de
  démarrage comme SampleBoot (voir
  [Mettre Perfect'OS à jour](projects-and-files.md#mettre-à-jour-perfectos)).
- **Les autres systèmes** : si la carte a un menu de démarrage comme
  SampleBoot, **OTHER OS** redémarre le MPC sur ce menu pour lancer un autre
  système (voir
  [Passer à un autre système](exit-and-troubleshooting.md#passer-à-un-autre-système-other-os)).

---

[Sommaire](../GUIDE.md) · Suivant : [Si tu viens de l'app d'origine du MPC Sample](coming-from-the-stock-mpc-sample.md)
