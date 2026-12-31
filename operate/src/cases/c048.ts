/** 048 · Extradural haematoma from a torn middle meningeal artery, in the angiography suite: aspirated through a hard channel to win time, the vessel closed with Onyx, then a large craniotomy, the tear seen with an endoscope, the subdural clot out, the bone left off. */
import type { FieldSpec, PropSpec, TubeSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { both, cut, ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { Curve, mad, type V3 } from "../core/vec.ts";
import { art, begin, dye, NOTHING, roadmap, skull, wavy } from "../fields/angio.ts";
import { gone, groin, hub, kind, passed } from "../fields/cath.ts";
import { bay, BONE, boreHoles, closeScalp, cortex, dome, lidded, openStar, outline, pane, pial, PIA, round, show, spill, turnScalp, vault, type Bay, type P2, type Vault } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("crack", "clot", { a: [0.10, 0.012, 0.010], b: [0.20, 0.035, 0.025], relief: [0.02, 0.04, 0.02] });
addTissue("fresh-clot", "clot", { a: [0.055, 0.004, 0.006], b: [0.20, 0.014, 0.012], c: [0.32, 0.02, 0.014], pattern: 1, size: 7, relief: [0.15, 0.11, 0.03], rough: 0.2, wet: 1 });
addTissue("onyx", "melanoma", { a: [0.010, 0.010, 0.012], b: [0.030, 0.028, 0.030], relief: [0.05, 0.04, 0.01], rough: 0.4, wet: 0.7, ooze: 0 });

/* ---------------- the groin ---------------- */
const access = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s6", 6, g), { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] }] }; };

/* ---------------- the CT made on the table: one slice, seen from the feet, so the right side is on the left; bone dark as on the X-ray screen ---------------- */
type Flat = (x: number, y: number) => number;
const slab = (id: string, f: Flat, mu: number, box: [number, number, number, number], o: { name?: [string, string]; hidden?: boolean; t?: number; h?: number } = {}) => ({ id, name: o.name ? n(...o.name) : undefined, solid: ((x, y, z) => Math.max(f(x, y), Math.abs(z) - (o.t ?? 5))) as Sdf, lo: [box[0], box[1], -(o.t ?? 5) - 2] as V3, hi: [box[2], box[3], (o.t ?? 5) + 2] as V3, h: o.h ?? 1.0, moves: 0, still: true, xray: true, hidden: o.hidden, layers: [{ kind: "bone" }], mu });
const oval = (x: number, y: number, a: number, b: number): number => { const p = x / a, q = y / b, k = Math.hypot(p, q), g = Math.hypot(p / a, q / b); return k < 1e-6 ? -Math.min(a, b) : (k * (k - 1)) / g; };
/** Where the clot stands, `k` its thickness: from full to nearly gone. */
const lens = (k: number): Flat => (x, y) => { const q = oval(x, y, 65.5, 83), t = Math.atan2(y + 14, -x), w = Math.max(0, 1 - ((t + 0.12) / 0.92) ** 2); return Math.max(q, -q - 34 * k * w ** 0.62 + 1.6 * noise3(x / 9, y / 9, 2), x + 8); };
const swirl = (k: number): Flat => (x, y) => Math.max(lens(k)(x, y) + 3, 7 * (0.16 - fbm3(x / 12 + 0.6 * fbm3(y / 9, x / 9, 1, 2), y / 15, 4, 2)));
const slice = (k: number, shift: number): FieldSpec => {
  const mid: Flat = (x, y) => x - shift * Math.exp(-((y / 48) ** 2)), S = 7, inn: Flat = (x, y) => oval(x, y, 65.5, 83) + 0.7 * noise3(x / 11, y / 11, 3), sulci: Flat = (x, y) => Math.max(Math.abs(fbm3(x / 10, y / 10, 5, 2)) * 11 - 0.9, -inn(x, y) - 13 - (x < 0 ? 0 : 6), inn(x, y) + 1.5, x < 4 ? 1 : -1);
  const vent: Flat = (x, y) => Math.min(...[-1, 1].map((q) => { const u = mid(x, y) * q, narrow = q < 0 ? 0.55 : 1.15; return Math.min(oval(u - 7 - 0.16 * Math.abs(y - 10), y - 24, 4.6 * narrow, 15), oval(u - 14 - 0.1 * y, y + 26, 5.4 * narrow, 17)); }));
  return {
    view: "xray", size: 268, camera: { at: [0, 0, 640], target: [0, 0, 0], up: [0, 1, 0], fov: 2 * Math.atan(268 / 1.46 / 2 / 640) * (180 / Math.PI) },
    volumes: [
      slab("scalp", (x, y) => Math.max(oval(x, y, 77, 95), -oval(x, y, 71.5, 89)), 0.030, [-80, -98, 80, 98]),
      slab("vault", (x, y) => Math.max(oval(x, y, 71.5, 89) + 0.5 * noise3(x / 14, y / 14, 1), -oval(x, y, 65.5, 83)), 0.34, [-75, -92, 75, 92], { h: 0.8 }),
      slab("brain", (x, y) => Math.max(inn(x, y), -lens(k)(x, y), -vent(x, y), 0.9 - Math.abs(mid(x, y)) + (Math.abs(y - 8) < 11 ? 1.4 : 0), -sulci(x, y)), 0.040, [-68, -86, 68, 86], { h: 0.8 }),
      slab("clot", (x, y) => Math.max(lens(k)(x, y), -swirl(k)(x, y)), 0.088, [-68, -86, 0, 60], { h: 0.8, name: ["the haematoma", "血肿"] }),
      slab("swirl", swirl(k), 0.052, [-68, -86, 0, 60], { h: 0.8, name: ["paler swirls in it: blood that has not clotted", "血肿内低密度漩涡（未凝血）"] }),
    ],
    spots: { rim: [-48, -14, 0], swirl: [-40, -30, 0], mid: [shift, 6, 0], other: [14, -26, 0] },
    lo: [-80, -98, -8], hi: [80, 98, 8], props: S ? [] : [],
  };
};

/* ---------------- the right external carotid from in front: the patient's right is on the left of the picture ---------------- */
const U = 1.62;
const ECA: V3[] = [[-30, -150, -14], [-31, -120, -12], [-34, -98, -8], [-37, -78, -5], [-39, -60, -4]], IMA: V3[] = [[-39, -60, -4], [-35, -55, 6], [-28, -51, 17], [-20, -47, 32]], STA: V3[] = [[-39, -60, -4], [-52, -48, -4], [-68, -34, -4], [-77, -14, -2], [-80, 8, 0], [-76, 34, 6], [-66, 58, 10]];
const TRUNK: V3[] = [[-35.5, -56, 5], [-34, -47, 3], [-38, -40, 0], [-49, -34, -3], [-58, -26, -6]], POST: V3[] = [[-58, -26, -6], [-63, -14, -16], [-66.5, 0, -26], [-68, 12, -34]], REST: V3[] = [[-68, 12, -34], [-67, 26, -44], [-62, 42, -52], [-54, 56, -56]], ANT: V3[] = [[-58, -26, -6], [-62, -10, 8], [-66, 8, 18], [-64, 28, 26], [-55, 48, 30], [-42, 62, 30]];
const TEAR = POST[3], ROUTE: V3[] = [...ECA, [-36.5, -57, 2], ...TRUNK.slice(1), ...POST.slice(1, 3)];
const way = new Curve(ROUTE, 12), at = (p: V3): number => way.nearest(p).u;
kind("guide-6f", { a: 0, b: Infinity, r: 1.05, x: 0.5 }, { a: 0.5, b: 2, r: 1.15, x: 1.0 });
kind("micro-10", { a: 0, b: Infinity, r: 0.62, x: 0.55 }, { a: 0, b: 1.2, r: 0.8, x: 2.0 }, { a: 30, b: 31.2, r: 0.8, x: 2.0 });
kind("cast", { a: 0, b: Infinity, r: 1.25, x: 2.6 });
let closed = 0;
const flow = (): number => (closed ? 0 : 1);
const screenField = (): FieldSpec => {
  const fine = (id: string, pts: V3[], r0: number, r1: number, o: Parameters<typeof art>[4]) => art(id, ["a branch of the external carotid", "颈外动脉分支"], wavy(pts, 1.3, id.length + pts.length, 7), (u) => r0 + (r1 - r0) * u, o);
  const both1 = "eca,sel";
  return {
    view: "xray", size: 176, camera: { at: [-34, -8, 640], target: [-34, -8, 0], up: [0, 1, 0], fov: 2 * Math.atan(176 / 1.46 / 2 / 640) * (180 / Math.PI) },
    volumes: skull(U),
    tubes: [
      fine("eca", ECA, 2.5, 1.9, { run: "eca", x: 1.7 }), fine("ima", IMA, 1.6, 0.9, { run: "eca", delay: 0.25, x: 1.5 }), fine("sta", STA, 1.25, 0.6, { run: "eca", delay: 0.3, x: 1.3 }), fine("sta2", [[-77, -14, -2], [-83, 6, -12], [-82, 30, -24], [-74, 52, -34]], 0.8, 0.45, { run: "eca", delay: 0.45, x: 1.1 }),
      fine("facial", [[-34, -98, -8], [-42, -106, 14], [-48, -92, 34], [-36, -76, 52], [-24, -62, 60]], 1.4, 0.7, { run: "eca", delay: 0.25, x: 1.3 }), fine("occ", [[-34, -92, -8], [-46, -80, -34], [-62, -58, -62], [-66, -30, -78], [-58, 0, -88]], 1.2, 0.6, { run: "eca", delay: 0.35, x: 1.2 }),
      fine("trunk", TRUNK, 1.15, 0.95, { run: both1, delay: 0.3, x: 1.8 }), fine("ant", ANT, 0.85, 0.42, { run: both1, delay: 0.45, x: 1.5 }), fine("post", POST, 0.9, 0.7, { run: both1, delay: 0.45, x: 1.7, when: flow }), fine("rest", REST, 0.5, 0.35, { run: both1, delay: 0.8, x: 0.7, when: flow }),
      ...([[[-64, 8, 18], [-72, 20, 12], [-70, 38, 8]], [[-60, 38, 28], [-46, 40, 34], [-32, 50, 36]]] as V3[][]).map((p, i) => fine(`a${i}`, p, 0.5, 0.35, { run: both1, delay: 0.6, x: 1.1 })),
      ...Array.from({ length: 11 }, (_, i) => { const g = (k: number): number => ((i * 37 + k * 17) % 23) / 23 - 0.5, L = 7 + 9 * ((i * 7) % 5) / 5, a = 0.2 + 2.3 * g(1); return art(`jet${i}`, ["dye escaping from the tear", "破口处造影剂外溢"], [TEAR, [TEAR[0] + 1.5 + L * 0.3 * Math.cos(a), TEAR[1] + L * 0.35 * Math.sin(a), TEAR[2] + 2 * g(3)], [TEAR[0] + 2 + L * 0.6 * Math.cos(a + 0.5 * g(4)), TEAR[1] + L * 0.75 * Math.sin(a + 0.8 * g(4)), TEAR[2] + 6 * g(3)], [TEAR[0] + 2.5 + L * 0.8 * Math.cos(a + 1.3 * g(4)), TEAR[1] + L * Math.sin(a + 1.6 * g(4)), TEAR[2] + 8 * g(3)]], (u) => 0.25 + (1.5 + 1.2 * ((i * 5) % 7) / 7) * Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)) ** 0.8, { run: both1, delay: 0.7 + 0.1 * i, tau: 7, x: 0.42, when: flow }); }),
    ],
    props: [
      NOTHING, passed("guide", ["the guiding catheter", "导引导管"], "guide-6f", ROUTE, U, { to: at(ECA[3]) }), passed("mw", ["the micro wire", "微导丝"], "wire", ROUTE, U, { from: at(ECA[2]), to: at(POST[2]), thick: 0.7 }),
      passed("mc", ["the Echelon-10 microcatheter", "Echelon-10微导管"], "micro-10", ROUTE, U, { from: at(ECA[2]), to: at(POST[1]) + 0.012 }), { ...passed("onyx", ["the Onyx", "Onyx胶"], "cast", [...POST.slice(1), [-67.6, 17, -38]], U, { from: 0.02 }), id: "onyx" },
    ],
    spots: { tear: TEAR, mma: TRUNK[3], ant: ANT[2], for: TRUNK[1] }, lo: [-90, -110, -100], hi: [60, 100, 80],
  };
};

