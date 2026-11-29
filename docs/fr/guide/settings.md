# Réglages

Précédent : [Projets et fichiers](projects-and-files.md) · [Sommaire](../GUIDE.md) · Suivant : [Quitter et dépanner](exit-and-troubleshooting.md)

**En bref :** la page **SETTINGS** regroupe les réglages de l'appareil :
sensibilité des pads, comportement du séquenceur, écran, son, MIDI. Un
réglage est une option que tu choisis une fois et qui vaut pour tous tes
projets. Tu y choisis aussi entre le mode **Basic** (plus simple) et le mode
**Full** (toutes les pages), les couleurs et la police de l'écran.

## Naviguer dans les réglages

Appuie sur **SHIFT** + **Pad 8**. Tourne l'encodeur jusqu'à une page et
appuie dessus (ou appuie sur **B3**, **OPEN**) pour l'ouvrir. **B1** revient
en arrière.

Sur une page, tourne l'encodeur jusqu'à une ligne. **K1** la règle : sa
carte affiche le nom de la ligne et sa valeur. **−** / **+** la font avancer
d'une valeur à la fois. Sur une ligne à deux valeurs (On / Off,
**Language**…), un appui sur l'encodeur passe à l'autre. **Sample rate**, **Audio buffer** et les trois
lignes de Screen Mirror ne changent qu'une fois que **K1** s'arrête de
tourner ; en attendant, la nouvelle valeur s'affiche en orange (ambre). Une
page qui a plus de lignes que l'écran n'en contient défile : une barre sur
le bord droit montre où tu es, avec une flèche en haut ou en bas tant qu'il
reste des lignes de ce côté.

> **Pour aller plus loin :** sur la première page et sur **AUDIO**, l'en-tête
> affiche la fréquence d'échantillonnage et le buffer (en ms) avec lesquels
> l'audio tourne, et en orange le nombre de décrochages audio (dropouts)
> depuis le démarrage de Perfect'OS.

![Settings](../../images/screens/settings.png)

## Les pages

