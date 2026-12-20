# MCP Explained: Build and Deploy a Server for Your API

Date/status: **4 November 2026 — revision 7 published on YouTube, companion repository published and blog saved as a draft. See [current publication and evidence](README.md).**

User request: a standalone, longer phone-format video covering what MCP is, using an existing server, building a server around an API, production operation, advantages, disadvantages, alternatives, and product distribution through ChatGPT. The agent will eventually handle implementation, genuine screen recordings, voiceover and editing. The user will provide sound-pack guidance later. Current outcome: the user later explicitly requested YouTube publication. R7 is published, with a tested public companion repo and a matching blog draft. Future revisions remain governed by the standing preview-first instruction.

## Intent

Help a developer or technical product founder answer: **Should this product expose MCP, and how can its team ship the integration responsibly?** Use one continuous support-ticket example from API request to authorized model tool call to persisted result. Give beginners the mental model before implementation; retain enough operational evidence to be useful to working engineers.

This project is standalone. No Day N label, next-day promise or series CTA. The existing Day 10 comparison and publication records remain historical work, not this film's script or template.

## Confirmed requirements and proposed choices

| Item | Decision and provenance |
| --- | --- |
| Format | User: longer vertical phone format, not a YouTube Short. Proposed master: 1080×1920, 30fps. |
| Length | Proposed 24–28 minutes; chapter map budgets 26 minutes. Actual runtime is 18:16.800 after the 4 November request for sentence pauses. The prior continuous R5/R6 runtime was 17:12.667. The earlier 21:43 pause-treated revision is archived. |
| Audience/language | Proposed: developers and technical founders; conversational English, following current narration defaults. |
| Subject | User: MCP A to Z, hands-on local setup, existing-server use, API adapter, production operation and distribution. |
| Editor | Proposed interpretation of “FrameGen by HeyGen”: **HyperFrames by HeyGen**, confirmed by first-party research and the previous project. Route: general-video because this is long and combines real recordings with explanation. |
| Narration | Apply the approved 25 October voice profile, local Qwen3-TTS/MLX Audio, natural speed/pitch. Reference and approved-sample hashes verified during planning. 24 approved complete teaching passages remain the source. Latest user override: add short sentence stops while preserving fast delivery. Revision 7 inserts 211 quiet-boundary pauses (64.107 seconds), preserves existing long gaps and resyncs all pictures/captions; no tempo/pitch change or isolated-word repair. ASR minimum agreement 0.9405; user approved the new opening delivery. Full-track review remains pending. |
| Demo | Proposed small support SaaS: real persisted synthetic tickets; list, retrieve and create tools. Dedicated demo deployment with production controls. No real customer information. |
| Sound | User will supply guidance/pack. Reserve a cue list; final effect selection remains pending. User explicitly requests the same Sleepy Cat Shorts bed quietly throughout; it is included in the single audio master. |
| Current authorization | User: “start working on it then, create the full video.” Implement, test, record, narrate and edit the accepted plan. Keep language simple, explain terms before use, stay on MCP and the same support-ticket example, highlight tutorial actions, and use restrained voice effects. |
| Delivery authorization | User explicitly requested YouTube publication of the current video. R7 was exported and published; public playback and saved visibility are verified. Public MCP directory submission remains separate. |

## Defaults check

These are planning decisions, not claims of completed audiovisual checks. See [production workflow](../../video-production.md), [troubleshooting](../../troubleshooting.md) and [production plan](PRODUCTION-PLAN.md).

