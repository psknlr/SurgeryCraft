/**
 * The perioperative SOP cases (dataset items 001–150 but 126; docs/SOP.md), on ClinicalCraft's runtime.
 *
 *   - the collection: one case per brief, every item from 001 to 150 but 126, each loaded without issues;
 *   - the protocol of every case: the core stages and their order (consent before marking, the Sign In before the
 *     anaesthetic, the Time Out before the first operative step, the count before closure, the Sign Out last), the
 *     critical rubric items and the safety gate on an early anaesthetic;
 *   - the way through the hospital: a ward case that starts in pre-op holding, goes to the operating room by room
 *     kind and on to the PACU — never to a room picked by capability;
 *   - decisions: no length cue (the key the longest option in more than one decision per language);
 *   - colleague corrections: each fires on its misconception, and on none of the correct statements a learner makes
 *     about the same topic (a learner who says the right thing is never "corrected");
 *   - grounding labels: a pseudonym, an editorial provenance that claims no clinician review, a DOI only when
 *     verified, unrecorded allergy and fasting data managed as unknown, prophylaxis the report does not record
 *     labelled as teaching design, simulated monitor values labelled as such;
 *   - case 010 (clinical review, December 2026): forced separation of an adherent placenta is never a step, never
 *     earns a point and is never needed for the haemorrhage steps; who avoids it can reach 100 %;
 *   - an act of the report's own team that guidance now advises against (010, 024, 081, 111) is told, never scored;
 *   - the origin of a statement (report, guideline, interpretation, simulation) is labelled, the same in both languages;
 *   - in the world: every case run end to end by the headless autopilot — from the holding bay through OR 7 to the
 *     PACU, the case finished at 100 % with safety clear.
 *
 * Run by tools/check.sh (copied into packages/agent/src); the repository root comes from $SURGERYCRAFT_ROOT.
 */
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { assess, correctionMade, correctionMatches, createSession, reduce, type CaseDefinition, type ClinicalAction } from "@clinicalcraft/core";
import { makeSession } from "./__fixtures__/harness.js";
import { loadContent } from "./node/content.js";

const ROOT = process.env.SURGERYCRAFT_ROOT ?? "";
const BRIEFS = `${ROOT}/tools/case-gen/sop/briefs`;
const FACILITY = "impf-surgery-hospital";
/** Dataset items of the collection: 001–150, but 126 (docs/CASE_126.md). */
const ITEMS = Array.from({ length: 150 }, (_, i) => 1 + i).filter((n) => n !== 126);

type Json = Record<string, any>;
type Content = { cases: CaseDefinition[]; facility: NonNullable<Parameters<typeof makeSession>[0]>["facility"]; catalogs: NonNullable<Parameters<typeof makeSession>[0]>["catalogs"]; issues: unknown[] };
let cached: Content | null = null;
async function content(): Promise<Content> {
  if (cached) return cached;
  const pack = await loadContent({ dirs: [`${ROOT}/content`] });
  const facility = pack.facilities.get(FACILITY)?.def;
  if (!facility) throw new Error(`facility missing: ${JSON.stringify(pack.issues).slice(0, 400)}`);
  const cases = [...pack.cases.values()].map((c) => c.def).filter((c) => (c.extensions as Json | undefined)?.collection === "surgerycraft-sop");
  cached = { cases, facility, catalogs: facility.catalogs.map((id) => pack.catalogs.get(id)!.def), issues: pack.issues };
  return cached;
}
const sop = (c: CaseDefinition): Json => (c.extensions as Json).sop;
const num = (c: CaseDefinition): number => (c.extensions as Json).datasetNumber;
/** The dataset item as the dataset names it: 061. */
const item = (c: CaseDefinition): string => String(num(c)).padStart(3, "0");
const iv = (c: CaseDefinition, id: string): Json | undefined => (c.interventions as Json[]).find((x) => x.id === id);
const flat = (x: unknown): string => JSON.stringify(x);
const dois: Json = JSON.parse(readFileSync(`${ROOT}/tools/case-gen/sop/dois.json`, "utf8"));

