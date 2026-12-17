# 6. Séparer en stems et rééchantillonner

*Durée : environ 20 minutes · Niveau : débutant à intermédiaire*

## Ce que tu vas apprendre

- Ce que sont les stems, et à quoi ils servent.
- Séparer une boucle en batterie, basse, musique et voix, directement sur le
  MPC.
- Retrouver les quatre parties sur les pads, les jouer et les couper.
- Figer le son d'un pad, effets compris, avec **FLATTEN**.
- Enregistrer tout ton clip sur un pad avec le resample.

## Avant de commencer

- Tu as une piste de kit avec une boucle chargée sur un pad, comme au
  [module 5](05-sampler.md). Choisis une boucle avec plusieurs instruments
  (batterie, basse, voix…) et d'**au moins une seconde**.
- Il reste **au moins quatre pads vides** sur cette piste de kit.
- Tu sais ouvrir **TRIM** et annuler un geste avec **SHIFT** + **−**.

## Comprendre

Imagine un gâteau sorti du four. Tout est mélangé : la farine, les œufs, le
sucre, le chocolat. Impossible, en principe, de récupérer les œufs. Une
boucle trouvée sur un disque, c'est pareil : la batterie, la basse, le piano
et la voix ont été mélangés une fois pour toutes. La fonction **Stems** fait
l'impossible : elle « démélange » le gâteau et te rend ses ingrédients.

Les [stems](../glossaire.md) sont les parties séparées d'un morceau.
Perfect'OS en sort quatre : **DRUMS** (la batterie), **BASS** (la basse),
**MUSIC** (tous les autres instruments) et **VOCALS** (les voix). Tout se
fait sur l'appareil, sans ordinateur et sans internet. Chaque partie arrive
sur un pad à elle. Joués ensemble, les quatre pads redonnent la boucle
d'origine. Joués séparément, ils te laissent garder la voix sans la
batterie, ou la batterie seule pour la découper.

La deuxième idée de ce module est l'inverse : au lieu de séparer, on
**fige**. Quand un pad sonne exactement comme tu veux, avec ses réglages et
ses effets, tu peux le transformer en un nouveau sample. C'est comme prendre
une photo d'un plat bien dressé : la photo ne bougera plus. Enregistrer ce que
le MPC joue pour en faire un nouveau sample s'appelle le
[resample](../glossaire.md) (rééchantillonner). Le faire pour un seul pad,
qui reçoit ensuite le son figé, s'appelle [Flatten](../glossaire.md)
(aplatir).

Pourquoi figer ? Pour libérer les emplacements d'effets et le processeur, et
pour pouvoir découper ou retravailler un son déjà transformé, comme s'il
s'agissait d'un sample tout neuf.

## À toi de jouer

### Séparer une boucle

1. **Maintiens SAMPLE et appuie sur le pad de ta boucle**, puis appuie sur
   **B1** jusqu'à ce que **TRIM** soit allumé.
   Tu dois voir : la page **TRIM** avec la forme d'onde de ta boucle. En
   maintenant **SAMPLE**, tu sélectionnes le pad sans le jouer.

2. **Appuie sur SHIFT + B3** (**STEMS**).
   Tu dois voir : la fenêtre **STEMS**. Elle montre le nom du pad de ta
   boucle, quatre cases **DRUMS**, **BASS**, **MUSIC** et **VOCALS** avec le
   pad vide où ira chaque partie (par exemple **B01** à **B04**), la durée du
   sample (**LENGTH**) et le temps que prendra le travail (**TAKES**).

   ![La fenêtre STEMS](../../images/screens/stems.png)

3. **Regarde B2** (**BEST**).
   Tu dois voir : **BEST** allumé, avec un point vert. C'est le réglage de
   départ, le plus soigné : la séparation monte jusqu'à 16 kHz, en deux
   passes. Si tu appuies sur **B2** pour l'éteindre, le travail va environ
   trois fois plus vite, mais s'arrête à 11 kHz (les aigus les plus hauts sont
   moins bien répartis). Pour ce premier essai, laisse **BEST** allumé.
   **K1** (**MAKE**) choisit les parties à créer : laisse-le sur **4 stems**.

4. **Appuie sur B3** (**SEPARATE**), ou appuie sur l'encodeur.
   Tu dois voir : le travail démarrer. Compte environ 40 secondes pour une
   boucle de 13 secondes, et moins de 2 minutes pour 60 secondes (avec
   **BEST** éteint : environ 15 et 40 secondes). Pendant ce temps, tu peux
   quitter la fenêtre et continuer à jouer. Pour arrêter, reviens dans la
   fenêtre et appuie sur **B1** (**CANCEL**).

5. **Quand c'est fini, va sur les pads indiqués et frappe-les un par un.**
   Si les pads sont dans une autre banque, appuie sur **−** / **+** pour
   changer de banque.
   Tu dois entendre : sur le premier, la batterie seule ; puis la basse
   seule ; puis le reste de la musique ; puis la voix seule. Chaque stem joue
   comme le pad d'origine : même début, même fin, même boucle, même accord.

6. **Frappe les quatre pads en même temps.**
   Tu dois entendre : ta boucle d'origine, reconstituée.

### Couper et isoler une partie

7. **Appuie sur MUTE, puis frappe le pad VOCALS.**
   Tu dois voir : le pad s'allume en rouge. Sur une page de kit, en mode
   mute, les pads coupent des pads du kit au lieu de les jouer. Rien n'est
   effacé.

8. **Appuie sur SHIFT + le pad BASS.**
   Tu dois voir : le pad s'allume en blanc. C'est le solo : tu n'entends plus
   que la basse quand tu joues ou que le clip tourne. Appuie sur
   **SHIFT** + **MUTE** pour tout réactiver, puis appuie sur **MUTE** pour
   sortir du mode mute.

