# Free hosted MCP demo stack — verified 2026-10-26

## Decision

Use **two Vercel Hobby projects + one Neon Free Postgres project + one Auth0 Free tenant** for the personal educational hosted chapter.

- `support-mcp`: the public MCP resource server at a stable production `https://<project>.vercel.app/mcp` URL.
- `support-api`: the separately deployed ticket API, reachable only through its short-lived delegated JWT contract.
- Neon Free: shared persistent PostgreSQL for tickets, drafts, idempotent commit state, and database-backed rate limiting.
- Auth0 Free: OAuth/OIDC authorization server; the MCP server remains the resource server and verifies every JWT with `jose`.

This is the smallest adaptation that preserves the tutorial's production-shaped trust boundaries. It does **not** make the free deployment production-grade.

## Why this stack qualifies

| Requirement | Verified fit | Important boundary |
| --- | --- | --- |
| No card / no trial credit | Neon advertises `$0`, no time limit, and no card. Auth0 advertises `$0` and no card. Vercel Hobby is a free tier with no billing cycle; do not add paid services or a payment method. | Auth0 custom domains require card verification, so use the tenant domain. |
| Stable public HTTPS MCP URL | Each Vercel project has a persistent production `*.vercel.app` URL and managed HTTPS. | Do not use per-deployment preview URLs as the OAuth resource identifier. |
| Existing Node/Express runtime | Vercel explicitly supports zero-config Express and Node 24; an Express app becomes one Vercel Function. | A project gets one Express function, so the current two-listener process should become two projects. |
| Persistent PostgreSQL | Neon Free provides 1 GB per project, 100 CU-hours/project/month, and scales to zero after five minutes. | It has cold starts and no free-plan SLA. Use the pooled connection URL. |
| OAuth suitable for MCP | Auth0 supports OAuth discovery, MCP resource indicators, JWT access tokens, API scopes, and CIMD/DCR client registration. | Resource Parameter Compatibility Profile is off by default; DCR is open registration and should not be the default. |
| No forced expiry | Neon Free has no time limit; Vercel Hobby and Auth0 Free are continuing free plans rather than expiring credits. | Providers can change or withdraw free tiers; this is not an uptime commitment. |

