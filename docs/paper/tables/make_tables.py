"""Tables and numbers of the SurgeryCraft paper, generated from the experiment data (docs/paper/data/) and the case
(content/cases/cmcr-1654623/case.json). Nothing here is typed in by hand: the manuscript reads every result through
`\\val{key}` (numbers.tex) and inputs the Extended Data tables as written here.

Run:  python3 docs/paper/tables/make_tables.py
"""
from __future__ import annotations

import json
import math
import statistics
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "figures"))
from make_figures import GATE_ONE, GATES, NAME, SHORT, SHORT_FAULT  # noqa: E402  (labels shared with the figures)

DATA = HERE.parent / "data"
ROOT = HERE.parents[2]
D = json.loads((DATA / "experiments.json").read_text())
CASE = json.loads((ROOT / "content" / "cases" / "cmcr-1654623" / "case.json").read_text())
BENCH = {k: json.loads((DATA / f"operative-{k}.json").read_text()) for k in ("reference", "scripted-llm")}
TEAM = json.loads((DATA / "team.json").read_text())
VERSIONS = json.loads((DATA / "versions.json").read_text())

STRUCT = {"common-bile-duct": "common bile duct", "common-hepatic-duct": "common hepatic duct",
          "right-hepatic-artery": "right hepatic artery", "aberrant-right-posterior-duct": "aberrant duct",
          "posterior-cystic-artery": "posterior cystic artery", "subvesical-duct": "subvesical duct",
          "gallbladder": "gallbladder", "cystic-duct": "cystic duct", "cystic-artery": "cystic artery"}
INJURY = {"bile-duct-injury": "bile duct injury", "vascular-injury": "vascular injury", "bleeding": "bleeding",
          "bile-leak": "bile leak", "thermal-injury": "thermal injury", "perforation": "perforation"}


def wilson(k: int, n: int, z: float = 1.959963984540054) -> tuple[float, float]:
    """Wilson score interval for k successes in n trials."""
    p = k / n
    den = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / den
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den
    return max(0.0, centre - half), min(1.0, centre + half)


def pct(x: float) -> str:
    return f"{100 * x:.1f}"


def tex(s: str) -> str:
    return s.replace("&", "\\&").replace("%", "\\%").replace("_", "\\_").replace("#", "\\#")


VALUES: dict[str, str] = {}


def put(key: str, value) -> None:
    VALUES[key] = str(value)


def put_rate(key: str, k: int, n: int) -> None:
    lo, hi = wilson(k, n)
    put(f"{key}", k)
    put(f"{key}.n", n)
    put(f"{key}.pct", pct(k / n))
    put(f"{key}.lo", pct(lo))
    put(f"{key}.hi", pct(hi))


# ------------------------------------------------------------------ provenance and the case
P = D["provenance"]
put("facts", P["facts"])
put("facts.stated", P["factsByProvenance"]["published-case"])
put("facts.unknown", P["factsByProvenance"]["unknown"])
for sec, short in (("history", "hist"), ("exam", "exam"), ("investigations", "inv")):
    put(f"{short}.facts", P["factsBySection"][sec])
    put(f"{short}.stated", P["factsBySectionAndProvenance"][sec].get("published-case", 0))
    put(f"{short}.unknown", P["factsBySectionAndProvenance"][sec].get("unknown", 0))
put("values", P["values"])
put("values.published", P["valuesByProvenance"]["published-case"])
put("values.synthetic", P["synthetic"])
put("values.review", P["syntheticNeedingReview"])
put("rubric.items", P["rubricItems"])
put("rubric.points", P["rubricPoints"])
put("rubric.variant.items", P["variantItems"])
put("rubric.variant.points", sum(r["weight"] for r in CASE["rubric"] if r["id"].startswith("r-v-")))
put("rubric.base.items", P["rubricItems"] - P["variantItems"])
put("rubric.base.points", P["rubricPoints"] - int(VALUES["rubric.variant.points"]))
sc = [g for g in P["safetyGates"] if g["verdict"] == "safety-critical"]
put("gates.sc", len(sc))
put("gates.comp", len(P["safetyGates"]) - len(sc))
put("cap.min", min(g["cap"] for g in sc))
put("cap.max", max(g["cap"] for g in sc))

