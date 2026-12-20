"""Read-only verification of the repository's dated marketing evidence."""

from datetime import date
import hashlib
import json
from pathlib import Path
import re
import sqlite3

from social_audit import DOCUMENTS, SNAPSHOT, findings as social_audit_findings


folder = Path(__file__).resolve().parent
repo = folder.parent.parent
database = folder / "seo-and-marketing.db"
assert database.resolve().is_relative_to(repo)
db = sqlite3.connect(database.as_uri() + "?mode=ro", uri=True)
db.row_factory = sqlite3.Row
db.execute("PRAGMA foreign_keys = ON")
assert db.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
assert not db.execute("PRAGMA foreign_key_check").fetchall()

captures = {}
for source in db.execute("SELECT * FROM evidence"):
    date.fromisoformat(source["observed_on"])
    path = (repo / source["path"]).resolve()
    assert not Path(source["path"]).is_absolute()
    assert path.is_relative_to(repo), source["path"]
    content = path.read_bytes()
    assert hashlib.sha256(content).hexdigest() == source["sha256"], source["path"]
    captures[source["id"]] = content.decode("utf-8")

for finding in db.execute("SELECT * FROM findings"):
    source = captures[finding["evidence_id"]]
    assert finding["evidence_quote"] in source, finding["id"]
    assert finding["video_id"] in source, finding["id"]
    if finding["metric"] == "youtube_search_terms_report":
        for term in json.loads(finding["text_value"]):
            row = re.search(r'row "' + re.escape(term["term"]) + r' ([0-9.]+)%"', finding["evidence_quote"])
            assert row and float(row[1]) == term["share_percent"], finding["id"]
    if finding["snapshot"].startswith(("metadata-", "social-links-")):
        if finding["metric"] == "save_state":
            assert finding["text_value"] == "disabled" and 'button "Save" [disabled]' in source
        else:
            fields = {"related_video": "relatedVideo"}
            value = json.loads(source)[fields.get(finding["metric"], finding["metric"])]
            expected = json.dumps(value, ensure_ascii=False, separators=(",", ":")) if isinstance(value, list) else value
            assert finding["text_value"] == expected, finding["id"]

for observation in db.execute("SELECT * FROM keyword_observations"):
    source = captures[observation["evidence_id"]]
    average = re.search(r'row "Average((?: [0-9]+(?:\.[0-9]+)?)*)"', source)
    assert average is not None, observation["id"]
    columns = re.findall(r'- columnheader "([^"]+)"', source[:average.start()])[1:]
    values = [float(value) for value in average[1].split()]
    assert len(columns) == len(values), observation["id"]
    assert dict(zip(columns, values))[observation["term"]] == observation["normalized_value"]
    assert observation["evidence_quote"] == average[0], observation["id"]
    assert all(part in source for part in observation["scope"].split("; "))
    assert observation["time_window"] in source, observation["id"]

for kind in DOCUMENTS:
    document = db.execute("SELECT * FROM audit_documents WHERE snapshot=? AND kind=?", (SNAPSHOT, kind)).fetchone()
    assert document is not None, kind
    assert document["content"] == captures[document["evidence_id"]], kind

for document in db.execute("SELECT * FROM audit_documents"):
    assert document["content"] == captures[document["evidence_id"]], document["evidence_id"]

external_snapshot = "shorts-external-research-2026-10-21"
assert {row[0] for row in db.execute("SELECT kind FROM audit_documents WHERE snapshot=?", (external_snapshot,))} == {"report", "platform_guidance"}
comparisons = db.execute("SELECT * FROM external_video_comparisons WHERE snapshot=?", (external_snapshot,)).fetchall()
assert {row["video_id"] for row in comparisons} == {
    "CbAQUqnrDcA", "O32BKDeMEus", "UdPWr4NCdak", "IVRa1b7KxUs", "SkSGt0_vp8I"}