| Rule | Applied / user override / not applicable | Evidence or exception |
| --- | --- | --- |
| Captions | Applied to planned edit | Full English captions, white words/cyan current word, transparent background, stable lane, at most two lines. Canonical script retains punctuation. Apply this familiar treatment to the long vertical film; keep captions outside the active code. |
| Soundtrack and mix | Applied provisionally; user sound input pending | Same Sleepy Cat source, Shorts carve and quiet gain across the full master, with edge fades. No separate chapter voice effects in this revision. User sound-pack guidance remains pending for later effects. |
| Approved voice and timing | Applied to plan | Shared voice profile and two audio hashes checked. All 24 new passage takes have acoustic word timing and ASR evidence (minimum agreement 0.9405). User approved the opening delivery. R7 mix −16.60 LUFS / −2.09 dBTP; source samples outside quiet-edge ramps are identical and complete listening remains for review. |
| Motion, sparse text and continuity | Applied to plan | Same support ticket, actor and tenant across explanation, request, backend and result. Real UI/code remains readable. No competing paragraph overlays. |
| Opening banner | User override | Standalone title only; no day numbering. |
| Preview before rendering | Applied | 55-scene interactive preview built at 1080×1920/30 fps, duration 18:16.800 in revision 7. The user later explicitly requested publication of this revision; its export and public upload are verified. Future edits require fresh review/authorization. |
| AI Engineering next-day ending | Not applicable | User explicitly chose a separate video. Proposed ending: a completed decision rule and reference-repo CTA. |
| Shorts opening/review | User override for length; useful methods applied | Outcome first, self-contained explanation and original evidence. Shorts retention figures do not establish long-form performance. |
| Thumbnail | Applied with format adaptation | Propose existing charcoal/warm-white/cyan styling without Day N; landscape YouTube thumbnail plus portrait title artwork. Actual publishing surface needs later verification. |
| Post-upload cleanup | Applied after verified publication | See `output/mcp-production-guide/publication/cleanup.json`; required source recordings and dependencies are retained. |

## Script and opening

Selected architecture/comparison axis: **reuse the same permitted product capabilities across compatible AI clients, versus a direct integration owned by one application.** MCP and function calling can work together; MCP does not replace the backend API, authorization or deployment.

Three proposed opening options:

| Option | Spoken draft | First frame | Essential graphic words |
| --- | --- | --- | --- |
| A — recommended | “MCP gives AI apps a standard way to use tools and data. Here is a support assistant using it to create a real ticket. Let's build the server behind that.” | Genuine later-captured tool call, confirmation and persisted ticket ID; exact wording updated after the demo works. | MCP → your API |
| B | “A team already has an API. Why would it add an MCP server?” | Existing REST request becomes a call from an AI client to the same backend. | API / MCP |
| C | “An AI can request this ticket. It must not be allowed to read another customer's tickets.” | Successful permitted lookup followed by an actual denied cross-tenant request. | Allowed / denied |

All hook text is provisional. Establish the definition and payoff within the opening, then explain who proposes → validates/authorizes → executes → returns. End with a usable selection rule before a short, standalone CTA.

## Assets and recording

- [Voice profile](../../../output/shared/voices/neeraj-2026-10-25/profile.json): cloning input `reference.wav`; listening target `approved-sample.wav`. Preserve both.
- New real footage required: trusted local-server installation; local MCP Inspector connection; actual terminal/editor changes; API requests; ChatGPT OAuth and tool calls; another compatible host; negative tests; deployment health and redacted operational evidence.
- User sound pack: not received. Keep success, denial, chapter-change and UI cues as editorial placeholders.
- Synthetic support tickets must be labelled as sample data. Executed screens are real; mechanism graphics are explanatory diagrams. A fictional product is not a customer case study.

## Audience review and boundaries

The [21 October audit](../../series/social-reach-audit-2026-10-21/README.md) supports testing clearer practical openings and original demonstrations, with substantial sample/format limits. Its findings are not long-form benchmarks. This project uses an early working outcome, phone-readable steps and one transferable decision. No new Google Trends, channel search-demand or competitor-retention measurements were obtained; titles are editorial proposals.

Show advantages with the same tools in two hosts. Show disadvantages through permissions, failures, latency/operational cost and support variance. Treat the “App Store moment” as a distribution analogy; MCP does not guarantee new users, recommendation placement or better model/backend speed.

## Sources, delivery and evidence

- [Full production plan, chapter map, recording list and estimates](PRODUCTION-PLAN.md).
- [OpenAI, publishing and editing research](research/openai-and-publishing.md).
- [MCP protocol and production research](research/mcp-protocol-and-production.md).