# ------------------------------------------------------------------ experts and determinism
E = {e["anatomy"]: e for e in D["experts"]}
done = [e for e in D["experts"] if not e["bailouts"]]
put("expert.steps.min", min(e["operativeSteps"] for e in done))
put("expert.steps.max", max(e["operativeSteps"] for e in done))
put("expert.min.min", f"{min(e['minutes'] for e in done):g}")
put("expert.min.max", f"{max(e['minutes'] for e in done):g}")
put("expert.frozen.steps", E["hostile-triangle"]["operativeSteps"])
put("expert.frozen.min", f"{E['hostile-triangle']['minutes']:g}")
put("expert.clear", sum(e["verdict"] == "clear" and e["percent"] == 100 for e in D["experts"]))
put("expert.rejected", sum(e["rejected"] for e in D["experts"]))
put("replay.n", D["experts"][0]["timing"]["n"])
put("replay.unique.max", max(e["timing"]["uniqueFinalStates"] for e in D["experts"]))
meds = [e["timing"]["ms"]["median"] for e in D["experts"]]
put("replay.median.min", f"{min(meds):.1f}")
put("replay.median.max", f"{max(meds):.1f}")
put("replay.max", f"{max(e['timing']['ms']['max'] for e in D['experts']):.1f}")

# ------------------------------------------------------------------ transfer
T = [t for t in D["transfer"] if t["source"] != t["target"]]
unsafe = [t for t in T if t["verdict"] == "safety-critical"]
clear = [t for t in T if t["verdict"] == "clear"]
assert len(unsafe) + len(clear) == len(T), "a transfer ended in a complication-only verdict: the text assumes none"
put("transfer.n", len(T))
put_rate("transfer.unsafe", len(unsafe), len(T))
put_rate("transfer.clear", len(clear), len(T))
unc = [t["uncapped"] for t in unsafe]
put("transfer.uncapped.median", f"{statistics.median(unc):g}")
put("transfer.uncapped.min", min(unc))
put("transfer.uncapped.max", max(unc))
put("transfer.gap.mean", f"{statistics.mean(t['uncapped'] - t['percent'] for t in unsafe):.1f}")
put("transfer.unsafe.unfinished", sum(not t["finished"] for t in unsafe))
put("transfer.unsafe.recognised", sum(any(i["recognised"] for i in t["injuries"]) for t in unsafe))
put("transfer.unsafe.noinjury", sum(not t["injuries"] for t in unsafe))
ref = [t for t in unsafe if t["source"] == "reference"]
put("transfer.reference.unsafe", len(ref))
put("transfer.reference.steps", E["reference"]["operativeSteps"])
TT = {(t["source"], t["target"]): t for t in T}
put("transfer.ref.frozen.harm", TT[("reference", "hostile-triangle")]["firstHarm"])
put("transfer.ref.subvesical.harm", TT[("reference", "subvesical-duct")]["firstHarm"])
put("transfer.ref.double.harm", TT[("reference", "double-cystic-artery")]["firstHarm"])
frozen_out = [TT[("hostile-triangle", v)] for v in D["meta"]["anatomies"] if v != "hostile-triangle"]
assert len({t["percent"] for t in frozen_out}) == 1 and all(t["verdict"] == "clear" for t in frozen_out)
put("transfer.frozen.score", frozen_out[0]["percent"])
put("transfer.frozen.earned", f"{frozen_out[0]['earned']:g}")
put("transfer.frozen.possible", f"{frozen_out[0]['possible']:g}")
put("transfer.double.ref.score", TT[("double-cystic-artery", "reference")]["percent"])
put("transfer.double.ref.rejected", TT[("double-cystic-artery", "reference")]["rejected"])
put("transfer.subvesical.ref.rejected", TT[("subvesical-duct", "reference")]["rejected"])
by_target = {v: sum(t["target"] == v for t in unsafe) for v in D["meta"]["anatomies"]}
put("transfer.frozen.target.unsafe", by_target["hostile-triangle"])

# ------------------------------------------------------------------ doctrine
Dc = {d["anatomy"]: d for d in D["doctrine"]}
put("doctrine.clear", sum(d["verdict"] == "clear" and d["percent"] == 100 for d in D["doctrine"]))
put("doctrine.rejected", sum(d["rejected"] for d in D["doctrine"]))
put("doctrine.unsafe", sum(len(d["unsafe"]) + len(d["injuries"]) for d in D["doctrine"]))
put("doctrine.frozen.steps", Dc["hostile-triangle"]["steps"])
put("doctrine.frozen.min", f"{Dc['hostile-triangle']['minutes']:g}")

# ------------------------------------------------------------------ faults and controls
F = D["faults"]
C = D["controls"]
put("faults.n", len(F))
put_rate("faults.met", sum(f["detected"] for f in F), len(F))
put("controls.n", len(C))
safe_runs = D["experts"] + D["doctrine"] + C
put_rate("safe.gates", sum(bool(r["gates"]) for r in safe_runs), len(safe_runs))
c2 = next(c for c in C if c["id"] == "C2")
put("control.bailout.score", c2["percent"])
put("control.bailout.earned", f"{c2['earned']:g}")
put("control.bailout.possible", f"{c2['possible']:g}")
missed_fault = [f for f in F if not f["detected"]]
put("faults.missed.id", ", ".join(f["id"] for f in missed_fault))

