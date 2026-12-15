"""Rebuild the derived review files of the SOP_001-075 package from its two run rounds.

Reads <root>/runs and <root>/repeat-runs (written by review/batch.mts) and the previous release's
results (<prev>/runs/results.json) and review files, and writes:
  review/repeat.json, review/family-results.json, review/report.json, review/release.json,
  review/audit/NNN.json, review/逐例对照.csv, and the rows of 打开复核.html (facts, pages, anchors and the 19
  path summaries of each family, from index.json, review/fact-fixes-<version>.json and the runs).

Usage: python3 -I regen.py <root> <prev root> <version> <date> [--check]
  --check: write nothing; compare what would be written with <root>'s own files (for <root> == <prev>,
           the formulas must reproduce the existing files).
"""
import csv, hashlib, io, json, os, sys

ROOT, PREV, VERSION, DATE = sys.argv[1:5]
CHECK = "--check" in sys.argv
PATHS_A = ["reference", "alternative", "premature", "correction", "cap", "early-read", "skip-read", "idle", "repeat", "late-error"]
PATHS_B = ["reference", "alternative", "premature", "correction", "cap", "skip-read", "idle", "repeat", "late-error"]
CONTROLS = ["reference", "alternative", "premature", "correction", "cap", "early-read", "skip-read", "idle", "repeat", "late-error"]


def load(p):
    with open(p, encoding="utf-8-sig") as f:
        return json.load(f)


def dumps(o):
    return json.dumps(o, ensure_ascii=False, indent=2) + "\n"


OUT = {}


def write(rel, text):
    """Keep the file's own final newline or its lack (the review JSON files have none)."""
    p = os.path.join(ROOT, rel)
    if os.path.exists(p):
        with open(p, "rb") as f:
            f.seek(-1, os.SEEK_END)
            if f.read(1) != b"\n" and text.endswith("\n"):
                text = text[:-1]
    OUT[rel] = text


