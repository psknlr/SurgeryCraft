/**
 * The operative field: the tissues, vessels, wounds, implants and fluids of one operation, and how they move. Nothing
 * here knows about pointers, steps or drawing: tools (tools.ts) change it, goals (goals.ts) read it.
 */
import { Blood, type SourceKind } from "./blood.ts";
import { tube as tubeShape, type Sdf } from "./sdf.ts";
import { Soft } from "./soft.ts";
import { TISSUES, tissueOf } from "./tissue.ts";
import { add, clamp, cross, Curve, dist, dot, ease, len, lerp3, mad, mul, norm, side, smooth, sub, type V3 } from "./vec.ts";
import { Volume, type Layer } from "./volume.ts";

export interface Name {
  en: string;
  zh: string;
}

export interface VolSpec {
  id: string;
  name?: Name;
  solid: Sdf;
  lo: V3;
  hi: V3;
  h: number;
  layers: Layer[];
  /** How much of the soft tissue's movement it follows (0 bone … 1). */
  moves?: number;
  /** Beats with the heart (mm of squeeze). */
  beats?: number;
  /** Must not be damaged (reported when it is). */
  critical?: boolean;
  /** Only shown once an earlier step has uncovered or brought it. */
  hidden?: boolean;
  /** Never touched: drawn, not cut. */
  still?: boolean;
  /** Shows on X-ray only. */
  xray?: boolean;
  /** Comes away under blunt dissection. */
  loose?: boolean;
  /** Grain of the tissue. */
  fibre?: V3;
  /** What it stops of the X-rays, per mm (else its tissue's). */
  mu?: number;
}

export type Flow = "artery" | "vein" | "bile" | "urine" | "csf" | "air" | "bowel";
export interface TubeSpec {
  id: string;
  name?: Name;
  kind: string;
  pts: V3[];
  /** Radius (mm), or radius along it. */
  r: number | ((u: number) => number);
  flow?: Flow;
  critical?: boolean;
  hidden?: boolean;
  moves?: number;
  /** Shows on X-ray only when contrast fills it. */
  lumen?: boolean;
  xray?: boolean;
}

export interface SlitSpec {
  id: string;
  name?: Name;
  /** Along the surface, at rest. */
  path: V3[];
  /** Out of the tissue: one way, or one at each end of a wound that bends round (a knee), or more, evenly along it. */
  out: V3 | V3[];
  /** Full depth of the layers it goes through (mm). */
  depth: number;
  /** How far apart it can be held (mm, edge to edge). */
  max: number;
  /** Volumes it parts. */
  in: string[];
  /** Already open when the operation starts. */
  open?: boolean;
  /** Gapes by itself this much when cut (share of max). */
  spring?: number;
  /** The stitches that close it. */
  thread?: "nylon" | "vicryl" | "prolene" | "silk" | "steel" | "staples";
}

export const S = 24;
export class Slit {
  readonly curve: Curve;
  readonly cut = new Float32Array(S);
  readonly gape = new Float32Array(S);
  want = 0;
  readonly stitches: { s: number; bite: number; skew: number; age: number }[] = [];
  sealed = false;
  /** Width the blade took (mm): closing draws the edges across it. */
  kerf = 0;
  private readonly flat: Curve;
  private readonly face: V3;
  constructor(readonly spec: SlitSpec) {
    this.curve = new Curve(spec.path, 10);
    const o = spec.out;
    this.face = norm(typeof o[0] === "number" ? (o as V3) : (o as V3[]).reduce((a, b) => add(a, b), [0, 0, 0] as V3));
    this.flat = new Curve(Array.from({ length: 21 }, (_, i) => this.press(this.curve.at(i / 20))), 3);
    if (spec.open) {
      this.cut.fill(spec.depth);
      this.want = spec.max;
    }
  }
  /** Share of its length cut to at least `depth`. */
  opened(depth = this.spec.depth): number {
    let n = 0;
    for (let i = 1; i < S - 1; i++) if (this.cut[i] >= depth * 0.93) n++;
    return n / (S - 2);
  }
  /** Direction across the wound at `s`. */
  private frames: { c: V3; t: V3; o: V3; l: V3 }[] | null = null;
  /** The line itself, its direction, the way out and the way across, at a place along it. */
  frame(u: number): { c: V3; t: V3; o: V3; l: V3 } {
    const F = (this.frames ??= Array.from({ length: 49 }, (_, i) => ({ c: this.curve.at(i / 48), t: this.curve.tangent(i / 48), o: this.outAt(i / 48), l: this.across(i / 48) })));
    const x = clamp(u, 0, 1) * 48, i = Math.min(47, Math.floor(x)), k = x - i, a = F[i], b = F[i + 1];
    return { c: lerp3(a.c, b.c, k), t: k < 0.5 ? a.t : b.t, o: lerp3(a.o, b.o, k), l: lerp3(a.l, b.l, k) };
  }
  /** Seen from in front, so that places inside the bend of a wound that goes round a corner belong to one part of it. */
  private press(p: V3): V3 {
    return sub(p, mul(this.face, dot(p, this.face) * 0.9));
  }
  nearest(p: V3): { u: number; d: number } {
    const F = this.face, k = 0.9 * (p[0] * F[0] + p[1] * F[1] + p[2] * F[2]), { u } = this.flat.nearest([p[0] - F[0] * k, p[1] - F[1] * k, p[2] - F[2] * k]);
    return { u, d: dist(p, this.frame(u).c) };
  }
  /** How far past either end of the wound a place lies, from its offset along the line. */
  beyond(u: number, along: number): number {
    return u < 0.003 ? Math.max(0, -along) : u > 0.997 ? Math.max(0, along) : 0;
  }
  outAt(s: number): V3 {
    const o = this.spec.out;
    if (typeof o[0] === "number") return o as V3;
    const a = o as V3[], x = clamp(s, 0, 1) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(x));
    return norm(lerp3(a[i], a[i + 1], x - i));
  }
  across(s: number): V3 {
    return norm(cross(this.curve.tangent(s), this.outAt(s)));
  }
  read(a: Float32Array, s: number): number {
    const x = clamp(s, 0, 1) * (S - 1), i = Math.min(S - 2, Math.floor(x));
    return a[i] + (a[i + 1] - a[i]) * (x - i);
  }
  tick(dt: number): boolean {
    let moved = 0;
    const L = this.curve.length;
    for (let i = 0; i < S; i++) {
      const s = i / (S - 1);
      const deep = clamp(this.cut[i] / this.spec.depth, 0, 1);
      const bell = Math.sin(Math.PI * clamp(s, 0.004, 0.996)) ** 0.55;
      let g = Math.max((this.spec.spring ?? 0.12) * this.spec.max * Math.sqrt(deep), this.want * smooth(0.55, 0.95, deep)) * bell;
      let held = 1;
      for (const st of this.stitches) {
        const reach = Math.max(5, L * 0.07) * 1.4, d = Math.abs(st.s - s) * L;
        held = Math.min(held, clamp((d - reach * 0.32) / reach, 0, 1) + (1 - clamp(st.age * 3, 0, 1)));
      }
      if (this.sealed) held = 0;
      g = g * held - (deep > 0.5 ? this.kerf * (1 - held) * bell : 0);
      const was = this.gape[i];
      this.gape[i] += (g - was) * ease(5, dt);
      moved = Math.max(moved, Math.abs(this.gape[i] - was));
    }
    for (const st of this.stitches) st.age += dt;
    return moved > 1e-4;
  }
  /** Share of the wound held closed. */
  closed(): number {
    if (this.sealed) return 1;
    const L = this.curve.length, reach = Math.max(5, L * 0.07) * 1.4;
    let n = 0;
    for (let i = 0; i < 40; i++) if (this.stitches.some((x) => Math.abs(x.s - (i + 0.5) / 40) * L < reach)) n++;
    return n / 40;
  }
}

