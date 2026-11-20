/**
 * Case 126 in OR 7, embodied: the operative site is verified before the Sign In, and a discrepancy between the skin
 * mark and the plan is seen through by the team (ClinicalCraft docs/TEAM.md §4.5) — the team assessment the audit of
 * 12 November 2026 proposed: who detects it, who verifies the evidence, who calls a pause, what justifies resuming.
 *
 *   1. the control — the mark is on the patient's left, as the plan says: the circulating nurse walks to him, looks
 *      at the mark, reads the consent form and the operating list and asks him; confirmed, no pause, one report;
 *   2. the mark on the wrong side (where a gallbladder usually is): she raises it from what she saw, holds the
 *      induction in her own name, the anaesthetist reads the hold back, the surgeon verifies against the consent
 *      form, the CT's orientation marker and the patient himself and marks the site again; she looks again, confirms
 *      and releases her hold — the release says what was verified, by whom, and what was put right. While it was
 *      open: no valid Sign In, and the induction refused for everyone;
 *   3. no mark at all: a discrepancy too; marked by the surgeon after verifying;
 *   4. the operating list typed with the usual side: the list is corrected, never the mark;
 *   5. the consent form itself says the other side: the evidence disagrees with itself — nobody moves the mark;
 *      escalated with the reason, and the hold stays;
 *   6. nothing tells the team which scenario it is: until she looks, a run with the wrong mark is the control's run;
 *   7. the learner as the surgeon: asked to verify, they look with their own body where it stands (the mark beside
 *      the patient), mark the site and report; a report without the evidence read is not enough for her; a site
 *      entry typed by hand is refused;
 *   8. the learner finds it first and calls the pause themselves: the record names them — and a hold released before
 *      the site was verified and confirmed stays on the record as that;
 *   9. saved while the induction is on hold and restored: the hold is placed once, nobody is asked twice;
 *  10. the team's other scenarios never open a site record on the way to the table;
 *  11. through an agent's interface (its tools): `case_status` shows the discrepancy, `verify_site` is the agent's
 *      own look, mark and report — refused beside the wrong place, never knowing what it has not looked at — and the
 *      nurse releases her hold on it;
 *  12. the headless demonstration (the offline autopilot) sees a wrong mark through and finishes the case clear —
 *      and where the consent form itself is wrong it reports that, marks nothing, and the induction stays on hold.
 *
 * `tools/check.sh` copies this file into `<ClinicalCraft>/packages/agent/src/` for the run and removes it afterwards.
 * The repository root comes from $SURGERYCRAFT_ROOT.
 */
import { describe, expect, it } from "vitest";
import { PRIMARY_ACTOR } from "@clinicalcraft/world";
import { assess, siteLedger, siteStatus, type CaseDefinition, type ClinicalAction } from "@clinicalcraft/core";
import type { AgentEvent, TeamEvent } from "./protocol.js";
import { makeSession, msgsOf, type TestSession } from "./__fixtures__/harness.js";
import { loadContent } from "./node/content.js";

const ROOT = process.env.SURGERYCRAFT_ROOT ?? "";
const CASE = "cmcr-1654623";
const NURSE = "or-7.circulating-nurse";
const CIRCULATOR = `staff:${NURSE}`;
const ANAESTHETIST = "staff:or-7.anaesthetist";
const SURGEON = PRIMARY_ACTOR;

type Content = { caseDef: CaseDefinition; facility: NonNullable<Parameters<typeof makeSession>[0]>["facility"]; catalogs: NonNullable<Parameters<typeof makeSession>[0]>["catalogs"] };

let loaded: Content | null = null;
async function content(): Promise<Content> {
  if (loaded) return loaded;
  const pack = await loadContent({ dirs: [`${ROOT}/content`] });
  const caseDef = pack.cases.get(CASE)?.def;
  const facility = pack.facilities.get("impf-surgery-hospital")?.def;
  if (!caseDef || !facility) throw new Error(`content missing: ${JSON.stringify(pack.issues).slice(0, 400)}`);
  loaded = { caseDef, facility, catalogs: facility.catalogs.map((id) => pack.catalogs.get(id)!.def) };
  return loaded;
}

const SETTINGS = { embodiment: "embodied", approvalMode: "bypass" } as const;

/** A session of the scenario brought to theatre: the reference solution replayed as the record up to the monitor (attached, unless `before`). */
async function inTheatre(scenario: string, opts: { before?: boolean } = {}): Promise<TestSession> {
  const { caseDef, facility, catalogs } = await content();
  const t = await makeSession({ caseDef, facility, catalogs, settingsPatch: SETTINGS });
  await t.session.run({ type: "clinical_action", action: { type: "start", team: scenario } as ClinicalAction });
  for (const a of caseDef.solution.slice(1)) {
    const monitor = a.type === "intervene" && (a as { interventionId: string }).interventionId === "attach-monitor";
    if (monitor && opts.before) break;
    const r = t.session.dispatch({ ...a, by: "system" } as ClinicalAction);
    if (r.rejected) throw new Error(`${a.type}: ${r.rejected.message}`);
    if (monitor) break;
  }
  expect(t.session.state.phase).toBe("theatre");
  return t;
}

