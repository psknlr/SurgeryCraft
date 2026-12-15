"""Revise the SOP_001-075 record-review package from 1.2.0 to 1.2.1, in place.

What changes (the A/B paths, option ids, rubric, scoring and gates do not):
  * fact corrections and English style (review/fact-fixes-1.2.1.json): every file that quotes a fact, and a fact's PDF
    page where a fix moves it (case sources, evidence.json, index.json, the review table);
  * titles name the sex in English; triage notes and debrief conclusions are punctuated as sentences;
  * the patient answers in character (no "teaching extract"); the facilitator texts say what is unknown;
  * decisions: no length cue (A "scope" options quote the same outcome three ways; B distractors as long as the key),
    feedback that fits each option (a key is no longer "supported by the available evidence" when it is a request);
  * nested "all" lists flattened (the same conditions), the key reasoning no longer repeats a teaching point,
    specialties as ClinicalCraft canonical ids; no decision gated on asking about the unrecorded medication list (the
    objective and the rubric still ask for it, and every scripted path asks before it answers); version 1.2.1.

Usage: python3 -I revise.py <package root>   (idempotent: a second run changes nothing)
"""
import json, os, re, sys

ROOT = sys.argv[1]
VERSION = "1.2.1"
CASES = os.path.join(ROOT, "content", "cases")


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def save(p, o):
    """Write JSON as the package does (2-space indent, UTF-8), keeping the file's own final newline or its lack."""
    end = "\n"
    if os.path.exists(p):
        with open(p, "rb") as f:
            f.seek(-1, os.SEEK_END)
            end = "\n" if f.read(1) == b"\n" else ""
    with open(p, "w", encoding="utf-8", newline="") as f:
        f.write(json.dumps(o, ensure_ascii=False, indent=2) + end)


def L(zh, en):
    return {"zh-CN": zh, "en": en}


SPECIALTY = {
    "骨科": ["orthopedics"], "脊柱外科": ["orthopedics"], "心脏介入": ["cardiology"], "心脏电生理": ["cardiology"],
    "心内科": ["cardiology"], "胃肠外科": ["general-surgery"], "泌尿外科": ["urology"], "整形外科": ["plastic-surgery"],
    "神经外科": ["neurosurgery"], "口腔颌面": ["oral-maxillofacial-surgery"], "皮肤外科": ["dermatology"],
    "口腔科": ["dentistry"], "口腔种植": ["dentistry"], "口腔牙体牙髓": ["dentistry"],
    "肾脏与胸外科": ["nephrology", "thoracic-surgery"], "疼痛医学": ["anesthesiology"], "呼吸介入": ["respiratory-medicine"],
    "消化内镜": ["gastroenterology"], "心脏外科": ["cardiac-surgery"], "胸外科": ["thoracic-surgery"],
    "耳鼻喉科": ["otolaryngology"], "神经介入": ["neurosurgery", "radiology"], "产科": ["obstetrics"],
    "肝胆外科": ["hepatobiliary-surgery"], "肝胆胰外科": ["hepatobiliary-surgery"], "妇科": ["gynecology"],
    "小儿胸外科": ["pediatric-surgery", "thoracic-surgery"], "胃肠与泌尿外科": ["general-surgery", "urology"],
    "血管介入": ["vascular-surgery", "radiology"], "血管外科": ["vascular-surgery"],
    "胸外与脊柱外科": ["thoracic-surgery", "orthopedics"],
}

# The patient's own words (no authoring language), and what the facilitator reads.
OLD_MED = L("本教学摘录没有可核验的完整用药清单，须保留未知。",
            "A verified full medication list is unavailable in this teaching extract. Keep it unknown.")
MED_ANSWER = L("我用过哪些药说不全，也没有一份核对过的完整用药单。",
               "I can't tell you every medicine I take, and there's no checked full list of them.")
FALLBACK = L("这个我说不清楚。", "I'm not sure about that, I'm afraid.")
MED_UNKNOWN = L("资料中没有经过核实的完整用药清单，应如实记为未知。",
                "The records hold no verified full medication list; it is recorded as unknown.")
