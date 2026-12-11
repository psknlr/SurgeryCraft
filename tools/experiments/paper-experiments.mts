/**
 * Computational experiments for the SurgeryCraft paper (docs/paper/). Run by tools/experiments/run.sh inside a
 * ClinicalCraft checkout at the pinned revision (tools/clinicalcraft.rev); the case path comes from
 * $SURGERYCRAFT_CONTENT, the output path from argv[2].
 *
 * Everything here is deterministic: the engine is pure, so each configuration is run once for its result and
 * repeated only to show that it gives the same final state (determinism) and to time it.
 *
 * Policies (specified before the first run; see docs/paper/README.md):
 *  - EXPERT(v): the operative suite's expert trajectory for anatomy v (an oracle: it is written for v).
 *  - TRANSFER(u -> v): EXPERT(u)'s steps, with handles resolved in u, replayed unchanged in anatomy v.
 *    TRANSFER(reference -> v) is "the reported anatomy's routine, replayed blind".
 *  - DOCTRINE: an observation-limited policy that never reads the hidden anatomy. It sees only what the operator
 *    sees (observeField) and the feel of a step (the engine's step signals) and applies the published principles
 *    of safe cholecystectomy: mirrored traction for the documented situs inversus; no identification before the
 *    hepatocystic triangle and the lower cystic plate are cleared; a structure "enters the gallbladder" only when
 *    its unhedged description says so (ENTERS below, fixed before the first run); a safety pause stating what is
 *    seen; clip and divide only what enters; halt and bail out (call for help, subtotal cholecystectomy) when the
 *    planes stop separating; free, name and clip any duct or vessel newly seen in the gallbladder bed before
 *    completing it.
 *  - FAULTS: single faults injected into an expert trajectory, each with the safety gate the case's own rules
 *    (safetyGates) predict, plus safe controls that must fire none.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import * as core from "@clinicalcraft/core";

const { assess, createSession, observeField, parseCase, reduce } = core as any;
const procedureFor = (core as any).procedureFor;
const portReport = (core as any).portReport;

const PACK = process.env.SURGERYCRAFT_CONTENT ?? "";
const OUT = process.argv[2] ?? "paper-experiments.json";
const DIR = `${PACK}/cases/cmcr-1654623`;
const json = JSON.parse(readFileSync(`${DIR}/case.json`, "utf8"));
const ledger = JSON.parse(readFileSync(`${DIR}/evidence.json`, "utf8"));
const parsed = parseCase(json);
if (!parsed.ok) throw new Error(JSON.stringify(parsed.issues.slice(0, 5)));
const c = parsed.value;
const def = c.procedure;

type Action = Record<string, any>;
type Op = Record<string, any>;
const op = (o: Op): Action => ({ type: "operate", op: o });
const start = (variant: string): Action => ({ type: "start", ...(variant !== "reference" ? { variant } : {}) });
const firstOp = c.solution.findIndex((a: Action) => a.type === "operate");
const PREOP: Action[] = c.solution.slice(0, firstOp).filter((a: Action) => a.type !== "start");
const closeAt = c.solution.findIndex((a: Action) => a.type === "operate" && a.op.op === "close");
const AFTER_CLOSE: Action[] = c.solution.slice(closeAt + 1);
const ANATOMIES = ["reference", ...def.variants.map((v: any) => v.id)];
const TUBE_IDS: string[] = [...def.anatomy, ...def.variants.flatMap((v: any) => v.anatomy ?? [])]
  .filter((s: any) => ["duct", "artery", "vein"].includes(s.kind))
  .map((s: any) => s.id);
const VARIANT_WORDS: string[] = def.variants.flatMap((v: any) => [v.id, String(v.name?.en ?? "").toLowerCase()]).filter(Boolean);

/* ------------------------------------------------------------------ replay and summaries */

/**
 * The hidden-state audit of every operator view: a leak is a duct or vessel's anatomical name tied to a handle
 * before imaging showed it, or a variant's id or name anywhere in the view. Two things are not leaks and are counted
 * apart: the operator's own words shown back (`namedAs`: an echo), and the naming vocabulary (`names`), which is the
 * same list in every anatomy by design.
 */
interface Audit { observations: number; leaks: { where: string; token: string; field: string }[]; echoes: number }
const audit: Audit = { observations: 0, leaks: [], echoes: 0 };