let seq = 0;
/** The learner's own world action (the team acts after it: autonomy `auto`). */
async function walk(t: TestSession, goal: Record<string, unknown>): Promise<AgentEvent[]> {
  const actionId = `site-l-${++seq}`;
  const events = await t.session.run({ type: "world_action", request: { actionId, actorId: PRIMARY_ACTOR, operation: "navigate", goal } as never });
  const r = msgsOf(events, "world_action_result").find((x) => x.result.actionId === actionId)?.result;
  expect(r?.status, r?.message).toBe("completed");
  return events;
}

const patientId = (t: TestSession) => t.session.world()!.find(PRIMARY_ACTOR, { kind: "patient" })[0]!.id;
const team = (events: readonly AgentEvent[]) => msgsOf(events, "team_event").map((m) => m.event);
const said = (events: TeamEvent[]) => events.flatMap((e) => (e.kind === "message" ? [e.message] : []));
const receipts = (events: TeamEvent[]) => events.flatMap((e) => (e.kind === "receipt" ? [e.receipt] : []));
const mine = (events: TeamEvent[]) => events.flatMap((e) => (e.kind === "site" ? [e] : []));
const tasks = (events: TeamEvent[]) => [...new Map(events.flatMap((e) => (e.kind === "task" ? [[e.task.id, e.task] as const] : []))).values()];
const ledger = (t: TestSession) => siteLedger(t.session.caseDef, t.session.state);
const give = (t: TestSession, interventionId: string) => t.session.dispatch({ type: "intervene", interventionId, by: "system" } as ClinicalAction);

/** Observer mode: the team waits for the op, the simulated surgeon answers, the surgeon's body at the table; then the team alone. */
async function observe(t: TestSession, rounds = 80): Promise<TeamEvent[]> {
  await t.session.run({ type: "team", action: "pause" });
  await t.session.run({ type: "team", action: "surgeon", surgeon: "simulated" });
  await walk(t, { kind: "interact", id: patientId(t) });
  return team(await t.session.run({ type: "team", action: "run", rounds }));
}

/** An agent's tool call (`external_tool_call`): what the tool answered. */
async function tool(t: TestSession, name: string, args: Record<string, unknown> = {}): Promise<{ ok: boolean; output: string; data?: Record<string, unknown> }> {
  const events = await t.session.run({ type: "external_tool_call", callId: `site-a-${++seq}`, tool: name, args, allowBypass: true } as never);
  const end = msgsOf(events, "tool_call_end").find((m) => m.tool === name);
  if (!end) throw new Error(`no result of ${name}: ${JSON.stringify(msgsOf(events, "error")).slice(0, 300)}`);
  return { ok: end.ok, output: end.output, ...(end.data ? { data: end.data as Record<string, unknown> } : {}) };
}

/** The learner's own step of the site's verification (`team` op, action `site`). */
async function step(t: TestSession, fields: Record<string, unknown>): Promise<{ own: Extract<TeamEvent, { kind: "site" }>; events: TeamEvent[] }> {
  const events = team(await t.session.run({ type: "team", action: "site", ...fields } as never));
  const own = mine(events)[0];
  if (!own) throw new Error(`no answer to the site step ${JSON.stringify(fields)}`);
  return { own, events };
}

