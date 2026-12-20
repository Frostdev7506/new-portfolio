# Video plan: AI Engineering Interview Series — Day 1: KV caching

Date: **10 October 2026**. Visual revision: **v4**, retaining the **87-word v3 script**.
Status: **75-second silent Remotion draft; v4 technical, selected-frame and causal-sequence checks passed. User clarity acceptance, recording and final synchronization pending.**

The latest revision keeps one email—**“Can we meet tomorrow?”**—but uses recognizable illustrated objects to explain the actions. A generated transparent envelope establishes the email; a receipt/check **Saved work** strip represents calculation results; a bin shows disposal, a paperclip shows retention, and a highlight shows reuse. A clock and memory chip carry **Less work / More memory** at the end. Long headlines and the explanatory footer are removed; short state/action labels remain.

**Lesson from the user's feedback: removing text alone is insufficient. Recognizable assets and cause-and-effect actions must carry the explanation.**

## Direction and timing

Remotion remains the framework, at **1080 × 1920 / 30 fps / 2250 frames / 75 seconds**. Dark treatment, the Day 1 series intro, plain English, meaningful object motion, the user's own English voice and quiet instrumental music/subtle cues remain the direction. No synchronized subtitle overlay is planned. The draft is silent and the final timing must follow the actual recording.

| Draft window | Visible action |
| --- | --- |
| 0–4s | Series / Day 1 / KV caching intro. |
| 4–9s | Illustrated email and reply context in fixed framing. |
| 9–18s | Scan the email at 9–13s; grow the receipt/check strip at **12.2–13s**; Yes appears at 14s. |
| 18–32s | Throw the strip into the bin at **20–21s**. Rescan at 22–26s and rebuild it at **25.2–26s**. Calculate Yes at 26.5–28s, then show tomorrow at 28.5s. |
| 32–35s | Replay returns to Yes and the baseline strip in the same framing. |
| 35–52s | Paperclip marks retention. Reuse at 37–38.3/42–43.3/46–47.3s; append results at 38.5–40/43.5–44.5/47.5–48.5s. Tomorrow appears 40.5s, works 44.5s, for me 49s. |
| 52–63s | Rename Saved work to KV cache at 54s without a new diagram. |
| 63–75s | Clock/check with Less work at 63–69s, then memory chip and retained strip with More memory at 69–75s. |

The strip represents **calculation results, not a stored answer**, and both versions still use earlier text. The latter clarification remains in the narration; it is no longer a visible footer caption. Results are appended after the corresponding reply piece exists. This is a conceptual causal-transformer example, not a tensor layout, measured tokenizer output, speed benchmark or memory estimate. [Hugging Face's caching explanation](https://huggingface.co/docs/transformers/main/cache_explanation), checked **2026-10-10**, remains the technical reference.

## Assets and research

The [generated envelope](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/public/assets/email-envelope-v4.png) is an original transparent **1254 × 1254 RGBA PNG**, used with live text; its [sibling provenance record](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/public/assets/email-envelope-v4.provenance.md) retains generation details and hash. The receipt/check, bin, paperclip, replay arrow, clock and memory chip are custom SVG objects in the composition.

[Skill research](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/skill-research.md) records three primary iart-ai sources read online and selectively applied, **not installed**. The user's minimal-text and 75-second requirements override external caption/duration defaults. The prior GoDaddy film remains a motion reference; this project uses Remotion.

## Narration and audio handoff

[narration.txt](narration.txt) remains **87 words in eight paragraphs**, matching project `narration-v3.txt`; [storyboard.json](storyboard.json) preserves the same eight windows. No recording, ASR timestamps or measured voice cues exist. Say K V as “kay vee,” record naturally, then retime the actions to the take.

The project [recording guide](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/recording-guide.md) and [audio plan](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/audio-plan.json) describe v4. Seven optional sound anchors remain **14 / 28.5 / 32 / 40.5 / 44.5 / 49 / 54 seconds**. Measured speech times and final gains remain unset. Music/effects retain their provenance, stay unmixed outside `public/`, and are not mounted in the silent preview.

## Checks and history

[Project README](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/README.md) supplies run commands; [Studio](http://localhost:3110/KVCacheMotion) is the review location while its local server runs. Remotion/CLI/fonts remain 4.0.534 and React 19.2.3. **V4 lint/type checking and build passed.** Fourteen freshly rendered frames in `out/v4-review-frames/`, five pixel-state checks and Studio inspection verified selected visuals and the causal sequence. Studio showed 1080 × 1920 / 30 fps / 75s with no clean-reload errors/warnings. See the [verification record](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/verification.json) and [current Studio view](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/studio-full-preview-v4.jpg). User acceptance, MP4 export and final synchronization remain pending.

Rendering lessons: an SVG drop-shadow under scale/rotation caused Chrome canvas tiling; removing it, bounding the strip wrapper and combining transforms resolved the issue. Selected-frame renders in an existing directory retained stale PNGs, so final validation used a fresh output directory. The 54–63s naming hold remains provisional pending natural narration.

V3 is preserved in [previous-plan-v3.md](previous-plan-v3.md), [narration-v3.txt](narration-v3.txt) and [previousstoryboard-v3.json](previousstoryboard-v3.json). Older revisions remain archived. Their passing checks are historical and do not validate v4. No publication request has been made.
