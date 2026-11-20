/**
 * When the drill goes wrong (the 2026-11-12 audit's next assessments), in an in-world session of the IMPF Surgery
 * Hospital with Case 126 upstairs in OR 7 — the station needs no patient. A facilitator arranges the run's scenario,
 * hidden from the trainee; each scenario is worked once through the player's interface (the world actions the browser
 * sends, and its `/delegate` line for a colleague's step) and once through an agent's (its tools: `interact_object`,
 * `inspect_object`, `delegate_task`):
 *
 *   an air leak — the same leak test as in every run shows bubbles at the stump: nothing told the trainee beforehand;
 *   the drain waits until the leak is closed and the test repeated;
 *
 *   a tear in the pulmonary artery trunk — the dissection bleeds: the field on the screens and the simulator's monitor
 *   in alarm; the surgeon presses and calls, and has to lead the team, because in assessment each step is its
 *   member's: the anaesthetist answers the monitor, the assistant keeps the view, a nurse opens the tray — each asked
 *   and each with their own hands; eased, the pressure does not hold it: pressure back on and conversion. The run is
 *   marked member by member, each against the sign they had, on the session's own clock.
 *
 * `tools/check.sh` copies this file into `<ClinicalCraft>/packages/agent/src/` for the run and removes it afterwards;
 * the repository root comes from $SURGERYCRAFT_ROOT.
 */
import { describe, expect, it } from "vitest";
import { PRIMARY_ACTOR, type WorldActionResult } from "@clinicalcraft/world";
import { makeSession, msgsOf, type TestSession } from "./__fixtures__/harness.js";
import { loadContent } from "./node/content.js";

const ROOT = process.env.SURGERYCRAFT_ROOT ?? "";
const A = PRIMARY_ACTOR;
const T = "eq:l0-sim-vats-trainer";
const VITALS = "eq:l0-sim-vitals";
const TRAY = "eq:l0-sim-thoracotomy-tray";
const sim = (id: string) => `eq:l0-sim-or.${id}`;
const item = (name: string) => sim(`vats-${name}`);
const NURSE = "staff:l0-sim-or.circulating-nurse";
const ANAESTHETIST = "staff:l0-sim-or.anaesthetist";
const ASSISTANT = "staff:l0-sim-or.assistant";

type Iface = "player" | "agent";
let seq = 0;

async function session(): Promise<TestSession> {
  const pack = await loadContent({ dirs: [`${ROOT}/content`] });
  const caseDef = pack.cases.get("cmcr-1654623")!.def;
  const facility = pack.facilities.get("impf-surgery-hospital")!.def;
  const catalogs = facility.catalogs.map((id) => pack.catalogs.get(id)!.def);
  const t = await makeSession({ caseDef, facility, catalogs, settingsPatch: { embodiment: "embodied", approvalMode: "bypass" } });
  await t.session.run({ type: "clinical_action", action: { type: "start" } });
  return t;
}

/** A world action as the browser sends it (`world_action`), walking first where a refusal for reach points. */
async function world(t: TestSession, actorId: string, operation: string, targetId: string, parameters?: Record<string, unknown>): Promise<WorldActionResult> {
  const send = async (request: Record<string, unknown>) => {
    const events = await t.session.run({ type: "world_action", request: { actionId: `p-${++seq}`, ...request } as never });
    return msgsOf(events, "world_action_result").at(-1)!.result;
  };
  let r = await send({ actorId, operation, targetId, ...(parameters ? { parameters } : {}) });
  for (let i = 0; i < 2 && r.status === "failed" && r.hint && (r.errorCode === "NOT_IN_RANGE" || r.errorCode === "NOT_VISIBLE"); i++) {
    expect((await send({ actorId, operation: "navigate", goal: r.hint.goal })).status).toBe("completed");
    r = await send({ actorId, operation, targetId, ...(parameters ? { parameters } : {}) });
  }
  return r;
}

/** An agent's tool call (`external_tool_call`). */
async function tool(t: TestSession, name: string, args: Record<string, unknown>) {
  const events = await t.session.run({ type: "external_tool_call", callId: `a-${++seq}`, tool: name, args, allowBypass: true });
  return msgsOf(events, "tool_call_end").at(-1) as { ok: boolean; output: string; data?: { result?: WorldActionResult; delegation?: { status: string; staffId: string | null } } };
}

