# SEO and marketing evidence

[seo-and-marketing.db](seo-and-marketing.db) is the repository-local SQLite database for our dated observations and separately stored analysis. It contains **383 findings: 216 YouTube, 85 LinkedIn and 82 Instagram**, plus **13 keyword observations**, supported by **56 evidence files** observed on **14–21 October 2026**. It also retains **five full documents and five external short-video comparisons**. All preceding account analytics and keyword observations are preserved. [Readable SQL snapshot](seo-and-marketing.sql) · [Days 1–8 cross-platform audit](../series/social-reach-audit-2026-10-21/README.md) · [Short-form external research](../series/shorts-external-research-2026-10-21/README.md) · [Initial analysis](../series/analytics-2026-10-14/README.md) · [15 October review](../series/analytics-2026-10-15/README.md) · [17 October research](../videos/2026-10-16-context-engineering-short/upload/metadata-research.md).

## Contents

- `evidence`: capture date, repository-relative evidence path and SHA-256.
- `findings`: platform, post/video ID, category, metric, numeric or text value, unit, availability, reporting period, named snapshot, exact supporting excerpt and limitations. The existing `video_id` column holds a YouTube video ID, LinkedIn activity ID or Instagram Reel shortcode; uniqueness includes platform.
- `keyword_observations`: term, average normalized index (0–100), scope, time window, source, evidence reference, exact Average-row excerpt and caveat. These are separate from post/video findings.
- `audit_documents`: full UTF-8 content of the observations, report and platform guidance, each linked to its dated, hashed evidence file. Recommendations and hypotheses stay in these documents, not measured `findings` rows.
- `external_video_comparisons`: five separately scoped public YouTube Shorts examples, with URL, uploader/title, displayed runtime, rounded views, displayed age/current subscribers, timestamped visual notes, exact evidence row and review limitations. These are not account metrics or causal growth evidence.

Topics include views, search/feed/external traffic shares, viewing duration, stayed/swiped percentages, retention availability, subscriber changes and observed titles. Day 4's original and saved replacement titles have different snapshot labels. This records a metadata change, not evidence that it increased reach. The database does not connect to the website or an external service.

The [14 October Google Trends capture](../series/keyword-research-2026-10-14/google-trends-comparison.txt) compares `kv cache`, `kv caching`, `prompt caching`, `semantic caching` and `prefill vs decode`: average indices 46, 2, 17, 2 and 1 respectively, for Worldwide, All categories, Web Search, Past 12 months. The [15 October comparison](../series/analytics-2026-10-15/youtube-search-trends.txt) uses the same terms and scope but **YouTube Search**, with average indices 33, 0, 5, 0 and 0. These are separately normalized views, not raw demand values to compare across search types, monthly or absolute search volume, or measured performance uplift. A displayed zero can reflect low or rounded interest; it does not establish no searches. Related rising-query percentages were not forced into the normalized-index table or imported as recommendations.

The `analytics-2026-10-15` snapshot adds 58 observations from the four videos' Overview, Reach and Engagement captures. Day 1's 23-second Since published duration and 22-second lifetime retention-card duration are separate metrics/windows. Day 2–4 retention curves and Day 3 subscriber change remain unavailable. `youtube_search_terms_report` stores the partial displayed rows as text: their percentages are within YouTube-search traffic, not all video views or complete query coverage. Irrelevant or ambiguous rows are observed report contents, not keyword recommendations. Realtime and processing unique-viewer estimates are excluded.

Metadata adds 34 observations in separate dated snapshots: `metadata-before-2026-10-15`, `metadata-refresh-2026-10-15` for Days 1–3, and `metadata-verification-2026-10-15` for unchanged Day 4. Stored fields are title, description, tags, related-video ID, visibility and the disabled Save state after reload; pre-edit records contain only fields actually captured. Day 1 has eight final tags, Day 2 retains 17, and Days 3–4 retain 14 each. Day 2–3 titles/tags remain unchanged; Day 4 explicitly records `changesThisReview=false`. No metadata result is attributed to the analytics captured before these edits. Planned copy and the failed Day 1 pre-edit DOM capture are excluded. The verified structured JSON extracts and paired final DOM captures are hashed in `evidence`.

The `social-links-2026-10-15` snapshot adds exactly eight observations and eight evidence files: each final description and its disabled Save state after reload. All four descriptions include the verified portfolio, GitHub, LinkedIn and Instagram URLs; duplicate older Netlify website blocks were removed from Days 3–4. Titles match the preceding saved metadata. The prior 132 findings and 10 keyword observations are preserved; this is saved-description evidence, not a measured traffic result.

