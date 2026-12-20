# Day 9 YouTube preparation

Prepared 21 October 2026 (Asia/Kolkata) for the approved revision 9 / audio 10 video. This is metadata and policy research only; it is not an upload or publication receipt.

## Proposed metadata

**Title — 44 characters**

> RAG vs Agentic RAG: When to Use Each | Day 9

**Description — 1,013 characters**

> RAG vs agentic RAG comes down to who controls the retrieval path.
>
> Standard RAG follows retrieval steps your application defines. Agentic RAG lets the model plan dependent lookups, while the application validates tools, inputs, permissions and execution.
>
> Day 9 uses Slack AI and Dropbox Dash to show the difference, then covers bounded tool calls, citation quality, latency, cost and safe abstention.
>
> Sources:  
> Slack Engineering: https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/  
> Dropbox Engineering: https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users  
> Dropbox Engineering: https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai
>
> Previous lesson — Day 8: Production RAG Pipeline  
> https://youtube.com/shorts/sbBbtV1DqYQ
>
> Music: “Sleepy Cat” — Alejandro Magaña (A. M.), Mixkit.
>
> Portfolio: https://neerajbutola.in  
> LinkedIn: https://www.linkedin.com/in/neeraj-butola/
>
> Follow for Day 10.
>
> #RAG #AgenticRAG #AIEngineering

The local companion article is intentionally omitted because it has not been deployed. Do not substitute a localhost URL or invent a public blog URL.

**Tags**

1. RAG
2. agentic RAG
3. RAG vs agentic RAG
4. retrieval augmented generation
5. agentic retrieval
6. AI agents
7. AI engineering
8. AI engineering interview
9. LLM orchestration
10. tool calling
11. Slack AI
12. Dropbox Dash

**Pinned comment — draft only; do not post automatically**

> A useful test: can your application define the retrieval path up front? If yes, start with standard RAG. If later lookups depend on earlier results, an agentic loop may earn its extra latency and cost. Which case are you designing for?

**Day 8 settings to carry forward when still present in the current account UI**