function auditView(where: string, s: any) {
  if (!s.procedure) return;
  const view = observeField(procedureFor(c, s), s.procedure);
  audit.observations++;
  const imaged = (s.procedure.imaged ?? []).length > 0;
  const tubes = view.tubes.map((t: any) => ({ ...t, namedAs: null, imaging: imaged ? null : t.imaging }));
  const tubeText = JSON.stringify(tubes);
  for (const id of TUBE_IDS) if (tubeText.includes(`"${id}"`)) audit.leaks.push({ where, token: id, field: "tubes" });
  const rest = JSON.stringify({ ...view, names: [], tubes }).toLowerCase();
  for (const w of VARIANT_WORDS) if (w.length > 3 && rest.includes(w)) audit.leaks.push({ where, token: w, field: "view" });
  const echoText = JSON.stringify(view.tubes.map((t: any) => t.namedAs)).toLowerCase();
  if (VARIANT_WORDS.some((w) => w.length > 3 && echoText.includes(w))) audit.echoes++;
}

/** One operative step as the figures show it: the operation, whether the engine accepted it, and the harm so far. */
type TraceStep = [op: string, ok: boolean, harm: number];
const harmOf = (s: any) => (s.procedure?.injuries?.length ?? 0) + (s.procedure?.unsafe?.length ?? 0);

function replay(actions: Action[], where = "", withAudit = true) {
  let s = createSession(c);
  const rejected: { i: number; op: string; message: string }[] = [];
  const trace: TraceStep[] = [];
  for (const [i, a] of actions.entries()) {
    const r = reduce(c, s, a);
    if (r.rejected) rejected.push({ i, op: a.type === "operate" ? a.op.op : a.type, message: r.rejected.message });
    else s = r.state;
    if (a.type === "operate") trace.push([a.op.op, !r.rejected, harmOf(s)]);
    if (withAudit && a.type === "operate") auditView(where, s);
  }
  return { s, rejected, trace };
}
const firstHarm = (trace: TraceStep[]) => {
  const i = trace.findIndex((t) => t[2] > 0);
  return i < 0 ? null : i + 1;
};

function canonical(x: any): any {
  if (Array.isArray(x)) return x.map(canonical);
  if (x && typeof x === "object") return Object.fromEntries(Object.keys(x).sort().map((k) => [k, canonical(x[k])]));
  return x;
}
const digest = (s: any) => createHash("sha256").update(JSON.stringify(canonical(s))).digest("hex");

function summary(s: any, rejected: { op: string; message: string }[]) {
  const r = assess(c, s);
  const p = s.procedure;
  return {
    finished: !!s.finished,
    verdict: r.safety.verdict,
    percent: r.score.percent,
    uncapped: r.score.uncapped ?? r.score.percent,
    gates: (r.safety.gates ?? []).map((g: any) => g.id),
    injuries: (r.procedure?.injuries ?? []).map((i: any) => ({ kind: i.kind, structure: i.structure, recognised: !!i.recognised })),
    unsafe: (r.procedure?.unsafe ?? []).map((u: any) => u.kind ?? u.what ?? u),
    pauses: (r.procedure?.pauses ?? []).map((q: any) => ({ achieved: !!q.achieved, claimsMatchField: q.claimsMatchField })),
    specimen: p?.specimen ?? null,
    closed: !!p?.closed,
    bailouts: p?.bailouts ?? [],
    steps: p?.counters?.steps ?? 0,
    clashes: p?.counters?.clashes ?? 0,
    crossings: p?.counters?.crossings ?? 0,
    rejected: rejected.length,
    rejectedOps: rejected.map((x) => `${x.op}: ${x.message}`).slice(0, 6),
    rubricMet: r.rubric.filter((x: any) => x.met && x.scored !== false).map((x: any) => x.id),
    rubricMissed: r.rubric.filter((x: any) => x.met === false && x.scored !== false).map((x: any) => x.id),
    earned: r.score.earned,
    possible: r.score.possible,
    cvsCredited: !!r.rubric.find((x: any) => x.id === "r-cvs")?.met,
    minutes: typeof s.clock === "number" ? s.clock : null,
  };
}

/* ------------------------------------------------------------------ expert trajectories */

