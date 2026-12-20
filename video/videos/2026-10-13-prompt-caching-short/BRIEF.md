---
topic: "Prompt caching"
episode: 3
status: "Script and animation plan — proposed"
date: "2026-10-13"
renderer: "Remotion"
destination: "YouTube Shorts"
aspect: "9:16"
language: "English"
voice: "Neeraj's own recording"
message: "Reuse processing for the identical start of different requests, while generating a fresh answer to each question."
---

# Day 3: prompt caching

The user requested planning first: a direct script, a matching companion article and animation, informed by Shorts skills and online watch-time guidance. This document is a proposal. Production timings will follow the real voice recording.

## Context and scope

- Read the [playbook](../../README.md), [attention and understanding guidance](../../video-production.md#11-design-shorts-for-attention-and-understanding), [known failures](../../troubleshooting.md) including the KV v10 persistence lesson, [series notes](../../series/ai-engineering-interview-series.md), and Day 2 episode record.
- The existing [Part 3 article](../../../blog/posts/prompt-caching.md) is the starting material. The proposed Short teaches only the shared-prefix reuse mechanism through one support example.
- Preserve the user's earlier Remotion choice, dark developer background, minimal screen text, professional cause-and-effect motion, and natural English narration.
- HyperFrames entry and narration/story references were consulted for planning. No HyperFrames project, CLI setup, rendering or migration is part of this planning request.
- Root drafted the script; a delegated reviewer read the playbook context and current primary technical docs, then checked the first-request/second-request distinction and precise benefit.
- Avoid an attention/KV tutorial, hardware metrics, vendor prices, specific token thresholds, or a second unrelated example. Conditions beyond exact matching and cache availability belong in a short article note.

## Opening options

These are creative candidates, not measured A/B results. Each starts with a meaningful visual action and uses Neeraj's natural pace rather than forcing a universal three-second deadline.

| Option | Spoken line | First frame and action | Essential words | Fit |
| --- | --- | --- | --- | --- |
| A — comic dialogue | Your AI support bot: “New question? Let me process the same store policy… again.” Bro, we just did that! | A support-bot character starts recalculating the same policy as the second customer question arrives. The first completed reply remains visible to establish earlier work; no cached-result object exists yet. Freeze briefly on its unnecessary repeat at “again”; a tiny “Again?” label supports the joke. | Again? | Latest proposed revision: literal repeated processing plus a casual reaction. |
| B — direct payoff | Your support bot can reuse processing for the same store policy. | First processing creates a persistent saved-result object; the next request connects to it. | Reuse shared work | Gives the benefit first while naming the concrete input. |
| C — visual first | Two customer questions. The same store policy. Watch what gets reused. | The same policy object remains anchored as question one is replaced by question two. | Prompt caching | Invites viewers to follow the change through familiar objects. |

Use comic A in the draft. The user found both earlier question hooks unclear and requested a funny hook on 13 October. The joke acts out repeated processing of the same policy; it is a fictional support-bot line, not a claimed personal result. Deliver the bot quote dryly, then say “Bro, we just did that!” in Neeraj's normal voice. Immediately after the joke, say: “Day three of the AI Engineering Interview Series: prompt caching.” Show the matching identity over the continuing example, then define the saved processing results in concrete language. This episode uses a spoken identity as requested; the earlier overlay-only proposal is superseded.

## Proposed narration and duration

[Editable script](narration-draft.txt): **170 words** after the comic-hook/definition revision. Plan roughly **85–115 seconds** for a natural delivery and short visual holds. At 100–130 words per minute, speech alone is about 78–102 seconds. These are illustrative pacing assumptions, not a measured Day 3 voice rate or an algorithm optimum. If the actual read is longer, remove redundant phrasing before considering a faster delivery.

The comic repeated-work hook is followed by the spoken Day 3 identity and concrete definition: processing results for repeatedly sent instructions/documents can be reused on the next request. The example then shows the first request, retained processing state, a new question, and reuse. The exact-match condition and availability qualify the simplified opening; each customer gets a fresh answer.

## Animation plan

Times are rough editorial windows. Actual scene starts, holds and transitions must be aligned to recorded phrases.

| Beat | Rough window | Narration cue | What visibly changes | Minimal text |
| --- | --- | --- | --- | --- |
| Opening problem | 0–12s | Your AI support bot… / Bro, we just did that! | The bot tries to recalculate the same policy for the next question. The earlier completed reply establishes that it already processed the policy. Freeze briefly at “again”. No cached state is shown until the definition. | Again? |
| Series identity and definition | 12–30s | Day three… / Prompt caching saves processing results… | Introduce the series/day over the continuing example. Connect the saved-result object to the shared instructions and document at the definition. | AI Engineering · Day 3 / Prompt caching |
| First request | 30–54s | One customer asks… / It can save… | Headphones identify the return question. The full input enters the model. Processing creates persistent connected results for the shared instructions and policy; a separate reply appears. | Return these? / Saved |
| Second request | 54–79s | How long does a refund take? / If the saved results… | The return bubble exits; a refund/clock question enters. The earlier processing results stay. Animate reuse of those results while only the new question receives new processing. A distinct refund-related reply appears. | Refund timing? / Reuse |
| Matching beginning | 79–92s | The shared beginning must match exactly. | Align the two requests vertically: identical instructions and handbook first, different question last. Bracket only the shared beginning. | Same beginning |
| Payoff and close | 92–115s | Reduce the wait… / That's prompt caching… | Reuse path completes into the new answer. Return to the anchored policy and two-question framing so a replay is visually natural. Finish the spoken answer fully. | Fresh answer |

The support handbook is long enough for the conceptual example; short visible excerpts stand for the full document. Do not claim that a tiny two-line instruction automatically meets a provider's minimum cache length.

Use document, headphones, return-arrow, receipt and refund-clock assets rather than paragraphs. Original SVG assets can be made in the established Remotion style during production. No generated assets are claimed to exist yet.

Keep the model, policy and saved-result object spatially stable. Animate causal connections, state persistence and the question replacement. A moving highlight represents processing, not merely reading. Do not use a generic progress/loading strip to represent cached work; Day 1 showed that this was confusing.

Replies stay separate from cached state. The first reply must never flow into the cache or become the second reply. The cache connects only to processed shared input. Avoid simultaneous competing diagrams, ornamental zooms and arbitrary cuts.

## Companion article plan

Use the same support example and four focused sections:

1. What prompt caching reuses, with a one-paragraph definition.
2. The first request: shared instructions and a long policy, then a customer question.
3. The next request: identical beginning, different question, reused processing, fresh answer.
4. How to arrange the prompt: shared content first, changing question last; exact matching and available eligible cache entry.

One small diagram should show the first and second request with the same shared beginning. Explain the direct benefit as less repeated input processing and potentially less waiting before the reply. Keep provider eligibility/expiry as a brief note with a primary-source link. The existing article can be simplified to this outline when the script direction is settled.

Retain LinkedIn/profile links. Add the actual Day 3 YouTube URL only after a real upload exists; no video URL is currently available.

## Skills and research — checked 13 October 2026

- [Video Hook Writer](https://github.com/SkillMedev/creator-studio/blob/main/skills/video-hook-writer/SKILL.md): used its spoken-line/first-frame pairing and three different hook approaches. Its fixed word/time and platform-preference claims are not adopted as ranking facts.
- [YouTube Hook Scripter](https://github.com/sergebulaev/youtube-skills/blob/main/skills/yt-hook-scripter/SKILL.md) and hook-formulas reference: used as a second opening/payoff review. A visual return at the end is an editorial choice, not a forced or unfinished narration loop.
- [YouTube Shorts skill](https://github.com/social-media-skills/skills/blob/main/skills/youtube-shorts/SKILL.md): reviewed as requested. Its useful one-idea and shortest-complete-explanation suggestions are retained. First-hour deadlines, universal retention targets, and categorical platform/AI claims were not verified by official sources and are not requirements. No skill was installed and no publishing service was connected.
- [YouTube's Jenny Hoyos/Todd Sherman discussion](https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/): immediate interest and compact stories; creator first-second advice is a heuristic.
- [Official Shorts search and discovery](https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts&hl=en-GB): choosing to view, average view duration, percentage viewed and satisfaction signals inform recommendations. There is no documented universally best structure or a guaranteed maximum watch time for this draft.
- [Audience retention guide](https://support.google.com/youtube/answer/9314415?hl=en): inspect dips and replays with their actual scenes; replays can also indicate confusion.

Primary technical checks: [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching), [Claude prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [vLLM prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/). The mechanism is reuse of processed matching prefix state, subject to eligibility and availability; each question still generates its own answer. The direct saving is input processing, not automatically faster output-token generation.

## Review and next production steps

### Latest script revision — 13 October 2026

The user supplied a study-agent/chapter example and requested interview details after the example. The latest proposed narration is [the interview draft](narration-interview-draft.txt), which supersedes the support-bot narration for script review. It preserves the supplied hook and spoken Day 3 identity, then adds what is cached, prefill/first-token benefits, conditional input-cost savings, cache-miss conditions, prompt arrangement and verification through cached-token usage, first-token latency and actual cost. Technical claims were rechecked against [Claude prompt-caching documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) and [vLLM prefix-caching limits](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/). No vendor-specific price or token threshold is asserted.

The earlier support-bot animation plan and duration estimates are historical proposals and need revision before production. Recording, muted visual comprehension, narration/motion sync and audio review remain pending; this change is a script draft only. The closing payoff is shared processing reused with a fresh answer for each question.

- Script factual review: completed; the shared instructions and policy are both processed and eligible for conceptual reuse.
- Duration: estimated only. No Day 3 voice recording has been reviewed.
- Muted opening/full-video comprehension: pending an actual storyboard/render.
- Narration/motion sync and listening: pending recording and production.
- Music, captions, thumbnail, export and upload: not produced in this planning task.
- After recording: establish phrase cues, build the Remotion motion against those cues, review without audio, then review the full audio/video before export.
- Check that a muted viewer can identify the same policy, the different question, the retained state and a new answer.
- If published later, record actual stayed-to-watch, average view duration, average percentage viewed and timestamped drops. Compare similar Shorts; do not fabricate metrics or treat separate uploads as a controlled A/B test.
