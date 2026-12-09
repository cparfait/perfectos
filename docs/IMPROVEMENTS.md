# Améliorations : fait, à faire, et pourquoi

Revue du 2026-12-09 (analyse statique, git, docs ; le build arm64 n'a pas été
relancé). Les points sont classés par risque. « Fait » veut dire dans cet arbre,
pas encore poussé.

## Fait dans cette passe

- **Melodee 0.13.2 fusionné** dans `perfectos` (branche `melodee-0.13.2`) :
  78 commits amont, `base` et `sdk` avancés, `core` fusionné sur sa branche.
  Les docs EN viennent de l'amont ; le guide FR est à jour (SYSTEM, USB host,
  signature par pattern, saisie pas à pas par pad, copies des samples, slice
  fade, accordeur keygroup, CV/sync out).
- **Outils à jour** : JUCE 9.0.7 (était 9.0.5), CLAP 1.2.11 (était 1.2.9),
  image de build reconstruite sur les paquets Debian 12 courants.
- **Sauvegarde** : `tools/backup.sh` + bundles vérifiés dans `backups/`
  (dépôt principal, `core`, `base`, `sdk`).
- **Remotes et sous-modules** : `tools/prepare_fork.sh <compte>` explique et
  prépare le push ; `docs/FORK.md` documente la manœuvre.
- **Tags** : `v0.4.1` → `v0.4.1.12` posés sur les commits réellement livrés
  (lus dans `VERSION` de chaque zip). `git describe` donne enfin la version du
 fork, donc la page SYSTEM.
- **Changelog du fork** : `CHANGELOG-PERFECTOS.md`, livré dans le zip à côté
  de `CHANGELOG.md` (Melodee) — exigence du NOTICE, section 7(c).
- **README** : réécrit pour Perfect'OS (installation, mises à jour, écarts avec
  Melodee, crédits) au lieu du README de Melodee.
- **README de release** : les deux affirmations fausses sont corrigées
  (« early version (0.1.0) », « Screen Mirror is not available ») et
  « quatre leçons » (il y en a neuf) ; le premier démarrage passe bien par
  Basic (shell/lights.cpp), la formulation est désormais exacte.
- **Chaînes visibles** : plus de « Melodee release » dans les messages du serveur
  web ; noms de fichiers temporaires et commentaires `melodee.local` corrigés.
- **CI** : `.github/workflows/ci.yml` (docs, tests hôtes, build complet manuel
  ou hebdomadaire).
- **Tests de la doc** : `tests/test_docs.py` (liens, en-tête des cours
  régénérable, parité des cours entre langues, README de release non périmé).

## P0 — à finir à la main

1. **Pousser les commits du fork** (71 avant cette passe) **et les 3 de
   `core`.** Tant que `tools/prepare_fork.sh` n'a pas tourné et que le push
   n'est pas fait, le fork n'existe que sur un disque. Voir `docs/FORK.md`,
   sections 1 et 2.
2. **Vérifier un clone neuf** avec `--recurse-submodules`. C'est le seul test
   qui prouve que les URLs absolues et le commit de `core` sont atteignables.
3. **Décider du sort des 3 commits de `core`.** Les garder sur
   `fork/perfectos` (et proposer à l'amont ce qui lui appartient), plutôt que
   de les laisser dans un sous-module non poussé.

## P1 — qualité d'ingénierie

1. **Suite de tests monolithique** : `tests/melodee.cpp` fait 947 Ko et 14 289
   lignes, un `main()` séquentiel sans filtre ; la liste des sources testées est
   codée en dur dans `tests/test_melodee.py`. Le découper par domaine, ajouter
   `--list` / `--filter`, et découvrir les sources automatiquement.
2. **Pas d'ASan/UBSan, pas de fuzzing** alors que l'app parse des fichiers non
   fiables (`.xpj`, `.xpm`, `.xty`, `.xpn`, SFZ, SF2, EXS, DecentSampler,
   WAV/MP3/FLAC/OGG/AIFF, projet `.mldp`). Un job `-fsanitize=address,undefined`
   sur le binaire de test + trois fuzzers (projet, programme MPC, SF2)
   couvriraient le risque le plus concret.
3. **Fonctionnalités récentes non testées** : `SongKit`, Beat-Train et
   `stems-engine.js` n'apparaissent dans aucun test.
4. **Pages non testées** : 60 fichiers, ~13 900 lignes. `--melodee-preview`
   dessine déjà ~265 écrans : comparer les PNG à une référence est de la
   détection de régression visuelle presque gratuite.
5. **Reproductibilité** : l'image `debian:bookworm-slim` n'est pas épinglée par
   digest, les paquets apt ne le sont pas davantage. Épingler l'image, verrouiller
   les versions, embarquer un SBOM dans la release.
6. **Fichiers « god »** : `src/melodee/tools.cpp` (4 331 lignes),
   `src/melodee/shell/context.h` (1 005 lignes, ~403 méthodes, inclus par 61
   fichiers), `context.cpp` (2 717). Découper par domaine, en commençant par
   `tools.cpp` (outils CLI, faible risque).
7. **Constantes** : 142 occurrences de `44100` en dur. Le modèle interne est
   canoniquement en 44,1 kHz, donc ce n'est pas un bug — mais une constante
   nommée éviterait la dérive si une voie 48 kHz arrive.
8. **CI complète** : le job `build` (Docker + QEMU arm64) est manuel/hebdomadaire ;
   le rendre quotidien quand le temps de build sera connu, et mettre en cache
   `build/deps` (JUCE).

## P2 — produit, docs, web

1. **Docs volumineuses et dupliquées** : `MELODEE.md` 230 Ko,
   `MELODEE_PARITY.md` 102 Ko, `ROADMAP.md` 57 Ko dans l'arbre livré. Les guides
   EN/FR dérivent (`audio-tracks.md`, `looper.md` : l'anglais est plus récent de
   5 jours). Un contrôle de structure (chapitres présents des deux côtés) est
   ajouté ; la traduction, elle, reste à faire.
2. **i18n incomplète** : 5 langues proposées, aide des pages en EN/FR, UI en
   anglais. Soit restreindre la liste, soit compléter l'aide.
3. **Sécurité du serveur web** : bonnes défenses déjà en place (contrôle du
   `Host`, en-tête `x-melodee`, `Content-Length`, `nosniff`, `no-store`).
   Ajouter `Content-Security-Policy` et `Referrer-Policy` dans
   `core/src/melodee/web/web_server.cpp` (sous-module : changement à faire
   côté ellic-core).
4. **Web** : 23 `innerHTML` dans le JS, pas de lint ni de test de bout en bout.
   ESLint ferait ressortir les cas à risque.
5. **Poids des releases** : ~201 Mo, dont 79 Mo de modèle de séparation et
   ~89 Mo de voix de cours. Des packs optionnels téléchargés à la demande
   diviseraient le zip par ~3.
6. **Nettoyage** : `.claude/launch.json` pointe vers un script de scratchpad
   temporaire ; le worktree `melodee-sample` (`main`, 157 commits de retard)
   n'est plus utile et prête à confusion.

## Ce qu'il faut revalider avec un vrai build

Les changements C++ de cette passe sont limités à des chaînes et des
commentaires, mais `-Werror` ne les a pas vus passer : lancer `./build.sh` sur
une machine Linux/Docker avant de taguer.