def h(x):
    return hashlib.sha256(json.dumps(x, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode()).hexdigest()


def fingerprint(run):
    steps = []
    for s in run["steps"]:
        ev = [e["msg"]["event"] for e in s["events"] if e["msg"].get("type") == "clinical_event"]
        steps.append([s["request"], s["before"], s["after"], ev])
    return h([run["initial"], run["final"], run["assessment"], steps])


def run_file(base, r):
    return os.path.join(base, r["no"], f'{r["mode"]}-{r["path"]}.json')


first = load(os.path.join(ROOT, "runs", "results.json"))
second = load(os.path.join(ROOT, "repeat-runs", "results.json"))
checks1 = load(os.path.join(ROOT, "runs", "checks.json"))
checks2 = load(os.path.join(ROOT, "repeat-runs", "checks.json"))
prev = load(os.path.join(PREV, "runs", "results.json"))
prev_family = load(os.path.join(PREV, "review", "family-results.json"))
prev_report = load(os.path.join(PREV, "review", "report.json"))
prev_release = load(os.path.join(PREV, "review", "release.json"))
prev_repeat = load(os.path.join(PREV, "review", "repeat.json"))
index = load(os.path.join(ROOT, "index.json"))
same_root = os.path.realpath(ROOT) == os.path.realpath(PREV)

key = lambda r: (r["no"], r["mode"], r["path"])
second_by = {key(r): r for r in second}
prev_by = {key(r): r for r in prev}
assert len(first) == len(second) == 1425, (len(first), len(second))

# ---- runs: fingerprints, events, scoring links ----
matches, events, links, traced = [], 0, 0, {}
for r in first:
    s = second_by[key(r)]
    a = load(run_file(os.path.join(ROOT, "runs"), r))
    b = load(run_file(os.path.join(ROOT, "repeat-runs"), s))
    fa, fb = fingerprint(a), fingerprint(b)
    matches.append({"run_id": r["run_id"], "repeat_run_id": s["run_id"], "first_sha256": fa, "repeat_sha256": fb, "match": fa == fb})
    events += sum(len(st["events"]) for st in a["steps"])
    ok = True
    for item in a["evidence"]:
        links += 1
        if item.get("met") and not (item.get("first_credit_action") and item.get("first_credit_events")):
            ok = False
    traced[key(r)] = ok


def norm_checks(c, batch):
    if isinstance(c, dict):
        return {k: norm_checks(v, batch) for k, v in c.items() if k not in ("world_hash", "firstHash", "afterHash")}
    if isinstance(c, list):
        return [norm_checks(x, batch) for x in c]
    if isinstance(c, str):
        return c.replace(f"-{batch}-", "-BATCH-")
    return c


checks_equal = norm_checks(checks1, "first") == norm_checks(checks2, "second")
repeat = {
    "method": prev_repeat["method"],
    "repeat_finished_utc": max(r["ended"] for r in second),
    "checked": len(matches),
    "matches": matches,
    "checks_equal_excluding_batch_ids_and_per_session_world_hash": checks_equal,
}
write("review/repeat.json", dumps(repeat))

# ---- family results ----
fam_prev = {f["no"]: f for f in prev_family["families"]}
families = []
for row in index if isinstance(index, list) else index["families"]:
    no = row["no"] if "no" in row else row["id"]
    families.append(no)
by_family = {}
for r in first:
    by_family.setdefault(r["no"], {}).setdefault(r["mode"], {})[r["path"]] = r
fam_out = []
for no in sorted(by_family):
    p = fam_prev[no]
    out = {"no": no, "id": p["id"]}
    outcomes = {}
    for mode in ("A", "B"):
        m = by_family[no][mode]
        o = dict(p["outcomes"][mode])
        o["reference"] = m["reference"]["success"]
        o["alternative"] = m["alternative"]["success"]
        o["reference_id"] = m["reference"]["run_id"]
        outcomes[mode] = o
    out["both_reference_passed"] = all(outcomes[m]["reference"] and outcomes[m]["alternative"] for m in ("A", "B"))
    out["outcomes"] = outcomes
    fam_out.append({k: out[k] for k in ("no", "id", "both_reference_passed", "outcomes")})
write("review/family-results.json", dumps({
    "unit": prev_family["unit"], "families": fam_out,
    "passed": sum(f["both_reference_passed"] for f in fam_out), "scoring_links_checked": links,
}))

# ---- report ----
report = dict(prev_report)
report["version"] = VERSION
report["initiated"] = len(first)
report["valid"] = sum(r["valid"] for r in first)
report["invalid"] = [r["run_id"] for r in first if not r["valid"]]
report["finished"] = sum(r["finished"] for r in first)
report["success"] = sum(r["success"] for r in first)
report["expected_behavior"] = sum(r["matched"] for r in first)
report["actions"] = sum(r["actions"] for r in first)
report["refused_actions"] = sum(r["refused"] for r in first)
report["events"] = events
report["controls_by_type"] = {
    c: {"total": sum(r["path"] == c for r in first), "success": sum(r["path"] == c and r["success"] for r in first),
        "matched": sum(r["path"] == c and r["matched"] for r in first)} for c in CONTROLS}
write("review/report.json", dumps(report))

# ---- release ----
release = dict(prev_release)
release["version"] = VERSION
release["date"] = DATE
write("review/release.json", dumps(release))

# ---- audit and per-family comparison ----
SAME = ("valid", "success", "matched", "score", "safety", "completed", "finished", "phase", "minutes", "actions",
        "warnings_blocked", "refused", "leak", "termination")


def same_path(a, b):
    if b is None:
        return False
    if any(a[k] != b[k] for k in SAME):
        return False
    codes = lambda r: [x.get("code") if isinstance(x, dict) else x for x in r["rejections"]]
    return codes(a) == codes(b)


rep_by = {m["run_id"]: m["match"] for m in matches}
checks_by = {(c["no"], c["mode"]): c for c in checks1}
csv_prev = list(csv.reader(io.StringIO(open(os.path.join(PREV, "review", "逐例对照.csv"), encoding="utf-8-sig").read())))
header, csv_rows = csv_prev[0], {r[0]: r for r in csv_prev[1:]}
col = {n: i for i, n in enumerate(header)}
new_rows = [header]
for no in sorted(by_family):
    runs = [r for r in first if r["no"] == no]
    prior = load(os.path.join(PREV, "review", "audit", f"{no}.json"))
    if same_root:
        prior_matched = prior["prior_paths_matched"]
    else:
        prior_matched = sum(same_path(r, prev_by.get(key(r))) for r in runs)
    audit = {
        "id": prior["id"],
        "compared_to": prior["compared_to"] if same_root else prev_release["version"],
        "prior_paths_matched": prior_matched,
        "age_review": prior["age_review"],
        "priority": prior["priority"],
        "source_digest_matched": prior["source_digest_matched"],
        "verified_actions": sum(traced[key(r)] for r in runs),
        "repeat_matches": sum(rep_by[r["run_id"]] for r in runs),
        "expert_review": prior["expert_review"],
    }
    write(f"review/audit/{no}.json", dumps(audit))
    row = list(csv_rows[no])
    if not same_root:
        row[col["本轮来源"]] = f"对照{prev_release['version']}复跑"
    row[col["旧版同名轨迹一致数"]] = str(prior_matched)
    row[col["本版脚本"]] = str(len(runs))
    row[col["行为符合预期"]] = str(sum(r["matched"] for r in runs))
    row[col["复跑一致"]] = str(audit["repeat_matches"])
    row[col["A参考分"]] = str(by_family[no]["A"]["reference"]["score"])
    row[col["B参考分"]] = str(by_family[no]["B"]["reference"]["score"])
    caps = [by_family[no][m]["cap"] for m in ("A", "B")]
    row[col["封顶测试"]] = f'{sum(c["matched"] for c in caps)}/{len(caps)}'
    ck = [checks_by[(no, m)] for m in ("A", "B")]
    row[col["远程拒绝及到床通过"]] = str(sum(bool(c["spatial"]["ok"] and c["spatial"]["navigation"]["ok"]) for c in ck))
    row[col["恢复点一致"]] = str(sum(p["ok"] for c in ck for p in c["checkpoints"]))
    iso = any(v for c in ck for k, v in c["isolation"].items() if k != "solution")
    row[col["原版接口隔离"]] = "未通过" if iso else "通过"
    new_rows.append(row)
buf = io.StringIO()
csv.writer(buf, lineterminator="\r\n" if "\r\n" in open(os.path.join(PREV, "review", "逐例对照.csv"), encoding="utf-8-sig", newline="").read() else "\n").writerows(new_rows)
write("review/逐例对照.csv", "﻿" + buf.getvalue())

# ---- the offline review page: each family's facts as index.json states them and its 19 path summaries ----
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths as path_summaries  # noqa: E402

hp = os.path.join(ROOT, "打开复核.html")
html = open(hp, encoding="utf-8", newline="").read()
start = html.index("const rows=") + len("const rows=")
page_rows, length = json.JSONDecoder().raw_decode(html[start:])
idx_by = {r["no"]: r for r in (index if isinstance(index, list) else index["families"])}
fixes_path = os.path.join(ROOT, "review", f"fact-fixes-{VERSION}.json")
fact_fixes = json.load(open(fixes_path, encoding="utf-8")) if os.path.exists(fixes_path) else {}
for pr in page_rows:
    ir = idx_by[pr["no"]]
    for k in ("facts", "wrong", "person"):
        pr[k] = ir[k]
    # a fact moved to another page: its main page follows the index, the page links and text anchors follow the fix
    for k, (old, new) in enumerate(zip(pr["pages"], ir["pages"])):
        if old != new:
            pr["more"][k] = list(dict.fromkeys(new if p == old else p for p in pr["more"][k]))
    pr["pages"] = ir["pages"]
    for key, item in fact_fixes.get(pr["no"], {}).items():
        if key != "wrong" and "anchors" in item:
            pr["anchors"][int(key[1:]) - 1] = item["anchors"]
    pr["paths"] = path_summaries.family_paths(ROOT, pr["no"], pr["id"], first)
OUT["打开复核.html"] = html[:start] + json.dumps(page_rows, ensure_ascii=False, indent=2) + html[start + length:]

# ---- write or check ----
bad = 0
for rel, text in OUT.items():
    p = os.path.join(ROOT, rel)
    if CHECK:
        with open(p, encoding="utf-8", newline="") as f:
            old = f.read()
        if old != text:
            bad += 1
            print("differs:", rel)
    else:
        with open(p, "w", encoding="utf-8", newline="") as f:
            f.write(text)
print(("checked " if CHECK else "wrote ") + str(len(OUT)) + " files" + (f", {bad} differ" if CHECK else ""),
      "| repeat matches", sum(m["match"] for m in matches), "/", len(matches), "| checks equal", checks_equal,
      "| links", links, "| passed", sum(f["both_reference_passed"] for f in fam_out))