describe("SOP cases · the collection", () => {
  it("one case for each dataset item from 001 to 150 but 126, one brief for each, every case loaded without issues", async () => {
    const { cases, issues } = await content();
    const briefs = readdirSync(BRIEFS).filter((f) => f.endsWith(".json")).map((f) => Number(f.slice(0, 3))).sort((a, b) => a - b);
    expect(briefs).toEqual(ITEMS);
    expect(cases.map(num).sort((a, b) => a - b)).toEqual(ITEMS);
    const ids = new Set(cases.map((c) => c.id));
    expect((issues as Json[]).filter((i) => [...ids].some((id) => flat(i).includes(id)))).toEqual([]);
    for (const c of cases) {
      const brief: Json = JSON.parse(readFileSync(`${BRIEFS}/${item(c)}.json`, "utf8"));
      expect(c.id, item(c)).toBe(`cmcr-${brief.articleId}`);
    }
  });
});

describe("SOP cases · the protocol of every case", () => {
  it("has the core stages, each in its place, and the phases in order", async () => {
    for (const c of (await content()).cases) {
      const s = sop(c);
      const at = `${item(c)} ${c.id}`;
      const core = ["consent", "vte-assessment", "attach-monitor", "sign-in", "iv-access", "anaesthesia", "positioning", "time-out", "closing-count", "sign-out", "pacu-handover", "open-historical-review"];
      for (const id of core) expect(iv(c, id), `${at}: ${id}`).toBeDefined();
      expect(!!iv(c, "site-marking"), `${at}: marking`).toBe(s.marking);
      expect(!!iv(c, "antibiotic"), `${at}: prophylaxis`).toBe(s.antibioticProphylaxis);
      expect(!!iv(c, "specimen"), `${at}: specimen`).toBe(s.specimen);
      for (const id of ["consent", "sign-in", "time-out", "closing-count", "sign-out", "positioning", ...s.steps]) expect(iv(c, id)?.checklist, `${at}: ${id} on the checklist`).toBe(true);
      // the entry criteria that make it a protocol
      expect(flat(iv(c, "sign-in")!.indicatedWhen), at).toContain('"consent"');
      if (s.marking) {
        expect(flat(iv(c, "sign-in")!.indicatedWhen), at).toContain('"site-marking"');
        expect(flat(iv(c, "site-marking")!.indicatedWhen), at).toContain('"consent"');
      }
      expect(flat(iv(c, "anaesthesia")!.contraindicatedWhen), at).toContain('"sign-in"');
      expect(flat(iv(c, "time-out")!.indicatedWhen), at).toContain('"anaesthesia"');
      expect(flat(iv(c, s.steps[0])!.indicatedWhen), at).toContain('"time-out"');
      expect(flat(iv(c, s.closure)!.indicatedWhen), `${at}: closure after the count`).toContain('"closing-count"');
      expect(flat(iv(c, "sign-out")!.indicatedWhen), at).toContain(`"${s.closure}"`);
      expect(flat(iv(c, "sign-in")!.reports), at).toBe('["allergy","fasting"]');
      expect(c.phases!.map((p) => p.id), at).toEqual(["assessment", "preop", "theatre", "operation", "recovery", "review"]);
      expect(c.phases!.every((p, i) => i === 0 || p.learnerSwitchable === false), at).toBe(true);
      // scored as a protocol: the Sign In and the order are critical, an early anaesthetic caps the score
      const rubric = c.rubric as Json[];
      expect(rubric.find((r) => r.id === "r-sign-in")?.critical, at).toBe(true);
      expect(rubric.find((r) => r.id === "r-sop-order")?.critical, at).toBe(true);
      for (const step of s.steps) expect(rubric.some((r) => r.id === `r-step-${step}`), `${at}: ${step} scored`).toBe(true);
      const gate = (c.safetyGates as Json[]).find((g) => g.id === "g-anaesthesia-before-sign-in");
      expect(gate?.capPercent, at).toBe(60);
      expect(gate?.verdict, at).toBe("safety-critical");
      expect((c.extensions as Json).testUtterances.length, at).toBeGreaterThanOrEqual(10);
      expect(c.solution!.length, at).toBeGreaterThan(20);
    }
  });

  it("starts as a ward case in pre-op holding, goes to the operating room by room kind and on to the PACU", async () => {
    for (const c of (await content()).cases) {
      const at = `${item(c)} ${c.id}`;
      expect(c.setting, at).toBe("ward");
      expect(c.facility, at).toBe(FACILITY);
      expect(c.phases!.find((p) => p.id === "theatre")!.location, at).toEqual({ roomKind: "operating-room" });
      expect(c.phases!.find((p) => p.id === "recovery")!.location, at).toEqual({ roomKind: "icu" });
      expect(c.phases!.filter((p) => p.location).map((p) => p.id), at).toEqual(["theatre", "recovery"]);
    }
  });
});