Primary plan evidence: [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Vercel terms](https://vercel.com/legal/terms), [Neon pricing](https://neon.com/pricing), [Neon plan limits](https://neon.com/docs/introduction/plans), and [Auth0 pricing](https://auth0.com/pricing).

## Exact hosted architecture

```text
ChatGPT / MCP Inspector
  │  OAuth authorization code + PKCE; resource=<canonical MCP URL>
  ├──────────────────────────────────────────────> Auth0 tenant HTTPS domain
  │
  │  Authorization: Bearer <Auth0 access token>
  ▼
support-mcp.vercel.app/mcp
  │  verifies signature + iss + aud/resource + exp/nbf + scopes
  │  derives subject and tenant only from the validated token
  │  mints a short-lived, audience-bound internal delegation JWT
  ▼
support-api.vercel.app
  │  verifies delegation JWT and enforces tenant/scope again
  ▼
Neon pooled PostgreSQL
```

Keep the current prepare/confirm/commit flow, transaction with `FOR UPDATE`, committed-draft replay, bounded inputs, tenant predicates, and database-backed rate limit. Do not move drafts, sessions, replay state, or rate limits into Vercel process memory.

## Minimal adaptation from `examples/mcp-support`

The current `src/main.ts` opens two Node HTTP listeners. Vercel supports an Express default export or a port listener, but converts one Express app into one Vercel Function. Preserve the boundary with two small deployable entry points instead of trying to bind two ports inside one function:

1. Export the result of `createApi(...)` as the default app for the `support-api` project.
2. Export `createMcpApp(...).app` as the default app for the `support-mcp` project.
3. Keep `app.listen(...)`, signal handlers, `server.close()`, and `pool.end()` only in the local executable. A serverless entry point must not own a permanent listener or depend on shutdown hooks.
4. Keep one module-scope `pg.Pool` per warm function instance. Use Neon's pooled connection string (`-pooler` hostname), TLS, conservative pool size/timeouts, and the existing transactional SQL. Never assume one process or pool survives the next request.
5. Run migrations as an explicit one-off local/CI step, not at function startup.
6. Pin the runtime in `package.json` with `"engines": { "node": "24.x" }`; Vercel currently lists Node 24 as its default supported runtime.
7. Set `API_URL` to the stable production URL of the API project and `MCP_URL` to the stable production MCP URL including `/mcp`. Keep `DELEGATION_SECRET` identical in the two projects and nowhere else.
8. Preserve the SDK bridge already verified locally: Express JSON parsing must run before `nodeHandler(request, response, request.body)`.
9. Use Streamable HTTP/stateless for the hosted capture. Legacy stateless compatibility may remain, but long-lived transports must not be presented as reliable under function-duration and cold-start limits.

Vercel accepts `src/index.ts`, `src/app.ts`, or `src/server.ts` and either a default Express export or a listener. It supports streaming, but the whole Express app is still one function with the function limits and ephemeral process state. Sources: [Express on Vercel](https://vercel.com/docs/frameworks/backend/express) and [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

### Environment split

`support-mcp` needs only server-side values:

```text
APP_MODE=production
MCP_URL=https://<mcp-project>.vercel.app/mcp
API_URL=https://<api-project>.vercel.app
OAUTH_ISSUER=https://<tenant>.<region>.auth0.com/
DELEGATION_SECRET=<random secret of at least 32 bytes>
```

`support-api` needs:

```text
DATABASE_URL=<Neon pooled PostgreSQL URL with TLS>
DELEGATION_SECRET=<same random secret>
```

Do not expose these as client/public variables, print them in logs, commit them, or show them in the recording. `OAUTH_ISSUER` must match Auth0 discovery exactly, including its trailing slash.

## Auth0 configuration that matches MCP

1. Use the assigned Auth0 HTTPS tenant domain. Do **not** enable an Auth0 custom domain: the Free plan requires card verification for that feature.
2. Register an Auth0 API whose Identifier is exactly the canonical MCP resource URL, for example `https://support-mcp.vercel.app/mcp`.
3. Define only the API scopes the server enforces: `tickets:read` and `tickets:write`.
4. In Tenant Settings → Advanced, enable **Resource Parameter Compatibility Profile**. Auth0 documents that without it, an MCP client's RFC 8707 `resource` parameter falls back to the UserInfo audience; with it, the resource is used as the token audience.
5. Store the synthetic demo user's immutable tenant assignment in `app_metadata`, not user-editable `user_metadata`. Add a Post Login Action that writes it to a collision-resistant **namespaced access-token claim**, for example `https://support-mcp.vercel.app/tenant_id`.
6. Adapt `Principal` parsing to require that namespaced claim. Continue to require immutable `sub`; never accept tenant, subject, or scopes from tool arguments.
7. Continue validating signature/JWKS, exact issuer, exact audience/resource, expiry/not-before, and required scope on every request. The OpenAI OAuth guide explicitly says the MCP server owns these checks.

Auth0 Action shape (illustrative; use the final canonical namespace):

```js
exports.onExecutePostLogin = async (event, api) => {
  const tenantId = event.user.app_metadata?.tenant_id;
  if (typeof tenantId === "string" && tenantId.length > 0) {
    api.accessToken.setCustomClaim(
      "https://support-mcp.vercel.app/tenant_id",
      tenantId,
    );
  }
};
```

Auth0 documents Post Login Actions for namespaced access-token claims. The server must fail closed if the claim is missing; do not silently assign a default tenant. Sources: [Auth0 MCP audience setting](https://support.auth0.com/center/s/article/mcp-audience-error-with-auth0), [custom claims](https://support.auth0.com/center/s/article/adding-custom-claims-to-tokens), and [Auth0 MCP GA](https://auth0.com/blog/auth0-auth-for-mcp-servers-generally-available/).

### OAuth client registration choice

Prefer **CIMD with manual pre-registration** for the deterministic recording, if the Free tenant dashboard exposes the current CIMD registration flow:

- OpenAI currently prefers CIMD and publishes a stable HTTPS client metadata document for eligible ChatGPT connections.
- Auth0's current CIMD API documents manual, idempotent registration by metadata URI as Generally Available.
- Copy the exact Client ID Metadata Document and redirect information displayed in the ChatGPT MCP management screen; do not guess a callback URL.

Auth0 announced automatic/dynamic CIMD registration as Early Access on 2026-10-22. Do not make an educational capture depend on an Early Access capability.

Fallback: enable classic DCR only in this isolated demo tenant, promote only the synthetic demo database connection to domain level so the dynamically created client can use it, create and reuse the one required connection, then turn DCR back off. Auth0 states that its DCR is open registration—anyone can create applications without a token—so leaving it enabled is not production-safe and can consume the Free tenant's client/application capacity. Never enable DCR in a tenant that also serves unrelated applications.

Sources: [OpenAI MCP authentication](https://developers.openai.com/plugins/build/auth), [Auth0 manual CIMD registration API](https://auth0.com/docs/api/management/v2/clients/register-or-update-a-cimd-client-via-metadata-uri), [Auth0 CIMD modes](https://auth0.com/blog/scaling-ai-agent-identity-cimd-application-profiles/), [Auth0 DCR warning](https://support.auth0.com/center/s/article/Dynamic-Client-Registration), and [Auth0's MCP setup example](https://auth0.com/blog/secure-csharp-mcp-server-with-auth0/).

## Canonical URL and audience rules

Choose the production MCP URL before configuring Auth0 and never use a Vercel preview deployment URL as an identifier.

These values must be byte-for-byte aligned:

- protected-resource metadata `resource`;
- the `resource` sent in authorization and token requests;
- Auth0 API Identifier;
- the JWT `aud` accepted by the resource server;
- `MCP_URL` / `expectedResource` in the MCP app.

Publish protected-resource metadata for the exact resource and retain the `WWW-Authenticate` challenge. OpenAI requires HTTPS metadata, authorization-code + PKCE S256, the `resource` value throughout the flow, and access-token audience/resource validation. Copy the redirect URI shown in the management UI because OpenAI may use either a stable or callback-specific URI depending on issuer-identification support. Source: [OpenAI MCP authentication](https://developers.openai.com/plugins/build/auth).

## Free-tier limits to say aloud

This is a **production-shaped educational demo**, not free production hosting.

### Vercel Hobby

- Personal, non-commercial use only; suitable for this personal educational demo, not a commercial SaaS workload.
- 4 active CPU-hours, 360 GB-hours provisioned memory, and 1,000,000 function invocations in the documented included usage.
- Five-minute function maximum, one hour of runtime logs, no email support, and no SLA.
- Quota exhaustion pauses the affected feature; the free tier has no billing cycle.
- Function processes are ephemeral and may be recycled. In-memory sessions, locks, idempotency, or audit state are invalid.

Source: [Vercel Hobby plan](https://vercel.com/docs/plans/hobby).

### Neon Free

- 100 CU-hours/project/month, up to 2 CU, 1 GB/project, 20 GB account total, and 5 GB transfer/project in current plan documentation.
- Compute scales to zero after five minutes; the first request after idle pays wake-up latency.
- Community support, one day of monitoring, limited restore history, and no SLA.
- Use the pooled connection URL; Neon recommends pooled connections for many concurrent connections and documents PgBouncer-backed pooling.

Sources: [Neon plans](https://neon.com/docs/introduction/plans), [Neon scale to zero](https://neon.com/docs/manage/endpoints/), and [Neon connection pooling](https://neon.com/docs/connect/connection-pooling).

### Auth0 Free

- `$0`, no card to sign up, up to 25,000 monthly active users, one tenant, three admins, one day of log retention, community support, and no SLA.
- The included custom-domain feature requires card verification; use the provider tenant domain to remain card-free.
- DCR is open registration and therefore inappropriate as a permanently exposed production enrollment policy.
- Keep this tenant isolated to the tutorial. Free-plan entity/application limits and short logs make it a poor shared operational tenant.

Source: [Auth0 pricing](https://auth0.com/pricing).

## Alternatives rejected

### Render Free + Neon + Auth0

Render can run the existing two-listener process with less refactoring, and its free web URL has managed TLS. It is worse for a live OAuth capture: a free web service sleeps after 15 minutes and can take about one minute to wake. Its own free Postgres expires after 30 days, so it does not meet persistent-free requirements. Render remains a fallback only if Vercel's two-project refactor proves unexpectedly incompatible. Source: [Render free services](https://render.com/docs/free).

### Vercel + Supabase Free

Supabase can combine Postgres and an OAuth 2.1 authorization server with PKCE, DCR, MCP guidance, and customizable token audience. However, its OAuth server is currently documented as Beta, it requires building/hosting a consent UI, and free projects may pause after low activity and need manual restoration. It creates more auth and data adaptation than Neon + Auth0. Sources: [Supabase MCP authentication](https://supabase.com/docs/guides/auth/oauth-server/mcp-authentication), [OAuth server](https://supabase.com/docs/guides/auth/oauth-server), and [free-project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).

### Cloudflare Workers + Neon + Auth0

Workers Free is attractive for stable HTTPS, but its documented 10 ms CPU limit and Worker runtime semantics make it a larger migration from the verified Node 24/Express 5 app. Source: [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/).

### Railway, Fly.io, or hosted Keycloak

Do not use a trial/credit grant and describe it as free. An always-on Keycloak container plus its database also exceeds the intended no-card free-tier envelope and adds more operational failure modes than the lesson needs. Keep Keycloak as the reproducible local fixture; use Auth0 only for the hosted OAuth chapter.

## Production delta

The architecture can graduate without changing the protocol model, but production requires paid/commercial hosting and operational controls:

- a plan that permits the workload, with uptime/SLO commitments and alerting;
- controlled custom domains and migration-safe canonical resource identifiers;
- database backups/PITR, tested restore, sufficient connection and storage headroom;
- longer security/audit log retention and export;
- OAuth client-registration governance (manual approval/CIMD policy rather than open DCR);
- secret rotation, rate-limit monitoring, WAF/abuse controls, and incident response;
- load, cold-start, token-refresh, tenant-isolation, and replay testing.

The video should say “production-shaped” or “the same trust boundaries used in production,” never “production-ready for free.”

## Pre-capture verification checklist

- Production MCP URL remains unchanged across redeploys and returns HTTPS health and protected-resource metadata.
- Auth0 discovery issuer exactly matches `OAUTH_ISSUER`; PKCE S256 is advertised.
- Login returns a JWT access token whose `aud` is the canonical MCP resource, with immutable `sub`, required scope, and the namespaced tenant claim.
- A wrong issuer, wrong audience, missing tenant, missing scope, and expired token each fail closed.
- Neon wakes after idle; one harmless read warms both functions and the database before the recorded take.
- Read calls remain tenant-scoped; write without `tickets:write` fails.
- Prepare changes no ticket; commit creates once; retrying the same `draft_id` replays the original result.
- Logs and screenshots contain no access token, refresh token, client secret, delegation secret, database URL, or personal account information.
- The recorded narration explicitly labels free-tier cold starts and non-commercial/no-SLA limits.