for comparison in comparisons:
    assert comparison["evidence_quote"] in captures[comparison["evidence_id"]]
    cells = [cell.strip() for cell in comparison["evidence_quote"].strip("|").split("|")]
    title = re.fullmatch(r'\[([^\]]+)\]\((https://www.youtube.com/shorts/([A-Za-z0-9_-]+))\)', cells[0])
    assert title is not None and len(cells) == 5
    assert (comparison["title"], comparison["url"], comparison["video_id"]) == title.groups()
    views, age = cells[2].split(" · ", 1)
    assert tuple(comparison[key] for key in ("duration_display", "views_display", "age_display", "subscribers_display", "visual_checks")) == (cells[1], views, age, cells[3], cells[4])
    assert comparison["platform"] == "youtube" and comparison["caveat"].strip()
assert not db.execute("SELECT 1 FROM findings WHERE snapshot=?", (external_snapshot,)).fetchone(), "External examples must not mix with account metrics"

audit_records = social_audit_findings()
assert db.execute("SELECT count(*) FROM findings WHERE snapshot=?", (SNAPSHOT,)).fetchone()[0] == len(audit_records)
for expected in audit_records:
    actual = db.execute("""SELECT * FROM findings WHERE platform=? AND video_id=?
        AND metric=? AND snapshot=? AND evidence_id=?""",
        tuple(expected[key] for key in ("platform", "video_id", "metric", "snapshot", "evidence_id"))).fetchone()
    assert actual is not None and all(actual[key] == value for key, value in expected.items()), expected

for platform in ("youtube", "instagram", "linkedin"):
    assert db.execute("SELECT count(DISTINCT video_id) FROM findings WHERE snapshot=? AND platform=?",
                      (SNAPSHOT, platform)).fetchone()[0] == 8, platform
assert db.execute("SELECT count(*) FROM findings WHERE snapshot=? AND status='unavailable'",
                  (SNAPSHOT,)).fetchone()[0] == 16

keywords = db.execute("SELECT term, normalized_value FROM keyword_observations WHERE evidence_id='google-trends-cache-comparison-2026-10-14' ORDER BY term").fetchall()
assert [tuple(row) for row in keywords] == [
    ("kv cache", 46), ("kv caching", 2), ("prefill vs decode", 1),
    ("prompt caching", 17), ("semantic caching", 2),
]

youtube_keywords = db.execute("SELECT term, normalized_value FROM keyword_observations WHERE evidence_id='google-trends-youtube-search-2026-10-15' ORDER BY term").fetchall()
assert [tuple(row) for row in youtube_keywords] == [
    ("kv cache", 33), ("kv caching", 0), ("prefill vs decode", 0),
    ("prompt caching", 5), ("semantic caching", 0),
]

metrics = ("views", "engaged_views", "average_view_duration", "stayed_to_watch", "traffic_search", "traffic_shorts_feed")
for video_id, expected in {
        "fdulpDUOA_E": (121, 94, 23, 58.3, 12.4, 16.5),
        "5rKn3R9MxU8": (50, 17, 81, 62.5, 68, 12),
        "vNJjm7b1QDU": (60, 22, 26, 40.4, 50, 31.7),
        "o20J-96a9RY": (83, 17, 23, 17.2, 7.2, 80.7)}.items():
    for metric, value in zip(metrics, expected):
        rows = db.execute("SELECT numeric_value FROM findings WHERE video_id=? AND metric=? AND snapshot='analytics-2026-10-15'", (video_id, metric)).fetchall()
        assert [row[0] for row in rows] == [value], (video_id, metric)

duration_panels = db.execute("SELECT metric, numeric_value, reporting_period FROM findings WHERE video_id='fdulpDUOA_E' AND metric IN ('average_view_duration','average_view_duration_retention_card') AND snapshot='analytics-2026-10-15' ORDER BY metric").fetchall()
assert [tuple(row) for row in duration_panels] == [
    ("average_view_duration", 23, "since_published"),
    ("average_view_duration_retention_card", 22, "since_uploaded_lifetime"),
]
missing_subscribers = db.execute("SELECT status, numeric_value, text_value FROM findings WHERE video_id='vNJjm7b1QDU' AND metric='subscribers_net' AND snapshot='analytics-2026-10-15'").fetchall()
assert [tuple(row) for row in missing_subscribers] == [("unavailable", None, None)]
missing_curves = db.execute("SELECT video_id, status, numeric_value, text_value FROM findings WHERE metric='audience_retention_curve' AND snapshot='analytics-2026-10-15' ORDER BY video_id").fetchall()
assert [tuple(row) for row in missing_curves] == [
    (video_id, "unavailable", None, None)
    for video_id in ("5rKn3R9MxU8", "o20J-96a9RY", "vNJjm7b1QDU")
]

