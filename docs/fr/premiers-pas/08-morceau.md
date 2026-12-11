# 8. Faire un morceau, l'enregistrer et l'exporter

*Durée : environ 30 minutes · Niveau : débutant à intermédiaire*

## Ce que tu vas apprendre

- Transformer tes séquences en un morceau complet sur la page **Song**.
- Enregistrer ton projet sous un nom à toi.
- Exporter ton morceau en fichier WAV, et comprendre ce qu'est un export en
  stems.
- Récupérer tes fichiers sur un ordinateur.

## Avant de commencer

- Ton projet a **au moins deux séquences** qui sonnent bien, comme au
  [module 4](04-construire.md) (par exemple un couplet et un refrain).
- Tu as réglé ton mix au [module 7](07-mixer.md).
- Pour la fin du module : un câble USB-C et un ordinateur.

## Comprendre

Jusqu'ici, tu as fabriqué des boucles : une [séquence](../glossaire.md)
tourne sans fin tant que tu ne l'arrêtes pas. Un morceau, lui, a un début,
un milieu et une fin : une intro, un couplet, un refrain, encore un
couplet… Pense à une playlist : tes séquences sont les chansons, et le
morceau est l'ordre dans lequel tu les fais passer, avec la durée de
chacune.

Sur Perfect'OS, cet ordre se construit sur la page **Song**. Elle montre une
ligne de temps, mesure par mesure, avec une ligne par piste. Sur ces lignes,
des blocs appelés **clips** jouent chacun un [pattern](../glossaire.md) de la
piste pendant un certain nombre de mesures. L'ordre et la durée des parties
s'appellent l'**arrangement**. Le plus simple pour commencer : jouer tes
séquences en direct, comme un DJ, et laisser Perfect'OS noter ce que tu as
fait. Chaque passage de **PLAY** à **STOP** est gardé comme une **jam**, que
Song transforme en clips d'un seul geste.

Ton travail vit dans un [projet](../glossaire.md), enregistré sur la carte.
Perfect'OS l'enregistre tout seul (c'est l'**autosave**), mais lui donner un
nom t'aidera à le retrouver. Enfin, **exporter**, c'est écrire ton morceau
dans un fichier audio que n'importe quel ordinateur ou téléphone sait lire.
Un **mixdown** est le morceau entier rendu en un seul fichier stéréo.

Attention à un faux ami. Au [module 6](06-stems.md), les stems étaient le
résultat d'une **séparation** : un sample mélangé, démêlé en quatre parties.
À l'export, les **stems** veulent dire autre chose : un fichier WAV par
piste (et par bus, par submix, par pad de kit), écrit à part pour finir le
mix sur un ordinateur. Rien n'est séparé : chaque partie était déjà à part
dans ton projet, elle est simplement écrite dans son propre fichier.

## À toi de jouer

### Jouer ton morceau en direct