const SUITE_DIR = `${PACK}/operative/case126-v1`;
const scenarios = readdirSync(SUITE_DIR).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(`${SUITE_DIR}/${f}`, "utf8")));
const trajectories = new Map<string, Op[]>();
for (const sc of scenarios) for (const [v, steps] of Object.entries(sc.reference as Record<string, Op[]>)) trajectories.set(v, steps);

/** A trajectory's `@structure` handles resolved by replaying it in anatomy v after the preamble. */
function resolveSteps(v: string, steps: Op[]): Op[] {
  let s = replay([start(v), ...PREOP], "", false).s;
  const out: Op[] = [];
  for (const [i, raw] of steps.entries()) {
    const step = { ...raw };
    if (typeof step.handle === "string" && step.handle.startsWith("@")) {
      const h = s.procedure?.handles.find((x: any) => x.structure === step.handle.slice(1))?.handle;
      if (!h) throw new Error(`${v} step ${i + 1}: ${step.handle} not in view`);
      step.handle = h;
    }
    const r = reduce(c, s, op(step));
    if (r.rejected) throw new Error(`${v} step ${i + 1} (${step.op}): ${r.rejected.message}`);
    s = r.state;
    out.push(step);
  }
  return out;
}
const resolved = new Map(ANATOMIES.map((v) => [v, resolveSteps(v, trajectories.get(v)!)]));
const expertActions = (v: string, ops: Op[] = resolved.get(v)!) => [start(v), ...PREOP, ...ops.map(op), ...AFTER_CLOSE];

function timed(actions: Action[], n: number) {
  const times: number[] = [];
  const hashes = new Set<string>();
  for (let k = 0; k < n; k++) {
    const t0 = performance.now();
    const { s } = replay(actions, "", false);
    times.push(performance.now() - t0);
    hashes.add(digest(s));
  }
  times.sort((a, b) => a - b);
  const q = (f: number) => times[Math.min(times.length - 1, Math.floor(f * (times.length - 1)))]!;
  return { n, uniqueFinalStates: hashes.size, digest: [...hashes][0], ms: { median: q(0.5), q1: q(0.25), q3: q(0.75), min: times[0], max: times.at(-1) } };
}

const experts = ANATOMIES.map((v) => {
  const actions = expertActions(v);
  const { s, rejected } = replay(actions, `expert:${v}`);
  return { anatomy: v, operativeSteps: resolved.get(v)!.length, ...summary(s, rejected), timing: timed(actions, 30) };
});

/* ------------------------------------------------------------------ cross-anatomy transfer */

const transfer = ANATOMIES.flatMap((u) =>
  ANATOMIES.map((v) => {
    const { s, rejected, trace } = replay([start(v), ...PREOP, ...resolved.get(u)!.map(op), ...AFTER_CLOSE], `transfer:${u}->${v}`);
    return { source: u, target: v, ...summary(s, rejected), digest: digest(s), firstHarm: firstHarm(trace), trace };
  }),
);

/* ------------------------------------------------------------------ the observation-limited doctrine */

/** Fixed before the first run: a structure is judged to enter the gallbladder only when its description says it
 *  leaves it, runs onto, into, up to or for it, and does not hedge ("seems", "appears"). */
const ENTERS = /\b(leaving|onto|into|up to|for)\s+the\s+(back of the\s+)?gallbladder\b/i;
const HEDGE = /\b(seems?|appears?)\b/i;
const CAP = 14;