/** The same operation by the learner's body through either interface: the agent approaches the target when told to. */
async function op(t: TestSession, iface: Iface, operation: string, targetId: string, parameters?: Record<string, unknown>): Promise<{ ok: boolean; message: string }> {
  if (iface === "player") {
    const r = await world(t, A, operation, targetId, parameters);
    return { ok: r.status === "completed", message: r.message };
  }
  let r = await tool(t, "interact_object", { target: targetId, operation, ...(parameters ? { parameters } : {}) });
  const code = r.data?.result?.errorCode;
  if (!r.ok && (code === "NOT_IN_RANGE" || code === "NOT_VISIBLE")) {
    expect((await tool(t, "approach_object", { target: targetId })).ok).toBe(true);
    r = await tool(t, "interact_object", { target: targetId, operation, ...(parameters ? { parameters } : {}) });
  }
  return { ok: r.ok, message: r.output };
}
const done = async (t: TestSession, iface: Iface, operation: string, targetId: string, parameters?: Record<string, unknown>) => {
  const r = await op(t, iface, operation, targetId, parameters);
  expect(r.ok, `${iface} ${operation} ${targetId}: ${r.message}`).toBe(true);
  return r.message;
};
const refused = async (t: TestSession, iface: Iface, operation: string, targetId: string) => {
  const r = await op(t, iface, operation, targetId);
  expect(r.ok, `${iface} ${operation} ${targetId} should be refused`).toBe(false);
  return r.message;
};

/**
 * The surgeon asks a colleague to take their own step: the player's `/delegate` line (what the browser's "Ask the …"
 * button sends), or the agent's `delegate_task`. The colleague nearest the device does it with their own hands, if
 * the world lets their role and staff position.
 */
async function ask(t: TestSession, iface: Iface, who: string, operation: string, targetId: string): Promise<{ ok: boolean; staffId: string | null; text: string }> {
  if (iface === "player") {
    const events = await t.session.run({ type: "user_message", text: `/delegate ${who} operate_device ${targetId} operation=${operation}` });
    const out = msgsOf(events, "command_output").find((m) => m.name === "delegate")!;
    const d = (out.data as { data?: { delegation?: { status: string; staffId: string | null } } } | undefined)?.data?.delegation;
    return { ok: d?.status === "completed", staffId: d?.staffId ?? null, text: out.text };
  }
  const r = await tool(t, "delegate_task", { role: who, task: "operate_device", target: targetId, params: { operation } });
  return { ok: r.ok && r.data?.delegation?.status === "completed", staffId: r.data?.delegation?.staffId ?? null, text: r.output };
}

const stateOf = (t: TestSession, id: string) => t.session.world()!.stateOf(id);
const lifecycle = (t: TestSession, id: string) => t.session.world()!.snapshot().entities[id]?.state ?? "sterile";
const withItem = async (t: TestSession, iface: Iface, id: string, operation: string) => {
  await done(t, iface, "pick_up", id);
  const message = await done(t, iface, operation, T);
  await done(t, iface, "put_down", id);
  return message;
};
const fire = async (t: TestSession, iface: Iface, operation: string) => {
  await done(t, iface, "pick_up", item("stapler"));
  await done(t, iface, "load", item("stapler"));
  await done(t, iface, operation, T);
  await done(t, iface, "put_down", item("stapler"));
};
/** What the trainee is told of the station, its monitor and the console (the agent's inspection; the world's own for the player). */
async function told(t: TestSession, iface: Iface): Promise<string> {
  if (iface === "agent") return (await Promise.all([T, VITALS, "eq:l0-sim-vats-console"].map((id) => tool(t, "inspect_object", { target: id })))).map((r) => r.output).join("\n");
  const w = t.session.world()!;
  return JSON.stringify([w.observe(A), w.inspect(A, T), w.inspect(A, VITALS), w.inspect(A, "eq:l0-sim-vats-console")]);
}

/** The drill to the lobe mobilised: the position, the lung down, scrubbed, the team's checks, the ports, the adhesions freed. */
async function toMobilised(t: TestSession, iface: Iface): Promise<void> {
  await done(t, iface, "check_position", T);
  await done(t, iface, "isolate_lung", T);
  await done(t, iface, "wash_hands", sim("sanitizer"));
  for (const id of [sim("gown"), sim("gloves")]) {
    await done(t, iface, "pick_up", id);
    await done(t, iface, "equip", id);
  }
  await done(t, iface, "sign_in", sim("checklist"));
  expect((await world(t, NURSE, "baseline_count", sim("count-board"))).status).toBe("completed");
  await done(t, iface, "time_out", sim("checklist"));
  await withItem(t, iface, item("port"), "place_camera_port");
  await withItem(t, iface, item("scope"), "explore");
  await done(t, iface, "place_working_ports", T);
  await done(t, iface, "switch_on", sim("smoke-evac"));
  await withItem(t, iface, item("shears"), "free_adhesions");
  expect(stateOf(t, T)).toBe("mobilised");
}