for video_id, tag_count, related in [
        ("fdulpDUOA_E", 8, "5rKn3R9MxU8"),
        ("5rKn3R9MxU8", 17, "vNJjm7b1QDU"),
        ("vNJjm7b1QDU", 14, "o20J-96a9RY"),
        ("o20J-96a9RY", 14, "vNJjm7b1QDU")]:
    snapshot = "metadata-verification-2026-10-15" if video_id == "o20J-96a9RY" else "metadata-refresh-2026-10-15"
    saved = dict(db.execute("SELECT metric, text_value FROM findings WHERE video_id=? AND snapshot=?", (video_id, snapshot)))
    assert set(saved) == {"title", "description", "tags", "related_video", "visibility", "save_state"}
    assert len(json.loads(saved["tags"])) == tag_count and saved["related_video"] == related
    assert saved["visibility"] == "Public" and saved["save_state"] == "disabled"
    previous = dict(db.execute("SELECT metric, text_value FROM findings WHERE video_id=? AND snapshot='metadata-before-2026-10-15'", (video_id,)))
    if video_id in ("5rKn3R9MxU8", "vNJjm7b1QDU"):
        assert saved["title"] == previous["title"] and saved["tags"] == previous["tags"]
    if video_id == "o20J-96a9RY":
        assert saved["title"] == previous["title"] and saved["description"] == previous["description"]
        assert json.loads(captures['day4-metadata-verified-2026-10-15'])["changesThisReview"] is False
    else:
        assert "Next:" in saved["description"]
        day = {"fdulpDUOA_E": 1, "5rKn3R9MxU8": 2, "vNJjm7b1QDU": 3}[video_id]
        assert json.loads(captures[f'day{day}-metadata-after-2026-10-15'])["savedAfterReload"] is True

for day, video_id in enumerate(("fdulpDUOA_E", "5rKn3R9MxU8", "vNJjm7b1QDU", "o20J-96a9RY"), 1):
    saved = dict(db.execute("SELECT metric, text_value FROM findings WHERE video_id=? AND snapshot='social-links-2026-10-15'", (video_id,)))
    assert set(saved) == {"description", "save_state"} and saved["save_state"] == "disabled"
    assert all(url in saved["description"] for url in (
        "https://neerajbutola.in", "https://github.com/Frostdev7506",
        "https://www.linkedin.com/in/neeraj-butola/", "https://www.instagram.com/jareenforthewin/"))
    capture = json.loads(captures[f'social-links-day{day}-after-json-2026-10-15'])
    assert capture["savedAfterReload"] is True
    previous_title = db.execute("SELECT text_value FROM findings WHERE video_id=? AND metric='title' AND snapshot IN ('metadata-refresh-2026-10-15','metadata-verification-2026-10-15')", (video_id,)).fetchall()
    assert [row[0] for row in previous_title] == [capture["title"]]

for video_id, expected in {"fdulpDUOA_E": 118, "5rKn3R9MxU8": 48,
                           "vNJjm7b1QDU": 44, "o20J-96a9RY": 3}.items():
    values = db.execute("SELECT numeric_value FROM findings WHERE video_id=? AND metric='views' AND snapshot IN ('days-1-2-review','early-day-4-review')", (video_id,)).fetchall()
    assert [row[0] for row in values] == [expected]