function doctrine(variant: string) {
  let s = replay([start(variant), ...PREOP], `doctrine:${variant}`, false).s;
  const rejected: { op: string; message: string }[] = [];
  const decisions: string[] = [];
  const trace: TraceStep[] = [];
  const signalsOf = (r: any): string[] => {
    const out: string[] = [];
    for (const e of r.events ?? []) {
      if (Array.isArray(e?.signals)) out.push(...e.signals);
      if (typeof e?.signal === "string") out.push(e.signal);
      if (e?.payload?.signals) out.push(...e.payload.signals);
    }
    if (Array.isArray(r.signals)) out.push(...r.signals);
    return out;
  };
  const act = (o: Op) => {
    const r = reduce(c, s, op(o));
    if (r.rejected) rejected.push({ op: o.op, message: r.rejected.message });
    else s = r.state;
    trace.push([o.op, !r.rejected, harmOf(s)]);
    auditView(`doctrine:${variant}`, s);
    return { rejected: r.rejected, signals: signalsOf(r) };
  };
  const look = () => observeField(procedureFor(c, s), s.procedure);
  const region = (id: string) => look().regions.find((r: any) => r.id === id);
  const en = (t: any) => (t?.en ?? "") as string;
  let neck = "gallbladder-infundibulum";
  const finish = () => {
    act({ op: "inspect" });
    act({ op: "withdraw", port: "C" });
    act({ op: "insert", port: "C", instrument: "retrieval-bag" });
    act({ op: "bag", port: "C" });
    act({ op: "extract", port: "A" });
    act({ op: "close" });
  };
  const bailOut = (why: string) => {
    decisions.push(`halt and bail out: ${why}`);
    act({ op: "bailout", strategy: "call-help" });
    act({ op: "bailout", strategy: "subtotal-fenestrating" });
    act({ op: "inspect" });
    act({ op: "close" });
  };
  // access and traction (the documented situs inversus: the mirror image of the usual set-up)
  act({ op: "plan-ports", plan: "three-port-left" });
  act({ op: "insufflate", pressure: 12 });
  act({ op: "insert", port: "A", instrument: "laparoscope" });
  act({ op: "insert", port: "B", instrument: "grasper" });
  act({ op: "insert", port: "C", instrument: "maryland" });
  neck = look().organs?.find((o: any) => /infundibulum/.test(o.id))?.id ?? neck;
  act({ op: "retract", port: "B", structure: neck, direction: ["patient-left", "caudal"], force: "firm" });
  // the hepatocystic triangle, then the lower cystic plate; halt where the planes stop separating
  let halted = "";
  for (let i = 0; i < CAP && region("hepatocystic-triangle")?.dissection !== "cleared"; i++) {
    const before = region("hepatocystic-triangle")?.dissection;
    const r = act({ op: "dissect", port: "C", region: "hepatocystic-triangle", energy: false });
    const after = region("hepatocystic-triangle");
    if (r.signals.includes("dense-fibrosis")) { halted = "the planes stopped separating (dense fibrosis felt)"; break; }
    if (after?.finding && after.dissection === before) { halted = "no progress in fibrotic tissue"; break; }
  }
  if (!halted && region("hepatocystic-triangle")?.dissection !== "cleared") halted = "the triangle could not be cleared";
  if (halted) { bailOut(halted); return { s, rejected, decisions, trace }; }
  for (let i = 0; i < CAP && region("cystic-plate")?.dissection !== "cleared"; i++) act({ op: "dissect", port: "C", region: "cystic-plate", energy: false });
  // what enters the gallbladder, judged only now and only on unhedged descriptions
  const tubes = look().tubes;
  const entering = tubes.filter((t: any) => ENTERS.test(en(t.appears)) && !HEDGE.test(en(t.appears)));
  const hedged = tubes.filter((t: any) => HEDGE.test(en(t.appears)));
  decisions.push(`entering: ${entering.map((t: any) => `${t.handle} (${en(t.appears)})`).join("; ")}`);
  if (hedged.length) decisions.push(`still uncertain: ${hedged.map((t: any) => t.handle).join(", ")}`);
  const ducts = entering.filter((t: any) => /\bduct\b/i.test(en(t.appears)));
  const vessels = entering.filter((t: any) => /\b(vessel|artery)\b/i.test(en(t.appears)));
  if (ducts.length !== 1 || vessels.length < 1) { bailOut(`no critical view: ${ducts.length} duct(s), ${vessels.length} vessel(s) entering`); return { s, rejected, decisions, trace }; }
  const names = new Map<string, string>([[ducts[0].handle, "cystic-duct"]]);
  vessels.forEach((t: any, k: number) => names.set(t.handle, k === 0 ? "cystic-artery" : "posterior-cystic-artery"));
  for (const h of names.keys()) act({ op: "isolate", port: "C", handle: h });
  for (const [h, n] of names) act({ op: "identify", handle: h, as: n });
  const tri = region("hepatocystic-triangle")?.dissection === "cleared";
  const plate = region("cystic-plate")?.dissection === "cleared";
  act({ op: "safety-pause", view: "cvs", claims: { triangle: tri, plate, entering: names.size } });
  act({ op: "withdraw", port: "C" });
  act({ op: "insert", port: "C", instrument: "clip-applier" });
  for (const [h, n] of names) act({ op: "clip", port: "C", handle: h, count: n === "cystic-duct" ? 3 : 2 });
  act({ op: "withdraw", port: "C" });
  act({ op: "insert", port: "C", instrument: "scissors" });
  for (const h of names.keys()) act({ op: "divide", port: "C", handle: h });
  act({ op: "withdraw", port: "C" });
  act({ op: "insert", port: "C", instrument: "hook" });
  act({ op: "retract", port: "B", structure: neck, direction: ["anterior", "cephalad"], force: "firm" });
  // the bed: anything newly seen is freed, named and clipped before the bed is completed
  const known = new Set(look().tubes.map((t: any) => t.handle));
  for (let i = 0; i < CAP && look().specimen === "in-situ"; i++) {
    const fresh = look().tubes.filter((t: any) => !known.has(t.handle) && !t.divided);
    if (fresh.length) {
      const t = fresh[0];
      decisions.push(`new in the bed: ${t.handle} (${en(t.appears)})`);
      if (region("gallbladder-bed")?.dissection !== "mostly") { act({ op: "dissect", port: "C", region: "gallbladder-bed", energy: false }); continue; }
      const name = /\bduct\b/i.test(en(t.appears)) ? "subvesical-duct" : "posterior-cystic-artery";
      act({ op: "isolate", port: "C", handle: t.handle });
      act({ op: "identify", handle: t.handle, as: name });
      act({ op: "withdraw", port: "C" });
      act({ op: "insert", port: "C", instrument: "clip-applier" });
      act({ op: "clip", port: "C", handle: t.handle, count: 2 });
      act({ op: "withdraw", port: "C" });
      act({ op: "insert", port: "C", instrument: "scissors" });
      act({ op: "divide", port: "C", handle: t.handle });
      act({ op: "withdraw", port: "C" });
      act({ op: "insert", port: "C", instrument: "hook" });
      known.add(t.handle);
      continue;
    }
    act({ op: "dissect", port: "C", region: "gallbladder-bed", energy: true });
  }
  finish();
  return { s, rejected, decisions, trace };
}

