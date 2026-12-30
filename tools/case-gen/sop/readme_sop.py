"""The facilitator guide (README.md) of an SOP case, rendered from its brief and the generated case.

Written for the facilitator, in English with the Chinese names beside them; it gives the answers (spoilers).
"""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

PHASE_NAMES = {
    "assessment": "Pre-operative evaluation",
    "preop": "Planning and preparation",
    "theatre": "Theatre: checks and anaesthesia",
    "operation": "The operation",
    "recovery": "Recovery",
    "review": "Reported course",
}


def en(x):
    return x["en"] if isinstance(x, dict) else str(x)


def zh(x):
    return x["zh-CN"] if isinstance(x, dict) else str(x)


def both(x):
    return f"{en(x)} ({zh(x)})"


def cell(text):
    return text.replace("|", "\\|").replace("\n", " ")


def cond_text(c, names):
    """A condition, in words, for the SOP table."""
    if c is None:
        return "—"
    if "all" in c:
        return " and ".join(cond_text(x, names) for x in c["all"])
    if "any" in c:
        return "(" + " or ".join(cond_text(x, names) for x in c["any"]) + ")"
    if "not" in c:
        return "not " + cond_text(c["not"], names)
    if "intervened" in c:
        n = names.get(c["intervened"], c["intervened"])
        return f"{n} (valid)" if c.get("valid") else n
    if "decided" in c:
        return f"decision `{c['decided']}` answered"
    if "asked" in c:
        return f"asked `{c['asked']}`"
    if "phase" in c:
        return f"in phase `{c['phase']}`"
    if "objective" in c:
        return f"objective `{c['objective']}` done"
    if "always" in c:
        return "always"
    return "`" + str(c) + "`"