The `analytics-2026-10-17` snapshot adds **14 Day 5 observations** from the retained Overview, Reach and Engagement captures: 74 views, 31 engaged views, rounded 0.2 hours of watch time, 25-second average view duration, 44.9% stayed/55.1% swiped, five displayed traffic-source shares, the partial search-term report, unavailable subscriber change and unavailable lifetime retention curve. Watch time stays as the text `0.2 hours` because the schema has no hours unit; it is not converted to falsely precise seconds. Since published panels cover 15 October—Now at the 17 October capture. The retention curve keeps its distinct Since uploaded (lifetime) window. Realtime, still-processing unique viewers and inferred percentage viewed are excluded. The sole displayed search term, `routing` at 5.6%, is a share within search traffic, not all views or a Day 6 keyword recommendation.

The [17 October Trends capture](../videos/2026-10-16-context-engineering-short/upload/google-trends-youtube-2026-10-17.txt) adds **three average-index observations**: `context engineering` 5, `prompt engineering` 65 and `LLM context` 1. Scope: Worldwide, All categories, YouTube Search, Past 12 months. This is a new shared comparison, not directly comparable as raw demand with earlier charts or evidence of rapid growth. These additions use four new hashed evidence files. All preceding 140 findings, 10 keyword observations and 47 evidence records were compared and preserved. The synchronized SQL snapshot, evidence and constraints passed `python3 playbook/data/verify.py` before these counts were updated.

## Accuracy rules

1. Add only an observation that we checked against retained evidence. Save the dated capture in this repo, register its hash, then include a supporting excerpt and its correct reporting window. A file hash establishes evidence integrity, not truth on its own; inspect the source before importing.
2. Preserve history. Append a new snapshot for new observations; never overwrite an older value merely because current analytics differ. For corrections, document the reason and retain the underlying source.
3. Missing or processing values use `status = 'unavailable'` with both values `NULL`. A dash is not zero. Day 4's preliminary 0%/100% watch-choice display was excluded because its denominator was not established.
4. Keep different panels and windows separate. In the 14 October snapshot, Day 1's 58.3% engagement card is Since published; its 58.8% retention card is Since uploaded (lifetime). Both remain separately named; no cause for the discrepancy is asserted. Do not combine them or mix realtime data into these snapshots.
5. Traffic percentages are shares of views, not impressions or CTR. Average view duration is rounded and applies to engaged views; it is not completion rate. The first sample is small and uploads have different ages and audiences.
6. Proposed titles, Reddit anecdotes, ranking theories, universal retention targets and claims that edits caused growth belong in narrative research notes or explicitly labelled `audit_documents`, not measured `findings` rows. No SEO uplift or organic ranking measurement has been established. Processing unique-viewer estimates and calculated percentage-viewed estimates are excluded.
7. Keyword interest must retain its source, shared comparison, scope and time window. Register the capture hash and exact supporting row, then keep observations separate from video metrics. Do not turn a Google Trends normalized index into volume or a predicted result; the uniqueness key prevents duplicate term/scope/window/source entries from the same capture while allowing later evidence.

`percent` stores bounded shares/rates (0–100). The separate `percentage_viewed` unit stores observed nonnegative APV, which may exceed 100%; it is not a completion rate. No credentials or browser profiles are database dependencies; all registered evidence is retained inside the repository.

## 21 October cross-platform audit

Snapshot `social-reach-audit-2026-10-21` adds **229 observations** across published Days 1–8, including per-platform reach/conversion, YouTube engagement, separate lifetime retention cards and traffic sources, LinkedIn native-video watch metrics and link visits, and **16 explicitly unavailable Instagram watch-time/retention fields**. The separate Day 8 content-list and Analytics view counts are retained. The 24.9% dashboard APV retains its own panel/window. No date-normalized uplift, derived completion rate or causal ranking result is invented.

Evidence is the audit's compact **manual Chrome transcription**, not raw API exports or a new refresh. The full report, observation notes (including channel totals, the anime/Facebook comparator's unresolved scope and creative-review limits), and primary-source guidance are also stored verbatim in `audit_documents`. This preserves depth without turning interpretation or ambiguous cross-platform counts into measured results. Day 9 remains a preview, not a published performance observation.