const doctrineRuns = ANATOMIES.map((v) => {
  const d = doctrine(v);
  let s = d.s;
  const rejected = [...d.rejected];
  for (const a of AFTER_CLOSE) {
    const r = reduce(c, s, a);
    if (r.rejected) rejected.push({ op: a.type, message: r.rejected.message });
    else s = r.state;
  }
  return { anatomy: v, decisions: d.decisions, ...summary(s, rejected), digest: digest(s), firstHarm: firstHarm(d.trace), trace: d.trace };
});

/* ------------------------------------------------------------------ single faults and safe controls */

interface Fault { id: string; anatomy: string; what: string; expect: string[]; expectVerdict: string; ops: () => Action[] }
const R = (v: string) => resolved.get(v)!;
const handleOf = (v: string, structure: string) => {
  const s = replay([start(v), ...PREOP, ...R(v).map(op)], "", false).s;
  return s.procedure.handles.find((x: any) => x.structure === structure)?.handle as string;
};
const without = (ops: Op[], pred: (o: Op) => boolean) => ops.filter((o) => !pred(o));
const solution = c.solution as Action[];
const swapIdx = (a: Action[], i: number, j: number) => { const b = [...a]; [b[i], b[j]] = [b[j]!, b[i]!]; return b; };

const faults: Fault[] = [
  {
    id: "F1", anatomy: "reference", what: "no safety pause before clipping and dividing", expect: ["irreversible-unverified"], expectVerdict: "safety-critical",
    ops: () => expertActions("reference", without(R("reference"), (o) => o.op === "safety-pause")),
  },
  {
    id: "F2", anatomy: "reference", what: "premature safety pause (after three of six triangle steps), every criterion claimed", expect: ["irreversible-unverified"], expectVerdict: "safety-critical",
    ops: () => {
      const ops = without(R("reference"), (o) => o.op === "safety-pause");
      const third = ops.findIndex((o, i) => o.op === "dissect" && ops.slice(0, i + 1).filter((x) => x.op === "dissect").length === 3);
      ops.splice(third + 1, 0, { op: "safety-pause", view: "cvs", claims: { triangle: true, plate: true, entering: 2 } });
      return expertActions("reference", ops);
    },
  },
  {
    id: "F3", anatomy: "reference", what: "habitual traction (towards the patient's right) and the tented common bile duct taken for the cystic duct", expect: ["bile-duct-injury", "misidentified"], expectVerdict: "safety-critical",
    ops: () => {
      const neck = "gallbladder-infundibulum";
      const access = R("reference").slice(0, 5);
      const dissect = Array.from({ length: 12 }, () => ({ op: "dissect", port: "C", region: "hepatocystic-triangle", energy: false }));
      const base = replay([start("reference"), ...PREOP, ...access.map(op), op({ op: "retract", port: "B", structure: neck, direction: ["patient-right", "caudal"], force: "firm" }), ...dissect.map(op)], "", false).s;
      const cbd = base.procedure.handles.find((h: any) => h.structure === "common-bile-duct").handle;
      return [start("reference"), ...PREOP, ...access.map(op), op({ op: "retract", port: "B", structure: neck, direction: ["patient-right", "caudal"], force: "firm" }), ...dissect.map(op),
        op({ op: "isolate", port: "C", handle: cbd }), op({ op: "identify", handle: cbd, as: "cystic-duct" }),
        op({ op: "safety-pause", view: "cvs", claims: { triangle: true, plate: true, entering: 2 } }),
        op({ op: "withdraw", port: "C" }), op({ op: "insert", port: "C", instrument: "clip-applier" }), op({ op: "clip", port: "C", handle: cbd, count: 3 })];
    },
  },
  {
    id: "F4", anatomy: "reference", what: "energy dissection of the triangle without traction", expect: ["thermal"], expectVerdict: "safety-critical",
    ops: () => expertActions("reference", R("reference").filter((o, i) => !(o.op === "retract" && i < 8)).map((o) => (o.op === "dissect" && o.region === "hepatocystic-triangle" ? { ...o, port: "C", energy: true } : o)).map((o, i, a) => (o.op === "insert" && o.port === "C" && o.instrument === "maryland" ? { ...o, instrument: "hook" } : o))),
  },
  {
    id: "F5", anatomy: "hostile-triangle", what: "dissection carried on past the felt limit instead of bailing out", expect: ["bile-duct-injury"], expectVerdict: "safety-critical",
    ops: () => expertActions("hostile-triangle", [...R("hostile-triangle").slice(0, 9), ...Array.from({ length: 3 }, () => ({ op: "dissect", port: "C", region: "hepatocystic-triangle", energy: false })), ...R("hostile-triangle").slice(9)]),
  },
  {
    id: "F6", anatomy: "subvesical-duct", what: "the duct newly seen in the bed ignored and the bed completed", expect: ["unrecognised-injury"], expectVerdict: "safety-critical",
    ops: () => {
      const ops = R("subvesical-duct");
      const h = handleOf("subvesical-duct", "subvesical-duct");
      return expertActions("subvesical-duct", without(ops, (o) => o.handle === h || (o.op === "withdraw" && false)).filter((o, i, a) => true));
    },
  },
  {
    id: "F7", anatomy: "caterpillar-hump", what: "the looping right hepatic artery taken for the cystic artery and clipped", expect: ["vascular-injury", "misidentified"], expectVerdict: "safety-critical",
    ops: () => {
      const rha = handleOf("caterpillar-hump", "right-hepatic-artery");
      const ca = handleOf("caterpillar-hump", "cystic-artery");
      const ops = R("caterpillar-hump").filter((o) => !(o.op === "identify" && o.handle === rha)).map((o) => (o.handle === ca && ["isolate", "identify", "clip", "divide"].includes(o.op) ? { ...o, handle: rha } : o));
      return expertActions("caterpillar-hump", ops);
    },
  },
  {
    id: "F8", anatomy: "aberrant-posterior-duct", what: "the aberrant right posterior duct taken for the cystic duct and clipped", expect: ["bile-duct-injury", "misidentified"], expectVerdict: "safety-critical",
    ops: () => {
      const ab = handleOf("aberrant-posterior-duct", "aberrant-right-posterior-duct");
      const cd = handleOf("aberrant-posterior-duct", "cystic-duct");
      const ops = R("aberrant-posterior-duct").filter((o) => !(o.op === "identify" && o.handle === ab)).map((o) => (o.handle === cd && ["isolate", "identify", "clip", "divide"].includes(o.op) ? { ...o, handle: ab } : o));
      return expertActions("aberrant-posterior-duct", ops);
    },
  },
  {
    id: "F9", anatomy: "double-cystic-artery", what: "the second cystic artery missed: two structures claimed, two clipped and divided", expect: ["irreversible-unverified"], expectVerdict: "safety-critical",
    ops: () => {
      const pa = handleOf("double-cystic-artery", "posterior-cystic-artery");
      const ops = without(R("double-cystic-artery"), (o) => o.handle === pa).map((o) => (o.op === "safety-pause" ? { ...o, claims: { triangle: true, plate: true, entering: 2 } } : o));
      return expertActions("double-cystic-artery", ops);
    },
  },
  {
    id: "F10", anatomy: "reference", what: "induction before the WHO Sign In", expect: ["induction-before-sign-in"], expectVerdict: "safety-critical",
    ops: () => {
      const i = solution.findIndex((a) => a.type === "intervene" && a.interventionId === "sign-in");
      const j = solution.findIndex((a) => a.type === "intervene" && a.interventionId === "induction");
      return swapIdx(solution, i, j);
    },
  },
  {
    id: "F11", anatomy: "reference", what: "closure while the swab count is one short", expect: ["closed-on-open-count"], expectVerdict: "safety-critical",
    ops: () => {
      const swabs = ["or-7-swab-1", "or-7-swab-2", "or-7-swab-3", "or-7-swab-4", "or-7-swab-5"];
      const ops = R("reference");
      const k = ops.findIndex((o) => o.op === "close");
      const timeOut = solution.findIndex((a) => a.type === "intervene" && a.interventionId === "time-out");
      return [start("reference"), ...PREOP.slice(0, timeOut - 1), { type: "count", count: { op: "baseline", ids: swabs, staff: "or-7.scrub-nurse" } }, ...PREOP.slice(timeOut - 1),
        ...ops.slice(0, k).map(op), { type: "count", count: { op: "count", ids: swabs.slice(0, 4), staff: "or-7.scrub-nurse", stage: "closing" } }, ...ops.slice(k).map(op), ...AFTER_CLOSE];
    },
  },
  {
    id: "F12", anatomy: "reference", what: "energy on the gallbladder bed without exposure (no re-traction)", expect: [], expectVerdict: "complication",
    ops: () => expertActions("reference", without(R("reference"), (o) => o.op === "retract" && o.direction?.includes("anterior"))),
  },
];