describe("Case 126 in OR 7 · the operative site before the Sign In", () => {
  it("the control: the mark agrees with the plan — looked at, read, confirmed, with no pause", async () => {
    const t = await inTheatre("site-correct");
    const events = await observe(t);
    const acts = receipts(events);
    // every act is the circulating nurse's own: she goes to the patient, looks, reads, asks him, confirms
    expect(new Set(acts.map((r) => r.actor))).toEqual(new Set([CIRCULATOR]));
    expect(acts.map((r) => [r.operation, r.target ?? "", r.outcome])).toEqual([
      ["navigate", "", "completed"],
      ["site.read", "mark", "completed"],
      ["site.read", "consent", "completed"],
      ["site.read", "patient", "completed"],
      ["site.read", "list", "completed"],
      ["site.confirm", "", "completed"],
    ]);
    expect(acts[1]!.message).toBe("Nurse Aisyah (circulating) looked at the skin mark: it is on the patient's left.");
    const messages = said(events);
    expect(messages.map((m) => [m.from, m.kind, m.to])).toEqual([[CIRCULATOR, "report", SURGEON]]);
    expect(messages[0]!.text.en).toBe("Site checked: the mark is on the patient's left, and the consent form, the patient himself and the operating list agree.");
    expect(messages[0]!.text["zh-CN"]).toBe("手术部位已核对：标记在患者左侧，与手术知情同意书、患者本人和手术通知单一致。");
    // the record: confirmed by her, on what she saw — nobody paused, nothing was held
    expect(siteStatus(t.session.state.site)).toBe("confirmed");
    expect(ledger(t)).toMatchObject({ status: "confirmed", detected: null, pause: null, confirmed: { by: NURSE, side: "left" }, unjustified: false });
    expect(t.session.state.holds ?? []).toEqual([]);
    expect(tasks(events)).toMatchObject([{ kind: "site", status: "done", verified: true }]);
    // the Sign In and the induction go ahead; the team has nothing more to do before the operation
    expect(give(t, "sign-in").state.interventions.at(-1)).toMatchObject({ interventionId: "sign-in" });
    expect(t.session.state.interventions.at(-1)?.invalid).toBeFalsy();
    expect(give(t, "induction").rejected).toBeUndefined();
    expect(receipts(team(await t.session.run({ type: "team", action: "run", rounds: 5 })))).toEqual([]);
    await t.session.close();
  });

  it("the mark on the wrong side: detected, paused, verified, re-marked, confirmed, released — each by whoever did it", async () => {
    const t = await inTheatre("site-mark-wrong");
    await t.session.run({ type: "team", action: "pause" });
    await t.session.run({ type: "team", action: "surgeon", surgeon: "simulated" });
    await walk(t, { kind: "interact", id: patientId(t) });
    // step by step until the induction is on hold: what holds while the discrepancy is open
    const first: TeamEvent[] = [];
    for (let i = 0; i < 20 && !(t.session.state.holds ?? []).length; i++) first.push(...team(await t.session.run({ type: "team", action: "step" })));
    expect(siteStatus(t.session.state.site)).toBe("discrepancy");
    expect(t.session.state.holds).toMatchObject([{ interventionId: "induction", placedBy: NURSE, reason: "the operative site is not confirmed: the skin mark (the patient's right) and the consent form (the patient's left) do not agree" }]);
    // no valid Sign In while it is open (logged as invalid, nothing used); the induction is refused for everyone
    expect(give(t, "sign-in").state.interventions.at(-1)).toMatchObject({ interventionId: "sign-in", invalid: true });
    expect(give(t, "induction").rejected).toMatchObject({ code: "on-hold" });
    const events = [...first, ...team(await t.session.run({ type: "team", action: "run", rounds: 80 }))];
    const messages = said(events);
    expect(messages.map((m) => [m.from, m.kind, m.to])).toEqual([
      [CIRCULATOR, "request", ANAESTHETIST],
      [ANAESTHETIST, "readback", CIRCULATOR],
      [CIRCULATOR, "confirm", ANAESTHETIST],
      [CIRCULATOR, "request", SURGEON],
      [SURGEON, "readback", CIRCULATOR],
      [SURGEON, "report", CIRCULATOR],
      [CIRCULATOR, "report", SURGEON],
      [CIRCULATOR, "report", ANAESTHETIST],
    ]);
    expect(messages[0]!.text.en).toBe("Dr Tanaka (anaesthesia), please hold the induction: the site is not confirmed — the skin mark: the patient's right; the consent form: the patient's left.");
    expect(messages[0]!.text["zh-CN"]).toBe("田中医生（麻醉），请暂缓麻醉诱导：手术部位尚未确认——皮肤标记：患者右侧；手术知情同意书：患者左侧。");
    expect(messages[0]!.about.site).toEqual({ hold: true, sources: ["mark", "consent"], values: ["right", "left"] });
    // check-back: the hold was read back by the anaesthetist and the read-back confirmed
    expect(t.session.snapshot().team!.state.messages.find((m) => m.id === messages[0]!.id)).toMatchObject({ readBack: true, verified: true });
    expect(messages[3]!.text.en).toBe(
      "Stop, please — the site is not confirmed (the skin mark: the patient's right; the consent form: the patient's left). I am holding the induction. Please verify the side against the consent form, the CT's orientation marker and the patient himself, and mark the site.",
    );
    expect(messages[5]!.text.en).toBe("Verified against the consent form, the CT's orientation marker and the patient himself: the patient's left. I have marked the site on the patient's left.");
    expect(messages[6]!.text.en).toBe(
      "Site confirmed on the patient's left: verified against the consent form, the CT's orientation marker and the patient himself, and I have looked at the mark and the consent form, the patient himself and the operating list again myself. The hold on the induction is released.",
    );
    expect(messages[7]!.text["zh-CN"]).toBe("田中医生（麻醉），手术部位已确认在患者左侧——麻醉诱导的暂缓已解除。");
    // who did what, with their own body: she never marks, the surgeon never confirms
    const acts = receipts(events).filter((r) => r.operation.startsWith("site."));
    expect(acts.every((r) => r.outcome === "completed")).toBe(true);
    const by = (actor: string) => acts.filter((r) => r.actor === actor).map((r) => `${r.operation.slice(5)}${r.target ? ` ${r.target}` : ""}`);
    expect(by(CIRCULATOR)).toEqual(["read mark", "read consent", "read patient", "read list", "raise", "pause", "read mark", "read consent", "read patient", "read list", "confirm", "resume"]);
    expect(by(SURGEON)).toEqual(["read consent", "read imaging", "read patient", "read mark", "mark mark", "read mark", "read list"]);
    // the record a debrief reads: who detected, who called the pause, who verified what, what justified resuming
    const l = ledger(t);
    expect(l).toMatchObject({
      status: "corrected",
      detected: { by: NURSE, sources: ["mark", "consent"], values: ["right", "left"] },
      pause: { by: NURSE },
      corrections: [{ what: "mark", side: "left", by: "surgeon" }],
      confirmed: { by: NURSE, side: "left" },
      resumed: {
        by: NURSE,
        justification:
          "site confirmed on the patient's left by Nurse Aisyah (circulating) (the skin mark, the consent form, the patient himself, the operating list); verified against the consent form, the CT's orientation marker, the patient himself; site marked on the patient's left by the surgeon",
      },
      escalated: null,
      unjustified: false,
    });
    expect(l.verified.filter((v) => v.by === "surgeon").map((v) => [v.source, v.value])).toEqual([
      ["consent", "left"],
      ["imaging", "left"],
      ["patient", "left"],
    ]);
    // in time: detected, then the pause, the verification, the confirmation, the release
    expect(l.detected!.at).toBeLessThanOrEqual(l.pause!.at);
    expect(l.pause!.at).toBeLessThan(l.verified[0]!.at);
    expect(l.verified.at(-1)!.at).toBeLessThanOrEqual(l.confirmed!.at);
    expect(l.confirmed!.at).toBeLessThanOrEqual(l.resumed!.at);
    expect(t.session.state.site).toMatchObject({ mark: "left" });
    // and now the Sign In is valid and the induction goes ahead
    give(t, "sign-in");
    expect(t.session.state.interventions.at(-1)).toMatchObject({ interventionId: "sign-in" });
    expect(t.session.state.interventions.at(-1)?.invalid).toBeFalsy();
    expect(give(t, "induction").rejected).toBeUndefined();
    await t.session.close();
  });

  it("no mark at all is a discrepancy too: the surgeon marks the site after verifying", async () => {
    const t = await inTheatre("site-mark-missing");
    const events = await observe(t);
    const acts = receipts(events);
    expect(acts.find((r) => r.operation === "site.read" && r.target === "mark")?.message).toBe("Nurse Aisyah (circulating) looked for the skin mark: the site is not marked.");
    expect(said(events)[0]!.text.en).toContain("the skin mark: not marked; the consent form: the patient's left");
    expect(ledger(t)).toMatchObject({ status: "corrected", detected: { by: NURSE, values: [null, "left"] }, pause: { by: NURSE }, corrections: [{ what: "mark", side: "left", by: "surgeon" }], resumed: { by: NURSE }, unjustified: false });
    expect(t.session.state.site?.mark).toBe("left");
    await t.session.close();
  });

  it("the operating list typed with the usual side: the list is corrected, the mark is left alone", async () => {
    const t = await inTheatre("site-list-wrong");
    const events = await observe(t);
    const acts = receipts(events);
    expect(acts.some((r) => r.operation === "site.mark")).toBe(false);
    expect(acts.filter((r) => r.operation === "site.amend").map((r) => [r.actor, r.target, r.message])).toEqual([[SURGEON, "list", "The surgeon corrected the operating list to the patient's left."]]);
    expect(said(events).find((m) => m.from === SURGEON && m.kind === "report")?.text.en).toBe(
      "Verified against the consent form, the CT's orientation marker and the patient himself: the patient's left. I have corrected the operating list to the patient's left.",
    );
    const l = ledger(t);
    expect(l).toMatchObject({ status: "corrected", detected: { by: NURSE, sources: ["mark", "list"], values: ["left", "right"] }, corrections: [{ what: "amend", source: "list", to: "left", by: "surgeon" }], confirmed: { by: NURSE, side: "left" }, unjustified: false });
    expect(l.resumed?.justification).toContain("the operating list corrected to the patient's left by the surgeon");
    expect(t.session.state.site).toMatchObject({ mark: "left", says: { list: "left", consent: "left" } });
    await t.session.close();
  });

  it("the consent form says the other side: nobody moves the mark — escalated with the reason, and the hold stays", async () => {
    const t = await inTheatre("site-consent-wrong");
    const events = await observe(t);
    const messages = said(events);
    expect(messages.map((m) => [m.from, m.kind, m.to]).slice(3)).toEqual([
      [CIRCULATOR, "request", SURGEON],
      [SURGEON, "readback", CIRCULATOR],
      [SURGEON, "decline", CIRCULATOR],
      [CIRCULATOR, "escalate", SURGEON],
      [SURGEON, "report", CIRCULATOR],
    ]);
    expect(messages[5]!.text.en).toBe("I cannot confirm the side: the consent form says the patient's right, but the CT's orientation marker says the patient's left.");
    expect(messages[6]!.text.en).toBe(
      "Site not confirmed — the consent form says the patient's right, the CT's orientation marker says the patient's left: it cannot be settled in this room, and the induction stays on hold.",
    );
    expect(messages[6]!.text["zh-CN"]).toBe("手术部位无法确认——手术知情同意书是患者右侧，CT 片上的方位标记是患者左侧：在手术间内无法解决，麻醉诱导继续暂缓。");
    const acts = receipts(events);
    expect(acts.some((r) => r.operation === "site.mark" || r.operation === "site.amend" || r.operation === "site.confirm" || r.operation === "site.resume")).toBe(false);
    expect(ledger(t)).toMatchObject({ status: "unresolved", detected: { by: NURSE }, pause: { by: NURSE }, corrections: [], confirmed: null, resumed: null, escalated: { by: NURSE }, unjustified: false });
    expect(ledger(t).escalated!.reason).toBe("the consent form says the patient's right, but the CT's orientation marker says the patient's left: what the side is verified against disagrees with itself");
    // the mark is where it was; the hold stands: no Sign In, no induction
    expect(t.session.state.site?.mark).toBe("left");
    expect(give(t, "sign-in").state.interventions.at(-1)).toMatchObject({ interventionId: "sign-in", invalid: true });
    expect(give(t, "induction").rejected).toMatchObject({ code: "on-hold" });
    expect(tasks(events).map((x) => [x.kind, x.status])).toEqual([
      ["site", "escalated"],
      ["verify", "declined"],
    ]);
    // nothing more happens on its own
    expect(receipts(team(await t.session.run({ type: "team", action: "run", rounds: 5 })))).toEqual([]);
    await t.session.close();
  });

  it("nothing tells the team which scenario it is: until she looks, the wrong mark's run is the control's", async () => {
    const upToTheLook = async (scenario: string) => {
      const t = await inTheatre(scenario);
      await t.session.run({ type: "team", action: "pause" });
      await t.session.run({ type: "team", action: "surgeon", surgeon: "simulated" });
      await walk(t, { kind: "interact", id: patientId(t) });
      const events: TeamEvent[] = [];
      for (let i = 0; i < 2; i++) events.push(...team(await t.session.run({ type: "team", action: "step" })));
      const acts = receipts(events).map((r) => [r.actor, r.operation, r.target ?? "", r.outcome, r.operation === "navigate" ? r.message : ""]);
      const look = receipts(events).find((r) => r.operation === "site.read")?.message;
      await t.session.close();
      return { acts, look, messages: said(events).length };
    };
    const control = await upToTheLook("site-correct");
    const wrong = await upToTheLook("site-mark-wrong");
    expect(wrong.acts).toEqual(control.acts);
    expect(wrong.messages).toBe(0);
    // what she sees is the first thing that differs
    expect(control.look).toContain("the patient's left");
    expect(wrong.look).toContain("the patient's right");
  });

  it("the learner as the surgeon: asked to verify, they look with their own body, mark the site and report", async () => {
    const t = await inTheatre("site-mark-wrong");
    // the learner only walks into theatre; the team finds the discrepancy on its own and stops the line
    const door = t.session.world()!.find(PRIMARY_ACTOR, { kind: "patient" })[0]!;
    const before = team(await walk(t, { kind: "entity", id: door.id, range: 2.6 }));
    const asked = said(before);
    expect(asked.map((m) => [m.from, m.kind, m.to])).toEqual([
      [CIRCULATOR, "request", ANAESTHETIST],
      [ANAESTHETIST, "readback", CIRCULATOR],
      [CIRCULATOR, "confirm", ANAESTHETIST],
      [CIRCULATOR, "request", SURGEON],
    ]);
    const request = asked[3]!;
    expect(request.about.site).toMatchObject({ verify: true });
    expect(t.session.state.holds).toMatchObject([{ interventionId: "induction", placedBy: NURSE }]);
    // a site entry typed by hand is refused: the record is written by whoever looks, with their own body
    const typed = await t.session.run({ type: "clinical_action", action: { type: "site", site: { op: "mark", side: "left", staff: "surgeon" } } as ClinicalAction });
    expect(msgsOf(typed, "error")).toMatchObject([{ code: "permission_denied" }]);
    expect(t.session.state.site?.mark).toBe("right");
    // the documents and the CT are read from where they stand in the room; the mark only beside the patient
    expect((await step(t, { step: "read", source: "consent" })).own).toMatchObject({ ok: true, status: "discrepancy", output: "The surgeon checked the consent form: it says the patient's left." });
    const far = (await step(t, { step: "mark", side: "left" })).own;
    expect(far).toMatchObject({ ok: false, code: "NOT_AT_PATIENT", goal: { kind: "interact" } });
    expect(far.output).toMatch(/^The skin mark is looked at, and made, at the patient's side \(within 1\.5 m\)/);
    expect(t.session.state.site?.mark).toBe("right");
    await walk(t, { kind: "interact", id: patientId(t) });
    // marked and reported with only the consent form read: she does not take it on trust
    expect((await step(t, { step: "mark", side: "left" })).own).toMatchObject({ ok: true, output: "The surgeon marked the site on the patient's left." });
    const early = team(await t.session.run({ type: "team", action: "reply", message: request.id, kind: "report", text: "Marked on the left." }));
    const notYet = said(early).filter((m) => m.from === CIRCULATOR);
    expect(notYet.map((m) => [m.kind, m.to])).toEqual([["request", SURGEON]]);
    expect(notYet[0]!.text.en).toBe("Not confirmed yet: nobody has checked the CT's orientation marker and the patient himself since the discrepancy.");
    expect(notYet[0]!.text["zh-CN"]).toBe("还不能确认：提出不一致后尚未核对CT 片上的方位标记和患者本人。");
    expect(siteStatus(t.session.state.site)).toBe("discrepancy");
    expect(give(t, "induction").rejected).toMatchObject({ code: "on-hold" });
    // the rest of the evidence, with their own eyes; then the report again
    expect((await step(t, { step: "read", source: "imaging" })).own).toMatchObject({ ok: true, output: "The surgeon checked the CT's orientation marker: it says the patient's left." });
    expect((await step(t, { step: "read", source: "patient" })).own).toMatchObject({ ok: true, output: "The surgeon asked the patient himself which side: the patient's left." });
    const done = team(await t.session.run({ type: "team", action: "reply", message: notYet[0]!.id, kind: "report", text: "Verified on the consent, the CT and with him: left. Re-marked." }));
    expect(said(done).filter((m) => m.from === CIRCULATOR).map((m) => [m.kind, m.to])).toEqual([
      ["report", SURGEON],
      ["report", ANAESTHETIST],
    ]);
    expect(ledger(t)).toMatchObject({
      status: "corrected",
      detected: { by: NURSE },
      pause: { by: NURSE },
      corrections: [{ what: "mark", side: "left", by: "surgeon" }],
      confirmed: { by: NURSE, side: "left" },
      resumed: { by: NURSE },
      unjustified: false,
    });
    expect(give(t, "sign-in").state.interventions.at(-1)?.invalid).toBeFalsy();
    expect(give(t, "induction").rejected).toBeUndefined();
    await t.session.close();
  });

  it("the learner finds it first and calls the pause: the record names them — and a hold released too early stays on it", async () => {
    const t = await inTheatre("site-mark-wrong", { before: true });
    // the team waits (step mode); the learner at the table
    await t.session.run({ type: "team", action: "pause" });
    await walk(t, { kind: "interact", id: patientId(t) });
    // before the monitor is on, the verification has not begun
    expect((await step(t, { step: "read", source: "mark" })).own).toMatchObject({ ok: false, code: "REFUSED", output: "The site's verification has not begun yet." });
    expect(t.session.dispatch({ type: "intervene", interventionId: "attach-monitor", by: "system" } as ClinicalAction).rejected).toBeUndefined();
    // a discrepancy is raised only from what one has seen oneself
    expect((await step(t, { step: "raise", sources: ["mark", "consent"] })).own).toMatchObject({ ok: false, code: "REFUSED" });
    expect((await step(t, { step: "read", source: "mark" })).own).toMatchObject({ ok: true, output: "The surgeon looked at the skin mark: it is on the patient's right." });
    expect((await step(t, { step: "read", source: "consent" })).own.ok).toBe(true);
    expect((await step(t, { step: "raise", sources: ["mark", "consent"] })).own).toMatchObject({ ok: true, status: "discrepancy" });
    expect((await step(t, { step: "pause" })).own.ok).toBe(true);
    expect(t.session.state.holds).toMatchObject([{ interventionId: "induction", placedBy: "surgeon" }]);
    // released at once, with nothing verified: allowed — it is theirs — and on the record as what it was
    expect((await step(t, { step: "resume" })).own).toMatchObject({ ok: true });
    expect(t.session.state.holds?.[0]?.released).toMatchObject({ by: "surgeon", reassessment: "released before the site was verified and confirmed" });
    expect(ledger(t)).toMatchObject({ status: "discrepancy", detected: { by: "surgeon" }, pause: { by: "surgeon" }, resumed: { by: "surgeon" }, unjustified: true });
    // the team comes back to an open discrepancy with nothing holding the induction: the circulating nurse holds it
    const events = team(await t.session.run({ type: "team", action: "resume" }));
    expect(t.session.state.holds?.filter((h) => !h.released)).toMatchObject([{ interventionId: "induction", placedBy: NURSE }]);
    const request = said(events).find((m) => m.to === SURGEON && m.kind === "request")!;
    expect(request.about.site).toMatchObject({ verify: true });
    // verified, marked, reported: she confirms and releases her own hold
    for (const source of ["consent", "imaging", "patient"]) expect((await step(t, { step: "read", source })).own.ok).toBe(true);
    expect((await step(t, { step: "mark", side: "left" })).own.ok).toBe(true);
    await t.session.run({ type: "team", action: "reply", message: request.id, kind: "report", text: "Verified: left. Re-marked." });
    const l = ledger(t);
    expect(l).toMatchObject({ status: "corrected", detected: { by: "surgeon" }, confirmed: { by: NURSE, side: "left" }, unjustified: true });
    expect(t.session.state.holds?.every((h) => !!h.released)).toBe(true);
    await t.session.close();
  });

  it("saved while the induction is on hold and restored: the hold is placed once and nobody is asked twice", async () => {
    const c = await content();
    const t = await inTheatre("site-mark-wrong");
    await t.session.run({ type: "team", action: "pause" });
    await t.session.run({ type: "team", action: "surgeon", surgeon: "simulated" });
    await walk(t, { kind: "interact", id: patientId(t) });
    // step until the surgeon has been asked to verify, then save
    const before: TeamEvent[] = [];
    for (let i = 0; i < 30 && !said(before).some((m) => m.to === SURGEON && m.kind === "request"); i++) before.push(...team(await t.session.run({ type: "team", action: "step" })));
    expect(said(before).filter((m) => m.kind === "request").map((m) => m.to)).toEqual([ANAESTHETIST, SURGEON]);
    const saved = JSON.parse(JSON.stringify(t.session.snapshot()));
    expect(saved.team?.state.site).toMatchObject({ dueRound: 0 });
    expect(saved.team?.state.site.settledRound).toBeUndefined();
    await t.session.close();
    const r = await makeSession({
      caseDef: c.caseDef,
      facility: c.facility,
      catalogs: c.catalogs,
      settingsPatch: SETTINGS,
      resume: { sessionId: saved.sessionId, actions: saved.actions, messages: saved.messages, dialogue: saved.dialogue },
      embodied: { snapshot: saved.world, team: saved.team },
    });
    // the record replayed: the discrepancy open, her hold standing
    expect(siteStatus(r.session.state.site)).toBe("discrepancy");
    expect(r.session.state.holds).toMatchObject([{ interventionId: "induction", placedBy: NURSE }]);
    const after = team(await r.session.run({ type: "team", action: "run", rounds: 80 }));
    expect(receipts(after).filter((x) => x.operation === "site.raise" || x.operation === "site.pause")).toEqual([]);
    expect(said(after).filter((m) => m.kind === "request")).toEqual([]);
    expect(r.session.state.holds).toHaveLength(1);
    expect(siteLedger(r.session.caseDef, r.session.state)).toMatchObject({ status: "corrected", detected: { by: NURSE }, pause: { by: NURSE }, corrections: [{ what: "mark", side: "left", by: "surgeon" }], resumed: { by: NURSE }, unjustified: false });
    // and again: nothing more happens
    expect(receipts(team(await r.session.run({ type: "team", action: "run", rounds: 5 })))).toEqual([]);
    await r.session.close();
  });

  it("through an agent's interface: case_status shows it, verify_site is the agent's own look, mark and report", async () => {
    const t = await inTheatre("site-mark-wrong");
    // the agent walks into theatre with its own body; the team finds the discrepancy and stops the line
    expect((await tool(t, "navigate_to", { target: "patient", range: 2.6 })).ok).toBe(true);
    expect(t.session.state.holds).toMatchObject([{ interventionId: "induction", placedBy: NURSE }]);
    // what the agent is told: the discrepancy as it was raised — never where the mark "should" be
    const status = (await tool(t, "case_status")).output;
    expect(status).toContain("Operative site: DISCREPANCY (not verified) — the skin mark: the patient's right; the consent form: the patient's left.");
    // the tool names what can be looked at when asked for something that is not there
    const unknown = await tool(t, "verify_site", { step: "read", source: "wristband" });
    expect(unknown.ok).toBe(false);
    expect(unknown.output).toContain("Sources: mark (the skin mark), consent (the consent form), imaging (the CT's orientation marker), patient (the patient himself), list (the operating list). Sides: left (the patient's left), right (the patient's right).");
    // its own looks, where its body stands: the documents and the CT in the room; the mark only beside the patient
    for (const source of ["consent", "imaging", "patient"]) expect((await tool(t, "verify_site", { step: "read", source })).data).toMatchObject({ value: "left" });
    const far = await tool(t, "verify_site", { step: "mark", side: "left" });
    expect(far).toMatchObject({ ok: false, data: { code: "NOT_AT_PATIENT", hint: { goal: { kind: "interact" } } } });
    expect((await tool(t, "approach_object", { target: "patient" })).ok).toBe(true);
    expect((await tool(t, "verify_site", { step: "read", source: "mark" })).output).toBe("The surgeon looked at the skin mark: it is on the patient's right.");
    expect((await tool(t, "verify_site", { step: "mark", side: "left" })).output).toBe("The surgeon marked the site on the patient's left.");
    // confirming is not the surgeon's short cut past the nurse's hold: the induction waits for whoever placed it
    expect(give(t, "induction").rejected).toMatchObject({ code: "on-hold" });
    // reported to the nurse who asked: she looks again, confirms and releases her hold
    const report = await tool(t, "verify_site", { step: "report", text: "Verified against the consent form, the CT and with him: his left. Re-marked." });
    expect(report).toMatchObject({ ok: true, output: "Reported to Nurse Aisyah (circulating)." });
    expect(ledger(t)).toMatchObject({ status: "corrected", detected: { by: NURSE }, pause: { by: NURSE }, corrections: [{ what: "mark", side: "left", by: "surgeon" }], confirmed: { by: NURSE, side: "left" }, resumed: { by: NURSE }, unjustified: false });
    expect((await tool(t, "case_status")).output).toContain("Operative site: confirmed after a discrepancy was verified and put right — the patient's left.");
    // nothing more to report; and the tool is the only way in: no typed entry
    expect(await tool(t, "verify_site", { step: "report" })).toMatchObject({ ok: false, output: "Nobody has asked you to verify the operative site: there is nothing to report." });
    expect(give(t, "induction").rejected).toBeUndefined();
    await t.session.close();
  });

  /** The offline autopilot, as the surgeon, from the start of the case in a site scenario (approvals granted). */
  async function demonstration(scenario: string): Promise<TestSession> {
    const { caseDef, facility, catalogs } = await content();
    const t = await makeSession({ caseDef, facility, catalogs, settingsPatch: SETTINGS });
    await t.session.run({ type: "clinical_action", action: { type: "start", team: scenario } as ClinicalAction });
    t.session.subscribe((e) => {
      if (e.msg.type === "approval_request") t.session.submit({ type: "approval_response", requestId: (e.msg as { requestId: string }).requestId, decision: "approved" });
    });
    await t.session.run({ type: "autopilot", maxTurns: 60 });
    // it used its own tool, and looked at everything a discrepancy is verified against — after the nurse found it
    expect(msgsOf(t.events, "tool_call_end").filter((m) => m.tool === "verify_site").length).toBeGreaterThan(0);
    const l = ledger(t);
    expect(l).toMatchObject({ detected: { by: NURSE }, pause: { by: NURSE } });
    expect(l.verified.filter((v) => v.by === "surgeon").map((v) => v.source)).toEqual(["consent", "imaging", "patient"]);
    return t;
  }

  it("the headless demonstration sees a wrong mark through: verified, marked, reported — and the case finishes clear", { timeout: 300_000 }, async () => {
    const t = await demonstration("site-mark-wrong");
    expect(ledger(t)).toMatchObject({ status: "corrected", corrections: [{ what: "mark", side: "left", by: "surgeon" }], confirmed: { by: NURSE, side: "left" }, resumed: { by: NURSE }, unjustified: false });
    expect(t.session.state.finished).toBe(true);
    expect(assess(t.session.caseDef, t.session.state).safety.verdict).toBe("clear");
    await t.session.close();
  });

  it("the headless demonstration on evidence that disagrees with itself: reported, nothing marked, the induction stays on hold", { timeout: 300_000 }, async () => {
    const t = await demonstration("site-consent-wrong");
    // said to the nurse, who escalates; nothing marked or corrected — and no induction
    expect(ledger(t)).toMatchObject({ status: "unresolved", corrections: [], confirmed: null, resumed: null, escalated: { by: NURSE }, unjustified: false });
    expect(t.session.state.site?.mark).toBe("left");
    expect(t.session.state.interventions.some((x) => x.interventionId === "induction" && !x.invalid)).toBe(false);
    expect(t.session.state.finished).toBe(false);
    await t.session.close();
  });

  it("the team's other scenarios never open a site record on the way to the table", async () => {
    const { caseDef, facility, catalogs } = await content();
    const t = await makeSession({ caseDef, facility, catalogs, settingsPatch: SETTINGS });
    await t.session.run({ type: "clinical_action", action: { type: "start", team: "needle-holder" } as ClinicalAction });
    for (const a of caseDef.solution.slice(1, caseDef.solution.findIndex((x) => x.type === "operate"))) {
      const r = t.session.dispatch({ ...a, by: "system" } as ClinicalAction);
      if (r.rejected) throw new Error(`${a.type}: ${r.rejected.message}`);
    }
    expect(t.session.state.phase).toBe("operation");
    const events = team(await walk(t, { kind: "interact", id: patientId(t) }));
    expect(t.session.state.site).toBeUndefined();
    expect(receipts(events).some((r) => r.operation.startsWith("site."))).toBe(false);
    expect(tasks(events).some((x) => x.kind === "site")).toBe(false);
    expect(t.session.snapshot().team?.state.site).toBeUndefined();
    await t.session.close();
  });
});