export class Tube {
  curve: Curve;
  readonly closures: { u: number; kind: "clip" | "tie" | "staple" | "clamp" | "burnt" }[] = [];
  /** Where it was divided. */
  readonly cuts: number[] = [];
  /** Removed stretch(es). */
  gone: [number, number][] = [];
  /** Contrast in it, 0–1. */
  dye = 0;
  version = 0;
  hidden: boolean;
  constructor(readonly spec: TubeSpec) {
    this.curve = new Curve(spec.pts, 12);
    this.hidden = !!spec.hidden;
  }
  r(u: number): number {
    return typeof this.spec.r === "number" ? this.spec.r : this.spec.r(u);
  }
  /** Closed between the flow and `u`, on a side (−1 before, 1 after). */
  shut(u: number, way: -1 | 1): boolean {
    return this.closures.some((c) => (c.u - u) * way > -1e-4 && Math.abs(c.u - u) * this.curve.length < Math.max(12, this.r(u) * 9));
  }
}

/** A cut to be made over a sheet: round a tumour, across a bone. */
export class Margin {
  readonly done: Uint8Array;
  piece: Piece | null = null;
  constructor(
    readonly id: string,
    readonly vol: string,
    readonly points: V3[],
    /** What comes away. */
    readonly region: Sdf,
    readonly width: number,
    /** The rest of a plane, for a saw kept in it. */
    readonly plane: { at: V3; n: V3 } | null = null,
  ) {
    this.done = new Uint8Array(points.length);
    const c: V3 = [0, 0, 0];
    for (const p of points) for (let k = 0; k < 3; k++) c[k] += p[k] / (points.length || 1);
    for (const p of points) this.reach = Math.max(this.reach, dist(p, c));
    let far = 0;
    for (let i = 0; i < points.length; i += Math.max(1, points.length >> 5)) {
      let n = Infinity;
      for (let j = 0; j < points.length; j++) if (j !== i) n = Math.min(n, dist(points[i], points[j]));
      if (n < Infinity) far = Math.max(far, n);
    }
    this.gap = far || 1;
  }
  /** Half its greatest width, and how far apart its points are. */
  reach = 0;
  gap = 1;
  private free0: Int8Array | null = null;
  /** Can be got at: on the surface, or next to what has been parted already. */
  open(k: number, v: Volume): boolean {
    this.free0 ??= new Int8Array(this.points.length).fill(-1);
    if (this.free0[k] < 1) {
      const p = this.points[k];
      this.free0[k] = v.at(p[0], p[1], p[2]) > -v.h * 2.2 ? 1 : 0;
    }
    return this.free0[k] === 1;
  }
  mark(k: number): void {
    this.done[k] = 1;
    this.free0 ??= new Int8Array(this.points.length).fill(-1);
    const p = this.points[k], r = this.gap * 1.9;
    for (let j = 0; j < this.points.length; j++) if (this.free0[j] !== 1 && dist(this.points[j], p) < r) this.free0[j] = 1;
  }
  get share(): number {
    let n = 0;
    for (const d of this.done) n += d;
    return this.points.length ? n / this.points.length : 1;
  }
}

export class Piece {
  /** Where it has been moved to (mm) and how it has turned. */
  move: V3 = [0, 0, 0];
  goal: V3 = [0, 0, 0];
  turn = 0;
  turnGoal = 0;
  axis: V3 = [1, 0, 0];
  out = false;
  fade = 1;
  /** Bends about a hinge instead of moving whole (a flap). */
  hinge: { at: V3; along: V3; up: V3; length: number } | null = null;
  /** A lump that came away in the hand: it is drawn, but nothing can be done to it and it stops nothing. */
  crumb = false;
  constructor(readonly vol: Volume, readonly name: Name | undefined, readonly centre: V3, readonly reach = 0) {}
}

