/**
 * IMPF Surgery Hospital: navigation and zoning on the compiled facility, run with ClinicalCraft's own
 * world model. `tools/check.sh` copies this file into `<ClinicalCraft>/packages/world/src/` for the run and
 * removes it afterwards (ClinicalCraft's vitest only includes `packages/*\/src/**`).
 *
 * The theatre teams' posts (the operating surgeon, the first and second assistants, against the west wall of OR 5 and
 * OR 7, the south wall of the simulation OR) are reachable and keep clear — out of every doorway, away from the wall
 * devices the learner works and from their approach, a name tag's width from every other post in the room —, and the
 * four sterile bodies of a full team — the surgeon, both assistants and the scrub nurse — find places of their own
 * within the operate range of OR 7's and OR 5's tables (ClinicalCraft docs/EMBODIED.md §8.5: within 1.5 m of the
 * patient, no body on another's place).
 *
 * The pack directory comes from $SURGERYCRAFT_CONTENT.
 */
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { compileFacility, parseCase, parseCatalog, parseFacility, parseRoomTemplate, type FacilityDefinition, type RoomTemplate } from "@clinicalcraft/core";
import { buildCollisionModel, staffBodyBox } from "./collision.js";
import type { NavGoal, NavPlan, Pose } from "./contracts.js";
import { GridAStarBackend } from "./nav/backend.js";
import { distanceToArea, footprintArea } from "./raster.js";
import { buildRegistry } from "./registry.js";

const CC = new URL("../../content/", import.meta.url).pathname;
const SC = `${process.env.SURGERYCRAFT_CONTENT ?? ""}/`;
const json = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const catalogs = [
  ...["materials", "core-clinical", "core-diagnostics", "core-furniture"].map((id) => `${CC}catalogs/${id}.json`),
  `${SC}catalogs/surgerycraft-or.json`,
].map((f) => {
  const r = parseCatalog(json(f));
  if (!r.ok) throw new Error(f);
  return r.value;
});
const templates: RoomTemplate[] = [CC, SC].flatMap((dir) =>
  readdirSync(`${dir}templates`)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const r = parseRoomTemplate(json(`${dir}templates/${f}`));
      if (!r.ok) throw new Error(f);
      return r.value;
    }),
);
const parsed = parseFacility(json(`${SC}facilities/impf-surgery-hospital.json`));
if (!parsed.ok) throw new Error(JSON.stringify(parsed.issues));
const compiled = compileFacility(parsed.value, templates);
if (!compiled.ok) throw new Error(JSON.stringify(compiled.issues));
const F: FacilityDefinition = compiled.facility;
// the operating-room case of the built-in library (term pregnancy for caesarean section)
const cr = parseCase(json(`${CC}cases/cmcr-1653406/case.json`));
if (!cr.ok) throw new Error("case");
const caseDef = cr.value;

/** A body's role, as a walk is planned for it. */
type Role = Parameters<GridAStarBackend["plan"]>[0]["role"];
const world = (slotId = F.patientSlots[0].id) => {
  const collision = buildCollisionModel(F, catalogs, { patients: [{ slotId, posture: "lying" }] });
  const registry = buildRegistry(F, catalogs, { caseDef, slotId, locale: "en" }, collision);
  const backend = new GridAStarBackend({ facility: F, collision, registry, locale: "en" });
  const spawn: Pose = { x: F.spawn.x, y: 0, z: F.spawn.z, yaw: 0, pitch: 0, level: "L0" };
  const plan = (goal: NavGoal, opts: { from?: Pose; role?: Role; accessibleOnly?: boolean; occupied?: { level: string; x: number; z: number }[] } = {}) =>
    backend.plan({ actorId: "actor:clinician", from: opts.from ?? spawn, goal, role: opts.role ?? "clinician", ...(opts.accessibleOnly ? { accessibleOnly: true } : {}), ...(opts.occupied ? { occupied: opts.occupied } : {}) });
  return { registry, plan, collision };
};
const ok = (p: NavPlan) => {
  if (!p.ok) throw new Error(`${p.code}: ${p.message} ${JSON.stringify(p.details ?? {})}`);
  return p;
};
const vias = (p: Extract<NavPlan, { ok: true }>) => p.path.filter((x) => x.via).map((x) => x.via);
const w = world();

