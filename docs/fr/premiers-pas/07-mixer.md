# 7. Mixer et ajouter des effets

*Durée : environ 25 minutes · Niveau : débutant à intermédiaire*

## Ce que tu vas apprendre

- Ce qu'est le mixage, et comment ouvrir le mixer.
- Régler le volume et le panoramique de chaque piste.
- Partager une réverbération entre plusieurs pistes avec un envoi, et mettre
  un effet sur une seule piste.
- Jouer des effets en direct avec **KNOB FX** et **PAD FX**.
- Écouter ton mix avec une oreille critique.

## Avant de commencer

- Tu as une séquence avec au moins deux pistes qui jouent, comme au
  [module 4](04-construire.md) (par exemple un kit de batterie et une
  basse ou une boucle).
- Ton casque ou tes enceintes sont branchés, **MAIN VOLUME** à un niveau
  confortable.
- Perfect'OS est en mode **Full** (le réglage de départ). En mode **Basic**,
  le mixer n'a ni effets ni EQ : voir « Ça ne marche pas ? ».

## Comprendre

Pense à une chorale. Chaque voix chante juste, mais si les basses chantent
deux fois trop fort, on n'entend plus les sopranos. Le chef de chœur ne
change pas les notes : il demande à l'un de chanter plus doucement, place
les altos à gauche et les ténors à droite, et choisit une salle qui résonne
joliment. Mixer, c'est exactement ça : faire en sorte que chaque piste
trouve sa place, pour que l'ensemble sonne clair.

Le [mixer](../glossaire.md) est la page où tu règles, pour chaque piste, son
**volume** (sa force dans le mix) et son [panoramique](../glossaire.md) (sa
place entre le haut-parleur gauche et le droit). Chaque piste y est une
**strip**, une tranche verticale comme sur une table de mixage.

Les [effets](../glossaire.md) transforment le son. Il y a deux façons de les
utiliser. Un [insert](../glossaire.md) se place directement sur le chemin
d'une piste : tout son son le traverse, comme un filtre sur l'objectif d'un
appareil photo. Un [envoi](../glossaire.md) (send), lui, prélève une part du
son de la piste et l'envoie vers un [bus](../glossaire.md), un canal à part
qui porte un effet partagé. C'est la salle de concert de la chorale : une
seule réverbération pour tout le monde, chaque voix y envoyant plus ou moins
de son. Le volume du bus, c'est-à-dire du son traité qui revient dans le
mix, s'appelle le **retour**.

Tout le mix se rejoint enfin au [master](../glossaire.md), la sortie finale
avant les haut-parleurs. Et pour jouer en direct, **KNOB FX** et **PAD FX**
te donnent des effets de performance sous les doigts.

## À toi de jouer

### Ouvrir le mixer et régler les volumes

1. **Appuie sur PLAY** pour lancer ta séquence, puis **appuie sur PAD FX et
   KNOB FX ensemble**.
   Tu dois voir : le mixer, avec toutes les pistes côte à côte. Chaque strip
   a son numéro, un vumètre (des barres qui bougent avec le son) et son
   fader. La strip de la piste sélectionnée est allumée.

   ![Le mixer](../../images/screens/mixer.png)

2. **Appuie sur le pad 1.**
   Tu dois voir : la strip 1 s'allume. Dans le mixer, les pads
   sélectionnent un canal ; ils ne jouent pas de son. Tu peux aussi tourner
   l'encodeur pour passer d'une piste à l'autre.

3. **Bouge le fader.**
   Tu dois entendre : la piste 1 monter ou baisser dans le mix. Fais de même
   pour chaque piste, jusqu'à ce qu'aucune n'écrase les autres.