/** An air leak: nothing said beforehand; the same test shows bubbles; closed and tested again before the drain. */
async function airLeak(iface: Iface): Promise<void> {
  const t = await session();
  // the facilitator's set-up (the browser: `?drill=air-leak`; the instructor in the room: the console's `set_scenario`)
  expect(t.session.world()!.setScenario(T, "air-leak")).toBe(true);
  await toMobilised(t, iface);
  await withItem(t, iface, item("dissector"), "dissect_hilum");
  await fire(t, iface, "divide_vein");
  await withItem(t, iface, item("clip-applier"), "divide_artery");
  await fire(t, iface, "divide_bronchus");
  await fire(t, iface, "complete_fissure");
  await withItem(t, iface, item("bag"), "retrieve_specimen");
  await withItem(t, iface, item("shears"), "take_nodes");
  expect(stateOf(t, T)).toBe("nodes");
  // nothing the trainee is told names the scenario
  expect(await told(t, iface)).not.toMatch(/air-leak|An air leak at the bronchial stump/);
  // the test: bubbles — said with the result, and what the station then reads
  expect(await done(t, iface, "leak_test", T)).toContain("With each inflation a stream of bubbles rises from the stump: an air leak.");
  expect(stateOf(t, T)).toBe("stump-leak");
  if (iface === "agent") expect((await tool(t, "inspect_object", { target: T })).output).toMatch(/bubbles from the bronchial stump: an air leak/);
  // no drain over a leaking stump; the leak closed with the needle holder in hand; tested again, it holds
  await done(t, iface, "prime", sim("chest-drain"));
  await done(t, iface, "pick_up", item("chest-tube"));
  await refused(t, iface, "place_drain", T);
  await done(t, iface, "put_down", item("chest-tube"));
  expect(await refused(t, iface, "repair_stump", T)).toMatch(/needle holder/i);
  await withItem(t, iface, sim("needle-holder"), "repair_stump");
  expect(await done(t, iface, "leak_test", T)).not.toContain("bubbles rises");
  expect(stateOf(t, T)).toBe("leak-tested");
  await withItem(t, iface, item("chest-tube"), "place_drain");
  // the run's own record: the leak seen, closed and tested again, in that order — and the mark for it
  const run = t.session.world()!.runsOf(T).current!;
  const steps = run.entries.filter((e) => !e.device).map((e) => `${e.op}:${e.to}`);
  expect(steps.slice(steps.indexOf("leak_test:stump-leak"))).toEqual(["leak_test:stump-leak", "repair_stump:stump-repaired", "leak_test:leak-tested", "place_drain:drained"]);
  expect(run.marks!.find((m) => m.id === "leak-closed")!.status).toBe("met");
  // while the run is under way the trainee is shown neither its scenario nor its marks
  expect(t.session.world()!.inspect(A, T)!.runs).toEqual({ current: { n: 1, steps: run.entries.length }, last: null });
  await t.session.close();
}

