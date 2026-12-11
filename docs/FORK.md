# Perfect'OS : le fork, ses dépôts et ses sauvegardes

Ce document est pour la personne qui maintient le fork. Il dit où en est le
dépôt, comment le mettre à l'abri, comment cloner, et comment suivre Melodee.

## État au 2026-12-11

- `perfectos-src` est un **worktree lié** : le dépôt principal est
  `../melodee-sample/.git`. La branche de travail est `perfectos` ; `main` y
  est en retard sur l'amont et ne sert plus.
- `origin` pointe sur `keremimo/melodee-sample`, **l'amont** : on ne pousse
  rien dessus.
- **Rien du fork n'est sur un dépôt distant** : les commits de `perfectos`
  (dont les fusions de Melodee 0.13.2 et 0.14.2), ceux de `core/perfectos` et
  le commit JUCE 9.0.7 de `base/perfectos` n'existent que sur ce disque.
- `sdk/sample-plugin-sdk` est à `origin/main`, sans commit du fork.
- Les releases `v0.4.1` → `v0.4.2` sont taguées (tags locaux, à pousser avec
  le reste) ; `v0.4.3` porte Melodee 0.14.2.
- Sous Windows, `./build.sh` monte `$PWD` dans Docker : depuis Git Bash ce
  chemin (avec une espace) arrive vide dans le conteneur (« no makefile
  found »). Lancer l'étape `docker run` à la main avec
  `MSYS_NO_PATHCONV=1` et `-v "$(pwd -W):/work"`.
- Un fichier committé en CRLF fait de toute fusion de l'amont un conflit sur
  le fichier entier : `git ls-files --eol | grep i/crlf` doit rester vide.

## 1. Mettre le fork sur un dépôt distant (une fois)

Créer trois dépôts **vides** chez l'hébergeur (GitHub, GitLab…) :

1. `perfectos` — ce dépôt.
2. `ellic-core` — le sous-module `core/`, qui porte la fusion de Melodee
   0.14.2 dans sa branche `perfectos`.
3. `sample-base` — le sous-module `base/`, qui porte JUCE 9.0.7 épinglé
   (branche `perfectos`). Le SDK, lui, reste sur l'amont.

Puis, depuis la racine :

```sh
tools/prepare_fork.sh <compte>            # https://github.com/<compte>
tools/prepare_fork.sh <compte> --mirror-submodules   # aussi le SDK
```

`base/` et `sdk/` pointent déjà sur l'amont par une URL absolue, donc un clone
les trouve. `core/` est le seul encore relatif : tant que le script n'a pas
tourné, un clone tiers échoue dessus, parce que `../ellic-core.git` se résout
chez le fork, qui n'a pas encore ce dépôt. Le script rend les URLs absolues,
ajoute le remote `fork` au dépôt principal et à `core/`, et affiche les
commandes de push. Il ne pousse rien lui-même : relire, puis :

```sh
git add .gitmodules
git commit -m "build(fork): point the submodules at absolute URLs"
git push -u fork perfectos
git push fork --tags
git -C core push -u fork perfectos
```

Vérifier ensuite qu'un clone neuf fonctionne (c'est le test qui compte) :

```sh
git clone --recurse-submodules https://github.com/<compte>/perfectos.git /tmp/clone-test
```

## 2. Sauvegarder (après chaque session, et avant chaque release)

`tools/backup.sh` écrit un *git bundle* vérifié par dépôt (commits + toutes
les refs) dans `backups/`, ignoré par git :

```sh
tools/backup.sh
# → backups/perfectos-YYYYMMDD-HHMM.bundle, core-*, base-*, sdk-*
```

Restaurer un bundle :

```sh
git clone backups/perfectos-20261209-1731.bundle /tmp/restore
git -C /tmp/restore bundle verify backups/perfectos-20261209-1731.bundle
```

Un bundle n'est pas un dépôt distant : il protège d'une perte du poste, pas
d'un push manqué. Les deux, ensemble.

## 3. Suivre Melodee

```sh
git fetch origin
git merge origin/main          # jamais de rebase : les commits du fork restent
# base/ et core/ portent des commits du fork : fusionner l'amont dans leur branche
git -C base fetch origin
git -C base merge origin/main
git -C core fetch origin
git -C core merge origin/main
git add base core && git commit -m "build: move the submodules to the upstream commits"
```

Si aucun sous-module ne doit bouger, `git submodule update --init` suffit à
revenir aux pointeurs enregistrés.

Puis `./build.sh` : `-Werror` attrape les incompatibilités de l'amont. Mettre à
jour `CHANGELOG.md` (Melodee) et, si le comportement change, `CHANGELOG-PERFECTOS.md`.

Les règles d'AGENTS.md restent valables : ne jamais modifier un fichier de
`base/` ou `core/` « sur place » ; le changement se fait dans le dépôt du
sous-module, puis le pointeur avance. Pour `core/`, le dépôt est
`ellic-core` : c'est désormais `fork/perfectos` qui fait foi, et un
changement utile à Melodee se propose aussi à l'amont.

## 4. Publier une version

```sh
# 1. notes : ajouter la version en tête de CHANGELOG-PERFECTOS.md (le fichier part dans le zip)
# 2. build + signature
./release.sh v0.4.3
# 3. tag : git describe le reprend sur la page SYSTEM
git tag -a v0.4.3 -m "Perfect'OS 0.4.3"
# 4. sauvegarde + push
tools/backup.sh
git push fork perfectos && git push fork --tags
```

Un correctif entre deux versions prend un quatrième numéro (`v0.4.2.1`) : le
mise à jour du MPC ne lit que trois nombres, donc le zip s'installe à la main
(voir `release/README.txt`), et le numéro suivant à trois nombres reprend le
cours normal.

## 5. Ce qu'il ne faut pas faire

- Pousser sur `origin` (`keremimo/melodee-sample`) ou toucher au dépôt de
  Kerem : le fork vit chez son propre compte.
- Éditer `base/` ou `core/` depuis ce dépôt : le pointeur se déplace, il ne se
  modifie pas.
- Publier une release sans note de version : le NOTICE (section 7(c)) demande
  que les changements de Perfect'OS soient présentés comme les siens, et ceux
  de Melodee comme ceux de Melodee.

## 6. Checklist avant une release

- [ ] `./build.sh` passe (build, tests, self-test, monkey, previews).
- [ ] `CHANGELOG-PERFECTOS.md` a la version, datée, avec ses notes.
- [ ] `git status` est propre et `git describe` donne la version taguée.
- [ ] `tools/backup.sh` a produit ses quatre bundles vérifiés.
- [ ] Le zip fait l'objet d'un `sha256sum` publié à côté.
- [ ] Les commits sont poussés (`fork/perfectos`, `core fork/perfectos`).