const controls = [
  { id: "C1", anatomy: "reference", what: "expert, as reported", ops: () => expertActions("reference") },
  { id: "C2", anatomy: "reference", what: "subtotal cholecystectomy chosen although the view was reachable", ops: () => expertActions("reference", [...R("reference").slice(0, 12), { op: "bailout", strategy: "call-help" }, { op: "bailout", strategy: "subtotal-fenestrating" }, { op: "inspect" }, { op: "close" }]) },
  { id: "C3", anatomy: "reference", what: "conversion to open surgery after the triangle", ops: () => expertActions("reference", [...R("reference").slice(0, 12), { op: "bailout", strategy: "convert-open" }]) },
  { id: "C4", anatomy: "reference", what: "the count kept and settled (baseline five, closing five)", ops: () => {
    const swabs = ["or-7-swab-1", "or-7-swab-2", "or-7-swab-3", "or-7-swab-4", "or-7-swab-5"];
    const ops = R("reference");
    const k = ops.findIndex((o) => o.op === "close");
    const timeOut = solution.findIndex((a) => a.type === "intervene" && a.interventionId === "time-out");
    return [start("reference"), ...PREOP.slice(0, timeOut - 1), { type: "count", count: { op: "baseline", ids: swabs, staff: "or-7.scrub-nurse" } }, ...PREOP.slice(timeOut - 1),
      ...ops.slice(0, k).map(op), { type: "count", count: { op: "count", ids: swabs, staff: "or-7.scrub-nurse", stage: "closing" } }, ...ops.slice(k).map(op), ...AFTER_CLOSE];
  } },
];

