# Glossaire

Chaque mot en deux phrases : ce que c'est, puis à quoi ça sert. Le guide et
les leçons renvoient ici pour qu'un mot soit toujours expliqué de la même façon.

## L'essentiel

**Pad** : un des 16 carrés en caoutchouc. Chaque pad joue un son, plus ou moins
fort selon la force de la frappe.

**Vélocité** : la force avec laquelle tu frappes un pad, de 1 à 127. Elle règle
le volume du coup, et parfois le son lui-même.

**Kit** : un jeu de 16 sons, un par pad, comme une batterie. Une piste de kit
joue ces sons quand tu frappes les pads ou quand un clip les rejoue.

**Sample** (échantillon) : un enregistrement audio, du coup de grosse caisse à
la boucle de 8 mesures. On le place sur un pad pour le jouer.

**Piste** (track) : une ligne de ta musique, avec son propre son (un kit, un
instrument, du MIDI ou de l'audio). Perfect'OS en a 16.

**Clip** : les notes d'une piste, que le sampleur rejoue en boucle. Une piste
peut avoir plusieurs clips et passer de l'un à l'autre. Un clip est nommé par
sa banque et son pad, de **A1** à **H16**. Il s'appelait « pattern » dans
Melodee jusqu'à la 0.14 et dans Perfect'OS jusqu'à la 0.4.5.

**Scène** : elle dit quel clip joue sur chaque piste : un seul pad change alors
toutes les pistes. On en enchaîne plusieurs pour faire un morceau. Les scènes
sont désactivées par défaut : active-les dans Settings > **SEQ** >
**Scenes**. Une scène s'appelait « séquence » dans Melodee jusqu'à la 0.14 et
dans Perfect'OS jusqu'à la 0.4.5.

**Pattern** : voir **Clip**.

**Séquence** : voir **Scène**.

**Mesure** et **temps** : une mesure dure le plus souvent 4 temps. Le tempo
(BPM) dit combien de temps par minute.

**Enregistrement en temps réel** (Seq Record) : le clip tourne et tout ce
que tu joues est enregistré. On peut repasser par-dessus pour ajouter des coups.

**Décompte** (count-in) : une mesure de métronome avant l'enregistrement, pour
se caler. Les coups joués pendant le décompte ne sont pas enregistrés, sauf un coup donné tout à la fin, juste avant le départ : il est placé au début de la prise.

**Quantification** (Rec Quantize, Time Correct) : recale les notes jouées sur
la grille la plus proche (croche, double croche...). Ça rend le jeu net ; trop,
ça le rend raide.

**Swing** : décale un coup sur deux de la grille pour donner du groove. 50 %
est droit, au-delà ça balance. Chaque clip a son swing (**K3** sur
Clips) ; la page Tempo en ajoute un pour toutes les pistes.

**Mute group** (groupe de coupure, ou « choke ») : des pads qui se coupent
entre eux. Le cas classique : le charley fermé coupe le charley ouvert, comme
une vraie cymbale qu'on referme. Le groupe 0 veut dire « aucun groupe ».

**Mono / Poly** : en Mono, un pad qui rejoue coupe son coup précédent ; en
Poly, les coups se superposent.

**Mute** et **Solo** : couper une piste ou un pad (Mute), ou n'écouter que lui
(Solo). Ça ne l'efface pas : on le remet d'un geste.

**Trim** : régler le début et la fin d'un sample, pour enlever le silence ou
garder un seul coup.

**Chop** (découpe) : couper un sample en tranches (slices) jouables chacune sur
un pad. C'est le geste central du sampling sur MPC.

**Slice** (tranche) : un morceau d'un sample découpé. Chaque slice a son début
et sa fin.

**Threshold** (seuil) : la découpe automatique coupe à chaque attaque plus forte
que ce seuil. Plus le seuil est haut, moins il y a de tranches.

**Zéro crossing** : l'endroit où l'onde passe par zéro. Couper là évite les
petits clics.

**Stems** : les parties séparées d'un morceau : batterie, basse, musique (les
autres instruments) et voix. Perfect'OS les sépare sur l'appareil, sans
ordinateur.

**Stems d'export** : à ne pas confondre avec les stems ci-dessus. Quand tu
exportes un morceau (**SONG**, **EXPORT**), « stems » veut dire un fichier WAV par
piste, pour finir le mix sur un ordinateur.

**Resample** (rééchantillonner) : enregistrer ce que le MPC joue, effets compris,
pour en faire un nouveau sample. On « fige » ainsi un son travaillé.

**Flatten** (aplatir) : resample d'un seul pad avec ses réglages, qui remplace le
pad par le son figé.

**Effet** (FX) : un traitement du son : réverbération, délai, filtre,
compression. On en met sur un pad, une piste ou tout le mix.

**Filtre** : enlève une partie des fréquences. Un passe-bas garde les graves et
adoucit ; on le règle avec la fréquence de coupure (cutoff).

**Mixer** : la page des volumes, panoramiques et envois de toutes les pistes.

**Projet** : tout ton travail, clips, scènes, sons et réglages, enregistré sur la
carte SD.

## Sons et instruments

**Banque** : un groupe de 16 pads. La touche **PAD BANK** passe d'une banque à
l'autre, pour avoir plus de 16 sons sur une piste.

**Layer** (couche) : un des sons empilés sur un même pad. Le pad choisit une
couche selon la vélocité, pour qu'un coup doux et un coup fort ne sonnent pas pareil.

**Keygroup** (instrument échantillonné) : un instrument fait de samples répartis
sur le clavier, chacun joué sur sa plage de notes. Les pads jouent alors des notes,
pas des sons différents.

