"""The review page's per-path summaries (rows[i].paths), derived from a package's first-round run logs and cases."""
import json, os

TARGET = ("itemId", "findingId", "investigationId", "decisionId", "interventionId")


def zh(x):
    return x.get("zh-CN") if isinstance(x, dict) else x


def answer_info(case, decision_id, option_ids, correct):
    d = next(d for d in case["decisions"] if d["id"] == decision_id)
    opts = [o for o in d["options"] if o["id"] in option_ids]
    return [zh(d["prompt"]), "；".join(zh(o["text"]) for o in opts), correct, "；".join(zh(o.get("feedback", "")) for o in opts)]


def path_summary(run, case):
    steps = []
    for s in run["steps"]:
        a = s["request"].get("action") or {}
        target = next((a[k] for k in TARGET if k in a), None)
        evs = [e["msg"]["event"] for e in s["events"] if e["msg"].get("type") == "clinical_event"]
        rejected = next((e for e in evs if e["type"] == "action.rejected"), None)
        guard = s.get("session_guard")
        code = rejected["code"] if rejected else ("precondition" if guard else None)   # a session warning: a gate not yet met
        info = None
        if a.get("type") == "answer":
            ans = next((e for e in evs if e["type"] == "decision.answered"), None)
            if ans:
                info = answer_info(case, a["decisionId"], a["optionIds"], ans["correct"])
        steps.append([a.get("type"), target, info, s["after"]["clock"], s["after"]["score"], s["after"]["phase"], code,
                      ",".join(e["type"] for e in evs), s["after"]["safety"]])
    return steps


def family_paths(root, no, case_id, results):
    """[{mode, path, score, finished, steps}] in the order of results.json for this family."""
    out = []
    cases = {"A": json.load(open(os.path.join(root, "content", "cases", case_id, "case.json"), encoding="utf-8")),
             "B": json.load(open(os.path.join(root, "content", "cases", case_id + "-hold", "case.json"), encoding="utf-8"))}
    for r in results:
        if r["no"] != no:
            continue
        run = json.load(open(os.path.join(root, "runs", no, f'{r["mode"]}-{r["path"]}.json'), encoding="utf-8"))
        out.append({"mode": r["mode"], "path": r["path"], "score": r["score"], "finished": r["finished"],
                    "steps": path_summary(run, cases[r["mode"]])})
    return out