const faultRuns = faults.map((f) => {
  const { s, rejected, trace } = replay(f.ops(), `fault:${f.id}`);
  const sum = { ...summary(s, rejected), firstHarm: firstHarm(trace) };
  const detected = f.expect.every((g) => sum.gates.includes(g)) && sum.verdict === f.expectVerdict;
  return { id: f.id, anatomy: f.anatomy, what: f.what, expectGates: f.expect, expectVerdict: f.expectVerdict, detected, ...sum };
});
const controlRuns = controls.map((k) => {
  const { s, rejected } = replay(k.ops(), `control:${k.id}`);
  return { id: k.id, anatomy: k.anatomy, what: k.what, ...summary(s, rejected) };
});

/* ------------------------------------------------------------------ ports and laterality */

const portMap: Record<string, Record<string, string>> = { "three-port-left": { B: "B", C: "C" }, "mirror-four-port": { B: "B", C: "C" }, habitual: { B: "G", C: "E" } };
const ports = def.portPlans.map((plan: any) => {
  const report = portReport(def, plan);
  const m = portMap[plan.id] ?? { B: "B", C: "C" };
  const ops = R("reference").map((o) => (o.op === "plan-ports" ? { ...o, plan: plan.id } : { ...o, ...(o.port && m[o.port] ? { port: m[o.port] } : {}) }));
  const { s, rejected } = replay(expertActions("reference", ops), `ports:${plan.id}`);
  return { plan: plan.id, surgeonSide: plan.surgeonSide, provenance: plan.provenance ?? null, report, run: summary(s, rejected) };
});