- Language: English.
- Category: Education; educational type: Concept overview.
- Audience: not made for kids; no age restriction.
- Paid promotion: No.
- Playlist: `AI Engineer Interview Preperation` (retain the account's observed spelling).
- Related video: Day 8, `sbBbtV1DqYQ`.
- Standard YouTube License; embedding allowed; comments on with the account's existing basic moderation.
- Visibility requested by the user: Public, after processing and copyright checks are reviewed.

## AI-use disclosure assessment

### Current official rule

YouTube requires disclosure when AI meaningfully alters or generates content that seems realistic: making a real person appear to say or do something they did not, altering footage of a real event or place, or generating a realistic scene that did not occur. The rule applies when all or only part of a video is generated or altered. YouTube expressly says creators do **not** need to disclose non-realistic or fantastical AI content, production assistance, caption creation, or cloning their own voice for voiceovers or dubs. Source: [Disclosing use of GenAI content — YouTube Help](https://support.google.com/youtube/answer/14328491?hl=en-GB), checked 21 October 2026.

Applied to this video:

| Element | Assessment under the official examples |
| --- | --- |
| Self-cloned series voice | Disclosure not required; cloning one's own voice is an explicit non-required example. |
| Illustrative Slack/Dropbox UI and motion graphics | Disclosure not required; these are visibly designed explanatory graphics, not fabricated footage presented as a real product run. |
| Original anime-style rocket/sword art | Disclosure not required; it is a visibly animated, fantastical scene. |
| Four conventional live-action/anime/game reaction trims | AI disclosure is not triggered by their known provenance. Copyright clearance is a separate issue. |
| `black-cat-clapping-2026.mp4` | Ambiguous but reasonably falls under the non-realistic/fantastical exception: the frame has realistic fur, lighting and a real-looking room, but the upright cat has conspicuous human-shaped hands and claps. It does not plausibly depict an event that a viewer could mistake for real. The manifest calls it AI-generated; YouTube gives no animal-specific example for this hybrid. |

**Recommended Studio answer for the exact approved preview: `AI use — No`, with moderate confidence.** The black-cat gag is the only element that makes this a judgement call. Evidence: [asset manifest](../../../../output/day9-agentic-rag-video/assets/memes-manifest.json) and [reviewed cat frame](../../../../output/day9-agentic-rag-video/review/frames/reaction-found-the-meeting-notes-middle.png).

If avoiding even that judgement call matters more than preserving the exact approved preview, replace only the cat reaction with an existing non-AI live-action 2026 reaction. That would leave the voice and lesson unchanged and remove the only known AI-generated photoreal-texture clip. It would still be a visual revision, so the playbook requires showing the changed preview and obtaining a fresh render instruction before exporting it.

### Labels and the user's no-label request

Selecting `No` avoids an elective creator disclosure when the content does not meet YouTube's rule. It does **not** guarantee that no label appears. YouTube may automatically apply an AI label based on its internal detection, YouTube GenAI tool use, or C2PA metadata. Most detection errors can be changed to `No` in Studio, but labels tied to YouTube's own AI tools, C2PA metadata, or manual review cannot be adjusted. Source: [YouTube Help](https://support.google.com/youtube/answer/14328491?hl=en-GB) and [Understanding “How this content was made” disclosures](https://support.google.com/youtube/answer/15447836?hl=en).

If `Yes` is selected, YouTube says it adds a label. Its Help page says a player label **may** appear for photorealistic AI and a description label **may** appear for non-photorealistic or animated AI. A 27 May 2026 official announcement says disclosure labels for Shorts appear as a direct overlay. Treat placement as platform-controlled and do not promise suppression. Source: [Updates to AI content disclosure and labels — TeamYouTube](https://support.google.com/youtube/blog/424874071/updates-to-ai-content-disclosure-and-labels?hl=en).

## Shorts format, duration and copyright constraints

### Shorts classification

The approved video is 121.350 seconds at 1080×1920. YouTube classifies uploads made after 15 October 2024 with a square or vertical aspect ratio and a duration up to three minutes as Shorts on standard channels. This file is therefore eligible for Shorts classification. Source: [Understand three-minute YouTube Shorts — YouTube Help](https://support.google.com/youtube/answer/15424877?hl=en-GB).

### Current claim behavior is documented inconsistently

YouTube's newest dated rule says that, starting 24 September 2026, new Shorts longer than one minute but under three minutes with an active Content ID claim are no longer **automatically** blocked and may remain playable. “May” is not a guarantee: a Short can still be blocked, and a blocked Short is not monetizable until the claim is resolved. Source: [Understand three-minute YouTube Shorts](https://support.google.com/youtube/answer/15424877?hl=en-GB).

Other official Help pages and some English locales still show the earlier blanket statement that any active claim on a one-to-three-minute Short blocks it regardless of policy. Source showing the stale/conflicting wording: [Learn about copyright claims — YouTube Help](https://support.google.com/youtube/answer/6013276?hl=en-GB). Because the official documentation is not internally synchronized, rely on the actual upload's Checks/Restrictions result before publication and do not promise playability or monetization when a claim exists.

### Music

- “Sleepy Cat” is an externally mixed track, not music added through YouTube's Shorts Audio Library. Off-platform music can receive a standard Content ID claim even when the uploader has a licence.
- The retained Mixkit licence record allows YouTube and social-media video use and says to send claim details to Mixkit if a claim occurs. It does not guarantee that Content ID will remain clear. Source: [Mixkit Stock Music Free License](https://mixkit.co/license/modal/musicFree/) and the retained `day5-license-record.json` cited by the production playbook.
- YouTube's in-product Shorts Audio Library generally permits up to 90 seconds of many songs in a three-minute Short, with some tracks limited to 60 or 30 seconds. YouTube Audio Library royalty-free tracks should not receive a Content ID claim. Those rules do not convert the separately licensed Mixkit bed into Shorts-library music. Source: [Understand three-minute YouTube Shorts](https://support.google.com/youtube/answer/15424877?hl=en-GB).

### Five reaction clips

All five trims are silent, but silence only removes their audio streams; it does not prevent visual matching, manual claims or copyright removal requests. The project's own [meme production record](../meme-production.md) says publication rights remain unknown for all five clips and specifically flags the black-cat source as a derivative upload with unclear rights. Public availability and brevity do not establish clearance.

The exact upload can therefore receive claims from the film trailer, brand campaign, game capture, anime trailer or derivative cat footage. Review every Studio check and claimant before publishing. YouTube says a Content ID claim is different from a copyright strike; dispute only when confident the necessary rights exist, because a claimant can follow an invalid dispute with a removal request. Source: [Learn about copyright claims — YouTube Help](https://support.google.com/youtube/answer/6013276?hl=en-GB).

## Upload handoff checklist

1. Confirm the uploaded file is the approved revision 9 / audio 10 export: 121.350 seconds, 1080×1920, 60fps.
2. Confirm it appears as a Short and processing reaches HD.
3. Enter the proposed title, description and 12 tags; do not add a blog URL.
4. Set the Day 8 related video and retain the observed series playlist spelling.
5. Under Attributes, answer `AI use — No` only if the uploaded file matches the exact assessed preview. Record any automatic label separately; do not claim it can be suppressed.
6. Wait for and inspect copyright/Checks results. Record each claimant, matched segment, policy and territory. Do not treat “may remain playable” as claim clearance.
7. Reopen Studio after saving and verify title, description, audience, playlist, related video, cover, language, category, AI-use answer and intended visibility.
8. After publication, open the public Short and verify playback, audio, captions, duration and public visibility. Save the real URL and compact proof.
9. Keep the pinned comment as a draft until the user separately authorizes posting it.

