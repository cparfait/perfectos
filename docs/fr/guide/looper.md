# Looper

Précédent : [Song](song.md) · [Sommaire](../GUIDE.md) · Suivant : [Mixer et effets](mixer-and-effects.md)

## En bref

Le Looper enregistre du son en direct (ta voix, une guitare, une piste, le
mix...) sous forme de boucles qui rejouent en rythme avec le tempo. Tu as
quatre boucles, L1 à L4. Tu appuies une fois pour enregistrer, une deuxième
fois pour fermer la boucle, puis tu peux rajouter des couches par-dessus.

Le Looper enregistre quatre boucles audio, L1 à L4, qui suivent le tempo. Une
**boucle**, c'est un morceau d'audio qui se rejoue sans fin, calé sur les
mesures. Chaque boucle est une piste, avec sa propre tranche de mixer et sa
propre chaîne d'effets.

Le Looper fait partie du mode Full. En mode Basic, il ne s'ouvre pas (voir
[Réglages](settings.md), « Basic and Full »).

Pour ouvrir le Looper, appuie sur **LOOP** et **16 LEVELS** ensemble, dans
n'importe quel ordre, depuis n'importe quelle page. Tu peux aussi ouvrir le
Menu, appuyer sur **B3** (**GO**) puis sur le pad 12. La première fois, le
Looper est éteint : appuie sur **B3** (**TURN ON**) ou pousse l'encodeur pour
l'allumer. **SHIFT** + **LOOP** maintenus une demi-seconde allument ou
éteignent le Looper (l'extinction demande confirmation tant qu'une boucle
contient de l'audio, et vide les boucles).

![Le Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) affiche quatre anneaux, un par boucle : sa forme d'onde,
une aiguille à l'endroit où elle joue, son état et sa longueur. Rouge :
enregistrement. Orange (ambre) : overdub. Gris : arrêtée. L'en-tête affiche le
réglage de quantification (un aimant avec **BAR**, **BEAT** ou **OFF**), la
boucle sélectionnée et ses couches.

> **Overdub** : enregistrer une nouvelle couche par-dessus une boucle qui
> joue, sans effacer ce qui y est déjà. **Quantification** : ici, elle cale
> le départ et l'arrêt des boucles sur la mesure (Bar) ou le temps (Beat) ;
> voir le [glossaire](../glossaire.md).

- **K1** sélectionne la boucle, **K2** sa longueur (Free, 1, 2, 4, 8, 16, 32,
  64 ou 128 mesures), **K3** son niveau. L'encodeur et **−** / **+**
  sélectionnent aussi la boucle.
- **SHIFT** + **K1** feedback (réinjection), **SHIFT** + **K2** quantification
  (Bar, Beat, Off), **SHIFT** + **K3** ce qui se passe après une prise (Play,
  Overdub, Stop).

Pour enregistrer une boucle :

1. Appuie sur **B3** (**MORE**) et tourne **K1** (**SOURCE**) pour choisir ce
   que la boucle enregistre : l'entrée, une piste, une autre boucle, le mix,
   ou une entrée à elle (Rear, Rear L, Rear R, USB, USB L, USB R ou Mic). Des
   boucles sur des entrées différentes peuvent enregistrer en même temps. Mic
   et Rear partagent une même entrée : deux boucles ne peuvent pas en prendre
   une chacune. Une boucle n'occupe son entrée que pendant qu'elle attend,
   enregistre ou fait un overdub. Pendant une prise depuis Mic, une boucle sur
   Rear ne démarre pas (**Mic in use**), et inversement.
2. Appuie sur **PLAY**, puis pousse l'encodeur. La boucle commence à
   enregistrer à la mesure suivante, ou là où la plus longue boucle en cours
   de lecture recommence.
3. Pousse de nouveau : la boucle se ferme sur un nombre entier de mesures,
   puis fait ce que dit **SHIFT** + **K3** (Play, Overdub ou Stop).
4. Pousse pendant qu'elle joue pour faire un overdub. Pousse encore pour
   arrêter l'overdub.

Une boucle enregistrée à un autre tempo affiche ce tempo en orange (ambre).
Une poussée l'ajuste d'abord au tempo actuel (pousse de nouveau pour
annuler), puis lance l'overdub.

**ERASE** seul vide la boucle sélectionnée (demande confirmation). En mode
mute, les pads coupent les boucles, une colonne par boucle ; **SHIFT** les
met en solo.

Les pads commandent aussi les boucles, une colonne par boucle :

| Pads | Action |
| --- | --- |
| 13 à 16 | Enregistrer, overdub, lire |
| 9 à 12 | Lire ou arrêter à la mesure ou au temps suivant, selon la quantification (avec **SHIFT** : tout de suite) |
| 5 à 8 | Annuler, puis rétablir, le dernier overdub |
| 1 à 4 | Maintenir pour vider la boucle |

Maintiens **LOOP** sur n'importe quelle autre page : les pads deviennent cette
grille jusqu'à ce que tu relâches.

**B3** (**MORE**) ouvre la feuille de la boucle. **B1** (**BACK**) la ferme.
**B2** (**COMMIT**) place la boucle sur le prochain pad vide du kit
sélectionné (**TO B01**). Sur une piste audio, il met la boucle dans le clip
en main, comme prise (**TO 13 · A1**) : le clip prend la longueur de la boucle
en mesures entières, et une annulation le remet comme avant. Le projet doit
avoir été enregistré une fois (**SAVE FIRST**). **B3** lance ou arrête la
boucle à la mesure ou au temps suivant, selon la quantification ; appuie de
nouveau pour annuler. Avec **SHIFT** maintenu : **CLEAR** (vider), **+ NOTE**
(kits seulement : fait le commit, ajoute une note à la mesure 1 aussi longue
que la boucle, et arrête la boucle) et **STOP** / **PLAY** tout de suite.

![La feuille de la boucle](../../images/screens/loopersheet.png)

![COMMIT sur une piste audio](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) affiche L1 à L4 comme des tranches de mixer : **K1** niveau,
**K2** panoramique, **K3** envoi (send), **SHIFT** + **K3** le bus. **SHIFT**
+ **KNOB FX** ouvre la chaîne d'effets de la boucle sélectionnée ; **B1**
(**LOOPER**) ramène au Looper.

Les boucles sont enregistrées avec le projet, dans un dossier à côté du
fichier du projet. Pour savoir comment le Looper a été conçu, voir les
[notes de conception du Looper](../../LOOPER.md) (en anglais).

---

Précédent : [Song](song.md) · [Sommaire](../GUIDE.md) · Suivant : [Mixer et effets](mixer-and-effects.md)