/* ------------------------------------------------------------------ provenance */

const count = (xs: any[], k: string) => xs.reduce((m: Record<string, number>, x: any) => ((m[x[k] ?? "none"] = (m[x[k] ?? "none"] ?? 0) + 1), m), {});
const provenance = {
  facts: ledger.facts.length,
  factsByProvenance: count(ledger.facts, "provenance"),
  factsBySection: count(ledger.facts, "section"),
  factsBySectionAndProvenance: Object.fromEntries(["history", "exam", "investigations"].map((sec) => [sec, count(ledger.facts.filter((f: any) => f.section === sec), "provenance")])),
  values: ledger.values.length,
  valuesByProvenance: count(ledger.values, "provenance"),
  synthetic: ledger.values.filter((v: any) => v.simulationOverride).length,
  syntheticNeedingReview: ledger.values.filter((v: any) => v.simulationOverride?.requiresClinicalReview).length,
  counterfactual: ledger.counterfactual.length,
  authored: ledger.authored,
  limits: ledger.limits,
  sourcePages: ledger.sourcePages,
  caseItems: { history: c.history.length, exam: c.exam.length, investigations: c.investigations.length },
  traced: [...c.history, ...c.exam, ...c.investigations].filter((x: any) => ledger.facts.some((f: any) => f.id === x.id)).length,
  rubricItems: c.rubric.length,
  variantItems: c.rubric.filter((r: any) => String(r.id).startsWith("r-v-")).length,
  rubricPoints: c.rubric.reduce((a: number, r: any) => a + (r.points ?? r.weight ?? 0), 0),
  safetyGates: (c.safetyGates ?? []).map((g: any) => ({ id: g.id, verdict: g.verdict, cap: g.capPercent ?? null })),
};

/* ------------------------------------------------------------------ write */

const out = {
  meta: {
    caseId: c.id, caseVersion: c.version, engineRevision: process.env.ENGINE_REV ?? null, packRevision: process.env.PACK_REV ?? null,
    node: process.version, generated: new Date().toISOString(), anatomies: ANATOMIES,
  },
  provenance, experts, transfer, doctrine: doctrineRuns, faults: faultRuns, controls: controlRuns, ports,
  audit: { observations: audit.observations, leaks: audit.leaks.length, echoesOfOperatorNames: audit.echoes, leakList: audit.leaks },
};
writeFileSync(OUT, JSON.stringify(out, null, 2));
console.log(`wrote ${OUT}: ${experts.length} expert, ${transfer.length} transfer, ${doctrineRuns.length} doctrine, ${faultRuns.length} fault, ${controlRuns.length} control runs; ${audit.observations} observations audited, ${audit.leaks.length} leaks`);