| Page | Réglages |
| --- | --- |
| **PADS** | Réponse des pads (soft, medium, hard, full level), pression des pads, Repeat velocity (Strike : chaque répétition aussi forte que la frappe du pad ; Pressure : aussi forte que la pression sur le pad tenu), lumière des pads (couleurs des pistes, blanc, éteint), **Pad fade** (vitesse à laquelle la lumière d'un pad s'éteint après la fin de son son : 60, 100, 150 ou 250 ms), **Tap Tempo light** (clignote sur le temps pendant la lecture, on ou off) |
| **SEQ** | **Rec quantize** (on ou off, comme **SHIFT** + **Pad 10** : les notes enregistrées se calent sur le **Q** du pattern), **Follow** (Step Edit et Roll pendant que le pattern joue : Off, Page ou Step ; voir [Séquençage](sequencing.md)), **Note preview** (on ou off : une note que tu écris ou déplaces sur Step Edit ou Roll sans la jouer est entendue une fois ; voir [Séquençage](sequencing.md)), **Mute** (**Audio** : une piste ou un pad coupé se tait tout de suite ; **Notes** : il ne joue plus de nouvelles notes et ce qu'il joue se termine naturellement ; voir [Les bases](basics.md)), **Mute quantize** (on ou off : pendant qu'un pattern joue, les mutes et les solos attendent le pas suivant de son **Q** ; voir [Les bases](basics.md)), **Seq + pad** (**Patterns** : **SEQ** + pad lance un pattern, **SEQ** + **SHIFT** + pad une séquence ; **Sequences** : l'inverse ; voir [Séquençage](sequencing.md)), ce que copie Double Seq, la longueur et la grille de Capture, **Autosave** (On, ou Off : le projet n'est enregistré que quand tu l'enregistres toi-même ; voir [Projets et fichiers](projects-and-files.md)) |
| **KNOBS** | Reprise (takeover) des boutons, des boutons Knob FX et du fader : Pickup, Scaled ou Instant |
| **SCREEN** | **Language** (langue des leçons : English, Français, Deutsch, Italiano ou Español ; un appui sur l'encodeur passe à la suivante), **Palette** et **Font** (voir plus bas), **Brightness** (20 à 100 %), **Screensaver** (Off, 1, 2, 5, 10 ou 30 min ; voir plus bas), barre de position en haut ou en bas, **Plug-in screens** (l'écran propre d'un plug-in et les illustrations des fichiers de pages, on ou off), Screen mirror (on ou off), sa résolution et sa fréquence d'images : l'écran vu comme une caméra USB par un ordinateur |
| **AUDIO** | Sample rate et audio buffer, **USB volume**, **USB out**, **USB-C in**, **Direct level**, **File sharing**, et sous les lignes **DSP** et **PDC** : voir le détail juste après ce tableau |
| **SAMPLING** | Réglages d'Audio Recall, quand une prise Free s'arrête toute seule, et le niveau considéré comme du silence (**Silence below**) |
| **MIDI** | MIDI Config (voir [MIDI et synchronisation](midi-and-sync.md)) |
| **ABOUT** | L'état du MPC : charge du processeur, décrochages audio, place sur la carte, charge des plug-ins. **B3** affiche la version et ce sur quoi Perfect'OS est construit. |

> **Pour aller plus loin :** la reprise (takeover) décide comment un bouton
> reprend la main sur une valeur quand sa position ne correspond pas à la
> valeur enregistrée.

### Le détail de la page AUDIO

- **Sample rate** (fréquence d'échantillonnage, le nombre de mesures du son
  par seconde) : 44,1, 48 ou 96 kHz ; seulement 44,1 kHz avec le firmware
  MPC 1.4.
- **Audio buffer** (la taille des blocs de son que calcule le processeur) :
  256 à 1024 frames. Un buffer plus long donne moins de craquements sur un
  projet chargé. Un buffer plus court répond plus vite.
- **USB volume** : ce qu'un ordinateur enregistre depuis le MPC par l'USB-C
  (entrées 1 et 2). **Full** (par défaut) envoie le mix à plein niveau, quel
  que soit le réglage de **MAIN VOLUME** ; **Knob** suit **MAIN VOLUME**,
  comme les prises jack.
- **USB out** : ce qu'un ordinateur enregistre sur les entrées 3 à 18 après
  le mix. **Tracks** (par défaut) : les pistes 1 à 16, une entrée mono
  chacune. **Submixes** : les sous-mix 1 à 8 en stéréo (3 et 4 pour le
  sous-mix 1, jusqu'à 17 et 18 pour le sous-mix 8), chacun tel qu'il entre
  dans le master. Changer ce réglage garde l'ordinateur connecté.
- **USB-C in** : **Direct** (par défaut) envoie ce que l'ordinateur transmet
  directement aux prises jack, environ 3 ms après son arrivée, partout où
  Perfect'OS le jouerait (l'entrée **AUDIO** d'une piste MIDI sur USB avec
  **MONITOR** activé, le monitoring d'Input Config, une boucle), au niveau et
  au panoramique qu'il aurait là, mais sans les effets ; **Tracks** le fait
  passer par ces chemins, avec leurs effets, environ 8 ms plus tard.
- **Direct level** : −24 à +6 dB en plus (0 dB : aussi fort qu'en
  **Tracks**), puis **MAIN VOLUME**. L'activer ou le désactiver, couper le
  son et tourner le bouton de volume le font apparaître ou disparaître en
  fondu en quelques millisecondes.
- **File sharing** (partage de fichiers) : la carte SD vue comme un disque
  réseau par un ordinateur branché en USB-C (on ou off ; voir
  [Projets et fichiers](projects-and-files.md#partage-de-fichiers)).
- Sous les lignes : **DSP**, la charge du processeur audio, avec les
  décrochages en orange, et **PDC**, de combien la compensation de latence
  des plug-ins (plug-in delay compensation) retarde le son tant qu'un
  plug-in en a besoin.

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

Les réglages sont les mêmes pour tous les projets. Changer la fréquence
d'échantillonnage arrête la lecture environ une seconde, le temps que l'audio
redémarre.

### Où sont gardés les réglages

Perfect'OS garde les réglages sur la carte SD, dans `PerfectOS/settings`.
Ces choix faits en dehors de Settings y sont gardés aussi :

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** +
  **Pad 4**) et **Rec Quantize** (**SHIFT** + **Pad 10**)
- Le métronome et son niveau
- Input Config
- Tes sons favoris (étoilés)
- **PREVIEW** dans le navigateur de samples, on ou off, et son niveau (le
  fader)
- **BEST** (**B2**) sur les stems d'un sample
- La façon dont **TO PADS** de Chop joue les tranches : **POLY**, **MONO**,
  **THRU** ou **KIT**
- Le dernier type de Chop choisi (**K3** sur Chop)

## Basic et Full

Sur la première page de Settings, **K1** (**FEATURES**) passe de **Basic** à
**Full**. Perfect'OS démarre en Full et y reste tant que tu ne choisis pas
Basic.

**Full** montre toutes les pages. **Basic** montre les pages de l'appli
d'origine du MPC, plus les pistes, les plug-ins, le mixer et Song. Le
changement n'efface et ne modifie rien : ce que contient un projet continue
de jouer, et Full le montre à nouveau.

| Zone | Basic retire |
| --- | --- |
| **GO** dans le MENU | **MOTION** et **LOOPER**. Les autres destinations gardent leurs pads. |
| **HERE** dans le MENU | **LOOPER**, **FREEZE** et **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), sauf si le pattern contient du Motion. Les Follow actions et **VARY**. |
| Le mixer | **EQ**, **COMP**, **FX** et les sous-mix. **SENDS** garde l'envoi A, **SHIFT** + **K1** le panoramique, et le fader le niveau. |
| Les pages **SAMPLE** d'un pad de kit | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** et **KIT FILT**. Les sept pages de l'appli d'origine restent : Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env. |
| **LOOP** | Le Looper : **LOOP** tenu et **LOOP** + **16 LEVELS**. Un appui court sur **LOOP** met toujours le dernier pad en boucle. |

En Basic, ces fonctions marchent toujours avec leurs propres touches : tous
les types de pistes, les cartes **TRIG** et **EUCLID** de Step Edit, le gel
(**SAMPLE RECORD** sur une piste de plug-in), l'auto-sampleur, les stems d'un
sample (**SHIFT** + **B3** sur **TRIM**), les stems et l'export MPC sur
Song, les chaînes d'effets des bus.

## Journal d'utilisation

Sur la première page de Settings, **K2** (**USAGE LOG**) active ou désactive
le journal d'utilisation. Il est désactivé tant que tu ne l'actives pas.

Quand il est activé, Perfect'OS écrit ce que font tes mains dans un fichier
du dossier `PerfectOS/Usage` sur la carte : les pages que tu ouvres, les
appuis et les rotations qui n'ont rien fait sur une page, les annulations
(undo), les choix dans le MENU et les étapes des leçons. Il n'écrit aucun
nom de projet, de sample, de plug-in ou de fichier. Un nouveau fichier
commence à chaque démarrage de Perfect'OS. Envoie ces fichiers au
développeur pour lui montrer où Perfect'OS est difficile à utiliser.

> **Pour aller plus loin :** le script `tools/usage_report.py`, dans le code
> source, liste ce que contiennent ces fichiers.

## Économiseur d'écran

Quand **Screensaver** est réglé, le logo Perfect'OS rebondit sur l'écran
une fois que les commandes sont restées immobiles pendant ce temps. Il
change de couleur à chaque bord, et l'écran baisse jusqu'à l'avant-dernier
cran de luminosité. Il ne démarre pas pendant que le séquenceur joue, qu'une
prise de sample est armée ou en cours d'enregistrement, ou qu'un rendu
tourne. N'importe quel bouton, bouton rotatif, pad ou note MIDI fait revenir
la page, et fait aussi son action habituelle. Désactivé par défaut.

## Palette et police

Dans **SCREEN**, appuie sur **Push** sur **Palette** ou **Font** pour
afficher les choix sous forme de cartes. Tourne la molette **Data** (ou
appuie sur **−**/**+**) pour passer de l'une à l'autre. Tout l'écran change
au fur et à mesure : tu vois chaque choix directement sur la page. Appuie
sur **Push** ou **B3 KEEP** pour le garder, ou sur **B1 BACK** pour revenir
à celui que tu avais.

Palettes : NIGHT (par défaut), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY,
LO-FI et LCD. LCD imite l'écran LCD rétroéclairé d'un vieux sampleur : lettres
sombres sur fond gris-vert, sans couleur, toujours avec la police Melodee
Pixel. Chaque piste garde sa famille de couleur dans toutes les palettes :
la piste 1 est donc toujours corail ; sur DAY et CANDY, les couleurs sont
plus foncées pour rester lisibles sur l'écran clair. Les pads gardent leurs
propres couleurs.

Polices : Rubik (par défaut), Inter Tight, Atkinson, Space Grotesk, IBM Plex
et Manrope, et deux polices pixel : Melodee Pixel et VT323.

> **Pour aller plus loin :** Melodee Pixel n'est dessinée qu'à des tailles
> entières de sa grille, pour que ses bords restent nets.

![Cartes de palettes](../../images/screens/settingspalette.png)

## Screen Mirror

> **Le plus simple, sur tous les firmwares :** ouvre **http://perfectos.local**
> dans le navigateur de l'ordinateur. L'onglet **Appareil** montre en haut
> l'**écran du MPC en direct** (environ six images par seconde). Rien à régler
> sur le MPC.

Screen Mirror (recopie d'écran) affiche l'écran du MPC sur un ordinateur.
Il demande le firmware MPC 1.3.0.12. Avec le firmware 1.4, les lignes
restent, mais l'ordinateur ne voit aucune caméra.

Dans **SCREEN**, avec **Screen mirror** activé, un ordinateur branché en
USB-C voit le MPC comme une caméra appelée **MPC Sample**. Choisis-la dans
n'importe quelle appli de caméra (QuickTime Player, OBS, un appel vidéo)
pour montrer l'écran. Les Mac, les PC Windows et Linux et les iPad en USB-C
l'acceptent ; les iPhone n'acceptent pas les caméras USB.

**Resolution** règle la taille de l'image reçue par l'ordinateur, et
**Frame rate** le nombre d'images par seconde (30 ou 60). Chaque taille est
l'écran agrandi d'un nombre entier de fois, pour que ses pixels restent des
carrés nets :

| Résolution | Facteur | 30 images/s | 60 images/s |
| --- | --- | --- | --- |
| 320 x 240 | 1 | non compressé | non compressé |
| 640 x 480 | 2 | non compressé | JPEG |
| 1280 x 720 | 3, bandes noires sur les côtés | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Si l'image paraît floue dans une appli, choisis une taille plus grande :
l'appli l'étire alors moins.

Sous les lignes, quand il est activé : **READY** (l'ordinateur a la caméra),
**LIVE** (une appli l'affiche), **CARD MOUNTED** (la caméra se met en pause
pendant que la carte est montée sur un ordinateur, et revient après).
L'audio USB, le MIDI et le réseau se coupent environ une seconde quand tu
l'actives, le désactives ou changes la résolution.

> **Pour aller plus loin :** les images non compressées sont exactes au
> pixel près ; le JPEG est utilisé là où l'USB ne pourrait pas les
> transporter sans compression. Les images partent à intervalles réguliers,
> environ deux images en retard sur l'écran du MPC.
>
> Le MPC ne débranche jamais la caméra pendant qu'une appli l'affiche. La
> désactiver, ou changer la résolution ou la fréquence d'images, attend
> alors, avec **IN USE** sous les lignes, que tu fermes la caméra dans cette
> appli. L'accès à la carte SD affiche **CAMERA IN USE** et ne démarre pas,
> et une nouvelle fréquence d'échantillonnage n'arrive à l'ordinateur qu'une
> fois la caméra fermée. Si Perfect'OS redémarre pendant qu'une appli
> affiche la caméra, l'image s'arrête un instant puis reprend.

![Screen Mirror dans SCREEN](../../images/screens/settingsmirror.png)

---

Précédent : [Projets et fichiers](projects-and-files.md) · [Sommaire](../GUIDE.md) · Suivant : [Quitter et dépanner](exit-and-troubleshooting.md)