/** Something put in: an implant, a stent, a mesh, a drain, a retractor. Drawn by name (view/props.ts). */
export interface PropSpec {
  id: string;
  name?: Name;
  model: string;
  at: V3;
  /** Its +z axis and its +y axis. */
  dir?: V3;
  up?: V3;
  size?: number;
  args?: Record<string, number | string | boolean | V3 | V3[]>;
  shown?: boolean;
  /** The volume it is fixed to, and is carried with. */
  on?: string;
}
export class Prop {
  shown: number;
  at: V3;
  dir: V3;
  up: V3;
  /** 0 not yet … 1 fully seated, inflated, deployed: what it means is the model's. */
  phase = 0;
  goalPhase = 0;
  from: V3 | null = null;
  constructor(readonly spec: PropSpec) {
    this.shown = spec.shown ? 1 : 0;
    this.phase = this.goalPhase = spec.shown ? 1 : 0;
    this.at = spec.at;
    this.dir = norm(spec.dir ?? [0, 0, 1]);
    this.up = norm(spec.up ?? (spec.args?.along ? [0, 1, 0] : side(this.dir)));
  }
}

export interface MarginSpec {
  id: string;
  in: string;
  region: Sdf;
  lo: V3;
  hi: V3;
  width?: number;
  plane?: { at: V3; n: V3 };
  name?: Name;
  along?: V3[];
}
export interface FieldSpec {
  /** A joint that can be moved: what lies beyond the hinge turns with it (id → mm over which it bends; 0 for bone and metal). `up` is the way a positive angle goes. */
  joint?: { at: V3; along: V3; up: V3; of: Record<string, number> };
  /** Fluid standing in the field at the start: mL and its colour. */
  fluid?: { ml: number; color: V3 };
  /** How it is looked at. */
  view: "open" | "scope" | "micro" | "lumen" | "xray";
  /** Width of the field at the target (mm): the scale of instruments and brushes. */
  size: number;
  camera: { at: V3; target: V3; up?: V3; fov?: number };
  down?: V3;
  volumes: VolSpec[];
  tubes?: TubeSpec[];
  slits?: SlitSpec[];
  props?: PropSpec[];
  /** Named places. */
  spots?: Record<string, V3>;
  /** Regions of work by name. */
  regions?: Record<string, { in: string; region: Sdf; lo: V3; hi: V3; name?: Name }>;
  margins?: MarginSpec[];
  /** Extent of the soft tissue lattice and of the fluids. */
  lo: V3;
  hi: V3;
  /** Where fluid can stand. */
  basin?: (x: number, y: number, z: number) => boolean;
  /** Breathing moves the field this far (mm). */
  breathes?: V3;
  pulses?: number;
  drape?: { shape: "round" | "slot" | "none"; w: number; h: number; z: number; tilt?: V3 };
  skin?: "light" | "tan";
  /** Limb tourniquet can be used: no bleeding while it is up. */
  limb?: boolean;
}

export type Event =
  | { type: "bleed"; id: string; size: number; at: V3; name?: Name; kind: SourceKind }
  | { type: "hurt"; id: string; how: "cut" | "burn" | "torn" | "crushed" | "pierced" | "stretched"; name?: Name; at: V3 }
  | { type: "sealed"; id: string }
  | { type: "freed"; id: string; name?: Name }
  | { type: "cue"; cue: string }
  | { type: "note"; code: string; value?: number };

export interface Hit {
  /** Where it was hit, as it lies now and at rest. */
  world: V3;
  rest: V3;
  n: V3;
  t: number;
  vol: string | null;
  tube: string | null;
  u: number;
  piece: Piece | null;
}

export class Field {
  readonly vols = new Map<string, { vol: Volume; spec: VolSpec; hidden: boolean; /** Carried whole (a bone brought forward). */ pose: V3; poseGoal: V3 }>();
  readonly tubes = new Map<string, Tube>();
  readonly slits: Slit[];
  readonly margins = new Map<string, Margin>();
  readonly props = new Map<string, Prop>();
  readonly pieces: Piece[] = [];
  readonly soft: Soft;
  readonly blood: Blood;
  /** Raised by injection or insufflation: place, reach, height, tint. */
  readonly wheals: { at: V3; n: V3; r: number; h: number; tint: number }[] = [];
  readonly events: Event[] = [];
  readonly unit: number;
  readonly down: V3;
  breath = 0;
  beat = 0;
  /** The joint's angle from how it was modelled (radians). */
  flex = 0;
  flexGoal = 0;
  /** Bumped when something the view holds must be rebuilt. */
  epoch = 0;
  /** X-ray: how far the still picture is taken away, so that only dye and devices show (0 to 1). */
  dsa = 0;
  shapes = 0;

