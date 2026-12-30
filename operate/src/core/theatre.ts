/**
 * An operation under way: the hands (one pointer and the instrument in it), the field, the body, and the recorded steps
 * with what the hands must do at each. Instruments act on the field wherever they are used; goals only watch.
 */
import { Body, type Anaesthesia, type Baseline } from "./body.ts";
import { Field, rot, type Event, type FieldSpec, type Hit, type Margin, type Name, type Piece, type Slit, type Tube } from "./field.ts";
import { USUAL, WORDS, type Goal } from "./goals.ts";
import { noise3, seeded } from "./noise.ts";
import { blend, capsule, rough, sphere, type Sdf } from "./sdf.ts";
import { tissueOf } from "./tissue.ts";
import { TOOLS, type Tool } from "./tools.ts";
import { add, clamp, cross, dist, dot, ease, len, lerp3, mad, mul, norm, smooth, sub, type V3 } from "./vec.ts";

export interface Step {
  id: string;
  name: Name;
  /** What the record says was done and found: shown when the step is finished. */
  told: Name;
  goals: Goal[];
}
export interface Hazard {
  id: string;
  name: Name;
  why: Name;
  /** The structure that suffers when it is done here with the hands. */
  hurts?: string[];
  /** Or a note code that shows it. */
  notes?: string[];
}
export interface CaseSpec {
  id: string;
  num: number;
  title: Name;
  operation: Name;
  patient: { age: number; ageUnit: string; sex: string; name: Name };
  anaesthesia: Anaesthesia;
  baseline: Baseline;
  weight?: number;
  field: () => FieldSpec;
  /** Other views of the same operation, by name: the skin over it, the picture on the X-ray screen. */
  also?: Record<string, () => FieldSpec>;
  steps: Step[];
  hazards: Hazard[];
  /** What the operation does to the body as it starts. */
  start?: (t: Theatre) => void;
}

export interface Input {
  /** Ray through the pointer, now. */
  from: V3;
  dir: V3;
  /** Right and up of the picture. */
  right: V3;
  up: V3;
  down: boolean;
  /** Pointer over the picture. */
  on: boolean;
  /** Moved since last time, in picture heights. */
  dx: number;
  dy: number;
  /** World width of one picture height at the target (mm). */
  span: number;
}

export interface Tally {
  code: string;
  text: Name;
  bad: boolean;
  n: number;
  step: string;
}
export interface Mark {
  at: V3;
  n?: V3;
  kind: "dot" | "line" | "done" | "ring" | "aim" | "edge";
  r?: number;
  to?: V3;
}

const NONE: Name = { en: "", zh: "" };
const nm = (en: string, zh: string): Name => ({ en, zh });

export class Theatre {
  field: Field;
  /** Fields already entered: each keeps its state. */
  readonly fields = new Map<string, Field>();
  /** Told when a recorded step has been completed by hand (the host records and scores it). */
  onStep: ((id: string) => void) | null = null;
  get lost(): number {
    let ml = 0;
    for (const f of this.fields.values()) ml += f.blood.lost;
    return ml;
  }
  /** Move to another field of the operation. */
  go(name: string): void {
    let f = this.fields.get(name);
    if (!f) {
      const make = name === "main" ? this.c.field : this.c.also?.[name];
      if (!make) throw new Error(`${this.c.id}: no field ${name}`);
      this.fields.set(name, (f = new Field(make())));
    }
    this.field = f;
    this.hit = this.last = null;
  }
  readonly body: Body;
  stepAt = 0;
  goalAt = 0;
  tool: Tool = TOOLS.scalpel;
  /** Where the tip is, and how its shaft leans. */
  tip: V3 = [0, 0, 0];
  lean: V3 = [0, 0, 1];
  hit: Hit | null = null;
  readonly tally = new Map<string, Tally>();
  readonly said: { text: Name; at: number; bad: boolean; who?: Name }[] = [];
  readonly cues: string[] = [];
  t = 0;
  over = false;
  /** Numbers the hands are working to now: for the picture's own read-out. */
  gauge: { label: Name; value: number; max: number; ok: [number, number]; unit: string; digits: number } | null = null;
  aim: { x: number; y: number } | null = null;
  busy = false;
  heat = 0;
  jaws = 0.5;
  private readonly rnd: () => number;
  private g: Record<string, number> = {};
  private from: V3 | null = null;
  private last: Hit | null = null;
  private was = false;
  private held: Piece | null = null;
  private grab: V3 | null = null;
  private pressed = 0;
  private readonly deviations: number[] = [];
  readonly times: number[] = [];
  private readonly found = new Set<string>();
  /** Doing the work without a hand (the demonstration and the tests). */
  auto = false;

  constructor(readonly c: CaseSpec) {
    this.field = new Field(c.field());
    this.fields.set("main", this.field);
    const years = c.patient.ageUnit.startsWith("month") ? c.patient.age / 12 : c.patient.ageUnit.startsWith("day") ? c.patient.age / 365 : c.patient.age;
    const kg = c.weight ?? (years < 1 ? 3.5 + years * 6 : years < 12 ? 8 + years * 2.4 : years < 16 ? 45 : c.patient.sex === "female" ? 58 : 68);
    this.body = new Body(c.baseline, years, c.patient.sex, kg, c.anaesthesia);
    this.rnd = seeded(c.num * 977 + 13);
    c.start?.(this);
    this.begin();
  }

  get step(): Step | null {
    return this.c.steps[this.stepAt] ?? null;
  }
  get goal(): Goal | null {
    return this.step?.goals[this.goalAt] ?? null;
  }

  /* ---------------- telling ---------------- */

  note(code: string, text: Name, bad: boolean, at: V3 | null = null): void {
    const k = this.tally.get(code);
    if (k) k.n++;
    else this.tally.set(code, { code, text, bad, n: 1, step: this.step?.id ?? "" });
    const same = this.said.find((s) => s.text.en === text.en && this.t - s.at < 9);
    if (!same) this.said.push({ text, at: this.t, bad });
    void at;
    const h = this.c.hazards.find((x) => x.notes?.includes(code));
    if (h) this.note(`hazard:${h.id}`, h.why, true);
  }
  say(text: Name, bad = false, who?: Name): void {
    this.said.push({ text, at: this.t, bad, who });
  }
  cue(c: string): void {
    this.cues.push(c);
  }

  /** What a goal works on, in words. */
  subject(g: Goal): Name {
    if (g.of) return g.of;
    const f = this.field;
    const id = "slit" in g ? g.slit : "region" in g ? g.region : "margin" in g ? g.margin : "tube" in g ? g.tube : "piece" in g ? g.piece : "prop" in g && g.prop ? g.prop : "label" in g ? null : "at" in g && typeof g.at === "string" ? g.at : "spots" in g && typeof g.spots[0] === "string" ? g.spots[0] : null;
    if ("label" in g && g.label) return g.label;
    return (id && f.nameOf(id)) || this.step?.name || NONE;
  }
  words(g: Goal | null = this.goal): Name {
    if (!g) return NONE;
    if (g.say) return g.say;
    const w = g.do === "hold" && !("reads" in g && g.reads) ? WORDS.holdPlain : WORDS[g.do], x = this.subject(g);
    return { en: w.en.replace("{x}", x.en), zh: w.zh.replace("{x}", x.zh) };
  }
  usual(g: Goal | null = this.goal): Tool {
    return TOOLS[g?.tool ?? USUAL[g?.do ?? "look"]] ?? TOOLS.hand;
  }

  /* ---------------- steps ---------------- */

  private begin(): void {
    const g = this.goal;
    this.g = {};
    this.packed = null;
    this.gauge = null;
    this.aim = null;
    this.pressed = 0;
    this.deviations.length = 0;
    if (!g) return;
    if (g.in) this.go(g.in);
    if (g.do === "place" && this.field.props.has(g.prop)) this.field.props.get(g.prop)!.from = null;
    g.first?.(this);
    if ("prop" in g && g.prop) {
      const p = this.field.props.get(g.prop);
      if (!p) throw new Error(`${this.c.id} ${this.step?.id}: no prop ${g.prop}`);
      if (g.do === "place" || g.do === "deploy" || g.do === "thread") p.shown = 1;
      const lift = norm(p.spec.dir ?? [0, 0, 1]), up = dot(lift, this.outward) > 0.4 ? lift : this.outward; // it waits in front of the tissue, not in it
      if (g.do === "place") p.from ??= g.from ?? add(p.spec.at, add(mul(up, 14 * this.field.unit), [22 * this.field.unit, -18 * this.field.unit, 0]));
      this.field.epoch++;
    }
    if (g.do === "drill" || g.do === "inject") {
      this.g.ax = (this.rnd() - 0.5) * 30;
      this.g.ay = (this.rnd() < 0.5 ? -1 : 1) * (8 + this.rnd() * 8);
    }
    if (g.do === "dial") this.g.v = g.start;
    if (g.do === "deploy") this.g.off = (this.rnd() < 0.5 ? -1 : 1) * (0.10 + this.rnd() * 0.08);
    if (g.do === "drill" && g.prop) this.field.props.get(g.prop)!.shown = 0;
    this.tool = this.usual(g);
  }
  /** The goal is met: go on. */
  private done(): void {
    const g = this.goal!;
    this.cue("done");
    this.release();
    this.spent = this.pressing;
    this.gauge = null;
    this.aim = null;
    g.then?.(this);
    this.goalAt++;
    if (this.goalAt >= this.step!.goals.length) {
      this.times.push(this.t);
      this.onStep?.(this.step!.id);
      this.say(this.step!.told, false, this.step!.name);
      this.stepAt++;
      this.goalAt = 0;
      if (!this.step) {
        this.over = true;
        return;
      }
    }
    this.begin();
  }
  private release(): void {
    this.field.soft.holds.delete("hand");
    this.field.soft.holds.delete("poke");
    this.field.soft.holds.delete("tug");
    this.pullFrom = null;
    this.held = null;
    this.from = null;
    this.busy = false;
    this.heat = 0;
  }

  /** Finish the goal as a skilled hand would, at once (tests, and "do it for me"). */
  finish(): void {
    const g = this.goal;
    if (!g) return;
    const f = this.field;
    switch (g.do) {
      case "cut": {
        const s = f.slit(g.slit);
        this.cutAlong(s, g.to ?? s.spec.depth);
        break;
      }
      case "open": f.slit(g.slit).want = f.slit(g.slit).spec.max * (g.share ?? 1); break;
      case "clear": case "eat": this.takeRegion(g.region, 1); break;
      case "sep": case "saw": this.freeMargin(f.margins.get(g.margin)!); break;
      case "take": this.lift(this.pieceOf(g.margin, g.part), true); break;
      case "bend": f.flexGoal = 0; break;
      case "reduce": { const p = this.pieceOf(g.piece); p.goal = [0, 0, 0]; p.turnGoal = 0; break; }
      case "flap": { const p = this.pieceOf(g.margin); if (g.axis) p.axis = norm(g.axis); p.turnGoal = g.turn; break; }
      case "drill": this.bore(g, 1); break;
      case "place": { const p = f.props.get(g.prop)!; p.at = p.spec.at; p.from = null; p.goalPhase = 1; break; }
      case "strike": f.props.get(g.prop)!.goalPhase = 1; break;
      case "stitch": { const s = f.slit(g.slit); const n = g.n ?? this.stitchCount(s); s.want = 0; for (let i = 0; i < n; i++) s.stitches.push({ s: (i + 0.5) / n, bite: 4 * f.unit, skew: 0, age: 0 }); f.epoch++; break; }
      case "clip": for (const u of g.at) f.close(g.tube, u, g.kind ?? "clip"); break;
      case "divide": f.divide(g.tube, g.at); break;
      case "staple": this.fire(g.tube, g.at); break;
      case "unclamp": { const t = f.tubes.get(g.tube)!; const k = t.closures.filter((c) => c.kind !== "clamp"); t.closures.length = 0; t.closures.push(...k); f.epoch++; break; }
      case "inject": for (const s of g.spots) this.wheal(this.placeOf(s), g); break;
      case "wash": f.blood.irrigate(this.placeOf(g.at ?? f.spec.camera.target), 40 * f.unit, 0); f.blood.film.fill(0); break;
      case "dry": f.blood.pool = 0; f.blood.film.fill(0); break;
      case "seal": for (const s of f.blood.sources) s.open = 0; break;
      case "dial": g.on?.(this, (g.ok[0] + g.ok[1]) / 2); break;
      case "thread": { const p = f.props.get(g.prop)!; p.goalPhase = g.to; p.phase = g.to; break; }
      case "inflate": { const p = f.props.get(g.prop)!; p.goalPhase = 1; g.on?.(this, (g.ok[0] + g.ok[1]) / 2); break; }
      case "deploy": { const p = f.props.get(g.prop)!; p.at = p.spec.at; p.goalPhase = 1; break; }
      case "pack": this.fillRegion(g.region, g.layer, 1); break;
      case "press": case "note": if (g.cue) this.cue(g.cue); break;
    }
    this.done();
  }

