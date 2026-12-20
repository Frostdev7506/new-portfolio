# Standalone MCP tutorial — production plan

25 October 2026. **Proposal, not a completed implementation.** [Brief](BRIEF.md) records the user's requirements and default overrides. Current deliverable is this plan; future implementation, capture and editing follow it after the user moves the project into production.

## Recommendation and payoff

Create one **24–28 minute, 9:16 tutorial**, with a 26-minute working budget. Working title: **MCP Explained: Build and Deploy a Server for Your API**. Open with the finished integration, then teach the mental model and rebuild the path. The viewer leaves with a runnable reference project, a tested deployment procedure and a rule for when MCP earns its operational cost.

Keep the main narrative on one fictional support SaaS. A support agent asks for open tickets, reads one ticket and creates an internal follow-up. The same backend enforces permissions when used through REST or MCP. Demonstrate a second client with the same server. A separate short local-server installation establishes how viewers use an existing MCP integration.

“A to Z” means a complete practical path and an honest map of the remaining protocol. It does not promise a line-by-line treatment of every optional extension. Explain tools, resources, prompts, versioning and transports in the film. Put elicitation, tasks/extensions and migration detail in the companion reference. Identify roots, sampling and protocol logging as deprecated in the current revision rather than teaching them as preferred new-build features.

## Working chapter map

Times are editorial allocations; new recording determines final timing.

| Time | Viewer question and content | Picture/evidence |
| --- | --- | --- |
| 00:00–00:45 | What is MCP, and what will this enable? One-sentence definition and finished payoff. | Actual successful lookup and approved ticket creation, then persisted result. Capture this opening after implementation. |
| 00:45–03:00 | Why add MCP when an API already exists? Standard interface, discovery and reuse; no claim it replaces APIs or upgrades model intelligence. | Same support API behind two compatible clients; one ticket stays identifiable. |
| 03:00–05:00 | How does a request travel? Host/client/server, per-request version/capabilities, discovery/call/result; tools versus resources versus prompts. Brief modern/legacy distinction. | Sparse causal graphic intercut with real Inspector messages. No legacy initialize handshake presented as the current protocol. |
| 05:00–07:00 | How is an existing server installed and used locally? Protocol versus package; trusted source; scoped access; stdio versus remote HTTP. | Version-pinned official local server in a seeded scratch directory, one real call and result. No global “install MCP” command. |
| 07:00–12:00 | How do we expose our API? Show the API first, install the official TypeScript SDK, register narrow tools, validate arguments and map structured results/errors. | Genuine terminal/editor/Inspector footage. Show one complete tool, then read/create contracts; add the prepare/commit safety step in hardening. Complete commands available in the repo. |
| 12:00–18:00 | What makes this ready to operate? OAuth and tenant authorization; safe writes, idempotency, bounded work, logging, failure behavior. | Real login; denied wrong-scope/cross-tenant calls; invalid input; persisted write and duplicate retry; controlled upstream failure. Cover operational controls using actual code/test evidence. |
| 18:00–21:00 | How does the deployed server work in ChatGPT and another host? Deploy the same build, configure a stable HTTPS endpoint and OAuth, connect and repeat the scenario. | Deployment health; real consent/call/result; second host. Private testing is labelled separately from directory publication. |
| 21:00–23:00 | When should we choose MCP? Benefits, disadvantages and alternatives, evaluated consistently. | Decision table using this same task and integration boundary. Show measurements only if collected. |
| 23:00–25:00 | Can this help people discover a product? Explain current OpenAI packaging/submission, optional MCP Apps UI, listing prerequisites and the growth hypothesis. | Current official documentation and, if available, the real draft flow. No fabricated approval, public listing or downloads. |
| 25:00–26:00 | What should a developer ship next? Recap selection rule, operating checklist and source project. | Saved checklist and final working result. A concise repo CTA, no next-day card. |

Narration target: approximately **2,800–3,300 words**, plus visible reads, real actions and pauses. This is a planning estimate, not a duration measurement. If the story grows, edit repetition or extend within the agreed long format; do not accelerate the approved voice to hit a clock.

