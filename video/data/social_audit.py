"""Import the 21 October audit without replacing earlier evidence or findings."""

import hashlib
from pathlib import Path
import re
import sqlite3


FOLDER = Path(__file__).resolve().parent
REPO = FOLDER.parent.parent
AUDIT = REPO / "playbook/series/social-reach-audit-2026-10-21"
SNAPSHOT = "social-reach-audit-2026-10-21"
EVIDENCE_ID = SNAPSHOT + "-observations"
DOCUMENTS = {"observations": "observations.md", "report": "README.md",
             "platform_guidance": "platform-guidance.md"}


def findings():
    """Return observations with exact source excerpts; prose analysis stays separate."""
    source = (AUDIT / "observations.md").read_text()
    records = []
    common = ("Manual signed-in Chrome transcription on 2026-10-21, not an API export. "
              "Different post ages and small samples; counts may include creator activity. "
              "No causal effect of editing is established.")

    def add(platform, post_id, metric, value, unit, category, quote,
            period="since_published", caveat=""):
        assert quote in source, quote
        records.append(dict(platform=platform, video_id=post_id, category=category,
                            metric=metric, numeric_value=value if isinstance(value, (int, float)) else None,
                            text_value=value if isinstance(value, str) else None, unit=unit,
                            status="unavailable" if value is None else "observed",
                            reporting_period=period, snapshot=SNAPSHOT,
                            evidence_id=EVIDENCE_ID, evidence_quote=quote,
                            caveat=common + " " + caveat))

    def table(section):
        body = source.split("## " + section + "\n", 1)[1].split("\n## ", 1)[0]
        rows = [(line, [v.strip() for v in line.strip("|").split("|")])
                for line in body.splitlines() if re.match(r"\| [1-8] \|", line)]
        assert len(rows) == 8 and [int(row[1][0]) for row in rows] == list(range(1, 9))
        return rows

    yt = table("YouTube")
    li = table("LinkedIn")
    ig = table("Instagram")
    for line, row in yt:
        post_id = row[1]
        minutes, seconds = map(int, row[2].split(":"))
        add("youtube", post_id, "displayed_duration", minutes * 60 + seconds, "seconds",
            "retention", line, "at_capture", "Rounded Studio length, not exact source duration.")
        for metric, value, unit, category in [
            ("views_content_list", int(row[3]), "count", "reach"),
            ("engaged_views", int(row[4]), "count", "retention"),
            ("average_view_duration", sum(int(v) * m for v, m in zip(row[5].split(":"), (60, 1))), "seconds", "retention"),
            ("stayed_to_watch", float(row[6].strip("%")), "percent", "retention")]:
            add("youtube", post_id, metric, value, unit, category, line,
                "at_capture" if metric == "views_content_list" else "since_published",
                "Content-list views can lag Analytics. AVD applies to engaged views; not completion. "
                "Stayed-to-watch is the How viewers engaged card, not the lifetime retention card.")
    for line, row in li:
        for index, metric in enumerate(("impressions", "members_reached", "out_of_network_impressions_share",
                                         "reactions", "comments", "saves", "sends", "followers_gained"), 2):
            add("linkedin", row[1], metric, float(row[index].strip("%")),
                "percent" if index == 4 else "count", "reach" if index <= 4 else "conversion", line,
                caveat="Cumulative snapshot. Out-of-network split is of impressions, not unique reach. "
                "Days 1–6 are text/link or image posts; Days 7–8 have native video.")
        add("linkedin", row[1], "reposts", 0, "count", "conversion",
            "Reposts: 0 on each checked post.")
    for line, row in ig:
        for index, metric in enumerate(("views", "viewers", "non_follower_views_share", "likes", "comments",
                                         "saves", "shares", "follows"), 2):
            add("instagram", row[1], metric, float(row[index].strip("%")),
                "percent" if index == 4 else "count", "reach" if index <= 4 else "conversion", line,
                caveat="Follower split is of views, not unique reach. Days 1–6 batch-published Oct 17. "
                "Individual counts do not always reconcile with total interactions.")
        for metric in ("average_watch_time", "audience_retention_curve"):
            add("instagram", row[1], metric, None, "seconds" if metric == "average_watch_time" else "status",
                "retention", "The desktop panels checked expose Views, Viewers, Interactions, Saves, Shares and Follows, but no watch-time or timestamp-retention figures.",
                "at_capture", "Unavailable in the inspected desktop surface; not zero or proof of no data on mobile.")

    # Preserve additional panel observations without merging reporting windows.
    def paragraph(prefix):
        return next(p for p in source.split("\n\n") if p.startswith(prefix))

    quote = paragraph("Retention cards have")
    for day, stayed, duration in [(2, 73.7, 63), (5, 46.7, 25), (6, 27.9, 22), (7, 24.6, 19), (8, 37.9, 20)]:
        for metric, value, unit in [("stayed_to_watch_retention_card", stayed, "percent"),
                                    ("average_view_duration_retention_card", duration, "seconds")]:
            add("youtube", yt[day - 1][1][1], metric, value, unit, "retention", quote,
                "since_uploaded_lifetime", "Separate lifetime retention card; do not substitute for Since published.")
    for day, value in [(1, 28), (4, 25), (6, 23)]:
        add("youtube", yt[day - 1][1][1], "retention_at_30_seconds", value, "percent", "retention",
            paragraph("At 0:30"), "since_uploaded_lifetime", "Timestamp retention, not completion rate.")
    for day, metrics in [(2, {"traffic_search": 73.9, "traffic_shorts_feed": 8.7, "traffic_external": 3.3}),
                          (8, {"traffic_search": 47.5, "traffic_shorts_feed": 49.2, "traffic_other_youtube": 3.3})]:
        for metric, value in metrics.items():
            add("youtube", yt[day - 1][1][1], metric, value, "percent", "reach", paragraph("Day 2 Reach,"),
                caveat="Share of views in Reach, Since published; not feed impressions or CTR.")
    quote = paragraph("Day 8 overview/reach")
    for day, value in [(2, 92), (8, 61)]:
        add("youtube", yt[day - 1][1][1], "views_analytics_panel", value, "count", "reach", quote,
            caveat="Analytics panel differs from content-list snapshot; preserve both.")
    add("youtube", yt[7][1][1], "average_percentage_viewed_dashboard", 24.9, "percentage_viewed",
        "retention", quote, "at_capture", "Dashboard: first 1 day 8 hours; not completion rate; APV can exceed 100%.")
    for day, views, watch in [(7, 33, "10m59s"), (8, 30, "9m53s")]:
        for metric, value, unit in [("video_views", views, "count"), ("watch_time_displayed", watch, "text"),
                                    ("average_watch_time", 19, "seconds")]:
            add("linkedin", li[day - 1][1][1], metric, value, unit, "retention", paragraph("Native video Day"),
                caveat="Native video; two-second views include replays. Rounded display fields may not reconcile arithmetically.")
    for day, profiles in [(1, 31), (2, 2), (5, 1), (7, 1), (8, 1)]:
        add("linkedin", li[day - 1][1][1], "profile_viewers", profiles, "count", "conversion", paragraph("Reposts:"))
    for day, visits in [(1, 15), (2, 2)]:
        add("linkedin", li[day - 1][1][1], "youtube_link_visits", visits, "count", "conversion", paragraph("Reposts:"),
            caveat="Link visits, not distinct people or confirmed YouTube views.")
    for day, value in [(7, 6), (8, 4)]:
        add("instagram", ig[day - 1][1][1], "interactions_total_displayed", value, "count", "conversion",
            paragraph("Day 7 shows"), caveat="Preserve unreconciled platform total independently of component counts.")
    return records