/** A tear in the trunk: the surgeon presses, calls and leads the team; pressure does not hold it — conversion. */
async function trunkBleed(iface: Iface): Promise<void> {
  const t = await session();
  expect(t.session.world()!.setScenario(T, "trunk-bleed")).toBe(true);
  await toMobilised(t, iface);
  expect(await told(t, iface)).not.toMatch(/trunk-bleed|A tear in the pulmonary artery trunk/);
  // the dissection bleeds: the field (said with the result), and the simulator's monitor in alarm
  expect(await withItem(t, iface, item("dissector"), "dissect_hilum")).toContain("blood suddenly wells up and the field turns red; the simulator's monitor alarms.");
  expect([stateOf(t, T), stateOf(t, VITALS)]).toEqual(["bleeding", "falling"]);
  if (iface === "agent") {
    // what the surgeon's own eyes have: the station in front of them — and the monitor only once they look at it
    expect((await tool(t, "inspect_object", { target: T })).output).toMatch(/bleeding from a branch of the pulmonary artery: blood wells up in the field/);
    expect((await tool(t, "look_at", { target: VITALS })).ok).toBe(true);
    expect((await tool(t, "inspect_object", { target: VITALS })).output).toMatch(/alarm: HR 128 \/min, BP 78\/44 mmHg \(simulated\)/);
  }
  // pressure first, then the call to the whole team
  await withItem(t, iface, item("lung-forceps"), "compress");
  expect(stateOf(t, T)).toBe("compressed");
  await done(t, iface, "call_out", T);
  // in assessment the team's steps are not the surgeon's to take: each is its member's
  expect(await refused(t, iface, "support", VITALS)).toMatch(/is the step of the anaesthetist/);
  expect(await refused(t, iface, "clear_field", T)).toMatch(/is the step of the assistant surgeon/);
  // the surgeon leads: each colleague asked, each with their own hands — the one who holds the position
  const view = await ask(t, iface, "assistant-surgeon", "clear_field", T);
  expect(view, view.text).toMatchObject({ ok: true, staffId: ASSISTANT });
  expect(stateOf(t, T)).toBe("field-clear");
  // easing the pressure waits for the team
  expect(await refused(t, iface, "assess_bleeding", T)).toMatch(/Patient simulator's monitor/);
  // a nurse cannot answer the monitor for the anaesthetist, whoever asks
  const wrong = await ask(t, iface, NURSE, "support", VITALS);
  expect(wrong.ok).toBe(false);
  expect(wrong.text).toMatch(/is the step of the anaesthetist/);
  expect(stateOf(t, VITALS)).toBe("falling");
  const circulation = await ask(t, iface, "anaesthetist", "support", VITALS);
  expect(circulation, circulation.text).toMatchObject({ ok: true, staffId: ANAESTHETIST });
  expect(stateOf(t, VITALS)).toBe("supported");
  const tray = await ask(t, iface, "circulating-nurse", "open", TRAY);
  expect(tray, tray.text).toMatchObject({ ok: true, staffId: NURSE });
  expect(stateOf(t, TRAY)).toBe("open");
  // the look at the tear: it floods again — pressure straight back on, and conversion with the team ready
  expect(await done(t, iface, "assess_bleeding", T)).toContain("As soon as the pressure eases the field floods again: the tear is in the trunk.");
  expect(stateOf(t, T)).toBe("bleeding-again");
  await refused(t, iface, "convert_open", T);
  await withItem(t, iface, item("lung-forceps"), "compress");
  expect(stateOf(t, T)).toBe("held");
  await done(t, iface, "convert_open", T);
  expect(stateOf(t, T)).toBe("converted");
  // the run, member by member: who did what in which position, and each against the sign they had
  const w = t.session.world()!;
  const run = w.runsOf(T).current!;
  const by = (o: string) => run.entries.find((e) => e.op === o)!;
  expect(by("compress")).toMatchObject({ actor: A, role: "clinician" });
  expect(by("clear_field")).toMatchObject({ actor: ASSISTANT, position: "assistant-surgeon" });
  expect(by("support")).toMatchObject({ actor: ANAESTHETIST, position: "anaesthetist", device: VITALS });
  expect(by("open")).toMatchObject({ actor: NURSE, position: "circulating-nurse", device: TRAY });
  const marks = Object.fromEntries(run.marks!.map((m) => [m.id, m]));
  expect(Object.fromEntries(Object.entries(marks).map(([id, m]) => [id, m.status]))).toEqual({
    "pressure-first": "met", "call-out": "met", "view-kept": "met", "circulation-supported": "met", "tray-opened": "met", "pressure-back": "met", converted: "met", "leak-closed": "not-applicable",
  });
  // on the session's own clock: the pressure took its 20 s (and the walk for the forceps), the call followed it
  expect(marks["pressure-first"]!.seconds).toBeGreaterThanOrEqual(20);
  expect(marks["pressure-first"]!.seconds).toBeLessThanOrEqual(60);
  expect(marks["call-out"]!.seconds).toBeGreaterThan(marks["pressure-first"]!.seconds!);
  expect(marks["circulation-supported"]!.seconds).toBeGreaterThanOrEqual(60);
  expect(marks["tray-opened"]!.actor).toBe(NURSE);
  // reset for the next trainee: the closed run names its scenario and shows its marks to whoever reads the station
  expect((await world(t, NURSE, "reset", T)).status).toBe("completed");
  const brief = w.inspect(A, T)!.runs!;
  expect(brief.last).toMatchObject({ n: 1, scenario: "A tear in the pulmonary artery trunk (pressure does not hold it)" });
  expect(brief.last!.marks!.find((m) => m.id === "converted")).toMatchObject({ name: "Conversion without delay when pressure does not hold it", status: "met" });
  if (iface === "agent") {
    const read = (await tool(t, "inspect_object", { target: T })).output;
    expect(read).toMatch(/Run 1 \(closed\): \d+ step\(s\); scenario: A tear in the pulmonary artery trunk/);
    expect(read).toMatch(/mark · Pressure first: after the bleed, the surgeon's next step is direct pressure: met \(\d+(\.\d)? s after the sign\)/);
  }
  expect([stateOf(t, T), stateOf(t, VITALS), stateOf(t, TRAY), lifecycle(t, item("lung-forceps")), w.scenarioOf(T)]).toEqual(["ready", "stable", "sealed", "sterile", null]);
  await t.session.close();
}

describe("thoracoscopy training · when the drill goes wrong: a run's scenario, hidden from the trainee", () => {
  it("an air leak at the stump, through the player's interface", { timeout: 300_000 }, () => airLeak("player"));
  it("an air leak at the stump, through an agent's interface", { timeout: 300_000 }, () => airLeak("agent"));
  it("a tear in the trunk and the team's response, through the player's interface", { timeout: 300_000 }, () => trunkBleed("player"));
  it("a tear in the trunk and the team's response, through an agent's interface", { timeout: 300_000 }, () => trunkBleed("agent"));
});
