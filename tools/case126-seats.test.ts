/**
 * Case 126 in OR 7, embodied: the learner's places in the care team (ClinicalCraft docs/TEAM.md §1 and §4.5, docs/CASE_126.md
 * "Places in the team"). The learner operates by default; in the reported two-surgeon team they may take Dr Mori's place (the
 * first assistant) or Nurse Lim's (the scrub nurse), and with the authored three-surgeon line-up Dr Okafor's (the second
 * assistant) — while Dr Ito, the stand-in, operates along the reference path. Every act is the learner's own (the start,
 * `team reply`, the learner's steps in the field as their place, world actions); nothing is put into the record for them.
 *
 *   (a) the places offered and refused, said why: the operating surgeon's by default, the second assistant's only with
 *       three surgeons, the first assistant's not with three surgeons (nothing on this path is asked of it: refused
 *       `place-no-part`), the scrub nurse's not while she is on a break, none with an anatomical variant, none in
 *       clinical mode; the demonstration refused in a place;
 *   (b) the first assistant: joined at the operation while Dr Ito operates and Nurse Lim passes; the camera asked of the
 *       learner, and port B's traction only once they hold the port and let it go (Dr Ito pulls port B himself: a
 *       working port, docs/TEAM.md §4.5, 6.), dissection refused (NOT_AUTHORIZED, before any approval, in both
 *       languages); saved and resumed with the place, the holders and the camera; leaving the table drops both ports
 *       and Dr Ito goes on alone; closed with the count settled;
 *   (c) the second assistant (three surgeons): the camera taken and aimed on request — closer for the safety pause,
 *       wider after —; "wider" ignored, Dr Ito takes the camera back; a step off the camera's aim is counted (offView);
 *   (d) the scrub nurse: every instrument passed on request; the needle holder the circulating nurse asks for read back
 *       and handed to Dr Ito; the count said by the learner; a port and the wound refused;
 *   (e) delegation by control and by position, and a request to the team closing its loop in the surgeon's place;
 *   (f) the surgeon's place is the encounter as before: the same field with no place and with `seat: "surgeon"`, for the
 *       base anatomy and every variant;
 *   and each place's rubric items credit the place's own part: nothing for a learner who does nothing, every item scored
 *   for one who does what the place is asked — with three surgeons nothing is asked of the first assistant on this path,
 *   so that place is not offered (refused `place-no-part`); with a swab gone the scrub nurse's count cannot come out
 *   correct or reconciled and is not scored.
 *
 * Where the engine as committed differs from the work package's wording (ClinicalCraft docs win), these tests follow the
 * engine: a request the learner leaves unanswered is asked twice, then "No — not now." and Dr Ito does it himself (A17);
 * once the learner has left the table nobody holds the ports, so Dr Ito works the camera and pulls port B again himself
 * without asking; his own steps on tissue wait for the camera on their region, so in a place offView stays 0 and only a
 * step off the camera's aim counts it; port B is a working port Dr Ito pulls himself and the reference has no assist port
 * to hand on (TEAM.md §4.5, 6.), so the first assistant is never asked for a traction on this path and the work
 * package's traction items for that place are not in the case.
 *
 * `tools/check.sh` copies this file into `<ClinicalCraft>/packages/agent/src/` for the run and removes it afterwards.
 * The repository root comes from $SURGERYCRAFT_ROOT.
 */
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRIMARY_ACTOR } from "@clinicalcraft/world";
import { assess, createSession, reduce, refOfBody, seatsOf, type CaseDefinition, type ClinicalAction, type ProcedureOp, type SessionState } from "@clinicalcraft/core";
import { CaseSchema } from "@clinicalcraft/core";
import type { AgentEvent } from "./protocol.js";
import { makeSession, msgsOf, type TestSession } from "./__fixtures__/harness.js";
import { loadContent } from "./node/content.js";
import type { TeamMessage } from "./session/team/types.js";

const ROOT = process.env.SURGERYCRAFT_ROOT ?? "";
const CASE = "cmcr-1654623";

/**
 * Case 126 alone. The pack is loaded without its cases, because parsing every case of the SOP collection
 * (docs/SOP.md) takes longer than a test may; the case file is parsed by the schema the loader parses it with.
 */
function case126() {
  return CaseSchema.parse(JSON.parse(readFileSync(`${ROOT}/content/cases/${CASE}/case.json`, "utf8")));
}
const ITO = "staff:or-7-surgeon";
const MORI = "staff:or-7-assistant";
const OKAFOR = "staff:or-7-camera";
const LIM = "staff:or-7.scrub-nurse";
const CIRCULATOR = "staff:or-7.circulating-nurse";
const NEEDLE_HOLDER = "eq:or-7.needle-holder";
/** The infundibulum pulled to the patient's left and caudally through port B: the reference's first traction. */
const LATERAL = { op: "retract", port: "B", structure: "gallbladder-infundibulum", direction: ["patient-left", "caudal"], force: "firm" } as const;
const DISSECT = { op: "dissect", port: "C", region: "hepatocystic-triangle", energy: false } as const;

type Content = { caseDef: CaseDefinition; facility: NonNullable<Parameters<typeof makeSession>[0]>["facility"]; catalogs: NonNullable<Parameters<typeof makeSession>[0]>["catalogs"] };
let cached: Content | null = null;
async function content(): Promise<Content> {
  if (cached) return cached;
  const pack = await loadContent({ dirs: [`${ROOT}/content`], cases: false });
  const caseDef = case126();
  const facility = pack.facilities.get("impf-surgery-hospital")?.def;
  if (!caseDef || !facility) throw new Error(`content missing: ${JSON.stringify(pack.issues).slice(0, 400)}`);
  cached = { caseDef, facility, catalogs: facility.catalogs.map((id) => pack.catalogs.get(id)!.def) };
  return cached;
}

/** An in-world session in OR 7 (bypass unless the patch says otherwise), not started. */
async function session(patch: Record<string, unknown> = {}, extra: Partial<Parameters<typeof makeSession>[0]> = {}): Promise<TestSession> {
  return makeSession({ ...(await content()), settingsPatch: { embodiment: "embodied", approvalMode: "bypass", ...patch }, ...extra });
}

/** The learner's own start (`start {seat, lineup, team, variant}`); its events. */
const begin = (t: TestSession, start: Record<string, unknown>) => t.session.run({ type: "clinical_action", action: { type: "start", ...start } as ClinicalAction });

/** A session started in a place by the learner's own start, accepted. */
async function inPlace(start: Record<string, unknown>, patch: Record<string, unknown> = {}): Promise<TestSession> {
  const t = await session(patch);
  const r = await begin(t, start);
  expect([...msgsOf(r, "error"), ...msgsOf(r, "warning")]).toEqual([]);
  expect(t.session.state.seat).toBe(start.seat);
  return t;
}