Production evidence: the runnable reference passes 16 integration tests; Keycloak sign-in/consent works in Inspector; schema migration, fresh bootstrap, non-root image, backup restore and a stated local workload were checked. The 17:12.667 narrated edit has real recordings, selected native-editor code, sparse diagrams, captions and one measured voice/music master. Runtime/layout/contrast checks and phone sheets are retained. Both Vercel services are deployed with Neon PostgreSQL 18 and isolated Auth0 discovery. Eleven live checks passed, including tenant isolation and read-only write denial. Real Auth0 sign-in and refresh now work in Inspector. Actual hosted calls returned Acme T104, denied Northstar T204 and enforced a list limit of two. The company-claim Action is deployed and bound. The private ChatGPT app returned the same real T104 fields. A fresh sign-in without a company assignment was denied; Acme metadata was restored and recovery verified. Genuine ChatGPT and Inspector recordings now replace the three hosted placeholders in revision 6. The approved master and captions remain unchanged. ChatGPT write confirmation is not verified. An initial 5508 ms backend-unavailable result and the nullable-cursor portability warning are retained as limits. R7 export and YouTube publication are now verified; see the current episode README. See [hosted evidence and remaining work](../../../examples/mcp-support/HOSTED.md) and the visual/audio [REVIEW.md](../../../output/mcp-production-guide/REVIEW.md).

## Production direction confirmed by user

Use one continuous support-ticket story. Explain a term before relying on it. Finish each action and show its result before the next concept. Avoid unrelated jokes, digressions, jargon lists and repeated summaries. Real screen recordings must use visible cursor movement, selected code/controls and restrained focus zooms. The latest voice override keeps natural speech with quiet music and no chapter voice effects; later sound cues await the user pack. The promised sound pack is still pending; use licensed library cues provisionally. HyperFrames 0.8.197 initialized in `output/mcp-production-guide`; the refreshed workflow folds the retired general-video guidance into HyperFrames references. Usage reporting returned unknown.


## Latest audio and visual overrides — 29 October

The repeated explanatory/source footer, persistent chapter guide, overlines and duplicate headings are removed. Main topic headings clear after 3.2 seconds. Genuine VSCodium recordings establish the editor before framing actual selections. Diagrams include distinct discovery, identity and API-credential paths. OAuth returns the token to the client before presentation to MCP. The recap follows T104 → prepared follow-up → T316 with a clear same-handle retry loop.

Narration revision 5 is complete: 24 new teaching passages in the approved voice, one continuous voice/music master, no inserted sentence silence, word splices, tempo/pitch changes or chapter voice effects. Three-millisecond passage-edge ramps remove decoder clicks without changing timing. Full master: 17:12.667, −16.56 LUFS / −2.05 dBTP, LRA 3.9. The user approved the opening delivery. The complete audio and updated interactive video are ready for review; no composed-video export is authorized.

The user approved a one-day Vercel demo-team token and completed email verification. It is saved outside the video project and successfully deployed the two services. Public endpoints are `https://mcp-support-api.vercel.app` and `https://mcp-support-server.vercel.app/mcp`. Auth0 has the exact API audience, short access-token lifetime, explicit consent, and manual CIMD support with dynamic registration disabled. Both approved OAuth clients now have the two ticket scopes, bounded rotating refresh access and no management permissions. The private ChatGPT connection was created; its first login revealed the required domain-level synthetic database setting. The user separately approved it, and promotion is saved and verified after a reload; it also applies to future third-party apps in this tenant. The human created Maya's password and completed Inspector sign-in. Maya has admin-assigned Acme metadata; the resource-scoped company-claim Action is deployed and live. Real OAuth/refresh and scoped hosted Inspector reads are verified. The private ChatGPT CIMD login and T104 read now work. A fresh missing-company login was refused; Acme was restored and recovery verified. Both real source recordings are captured and integrated in scenes 44–46. No ChatGPT write-confirmation claim is made. Current hosted details are in [HOSTED.md](../../../examples/mcp-support/HOSTED.md).