  /* ---------------- shared acts ---------------- */

  placeOf(s: string | V3): V3 {
    return typeof s === "string" ? this.field.spot(s) : s;
  }
  pieceOf(id: string, part?: [number, number]): Piece {
    const m = this.field.margins.get(id);
    if (m) return m.piece ?? this.field.free(m);
    if (this.field.tubes.has(id)) return this.field.freeTube(id, part?.[0], part?.[1]);
    const p = this.field.pieces.find((x) => x.vol.id === id);
    if (!p) throw new Error(`no piece ${id}`);
    return p;
  }
  stitchCount(s: Slit): number {
    return clamp(Math.round(s.curve.length / Math.max(5, s.curve.length * 0.07) / 1.7), 3, 9);
  }
  private cutAlong(s: Slit, to: number): void {
    const f = this.field, n = 60;
    for (let i = 0; i < n; i++) this.groove(s, i / n, (i + 1) / n, to);
    s.cut.fill(0).fill(to, 0, s.cut.length);
    f.blood.touch();
  }
  /** Part the tissue along a stretch of a wound down to `deep`. */
  private groove(s: Slit, a: number, b: number, deep: number, dry = 1): void {
    const f = this.field;
    for (const id of s.spec.in) {
      const v = f.vols.get(id);
      if (!v) continue;
      const g = f.wedge(s, a, b, deep, v.vol.h);
      f.take(id, g.shape, g.lo, g.hi, { at: g.at, dry: 0.35 * dry });
    }
  }
  private regionOf(id: string) {
    const r = this.field.spec.regions?.[id];
    if (!r) throw new Error(`${this.c.id}: no region ${id}`);
    return r;
  }
  /** Where a region is looked at: points inside it, close enough together that thin tissue has some too. */
  private readonly points = new WeakMap<object, { pts: V3[]; step: number }>();
  private pointsOf(id: string): { pts: V3[]; step: number } {
    const r = this.regionOf(id), have = this.points.get(r);
    if (have) return have;
    const vol = this.field.vols.get(r.in)!.vol;
    let step = Math.max(vol.h, Math.cbrt((r.hi[0] - r.lo[0]) * (r.hi[1] - r.lo[1]) * (r.hi[2] - r.lo[2])) / 12), pts: V3[] = [];
    for (;;) {
      pts = [];
      for (let z = r.lo[2]; z <= r.hi[2]; z += step) for (let y = r.lo[1]; y <= r.hi[1]; y += step) for (let x = r.lo[0]; x <= r.hi[0]; x += step) if (r.region(x, y, z) < 0 && vol.depth(x, y, z) > 0) pts.push([x, y, z]);
      if (pts.length >= 60 || step <= vol.h * 1.001) break;
      step = Math.max(vol.h, step * 0.7);
    }
    const out = { pts, step };
    this.points.set(r, out);
    return out;
  }
  /** Share of a region already gone. */
  regionShare(id: string): number {
    const vol = this.field.vols.get(this.regionOf(id).in)!.vol, { pts } = this.pointsOf(id);
    if (!pts.length) return 1;
    let n = 0;
    for (const p of pts) if (vol.at(p[0], p[1], p[2]) > 0) n++;
    return n / pts.length;
  }
  private busyIn(id: string): boolean {
    const r = this.regionOf(id), h = this.hit;
    if (!h) return false;
    const U = 6 * this.field.unit, p = h.rest;
    return p[0] > r.lo[0] - U && p[1] > r.lo[1] - U && p[2] > r.lo[2] - U && p[0] < r.hi[0] + U && p[1] < r.hi[1] + U && p[2] < r.hi[2] + U;
  }
  /** Finish a region outright (the last of a hole whose start was made by hand). */
  clear(region: string): void {
    this.takeRegion(region, 0.5);
  }
  /** Volume (mm³) of a region of work. */
  private regionSize(id: string): number {
    const { pts, step } = this.pointsOf(id);
    return Math.max(1, pts.length * step ** 3);
  }
  /** What the tissue of a region is made of: how fatty, and how big its lobules are. */
  private regionTissue(id: string): { oil: number; lob: number } {
    const r = this.regionOf(id), v = this.field.vols.get(r.in), { pts } = this.pointsOf(id);
    if (!v || !pts.length) return { oil: 0, lob: 3 };
    // the fattiest thing in it: a veil over fat is still fat to clear
    let oil = 0, lob = 3;
    for (let i = 0; i < pts.length; i += Math.max(1, Math.floor(pts.length / 16))) {
      const t = tissueOf(v.vol.layerAt(pts[i]).kind);
      if (t.oil > oil) (oil = t.oil), (lob = t.size);
    }
    return { oil, lob: Math.max(lob, 2 * v.vol.h) };
  }
  private takeRegion(id: string, dry: number): void {
    const r = this.regionOf(id), { oil, lob } = this.regionTissue(id);
    // fat comes away lobule by lobule: its bed is left lumpy, with strands of the septa standing at the edges
    const shape = oil > 0.35 ? rough(r.region, 0.45 * lob * oil, lob * 0.8, 3.1) : r.region;
    const spare = oil > 0.35 ? (x: number, y: number, z: number): boolean => r.region(x, y, z) > -0.75 * lob && noise3(x / (lob * 0.9) + 7.7, y / (lob * 0.9), z / (lob * 0.9)) > 0.58 : undefined;
    this.field.take(r.in, shape, r.lo, r.hi, { at: mul(add(r.lo, r.hi), 0.5), dry: 0.25 * dry, spare, oil });
  }
  private fillRegion(id: string, layer: number, share: number): void {
    const r = this.regionOf(id), v = this.field.vols.get(r.in)!;
    void share;
    v.vol.add(r.region, r.lo, r.hi, layer);
    this.field.shapes++;
    this.field.blood.touch();
  }
  private freeMargin(m: Margin): Piece {
    this.field.blood.touch();
    return this.field.free(m);
  }
  private lift(p: Piece, out: boolean): void {
    if (out) {
      p.goal = add(p.move, mul(this.outward, 40 * this.field.unit));
      p.out = true;
      this.field.epoch++;
      this.field.blood.touch();
    }
  }
  /** A piece handed off without a goal of its own. */
  toss(margin: string): void {
    const p = this.field.margins.get(margin)?.piece;
    if (p && !p.out) this.lift(p, true);
  }
  /** Towards the operator. */
  get outward(): V3 {
    const c = this.field.spec.camera;
    return norm(sub(c.at, c.target));
  }
  private bore(g: Extract<Goal, { do: "drill" }>, share: number): void {
    const f = this.field, a = this.placeOf(g.at), b = this.placeOf(g.to), end = lerp3(a, b, share);
    if (g.vol) {
      const r = Math.max(g.r, f.vols.get(g.vol)!.vol.h * 0.8), lo: V3 = [0, 0, 0], hi: V3 = [0, 0, 0], s = mad(a, norm(sub(b, a)), -r * 2);
      for (let i = 0; i < 3; i++) (lo[i] = Math.min(s[i], end[i]) - r * 1.5), (hi[i] = Math.max(s[i], end[i]) + r * 1.5);
      f.take(g.vol, capsule(s, end, r), lo, hi, { at: a, dry: 0.4 });
    }
    if (g.prop) {
      const p = f.props.get(g.prop)!;
      p.shown = 1;
      p.phase = p.goalPhase = share;
      if (share >= 1) f.epoch++;
    }
  }
  private wheal(p: V3, g: Extract<Goal, { do: "inject" }>, share = 1): void {
    const f = this.field, r = (g.swell ?? 1) * 7 * f.unit, h = (g.swell ?? 1) * 2.1 * f.unit * share;
    const w = f.wheals.find((x) => dist(x.at, p) < 1e-3);
    if (w) w.h = h;
    else if (f.wheals.length < 8) f.wheals.push({ at: p, n: this.surfaceOut(p), r, h, tint: g.tint ?? 0 });
  }
  private surfaceOut(p: V3): V3 {
    let best = this.outward, d = 6 * this.field.unit;
    for (const v of this.field.vols.values()) {
      if (v.hidden) continue;
      const q = Math.abs(v.vol.at(p[0], p[1], p[2]));
      if (q < d) {
        d = q;
        best = v.vol.normal(p, v.vol.h * 2);
      }
    }
    return best;
  }
  private fire(tube: string, u: number): void {
    const f = this.field, t = f.tubes.get(tube)!, e = (t.r(u) * 1.1 + 1.2 * f.unit) / t.curve.length;
    f.close(tube, u - e, "staple");
    f.close(tube, u + e, "staple");
    f.divide(tube, u);
    this.cue("staple");
  }

  /* ---------------- the hand, every frame ---------------- */

  tick(dt: number, i: Input): void {
    this.t += dt;
    const b = this.body, f = this.field, shut = f.spec.limb && b.tourniquet > b.sbp + 20;
    b.tick(dt);
    f.breath = b.breath * (b.rr > 0 ? 1 : 0);
    f.beat = b.beat;
    const before = f.blood.lost;
    f.tick(dt, { map: b.map, cvp: b.cvp, shut });
    b.lose(f.blood.lost - before);
    this.warn();
    if (this.over) return;
    this.work(dt, i);
    this.carry();
    this.listen();
    this.was = i.down;
  }

  /** A lump in the hand rides with the instrument, then is let go and is gone. */
  private carry(): void {
    const c = this.carrying;
    if (!c) return;
    if (this.t > c.until || !this.tool.takes) {
      c.piece.goal = mad(c.piece.goal, norm(this.field.spec.down ?? [0, 0, -1]), 24 * this.field.unit);
      c.piece.out = true;
      this.carrying = null;
      return;
    }
    // it rides out of the wound, towards whoever is looking, and turns a little as it goes
    const cam = this.field.spec.camera, out = norm(sub(cam.at, cam.target));
    c.piece.goal = sub(mad(this.tip, out, 9 * this.field.unit), c.piece.centre);
    c.piece.turnGoal = 0.5;
  }

  /** Loss that matters is said out loud, once at each mark. */
  private warn(): void {
    const s = this.lost / this.body.bv0;
    for (const [at, en, zh] of [[0.08, "Anaesthetist: we are losing blood. Can you control it?", "麻醉医生：出血偏多，能否先控制？"], [0.18, "Anaesthetist: pressure is dropping. I am giving volume, please stop the bleeding.", "麻醉医生：血压在下降，我在补液，请先止血。"], [0.3, "Anaesthetist: blood is going in. This needs control now.", "麻醉医生：正在输血，必须立即控制出血。"]] as const)
      if (s > at && !this.found.has(`loss${at}`)) {
        this.found.add(`loss${at}`);
        this.note(`loss${at}`, nm(en, zh), true);
        this.body.give(at > 0.25 ? this.body.bv0 * 0.16 : this.body.bv0 * 0.2, at > 0.25);
      }
    if (this.body.pain > 0.45 && !this.body.asleep && !this.found.has("pain")) {
      this.found.add("pain");
      this.note("pain", nm("Patient: that hurts! The local has not reached there.", "患者：疼！这里麻药还没到。"), true);
    }
  }

