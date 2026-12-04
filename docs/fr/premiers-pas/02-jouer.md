# 2. Jouer tes premiers sons

*Durée : environ 12 minutes · Niveau : débutant*

## Ce que tu vas apprendre

- Ce qu'est un kit, et comment les pads réagissent à la force de ta frappe.
- Passer d'une banque de pads à l'autre avec **PAD BANK**.
- Choisir un kit parmi les sons d'usine du MPC.
- Jouer un même son sur les 16 pads avec **16 LEVELS**.
- Changer la hauteur et le volume d'un pad sur Stage.

## Avant de commencer

- Tu as fait le [module 1](01-la-machine.md) : un projet d'essai est ouvert,
  avec un kit d'usine sur la piste 1.
- Perfect'OS est en mode **Full** (**SHIFT** + pad 8, **K1** **FEATURES**).
- Ton casque ou tes enceintes sont branchés, **MAIN VOLUME** au quart.

## Comprendre

Un [kit](../glossaire.md), c'est une batterie rangée dans une boîte : un jeu
de sons, un par pad. Frappe un pad, il joue son son. Le pad 1, en bas à
gauche, est souvent la grosse caisse, le « boum » grave ; le pad 2, la
caisse claire, le « tchak ».

Les pads ne sont pas de simples boutons : ils sentent ta force, comme les
touches d'un piano. Cette force s'appelle la
[vélocité](../glossaire.md), de 1 (une caresse) à 127 (un coup franc). Elle
règle le volume du coup, et parfois le son lui-même. C'est ce qui rend ton
jeu vivant.

Seize pads, c'est peu pour une batterie complète. Alors un kit a 128 pads,
rangés en 8 [banques](../glossaire.md) de 16, nommées A à H. Pense à un
classeur : les pads sont la page ouverte, **PAD BANK** tourne la page.

Enfin, **16 LEVELS** prend le dernier pad frappé et l'étale sur les 16 pads :
chaque pad joue le même son, avec une valeur différente. En type
**Velocity**, le pad 1 joue doucement et le pad 16 très fort. C'est un
escalier de volume sous tes doigts.

## À toi de jouer

1. **Frappe le pad 1, en bas à gauche, puis les autres pads un par un.**
   Tu dois entendre : un son différent sur chaque pad. Monte **MAIN
   VOLUME** si c'est trop faible.

2. **Frappe le pad 1 très doucement, puis franchement.**
   Tu dois entendre : le coup doux est plus faible que le coup fort. Les
   pads s'allument aussi plus fort quand tu frappes plus fort.

3. **Maintiens SAMPLE.**
   Tu dois voir : la page **Pads**, avec les 16 pads de la banque, chacun
   avec son nom et sa forme d'onde. L'en-tête affiche **BANK A**. Lâche
   **SAMPLE** pour revenir.

   ![Pads : SAMPLE maintenu](../../images/screens/pads.png)

4. **Appuie brièvement sur PAD BANK.**
   Tu dois voir : la banque suivante, B. Sur le panneau, les lettres A à H
   à côté de **MAIN VOLUME** montrent la banque choisie. Frappe les pads :
   ce sont d'autres sons, ou rien si la banque est vide.

5. **Reviens à la banque A : maintiens SHIFT et appuie sur PAD BANK.**
   Tu dois voir : la banque A de nouveau. Sur les pages du kit, **−** et
   **+** changent aussi la banque.
   Attention : il faut un appui **bref**. Maintenir **PAD BANK** sert à
   choisir une piste, et ne change jamais la banque.

6. **Choisis un autre kit d'usine : appuie sur SAMPLE SELECT.**
   Tu dois voir : le navigateur de samples. L'en-tête montre le pad qui
   recevra un fichier.

   ![Le navigateur de samples](../../images/screens/samples.png)

7. **Appuie sur B2** jusqu'à voir les sons d'usine du MPC (**INTERNAL**),
   puis **appuie sur B3 (PREVIEW)**.
   Tu dois voir : la liste des sons internes. Avec **PREVIEW** allumé, chaque
   fichier joue quand tu arrives dessus.

8. **Tourne l'encodeur pour parcourir la liste ; appuie dessus pour ouvrir
   un dossier, et sur B1 pour en sortir.** Cherche un kit MPC : une ligne
   avec une icône de pads.
   Tu dois voir : les kits viennent en premier dans un dossier, avant les
   autres dossiers et les samples.