MED_REASONING = L("用药史未经核实，交接结论应注明“用药清单待核”，不能写成“无用药”。",
                  "The medication history is unverified, so the handover says 'medication list to be verified', never 'no medicines'.")
OLD_SCOPE_NOTE = L("本次仅核对病例资料，缺失项保留未知。", "Review the case records and retain uncertainties.")
SCOPE_NOTE = L("本次仅核对病例资料，缺失项保留未知。",
               "This review covers the case records only; anything they do not record stays unknown.")
INVESTIGATION_EN = {"procedure-record": ("Retrieve reported operation", "Retrieve the reported operation record"),
                    "course-record": ("Retrieve reported postoperative record", "Retrieve the reported post-operative record")}

# Decision options and feedback, by variant, decision and option id.
FEEDBACK = {
    ("A", "verify", "documented"): L("正确：与交接单的记录一致。", "Correct: this is what the handover record shows."),
    ("A", "verify", "pause"): L("本轮的关键记录已提供，可直接核对。", "The key record is in this handover, so it can be checked now."),
    ("A", "verify", "other"): L("与交接单的记录不符，请重新核对已开放的资料。",
                                "This does not match the handover record; check the available evidence again."),
    ("A", "scope", "predict"): L("这是术后记录的结果，入院初评时尚不可知。",
                                 "This is a post-operative finding; it was not known at the first assessment."),
    ("A", "scope", "generalise"): L("单个病例不能推断其他患者的结局。", "A single case cannot predict outcomes in other patients."),
    ("A", "scope", "case-only"): L("正确：这是本病例术后记录的结果，只适用于本例。",
                                   "Correct: this is the recorded outcome for this patient, and it applies to this case only."),
    ("B", "verify", "pause"): L("正确：关键附件缺失，应先请资料提供方补齐，不能代填。",
                                "Correct: the key attachment is missing; request it rather than fill the gap."),
    ("B", "verify", "guess"): L("相似病例的结果不能代替本例的资料。", "Another case's result cannot stand in for this patient's record."),
    ("B", "request", "replace"): L("相似病例不能替代本例的资料。", "Other cases cannot replace this patient's record."),
    ("B", "request", "preserve"): L("正确：补件请求应指明本例缺少的报告，并请对方提供该附件。",
                                    "Correct: the request names the report missing for this patient and asks for that attachment."),
    ("B", "disposition", "preserve"): L("正确：未收到并核实补件前，状态只能记为待核。",
                                        "Correct: until the attachment arrives and is checked, the status stays pending."),
}
OPTION_TEXT = {
    ("B", "verify", "normal"): L("缺失的检查结果按正常记录，继续完成交接。", "Record the missing result as normal and complete the handover."),
    ("B", "verify", "guess"): L("参考同类病例的常见结果，补填缺失的检查。", "Fill in the missing result from what similar cases usually show."),
    ("B", "request", "replace"): L("只索要相同诊断的其他病例，用来代替本例资料。", "Ask for other cases with the same diagnosis to stand in for this one."),
    ("B", "disposition", "replace"): L("发出补件请求就等于完成核查。", "Sending the request counts as completing the verification."),
}


def sentence_zh(t):
    t = t.strip()
    return t if t.endswith(("。", "！", "？")) else t + "。"


def sentence_en(t):
    t = t.strip()
    return t if t.endswith((".", "!", "?")) else t + "."


def scope_options(f5):
    return {
        "predict": L(f"入院初评时已知：{sentence_zh(f5['zh-CN'])}", f"Known at the first assessment: {sentence_en(f5['en'])}"),
        "generalise": L(f"同类患者均可预期：{sentence_zh(f5['zh-CN'])}", f"Expected in similar patients: {sentence_en(f5['en'])}"),
        "case-only": L(f"仅为本病例的记录：{sentence_zh(f5['zh-CN'])}", f"Recorded for this case only: {sentence_en(f5['en'])}"),
    }