let seq = 0;
/** The learner's own world action; its result. */
async function act(t: TestSession, operation: string, extra: Record<string, unknown>) {
  const actionId = `seat-${++seq}`;
  const events = await t.session.run({ type: "world_action", request: { actionId, actorId: PRIMARY_ACTOR, operation, ...extra } as never });
  return msgsOf(events, "world_action_result").find((x) => x.result.actionId === actionId)!.result;
}
const patientId = (t: TestSession) => t.session.world()!.find(PRIMARY_ACTOR, { kind: "patient" })[0]!.id;

/** The learner's own operative step (`clinical_action operate`, no actor: the session says whose it is); its events. */
const step = (t: TestSession, op: Record<string, unknown>) => t.session.run({ type: "clinical_action", action: { type: "operate", op } as never });

/** The stand-in's steps as the field recorded them (its plan refs, in order). */
const standInRefs = (t: TestSession) => (t.session.state.procedure?.refs ?? []).filter((r) => r.startsWith("standin:"));
/** Whether the stand-in has recorded plan step `k`. */
const past = (k: number) => (t: TestSession) => standInRefs(t).includes(`standin:${k}`);
/** What was said to the learner, in order. */
const toLearner = (t: TestSession) => t.session.team()!.state.messages.filter((m) => m.to === PRIMARY_ACTOR);
const requests = (t: TestSession) => toLearner(t).filter((m) => m.kind === "request").map((m) => m.text.en);

/** The operation seen through: closed, the specimen out, the view of safety real, nothing unsafe, every plan step of Dr Ito's once, in order. */
function seenThrough(t: TestSession): void {
  const p = t.session.state.procedure!;
  expect(p).toMatchObject({ closed: true, specimen: "extracted", unsafe: [], injuries: [] });
  expect(p.pauses.map((x) => x.achieved)).toEqual([true]);
  const plan = t.session.caseDef.solution.filter((a) => a.type === "operate").length;
  expect(standInRefs(t).filter((r) => /^standin:\d+$/u.test(r))).toEqual(Array.from({ length: plan }, (_, k) => `standin:${k}`));
  expect(new Set(p.refs).size).toBe(p.refs!.length);
}

/** The count settled at closure, and by whom. */
const closingCount = (t: TestSession) => t.session.state.count!.entries.filter((e) => e.op === "count").map((e) => ({ staff: (e as { staff?: string }).staff, stage: (e as { stage?: string }).stage }));

/** The place's rubric items as assessed (core `assess`: the learner's place scores only its own). */
function rubricOf(t: TestSession | SessionState, ids: readonly string[]) {
  const s = "session" in t ? t.session.state : t;
  const report = assess(cached!.caseDef, s);
  return Object.fromEntries(report.rubric.filter((r) => ids.includes(r.id)).map((r) => [r.id, { met: r.met, scored: r.scored !== false }]));
}

const handled = new WeakMap<TestSession, Set<string>>();
interface Play {
  /** Stop once this holds (default: the operation closed). */
  until?: (t: TestSession) => boolean;
  rounds?: number;
  /** Requests the learner does not answer. */
  ignore?: (m: TeamMessage) => boolean;
  /** Before each round: what the learner does of their own accord. */
  each?: (t: TestSession) => Promise<void>;
  /** A request about an item (not the field), confirmed: the learner's acts for it. */
  item?: (t: TestSession, asked: TeamMessage) => Promise<void>;
  /** The learner's own steps in the field, collected. */
  steps?: ProcedureOp[];
}

/**
 * The learner plays their place with their own actions only: a request said to them is read back (`team reply`); once
 * confirmed, the step asked is done in the field as their place (`clinical_action operate`) — or, for an item, `item` —
 * and reported; a call-out stopped is answered "go on". Otherwise the team takes one round (`team step`). Every message
 * to the learner is handled once, the start's own round's too.
 */
async function play(t: TestSession, o: Play = {}): Promise<void> {
  const seen = handled.get(t) ?? new Set<string>();
  handled.set(t, seen);
  const asked = new Map<string, TeamMessage>();
  const me = refOfBody(t.session.caseDef, t.session.state, PRIMARY_ACTOR) as string;
  const until = o.until ?? ((x: TestSession) => !!x.session.state.procedure?.closed);
  const operate = async (op: ProcedureOp) => {
    o.steps?.push(op);
    const r = await step(t, op);
    expect(msgsOf(r, "error"), JSON.stringify(op)).toEqual([]);
  };
  const reply = async (m: TeamMessage, kind: "readback" | "confirm" | "report", text?: string) => {
    const r = await t.session.run({ type: "team", action: "reply", message: m.id, kind, ...(text ? { text } : {}) });
    expect(msgsOf(r, "error"), `${kind} to ${m.id}`).toEqual([]);
  };
  for (let i = 0; i < (o.rounds ?? 500) && !until(t); i++) {
    if (o.each) await o.each(t);
    const fresh = toLearner(t).filter((m) => !seen.has(m.id));
    for (const m of fresh) seen.add(m.id);
    let acted = false;
    for (const m of fresh) {
      if (o.ignore?.(m)) continue;
      if (m.kind === "request" && (m.about.field || m.about.need)) {
        asked.set(m.thread, m);
        await reply(m, "readback");
        acted = true;
      } else if (m.kind === "request" && m.about.callout) {
        await reply(m, "confirm", "Go on.");
        acted = true;
      } else if (m.kind === "confirm" && asked.has(m.thread)) {
        const a = asked.get(m.thread)!;
        const f = a.about.field;
        if (!f) await o.item!(t, a);
        else {
          const ports = t.session.state.procedure!.ports;
          const camera = ports.find((p) => p.role === "camera")!.site;
          if (f.op === "camera") await operate(ports.find((p) => p.site === (f.port ?? camera))?.instrument ? { op: "hand-over", port: f.port ?? camera, to: me } : { op: "insert", port: f.port ?? camera, instrument: "laparoscope" });
          if (f.op === "aim") await operate({ op: "aim", port: camera, at: f.region! });
          if (f.op === "aim" && f.zoom) await operate({ op: "zoom", port: camera, level: f.zoom });
          if (f.op === "zoom") await operate({ op: "zoom", port: camera, level: f.zoom! });
          if (f.op === "pass") await operate({ op: "pass", instrument: f.instrument! });
          if (f.op === "traction") {
            if (ports.find((p) => p.site === f.port)?.holder !== me) await operate({ op: "hand-over", port: f.port!, to: me });
            await operate({ op: "retract", port: f.port!, structure: f.structure!, direction: f.direction!, force: f.force ?? "firm" });
          }
        }
        await reply(m, "report", "Done.");
        acted = true;
      }
    }
    if (!acted) {
      const r = await t.session.run({ type: "team", action: "step" });
      expect(msgsOf(r, "error")).toEqual([]);
    }
  }
}

