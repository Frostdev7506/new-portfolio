# Motion revision 9

21 October 2026. Motion graphics follow canonical script revision 9 and the 121.3500417-second regenerated narration. No MP4 was rendered or exported during this revision.

## Scene contract

The production sequence uses 11 scenes: `definition`, `intro`, `production`, `limits`, `evaluation`, `bridge`, `slack`, `dropbox`, `decision`, `cost`, and `cta`.

- `definition`: `search`, `read`, `choose`
- `production`: `request`, `validate`, `inputs`, `permissions`, `execute`, `result`, `answer`, `next`
- `limits`: `calls`, `tokens`, `time`
- `evaluation`: `quality`, `reliability`, `operations`, `missing`
- `slack`: `ask`, `sources`, `answer`, `citation`, `classification`
- `dropbox`: `ask`, `gate`, `date`, `meeting`, `notes`, `recap`, `validation`, `classification`
- `decision`: `agentic`

The Dropbox notes view holds directly into the plan recap because the generated `result` and `recap` timings were identical. The redundant `result` stage and cue were removed rather than labeling the same recap frame twice.

## Visual behavior

- The old headphone, return-window, warranty, `AUDIO-90`, and refund visuals were removed from the scene source and fallback mappings.
- Definition shows the model-controlled `Search → Read → Choose next` loop. Standard RAG uses one code-defined `Question → Search → Answer` path.
- Production keeps one active panel: the model request, application validation of tool/input/permissions, execution, returned evidence, then answer or another lookup.
- Limits shows only calls, tokens, and time. Evaluation reveals at most two measures per beat and ends with abstain/escalate for missing evidence.
- Slack keeps the exact spoken question visible, shows two permitted illustrative messages sequentially, returns a cited answer, and opens Devon source `[2]` during the standard-RAG classification line.
- Dropbox checks the model-authored plan before execution, then resolves the date, finds the meeting, follows its attachment, and closes with a validated-execution summary. It does not depict fresh replanning after each operation.
- Main objects remain above the caption lane beginning at `y=1490`. The fictional-data disclosure uses 31px text and compact queries use 30px text for phone legibility.
- The existing charcoal, paper, cyan, Archivo, and Inter design system remains intact. Day 10 and the RocketSword ending remain intact.

## Verification before final frame review

- `npm run lint`: pass
- `npm run build`: pass
- `git diff --check` on the two scene sources: pass
- Final still capture: 142 images, no capture errors, source-hash consistency checks passed
- Contact sheets inspected: `review/contact-all-00.jpg` through `review/contact-all-05.jpg`

The final contact-sheet scan confirmed the opening banner clears the definition heading, the production introduction has a stable controlled-loop panel, all company questions and sample-data disclosures remain readable, the Dropbox gate precedes execution, the notes handoff remains visible through recap, the validation summary reads as completed execution, and primary objects stay clear of the caption lane. No remaining layout blocker was observed in the sampled start/middle/arrival/hold frames.

This review did not include a continuous motion playback, subjective audio listening, or an encoded export. Stills establish sampled layout and cue states, not full audiovisual quality. The standing rule remains: preview first; render/export only after the user's explicit instruction.