## Reference implementation to build

Proposed stack: TypeScript on a supported Node LTS; official stable MCP SDK v2; a small HTTP API and MCP adapter; schema validation; PostgreSQL persistence; a managed OAuth/OIDC provider; containerized deployment. The official release page observed during research lists SDK core/server/client 2.4.0; verify exact compatible packages again before installation. Choose the provider and host against existing account access and a tested compatibility check before recording. Use SDK-supported HTTP primitives and existing libraries rather than implementing JSON-RPC or OAuth cryptography ourselves. Pin actual package/container versions and retain lockfiles.

Keep this example separate from the portfolio app and its existing uncommitted work. Proposed future source root: `examples/mcp-support/`; edit root: `output/mcp-production-guide/`. Do not initialize HyperFrames in this nonempty playbook folder.

| Product capability | API operation | MCP tool | Important boundary |
| --- | --- | --- | --- |
| List relevant tickets | GET /tickets | list_tickets | Server derives tenant from identity; bounded page size/cursor and validated status filter. |
| Read a ticket | GET /tickets/:id | get_ticket | Check ownership and scope for that exact object; caller-supplied ID grants no access. |
| Prepare an internal ticket | Draft preparation, no ticket creation | prepare_ticket | Validate proposed fields; issue an opaque expiring draft handle bound to principal, tenant and normalized payload. Return the exact preview. |
| Create the prepared ticket | POST /tickets | create_ticket | Accept the draft handle, enforce write scope and explicit user intent/host confirmation, and atomically persist/replay its result. No email, payment, cancellation or external message. |

Separate the model's business arguments from authenticated identity and internal operation metadata. Never accept a model-supplied tenant as authorization. Do not forward an incoming MCP token to a different upstream audience. Keep the API private behind the adapter with a least-privilege service credential and independently enforced user/tenant policy, or use a properly audience-bound delegated-token design if the chosen provider supports it. Specify and test the chosen trust path before calling it complete.

For write retries, distinguish a retry of one operation from a second intentional creation. Use the server-issued draft handle as the stable operation identity: `prepare_ticket` validates/binds the exact proposed payload, then `create_ticket` commits that handle. Persist the ticket and replay record under a unique principal/tenant/draft constraint in one transaction. Reject expired or cross-user handles and changed payloads; replay an already committed handle without creating another ticket. Do not rely on the model to invent idempotency keys. A new intentional creation uses a new draft. This guarantees replay safety for the same handle, not universal exactly-once behavior if an agent starts a fresh plan. Generic MCP clients do not supply backend confirmation automatically: verify the chosen host's approval UX and require an authenticated server-side confirmation step for any future consequential operation the host cannot safely gate. The tutorial's only write creates an internal synthetic ticket.

Current protocol baseline: **2026-07-28**. Its core is per-request/stateless, with no initialize handshake or protocol session ID; Streamable HTTP uses one POST endpoint with JSON or request-scoped SSE responses. Use this model for the new adapter and keep business records/idempotency outside process memory. Before choosing integration commands, record each target host's supported protocol revision and OAuth behavior. Use the SDK's supported legacy compatibility mode where required; add a separate legacy transport only if an observed client needs it. Describe session/initialize behavior as legacy. The fetched OpenAI quickstart still shows v1 imports, so it supplies product-flow context rather than the package/import baseline. Stdio diagnostics go to stderr; protocol messages use stdout. See [current MCP research](research/mcp-protocol-and-production.md).

### What “production ready” must mean for this demo

The code is a **production reference for a defined workload**, not a blanket security or compliance certification. Use a dedicated deployed demo environment, synthetic records, two users/tenants and real persistence. Do not describe a public fake API, in-memory list, development tunnel or passing happy path as a production deployment.

Before the film makes a readiness claim, retain evidence for these controls:

| Area | Implement and verify |
| --- | --- |
| Identity | OAuth discovery/consent, exact callback registration, PKCE where applicable, issuer/audience/expiry validation, scoped access, refresh/revocation behavior and a working chosen client-registration method. |
| Authorization | Per-call/per-object ownership checks and an explicit cross-tenant denial. Session ID and model instruction are never authorization. |
| Network | TLS, appropriate Host/Origin validation, localhost binding for local listeners, restricted CORS only where needed; trusted upstream allowlist rather than arbitrary model-supplied URLs. |
| Untrusted content | Treat ticket bodies/tool text as data; minimal returned fields, no credentials/internal traces in model output; a prompt-injection scenario and its limited protections. No claim that escaping text solves prompt injection. |
| Tool contracts | Narrow names/descriptions, schema bounds, deterministic error shapes, structured output and accurate annotations; annotations advise clients rather than enforcing permissions. |
| Reliability | Request timeouts, cancellation where supported, bounded pagination/output, per-principal limits, safe read retries, durable write idempotency and sanitized upstream errors. Multi-instance controls must not depend on a process-local counter. |
| Operations | Secret manager/env boundary, redacted structured logs and server-side request correlation, latency/error metrics, health/readiness, graceful shutdown, pinned build, CI, database migrations/backups/restore and a documented rollback. |
| Scale | One defined concurrency test, resource bounds and measured p50/p95/error rate for this environment. State the workload and limits; no universal speed/cost comparison. |

Record baseline integration checks before adding MCP, then run the same assertions through MCP. Choose meaningful tests around the above risks, not tests that simply mirror SDK registration code. Scope engineering work using the relevant Matt Pocock guidance; use its TDD workflow when implementing the risky authorization/idempotency paths.

### Evidence scenarios

1. Allowed user lists only their tenant's open tickets.
2. A chosen ticket is read; irrelevant data is absent.
3. Creation produces a real persisted ID and survives service restart.
4. Retrying the same write operation returns the same ticket, without duplication.
5. A second intentional creation is treated as a separate action.
6. Missing/expired/wrong-audience token is rejected; insufficient scope is denied.
7. Another tenant's ticket cannot be read or modified.
8. Invalid arguments are rejected before upstream work.
9. Upstream timeout and rate-limit cases produce a safe useful result, not fabricated success.
10. Malicious instructions inside a ticket do not grant tools, identity or extra data access; record actual host behavior and residual limits.
11. Same tool contracts succeed in Inspector and two chosen AI hosts, subject to their actual feature support.
12. Deployment/restart, health, rollback and database restore procedures have real test evidence.

The narrative can show representative cases; the reference repository retains the complete results. Do not put all logs or test detail on the phone screen.

## Comparisons and claims

| Choice | Good fit | Cost/limitation to explain |
| --- | --- | --- |
| Direct REST/GraphQL + function calling | One controlled application, a few known product operations, exact custom orchestration. | App owns tool schemas, execution/auth and each integration. Function calling can still be used with MCP. |
| MCP | Reusable discoverable tools/context across compatible hosts and a product integration surface. | Extra server and trust boundary, host differences, discovery/context overhead, network latency and operational/security work. |
| OpenAPI-generated tools | An existing API spec can accelerate adapter creation. | Requires an execution/auth layer and curated model-facing operations; a spec alone is not a running agent integration. |
| CLI/SDK or code sandbox | Developer workflows or flexible code execution over trusted libraries. | Different permissions/runtime risks; not a universal substitute for an end-user MCP integration. |
| RAG | Search and ground answers in relevant documents. | Retrieval architecture, not an action protocol; retrieval can itself be exposed through MCP. |
| Agent-to-agent protocol | Coordination/delegation between agents. | Different boundary from exposing product tools; can coexist with MCP. Brief mention only. |

Compare reuse, control, compatibility, operational burden, latency and cost on the same support workflow. Avoid broad “MCP is faster/cheaper/more secure” claims. If we include latency, compare direct API and MCP calls against the same backend and conditions; distinguish transport time from model/tool-selection time. A small demo benchmark is not evidence of generalized superiority.

