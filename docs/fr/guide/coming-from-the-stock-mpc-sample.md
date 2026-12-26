# Si tu viens de l'app d'origine du MPC Sample

Précédent : [Vue d'ensemble](overview.md) · [Sommaire](../GUIDE.md) · Suivant : [Les bases](basics.md)

**En bref :** tu connais déjà le MPC Sample avec son app d'origine (« stock ») ?
Ce chapitre te dit ce qui reste pareil, ce qui change, et quels réflexes
prendre. Si tu débutes complètement, survole-le : il te sert surtout de
pense-bête pour les boutons.

Perfect'OS garde les commandes imprimées sur le MPC Sample. Si tu connais
l'app d'origine, la plupart de tes gestes marchent toujours. Ce chapitre
liste ce qui est identique, ce qui est différent, et comment adapter tes
habitudes.

Perfect'OS démarre en mode **Full**, qui montre toutes les pages. Le mode
**Basic** montre les pages de l'app d'origine, plus les pistes, les
plug-ins, le mixer et Song (voir [Basic et Full](settings.md)).

## Ce qui reste pareil

- Les noms imprimés sur les boutons gardent leur sens : **CHOP** découpe
  (un chop, c'est couper un sample en tranches jouables chacune sur un pad),
  **SAMPLE RECORD** enregistre un sample, **SAMPLE SELECT** ouvre le
  navigateur de fichiers, **NOTE REPEAT** répète la note, **16 LEVELS**
  étale un pad sur les 16 pads (à 16 niveaux différents), **MUTE** coupe le
  son, **LOOP** met le pad en cours en boucle.
- Les actions **SHIFT** imprimées marchent comme sur l'app d'origine :
  - **SHIFT** + **SAMPLE** ouvre Input Config ;
  - **SHIFT** + **SEQ** ouvre Step Edit ;
  - **SHIFT** + **ERASE** copie ;
  - **SHIFT** + **PAD FX** ouvre Flex Beat ;
  - **SHIFT** + **CHOP** règle Note On ;
  - **SHIFT** + **LOOP** inverse le pad (lecture à l'envers) ;
  - **SHIFT** + **16 LEVELS** choisit le type ;
  - **SHIFT** + **TAP TEMPO** règle le métronome ;
  - **SHIFT** + **PLAY** reprend la lecture là où elle s'est arrêtée ;
  - **SHIFT** + **−** / **+** annule et rétablit.
- Les actions **SHIFT** + pad imprimées sous les pads marchent comme sur
  l'app d'origine. Un seul changement : **Pad 8** ouvre Settings (les
  réglages), et MIDI Config est l'une de ses pages.
- Un kit (un jeu de sons, un par pad) a 128 pads répartis en 8 banques
  (A–H). Appuie sur **PAD BANK** pour la banque suivante et sur **SHIFT** +
  **PAD BANK** pour la précédente.
- Les pages d'un pad de kit sont celles du mode Sample d'origine : Trim,
  Tune, Amp Env, Play, Mix, Filter et Filt Env. Les potards font le même
  travail. Sur Stage, elles sont rangées par usage : Trim, Tune et Amp Env
  sur **B1** ; Play sur **B2** ; Mix, Filter et Filt Env sur **B3**.
- Les kits MPC gardent la couleur de leurs pads.
- Maintiens **SAMPLE** et appuie sur un pad pour sélectionner ce pad sans le
  jouer.
- **SEQ RECORD** et **PLAY** enregistrent un clip (les notes d'une piste ;
  l'app d'origine dit « séquence »). **ERASE** + pad efface un pad ou ses
  notes, comme sur l'app d'origine. **ERASE** + **SEQ RECORD** efface les
  notes du pad sélectionné tout de suite ; l'app d'origine demande d'abord.
  **SHIFT** + **−** les ramène.
- **SHIFT** + **Pad 12** ouvre Song. **SHIFT** + **Pad 16** ouvre Project.
- Appuie deux fois sur **STOP** pour arrêter toutes les notes : le second
  appui, à l'arrêt, envoie un « all notes off ».
- Maintiens **TAP TEMPO** et tourne l'encodeur pour régler le tempo.
  Maintenu sans tourner, il ouvre la page Tempo.
- Enfonce l'encodeur pour passer à la carte de potard suivante. Perfect'OS
  ajoute une seule chose à l'encodeur : maintiens-le enfoncé pour ouvrir le
  Menu (voir [Le Menu](basics.md)).
- Le projet s'enregistre en arrière-plan. **SHIFT** + **Pad 16**, puis
  **B1** (**SAVE AS**), l'enregistre sous un nouveau nom.
- Knob FX, Pad FX, Flex Beat et le compresseur du master marchent comme sur
  l'app d'origine, avec les effets d'origine, dans l'ordre d'origine.
- Les vumètres s'allument aux mêmes niveaux que sur l'app d'origine.

## Ce qui change

| Sur l'app d'origine | Dans Perfect'OS |
| --- | --- |
| Un projet, c'est un kit. | Un projet a 16 pistes. Chaque piste peut être un kit, un keygroup, un instrument plug-in, une piste MIDI ou une piste audio. Un nouveau projet n'a aucune piste : il s'ouvre sur la piste 1 avec le choix des types de piste. Pour démarrer avec le kit d'usine du MPC sur la piste 1, appuie sur **B3** (**NEW**) sur la page Project, puis sur **B2** (**KIT**). |
| **PAD BANK** maintenu + Pads 1–8 saute aux banques A–H. | **PAD BANK** maintenu + pad sélectionne la piste 1–16. Pour changer de banque, maintiens **PAD BANK** et tourne l'encodeur, ou appuie sur **−** / **+**. |
| **SAMPLE** ouvre le mode Sample. | **SAMPLE** ouvre **Stage**, les pages de son de la piste sélectionnée, depuis n'importe quelle page. Sur un kit, Stage contient les pages du mode Sample. Sur Stage, **SAMPLE** revient à la première page de **B1**. Maintiens **SAMPLE** pour voir les pads de la piste : **Pads** sur un kit, **Keys** sur un instrument. |
| En mode Sequence, les pads choisissent les séquences. | Avec Settings > **SEQ** > **Scenes** sur **On** (c'est désactivé par défaut : clips seulement), pareil avec les scènes, le mot de Perfect'OS pour les séquences : **SEQ** ouvre **Scenes**, et les pads lancent une scène sur toutes les pistes. **B2** et **B3** ouvrent **Roll** et **Motion**. Maintiens **SEQ** sur n'importe quelle page pour voir les clips de la piste sélectionnée ; **SHIFT** + pad lance alors une scène. |
| Une séquence joue tous les pads du kit. | Une scène garde un clip par piste. Chaque piste a ses propres 128 clips, en banques A–H. Pour mettre une piste sur un autre clip dans la scène, appuie de nouveau sur **B1** pour **Clips**, ou maintiens **SEQ** et appuie sur un pad. |
| Le mode Song est une liste de séquences. | **Song** est une ligne de temps avec une ligne (lane) par piste. Tu y poses des clips, tu ajoutes des repères (markers) et des changements de tempo. Le morceau d'un projet d'origine s'ouvre sous forme de clips, avec un repère par étape. |
| Les projets sont sur le disque interne. | Les projets de Perfect'OS sont sur la carte, dans `PerfectOS/Projects`. Dans la liste des projets, **B2** (**INTERNAL**) montre le disque interne. Les projets d'origine s'ouvrent en copie (voir [Les projets MPC Sample](projects-and-files.md)). |
| **SHIFT** + **KNOB FX** (FX Select) choisit les effets de pad. | **SHIFT** + **KNOB FX** ouvre les chaînes d'effets : Track, Bus, Master et, sur un kit, Pad. |
| **SHIFT** + **SEQ RECORD** ramène la dernière boucle dans la séquence. | **SHIFT** + **SEQ RECORD** (Recall) place la dernière phrase que tu as jouée sur chaque piste dans le prochain clip vide de chaque piste. |
| **SAMPLE RECORD** enregistre un sample. | Sur un kit, pareil. Sur une piste keygroup, plug-in ou MIDI, il enregistre ce que tu joues ou chantes sous forme de notes (voir [Enregistrer un instrument ou une voix en notes](instrument-and-midi-tracks.md#enregistrer-un-instrument-ou-une-voix-en-notes)). Sur une piste audio, il ouvre l'**INPUT** de la piste. |
| Pas de looper. | Appuie ensemble sur **LOOP** et **16 LEVELS** pour ouvrir le **Looper** (en mode Full). |
| Pas de mixer. | Appuie ensemble sur **PAD FX** et **KNOB FX** pour ouvrir le [mixer](mixer-and-effects.md) : toutes les pistes, les sous-mix, les bus, l'entrée et le master, avec envois, effets, égaliseur (EQ) et compresseur. |
| On éteint avec **POWER**. | Un appui bref sur **POWER** ouvre l'écran Exit : rester, éteindre, ou revenir à l'app d'origine. |

![Stage sur un kit : AMP ENV, comme en mode Sample](../../images/screens/stagekitampenv.png)

## Change tes habitudes

Voici les gestes que les habitués de l'app d'origine cherchent en premier.

1. **Choisis une piste avant de jouer.** Les pads jouent la piste
   sélectionnée. Maintiens **PAD BANK** et appuie sur un pad pour en
   choisir une. L'en-tête de l'écran affiche la piste sélectionnée, à
   droite.
2. **Crée un kit et utilise-le comme avant.** Dans un nouveau projet, la
   piste 1 affiche les types de piste : enfonce l'encodeur sur **Drum**,
   puis sur une source. **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE
   RECORD** et **16 LEVELS** marchent sur le kit comme sur l'app d'origine.
3. **Tape sur SEQ pour les scènes, maintiens-le pour les clips.** Les
   scènes sont désactivées par défaut : mets d'abord Settings > **SEQ** >
   **Scenes** sur **On** (sinon, **SEQ** ouvre Clips). Un
   appui bref sur **SEQ** ouvre **Scenes** (ou Clips, Roll ou Motion,
   si l'une de ces pages était la dernière ouverte sur la piste). Maintenir
   **SEQ** transforme les pads en clips de la piste sélectionnée, depuis
   n'importe quelle page ; **SHIFT** + pad lance une scène sur toutes les
   pistes. Le changement arrive quand le clip ou la scène en cours se
   termine, comme sur l'app d'origine, ou tout de suite si la lecture est
   arrêtée. Pour changer à la mesure suivante, mets Settings > **SEQ** >
   **Launch** sur **Next bar**.

   ![SEQ maintenu : le panneau](../../images/screens/seqsheet.png)

4. **Utilise SHIFT + appui sur l'encodeur pour revenir en arrière.** Les
   pages de Perfect'OS s'ouvrent les unes depuis les autres. **SHIFT** +
   appui sur l'encodeur revient d'une page. **B1** vaut BACK ou CANCEL sur
   tous les panneaux. Une page ouverte avec une action **SHIFT** + pad se
   ferme quand tu refais cette même action.
5. **Ouvre tes projets d'origine.** Sur la page Project, appuie sur **B2**
   (**OPEN**). Appuie sur **B2** (**INTERNAL**) pour les projets du disque
   interne, ou ouvre le dossier **MPC Sample** pour les projets d'origine
   rangés sur la carte.

---

Précédent : [Vue d'ensemble](overview.md) · [Sommaire](../GUIDE.md) · Suivant : [Les bases](basics.md)
