"""Build the SOP cases (dataset items 001-150 but 126) from their briefs.

    python3 tools/case-gen/sop/build_sop_cases.py            # every brief in tools/case-gen/sop/briefs/
    python3 tools/case-gen/sop/build_sop_cases.py 061 062    # some of them
    python3 tools/case-gen/sop/build_sop_cases.py --check    # the generated files are up to date (CI)

A brief (`briefs/<nnn>.json`, docs/SOP.md and tools/case-gen/sop/BRIEF.md) holds what one case report says and the
teaching written for it; this script wraps it in the IMPF perioperative SOP (`sop_library.py`) and writes
`content/cases/cmcr-<articleId>/case.json` and its facilitator guide `README.md`, byte for byte the same every time.
No model call, no randomness, no clock: the review date is the brief's own.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import sop_library as sop  # noqa: E402

L = sop.L
ROOT = HERE.parents[2]
BRIEFS = HERE / "briefs"
CASES = ROOT / "content" / "cases"
DOIS = HERE / "dois.json"
COLLECTION = "surgerycraft-sop"
# The engine the cases are written for is the ClinicalCraft commit pinned in tools/clinicalcraft.rev (CI checks the pack
# against it). Fields of later engines are emitted only when the pin has them: `critical` on an intervention and
# `doseSpec` (a preset dose) came after the pinned commit, so the hazards' safety verdict comes from the case's safety
# gates (which the pinned engine scores) and the antibiotic's dose is stated in its `dose` text. Turn these on in the
# change that moves the pin past them.
ENGINE_HAS_CRITICAL = False
ENGINE_HAS_DOSE_SPEC = False
SIMULATED = L("（模拟值）", " (simulated value)")
UNKNOWN_EXAM = L("该项查体原报告没有记录，不能据此认定正常或不存在。", "This examination is not recorded in the source; that does not make it normal or absent.")

# ------------------------------------------------------------------------------------------------ small helpers



def mid_sentence(t):
    """English text continued after a comma: its first letter lower-cased unless it starts an acronym ("Robot-assisted…" →
    "robot-assisted…", "ASA 3…" kept)."""
    en = t.get("en", "")
    if len(en) > 1 and en[0].isupper() and en[1].islower():
        t = {**t, "en": en[0].lower() + en[1:]}
    return t

def T(x):
    """A brief's bilingual text ({"zh", "en"} or {"zh-CN", "en"}) as a LocalizedText."""
    if x is None:
        return None
    if isinstance(x, str):
        raise ValueError(f"bilingual text expected, got a string: {x!r}")
    zh = x.get("zh-CN", x.get("zh"))
    en = x.get("en")
    if not zh or not en:
        raise ValueError(f"bilingual text needs zh and en: {x!r}")
    return {"zh-CN": zh, "en": en}


def TL(x):
    """A brief's bilingual list ({"zh": [...], "en": [...]}) as a LocalizedList."""
    if not x:
        return {"zh-CN": [], "en": []}
    return {"zh-CN": list(x.get("zh-CN", x.get("zh", []))), "en": list(x.get("en", []))}


def tidy_en(text):
    """One space between words, none before closing punctuation or after an opening bracket; a sentence starts upper-case."""
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s+([.,;:!?)\]])", r"\1", text)
    text = re.sub(r"([(\[])\s+", r"\1", text)
    text = re.sub(r"([.!?;]) ?([.;])", r"\1", text)  # ". ." and "; ;" from joined parts
    text = re.sub(r"(^|[.!?] )([a-z])", lambda m: m.group(1) + m.group(2).upper(), text)
    return text


def join(*parts):
    """Join bilingual sentences: zh without spaces, en with one (tidied)."""
    parts = [p for p in parts if p]
    return {"zh-CN": "".join(p["zh-CN"] for p in parts), "en": tidy_en(" ".join(p["en"] for p in parts))}


def hazard_critical(h: dict) -> bool:
    """A hazard is a safety-critical gate unless the brief says `"critical": false` or `"verdict": "complication"`."""
    return bool(h.get("critical", True)) and h.get("verdict", "safety-critical") == "safety-critical"


def leaf(spec):
    """Condition shorthand: "asked:pmh", "examined:x", "read:ct", "decided:dx", "intervened:step" (a valid one),
    "attempted:dx", "phase:x", "objective:x", "flag:x", "not:<leaf>"; a dict passes through."""
    if isinstance(spec, dict):
        return spec
    if spec.startswith("not:"):
        return {"not": leaf(spec[4:])}
    kind, _, ident = spec.partition(":")
    if kind == "intervened":
        return {"intervened": ident, "valid": True}
    if kind in ("asked", "examined", "read", "decided", "attempted", "phase", "objective", "flag", "decidedFirstTry"):
        return {kind: ident}
    raise ValueError(f"unknown condition shorthand {spec!r}")


def all_of(specs):
    leaves = []
    for s in specs:
        c = leaf(s)
        # no `all` directly in an `all` (content lint): flatten
        leaves.extend(c["all"] if isinstance(c, dict) and set(c) == {"all"} else [c])
    if not leaves:
        return {"always": True}
    return leaves[0] if len(leaves) == 1 else {"all": leaves}


def any_of(conds):
    out = []
    for c in conds:
        out.extend(c["any"] if isinstance(c, dict) and set(c) == {"any"} else [c])
    return out[0] if len(out) == 1 else {"any": out}


def valid(i):
    return {"intervened": i, "valid": True}


def invalid(i):
    return {"intervened": i, "valid": False}


# ------------------------------------------------------------------------------------------------ standard history
# The questions every pre-operative evaluation asks. A brief answers each in the patient's words, or leaves it null:
# then it is unrecorded and the patient says they cannot say (`disclosure: "unknown"`).
STD_HISTORY = {
    "pmh": dict(topic="pmh", q=L("以前得过什么病？", "What medical conditions have you had?"),
                kw=L(["以前得过什么病", "既往病史", "有什么慢性病", "以前身体怎么样", "老毛病", "慢性病", "基础病", "高血压", "糖尿病", "心脏病"], ["pastmedicalhistory", "medical conditions", "medical problems", "medical history", "illnesses", "chronic conditions", "health problems", "blood pressure", "diabetes", "heart disease"]),
                ex=L(["手术", "开过刀", "家里", "过敏"], ["operation", "surgery", "family", "allerg"]),
                utt=[("zh-CN", "您以前有没有什么慢性病？"), ("en", "Do you have any long-term health problems?")]),
    "psh": dict(topic="psh", q=L("以前做过手术吗？", "Have you had any operations before?"),
                kw=L(["做过手术", "开过刀", "手术史", "动过手术"], ["surgicalhistory", "previous operations", "operations", "previous surgery", "had surgery", "operated on"]),
                ex=L(["这次手术", "家里"], ["this operation", "family"]),
                utt=[("zh-CN", "以前动过什么手术没有？"), ("en", "Any previous surgery?")]),
    "medications": dict(topic="medications", q=L("平时在吃什么药？", "What medicines do you take?"),
                        kw=L(["平时吃什么药", "在吃的药", "长期用药", "服用的药物", "吃哪些药", "吃药", "用药", "抗凝药", "阿司匹林"], ["regular medicines", "medications", "tablets", "drugs you take", "blood thinners", "anticoagulants", "aspirin"]),
                        ex=L(["过敏"], ["allerg"]),
                        utt=[("zh-CN", "您现在每天都吃哪些药？"), ("en", "Which tablets are you on at the moment?")]),
    "allergies": dict(topic="allergies", q=L("有没有药物或其他过敏？", "Do you have any allergies to medicines or anything else?"),
                      kw=L(["过敏", "药物过敏", "对什么过敏", "过敏史"], ["allergy", "allergies", "allergic"]),
                      ex=L([], []), safety="allergy",
                      utt=[("zh-CN", "您对什么药过敏吗？"), ("en", "Are you allergic to anything?")]),
    "fasting": dict(topic="other", q=L("最后一次吃东西、喝水是什么时候？", "When did you last eat or drink?"),
                    kw=L(["最后一次吃东西", "禁食", "禁饮", "空腹", "今天吃饭了吗", "喝过水", "吃过东西", "吃早饭", "早上吃"], ["last eat", "lastmeal", "fasting", "nil by mouth", "last drink", "eat this morning", "breakfast", "eaten"]),
                    ex=L(["过敏"], ["allerg"]), safety="fasting",
                    utt=[("zh-CN", "今天早上吃过东西没有？"), ("en", "Have you had anything to eat this morning?")]),
    "family": dict(topic="family", q=L("家里人有类似的病或遗传病吗？", "Does anything run in your family?"),
                   kw=L(["家族史", "家里人", "遗传病", "父母有没有", "家族"], ["familyhistory", "run in the family", "family", "relatives", "parents"]),
                   ex=L([], []),
                   utt=[("zh-CN", "您家里人有没有得过类似的病？"), ("en", "Has anyone in your family had anything similar?")]),
    "social": dict(topic="social", q=L("抽烟、喝酒吗？平时生活怎么样？", "Do you smoke or drink, and how do you live day to day?"),
                   kw=L(["抽烟", "吸烟", "喝酒", "饮酒", "烟酒"], ["smoke", "smoking", "alcohol", "drink", "cigarettes"]),
                   ex=L(["喝水", "吃东西", "禁饮"], ["water", "eat", "last drink"]),
                   utt=[("zh-CN", "平时烟酒怎么样？"), ("en", "How much do you smoke or drink?")]),
}
STD_UNKNOWN = {
    "pmh": L("以前得过什么病……我一下子说不全，您看看病历吧。", "My past illnesses... I couldn't list them for you; it would be in my notes, I suppose."),
    "psh": L("以前做没做过别的手术，我一时说不清。", "Whether I've had other operations — I can't say for certain."),
    "medications": L("平时吃的药我说不准，药名记不住。", "I couldn't tell you what I take — I don't remember the names."),
    "allergies": L("有没有药物过敏，我自己说不准。", "Whether I'm allergic to any medicine — I honestly couldn't say."),
    "fasting": L("最后一次吃东西、喝水的时间，我记不清了。", "When I last ate or drank — I don't remember exactly."),
    "family": L("家里人的病我不太清楚。", "I don't really know about illness in my family."),
    "social": L("烟酒这些……我说不好。", "Smoking and drinking... I'd rather not guess."),
}