1. **Appuie sur SEQ** pour ouvrir la page **Sequences** (si une autre page
   de séquence s'ouvre, appuie une deuxième fois sur **SEQ**).
   Tu dois voir : tes 16 séquences disposées comme les pads, pad 1 en bas à
   gauche. Une case teintée garde des patterns.

2. **Appuie sur PLAY. Appuie sur le pad de ta première séquence, laisse-la
   tourner quelques mesures, puis appuie sur le pad de la deuxième.**
   Continue comme tu le sens : couplet, refrain, couplet. Puis **appuie sur
   STOP**.
   Tu dois entendre : chaque séquence démarrer à la mesure suivante, en
   rythme. Tu viens d'enregistrer une jam sans rien armer.

### La transformer en morceau

3. **Appuie sur SHIFT + Pad 12** pour ouvrir **Song**.
   Tu dois voir : la page Song, une ligne par piste, et en bas à droite le
   nombre de jams gardées (par exemple **1 JAMS**).

   ![Song](../../images/screens/song.png)

4. **Appuie sur SHIFT + B1** (**JAMS**).
   Tu dois voir : ta jam en grand, avec les séquences lancées, les mesures et
   les patterns de chaque piste. La plus récente est en premier ; tourne
   l'encodeur pour en choisir une autre. **B2** (**PLAY**) la fait
   écouter. **K1** (**FROM**) et **K2** (**TO**) choisissent la première et la
   dernière mesure à garder.

5. **Appuie sur B3** (**TAKE**).
   Tu dois voir : le retour sur Song, avec des clips sur les lignes et un
   marqueur au nom de chaque séquence lancée. Appuie sur **PAD BANK** pour
   voir les 16 pistes à la fois.

6. **Tourne l'encodeur jusqu'à la mesure 1, puis appuie sur PLAY.**
   L'encodeur déplace le curseur d'une mesure ; **−** / **+** sautent d'un
   marqueur à l'autre.
   Tu dois entendre : ton morceau, joué depuis le curseur, partie après
   partie. Appuie sur **STOP** pour l'arrêter.

7. **Pour allonger une partie, place le curseur sur un clip et appuie sur
   B3** (**DUPLICATE**).
   Tu dois voir : une copie du clip juste après lui. **ERASE** supprime le
   clip sous le curseur. Chaque modification s'annule avec **SHIFT** + **−**.

### Enregistrer le projet

8. **Appuie sur SHIFT + Pad 16** pour ouvrir **Project**.
   Tu dois voir : la page Project, avec **SAVED** (enregistré) ou
   **UNSAVED** (pas encore enregistré).

   ![Project](../../images/screens/project.png)

9. **Appuie sur SHIFT + B1** (**SAVE AS**) et **tape un nom avec les
   pads**.
   Les pads tapent comme les touches d'un téléphone : chaque pad affiche la
   lettre qu'il tapera ensuite. Le pad 14 tape une espace, le pad 15 passe
   aux chiffres, le pad 16 efface. **B2** passe des majuscules aux
   minuscules. Puis **appuie sur B3** (**SAVE**).
   Tu dois voir : **SAVED**. Ton projet est dans `PerfectOS/Projects` sur la
   carte. Ensuite, **B1** (**SAVE**) l'enregistre tout de suite dans son
   fichier. **SHIFT** + **B2** (**AUTOSAVE**) coupe ou remet
   l'enregistrement automatique.

   ![Nommer un projet](../../images/screens/nameproject.png)

### Exporter un fichier WAV

10. **Sur Song** (**SHIFT** + **Pad 12**), **appuie sur B1** (**EXPORT**).
    Tourne l'encodeur jusqu'à ce que **B2** affiche **MIXDOWN**.
    Tu dois voir : au milieu, une carte avec la durée du morceau et le format
    du fichier (par exemple **32-BIT FLOAT**). Le 32 bits flottant garde la
    meilleure qualité ; le 16 bits est le format du CD, le plus compatible.

    ![Export](../../images/screens/songexport.png)

11. **Appuie sur B2, nomme l'export avec les pads, puis appuie sur B3**
    (**SAVE**).
    Tu dois voir : le morceau rendu en un fichier WAV, rangé dans
    `PerfectOS/Mixdowns` sur la carte.

12. **Facultatif : refais l'export en choisissant STEMS.**
    Tu dois voir : un dossier `PerfectOS/Stems/<nom>/` avec un WAV par piste,
    par bus, un par submix utilisé, un par pad de kit joué, et le mix.
    Pratique si quelqu'un doit finir ton mix sur un ordinateur.

### Récupérer tes fichiers sur un ordinateur

13. **Relie le MPC à l'ordinateur avec un câble USB-C et ouvre
    http://perfectos.local** dans un navigateur (ou **http://192.168.155.1**).
    Va dans l'onglet **Fichiers**, puis dans `PerfectOS/Mixdowns`.
    Tu dois voir : ton fichier WAV. Tu peux l'écouter dans le navigateur et le
    télécharger. Perfect'OS continue de tourner pendant ce temps.

14. **Autre méthode : SD card access.** Sur **Project** (**SHIFT** +
    **Pad 16**), appuie sur **B2** (**OPEN**), puis appuie sur l'encodeur sur
    **SD card access**, tout en haut de la liste.
    Tu dois voir : la carte apparaître sur l'ordinateur comme un disque.
    Copie tes fichiers, puis **éjecte le disque sur l'ordinateur**. La
    carte revient toute seule au MPC et Perfect'OS la relit : tu n'as rien
    à presser. Débrancher le câble la rend aussi au MPC, mais éjecte
    toujours d'abord.

    ![SD card access](../../images/screens/cardaccess.png)

    Il existe une troisième voie, le partage de fichiers : sur un Mac,
    **PerfectOS** sous **Réseau** dans le Finder (ou **smb://perfectos.local**) ;
    sur Windows, `\\192.168.155.1` dans l'Explorateur. Connecte-toi en
    **Invité** et ouvre **SD Card**.

15. **Pour finir la séance, appuie brièvement sur POWER.**
    Tu dois voir : l'écran de sortie. **B2** (**POWER OFF**) enregistre le
    projet et éteint le MPC. Au prochain démarrage, Perfect'OS rouvrira ton
    projet.

    ![L'écran de sortie](../../images/screens/exitcard.png)

## Ça ne marche pas ?

- **JAMS est vide, ou ta jam manque.** Un passage de moins de 2 mesures
  n'est pas gardé. Rejoue tes séquences un peu plus longtemps avant
  **STOP**. Perfect'OS garde les 8 jams les plus récentes.
- **Rien n'est enregistré.** Pendant que le séquenceur joue, l'autosave
  attend. Appuie sur **STOP** : l'enregistrement suit trois secondes après
  ta dernière action.
- **SD card access ne démarre pas.** Tant que l'ordinateur a **SD Card**
  ouvert par le partage de fichiers, il ne démarre pas : éjecte d'abord ce
  disque sur l'ordinateur.
- **La carte ne revient pas au MPC.** L'ordinateur la garde encore : éjecte
  le disque sur l'ordinateur, ou débranche le câble. Pour la reprendre
  quand même depuis le MPC, appuie deux fois sur **B1**, puis sur **B3**
  (**EJECT**).
- **Le partage de fichiers n'apparaît pas.** Il demande le firmware MPC
  1.3.0.12 ; avec le firmware 1.4, il ne démarre pas. Utilise la page web ou
  SD card access.

## Récapitulatif

- Joue tes séquences de **PLAY** à **STOP** : Song les reprend avec
  **SHIFT** + **B1** (**JAMS**) puis **B3** (**TAKE**).
- **SHIFT** + **Pad 16**, **SHIFT** + **B1** (**SAVE AS**) donne un nom à
  ton projet,
  rangé dans `PerfectOS/Projects`.
- Sur Song, **B1** (**EXPORT**), **MIXDOWN**, **B2** écrit un WAV dans
  `PerfectOS/Mixdowns`. **STEMS** écrit un WAV par piste : ce n'est pas la
  séparation du module 6.
- **http://perfectos.local**, SD card access ou le partage de fichiers
  amènent tes fichiers sur l'ordinateur.

## Petit défi

Fais un morceau d'au moins une minute avec une intro (une seule piste), un
couplet, un refrain et une fin où les pistes s'arrêtent une à une. Astuce :
sur Song, **B2** (**MUTE**) coupe le clip sous le curseur. Exporte-le en
**MIXDOWN** et écoute-le sur ton téléphone ou ton ordinateur. Écouter son
morceau ailleurs que sur la machine, c'est le meilleur test de ton mix.

## Pour aller plus loin

- [Song](../guide/song.md) : placer des clips à la main, les sections, la
  ligne de tempo, l'export MIDI, MPC 3 et Ableton Live.
- [Projets et fichiers](../guide/projects-and-files.md) : la liste des
  projets, les dossiers de la carte, la page web et les mises à jour.
- [Quitter et dépanner](../guide/exit-and-troubleshooting.md) si quelque
  chose se passe mal.

**Et maintenant ?** Tu as fait tout le chemin : du premier coup sur un pad à
un morceau exporté. Bravo, c'est exactement le parcours d'un producteur sur
MPC. Pour continuer, choisis ce qui te fait envie dans le
[manuel](../GUIDE.md) :

- [Séquençage](../guide/sequencing.md) : Roll, Step Edit, Motion et les
  follow actions, pour écrire des rythmes plus fins.
- [Pistes d'instrument et MIDI](../guide/instrument-and-midi-tracks.md)
  et [Plug-ins](../guide/plug-ins.md) : jouer des mélodies et des accords
  avec des synthés.
- [Pistes audio](../guide/audio-tracks.md) et [Looper](../guide/looper.md) :
  enregistrer une voix ou un instrument.
- [MIDI et synchronisation](../guide/midi-and-sync.md) : brancher d'autres
  machines.
- [Tableaux des raccourcis](../guide/shortcut-tables.md) : tous les gestes
  sur une page.

Garde le [glossaire](../glossaire.md) et la [fiche mémo](../fiche.md) sous
la main, refais les leçons de l'appareil quand tu veux (Menu → **GO** → pad
16 **LEARN**), et surtout : fais de la musique. Félicitations !

[← Précédent](07-mixer.md) · [Sommaire](README.md)