/* ---------------- the right side of the head, crown up, face to the right ---------------- */
const D = dome(84, 88), W = 118, H = 98, win = pane(W, H, [0, 0], 3.2);
const FRAC: V3[] = [[57, -36, 0], [40, -25, 0], [22, -20, 0], [2, -9, 0], [-20, 0, 0], [-42, 14, 0], [-64, 21, 0]], frac = new Curve(FRAC, 10);
const crack: Flat = (x, y) => frac.nearest([x + 1.1 * noise3(x / 4, y / 4, 3), y + 1.2 * noise3(x / 4, y / 4, 8), 0]).d - 0.75;
const holes: P2[] = round(W, H, 6, -0.5, [0, 0], 3.2, 0.5);
const P1: P2 = [6, -16], P2x: P2 = [-34, -14];
const V: Vault = {
  D, win, box: { w: W, h: H }, size: 186, view: { w: 214, h: 164 }, cut: [[62, -50], [66, -14], [58, 32], [34, 56], [0, 62], [-34, 58], [-60, 38], [-70, 4], [-66, -50]], base: [[62, -50], [-66, -50]], hinge: 24, holes,
  bone: [{ kind: "crack", in: crack as unknown as Sdf }], bump: (x, y) => -1.1 * Math.exp(-((Math.max(0, crack(x, y) + 0.75) / 0.8) ** 2)), rise: () => 0,
  sutures: [[[-52, -62], [-46, -34], [-54, -8], [-66, 6]], [[-46, -34], [-18, -30], [10, -38], [40, -52]]],
  muscle: { thick: (x, y) => Math.min(5.5, 0.4 * (-14 - y - 0.012 * (x - 12) ** 2)), fibre: [0.15, 1, 0] },
  regions: { muscle: { in: "muscle", region: (x, y) => pane(W + 14, H + 12)(x, y), lo: [-60, -56, -44], hi: [66, -10, 4], name: n("the temporal bone and the fracture in it", "颞骨及骨折线") } },
  props: [[P1, "needle1"], [P2x, "needle2"]].map(([p, id]): PropSpec => { const [x, y] = p as P2, a = D.at(x, y, BONE + 10); return { id: id as string, name: n("the hard-channel needle", "硬通道穿刺针"), model: "bone-needle", at: a, dir: D.up(x, y), up: [0, 1, 0], size: 1.7, args: { length: 40, open: false, sink: 26 } }; }),
  spots: { p1: D.at(...P1, -6.4), p1b: D.at(...P1, BONE + 7), p2: D.at(...P2x, -6.4), p2b: D.at(...P2x, BONE + 7), hub1: mad(D.at(...P1, 0), D.up(...P1), 30), hub2: mad(D.at(...P2x, 0), D.up(...P2x), 30), c1: D.at(40, -25, -1), c2: D.at(2, -9, -1), c3: D.at(-42, 14, -1) },
};
/** How far the clot has pushed the dura in, and how thick the blood under the dura is. */
const E: P2 = [0, -4], push: Flat = (x, y) => 16.5 * Math.max(0, 1 - ((x - E[0]) / 58) ** 2 - ((y - E[1]) / 47) ** 2) ** 0.8, sub: Flat = (x, y) => 5.6 * Math.max(0, 1 - ((x - 4) / 40) ** 2 - ((y + 2) / 33) ** 2) ** 0.6;
const C = cortex(D, { wave: 15.5, seed: 13, deep: PIA + 2.2, furrow: 3.6, flat: 0.7, swell: (x, y) => -push(x, y) - sub(x, y) });
const lump: Sdf = (x, y, z) => { const d = D.d(x, y, z), s = push(x, y); return Math.max(1.2 + BONE - d + 1.7 * noise3(x / 9, y / 9, 5) + 0.8 * noise3(x / 3.6, y / 3.6, 2) - Math.min(1.5, s * 0.2), d - BONE - 0.2 - s, 1.0 - s) * 0.85; };
const film0: Sdf = (x, y, z) => { const d = D.d(x, y, z) - push(x, y), s = sub(x, y); return Math.max(PIA - 0.2 - d + 0.5 * noise3(x / 5, y / 5, 3), d - PIA - s + 0.3, 1.1 - s) * 0.85; };
const TORN: P2 = [14, -14], MMA: P2[] = [[30, -48], [26, -34], [20, -23], [14, -14], [2, -2], [-12, 8], [-30, 20], [-46, 34]];
const laid = (p: P2[], o = 0.75): V3[] => p.map(([x, y]) => D.at(x, y, BONE + o + push(x, y)));
const lob = (y0: number, y1: number): Sdf => (_x, y) => Math.max(y - y1, y0 - y);
/** Where the dura will be opened, and a vessel cut down to its stretch there: the rest lies under dura still pushed in. */
const STAR = round(W - 26, H - 22, 5, 0, [0, -2], 2.6, 0.32), opened = outline(STAR, false), clip = (t: TubeSpec): TubeSpec => { let best: V3[] = [], run: V3[] = []; for (const p of [...t.pts, [999, 999, 0] as V3]) { if (opened(p[0], p[1]) < 5) run.push(p); else { if (run.length > best.length) best = run; run = []; } } return { ...t, pts: best }; };
const B: Bay = {
  D, C, win, box: { w: W, h: H }, size: 136, lean: [0, 0.1], aim: 14, down: 32, h: 1.02, drape: 13, film: false, sag: push,
  star: { c: [2, -2], corners: STAR, len: 17 },
  net: { count: 70, seed: 9, not: (x, y) => 1.5 - opened(x, y) }, bone: [{ kind: "crack", in: crack as unknown as Sdf }],
  brain: [{ kind: "contused", in: (x, y, z) => Math.max(D.d(x, y, z) - C.deep(x, y) - 2.4, 8 * (0.42 - fbm3(x / 9, y / 9, 3, 2)), Math.hypot(x - 6, y + 4) - 33) }, { kind: "gyrus", in: (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 3 }, { kind: "whitematter" }],
  extra: [
    { id: "edh", name: n("the extradural clot, about 80 mL", "硬膜外血肿（约80 ml）"), solid: lump, lo: [-60, -52, -52], hi: [60, 45, -2], h: 0.98, moves: 0.3, loose: true, layers: [{ kind: "fresh-clot" }] },
    { id: "sdh", name: n("the subdural clot, about 20 mL", "硬膜下血肿（约20 ml）"), solid: film0, lo: [-38, -37, -48], hi: [46, 33, -10], h: 0.86, moves: 0.4, hidden: true, loose: true, layers: [{ kind: "fresh-clot" }] },
  ],
  tubes: [
    { id: "mma0", name: n("the torn middle meningeal artery", "破裂的脑膜中动脉"), kind: "dural-artery", moves: 0.15, r: (u) => 1.35 * (1 - 0.35 * u), pts: laid(MMA.slice(3)) }, { id: "mma1", name: n("Onyx in the artery, up to the tear", "动脉内Onyx胶，止于破口近端"), kind: "onyx", moves: 0.15, r: 1.5, pts: laid(MMA.slice(0, 4)) },
    { id: "mma2", name: n("the front branch", "脑膜中动脉前支"), kind: "dural-artery", moves: 0.15, r: (u) => 1.0 * (1 - 0.45 * u), pts: laid([[26, -34], [36, -18], [40, 0], [36, 22], [40, 46]]) },
    ...pial(C, { veins: [{ from: [-56, -20], to: [-14, 52], r: 1.4 }, { from: [58, -10], to: [22, 52], r: 1.3 }, { from: [-40, -50], to: [18, -52], r: 1.6 }], arteries: [{ from: [58, 14], to: [2, 50], r: 0.75 }, { from: [-58, 14], to: [-22, -50], r: 0.7 }, { from: [30, -50], to: [58, -26], r: 0.8 }] }).map(clip),
  ],
  regions: {
    clotA: { in: "edh", region: lob(-2, 60), lo: [-58, -2, -42], hi: [58, 44, -3], name: n("the upper part of the clot", "血肿上部") }, clotB: { in: "edh", region: lob(-60, -2), lo: [-58, -52, -48], hi: [58, -2, -3], name: n("the lower part, down to the middle meningeal artery", "血肿下部，直至脑膜中动脉") },
    thin: { in: "sdh", region: (x, y) => Math.hypot(x - 4, y + 2) - 60, lo: [-37, -36, -46], hi: [45, 32, -12], name: n("the subdural clot", "硬膜下血肿") },
  },
  spots: { torn: laid([TORN])[0], b1: C.lay([[-24, 8]])[0], b2: C.lay([[26, 14]])[0], b3: C.lay([[6, -16]])[0], tense: laid([[-16, -16]])[0] },
};
addTissue("contused", "brain", { a: [0.30, 0.055, 0.045], b: [0.50, 0.22, 0.17], c: [0.2, 0.01, 0.01], vessels: 0.8, sheet: 14, relief: [0.05, 0.04, 0.01], rough: 0.25, wet: 1 });

/* ---------------- under the bone edge with the endoscope: bone above, dura below, meeting in the depth ---------------- */
const scope = (): FieldSpec => {
  const groove: V3[] = [[20, 0, 40], [10, 0, 22], [3, 0, 6], [-3, 0, -10], [-5, 0, -26], [-3, 0, -42], [-1, 0, -58]], gc = new Curve(groove, 10), roofY = (x: number, z: number): number => 13 + 0.16 * z - 0.006 * x * x, floorY = (x: number, z: number): number => -10 - 0.17 * z * 0.6 + 0.004 * x * x + 0.8 * noise3(x / 11, z / 11, 4);
  const ch = (x: number, z: number): number => gc.nearest([x, 0, z]).d, split = (x: number, z: number): number => Math.abs(x + 3.2 - 0.05 * z - 1.0 * noise3(z / 5, 1, 2) - 0.5 * noise3(z / 1.9, 3, 2)) - 0.42;
  const run = (z0: number, z1: number): V3[] => { const a: V3[] = []; for (let i = 0; i <= 8; i++) { const z = z0 + ((z1 - z0) * i) / 8, p = gc.nearest([0, 0, z]).u, q = gc.at(p); a.push([q[0], floorY(q[0], q[2]) + 0.35, q[2]]); } return a; };
  return {
    view: "scope", size: 34, camera: { at: [2, 2.6, 34], target: [-1, -2, -14], up: [0, 1, 0], fov: 62 },
    volumes: [
      { id: "roof", name: n("the inside of the skull", "颅骨内板"), solid: rough((x, y, z) => Math.max(roofY(x, z) + 1.1 * Math.exp(-((ch(x, z) / 1.9) ** 2)) - y, y - roofY(x, z) - 7) * 0.95, 0.25, 6, 2), lo: [-34, -6, -66], hi: [36, 28, 28], h: 0.62, moves: 0, still: true, layers: [{ kind: "crack", in: (x, _y, z) => split(x, z) }, { kind: "skullbone" }] },
      { id: "floor", name: n("the dura", "硬脑膜"), solid: (x, y, z) => Math.max(y - floorY(x, z) - 0.5 * Math.exp(-((ch(x, z) / 2) ** 2)), floorY(x, z) - y - 4) * 0.95, lo: [-34, -26, -66], hi: [36, 8, 28], h: 0.55, moves: 0.2, beats: 0.3, layers: [{ kind: "crack", in: (x, _y, z) => 6 * (0.36 - fbm3(x / 7, z / 7, 2, 2)) }, { kind: "dura-mater" }] },
      { id: "bits", name: n("shreds of clot", "残余血凝块"), solid: rough(union(ellipsoid([9, floorY(9, -6) + 0.8, -6], [4.4, 1.8, 3.2]), ellipsoid([-14, floorY(-14, -20) + 0.8, -20], [5, 2, 4])), 1.1, 3, 4), lo: [-22, -14, -28], hi: [16, 0, 2], h: 0.4, moves: 0.2, loose: true, layers: [{ kind: "fresh-clot" }] },
      { id: "lip", name: n("the tear in the artery", "动脉破口"), solid: cut(rough(ellipsoid(run(-6, -7)[0], [1.9, 1.45, 2.8]), 0.25, 1.4), ellipsoid(mad(run(-6, -7)[0], [0.1, 1, 0.3], 1.4), [0.8, 1.6, 1.5])), lo: mad(run(-6, -7)[0], [1, 1, 1], -5), hi: mad(run(-6, -7)[0], [1, 1, 1], 5), h: 0.2, moves: 0.2, still: true, layers: [{ kind: "crack", in: ellipsoid(mad(run(-6, -7)[0], [0.1, 1, 0.3], 1.4), [1.0, 1.9, 1.7]) }, { kind: "dural-artery" }] },
    ],
    tubes: [{ id: "near", name: n("Onyx filling the artery, just short of the tear", "破口近端动脉内的Onyx胶"), kind: "onyx", moves: 0.2, r: 1.15, pts: run(-56, -9) }, { id: "far", name: n("the artery beyond the tear, empty", "破口远端动脉"), kind: "dural-artery", moves: 0.2, r: (u) => 1.1 - 0.2 * u, pts: run(-4, 26) }],
    spots: { tear: run(-6, -7)[0], onyx: run(-16, -17)[0], line: [-3.4, roofY(-3.4, -4), -4], line2: [-5, roofY(-5, -26), -26] },
    lo: [-34, -26, -66], hi: [36, 28, 30],
  };
};

/** Puncture through skin and bone into the clot, then the syringe. */
const tap = (i: 1 | 2, drawn: [number, number, string, string][]): Goal[] => [
  { do: "drill", in: "head", at: `p${i}`, to: `p${i}b`, r: 1.9, vol: "scalp", prop: `needle${i}`, tool: "trocar", ok: 1.1, first: () => undefined, of: i === 1 ? n("the clot under the right temporoparietal bone, with the hard-channel needle on its drill", "右颞顶部血肿：硬通道穿刺针经颅骨钻入") : n("the clot, now through the right temporo-occipital bone, along the line planned on the CT", "右颞枕部血肿：按Dyna-CT规划路径穿刺") },
  ...drawn.map(([a, b, en, zh]): Goal => ({ do: "hold", at: `hub${i}`, tool: "syringe", s: 2.4, of: n(en, zh), reads: { label: n("Aspirated", "已抽出"), from: a, to: b, unit: "mL" } })),
];
op({
  num: 48, field: access, also: { ct: () => slice(1, 13), ct2: () => slice(0.62, 8), ct3: () => slice(0.36, 5), head: () => vault(V), screen: screenField, open: () => bay(B), scope, skin: () => lidded(V, (x, y) => -3.2 / (1 + Math.exp(0.35 * win(x, y)))) },
  start: (t) => { begin(t); closed = 0; },
  steps: {
    "femoral-access": [
      { do: "hold", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the femoral artery under the fold of the groin", "腹股沟韧带下方的股动脉") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the femoral artery", "股动脉前壁"), then: (t) => t.field.show("wireout") }, { do: "cut", slit: "nick", say: n("A small nick beside the wire", "沿导丝切开皮肤小口") },
      { do: "place", prop: "s6", first: (t) => gone(t, "wireout"), say: n("Slip the sheath in over the wire", "沿导丝置入动脉鞘") }, { do: "press", label: n("Say it aloud: she is bleeding in the head, no systemic heparin", "口头确认：颅内活动性出血，不予全身肝素化"), cue: "click" },
    ],
    "dyna-ct": [{ do: "look", in: "ct", spots: ["rim", "swirl", "mid"], s: 0.9, say: n("The right pupil has dilated. Look at the table CT: the right temporoparietal clot is far larger, with swirls and mixed density in it, and the midline is pushed across", "右侧瞳孔散大。查看Dyna-CT：右颞顶血肿明显增大，内见漩涡征、混合征，中线移位") }],
    aspiration: tap(1, [[0, 65, "the syringe on the needle: draw slowly, 65 mL of fresh blood, and the right pupil comes down again", "针尾接注射器缓慢抽吸：抽出活动性出血65 ml，右侧瞳孔随即回缩"]]),
    angiography: [
      { do: "thread", in: "screen", prop: "guide", route: "guide", to: 1, tool: "catheter", say: n("Take the guiding catheter into the right external carotid artery", "导引导管送入右颈外动脉") }, dye("eca", 6, n("the right external carotid, from in front", "右颈外动脉正位"), { sub: true }),
      { do: "look", spots: ["tear"], s: 1.2, say: n("Dye escapes from the end of the back branch of the middle meningeal artery: here it is torn and bleeding", "脑膜中动脉后支远端造影剂外溢：血管破裂，活动性出血") },
      { do: "thread", prop: "mw", route: "mw", to: 1, first: (t) => roadmap(t, true), say: n("On the roadmap, lead the micro wire up through the spinous foramen into the back branch", "路图引导下，微导丝经棘孔选入脑膜中动脉后支") }, { do: "thread", prop: "mc", route: "mc", to: 1, tool: "catheter", then: (t) => { gone(t, "mw"); roadmap(t, false); }, say: n("Follow with the Echelon-10 microcatheter to just short of the tear", "Echelon-10微导管跟进至破口近端") },
      dye("sel", 1.5, n("the back branch alone, through the microcatheter. No branch runs to the eye or the facial nerve", "微导管超选择造影：位于出血支内，未见与眼动脉或面神经供血支的危险吻合"), { sub: true }),
    ],
    embolisation: [
      { do: "inflate", prop: "onyx", tool: "syringe", label: n("Onyx given, of what the branch holds", "Onyx注入量（占靶血管容量）"), unit: "%", ok: [92, 104], max: 135, s: 5.5, first: (t) => { roadmap(t, true); t.field.show("onyx"); }, then: (t) => { closed = 1; roadmap(t, false); }, say: n("Inject the Onyx slowly and watch the black column creep to the tear. Stop as it gets there: do not let it run back", "缓慢注入Onyx胶，观察黑色胶柱推进至破口即停，避免返流") },
      dye("eca", 6, n("the external carotid again: nothing escapes now", "复查颈外动脉造影：造影剂不再外溢"), { sub: true, first: (t) => gone(t, "mc") }), { do: "look", spots: ["tear", "ant"], s: 0.8, say: n("The back branch is closed and the front branch still fills", "后支已闭塞，前支显影良好") },
    ],
    "second-aspiration": [
      { do: "look", in: "ct2", spots: ["rim", "swirl"], s: 0.8, say: n("The CT still shows a large clot. Plan a second way in, from the temporo-occipital side", "Dyna-CT仍见较大血肿，规划经颞枕部再次穿刺") },
      ...tap(2, [[0, 110, "the syringe: draw slowly, 110 mL of fresh blood", "缓慢抽吸：抽出新鲜血液110 ml"], [175, 270, "the syringe again after another CT: about 95 mL more, 270 mL in all", "复查CT后继续抽吸约95 ml，累计270 ml"]]).map((g, i): Goal => (i ? g : { ...g, first: (t) => show(t, false, "needle1") })),
      { do: "look", in: "ct3", spots: ["rim", "mid"], s: 0.8, say: n("The next CT: the clot is smaller and the midline comes back", "复查Dyna-CT：血肿较前缩小，中线回移") },
    ],
    craniotomy: [
      ...turnScalp(V, { cut: n("Cut the scalp in a horseshoe, from the temple round the crown side to the occiput", "作右颞顶枕马蹄形切口，切开头皮全层") }).map((g, i): Goal => (i ? g : { ...g, in: "head", first: (t) => show(t, false, "needle1", "needle2") })),
      { do: "clear", region: "muscle", tool: "elevator", share: 0.55, say: n("Strip the temporal muscle down off the bone", "向下剥离颞肌，显露颞骨") }, { do: "look", spots: ["c1", "c2", "c3"], s: 0.7, say: n("Follow the fracture from the temple back to the parieto-occipital region, about 13 cm", "沿骨折线自颞部向后至顶枕部探查，长约13 cm") },
      ...boreHoles(V, 6.2), { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.78, say: n("Join the holes with the craniotome: a window of 12 × 10 cm", "铣刀连接各骨孔，形成约12 × 10 cm骨窗") }, { do: "take", margin: "bone-flap", then: spill(80) },
    ],
    "evacuate-edh": [
      { do: "clear", in: "open", region: "clotA", tool: "suction", share: 0.62, say: n("Take the clot out with suction and washing: first the upper part", "吸引、冲洗清除血肿：先清除上部") }, { do: "clear", region: "clotB", tool: "suction", share: 0.62, then: (t) => { show(t, false, "edh"); spill(60)(t); } },
      { do: "wash", at: "tense", ml: 300 }, { do: "seal", say: n("Seal the bleeding points on the dura and the bone edge", "硬膜及骨缘出血点止血") },
      { do: "look", in: "scope", spots: ["tear", "onyx", "line", "line2"], tool: "scope", s: 0.7, say: n("Slide the endoscope in under the bone edge: the tear in the artery, black Onyx just short of it, and a fracture running down along the groove", "神经内镜经骨缘下探查：见脑膜中动脉破口，其近端为黑色Onyx胶；内侧骨折线沿动脉沟下行") },
    ],
    subdural: [
      { do: "hold", in: "open", at: "tense", tool: "finger", s: 1.1, of: n("the dura: still tense and blue", "硬膜：仍张力高、发蓝") },
      ...openStar(B, n("Open the dura in cuts that spread out from the middle", "自中央向周边放射状剪开硬膜")).map((g, i): Goal => (i ? g : { ...g, first: (t) => { show(t, true, "sdh"); } })),
      { do: "clear", region: "thin", tool: "suction", share: 0.6, say: n("Lift the clot off the brain with gentle suction and washing", "轻柔吸引、冲洗，清除脑表面血肿"), then: (t) => { show(t, false, "sdh"); spill(20)(t); } },
      { do: "wash", at: "b1", ml: 200 }, { do: "seal", tool: "fine-bipolar" }, { do: "look", spots: ["b1", "b2", "b3"], say: n("Look over the surface of the brain: it is bruised, and nothing bleeds", "检查脑表面：散在挫伤，无活动性出血") },
    ],
    closure: [
      { do: "press", label: n("Leave the bone flap out. Label it and keep it", "去除骨瓣减压，骨瓣另行标记保存"), cue: "click" },
      ...closeScalp(14, n("Then the skin over the open skull, with staples", "皮肤缝合器钉合皮肤，覆盖骨窗")),
    ],
  },
  hazards: { "heparin-bolus": {}, "blind-onyx": { notes: ["overpressure", "forced"] } },
  synthetic: [
    "right groin for the puncture; side and size of the sheath are not recorded",
    "the CT slice drawn as a sketch, dark where it is dense, with the shift of the midline",
    "the places of both punctures and their depth",
    "the course of this patient's arteries on the screen, how far the microcatheter goes, and contrast volumes",
    "the amount of Onyx, given as a share of what the branch holds",
    "how the 270 mL is split between the punctures follows the report; the time between them is not kept",
    "the shape of the horseshoe cut, six burr holes and the course of the fracture between its recorded ends",
    "the dura cut into five leaves, its tense blue look before that, and bruises on the brain under the clot",
    "that the close angiogram shows no branch to the eye or the facial nerve",
    "that the dura is left open under the scalp: the report does not say how it was managed, nor whether a drain was left",
    "staples in the skin of the scalp, and that the bone flap is kept",
    "about 160 mL of blood lost at the craniotomy: not recorded",
  ],
});
void both; void grow; type _T = Theatre; const _t: _T | null = null; void _t;