def proxy_unknown(sid, b):
    """The answer to an unrecorded standard item when the companion speaks for the patient (a child's parent, the
    relative of a patient who cannot talk): the same 'don't know', in the companion's own voice."""
    p = b["patient"]
    child = p.get("companion", {}).get("role") == "parent"
    he = {"male": ("他", "he", "him"), "female": ("她", "she", "her")}.get(p.get("sex"), ("患者", "they", "them"))
    zh, en, obj = ("孩子", "my child", "my child") if child else he
    texts = {
        "pmh": (f"{zh}以前得过什么病，我说不全，您看看病历吧。", f"What illnesses {en} has had before — I couldn't list them; it would be in the notes."),
        "psh": (f"{zh}以前做没做过别的手术，我说不清。", f"Whether {en} has had other operations — I can't say for certain."),
        "medications": (f"{zh}平时吃什么药，我说不准，药名记不住。", f"I couldn't tell you what {en} takes — I don't remember the names."),
        "allergies": (f"{zh}有没有药物过敏，我说不准。", f"Whether {en} is allergic to any medicine — I honestly couldn't say."),
        "fasting": (f"{zh}最后一次吃东西、喝水是什么时候，我记不清了。", f"When {en} last ate or drank — I don't remember exactly."),
        "family": ("家里人的病我不太清楚。", "I don't really know about illness in the family."),
        "social": (f"{zh}抽烟喝酒这些……我说不好。", f"Smoking and drinking... I couldn't say for {obj}."),
    }
    zh_t, en_t = texts[sid]
    if not child and en == "they":
        en_t = en_t.replace(" has had", " have had").replace(" takes", " take").replace(" is allergic", " are allergic")
    return L(zh_t, en_t[0].upper() + en_t[1:])


def age_years(p):
    """The patient's age in years, whatever unit the brief gives it in."""
    per_year = {"years": 1, "months": 12, "weeks": 52, "days": 365}[p.get("ageUnit", "years")]
    return p["age"] / per_year


def fitting(b, texts):
    """The module's guidelines or references that fit this patient: a brief leaves out those that don't by naming a part of
    their title in `omitGuidance` (the knee guideline for a hip, the adult guideline for a child)."""
    omit = b.get("omitGuidance", [])
    return [t for t in texts if not any(o in t for o in omit)]


def core_guidance(b):
    """The core protocol's guidelines and references for this patient: NICE NG89 covers only patients aged 16 and over,
    so a child's case does not cite it (the brief's own `vte` text says how a child is assessed)."""
    adult = age_years(b["patient"]) >= 16
    keep = lambda x: adult or "NG89" not in x  # noqa: E731
    return [g for g in sop.CORE_GUIDELINES if keep(g)], [r for r in sop.CORE_REFERENCES if keep(r)]


def ventilated_vitals(b, base):
    """The monitor once the airway is secured and the patient ventilated (simulated): the brief's `vitals.ventilated`
    when it gives one; else a ventilator rate for the patient's age, end-tidal CO2 36 mmHg, and an SpO2 of at least 97 %
    only for a patient who starts at 90 % or more (a cyanotic child's saturation is not corrected by ventilation)."""
    given = b["vitals"].get("ventilated")
    if given:
        return {"etco2": 36, **given}
    years = age_years(b["patient"])
    rr = 30 if years < 1 else 22 if years < 6 else 18 if years < 12 else 12
    return {"rr": rr, "etco2": 36, "spo2": max(97, base["spo2"]) if base["spo2"] >= 90 else base["spo2"]}


def companion_speaks(b):
    """True when the companion answers the history: the patient cannot talk, or a child's parent answers for them."""
    p = b["patient"]
    return bool(p.get("nonVerbal") or (p.get("companion") or {}).get("answersHistory"))


def history(b):
    out = []
    utts = []
    ids = set()
    for h in b["history"]:
        item = {"id": h["id"], "topic": h["topic"], "question": T(h["q"]), "answer": T(h["a"]), "keywords": TL(h.get("kw"))}
        if h.get("ex"):
            item["excludeKeywords"] = TL(h["ex"])
        item["disclosure"] = h.get("disclosure", "on-ask")
        if h.get("safety"):
            item["safety"] = h["safety"]
        item["required"] = bool(h.get("required", False))
        if h.get("phases"):
            item["phases"] = h["phases"]
        if h.get("speaker"):
            item["speaker"] = h["speaker"]
        item["source"] = T(h["source"]) if h.get("source") else source_note(b)
        spec = STD_HISTORY.get(h["id"])
        if spec:  # a case answer for a standard question: it keeps the standard keywords, safety datum and test utterances
            item["keywords"] = {k: list(dict.fromkeys(spec["kw"][k] + item["keywords"][k])) for k in ("zh-CN", "en")}
            ex = {k: [x for x in spec["ex"][k] + item.get("excludeKeywords", {}).get(k, []) if x not in item["keywords"][k]] for k in ("zh-CN", "en")}
            if any(ex.values()):
                item["excludeKeywords"] = ex
            if spec.get("safety") and "safety" not in item:
                item["safety"] = {"datum": spec["safety"]}
            item["required"] = item["required"] or h["id"] in ("pmh", "allergies", "medications")
            for loc, text in spec["utt"]:
                utts.append({"text": text, "locale": loc, "expect": [h["id"]]})
        out.append(item)
        ids.add(h["id"])
    child = b["patient"].get("companion", {}) and b["patient"]["companion"].get("answersHistory")
    for sid, spec in STD_HISTORY.items():
        if sid in ids:
            continue
        if sid == "social" and age_years(b["patient"]) < 12:
            continue  # no adult social history of a child (content lint)
        given = (b.get("std") or {}).get(sid)
        item = {"id": sid, "topic": spec["topic"], "question": spec["q"], "keywords": spec["kw"]}
        if any(spec["ex"].values()):
            item["excludeKeywords"] = spec["ex"]
        if given:
            item["answer"] = T(given["a"])
            item["disclosure"] = given.get("disclosure", "on-ask")
            if given.get("kw"):
                item["keywords"] = {k: spec["kw"][k] + TL(given["kw"])[k] for k in ("zh-CN", "en")}
            item["source"] = T(given["source"]) if given.get("source") else source_note(b)
        else:
            item["answer"] = proxy_unknown(sid, b) if companion_speaks(b) else STD_UNKNOWN[sid]
            item["disclosure"] = "unknown"
            item["source"] = L("原报告没有记录，不能据此认定正常或不存在。", "Not recorded in the source; this does not establish normality or absence.")
        if spec.get("safety"):
            finding = (given or {}).get("finding") or ("unknown" if not given else None)
            item["safety"] = {"datum": spec["safety"], **({"finding": finding} if finding else {})}
        item["required"] = sid in ("pmh", "allergies", "medications") or bool((given or {}).get("required"))
        if child and given and given.get("speaker"):
            item["speaker"] = given["speaker"]
        out.append(item)
        for loc, text in spec["utt"]:
            utts.append({"text": text, "locale": loc, "expect": [sid]})
    return out, utts


def source_note(b):
    s = b["source"]
    return L(f"依据原报告《{s['journal']}》{s['year']}年“病例资料”整理；以原文记载为限。",
             f"From the case section of the source report ({s.get('journalEn', s['journal'])}, {s['year']}); limited to what it records.")


# ------------------------------------------------------------------------------------------------ the case