describe("IMPF Surgery Hospital", () => {
  it("an operating-room case starts in OR 7 (emergency & obstetric), one storey up", () => {
    expect(F.patientSlots[0].id).toBe("or-7.slot");
    const p = ok(w.plan({ kind: "interact", id: "patient" }));
    expect(p.target.level).toBe("L1");
    expect(vias(p)).toHaveLength(1);
  });

  it("a bed (accessible route) takes a bed lift, never the stairs", () => {
    const p = ok(w.plan({ kind: "interact", id: "patient" }, { accessibleOnly: true }));
    expect(vias(p).length).toBeGreaterThan(0);
    expect(vias(p).every((v) => String(v).startsWith("connector:bed-lift"))).toBe(true);
  });

  it("every interactive placement is reachable by a clinician from the spawn", () => {
    const fails = w.registry
      .ofKind("equipment")
      .filter((e) => e.interaction !== "none")
      .filter((e) => !w.plan({ kind: "interact", id: e.id }).ok)
      .map((e) => e.id);
    expect(fails).toEqual([]);
  });

  it("every patient slot (8 ORs, 8 PACU bays, 5 pre-op bays) is reachable", () => {
    expect(F.patientSlots).toHaveLength(21);
    const fails = F.patientSlots.filter((s) => !world(s.id).plan({ kind: "interact", id: "patient" }).ok).map((s) => s.id);
    expect(fails).toEqual([]);
  });

  it("the theatre teams' posts are reachable: OR 7's surgeon and second assistant, OR 5's and the simulation OR's surgeon, first and second assistants", () => {
    const posts = ["or-7-surgeon", "or-7-camera", "or-5.surgeon", "or-5.first-assistant", "or-5.second-assistant", "l0-sim-or.surgeon", "l0-sim-or.first-assistant", "l0-sim-or.second-assistant"];
    for (const id of posts) {
      const staff = F.staff.find((x) => x.id === id);
      expect(staff, id).toMatchObject({ role: "attending" });
      ok(w.plan({ kind: "interact", id: `staff:${id}` }));
      // and from the post, the patient's table (OR 7 and OR 5) or the training station (the simulation OR)
      const from: Pose = { x: staff!.x, y: 0, z: staff!.z, yaw: 0, pitch: 0, level: w.registry.entity(`staff:${id}`)!.level };
      const target = id.startsWith("l0-sim-or") ? "eq:l0-sim-vats-trainer" : "patient";
      ok((id.startsWith("or-5") ? world("or-5.slot") : w).plan({ kind: "interact", id: target }, { from, role: "attending" }));
    }
  });

  it("the surgeons' posts keep clear: out of every doorway, away from the wall devices the learner works and their approach, and a name tag's width from every other post in the room", () => {
    const rooms: [string, string, string[]][] = [
      ["or-7", "or-7.slot", ["or-7-surgeon", "or-7-camera"]],
      ["or-5", "or-5.slot", ["or-5.surgeon", "or-5.first-assistant", "or-5.second-assistant"]],
      ["l0-sim-or", "or-7.slot", ["l0-sim-or.surgeon", "l0-sim-or.first-assistant", "l0-sim-or.second-assistant"]],
    ];
    // the wall devices the learner works or reads: the WHO board, the records terminal, the control panel, the count
    // board, the RF wand, the hand rub, the PACS display — and, by the walls, every other device the learner works
    // (the infant warmer, the drug and airway trolleys…)
    const WALL = /\.(checklist|records|control-panel|count-board|rf-wand|sanitizer|pacs)$/u;
    const overlaps = (a: { minX: number; maxX: number; minZ: number; maxZ: number }, b: typeof a) => a.minX < b.maxX && b.minX < a.maxX && a.minZ < b.maxZ && b.minZ < a.maxZ;
    const toSegment = (x: number, z: number, a: { x: number; z: number }, b: { x: number; z: number }) => {
      const dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz;
      const t = l2 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)) : 0;
      return Math.hypot(x - a.x - t * dx, z - a.z - t * dz);
    };
    const bad: string[] = [];
    for (const [roomId, slot, posts] of rooms) {
      const here = world(slot);
      const room = F.rooms.find((r) => r.id === roomId)!;
      const level = here.registry.entity(`staff:${posts[0]}`)!.level;
      const rect = { minX: room.rect.x - room.rect.w / 2, maxX: room.rect.x + room.rect.w / 2, minZ: room.rect.z - room.rect.d / 2, maxZ: room.rect.z + room.rect.d / 2 };
      const doorways = here.collision.doors.filter((d) => d.level === level);
      const devices = here.registry.ofKind("equipment").filter((e) => e.room === roomId && WALL.test(e.id));
      expect(devices.length, roomId).toBeGreaterThanOrEqual(5);
      const sideOf = (b: { minX: number; maxX: number; minZ: number; maxZ: number }) => {
        const gaps = { w: b.minX - rect.minX, e: rect.maxX - b.maxX, n: b.minZ - rect.minZ, s: rect.maxZ - b.maxZ };
        const side = (Object.keys(gaps) as (keyof typeof gaps)[]).reduce((m, k) => (gaps[k] < gaps[m] ? k : m));
        return { side, gap: gaps[side] };
      };
      const others = here.registry
        .ofKind("equipment")
        .filter((e) => e.room === roomId && !WALL.test(e.id) && e.interaction !== "none" && e.portable !== "handheld" && e.footprint && e.footprint.w * e.footprint.d >= 0.03)
        .filter((e) => sideOf(footprintArea(e)).gap <= 0.6);
      // where the learner stands to work each wall device, coming in by each of the room's doors or from its middle
      const inside = (x: number, z: number): Pose => ({ x: Math.min(Math.max(x, rect.minX + 0.7), rect.maxX - 0.7), y: 0, z: Math.min(Math.max(z, rect.minZ + 0.7), rect.maxZ - 0.7), yaw: 0, pitch: 0, level });
      const starts = [...doorways.filter((d) => d.rooms.includes(roomId)).map((d) => inside(d.centre.x, d.centre.z)), inside(room.rect.x, room.rect.z)];
      const stands = devices
        .filter((e) => e.interaction !== "none")
        .flatMap((e) => starts.map((from) => here.plan({ kind: "interact", id: e.id }, { from })).flatMap((p) => (p.ok ? [{ id: e.id, at: p.target, device: e.position }] : [])))
        .filter((s, i, all) => all.findIndex((t) => t.id === s.id && t.at.x === s.at.x && t.at.z === s.at.z) === i);
      expect(new Set(stands.map((s) => s.id)).size, roomId).toBeGreaterThanOrEqual(4);
      // the face of each wall device: 1.6 m into the room (1 m for the other devices by the walls), 0.3 m beyond it on
      // either side
      const fronts = [...devices.map((e) => [e, 1.6] as const), ...others.map((e) => [e, 1] as const)].map(([e, depth]) => {
        const b = footprintArea(e);
        const { side } = sideOf(b);
        const front = side === "n" ? { ...b, minX: b.minX - 0.3, maxX: b.maxX + 0.3, maxZ: b.maxZ + depth } : side === "s" ? { ...b, minX: b.minX - 0.3, maxX: b.maxX + 0.3, minZ: b.minZ - depth } : side === "w" ? { ...b, minZ: b.minZ - 0.3, maxZ: b.maxZ + 0.3, maxX: b.maxX + depth } : { ...b, minZ: b.minZ - 0.3, maxZ: b.maxZ + 0.3, minX: b.minX - depth };
        return { id: e.id, front };
      });
      for (const id of posts) {
        const post = F.staff.find((x) => x.id === id)!;
        expect(post.room, id).toBe(roomId);
        const body = staffBodyBox(post.x, post.z);
        for (const d of doorways) if (overlaps(body, d.area)) bad.push(`${id} stands in the doorway of ${d.id}`);
        for (const f of fronts) if (overlaps(body, f.front)) bad.push(`${id} stands before ${f.id}`);
        for (const s of stands) {
          if (Math.hypot(s.at.x - post.x, s.at.z - post.z) < 1.5) bad.push(`${id} stands 1.5 m or less from where one works ${s.id} (${s.at.x}, ${s.at.z})`);
          else if (toSegment(post.x, post.z, s.at, s.device) < 0.55) bad.push(`${id} stands between ${s.id} and where one works it (${s.at.x}, ${s.at.z})`);
        }
        for (const other of F.staff.filter((x) => x.room === roomId && x.id !== id)) {
          if (Math.hypot(other.x - post.x, other.z - post.z) < 1.5) bad.push(`${id} stands within 1.5 m of ${other.id}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("a full team fits at the table: the surgeon, both assistants and the scrub nurse each find a place of their own within the operate range, at OR 7 and at OR 5", () => {
    const teams: [string, string[]][] = [
      ["or-7.slot", ["or-7-surgeon", "or-7-assistant", "or-7-camera", "or-7.scrub-nurse"]],
      ["or-5.slot", ["or-5.surgeon", "or-5.first-assistant", "or-5.second-assistant", "or-5.scrub-nurse"]],
    ];
    for (const [slot, members] of teams) {
      const here = world(slot);
      const patient = here.registry.ofKind("patient")[0]!;
      const occupied: { level: string; x: number; z: number }[] = [];
      for (const id of members) {
        const staff = F.staff.find((x) => x.id === id)!;
        const from: Pose = { x: staff.x, y: 0, z: staff.z, yaw: 0, pitch: 0, level: patient.level };
        // (a walk to the patient ending within the operate range, on a cell no body placed before stands on)
        const p = ok(here.plan({ kind: "entity", id: patient.id, range: 1.5 }, { from, role: staff.role as Role, occupied }));
        // within the operate range (the spatial policy's at-patient 1.5 m), on a place nobody else stands on
        expect(distanceToArea(p.target.x, p.target.z, footprintArea(patient)), `${slot} ${id}`).toBeLessThanOrEqual(1.5);
        occupied.push({ level: p.target.level, x: p.target.x, z: p.target.z });
      }
      expect(occupied).toHaveLength(4);
    }
  });

  it("zoning: porters stay out of the sterile core, non-clinical roles out of the ORs, radiology only in the hybrid OR", () => {
    expect(w.plan({ kind: "interact", id: "eq:l1-iuss" }, { role: "porter" })).toMatchObject({ ok: false, code: "ACCESS_DENIED" });
    expect(w.plan({ kind: "interact", id: "eq:or-3.anaesthesia" }, { role: "receptionist" })).toMatchObject({ ok: false, code: "ACCESS_DENIED" });
    expect(w.plan({ kind: "interact", id: "eq:or-3.anaesthesia" }, { role: "lab-tech" })).toMatchObject({ ok: false, code: "ACCESS_DENIED" });
    ok(w.plan({ kind: "interact", id: "eq:or-1.c-arm" }, { role: "radiologist" }));
    expect(w.plan({ kind: "interact", id: "eq:or-3.anaesthesia" }, { role: "radiologist" })).toMatchObject({ ok: false, code: "ACCESS_DENIED" });
    ok(w.plan({ kind: "interact", id: "eq:l0-reception-records" }, { role: "receptionist" }));
  });
});