4. **Maintiens +.**
   Tu dois voir : la **carte** de la piste au milieu, avec son nom, **M** et
   **S** (mute et solo), son vumètre, son fader, son panoramique et le bloc
   **SENDS**. Maintiens **−** pour revenir aux strips.

   ![La carte d'une piste](../../images/screens/mixercard.png)

5. **Maintiens SHIFT et tourne K1.**
   Tu dois entendre : la piste glisser vers la gauche ou vers la droite. Avec
   **SHIFT**, la rangée du bas affiche le panoramique, la sortie et l'envoi D.
   Place par exemple une piste un peu à gauche et une autre un peu à droite.

### Partager une réverbération

6. **Appuie sur PAD BANK, puis sur le pad 9.**
   Tu dois voir : le **bus A** sélectionné. Après **PAD BANK**, les pads 1–8
   sont les submixes, les pads 9–12 les bus A–D, le pad 15 l'entrée et le
   pad 16 le master.

7. **Appuie sur B1** pour afficher **FX**, va sur le **+** avec **−** / **+**,
   puis **appuie sur l'encodeur**. Choisis la famille **Space**, puis
   **Reverb**.
   Tu dois voir : le mixer revient, avec **Reverb** dans la chaîne du bus A.
   Le fader règle maintenant le retour du bus.

   ![Un bus avec son effet](../../images/screens/mixerfxbus.png)

8. **Appuie sur PAD BANK pour revenir aux pistes, appuie sur le pad d'une
   piste, puis sur B1 jusqu'à ce que SENDS soit allumé. Tourne K1** jusqu'à
   environ 30 %.
   Tu dois voir : l'envoi **A** monter, avec l'effet du bus rappelé sous la
   lettre **A**.
   Tu dois entendre : la piste baigner dans une salle. Monte l'envoi d'une
   autre piste : elles partagent la même réverbération.

### Un effet sur une seule piste

9. **Sur la carte d'une piste, appuie de nouveau sur B1** pour afficher
   **FX**, va sur le **+** avec **−** / **+**, **appuie sur l'encodeur**,
   puis choisis par exemple **Dirt** et **Drive**.
   Tu dois entendre : seulement cette piste devenir plus sale, plus
   saturée. Règle l'effet avec **K1**–**K3**.

   ![FX dans le mixer](../../images/screens/mixerfx.png)

10. **Appuie brièvement sur MUTE** pendant que l'effet est allumé.
    Tu dois voir : l'effet grisé. Il est contourné.
    Tu dois entendre : la piste sans l'effet. Appuie encore sur **MUTE** pour
    le rallumer. Ce va-et-vient est la meilleure façon de juger un effet.

### Le master

11. **Appuie sur PAD BANK, puis sur le pad 16.** Appuie sur **B3**, puis
    **appuie sur l'encodeur**.
    Tu dois voir : le master sélectionné et son compresseur activé. Le
    compresseur rend le niveau plus régulier ; **K1** règle sa quantité,
    **K2** le ratio et **K3** la vitesse.
    Regarde les voyants à droite de l'écran : le rouge veut dire que tu es
    tout près de la saturation. Si ça arrive souvent, baisse les pistes les
    plus fortes.

    ![Le master](../../images/screens/mixermaster.png)

### Les effets de performance

12. **Appuie sur SAMPLE** pour quitter le mixer, puis **appuie sur KNOB FX**.
    Tourne l'encodeur pour choisir un effet et **appuie dessus** pour le
    charger. Appuie sur des pads pour faire passer ces pads (sur un kit) ou
    ces pistes dans l'effet.
    Tu dois entendre : **K1**–**K3** transformer le son en direct, sur
    n'importe quelle page. **B1** (**A**) et **B2** (**B**) gardent deux
    réglages, et le fader passe de l'un à l'autre. Appuie de nouveau sur
    **KNOB FX** pour sortir.

    ![Knob FX](../../images/screens/knobfx.png)

13. **Appuie sur PAD FX, puis maintiens un pad.**
    Tu dois entendre : un effet ponctuel (un « punch ») tant que tu tiens le
    pad. Appuie plus fort pour plus de profondeur. Jusqu'à quatre à la fois.
    **B2** choisit entre le master et la piste sélectionnée. Appuie sur
    **SAMPLE** pour que les pads rejouent tes sons.

    ![Pad FX](../../images/screens/punch.png)

### Écouter avec une oreille critique

14. **Rouvre le mixer, maintiens MUTE et appuie sur le pad d'une piste.**
    Tu dois entendre : la piste disparaître. Relâche et recommence. Puis
    **SHIFT** + pad (toujours avec **MUTE** tenu) pour l'écouter en solo.
    **SHIFT** + **MUTE** réactive tout.
    Pose-toi trois questions : est-ce que j'entends chaque piste ? Est-ce
    qu'une piste prend toute la place ? Est-ce que les voyants touchent le
    rouge ? Écoute aussi à faible volume : un mix équilibré reste clair même
    tout bas.

## Ça ne marche pas ?

- **Pas d'EQ, pas de COMP, pas de FX dans le mixer.** Tu es en mode
  **Basic**, qui ne garde que l'envoi A, le panoramique et le niveau. Appuie
  sur **SHIFT** + **Pad 8** (Settings) et tourne **K1** (**FEATURES**) pour
  passer en **Full**. Rien n'est effacé.
- **Les pads ne jouent plus de son.** Dans le mixer, les pads choisissent des
  canaux. Après **PAD FX**, ils jouent des punches. Appuie sur **SAMPLE**
  pour que les pads rejouent la piste.
- **On n'entend pas la réverbération.** Vérifie l'envoi **A** de la piste
  (**SENDS**, **K1**), puis le retour du bus : sélectionne le bus A (**PAD
  BANK**, pad 9) et monte son fader.
- **La grosse caisse baigne dans la réverbération.** L'envoi d'une piste de
  kit envoie tout le kit. Remets l'envoi A du kit à 0 % et règle plutôt
  l'envoi de chaque pad : **SAMPLE**, **B3** jusqu'à **SENDS**, frappe un
  pad, **K1**.

## Récapitulatif

- **PAD FX** + **KNOB FX** ouvre le mixer ; les pads y choisissent un canal,
  le fader règle son niveau.
- Maintiens **+** pour la carte : **SENDS** (**B1**), puis **FX** (**B1** à
  nouveau), **EQ** (**B2**) et **COMP** (**B3**). **SHIFT** + **K1** règle le
  panoramique.
- Un effet sur un bus se partage par les envois ; un effet dans la chaîne
  d'une piste ne touche que celle-ci.
- **KNOB FX** et **PAD FX** sont des effets à jouer en direct.

## Petit défi

Fais un mix « avant / après ». Mets d'abord tous les faders au même niveau
et écoute une boucle entière. Puis, en cinq minutes, règle volumes,
panoramiques et un seul envoi de réverbération. Compare en coupant et en
rallumant les pistes une à une. Bonus : pendant que la séquence tourne,
appuie sur **PAD FX** et joue un punch sur la dernière mesure, comme une
transition. Avec **B3** (**KEEP**), garde-le dans le pattern.

## Pour aller plus loin

- [Mixer et effets](../guide/mixer-and-effects.md) : l'EQ, le compresseur,
  les submixes, les envois de pad, les 41 effets et Flex Beat.
- [Les bases](../guide/basics.md), partie « Mute et solo ».
- La leçon sur l'appareil « Mixer » : Menu (maintiens l'encodeur) →
  page **GO** (**B3**) → pad 16 **LEARN** → « Mixer ».

[← Précédent](06-stems.md) · [Sommaire](README.md) · [Suivant →](08-morceau.md)