  constructor(readonly spec: FieldSpec) {
    this.unit = spec.size / 100;
    this.down = norm(spec.down ?? [0, 0, -1]);
    for (const v of spec.volumes) if (v.layers.length > 8) throw new Error(`${v.id}: ${v.layers.length} layers, and 8 is the most`);
    for (const v of spec.volumes) for (const l of v.layers) if (!(l.kind in TISSUES)) throw new Error(`${v.id}: no tissue called ${l.kind}`);
    for (const v of spec.volumes) this.vols.set(v.id, { vol: new Volume(v), spec: v, hidden: !!v.hidden, pose: [0, 0, 0], poseGoal: [0, 0, 0] });
    for (const t of spec.tubes ?? []) this.tubes.set(t.id, new Tube(t));
    this.slits = (spec.slits ?? []).map((s) => new Slit({ ...s, path: this.onto(s) }));
    for (const s of this.slits) s.kerf = 1.75 * Math.max(...s.spec.in.map((id) => Math.max(this.vols.get(id)!.vol.h * 0.95, 0.35 * this.unit)));
    for (const p of spec.props ?? []) this.props.set(p.id, new Prop(p));
    for (const m of spec.margins ?? []) this.margins.set(m.id, this.margin(m));
    this.soft = new Soft(spec.lo, spec.hi, (p) => this.stiffness(p));
    const s = Math.max(1.1 * this.unit, Math.cbrt(((spec.hi[0] - spec.lo[0]) * (spec.hi[1] - spec.lo[1]) * (spec.hi[2] - spec.lo[2])) / 60000));
    this.blood = new Blood({ lo: spec.lo, hi: spec.hi, s, down: this.down, solid: (x, y, z) => this.solidNow([x, y, z]), basin: spec.basin ?? (spec.view === "scope" || spec.view === "lumen" ? () => true : undefined) });
    if (spec.fluid) this.blood.pool = spec.fluid.ml;
    for (const s2 of this.slits)
      if (s2.spec.open)
        for (const id of s2.spec.in) {
          const v = this.vols.get(id)!.vol;
          for (let i = 0; i < 60; i++) {
            const g = this.wedge(s2, i / 60, (i + 1) / 60, s2.spec.depth, v.h);
            v.carve(g.shape, g.lo, g.hi);
          }
        }
    for (const s2 of this.slits) if (s2.spec.open) for (let i = 0; i < 90; i++) s2.tick(0.05);
    this.blood.settle();
  }

  /** A planned wound laid on the surface it is to go through. */
  private onto(s: SlitSpec): V3[] {
    const c = new Curve(s.path, 10), n = Math.max(s.path.length, 15), o = Array.isArray(s.out[0]) ? (s.out as V3[]) : [s.out as V3], reach = 24 * this.unit;
    return Array.from({ length: n }, (_, i): V3 => {
      const p = c.at(i / (n - 1)), x = (i / (n - 1)) * (o.length - 1), k = Math.min(o.length - 2, Math.floor(x)), out = o.length > 1 ? norm(lerp3(o[k], o[k + 1], x - k)) : norm(o[0]);
      let best = Infinity;
      for (const id of s.in) {
        const v = this.vols.get(id);
        if (!v) throw new Error(`wound ${s.id}: no volume ${id}`);
        const t = v.vol.ray(mad(p, out, reach), mul(out, -1), reach * 2);
        if (t !== null) best = Math.min(best, t);
      }
      return best < Infinity ? mad(p, out, reach - best) : p;
    });
  }
  /** The sliver a blade parts between two places along a wound, `deep` mm down. */
  wedge(s: Slit, a: number, b: number, deep: number, h: number): { shape: Sdf; lo: V3; hi: V3; at: V3 } {
    const p = s.curve.at(a), q = s.curve.at(b), out = s.outAt((a + b) / 2), w = Math.max(h * 0.95, 0.35 * this.unit);
    const pd = mad(p, out, -deep), qd = mad(q, out, -deep), pu = mad(p, out, 2.5 * w + this.unit), run = sub(q, p), l = norm(mad(run, out, -dot(run, out))), lat = norm(cross(l, out)), k = Math.max(dot(run, l), 1e-3), half = Math.max(w * 0.62, h * 0.8);
    const shape: Sdf = (x, y, z) => {
      const r: V3 = [x - p[0], y - p[1], z - p[2]], al = dot(r, l);
      return Math.max(Math.abs(dot(r, lat)) - half, -(dot(r, out) + deep), Math.max(-al, al - k) - w * 0.5);
    };
    const lo: V3 = [0, 0, 0], hi: V3 = [0, 0, 0];
    for (let i = 0; i < 3; i++) (lo[i] = Math.min(p[i], q[i], pd[i], qd[i], pu[i]) - w * 1.5), (hi[i] = Math.max(p[i], q[i], pd[i], qd[i], pu[i]) + w * 1.5);
    return { shape, lo, hi, at: mad(lerp3(p, q, 0.5), out, -deep * 0.6) };
  }

  /** Points on the edge of a region inside its volume: what has to be cut to free it. */
  private margin(m: NonNullable<FieldSpec["margins"]>[number]): Margin {
    const v = this.vols.get(m.in);
    if (!v) throw new Error(`margin ${m.id}: no volume ${m.in}`);
    const vol = v.vol, step = Math.max(vol.h * 1.9, Math.cbrt((m.hi[0] - m.lo[0]) * (m.hi[1] - m.lo[1]) * (m.hi[2] - m.lo[2])) / 26);
    const pts: V3[] = [];
    if (m.along) pts.push(...m.along);
    else
      for (let z = m.lo[2]; z <= m.hi[2]; z += step)
        for (let y = m.lo[1]; y <= m.hi[1]; y += step)
          for (let x = m.lo[0]; x <= m.hi[0]; x += step) {
            const d = m.region(x, y, z);
            if (Math.abs(d) > step * 0.5 || vol.at(x, y, z) > vol.h * 0.4) continue;
            const e = 0.4;
            const g: V3 = norm([m.region(x + e, y, z) - m.region(x - e, y, z), m.region(x, y + e, z) - m.region(x, y - e, z), m.region(x, y, z + e) - m.region(x, y, z - e)]);
            pts.push(mad([x, y, z], g, -d));
          }
    return new Margin(m.id, m.in, pts, m.region, m.width ?? vol.h * 1.7, m.plane ?? null);
  }

