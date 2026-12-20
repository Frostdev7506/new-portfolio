# Video plan: AI Engineering Interview Series — Day 1: KV caching

Date: **10 October 2026**. Episode: **01**. Revision: **v2**.
Status: **86-second silent Remotion draft playable; technical and visual checks verified. User clarity review, recording and final synchronization pending.**

The user rejected the 14-second KV-packet preview as confusing and asked for a deeper explanation that makes sense **without audio**, using **one or two real-world examples**. They selected **75–90 seconds**. The revised draft proposes **86 seconds** and two examples: a customer reply informed by a refund policy, followed by a checkout-code fix. The earlier static wireframe and abstract 14-second preview are superseded.

## Confirmed direction and remaining choices

- Current framework: **[Remotion](https://www.remotion.dev/)**. Preserve the physical object choreography of the latest GoDaddy v7 video, originally made with HyperFrames + GSAP.
- Include **AI Engineering Interview Series / Day 1 / KV caching** and a direct, intuitive, plain-English explanation for developers.
- The visual story must explain itself without narration. The latest request permits enough concise on-screen explanation to establish inputs, actions and consequences; the earlier “short labels only” restriction no longer limits clarity. No synchronized subtitle overlay is planned.
- Use a **dark background**. Working colors remain charcoal **#15171C**, warm white **#F2F0E9** and orange **#F08B50**, with **Archivo Black / Inter**. Exact colors/fonts remain recommendations. Color-pair contrast calculations (15.72:1 white/charcoal; 7.27:1 orange/charcoal) do not establish rendered readability.
- Final audio: **the user's own English voice**, **very quiet instrumental music**, and **subtle sound cues**. The current silent draft is for visual review, not a replacement for the requested voice-over.
- The **75–90-second range** is selected. Exact wording, examples, choreography and the proposed **86-second** cue allocation remain reviewable; final scene timing must follow the actual recording.

## Proposed 86-second story

Both examples keep the actual input and growing answer visible. Computed data moves with a clear purpose: without cache, earlier calculations are discarded and rebuilt; with cache, earlier numeric data persists, is reused, and new data is appended. Motion should explain these actions while allowing time to read.

| Proposed time | Example and explanation | Visual requirement |
| --- | --- | --- |
| 0–5s | Series / Day 1 / KV caching intro. | Brief kinetic intro that introduces the idea of reusing calculation work. |
| 5–42s | Sam's damaged-item email and a policy offering a refund or replacement. Show how an AI generates a policy-informed reply. | Show the same reply in aligned no-cache/cache lanes. At each generation step, discard/rebuild earlier calculations in one lane and persist/reuse/append numeric data in the other. Keep email, policy and reply readable. |
| 42–53s | Name the saved numbers: **keys and values**. Keys help find relevant context; values carry its information. | Label the calculated representations already demonstrated. Make clear that the cache contains numbers, not copied text or a finished answer. |
| 53–77s | A coding assistant fixes `def line_total(price, qty): return price`. At ₹100 × 3, expected output is ₹300; the fix is `return price * qty`. | Keep the buggy function, test and generated patch visible. Both lanes produce the same patch. Show reuse of file/test/patch calculations while the next piece is generated. |
| 77–86s | Longer histories store more numbers and use more memory. | Grow the retained numeric data alongside the visible history, then resolve into **Less repeated work / More memory**. |

These are **provisional generation-step illustrations, not speed benchmarks**. Neither lane claims faster playback is a measured model speedup. The examples illustrate the same output with and without caching.

## Narration and synchronization

The active exact draft is [narration.txt](narration.txt), copied from the local project's `narration-v2.txt`. It contains **156 whitespace-counted words**, grouped into five sections of **8 / 66 / 21 / 44 / 17 words**. The structured active plan is [storyboard.json](storyboard.json). Pronounce **K V** as **“kay vee.”** Read narration only, not time ranges or stage directions.

The previous **92-word** script is preserved in [narration-v1.txt](narration-v1.txt), and its storyboard/status snapshot in [previousstoryboard-v1.json](previousstoryboard-v1.json). The old 50–55-second plan and 14-second sample are historical, not the current target.

1. Review the revised draft without audio: viewers should identify each real task, the changing generated answer, the repeated calculation work and the memory tradeoff.
2. Record the user's natural English delivery after script review. Preserve the original recording unchanged; retain its path, hash, duration and any approved trims.
3. Measure sentence boundaries, retime scene actions to the real recording, and preserve enough reading time and a short ending hold. Adjust the draft rather than forcing speech into the provisional 86 seconds.
4. Add quiet instrumental music and subtle cues after speech timing settles; review the final encoded export for complete words, readable visuals, scene alignment and audio balance.

**No recording has been received.** Recording duration, measured cue times and final voice/video synchronization are **not available or verified**.

Audio preparation is saved in the project's [recording guide](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/recording-guide.md) and [audio handoff](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/README.md). Candidates include Mixkit **Digital Clouds** (101.0155 seconds, identical hash and retained license/source provenance from the GoDaddy project) and bundled **click-soft / key-press** effects with hashes and provenance. They remain **unmixed, outside `public/`, and unmounted in the silent preview**. The [audio plan](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/audio-plan.json) has six provisional visual cue anchors; actual speech times and all final gains are unset. Audition, retiming and mixing follow receipt of the user's English recording. This preparation does not establish user clarity acceptance, an export or final synchronization.

## Technical scope and evidence

[Hugging Face's caching explanation](https://huggingface.co/docs/transformers/main/cache_explanation), checked **2026-10-10**, supports the cache mechanism and growing-cache memory tradeoff. This is a simplified causal-transformer/full-attention example:

- K/V packets represent computed numeric data at individual attention layers, not stored words, completed answers, queries, or literal tensor dimensions.
- Cached keys and values persist and are reused; new keys and values are added as generation progresses. Earlier context remains in use, and not every computation disappears.
- Text-piece boundaries are illustrative, not a verified tokenizer result. A next prediction is distinct from the current piece being processed into the cache.
- The memory growth display is conceptual. Bounded cache strategies and quantitative performance comparisons are outside this story.

## Motion reference and implementation

The retained GoDaddy [project entrypoint](/Users/neeraj/.codex/visualizations/2026/10/10/01a123e5-2783-79d1-bbf3-7fba3adfc21f/godaddy-domain-short/index.html) mounts `one-rupee-catch-v7.html`, `price-tag-intro-v7.html` and `price-tag-outro-v7.html`. Its meaningful transformations—calendar leaves becoming a receipt, a damped tag swing, masked number reveals and drawn SVG paths—remain motion references. That film has separate compositions and cuts; it was not one continuous shot. Adapt its causal choreography to the two explanations in Remotion without importing unrelated price reels or decorative motion. Historical mechanism details remain in the archived v1 storyboard.

The separate [Remotion project and run instructions](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/README.md) use `remotion`, `@remotion/cli` and `@remotion/fonts` **4.0.534**, with **React 19.2.3**. The v2 draft is playable at **1080 × 1920, 30 fps, 2580 frames / 86 seconds** in the [Studio composition](http://localhost:3110/KVCacheMotion) while its local server runs. Its technical and visual checks are verified; **user review of the explanation’s clarity remains pending**. The final timing must still follow the user’s recording.

The former 14-second sample remains rejected/superseded. Fresh v2 evidence in the project’s [verification record](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/verification.json) confirms **ESLint + TypeScript and build passed**, Studio displayed **01:26.00 / 1080 × 1920 / 30 fps**, playback was observed at approximately 30 fps, and no preview errors or warnings were captured. The source review found no conceptual blockers. Six full-resolution diagnostic frames (**90, 612, 1230, 1500, 2250, 2520**) were inspected without observed clipping or overlapping text; these checks do not establish user acceptance or final audio/video synchronization.

Current evidence includes [email rebuild/reuse — frame 612](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/v2-frames/element-0612.png), [keys and values — frame 1500](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/v2-frames/element-1500.png), [checkout fix — frame 2250](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/v2-frames/element-2250.png), [memory tradeoff — frame 2520](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/v2-frames/element-2520.png), and the [v2 Studio screenshot](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/studio-preview-v2.jpg). The verification record lists all six stills and their hashes.

No MP4 export or final synchronized episode is claimed at this checkpoint. Thumbnail, upload metadata and publication are not started; no publishing request has been made. Follow the [video production workflow](../../video-production.md) for recording, mixing, export checks and evidence retention.