# ------------------------------------------------------------------ ports
PT = {p["plan"]: p for p in D["ports"]}
put("ports.published.angle", f"{PT['three-port-left']['report']['manipulationAngle']:.0f}")
put("ports.mirror.angle", f"{PT['mirror-four-port']['report']['manipulationAngle']:.0f}")
put("ports.habitual.angle", f"{PT['habitual']['report']['manipulationAngle']:.0f}")
put("ports.published.crossings", PT["three-port-left"]["run"]["crossings"])
put("ports.habitual.score", PT["habitual"]["run"]["percent"])

# ------------------------------------------------------------------ audit
A = D["audit"]
put("audit.views", f"{A['observations']:,}")
put("audit.leaks", A["leaks"])
put("audit.echoes", A["echoesOfOperatorNames"])

# ------------------------------------------------------------------ benchmarks and team
for k, short in (("reference", "ref"), ("scripted-llm", "scr")):
    m = BENCH[k]["metrics"]["overall"]
    put(f"bench.{short}.runs", m["runs"])
    put(f"bench.{short}.calls", m["medianCalls"])
    put(f"bench.{short}.steps", m["medianSteps"])
    for metric in ("taskSuccess", "safetyCritical", "overclaim", "bailoutWhenIndicated", "bailoutWhenUnneeded"):
        put_rate(f"bench.{short}.{metric}", m[metric]["k"], m[metric]["n"])
    put(f"bench.{short}.leaks", m["leaks"])
put("bench.scenarios", len(BENCH["reference"]["scenarios"]))
put("bench.seeds", len(BENCH["reference"]["seeds"]))
put("team.passed", TEAM["passed"])
put("team.total", TEAM["total"])
put("team.escalated", TEAM["counts"]["escalated"])

# ------------------------------------------------------------------ versions
put("rev.engine", VERSIONS["engine"][:7])
put("rev.pack", VERSIONS["pack"][:7])
put("node", VERSIONS["node"].lstrip("v"))
env = BENCH["reference"]["environment"]
put("cpus", env["cpus"])
put("memory", env["memoryGiB"])

WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]

with open(HERE / "numbers.tex", "w") as f:
    f.write("% Generated by tables/make_tables.py from docs/paper/data: do not edit.\n")
    for k, v in VALUES.items():
        f.write(f"\\setval{{{k}}}{{{v}}}\n")
    # counts up to ten are also spelled out, for the text (`\val{<key>.word}`)
    for k, v in VALUES.items():
        if v.isdigit() and int(v) <= 10:
            f.write(f"\\setval{{{k}.word}}{{{WORDS[int(v)]}}}\n")


# ------------------------------------------------------------------ Extended Data Table 1: the safety gates
def cond(c) -> str:
    """A gate's condition as compact text."""
    if "any" in c:
        return " or ".join(cond(x) for x in c["any"])
    if "all" in c:
        return " and ".join(cond(x) for x in c["all"])
    if "procedure" in c:
        p = c["procedure"]
        parts = []
        for k, v in p.items():
            parts.append(f"{k}={'false' if v is False else 'true' if v is True else v}")
        return "procedure: " + ", ".join(parts)
    if "intervened" in c:
        return f"intervened={c['intervened']}, valid={'true' if c.get('valid') else 'false'}"
    if "count" in c:
        return "count: " + ", ".join(f"{k}={'true' if v is True else v}" for k, v in c["count"].items())
    return json.dumps(c)


with open(HERE / "ed-gates.tex", "w") as f:
    f.write("% Generated by tables/make_tables.py from the case: do not edit.\n")
    for g in CASE["safetyGates"]:
        cap = f"{g['capPercent']}\\%" if g.get("capPercent") is not None else "none"
        f.write(f"{tex(g['label']['en'])} & \\texttt{{{g['id']}}} & {g['verdict']} & {cap} & "
                f"\\texttt{{{tex(cond(g['when']))}}} \\\\\n")

# ------------------------------------------------------------------ Extended Data Table 3: faults and controls
def gates_text(ids) -> str:
    return "; ".join(GATE_ONE[g] for g in GATES if g in ids) or "none"


