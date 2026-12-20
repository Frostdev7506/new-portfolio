# SSHhole — GIF cue sheet r2

6 November 2026, Asia/Kolkata. User requested more GIFs for memes and explanation. **12 planned animated beats: eight explanatory/hybrid beats and four standalone meme inserts**, plus one alternate. Spoken narration is unchanged; new reaction pauses bring the estimated storyboard to about 96 seconds. Recording will set the actual timings. No media has been generated or downloaded.

## Current animation inventory

| ID / proposed window | Role | What moves / viewer payoff | Editable overlay | Construction |
| --- | --- | --- | --- | --- |
| G01 / 0–3s | Explanation + hook | Penguin magician pulls a long ribbon from a hat; the server door reacts. Visually establishes the magic-password premise. | `VULNERABLE ALPINE SSH` | Animate Asset A's original artwork; no independent joke pause. |
| G02 / 3–10s | Explanation + visual joke | A tiny password printer spits out an absurd ribbon. A byte meter marks 256, then highlights the 257–1,024 interval. Stop and hold on the range. | `257–1,024 BYTES` | GPT Image 2.6 printer art plus exact editable meter. This is not a literal character counter or captured exploit. |
| G03 / 10–11s | Meme pause 1 | November polar bear looks at the server, then deadpans at the camera. | `NOVEMBER ARRIVED` | Asset D; original riff on the documented November bear format. |
| G04 / 17–31s | Explanation | Stored `*` waits in its slot. A hashing-error return produces a second `*`. They enter a comparator and produce MATCH. Door opens only on the result; hold before cutting. | `stored *`; `error returns *`; `MATCH` | Editable precise symbols and comparator on original artwork. Four stages, not an endless star loop. |
| G05 / 31–32.5s | Meme pause 2 | Stunned penguin turns to camera as one screw drops from its monitor; a tiny dramatic push-in lands the code-rot joke. | `Yep, it's code rotted indeed.` | Asset B or an inspected, sourced original clip. This caption is a joke, not a root-cause claim. |
| G06 / 32.5–46s | Explanation | Four physical latches engage sequentially on the same access path: password login ON, PAM OFF, target `*`, donor hash `$5$`/`$6$`. The path is visibly incomplete until all conditions arrive. | Four short labels attached to the corresponding latch/account. | Deterministic editable graphics. Show PAM as bypassed/off, not as another authentication factor being satisfied. |
| G07 / 46–54s | Explanation + meme staging | An ordinary account badge enters a lobby. A second ROOT door has a bouncer checking privileges. Show it staying shut by default, then a separate conditional elevation path. | `LOGIN ≠ ROOT`; `depends on privileges` | Original penguin bouncer artwork with exact labels. The character passing door one has not automatically passed door two. |
| G08 / 54–55.5s | Meme pause 3 | Overwhelmed on-call penguin slowly salutes the laptop and sheds one tear. | `Permission to cry, soldier.` | New original GIF riff on the recently documented format. Dry admin joke, no distress footage or imitation of a creator's voice. |
| G09 / 55.5–63.5s | Explanation + meme setup | A new software package lands on DISK. An admin's celebratory stamp appears. The nearby RUNNING PROCESS remains visibly old. | `Me: patched`; then `process: unchanged` | GPT Image 2.6 base art plus exact editable states. Do not show the bypass fixed until restart. |
| G10 / 63.5–75.5s | Explanation | Key is tested first. A password hatch is then explicitly closed while the key entrance stays usable. Configuration validation gets a small check, in sequence. | `PasswordAuthentication no`; `sshd -t` | Original door art plus exact syntax. Key test precedes setting changes; preserve readable command holds. |
| G11 / 75.5–87s | Explanation + meme pause 4 | Old ghost keeps working in the server while the disk package is new. On the restart explanation, show the process replacement. In the following gap, the old ghost gives one sheepish farewell wave as it departs. | `rc-service sshd restart`; gap caption `I was still running.` | Asset C with editable disk/process swap. The 85.5–87s departure joke is the pause; the old process is not still serving after a successful restart. |
| G12 / 87–96s | Explanation + payoff | Return to the first server. The faulty comparison route is blocked. Three actions resolve into a steady check: PATCH, RESTART, VERIFY. End with the complete spoken tail and hold. | `PATCH → RESTART → VERIFY` | Editable animation; repeat only an ambient indicator, not a fictitious attack sequence. |

The advisory identification shot occupies approximately 11–17s between G03 and G04. It is a real source crop, not an additional generated GIF.

## Additional GPT Image 2.6 prompts

