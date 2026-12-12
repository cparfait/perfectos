# Beat-Train

Précédent : [Projets et fichiers](projects-and-files.md) · [Sommaire](../GUIDE.md) · Suivant : [Réglages](settings.md)

## En bref

Beat-Train est un jeu de rythme sur la page web de Perfect'OS. Le morceau
joue sur l'ordinateur, les notes de batterie défilent à l'écran, et tu les
frappes sur les pads du MPC au bon moment. Perfect'OS arrive avec un morceau
démo, et l'onglet **Morceau → Kit** fabrique un morceau Beat-Train à partir
de n'importe quel morceau.

## Jouer

1. Relie le MPC à l'ordinateur en USB-C, Perfect'OS allumé, et ouvre
   **perfectos.local**, onglet **Beat-Train**.
2. Frappe quelques pads : le schéma des pads s'allume et le voyant dit
   **Pads : connectés**.
3. Choisis un morceau dans la liste (avec sa pochette quand il en a une),
   puis **Jouer**. La page demande sur quels pads tu joues (voir
   [Les pads](#les-pads)) : choisis, trois secondes de décompte, et c'est
   parti.
4. **STOP** sur le MPC (ou **Pause** sur la page) met la partie en pause :
   la musique et les notes s'arrêtent. **STOP** ou **PLAY** la reprend.
5. **Arrêter** termine la partie. À la fin, **Rejouer** relance le même
   morceau, **Autre morceau** revient à la liste.

Sans MPC, le clavier joue aussi : Espace pour la grosse caisse, D F J K pour
les couleurs.

## Les pads

Deux dispositions au choix. La page la demande à chaque **Jouer**, et le
réglage **Disposition des pads** la garde pour la fois suivante :

| Pad | **Kick sur le pad 1** (au départ) | **Comme Beat-Train** |
|---|---|---|
| 1 | Grosse caisse | Caisse claire |
| 2 | Caisse claire | Charleston |
| 3 | Charleston | Tom |
| 4 | Cymbale | Cymbale |
| 5 | Tom | Grosse caisse |
| 8 | Tom basse | Tom basse |

L'écran suit la disposition choisie : ses colonnes sont dans l'ordre des
pads, le numéro du pad sous chaque cible. Avec **Kick sur le pad 1**,
l'écran a quatre colonnes, comme les pads 1 à 4 : la grosse caisse (rouge),
la caisse claire (jaune), le charleston (bleu), puis la cymbale et les toms
(vert, pads 4, 5 et 8). Avec **Comme Beat-Train**, la grosse caisse est
une barre orange qui traverse l'écran. Les autres pads ne jouent pas de
note.

Le MPC joue aussi les sons de ses pads pendant la partie. Au lancement du
morceau, il charge le kit du morceau sur la piste 1 et met ses pads sur la
banque de ta disposition : la **banque A** a le kick sur le pad 1, la
**banque G** est rangée comme Beat-Train. Le projet ouvert est d'abord
enregistré ; s'il ne l'a jamais été, la page demande avant. Si le kit est
déjà ouvert, seule la banque change. Ou baisse le volume du MPC pour
n'entendre que l'ordinateur.

## Réglages

- **Difficulté** : Facile (au départ), Moyen, Difficile ou Expert, si le
  morceau les a.
- **Débutant : grosse caisse et caisse claire seulement** (coché au départ) :
  seules les notes de la grosse caisse et de la caisse claire tombent.
- **Vitesse de défilement** : plus vite, les notes sont plus espacées.
- **Décalage audio** : si tes frappes tombent toujours un peu tôt ou tard,
  décale ici, par pas de 5 ms.
- **Couper la batterie du morceau** : la piste de batterie (`drums.ogg`) se
  tait, c'est toi qui joues la batterie.
- **Sons des pads** : quand le morceau a un dossier `sounds`, l'ordinateur
  joue le bon son à chaque frappe (voir [Les morceaux](#les-morceaux)).

## Le score

Chaque frappe est jugée **Perfect** (à 45 ms près), **Bien** (90 ms) ou
**Juste** (150 ms). Une note passée sans frappe est **Ratée** et remet la
série à zéro. Toutes les 10 notes réussies d'affilée, le multiplicateur
monte, jusqu'à x4. À la fin, la page montre la précision et le nombre de
chaque jugement. Le meilleur score de chaque morceau reste dans le
navigateur et s'affiche dans la liste.

À 80 % de précision ou plus à la fin d'un morceau, la page propose l'étape
suivante : d'abord **Tous les pads** (le mode Débutant s'éteint), puis
**Niveau suivant**. Un appui relance le morceau à ce niveau.

## Le morceau démo

Perfect'OS arrive avec « Le Cercle » de Cris Tof, prêt à jouer :

- son morceau Beat-Train, avec sa pochette et les sons de ses pads ;
- ses quatre stems dans `PerfectOS/Samples/Stems` ;
- son kit, la banque **Le Cercle 91 BPM** dans `PerfectOS/Samples/Banks`, à
  ouvrir avec **LOAD KIT** (banque A kick sur le pad 1, banque B les stems,
  banque C le kit trié, banques D à F des chops, banque G rangée comme
  Beat-Train). Sa pochette s'affiche aussi sur le MPC.

Ils sont copiés une seule fois sur la carte, au premier démarrage : si tu les
supprimes, ils ne reviennent pas. Ce morceau est l'œuvre de Cris Tof, tous
droits réservés, partagé avec Perfect'OS avec son accord.

## Créer un morceau

L'onglet **Morceau → Kit** de la page web (voir
[D'un morceau à un kit](projects-and-files.md#dun-morceau-à-un-kit-sur-la-page-web))
crée un morceau Beat-Train pour chaque kit : la partition de batterie (4
niveaux) tirée des coups de la piste de batterie, les quatre stems comme son
et un dossier `sounds` avec les sons principaux du kit. **Jouer dans
Beat-Train** ouvre la page du jeu sur ce morceau. Pour un kit créé avant,
**Créer pour Beat-Train** dans la liste des kits le fabrique.

## Les morceaux

Les morceaux viennent du dossier `BeatTrain/Songs` de la carte, un dossier
par morceau, au format ouvert de Clone Hero :

- `song.ini` : le titre, l'artiste, le décalage ;
- `notes.mid` : la partition, dont le jeu lit la partie **PART DRUMS** ;
- les fichiers son (`.ogg`, `.opus`, `.mp3` ou `.wav`), dont `drums` pour la
  batterie ;
- `album.jpg` ou `album.png` : la pochette montrée dans la liste. Le bouton
  **Vignette** d'un morceau en met une depuis l'ordinateur : l'image est
  recadrée en carré et enregistrée comme `album.jpg`. **Morceau → Kit** reprend
  d'office la pochette rangée dans le fichier du morceau (MP3, FLAC, Ogg, WAV) ;
- `sounds/` : un son par couleur, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, comme ceux de Beat-Train et de Trackyard.

Les mêmes morceaux marchent dans le système BeatTrain du menu de démarrage.
Pour en ajouter, copie leur dossier dans `BeatTrain/Songs` (par l'accès à la
carte SD ou la page web), puis **Actualiser**.

**Supprimer**, à côté de **Jouer**, efface le dossier du morceau de la
carte, après confirmation. On ne peut pas l'annuler.

Précédent : [Projets et fichiers](projects-and-files.md) · [Sommaire](../GUIDE.md) · Suivant : [Réglages](settings.md)