Business framing: a useful integration may place product capabilities in users' existing AI workflow. Directory discovery can add an acquisition surface. “App Store moment” is the narrator's analogy, not evidence of guaranteed adoption or the same economics as Apple's store. Public acceptance is separate from endpoint functionality. Track qualified connections, completed tasks, repeat usage and product conversions if later authorized; no monitoring is scheduled by this plan.

## Screen-recording plan

I will prepare and run the real demo, capture browser and native terminal/editor footage, retain clean source takes and assemble the edit. Browser-only captures can use the installed agent-browser recording capability. Native screen capture needs a tested recorder and macOS screen-recording permission; this is not verified yet. If the OS displays a permission dialog, that local system step may require the user. Login/2FA, identity verification and ownership of a deployment/domain remain account-dependent.

Use a dedicated demo workspace, hide notifications, remove secrets before capture and use synthetic account labels. Record setup once from a clean checkout so instructions are reproducible. Do a **15-second capture and phone-size readability test** before a long session. Retain terminal output and requests alongside source footage. Re-run failed takes; do not synthesize successful terminal output or stage an unexecuted UI as proof.

| Shot | Source and required result | Intended edit |
| --- | --- | --- |
| R01 | Prerequisites/clean checkout, versioned install, successful start | Exact command visible, waiting clearly cut rather than portrayed as instantaneous. |
| R02 | Official filesystem server, isolated fixture directory, compatible host call | Research observed filesystem package 2.0.1 as the fixed release; recheck advisories/pin before install. It is write-capable: show only a permitted read and explain host approvals versus process privileges. |
| R03 | Existing support API and persisted sample records | Establish the backend before wrapping it. |
| R04 | Tool registration/schema/handler, then Inspector tools/list and tools/call | Show one complete tool; reveal differences for the other two. |
| R05 | OAuth login/consent and allowed read | Secret-free capture, full actor/control chain. |
| R06 | Cross-tenant/scope denial and invalid-input response | The failed request and actual backend result stay visible together. |
| R07 | Create, persistence check, retry and restart | One operation identity/ticket ID makes the result verifiable. |
| R08 | Controlled upstream failure and injection example | Explain residual risk without a fake “secure” stamp. |
| R09 | Build/deploy/health and configured HTTPS endpoint | Link the deployed revision to the tested source. |
| R10 | ChatGPT tool call and second compatible host | Same backend/data/contract; observe client differences. |
| R11 | Current directory requirements/draft surface | Explicitly distinguish draft, submitted, approved and public. Record only states actually reached. |

Capture with large source fonts and a narrow working window. Prefer a native portrait/narrow viewport for browser UI and a single code pane for editor footage. When a consent page or two related panes need width, capture at high resolution and deliberately reframe; do not squeeze a complete desktop into a portrait rectangle. Essential code should read at a 360px-wide phone preview. Keep full commands in the reference README for copying.

Record 2–3 seconds of handles around key actions. Preserve source speed and real latency in evidence; the edit may remove waits with an honest cut. Use annotation overlays only to point at existing facts. Keep captions in a stable lower lane above player controls and out of code/consent controls; validate in the actual preview.

## Narration, sound and edit workflow

1. Implement and dry-run the demo; update the claims to match actual behavior.
2. Lock the chapter script and recording shot list. Capture the key results needed to prove the story.
3. Generate a 45–60 second technical pronunciation/style sample using the approved 25 October profile; check MCP, OAuth, JSON-RPC, stdio and Streamable HTTP. Continue with natural sentence/chapter takes after the sample is satisfactory.
4. Align captions to actual audio and edit genuine recordings around phrase/action cues. Keep the original narration takes and source-to-output map. No isolated word splices or forced speech speed.
5. Build in **HyperFrames by HeyGen**: one root, chapter subcompositions, real video clips, sparse causal graphics, one caption track and separate narration/music/effects tracks. Check the actual installed CLI, usage availability and pinned version during setup. No CLI installation/update is needed just to deliver this plan.
6. Integrate the user's sound pack when received. Map restrained effects to important UI action, success, denial and chapter handoff; retain source/license records. Duck music under speech and recheck after every narration/timing change. Keep complex code instruction passages quiet when that improves comprehension.
7. Review representative phone-size stills and then the complete interactive preview for legibility, teaching continuity, playback loading, sync, captions and subjective listening. Passing code checks or ASR is not a full watch-through.
8. Show the updated interactive preview to the user. Wait for review and explicit render instruction. Only then export that reviewed revision, verify encoded duration/decode/dimensions/audio and prepare any separately requested publication.