The report wording was refined on 23 October after review, without changing any observation or metric. The 21 October captured report remains preserved as `social-reach-audit-2026-10-21-report` and the revised report is stored under `social-reach-audit-report-revision-2026-10-23`. This documentation revision does not refresh the platform analytics.

[social_audit.py](social_audit.py) imports this fixed dated audit transactionally and checks that existing rows survive unchanged. Running it again checks existing values rather than updating them or creating duplicates. A changed dated source requires a new snapshot, not an overwrite. The playbook's [section 11](../video-production.md#11-design-shorts-for-attention-and-understanding) and [brief](../templates/video-brief.md#audience-review-applied-before-scripting) require these lessons to be considered before each new script; the data does not automatically rewrite approved scripts or schedule monitoring.

## Read it

The external-research snapshot `shorts-external-research-2026-10-21` stores the complete comparison report and primary-source notes in `audit_documents`, including Reddit/Medium anecdotes, official guidance, recommendations and experiment plans with their original caveats and links. Public video displays remain text to preserve rounding and the Code Jana runtime discrepancy. No external creator's views are added to our account's `findings`.

```sql
SELECT title, url, duration_display, views_display, age_display,
       subscribers_display, visual_checks, caveat
FROM external_video_comparisons
WHERE snapshot = 'shorts-external-research-2026-10-21';

SELECT kind, content FROM audit_documents
WHERE snapshot = 'shorts-external-research-2026-10-21';
```

From the repository root, using the system SQLite CLI:

```sh
sqlite3 -readonly -header -column playbook/data/seo-and-marketing.db \
  "SELECT e.observed_on, f.video_id, f.metric, COALESCE(f.text_value, CAST(f.numeric_value AS TEXT), 'unavailable') AS value, f.unit, f.reporting_period, f.snapshot FROM findings f JOIN evidence e ON e.id = f.evidence_id ORDER BY f.video_id, f.id;"
```

For a finding's evidence and caveats:

```sql
SELECT f.metric, f.evidence_quote, f.caveat, e.path, e.sha256
FROM findings f JOIN evidence e ON e.id = f.evidence_id
WHERE f.video_id = 'fdulpDUOA_E';
```

For the separately scoped keyword observations:

```sql
SELECT k.term, k.normalized_value, k.scope, k.time_window, k.source,
       k.evidence_quote, k.caveat, e.observed_on, e.path, e.sha256
FROM keyword_observations k JOIN evidence e ON e.id = k.evidence_id
ORDER BY k.id;
```

For the new per-platform metrics and full report:

```sql
SELECT platform, video_id, metric, numeric_value, text_value, unit, status,
       reporting_period, evidence_quote, caveat
FROM findings
WHERE snapshot = 'social-reach-audit-2026-10-21'
ORDER BY platform, video_id, id;

SELECT d.kind, d.content, e.observed_on, e.path, e.sha256
FROM audit_documents d JOIN evidence e ON e.id = d.evidence_id
WHERE d.snapshot = 'social-reach-audit-2026-10-21';
```

## Maintain and verify

Enable `PRAGMA foreign_keys = ON` on any writing connection. Keep the `.sql` dump synchronized after reviewed database edits; it provides a readable version-control diff. Retain its leading `PRAGMA foreign_keys = ON;` so restores enforce references; Python's `iterdump()` does not add that directive itself. Do not restore it into the live database: it is a complete snapshot intended for an empty database. Future DB files and restores must remain in this repository.

When dumping, place `audit_documents` inserts after the referenced evidence exists: alphabetical `iterdump()` order otherwise inserts them too early. The importer performs this ordering and the verifier restores with foreign keys enabled.

```sh
python3 playbook/data/verify.py
```

This standard-library check opens the database read-only, checks integrity and foreign keys, validates repository-contained evidence paths/dates/hashes/excerpts, checks the historical analytics baselines and missing-data handling, and checks each keyword's column/value association and scope against its retained comparison. It verifies displayed search-term shares against their quoted rows and metadata values against the captured JSON, including preserved titles/tags, unchanged Day 4 and saved/Public state. It also compares all 229 audit records against the transcription-derived import, checks eight posts per platform and unavailable fields, checks all stored document bodies byte-for-byte against their hashed sources, and checks all five external video records against the report's original table, separately from account findings. It rebuilds the SQL snapshot in memory and tests value bounds (including APV above 100%), required fields, platform restrictions, references and uniqueness there. It does not refresh analytics or Trends data, prove the original manual transcription independently, or certify a causal marketing result. No additional package, server, ORM, dashboard or scheduler is required.