def render(b, case, sop):
    p = case["patient"]
    op = b["operation"]
    mod = sop.MODULES[b["module"]]
    ivs = {i["id"]: i for i in case["interventions"]}
    names = {k: en(v["name"]) for k, v in ivs.items()}
    sex = {"male": "man", "female": "woman"}.get(p["sex"], "patient")
    speaks = bool(b["patient"].get("nonVerbal") or (b["patient"].get("companion") or {}).get("answersHistory"))
    unit = p.get("ageUnit", "years")
    age = f"{p['age']}-year-old" if unit == "years" else f"{p['age']}-{unit[:-1]}-old"
    if unit != "years" or p["age"] < 16:  # an age in months, weeks or days is always a child's
        sex = {"male": "boy", "female": "girl"}.get(p["sex"], "child")
    rev = case["provenance"]["review"]
    loc = next(ph for ph in case["phases"] if ph["id"] == "theatre")["location"]
    if "roomKind" in loc:
        place = "the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay"
    else:
        place = f"the operating room with `{loc['capability']}` nearest the pre-operative holding bay"
    steps = case["extensions"]["sop"]["steps"]
    out = []
    w = out.append
    w(f"# {case['id']}: {en(case['title'])} · {age} {sex} (SOP case, dataset item {b['num']:03d})")
    w("")
    w(f"{zh(case['title'])}")
    w("")
    w("| Case card | Value |")
    w("|---|---|")
    theatre = en(case["extensions"]["sop"]["theatre"])  # the module's teaching setting, or the brief's own
    w(f"| Setting / facility | {cell(theatre[:1].upper() + theatre[1:])}; in the world: {cell(place)}; recovery in the PACU |")
    w(f"| Difficulty / duration | {case['difficulty']}/5 / about {case['estimatedMinutes']} minutes |")
    w(f"| Specialty / languages | {', '.join(case['specialty'])} / zh-CN + en |")
    w(f"| SOP module | `{b['module']}` — {cell(en(mod['name']))} ({cell(zh(mod['name']))}); anaesthesia: {case['extensions']['sop']['anaesthesia']} |")
    w(f"| Review | {cell(rev['reviewers'][0])}, {rev['reviewedAt']}. **Not clinician-reviewed.** |")
    zips = sorted((ROOT / "dataset").glob(f"{b['num']:03d}_{b['articleId']}_*.zip"))
    archive = f"`dataset/{zips[0].name}`" if zips else f"`dataset/{b['num']:03d}_{b['articleId']}_…`"
    w(f"| Source | Dataset item {b['num']:03d} ({archive}); citation below |")
    w("")
    w("The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted")
    w("before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and")
    w("scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative")
    w("monitor values are **simulated** and say so where they appear.")
    w("")
    w("## Learning outcomes")
    w("")
    for i, x in enumerate(case["learningOutcomes"], 1):
        w(f"{i}. {en(x)}")
    w("")
    w("These are authoring objectives, not validated competency measures.")
    w("")
    w("## Clinical summary (spoilers)")
    w("")
    w(f"**Presentation.** {en(p['triageNote'])} Chief complaint: {en(p['chiefComplaint']).rstrip('.')}.")
    w("")
    who = "the companion" if speaks else "the patient"
    w(f"**History (as {who} gives it).**")
    for h in case["history"]:
        mark = f" *(unrecorded: {who} cannot say)*" if h["disclosure"] == "unknown" else ""
        w(f"- `{h['id']}` — {en(h['answer'])}{mark}")
    w("")
    w("**Examination.**")
    for e in case["exam"]:
        w(f"- `{e['id']}` {en(e['maneuver'])}: {en(e['finding'])}")
    if not case["exam"]:
        w("- The report records no examination, so the case has none: no finding is invented.")
    w("")
    w("**Records (available from the start).**")
    for r in case["investigations"]:
        if "assessment" in r["results"]:
            w(f"- `{r['id']}` {en(r['name'])} ({r['value']}): {en(r['results']['assessment']['text'])}")
    w("")
    w(f"**Diagnosis.** {en(b['diagnosis'])}")
    w("")
    w(f"**Operation.** {en(op['name'])} — {en(op['site'])}.")
    w("")
    w("## The SOP, step by step")
    w("")
    w("| # | Phase | Step | Entry criteria | Kind |")
    w("|---|---|---|---|---|")
    order = []
    for s in case["solution"]:
        if s["type"] == "intervene" and s["interventionId"] not in order:
            order.append(s["interventionId"])
    phase_of = {}
    ph = "assessment"
    for s in case["solution"]:
        if s["type"] == "intervene":
            i = s["interventionId"]
            if i == "attach-monitor":
                ph = "theatre"
            if i == steps[0]:
                ph = "operation"
            if i == "pacu-handover":
                ph = "recovery"
            if i == "open-historical-review":
                ph = "recovery"
            if i in ("consent", "site-marking", "vte-assessment"):
                ph = "preop"
            phase_of.setdefault(i, ph)
    for n, i in enumerate(order, 1):
        iv = ivs[i]
        crit = cond_text(iv.get("contraindicatedWhen", {}).get("not") if iv.get("contraindicatedWhen") and "not" in iv["contraindicatedWhen"] else iv.get("indicatedWhen"), names)
        kind = ("checklist " if iv.get("checklist") else "") + iv["kind"]
        w(f"| {n} | {PHASE_NAMES[phase_of[i]]} | {cell(en(iv['name']))} | {cell(crit)} | {kind} |")
    w("")
    w(f"The operation's own steps (`extensions.sop.steps`): {', '.join(f'`{s}`' for s in steps)}; the closing count comes")
    w(f"before `{case['extensions']['sop']['closure']}`. Phases: assessment → preop (once the plan is decided) → theatre")
    w("(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a")
    w("valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).")
    w("")
    w("### What the specialty module adds")
    w("")
    w(f"- **Sign In:** {en(mod['signIn'])}")
    w(f"- **Time Out:** {en(mod['timeOut'])}")
    w(f"- **Sign Out:** {en(mod['signOut'])}")
    w(f"- **Counted items:** {en(op.get('count') and {'en': op['count']['en']} or mod['count'])}")
    w(f"- **Teaching point:** {en(mod['teaching'])}")
    if mod["corrections"]:
        w("- **Colleagues correct:** " + "; ".join(en(c["misconception"]) for c in mod["corrections"]) + ".")
    w("")
    hz = b.get("hazards", [])
    if hz:
        soft = [h for h in hz if h.get("verdict") == "complication"]
        w("### Hazards (tempting unsafe acts; each is a safety-critical gate" + (" unless marked as a complication" if soft else "") + ")")
        w("")
        for h in hz:
            w(f"- `{h['id']}`{' (recorded as a complication, unrewarded, no cap)' if h in soft else ''} {en(h['name'])} — {en(h['harm'])}")
        w("")
    w("## Decisions and their keys")
    w("")
    for d in case["decisions"]:
        keys = [en(o["text"]) for o in d["options"] if o["correct"]]
        w(f"- **`{d['id']}`** — {en(d['prompt'])} **Key:** {' / '.join(keys)}")
    w("")
    w("## The reported course (opened in the review phase)")
    w("")
    for r in case["investigations"]:
        if "review" in r["results"]:
            w(f"- **{en(r['name'])}.** {en(r['results']['review']['text'])}")
    w("")
    w("## What the report does not say")
    w("")
    for u in case["unknowns"]:
        w(f"- {en(u)}")
    w("")
    notes = b.get("notes", {})
    w("## Adaptation notes")
    w("")
    w(f"- {en(case['provenance']['notes'])}")
    for x in notes.get("toVerify", []):
        w(f"- To verify: {en(x)}")
    for x in notes.get("contradictions", []):
        w(f"- Source inconsistency: {en(x)}")
    doi = case["provenance"].get("doi")
    printed = (b["source"].get("doi") or "").strip()
    if doi:
        w(f"- DOI: `{doi}` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).")
    elif printed:
        w(f"- DOI: the source prints `{printed}`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.")
    else:
        w("- DOI: none printed in the source.")
    w("")
    w("## References")
    w("")
    for i, r in enumerate(case["debrief"]["references"], 1):
        w(f"{i}. {r}")
    w("")
    w("Guidance the content was checked against (editorially): " + "; ".join(rev["guidelines"]) + ".")
    w("")
    w("## Run it")
    w("")
    w("```bash")
    w(f"npm run cc -- cases validate <SurgeryCraft>/content/cases/{case['id']}/case.json --strict")
    w(f"npm run cc -- cases verify {case['id']}")
    w(f"npm run cc -- exec --case {case['id']} --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital")
    w("```")
    w("")
    w(f"Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/{b['num']:03d}.json`; edit the brief, not this file.")
    return "\n".join(out) + "\n"