  private listen(): void {
    for (const e of this.field.events.splice(0)) this.heard(e);
  }
  private heard(e: Event): void {
    if (e.type === "cue") return this.cue(e.cue);
    if (e.type === "bleed") {
      const what = e.name ?? nm("a vessel", "血管");
      if (e.kind === "artery" || e.kind === "vein") {
        this.cue(e.kind === "artery" ? "spurt" : "ooze");
        this.note(`bleed:${e.id}`, nm(`Bleeding from ${what.en}. Close it or hold pressure.`, `${what.zh}出血。请夹闭或压迫。`), true);
      } else this.note(`leak:${e.id}`, nm(`${cap(what.en)} is open and leaking.`, `${what.zh}破口，有液体漏出。`), true);
    } else if (e.type === "hurt") {
      // dividing what the step asks to be divided is no harm
      if (e.how === "cut" && [this.step, this.c.steps[this.stepAt - 1]].some((s) => s?.goals.some((g) => (g.do === "divide" || g.do === "staple") && g.tube === e.id))) return;
      const what = e.name ?? nm(e.id, e.id);
      const how = { cut: ["was cut", "被切断"], burn: ["was burnt", "被灼伤"], torn: ["was torn", "被撕裂"], crushed: ["was crushed", "被压榨"], pierced: ["was pierced", "被刺破"], stretched: ["was stretched", "被牵拉"] }[e.how];
      this.note(`hurt:${e.id}`, nm(`${cap(what.en)} ${how[0]}.`, `${what.zh}${how[1]}。`), true);
      this.cue("alarm");
      const h = this.c.hazards.find((x) => x.hurts?.includes(e.id));
      if (h) this.note(`hazard:${h.id}`, h.why, true);
    } else if (e.type === "note") {
      const h = this.c.hazards.find((x) => x.notes?.includes(e.code));
      if (h) this.note(`hazard:${h.id}`, h.why, true);
    }
  }

  private ray: { from: V3; dir: V3 } | null = null;
  /** A goal has just ended: what is still pressed belongs to it, not to the next one. */
  private packed: Map<number, number> | null = null;
  private spent = false;
  private m0: V3 = [0, 0, 0];
  private pressing = false;
  private work(dt: number, i: Input): void {
    this.pressing = i.down;
    if (this.spent) {
      if (i.down) i = { ...i, down: false };
      else this.spent = false;
    }
    this.ray = i;
    const f = this.field, T = this.tool, U = f.unit, g = this.goal;
    this.heat *= Math.exp(-5 * dt);
    this.jaws += ((i.down ? 0.08 : 0.55) - this.jaws) * ease(14, dt);
    this.busy = false;
    const start = i.down && !this.was, stop = !i.down && this.was;
    if (!i.on && !i.down) {
      this.hit = null;
      return;
    }
    // a hand that holds something keeps its depth; otherwise the tip rests on what is under it
    const keep = this.held || (this.from && (T.work === "grasp" || T.work === "retract"));
    if (!keep) {
      this.hit = f.pick(i.from, i.dir, { tubes: T.work !== "blade" && T.work !== "burr" ? true : true });
      if (this.hit) {
        const lift = i.down ? 0 : 2.2 * U;
        this.tip = add(this.hit.world, mul(i.dir, -lift));
        this.reachPast(g, i);
      } else this.tip = mad(i.from, i.dir, dot(sub(f.spec.camera.target, i.from), i.dir));
    }
    const h = this.hit;
    // tissue gives under the tip
    if (i.down && h && h.vol && ["blade", "blunt", "probe", "suck", "burr", "inject", "swab", "energy"].includes(T.work)) f.soft.holds.set("poke", { at: h.rest, to: mul(h.n, -1.1 * U), r: 6 * U, grip: 0.5 });
    else { f.soft.holds.delete("poke"); f.soft.holds.delete("tug"); this.pullFrom = null; }

    if (g?.do === "cut" && (T.work === "blade" || T.work === "energy" || T.work === "shears")) {
      const s = f.slit(g.slit), w = this.onWound(s, i), off = Math.max(0, Math.abs(w.t) - s.read(s.gape, w.u) / 2);
      if (off < 5.5 * U && dist(w.at, s.frame(w.u).c) < s.spec.max + 12 * U) {
        this.tip = add(w.at, mul(w.out, i.down ? -s.read(s.cut, w.u) * 0.8 : 1.5 * U));
        if (i.down) this.incise(s, w.u, off, dt);
        else this.g.u0 = -1;
        this.pointed(g, dt, i, start, stop);
        if (stop && this.goal === g) this.release();
        return;
      }
      this.g.u0 = -1;
    }
    if (g?.do === "saw" && f.margins.get(g.margin)!.plane && T.takes?.includes("bone") && this.sawing(f.margins.get(g.margin)!, dt, i)) {
      if (stop) this.release();
      if (f.margins.get(g.margin)!.share >= (g.share ?? 0.92)) this.pointed(g, dt, i, start, stop);
      return;
    }
    if (g && this.pointed(g, dt, i, start, stop)) return;
    if (this.goal !== g || this.field !== f) return;
    if (!h && !this.held && !this.from) {
      if (stop) this.last = null;
      return;
    }
    // whatever is handed over for it stops the bleeding
    switch (g?.do === "seal" && g.tool === T.id && T.work !== "suck" && T.work !== "wash" ? "bipolar" : T.work) {
      case "blade": case "energy": case "blunt": case "shears": case "burr": case "saw":
        if (i.down && h) this.sharp(h, dt, i);
        break;
      case "bipolar":
        if (i.down && h) {
          this.busy = true;
          this.heat = 1;
          this.sealAt(h.world, T.r * U * 1.9, dt * 1.6);
          if (h.tube && (T.work === "bipolar" || T.work === "energy")) this.burnTube(h.tube, h.u, dt);
        }
        break;
      case "suck":
        if (i.down) {
          this.busy = true;
          f.blood.suck(this.tip, T.r * U * 1.6, dt, 18 * U ** 1.5);
          if (h?.vol && g && (g.do === "clear" || g.do === "eat") && T.id === this.usual(g).id) this.sharp(h, dt, i);
        }
        break;
      case "wash":
        if (i.down) {
          this.busy = true;
          f.blood.irrigate(this.tip, T.r * U * 2, dt * 6 * U ** 2);
        }
        break;
      case "swab":
        if (i.down && h) {
          this.busy = true;
          f.blood.suck(h.world, T.r * U * 1.5, dt, 6);
          this.sealAt(h.world, T.r * U * 1.3, dt * 0.3, 3);
        }
        break;
      case "grasp": this.grasp(h, i, start, stop); break;
      case "retract": this.retract(h, i, start, stop); break;
      case "clip": case "tie":
        if (start && h?.tube) {
          f.close(h.tube, h.u, T.id === "vessel-clamp" ? "clamp" : T.work === "tie" ? "tie" : "clip");
          this.cue("clip");
          const s = f.tubes.get(h.tube)!.spec;
          if (s.critical && !(g && "tube" in g && g.tube === h.tube)) f.say({ type: "hurt", id: h.tube, how: "crushed", name: s.name, at: h.world });
        }
        break;
      case "staple": case "needle": case "drill": case "strike": case "place": case "inject": case "probe": case "look": case "advance": case "inflate": case "pack": break;
    }
    if (stop) {
      this.last = null;
      this.release();
    } else if (i.down) this.last = h;
  }

  private sealAt(p: V3, r: number, by: number, upTo = this.goal?.do === "seal" ? 12 * this.field.unit ** 2 + 5 : 4 * this.field.unit ** 2 + 1.2): void {
    // what bleeds just under an edge or in a crease is reached along the line of sight
    const o = this.ray, U = this.field.unit;
    if (o)
      for (const s of this.field.blood.sources) {
        const d = sub(s.at, o.from), along = dot(d, o.dir), miss = Math.sqrt(Math.max(0, dot(d, d) - along * along));
        if (s.open > 0 && miss < r && dist(s.at, p) > r && dist(s.at, p) < (this.goal?.do === "seal" ? 200 : 18) * U) return void (this.field.blood.seal(s.at, r * 0.5, by, upTo).length && this.cue("sealed"));
      }
    if (this.field.blood.seal(p, r, by, upTo).length) this.cue("sealed");
  }
  private burnTube(id: string, u: number, dt: number): void {
    const t = this.field.tubes.get(id)!, k = `burn:${id}`;
    this.g[k] = (this.g[k] ?? 0) + dt;
    if (this.g[k] < 0.7) return;
    this.g[k] = -9;
    if (t.spec.critical) this.field.say({ type: "hurt", id, how: "burn", name: t.spec.name, at: this.field.tubeNow(t, u) });
    else if (t.r(u) < 1.6 * this.field.unit) this.field.close(id, u, "burnt");
  }