**Enveloppe** : la forme d'un son dans le temps : comment il démarre (attaque),
s'éteint (decay, release). Elle règle le volume, ou un filtre, au fil du coup.

**LFO** : un oscillateur lent qui fait bouger un réglage tout seul, en boucle
(un filtre qui s'ouvre et se ferme, un volume qui ondule).

**MIDI FX** (effets MIDI) : des effets qui changent les notes d'une piste avant
qu'elles arrivent à son instrument : les égrener, les répéter, les mettre dans
une gamme. Ils ne traitent pas le son, seulement les notes (voir
[MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx)).

**Plug-in** : un instrument ou un effet ajouté à Perfect'OS, sous forme de
fichier sur la carte (formats VST3, VST2, LV2, CLAP).

**Preset** : un réglage enregistré d'un instrument ou d'un effet, qu'on rappelle
d'un geste.

**Expansion** : un pack de sons pour MPC (kits et keygroups), vendu ou offert,
souvent avec une image de pochette (cover). Le navigateur de samples affiche
cette pochette (voir [Expansions et pochettes](guide/kits-and-sampling.md#expansions-et-pochettes)).

## Séquenceur et jeu

**Step edit** (édition pas à pas) : placer les notes une par une sur une grille,
sans jouer en direct.

**Piano roll** : la vue où les notes sont des barres : la hauteur en vertical,
le temps en horizontal, la longueur de la barre est la durée.

**Signature rythmique** (time signature) : combien de temps compte une mesure
(4/4, 3/4, 6/8...). Chaque clip peut avoir la sienne, avec un tempo par clip :
**SHIFT** + **K2** sur Clips (voir
[Signature rythmique d'un clip](guide/sequencing.md#signature-rythmique-dun-clip)).

**Overdub** : enregistrer par-dessus ce qui existe déjà, sans l'effacer.

**Boucle** (loop) : un passage qui se répète sans fin. Un clip tourne en
boucle tant que tu ne l'arrêtes pas.

**Humanize** : de petits décalages au hasard dans le temps et la vélocité, pour
qu'un rythme programmé sonne joué à la main.

**Note repeat** : tant que tu tiens un pad, il se rejoue tout seul en rythme
(croches, doubles croches...).

**Ratchet** : un pas qui se rejoue plusieurs fois très vite dans sa durée, en
petite rafale.

**Parameter lock** : un réglage (hauteur, filtre...) propre à un seul pas, qui
ne change que ce coup-là.

**Polymétrie** : des pistes de longueurs différentes qui tournent ensemble ; elles
se décalent et se retrouvent, ce qui crée des motifs qui évoluent.

**Automation** (Motion) : l'enregistrement des mouvements d'un bouton ou d'un
fader, que le clip rejoue ensuite.

**Prise** (take) : un enregistrement, du début où tu lances jusqu'à l'arrêt.

## Mixage

**Panoramique** (pan) : place un son à gauche, au centre ou à droite.

**Envoi** (send) : une part du son d'une piste envoyée vers un effet partagé
(une réverbération, par exemple), dont le retour se mélange au reste.

**Bus** : un chemin où plusieurs pistes se rejoignent pour recevoir les mêmes
effets ou le même volume.

**Insert** : un effet placé directement sur le chemin d'une piste ; tout son
son le traverse.

**Master** : la sortie finale, où tout le mix se rejoint avant les haut-parleurs.

## Connexions

**MIDI** : le langage que s'échangent les instruments électroniques : des notes,
des réglages, pas de son. Un **canal MIDI** (1 à 16) dit à quel instrument un
message s'adresse.

**Horloge** (clock, synchronisation) : un signal MIDI qui garde plusieurs machines
au même tempo, l'une menant les autres.

**USB host** : le port USB-C du MPC peut accueillir un clavier MIDI, une
surface de contrôle ou un appareil audio USB (Settings, page **SYSTEM**,
**USB HOST**). Le port ne fournit pas de courant : utilise un hub alimenté ou
un appareil qui a sa propre alimentation. Tant qu'il est activé, l'audio USB,
le MIDI USB et l'accès aux fichiers d'un ordinateur sont coupés.

## La carte et les systèmes

**SYSTEM** : la page de Settings qui montre l'état du MPC (charge du
processeur, coupures audio, place sur la carte, charge des plug-ins) et qui
règle l'**USB HOST** et les appareils USB. **B3** affiche la version.

**Copie des samples** : à chaque enregistrement, un projet copie les samples
qu'il joue dans un dossier `<nom> Samples` à côté de son fichier, et joue ces
copies : déplacer, renommer ou supprimer un pack de samples ne casse donc
plus le projet (voir [Les samples d'un projet](guide/projects-and-files.md#les-samples-dun-projet)).

**SD card access** (carte prêtée) : la carte du MPC apparaît comme un disque sur
l'ordinateur branché en USB-C. Éjecte-la sur l'ordinateur et elle revient toute
seule au MPC (voir [Accès à la carte SD](guide/projects-and-files.md#accès-à-la-carte-sd)).

**Menu de démarrage** (boot menu, par exemple SampleBoot) : un menu qui
s'affiche à l'allumage et te laisse choisir quel système lancer depuis la carte.
**OTHER OS** redémarre le MPC sur ce menu (voir
[Passer à un autre système](guide/exit-and-troubleshooting.md#passer-à-un-autre-système-other-os)).

**LEARN** (leçons) : les cours guidés à voix haute de Perfect'OS, sur le MPC, en
treize langues. Tu les ouvres depuis le Menu, page **GO**, pad 16.
