# Reusable video workflow

Updated **20 December 2026**. This is the source of production defaults for new videos.

Apply the user's current request and approved episode decisions first. For a specific edit, read the current brief and change the affected stage; reuse completed work. A new script needs a brief and source checks, not a repeat of every historical research or review exercise. Record only applicable checks in the [brief template](templates/video-brief.md).

## Short-form defaults

- **Format:** follow the [fixed visual standard](#fixed-visual-standard) (`1080×1920` @ `30fps` unless requested otherwise). Fit duration to the explanation and the natural recording.
- **Captions:** full English narration on a transparent background using the [fixed caption tokens](#fixed-visual-standard) (`Outfit` `56px` / `700`, `#F5F5F0`, active word `#48D7E8`, max 2 lines). Remove punctuation only from display; preserve canonical spelling, wording and the punctuated script. The separate ending card can caption its own spoken line.
- **Music:** reuse Sleepy Cat below the voice, with fades and speech-following ducking. Rebuild the envelope when narration timing or level changes. Use the verified source and provenance below rather than a new download when available.
- **Voice:** use the [approved shared profile and `0.918×` tempo](#approved-voice-for-future-videos) for new narration. Generate coherent passages at natural speed, apply `0.918×` pitch-preserving tempo once, then align the edit to the resulting audio. Keep existing recordings unchanged unless their edit is requested.
- **Visuals:** sparse causal graphics, one dominant action per spoken beat, readable examples and recognizable objects. Use reaction footage where it contributes a joke or consequence after the explanation has landed. Keep full captions separate from graphic labels.

Music dependency: [`output/shared/music/sleepy-cat-source.mp3`](../output/shared/music/sleepy-cat-source.mp3) (SHA-256 `fc15a57f37b711f746e523bc89ee7311e2081cd4b25a6a89db0da33c3c42f64c`), with [license](../output/shared/music/sleepy-cat-license.txt) and [provenance](../output/shared/music/sleepy-cat-provenance.json). Recovery: [original asset](https://assets.mixkit.co/music/135/135.mp3), [license](https://mixkit.co/license/modal/musicFree/). Retain `output/shared/music/` during cleanup.

Reusable meme GIFs: check the [2022–2026 shared library](../output/shared/memes/README.md) and its contact sheets before downloading more reactions. Favor recognizable memes that fit the beat; the user requested the last five years rather than only new 2026 formats. Year folders follow the meme's documented format or major viral wave; the manifest and source notes distinguish that from older footage and later reposts. Each asset records its source URL, platform upload date, dimensions, duration and hash. These are user-retained assets for future videos: preserve them during episode cleanup. Public GIF availability does not establish reuse rights.

### Memes and B-roll

**Standing user instruction, 10 November 2026:** every video script and finished video includes at least one relevant meme or reaction clip and at least one B-roll shot by default, unless the user explicitly overrides this. Write both into the script's visual directions or storyboard with their purpose and placement; select and include the actual media in the edit. Preserve approved narration, speech clarity and caption visibility. Completion: the script identifies both beats and the preview contains both clips, with their asset paths and timings recorded in the episode.

### Actual comment screenshots

**Standing user instruction, 10 November 2026:** when a script refers to a Reddit comment or a comment on any other platform, show an actual screenshot of the original comment during that narration. Highlight the relevant words; crops, zooms and pans may improve phone readability while preserving the original wording and enough context to understand it. Do not replace the comment with motion graphics, retyped quote cards or recreated platform UI. Record the source URL, screenshot asset and placement in the storyboard/episode. If the original cannot be captured, record the missing asset instead of fabricating a screenshot. Completion: every referenced comment has its actual screenshot and highlighted excerpt in the preview.

### Preview before rendering

Run the [preview review](preview-review.md) matched to the change size (full independent review for new cuts or timing/audio edits; scoped check for small visual/text tweaks). Record findings and evidence for the revision presented to the user.

**Standing user instruction:** build or edit the composition, show its updated interactive preview, then wait for the user's review and explicit instruction to render that revision. Stills and audio samples may support review; do not encode a draft MP4 as a preview substitute. Re-review new revisions before exporting, and upload only to authorized destinations. Automation modes, “create the video,” and “keep going” do not waive this gate.

### AI Engineering series ending

Complete the explanation and selection rule before a separate **“Follow for” / “DAY N+1”** card, voiced as **“Follow for Day N+1.”** Use the same voice, a readable hold and the complete audio tail. The card supplies that line's caption. Use the next day number without inventing a topic; standalone tutorials need only the ending in their own brief.

## Asset-led motion graphics

### Fixed visual standard

Use these fixed tokens across all new videos. Copy font files and OFL licenses from [`output/shared/fonts/`](../output/shared/fonts/) into each project's `assets/fonts/` for deterministic export:

```css
:root {
  --bg: #101820;          /* Canvas background */
  --paper: #F5F5F0;       /* Primary text & headings */
  --cyan: #48D7E8;        /* Active caption word & accent */
  --cyan-soft: rgba(72, 215, 232, 0.14);
  --panel: #18232D;       /* Card / UI surface */
  --panel-soft: #223240;  /* Elevated / hover surface */
  --line: #334A59;        /* Borders & dividers */
  --muted: #A6B9C4;       /* Secondary labels */
  --font-display: "Archivo Black", sans-serif;
  --font-body: "Outfit", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;
}
```

- **Canvas:** `1080×1920` @ `30fps` (use `60fps` only for fast UI/gameplay motion or when requested).
- **Safe zone:** keep essential visuals inside `top: 140px`, `left: 84px`, `right: 162px` (clears Shorts/Reels right-hand icons), and `bottom: 420px` (clears platform title/UI chrome).
- **Captions:** `Outfit`, `56px`, weight `700`, `line-height: 1.15`, `text-wrap: balance`, `text-align: center`, transparent background, `text-shadow: 0 3px 12px #101820`, color `#F5F5F0` with spoken word `#48D7E8`. Position at `left: 108px`, `width: 810px`, `top: 1160px`, max 2 lines.

- Give each beat one active question, document, call, result or comparison. Keep only a short heading and the functional labels needed to follow it. Put readable queries, code and results inside the relevant interface or object.
- Let narration explain the purpose and decision while the illustration demonstrates the action. Captions carry spoken copy; graphic labels name an object, state, comparison or exact command. Remove repeated scene headlines, duplicate status chips and paragraphs that restate the caption lane. Preserve exact syntax and essential terms when their spelling is part of the lesson.
- Carry the same example through problem → action → result. Preserve object identity and show a real handoff arriving before fading it. Clear inactive content before the next phase; a chain of labelled boxes is insufficient evidence of an operation.
- Place anime/reaction cuts at completed beats or a deliberately written hook gap. Inspect the actual source action and leave reading time. Use neither a fixed reaction count nor a fixed pause length; protect speech and essential mechanism visibility.
- Keep day/topic branding secondary and confined to the opening. Make outcomes understandable through shape, labels or visible results as well as color.

### Anti-AI-Slop Typography Rules

**Standing user instruction, 20 December 2026:** across all new videos and visual overhauls, eliminate generic boxed/SaaS/template styling in favor of clean editorial motion typography:

- **Hard bans:**
  - **Zero pills (`border-radius: 999px` / capsule badges)** around titles, categories, model names, specs, or status tags.
  - **Zero floating boxed text cards** (no frosted glass boxes, decorative borders, or colored-left-border SaaS callouts around bare headlines or numbers). Frame only authentic captured screenshots.
  - **Zero neon blur glows or emoji badges** (no outer cyan/red text-shadow glows, ambient blur blobs behind text, pulsing dots, or emoji icons like `👑`).
  - **Zero rubbery spring overshoot** (no bouncy `scale(0 → 1.1 → 1.0)` pop-ins on text).
- **Editorial hierarchy & contrast:**
  - Pair heavy neo-grotesque display type (`Outfit` / `Inter` / `Geist` Bold–Black, `-0.03em` to `-0.045em` tracking, `0.92–1.0` leading, `#F5F5F0` with one accent color used sparingly) with bare uppercase monospace labels (`IBM Plex Mono` / `JetBrains Mono` Medium, `22–26px`, `+0.12em` tracking, `#9BAAB8`, zero fill/border).
  - Use deliberate left-aligned layouts locked to a `72px` horizontal safe margin (center-align only massive single-hero numbers or symmetrical closing splits).
  - Ensure legibility over real B-roll with directional dark gradient scrims (`linear-gradient(to top, rgba(11,17,23,0.82) 0%, rgba(11,17,23,0.30) 45%, rgba(11,17,23,0) 100%)`) or slightly dimmed footage (`brightness(0.55–0.75)`) instead of boxes.
- **Intentional motion curves (60fps):** use `cubic-bezier(0.16, 1, 0.3, 1)` (fast start, crisp deceleration, zero bounce) — masked slide-up reveals (`overflow: hidden`, `translateY(110% → 0%)`, ~`0.20s`), `2px` hairline accent draws (`scaleX(0 → 1)`), subtle `1.00× → 1.03×` drift on held stats, and clean hard cuts on beat boundaries.

### Brand Logo Visual-Cue Rules

**Standing user instruction, 20 December 2026:** whenever a high-recognition brand or platform is spoken (`Meta`, `Reddit`, etc.), display its **clean official transparent vector SVG mark** **2–3 frames (~35–50 ms) before** the first syllable of the spoken word so visual recognition leads audio.

- **Anti-pill rule enforced:** render bare transparent SVGs directly over the scrim/plate or inline beside bare text — zero pill containers, zero circular white stickers, zero frosted cards, zero neon blur halos.
- **Motion:** `cubic-bezier(0.16, 1, 0.3, 1)` masked slide-up (`10 frames`, zero bounce) or clean 6-frame scale settle (`0.90 → 1.00`, opacity `0 → 1`, zero overshoot).
- **Storage:** keep crisp transparent `.svg` marks inside each episode's `assets/logos/` (never blurry low-res PNGs).

## Tools we used

Keep the existing project's renderer, lockfile, assets and build scripts when revising it. For a new project, use the current video entry skill to select a supported workflow; discover installed capabilities in the session. Use [tool references](video-editing-skills.md) only for runtime selection or integration.

Remotion animation follows its frame clock. HyperFrames animation uses its seekable paused-timeline contract. Read the relevant installed runtime skill before implementation. Read package scripts and current CLI help instead of reusing another episode's commands or version pins. Delegate only when the user or an applicable instruction calls for it; supply the current brief and verify returned artifacts.

## 1. Agree on a short, concrete brief

Record the audience, selected topic, one learning decision, opening, examples, required media, current script/revision and requested stopping point. Keep approved decisions. Use [topic research](topic-trend-research.md) when choosing a topic or researching its framing; a selected topic does not require another topic-selection exercise. Completion: the brief names the payoff and the work currently authorized.

## 2. Verify the story before capturing it

Verify technical claims in primary sources and distinguish documented capabilities from inferences about an entire product. Label illustrative interfaces, sample records and synthetic examples. For real software walkthroughs, capture the actual result and preserve its provenance; a mock screen is not product-run evidence. Completion: every consequential claim and example has a source or an explicit illustrative label.

## 3. Make the narration fit a person

Use conversational English, concrete actors and clear actions. Read the complete passage aloud; remove robotic phrasing and label-by-label narration while preserving the causal steps. Keep humor subordinate to the lesson. Rough word counts and predicted durations are planning aids. Completion: the script makes sense without the visuals and has a clear takeaway.

**Writing direction selected on 8 November 2026: playful storytelling.** Turn a bug or concept into a tiny story: someone wants something, encounters a concrete obstacle, tries an approach, and reaches a useful result. Let the humor grow from the situation, a surprising consequence or a character's reaction. Keep the language easygoing and the technical mechanism accurate; remove repeated explanations and unnecessary setup. Fictional situations must be recognizable as examples. This is a flexible writing preference, not a mandatory structure for every topic. See the [research and writing examples](series/script-voice-research-2026-11-08.md).

### Script-writing skills

**Standing user instruction, 8 November 2026:** use these three installed skills for future scripts and rewrites. Read their `SKILL.md` files and the references needed for the current task:

1. [Voice Builder](../.codex/skills/voice-builder/SKILL.md): load an existing writing voice guide, or develop one from genuine speech/writing samples using the episode brief for audience and constraints. Until suitable samples are available, use the approved playful storytelling direction; distinguish that target style from evidence of Neeraj's natural speech.
2. [Viral Short-Form](../.codex/skills/viral-short-form/SKILL.md): draft the story, explore opening angles as needed and deliver the promised payoff. Apply the user's approved format, ending and episode decisions when generic skill suggestions differ.
3. [Humanizer](../.codex/skills/humanizer/SKILL.md): edit the complete draft for stiff phrasing, repeated meaning and forced emphasis while preserving facts and useful humor. Review the final passage aloud before presenting it.

Completion: the script follows the selected story direction, each sentence contributes, the technical explanation remains accurate and the writing voice is grounded in samples or clearly identified as the approved target style.

### Approved voice for future videos

Read [the shared voice profile](../output/shared/voices/neeraj-2026-10-25/profile.json), including `settings` for generation and `delivery_settings` for tempo, pitch and style. The approved default for future narration and CTAs is the original Neeraj Qwen voice at **`0.918×` tempo** (8.2% slower than the raw generated take). Resolve relative audio paths from the profile directory: `reference.wav` conditions the voice, `approved-sample.wav` remains the identity reference, and `delivery_settings.listening_sample` is the approved pace target. Retain `output/shared/voices/` during cleanup. Check local model availability before downloading.

Generate continuous sentences or coherent teaching passages at the model's natural speed, then apply `delivery_settings.tempo_from_unprocessed_take` (`0.918`) once with pitch preserved. Do not re-apply it to already-processed audio. Keep the original voice character, conversational emphasis and pauses between ideas. For a new voice/style or a material pace change, review voice-only samples before rebuilding video timing.

Compare likeness, pronunciation, joins and pace against the retained identity and delivery samples; objective levels and ASR cannot establish naturalness. Preserve original takes and regenerate a coherent passage rather than splicing isolated output words. For RAG, use the user's contextual pronunciation reference retained in `output/shared/voices/rag-pronunciation-2026-10-21/` when available, while keeping **RAG** in writing and captions. Rebuild timing and the music envelope after an authorized audio change.

### Structure technical explainer scripts

Use the structure that serves the topic:

- **A comparison:** define the alternatives, name one consistent decision axis, demonstrate concrete examples, then explain when to choose each and the essential caveat. Cover production permissions, bounds or evaluation only where they explain the promised decision. Compare a criterion across the alternatives rather than inserting an unrelated cost/token lesson.
- **A single concept or interview answer:** start with a concrete question or failure, explain the mechanism, work through an example, and finish with a concise answer or decision rule. A vocabulary lesson does not need an unrelated production architecture section.

Third-person actors work well for company examples. Name the actor's question, permitted source/tool and visible result. Narration explains why the approach fits; graphics can show the detailed lookup or handoff. Keep multiple examples only when they contribute distinct evidence to the same lesson. Preserve a user-selected hook, including a visual joke opening, rather than forcing every script into a definition-first opening.

## 4. Build the edit around the actual recording

Create one authoritative cue/edit map from the accepted audio. Derive scene windows, captions, reaction gaps and ending timing from it; treat ASR as approximate guidance and inspect ambiguous acoustic boundaries. Keep word times monotonic and non-overlapping. When inserting a clip, shift every affected visual, caption, chapter and audio cue together. Completion: protected speech is preserved and the active timeline matches the current audio.

## 5. Use graphics to explain, not decorate

Apply the motion rules above. Review start, intermediate, arrival, hold and adjacent cut frames. A moved document must reach the matching destination; a completed result needs readable time before the next cut. Check dense moments at phone size. For visual-only edits, verify protected script/audio/cue hashes. Completion: the example's cause and result remain understandable with narration muted and captions visible.

## 6. Mix music, SFX and master for phones

Use the repo-local [sound-design skill](../.codex/skills/sound-design/SKILL.md) and [`output/shared/sfx/`](../output/shared/sfx/) (full list of SFX, music, memes, voice, and fonts: [`output/shared/ASSETS.md`](../output/shared/ASSETS.md)). Keep the approved music source and rebuild fades and sidechain ducking from the current speech track. Diagnose noise before processing and avoid copying another take's EQ, gain or compressor values.

- **Export loudness target:** **`-14.0 LUFS` (±0.5)** integrated, **`-1.0 dBTP`** true peak ceiling, **`48 kHz`** stereo. Use two-pass `loudnorm` via `.codex/skills/sound-design/scripts/master_audio.py` (never single-pass on short clips).
- **Phone-speaker rule:** pair low hits with mid-range punch (`180 Hz–3 kHz`) and use short silence drops (`0.2–0.6s`) before key reveals instead of spamming SFX on every cut.

Completion: record measured `I`, `TP`, and `LRA` from the final encoded file separately from subjective listening, and identify any listening not performed.

## 7. Verify the export

Verify the preview first under the [render gate](#preview-before-rendering). Record checks honestly in the episode: mark passed, failed, and unverified items separately (for example, CLI checks, stills, ASR, and loudness measurements do not replace audiovisual review).

| Stage | Evidence |
| --- | --- |
| Source/runtime | Current build/check command, asset readiness, renderer/version and revision |
| Visual | Phone-size comprehension, intermediate frames, adjacent cuts, caption lane and ending |
| Synchronization | Actual speech/action cues, complete caption wording and spoken-word highlight timing |
| Audio | Actual listening scope, joins, likeness, pronunciation, music balance and first/last words |
| Preview handoff | Working interactive URL/composition, exact revision, remaining limitations and user feedback |
| Authorized export | Reviewed revision and render instruction, path/hash, full decode, dimensions/fps, crop and encoded loudness (`-14 LUFS ±0.5` / `≤ -1.0 dBTP`) |

For an authorized export, inspect the actual file with `ffprobe` and `ffmpeg` using the project's delivery settings. Completion: the record distinguishes passed checks, failed checks and checks not performed; any export matches the revision the user reviewed.

## 8. Prepare the YouTube draft

Prepare topic-specific metadata, verified links, credits and the [selected cover](#current-thumbnail-style). Inspect current platform rules and the signed-in account for disclosure, crop and scheduling controls. After an authorized upload/update, verify processing, saved metadata, cover, visibility/schedule and the reopened URL.

### Instagram publishing and profile updates

Verify the intended account, existing posts, portrait crop, full duration, cover and captions in the composer. Avoid duplicate platform captions over the baked captions. Check this platform's current disclosure/rights requirements. Apply only requested account/profile changes. Reopen each authorized publication to verify its copy and native playback. For LinkedIn, retain the uploader until transfer completes, then inspect the permalink before retrying; see [troubleshooting](troubleshooting.md#browser-publication-and-recovery).

## 9. Leave a useful handoff

Record one current revision at the top of the episode README: project/composition, script/audio/timing sources, local preview command, review evidence, publication checkpoints and remaining work. Put rejected or superseded versions under clearly dated history. Keep reconstructible source and actual measurements; avoid multiple conflicting “current” blocks. Store no credentials or private raw account captures in the playbook.

## 10. Clean up after every verified upload

- Keep project source, config/lockfiles, required assets, shared libraries (`output/shared/`), captions/cues, final master, and selected cover.
- After every requested upload is verified, delete temporary caches and duplicate exports unless the user asked to keep them.
- Update any broken export links in the episode README.

## 11. Design Shorts for attention and understanding

Use one familiar problem, distinction or useful result, with a first-frame action that matches the opening promise. Give an early useful answer, build visible progress through the examples, and deliver a saveable selection rule or concise interview answer before the ending. Use the approved narration delivery pace. Fit duration, cut rhythm and reactions to the lesson rather than fixed quotas.

For a new opening, compare alternatives when useful; an approved opening needs no compulsory three-option exercise. Consult [the dated audience audit](series/social-reach-audit-2026-10-21/README.md) only when analyzing performance or planning a packaging experiment.

When analyzing performance, preserve publication age, format, sample size, traffic source and the platform's metric labels. Separate discovery, attention, useful actions, and missing data; keep observations separate from causal hypotheses. Store dated observations in the [analytics database](data/README.md).

## 12. Shorts thumbnails

### Current thumbnail style

Default to the [fixed visual standard](#fixed-visual-standard) (`#101820` background, `#F5F5F0` foreground, `#48D7E8` accent; `Archivo Black` only when short text is used):

- **Image-first:** let **one bold, high-contrast visual** (diagram, comparison, or focal object/scene) fill the frame and carry the story on its own at phone size.
- **Minimal or no text:** prefer **0 words** on the thumbnail. Only add text if the image cannot explain the hook alone—max **1–3 words**, no supporting subtitle line, and never repeat the video title. Keep `Day N` small and optional.
- **Clean crop:** leave breathing room around the focal subject and check legibility in the actual platform crop.

The [Day 2 v2 master](series/thumbnail-clean-2026-10-15/day-2-clean-thumbnail-v2.png) is a palette/contrast reference only—do not copy its text density. Check generated dimensions, spelling (if any text appears), and phone-size clarity; verify the saved platform crop on upload. Record the selected master, source/prompt and hash. Cover/metadata updates never require re-rendering the video.

### Research and reach checks

Choose the discovery surface before evaluating a cover. For Shorts, assess thumbnail packaging on surfaces that display it, and assess the opening separately through feed watch choice and continued viewing. YouTube identifies choosing to watch, average view duration and average percentage viewed as Shorts ranking signals; a cover refresh alone does not establish a feed improvement. [Official Shorts discovery guidance](https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts&hl=en).

Check current upload capabilities rather than repeating older frame-only advice. YouTube Help now documents custom Shorts image uploads through desktop Studio for verified accounts and recommends 9:16. Confirm the control on the actual account and inspect the saved crop; do not add a static cover hold to the video solely to enable thumbnail selection. [Current upload guidance](https://support.google.com/youtube/answer/72431?hl=en).

When testing packaging, compare meaningfully different visual concepts while retaining the approved style and accurate lesson promise. Review at phone size with the title alongside it. Eligible long-form videos can use native thumbnail-only A/B testing while keeping the title fixed; YouTube evaluates watch time, and Shorts are excluded. A small sample or inconclusive test does not establish a winner. Keep traffic source, impressions, viewing depth and publication age in the dated experiment record. [Official A/B guidance](https://support.google.com/youtube/answer/16391400?hl=en). [Research and proposed concepts, 8 November 2026](series/thumbnail-research-2026-11-08/README.md).
