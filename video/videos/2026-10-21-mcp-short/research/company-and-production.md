# Day 10 MCP — company evidence and production guidance

Research completed **21 October 2026 (Asia/Kolkata)**. Scope: verify scriptable MCP company examples and production controls using official specifications, SDK documentation, product documentation, company transcripts and first-party announcements. This note does not authorize or contain a script, media work, rendering or publication.

## Bottom line

MCP standardizes the boundary through which an AI host discovers and invokes external tools, resources and prompts. It does **not** decide whether a tool should run, make the server trustworthy, replace service-level authorization, validate business rules or prove that the model selected the right action. The production control boundary remains the host application plus the service behind the MCP server. The current final protocol revision is [`2026-07-28`](https://modelcontextprotocol.io/specification/2026-07-28).

The official Python SDK describes the roles precisely: the host is the LLM application, a client inside the host speaks MCP, and the server exposes capabilities but never talks directly to the model. Tools are model-selected, resources are application-selected and prompts are user-selected ([MCP Python SDK, accessed 21 October 2026](https://py.sdk.modelcontextprotocol.io/get-started/first-steps/)).

## Verified company and product examples

| Company/product | Verified claim | Evidence class | What the source does **not** prove |
| --- | --- | --- | --- |
| **Eon on Amazon Bedrock AgentCore** | Eon reports an MCP gateway used in production for internal engineering for several months: more than **100 developers**, roughly **10,000 sessions**, hundreds of tools across dozens of targets, and onboarding reduced from two days to two minutes. | **Named, quantified customer production deployment**, customer/vendor co-authored 20 October 2026. [AWS/Eon case](https://aws.amazon.com/blogs/machine-learning/how-eon-built-multi-cloud-investigation-with-an-mcp-gateway-on-amazon-bedrock-agentcore/) | It is an internal developer workflow, the metrics are self-reported and the post is hosted by the infrastructure vendor; it is not an independent audit or evidence for all Eon products. |
| **Expedia Group AI Platform** | Expedia says its AI platform operates a centralized, graded catalog containing **hundreds of MCP servers, tools and skills** alongside tens of agents. | **Named customer production evidence**, customer statement in an AWS engineering post, 17 June 2026. [AWS/Expedia post](https://aws.amazon.com/blogs/opensource/governing-ai-assets-at-scale-with-mcp-gateway-and-registry/) | The aggregate includes servers, tools and skills; do not rewrite it as “hundreds of MCP servers.” The source does not publish traffic or success-rate metrics and is not an independent audit. |
| **Block / goose** | Block said its internal goose agent integrates with about **150 services through MCP**; the same presentation describes employees across engineering, HR, customer operations and legal using its general agent in everyday work. | **Direct production-adoption evidence** from Block's own 19 November 2025 Investor Day transcript. [Block transcript](https://block.xyz/documents/block-investor-day-2025-transcript-ai-and-engineering-excellence.pdf) | It does not publish per-tool success rates, incident rates or how many of the 150 integrations are used regularly. Do not generalize this to every Block product. |
| **Honeycomb** | In the official MCP `2026-07-28` release post, Honeycomb's Director of AI Strategy said nearly **20% of monthly interactive queries are made by agents**, in the context of “adoption of MCP” and operating at enterprise scale. | **First-party executive usage signal carried by the official protocol project**, 28 July 2026. [MCP release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) | The denominator, workload mix and exact portion traversing MCP are not disclosed. Use only as a scoped self-reported signal, not a market-adoption statistic. |
| **GitHub MCP Server** | GitHub's remote MCP server became **generally available** with OAuth 2.1 + PKCE, centralized Copilot policy controls and integrations with GitHub's first-party Copilot IDEs plus Cursor. | **Shipped product support**, 4 September 2025. [GitHub changelog](https://github.blog/changelog/2025-09-04-remote-github-mcp-server-is-now-generally-available/) | GA support does not establish how many customers use it or that every GitHub operation is safe to automate. |
| **OpenAI Responses API** | The Responses API can list and call tools from remote MCP servers, filter allowed tools, carry OAuth access tokens and pause for per-call approval; approval is required by default before data is shared. | **Shipped host/API support**, documentation checked 21 October 2026. [OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp) | This is capability documentation, not evidence that a named customer runs MCP in production. OpenAI also classifies MCP servers as third-party services with their own retention and residency policies. |
| **Google Cloud remote MCP servers** | Google Cloud documents hosted remote MCP servers supporting protocol version `2026-07-28`, IAM policies, fine-grained authorization, selectable toolsets and Model Armor scanning for calls and responses. | **Shipped platform/product support**, documentation checked 21 October 2026. [Google Cloud overview](https://docs.cloud.google.com/mcp/overview) | A catalog and governance features do not establish customer production adoption or eliminate host-side evaluation. Google notes that controls differ for Google, Google Cloud and non-Google servers. |
| **Cloudflare Agents** | Cloudflare documents deploying remote MCP servers on Workers and protecting them with Cloudflare Access or third-party OAuth providers. | **Shipped hosting/tooling support**, documentation checked 21 October 2026. [Cloudflare guide](https://developers.cloudflare.com/agents/model-context-protocol/guides/remote-mcp-server/) | A deployment path is not a customer case study or proof that an authless sample is appropriate for production. |
| **Stripe MCP Server** | Stripe operates an official MCP server and lists its supported clients and read/write data permissions in its own marketplace. OpenAI specifically recommends the provider-hosted `mcp.stripe.com` over third-party proxies. | **Official product/server support**, checked 21 October 2026. [Stripe listing](https://marketplace.stripe.com/apps/stripe-mcp) · [OpenAI trust guidance](https://developers.openai.com/api/docs/guides/tools-connectors-mcp) | Availability and listed permissions do not establish customer adoption, transaction accuracy or authorization for autonomous payments/refunds. |

Historical context only: Anthropic's launch post of **25 November 2024** said Block and Apollo had integrated MCP, while Zed, Replit, Codeium and Sourcegraph were working with it. The wording supports early integration/activity, not broad production adoption ([Anthropic announcement](https://www.anthropic.com/news/model-context-protocol)).

## Production architecture and control boundary

Use this request path in the explanation:

`user → host/orchestrator → MCP client → authenticated MCP server → service/API → validated result → host/model`

The model may propose a tool and arguments; the host should choose the permitted server/tool surface, apply approval policy, set limits and decide what result re-enters model context. The MCP server must enforce authentication, authorization and domain rules before touching the backing service. The backing service remains the final authority for permissions and state changes.

The `2026-07-28` protocol makes each request self-describing and stateless, adds headers that gateways can route/authorize on, cache hints for list responses and a minimum 12-month deprecation window. Stateless transport does **not** mean the business workflow is stateless; applications must manage explicit state handles where needed ([MCP release, 28 July 2026](https://blog.modelcontextprotocol.io/posts/2026-07-28/)).

## Production checklist

### Authentication and security

- Treat a remote MCP server like a privileged third-party API. Prefer a provider-operated server, TLS and OAuth 2.1; allow-list server origins and the smallest tool subset required.
- Bind access tokens to the MCP resource/audience, validate issuer, expiry and scopes, and never pass the received token through to an upstream API. The server is an OAuth resource server, not automatically the identity provider ([official MCP PHP SDK authorization guide, accessed 21 October 2026](https://php.sdk.modelcontextprotocol.io/run/authorization/)).
- Keep tenant/user identity through the call and re-check authorization inside each sensitive tool. Authentication answers “who”; business authorization still answers “may this actor do this to this resource?”
- Treat tool descriptions, annotations, arguments and outputs as untrusted data. The official MCP project says `readOnly`, `destructive`, `idempotent` and `openWorld` annotations are only hints and must be treated as untrusted unless the server is trusted ([MCP project, 16 March 2026](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/)).
- Defend against prompt injection in retrieved content and tool outputs. OpenAI recommends trusted servers, review of inputs/outputs, logging of data sent and caution with returned URLs; provider/model safeguards do not remove that obligation ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).

### Validation and approvals

- Validate tool arguments against JSON Schema **and** domain constraints: tenant ownership, allowed IDs, ranges, state transitions, quotas and policy. Schema-valid JSON can still request the wrong or forbidden action.
- Validate structured results against the declared output schema before they reach application logic or model context. Official SDKs support both server- and client-side validation ([MCP TypeScript SDK, accessed 21 October 2026](https://ts.sdk.modelcontextprotocol.io/v2/clients/calling)).
- Default sensitive, destructive, high-cost or externally visible actions to per-call human approval. Show the tool, concrete arguments, affected account/resource and expected side effect. OpenAI's MCP flow makes each approval apply to one call ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).
- Keep approvals separate from model reasoning: the model proposes; deterministic policy and, where needed, a human approve; the server executes only after those gates pass.

### Observability

- Record an end-to-end trace with request/trace ID, authenticated principal and tenant, server/tool and versions, redacted arguments, approval decision/actor, start/end time, result class, downstream dependency and error. Never log access tokens or unrestricted sensitive payloads.
- Propagate W3C Trace Context across host, MCP client, server and downstream service. The `2026-07-28` work documents this for cross-system correlation ([MCP release-candidate detail, 21 May 2026](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)).
- Do not build new monitoring around MCP's old protocol-level logging capability: it is deprecated in `2026-07-28`. The official Python SDK recommends normal server logs and OpenTelemetry spans for request duration/failure tracing ([MCP Python SDK logging guide](https://py.sdk.modelcontextprotocol.io/handlers/logging/)).

### Timeouts, cancellation and retries

- Set separate connect, discovery/list, tool-call and downstream-service deadlines; cap concurrent calls, response bytes, tool steps, total wall time and cost. SDK defaults are examples, not a production SLO.
- Propagate cancellation and clean up reservations, locks and subprocesses in `finally` blocks. The Python SDK notes that cancellation may not stop every server configuration, so server-side deadlines and cleanup are still required ([MCP Python SDK cancellation guide](https://py.sdk.modelcontextprotocol.io/v2/handlers/cancellation/)).
- Retry connection setup only with bounded backoff. Do **not** automatically retry a tool call merely because the connection failed: the official PHP SDK sends `callTool()` once because tool calls are not necessarily idempotent ([MCP PHP SDK client guide](https://php.sdk.modelcontextprotocol.io/client/connecting/)).
- Retry a side-effecting operation only when idempotency is independently guaranteed and protected with a stable idempotency key. Do not rely solely on the server's `idempotentHint`; it is an untrusted hint.

### Versioning and change control

- Pin and record the MCP protocol revision, client/server SDK versions, server release and tool-schema snapshot. Negotiate only versions the application has tested; fail closed on an unknown incompatible revision.
- Re-run contract and end-to-end evaluations when tool names, descriptions, schemas, permissions, server ownership or protocol/SDK versions change. OpenAI explicitly warns that MCP servers may update tool behavior unexpectedly ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).
- Plan migrations: `2026-07-28` introduced breaking lifecycle changes while giving deprecated surfaces at least a 12-month window. “MCP compatible” without a revision is incomplete ([MCP release, 28 July 2026](https://blog.modelcontextprotocol.io/posts/2026-07-28/)).

### Evaluation before release

Build a versioned test set and score at least:

1. correct tool selection and correct abstention;
2. argument/domain validation and tenant isolation;
3. approval required, shown accurately and honored;
4. correct execution/result and output-schema validity;
5. prompt-injection and malicious/oversized output resistance;
6. permission denial, expired token and server substitution;
7. timeout, cancellation, partial failure and duplicate-call safety;
8. p50/p95 latency, tool-call success, end-to-end task success, cost and safe escalation.

Inspect traces first, then run repeatable datasets against every material version. OpenAI's agent-evaluation guidance specifically recommends trace grading to test correct tool choice and policy compliance, followed by datasets/eval runs for regression testing ([OpenAI agent evals, accessed 21 October 2026](https://developers.openai.com/api/docs/guides/agent-evals)). Protocol conformance is necessary but does not prove correct tool choice, business authorization or safe outcomes.

## Script-safe claims and claims to avoid

Safe:

- “MCP standardizes how an AI application connects to tools and data.”
- “The host still owns tool policy, approval, limits and what returns to the model; the server still owns authorization and business rules.”
- “Block said goose connected about 150 services through MCP in its November 2025 Investor Day presentation.”
- “GitHub's remote MCP server is generally available; OpenAI, Google Cloud and Cloudflare document MCP support.”
- “MCP tool annotations are hints, not security enforcement.”

Avoid:

- “MCP makes every integration plug-and-play” or “write once, works everywhere.” Client feature support, authentication and protocol revisions differ.
- “MCP makes tools safe” or “OAuth makes a tool call authorized.”
- “The model directly executes the tool.” The model selects/proposes; the application/client/server path performs the call.
- “All major companies use MCP in production.” Product support is not customer adoption.
- “A failed tool call is safe to retry.” Side effects may already have occurred.
- Treating SDK downloads, server-directory counts or a vendor launch as proof of active production use.
