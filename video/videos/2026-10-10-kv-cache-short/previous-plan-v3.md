# Video plan: AI Engineering Interview Series — Day 1: KV caching

Date: **10 October 2026**. Revision: **v3**.
Status: **75-second single-email Remotion draft; v3 technical and visual checks passed. Voice recording, user clarity acceptance and final synchronization pending.**

The latest instruction replaces the two-example numeric-grid explanation with **one continuous email story**: “Can we meet tomorrow?” Keep the email, reply and a growing **Saved work** strip in the same framing. Show the repeated calculation, replay that same moment with reuse, and only then name the strip **KV cache**. No competing diagrams, numbers, machine illustrations or token tiles.

## Current direction

- **Remotion**, vertical **1080 × 1920 / 30 fps / 2250 frames / 75 seconds**. The 75-second draft fits the earlier selected 75–90-second range; final timing must follow the recording.
- Include the series name, **Day 1**, and **KV caching**. Use plain English and a visual explanation understandable without audio, with concise text tied to the action and no synchronized subtitle overlay.
- Preserve the meaningful object choreography of the GoDaddy v7 reference, using a **dark stage**. Working colors remain #15171C, #F2F0E9 and #F08B50 with Archivo Black / Inter; exact palette and font choices are working recommendations.
- Final audio remains **the user's own English voice**, **very quiet instrumental music**, and **subtle cues**. The draft is silent.

## Story and named visual actions

| Proposed window | Action |
| --- | --- |
| 0–4s | Series / Day 1 / KV caching intro. |
| 4–9s | Establish the email and the reply growing a small piece at a time. |
| 9–18s | Calculate using the email at 9–13s; leave the baseline Saved work strip. “Yes” appears at 14s. |
| 18–32s | Without cache: discard earlier results at 20–20.8s, repeat the identical calculation at 22–26s, calculate the generated Yes at 26.5–28s, then show tomorrow at 28.5s. |
| 32–35s | Replay the same moment: reset to Yes and the baseline email strip. |
| 35–52s | With cache: retain the earlier strip. Reuse 37–38.3s, append Yes results 38.5–40s, show tomorrow 40.5s. Reuse 42–43.3s, append tomorrow results 43.5–44.5s, show works 44.5s. Reuse 46–47.3s, append works results 47.5–48.5s, show for me 49s. |
| 52–63s | Name the saved results keys and values; change Saved work to KV cache at 54s on the same strip. |
| 63–75s | Less work at 63–69s, then More memory at 69–75s. |

The strip represents **calculation results, not a stored answer**. The caption makes clear that **both versions still use the earlier text**. Append results only after the corresponding reply piece exists. Both passes start from the same reply moment; the demonstration is not a measured speed benchmark. Phrase chunks, storage size and the strip itself are illustrative, not literal tokenizer output or tensor dimensions.

## Narration and audio preparation

[narration.txt](narration.txt) contains the exact **87-word v3 script**, in eight paragraphs of **8 / 11 / 7 / 6 / 5 / 24 / 13 / 13 words**. The [storyboard](storyboard.json) maps these to the eight windows above. Pronounce K V as “kay vee.” These are named visual-action timings, **not measured speech or ASR cues**.

The project's [recording guide](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/recording-guide.md) and [audio plan](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/audio-plan.json) now follow v3. Seven optional cue anchors at **14 / 28.5 / 32 / 40.5 / 44.5 / 49 / 54 seconds** replace the stale v2 cues. Recorded times and all final gains remain unset.

[Audio candidates](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/README.md)—Mixkit Digital Clouds (101.0155 seconds) and bundled click-soft/key-press—retain their hashes/provenance. They remain unmixed, outside `public/`, and unmounted. Receive and preserve the user's recording, measure speech, retime the actions and selected cues, then mix and inspect/listen to the encoded export. No voice recording, final mix, export or synchronization is established.

## Implementation, evidence and history

[Project README](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/README.md) provides run commands. [Studio — KVCacheMotion](http://localhost:3110/KVCacheMotion) is the review location while the local server runs. Remotion/CLI/fonts remain **4.0.534**, with React **19.2.3**. **V3 lint (ESLint + TypeScript), build and visual checks passed.** Ten full-resolution diagnostic frames were inspected with no observed overlap or clipping. Pixel comparisons confirmed matching initial/repeated calculations (**330 / 720**) and matching email/strip/reply replay states (**510 / 990**); they also confirmed the empty no-cache strip (**630**) and retained/growing cached strip (**1185 / 1530**). Technical review found no blockers. Studio showed **01:15.00 / 1080 × 1920 / 30 fps**, with 30 fps playback observed and no current-reload errors/warnings captured. See the [v3 verification record](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/verification.json) and [Studio view](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/studio-full-preview-v3.jpg). These checks do not establish user clarity acceptance, voice synchronization or an MP4 export; all three remain pending.

[Hugging Face's caching explanation](https://huggingface.co/docs/transformers/main/cache_explanation), checked **2026-10-10**, is the technical reference. The growing strip symbolizes per-layer K/V results in a simplified causal-transformer/full-attention example. Attention and other computation still occur; bounded caches and quantitative performance estimates are outside this explanation.

The superseded v2 record is preserved as [previous-plan-v2.md](previous-plan-v2.md), [narration-v2.txt](narration-v2.txt) and [previousstoryboard-v2.json](previousstoryboard-v2.json). The project's `archive/v2/` retains source, narration, guide, old audio plan and historical verification. V1 remains archived separately. No publication request has been made.