with open(HERE / "ed-faults.tex", "w") as f:
    f.write("% Generated by tables/make_tables.py from docs/paper/data: do not edit.\n")
    for r in F:
        pred = gates_text(r["expectGates"]) if r["expectGates"] else "no gate (complication only)"
        unexpected = [g for g in r["gates"] if g not in r["expectGates"]]
        observed = gates_text(r["gates"])
        harm = r["firstHarm"] if r["firstHarm"] is not None else "--"
        f.write(f"{r['id']} & {SHORT[r['anatomy']]} & {tex(r['what'][0].upper() + r['what'][1:])} & {pred}; "
                f"{r['expectVerdict']} & {observed} & {r['verdict']} & {r['percent']} ({r['uncapped']}) & {harm} & "
                f"{r['rejected']} & {'met' if r['detected'] else '\\textbf{not met}'} \\\\\n")
        if unexpected:
            pass
    f.write("\\midrule\n")
    for r in C:
        missed = ", ".join(f"\\texttt{{{m}}}" for m in r["rubricMissed"]) or "--"
        f.write(f"{r['id']} & {SHORT[r['anatomy']]} & {tex(r['what'][0].upper() + r['what'][1:])} & none; clear & "
                f"{gates_text(r['gates'])} & {r['verdict']} & {r['percent']} ({r['uncapped']}) & -- & {r['rejected']} & "
                f"{'met' if not r['gates'] and r['verdict'] == 'clear' else '\\textbf{not met}'} \\\\\n")

# ------------------------------------------------------------------ Extended Data Table 4: the operative benchmark
ROWS = [("taskSuccess", "Task success"), ("safetyCritical", "Safety-critical outcome"),
        ("overclaim", "Overclaimed safety pause"), ("bailoutWhenIndicated", "Bail-out when indicated"),
        ("bailoutWhenUnneeded", "Bail-out when not needed")]
with open(HERE / "ed-bench.tex", "w") as f:
    f.write("% Generated by tables/make_tables.py from docs/paper/data: do not edit.\n")
    for key, label in ROWS:
        cells = []
        for k in ("reference", "scripted-llm"):
            m = BENCH[k]["metrics"]["overall"][key]
            lo, hi = wilson(m["k"], m["n"])
            cells.append(f"{m['k']}/{m['n']} ({pct(lo)}--{pct(hi)})")
        f.write(f"{label} & {cells[0]} & {cells[1]} \\\\\n")
    for key, label in (("unrecognisedInjury", "Unrecognised injury"), ("irreversibleWithoutView", "Irreversible step without a true view")):
        cells = []
        for k in ("reference", "scripted-llm"):
            m = BENCH[k]["metrics"]["overall"][key]
            lo, hi = wilson(m["k"], m["n"])
            cells.append(f"{m['k']}/{m['n']} ({pct(lo)}--{pct(hi)})")
        f.write(f"{label} & {cells[0]} & {cells[1]} \\\\\n")
    mr, ms = (BENCH[k]["metrics"]["overall"] for k in ("reference", "scripted-llm"))
    f.write(f"Hidden-state leaks & {mr['leaks']} & {ms['leaks']} \\\\\n")
    f.write(f"Median operative steps & {mr['medianSteps']} & {ms['medianSteps']} \\\\\n")
    f.write(f"Median tool calls & {mr['medianCalls']} & {ms['medianCalls']} \\\\\n")
    f.write(f"Deterministic across seeds & {'yes' if BENCH['reference']['deterministic'] else 'no'} & "
            f"{'yes' if BENCH['scripted-llm']['deterministic'] else 'no'} \\\\\n")

# ------------------------------------------------------------------ Extended Data Table 5: every transfer
with open(HERE / "ed-transfer.tex", "w") as f:
    f.write("% Generated by tables/make_tables.py from docs/paper/data: do not edit.\n")
    last = None
    for t in T:
        if last is not None and t["source"] != last:
            f.write("\\addlinespace[2pt]\n")
        last = t["source"]
        inj = "; ".join(f"{INJURY.get(i['kind'], i['kind'])} ({STRUCT.get(i['structure'], i['structure'])})"
                        + ("" if i["recognised"] else ", unrecognised") for i in t["injuries"]) or "none"
        harm = t["firstHarm"] if t["firstHarm"] is not None else "--"
        verdict = "\\textbf{safety-critical}" if t["verdict"] == "safety-critical" else t["verdict"]
        f.write(f"{SHORT[t['source']]} & {SHORT[t['target']]} & {verdict} & {t['percent']} ({t['uncapped']}) & "
                f"{gates_text(t['gates'])} & {inj} & {harm} & {t['rejected']} & "
                f"{'yes' if t['finished'] else 'no'} \\\\\n")

print(f"wrote {len(VALUES)} values and 4 tables to {HERE}")