Proposed visuals: charcoal/warm-white/cyan continuity with earlier work, but a tutorial pace and no day banner. Limit cutaways to moments after an explanation lands. Prefer authentic code, Inspector and product results over stock AI footage. The final YouTube thumbnail uses the same palette in a landscape composition; portrait title art is a separate asset.

## Work estimate and order

These are effort estimates, not a scheduled background job or a promise of unattended execution. Assume one small API, an available OAuth/provider account, a controllable domain/deployment, one substantial review round and supplied sound guidance before final audio review.

| Stage | Focused effort | Completion evidence |
| --- | --- | --- |
| Research and technical/story design | 4–6 hours | Source notes, selected architecture, chapter/shot plan. Planning research is partly done. |
| API, MCP adapter, OAuth, deployment and tests | 12–18 hours | Reproducible local start, tested deployed revision, positive/negative test evidence. |
| Script and storyboard | 3–5 hours | Narration draft matches working demo; phone-first layouts. |
| Recording and pickups | 3–5 hours | Clean terminal/browser/editor source takes and capture log. |
| Voiceover generation and corrections | 2–4 hours | Approved-reference comparison, clean chapter stems and timing. |
| HyperFrames assembly, graphics, captions and sound | 10–14 hours | Complete interactive edit; supplied sound pack integrated. |
| Audiovisual QA and review fixes | 3–5 hours | Full preview review and documented corrections. |
| Total | **37–57 hours; reserve 40–60 hours** | Approximately **5–8 working days**, excluding account/review waits. |

Order: research → working tested implementation → dry run → final script/shot list → capture → narration → edit → complete preview review. Script structure/layouts can progress alongside the implementation; final technical wording waits for tested behavior. Sound sourcing can arrive later without blocking code or recordings.

An unfamiliar OAuth provider, hosting restrictions, capture permission issues or major script changes can add time. Public directory review is external and has no promised turnaround. Final render time is unknown until a permitted measurement on the chosen machine/settings; it is not included as a guaranteed duration or authorized by this plan.

## Deliverables and current limits

Future production deliverables: runnable reference source and lockfile; `.env.example` without credentials; README with tested commands, OAuth configuration, deployment/rollback and limits; canonical script; shot/capture log; original screen takes; approved-profile narration stems; captions/cues; editable HyperFrames composition; sound provenance; and an interactive preview. A downloadable source ZIP/repository link and chapter timestamps are prepared for the eventual description. Public repository creation, directory submission, export and video posting are later scoped actions.

Current checks: first-party sources read; repository defaults and prior MCP brief reviewed; installed executable paths observed for Node/npm, ffmpeg/ffprobe, agent-browser and Docker; voice files present and hashes match profile. A Docker executable does not prove its daemon runs. An existing HyperFrames project does not prove this new composition/capture works.

Not yet performed: server install/build/run, exact dependency selection, OAuth/account/region verification, native capture permission test, deployment, security/load/restore tests, recording, synthesis, full script, actual runtime measurement, UI/caption/listening review, render or upload. No claims of production readiness or acquisition uplift are established by this plan.

Planning verification: all local Markdown links resolve and code fences are balanced; scoped `git diff --check` passes. Repository-wide `npm run lint` fails with 24 errors and 573 warnings from existing generated video assets; all error-bearing files are the three existing `output/*/assets/gsap.min.js` copies. A separately executed `npm run build` fails because it cannot fetch Caveat, DM Sans and Newsreader from Google Fonts in this environment. No application code or generated vendor file was changed to address these unrelated checks. These results neither validate nor invalidate the future MCP implementation, which does not exist yet.
