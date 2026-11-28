# Perfect'OS courses

Guided lessons that run on the MPC Sample itself, with a voice that explains each
step. Every lesson reads for a beginner and for an expert at once: each step has
three levels.

| Level | Field | Who it is for |
| --- | --- | --- |
| The move | `geste` | The header's few words (as Melodee's lessons: `TAP PAD 1`). Enough for an expert. |
| The why | `voix` | Two or three sentences the voice says. Explains the MPC word the step uses, once, the first time it appears. |
| Going further | `plus` | Optional: fine settings, shortcuts, traps. Shown with SHIFT on the step, never spoken. |

MPC words are defined once, in [fr/glossaire.md](fr/glossaire.md); a step names the
entry it relies on in `termes`, so every lesson explains a word the same way.

## Files

- `fr/premier-beat.json`: from an empty project to a recorded, quantized and saved beat.
- `fr/premiers-samples.json`: load a sample, trim it, chop it, separate it into
  stems, play the parts, and resample.
- `fr/glossaire.md`: the MPC words, each in two sentences.
- `make_voice.py`: makes the voice's WAV files from the `voix` texts with Piper.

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
| `Etat` | `quoi`: a state the engine can read (`slices>=4`, `stems_done`, `sample_loaded`) | the state holds |

`Etat` is new: Melodee's lessons only wait for a control. Chop and Stems need a
step that waits for a result. It is planned for the engine change that loads these
files (next step of the roadmap); until then these files are the content, not yet
read by the device.

## The voice

`python make_voice.py fr/premier-beat.json --model fr_FR-<voice>.onnx` writes one
WAV per step into `build/voice/<lesson>/<step>.wav` (22.05 kHz mono, as Piper
makes them), with Piper (https://github.com/rhasspy/piper or its successor
piper1-gpl). The voice model is not in the repository: pick one, check its
licence (each Piper voice has its own, from the dataset it was trained on),
and pass its path. The WAVs go on the card beside the lessons.