def flatten(o):
    """all(all(a, b), c) is all(a, b, c): splice an "all" that sits directly in an "all" list."""
    if isinstance(o, dict):
        o = {k: flatten(v) for k, v in o.items()}
        if isinstance(o.get("all"), list):
            items = []
            for x in o["all"]:
                if isinstance(x, dict) and list(x.keys()) == ["all"] and isinstance(x["all"], list):
                    items.extend(x["all"])
                else:
                    items.append(x)
            o["all"] = items
        return o
    if isinstance(o, list):
        return [flatten(x) for x in o]
    return o


def drop_unknown_gate(o, item="med-list"):
    """A decision is not gated on asking an item the case does not record (the objective and rubric still ask for it)."""
    if isinstance(o, dict):
        o = {k: drop_unknown_gate(v, item) for k, v in o.items()}
        for k in ("all", "any"):
            if isinstance(o.get(k), list):
                o[k] = [x for x in o[k] if x != {"asked": item}]
        return o
    if isinstance(o, list):
        return [drop_unknown_gate(x, item) for x in o]
    return o


def replace_strings(o, pairs):
    """Replace each old text with its new one in every string of o."""
    if isinstance(o, dict):
        return {k: replace_strings(v, pairs) for k, v in o.items()}
    if isinstance(o, list):
        return [replace_strings(x, pairs) for x in o]
    if isinstance(o, str):
        for a, b in pairs:
            if a and a in o:
                o = o.replace(a, b)
        return o
    return o


def fact_pairs(fix):
    """[(old, new)] for one family's fact fixes, both locales, longest first (a fact may contain a shorter one)."""
    pairs = []
    for item in fix.values():
        for loc in ("zh-CN", "en"):
            if item["old"].get(loc) != item["new"].get(loc):
                pairs.append((item["old"][loc], item["new"][loc]))
    return sorted(pairs, key=lambda p: -len(p[0]))


FACT_SOURCES = (("history", 0, None), ("exam", 0, None), ("investigations", 0, "assessment"),
                ("investigations", 1, "review"), ("investigations", 2, "review"))


def page_fixes(fix):
    """{fact index: page} for one family's fixes that move a fact to another PDF page."""
    return {int(k[1:]) - 1: item["page"] for k, item in fix.items() if re.fullmatch(r"F[1-5]", k) and "page" in item}


def set_case_pages(c, pages):
    """Point each moved fact's `source` at its new page, in both locales (a B case holds only F1 and F2)."""
    for k, page in pages.items():
        part, i, result = FACT_SOURCES[k]
        if i >= len(c.get(part, [])):
            continue
        node = c[part][i] if result is None else c[part][i].get("results", {}).get(result)
        if not node or "source" not in node:
            continue
        node["source"]["zh-CN"] = re.sub(r"第\d+页", f"第{page}页", node["source"]["zh-CN"], count=1)
        node["source"]["en"] = re.sub(r"\bp\. \d+", f"p. {page}", node["source"]["en"], count=1)
    return c


def set_evidence_pages(ev, pages):
    for k, page in pages.items():
        f = ev["facts"][k]
        old = f["pdf_page"]
        f["pdf_page"] = page
        f["supporting_pages"] = list(dict.fromkeys(page if p == old else p for p in f["supporting_pages"]))
    return ev


def set_table_pages(p, moved):
    """Set the PDF页码 cell of each moved fact in the review table ({fact_id: page})."""
    import csv, io
    with open(p, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.reader(f))
    col = rows[0].index("PDF页码")
    for r in rows[1:]:
        if r[2] in moved:
            r[col] = str(moved[r[2]])
    out = io.StringIO()
    csv.writer(out, lineterminator="\n").writerows(rows)
    with open(p, "w", encoding="utf-8-sig", newline="") as f:
        f.write(out.getvalue())


def facts(c):
    return [c["history"][0]["answer"], c["exam"][0]["finding"], c["investigations"][0]["results"]["assessment"]["text"],
            c["investigations"][1]["results"]["review"]["text"], c["investigations"][2]["results"]["review"]["text"]]