  private stiffness(p: V3): number {
    let e = 2;
    for (const { vol, spec, hidden } of this.vols.values()) {
      if (hidden) continue;
      const d = vol.at(p[0], p[1], p[2]);
      if (d < 0) {
        const m = spec.moves ?? 1;
        if (m === 0) return Infinity;
        e = Math.max(e, tissueOf(vol.layerAt(p).kind).kPa / Math.max(0.05, m));
      }
    }
    return Math.min(e, 5000);
  }

  /* ---------------- movement ---------------- */

  /** Movement of a point of a volume or tube (rest → now). `moves`: how much of the soft tissue's movement it follows. */
  shift(p: V3, moves = 1, depth: number | null = null, out: V3 = [0, 0, 0], vol?: string): V3 {
    this.soft.at(p, out);
    const b = this.spec.breathes;
    out[0] = out[0] * moves + (b ? b[0] * this.breath : 0);
    out[1] = out[1] * moves + (b ? b[1] * this.breath : 0);
    out[2] = out[2] * moves + (b ? b[2] * this.breath : 0);
    if (depth !== null)
      for (let i = 0; i < this.slits.length; i++) {
        if (vol && !this.slits[i].spec.in.includes(vol)) continue;
        const g = this.gapeAt(this.slits[i], p, depth);
        if (g) (out[0] += g[0]), (out[1] += g[1]), (out[2] += g[2]);
      }
    for (const w of this.wheals) {
      const q = ((p[0] - w.at[0]) ** 2 + (p[1] - w.at[1]) ** 2 + (p[2] - w.at[2]) ** 2) / (w.r * w.r);
      if (q < 4) {
        const k = w.h * Math.exp(-q);
        out[0] += w.n[0] * k;
        out[1] += w.n[1] * k;
        out[2] += w.n[2] * k;
      }
    }
    return out;
  }
  /** How a point beside a wound is carried by its opening: direction (unit across, faded) and place along it. */
  slitFrame(s: Slit, p: V3, depth: number): { dir: V3; s: number; k: number; deep: number } | null {
    const L = s.spec.max * 1.25 + 4 * this.unit;
    const { u, d } = s.nearest(p);
    if (d > L * 2.4) return null;
    const fr = s.frame(u), lat = fr.l, rel = sub(p, fr.c), t = dot(rel, lat);
    // (towards the ends of the wound the opening itself tapers off)
    const past = s.beyond(u, dot(rel, fr.t)) / (0.35 * L), fall = Math.exp(-((Math.abs(t) / L) ** 2) - past * past); // and it pulls on nothing past them
    const sign = clamp(t / (0.3 * this.unit), -1, 1);
    const k = fall * sign;
    // under the line, depth is how far down it is; to the sides, how far below the surface there
    const mid = Math.exp(-((t / (9 * this.unit)) ** 2)), geo = Math.max(0, -dot(rel, fr.o));
    return Math.abs(k) < 0.004 ? null : { dir: lat, s: u, k, deep: depth + (Math.max(geo, depth) - depth) * mid };
  }
  private gapeAt(s: Slit, p: V3, depth: number): V3 | null {
    const f = this.slitFrame(s, p, depth);
    if (!f) return null;
    const cut = s.read(s.cut, f.s), g = s.read(s.gape, f.s) * 0.5 * f.k * smooth(cut + 1.2 * this.unit, cut - 0.6 * this.unit, f.deep);
    return g ? mul(f.dir, g) : null;
  }
  /** Where something put in lies now. */
  propNow(q: Prop): V3 {
    const v = q.spec.on ? this.vols.get(q.spec.on) : undefined;
    return v ? add(q.at, v.pose) : q.at;
  }
  movesOf(vol: string | null): number {
    return vol ? (this.vols.get(vol)?.spec.moves ?? 1) : 1;
  }
  slitted(vol: string): boolean {
    return this.slits.some((s) => s.spec.in.includes(vol));
  }
  now(p: V3, vol: string | null = null): V3 {
    const v = vol ? this.vols.get(vol) : undefined;
    return add(v ? add(p, v.pose) : p, this.shift(p, this.movesOf(vol), v && this.slitted(vol!) ? v.vol.depth(p[0], p[1], p[2]) : null, undefined, vol ?? undefined));
  }
  /** The place at rest of a point as it lies now. */
  restOf(x: V3, vol: string): V3 {
    const v = this.vols.get(vol)!;
    if (v.pose[0] || v.pose[1] || v.pose[2]) x = sub(x, v.pose);
    const slit = this.slitted(vol), m = v.spec.moves ?? 1;
    if (!slit) {
      let p = x;
      for (let i = 0; i < 2; i++) p = sub(x, this.shift(p, m));
      return p;
    }
    // in an open wound there is no tissue at rest that lies here: push the guess out to the nearer edge
    let p = x;
    for (const s of this.slits) {
      if (!s.spec.in.includes(vol)) continue;
      const { u } = s.nearest(x), g = s.read(s.gape, u) / 2;
      if (g < 0.2) continue;
      const fr = s.frame(u), lat = fr.l, t = dot(sub(x, fr.c), lat);
      if (Math.abs(t) < g) p = add(p, mul(lat, (t < 0 ? -1 : 1) * 0.31 * this.unit - t));
      else p = sub(p, mul(lat, Math.sign(t) * g * Math.exp(-(((Math.abs(t) - g) / (s.spec.max * 1.25 + 4 * this.unit)) ** 2))));
    }
    for (let i = 0; i < 2; i++) p = lerp3(p, sub(x, this.shift(p, m, v.vol.depth(p[0], p[1], p[2]), undefined, vol)), 0.7);
    return p;
  }
  /** Distance to tissue at a place as things lie now. */
  solidNow(x: V3): number {
    let d = 60;
    for (const [id, v] of this.vols) {
      if (v.hidden || v.spec.xray) continue;
      const lo = add(v.vol.lo, v.pose), h = v.vol.h, n = v.vol.n;
      if (x[0] < lo[0] - 8 || x[1] < lo[1] - 8 || x[2] < lo[2] - 8 || x[0] > lo[0] + n[0] * h + 8 || x[1] > lo[1] + n[1] * h + 8 || x[2] > lo[2] + n[2] * h + 8) continue;
      const p = this.restOf(x, id);
      let q = v.vol.at(p[0], p[1], p[2]);
      if (this.slitted(id)) {
        // the gap of an open wound is air down to where it was cut
        for (const s of this.slits) {
          if (!s.spec.in.includes(id)) continue;
          const { u } = s.nearest(x), g = s.read(s.gape, u) / 2;
          if (g < 0.2) continue;
          const fr = s.frame(u), rel = sub(x, fr.c), t = Math.abs(dot(rel, fr.l)), past = s.beyond(u, dot(rel, fr.t));
          const deep = -dot(rel, fr.o) - s.read(s.cut, u);
          if (t < g && past < 2 * this.unit) q = Math.max(q, Math.min(g - t, Math.max(0.1, -deep)));
        }
      }
      d = Math.min(d, q);
    }
    return d;
  }

