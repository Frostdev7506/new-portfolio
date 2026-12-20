# MCP TypeScript runtime verification

Verified 25 October 2026 against npm package metadata and shipped type declarations, the official MCP specification/repositories, current OpenAI plugin documentation, and current Keycloak 26 documentation. A minimal v2 server, Fetch handler, Express adapter, stdio entry and JWT verifier were type-checked together in an isolated directory with TypeScript 7.0.2. No example application or video source was changed.

## Use this package line

Pin exact versions and commit the lockfile:

```json
{
  "dependencies": {
    "@modelcontextprotocol/express": "2.0.2",
    "@modelcontextprotocol/node": "2.1.2",
    "@modelcontextprotocol/server": "2.4.0",
    "express": "5.3.0",
    "jose": "6.2.13",
    "zod": "4.6.7"
  }
}
```

- `@modelcontextprotocol/server@2.4.0` is the stable v2 server line and implements MCP `2026-07-28`; its official release also pins `core` and `client` at 2.4.0 and `node` at 2.1.2. Node requirement: `>=20`. ([release](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.4.0), [server package](https://www.npmjs.com/package/@modelcontextprotocol/server/v/2.4.0))
- `@modelcontextprotocol/express@2.0.2` is the official Express integration; it accepts Express 4.18 or 5 and requires server `^2.3.0`. `@modelcontextprotocol/node@2.1.2` supplies the Node request/response adapter and requires server `^2.4.0`.
- Do **not** install `@modelcontextprotocol/sdk` for this implementation: its current `1.32.2` is the old monolithic v1 line, not “SDK v2.”
- Use Node 24 for the recorded toolchain. The server needs Node 20, but current Inspector `2.12.0` needs Node `>=22.19.0` and current filesystem server `2.0.1` needs Node `>=24`.
- Keep Zod at `4.6.7` or newer within the tested major. `npm audit` reports the memory-exhaustion advisory [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) for Zod `<4.6.6`; the exact runtime set above audited with zero known production vulnerabilities during this check.
- Re-run `npm view`, `npm audit --omit=dev`, lint/build/tests and Inspector smoke calls immediately before capture; do not use `^` ranges in the tutorial project.

## Exact v2 server surface

Use full Standard Schemas (`z.object(...)`), not the deprecated raw Zod shape shown in some v1 examples:

```ts
import { McpServer, createMcpHandler } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

function makeServer(): McpServer {
  const server = new McpServer({ name: "support", version: "1.0.0" });

  server.registerTool(
    "get_ticket",
    {
      title: "Get ticket",
      description: "Read one ticket the authenticated user may access.",
      inputSchema: z.object({ id: z.string().min(1) }),
      outputSchema: z.object({ id: z.string(), title: z.string() }),
      annotations: { readOnlyHint: true },
    },
    async ({ id }, ctx) => {
      const principal = ctx.http?.authInfo?.extra?.principal;
      if (typeof principal !== "string") throw new Error("Unauthenticated");
      const output = { id, title: "Sample ticket" };
      return {
        content: [{ type: "text", text: JSON.stringify(output) }],
        structuredContent: output,
      };
    },
  );

  return server;
}

export const httpHandler = createMcpHandler(() => makeServer(), {
  legacy: "stateless", // use "reject" only after every target host proves modern support
  maxRequestBodySize: 128 * 1024,
});

serveStdio(() => makeServer());
```

`createMcpHandler` from the official v2 server returns an object with `.fetch`, `.close`, `.notify` and `.bus`; it does not verify tokens. For Fetch runtimes, gate first with `requireBearerAuth` from `@modelcontextprotocol/server`, then call `httpHandler.fetch(request, { authInfo })`. For Express, adapt once with `toNodeHandler`:

```ts
import {
  createMcpExpressApp,
  getOAuthProtectedResourceMetadataUrl,
  mcpAuthMetadataRouter,
  requireBearerAuth,
} from "@modelcontextprotocol/express";
import { toNodeHandler } from "@modelcontextprotocol/node";

const resource = new URL("https://mcp.example.com/mcp");
const app = createMcpExpressApp({
  host: "0.0.0.0",
  allowedHosts: ["mcp.example.com"],
  jsonLimit: "128kb",
});

app.use(mcpAuthMetadataRouter({
  oauthMetadata,                 // validated Keycloak discovery document
  resourceServerUrl: resource,
  scopesSupported: ["tickets:read", "tickets:write"],
}));

const nodeHandler = toNodeHandler(httpHandler, {
  maxRequestBodySize: 128 * 1024,
});

app.post("/mcp", requireBearerAuth({
  verifier,
  expectedResource: resource,
  requiredScopes: ["tickets:read"],
  resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(resource),
}), (request, response) => nodeHandler(request, response, request.body));
```

`createMcpExpressApp` installs the Express JSON parser. Pass its parsed `request.body` into the Node adapter as the third argument; mounting `toNodeHandler(httpHandler)` directly loses that parsed-body handoff. In tool callbacks, request cancellation is `ctx.mcpReq.signal`, not `ctx.signal`; combine it with the upstream timeout, for example `AbortSignal.any([ctx.mcpReq.signal, AbortSignal.timeout(5_000)])`.

`createMcpExpressApp` adds localhost Host/Origin protection only for localhost-class binds. A production `0.0.0.0` bind therefore needs explicit allowed hosts and proxy normalization; configure allowed browser origins from observed deployment requirements. Requests with no `Origin` pass the adapter because normal non-browser MCP clients do not send one.

The similarly named `createMcpHandler` from Vercel Labs' `mcp-handler@2.3.0` returns a Fetch function suitable for Next route exports. It is not the same return type as the official server function. It is valid for a Next-only adapter, but do not mix its examples/signature with `@modelcontextprotocol/server` or use it for Express without an adapter. ([mcp-handler repository](https://github.com/vercel-labs/mcp-handler))

## Resource-server token verification

Use `jose` against Keycloak's JWKS and return the SDK's `AuthInfo`. The verifier must set `expiresAt` and map the audience/resource into `AuthInfo.resource`; `expectedResource` then enforces an exact resource match (ignoring only a fragment and one trailing slash). Invalid JWTs must be translated to `new OAuthError(OAuthErrorCode.InvalidToken, "...")`, not leaked as JOSE errors.

```ts
import { createRemoteJWKSet, jwtVerify } from "jose";
import {
  OAuthError,
  OAuthErrorCode,
  type AuthInfo,
  type OAuthTokenVerifier,
} from "@modelcontextprotocol/server";

const issuer = "https://auth.example.com/realms/support";
const resource = new URL("https://mcp.example.com/mcp");
const jwks = createRemoteJWKSet(
  new URL(`${issuer}/protocol/openid-connect/certs`),
);

export const verifier: OAuthTokenVerifier = {
  async verifyAccessToken(token): Promise<AuthInfo> {
    try {
      const { payload } = await jwtVerify(token, jwks, { issuer });
      if (typeof payload.sub !== "string" || typeof payload.exp !== "number") {
        throw new Error("missing required claims");
      }
      const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
      if (!aud.includes(resource.href)) throw new Error("wrong audience");

      return {
        token,
        clientId: typeof payload.azp === "string" ? payload.azp : "unknown",
        scopes: typeof payload.scope === "string" ? payload.scope.split(" ") : [],
        expiresAt: payload.exp,
        resource,
        extra: {
          principal: payload.sub,
          // tenant must come from a validated, configured claim—not tool input
          tenant: payload.tenant_id,
        },
      };
    } catch {
      throw new OAuthError(OAuthErrorCode.InvalidToken, "Invalid access token");
    }
  },
};
```

Keep tenant/object checks in the domain service as well as the adapter. For the write demonstration, `prepare_ticket` creates an expiring principal/tenant/payload-bound draft; `create_ticket` accepts only that opaque handle and atomically inserts the ticket plus replay record. Host confirmation is useful UX, but never the authorization or idempotency boundary.

The current MCP authorization specification requires RFC 9728 protected-resource metadata, `resource` on authorization and token requests, bearer tokens on every HTTP request, audience validation, 401 for invalid/expired tokens, and 403 for insufficient scope. ([MCP authorization specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization))

## Keycloak 26 and real ChatGPT constraints

- RFC 9728 Protected Resource Metadata belongs to the **MCP resource server**, not Keycloak. Serve it with `mcpAuthMetadataRouter`; point `authorization_servers` at the exact Keycloak realm issuer. Keycloak publishes AS/OIDC discovery and JWKS. ([Keycloak MCP guide](https://www.keycloak.org/securing-apps/mcp-authz-server))
- Keycloak 26's `resource-indicators` feature is experimental. Enable it for the demo, configure the MCP server client `resource_url`, and make the accepted resource exactly the canonical MCP URL. It then validates the `resource` parameter in both authorization and token exchange and emits that resource as the token `aud` claim.
- Keycloak 26's `cimd` feature is also experimental and supports CIMD for some clients, but **stock Keycloak 26 is not compatible with ChatGPT CIMD**. Keycloak's current official guide says it rejects ChatGPT's document because ChatGPT publishes plural `token_endpoint_auth_methods_supported` while Keycloak expects singular `token_endpoint_auth_method`. A custom client-policy executor is the documented workaround; do not build that into this straightforward tutorial.
- For the real ChatGPT chapter, choose either: (1) Keycloak OIDC Dynamic Client Registration, which both Keycloak and ChatGPT document as supported; (2) a pre-registered/static OAuth client if the ChatGPT connection UI supplies that path; or (3) a different established IdP with native ChatGPT CIMD support. DCR needs a reachable registration endpoint and tightly scoped registration policies; verify the complete flow before narration. ([Keycloak client registration](https://www.keycloak.org/securing-apps/client-registration), [OpenAI authentication](https://developers.openai.com/plugins/build/auth))
- ChatGPT requires a reachable HTTPS MCP endpoint or Secure MCP Tunnel, RFC 9728 resource metadata, authorization-code + PKCE S256, exact issuer discovery, the `resource` value echoed into token audience, and a registered exact callback shown by the connection management page. With RFC 9207 issuer identification it uses the stable `https://chatgpt.com/connector_platform_oauth_redirect`; otherwise the callback is connection-specific. Refresh operation should be tested; OpenAI advises advertising/requesting `offline_access` where the provider uses it. ChatGPT does not use client-credentials/service-account grants for end-user linking. ([OpenAI custom MCP server](https://developers.openai.com/api/docs/guides/custom-mcp-server), [OpenAI authentication](https://developers.openai.com/plugins/build/auth))
- Local Keycloak is sufficient for Inspector and local browser OAuth evidence, but it cannot prove the hosted ChatGPT flow. The AS and callback endpoints used by ChatGPT must be reachable by ChatGPT; test real DNS/TLS, redirects, discovery, DCR/static registration, refresh and audience behavior on the final host.

## Inspector 2.12.0 commands

Pin the Inspector invocation and force the modern era. Its ad-hoc CLI otherwise defaults to `legacy`:

```bash
npx --yes @modelcontextprotocol/inspector@2.12.0

npx --yes @modelcontextprotocol/inspector@2.12.0 --cli \
  --transport http \
  --server-url http://127.0.0.1:3000/mcp \
  --protocol-era modern \
  --method tools/list \
  --format json

npx --yes @modelcontextprotocol/inspector@2.12.0 --cli \
  --transport http \
  --server-url http://127.0.0.1:3000/mcp \
  --protocol-era modern \
  --method tools/call \
  --tool-name get_ticket \
  --tool-args-json '{"id":"TKT-1001"}' \
  --format json
```

For OAuth, the CLI supports `--client-id`/`--client-secret` for static registration and `--client-metadata-url` for CIMD; the web UI is the clearer interactive evidence. Keep its launch/API token, bearer/refresh tokens, client secrets, keychain/fallback secrets file and terminal history out of capture. The current package warns that secrets fall back to unencrypted `~/.mcp-inspector/secrets.json` when no OS keychain is available unless file encryption or memory-only storage is configured. ([Inspector repository](https://github.com/modelcontextprotocol/inspector))

### Inspector 2.12 pre-registered Keycloak client

The web Inspector's redirect is computed from the browser origin, not a separate fixed callback port:

```text
${window.location.origin}/oauth/callback
```

With the default launcher bind/banner this is normally `http://127.0.0.1:6274/oauth/callback`. If the same UI is deliberately opened as `http://localhost:6274`, it becomes `http://localhost:6274/oauth/callback`. Keycloak performs exact redirect matching, so copy the read-only **Redirect URI** shown in Inspector's server settings. The current tutorial realm already allows the `localhost` form but not the default `127.0.0.1:6274` form; either open the UI through `localhost` or separately add the exact `127.0.0.1` callback and web origin before retrying. Do not use the old CLI callback `http://127.0.0.1:6276/oauth/callback` or the unrelated `4312/callback` entry for the web UI.

For a read-only session file, use the flat Inspector 2.12 schema below. Supplying `oauth.clientId` causes Inspector to save it as `preregisteredClientInformation` with registration kind `static`, so it skips DCR. A public Keycloak client has no `clientSecret`:

```json
{
  "mcpServers": {
    "support-demo": {
      "type": "streamable-http",
      "url": "http://127.0.0.1:4311/mcp",
      "protocolEra": "modern",
      "oauth": {
        "clientId": "support-inspector",
        "scopes": "tickets:read tickets:write",
        "requestRefreshToken": true
      }
    }
  }
}
```

Launch it without ad-hoc URL/transport flags, which are mutually exclusive with `--config`:

```bash
npx --yes @modelcontextprotocol/inspector@2.12.0 --web \
  --config /absolute/path/to/inspector-session.json
```

`--config` is read-only; `--catalog` is the writable equivalent. In the GUI, the equivalent procedure is: open the server's **Settings** → **OAuth Settings** → set **Client ID** to `support-inspector`, leave **Client Secret** empty, set **Scopes** to the space-separated `tickets:read tickets:write`, copy the displayed **Redirect URI** into Keycloak, save, clear the failed server OAuth state, then reconnect. Inspector defaults **Request refresh token** on; because Keycloak advertises `offline_access`, Inspector may add that scope and `prompt=consent`. Turn it off only if refresh-token behavior is outside the local evidence or the provider rejects that request.

### Keycloak 26.8 access-token subject

Keycloak no longer adds `sub` unconditionally to access tokens. Since Keycloak 25, the realm's built-in `basic` client scope contains a `Subject (sub)` mapper (`oidc-sub-mapper`) and is normally attached to OIDC clients as a default scope. A client imported with only the tutorial's custom default scope can therefore receive a valid signed token with the expected issuer and audience but no `sub`. This is an access-token configuration issue; an ID-token workaround is incorrect for the MCP resource server. ([Keycloak 25 migration note](https://www.keycloak.org/docs/26.8.0/upgrading/#new-default-client-scope-basic), [Keycloak server administration guide](https://www.keycloak.org/docs/latest/server_admin/#_pairwise-subject-identifier-mapper), [Keycloak protocol mapper catalog](https://www.keycloak.org/admin-api/protocol-mappers))

Prefer attaching the existing built-in `basic` scope to the client:

```text
GET /admin/realms/support-demo/client-scopes
PUT /admin/realms/support-demo/clients/{client-uuid}/default-client-scopes/{basic-scope-uuid}
```

Find the scope by the exact name `basic`; the second call has no body. Then clear Inspector's saved OAuth state/reconnect so that Keycloak issues a fresh access token. The expected token now has an immutable user ID in `sub`; keep `tenant_id` as the separately verified routing boundary.

Do not rely on the client's `defaultClientScopes` array in `PUT /admin/realms/{realm}/clients/{client-uuid}` for this repair. Keycloak 26.8 exposes dedicated default-scope assignment endpoints, and the client update path does not reconcile scope assignments. The tutorial setup should add `basic` to the same explicit assignment loop that already attaches `tickets:read`, `tickets:write`, and `offline_access`. If a nonstandard realm genuinely lacks the built-in scope, create an equivalent OIDC client scope and add this mapper through the scope's protocol-mapper endpoint, or add the mapper directly to this client:

```json
{
  "name": "Subject (sub)",
  "protocol": "openid-connect",
  "protocolMapper": "oidc-sub-mapper",
  "config": {
    "access.token.claim": "true",
    "lightweight.claim": "false",
    "introspection.token.claim": "true"
  }
}
```

Attaching Keycloak's built-in `basic` scope is preferable because it preserves the platform default (including its `auth_time` mapper) and avoids a tutorial-specific identity definition. ([Keycloak 26.8 Admin REST API](https://www.keycloak.org/docs-api/26.8.0/rest-api/index.html), [Keycloak 26.8 client-scope implementation](https://github.com/keycloak/keycloak/blob/26.8.0/services/src/main/java/org/keycloak/services/resources/admin/ClientResource.java))

For the separate `tenant_id` claim, Resource Indicators only validates the requested resource and constrains `aud`; it does not enable lightweight access tokens or remove custom claims. Lightweight tokens require the separate `use-lightweight-access-token` client-policy executor. A normal token uses the user-attribute mapper's `access.token.claim`; if lightweight tokens are intentionally enabled later, set that mapper's `lightweight.claim` too or use introspection. Keycloak 26.8's full client `PUT` does reconcile nested `protocolMappers`: it updates or creates entries by protocol plus name and removes existing client-level mappers omitted from the submitted list. The dedicated mapper endpoints are therefore not mandatory, but are safer for idempotent automation that must preserve unrelated mappings. The tutorial's explicit mapper upsert plus admin-managed user-profile attribute and read-back verification is the robust pattern. ([Keycloak MCP guide](https://www.keycloak.org/securing-apps/mcp-authz-server), [Keycloak mapper reconciliation source](https://github.com/keycloak/keycloak/blob/26.8.0/server-spi-private/src/main/java/org/keycloak/models/utils/RepresentationToModel.java), [Keycloak user-profile documentation](https://www.keycloak.org/docs/latest/server_admin/#understanding-managed-and-unmanaged-attributes))

## Incompatibilities to keep visible during implementation

1. OpenAI's current authentication page still contains v1 TypeScript imports (`@modelcontextprotocol/sdk/server/mcp.js`) and raw Zod shapes in some tool snippets. Use it for ChatGPT behavior, not for the v2 package/import baseline.
2. `@modelcontextprotocol/server.createMcpHandler` returns an object; `mcp-handler.createMcpHandler` returns a route function. Do not substitute one signature for the other.
3. The v2 server does not derive `authInfo` from headers. The auth middleware must verify the bearer token and pass/attach `AuthInfo` before MCP handling.
4. `legacy: "stateless"` is the official handler default for 2025-era clients; `legacy: "reject"` is modern-only. Capture target-host compatibility before rejecting legacy traffic.
5. Stock Keycloak 26 + ChatGPT CIMD is a documented incompatibility. A successful Inspector CIMD login or Claude login does not establish ChatGPT compatibility.
6. Inspector is a development client, not deployment conformance or security certification.

## Runtime correction from the implemented integration test

The compiled Express example above must explicitly pass `request.body` as the third argument to the Node handler because `createMcpExpressApp` already consumed the stream with its JSON parser. Use `(request, response) => nodeHandler(request, response, request.body)`. Mounting `toNodeHandler(handler)` directly compiled but returned `Parse error: Invalid JSON` in the real HTTP test. This is why compile evidence alone is not runtime evidence.