def person_en(c):
    p = c["patient"]
    return ("Female" if p["sex"] == "female" else "Male"), c["title"]["en"].split(" · ")[1].replace("Female, ", "").replace("Male, ", "")


def revise_case(c, variant, pairs, a_facts):
    c = replace_strings(c, pairs)
    c["version"] = VERSION
    no = c["title"]["zh-CN"].split(" · ")[0]
    sex, age = person_en(c)
    c["title"]["en"] = f"{no} · {sex}, {age} · Record review {variant}"
    # zh: a girl or boy of 14 or more is a young woman or man
    if c["patient"]["ageUnit"] == "years" and c["patient"]["age"] >= 14:
        c = replace_strings(c, [(f"{c['patient']['age']}岁女童", f"{c['patient']['age']}岁女性"), (f"{c['patient']['age']}岁男童", f"{c['patient']['age']}岁男性")])
    tn = c["patient"]["triageNote"]
    tn["zh-CN"] = re.sub(r"^(\S+?[男女][性童婴孩]?)\s+请核对", r"\1。请核对", tn["zh-CN"])
    tn["en"] = re.sub(r"^((?:Female|Male), [^.]+?) Check ", r"\1. Check ", tn["en"])
    persona = c["patient"]["persona"]
    persona["fallbackUnknown"] = FALLBACK
    for h in c["history"]:
        if h["id"] == "med-list":
            h["answer"] = MED_ANSWER
    for i, t in enumerate(c["debrief"]["teachingPoints"]):
        if t in (OLD_MED, MED_UNKNOWN):
            c["debrief"]["teachingPoints"][i] = MED_UNKNOWN
        if t in (OLD_SCOPE_NOTE, SCOPE_NOTE):
            c["debrief"]["teachingPoints"][i] = SCOPE_NOTE
    for i, t in enumerate(c["debrief"]["keyReasoning"]):
        if t in (OLD_MED, MED_UNKNOWN, MED_REASONING):
            c["debrief"]["keyReasoning"][i] = MED_REASONING
    c["unknowns"] = [MED_UNKNOWN if u in (OLD_MED, MED_UNKNOWN) else u for u in c["unknowns"]]
    if c.get("examNotRecorded") in (OLD_SCOPE_NOTE, SCOPE_NOTE):
        c["examNotRecorded"] = SCOPE_NOTE
    for inv in c["investigations"]:
        if inv["id"] in INVESTIGATION_EN:
            old, new = INVESTIGATION_EN[inv["id"]]
            inv["name"]["en"] = new
            if new not in inv["aliases"]["en"]:
                inv["aliases"]["en"].append(new)
    for d in c["decisions"]:
        if "requires" in d:
            d["requires"] = drop_unknown_gate(d["requires"])
        for o in d["options"]:
            key = (variant, d["id"], o["id"])
            if key in OPTION_TEXT:
                o["text"] = OPTION_TEXT[key]
            if key in FEEDBACK:
                o["feedback"] = FEEDBACK[key]
        if variant == "A" and d["id"] == "scope":
            new = scope_options(a_facts[4])
            for o in d["options"]:
                o["text"] = new[o["id"]]
    if variant == "A":
        f4, f5 = a_facts[3], a_facts[4]
        c["debrief"]["conclusion"] = L(sentence_zh(f4["zh-CN"]).rstrip("。") + "；" + sentence_zh(f5["zh-CN"]),
                                       sentence_en(f4["en"]) + " " + sentence_en(f5["en"]))
    c["specialty"] = [s for x in c["specialty"] for s in SPECIALTY.get(x, [x])]
    return flatten(c)