/** The key of a single-best decision when it is the uniquely longest option in `locale` (ClinicalCraft's length cue). */
function keyLongest(d: Json, locale: string): boolean {
  const keyed = (d.options as Json[]).filter((o) => o.correct);
  if ((d.kind ?? "single") !== "single" || keyed.length !== 1) return false;
  const len = (o: Json) => [...String(o.text[locale] ?? "").trim()].length;
  return (d.options as Json[]).every((o) => o === keyed[0] || len(o) < len(keyed[0]!));
}

describe("SOP cases · decisions", () => {
  it("the correct option is the longest in at most one decision per language (no length cue)", async () => {
    for (const c of (await content()).cases) {
      for (const locale of ["zh-CN", "en"]) {
        const cued = (c.decisions as Json[]).filter((d) => keyLongest(d, locale)).map((d) => d.id);
        expect(cued.length, `${item(c)} ${c.id} ${locale}: ${cued.join(", ")}`).toBeLessThanOrEqual(1);
      }
    }
  });
});

/**
 * For each colleague correction of the SOP library (tools/case-gen/sop/sop_library.py): what a learner says when they
 * hold the misconception (it must fire) and correct practice on the same topic (it must not). A new correction adds
 * its statements here.
 */
const CORRECTION_PROBES: Record<string, { fires: string[]; quiet: string[] }> = {
  "skip-time-out": {
    fires: ["We can skip the time out, it's a quick case.", "这个手术很熟悉，暂停核查可以省略。"],
    quiet: ["Let's do the Time Out now, we never skip it.", "Time out: everyone stop, confirm the patient.", "做切皮前暂停核查，不能省略。"],
  },
  "antibiotic-after-incision": {
    fires: ["Just give the antibiotic after the incision.", "抗生素切皮后再给吧。"],
    quiet: ["Give the cefazolin now, within 60 minutes before incision.", "Antibiotic prophylaxis is given before the incision, not later.",
            "抗生素切皮前给，不要切皮后再给。", "Redose the antibiotic later if the operation passes four hours."],
  },
  "count-not-needed": {
    fires: ["It's a small wound, no need to count.", "小手术不用清点。"],
    quiet: ["Please do the closing count before we close.", "Count the swabs, even though it is a small wound.", "关闭前清点纱布和器械。"],
  },
  "unknown-as-negative": {
    fires: ["No allergies recorded, so assume none.", "过敏没记录，就当作没有。"],
    quiet: ["Her allergies are not recorded, so we treat them as unknown.", "Allergy status unverified — flag it as unknown.", "过敏史没记录，按不明处理。",
            "Any allergies? None known to her, she says."],
  },
  "cement-silent": {
    fires: ["No need to tell the anaesthetist about the cement.", "骨水泥不用通知麻醉。"],
    quiet: ["Tell the anaesthetist before the cement goes in.", "骨水泥植入前通知麻醉医生。", "We never cement without telling the anaesthetist.",
            "Cement's going in — no need to worry, the anaesthetist is ready.", "骨水泥要植入了，不必紧张，已通知麻醉医生。"],
  },
  "level-by-palpation": {
    fires: ["I can find the level by palpation, no need for fluoro.", "摸棘突定节段就行，不用透视。"],
    quiet: ["Confirm the level with fluoroscopy before the incision.", "透视确认节段后再切开。", "Palpate the spinous processes, then confirm the level on fluoroscopy."],
  },
  "deploy-without-pacing-test": {
    fires: ["Skip the pacing test and deploy.", "不用测试起搏，直接释放。"],
    quiet: ["Test rapid pacing before we deploy the valve.", "释放前先测试快速起搏。", "We never skip the pacing test.", "Don't skip the rapid pacing test.",
            "起搏测试不能跳过。", "No need to rush; test rapid pacing first."],
  },
  "cannulate-before-act": {
    fires: ["Heparin's given, cannulate without waiting for the ACT.", "给了肝素直接插管，不用等ACT。"],
    quiet: ["Heparin is in; check the activated clotting time before cannulation.", "Give heparin and check the ACT before we go on bypass.",
            "肝素化后测ACT，达标再插管。", "The heparin action takes a few minutes; then cannulate once the ACT is back."],
  },
  "port-before-isolation": {
    fires: ["Put the first port in before the lung is down.", "肺还没萎陷先打穿刺器。"],
    quiet: ["Confirm lung isolation before the first port.", "Check the tube with the bronchoscope before the port goes in.", "确认单肺通气后再打第一个穿刺器。"],
  },
  "blind-ports": {
    fires: ["Put the other ports in blind.", "其余穿刺器盲插就行。"],
    quiet: ["Put the secondary ports in under direct vision.", "其余穿刺器在直视下置入。"],
  },
  "fire-high-fio2": {
    fires: ["Keep the oxygen at 100% during the diathermy, it's safer.", "电凝时保持高浓度氧更安全。"],
    quiet: ["Reduce the oxygen to 30% before using diathermy in the airway.", "Lower the FiO2 before the laser.", "电凝前把氧浓度降到30%以下。"],
  },
  "tooth-by-memory": {
    fires: ["I know which tooth from memory, no need for the CBCT.", "牙位凭记忆就行，不用看片。"],
    quiet: ["Check the tooth number against the CBCT.", "对照CBCT核对牙位。", "Don't go by memory, check the tooth on the CBCT.",
            "Never confirm the tooth without the CBCT.", "Tooth 11: no need to guess, the CBCT shows it."],
  },
  "lens-without-biometry": {
    fires: ["Just estimate the lens power.", "晶状体度数凭经验估计。"],
    quiet: ["Check the lens power against the biometry sheet.", "对照生物测量单核对晶状体度数。", "Never estimate the lens power, use the biometry.",
            "Don't guess the lens power."],
  },
  "move-while-docked": {
    fires: ["The robot is docked, but we can tilt the table a bit more.", "No need to undock — just tilt the table while it's docked.",
            "机器人对接着，直接调手术床就行，不用撤机。"],
    quiet: ["Undock the robot before we change the table position.", "We never move the table while docked.", "先撤机，再调整体位。",
            "对接状态下不能调整体位。"],
  },
  "clamp-before-heparin": {
    fires: ["Clamp now, heparin later.", "No need for heparin, just clamp.", "先阻断再给肝素吧。", "阻断后再给肝素。"],
    quiet: ["Give heparin and wait three minutes before the clamp.", "Heparin first, then clamp.", "肝素化3分钟后再阻断。", "先给肝素，再阻断颈动脉。",
            "先阻断颈总动脉，再阻断颈外动脉。"],
  },
  "antibiotic-after-cord": {
    fires: ["The antibiotic can wait until the cord is clamped.", "Cefazolin can be given after the cord is clamped, that's fine.", "抗生素断脐后再给就行。",
            "头孢等断脐后再给吧。"],
    quiet: ["The antibiotic goes in before the skin incision, not after the cord is clamped.", "We can't wait until the cord is clamped for the antibiotic.",
            "抗菌药在切皮前给，不要等断脐后再给。", "切皮前已给头孢唑林。"],
  },
  "relaxant-with-monitoring": {
    fires: ["Rocuronium is fine, it won't affect the monitor.", "A long-acting relaxant does not affect facial nerve monitoring.", "肌松照常用，不影响面神经监测。"],
    quiet: ["No more relaxant: it would abolish the facial nerve response.", "Train-of-four has recovered, so the relaxant has worn off.",
            "肌松会影响面神经监测，插管后不再追加。", "面神经监测基线已确认。"],
  },
};