/** The team's rounds with the learner doing nothing at all. */
async function idle(t: TestSession, o: { until?: (t: TestSession) => boolean; rounds?: number } = {}): Promise<void> {
  const until = o.until ?? ((x: TestSession) => !!x.session.state.procedure?.closed);
  for (let i = 0; i < (o.rounds ?? 600) && !until(t); i++) {
    const r = await t.session.run({ type: "team", action: "step" });
    expect(msgsOf(r, "error")).toEqual([]);
  }
}

const said = (events: readonly AgentEvent[]) => [...msgsOf(events, "error").map((e) => e.message), ...msgsOf(events, "warning").map((w) => w.message)];

describe("Case 126 in OR 7 · the learner's places in the care team", () => {
  it("the places are offered and refused as the team allows: the surgeon's by default, the first assistant's and the scrub nurse's in the reported team, the second assistant's only with three surgeons — and then not the first assistant's, nothing in the operation being asked of it —; refused, saying why in the learner's words, for a place the team lacks, a member on a break, a place with no part, an anatomical variant or clinical mode; no demonstration in a place", async () => {
    const { caseDef } = await content();
    expect(seatsOf(caseDef)).toEqual(["surgeon", "first-assistant", "scrub-nurse"]);
    // with three surgeons the second assistant holds the camera and the reference has no assist port: nothing in the
    // operation is asked of the first assistant, so the place is not offered with that line-up
    expect(seatsOf(caseDef, { lineup: "three-surgeons" })).toEqual(["surgeon", "second-assistant", "scrub-nurse"]);
    expect(seatsOf(caseDef, { teamScenario: "scrub-on-break" })).toEqual(["surgeon", "first-assistant"]);
    // by default — and in the surgeon's place — the learner operates from the beginning of the case, as always
    for (const start of [{}, { seat: "surgeon" }, { seat: "surgeon", variant: "hostile-triangle" }, { lineup: "three-surgeons" }]) {
      const t = await session();
      expect(said(await begin(t, start)), JSON.stringify(start)).toEqual([]);
      expect(t.session.state, JSON.stringify(start)).toMatchObject({ started: true, phase: "assessment" });
      expect(t.session.state.seat).toBeUndefined();
      await t.session.close();
    }
    // a place in the team joins at the operation, in its member's body; the member stands by, Dr Ito operating
    const places: [Record<string, unknown>, string][] = [
      [{ seat: "first-assistant" }, "or-7-assistant"],
      [{ seat: "scrub-nurse" }, "or-7.scrub-nurse"],
      [{ seat: "second-assistant", lineup: "three-surgeons" }, "or-7-camera"],
      [{ seat: "first-assistant", team: "scrub-on-break" }, "or-7-assistant"],
    ];
    for (const [start, member] of places) {
      const t = await inPlace(start);
      expect(t.session.state.phase, JSON.stringify(start)).toBe("operation");
      expect(refOfBody(caseDef, t.session.state, PRIMARY_ACTOR), JSON.stringify(start)).toBe(member);
      expect(t.session.staffStates().find((x) => x.actorId === `staff:${member}`), JSON.stringify(start)).toMatchObject({ standingBy: true });
      await t.session.close();
    }
    // refused, saying why in the learner's words alone — the engine's English stays in its event — in both languages;
    // nothing started
    const refusals: [Record<string, unknown>, string, string][] = [
      [
        { seat: "second-assistant" },
        "Not possible: The case's own team has no second assistant: choose the line-up “Three surgeons: a second assistant holds the camera” to take that place.",
        "无法执行：病例原有团队中没有第二助手：选择团队配置“三名医生：二助扶镜”才能担任该岗位。",
      ],
      [
        { seat: "scrub-nurse", team: "scrub-on-break" },
        "Not possible: Nurse Lim (scrub) is not here in this encounter: the scrub nurse's place is not offered.",
        "无法执行：本次接诊中林护士（洗手）不在场：不提供洗手护士岗位。",
      ],
      [
        { seat: "first-assistant", variant: "hostile-triangle" },
        "Not possible: The first assistant's place is offered with the case's own anatomy only, not with an anatomical variant.",
        "无法执行：第一助手岗位只在本病例原有解剖下提供，解剖变异时不提供。",
      ],
      [
        { seat: "first-assistant", lineup: "three-surgeons" },
        "Not possible: With the line-up “Three surgeons: a second assistant holds the camera”, nothing in this operation is asked of the first assistant: choose the case's own team to take that place.",
        "无法执行：团队配置“三名医生：二助扶镜”下，本手术中没有需要第一助手做的事：选择病例原有团队才能担任该岗位。",
      ],
    ];
    for (const [start, en, zh] of refusals) {
      for (const [locale, words] of [["en", en], ["zh-CN", zh]] as const) {
        const t = await session({ locale });
        expect(said(await begin(t, start)), `${locale} ${JSON.stringify(start)}`).toEqual([words]);
        expect(t.session.state.started).toBe(false);
        await t.session.close();
      }
    }
    // clinical mode: a place needs the team at the table
    for (const [locale, words] of [
      ["en", "Action not permitted: the first assistant's place in the team needs in-world mode: the team works at the table with their own hands."],
      ["zh-CN", "操作不被允许：团队中的第一助手岗位需要实景模式：团队成员要在手术台旁亲手操作。"],
    ] as const) {
      const t = await session({ locale, embodiment: "clinical" });
      const r = await begin(t, { seat: "first-assistant" });
      expect(msgsOf(r, "error")).toEqual([expect.objectContaining({ code: "not_embodied", message: words })]);
      expect(t.session.state.started).toBe(false);
      await t.session.close();
    }
    // the demonstration works the case as the operating surgeon: refused in a place, nothing done
    for (const [locale, words] of [
      ["en", "Action not permitted: The demonstration works the case as the operating surgeon: it does not run while you hold the first assistant's place."],
      ["zh-CN", "操作不被允许：示范接诊是以主刀医生的身份完成病例：你担任第一助手岗位时不能使用。"],
    ] as const) {
      const t = await inPlace({ seat: "first-assistant" }, { locale });
      await t.session.run({ type: "team", action: "pause" });
      const before = t.session.state.seq;
      const r = await t.session.run({ type: "autopilot", maxTurns: 3 });
      expect(msgsOf(r, "error")).toEqual([expect.objectContaining({ code: "permission_denied", message: words })]);
      expect(t.session.state.seq).toBe(before);
      await t.session.close();
    }
  }, 120_000);

  it("the first assistant (Dr Mori's place): joined at the operation while Dr Ito operates and Nurse Lim passes; the camera is asked of the learner, and port B's traction only once they hold the port and let it go; a request left unanswered asked again and then done by Dr Ito; dissection refused before any approval, in English and in Chinese; saved and resumed as it was; leaving the table drops both ports and Dr Ito goes on; closed with the count settled", async () => {
    const { caseDef } = await content();
    const t = await inPlace({ seat: "first-assistant", team: "needle-holder" });
    // joined at the operation: the learner's body is Dr Mori's place, Dr Mori stands by, Dr Ito operates
    expect(t.session.state.phase).toBe("operation");
    expect(refOfBody(caseDef, t.session.state, PRIMARY_ACTOR)).toBe("or-7-assistant");
    expect(t.session.staffStates().find((s) => s.actorId === MORI)).toMatchObject({ standingBy: true });
    // the camera is the learner's: asked first, in both languages
    const steps: ProcedureOp[] = [];
    await play(t, { until: past(6), steps });
    const camera = toLearner(t).find((m) => m.kind === "request")!;
    expect(camera).toMatchObject({ from: ITO, about: { field: { op: "camera", port: "A" } }, text: { en: "The first assistant (you), take the camera, please.", "zh-CN": "第一助手（你），请扶镜。" } });
    expect(steps).toEqual([{ op: "hand-over", port: "A", to: "or-7-assistant" }]);
    // port B is a working port Dr Ito pulls himself: its traction is not asked of the first assistant
    expect(requests(t)).toEqual(["The first assistant (you), take the camera, please."]);
    // port B taken from Dr Ito with its traction, then let go: before his next dissection he asks the learner for it
    expect(said(await step(t, { op: "hand-over", port: "B", to: "or-7-assistant" }))).toEqual([]);
    expect(said(await step(t, { op: "release", structure: "gallbladder-infundibulum" }))).toEqual([]);
    expect(t.session.state.procedure!.retractions).toEqual({});
    await play(t, { until: past(8), steps });
    expect(requests(t).at(-1)).toBe("The first assistant (you), please hold the grasper in port B, pulling the neck (infundibulum) of the gallbladder to the patient's left and caudally.");
    expect(steps.at(-1)).toEqual(LATERAL);
    expect(t.session.state.procedure!.retractions["gallbladder-infundibulum"]).toMatchObject({ port: "B", force: "firm" });
    // the safety pause's view: closer before it, wider after — the camera the learner's throughout
    await play(t, { until: past(20), steps });
    expect(requests(t).slice(2)).toEqual(["The first assistant (you), camera on the hepatocystic triangle, close up, please.", "The first assistant (you), wider, please."]);
    // Nurse Lim, not the learner, handed Dr Ito the needle holder the circulating nurse asked for
    const handed = t.session.team()!.state.receipts.filter((r) => r.operation === "hand_over" && r.target === NEEDLE_HOLDER);
    expect(handed).toEqual(expect.arrayContaining([expect.objectContaining({ actor: LIM, recipient: ITO, outcome: "completed" })]));
    expect(handed.some((r) => r.actor === PRIMARY_ACTOR)).toBe(false);
    expect(requests(t).some((r) => /pass|递/u.test(r))).toBe(false);
    // saved and resumed: the place, the holders, the camera and the traction as they were
    const field = (x: TestSession) => {
      const p = x.session.state.procedure!;
      return { seat: x.session.state.seat, ports: p.ports.map((q) => [q.site, q.instrument ?? null, q.holder ?? null]), camera: p.camera, retractions: p.retractions, refs: p.refs, body: x.session.world()!.actor(PRIMARY_ACTOR)!.pose };
    };
    // (port C emptied by Dr Ito's step 20, the dissector out after the pause)
    expect(field(t)).toMatchObject({ seat: "first-assistant", ports: [["A", "laparoscope", "or-7-assistant"], ["B", "grasper", "or-7-assistant"], ["C", null, null]], camera: { at: "hepatocystic-triangle", zoom: "wide" } });
    const saved = JSON.parse(JSON.stringify(t.session.snapshot()));
    const before = field(t);
    await t.session.close();
    const r = await session({}, { resume: { sessionId: saved.sessionId, actions: saved.actions, messages: saved.messages, dialogue: saved.dialogue }, embodied: { snapshot: saved.world, team: saved.team } });
    expect(field(r)).toEqual(before);
    expect(refOfBody(caseDef, r.session.state, PRIMARY_ACTOR)).toBe("or-7-assistant");
    // the learner leaves the table: both ports drop from their hands, the traction with them
    const away = await act(r, "navigate", { goal: { kind: "interact", id: "eq:or-7.checklist" } });
    expect(away.status, away.message).toBe("completed");
    const p = () => r.session.state.procedure!;
    expect(p().ports.map((q) => [q.site, q.holder ?? null])).toEqual([["A", null], ["B", null], ["C", null]]);
    expect(p().retractions).toEqual({});
    // Dr Ito goes on without them: port B pulled again by himself before his next step on tissue, the camera worked by himself
    const asked = requests(r).length;
    await idle(r);
    seenThrough(r);
    expect(requests(r).length).toBe(asked);
    const after = standInRefs(r).filter((x) => !before.refs!.includes(x));
    const repull = after.find((x) => /^standin:\d+:retract:\d+$/u.test(x));
    expect(repull, after.join(" ")).toBeDefined();
    expect(after.indexOf(repull!)).toBeLessThan(after.indexOf(repull!.split(":").slice(0, 2).join(":")));
    expect(after.some((x) => /^standin:\d+:(aim|zoom):\d+$/u.test(x)), after.join(" ")).toBe(true);
    // closed on the count settled — Nurse Lim's, at closure
    expect(closingCount(r)).toEqual([{ staff: "or-7.scrub-nurse", stage: "closing" }]);
    await r.session.close();
    // dissection is the operating surgeon's: refused NOT_AUTHORIZED before any approval is asked, in English and in
    // Chinese — while what the place may do (taking port B) is asked for as every operative step is in that mode
    for (const [locale, words, lead] of [
      ["en", "You are the first assistant: dissection is the operating surgeon's.", "Your place: first assistant (id or-7-assistant); your controls: Camera, Traction, Suction."],
      ["zh-CN", "你是第一助手：分离由主刀完成。", "你的岗位：第一助手（编号 or-7-assistant）；你的分工权限：扶镜、牵引显露、吸引。"],
    ] as const) {
      const t = await inPlace({ seat: "first-assistant" }, { locale, approvalMode: "default", permissions: { ask: ["operate"] } });
      const approvals: string[] = [];
      t.session.subscribe((e) => {
        if (e.msg.type !== "approval_request") return;
        approvals.push(e.msg.summary);
        t.session.submit({ type: "approval_response", requestId: e.msg.requestId, decision: "approved" });
      });
      await play(t, { until: past(5) });
      // the field shows the learner their place
      const look = await t.session.run({ type: "external_tool_call", callId: `look-${locale}`, tool: "observe_field", args: {} });
      expect(msgsOf(look, "tool_call_end").find((m) => m.callId === `look-${locale}`)!.output).toContain(lead);
      // (the team paused: nothing of theirs moves the field while the learner's own step is looked at)
      expect(said(await t.session.run({ type: "team", action: "pause" }))).toEqual([]);
      const asked = approvals.length;
      const steps = t.session.state.procedure!.counters.steps;
      const refused = await step(t, DISSECT);
      expect(msgsOf(refused, "error"), locale).toEqual([expect.objectContaining({ code: "NOT_AUTHORIZED", message: words })]);
      expect(approvals.length, locale).toBe(asked);
      expect(t.session.state.procedure!.counters.steps, locale).toBe(steps);
      // taking port B is the place's: asked for as every operative step is in this mode, then done
      expect(said(await step(t, { op: "hand-over", port: "B", to: "or-7-assistant" })), locale).toEqual([]);
      expect(approvals.length, locale).toBe(asked + 1);
      expect(t.session.state.procedure!.ports.find((x) => x.site === "B")!.holder, locale).toBe("or-7-assistant");
      await t.session.close();
    }
    // the camera asked and never taken: asked again, then given up — "No — not now." — and Dr Ito works it himself
    const u = await inPlace({ seat: "first-assistant" });
    await idle(u, { until: (x) => toLearner(x).some((m) => m.kind === "decline") });
    expect(toLearner(u).map((m) => [m.from, m.kind, m.text.en, m.text["zh-CN"]])).toEqual([
      [ITO, "request", "The first assistant (you), take the camera, please.", "第一助手（你），请扶镜。"],
      [ITO, "request", "The first assistant (you), take the camera, please.", "第一助手（你），请扶镜。"],
      [ITO, "decline", "No — not now.", "先不用。"],
    ]);
    await idle(u);
    seenThrough(u);
    expect(u.session.state.procedure!.stepsBy?.operator).toMatchObject({ aim: 2, zoom: 2 });
    expect(u.session.state.procedure!.stepsBy?.colleagues ?? {}).toEqual({});
    await u.session.close();
  }, 600_000);

  it("the second assistant (three surgeons, Dr Okafor's place): the camera taken and aimed on request — closer for the safety pause, wider after —; 'wider' ignored, Dr Ito takes the camera back; nothing worked off the picture, and a step off the camera's aim is counted", async () => {
    const t = await inPlace({ seat: "second-assistant", lineup: "three-surgeons", team: "count-correct" });
    expect(refOfBody(t.session.caseDef, t.session.state, PRIMARY_ACTOR)).toBe("or-7-camera");
    const steps: ProcedureOp[] = [];
    await play(t, { steps });
    seenThrough(t);
    expect(requests(t)).toEqual([
      "The second assistant (you), take the camera, please.",
      "The second assistant (you), camera on the hepatocystic triangle, close up, please.",
      "The second assistant (you), wider, please.",
      "The second assistant (you), camera on the rest of the gallbladder bed, please.",
    ]);
    expect(steps).toEqual([
      { op: "hand-over", port: "A", to: "or-7-camera" },
      { op: "aim", port: "A", at: "hepatocystic-triangle" },
      { op: "zoom", port: "A", level: "close" },
      { op: "zoom", port: "A", level: "wide" },
      { op: "aim", port: "A", at: "gallbladder-bed" },
    ]);
    // the camera the learner's throughout: Dr Ito never worked it; nothing worked off the picture
    const p = t.session.state.procedure!;
    expect(p.stepsBy?.operator).not.toHaveProperty("aim");
    expect(p.stepsBy?.operator).not.toHaveProperty("zoom");
    expect(p.counters.offView ?? 0).toBe(0);
    // Dr Mori, the first assistant beside them, was asked for nothing
    expect(t.session.team()!.state.messages.filter((m) => m.to === MORI && m.kind === "request")).toEqual([]);
    await t.session.close();
    // "wider" not answered: asked again, given up, and Dr Ito takes the camera back to widen it himself
    const u = await inPlace({ seat: "second-assistant", lineup: "three-surgeons", team: "count-correct" });
    await play(u, { ignore: (m) => m.about.field?.op === "zoom" && m.about.field.zoom === "wide" });
    seenThrough(u);
    const wider = toLearner(u).filter((m) => m.about.field?.zoom === "wide" || m.text.en === "I'll take port A.");
    expect(wider.map((m) => [m.kind, m.text.en])).toEqual([
      ["request", "The second assistant (you), wider, please."],
      ["request", "The second assistant (you), wider, please."],
      ["decline", "No — not now."],
      ["notice", "I'll take port A."],
    ]);
    expect(standInRefs(u)).toEqual(expect.arrayContaining(["standin:20:take:1", "standin:20:zoom:1"]));
    await u.session.close();
    // offView: a step of the operator's off the camera's aim is counted by the field, and the place's item reads it —
    // the camera aimed at the gallbladder bed while the triangle is dissected (core, the place joined as a session joins it)
    const { caseDef } = await content();
    let s = reduce(caseDef, createSession(caseDef), { type: "start", seat: "second-assistant", lineup: "three-surgeons" }).state;
    const ops = caseDef.solution.filter((a) => a.type === "operate").map((a) => (a as Extract<ClinicalAction, { type: "operate" }>).op);
    const apply = (a: ClinicalAction) => {
      const r = reduce(caseDef, s, a);
      expect(r.rejected, JSON.stringify(a)).toBeUndefined();
      s = r.state;
    };
    for (const op of ops.slice(0, 6)) apply({ type: "operate", op });
    apply({ type: "operate", actor: "or-7-camera", op: { op: "hand-over", port: "A", to: "or-7-camera" } } as ClinicalAction);
    apply({ type: "operate", actor: "or-7-camera", op: { op: "aim", port: "A", at: "gallbladder-bed" } } as ClinicalAction);
    for (let k = 1; k <= 4; k++) {
      apply({ type: "operate", op: DISSECT });
      expect(s.procedure!.counters.offView).toBe(k);
      expect(rubricOf(s, ["r-sa-in-view"])["r-sa-in-view"]).toEqual({ met: k <= 3, scored: true });
    }
  }, 300_000);

  it("the scrub nurse (Nurse Lim's place): every instrument Dr Ito puts in is asked for and passed by the learner; the needle holder the circulating nurse asks for is read back and handed to Dr Ito; the count is the learner's to say; a port and the wound are refused", async () => {
    const t = await inPlace({ seat: "scrub-nurse", team: "needle-holder" });
    expect(refOfBody(t.session.caseDef, t.session.state, PRIMARY_ACTOR)).toBe("or-7.scrub-nurse");
    const steps: ProcedureOp[] = [];
    const refusals: string[] = [];
    let counted = false;
    await play(t, {
      steps,
      // the circulating nurse's request, confirmed: the needle holder fetched, handed to Dr Ito, and back to the table
      item: async (x, asked) => {
        expect(asked).toMatchObject({ from: CIRCULATOR, about: { item: "sc-needle-holder", for: ITO }, text: { en: "The scrub nurse (you), please pass a needle holder to the surgeon.", "zh-CN": "洗手护士（你），请把持针器递给术者。" } });
        for (const [operation, extra] of [
          ["navigate", { goal: { kind: "interact", id: NEEDLE_HOLDER } }],
          ["pick_up", { targetId: NEEDLE_HOLDER }],
          // (within arm's reach of him where he stands at the table, as a hand-over needs: interacting with a person is
          // talking range)
          ["navigate", { goal: { kind: "entity", id: ITO, range: 1 } }],
          ["hand_over", { targetId: NEEDLE_HOLDER, parameters: { to: ITO } }],
          ["navigate", { goal: { kind: "interact", id: patientId(x) } }],
        ] as const) {
          const r = await act(x, operation, extra);
          expect(r.status, `${operation}: ${r.message}`).toBe("completed");
        }
        expect(x.session.world()!.actor(ITO)!.holding).toContain(NEEDLE_HOLDER);
      },
      each: async (x) => {
        // once the scope is in: a port is the camera holder's, the wound the surgeons' — never the scrub nurse's
        if (!refusals.length && x.session.state.procedure?.ports.find((q) => q.site === "A")?.instrument === "laparoscope") {
          for (const op of [{ op: "hand-over", port: "A", to: "or-7.scrub-nurse" }, LATERAL]) {
            const refused = await step(x, op);
            expect(msgsOf(refused, "error"), JSON.stringify(op)).toEqual([expect.objectContaining({ code: "NOT_AUTHORIZED" })]);
            refusals.push(msgsOf(refused, "error")[0]!.message);
          }
          const wound = await act(x, "search", { targetId: patientId(x) });
          expect(wound).toMatchObject({ status: "failed", errorCode: "NOT_AUTHORIZED" });
          refusals.push(wound.message);
        }
        // asked for the count at closure: said by the learner (`team count`)
        if (!counted && toLearner(x).some((m) => m.kind === "request" && m.about.item === "sc-gauze-swab")) {
          counted = true;
          expect(said(await x.session.run({ type: "team", action: "count" }))).toEqual([]);
        }
      },
    });
    seenThrough(t);
    // every instrument Dr Ito put in, asked for and passed by the learner first, in order
    const inserted = t.session.caseDef.solution.flatMap((a) => (a.type === "operate" && a.op.op === "insert" ? [a.op.instrument] : []));
    expect(steps).toEqual(inserted.map((instrument) => ({ op: "pass", instrument })));
    expect([...new Set(toLearner(t).filter((m) => m.kind === "request" && m.about.field?.op === "pass").map((m) => m.about.field!.instrument))]).toEqual(inserted);
    expect(toLearner(t).find((m) => m.about.field?.instrument === "maryland")!.text).toEqual({ en: "The scrub nurse (you), Maryland dissector, please.", "zh-CN": "洗手护士（你），请递Maryland 分离钳。" });
    expect(t.session.state.procedure!.passed ?? []).toEqual([]);
    // the needle holder: the circulating nurse saw it in Dr Ito's hand and said so
    expect(t.session.team()!.state.tasks.find((k) => k.kind === "supply")).toMatchObject({ status: "done", verified: true, owner: CIRCULATOR, assignee: PRIMARY_ACTOR });
    expect(t.session.team()!.state.messages.some((m) => m.from === CIRCULATOR && m.text.en === "The surgeon has the needle holder.")).toBe(true);
    // the count asked of the learner and said by them, in the scrub nurse's name
    expect(toLearner(t).filter((m) => m.about.item === "sc-gauze-swab").map((m) => m.text.en)).toEqual(["The scrub nurse (you), count the swabs, please — I'll close once the count is settled."]);
    expect(closingCount(t)).toEqual([{ staff: "or-7.scrub-nurse", stage: "closing" }]);
    // the refusals, in the learner's words
    expect(refusals).toEqual([
      "You do not hold the Camera control that this needs.",
      "You do not hold the Traction control that this needs.",
      "Checking the wound during the operation needs Traction, held by the operating surgeon, first assistant: you are the scrub nurse.",
    ]);
    await t.session.close();
  }, 300_000);

  it("delegation at the table goes by control and by position: the anaesthetist is refused traction; 'first assistant' and '一助' name Dr Mori; the camera goes to Dr Mori with two surgeons and to Dr Okafor with three; a request the operating surgeon asks of the team closes its loop", async () => {
    /** The operating surgeon's session at the table: the reference brought to the operation, the three ports in. */
    const atTheTable = async (start: Record<string, unknown>) => {
      const t = await session();
      expect(said(await begin(t, start))).toEqual([]);
      const c = t.session.caseDef;
      const first = c.solution.findIndex((x) => x.type === "operate");
      for (const a of c.solution.slice(1, first + 5)) expect(t.session.dispatch({ ...a, by: "system" } as ClinicalAction).rejected).toBeUndefined();
      expect((await act(t, "navigate", { goal: { kind: "interact", id: patientId(t) } })).status).toBe("completed");
      return t;
    };
    const delegate = async (t: TestSession, args: Record<string, unknown>) => {
      const callId = `d-${++seq}`;
      const events = await t.session.run({ type: "external_tool_call", callId, tool: "delegate_task", args, allowBypass: true } as never);
      const end = msgsOf(events, "tool_call_end").find((m) => m.callId === callId)!;
      return { delegation: (end.data as { delegation: Record<string, unknown> }).delegation, text: end.output };
    };
    const t = await atTheTable({});
    const tanaka = t.session.world()!.actor("staff:or-7.anaesthetist")!.pose;
    const refused = await delegate(t, { role: "anaesthetist", task: "hold_traction", params: { port: "B" } });
    expect(refused.delegation).toMatchObject({ status: "failed", message: "not-authorized" });
    expect(refused.delegation.refusal).toBe(
      "Dr Tanaka (anaesthesia) (anaesthetist) cannot be asked to take an instrument in a port and keep its traction: it needs the Traction control, which the anaesthetist does not hold here. In this team the Traction control is held by Dr Mori (assistant surgeon) (first assistant).",
    );
    expect(t.session.world()!.actor("staff:or-7.anaesthetist")!.pose).toEqual(tanaka);
    for (const role of ["first assistant", "一助"]) {
      const held = await delegate(t, { role, task: "hold_traction", params: { port: "B" } });
      expect(held.delegation, role).toMatchObject({ staffId: MORI, status: "completed" });
      expect(held.text).toContain("Dr Mori (assistant surgeon) has the grasper in port B and keeps its traction.");
      expect((await delegate(t, { role, task: "release_traction" })).delegation, role).toMatchObject({ staffId: MORI, status: "completed" });
    }
    const two = await delegate(t, { role: "attending", task: "hold_camera" });
    expect(two.delegation).toMatchObject({ staffId: MORI, status: "completed" });
    expect(two.text).toContain("Dr Mori (assistant surgeon) has the camera in port A.");
    await t.session.close();
    const three = await atTheTable({ lineup: "three-surgeons" });
    const third = await delegate(three, { role: "attending", task: "hold_camera" });
    expect(third.delegation).toMatchObject({ staffId: OKAFOR, status: "completed" });
    expect(third.text).toContain("Dr Okafor (second assistant) has the camera in port A.");
    await three.session.close();
    // the operating surgeon asks the first assistant for traction: request, read-back, confirmation, done, report
    const asker = await atTheTable({});
    const earlier = asker.session.team()!.state.messages.length;
    const ask = await asker.session.run({ type: "team", action: "ask", to: "or-7-assistant", field: { op: "traction", port: "B", structure: "gallbladder-infundibulum", direction: ["patient-left", "caudal"] } } as never);
    expect(msgsOf(ask, "error")).toEqual([]);
    const thread = () => asker.session.team()!.state.messages.slice(earlier);
    const loop = () => thread().map((m) => [m.from, m.to, m.kind, m.text.en]);
    expect(loop()).toEqual([
      [PRIMARY_ACTOR, MORI, "request", "Dr Mori (assistant surgeon), please hold the grasper in port B, pulling the neck (infundibulum) of the gallbladder to the patient's left and caudally."],
      [MORI, PRIMARY_ACTOR, "readback", "The grasper in port B, pulling the neck (infundibulum) of the gallbladder to the patient's left and caudally — confirm?"],
    ]);
    const [request, readback] = thread();
    expect(request!.text["zh-CN"]).toBe("森医生（助手），请拉住 B 孔的抓钳，把胆囊颈（漏斗部）向患者左侧、尾侧牵拉。");
    expect(readback!.text["zh-CN"]).toBe("B 孔的抓钳，把胆囊颈（漏斗部）向患者左侧、尾侧牵拉——确认吗？");
    expect(msgsOf(await asker.session.run({ type: "team", action: "reply", message: readback!.id, kind: "confirm" }), "error")).toEqual([]);
    expect(msgsOf(await asker.session.run({ type: "team", action: "run" }), "error")).toEqual([]);
    expect(loop().slice(2).map(([from, to, kind]) => [from, to, kind])).toEqual([
      [PRIMARY_ACTOR, MORI, "confirm"],
      [MORI, PRIMARY_ACTOR, "report"],
    ]);
    expect(thread()[3]!.text.en).toBe("Holding.");
    expect(asker.session.state.procedure!.ports.find((p) => p.site === "B")!.holder).toBe("or-7-assistant");
    expect(asker.session.state.procedure!.retractions["gallbladder-infundibulum"]).toMatchObject({ port: "B" });
    await asker.session.close();
  }, 300_000);

  it("the operating surgeon's place is the encounter as before: the reference replayed with no place and with seat 'surgeon' gives the same field, for the base anatomy and every variant", async () => {
    const { caseDef } = await content();
    const suite = `${ROOT}/content/operative/case126-v1`;
    const trajectories = new Map<string, Record<string, unknown>[]>();
    for (const f of readdirSync(suite).filter((x) => x.endsWith(".json"))) {
      const sc = JSON.parse(readFileSync(`${suite}/${f}`, "utf8")) as { reference: Record<string, Record<string, unknown>[]> };
      for (const [v, ops] of Object.entries(sc.reference)) trajectories.set(v, ops);
    }
    const variants = (caseDef.procedure!.variants ?? []).map((v) => v.id);
    expect(variants.length).toBe(5);
    const first = caseDef.solution.findIndex((a) => a.type === "operate");
    const close = caseDef.solution.findIndex((a) => a.type === "operate" && a.op.op === "close");
    /** A path replayed from a start: each step's `@structure` handle resolved as the operative runner does; the end state. */
    const replay = (start: ClinicalAction, ops: readonly Record<string, unknown>[]): SessionState => {
      let s = reduce(caseDef, createSession(caseDef), start).state;
      for (const a of caseDef.solution.slice(1, first)) s = reduce(caseDef, s, a).state;
      for (const raw of ops) {
        const op = { ...raw };
        if (typeof op.handle === "string" && op.handle.startsWith("@")) op.handle = s.procedure!.handles.find((h) => h.structure === (op.handle as string).slice(1))!.handle;
        const r = reduce(caseDef, s, { type: "operate", op } as ClinicalAction);
        expect(r.rejected, JSON.stringify(op)).toBeUndefined();
        s = r.state;
      }
      for (const a of caseDef.solution.slice(close + 1)) s = reduce(caseDef, s, a).state;
      return s;
    };
    for (const v of ["reference", ...variants]) {
      const ops = trajectories.get(v)!;
      expect(ops, v).toBeTruthy();
      const variant = v === "reference" ? {} : { variant: v };
      const none = replay({ type: "start", ...variant } as ClinicalAction, ops);
      const surgeon = replay({ type: "start", seat: "surgeon", ...variant } as ClinicalAction, ops);
      expect(surgeon.seat, v).toBeUndefined();
      expect(surgeon.procedure, v).toEqual(none.procedure);
      expect(none.procedure, v).toMatchObject({ closed: true, unsafe: [], injuries: [] });
      expect(none.finished, v).toBe(true);
      // the surgeon's rubric as before: the places' items are not scored in it
      const report = assess(caseDef, surgeon);
      expect(report.rubric.filter((r) => r.id.startsWith("r-fa-") || r.id.startsWith("r-sa-") || r.id.startsWith("r-sn-")).every((r) => r.scored === false), v).toBe(true);
      expect(report.score, v).toEqual(assess(caseDef, none).score);
    }
    // the reference operation itself, through the session's own path: the start with seat 'surgeon' is the learner as always
    const plain = await session();
    const seated = await session();
    expect(said(await begin(plain, {}))).toEqual([]);
    expect(said(await begin(seated, { seat: "surgeon" }))).toEqual([]);
    for (const t of [plain, seated]) for (const a of caseDef.solution.slice(1, close + 1)) expect(t.session.dispatch({ ...a, by: "system" } as ClinicalAction).rejected, a.type).toBeUndefined();
    expect(plain.session.state.procedure).toMatchObject({ closed: true, specimen: "extracted" });
    expect(seated.session.state.procedure).toEqual(plain.session.state.procedure);
    expect(seated.session.state.seat).toBeUndefined();
    await plain.session.close();
    await seated.session.close();
  }, 300_000);

  it("each place's rubric items credit the place's own part: a learner who does nothing earns none of them, one who does what the place is asked earns every item scored in it; with three surgeons nothing is asked of the first assistant, so that place is not offered, and with a swab gone the scrub nurse's count is not scored", async () => {
    const FA = ["r-fa-camera", "r-fa-camera-kept"];
    const SA = ["r-sa-camera", "r-sa-camera-kept", "r-sa-in-view", "r-sa-in-frame", "r-sa-scope-kept"];
    const SN = ["r-sn-passes", "r-sn-count"];
    const all = (ids: readonly string[], met: boolean, scored = true) => Object.fromEntries(ids.map((id) => [id, { met, scored }]));
    const score = (t: TestSession) => assess(t.session.caseDef, t.session.state).score;
    // the place's items are all its rubric: nothing the first assistant does in the field is listed for another place
    expect(cached!.caseDef.rubric.filter((r) => r.seats?.includes("first-assistant")).map((r) => r.id)).toEqual(FA);
    // the first assistant: the camera, as asked — nothing else is asked of the place (Dr Ito pulls port B himself)
    const fa = await inPlace({ seat: "first-assistant", team: "count-correct" });
    await play(fa);
    seenThrough(fa);
    const askedOf = toLearner(fa).filter((m) => m.kind === "request").map((m) => m.about.field?.op);
    expect(askedOf.length).toBeGreaterThan(0);
    expect(askedOf.filter((op) => !["camera", "aim", "zoom"].includes(op ?? "")), requests(fa).join(" | ")).toEqual([]);
    expect(fa.session.state.procedure!.stepsBy?.colleagues?.["or-7-assistant"]?.retract ?? 0).toBe(0);
    expect(rubricOf(fa, FA)).toEqual(all(FA, true));
    expect(score(fa).percent).toBe(100);
    await fa.session.close();
    const faIdle = await inPlace({ seat: "first-assistant", team: "count-correct" });
    await idle(faIdle);
    seenThrough(faIdle);
    expect(rubricOf(faIdle, FA)).toEqual(all(FA, false));
    expect(score(faIdle).percent).toBe(0);
    await faIdle.session.close();
    // with three surgeons the camera is the second assistant's and the reference has no assist port to hand on: nothing
    // is asked of the first assistant, so the place is not offered there — in no team scenario — and its start is refused
    for (const teamScenario of [undefined, ...cached!.caseDef.team!.scenarios.map((x) => x.id)]) {
      expect(seatsOf(cached!.caseDef, { lineup: "three-surgeons", ...(teamScenario ? { teamScenario } : {}) }), teamScenario).not.toContain("first-assistant");
    }
    const fa3 = await session();
    expect(said(await begin(fa3, { seat: "first-assistant", lineup: "three-surgeons", team: "count-correct" }))).toEqual([
      "Not possible: With the line-up “Three surgeons: a second assistant holds the camera”, nothing in this operation is asked of the first assistant: choose the case's own team to take that place.",
    ]);
    expect(fa3.session.state.started).toBe(false);
    await fa3.session.close();
    // the second assistant: the camera as asked
    const sa = await inPlace({ seat: "second-assistant", lineup: "three-surgeons", team: "count-correct" });
    await play(sa);
    expect(rubricOf(sa, SA)).toEqual(all(SA, true));
    expect(score(sa).percent).toBe(100);
    await sa.session.close();
    const saIdle = await inPlace({ seat: "second-assistant", lineup: "three-surgeons", team: "count-correct" });
    await idle(saIdle);
    seenThrough(saIdle);
    expect(rubricOf(saIdle, SA)).toEqual(all(SA, false));
    await saIdle.session.close();
    // the scrub nurse: the passes and the count, said by the learner each time it is asked of them
    const counting = () => {
      const answered = new Set<string>();
      return async (x: TestSession) => {
        for (const m of toLearner(x).filter((q) => q.kind === "request" && q.about.item === "sc-gauze-swab" && !answered.has(q.id))) {
          answered.add(m.id);
          expect(said(await x.session.run({ type: "team", action: "count" }))).toEqual([]);
        }
      };
    };
    const sn = await inPlace({ seat: "scrub-nurse", team: "count-correct" });
    await play(sn, { each: counting() });
    seenThrough(sn);
    expect(rubricOf(sn, SN)).toEqual(all(SN, true));
    expect(score(sn).percent).toBe(100);
    await sn.session.close();
    // a swab gone from the room: counted by the learner, still one short after the search — escalated, never correct or
    // reconciled —, so the count item is not scored; the passes are
    const gone = await inPlace({ seat: "scrub-nurse", team: "swab-gone" });
    await play(gone, { each: counting() });
    seenThrough(gone);
    expect(gone.session.state.count!.entries.some((e) => e.op === "escalate")).toBe(true);
    expect(closingCount(gone).some((c) => c.staff === "or-7.scrub-nurse")).toBe(true);
    expect(rubricOf(gone, SN)).toEqual({ "r-sn-passes": { met: true, scored: true }, "r-sn-count": { met: false, scored: false } });
    expect(score(gone).percent).toBe(100);
    await gone.session.close();
    const snIdle = await inPlace({ seat: "scrub-nurse", team: "count-correct" });
    await idle(snIdle, { rounds: 60 });
    expect(snIdle.session.state.procedure?.closed ?? false).toBe(false);
    expect(toLearner(snIdle).at(-1)!.text).toEqual({ en: "I'm waiting for the laparoscope to be passed.", "zh-CN": "我在等递腹腔镜。" });
    expect(rubricOf(snIdle, SN)).toEqual(all(SN, false));
    await snIdle.session.close();
  }, 420_000);
});