  /* ---------------- what is under the pointer ---------------- */

  pick(from: V3, dir: V3, o: { tubes?: boolean; pieces?: boolean; only?: string } = {}): Hit | null {
    let best: Hit | null = null;
    for (const [id, v] of this.vols) {
      if (v.hidden || v.spec.xray || (o.only && o.only !== id)) continue;
      const t = this.march(id, from, dir, best?.t ?? 3000);
      if (t === null || (best && t >= best.t)) continue;
      const world = mad(from, dir, t), rest = this.restOf(world, id);
      best = { world, rest, n: v.vol.normal(rest, v.vol.h * 1.5), t, vol: id, tube: null, u: 0, piece: null };
    }
    if (o.pieces !== false)
      for (const p of this.pieces) {
        if (p.out || p.crumb) continue;
        const c = p.centre, back = (q: V3): V3 => add(rot(sub(q, add(c, p.move)), p.axis, -p.turn), c);
        const t = p.hinge ? null : p.vol.ray(back(from), rot(dir, p.axis, -p.turn));
        if (t === null || (best && t >= best.t + 0.6 * this.unit)) continue;
        const world = mad(from, dir, t);
        best = { world, rest: back(world), n: rot(p.vol.normal(back(world)), p.axis, p.turn), t, vol: null, tube: null, u: 0, piece: p };
      }
    if (o.tubes !== false)
      for (const [id, t] of this.tubes) {
        if (t.hidden || t.spec.xray) continue;
        const N = 40, pad = Math.max(0.6 * this.unit, 0);
        let bt = Infinity, bu = 0;
        for (let i = 0; i <= N; i++) {
          const u = i / N;
          if (t.gone.some(([a, b]) => u >= a && u <= b)) continue;
          const p = this.tubeNow(t, u), k = dot(sub(p, from), dir), miss = dist(p, mad(from, dir, k)), r = t.r(u);
          const reach = Math.max(r + pad, (t.curve.length / N) * 0.6);
          if (miss < reach && k - r < bt) {
            bt = k - r;
            bu = u;
          }
        }
        if (bt < Infinity && (!best || bt < best.t + 0.5 * this.unit)) {
          const world = mad(from, dir, bt);
          best = { world, rest: t.curve.at(bu), n: mul(dir, -1), t: bt, vol: null, tube: id, u: bu, piece: null };
        }
      }
    return best;
  }
  private march(id: string, from: V3, dir: V3, far: number): number | null {
    const v = this.vols.get(id)!, vol = v.vol, vlo = add(vol.lo, v.pose), pad = 6 * this.unit + (this.slitted(id) ? Math.max(...this.slits.map((s) => s.spec.max)) : 0);
    let t0 = 0, t1 = far;
    for (let k = 0; k < 3; k++) {
      const a = (vlo[k] - pad - from[k]) / (dir[k] || 1e-12), b = (vlo[k] + (vol.n[k] - 1) * vol.h + pad - from[k]) / (dir[k] || 1e-12);
      t0 = Math.max(t0, Math.min(a, b));
      t1 = Math.min(t1, Math.max(a, b));
    }
    if (t0 > t1) return null;
    const slit = this.slitted(id);
    let t = t0 + 1e-3;
    for (let i = 0; i < 160 && t < t1; i++) {
      const x = mad(from, dir, t);
      if (slit && this.inGap(id, x)) {
        t += Math.max(0.5 * vol.h, 0.3 * this.unit);
        continue;
      }
      const p = this.restOf(x, id), d = vol.at(p[0], p[1], p[2]);
      if (d < 0.05 * vol.h) return i ? t : null;
      t += Math.max(d * 0.75, vol.h * 0.2);
    }
    return null;
  }
  private inGap(id: string, x: V3): boolean {
    for (const s of this.slits) {
      if (!s.spec.in.includes(id)) continue;
      const { u } = s.nearest(x);
      const g = s.read(s.gape, u) / 2;
      if (g < 0.3 * this.unit) continue;
      const fr = s.frame(u), rel = sub(x, fr.c);
      if (Math.abs(dot(rel, fr.l)) < g * 0.97 && s.beyond(u, dot(rel, fr.t)) < 0.5 * this.unit && -dot(rel, fr.o) < s.read(s.cut, u)) return true;
    }
    return false;
  }
  tubeNow(t: Tube, u: number): V3 {
    const p = t.curve.at(u);
    return add(p, this.shift(p, t.spec.moves ?? 1));
  }

  /* ---------------- changes ---------------- */