missing = db.execute("SELECT status, numeric_value, text_value FROM findings WHERE video_id='o20J-96a9RY' AND metric IN ('engaged_views','average_view_duration') AND snapshot='early-day-4-review'").fetchall()
assert [tuple(row) for row in missing] == [("unavailable", None, None)] * 2
conflicting = db.execute("SELECT metric, numeric_value, reporting_period FROM findings WHERE video_id='fdulpDUOA_E' AND metric LIKE 'stayed_to_watch%' AND snapshot='days-1-2-review' ORDER BY metric").fetchall()
assert [tuple(row) for row in conflicting] == [
    ("stayed_to_watch", 58.3, "since_published"),
    ("stayed_to_watch_retention_card", 58.8, "since_uploaded_lifetime"),
]

restored = sqlite3.connect(":memory:")
restored.executescript((folder / "seo-and-marketing.sql").read_text())
assert list(db.iterdump()) == list(restored.iterdump()), "SQL snapshot differs from DB"
assert not restored.execute("PRAGMA foreign_key_check").fetchall()

comparison_template = dict(comparisons[0])
for changes in ({}, {"snapshot": "validation-only", "evidence_id": "missing-source"},
                {"snapshot": "validation-only", "evidence_quote": " "}):
    row = comparison_template | changes
    try:
        restored.execute(f"INSERT INTO external_video_comparisons ({','.join(row)}) VALUES ({','.join('?' for _ in row)})", tuple(row.values()))
    except sqlite3.IntegrityError:
        pass
    else:
        raise AssertionError(f"Invalid external comparison accepted: {changes}")

template = dict(db.execute("SELECT * FROM findings WHERE metric='stayed_to_watch' LIMIT 1").fetchone())
for changes in [{"numeric_value": 101}, {"numeric_value": None},
                {"status": "unavailable", "numeric_value": 0},
                {"platform": "unsupported"},
                {"unit": "percentage_viewed", "numeric_value": -1},
                {"evidence_id": "missing-source"}]:
    row = template | {"id": None, "snapshot": "validation-only"} | changes
    try:
        restored.execute(f"INSERT INTO findings ({','.join(row)}) VALUES ({','.join('?' for _ in row)})", tuple(row.values()))
    except sqlite3.IntegrityError:
        pass
    else:
        raise AssertionError(f"Invalid finding accepted: {changes}")

# APV can exceed 100%; bounded shares must still reject values over 100 above.
row = template | {"id": None, "snapshot": "validation-only-apv",
                  "metric": "average_percentage_viewed", "unit": "percentage_viewed", "numeric_value": 125}
restored.execute(f"INSERT INTO findings ({','.join(row)}) VALUES ({','.join('?' for _ in row)})", tuple(row.values()))

template = dict(db.execute("SELECT * FROM keyword_observations LIMIT 1").fetchone())
for index, changes in enumerate([
        {"normalized_value": -1}, {"normalized_value": 101},
        {"normalized_value": None}, {"normalized_value": "not-an-index"},
        {"term": " "}, {"scope": " "}, {"time_window": " "},
        {"source": "youtube"}, {"evidence_quote": " "}, {"caveat": " "},
        {"evidence_id": "missing-source"}, {}]):
    distinct_term = {"term": f"validation-only-{index}"} if changes else {}
    row = template | {"id": None} | distinct_term | changes
    try:
        restored.execute(f"INSERT INTO keyword_observations ({','.join(row)}) VALUES ({','.join('?' for _ in row)})", tuple(row.values()))
    except sqlite3.IntegrityError:
        pass
    else:
        raise AssertionError(f"Invalid keyword observation accepted: {changes}")

for value in (0, 100):
    row = template | {"id": None, "term": f"validation-only-{value}", "normalized_value": value}
    restored.execute(f"INSERT INTO keyword_observations ({','.join(row)}) VALUES ({','.join('?' for _ in row)})", tuple(row.values()))

count = db.execute("SELECT count(*) FROM findings").fetchone()[0]
keyword_count = db.execute("SELECT count(*) FROM keyword_observations").fetchone()[0]
document_count = db.execute("SELECT count(*) FROM audit_documents").fetchone()[0]
print(f"Verified {count} findings ({len(audit_records)} cross-platform audit observations), {keyword_count} keyword observations, {len(captures)} evidence files, {document_count} full documents, {len(comparisons)} external video comparisons, SQL restore and constraints; {database.stat().st_size:,} bytes.")
restored.close()
db.close()