  /** Everything with an edge: takes tissue away where it is, whatever that is. */
  /** Where a pull on fat began, so that what it holds gives along the whole stroke. */
  private pullFrom: V3 | null = null;
  /** The lump the hand is carrying clear, and when it lets go of it. */
  private carrying: { piece: Piece; until: number } | null = null;
  private sharp(h: Hit, dt: number, i: Input): void {
    const f = this.field, T = this.tool, U = f.unit, r = T.r * U, g = this.goal;
    this.busy = true;
    if (T.work === "energy") this.heat = 1;
    const speed = this.last ? dist(this.last.world, h.world) / Math.max(dt, 1e-3) : 0;
    if (!this.body.asleep && this.c.anaesthesia === "local" && T.work !== "blunt" && h.vol && tissueOf(f.vols.get(h.vol)!.vol.layerAt(mad(h.rest, h.n, -0.3)).kind).ooze > 0) this.body.pain = Math.min(1, this.body.pain + dt * Math.max(0, 0.9 - this.body.block));

    if (h.tube) {
      const t = f.tubes.get(h.tube)!, small = t.r(h.u) < r * 1.3;
      const k = `tube:${h.tube}:${Math.round(h.u * 12)}`;
      if (this.t - (this.g[`${k}t`] ?? -9) > 0.15) this.g[k] = 0; // only a steady contact does it
      this.g[`${k}t`] = this.t;
      this.g[k] = (this.g[k] ?? 0) + dt * (T.work === "blunt" ? 0.12 : T.work === "burr" ? 0.6 : T.work === "blade" ? 2.2 : 1);
      if (this.g[k] < 0.42) return;
      this.g[k] = 0;
      const wanted = g?.do === "divide" && g.tube === h.tube;
      if (T.work === "blunt") {
        if (t.spec.critical || small) f.say({ type: "hurt", id: h.tube, how: "stretched", name: t.spec.name, at: h.world });
        return;
      }
      if (wanted || T.work === "shears") f.divide(h.tube, wanted ? (g as { at: number }).at : h.u);
      else if (T.id === "harmonic" && t.r(h.u) < 3.2) {
        f.close(h.tube, clamp(h.u - 0.02, 0, 1), "burnt");
        f.close(h.tube, clamp(h.u + 0.02, 0, 1), "burnt");
        f.divide(h.tube, h.u);
      } else f.breach(h.tube, h.u, small ? 0.6 : 0.25, T.work === "energy" ? "burn" : "cut");
      return;
    }
    if (!h.vol) return;

    // a border to be followed: round a tumour, across a bone
    const m = g && (g.do === "sep" || g.do === "saw") ? f.margins.get(g.margin)! : null;
    if (m && m.vol === h.vol && this.follow(m, h, r, dt, i)) return;

    // otherwise it takes what is under it
    const vol = f.vols.get(h.vol)!;
    if (vol.spec.still) return;
    const layer = vol.vol.layerAt(mad(h.rest, h.n, -vol.vol.h * 0.5)), tis = tissueOf(layer.kind);
    if (!T.takes?.includes(tis.hard as "soft")) {
      if (T.work === "burr" || T.work === "saw") this.cue("chatter");
      return;
    }
    const area = g && (g.do === "clear" || g.do === "eat") ? this.regionOf(g.region) : null;
    const inside = area && area.in === h.vol ? area.region(h.rest[0], h.rest[1], h.rest[2]) : 99;
    if ((T.work === "blunt" && !vol.spec.loose && inside > r) || (T.work === "suck" && inside > r)) return;
    if (T.work === "blade" && inside > r) {
      // a stray cut: shallow, and it has to be answered for
      this.stray(h, dt);
      return;
    }
    const give = T.work === "burr" ? 1 : clamp(1.15 - Math.log10(tis.kPa + 1) * 0.16, 0.35, 1.15);
    // fat gives way between its lobules: blunt strokes part it and take little, a blade opens it, and energy renders it
    const fatty = tis.oil, bite = fatty <= 0 ? 1 : T.work === "blunt" ? 0.72 : T.work === "energy" ? 1.3 : 0.92;
    let R = r, depth = Math.min(r * 0.9, (T.speed ?? 8) * U * give * bite * dt * (inside < r * 0.4 ? 1 : 0.16) + vol.vol.h * 0.12);
    if (area && area.in === h.vol && inside < r) {
      // enough of a brush that the marked area is about ten seconds' steady work
      const size = this.regionSize((g as { region: string }).region);
      R = clamp(Math.cbrt(size) * 0.17, r, r * 3.2);
      depth = clamp((size * dt) / 7.5 / (2 * R * R), vol.vol.h * 0.1, R * 0.9);
    }
    const lob = Math.max(tis.size, 2 * vol.vol.h);
    // fat is not cut so much as pulled: it stretches after the instrument, then a lobule parts and comes away at once
    const tug = fatty > 0.5 && g?.do !== "eat" && (T.work === "blunt" || T.work === "shears" || T.work === "grasp"); // taking a lump out is sharp work: it does not wait on the pull
    let gave = false;
    if (tug) {
      const give = 0.07 + 0.08 * fatty, hold = 0.5 * fatty; // what the lobules hold back until they part
      this.g.owe = (this.g.owe ?? 0) + depth * hold;
      this.g.pull = (this.g.pull ?? 0) + dt;
      const drag: V3 = this.last && this.last.vol === h.vol ? sub(h.rest, this.last.rest) : [0, 0, 0];
      this.pullFrom ??= h.rest;
      const grown = clamp(this.g.pull / give, 0, 1);                          // the longer it is held, the further it stretches before it parts
      const far = Math.min(len(drag), (0.45 + 0.85 * grown) * U) / Math.max(len(drag), 1e-6);  // a stretch, not a shove
      f.soft.holds.set("tug", { at: h.rest, to: mad(mul(drag, far), h.n, -0.45 * U + 0.7 * U * grown), r: Math.max(2.4 * lob, 5 * U), grip: (0.3 + 0.25 * grown) * grown });
      if (this.g.pull < give) depth *= 1 - hold; // while it is still stretching, only its skin comes away
      else {
        f.soft.holds.delete("tug");
        this.cue("tear");
        // what the pull earned comes away at once: deeper, and wider where the depth cannot hold it
        const want = depth + this.g.owe;
        depth = Math.min(want, R * 0.95);
        R = Math.max(R, 0.6 * lob) * Math.min(1.6, Math.sqrt(want / Math.max(depth, 1e-6)));
        this.g.owe = 0;
        this.g.pull = 0;
        gave = true;
      }
    }
    const c = mad(h.rest, h.n, R - depth);
    // what the pull held gives along the stroke, not only under the tip
    const from = gave && this.pullFrom && dist(this.pullFrom, h.rest) < 6 * R ? mad(this.pullFrom, h.n, R - depth) : c;
    if (gave) this.pullFrom = null;
    const round: Sdf = from === c ? sphere(c, R) : capsule(from, c, R);
    const lo: V3 = [Math.min(c[0], from[0]) - R - 1, Math.min(c[1], from[1]) - R - 1, Math.min(c[2], from[2]) - R - 1], hi: V3 = [Math.max(c[0], from[0]) + R + 1, Math.max(c[1], from[1]) + R + 1, Math.max(c[2], from[2]) + R + 1];
    // fat comes away in lobules, so what is left is lumpy, not scooped smooth
    const brush = fatty > 0.35 ? rough(round, Math.min(0.42 * lob, 0.5 * R) * fatty, lob * 0.8, 3.1) : round;
    // the far side of the marked area can be felt: the instrument does not run on through it
    const held: Sdf = area && area.in === h.vol ? (x, y, z) => Math.max(brush(x, y, z), area.region(x, y, z) - 0.35 * r) : brush;
    // blunt strokes separate the lobules and leave the strands between them standing
    const strands = fatty > 0.5 && g?.do !== "eat" && T.work === "blunt" && R > 1.2 * vol.vol.h;
    // strands stand at the edge of a bite, where the septa held; the middle of it comes away whole
    const spare = strands ? (x: number, y: number, z: number): boolean => brush(x, y, z) > -0.4 * R && noise3(x / (lob * 0.8) + 7.7, y / (lob * 0.8), z / (lob * 0.8)) > 0.62 : undefined;
    // what the pull tore off comes away in the hand: a lump of its own, to be carried clear and dropped
    if (gave) {
      if (this.carrying) {
        this.carrying.piece.goal = mad(this.carrying.piece.goal, norm(this.field.spec.down ?? [0, 0, -1]), 24 * U);
        this.carrying.piece.out = true;
      }
      /* what comes away is a lobule, solid and lumpy, and not a shell of the hole it left */
      const rad = Math.max(0.6 * lob, 0.62 * R);
      const n = 2 + Math.floor(Math.random() * 3);                       /* two to four lobules, held together by what is left of their septa */
      const bits: Sdf[] = [];
      let wide = rad;
      for (let i = 0; i < n; i++) {
        const r = rad * (0.5 + 0.55 * Math.random()), off = rad * 0.85;
        const at: V3 = i === 0 ? c : [c[0] + (Math.random() - 0.5) * 2 * off, c[1] + (Math.random() - 0.5) * 2 * off, c[2] + (Math.random() - 0.5) * 2 * off];
        bits.push(sphere(at, r));
        wide = Math.max(wide, dist(at, c) + r);
      }
      for (let i = 0; i < 1 + Math.floor(Math.random() * 2); i++) {     /* a strand or two of septum, still hanging from it */
        const w: V3 = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5];
        const end = mad(c, norm(w), rad * (1.5 + Math.random()));
        bits.push(capsule(c, end, rad * 0.16));
        wide = Math.max(wide, dist(end, c) + rad * 0.2);
      }
      const clump = bits.reduce((a, b) => blend(rad * 0.22, a, b));
      const ball = rough(clump, 0.42 * lob, lob * 0.55, 3.1);            /* its torn face, ragged at the scale of the septa */
      const box = 1.5 * wide + lob;
      const piece = f.crumb(ball, [c[0] - box, c[1] - box, c[2] - box], [c[0] + box, c[1] + box, c[2] + box], Math.max(0.45, Math.min(vol.vol.h, lob / 3)), layer.kind, c);
      piece.axis = norm([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]);
      this.carrying = { piece, until: this.t + 0.8 + 0.3 * Math.random() };
    }
    const got = f.take(h.vol, held, lo, hi, { at: h.rest, dry: (T.dry ?? 1) * (fatty > 0.35 && T.work === "energy" ? 0.55 : 1), spare, oil: fatty });
    if (inside > r * 0.7) {
      this.g.outside = (this.g.outside ?? 0) + got;
      if (vol.spec.critical && this.g.outside > Math.max(18 * U ** 3, 90 * vol.vol.h ** 3)) {
        this.g.outside = -1e9;
        f.say({ type: "hurt", id: h.vol, how: T.work === "energy" ? "burn" : "cut", name: vol.spec.name, at: h.world });
      } else if (this.g.outside > 90 * U ** 3 * Math.max(1, (R / r) ** 2)) {
        this.g.outside = -400 * U ** 3;
        this.note("outside", nm("That is outside the marked area.", "已超出标记范围。"), true);
      }
    }
    if (i.down && T.work === "burr") this.heat = Math.min(0.5, this.heat + dt);
  }
  private stray(h: Hit, dt: number): void {
    const f = this.field, v = f.vols.get(h.vol!)!, r = Math.max(v.vol.h * 0.9, 0.4 * f.unit);
    const a = this.last?.vol === h.vol ? this.last!.rest : h.rest, b = h.rest, lo: V3 = [0, 0, 0], hi: V3 = [0, 0, 0];
    for (let i = 0; i < 3; i++) (lo[i] = Math.min(a[i], b[i]) - r * 2), (hi[i] = Math.max(a[i], b[i]) + r * 2);
    f.take(h.vol!, capsule(mad(a, h.n, -r * 0.5), mad(b, h.n, -r * 0.5), r), lo, hi, { at: b, dry: 0.5 });
    this.g.stray = (this.g.stray ?? 0) + dist(a, b) + dt;
    if (this.g.stray > 9 * f.unit) {
      this.g.stray = -40 * f.unit;
      this.note("stray", nm("A stray cut, away from the planned line.", "偏离计划切口的多余切口。"), true);
      f.say({ type: "note", code: "stray" });
      if (v.spec.critical) f.say({ type: "hurt", id: h.vol!, how: "cut", name: v.spec.name, at: h.world });
    }
  }

  /** Where the pointer meets the plane of a wound: along it, across it, and the place itself. */
  private onWound(s: Slit, i: Input): { u: number; t: number; at: V3; out: V3 } {
    let u = 0.5, at: V3 = [0, 0, 0];
    for (let q = 0; q < 4; q++) {
      const { c, o } = s.frame(u), n = Math.abs(dot(i.dir, o)) > 0.3 ? o : mul(i.dir, -1); // a wound that turns away is met on the plane facing the eye
      at = mad(i.from, i.dir, dot(sub(c, i.from), n) / dot(i.dir, n));
      u = s.nearest(at).u;
    }
    const fr = s.frame(u);
    return { u, t: dot(sub(at, fr.c), fr.l), at, out: fr.o };
  }
  /** A line drawn on the skin is gone where the blade has been through it. */
  private inkCut(slit: { spec: { id: string; path: V3[] }; cut: Float32Array | number[] }): void {
    this.inked ??= new Set<string>();
    if (this.inked.has(slit.spec.id)) return;
    let deep = 0;
    for (const c of slit.cut) deep = Math.max(deep, c);
    if (deep < 1.2) return;
    this.inked.add(slit.spec.id);
    for (const [id, p] of this.field.props) {
      const along = p.spec.args?.along as V3[] | undefined;
      if (!p.shown || !along?.length || !/ink/.test(p.spec.model)) continue;
      const near = along.some((q) => slit.spec.path.some((r) => dist(q, r) < 9));
      if (near) this.field.show(id, false);
    }
  }
  private inked?: Set<string>;
  /** The blade in the line of a planned wound: the slower the stroke, the deeper it goes. */
  private incise(slit: Slit, u: number, off: number, dt: number): void {
    const f = this.field, T = this.tool, U = f.unit, G = this.g, L = slit.curve.length;
    this.busy = true;
    if (T.work === "energy") this.heat = 1;
    if (!this.body.asleep && this.c.anaesthesia === "local") this.body.pain = Math.min(1, this.body.pain + dt * Math.max(0, 0.9 - this.body.block));
    const was = G.u0 >= 0 ? G.u0 : u, speed = (Math.abs(u - was) * L) / Math.max(dt, 1e-3);
    G.u0 = u;
    this.deviations.push(off);
    const to = (this.goal as { to?: number }).to ?? slit.spec.depth, a = Math.min(u, was), b = Math.max(u, was), span = Math.min(b - a, 0.25);
    const rate = (to * (T.work === "blade" ? 3.4 : 2.6) * 26 * U) / Math.max(speed, 26 * U);
    const n = slit.cut.length - 1, reach = Math.max(span / 2, (1.6 * U) / L), mid = (a + b) / 2;
    let deep = 0;
    for (let k = 0; k <= n; k++) {
      const away = Math.max(0, Math.abs(k / n - mid) - reach);
      if (away > 0.75 / n) continue;
      const gain = Math.max(rate * dt, speed > 60 * U ? to * 0.1 : 0) + (span > 1.2 / n ? to * 0.12 : 0);
      slit.cut[k] = Math.min(slit.cut[k] + gain, to + 0.0001);
      deep = Math.max(deep, slit.cut[k]);
    }
    this.groove(slit, clamp(mid - reach, 0, 1), clamp(mid + reach, 0, 1), deep, T.dry ?? 1);
    this.inkCut(slit);
    // leaning on it past the depth wanted: it goes into what lies beneath
    if (slit.read(slit.cut, u) >= to * 0.999 && speed < 5 * U) {
      G.dwell = (G.dwell ?? 0) + dt;
      if (G.dwell > 1.7) {
        G.dwell = -4;
        this.note("too-deep", nm("The blade is leaning on what lies beneath. Lift, and move on along the line.", "刀尖已压到深面组织，请抬刀，沿线继续。"), true);
        f.say({ type: "note", code: "too-deep" });
      }
    } else G.dwell = Math.max(0, G.dwell ?? 0);
  }
  /** The place to be worked on can lie behind an edge: the instrument is led in beside it. */
  private reachPast(g: Goal | null, i: Input): void {
    const f = this.field, U = f.unit, h = this.hit!;
    if (!g || (g.do !== "clear" && g.do !== "eat")) return;
    const r = this.regionOf(g.region);
    if (h.vol === r.in && r.region(h.rest[0], h.rest[1], h.rest[2]) < 1.5 * U) return;
    const q = f.pick(i.from, i.dir, { only: r.in, tubes: false, pieces: false });
    if (q && r.region(q.rest[0], q.rest[1], q.rest[2]) < 1.5 * U && q.t - h.t < 34 * U && (!h.tube || !f.tubes.get(h.tube)!.spec.critical)) {
      this.hit = q;
      this.tip = q.world;
    }
  }

  /** The blade lies in its plane, led by the block, and goes in from the edge of the bone. */
  private sawing(m: Margin, dt: number, i: Input): boolean {
    const f = this.field, U = f.unit, v = f.vols.get(m.vol)!, pl = m.plane!, n = norm(pl.n), face = dot(i.dir, n), at0 = f.now(pl.at, null);
    let q: V3;
    if (Math.abs(face) > 0.09) q = mad(i.from, i.dir, dot(sub(at0, i.from), n) / face);
    else if (this.hit) q = sub(this.hit.world, mul(n, dot(sub(this.hit.world, at0), n)));
    else return false;
    const c = sub(q, v.pose);
    let near = Infinity;
    for (const p of m.points) near = Math.min(near, dist(p, c));
    const R = Math.max(this.tool.r * U, m.reach * 0.2);
    if (near > R * 2.2) {
      // out past the far side of the bone, where nothing protects what lies there
      if (i.down) {
        this.g.past = (this.g.past ?? 0) + dt;
        if (this.g.past > 0.7) {
          this.g.past = -3;
          for (const [id, t] of f.tubes)
            if (t.spec.critical && !t.hidden && t.curve.nearest(c).d < 15 * U) return f.say({ type: "hurt", id, how: "cut", name: t.spec.name, at: q }), true;
        }
      }
      return near < R * 6;
    }
    this.tip = q;
    if (!i.down) return true;
    this.busy = true;
    const speed = this.tool.speed ?? 12;
    this.g.bank = Math.min(6, (this.g.bank ?? 0) + (dt * m.points.length) / (70 / speed));
    const front: { k: number; d: number }[] = [];
    let blind = true;
    for (let k = 0; k < m.points.length; k++) {
      const d = dist(m.points[k], c);
      if (m.done[k]) {
        if (d < R * 1.5) blind = false;
        continue;
      }
      if (d < R && m.open(k, v.vol)) front.push({ k, d });
    }
    front.sort((a, b) => a.d - b.d);
    const take: V3[] = [];
    for (const x of front) {
      if (this.g.bank < 1) break;
      this.g.bank--;
      m.mark(x.k);
      take.push(m.points[x.k]);
    }
    if (take.length) this.kerf(m, take, v.vol.h);
    else if (!front.length && blind) {
      this.g.lost = (this.g.lost ?? 0) + dt;
      if (this.g.lost > 0.9) {
        this.g.lost = -6;
        this.say(nm("Start at an edge of the bone, then work inwards.", "从骨的边缘入锯，再向内推进。"));
      }
    }
    return true;
  }
  private kerf(m: Margin, take: V3[], h: number): void {
    const n0 = m.plane ? norm(m.plane.n) : null, w = Math.max(m.width * 0.5, h * 0.85), spread = Math.max(w * 1.7, m.gap * 1.1), lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
    for (const p of take) for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], p[k] - spread - w)), (hi[k] = Math.max(hi[k], p[k] + spread + w));
    const shape: Sdf = (x, y, z) => {
      let d = 1e9;
      for (const p of take) {
        const a = x - p[0], b = y - p[1], q = z - p[2];
        if (n0) {
          const t = a * n0[0] + b * n0[1] + q * n0[2], s = Math.sqrt(Math.max(0, a * a + b * b + q * q - t * t));
          d = Math.min(d, Math.max(Math.abs(t) - w, s - spread));
        } else d = Math.min(d, Math.sqrt(a * a + b * b + q * q) - w * 1.35);
      }
      return d;
    };
    this.field.take(m.vol, shape, lo, hi, { at: take[0], dry: (this.tool.dry ?? 1) * 0.6 });
  }

  /** Work along a border: what lies within reach of the tip is parted. */
  private follow(m: Margin, h: Hit, r: number, dt: number, i: Input): boolean {
    const f = this.field, v = f.vols.get(m.vol)!.vol, T = this.tool;
    const kind = tissueOf(v.layerAt(mad(h.rest, h.n, -v.h)).kind).hard;
    if (!T.takes?.includes(kind as "soft")) {
      if (kind === "bone" || kind === "tooth") this.cue("chatter");
      return true;
    }
    const reach = Math.max(r * 1.5, m.gap * 1.6), d2 = i.dir;
    this.g.bank = Math.min(8, (this.g.bank ?? 0) + (dt * m.points.length) / Math.max(5, 90 / (T.speed ?? 8)));
    let near = Infinity;
    const front: { k: number; d: number }[] = [];
    for (let k = 0; k < m.points.length; k++) {
      const p = m.points[k], x = p[0] - h.rest[0], y = p[1] - h.rest[1], z = p[2] - h.rest[2], d = Math.sqrt(x * x + y * y + z * z);
      near = Math.min(near, d);
      if (m.done[k]) continue;
      // sideways it works at its own width; downwards it goes on under the edge
      const deep = Math.max(0, x * d2[0] + y * d2[1] + z * d2[2]), off = Math.sqrt(Math.max(0, d * d - deep * deep));
      if (T.id === "snare" || (off < reach && deep < reach * 3.2 && m.open(k, v)) || (m.share > 0.62 && m.open(k, v) && d < m.reach * 0.6)) front.push({ k, d: off + deep * 0.5 });
    }
    if (near > reach * 2.4 && !front.length) return false;
    front.sort((a, b) => a.d - b.d);
    const take: V3[] = [];
    for (const x of front) {
      if (this.g.bank < 1) break;
      this.g.bank--;
      m.mark(x.k);
      take.push(m.points[x.k]);
    }
    if (take.length) {
      this.kerf(m, take, v.h);
      this.deviations.push(near);
    }
    return true;
  }

  private grasp(h: Hit | null, i: Input, start: boolean, stop: boolean): void {
    const f = this.field, U = f.unit;
    if (start && h) {
      this.from = this.tip;
      this.held = h.piece;
      this.grab = h.piece ? h.piece.move : h.rest;
      this.cue("grasp");
      if (h.tube && f.tubes.get(h.tube)!.spec.critical && this.tool.id !== "micro-dissector") this.g[`held:${h.tube}`] = 0;
    }
    if (i.down && this.from) {
      this.busy = true;
      const depth = dot(sub(this.from, i.from), i.dir), at = mad(i.from, i.dir, depth), pull = sub(at, this.from);
      this.tip = at;
      if (this.held) this.held.goal = add(this.grab!, add(pull, mul(this.outward, this.goal?.do === "reduce" ? 0 : Math.min(12 * U, len(pull) * 0.35))));
      else {
        const l = len(pull), most = 17 * U, k = l > 0 ? (most * (1 - Math.exp(-l / most))) / l : 0;
        f.soft.holds.set("hand", { at: this.grab!, to: add(mul(pull, k), mul(this.outward, 1.5 * U)), r: 9 * U, grip: 1 });
        if (h?.tube && l > 26 * U) {
          const t = f.tubes.get(h.tube)!;
          if (!this.g[`torn:${h.tube}`]) {
            this.g[`torn:${h.tube}`] = 1;
            if (t.spec.flow && t.r(h.u) < 1.4 * U) f.breach(h.tube, h.u, 0.7, "torn");
            else if (t.spec.critical) f.say({ type: "hurt", id: h.tube, how: "stretched", name: t.spec.name, at: h.world });
          }
        }
      }
    }
    void stop;
  }
  private retract(h: Hit | null, i: Input, start: boolean, stop: boolean): void {
    const f = this.field;
    if (start) {
      const own = this.goal?.do === "open" ? this.goal.slit : "";
      let best: Slit | null = null, d = 16 * f.unit;
      for (const s of f.slits) {
        if (s.opened(s.spec.depth * 0.4) < 0.4 || s.sealed) continue;
        const { u } = s.nearest(this.tip), q = (dist(s.curve.at(u), this.tip) - s.read(s.gape, u) / 2) * (s.spec.id === own ? 0.45 : 1) - (s.spec.id === own ? 6 * f.unit : 0);
        if (q < d) (d = q), (best = s);
      }
      const mine = own ? f.slit(own) : null; // the wound that is to be opened comes first
      if (mine && best !== mine && !mine.sealed && mine.opened(mine.spec.depth * 0.4) >= 0.4) {
        const { u } = mine.nearest(this.tip);
        if (dist(mine.curve.at(u), this.tip) - mine.read(mine.gape, u) / 2 < 22 * f.unit) best = mine;
      }
      this.slitHeld = best;
      this.from = this.tip;
      this.g.was = best?.want ?? 0;
      if (best) this.cue("grasp");
      else if (h) this.grab = h.rest;
    }
    if (i.down && this.from) {
      this.busy = true;
      const depth = dot(sub(this.from, i.from), i.dir), at = mad(i.from, i.dir, depth), pull = sub(at, this.from);
      this.tip = at;
      const s = this.slitHeld;
      if (s) {
        const u = s.nearest(this.from).u, lat = s.across(u), way = Math.sign(dot(sub(this.from, s.curve.at(u)), lat)) || 1;
        s.want = clamp(this.g.was + dot(pull, lat) * way * 2.2, 0, s.spec.max * 1.06);
        if (s.want > s.spec.max * 1.03) {
          this.g.hard = (this.g.hard ?? 0) + 1;
          if (this.g.hard > 90) {
            this.g.hard = -400;
            this.note("over-retract", nm("The edges are blanching. Ease the retractor.", "切缘已发白，请放松拉钩。"), true);
          }
        }
      } else if (this.grab) f.soft.holds.set("hand", { at: this.grab, to: mul(pull, 0.6), r: 12 * f.unit, grip: 0.8 });
    }
    if (stop) this.slitHeld = null;
  }
  private slitHeld: Slit | null = null;

  /** Goals that take the hand over: aiming a drill, placing an implant, a stitch, a pressure pump. True: nothing else acts. */
  private pointed(g: Goal, dt: number, i: Input, start: boolean, stop: boolean): boolean {
    const f = this.field, U = f.unit, T = this.tool, right = T.work === this.usual(g).work, G = this.g, h = this.hit;
    const nearest = (pts: V3[], tol: number): number => {
      let b = -1, d = tol;
      pts.forEach((p, k) => {
        const q = add(p, f.shift(p)), miss = len(sub(sub(q, i.from), mul(i.dir, dot(sub(q, i.from), i.dir))));
        if (miss < d) (d = miss), (b = k);
      });
      return b;
    };
    switch (g.do) {
      case "cut": {
        const s = f.slit(g.slit), to = g.to ?? s.spec.depth;
        if (s.opened(to) > 0.93 && !i.down) {
          for (let k = 0; k < s.cut.length; k++) if (s.cut[k] < to) s.cut[k] = to;
          this.groove(s, 0, 1, to, 0.2);
          this.accuracy("cut", 1.7 * U);
          this.done();
        }
        return false;
      }
      case "open": {
        const s = f.slit(g.slit);
        if (s.want >= s.spec.max * (g.share ?? 1) * 0.9 && !i.down) this.done();
        return false;
      }
      case "clear": case "eat": {
        const share = this.regionShare(g.region);
        // what is left is out of reach or not worth the reaching
        if (i.down && this.busyIn(g.region)) G.idle = (G.idle ?? 0) + dt;
        if (share > (G.top ?? 0) + 0.025) (G.top = share), (G.idle = 0);
        if (share >= (g.share ?? 0.86) || (share > 0.4 * (g.share ?? 0.86) && (G.idle ?? 0) > 2.2)) {
          this.takeRegion(g.region, 0.3);
          this.done();
        }
        return false;
      }
      case "sep": case "saw": {
        const m = f.margins.get(g.margin)!;
        if (m.piece || m.share >= (g.share ?? 0.92)) {
          this.freeMargin(m);
          if (g.do === "saw") this.cue("crack");
          this.accuracy(g.do, 3 * U);
          this.done();
        }
        return false;
      }
      case "take": {
        const p = this.pieceOf(g.margin, g.part);
        if (T.work !== "grasp" && T.work !== "place") return false;
        if (start && h && !h.piece) {
          const c = add(p.centre, p.move), miss = len(sub(sub(c, i.from), mul(i.dir, dot(sub(c, i.from), i.dir))));
          if (miss < Math.max(20 * U, p.reach)) (h.piece = p), (h.vol = null), (h.tube = null);
        }
        if (T.work === "place") this.grasp(h, i, start, stop);
        if (len(sub(p.goal, [0, 0, 0])) > 20 * U || (stop && len(p.goal) > 12 * U)) {
          this.lift(p, true);
          this.done();
          return true;
        }
        return T.work === "place";
      }
      case "reduce": {
        const p = this.pieceOf(g.piece);
        if (T.work !== "grasp") return false;
        if (start && h && !h.piece) {
          const c = add(p.centre, p.move);
          if (len(sub(sub(c, i.from), mul(i.dir, dot(sub(c, i.from), i.dir)))) < 22 * U) h.piece = p;
        }
        if (G.d0 === undefined) (G.d0 = len(p.move) || 1), (G.t0 = p.turn), (this.m0 = [...p.move]);
        this.grasp(h, i, start, stop);
        // judged as it is seen: what it lies too deep or too near by goes with the way across the picture
        if (this.held === p && i.down) {
          const over = (v: V3): V3 => mad(v, i.dir, -dot(v, i.dir)), away = len(over(p.goal)), first = Math.max(len(over(this.m0)), 1e-3);
          p.goal = add(over(p.goal), mul(i.dir, dot(this.m0, i.dir) * clamp(away / first, 0, 1)));
        }
        const left = len(p.goal);
        p.turnGoal = G.t0 * clamp(left / G.d0, 0, 1);
        this.gauge = { label: nm("Gap", "移位"), value: left, max: Math.max(G.d0, left), ok: [0, 1.6 * U], unit: "mm", digits: 1 };
        if (stop && left < 3 * U) {
          p.goal = [0, 0, 0];
          p.turnGoal = 0;
          this.cue("click");
          this.done();
        }
        if (stop) this.release();
        return true;
      }
      case "flap": {
        const p = this.pieceOf(g.margin);
        if (T.work !== "grasp" && T.work !== "place") return false;
        if (g.axis) p.axis = norm(g.axis);
        if (start) G.on = h?.piece === p || (h && dist(h.world, p.centre) < 26 * U) ? 1 : 0;
        if (i.down && G.on) {
          this.busy = true;
          G.turn = clamp((G.turn ?? 0) + Math.hypot(i.dx, i.dy) * 2.4, 0, 1);
          p.turnGoal = g.turn * G.turn;
        }
        if (stop && (G.turn ?? 0) > 0.9) {
          p.turnGoal = g.turn;
          this.done();
        }
        return true;
      }
      case "drill": {
        if (!right) return false;
        const a = this.placeOf(g.at), b = this.placeOf(g.to), L = dist(a, b), n = norm(sub(b, a));
        const an = add(a, f.shift(a, g.vol ? f.movesOf(g.vol) : 0));
        if (start && nearest([a], 9 * U) === 0) G.on = 1;
        if (!i.down) G.on = 0;
        const err = Math.hypot(G.ax, G.ay);
        this.aim = { x: G.ax / 20, y: G.ay / 20 };
        if (G.on) {
          this.busy = true;
          G.ax = clamp(G.ax + i.dx * 90, -30, 30);
          G.ay = clamp(G.ay + i.dy * 90, -30, 30);
          const s = G.s ?? 0, at = lerp3(a, b, Math.min(1, s)), vol = g.vol ? f.vols.get(g.vol)!.vol : null;
          const hard = vol && vol.at(at[0], at[1], at[2]) < 0 ? tissueOf(vol.layerAt(at).kind) : null;
          const rate = (hard ? (hard.kPa > 1e6 ? 0.2 : hard.kPa > 1e4 ? 0.34 : 0.55) : 0.65) * (T.id === "driver" ? 1.2 : 1);
          if (err < 9 || s > 0.16) G.s = s + rate * dt * (err > 14 ? 0.25 : 1);
          else if ((G.told ?? 0) < 1) {
            G.told = 1;
            this.say(nm("Line it up first: bring the dot to the middle.", "先对准方向：把圆点移到中心。"));
          }
          if (Math.floor((G.s ?? 0) * 14) !== Math.floor(s * 14)) this.bore(g, Math.min(1, G.s));
          this.cue(hard && hard.kPa > 1e6 ? "drill-hard" : "drill-soft");
          if (err > 11 && s > 0.2) G.bent = Math.max(G.bent ?? 0, err);
        }
        const s = G.s ?? 0;
        // the shaft leans with the aim still to be corrected
        const l = norm(cross(n, Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0])), w = cross(n, l);
        this.lean = norm(add(mul(n, -1), add(mul(l, Math.tan((G.ax * Math.PI) / 180)), mul(w, Math.tan((G.ay * Math.PI) / 180)))));
        if (G.on || nearest([a], 9 * U) === 0 || s > 0) this.tip = lerp3(an, add(b, sub(an, a)), Math.min(s, 1.12));
        this.gauge = { label: nm("Depth", "深度"), value: Math.min(s, 1.4) * L, max: L * 1.25, ok: [L * 0.96, L * (g.ok ?? 1.08)], unit: "mm", digits: L < 12 ? 1 : 0 };
        if (s > (g.ok ?? 1.08) + 0.03 && !G.deep) {
          G.deep = 1;
          this.cue("alarm");
          this.note("plunge", nm("Too deep: it has gone past the mark.", "过深：已超过预定深度。"), true);
          f.say({ type: "note", code: "plunge" });
          if (g.beyond) {
            const t = f.tubes.get(g.beyond);
            if (t) f.breach(g.beyond, 0.5, 0.4, "pierced");
            else f.say({ type: "hurt", id: g.beyond, how: "pierced", name: f.nameOf(g.beyond), at: b });
          }
          G.s = 1.1;
          i.down = false;
        }
        if (s >= 0.96 && (stop || G.deep)) {
          this.bore(g, 1);
          if ((G.bent ?? 0) > 11) this.note("off-axis", nm("The track wandered off its axis.", "进针（钉）方向偏离。"), true);
          this.cue("click");
          this.done();
        }
        return true;
      }
      case "place": case "deploy": {
        const p = f.props.get(g.prop)!, goal = p.spec.at, tol = (g.do === "place" ? (g.tol ?? 3) : 2.2) * U;
        if (g.do === "deploy") return this.deploy(g, dt, i, stop);
        if (G.seat) {
          if (T.work !== "strike") return false;
          if (start && nearest([goal], 30 * U) === 0) this.blow(g.prop, g.hits ?? 3, (n) => n);
          if ((G.blows ?? 0) >= (g.hits ?? 3)) this.done();
          return true;
        }
        if (!right && T.work !== "grasp" && T.work !== "place") return false;
        if (p.from && !this.from) p.at = lerp3(p.at === p.spec.at ? p.from : p.at, p.from, 1);
        const depth = dot(sub(goal, i.from), i.dir), under = mad(i.from, i.dir, depth);
        if (start) this.from = under;
        if (i.down && this.from) {
          this.busy = true;
          const off = sub(under, goal), l = len(off), pull = smooth(tol * 3.2, tol * 0.4, l);
          p.at = add(add(goal, mul(off, 1 - pull)), mul(p.dir, (1 - pull) * 9 * U * smooth(0, 14 * U, l)));
          p.from = p.at;
          this.tip = p.at;
          G.off = l;
          this.gauge = { label: nm("Off by", "偏差"), value: l, max: 20 * U, ok: [0, tol], unit: "mm", digits: U < 0.6 ? 1 : 0 };
        }
        if (stop && this.from) {
          this.from = null;
          if ((G.off ?? 99) <= tol * 1.5) {
            p.at = goal;
            p.from = null;
            this.cue("click");
            if (g.hits) {
              G.seat = 1;
              p.goalPhase = 0.35;
              this.tool = TOOLS.mallet;
              this.gauge = null;
              this.say(nm("Now seat it: tap it home with steady blows.", "现在击入固定：稳稳敲击到位。"));
            } else {
              p.goalPhase = 1;
              this.done();
            }
          }
        }
        return true;
      }
      case "strike":
        if (T.work !== "strike") return false;
        if (start && nearest([f.props.get(g.prop)!.spec.at], 30 * U) === 0) this.blow(g.prop, g.hits ?? 4, (n) => n);
        if ((G.blows ?? 0) >= (g.hits ?? 4)) this.done();
        return true;
      case "stitch": return right ? this.stitch(g, i, start, stop) : false;
      case "clip": {
        const t = f.tubes.get(g.tube)!, tie = g.kind === "tie";
        if (T.work !== "clip" && T.work !== "tie") return false;
        const left = g.at.filter((u) => !t.closures.some((c) => Math.abs(c.u - u) < 1e-6)), k = nearest(left.map((u) => t.curve.at(u)), 8 * U);
        if (k >= 0) {
          this.tip = f.tubeNow(t, left[k]);
          if (i.down) {
            this.busy = true;
            G.press = (G.press ?? 0) + dt;
            if (G.press > (tie ? 0.55 : 0.3)) {
              G.press = -9;
              f.close(g.tube, left[k], g.kind ?? "clip");
              this.cue(tie ? "knot" : "clip");
              if (left.length === 1) this.done();
            }
          } else G.press = 0;
          return true;
        }
        if (!i.down) G.press = 0;
        return false;
      }
      case "divide": {
        const t = f.tubes.get(g.tube)!;
        // the cut asked for, or one more than the steps before have asked of it
        if (G.before === undefined) G.before = this.c.steps.slice(0, this.stepAt + 1).flatMap((s, k) => (k < this.stepAt ? s.goals : s.goals.slice(0, this.goalAt))).filter((q) => (q.do === "divide" || q.do === "staple") && q.tube === g.tube).length;
        if (t.cuts.some((c) => Math.abs(c - g.at) * t.curve.length < Math.max(3 * U, t.r(g.at))) || t.cuts.length > G.before) {
          this.done();
          return true;
        }
        if (T.work === "shears" || T.work === "blade" || T.work === "energy") {
          if (nearest([t.curve.at(g.at)], 6 * U) === 0) {
            this.tip = f.tubeNow(t, g.at);
            if (i.down) {
              this.busy = true;
              G.press = (G.press ?? 0) + dt;
              if (G.press > 0.32) f.divide(g.tube, g.at);
            }
            return true;
          }
        }
        return false;
      }
      case "staple": {
        if (T.work !== "staple") return false;
        const t = f.tubes.get(g.tube)!;
        if (nearest([t.curve.at(g.at)], 13 * U) === 0 || G.press > 0) {
          this.tip = f.tubeNow(t, g.at);
          if (i.down) {
            this.busy = true;
            G.press = (G.press ?? 0) + dt;
          }
          this.gauge = { label: nm("Compression", "压榨"), value: Math.min(15, (G.press ?? 0) * 6), max: 20, ok: [10, 20], unit: nm("s", "秒").en, digits: 0 };
          if (stop) {
            if ((G.press ?? 0) * 6 < 10) {
              this.say(nm("Give the tissue time to compress before firing.", "击发前请给组织足够的压榨时间。"));
              G.press = 0;
            } else {
              this.fire(g.tube, g.at);
              this.done();
            }
          }
          return true;
        }
        return true;
      }
      case "unclamp": {
        const t = f.tubes.get(g.tube)!, c = t.closures.find((x) => x.kind === "clamp");
        if (!c) {
          this.done();
          return true;
        }
        if (start && nearest([t.curve.at(c.u)], 10 * U) === 0) {
          t.closures.splice(t.closures.indexOf(c), 1);
          f.epoch++;
          this.cue("clip");
        }
        return true;
      }
      case "inject": {
        if (!right) return false;
        const pts = g.spots.map((s) => this.placeOf(s)), left = pts.map((_, k) => k).filter((k) => !G[`in${k}`]);
        const k = nearest(left.map((x) => pts[x]), 9 * U);
        if (start && k >= 0) G.which = left[k] + 1;
        if (i.down && G.which) {
          this.busy = true;
          const w = G.which - 1;
          this.tip = add(pts[w], f.shift(pts[w]));
          G.fill = (G.fill ?? 0) + dt / 1.1;
          this.wheal(pts[w], g, Math.min(1, G.fill));
          this.gauge = { label: nm("Given", "已注入"), value: ((pts.length - left.length + Math.min(1, G.fill)) * g.ml) / pts.length, max: g.ml, ok: [0, g.ml], unit: "mL", digits: g.ml < 10 ? 1 : 0 };
          if (G.fill >= 1) {
            G[`in${w}`] = 1;
            G.which = G.fill = 0;
            this.cue("click");
            if (left.length === 1) {
              if ((g.tint ?? 0) === 0) this.body.block = 1;
              this.done();
            }
          }
        }
        if (stop) G.which = G.fill = 0;
        return true;
      }
      case "wash": {
        if (!right) return false;
        if (i.down) {
          G.w = (G.w ?? 0) + dt;
          this.gauge = { label: nm("Washed", "已冲洗"), value: Math.min(1, G.w / 3) * (g.ml ?? 500), max: g.ml ?? 500, ok: [(g.ml ?? 500) * 0.95, g.ml ?? 500], unit: "mL", digits: 0 };
          for (const id of f.blood.sources) if (id.kind === "ooze") id.open = Math.max(0, id.open - dt * 0.1);
          if (G.w > 3) {
            this.done();
            return true;
          }
        }
        return false;
      }
      case "dry": {
        let film = 0;
        for (let k = 0; k < f.blood.film.length; k += 7) film += f.blood.film[k];
        if (T.work === "suck" && i.down) G.w = (G.w ?? 0) + dt;
        if (f.blood.pool < 0.4 * U ** 2 && (G.w ?? 0) > 1.2) this.done();
        else if ((G.w ?? 0) > 5) {
          f.blood.pool = 0;
          this.done();
        }
        void film;
        return false;
      }
      case "seal": {
        // a point a great vessel now stands in front of cannot be reached: it is packed rather than sealed, so that nobody has to burn the vessel to finish
        if (G.n0 === undefined) for (const s of f.blood.sources) if (s.open > 0.12 && s.kind === "ooze" && f.blockedByCritical(s.at, -1)) s.open = 0;
        const open = f.blood.sources.filter((s) => s.open > 0.12 && (s.kind === "ooze" || s.kind === "artery" || s.kind === "vein"));
        if (G.n0 === undefined) {
          // a dry field has little to find: the raw surface still shows its three worst points
          while (open.length < 3) {
            const v = [...f.vols.values()].filter((x) => !x.hidden && !x.spec.still && !x.spec.xray), src = f.blood.sources.filter((s) => s.kind === "ooze");
            const at = src.length ? src[Math.floor(this.rnd() * src.length)].at : f.spec.spots?.bleed ?? f.now(f.spec.camera.target), eye = f.spec.camera.at;
            const near = (w: V3): boolean => [...f.tubes.values()].some((q) => q.spec.critical && !q.hidden && dist(f.tubeNow(q, q.curve.nearest(w).u), w) < q.r(0.5) + 4 * U); // never on a nerve or a great vessel
            const jit: V3 = [(this.rnd() - 0.5) * 16 * U, (this.rnd() - 0.5) * 16 * U, 0], hit = f.pick(eye, norm(sub(add(at, jit), eye)), { tubes: false, pieces: false });
            void v;
            const w = hit ? hit.world : at;
            // never on a nerve or a great vessel, nor where pressing would land on one; a field with no safe spot left is simply dry
            if (near(w) || f.blockedByCritical(w, -1)) {
              if ((G.tries = (G.tries ?? 0) + 1) < 40) continue;
              break;
            }
            open.push(f.blood.open(`point-${open.length}-${this.stepAt}`, w, "ooze", 1.6 * U ** 2));
          }
          // the small ones stop by themselves under a warm pack; the worst six are for the hand
          open.sort((a, b) => b.open * b.size - a.open * a.size);
          for (const s of open.splice(6)) if (s.kind === "ooze") s.open = 0; else open.push(s);
          G.n0 = open.length;
        }
        this.gauge = { label: nm("Bleeding points left", "剩余出血点"), value: open.length, max: Math.max(G.n0, open.length), ok: [0, 0], unit: "", digits: 0 };
        if (!open.length) this.done();
        return false;
      }
      case "hold": {
        if (!right) return false;
        const p = this.placeOf(g.at);
        if (nearest([p], 11 * U) === 0) {
          this.tip = add(p, f.shift(p));
          if (i.down) {
            this.busy = true;
            if (!G.h && g.cue) this.cue(g.cue);
            G.h = (G.h ?? 0) + dt;
          }
        } else if (i.down) G.h = Math.max(0, (G.h ?? 0) - dt);
        const s = clamp((G.h ?? 0) / g.s, 0, 1);
        if (g.reads) this.gauge = { label: g.reads.label, value: g.reads.from + (g.reads.to - g.reads.from) * smooth(0, 0.9, s), max: Math.max(g.reads.from, g.reads.to) * 1.15, ok: [0, 0], unit: g.reads.unit, digits: g.reads.digits ?? 0 };
        else this.gauge = { label: nm("Held", "保持"), value: s * g.s, max: g.s, ok: [g.s, g.s], unit: "s", digits: 0 };
        if (s >= 1) this.done();
        return true;
      }
      case "look": {
        const pts = g.spots.map((s) => this.placeOf(s)), left = pts.map((_, k) => k).filter((k) => !G[`in${k}`]);
        const k = nearest(left.map((x) => pts[x]), 10 * U);
        if (k >= 0) {
          const w = left[k];
          G[`t${w}`] = (G[`t${w}`] ?? 0) + dt;
          if (G[`t${w}`] > (g.s ?? 0.55)) {
            G[`in${w}`] = 1;
            this.cue("tick");
            if (left.length === 1) this.done();
          }
        }
        return T.work === "look";
      }
      case "dial": case "press": case "note": return true; // the page's own controls
      case "bend": {
        const lo = Math.min(g.from, g.to), hi = Math.max(g.from, g.to), rad = Math.PI / 180;
        if (i.down) {
          this.busy = true;
          G.deg = clamp((G.deg ?? 0) + i.dy * 130, lo - 4, hi + 4);
          f.flexGoal = G.deg * rad;
          if (G.deg < lo + (hi - lo) * 0.12) G.low = 1;
          if (G.deg > hi - (hi - lo) * 0.12) G.high = 1;
        }
        const z = g.zero ?? 0;
        this.gauge = { label: nm("Joint angle", "关节角度"), value: (G.deg ?? 0) + z, max: hi + z + 5, ok: [lo + z, hi + z], unit: "°", digits: 0 };
        if (stop && G.low && G.high) {
          f.flexGoal = 0;
          this.done();
        }
        return true;
      }
      case "thread": {
        if (!right && T.work !== "advance") return false;
        const p = f.props.get(g.prop)!, from = g.from ?? 0;
        if (G.u === undefined) G.u = p.spec.shown && p.phase >= g.to ? from : Math.max(p.phase, from);
        // now and then the tip catches: pushing on does harm, a turn frees it
        if (G.next === undefined) G.next = from + (g.to - from) * (0.35 + 0.3 * this.rnd());
        const stuck = G.u >= G.next && !G.freed;
        if (i.down) {
          this.busy = true;
          G.turned = (G.turned ?? 0) + Math.abs(i.dx) * 5;
          if (stuck) {
            G.force = (G.force ?? 0) + dt;
            if (G.turned > 1) {
              G.freed = 1;
              this.cue("tick");
            }
            if ((G.force ?? 0) > 2.6 && !G.harm) {
              G.harm = 1;
              this.note("forced", nm("Pushing against resistance. Ease off and turn the tip.", "遇阻力仍在推进。请放松并旋转头端。"), true);
              f.say({ type: "note", code: "forced" });
              G.freed = 1;
            }
          } else {
            G.force = 0;
            G.u = Math.min(1, G.u + (dt * (g.to - from)) / 3.2);
          }
        } else G.turned = 0;
        p.phase = p.goalPhase = G.u;
        this.gauge = { label: stuck ? nm("Resistance: sweep sideways to turn the tip", "有阻力：左右移动以旋转头端") : nm("Advanced", "推进"), value: stuck ? Math.min(1, (G.force ?? 0) / 2.6) * 100 : ((G.u - from) / (g.to - from || 1)) * 100, max: 115, ok: stuck ? [0, 60] : [97, 104], unit: "%", digits: 0 };
        const over = G.u - g.to;
        if (over > (g.tol ?? 0.05) && !G.over) {
          G.over = 1;
          this.note("too-far", nm("Past the mark. Draw it back.", "超过目标位置，请回撤。"), true);
          f.say({ type: "note", code: "too-far" });
          G.u = g.to;
          p.phase = p.goalPhase = G.u;
        }
        if (stop && Math.abs(G.u - g.to) < 0.03 + (g.tol ?? 0.05)) {
          p.phase = p.goalPhase = g.to;
          this.done();
        }
        return true;
      }
      case "inflate": {
        if (!right) return false;
        const p = f.props.get(g.prop)!;
        if (i.down) {
          this.busy = true;
          G.p = Math.min(g.max, (G.p ?? 0) + (dt * g.ok[1]) / (g.s ?? 2.6));
          this.cue("ratchet");
        }
        p.goalPhase = clamp((G.p ?? 0) / g.ok[0], 0, 1.12);
        g.on?.(this, G.p ?? 0);
        this.gauge = { label: g.label ?? nm("Pressure", "压力"), value: G.p ?? 0, max: g.max, ok: g.ok, unit: g.unit ?? "atm", digits: 0 };
        if ((G.p ?? 0) > g.ok[1] * 1.04 && !G.burst) {
          G.burst = 1;
          this.cue("alarm");
          this.note("overpressure", nm("Above the safe limit.", "超过安全上限。"), true);
          f.say({ type: "note", code: "overpressure" });
        }
        if (stop && (G.p ?? 0) >= g.ok[0]) this.done();
        return true;
      }
      case "pack": {
        if (!right) return false;
        const r = this.regionOf(g.region), v = f.vols.get(r.in)!.vol, c = mul(add(r.lo, r.hi), 0.5);
        if (i.down && nearest([c], 22 * U) === 0) {
          this.busy = true;
          G.k = (G.k ?? 0) + dt / 2.4;
          // it builds up from the floor
          const o = this.outward, half = Math.abs(dot(sub(r.hi, r.lo), o)) / 2, top = dot(c, o) - half + 2 * half * Math.min(1, G.k);
          // the shape is worked out once, and only how full it is changes
          const inside = (this.packed ??= new Map<number, number>()), key = (x: number, y: number, z: number): number => Math.round((x - r.lo[0]) / v.h + 8) + 1024 * (Math.round((y - r.lo[1]) / v.h + 8) + 1024 * Math.round((z - r.lo[2]) / v.h + 8));
          v.add((x, y, z) => { const n = key(x, y, z); let d = inside.get(n); if (d === undefined) inside.set(n, (d = r.region(x, y, z))); return Math.max(d, dot([x, y, z], o) - top); }, r.lo, r.hi, g.layer);
          f.shapes++;
          f.blood.touch();
          this.gauge = { label: nm("Filled", "填充"), value: Math.min(1, G.k) * 100, max: 100, ok: [95, 100], unit: "%", digits: 0 };
          if (G.k >= 1) this.packed = null, this.done();
        }
        return true;
      }
    }
    return false;
  }

  private deploy(g: Extract<Goal, { do: "deploy" }>, dt: number, i: Input, stop: boolean): boolean {
    const f = this.field, p = f.props.get(g.prop)!, G = this.g, route = p.spec.args?.along as V3[] | undefined;
    const L = route ? 60 * f.unit : 50 * f.unit, ax = norm((p.spec.args?.slide as V3 | undefined) ?? p.dir);
    if (!(G.rel > 0)) {
      // sideways movement along its axis slides it
      const a = dot(ax, i.right), b = dot(ax, i.up);
      if (i.on) G.off = clamp((G.off ?? 0) + (i.dx * a - i.dy * b) * (i.span / L), -0.5, 0.5);
      p.at = add(p.spec.at, mul(ax, G.off * L));
    }
    const mm = Math.abs(G.off) * L;
    this.gauge = { label: nm("Off the mark", "偏离标记"), value: mm, max: 0.3 * L, ok: [0, 2.6 * f.unit], unit: "mm", digits: f.unit < 0.8 ? 1 : 0 };
    if (i.down) {
      if (mm > 3.4 * f.unit && !(G.rel > 0)) {
        if (!G.told) this.say(nm("Not in line yet: slide it to the marks before you release it.", "尚未对齐：先移到标记处再释放。"));
        G.told = 1;
      } else {
        this.busy = true;
        G.rel = (G.rel ?? 0) + dt / (g.s ?? 2);
        p.goalPhase = Math.min(1, G.rel);
        p.phase = p.goalPhase;
      }
    }
    void stop;
    if (G.rel >= 1) {
      if (mm > 2.6 * f.unit) this.note("malposition", nm("Released a little off the mark.", "释放位置略偏。"), true);
      this.done();
    }
    return true;
  }
  private blow(prop: string, hits: number, _f: (n: number) => number): void {
    const p = this.field.props.get(prop)!;
    this.g.blows = (this.g.blows ?? 0) + 1;
    const s = this.g.blows / hits;
    p.goalPhase = Math.max(p.goalPhase, Math.min(1, 0.35 + 0.65 * s));
    this.cue(s >= 1 ? "strike-home" : "strike");
    this.jaws = 1;
  }

  private stitch(g: Extract<Goal, { do: "stitch" }>, i: Input, start: boolean, stop: boolean): boolean {
    const f = this.field, U = f.unit, s = f.slit(g.slit), n = g.n ?? this.stitchCount(s), G = this.g;
    if (G.eased === undefined) {
      G.eased = 1;
      s.want *= 0.35; // the retractors come out first
    }
    // the plane the wound lies in, under the pointer
    const { u, t, at, out } = this.onWound(s, i);
    this.tip = add(at, mul(out, i.down ? 0.3 * U : 2 * U));
    const empty = Array.from({ length: n }, (_, k) => k).filter((k) => !s.stitches.some((x) => Math.abs(x.s - (k + 0.5) / n) < 0.3 / n)), at1 = u * n - 0.5;
    const slot = empty.reduce((a, k) => (Math.abs(k - at1) < Math.abs(a - at1) ? k : a), empty[0] ?? 0), want = (slot + 0.5) / n, taken = Math.abs(slot - at1) > 1.25;
    if (start && Math.abs(t) < s.spec.max / 2 + 9 * U) {
      G.side = Math.sign(t) || 1;
      G.u = u;
      G.b = Math.abs(t) - s.read(s.gape, u) / 2;
      G.gap = s.read(s.gape, u);
      this.needleFrom = this.tip;
      this.cue("tick");
    }
    if (i.down && G.side) this.busy = true;
    if (stop && G.side) {
      if (Math.sign(t) === -G.side && Math.abs(t) < s.spec.max / 2 + 14 * U) {
        const bite = clamp(G.b, 1.2 * U, 8 * U), b2 = clamp(Math.abs(t) - s.read(s.gape, u) / 2, 1.2 * U, 8 * U), mid = (G.u + u) / 2;
        if (taken) this.say(nm("There is a stitch there already.", "此处已有缝线。"));
        else {
          s.stitches.push({ s: Math.abs(mid - want) < 0.5 / n ? mid * 0.25 + want * 0.75 : want, bite: (bite + b2) / 2, skew: (u - G.u) * s.curve.length, age: 0 });
          if (Math.abs(bite - b2) > 4.6 * U + Math.abs((G.gap ?? 0) - s.read(s.gape, u)) / 2) this.note("uneven-bite", nm("Uneven bites: the edges will not sit level.", "两侧进针边距不等，切缘难以平齐。"), true);
          if (Math.abs((u - G.u) * s.curve.length) > 7 * U) this.note("slanted", nm("That stitch slants. Cross the wound square.", "这一针斜了，应垂直于切口跨过。"), true);
          this.cue("knot");
          f.epoch++;
          f.blood.seal(s.curve.at(want), 9 * U, 0.7, 1);
        }
      }
      G.side = 0;
      this.needleFrom = null;
    }
    this.gauge = { label: nm("Stitches", "缝线"), value: s.stitches.length, max: n, ok: [n, n], unit: `/ ${n}`, digits: 0 };
    if (s.stitches.length >= n) {
      s.want = 0;
      s.sealed = s.stitches.length >= n;
      this.done();
    }
    return true;
  }
  needleFrom: V3 | null = null;

  private accuracy(what: string, good: number): void {
    if (!this.deviations.length) return;
    const mean = this.deviations.reduce((a, b) => a + b, 0) / this.deviations.length;
    if (what === "cut") {
      const ok = mean < good, mm = mean.toFixed(1);
      this.tally.set(`line:${this.step!.id}:${this.goalAt}`, { code: "line", text: ok ? nm(`Incision kept to the line (mean ${mm} mm off).`, `切口紧贴标线（平均偏差${mm} mm）。`) : nm(`The incision wandered ${mm} mm from the line on average.`, `切口平均偏离标线${mm} mm。`), bad: !ok, n: 1, step: this.step!.id });
    }
  }

  /** Set by the page's dial, or pressed on it. */
  dial(v: number, set: boolean): void {
    const g = this.goal;
    if (g?.do !== "dial") return;
    this.g.v = clamp(v, g.min, g.max);
    g.on?.(this, this.g.v);
    if (!set) return;
    if (this.g.v < g.ok[0] || this.g.v > g.ok[1]) {
      this.note("setting", nm(`${this.g.v} ${g.unit} is outside the usual range here (${g.ok[0]}–${g.ok[1]} ${g.unit}).`, `${this.g.v} ${g.unit} 超出此处常用范围（${g.ok[0]}–${g.ok[1]} ${g.unit}）。`), true);
      return;
    }
    this.done();
  }
  get dialled(): number {
    return this.g.v ?? 0;
  }
  press(): void {
    const g = this.goal;
    if (g?.do !== "press" && g?.do !== "note") return;
    if (g.cue) this.cue(g.cue);
    this.done();
  }

  /** How far the goal has come, 0–1. */
  progress(): number {
    const g = this.goal, f = this.field, G = this.g;
    if (!g) return 1;
    switch (g.do) {
      case "cut": return f.slit(g.slit).opened(g.to);
      case "open": return clamp(f.slit(g.slit).want / (f.slit(g.slit).spec.max * (g.share ?? 1)), 0, 1);
      case "clear": case "eat": return clamp(this.regionShare(g.region) / (g.share ?? 0.86), 0, 1);
      case "sep": case "saw": return clamp(f.margins.get(g.margin)!.share / (g.share ?? 0.92), 0, 1);
      case "drill": return clamp(G.s ?? 0, 0, 1);
      case "stitch": return f.slit(g.slit).stitches.length / (g.n ?? this.stitchCount(f.slit(g.slit)));
      case "inject": case "look": return g.spots.filter((_, k) => G[`in${k}`]).length / g.spots.length;
      case "flap": return G.turn ?? 0;
      case "hold": return clamp((G.h ?? 0) / g.s, 0, 1);
      case "pack": return clamp(G.k ?? 0, 0, 1);
      case "wash": return clamp((G.w ?? 0) / 3, 0, 1);
      case "thread": return clamp(((G.u ?? 0) - (g.from ?? 0)) / (g.to - (g.from ?? 0) || 1), 0, 1);
      default: return 0;
    }
  }

  /** Where to work now, at rest: drawn as ink on the tissue. */
  marks(): Mark[] {
    const g = this.goal, f = this.field, out: Mark[] = [];
    if (!g) return out;
    const dots = (pts: V3[], done: (k: number) => boolean): void => pts.forEach((p, k) => out.push({ at: p, kind: done(k) ? "done" : "dot" }));
    switch (g.do) {
      case "cut": {
        const s = f.slit(g.slit), to = g.to ?? s.spec.depth, n = 34;
        for (let k = 0; k < n; k++) {
          const u = (k + 0.5) / n, d = s.read(s.cut, u);
          if (d < to * 0.9) out.push({ at: mad(s.curve.at(u), s.outAt(u), -Math.max(0, d) + 0.1), kind: "line", to: mad(s.curve.at(Math.min(1, u + 0.55 / n)), s.outAt(u), -Math.max(0, d) + 0.1), n: s.outAt(u) });
        }
        break;
      }
      case "open": {
        const s = f.slit(g.slit);
        /* the edge to take hold of is where the wound stands open now, not a fixed step from its line */
        const wide0 = s.read(s.gape, 0.5);                               /* a wound already standing wide is taken by its edge; a narrow one as before */
        const half = wide0 > 10 ? Math.max(0, wide0 / 2 - 2 * f.unit) : 0;
        for (const w of [-1, 1]) out.push({ at: mad(s.curve.at(0.5), s.across(0.5), w * (half + 2 * f.unit)), kind: "edge", to: mad(s.curve.at(0.5), s.across(0.5), w * (half + s.spec.max / 2 + 2 * f.unit)) });  /* the draw is as far as ever, from wherever it is taken */
        break;
      }
      case "clear": case "eat": case "pack": {
        const r = this.regionOf(g.region);
        out.push({ at: mul(add(r.lo, r.hi), 0.5), kind: "ring", r: Math.max(r.hi[0] - r.lo[0], r.hi[1] - r.lo[1]) / 2 });
        break;
      }
      case "sep": case "saw": {
        const m = f.margins.get(g.margin)!, v = f.vols.get(m.vol)!.vol;
        for (let k = 0; k < m.points.length; k++) {
          const p = m.points[k];
          if (!m.done[k] && v.at(p[0], p[1], p[2]) > -v.h * 2.6) out.push({ at: p, kind: "edge" });
        }
        break;
      }
      case "take": out.push({ at: this.pieceOf(g.margin, g.part).centre, kind: "ring", r: 7 * f.unit }); break;
      case "flap": out.push({ at: this.pieceOf(g.margin).centre, kind: "ring", r: 7 * f.unit }); break;
      case "reduce": { const p = this.pieceOf(g.piece); out.push({ at: add(p.centre, p.move), to: p.centre, kind: "edge" }); break; }
      case "drill": out.push({ at: this.placeOf(g.at), to: this.placeOf(g.to), kind: "aim" }); break;
      case "place": case "strike": case "deploy": out.push({ at: f.props.get(g.prop)!.spec.at, kind: "ring", r: 5 * f.unit }); break;
      case "clip": { const t = f.tubes.get(g.tube)!; dots(g.at.map((u) => t.curve.at(u)), (k) => t.closures.some((c) => c.u === g.at[k])); break; }
      case "divide": case "staple": dots([f.tubes.get(g.tube)!.curve.at(g.at)], () => false); break;
      case "unclamp": { const t = f.tubes.get(g.tube)!, c = t.closures.find((x) => x.kind === "clamp"); if (c) dots([t.curve.at(c.u)], () => false); break; }
      case "inject": case "look": dots(g.spots.map((s) => this.placeOf(s)), (k) => !!this.g[`in${k}`]); break;
      case "hold": dots([this.placeOf(g.at)], () => false); break;
      case "wash": if (g.at) out.push({ at: this.placeOf(g.at), kind: "ring", r: 12 * f.unit }); break;
      case "seal": for (const s of f.blood.sources) if (s.open > 0.12 && (s.kind === "ooze" || s.kind === "artery" || s.kind === "vein")) out.push({ at: s.at, kind: "dot" }); break;
      case "stitch": {
        const s = f.slit(g.slit), n = g.n ?? this.stitchCount(s);
        for (let k = 0; k < n; k++) {
          const u = (k + 0.5) / n, c = s.curve.at(u), a = s.across(u), w = 3.4 * f.unit;
          if (!s.stitches.some((x) => Math.abs(x.s - u) < 0.45 / n)) out.push({ at: mad(c, a, w), kind: "dot" }, { at: mad(c, a, -w), kind: "dot" });
        }
        break;
      }
    }
    return out;
  }
  tubeOf(id: string): Tube {
    return this.field.tubes.get(id)!;
  }
}
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
export { rot };