  say(e: Event): void {
    this.events.push(e);
  }
  spot(id: string): V3 {
    const s = this.spec.spots?.[id];
    if (s) return s;
    const t = this.tubes.get(id);
    if (t) return t.curve.at(0.5);
    const p = this.props.get(id);
    if (p) return p.at;
    const m = this.margins.get(id);
    if (m) return m.points[m.points.length >> 1];
    const sl = this.slits.find((x) => x.spec.id === id);
    if (sl) return sl.curve.at(0.5);
    const v = this.vols.get(id);
    if (v) return [v.vol.lo[0] + (v.vol.n[0] * v.vol.h) / 2, v.vol.lo[1] + (v.vol.n[1] * v.vol.h) / 2, v.vol.lo[2] + (v.vol.n[2] * v.vol.h) / 2];
    throw new Error(`no place called ${id}`);
  }
  slit(id: string): Slit {
    const s = this.slits.find((x) => x.spec.id === id);
    if (!s) throw new Error(`no wound called ${id}`);
    return s;
  }
  nameOf(id: string): Name | undefined {
    return this.vols.get(id)?.spec.name ?? this.tubes.get(id)?.spec.name ?? this.props.get(id)?.spec.name ?? this.slits.find((s) => s.spec.id === id)?.spec.name ?? this.spec.margins?.find((m) => m.id === id)?.name ?? this.spec.regions?.[id]?.name;
  }
  show(id: string, on = true): void {
    const v = this.vols.get(id), t = this.tubes.get(id), p = this.props.get(id);
    if (v) v.hidden = !on;
    if (t) t.hidden = !on;
    if (p) p.shown = on ? 1 : 0;
    this.epoch++;
    this.blood.touch();
  }