def main():
    database = FOLDER / "seo-and-marketing.db"
    with sqlite3.connect(database) as db:
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        db.execute("BEGIN IMMEDIATE")
        baseline = {table: [tuple(r) for r in db.execute(f"SELECT * FROM {table} ORDER BY id")]
                    for table in ("findings", "evidence", "keyword_observations")}
        schema = db.execute("SELECT sql FROM sqlite_master WHERE name='findings'").fetchone()[0]
        if "CHECK(platform = 'youtube')" in schema:
            schema = schema.replace("CREATE TABLE findings", "CREATE TABLE findings_new", 1)
            schema = schema.replace("CHECK(platform = 'youtube')", "CHECK(platform IN ('youtube', 'instagram', 'linkedin'))")
            schema = schema.replace("'percent', 'text', 'status'", "'percent', 'percentage_viewed', 'text', 'status'")
            schema = schema.replace("'count','seconds','percent'", "'count','seconds','percent','percentage_viewed'")
            schema = schema.replace("UNIQUE(video_id,", "UNIQUE(platform, video_id,")
            schema = schema.replace("CHECK(unit != 'percent'", "CHECK(unit != 'percentage_viewed' OR numeric_value >= 0),\n    CHECK(unit != 'percent'")
            db.execute(schema)
            db.execute("INSERT INTO findings_new SELECT * FROM findings")
            db.execute("DROP TABLE findings")
            db.execute("ALTER TABLE findings_new RENAME TO findings")
        db.execute("""CREATE TABLE IF NOT EXISTS audit_documents (
            evidence_id TEXT PRIMARY KEY NOT NULL REFERENCES evidence(id),
            snapshot TEXT NOT NULL,
            kind TEXT NOT NULL CHECK(kind IN ('observations','report','platform_guidance')),
            content TEXT NOT NULL CHECK(length(trim(content)) > 0),
            UNIQUE(snapshot, kind)
        )""")
        for kind, filename in DOCUMENTS.items():
            path = AUDIT / filename
            content = path.read_bytes()
            source = (SNAPSHOT + "-" + kind, "2026-10-21", str(path.relative_to(REPO)), hashlib.sha256(content).hexdigest())
            previous = db.execute("SELECT * FROM evidence WHERE id=?", (source[0],)).fetchone()
            if previous:
                assert tuple(previous) == source, "Dated source changed; record a new snapshot rather than overwrite."
            else:
                db.execute("INSERT INTO evidence VALUES (?,?,?,?)", source)
            db.execute("INSERT OR IGNORE INTO audit_documents VALUES (?,?,?,?)",
                       (source[0], SNAPSHOT, kind, content.decode()))
            assert db.execute("SELECT content FROM audit_documents WHERE evidence_id=?", (source[0],)).fetchone()[0] == content.decode()
        for record in findings():
            keys = list(record)
            existing = db.execute("""SELECT * FROM findings WHERE platform=? AND video_id=?
                AND metric=? AND snapshot=? AND evidence_id=?""",
                tuple(record[k] for k in ("platform", "video_id", "metric", "snapshot", "evidence_id"))).fetchone()
            if existing:
                assert all(existing[k] == record[k] for k in keys), record
            else:
                db.execute(f"INSERT INTO findings ({','.join(keys)}) VALUES ({','.join('?' for _ in keys)})", tuple(record.values()))
        for table, rows in baseline.items():
            after = {r[0]: tuple(r) for r in db.execute(f"SELECT * FROM {table}")}
            assert all(after[r[0]] == r for r in rows), f"Prior {table} changed"
        assert not db.execute("PRAGMA foreign_key_check").fetchall()
    with sqlite3.connect(database) as db:
        statements = list(db.iterdump())
        documents = [s for s in statements if s.startswith('INSERT INTO "audit_documents"')]
        statements = [s for s in statements if not s.startswith('INSERT INTO "audit_documents"')]
        # iterdump sorts tables alphabetically; evidence must exist before document inserts.
        statements[-1:-1] = documents
        (FOLDER / "seo-and-marketing.sql").write_text("PRAGMA foreign_keys = ON;\n" + "\n".join(statements) + "\n")
    print(f"Imported {len(findings())} audit findings and 3 full documents; prior rows preserved.")


if __name__ == "__main__":
    main()