9. **Appuie sur l'encodeur sur un kit.**
   Tu dois voir : la fenêtre **LOAD KIT**. Tourne l'encodeur jusqu'à
   **WHOLE KIT** et appuie dessus : tout le kit remplace tes pads, avec
   ses couleurs. **B1** (**BACK**) ferme la fenêtre sans rien charger.
   Le tempo du projet prend aussi celui du kit, s'il en a un (voir
   [Le tempo d'un kit](../guide/kits-and-sampling.md#le-tempo-dun-kit)).

   ![LOAD KIT](../../images/screens/samplesloadkit.png)

10. **Ferme le navigateur : appuie de nouveau sur SAMPLE SELECT**, et joue
    ton nouveau kit.
    Tu dois entendre : les nouveaux sons. Tu préférais l'ancien ? **SHIFT**
    + **−** annule le chargement.

11. **Frappe le pad 2, puis appuie brièvement sur 16 LEVELS.**
    Tu dois voir : l'en-tête affiche **LEVELS**. Frappe le pad 1, puis le
    pad 16.
    Tu dois entendre : le même son sur tous les pads, de plus en plus fort
    du pad 1 au pad 16 (en type **Velocity**).

12. **Maintiens 16 LEVELS.**
    Tu dois voir : les cartes **LEVELS** (le type), **LOW** et **HIGH**.
    Tourne **K1** pour essayer le type **Tune** : chaque pad joue alors un
    demi-ton plus haut, comme un petit clavier. Remets **Velocity**, lâche,
    puis **appuie brièvement sur 16 LEVELS** pour revenir au kit normal.

    ![16 LEVELS maintenu](../../images/screens/levels.png)

13. **Ouvre Stage : frappe le pad 1, puis appuie sur SAMPLE.** Si Stage
    était déjà ouvert, **SAMPLE** le ramène sur **TRIM**.
    Tu dois voir : la page **TRIM** du pad 1, avec sa forme d'onde.

    ![Stage sur un kit : TRIM](../../images/screens/trim.png)

14. **Appuie deux fois sur B1** en lisant l'étiquette au-dessus : **LAYERS**,
    puis **TUNE**.
    Tu dois voir : la page **TUNE**. **K1** règle les demi-tons, **K2**
    l'accord fin.

15. **Tourne K1 vers la gauche de quelques crans, et frappe le pad 1.**
    Tu dois entendre : la grosse caisse plus grave. Tourne vers la droite :
    plus aiguë. Pour revenir au réglage d'origine, maintiens **ERASE** et
    tourne **K1** : la valeur revient à son réglage par défaut.

16. **Appuie sur B3 (MIX)** et tourne **K1**, le volume du pad.
    Tu dois entendre : le pad 1 plus fort ou plus doux que les autres.
    **K3** le place à gauche ou à droite (le panoramique).

17. **Raccourci : maintiens SAMPLE et tourne K1 et K2.**
    Tu dois voir : sur la page **Pads**, **PITCH** (la hauteur) et
    **VOLUME** du dernier pad. Tant que tu maintiens **SAMPLE**, frapper un
    pad le sélectionne sans le jouer.

## Ça ne marche pas ?

- **Tous les coups sonnent aussi fort, quelle que soit ma frappe.** **Full
  Level** est peut-être activé : il joue chaque coup à pleine force.
  Appuie sur **SHIFT** + pad 1 pour l'activer ou le couper. La réponse des
  pads se règle aussi dans Settings, page **PADS**.
- **Les pads ne jouent rien du tout.** Tu es peut-être dans une banque vide :
  reviens à la banque A (**SHIFT** + **PAD BANK**). Si l'en-tête affiche
  une pastille comme **LEVELS** ou **PATTERNS**, les pads font autre chose :
  appuie sur **SAMPLE** pour qu'ils jouent de nouveau le kit.
- **Je ne trouve pas TUNE, LAYERS ou COLOUR.** Tu es en mode Basic : en
  Basic, **B1** passe directement de **TRIM** à **TUNE**. Passe en **Full**
  avec **SHIFT** + pad 8, **K1**.
- **Le kit chargé ne me plaît pas.** **SHIFT** + **−** annule le chargement.

## Récapitulatif

- Un kit, c'est un son par pad ; il a 8 banques (A–H) de 16 pads.
- La vélocité (1 à 127) règle la force de chaque coup.
- **PAD BANK** (appui bref) : banque suivante ; **SHIFT** + **PAD BANK** : la
  précédente.
- **SAMPLE SELECT**, **B2** (**INTERNAL**) : les sons d'usine ; un kit MPC
  s'ouvre dans **LOAD KIT**.
- **16 LEVELS** étale un pad sur 16 pads ; **TUNE** et **MIX** sur Stage
  règlent la hauteur et le volume d'un pad.

## Petit défi

Construis un « kit perso » : accorde la caisse claire deux demi-tons plus
haut, baisse un peu le volume du charley, et joue un rythme simple, boum
(pad 1), tchak (pad 2), boum, tchak, en ajoutant le charley entre les coups.
Puis utilise **16 LEVELS** en type **Tune** sur un son de ton choix pour
jouer une petite mélodie.

## Pour aller plus loin

- [Kits et sampling](../guide/kits-and-sampling.md) : Stage sur un kit,
  la page Pads, charger des samples, les banques, 16 Levels.
- [Les bases](../guide/basics.md) : les lumières des pads.
- [Réglages](../guide/settings.md) : la page **PADS** (réponse des pads).
- Leçon sur l'appareil « Jouer » : Menu (maintiens l'encodeur), **GO**
  (**B3**), pad 16 **LEARN**. Elle reprend ce module avec une voix.

[← Précédent](01-la-machine.md) · [Sommaire](README.md) · [Suivant →](03-enregistrer.md)
