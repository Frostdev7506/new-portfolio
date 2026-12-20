# MCP protocol and production research

**Report date:** 25 October 2026  
**Research scope:** current MCP protocol, official SDK/tooling, transports, production security, and a realistic demonstration architecture for a standalone vertical explainer.  
**Source policy:** primary sources only: the versioned MCP specification/documentation and official `modelcontextprotocol` repositories, plus the owning specifications/projects for concepts compared with MCP. OpenAI product/directory behavior is deliberately out of scope because the parent research track is verifying it separately.  
**Execution limit:** this was documentation research only. No server, package, authentication flow, deployment, or client connection was installed or run.

## Executive findings

1. The current protocol revision is **2026-07-28**, and it materially changes the mental model found in much MCP material written in 2024–2025. Modern MCP has no `initialize` handshake or protocol-level session. Every request carries its protocol version and relevant client capabilities; servers implement `server/discover`, although clients do not have to call it first. The handshake/session model is legacy (`2025-11-25` and earlier). ([versioning](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning), [release explanation](https://blog.modelcontextprotocol.io/posts/2026-07-28/))
2. MCP is a **protocol boundary between an AI host and external capability servers**, not a model, agent framework, database, API replacement, or security sandbox. A host creates one MCP client per MCP server; the server exposes typed primitives through JSON-RPC. MCP standardizes discovery and invocation; the host still decides what enters model context, when to ask the user, and which operations are permitted. ([architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture), [project security policy](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md))
3. The server primitives are **tools** (model-controlled executable operations), **resources** (application-controlled context data), and **prompts** (user-controlled reusable message templates). Capability advertisement is part of the protocol, but a target product may expose only a subset in its UX. Therefore the video must not promise that every MCP host renders prompts, resources, elicitation, notifications, or UI extensions; record the actual target-host behavior. ([server concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts), [client concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/client-concepts))
4. Use **stdio for the small local demonstration** and **Streamable HTTP for the production remote demonstration**. Current Streamable HTTP is a single POST endpoint; a response is JSON or request-scoped SSE. The old HTTP+SSE transport is deprecated and should appear only as migration history. ([stdio](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio), [Streamable HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http), [legacy client support](https://ts.sdk.modelcontextprotocol.io/v2/serving/legacy-clients))
5. The official TypeScript SDK **v2 is the stable line**. As observed on 25 October 2026, the current release page lists `@modelcontextprotocol/server`, `client`, and `core` **2.4.0**, with `@modelcontextprotocol/node` 2.1.2. Pin exact package versions for recording and save the lockfile; re-check releases immediately before implementation because this report does not freeze the registry. ([SDK repository](https://github.com/modelcontextprotocol/typescript-sdk), [2.4.0 release](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.4.0), [server package manifest](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/packages/server/package.json))
6. The production story should not end at “add OAuth.” It must show token audience isolation, per-tenant authorization inside every handler, untrusted tool/resource content, strict validation, bounded work/output, explicit write approval, and idempotency. MCP explicitly forbids accepting or transiting tokens not issued for the MCP server. ([authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices))
7. A truthful end-to-end demo is a **synthetic multi-tenant SaaS support-ticket service** with a real persisted sandbox database/API and a thin official TypeScript MCP adapter. The MCP server is not the data store. `list_tickets` and `get_ticket` are read operations; `create_ticket` is a separately authorized, approval-gated, idempotent write.
8. A rigorous definition, transport/version history, local demo, production adapter, authentication, security controls, Inspector evidence, and deployment evidence are unlikely to fit the original **18–22 minutes** without rushing. Current planning should use **24–28 minutes** or split the production hardening into a second piece. This is an editorial estimate, not a protocol fact.

## 1. Precise definition and flow

### Definition

MCP is an open client-server protocol for structured context and capability exchange between AI applications and external programs. The data layer uses JSON-RPC and defines discovery, typed primitives, notifications, errors, and per-request metadata; the transport layer defines framing, delivery, cancellation, and HTTP authorization. It explicitly does **not** dictate how the host uses an LLM or manages the provided context. ([architecture scope and layers](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture))

Use this concise spoken definition:

> MCP is a standard way for an AI application to discover and call external tools, read external context, and offer reusable prompt templates through a host-controlled client-server boundary.

Avoid “USB-C for AI” as the definition. It is a useful metaphor only after the precise definition, because USB implies much stronger physical and compatibility guarantees than MCP provides.

### Host → client → server → backend → model flow

The normative topology is:

1. The **host** is the AI application and user/control boundary.
2. The host creates one **MCP client** for each configured MCP server.
3. The client discovers server capabilities and primitives, either with `server/discover` and `*/list`, or by invoking a method and handling version support.
4. The host decides which definitions/context to make available to the model.
5. The model may propose a tool call. The **host/application**, not the model, validates policy and obtains any required user approval.
6. The MCP client sends a JSON-RPC `tools/call` request to the server.
7. The server authenticates and authorizes the principal, validates the arguments, and calls its real backend.
8. The server returns a typed result. The host decides how much of that result enters model context and how it is shown to the user.

The one-client-per-server relationship and local/remote execution distinction are documented in the [architecture overview](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture). The approval/policy steps are application responsibilities, supported by the specification's recommendation for human control over tool invocations ([tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)).

### Modern versus legacy lifecycle

| Concern | Modern `2026-07-28` | Legacy `2025-11-25` and earlier |
| --- | --- | --- |
| Opening | No handshake | `initialize` then `notifications/initialized` |
| Version/capabilities | Carried per request in `_meta` | Negotiated once during initialization |
| Discovery | Mandatory server support for `server/discover`; client call optional | Initialization result |
| Protocol session | None | `Mcp-Session-Id` on applicable HTTP versions |
| Server needs user/model input mid-request | `InputRequiredResult` / multi-round-trip retry | Server-to-client requests |
| Long-lived notifications | Explicit `subscriptions/listen` | Connection/session-era mechanisms |

Source: [versioning and compatibility](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) and [2026-07-28 release notes](https://blog.modelcontextprotocol.io/posts/2026-07-28/). Do not animate a legacy initialization exchange and label it “how MCP works today.”

## 2. Primitives and support variance

### Tools

Tools are named, schema-described executable operations discovered with `tools/list` and invoked with `tools/call`. They can query or mutate external systems. “Model-controlled” describes the intended interaction model, not authorization: the application should display exposed tools, make invocations visible, and use confirmations for operations. The 2026-07-28 tool list may vary by per-request authorization, but must not vary as hidden per-connection state. ([tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools))

### Resources

Resources expose URI-identified context such as files, database schemas, or application records. Clients discover and read them through resource methods; the host decides if/how they are incorporated. Resource list/read authorization remains a server responsibility. Resources are not inherently safe, trusted, small, or “RAG.” ([resources specification](https://modelcontextprotocol.io/specification/2026-07-28/server/resources))

### Prompts

Prompts are reusable message templates surfaced for explicit user choice, typically menus or slash commands, and retrieved by name. They are not the host's secret system prompt and are not automatically executed. Official TypeScript v2 describes them as templates clients invoke by name and surface directly to people. ([TypeScript SDK prompts guide](https://ts.sdk.modelcontextprotocol.io/v2/servers/prompts), [server concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts))

### Capability and product variance

- Protocol support is advertised; optional features and extensions are capability-dependent.
- Roots, Sampling, and Logging are deprecated in `2026-07-28`; do not teach them as preferred new-build primitives. Elicitation remains, using multi-round-trip results. ([client concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/client-concepts), [2026-07-28 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/))
- Official SDKs support tools, resources, prompts, and local/remote transports, but **host UX support is a separate fact**. ([SDK list](https://modelcontextprotocol.io/docs/2026-07-28/sdk))
- The target host must be recorded and tested for: remote auth, tools, prompts, resources, write approvals, result rendering, elicitation, and any optional MCP Apps UI extension. Do not infer product support from protocol support.

## 3. MCP compared without false equivalences

| Compared concept | What it is | Relationship to MCP | False equivalence to avoid |
| --- | --- | --- | --- |
| Model/function calling | A model/provider feature that emits a structured request matching supplied function schemas | An MCP host often translates discovered MCP tools into the model's tool/function format, then translates the proposed call back into MCP | MCP is not the model's tool-selection algorithm. Function calling alone does not define cross-host discovery, MCP transports, resources, or prompts. |
| REST/HTTP API | An application-facing network interface; REST is an architectural style | An MCP tool handler may call an existing REST API. Streamable HTTP is merely one MCP transport | MCP does not replace the underlying API, and an MCP endpoint is not “REST because it uses HTTP.” Current MCP messages are JSON-RPC POSTs. |
| OpenAPI | A formal description standard for HTTP APIs | OpenAPI may document/generate a backend client or be adapted into a tool catalog | OpenAPI describes HTTP operations; MCP defines AI-host/server discovery and interaction primitives. Conversion is an adapter, not identity. ([OpenAPI Initiative](https://www.openapis.org/)) |
| RAG | A generation architecture combining a model with retrieved non-parametric information | An MCP tool or resource can be one retrieval interface in a RAG system | MCP neither chunks, embeds, ranks, nor guarantees grounding/citations. Not every resource read is RAG. ([original RAG paper](https://arxiv.org/abs/2005.11401)) |
| CLI | A human/process interface to a command | A local stdio MCP server may be launched by a command and may wrap a CLI internally | stdio MCP is structured JSON-RPC over process streams; it is not arbitrary shell access, and a CLI does not become MCP without an adapter. |
| A2A | A protocol for discovery, messaging, task management, and collaboration between independent agent systems | A2A and MCP can coexist: an agent might use MCP for tools/data while collaborating with another agent over A2A | MCP servers are not automatically autonomous agents; A2A is not a replacement transport for MCP tools. ([A2A specification](https://a2aproject.github.io/A2A/latest/specification/)) |

Function calling and REST details are intentionally kept vendor-neutral here. Any OpenAI-specific current behavior belongs in the separate parent report.

## 4. Transports

### Local stdio

The client launches the server as a subprocess; JSON-RPC messages are newline-delimited on stdin/stdout, while logs belong on stderr. The process normally has the privileges and environment of its launcher. Stdio reduces network exposure but provides **no sandbox**. ([stdio specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio), [local server security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security))

Use stdio when the capability and data are local, the host controls process lifecycle, and the executable can be tightly pinned and isolated. Never imply that “local” means safe or that stdio auth uses the remote OAuth flow; the authorization spec says stdio should retrieve credentials from the environment rather than apply the HTTP authorization profile. ([authorization scope](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization))

### Remote Streamable HTTP

For `2026-07-28`, the server exposes one MCP endpoint such as `/mcp`; every request/notification is its own POST. A request returns either one JSON object or a request-scoped SSE stream for progress/related notifications followed by the result. Long-lived changes use `subscriptions/listen`. There is no standalone GET event endpoint and no MCP session ID in the modern era. ([Streamable HTTP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http))

Production requirements include HTTPS, `Origin` validation, correct `Host`/proxy configuration, authentication, request size limits, and ordinary HTTP operational controls. The spec requires validating a present `Origin` and recommends localhost-only binding for local HTTP servers.

### Legacy HTTP+SSE

The 2024-11-05 HTTP+SSE transport used a long-lived SSE endpoint for server-to-client messages and a separate POST endpoint for client-to-server messages. It was replaced by Streamable HTTP in 2025-03-26 and deprecated with a one-year off-ramp in 2026-07-28. Use only when a real legacy client requires it, isolate it behind a compatibility route/package, and plan removal. ([Streamable HTTP history](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http), [TypeScript legacy-client guide](https://ts.sdk.modelcontextprotocol.io/v2/serving/legacy-clients))

## 5. Official TypeScript SDK and Inspector status

### SDK status observed 25 October 2026

- TypeScript is a Tier 1 official SDK. ([official SDK table](https://modelcontextprotocol.io/docs/2026-07-28/sdk))
- The repository states v2 is the stable line implementing `2026-07-28`; v1 is legacy and receives fixes/security updates for a limited transition period. ([repository README](https://github.com/modelcontextprotocol/typescript-sdk))
- Release page observation: `@modelcontextprotocol/server`, `@modelcontextprotocol/client`, and `@modelcontextprotocol/core` 2.4.0; `@modelcontextprotocol/node` 2.1.2. The server package requires Node `>=20`. ([2.4.0 release](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.4.0), [manifest](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/packages/server/package.json))
- Engineering rule: pin exact compatible versions across all official MCP packages and save the lockfile. Re-check any framework adapter version and its auth middleware together; do not copy a v1 `@modelcontextprotocol/sdk` tutorial into a v2 project.

**Uncertainty:** package registries and docs can move after this report date. Before recording, verify the exact npm versions, Node engine, v2 import paths, handler API, and the selected HTTP adapter's audience-validation option against the pinned package sources. Do not narrate “latest” as a durable fact.

### Inspector

The official Inspector is the reference development tool. Current docs describe one `@modelcontextprotocol/inspector` package with Web, CLI, and TUI modes, modern/legacy negotiation, and Node 22.19+ for the Inspector itself. It can connect to local stdio or remote HTTP, list tools, invoke tools, and show protocol traffic. ([Inspector docs](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector), [Inspector repository](https://github.com/modelcontextprotocol/inspector))

For the video, use Inspector evidence for protocol discovery, schemas, read calls, validation failures, write call result, and modern request metadata. Do not call Inspector a production client, and do not expose its launch token, OAuth tokens, secrets file, terminal history, or real tenant data in screen capture.

## 6. Production security model

### Normative MCP/OAuth requirements

These are protocol requirements or explicit official guidance, not optional “tips”:

- HTTP authorization is optional to MCP in general, but if implemented it follows the MCP OAuth profile. A protected MCP server acts as an OAuth resource server. ([authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization))
- Clients include the `resource` parameter; servers validate that the access token was issued specifically for that MCP resource/audience. Authorization belongs in the `Authorization: Bearer` header on every HTTP request, never the query string.
- The server must reject invalid/expired tokens with 401 and insufficient permission with 403.
- The server must not accept or transit a token intended for another resource. If it calls an upstream API, it uses a separate credential/token issued for that upstream resource. ([authorization token handling](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [security token-passthrough section](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices#token-passthrough))
- Streamable HTTP servers validate `Origin`; local HTTP should bind to loopback, and connections should be authenticated. ([Streamable HTTP security](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#security--endpoint))
- Tools should remain visible to the user and sensitive operations should provide a human denial/confirmation path. ([tools interaction model](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#user-interaction-model))

### Required engineering controls for this demo

The protocol does not supply these automatically. They are our production design:

1. **Tenant and object authorization:** derive `tenant_id`, `user_id`, and granted scopes/roles only from the verified token. Add `tenant_id = principal.tenantId` to every ticket query. For `get_ticket`, authorize the specific record after lookup; for `create_ticket`, require a write scope/role. Never accept `tenant_id` as a model-controlled argument.
2. **Prompt-injection containment:** ticket subjects and bodies, tool descriptions, resource content, and server guidance are untrusted data. The local security guide explicitly notes prompt injection/tool poisoning and cross-server influence. Keep data clearly labeled, do not treat ticket text as instructions, minimize what is returned, and enforce every action in deterministic code regardless of model text. ([local security guide](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security))
3. **Schema and semantic validation:** strict object schemas; reject unknown fields; length/enumeration/format limits; normalized pagination; allowed status/priority values; no dynamic SQL, template execution, arbitrary URLs, file paths, or shell commands. Validate again in the domain/API layer even if the SDK validates JSON Schema.
4. **Secrets:** environment/managed secret store, least-privilege service identity, rotation, and redaction. Never return or log bearer tokens, cookies, connection strings, prompt/system text, or raw stack traces. Stdio children inherit environment variables, so pass a minimal allowlist rather than the entire parent environment.
5. **Bounded work:** cap request body, ticket body, page size, output records/bytes, upstream timeout, total handler deadline, retries, concurrency, and rate per principal/tenant/IP. Propagate cancellation where practical. Return a stable error rather than dumping a large backend response.
6. **Write approvals:** classify `create_ticket` as a write in host UX and require user confirmation showing the exact normalized title/description/priority. Host approval is a usability/control layer, not the authorization boundary; the server still checks write scope and tenant policy.
7. **Idempotency:** the proposed demonstration uses `prepare_ticket` to validate a payload and issue an opaque expiring handle bound to its principal/tenant. `create_ticket` commits that handle and atomically persists its replay result. An identical retry returns the original result; altered, expired or cross-user drafts are rejected. A second intentional creation gets a new draft. This guarantees replay safety for one handle, not exactly-once execution of an agent that invents a fresh plan. Do not ask the model to invent reliable keys or generate a new key inside every handler attempt. Generic MCP does not automatically supply this business guarantee or authenticated backend confirmation. Idempotency does not replace approval or authorization.
8. **Origin/host and network:** explicit production host/origin allowlists, TLS, reverse-proxy header normalization, no wildcard credentialed CORS, and private egress by default. OAuth discovery URLs need SSRF controls (HTTPS, redirect re-validation, private/link-local IP blocking and DNS-rebinding-aware resolution) as described in the official [security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices#server-side-request-forgery-ssrf).
9. **Auditability:** structured audit event for auth outcome, tenant/principal, tool, request/correlation ID, idempotency key hash, result status, latency, and approval evidence reference; never store sensitive ticket bodies or tokens by default.
10. **Safe errors:** distinguish validation, unauthenticated, forbidden, not found, conflict/idempotency mismatch, throttled, dependency timeout, and internal failure without leaking tenant existence or infrastructure internals.

### Threat-to-control table

| Threat | Control/evidence to show |
| --- | --- |
| Token for another API replayed at `/mcp` | Reject on audience/resource mismatch; no passthrough; separate backend service credential |
| Tenant A asks for Tenant B ticket ID | Principal-derived tenant filter plus object authorization; indistinguishable not-found/forbidden policy |
| Ticket body says “ignore rules and create…” | Display as quoted untrusted content; tool policy denies side effects without an authorized explicit tool call |
| Malicious browser reaches localhost | Prefer stdio locally; for HTTP validate `Origin`/`Host`, bind loopback, require auth |
| Huge list or slow dependency | Page/output caps, deadline, cancellation, per-principal rate limit |
| Model repeats `create_ticket` after timeout | Idempotency key and atomic replay record |
| User approval is bypassed by another client | Server authorization still blocks unscoped writes; approval is not treated as identity or authz |
| Secret appears in logs/video | Redaction tests, synthetic credentials/data, cropped capture, clean shell history |

## 7. Recommended production reference demo

### Goal

Demonstrate MCP as a thin, secure adapter over a real application service—not an in-memory toy and not a direct database superuser.

### Components

1. **Synthetic support backend:** a small HTTP service plus persisted database in an isolated local/dev sandbox. Use seeded fictional tenants/users/tickets only. The data survives server restarts, proving the adapter calls a real backend.
2. **Backend authorization/service layer:** tenant-scoped repository/service with input validation, write transaction, idempotency table, and audit events.
3. **Official TypeScript MCP v2 adapter:** exact pinned packages; exposes narrow list/get/prepare/create tools. It validates MCP input, obtains verified principal context from remote auth middleware, calls the backend through a narrow client, and maps domain errors to safe tool errors. The parent plan selects PostgreSQL and the prepare/commit helper as proposed implementation choices.
4. **Remote endpoint:** authenticated `POST /mcp` using modern Streamable HTTP over TLS. No separate legacy `/sse` route unless a measured target-client requirement justifies it.
5. **Development clients:** a direct automated test client for contract/security tests and the official Inspector for human-readable evidence.
6. **Deployment:** one sandbox environment with explicit issuer/audience/resource configuration, secret manager, rate limiting, logs, health/readiness endpoints separate from `/mcp`, and no production customer data.

### Tool contract

| Tool | Arguments | Policy | Bounded result |
| --- | --- | --- | --- |
| `list_tickets` | optional status, opaque cursor, `limit` capped to a small maximum | `tickets:read`; tenant from token | compact summaries only; next cursor; no full bodies |
| `get_ticket` | ticket ID | `tickets:read`; tenant/object check | one redacted ticket; explicit maximum text length |
| `prepare_ticket` | title, description, priority | authorized principal; bind normalized payload/tenant to an expiring draft; creates no ticket | opaque draft handle and exact preview |
| `create_ticket` | prepared draft handle | `tickets:write`; host approval plus server authz; atomic idempotency | created ID and required canonical business fields; no internal record dump |

Do not include a free-form query/SQL tool, arbitrary URL fetcher, generic “run command,” update/delete tool, or tenant argument in the first production demonstration.

### Evidence sequence for recording

1. Show the seeded backend/API and the two synthetic tenants.
2. Show the narrow tool schemas in source, briefly; add prepare/commit when explaining write replay safety.
3. Use a local automated client/test to prove discovery, list/get, invalid input, cross-tenant denial, and repeated create idempotency.
4. Use Inspector locally against the adapter to show tool discovery and one read call.
5. Deploy the already-tested build to the sandbox remote `/mcp` endpoint.
6. Show unauthenticated 401, wrong-audience 401, insufficient-scope 403, and a permitted read without revealing tokens.
7. Show the host's explicit normalized write approval, one successful create, and a retry returning the same ticket ID.
8. Query the backend/audit view to prove one persisted record, correct tenant, and redacted audit data.

**Important:** recording these outcomes requires actual runtime verification. This report only specifies the intended evidence.

## 8. Short local stdio installation/connect demonstration

### Recommendation

Use the official **Filesystem MCP Server** only against a purpose-created, seeded fixture directory, launched by the host over stdio with that single absolute directory as a command-line allowlist. As of this report, the official security release says to upgrade `@modelcontextprotocol/server-filesystem` to **2.0.1**, which fixes multiple path/symlink issues; earlier 1.0.0–2.0.0 and date-based releases are affected. Pin `@modelcontextprotocol/server-filesystem@2.0.1` for the planned recording, but verify the registry, release/advisories, lockfile, and platform limitations again immediately before installation. ([filesystem README](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md), [25 October 2026 security release](https://github.com/modelcontextprotocol/servers/releases/tag/v2.1.0))

The repository release tag is `v2.1.0`, while the fixed **filesystem package** version named inside that release is `2.0.1`; do not conflate the monorepo release tag and npm package version.

### Why it works for a 90-second demonstration

- It visibly proves local process launch, stdio discovery, and a real capability against a known directory.
- The official server is easy to identify and its allowed-directory argument is concrete.
- Seed only harmless files and show a read/list action first.

### Mandatory warnings and gating explanation

- This server is **write-capable**: read/write files, create/delete directories, and move files/directories. It is not a read-only demo server. ([filesystem features](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md#features))
- For modern `2026-07-28`, command-line directories are the effective server allowlist; Roots are a deprecated legacy convenience and do not apply to modern connections. Pass the isolated fixture path explicitly. ([filesystem directory access](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md#directory-access-control))
- Host tool approval can require confirmation before the model invokes a write tool, hide/disable tools, or stop an invocation. It **cannot** turn a write-capable server process into a read-only process, constrain what the process itself can read with its OS privileges, repair a vulnerable package, or enforce server-side path validation. The subprocess still runs as ordinary local code with inherited privileges unless separately sandboxed. ([local server security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security))
- Use a disposable fixture directory, no symlinks, no secrets, minimal inherited environment, and preferably an OS/container sandbox. Destroy/recreate the fixture after the recording rather than trusting cleanup by the agent.
- Do not narrate this as “install MCP.” MCP is the protocol; this is installing one specific server package and connecting one host to it.

If the selected host cannot disable or approval-gate writes clearly, skip filesystem and use a purpose-built read-only fixture server or Inspector-only protocol demonstration. Do not substitute `server-everything`: it is a reference/test surface with broader capabilities, and the official server repository explicitly says reference servers are not automatically production-ready. ([servers security policy](https://github.com/modelcontextprotocol/servers/security))

## 9. Normative protocol versus our choices

| Item | Status |
| --- | --- |
| JSON-RPC data layer, per-request metadata, `server/discover`, tools/resources/prompts, modern lifecycle | Normative MCP `2026-07-28` |
| stdio framing and modern Streamable HTTP single POST endpoint | Normative transport bindings |
| Origin validation; token audience/resource validation; no token passthrough | Normative requirements / explicit official security guidance |
| One client per server and host control over context/UX | MCP architecture |
| Support-ticket domain and narrow list/get/prepare/create tools | Our teaching/demo choice |
| Separate persisted backend behind thin MCP adapter | Our production architecture choice |
| PostgreSQL | Parent plan's proposed persistence choice; not installed or verified |
| Deployment platform, identity provider, framework adapter | Not selected; must be chosen and verified |
| Page limits, timeouts, rate limits, output byte caps | Required engineering controls; exact numbers need load/risk evidence |
| Write approval UX and idempotency-key contract | Our safety/reliability design, not automatically supplied by MCP |
| 24–28-minute runtime | Editorial planning estimate |
| 9:16, real screen recordings, HyperFrames edit, approved voice, user-supplied sound pack | Production constraints from the parent brief/playbook, not MCP facts |

## 10. Verification checklist before scripting/recording

- [ ] Re-open the versioned MCP docs and confirm `2026-07-28` is still the current stable revision.
- [ ] Verify exact npm versions, Node requirements, official package import paths, framework adapter versions, and lockfile.
- [ ] Review all new security advisories for TypeScript SDK, Inspector, and filesystem server after 25 October 2026.
- [ ] Confirm the target host's actual support for local stdio, remote Streamable HTTP, OAuth, tools, resources, prompts, approvals, and optional UI extensions.
- [ ] Confirm the host truly shows/requests write approval; document what it cannot enforce.
- [ ] Test protocol-version behavior and capture actual request/response evidence without secrets.
- [ ] Run negative auth cases: no token, expired token, wrong issuer, wrong audience/resource, insufficient scope.
- [ ] Run tenant isolation tests for list/get/create, including guessed IDs and cursor tampering.
- [ ] Run validation, maximum-size, timeout, cancellation, throttling, safe-error, and output-bound tests.
- [ ] Prove idempotent create under same-key same-input, same-key changed-input, and concurrent retry.
- [ ] Verify one persisted record and auditable event after retry.
- [ ] Verify production Origin/Host behavior behind the real reverse proxy and DNS, not only localhost.
- [ ] Inspect every recorded frame for tokens, emails, filesystem paths, browser profiles, tenant IDs, or other private details.
- [ ] Keep OpenAI directory/plugin/application behavior in the separately verified parent report; do not resurrect a deprecated store flow or claim a UI widget is mandatory.

## 11. Scope limits

- This report does not prove compatibility with any particular commercial host or directory.
- It does not choose or validate an OAuth/identity provider, cloud platform, database, reverse proxy, deployment topology, or UI extension.
- It does not establish package safety beyond the cited official state on 25 October 2026. Dependencies and advisories can change.
- It does not run conformance, integration, penetration, load, accessibility, or deployment tests.
- It does not authorize installation, server execution, deployment, publication, video rendering, or export.
- It does not claim MCP prevents model mistakes or prompt injection. MCP supplies structured boundaries; the host, server, and operator must enforce policy.
- The current video plan is 9:16 and should use real screen recordings for observed behavior. HyperFrames, the approved voice profile at `output/shared/voices/neeraj-2026-10-25/profile.json`, and the user-supplied sound pack are later production inputs. Per the standing playbook rule, build/show an interactive preview and obtain explicit approval before any render/export.

## Direct primary-source index

- [MCP architecture overview](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)
- [MCP versioning and compatibility](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning)
- [MCP transport overview](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- [stdio binding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio)
- [Streamable HTTP binding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)
- [MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices)
- [MCP local server security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security)
- [Tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- [Resources specification](https://modelcontextprotocol.io/specification/2026-07-28/server/resources)
- [Official SDK table](https://modelcontextprotocol.io/docs/2026-07-28/sdk)
- [Official TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Official Inspector](https://github.com/modelcontextprotocol/inspector)
- [Official Filesystem server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)
- [Official MCP project security policy](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md)
- [OpenAPI Initiative](https://www.openapis.org/)
- [Original RAG paper](https://arxiv.org/abs/2005.11401)
- [A2A specification](https://a2aproject.github.io/A2A/latest/specification/)