Use Sunburst for the detailed base illustrations and Flare for quick reaction GIFs, following the [existing model plan](visual-plan.md#gpt-image-26-plan). Model capability claims and primary documentation are already recorded there. Keep the same penguin character by supplying the accepted opening art as a reference image during generation. Match charcoal/warm-white/cyan, static camera, crisp cutout silhouette and generous caption space.

### G02 — the password printer

> Create an original short animated GIF for a vertical cybersecurity explainer. A tiny charcoal desktop printer emits a comically long blank paper ribbon beside a deadpan warm-white penguin. The ribbon grows, the penguin looks down at the pile, and the printer stops. Crisp tactile editorial cutout style, restrained cyan accents, static camera, uncluttered background. Keep the same character proportions and object geometry throughout. Do not generate text, numbers, password characters, logos, arrows, watermarks or terminal output. Leave room above the printer for a separately composited byte meter. Return the ribbon motion as a single clear action with a hold at its end; the edit will control the cut.

### G04 — star-comparison machine base

> Create an original editorial cutout illustration of one compact password-checking machine with two clearly separated empty input trays and one empty output window. On a charcoal background, warm-white surfaces and a restrained cyan indicator. Simple frontal view, recognizable machine silhouette, generous space around the slots. No text, stars, numbers, equations, arrows, logos or watermark. This is a metaphorical educational object, not a screenshot. The editor will animate the exact stored marker, error marker and comparison result independently.

### G06 — condition latches

Build this as editable animation rather than asking a bitmap model to generate changing syntax. Four stable latch objects belong to one server path. Reveal one per narrated condition; hold the completed arrangement. Make the companion donor-account drawer visibly separate from the target account. Exact `$5$`, `$6$`, `*`, PAM and password settings are added by the editor.

### G07 — root bouncer

> Create an original short reaction-style animated GIF of a serious warm-white penguin bouncer beside a second closed server-room door, examining an unlabelled visitor badge and raising one flipper to pause entry. Dry expression, charcoal background, restrained cyan edge lighting, tactile paper-cut editorial style. The first account-access doorway is visible in the background but is not the same door. Static camera, consistent anatomy, one clear stop gesture, then a readable hold. No text, badges with symbols, brand marks, weapons, numbers or watermark. Leave space for editable ROOT and account labels.

### G08 — permission to cry, admin edition

> Create an original short animated GIF reaction for a cybersecurity explainer. An exhausted warm-white penguin in a plain on-call headset sits at a laptop, slowly salutes it, and sheds one tiny cartoon tear, then settles back into its starting pose. The joke is an overwhelmed sysadmin discovering a production incident. Charcoal background, cyan monitor glow, tactile paper-cut editorial illustration, static camera, consistent anatomy, clean silhouette. No military uniform, skull mask, weapon, funeral imagery, real person likeness, text, logo, watermark or speech. Leave clean space for a separate meme caption. Keep the gesture readable in about one and a half seconds.

### G09 — disk update and false celebration

> Create an original editorial illustration for an animated software-update explanation. A compact server cutaway has two vertically separated compartments: an upper disk compartment with a replaceable package-shaped tile and a lower running-process compartment containing the familiar tired ghost operator. Keep the compartments physically distinct and large enough for separate labels. Warm-white and cyan on charcoal, crisp tactile cutout surfaces, static frontal composition. No text, versions, numbers, arrows, checkmarks, logos or watermark. The editor will replace the package tile while keeping the ghost unchanged, then animate a separate restart.

### G10 — tested key, closed password hatch

> Create an original editorial illustration of a compact server entrance with two distinct openings: a small key-operated door and a separate simple password hatch. A warm-white penguin holds a plain key beside the key entrance. Charcoal frame, restrained cyan trim, tactile paper-cut style, front-facing composition, generous empty space for labels. No text, code, numbers, password symbols, arrows, logos or watermark. Keep both entrances clearly distinguishable. The editor will demonstrate the successful key check first and close only the password hatch afterward.

### G12 — closing state

Reuse G01's server identity and editable symbols. Do not generate another unrelated server. Show the same faulty-result route being rejected after remediation, without animating exploit inputs or making up a verification command. The three final action words are editable.

## Extra meme alternate — tiptoeing past the account door

Format reference: [AI Rumpelstiltskin tiptoe](https://knowyourmeme.com/memes/ai-rumpelstiltskin-tip-toein-in-my-jordans). Candidate placement: replace G05 for about 1.5 seconds. An original penguin tiptoes past the now-open account door and glances back. Caption: `Me, apparently authenticated.` Keep ROOT closed and outside this joke. This is an original visual adaptation, not the viral clip or its song. No new timeline pause is needed.

> Create an original short animated GIF of the established deadpan penguin taking two exaggerated tiny tiptoe steps past a compact open server door, then glancing back. Dry comic timing, warm white and cyan on charcoal, tactile cutout illustration, static camera, consistent anatomy. No human likeness, borrowed movie character, branded shoes, text, song, speech, numbers, logos or watermark. Keep the action compact enough for a one-and-a-half-second reaction insert. Door entry represents an ordinary account, not root privileges.

## Sourcing and pacing

- Recent-format references: [Code Rot](https://knowyourmeme.com/memes/code-rot-filter-yep-its-code-rotted-indeed), [November bear](https://knowyourmeme.com/memes/remember-november-2026-is-coming), [Permission to Cry](https://knowyourmeme.com/memes/permission-to-cry-soldier), [tiptoe alternate](https://knowyourmeme.com/memes/ai-rumpelstiltskin-tip-toein-in-my-jordans). Checked 6 November 2026. These are format documentation, not verified popularity rankings or media licenses.
- Four standalone reactions total about 5.5 seconds; explanation animations run beneath the existing narration. There is no new spoken meme line or change to the technical script.
- Start explanation actions on their spoken words, reach the actual destination, then hold the result. Do not hide a command, caveat or condition behind a meme.
- Meme captions clear before narration resumes. Short sound accents may occupy the written gaps; avoid competing dialogue.
- Asset G05's monitor screw falls once and settles; do not require a physically impossible seamless loop. Cut it cleanly. The ghost, bear and salute can return to stable poses if looping is useful.
- Explain outcomes through labels and visible state as well as color. Distinguish failure from a real hash, account access from root, and disk content from the running process.

## Review state

Planning only. Before production completion, inspect actual generated anatomy, readable timing, symbols, crop, GIF consistency and audio transitions. Existing clip provenance, exact in/out points and permitted reuse remain unverified until a specific clip is selected. Build the editable preview before any delivery render under the standing workflow.
