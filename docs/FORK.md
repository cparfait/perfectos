# Perfect'OS: the fork, its repository and its backups

This document is for whoever maintains the fork: where things live, how to
clone, how to back up, and how to follow Melodee.

## Where things live

Everything is in one repository, https://github.com/cparfait/perfectos:

| Branch | Contents |
| --- | --- |
| `perfectos` | The default branch: the app, the courses, the docs |
| `core` | The `core/` submodule: ellic-core with the fork's commits |
| `base` | The `base/` submodule: sample-base with JUCE 9.0.7 pinned |

`core/` and `base/` carry commits that Melodee's own repositories do not have,
so `.gitmodules` points both at this repository. A clone then finds every
commit in one place. `sdk/sample-plugin-sdk` has no commit of the fork and
stays on its upstream.

- In a maintainer's checkout, `origin` is `keremimo/melodee-sample`, **the
  upstream**: nothing is pushed there. `fork` is this repository. The same
  names hold in `core/` and `base/`.
- The local branch is `perfectos` in all three.
- The tags `v0.4.1` to `v0.4.4` are Perfect'OS's. A maintainer's checkout also
  has Melodee's tags (`v0.6.7` and others): push tags by name, never with
  `--tags`.
- On Windows, `./build.sh` mounts `$PWD` in Docker, and from Git Bash a path
  with a space arrives empty in the container ("no makefile found"). Run the
  `docker run` step by hand with `MSYS_NO_PATHCONV=1` and
  `-v "$(pwd -W):/work"`.
- A file committed with CRLF turns every upstream merge into a conflict over
  the whole file: `git ls-files --eol | grep i/crlf` must stay empty.

To set up the same layout under another account, create an empty `perfectos`
repository there and run `tools/prepare_fork.sh <account>`. It sets the URLs
and the `fork` remotes, and prints the pushes to make. It pushes nothing
itself.

## 1. Push

The submodules go first, so that `perfectos` never points at a commit nobody
can fetch:

```sh
git -C core push fork perfectos:core
git -C base push fork perfectos:base
git push fork perfectos
```

Then check that a fresh clone works. It is the test that counts:

```sh
git clone --recurse-submodules https://github.com/cparfait/perfectos.git /tmp/clone-test
```

## 2. Back up (after each session, and before each release)

`tools/backup.sh` writes a verified *git bundle* per repository (commits and
every ref) in `backups/`, which git ignores:

```sh
tools/backup.sh
# -> backups/perfectos-YYYYMMDD-HHMM.bundle, core-*, base-*, sdk-*
```

To restore one:

```sh
git clone backups/perfectos-20261209-1731.bundle /tmp/restore
git -C /tmp/restore bundle verify backups/perfectos-20261209-1731.bundle
```

A bundle covers a lost disk, and a remote covers a lost bundle. Keep both.

## 3. Follow Melodee

```sh
git fetch origin
git merge origin/main          # never a rebase: the fork's commits stay
# base/ and core/ carry commits of the fork: merge the upstream into their branch
git -C base fetch origin
git -C base merge origin/main
git -C core fetch origin
git -C core merge origin/main
git add base core && git commit -m "build: move the submodules to the upstream commits"
```

A merge can bring Melodee's `.gitmodules` back: `core/` and `base/` must still
point at this repository. If no submodule has to move,
`git submodule update --init` goes back to the recorded commits.

Then run `./build.sh`: `-Werror` catches what no longer fits the upstream.
Update `CHANGELOG.md` (Melodee's) and, when the behaviour changes,
`CHANGELOG-PERFECTOS.md`.

The rules in AGENTS.md hold: never edit a file of `base/` or `core/` in place
from this repository. The change is made and committed in the submodule, then
the pointer moves. Offer upstream any change that is useful to Melodee.

## 4. Publish a version

```sh
# 1. notes: add the version at the top of CHANGELOG-PERFECTOS.md (the file ships in the zip)
# 2. build and sign
./release.sh v0.4.4
# 3. tag: git describe gives it to the SYSTEM page
git tag -a v0.4.4 -m "Perfect'OS 0.4.4"
# 4. back up and push (section 1), then the tag by its name
tools/backup.sh
git push fork v0.4.4
```

A fix between two versions takes a fourth number (`v0.4.2.1`). The MPC's
updater reads three numbers only, so that zip is installed by hand (see
`release/README.txt`), and the next three-number version is offered as usual.

## 5. What not to do

- Push to `origin` (`keremimo/melodee-sample`) or touch Kerem's repositories:
  the fork lives under its own account.
- Edit `base/` or `core/` from this repository: the pointer moves, the files
  do not change here.
- Publish a release without notes: NOTICE (section 7(c)) asks that
  Perfect'OS's changes are presented as its own, and Melodee's as Melodee's.

## 6. Before a release

- [ ] `./build.sh` passes (build, tests, self-test, monkey test, previews).
- [ ] `CHANGELOG-PERFECTOS.md` has the version, dated, with its notes.
- [ ] `git status` is clean and `git describe` gives the tagged version.
- [ ] `tools/backup.sh` wrote its four verified bundles.
- [ ] The zip has its `sha256sum` published beside it.
- [ ] The commits are pushed (`perfectos`, `core` and `base`).