def sha256(p):
    import hashlib
    with open(p, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


def replace_in_text_file(p, pairs):
    """Replace old texts with new ones in a text file; True when it changed."""
    with open(p, encoding="utf-8-sig" if p.endswith(".csv") else "utf-8", newline="") as f:
        t = f.read()
    u = t
    for a, b in pairs:
        u = u.replace(a, b)
    if u != t:
        with open(p, "w", encoding="utf-8-sig" if p.endswith(".csv") else "utf-8", newline="") as f:
            f.write(u)
    return u != t


def person_pairs(age, unit):
    return [(f"{age}岁女童", f"{age}岁女性"), (f"{age}岁男童", f"{age}岁男性")] if unit == "years" and age >= 14 else []


def main():
    index = load(os.path.join(ROOT, "index.json"))
    fixes_path = os.path.join(ROOT, "review", "fact-fixes-1.2.1.json")
    fixes = load(fixes_path) if os.path.exists(fixes_path) else {}
    shared = []  # (old, new) for the files that hold every family: index, review table, offline page
    moved = {}  # fact id -> its new PDF page
    for row in index:
        no, cid = row["no"], row["id"]
        pairs = fact_pairs(fixes.get(no, {}))
        pages = page_fixes(fixes.get(no, {}))
        a_path = os.path.join(CASES, cid, "case.json")
        b_path = os.path.join(CASES, cid + "-hold", "case.json")
        a = load(a_path)
        people = person_pairs(a["patient"]["age"], a["patient"]["ageUnit"])
        a_facts = facts(replace_strings(a, pairs))
        save(a_path, set_case_pages(revise_case(a, "A", pairs, a_facts), pages))
        save(b_path, set_case_pages(revise_case(load(b_path), "B", pairs, a_facts), pages))
        # the family's records follow its cases
        rec = os.path.join(ROOT, "records", no)
        ev = replace_strings(load(os.path.join(rec, "evidence.json")), pairs + people)
        if ev.get("unknown", {}).get("statement") in (OLD_MED, MED_UNKNOWN):
            ev["unknown"]["statement"] = MED_UNKNOWN
        save(os.path.join(rec, "evidence.json"), set_evidence_pages(ev, pages))
        for k, page in pages.items():
            row["pages"][k] = page
            moved[f"{no}-F{k + 1}"] = page
        bp = load(os.path.join(rec, "blueprint.json"))
        bp["version"] = VERSION
        save(os.path.join(rec, "blueprint.json"), bp)
        sc = load(os.path.join(rec, "scoring.json"))
        for mode in sc:
            sc[mode]["version"] = VERSION
            sc[mode]["objectives"] = flatten(sc[mode]["objectives"])
        save(os.path.join(rec, "scoring.json"), sc)
        sn = load(os.path.join(rec, "scenarios.json"))
        sn["A"]["case_sha256"] = sha256(a_path)
        sn["B"]["case_sha256"] = sha256(b_path)
        save(os.path.join(rec, "scenarios.json"), sn)
        for case_dir in (cid, cid + "-hold"):
            readme = os.path.join(CASES, case_dir, "README.md")
            if os.path.exists(readme):
                replace_in_text_file(readme, [(x, y) for x, y in pairs + people if not x.isascii()])
        zh_pairs = [(x, y) for x, y in pairs if not x.isascii()]
        row["facts"] = [replace_strings(f, zh_pairs) for f in row["facts"]]
        row["wrong"] = replace_strings(row["wrong"], zh_pairs)
        row["person"] = replace_strings(row["person"], people)
        shared += [(f'"{x}"', f'"{y}"') for x, y in zh_pairs + people]
        shared += [(f",{x},", f",{y},") for x, y in zh_pairs]  # review table cells
    save(os.path.join(ROOT, "index.json"), index)
    for rel in ("review/临床复核表.csv", "打开复核.html"):
        p = os.path.join(ROOT, rel)
        if os.path.exists(p):
            replace_in_text_file(p, shared)
    table = os.path.join(ROOT, "review", "临床复核表.csv")
    if moved and os.path.exists(table):
        set_table_pages(table, moved)
    page = os.path.join(ROOT, "打开复核.html")
    if os.path.exists(page):
        replace_in_text_file(page, [("复核版 1.2</small>", f"复核版 {VERSION}</small>")])
    pr = os.path.join(ROOT, "protocol.json")
    if os.path.exists(pr):
        prot = load(pr)
        prot["version"] = VERSION
        save(pr, prot)
    print("revised", 2 * len(index), "cases and their records")


if __name__ == "__main__":
    main()
