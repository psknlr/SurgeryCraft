/**
 * The perioperative SOP cases (dataset items 061–150 but 126; docs/SOP.md), on ClinicalCraft's runtime.
 *
 *   - the collection: one case per brief, every item from 061 to 150 but 126, each loaded without issues;
 *   - the protocol of every case: the core stages and their order (consent before marking, the Sign In before the
 *     anaesthetic, the Time Out before the first operative step, the count before closure, the Sign Out last), the
 *     critical rubric items and the safety gate on an early anaesthetic;
 *   - the way through the hospital: a ward case that starts in pre-op holding, goes to the operating room by room
 *     kind and on to the PACU — never to a room picked by capability;
 *   - decisions: no length cue (the key the longest option in more than one decision per language);
 *   - grounding labels: a pseudonym, an editorial provenance that claims no clinician review, a DOI only when
 *     verified, unrecorded allergy and fasting data managed as unknown, prophylaxis the report does not record
 *     labelled as teaching design, simulated monitor values labelled as such;
 *   - in the world: every case run end to end by the headless autopilot — from the holding bay through OR 7 to the
 *     PACU, the case finished at 100 % with safety clear and the safety outcome passed (no critical failure, no
 *     critical dose error).
 *
 * Run by tools/check.sh (copied into packages/agent/src); the repository root comes from $SURGERYCRAFT_ROOT.
 */
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { assess, type CaseDefinition, type ClinicalAction } from "@clinicalcraft/core";
import { makeSession } from "./__fixtures__/harness.js";
import { loadContent } from "./node/content.js";

const ROOT = process.env.SURGERYCRAFT_ROOT ?? "";
const BRIEFS = `${ROOT}/tools/case-gen/sop/briefs`;
const FACILITY = "impf-surgery-hospital";
/** Dataset items of the collection: 061–150, but 126 (docs/CASE_126.md). */
const ITEMS = Array.from({ length: 90 }, (_, i) => 61 + i).filter((n) => n !== 126);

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
  it("one case for each dataset item from 061 to 150 but 126, one brief for each, every case loaded without issues", async () => {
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

describe("SOP cases · in the world, end to end on the autopilot", async () => {
  const { cases, facility, catalogs } = await content();
  for (const c of [...cases].sort((a, b) => num(a) - num(b))) {
    it(`${item(c)} ${c.id} (${sop(c).module}, ${sop(c).anaesthesia}): pre-op holding → OR 7 → PACU, 100 %, safety clear and passed`, { timeout: 300_000 }, async () => {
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
      expect(a.safety.passed).toBe(true);
      expect(a.score.percent).toBe(100);
      expect(rooms).toEqual(["preop", "or-7", "pacu"]);
      await t.session.close();
    });
  }
});