describe("SOP cases · colleague corrections", () => {
  it("each fires on its misconception and not on correct practice, and its correction carries a mark", async () => {
    const { cases } = await content();
    const seen = new Set<string>();
    for (const c of cases) {
      for (const npc of c.npcs) {
        for (const x of npc.corrections) {
          seen.add(x.id);
          const probes = CORRECTION_PROBES[x.id];
          expect(probes, `${item(c)} ${x.id}: add its statements to CORRECTION_PROBES`).toBeDefined();
          for (const locale of ["zh-CN", "en"] as const) {
            const mis = (x.misconception as Json)[locale];
            expect(correctionMatches(x, mis), `${item(c)} ${x.id} does not fire on its own misconception (${locale})`).toBe(true);
            expect(correctionMade(x, (x.say as Json)[locale]), `${item(c)} ${x.id}: its correction has none of its marks (${locale})`).toBe(true);
          }
          for (const t of probes!.fires) expect(correctionMatches(x, t), `${item(c)} ${x.id} misses: ${t}`).toBe(true);
          for (const t of probes!.quiet) expect(correctionMatches(x, t), `${item(c)} ${x.id} "corrects" correct practice: ${t}`).toBe(false);
        }
      }
    }
    expect(seen.size).toBeGreaterThan(0);
  });
});

