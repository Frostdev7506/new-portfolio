# DeepSeek Search & Fetch API cost notes — 2026-10-21

Research cutoff: **21 October 2026 (Asia/Kolkata)**. Sources are first-party product pages/docs only. Prices can change; recheck DeepSeek's live pricing page before publication.

## Strongest honest hook

> **DeepSeek priced web search at 75 cents per 1,000 successful calls — about 1,333 successful Search requests for one dollar — and failed calls, timeouts, and empty searches do not count.**

Short alternative for a Search + Fetch workflow:

> **Search the web, then fetch a page: 1,000 successful pairs cost $1.50 before any separate model usage.**

Do not say “cheapest search API” or imply quality parity: the reviewed primary sources establish list prices, not an equivalent-output benchmark.

## Exact DeepSeek denominators

| Item | Official billing unit | Derived cost |
| --- | ---: | ---: |
| Search | $0.75 / 1,000 **successful requests** | $0.00075 each |
| Fetch | $0.75 / 1,000 **successful requests** | $0.00075 each |
| One successful Search + one successful Fetch | two separately billed requests | $0.0015 per pair; $1.50 / 1,000 pairs |
| 10,000 successful requests to either endpoint | — | $7.50 |
| 100,000 successful requests to either endpoint | — | $75 |
| 1,000,000 successful requests to either endpoint | — | $750 |

Sources: [DeepSeek Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) and [Search & Fetch guide](https://api-docs.deepseek.com/guides/search/) (accessed 2026-10-21).

## Complete billing rules

- Search and Fetch are standalone request-priced APIs. Their endpoint charge is **not based on tokens** and is **not based on the number of returned results**.
- A request is billable only if it returns **HTTP 200 and a usable result**:
  - Search: the `results` array must be non-empty.
  - Fetch: the response must contain page content.
- Failed requests, timeouts, and Search responses with no results are not billed. This includes an HTTP 429 rate-limit failure under the success-only rule.
- Search `count` may be 1–50 and does not change the request price. Asking Search to include page content with `need_content` also does not create a token charge; it remains one Search request.
- Search and Fetch endpoint output itself has no token fee. If an agent also calls a DeepSeek model, that **separate model usage** is still billed by its input/output tokens under the model rate card. Do not combine the model and search prices into one number without a stated token workload.
- Fees deduct from topped-up or granted balance; when both exist, DeepSeek says granted balance is used first.
- Live account limits on 2026-10-21 are Search **100 QPS** and Fetch **25 QPS**, independently measured per account across API keys. Fetch also has an additional, unspecified per-domain QPS limit.

Primary source: [DeepSeek Search & Fetch guide — Billing, Errors, Rate Limits](https://api-docs.deepseek.com/guides/search/) (accessed 2026-10-21).

## Exactly what is temporarily free

- DeepSeek opened Search and Fetch publicly on **17 October 2026**.
- The temporary waiver applies specifically to Search/Fetch calls made by **server-side tools in DeepSeek Harness, Claude Code, and Codex for DeepSeek API users**.
- Those integration calls are free through **31 October 2026, 15:59:59 UTC**; per-request billing begins **31 October 2026 at 16:00 UTC**, which is **1 November 2026 at 00:00 Beijing time (UTC+8)** and **31 October 2026 at 21:30 India time**.
- The official wording does not extend this waiver to direct calls to `POST /v1/tools/search` or `POST /v1/tools/fetch`. Treat direct standalone endpoint calls as subject to the published rate during this period.
- Once the waiver ends, the guide says standard per-successful-request billing applies to those server-side calls; it does not announce a separate integration rate.

Sources: [DeepSeek launch announcement](https://api-docs.deepseek.com/news/news261017/) (2026-10-17; exact UTC start), [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing/) and [Search & Fetch guide](https://api-docs.deepseek.com/guides/search/) (accessed 2026-10-21).

## One comparable public rate

Brave's official Search plan lists **$5 per 1,000 requests** and includes **$5 of automatically applied free credit each month**. Against that public request rate, DeepSeek's $0.75 per 1,000 successful Search requests is:

- **15% of Brave's nominal rate**;
- **85% lower**; or
- Brave's nominal rate is **6.67×** DeepSeek's.

Use the comparison as a list-price comparison only. The products return different payloads and expose different features, and DeepSeek uniquely states a successful-result billing condition on the reviewed pages. Source: [Brave Search API — Plans](https://brave.com/search/api/) (accessed 2026-10-21).

## Safe on-screen claims

1. **$0.75 / 1,000 SUCCESSFUL SEARCH REQUESTS**
2. **NO RESULT? NO CHARGE.**
3. **SEARCH + FETCH = $1.50 / 1,000 SUCCESSFUL PAIRS**
4. Optional comparison: **15% OF BRAVE'S PUBLIC SEARCH REQUEST RATE** with footnote: `List price only; payloads and billing rules differ.`

Avoid compressing “successful requests” to “requests” in the final factual card; that word is the main billing caveat and strengthens the claim.

## B-roll sources

Both selections are real Pexels footage, 4K landscape, and suitable for several short beat cuts mixed with a few generated graphic frames.

### 1. Dark data-center server rack

- **Clip:** [Close Up of a CPU — Pexels video 7140928](https://www.pexels.com/video/close-up-of-a-cpu-7140928/)
- **Creator:** [MrColo](https://www.pexels.com/@mrcolo-12653218/)
- **Official description:** detailed server units with LED lights in a dark data-center room.
- **Specs shown by Pexels:** 3840×2160, 16:9, 9 seconds, 24 fps.
- **Official download:** [Pexels download action](https://www.pexels.com/download/video/7140928/) · [resolved 4K MP4](https://videos.pexels.com/video-files/7140928/7140928-uhd_3840_2160_24fps.mp4)
- **Edit use:** establish the infrastructure at the opening; the short lateral/detail movement should support two or three 0.4–0.8-second cuts around the first pricing reveal.

### 2. Glowing network-cable macro

- **Clip:** [Blue Colored Cables — Pexels video 1085656](https://www.pexels.com/video/blue-colored-cables-1085656/)
- **Creator:** [Dima Krivoy](https://www.pexels.com/@dima-krivoy-413413/)
- **Official description:** close-up network cables with glowing LED lights in a server room.
- **Specs shown by Pexels:** 3840×2160, 16:9, 24 seconds, 25 fps.
- **Official download:** [Pexels download action](https://www.pexels.com/download/video/1085656/) · [resolved 4K MP4](https://videos.pexels.com/video-files/1085656/1085656-uhd_3840_2160_25fps.mp4)
- **Edit use:** use as the tactile macro layer between server-wide shots and generated price cards; different LED/cable details can supply several distinct beat cuts from one clip.

### Pexels licence check

The current [Pexels licence](https://www.pexels.com/license/) says its photos and videos may be downloaded and used free, attribution is not required, modification is allowed, and social posting on services including Instagram and YouTube is an expressly listed use. It also prohibits implying that people or brands shown in the imagery endorse a product, selling unaltered copies, redistributing the footage on another stock platform, and using it as a trademark.

For this edit: crop, grade, time-remap, caption, and combine the footage with original graphics; do not state or visually imply that Pexels, MrColo, Dima Krivoy, or any visible equipment brand endorses DeepSeek. Attribution is optional under the licence but creator credits in the post description are a clean editorial practice. Licence and clip metadata checked **2026-10-21**.
