# Day 10 — direct APIs, sandboxed code and MCP evidence

Research completed **24 October 2026 (Asia/Kolkata)**. Scope: verify the proposed Decagon, Lark and Block examples and the architectural/token-efficiency claims for a Day 10 comparison. Sources are official product documentation, company material, protocol documentation and named vendor/customer case studies. This note does not authorize recording, preview, rendering or publication.

## Finding

The three-way decision is technically sound when framed by the shape of the work:

- **Direct function/API tools** fit one or a few known operations. The model proposes a structured call, application code validates and executes it, and the result returns to the model. OpenAI's official function-calling flow explicitly separates model selection from application-side execution and permits the loop to continue for further calls ([OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)).
- **Sandboxed code execution** fits workflows that need loops, conditions, several calls, browser/script execution or intermediate data reduction. A sandbox is an execution boundary, not an integration protocol. It can call ordinary APIs, function tools or MCP tools when the environment permits them. OpenAI documents isolated programmatic execution that can keep intermediate results in the runtime and return a smaller structured result; it also says token reduction depends on the task and tool responses ([OpenAI Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling)). E2B describes a microVM per agent session with shell, filesystem, browser and network capabilities ([E2B agent cloud](https://e2b.dev/)).
- **MCP tools** fit reusable AI-facing integrations when compatible clients need a standard discovery and invocation surface. MCP standardizes how clients list and call tools; it does not replace the underlying API or business logic. The official TypeScript SDK documents `listTools` discovery and `callTool` invocation with structured results ([MCP TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/v2/clients/calling)).

These are composable choices, not mutually exclusive system types. For example, a sandboxed program can invoke MCP tools, and an MCP server can wrap an ordinary REST API. OpenAI lists `mcp` among the tools eligible for programmatic calls and states that the application must still check arguments and permissions for every call ([OpenAI Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling)).

## Company examples

### Decagon: API-connected business actions

**What first-party Decagon material establishes**

- Decagon says its agents have bidirectional integrations with systems including Stripe. It describes secure API endpoints that allow agents to read data and write updates, and says write permissions can support authenticated actions such as refunds ([Decagon customer-service agent capabilities](https://decagon.ai/blog/ai-customer-service-agent-capabilities)).
- Decagon says action-taking agents can process refunds through Stripe and modify subscriptions. Its AOP system lets business teams define the workflow while engineers retain control over integrations, security and guardrails ([Decagon help-desk automation](https://decagon.ai/blog/help-desk-automation)).
- Decagon's integrations page distinguishes API integrations, custom tool integrations and MCP connectivity; it says API integrations can retrieve data and trigger actions ([Decagon integrations](https://decagon.ai/product/integrations)).

**Boundary**

The available first-party sources do not document the exact implementation path for one named deployment or prove that a specific Decagon agent calls Stripe's public API directly for both “retrieve billing details” and “cancel subscription.” Decagon also offers prebuilt connectors, custom tools and MCP support. Therefore:

- Safe: **“Decagon describes agents using API integrations with systems like Stripe to read billing data, process refunds and modify subscriptions.”**
- Avoid: **“Decagon's agent directly calls Stripe's API endpoint to retrieve billing details and cancel subscriptions.”** unless an implementation source is added.

This remains a valid example of the **known business action** pattern: expose a narrow, tested action such as invoice lookup or subscription change rather than a whole API catalog.

### Lark: isolated execution and testing

An E2B case study with named Lark CEO quotes says:

- Lark is an AI test engineer that maps product workflows, writes end-to-end tests and keeps running them as the product changes.
- Each test runs in its own ephemeral E2B sandbox. Lark's agents launch browsers, call APIs, run scripts, validate user flows and return screenshots and logs.
- A developer's natural-language request becomes an execution plan; the sandbox template includes browsers, testing frameworks, Python and other language runtimes. Results stream back to Lark, and the sandbox is destroyed after the test.
- The workflow may touch live customer data and production credentials, which is why run-to-run isolation is a central requirement.

Source: [E2B/Lark customer case, 17 September 2026](https://e2b.dev/customers/lark-case-study). The case is published by Lark's infrastructure provider and should be presented as a named vendor/customer account, not an independent audit. It directly supports **“Lark uses isolated E2B sandboxes for AI-powered testing; its agents generate and execute tests, call APIs, operate browsers and return artifacts.”**

### Block / goose: MCP-connected company tools

Block's own Investor Day transcript says goose is a general AI agent that integrates with services through MCP, reads proprietary and real-time data, performs actions, and had been integrated with about **150 services**. It describes employees using the agent across engineering, HR, customer operations and legal, including reporting/analysis work ([Block Investor Day AI and Engineering Excellence transcript, 19 November 2025](https://block.xyz/documents/block-investor-day-2025-transcript-ai-and-engineering-excellence.pdf)).

Safe formulation: **“Block says its employees use goose with MCP-connected company systems, with about 150 service integrations at the time of its 2025 Investor Day.”** “Automate reporting” is plausible from the broader transcript, but the stronger narrated claim is the documented multi-service integration and internal work. The source does not publish per-tool reliability or prove that every workflow or Block product uses MCP.

## Token and context claims

The proposed efficiency section is accurate with two qualifications.

1. **Large catalogs can consume context regardless of protocol.** OpenAI recommends tool search instead of loading a full tool catalog into every request and suggests keeping each namespace to roughly ten functions for token efficiency and model performance ([OpenAI API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist)). Its MCP guide says exposing dozens of MCP tools can increase cost and latency and provides `allowed_tools` and deferred loading so only relevant definitions are imported ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)). The same issue applies to large function/OpenAPI-derived tool sets; it is not unique to MCP.
2. **Code can reduce model-visible intermediate data, but savings are workload-dependent.** OpenAI states that programmatic tool calling can filter, join, rank, deduplicate, aggregate or validate results in a hosted runtime before returning a smaller structured result. It explicitly says the context reduction depends on the task and responses and recommends measuring quality, tokens, latency and cost against direct calls ([OpenAI Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling)).

Safe script wording:

> Neither a complete OpenAPI specification nor a huge MCP catalog should enter the model context unnecessarily. Load the relevant definitions, process bulky intermediate data outside the model, and return concise results with enough evidence to verify them. That design can reduce context and repeated model turns, but MCP is not automatically cheaper and runtime/API costs still remain.

OpenAI's MCP API pricing note reinforces the last point: MCP calls have no separate per-tool-call platform fee there, but imported definitions and tool-call content still consume tokens. This is one provider's pricing behavior, not a protocol guarantee ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).

## Production controls common to all three

The model should propose work; deterministic application/runtime/server code should enforce the allowed surface, validate arguments and results, authorize the user/tenant, cap time/calls/cost, require approval for sensitive changes and record auditable results.

- Function tools: the application executes the model's proposed call and returns the result ([OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)).
- Code execution: isolate the environment and apply deadlines, resource/network limits, permissions and approval boundaries ([OpenAI computer-use integration recipes](https://developers.openai.com/api/docs/guides/tools-computer-use-integration)).
- MCP: narrow the tool surface with `allowed_tools`, prefer trusted servers and require approval for sensitive actions; MCP connectivity does not make a server or action trustworthy ([OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).

All three can support a loop in which an agent examines the actual result and decides its next step. The decision is therefore not “agentic versus non-agentic”; it is whether the work is best represented as a narrow known action, an executable workflow, or a reusable standardized integration surface.