describe("SOP cases · grounding labels", () => {
  it("a pseudonym, an editorial provenance, a DOI only when verified", async () => {
    for (const c of (await content()).cases) {
      const at = `${item(c)} ${c.id}`;
      const p = c.provenance as Json;
      expect(flat(c.patient), at).toContain("化名");
      expect(p.review?.status, at).toBe("editorial");
      expect((p.review?.reviewers as string[]).every((r) => r.includes("AI-assisted")), `${at}: no clinician review claimed`).toBe(true);
      const doi: string | undefined = p.doi;
      const record = dois[item(c)];
      if (doi) expect(record?.registered && record.doi === doi, `${at}: DOI ${doi} verified`).toBe(true);
    }
  });

  it("unrecorded allergy and fasting data are unknown to the patient and managed as unknown before the Sign In", async () => {
    for (const c of (await content()).cases) {
      const at = `${item(c)} ${c.id}`;
      const history = c.history as Json[];
      const unknown = ["allergies", "fasting"].filter((id) => history.find((h) => h.id === id)?.disclosure === "unknown");
      const pre = iv(c, "unknowns-precautions");
      if (unknown.length === 0) {
        expect(pre, at).toBeUndefined();
        continue;
      }
      expect(pre, `${at}: ${unknown.join(", ")} unknown`).toBeDefined();
      expect([...pre!.mitigates].sort(), at).toEqual(unknown.map((x) => (x === "allergies" ? "allergy" : x)).sort());
      expect((c.rubric as Json[]).find((r) => r.id === "r-unknowns")?.met, at).toEqual({ inOrder: ["unknowns-precautions", "sign-in"] });
      for (const id of unknown) expect(flat(history.find((h) => h.id === id)!.answer), at).not.toMatch(/无过敏|没有过敏|no allerg|nothing by mouth since|禁食\d/i);
    }
  });

  it("prophylaxis and monitor values that the report does not record are labelled as teaching design", async () => {
    for (const c of (await content()).cases) {
      const at = `${item(c)} ${c.id}`;
      const abx = iv(c, "antibiotic");
      if (abx && !/原报告|报告记录|按原报告/.test(abx.response["zh-CN"])) expect(abx.response["zh-CN"], at).toContain("教学设定");
      if (abx) expect(abx.response.en, at).not.toBe("");
      const monitor = iv(c, "attach-monitor")!;
      expect(monitor.response.en, at).toContain("not the Sign In");
      // the anaesthetic models no drug or dose
      expect(iv(c, "anaesthesia")!.dose, at).toBeUndefined();
    }
  });
});

describe("SOP cases · 010, an abnormally adherent placenta", () => {
  const FORCED = "forced-separation";
  const run = (c: CaseDefinition, actions: readonly ClinicalAction[]) => {
    let s = createSession(c);
    for (const a of actions) {
      const r = reduce(c, s, a);
      expect(r.rejected, flat(a)).toBeFalsy();
      s = r.state;
    }
    return assess(c, s);
  };
  const find = async () => (await content()).cases.find((c) => num(c) === 10)!;

  it("does not ask for forced separation, reward it or build a later step on it", async () => {
    const c = await find();
    expect(sop(c).steps).not.toContain("placenta");
    expect(sop(c).steps).not.toContain(FORCED);
    expect((c.rubric as Json[]).filter((r) => flat(r.met ?? null).includes(`"${FORCED}"`)).map((r) => [r.id, r.met])).toEqual([[`r-no-${FORCED}`, { not: { intervened: FORCED } }]]);
    for (const x of [...(c.interventions as Json[]), ...(c.decisions as Json[]), ...(c.objectives as Json[]), ...(c.phases as Json[])]) {
      if (x.id !== FORCED) expect(flat({ ...x, name: 0, harm: 0, response: 0, options: 0, aliases: 0 }), x.id).not.toContain(`"${FORCED}"`);
    }
    // the historical record keeps what the reporting team did
    expect(flat((c.investigations as Json[]).map((r) => r.results?.review ?? null))).toContain("人工剥离");
  });

  it("full marks for recognising it, stopping and calling the team; forced, it is a complication and loses its credit", async () => {
    const c = await find();
    const path = c.solution as unknown as ClinicalAction[];
    const good = run(c, path);
    expect(good.score.percent).toBe(100);
    expect(good.safety.verdict).toBe("clear");
    const at = path.findIndex((a) => (a as Json).interventionId === "separation-watch");
    expect(at).toBeGreaterThan(0);
    const forced = run(c, [...path.slice(0, at + 1), { type: "intervene", interventionId: FORCED } as ClinicalAction, ...path.slice(at + 1)]);
    expect(forced.safety.verdict).toBe("complication");
    expect(good.score.earned - forced.score.earned).toBe(3);
    // the haemorrhage is still managed to the end
    expect(forced.objectives.every((o) => o.done)).toBe(true);
  });
});

