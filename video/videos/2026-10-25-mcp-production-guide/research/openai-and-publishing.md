# OpenAI integration, distribution and video format research

Verified against first-party documentation on **25 October 2026**. Research supports planning; signed-in account eligibility and behavior have not been tested. Current documentation uses **plugins / OpenAI Plugin Directory**. Recheck terminology and the actual UI before recording rather than scripting an old GPT Store or Apps SDK submission flow from memory.

## What we can demonstrate and say

| Finding | Implication for this film | Primary source |
| --- | --- | --- |
| Current OpenAI quickstart exposes an MCP server and an optional UI component using the MCP Apps UI standard. | Main demo can use tools without a widget. Briefly explain the optional UI layer; an MCP server is not automatically a store listing. Quickstart code is instructional, not evidence of a hardened deployment. | [MCP server and UI quickstart](https://developers.openai.com/plugins/build/app-quickstart) |
| ChatGPT supports custom MCP read/write tools; workspace/security restrictions apply. The documented flow creates a plugin and then installs/mentions it. | Verify the user's current access and consent behavior before capture. No blanket claim that all plans, workspaces or regions have identical controls. | [Add custom MCP server](https://developers.openai.com/api/docs/guides/custom-mcp-server) |
| Public distribution has packaging, identity, endpoint, authentication and review work beyond a private connection. Current submission guidance requires a stable public HTTPS endpoint for a remote server. | Explain deployment and private test first. Show a public submission checklist separately; do not imply a localhost command or temporary tunnel publishes an integration. | [Upload and submit](https://developers.openai.com/plugins/deploy/submission) |
| Public-submission OAuth settings are configured in the package. The portal supports OAuth/no-auth/mixed; an API-key manifest alone does not complete the portal connection flow. | Design the protected reference around compatible OAuth. Never embed a bearer token in the package as a shortcut. | [Submission authentication limitations](https://developers.openai.com/plugins/deploy/submission#authentication-limitations), [MCP authentication configuration](https://developers.openai.com/plugins/build/plugins#configure-mcp-authentication) |
| Secure MCP Tunnel supports private connections/testing, and its current guide excludes public plugin submission/distribution. | It is a separate private-connectivity option. The tutorial's public-directory path uses a stable authenticated public endpoint. Avoid saying every private integration must expose a public listener. | [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels) |
| Local/desktop-only MCP submissions currently have additional approved-partner eligibility. | Use local stdio to teach installation; do not promise that local package is eligible for immediate public-directory submission. | [Desktop-only plugins](https://developers.openai.com/plugins/deploy/desktop-only) |
| Tool annotations guide client safeguards; application authorization still matters. Minimize inputs/outputs, request only needed permissions and handle errors predictably. | Demonstrate per-user/tenant checks in the backend. Keep operational trace IDs in server logs rather than model-facing payloads. | [Plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines) |
| Evaluation results can change between a controlled tool loop and the real product harness. | Test Inspector/schema behavior and actual ChatGPT/second-host task completion separately. | [Harness-aware evaluation](https://developers.openai.com/cookbook/examples/partners/harness_aware_plugin_evals/harness_aware_plugin_evals) |
| Remote MCP tool discovery/calls have context, latency and cost implications. | Describe reuse/interoperability as benefits; do not claim automatic speed/token savings. | [MCP servers guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp) |

## Directory opportunity: defensible wording

### Important protocol/quickstart mismatch

The fetched OpenAI quickstart still illustrates the older `@modelcontextprotocol/sdk` v1 API. The official [MCP July release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) and [TypeScript v2 release](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.4.0) establish a newer protocol/SDK baseline. Use the OpenAI guide for its product workflow, not as proof of current protocol wire behavior. Verify each real host and use an official compatibility adapter when needed; documentation research has not established the target ChatGPT account's negotiated revision.

Suggested editorial line: **“An MCP integration can bring your product into the AI tools people already use. A directory adds a potential discovery channel, but useful workflows, trust and repeat usage determine whether it becomes real acquisition.”** This is a product hypothesis informed by the distribution mechanism, not a measured growth result.

The “App Store moment” is a useful analogy when labelled as the narrator's interpretation. Do not assert guaranteed installs, recommendation placement, conversions, monetization or better model/backend performance. Current [guidelines](https://developers.openai.com/plugins/plugin-guidelines) describe potential enhanced distribution for useful, satisfying integrations, not universal promotion.

Submission preparation must follow the current [submission guide](https://developers.openai.com/plugins/deploy/submission): verified publishing identity/access, appropriate public URLs/domain verification, package metadata, reviewer access and tested positive/negative scenarios plus a walkthrough. Recheck the exact required counts and fields when preparing a real submission; this plan does not initiate one. OAuth client/provider compatibility, target account, callback and tools must be verified in the real flow. Acceptance and review duration remain unknown.

## Format and editor

- A **24–28 minute portrait film** is planned as a regular YouTube video. YouTube's current Shorts classification covers qualifying square/vertical uploads **up to three minutes**; infer our longer format falls outside that rule and verify the eventual composer. [Three-minute Shorts guidance](https://support.google.com/youtube/answer/15424877?hl=en).
- Uploading above fifteen minutes requires the channel's longer-video eligibility. Current account status has not been inspected. [YouTube length eligibility](https://support.google.com/youtube/answer/71673?hl=en).
- HeyGen's first-party article identifies **HyperFrames**, an HTML-based video framework with an interactive preview/render pipeline. Treat the user's “FrameGen” reference as this proposed editor, consistent with previous work. [HeyGen: HTML to video](https://www.heygen.com/research/html-to-video).
- Browser footage can be recorded with the installed agent-browser tool; native editor/terminal capture is a separate local capability that still needs a permission/quality test. No recording was attempted.

## Evidence limits

No market-size, current search-volume, channel long-form retention, directory conversion or acquisition uplift was measured. No claim about an ideal universal tutorial length is made. The 26-minute chapter budget, phone-first framing and one continuous product example are editorial recommendations. Existing Shorts analytics inform hypotheses only; they are not a long-form control group.

Official documentation was searched and fetched through the OpenAI documentation tool. YouTube and HeyGen pages were searched/opened through web research. Two direct attempts to open the YouTube fifteen-minute help page timed out; its official indexed article was read through search. The current OpenAI authentication page was found through the package reference after an attempted generic `/plugins/authentication` URL returned 404; do not use that nonexistent URL.
