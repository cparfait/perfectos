# Perfect'OS courses

Guided lessons that run on the MPC Sample itself, with a voice that explains each
step. Every lesson reads for a beginner and for an expert at once: each step has
three levels.

| Level | Field | Who it is for |
| --- | --- | --- |
| The move | `geste` | The header's few words (as Melodee's lessons: `TAP PAD 1`). Enough for an expert. |
| The why | `voix` | Two or three sentences the voice says. Explains the MPC word the step uses, once, the first time it appears. |
| Going further | `plus` | Optional: fine settings, shortcuts, traps. Shown with SHIFT on the step, never spoken. |

MPC words are defined once, in [docs/fr/glossaire.md](../docs/fr/glossaire.md), shared with the guide; a step names the
entry it relies on in `termes`, so every lesson explains a word the same way.

## Files

- `fr/00-bienvenue.json` to `fr/08-morceau.json`: the « Premiers pas » course (docs/fr/premiers-pas) as nine voiced lessons on the device, the first opened by itself at the first start.
- `en`, `de`, `it`, `es`, `pl`, `zh`, `ja`, `ko`, `nl`, `ru`, `uk`, `pt`: the same courses, step for step, in the other languages.
- `make_voice.py`: makes the voice's WAV files from the `voix` texts.

## A step

```json
{"geste": "TAP PAD 1", "controle": {"type": "Pad", "id": 0},
 "voix": "Frappe le pad 1. ...", "plus": "...", "termes": ["pad"]}
```

`controle.type` and its fields follow the lesson engine (`src/melodee/shell/lesson.h`):

| type | fields | done when |
| --- | --- | --- |
| `Wait` | | the lesson's kit has loaded |
| `Count` | | Seq Record's count-in has run out |
| `Button` | `id`: a `SurfaceButton` name (`Play`, `SeqRecord`, `Chop`...), `avec`: a button held with it, `page`: a `PageId` it opens | pressed (and the page open) |
| `Pad` | `id`: 0-15, `avec` | hit |
| `Knob` | `id`: 0-2 for K1-K3, `avec` | turned a little |
| `Wheel` | | the encoder turned |
| `Push` | | the encoder pushed |
| `Etat` | `quoi`: `libre` (play freely, ends on Push), `slices>=4` (Chop has 4 slices or more), `stems_done` (Stems has put its four pads) | every control acts; the step ends as said |
| `Etat` | `quoi`: `explication` (a spoken explanation) | nothing acts but the encoder: pushed, it goes on |

In a lesson the encoder turned left plays the step's voice again, wherever the step does not need the encoder
(a `libre` step browses with it both ways; a `Wheel` step needs it turned right). In `voix`, write the name the
way it is said: « Perfect O.S. », not « Perfect'OS », which the voice reads « perfecto »; « Akaille » for Akai;
« sampleur » for the machine (« sampler » is the verb).

`Etat` is new: Melodee's lessons only wait for a control. Chop and Stems need a
step that waits for a result (`LessonKind::State`, shell/lesson.h).

## On the device

`python3 tools/lesson_courses.py` turns these files into
`src/melodee/shell/lesson_courses.h`: each course is one lesson on LEARN, after
Melodee's four, its lessons' steps one after the other on one project (a sample
loaded early is still there to chop and separate). Run it after changing a course.

## The voice

`python make_voice.py fr/premier-beat.json --model fr_FR-<voice>.onnx` writes one
WAV per step into `build/voice/<course>/NN.wav`, NN the step counted over the whole
course from 01 (22.05 kHz mono, as Piper makes them), with Piper
(https://github.com/rhasspy/piper or its successor piper1-gpl). The voice model is
not in the repository: pick one, check its licence (each Piper voice has its own,
from the dataset it was trained on), and pass its path. `./release.sh` ships what is
in `build/voice/` as `autorun/perfectos/lessons/<course>/NN.wav`; a step without its
file is silent. On a host, `$PERFECTOS_LESSONS` names the folder instead.

Chinese and Japanese are spoken by Kokoro and Korean by Supertonic (`--engine`, `--voice`; `VOICE.txt` says which):
Piper's voices for them may not be shipped (non-commercial or unknown licences).
`prononciation/<language>.json` spells the names printed on the MPC for a voice that would misread them.