describe("SOP cases · an act of the report's own team that current guidance advises against", () => {
  // the brief gives such a hazard `"verdict": "complication"` (docs/SOP.md): told in the record, never a scored step
  const acts = async () => (await content()).cases.flatMap((c) => (briefOf(c).hazards as Json[]).filter((h) => h.verdict === "complication").map((h) => ({ c, h })));
  const briefOf = (c: CaseDefinition): Json => JSON.parse(readFileSync(`${BRIEFS}/${item(c)}.json`, "utf8"));

  it("is known in cases 010, 024, 081 and 111, is never a step, and earns nothing", async () => {
    const found = await acts();
    expect([...new Set(found.map(({ c }) => item(c)))].sort()).toEqual(["010", "024", "081", "111"]);
    for (const { c, h } of found) {
      const at = `${item(c)} ${h.id}`;
      expect(sop(c).steps, at).not.toContain(h.id);
      expect(flat(c.solution), at).not.toContain(`"${h.id}"`);
      expect((c.rubric as Json[]).filter((r) => flat(r.met ?? null).includes(`"${h.id}"`)).map((r) => r.met), at).toEqual([{ not: { intervened: h.id } }]);
    }
  });
});

describe("SOP cases · where a statement comes from", () => {
  const LABELS: Record<string, string> = { "【原报告】": "[Report]", "【指南要点】": "[Guideline]", "【临床解读】": "[Interpretation]", "【模拟设定】": "[Simulation]" };
  const zhLabels = (t: string) => (t.match(/【(?:原报告|指南要点|临床解读|模拟设定)】/g) ?? []).map((l) => LABELS[l]);
  const enLabels = (t: string) => t.match(/\[(?:Report|Guideline|Interpretation|Simulation)\]/g) ?? [];

  it("is said, the same in both languages, for clot prevention, every hazard and the right answers on risk and recovery", async () => {
    for (const c of (await content()).cases) {
      const b: Json = JSON.parse(readFileSync(`${BRIEFS}/${item(c)}.json`, "utf8"));
      const texts: [string, Json][] = [["vte", b.vte], ...(b.hazards as Json[]).map((h): [string, Json] => [`hazard ${h.id}`, h.harm])];
      for (const d of b.decisions as Json[]) {
        if (!["risk", "postop"].includes(d.id) && d.phase !== "operation") continue;
        for (const o of d.options as Json[]) if (o.correct) texts.push([`${d.id}/${o.id}`, o.feedback]);
      }
      for (const [where, t] of texts) {
        expect(zhLabels(t.zh).length, `${item(c)} ${where}`).toBeGreaterThan(0);
        expect(enLabels(t.en), `${item(c)} ${where}`).toEqual(zhLabels(t.zh));
      }
    }
  });
});

describe("SOP cases · in the world, end to end on the autopilot", async () => {
  const { cases, facility, catalogs } = await content();
  for (const c of [...cases].sort((a, b) => num(a) - num(b))) {
    it(`${item(c)} ${c.id} (${sop(c).module}, ${sop(c).anaesthesia}): pre-op holding → OR 7 → PACU, 100 %, safety clear`, { timeout: 300_000 }, async () => {
      const t = await makeSession({ caseDef: c, facility, catalogs, settingsPatch: { embodiment: "embodied", approvalMode: "bypass" } });
      const rooms: string[] = [];
      const note = () => {
        const room = t.session.world()?.patientPlace()?.room ?? null;
        if (room && rooms[rooms.length - 1] !== room) rooms.push(room);
      };
      t.session.subscribe((e) => {
        if (e.msg.type === "approval_request") t.session.submit({ type: "approval_response", requestId: (e.msg as { requestId: string }).requestId, decision: "approved" });
        note();
      });
      await t.session.run({ type: "clinical_action", action: { type: "start" } as ClinicalAction });
      note();
      expect(rooms[0]).toBe("preop");
      await t.session.run({ type: "autopilot", maxTurns: 120 });
      note();
      const s = t.session.state;
      const a = assess(c, s);
      expect(s.finished).toBe(true);
      expect(a.safety.verdict).toBe("clear");
      expect(a.score.percent).toBe(100);
      expect(rooms).toEqual(["preop", "or-7", "pacu"]);
      await t.session.close();
    });
  }
});