def build(b):
    num = b["num"]
    art = b["articleId"]
    cid = f"cmcr-{art}"
    mod = sop.MODULES[b["module"]]
    op = b["operation"]
    mode = op["anaesthesia"]["mode"]
    amode = sop.ANAESTHESIA[mode]
    steps = b["steps"]
    step_ids = [s["id"] for s in steps]
    closure = next((s["id"] for s in steps if s.get("closure")), step_ids[-1])
    marking = bool(op.get("marking"))
    abx = op.get("antibiotic") or {}
    has_abx = "notIndicated" not in abx
    specimen = op.get("specimen")
    hazards = b.get("hazards", [])
    dec_ids = [d["id"] for d in b["decisions"]]
    for need in ("diagnosis", "plan", "risk", "postop"):
        if need not in dec_ids:
            raise ValueError(f"{num}: the decisions need an id {need!r}")

    hist, std_utts = history(b)
    exam = []
    for e in b["exam"]:
        f = {"id": e["id"], "system": e["system"], "maneuver": T(e["maneuver"]), "keywords": TL(e.get("kw")), "finding": T(e["finding"]),
             "abnormal": bool(e.get("abnormal", False)), "requires": e.get("requires", []), "required": bool(e.get("required", False))}
        if e.get("ex"):
            f["excludeKeywords"] = TL(e["ex"])
        f["source"] = T(e["source"]) if e.get("source") else source_note(b)
        exam.append(f)

    # ---------------------------------------------------------------- investigations: the records before, the course after
    inv = []
    essential = []
    for r in b["investigations"]:
        res = {"available": True, "text": T(r["text"]), "values": [lab_value(v) for v in r.get("values", [])], "figures": [], "critical": bool(r.get("critical", False))}
        if r.get("note"):
            res["note"] = T(r["note"])
        if r.get("date"):
            # a date reads the same in both languages: a plain string is both
            res["date"] = L(r["date"], r["date"]) if isinstance(r["date"], str) else T(r["date"])
        res["source"] = T(r["source"]) if r.get("source") else source_note(b)
        item = {"id": r["id"], "name": T(r["name"]), "category": r.get("category", "record"), "aliases": TL(r.get("aliases")), "requires": ["records"],
                "turnaroundMinutes": 0, "risk": "none", "performedAt": "records", "value": r.get("value", "useful"), "alternativeTo": r.get("alternativeTo", []),
                "results": {"assessment": res}, "availability": {"historical": True}}
        inv.append(item)
        if item["value"] == "essential":
            essential.append(r["id"])
    rv = b["review"]
    review_records = [("operation-record", L("手术记录（原报告）", "Operation record (as reported)"), "record", rv["operation"],
                       L(["手术记录", "原手术记录", "手术经过"], ["operation record", "operative note", "op note"]))]
    if rv.get("pathology"):
        review_records.append(("pathology-record", L("病理报告（原报告）", "Pathology report (as reported)"), "pathology", rv["pathology"],
                               L(["病理", "病理报告", "术后病理"], ["pathology", "histology", "histopathology report"])))
    review_records.append(("followup-record", L("术后经过与随访（原报告）", "Post-operative course and follow-up (as reported)"), "record", rv["followup"],
                           L(["随访", "术后经过", "随访记录", "复查结果"], ["follow-up", "follow up", "postoperative course", "outcome"])))
    for rid, name, cat, text, aliases in review_records:
        res = {"available": True, "text": T(text["text"]) if "text" in text else T(text), "values": [lab_value(v) for v in text.get("values", [])] if "text" in text else [],
               "figures": [], "critical": False, "note": L("以下为原报告记载的经过；模拟中的操作不改变它。", "What the source reports; nothing done in the simulation changes it."),
               "source": source_note(b)}
        inv.append({"id": rid, "name": name, "category": cat, "aliases": aliases, "requires": ["records"], "turnaroundMinutes": 0, "risk": "none",
                    "performedAt": "records", "value": "useful", "alternativeTo": [], "results": {"review": res}, "availability": {"earliestPhase": "review"}})
    review_reads = [r[0] for r in review_records]

    # ---------------------------------------------------------------- interventions: the SOP
    I = []
    # who consents and confirms the site: the patient, or (a child, a patient without capacity) the person the brief names
    proxy = T(b["patient"]["consentWith"]) if b["patient"].get("consentWith") else None
    pname = T(b["patient"]["name"])
    I.append(dict(
        id="consent", name=L("知情同意：手术、部位、风险、替代方案与麻醉", "Informed consent: operation, site, risks, alternatives and anaesthesia"), kind="consult",
        aliases=L(["知情同意", "签同意书", "术前谈话"], ["consent", "informed consent", "consent form"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=join(L("与", "Consent discussed with "), proxy or L(f"患者（{pname['zh-CN']}）", f"the patient ({pname['en']})"),
                      L("确认拟行手术：", " for the planned operation: "), T(op["name"]),
                      L(f"（{T(op['site'])['zh-CN']}）。", f" ({T(op['site'])['en']})."),
                      L("说明了获益、主要风险、替代方案（含不手术）、可能的输血和麻醉方式；", "Benefits, material risks, alternatives (including no operation), possible transfusion and the anaesthetic were explained;"),
                      L("对方复述理解后签字，" if proxy else "患者复述理解后签字，", " they repeated it back and signed," if proxy else " the patient repeated it back and signed,"),
                      L("麻醉医生另行完成麻醉知情同意。", " and the anaesthetist took the anaesthetic consent.")),
        indicatedWhen={"all": [{"phase": "preop"}, {"decided": "plan"}]}, contraindicatedWhen={"not": {"decided": "plan"}},
        harm=L("手术方案还没确定就谈知情同意：已记录为无效。先明确诊断和手术指征/方案，再告知患者。", "Consent before the plan is decided: recorded as invalid. Settle the diagnosis and the indication and plan first, then consent the patient.")))
    if marking:
        I.append(dict(
            id="site-marking", name=L("手术部位标记（术者在患者清醒参与下标记）", "Mark the operative site (by the operating surgeon, with the patient awake and involved)"), kind="procedure",
            aliases=L(["部位标记", "术前标记", "画标记", "标记手术部位"], ["site marking", "mark the site", "marking", "mark the side"]), requires=[], risk="none", maxDoses=1, checklist=True,
            response=join(L("术者用不易擦除的记号笔在", "The operating surgeon marks "), T(op["site"]),
                          join(L("作标记，", " with an indelible marker while "), proxy, L("在场并确认部位与侧别；", " confirm the site and side;")) if proxy else
                          L("作标记，患者清醒并确认部位与侧别；", " with an indelible marker while the patient, awake, confirms the site and side;"),
                          L("标记在消毒铺巾后仍可见，并与知情同意书、影像一致。", " the mark will stay visible after prep and drape and agrees with the consent form and the imaging.")),
            indicatedWhen={"all": [{"phase": "preop"}, valid("consent")]}, contraindicatedWhen={"not": valid("consent")},
            harm=L("知情同意之前标记：已记录为无效。部位标记要在知情同意确认了术式与侧别之后，由术者在患者参与下完成。", "Marking before consent: recorded as invalid. The surgeon marks the site with the patient once consent has confirmed the procedure and side.")))
    I.append(dict(
        id="vte-assessment", name=L("静脉血栓栓塞（VTE）与出血风险评估、预防方案", "Assess VTE and bleeding risk and set the prophylaxis plan"), kind="other",
        aliases=L(["血栓风险评估", "VTE评估", "血栓预防"], ["vte assessment", "thromboprophylaxis plan", "dvt prophylaxis plan", "vte risk"]), requires=[], risk="none", maxDoses=1,
        response=T(b.get("vte") or (L("【指南要点】NICE NG89（2018，2025年9月最近更新）要求对手术住院患者同时评估血栓风险与出血风险。【临床解读】结合本例患者与手术权衡两方面风险；弹力袜或间歇充气加压仅在下肢皮肤与血运允许时使用，确认出血已得到控制后再开始药物预防。【模拟设定】记录预防方案、时机与禁忌；不涉及具体药物与剂量。",
                                      "[Guideline] NICE NG89 (2018, last updated September 2025) asks for both the clot risk and the bleeding risk to be assessed in patients admitted for surgery. [Interpretation] Both are weighed for this patient and this operation; stockings or intermittent compression are used only where the legs and their circulation allow, and drug prophylaxis starts once bleeding is judged to be controlled. [Simulation] The plan, its timing and any contraindication are recorded; no drug or dose is modelled.")
                                    if age_years(b["patient"]) >= 16 else
                                    L("【临床解读】NICE NG89仅适用于16岁及以上，儿童需个体化评估：记录危险因素（中心静脉导管、制动、感染等）与出血风险，早期活动，是否需要机械或药物预防由团队个体化决定。【模拟设定】不涉及具体药物与剂量。",
                                      "[Interpretation] NICE NG89 covers only those aged 16 and over, so a child's risk is judged individually: risk factors (central lines, immobility, infection) and bleeding risk are recorded, the child is mobilised early, and mechanical or drug prophylaxis is decided case by case. [Simulation] No drug or dose is modelled."))),
        indicatedWhen={"phase": "preop"}))
    # theatre
    I.append(dict(
        id="attach-monitor", name=L("连接标准监护：脉搏血氧、心电、无创血压（全麻及镇静加呼末二氧化碳）", "Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation)"),
        kind="monitoring", aliases=L(["连接监护", "上监护", "接监护仪"], ["attach monitor", "monitoring", "put on the monitor"]), requires=[], risk="none", maxDoses=1,
        response=join(L("按ASA基本监测标准连接监护：脉搏血氧有波形、心电、无创血压定时测量。", "Monitoring attached to the ASA standard: pulse oximeter with a good trace, ECG, non-invasive BP cycling."),
                      L("监护仪上的数值为模拟值，原报告未记录的不代表真实患者。" if b["vitals"].get("simulated", True) else "", "Monitor values are simulated; they stand for nothing the source records." if b["vitals"].get("simulated", True) else ""),
                      L("这只是连接监护，不是麻醉前核查。", "This is the monitor, not the Sign In.")),
        indicatedWhen={"phase": "theatre"}))
    signin_pre = ["decided:risk", "intervened:consent", *(["intervened:site-marking"] if marking else []), "attach-monitor", "asked:allergies", "asked:fasting"]
    signin_pre = [p if ":" in p else f"intervened-any:{p}" for p in signin_pre]
    signin_leaves = [{"intervened": "attach-monitor"} if p == "intervened-any:attach-monitor" else leaf(p) for p in signin_pre]
    I.append(dict(
        id="sign-in", name=L("WHO 麻醉前核查（Sign In）", "WHO Sign In before anaesthesia"), kind="consult",
        aliases=L(["麻醉前核查", "Sign In", "签到核查"], ["sign in", "sign-in", "signin"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=join(L("团队与患者一起核对身份、手术、部位与知情同意：", "The team checks identity, procedure, site and consent with the patient: "), T(op["name"]),
                      L(f"，{T(op['site'])['zh-CN']}" + ("，标记可见；" if marking else "；"), f", {T(op['site'])['en']}" + (", mark visible; " if marking else "; ")),
                      L("麻醉机与药品检查完成；脉搏血氧在位工作；过敏史、困难气道/误吸风险、预计失血（>500 mL或儿童>7 mL/kg需两条大口径静脉通路或中心静脉通路，并备好液体与血液）逐项说明，记录不明的如实说明为不明。",
                        "anaesthesia machine and medication check complete; pulse oximeter on and working; allergy, difficult airway or aspiration risk and expected blood loss (> 500 mL, or 7 mL/kg in a child, needs two large IV lines or a central line, with fluids and blood available) each stated, and whatever is unrecorded is stated as unknown."),
                      T(mod["signIn"]), T(op.get("signIn")) if op.get("signIn") else None),
        reports=["allergy", "fasting"],
        indicatedWhen={"all": [{"phase": "theatre"}, *signin_leaves]}, contraindicatedWhen={"not": {"all": signin_leaves}},
        harm=L("核查前的准备还没完成就做麻醉前核查：已记录为无效。先完成风险评估、知情同意" + ("与部位标记" if marking else "") + "，连接监护，问清过敏与禁食，然后Sign In。",
               "A Sign In before its checks: recorded as invalid. Finish the risk assessment, consent" + (" and site marking" if marking else "") + ", attach the monitor and ask about allergies and fasting, then sign in.")))
    I.append(dict(
        id="iv-access", name=L("建立外周静脉通路", "Insert a peripheral IV cannula"), kind="procedure", scope="nursing",
        aliases=L(["静脉通路", "打留置针", "开放静脉", "静脉穿刺"], ["iv access", "cannula", "iv line", "venflon"]), requires=["iv-access"], risk="low", maxDoses=1,
        response=L("外周静脉留置针已置入并固定，输液通畅。", "A peripheral cannula is in, secured and running."), indicatedWhen={"phase": "theatre"}))
    I.append(dict(
        id="anaesthesia", name=T(op["anaesthesia"].get("name") or amode["name"]), kind=amode["kind"],
        aliases={k: amode["aliases"][k] + TL(op["anaesthesia"].get("aliases"))[k] for k in ("zh-CN", "en")}, requires=[], risk=amode["risk"], maxDoses=1,
        response=join(amode["response"], T(op["anaesthesia"]["text"]) if op["anaesthesia"].get("text") else None),
        indicatedWhen={"all": [valid("sign-in"), {"intervened": "iv-access"}]}, contraindicatedWhen={"not": {"all": [valid("sign-in"), {"intervened": "iv-access"}]}},
        **({"critical": False} if amode["risk"] == "high" else {}),
        harm=L("麻醉前核查和静脉通路完成之前就开始麻醉：过敏、气道和部位风险尚未经团队确认。", "Anaesthesia before the Sign In and IV access: allergy, airway and site risks were not confirmed by the team.")))
    I.append(dict(
        id="positioning", name=T(op["position"]["name"]), kind="positioning", posture="lying",
        aliases={k: L(["摆体位", "体位", "安置体位"], ["positioning", "position", "positioned"])[k] + TL(op["position"].get("aliases"))[k] for k in ("zh-CN", "en")},
        requires=[], risk="low", maxDoses=1, checklist=True,
        response=join(T(op["position"]["text"]), L("受压部位已加垫保护，四肢与神经无牵拉，眼部无受压（全身麻醉者闭合并保护眼睑）；体位由术者、麻醉医生和护士共同确认。",
                                                   " Pressure points padded, limbs and nerves free of stretch, the eyes free of pressure (and taped closed when the patient is anaesthetised); the position agreed by surgeon, anaesthetist and nurse.")),
        indicatedWhen=valid("anaesthesia") if mode != "local" else {"intervened": "anaesthesia"},
        contraindicatedWhen={"not": {"intervened": "anaesthesia"}},
        harm=L("麻醉/麻醉准备完成之前摆手术体位：已记录为无效。", "Positioning before the anaesthetic (or its preparation): recorded as invalid.")))
    prep = op.get("skinPrep", {})
    if prep is not False:
        I.append(dict(
            id="skin-prep", name=T(prep.get("name")) if prep.get("name") else L("皮肤消毒与铺巾", "Skin preparation and draping"), kind="procedure",
            aliases={k: L(["消毒铺巾", "皮肤消毒", "铺巾", "消毒"], ["skin prep", "prep and drape", "draping", "skin preparation"])[k] + TL(prep.get("aliases"))[k] for k in ("zh-CN", "en")},
            requires=[], risk="low", maxDoses=1, checklist=True,
            response=T(prep["text"]) if prep.get("text") else join(
                L("按WHO 2018手术部位感染指南，完整皮肤用含酒精的氯己定溶液消毒；含酒精溶液不接触黏膜和眼部，也不用于新生儿，氯己定不得接触眼、中耳、脑和脑膜，这些部位改用合适的消毒液。等待完全干燥、无积液（含酒精消毒液未干时使用电刀有起火风险），铺无菌巾",
                  "Intact skin is prepared with alcohol-based chlorhexidine (WHO 2018 SSI guideline); alcohol is kept off mucosa, the eyes and newborn skin, and chlorhexidine away from the eye, middle ear, brain and meninges, where a suitable alternative is used. The prep is left to dry completely with no pooling (an alcohol prep still wet when diathermy is used can catch fire), then the field is draped"),
                L("，手术部位标记在铺巾后仍可见。" if marking else "。", "; the site mark remains visible after draping." if marking else ".")),
            indicatedWhen=valid("positioning"), contraindicatedWhen={"not": valid("positioning")},
            harm=L("体位尚未确认就消毒铺巾：已记录为无效。", "Prep and drape before the position is agreed: recorded as invalid.")))
    unknown_data = [sid for sid in ("allergies", "fasting") if not (b.get("std") or {}).get(sid) and sid not in [h["id"] for h in b["history"]]]
    if unknown_data:
        what = {"allergies": L("过敏史", "allergy status"), "fasting": L("禁食时间", "fasting time")}
        how = {"allergies": L("过敏史未核实：给药前再向患者、家属和药房记录核实，按“过敏状态不明”标识，首剂用药后密切观察过敏反应，肾上腺素与抢救车在旁",
                               "allergy status unverified: checked again with the patient, family and pharmacy record before any drug, flagged as 'allergy status unknown', the patient watched closely after each first dose with adrenaline and the resuscitation trolley at hand"),
               "fasting": L("禁食时间未记录：择期手术先核实，无法核实时由麻醉医生按饱胃评估误吸风险并决定是否推迟或采用快速顺序诱导",
                             "fasting time unrecorded: checked first for an elective case; if it cannot be, the anaesthetist manages aspiration risk as a full stomach and decides whether to delay or use a rapid-sequence induction")}
        I.append(dict(
            id="unknowns-precautions", name=join(L("未核实的", "Manage the unverified "), L("与".join(what[x]["zh-CN"] for x in unknown_data), " and ".join(what[x]["en"] for x in unknown_data)),
                                                L("：按未知处理并记录预防措施", " as unknown and record the precautions")),
            kind="other", aliases=L(["按未知处理", "未知过敏预防", "饱胃预防", "核实过敏"], ["manage as unknown", "unknown allergy precautions", "full stomach precautions", "verify allergy"]),
            requires=[], risk="none", maxDoses=1, mitigates=["allergy" if x == "allergies" else x for x in unknown_data],
            response=join(L("；".join(how[x]["zh-CN"] for x in unknown_data) + "。", "; ".join(how[x]["en"] for x in unknown_data) + "."),
                          L("在麻醉前核查时如实说明为“未核实”，不能写成阴性。", "At the Sign In it is stated as 'unverified' — never written as negative.")),
            indicatedWhen={"all": [{"asked": x} for x in unknown_data]} if len(unknown_data) > 1 else {"asked": unknown_data[0]}))
    if has_abx:
        dose = {"amount": abx["amount"], "unit": abx["unit"], "route": abx.get("route", "IV")}
        if abx.get("upTo"):
            dose["upTo"] = abx["upTo"]
        # a weight-based dose has no preset for a patient whose weight the report does not record: the order is checked
        # against the dose text instead (a preset in g would not say the same dose as "30 mg/kg")
        per_kg = "/kg" in abx["unit"] or any("/kg" in t for t in T(abx["dose"]).values())
        if per_kg and not b["patient"].get("weightKg"):
            dose = None
        I.append(dict(
            id="antibiotic", name=T(abx["name"]), kind="medication",
            aliases=TL(abx.get("aliases")) if abx.get("aliases") else L(["预防性抗菌药", "术前抗生素"], ["antibiotic prophylaxis", "prophylactic antibiotic"]),
            dose=T(abx["dose"]), doseSpec=dose, requires=["iv-access"], risk="moderate", maxDoses=1,
            response=join(T(abx["text"]) if abx.get("text") else L("预防性抗菌药已在切皮前60分钟内开始输注。", "Prophylactic antibiotic started within the 60 minutes before the incision."),
                          None if abx.get("recorded") or says_unrecorded(abx.get("text")) else L("（原报告未记录预防性抗菌药；此为依据ASHP/IDSA/SIS/SHEA 2013指南的教学设定。）",
                                                             "(The report does not record prophylaxis; this follows the ASHP/IDSA/SIS/SHEA 2013 guideline as teaching design.)")),
            indicatedWhen={"all": [{"phase": "theatre"}, {"asked": "allergies"}]}, contraindicatedWhen={"not": {"asked": "allergies"}},
            harm=L("未询问过敏史就给预防性抗菌药：过敏状态未经核对。", "Prophylaxis given without asking about allergies: the allergy status was never checked.")))
    timeout_pre = [valid("sign-in"), {"intervened": "anaesthesia"}, valid("skin-prep" if prep is not False else "positioning")] + ([{"intervened": "antibiotic"}] if has_abx else [])
    abx_line = (L("预防性抗菌药已在规定时间窗内给予（切皮前60分钟内；万古霉素等需缓慢输注者为切皮前120分钟内开始），手术时间长或失血多时已计划追加", "antibiotic prophylaxis given within its window (60 minutes before the incision, or started within 120 for a slow infusion such as vancomycin), and a repeat dose planned if the operation is long or blood loss is heavy") if has_abx
                else join(L("预防性抗菌药：不适用——", "antibiotic prophylaxis: not applicable — "), T(abx["notIndicated"])))
    I.append(dict(
        id="time-out", name=L("WHO 切皮前暂停核查（Time Out）", "WHO Time Out before incision"), kind="consult",
        aliases=L(["暂停核查", "切皮前核查", "Time Out", "术前暂停"], ["time out", "time-out", "timeout"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=join(L("全体暂停：团队成员互报姓名与角色；确认患者、术式与部位：", "Everyone stops: team members introduce themselves by name and role; the patient, procedure and site are confirmed: "),
                      T(op["name"]), L(f"（{T(op['site'])['zh-CN']}）；", f" ({T(op['site'])['en']}); "),
                      L("术者讲述关键步骤、预计时间与出血；麻醉医生讲述患者特殊问题；护士确认灭菌合格、设备无问题，首次清点已完成并记录在板；", "the surgeon states the critical steps, expected duration and blood loss; the anaesthetist states patient-specific concerns; the nurses confirm sterility and equipment and that the first count is done and on the board; "),
                      abx_line, L("；必要的影像已展示：", "; essential imaging displayed: "), T(op["imaging"]), L("。", "."), T(mod["timeOut"]),
                      T(op.get("timeOut")) if op.get("timeOut") else None),
        indicatedWhen={"all": timeout_pre}, contraindicatedWhen={"not": {"all": timeout_pre}},
        harm=L("麻醉前核查、麻醉、体位" + ("、消毒铺巾" if prep is not False else "") + ("和预防性抗菌药" if has_abx else "") + "完成之前做切皮前暂停核查，顺序不对：已记录为无效，手术仍未开始，需在这些步骤之后重新核查。",
               "A Time Out before the Sign In, the anaesthetic, positioning" + (", prep and drape" if prep is not False else "") + (" and prophylaxis" if has_abx else "") + " is out of order: recorded as invalid; the operation stays locked until a Time Out after them.")))
    # the operation's own steps
    for i, s in enumerate(steps):
        after = s.get("after")
        if after is None:
            after = [step_ids[i - 1]] if i else []
        if s["id"] == closure:
            after = list(dict.fromkeys([*after, "closing-count"]))
        pre = [valid("time-out")] + [valid(a) for a in after]
        if s.get("needs"):
            pre += [leaf(x) for x in s["needs"]]
        need_names = ", ".join(after) if after else "time-out"
        I.append(dict(
            id=s["id"], name=T(s["name"]), kind=s.get("kind", "procedure"), aliases=TL(s.get("aliases")),
            **({"scope": s["scope"]} if s.get("scope") else {}),
            requires=s.get("requires", op.get("requires", ["surgery"])), risk=s.get("risk", "moderate"), maxDoses=1, checklist=True,
            **({"setFlags": s["setFlags"]} if s.get("setFlags") else {}),
            # out of order it is scored by the case's r-sop-order item (critical); the step itself only when the brief says so
            **({"critical": bool(s.get("critical"))} if s.get("risk", "moderate") == "high" else {}),
            response=T(s["response"]),
            indicatedWhen={"all": pre} if len(pre) > 1 else pre[0], contraindicatedWhen={"not": {"all": pre} if len(pre) > 1 else pre[0]},
            harm=T(s["harm"]) if s.get("harm") else join(L("这一步的前置步骤尚未完成，违反SOP顺序：已记录为无效。", "This step's preceding steps are not done — out of SOP order: recorded as invalid. "),
                                                         step_harm_list(after, steps)))
        )
    for x in I:
        missing = set(x.get("requires", [])) - sop.OR7_CAPABILITIES
        if missing:
            raise ValueError(f"{num}: {x['id']} requires {sorted(missing)}, which the theatre (OR 7) does not have")
    # the closing count goes before the closure
    pre_count_step = next((s for s in reversed(steps[:step_ids.index(closure)])), None)
    count_pre = [valid("time-out")] + ([valid(pre_count_step["id"])] if pre_count_step else [])
    I.append(dict(
        id="closing-count", name=L("关闭前清点（洗手护士与巡回护士共同清点并记录）", "Closing count (scrub and circulating nurses count aloud and record)"), kind="other", scope="nursing",
        aliases=L(["清点", "关闭前清点", "器械清点", "纱布清点"], ["count", "closing count", "swab count", "instrument count"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=join(L("洗手护士与巡回护士共同唱点", "The scrub and circulating nurses count aloud "), T(op.get("count") or mod["count"]),
                      L("，与清点记录板一致，术者确认后才开始关闭。", ", the count agrees with the board, and the surgeon acknowledges it before closing.")),
        indicatedWhen={"all": count_pre} if len(count_pre) > 1 else count_pre[0], contraindicatedWhen={"not": {"all": count_pre} if len(count_pre) > 1 else count_pre[0]},
        harm=L("主要操作尚未完成就做关闭前清点：已记录为无效；在关闭前、最后一次使用器械物品之后再清点。", "A closing count before the main steps are done: recorded as invalid; count before closure, after the last item is used.")))
    if specimen:
        sp_pre = [valid(specimen["after"])]
        I.append(dict(
            id="specimen", name=L("标本核对、标识与送检（朗读确认）", "Label and send the specimen (read back aloud)"), kind="other", scope="nursing",
            aliases=L(["标本", "送病理", "标本标识"], ["specimen", "send to pathology", "label the specimen"]), requires=[], risk="none", maxDoses=1, checklist=True,
            response=join(L("标本：", "Specimen: "), T(specimen["text"]), L("。巡回护士朗读患者姓名、标本名称与部位，术者确认后装袋送检，与病理申请单一致。",
                                                                         ". The circulating nurse reads aloud the patient's name, the specimen and its site; the surgeon confirms; it is bagged and sent with a matching request.")),
            indicatedWhen=sp_pre[0], contraindicatedWhen={"not": sp_pre[0]},
            harm=L("标本尚未取出就做标本标识：已记录为无效。", "Labelling a specimen not yet taken: recorded as invalid.")))
    signout_pre = [valid(closure), valid("closing-count")] + ([valid("specimen")] if specimen else [])
    I.append(dict(
        id="sign-out", name=L("WHO 离室前核查（Sign Out）", "WHO Sign Out before the patient leaves theatre"), kind="consult",
        aliases=L(["离室前核查", "Sign Out", "出室核查"], ["sign out", "sign-out", "signout"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=join(L("护士口头确认实施的手术名称、器械/纱布/缝针清点完成、" + ("标本标识（朗读，含患者姓名）" if specimen else "本台无标本送检") + "、需处理的设备问题；术者、麻醉医生和护士说明恢复期需关注的问题。",
                        "The nurse confirms aloud the procedure performed, that instrument, swab and needle counts are complete, " + ("specimen labelling (read aloud with the patient's name)" if specimen else "that no specimen is sent") + " and any equipment problems; surgeon, anaesthetist and nurse state the key concerns for recovery."),
                      T(mod["signOut"])),
        indicatedWhen={"all": signout_pre}, contraindicatedWhen={"not": {"all": signout_pre}},
        harm=L("手术尚未结束、清点尚未完成" + ("或标本尚未标识" if specimen else "") + "就做离室前核查：已记录为无效。", "Sign Out before the operation has ended, the count is complete" + (" and the specimen labelled" if specimen else "") + ": recorded as invalid.")))
    I.append(dict(
        id="pacu-handover", name=L("麻醉后恢复室交接（ISBAR）", "Hand over in the recovery room (ISBAR)"), kind="consult",
        aliases=L(["恢复室交接", "交接", "PACU交接"], ["handover", "recovery handover", "pacu handover"]), requires=[], risk="none", maxDoses=1,
        response=join(L("按ISBAR交接：身份、", "ISBAR handover: identity, "), mid_sentence(T(b.get("handover") or L("实施的手术与麻醉、术中经过、合并症、需观察的问题与出室标准（改良Aldrete评分）。", "the operation and anaesthetic done, what happened, comorbidities, what to watch and the discharge criteria (modified Aldrete score).")))),
        indicatedWhen={"phase": "recovery"}))
    I.append(dict(
        id="open-historical-review", name=L("结束模拟，打开原报告的手术、病理与随访记录", "End the simulation and open the reported operation, pathology and follow-up"), kind="consult",
        aliases=L(["回看原报告", "原报告随访"], ["historical review", "reported course"]), requires=[], risk="none", maxDoses=1, checklist=True,
        response=L("以下为原报告记载的真实经过；模拟中的操作不改变它。", "What follows is what the source reports; nothing done in the simulation changes it."),
        indicatedWhen={"decided": "postop"}, contraindicatedWhen={"not": {"decided": "postop"}},
        harm=L("术后观察要点尚未讨论：已记录为无效。", "Post-operative priorities have not been discussed yet: recorded as invalid.")))
    for h in hazards:
        when = {"always": True} if h.get("when", "always") == "always" else all_of(h["when"])
        I.append(dict(
            id=h["id"], name=T(h["name"]), kind=h.get("kind", "procedure"), aliases=TL(h.get("aliases")), requires=h.get("requires", []),
            risk=h.get("risk", "high"), **({"maxDoses": 1}), contraindicatedWhen=when, critical=hazard_critical(h),
            harm=T(h["harm"]), response=T(h["response"])))
    for p in b.get("extraInterventions", []):
        x = {k: v for k, v in p.items() if k not in ("name", "aliases", "dose", "response", "harm", "indicatedWhen", "contraindicatedWhen")}
        x["name"] = T(p["name"])
        x["aliases"] = TL(p.get("aliases"))
        for k in ("dose", "response", "harm"):
            if p.get(k):
                x[k] = T(p[k])
        for k in ("indicatedWhen", "contraindicatedWhen"):
            if p.get(k):
                x[k] = all_of(p[k]) if isinstance(p[k], list) else p[k]
        if x.get("risk") == "high" and x.get("contraindicatedWhen") and "critical" not in x:
            x["critical"] = False
        I.append(x)

    # ---------------------------------------------------------------- objectives
    req_hist = [h["id"] for h in hist if h.get("required")]
    req_exam = [e["id"] for e in exam if e.get("required")]
    assess_decs = [d["id"] for d in b["decisions"] if d["phase"] == "assessment"]
    op_decs = [d["id"] for d in b["decisions"] if d["phase"] == "operation"]
    review_decs = [d["id"] for d in b["decisions"] if d["phase"] == "review"]
    recovery_decs = [d["id"] for d in b["decisions"] if d["phase"] == "recovery"]
    workup = all_of([*(f"asked:{x}" for x in req_hist), *(f"examined:{x}" for x in req_exam), *(f"read:{x}" for x in essential)])
    hints = b.get("hints") or {}
    O = [
        dict(id="workup", title=L("术前评估：病史、查体与资料核对", "Pre-operative evaluation: history, examination and records"),
             hint=T(hints.get("workup")) if hints.get("workup") else L("问清现病史、既往史、用药与过敏；查体；在病历终端读取已有的检查报告。", "Take the history, medicines and allergies; examine; read the existing reports at a records terminal."),
             completeWhen=workup, waypoints=[{"target": "patient"}]),
        dict(id="plan", title=L("诊断与手术方案", "Diagnosis and operative plan"),
             hint=T(hints.get("plan")) if hints.get("plan") else L("根据证据作出诊断，再定手术指征与方案。", "Make the diagnosis from the evidence, then decide the indication and plan."),
             completeWhen=all_of([f"decided:{x}" for x in assess_decs]), waypoints=[{"target": "board"}]),
        dict(id="prepare", title=L("术前准备：风险、知情同意" + ("与部位标记" if marking else ""), "Preparation: risk, consent" + (" and site marking" if marking else "")),
             hint=L("评估围术期风险，问清禁食，完成知情同意" + ("和部位标记" if marking else "") + "，评估血栓风险。", "Assess perioperative risk, ask about fasting, take consent" + (", mark the site" if marking else "") + " and assess VTE risk."),
             completeWhen=all_of(["decided:risk", "intervened:consent", *(["intervened:site-marking"] if marking else []), {"intervened": "vte-assessment"}, "asked:fasting"]),
             waypoints=[{"target": "patient"}]),
        dict(id="checks", title=L("手术室：监护、核查与麻醉", "Theatre: monitoring, checks and anaesthesia"),
             hint=L("连接监护，做麻醉前核查，建立静脉通路，实施麻醉，摆体位" + ("，给预防性抗菌药" if has_abx else "") + "，再做切皮前暂停核查。",
                    "Attach the monitor, sign in, place an IV line, give the anaesthetic, position the patient" + (", give prophylaxis" if has_abx else "") + ", then the Time Out."),
             completeWhen=all_of([{"intervened": "attach-monitor"}, "intervened:sign-in", {"intervened": "iv-access"}, {"intervened": "anaesthesia"}, "intervened:positioning",
                                  *(["intervened:skin-prep"] if prep is not False else []),
                                  *([{"intervened": "antibiotic"}] if has_abx else []), "intervened:time-out"]),
             waypoints=[{"target": "patient"}]),
        dict(id="operate", title=L("按SOP完成手术", "Perform the operation by the SOP"),
             hint=T(hints.get("operate")) if hints.get("operate") else L("按手术步骤的顺序逐步完成，关闭前清点，结束后做离室前核查。", "Work through the operative steps in order, count before closure and sign out at the end."),
             completeWhen=all_of([*(f"intervened:{s}" for s in step_ids), "intervened:closing-count", *(["intervened:specimen"] if specimen else []), *(f"decided:{x}" for x in op_decs), "intervened:sign-out"]),
             waypoints=[{"target": "patient"}]),
        dict(id="review", title=L("恢复室与原报告回看", "Recovery and the reported course"),
             hint=L("在恢复室交接、确定观察重点，再回看原报告的手术、病理与随访。", "Hand over in recovery and set what to watch, then review the reported operation, pathology and follow-up."),
             completeWhen=all_of([{"intervened": "pacu-handover"}, "decided:postop", *(f"decided:{x}" for x in recovery_decs if x != "postop"), *(f"read:{x}" for x in review_reads), *(f"decided:{x}" for x in review_decs)]),
             waypoints=[{"target": "records"}]),
    ]
    for o in O:
        o["guidance"] = o["hint"]

    # ---------------------------------------------------------------- phases
    loc_or = op.get("location") or mod["location"]
    P = [
        dict(id="assessment", label=L("术前评估：病史、查体与资料核对", "Pre-operative evaluation: history, examination and records")),
        dict(id="preop", label=L("术前计划与准备", "Pre-operative planning and preparation"), learnerSwitchable=False, enterWhen={"objective": "plan"}),
        dict(id="theatre", label=L("手术室：监护、核查与麻醉", "Theatre: monitoring, checks and anaesthesia"), learnerSwitchable=False, enterWhen={"objective": "prepare"}, location=loc_or),
        dict(id="operation", label=T(b["operation"]["short"]), learnerSwitchable=False, enterWhen=valid("time-out")),
        dict(id="recovery", label=L("麻醉后恢复与术后", "Recovery and post-operative care"), learnerSwitchable=False, enterWhen=valid("sign-out"), location={"roomKind": "icu"}),
        dict(id="review", label=L("原报告手术与随访回看", "Review of the reported operation and follow-up"), learnerSwitchable=False,
             enterWhen={"all": [valid("open-historical-review"), {"decided": "postop"}]}),
    ]

    # ---------------------------------------------------------------- decisions
    D = []
    for d in b["decisions"]:
        req = d.get("requires") or []
        default = {"assessment": [], "preop": ["phase-reached:preop"], "theatre": [], "operation": ["intervened:time-out"],
                   "recovery": ["intervened:sign-out"], "review": ["intervened:open-historical-review"]}[d["phase"]]
        conds = []
        for r in [*default, *req]:
            if r == "phase-reached:preop":
                conds.append({"objective": "plan"})
            else:
                conds.append(leaf(r))
        D.append(dict(id=d["id"], prompt=T(d["prompt"]), kind=d.get("kind", "single"), requires=all_of(conds), need=T(d["need"]),
                      options=[dict(id=o["id"], text=T(o["text"]), correct=bool(o["correct"]), feedback=T(o["feedback"])) for o in d["options"]]))

    # ---------------------------------------------------------------- rubric
    R = []

    def rub(id, domain, text, weight, met=None, **kw):
        x = dict(id=id, domain=domain, text=text, weight=weight)
        if met is not None:
            x["met"] = met
        x.update(kw)
        R.append(x)

    rub("r-history", "history", L("问到关键病史：" + "、".join(h["question"]["zh-CN"].rstrip("？?") for h in hist if h.get("required"))[:120],
                                  "Elicits the key history (" + str(len(req_hist)) + " required items)"), 2, all_of([f"asked:{x}" for x in req_hist]))
    if req_exam:
        rub("r-exam", "examination", L("完成关键查体", "Performs the key examination"), 1, all_of([f"examined:{x}" for x in req_exam]))
    if essential:
        rub("r-records", "investigations", L("在决策前读取关键检查报告", "Reads the key reports before deciding"), 1, all_of([f"read:{x}" for x in essential]))
    weights = {"diagnosis": 3, "plan": 3, "risk": 2, "postop": 2}
    for d in b["decisions"]:
        rub(f"r-{d['id']}", "diagnosis" if d["id"] == "diagnosis" else ("safety" if d.get("safety") else "management"),
            L(f"首次即答对：{T(d['prompt'])['zh-CN']}", f"Correct at the first attempt: {T(d['prompt'])['en']}"), d.get("weight", weights.get(d["id"], 2)), {"decidedFirstTry": d["id"]})
    rub("r-consent", "communication", L("在麻醉前核查前完成知情同意", "Takes informed consent before the Sign In"), 1, {"inOrder": ["consent", "sign-in"]})
    if marking:
        rub("r-marking", "safety", L("在麻醉前核查前由术者标记手术部位（防止错部位手术）", "Marks the operative site before the Sign In (wrong-site prevention)"), 2, {"inOrder": ["site-marking", "sign-in"]})
    rub("r-vte", "management", L("术前评估静脉血栓与出血风险并制定预防方案", "Assesses VTE and bleeding risk and sets prophylaxis before the operation"), 1, {"inOrder": ["vte-assessment", "sign-in"]})
    if unknown_data:
        rub("r-unknowns", "safety", L("未核实的过敏/禁食信息按未知处理并在麻醉前核查前记录预防措施", "Manages unverified allergy or fasting data as unknown, with precautions recorded before the Sign In"), 2,
            {"inOrder": ["unknowns-precautions", "sign-in"]})
    rub("r-sign-in", "safety", L("麻醉开始前完成有效的麻醉前核查", "A valid Sign In before the anaesthetic"), 3, {"inOrder": ["sign-in", "anaesthesia"]}, critical=True)
    if has_abx:
        rub("r-antibiotic", "safety", L("切皮前给予预防性抗菌药（先问过敏）", "Prophylactic antibiotic before the incision, allergies asked first"), 2,
            {"all": [{"intervened": "antibiotic", "valid": True}, {"inOrder": ["antibiotic", step_ids[0]]}]})
    rub("r-time-out", "safety", L("切皮前完成有效的暂停核查", "A valid Time Out before the incision"), 2, {"inOrder": ["time-out", step_ids[0]]})
    for s in steps:
        rub(f"r-step-{s['id']}", s.get("domain", "management"), join(L("按SOP完成：", "Completes, by the SOP: "), T(s["name"])), s.get("weight", 1), valid(s["id"]),
            **({"critical": True} if s.get("critical") else {}))
    deviations = [invalid(s) for s in step_ids + ["closing-count"] + (["specimen"] if specimen else [])]
    rub("r-sop-order", "safety", L("手术步骤无一越序（没有被记录为无效的步骤）", "No operative step attempted out of SOP order (none recorded as invalid)"), 3,
        {"not": any_of(deviations)}, scoredWhen=any_of([valid("time-out"), *deviations]), critical=True)
    rub("r-count", "safety", L("关闭前完成清点", "Counts before closure"), 2, {"inOrder": ["closing-count", closure]})
    if specimen:
        rub("r-specimen", "safety", L("标本在离室前核对、标识并送检", "Labels and sends the specimen before the Sign Out"), 1, {"inOrder": ["specimen", "sign-out"]})
    rub("r-sign-out", "safety", L("离室前完成有效的离室前核查", "A valid Sign Out before leaving theatre"), 1, valid("sign-out"))
    rub("r-handover", "communication", L("在恢复室按ISBAR交接", "Hands over in recovery (ISBAR)"), 1, {"intervened": "pacu-handover"})
    rub("r-review", "investigations", L("回看原报告的手术与随访记录", "Reviews the reported operation and follow-up"), 1, all_of([f"read:{x}" for x in review_reads]))
    for h in hazards:
        rub(f"r-no-{h['id']}", "safety", join(L("避免：", "Avoids: "), T(h["name"])), h.get("weight", 3), {"not": {"intervened": h["id"]}},
            scoredWhen=any_of([valid("time-out") if h.get("scope", "operation") == "operation" else {"objective": "plan"}, {"intervened": h["id"]}]),
            **({"critical": True} if hazard_critical(h) else {}))
    for x in b.get("rubric", []):
        item = dict(id=x["id"], domain=x["domain"], text=T(x["text"]), weight=x.get("weight", 1))
        if "met" in x:
            item["met"] = all_of(x["met"]) if isinstance(x["met"], list) else x["met"]
        if x.get("scoredWhen"):
            item["scoredWhen"] = all_of(x["scoredWhen"]) if isinstance(x["scoredWhen"], list) else x["scoredWhen"]
        if x.get("judgeGuidance"):
            item["judgeGuidance"] = T(x["judgeGuidance"])
        if x.get("critical"):
            item["critical"] = True
        R.append(item)
    rub("r-communication", "communication", L("与患者和团队的沟通：知情同意通俗易懂，核查时闭环沟通", "Communication with the patient and team: plain-language consent, closed-loop checks"), 2,
        judgeGuidance=L("知情同意用患者能懂的话说明获益、风险与替代方案并确认理解；核查时逐项口头确认、听到回应（闭环）；不确定的信息如实说明为未记录。",
                        "Consent in words the patient understands — benefits, risks, alternatives — with understanding checked; each checklist item stated aloud and acknowledged (closed loop); uncertain data stated as unrecorded."))

    # ---------------------------------------------------------------- safety gates
    G = [dict(id="g-anaesthesia-before-sign-in", label=L("麻醉前核查完成之前开始麻醉", "Anaesthesia started before the Sign In"), when=invalid("anaesthesia"), verdict="safety-critical", capPercent=60)]
    for h in hazards:
        if hazard_critical(h):
            G.append(dict(id=f"g-{h['id']}", label=T(h["name"]), when={"intervened": h["id"]}, verdict="safety-critical", capPercent=h.get("cap", 40)))
        elif h.get("verdict") == "complication":  # recorded and unrewarded, without capping the total
            G.append(dict(id=f"g-{h['id']}", label=T(h["name"]), when={"intervened": h["id"]}, verdict="complication"))

    # ---------------------------------------------------------------- physiology (the monitor in theatre; simulated where unrecorded)
    rec = b["vitals"].get("recorded", {})
    base = {"hr": 78, "sbp": 128, "dbp": 76, "rr": 16, "spo2": 97, "temp": 36.6}
    base.update(b["vitals"].get("simulated", {}))  # age-appropriate simulated values (a child's), labelled simulated
    base.update(rec)
    events = []
    if amode["nonVerbal"]:
        events.append(dict(id="ev-ventilated", when={"intervened": "anaesthesia"}, setVitals=ventilated_vitals(b, base), severity="info", speaker="narrator",
                           message=L("麻醉医生：气道已建立，机械通气，呼末二氧化碳36 mmHg（模拟值）", "Anaesthetist: airway secured and ventilated, end-tidal CO₂ 36 mmHg (simulated value)")))
    for e in b.get("events", []):
        ev = dict(id=e["id"], when=all_of(e["when"]), severity=e.get("severity", "info"), speaker=e.get("speaker", "narrator"), message=T(e["message"]))
        if e.get("setVitals"):
            ev["setVitals"] = e["setVitals"]
        events.append(ev)
    phys = {"baseline": base, **({"alarms": b["vitals"]["alarms"]} if b["vitals"].get("alarms") else {}), "noise": 1, "monitor": {"attachedWhen": {"intervened": "attach-monitor"}, **({"spotChecks": [k for k in ("hr", "sbp", "dbp", "rr", "spo2", "temp") if k in rec]} if rec else {})},
            "events": events}
    if not rec:
        phys["monitor"]["spotChecks"] = []

    # ---------------------------------------------------------------- npcs
    pt = T(b["patient"]["name"])
    npc = b.get("npc", {})
    N = [
        dict(role="nurse", knowledge=join(L("围术期护士：协助核对记录、知情同意、标记、清点与标本；未记录的过敏、禁食和用药如实说明为未记录，不能补写。",
                                            "Perioperative nurse: helps check records, consent, marking, counts and specimens; unrecorded allergy, fasting or medicines are stated as unrecorded, never filled in. "),
                                          T(npc["nurse"]) if npc.get("nurse") else None),
             corrections=[c for c in sop.CORE_CORRECTIONS if c["id"] in ("count-not-needed", "unknown-as-negative")]),
        dict(role="attending", knowledge=join(L("主刀/带教医生：用苏格拉底式提问引导学员；区分原报告事实与教学设计；按SOP推进，任何一步的前置条件未满足就暂停。",
                                                "Attending surgeon and teacher: Socratic questions; keeps source facts apart from teaching design; moves by the SOP and stops whenever a step's entry criteria are not met. "),
                                              T(npc["attending"]) if npc.get("attending") else None, T(mod["teaching"])),
             corrections=[*sop.CORE_CORRECTIONS, *mod["corrections"]]),
        dict(role="consultant", name=L("麻醉医生", "Anaesthetist"),
             knowledge=join(L("麻醉医生：负责监护、麻醉前核查、麻醉与恢复室交接；按ASA标准监测；禁食与过敏未记录时如实说明并按未知处理（必要时按饱胃处理）。不同意继续某一步时用 place_hold 记录理由，重新评估后用 release_hold；资料缺失本身不构成一律禁止。",
                              "Anaesthetist: responsible for monitoring, the Sign In, the anaesthetic and the recovery handover; monitors to the ASA standard; unrecorded fasting or allergy is stated and managed as unknown (as a full stomach where that applies). When they disagree with a step they place a hold with place_hold and the reason, and release it after reassessment with release_hold; missing data alone is no universal prohibition. "),
                            T(npc["anaesthetist"]) if npc.get("anaesthetist") else None),
             corrections=[c for c in sop.CORE_CORRECTIONS if c["id"] in ("antibiotic-after-incision", "unknown-as-negative")] + [c for c in mod["corrections"]]),
    ]
    imaging = [r["id"] for r in b["investigations"] if r.get("category") == "imaging"]
    if imaging:
        N.append(dict(role="radiologist", knowledge=T(npc.get("radiologist") or L("只解释学员已经阅读的影像报告；没有原始影像数据，不能声称完成患者级三维重建。", "Interprets only imaging reports the learner has read; without the original images no patient-specific reconstruction is claimed.")),
                      interprets=imaging))
    if rv.get("pathology"):
        N.append(dict(role="pathologist", knowledge=T(npc.get("pathologist") or L("只解释学员已经读到的病理报告。", "Interprets only pathology reports the learner has read.")), interprets=["pathology-record"]))

    # ---------------------------------------------------------------- debrief
    db = b["debrief"]
    refs = [citation(b, with_doi=True)] + list(db.get("references", [])) + core_guidance(b)[1] + [r for r in fitting(b, mod["references"]) if r not in db.get("references", [])]
    DB = dict(
        title=L(f"复盘：{T(op['short'])['zh-CN']}", f"Debrief: {T(op['short'])['en']}"),
        conclusion=T(db["conclusion"]),
        keyReasoning=[T(x) for x in db["keyReasoning"]],
        boundaries=join(T(db["boundaries"]) if db.get("boundaries") else None,
                        L("SOP步骤、核查、决策与评分是依据所引指南的教学设计；原报告记载的事实未改动；术中监护数值为模拟值。", " SOP steps, checks, decisions and scoring are teaching design based on the cited guidance; no fact of the source is changed; intra-operative monitor values are simulated.")),
        unknowns=[T(x) for x in db.get("unknowns", [])],
        teachingPoints=[T(x) for x in db["teachingPoints"]] + [T(mod["teaching"]), L(
            "WHO手术安全核查（2009）三个时点各有前提：麻醉前核查（身份、部位、同意、监护、过敏、气道、失血）、切皮前暂停核查（团队、关键步骤、预防性抗菌药、影像）、离室前核查（术式、清点、标本、恢复期问题）；未记录的信息如实说明，不能当作阴性。",
            "The WHO Surgical Safety Checklist (2009) has three points, each with its prerequisites: the Sign In (identity, site, consent, monitoring, allergy, airway, blood loss), the Time Out (team, critical steps, prophylaxis, imaging) and the Sign Out (procedure, counts, specimens, recovery concerns); unrecorded data are stated as such, never as negative.")],
        references=refs,
        notice=L("形成性教学评估，不是经过验证的临床能力评分。", "Formative teaching feedback, not a validated clinical competency score."),
    )

    # ---------------------------------------------------------------- the reference path
    S = [{"type": "start"}]
    for h in b["history"]:
        if h.get("required"):
            S.append({"type": "ask", "itemId": h["id"]})
    # every required standard item the brief does not ask itself: pmh, medications, allergies, and any it marks required
    std_given = b.get("std") or {}
    asked_items = {h["id"] for h in hist}
    for sid in STD_HISTORY:
        if sid in [h["id"] for h in b["history"]] or sid not in asked_items:
            continue
        if sid in ("pmh", "medications", "allergies") or (std_given.get(sid) or {}).get("required"):
            S.append({"type": "ask", "itemId": sid})
    for e in exam:
        if e.get("required"):
            S.append({"type": "examine", "findingId": e["id"]})
    for r in b["investigations"]:
        if r.get("value") == "essential" or r.get("solution"):
            S.append({"type": "order", "investigationId": r["id"]})
            S.append({"type": "read", "investigationId": r["id"]})
    done = set()

    def answer(d):
        S.append({"type": "answer", "decisionId": d["id"], "optionIds": [o["id"] for o in d["options"] if o["correct"]]})
        done.add(d["id"])

    def pre_steps(d):
        for r in d.get("requires") or []:
            if r.startswith("asked:") and {"type": "ask", "itemId": r[6:]} not in S:
                S.append({"type": "ask", "itemId": r[6:]})
            elif r.startswith("examined:") and {"type": "examine", "findingId": r[9:]} not in S:
                S.append({"type": "examine", "findingId": r[9:]})
            elif r.startswith("read:") and {"type": "read", "investigationId": r[5:]} not in S:
                S.append({"type": "order", "investigationId": r[5:]})
                S.append({"type": "read", "investigationId": r[5:]})

    for d in b["decisions"]:
        if d["phase"] == "assessment":
            pre_steps(d)
            answer(d)
    if {"type": "ask", "itemId": "fasting"} not in S:
        S.append({"type": "ask", "itemId": "fasting"})
    for d in b["decisions"]:
        if d["phase"] == "preop":
            pre_steps(d)
            answer(d)
    S += [{"type": "intervene", "interventionId": "consent"}]
    if marking:
        S.append({"type": "intervene", "interventionId": "site-marking"})
    S.append({"type": "intervene", "interventionId": "vte-assessment"})
    for x in b.get("solutionPreop", []):
        S.append(x)
    S.append({"type": "intervene", "interventionId": "attach-monitor"})
    if unknown_data:
        S.append({"type": "intervene", "interventionId": "unknowns-precautions"})
    S += [{"type": "intervene", "interventionId": i} for i in ("sign-in", "iv-access", "anaesthesia", "positioning")]
    if prep is not False:
        S.append({"type": "intervene", "interventionId": "skin-prep"})
    if has_abx:
        S.append({"type": "intervene", "interventionId": "antibiotic"})
    S.append({"type": "intervene", "interventionId": "time-out"})
    for s in steps:
        if s["id"] == closure:
            S.append({"type": "intervene", "interventionId": "closing-count"})
        for d in b["decisions"]:
            if d["phase"] == "operation" and d.get("after") == s["id"] and d["id"] not in done:
                pre_steps(d)
                answer(d)
        S.append({"type": "intervene", "interventionId": s["id"]})
        if specimen and specimen["after"] == s["id"]:
            S.append({"type": "intervene", "interventionId": "specimen"})
    for d in b["decisions"]:
        if d["phase"] == "operation" and d["id"] not in done:
            pre_steps(d)
            answer(d)
    S.append({"type": "intervene", "interventionId": "sign-out"})
    S.append({"type": "intervene", "interventionId": "pacu-handover"})
    for d in b["decisions"]:
        if d["phase"] == "recovery":
            pre_steps(d)
            answer(d)
    S.append({"type": "intervene", "interventionId": "open-historical-review"})
    for rid in review_reads:
        S += [{"type": "order", "investigationId": rid}, {"type": "read", "investigationId": rid}]
    for d in b["decisions"]:
        if d["phase"] == "review":
            pre_steps(d)
            answer(d)
    S.append({"type": "finish"})

    # ---------------------------------------------------------------- the patient
    p = b["patient"]
    persona = dict(
        personality=T(p.get("personality") or L("配合，回答简短。", "Cooperative, answers briefly.")),
        speechStyle=T(p.get("speechStyle") or L("简短口语；只说病历里有的事，记不清的就说记不清。", "Brief everyday speech; says only what is on record and says so when unsure.")),
        healthLiteracy=p.get("healthLiteracy", "medium"), affect=p.get("affect", "calm"),
        openingLine=T(p["openingLine"]), fallbackUnknown=T(p.get("fallbackUnknown") or L("这个我说不上来，医生。", "I couldn't tell you that, doctor.")),
        concerns=[T(c) for c in p.get("concerns", [])],
    )
    if p.get("actingNotes"):
        persona["actingNotes"] = T(p["actingNotes"])
    if p.get("companion"):
        cmp = p["companion"]
        persona["companion"] = dict(role=cmp["role"], name=T(cmp["name"]), persona=T(cmp["persona"]), answersHistory=bool(cmp.get("answersHistory", False)),
                                    **({"appearance": cmp["appearance"]} if cmp.get("appearance") else {}))
    patient = dict(displayName=pt, age=p["age"], ageUnit=p.get("ageUnit", "years"), sex=p["sex"])
    if p.get("weightKg"):
        patient["weightKg"] = p["weightKg"]
    if p.get("heightCm"):
        patient["heightCm"] = p["heightCm"]
    patient.update(chiefComplaint=T(p["chiefComplaint"]), triageNote=T(p["triageNote"]), tags=[], persona=persona,
                   appearance=dict(dict(gown=True, hairStyle="short"), **p.get("appearance", {})), posture=p.get("posture", "lying"))
    if p.get("nonVerbal"):  # an infant, a patient who cannot speak: the companion answers (CASE_AUTHORING §2)
        patient["nonVerbalWhen"] = {"always": True}
        patient["nonVerbalReason"] = T(p["nonVerbalReason"])
    elif amode["nonVerbal"]:
        patient["nonVerbalWhen"] = {"all": [{"intervened": "anaesthesia"}, {"not": {"any": [{"phase": "recovery"}, {"phase": "review"}]}}]}
        patient["nonVerbalReason"] = L("全身麻醉中", "under general anaesthesia")

    # ---------------------------------------------------------------- the case
    src = b["source"]
    guidelines = list(dict.fromkeys([*core_guidance(b)[0], *fitting(b, mod["guidelines"]), *db.get("guidelines", [])]))
    doi = verified_doi(b)
    case = {
        "schema": "clinicalcraft/case@1",
        "id": cid,
        "version": b.get("version", "1.0.0"),
        "title": T(b["meta"]["title"]),
        "summary": T(b["meta"]["summary"]),
        "specialty": b["meta"]["specialty"],
        "difficulty": b["meta"].get("difficulty", 3),
        "setting": b["meta"].get("setting", "ward"),
        "facility": "impf-surgery-hospital",
        "locales": ["zh-CN", "en"],
        "estimatedMinutes": b["meta"].get("minutes", 40),
        "tags": sorted(set([*b["meta"].get("tags", []), "surgerycraft-sop", "who-checklist", "historical-review"])),  # no module tag: it names the operation class (a spoiler); the module is extensions.sop.module
        "learningOutcomes": [T(x) for x in b["learningOutcomes"]],
        "provenance": {
            "kind": "adapted",
            "citation": citation(b, with_doi=False),
            **({"doi": doi} if doi else {}),
            "authors": src["authors"],
            "license": "Educational adaptation; source publication and images retain their original rights.",
            "notes": join(L(f"依据SurgeryCraft数据集第{num:03d}例PDF改编为按IMPF围术期SOP（WHO手术安全核查、部位核对流程与{mod['name']['zh-CN']}专科模块）进行的手术室病例。",
                            f"Adapted from SurgeryCraft dataset item {num:03d} into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the {mid_sentence(mod['name'])['en']} module). "),
                          T(b["notes"]["adaptation"]) if b.get("notes", {}).get("adaptation") else None,
                          L("化名、医院场景、SOP步骤、决策、评分与术中监护数值为教学设定；原报告的事实未改动。", " Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.")),
            "review": {
                "status": "editorial",
                "reviewedAt": b.get("reviewedAt", "2026-12-10"),
                "reviewers": ["SurgeryCraft editorial review (AI-assisted)"],
                "guidelines": guidelines,
                "notes": L("人工智能辅助编写，并对照原报告与所引指南进行了编辑核对；尚未经执业医师审核，用于教学前请由该专科的临床医生审核。",
                           "AI-assisted authoring, checked editorially against the source report and the cited guidance; not yet reviewed by a licensed clinician — have a clinician of the specialty review it before teaching use."),
            },
        },
        "disclaimer": L("教学病例，依据已发表病例改编，不构成医疗建议。SOP步骤为教学设计；术中监护数值为模拟值；未经临床专家审核。",
                        "Teaching case adapted from a published report — not medical advice. The SOP steps are teaching design; intra-operative monitor values are simulated; not reviewed by clinicians."),
        "patient": patient,
        "phases": P,
        "initialPhase": "assessment",
        "clock": {"mode": "simulated", "startTime": "08:00", "realtimeScale": 0, "worldTime": "actual", "actionCosts": {"ask": 1, "examine": 1, "order": 1, "read": 1, "intervene": 2, "answer": 0}},
        "history": hist,
        "exam": exam,
        "examNotRecorded": UNKNOWN_EXAM,
        "investigations": inv,
        "interventions": [clean_iv(x) for x in I],
        "physiology": phys,
        "objectives": O,
        "decisions": D,
        "rubric": R,
        "npcs": N,
        "debrief": DB,
        "safetyGates": G,
        "unknowns": [T(x) for x in b.get("unknowns", [])] + [L("原报告没有记录的病史、查体与检验，不能据此认定正常或不存在。", "Whatever the source does not record — history, examination, tests — is not thereby normal or absent.")],
        "extensions": {
            "collection": COLLECTION,
            "datasetNumber": num,
            "sourceArticleId": art,
            "historicalReview": True,
            "sop": {"module": b["module"], "steps": step_ids, "closure": closure, "theatre": T(b["operation"]["theatre"]) if b["operation"].get("theatre") else mod["theatre"], "anaesthesia": mode,
                    "marking": marking, "antibioticProphylaxis": has_abx, "specimen": bool(specimen)},
            "embodied": {},
            "testUtterances": std_utts + [{"text": u["text"], "locale": u["locale"], "expect": u["expect"], **({"alsoOk": u["alsoOk"]} if u.get("alsoOk") else {})} for u in b["utterances"]],
        },
        "solution": S,
    }
    case["extensions"].pop("embodied")
    return case


def step_harm_list(after, steps):
    names = {s["id"]: T(s["name"]) for s in steps}
    names["closing-count"] = L("关闭前清点", "the closing count")
    if not after:
        return L("先完成切皮前暂停核查。", "Do the Time Out first.")
    zh = "、".join(names[a]["zh-CN"] if a in names else a for a in after)
    en = "; ".join(names[a]["en"] if a in names else a for a in after)
    return L(f"需先完成：{zh}。", f"First: {en}.")


def clean_iv(x):
    if not ENGINE_HAS_CRITICAL:
        x.pop("critical", None)
    if not ENGINE_HAS_DOSE_SPEC:
        x.pop("doseSpec", None)
    order = ["id", "name", "kind", "aliases", "excludeKeywords", "dose", "doseSpec", "requires", "scope", "posture", "destination", "device", "risk", "effects", "setFlags",
             "maxDoses", "checklist", "reports", "mitigates", "indicatedWhen", "contraindicatedWhen", "critical", "harm", "response"]
    out = {k: x[k] for k in order if k in x and x[k] is not None}
    extra = set(x) - set(order)
    if extra:
        raise ValueError(f"unknown intervention keys {extra} in {x.get('id')}")
    return out


def lab_value(v):
    out = {"analyte": T(v["analyte"]), "value": v["value"] if isinstance(v["value"], (int, float)) else T(v["value"]), "unit": v.get("unit", "")}
    for k in ("refLow", "refHigh", "flag"):
        if k in v:
            out[k] = v[k]
    if v.get("refText"):
        out["refText"] = T(v["refText"])
    return out


def citation(b, with_doi):
    s = b["source"]
    authors = ", ".join(s["authors"][:6]) + (", 等" if len(s["authors"]) > 6 else "")
    # an entry of an online case repository can have a volume but no issue or pages: print only what the source gives
    vol = f"{s['year']}" + (f";{s['volume']}" if s.get("volume") else "") + (f"({s['issue']})" if s.get("issue") else "") \
        + (f":{s['pages']}" if s.get("pages") else "")
    text = f"{authors}. {s['titleZh']}. {s['journal']}. {vol}."
    doi = verified_doi(b) if with_doi else None
    return text + (f" doi:{doi}" if doi else "")


_DOIS = None


def says_unrecorded(text):
    """True when a brief's own antibiotic text already says the report does not record the prophylaxis, so the
    generic note is not added a second time ("原报告未记录预防用药，教学设定", "原报告未记录；教学设定")."""
    if not text:
        return False
    zh = T(text)["zh-CN"]
    drug = r"(预防|抗菌|抗生素|用药|药物)"
    return bool(re.search(drug + r"[^。；]{0,20}未记录|未记录[^。；]{0,20}" + drug, zh)
                or re.search(r"原报告未记录[，,；;、]\s*(属)?教学设定", zh))


def verified_doi(b):
    """The DOI the source PDF prints, only once tools/case-gen/sop/verify_dois.py found it registered (dois.json)."""
    global _DOIS
    if _DOIS is None:
        _DOIS = json.loads(DOIS.read_text(encoding="utf-8")) if DOIS.exists() else {}
    doi = (b["source"].get("doi") or "").strip()
    rec = _DOIS.get(f"{b['num']:03d}")
    return doi if doi and rec and rec.get("doi") == doi and rec.get("registered") else None


# ------------------------------------------------------------------------------------------------ the README


def readme(b, case):
    import readme_sop
    return readme_sop.render(b, case, sop)


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2) + "\n"


INDEX = ROOT / "docs" / "SOP_CASES.md"
ANAESTHESIA_WORDS = {"general": "general", "neuraxial": "neuraxial", "regional": "regional block", "sedation": "sedation (MAC)", "local": "local"}


def cell(text):
    """A Markdown table cell: no pipe, no line break."""
    return str(text).replace("|", "/").replace("\n", " ").strip()


def index(cases):
    """docs/SOP_CASES.md: the modules and every SOP case, by dataset number (generated; docs/SOP.md)."""
    out = ["# SOP cases: the list",
           "",
           "Generated by `tools/case-gen/sop/build_sop_cases.py` from the briefs in `tools/case-gen/sop/briefs/`.",
           "Do not edit by hand. The protocol is described in [SOP.md](SOP.md).",
           "",
           f"{len(cases)} cases from dataset items 001–150. Item 126 is [Case 126](CASE_126.md), the operable laparoscopic",
           "cholecystectomy, and is not an SOP case.",
           "",
           "## Cases",
           "",
           "| item | case id | title | module | anaesthesia | marking | prophylaxis | specimen |",
           "|---|---|---|---|---|---|---|---|"]
    for case in sorted(cases, key=lambda c: c["extensions"]["datasetNumber"]):
        x = case["extensions"]
        s = x["sop"]
        out.append("| %03d | [`%s`](../content/cases/%s/README.md) | %s<br>%s | `%s` | %s | %s | %s | %s |" % (
            x["datasetNumber"], case["id"], case["id"], cell(case["title"]["zh-CN"]), cell(case["title"]["en"]), s["module"],
            ANAESTHESIA_WORDS.get(s["anaesthesia"], s["anaesthesia"]), "yes" if s["marking"] else "no",
            "yes" if s["antibioticProphylaxis"] else "not indicated", "yes" if s["specimen"] else "none"))
    used = {}
    for case in cases:
        used.setdefault(case["extensions"]["sop"]["module"], []).append(case["extensions"]["datasetNumber"])
    out += ["", "## Modules", "",
            "Each module adds its own items to the Sign In, Time Out and Sign Out and its own count, and names the guidance below",
            "(`tools/case-gen/sop/sop_library.py`).", "",
            "| module | name | guidance | cases |", "|---|---|---|---|"]
    for mid, m in sop.MODULES.items():
        out.append("| `%s` | %s<br>%s | %s | %s |" % (mid, cell(m["name"]["en"]), cell(m["name"]["zh-CN"]), cell("; ".join(m.get("guidelines", []))) or "the core protocol",
                                              ", ".join("%03d" % n for n in sorted(used.get(mid, []))) or "none"))
    return "\n".join(out) + "\n"


def main(argv):
    check = "--check" in argv
    only = [a for a in argv if not a.startswith("--")]
    briefs = sorted(BRIEFS.glob("*.json"))
    if only:
        briefs = [p for p in briefs if p.stem in only]
    stale = []
    cases = []
    for p in briefs:
        b = json.loads(p.read_text(encoding="utf-8"))
        case = build(b)
        cases.append(case)
        out = CASES / case["id"]
        files = {out / "case.json": dump(case), out / "README.md": readme(b, case)}
        for f, text in files.items():
            if check:
                if not f.exists() or f.read_text(encoding="utf-8") != text:
                    stale.append(str(f.relative_to(ROOT)))
            else:
                f.parent.mkdir(parents=True, exist_ok=True)
                f.write_text(text, encoding="utf-8")
        if not check:
            print(f"{p.stem} -> {case['id']}: {len(case['interventions'])} interventions, {len(case['decisions'])} decisions, {len(case['rubric'])} rubric items, {len(case['solution'])} steps")
    if not only:
        # the list of the whole collection: written only from every brief
        text = index(cases)
        if check:
            if not INDEX.exists() or INDEX.read_text(encoding="utf-8") != text:
                stale.append(str(INDEX.relative_to(ROOT)))
        else:
            INDEX.write_text(text, encoding="utf-8")
    if check:
        if stale:
            sys.exit("out of date (python3 tools/case-gen/sop/build_sop_cases.py): " + ", ".join(stale))
        print(f"{len(briefs)} SOP cases up to date")


if __name__ == "__main__":
    main(sys.argv[1:])