  /** A stretch of a tube no longer there (from u = a to b): what went out with a specimen. */
  trim(id: string, a: number, b: number): void {
    const t = this.tubes.get(id)!;
    t.gone.push([a, b]);
    t.version++;
    this.epoch++;
  }
  /** Tissue taken away anywhere. Reports what was cut, and lets it ooze. */
  take(id: string, shape: Sdf, lo: V3, hi: V3, o: { dry?: number; at: V3; spare?: (x: number, y: number, z: number) => boolean; oil?: number }): number {
    const v = this.vols.get(id);
    if (!v || v.hidden) return 0;
    const got = v.vol.carve(shape, lo, hi, o.spare);
    if (got.total <= 0) return 0;
    this.shapes++;
    this.blood.touch();
    // the area laid bare is about volume ÷ depth of the bite
    const bite = Math.max(0.4, Math.cbrt((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2])) / 3);
    let ooze = 0;
    for (let i = 0; i < got.by.length; i++) ooze += (tissueOf(v.vol.layers[i].kind).ooze * got.by[i]) / bite / 100;
    ooze *= o.dry ?? 1;
    if (ooze > 0.0005) {
      // fat bleeds from the small vessels in its strands: a few points of their own, rather than one weeping face
      const apart = (o.oil ?? 0) > 0.35 ? 2 * this.unit : 4 * this.unit, most = (o.oil ?? 0) > 0.35 ? 3.5 * this.unit ** 2 : 9 * this.unit ** 2;
      const w = this.now(o.at, id), near = this.blood.sources.find((s) => s.kind === "ooze" && s.open > 0.1 && dist(s.at, w) < apart);
      if (near) near.size = Math.min(near.size + ooze, most);
      else this.blood.open(`ooze-${this.blood.sources.length}`, this.reachable(w), "ooze", ooze);
    }
    return got.total;
  }
  /** True when a great vessel or nerve stands between the eye and this place, so that nothing there can be touched without touching it. */
  blockedByCritical(w: V3, gap = 1.2 * this.unit): boolean {
    const crit = [...this.tubes.values()].filter((q) => q.spec.critical && !q.hidden);
    if (!crit.length) return false;
    const h = this.pick(this.spec.camera.at, norm(sub(w, this.spec.camera.at)), { pieces: false });
    return !!h && h.tube !== null && crit.some((q) => q.spec.id === h.tube) && dist(h.world, w) > gap;
  }
  /** A bleeding point with a great vessel in front of it cannot be sealed without burning that vessel: move it along the surface until it can be reached. */
  private reachable(w: V3): V3 {
    const eye = this.spec.camera.at;
    const blocked = (p: V3): boolean => this.blockedByCritical(p);
    if (!blocked(w)) return w;
    const dir = norm(sub(w, eye)), across = norm(cross(dir, Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), up = cross(across, dir);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, r = (2.5 + 1.5 * (i % 3)) * this.unit, p = mad(mad(w, across, Math.cos(a) * r), up, Math.sin(a) * r);
      if (!blocked(p)) return p;
    }
    return w;
  }
  private crumbs = 0;
  /**
   * A lump that came away in the hand: a small volume of its own, drawn like the tissue it was, which can be carried,
   * dropped and then forgotten. It is not part of the field any more, so nothing is measured against it.
   */
  crumb(shape: Sdf, lo: V3, hi: V3, h: number, kind: string, at: V3): Piece {
    const vol = new Volume({ id: `crumb-${this.crumbs++}`, solid: shape, lo, hi, h: Math.max(h, 0.4), layers: [{ kind }] });
    vol.touchAll();
    const q = new Piece(vol, undefined, at, 0);
    q.crumb = true;
    this.pieces.push(q);
    // the ones that have gone are forgotten, so that a long clearance does not carry its crumbs with it
    if (this.pieces.length > 36) {
      const i = this.pieces.findIndex((x) => x.out && x.fade <= 0);
      if (i >= 0) this.pieces.splice(i, 1);
    }
    this.epoch++;
    this.shapes++;
    return q;
  }
  /** A vessel or duct opened at a place. */
  breach(id: string, u: number, share: number, how: "cut" | "torn" | "pierced" | "burn" = "cut"): void {
    const t = this.tubes.get(id)!;
    const at = this.tubeNow(t, u), r = t.r(u), f = t.spec.flow;
    if (t.spec.critical) this.say({ type: "hurt", id, how, name: t.spec.name, at });
    if (!f || f === "air" || f === "bowel") return;
    const kind: SourceKind = f === "artery" ? "artery" : f === "vein" ? "vein" : f;
    const size = f === "artery" || f === "vein" ? Math.PI * r * r * share * 0.6 : 20 * share;
    this.blood.open(`${id}@${u.toFixed(2)}`, at, kind, size);
    this.say({ type: "bleed", id, size, at, name: t.spec.name, kind });
  }
  /** Divide a tube: bleeds from each end that is not closed. */
  divide(id: string, u: number): void {
    const t = this.tubes.get(id)!;
    if (t.cuts.some((c) => Math.abs(c - u) * t.curve.length < t.r(u) * 2)) return;
    t.cuts.push(u);
    t.version++;
    this.epoch++;
    for (const w of [-1, 1] as const) if (!t.shut(u, w)) this.breach(id, clamp(u + (w * t.r(u) * 1.2) / t.curve.length, 0.01, 0.99), w < 0 ? 1 : 0.4);
    this.say({ type: "cue", cue: "snip" });
    if (t.spec.critical && t.shut(u, -1) && t.shut(u, 1)) this.say({ type: "hurt", id, how: "cut", name: t.spec.name, at: this.tubeNow(t, u) });
  }
  close(id: string, u: number, kind: Tube["closures"][number]["kind"]): void {
    const t = this.tubes.get(id)!;
    t.closures.push({ u, kind });
    t.version++;
    this.epoch++;
    // what was bleeding just beyond it stops
    for (const s of this.blood.sources) if (s.id.startsWith(`${id}@`) && Math.abs(Number(s.id.split("@")[1]) - u) * t.curve.length < Math.max(14 * this.unit, t.r(u) * 10)) s.open = 0;
  }
  /** Free what lies inside a margin as a piece of its own. */
  free(m: Margin): Piece {
    if (m.piece) return m.piece;
    const v = this.vols.get(m.vol)!;
    const vol = v.vol.split(m.region, `${m.id}-piece`);
    const c: V3 = [0, 0, 0];
    let n = 0;
    for (const p of m.points) (c[0] += p[0]), (c[1] += p[1]), (c[2] += p[2]), n++;
    m.piece = new Piece(vol, this.nameOf(m.id), n ? mul(c, 1 / n) : [0, 0, 0], m.reach);
    this.pieces.push(m.piece);
    m.done.fill(1);
    this.epoch++;
    this.shapes++;
    this.blood.touch();
    this.say({ type: "freed", id: m.id, name: m.piece.name });
    return m.piece;
  }

  /** A stretch of a tube freed as a piece of its own (an appendix, a segment of bowel), to be lifted out. */
  freeTube(id: string, a = 0, b = 1): Piece {
    const have = this.pieces.find((q) => q.vol.id === `${id}-piece`);
    if (have) return have;
    const t = this.tubes.get(id)!, pts = Array.from({ length: 14 }, (_, i) => t.curve.at(a + ((b - a) * i) / 13)), R = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((u) => t.r(a + (b - a) * u))), lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
    for (const p of pts) for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], p[k] - R * 1.3)), (hi[k] = Math.max(hi[k], p[k] + R * 1.3));
    const vol = new Volume({ id: `${id}-piece`, solid: tubeShape(pts, (u) => t.r(a + (b - a) * u)), lo, hi, h: Math.max(R / 4.5, Math.cbrt(((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2])) / 220000)), layers: [{ kind: t.spec.kind }] });
    const q = new Piece(vol, t.spec.name, t.curve.at((a + b) / 2), dist(pts[0], pts[13]) / 2);
    this.pieces.push(q);
    if (a <= 0.02 && b >= 0.98) t.hidden = true;
    else t.gone.push([a, b]);
    t.version++;
    this.epoch++;
    return q;
  }

  tick(dt: number, p: { map: number; cvp: number; shut?: boolean }): void {
    this.soft.tick(dt);
    for (const v of this.vols.values()) if (dist(v.pose, v.poseGoal) > 1e-3) v.pose = lerp3(v.pose, v.poseGoal, ease(4, dt));
    let opened = false;
    for (const s of this.slits) opened = s.tick(dt) || opened;
    if (opened) this.blood.touch();
    this.flex += (this.flexGoal - this.flex) * ease(7, dt);
    this.blood.tick(dt, p);
    for (const q of this.pieces) {
      q.move = lerp3(q.move, q.goal, ease(12, dt));
      q.turn += (q.turnGoal - q.turn) * ease(6, dt);
      if (q.out) {
        /* a lump dropped from the hand falls out of the wound and is gone: it does not dissolve where it lies */
        if (q.crumb) { if (dist(q.move, q.goal) < 2.2 * this.unit) q.fade = 0; }
        else q.fade = Math.max(0, q.fade - dt * 2.2);
      }
    }
    for (const q of this.props.values()) q.phase += (q.goalPhase - q.phase) * ease(5, dt);
  }
}

/** Turn a vector about a unit axis. */
export function rot(p: V3, axis: V3, a: number): V3 {
  if (!a) return p;
  const c = Math.cos(a), s = Math.sin(a), d = dot(axis, p) * (1 - c), x = cross(axis, p);
  return [p[0] * c + x[0] * s + axis[0] * d, p[1] * c + x[1] * s + axis[1] * d, p[2] * c + x[2] * s + axis[2] * d];
}
export { len };