> Les fichiers des stems sont rangés sur la carte dans
> `PerfectOS/Samples/Stems`. Un seul **SHIFT** + **−** (annuler) retire les
> quatre pads d'un coup.

### Figer un pad avec Flatten

9. **Frappe un pad de ta piste de kit** (par exemple le pad **DRUMS**), puis
   **appuie sur SHIFT + KNOB FX**. Appuie sur **B3** (**FX**) jusqu'à ce que
   l'en-tête nomme le pad (par exemple **PAD B01**).
   Tu dois voir : la chaîne d'effets propre du pad, avec quatre emplacements.
   **B3** passe d'une chaîne à l'autre : celle de la piste, d'un bus, du
   master et, sur un kit, celle du dernier pad frappé.

   ![La chaîne d'effets d'un pad](../../images/screens/padfx.png)

10. **Va sur le + avec la touche +, appuie sur l'encodeur, choisis une
    famille puis un effet** (par exemple **Dirt**, puis **Drive**).
    Tu dois entendre : en frappant le pad, son son transformé. Règle l'effet
    avec **K1**–**K3** jusqu'à ce qu'il te plaise.

    ![Le choix d'effet](../../images/screens/fxpick.png)

11. **Appuie sur SHIFT + B1** (**FLATTEN**).
    Tu dois voir : la chaîne du pad se vider. Perfect'OS a joué le pad une
    fois, à vélocité maximale, et a enregistré le son comme nouveau sample
    dans `Samples/Flattened`. Ce nouveau sample remplace l'ancien sur le même
    pad.
    Tu dois entendre : en frappant le pad, exactement le même son
    qu'avant, mais l'effet est maintenant « gravé » dedans. Le volume, le
    panoramique et les envois du pad, eux, n'ont pas changé.

12. **Si le résultat ne te plaît pas, appuie sur SHIFT + −.**
    Tu dois voir : le pad retrouve son ancien sample et ses effets.

### Rééchantillonner tout un clip

13. **Appuie sur SHIFT + Pad 11, puis sur un pad vide.**
    Le resample enregistre le clip sélectionné, avec toutes les pistes qui
    jouent, sur le pad sur lequel tu appuies.
    Tu dois entendre : en frappant ce pad, tout ton clip joué d'un seul
    coup, comme un seul sample. Tu peux maintenant le découper avec **CHOP**,
    comme au module 5.

## Ça ne marche pas ?

- **Stems refuse de démarrer.** Stems demande un sample d'**au moins une
  seconde** et **quatre pads vides** sur la piste. Vide des pads (voir
  [Effacer et copier](../guide/basics.md)) ou choisis une boucle plus longue.
  Stems ne fonctionne pas non plus sur un instrument échantillonné
  (keygroup).
- **Un message parle de mémoire.** **BEST** demande plus de mémoire. Quand un
  long sample ne tient pas, le message affiche **MEMORY FULL**, ou **BEST
  OFF FITS** s'il tiendrait avec **BEST** éteint : appuie alors sur **B2**
  pour l'éteindre, puis relance.
- **Tu ne trouves pas les stems.** Ils vont sur les quatre pads vides **qui
  suivent** le pad de la boucle, parfois dans la banque suivante. Regarde
  les numéros dans la fenêtre **STEMS** et change de banque avec **−** /
  **+**.
- **SHIFT + B1 ne fait pas Flatten.** Vérifie que l'en-tête de la page FX
  nomme bien un **PAD** : **FLATTEN** n'existe que sur la chaîne propre d'un
  pad de kit. Appuie sur **B3** pour y arriver.

## Récapitulatif

- Les stems sont les parties séparées d'un morceau : **DRUMS**, **BASS**,
  **MUSIC** et **VOCALS**.
- Sur **TRIM**, **SHIFT** + **B3** ouvre **STEMS** ; **B3** (**SEPARATE**)
  lance le travail, **B2** (**BEST**) choisit entre qualité et vitesse.
- Les quatre parties arrivent sur les quatre pads vides suivants, et sur la
  carte dans `PerfectOS/Samples/Stems`.
- **FLATTEN** (**SHIFT** + **B1** sur la chaîne d'un pad) fige un pad avec ses
  effets ; **SHIFT** + **Pad 11** rééchantillonne tout un clip.

## Petit défi

Sépare une boucle en stems, puis fais un nouveau rythme rien qu'avec le pad
**DRUMS** : ouvre-le dans **CHOP**, découpe-le en tranches et enregistre un
clip avec. Ajoute par-dessus le pad **VOCALS** joué de temps en temps.
Astuce : sur la page **CHOP**, le type **Auto** a un bouton **B2**
(**CLEAN**) qui cherche les coupes sur la batterie seule, en séparant le
sample de la même façon.

## Pour aller plus loin

- [Kits et sampling](../guide/kits-and-sampling.md), parties « Stems »,
  « Audio Recall et Resample » et « Chop ».
- [Mixer et effets](../guide/mixer-and-effects.md), partie « Aplatir un pad
  (Flatten) ».
- [Pistes](../guide/tracks.md), partie « Geler une piste », pour figer une
  piste entière.
- La leçon sur l'appareil « Stems » reprend la séparation en stems pas à
  pas, avec la boucle **Lesson Stems Loop** : Menu (maintiens l'encodeur) →
  page **GO** (**B3**) → pad 16 **LEARN** → « Stems ».

[← Précédent](05-sampler.md) · [Sommaire](README.md) · [Suivant →](07-mixer.md)
