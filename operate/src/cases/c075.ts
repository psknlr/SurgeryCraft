/** 75 · A dumbbell tumour at the top of the left chest: the clavicle divided and the vessels slung from in front, then laminae, screws, cement and the tumour out whole from behind. */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTool } from "../core/tools.ts";
import { add, Curve, mad, norm, sub, type V3 } from "../core/vec.ts";
import { both, box, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
// the spine is loaded last: both have a tissue called cortex, and here it is bone
import { blend, drainOut, fbm3, frame, laid, land, lay, mop, noise3, oneLung, patches, pipe, twoLungs, wave } from "../fields/thorax.ts";
import { across, back, bony, cling, screen, theca, yellow } from "../fields/spine.ts";
import { gone, seen, thorax } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("thorax-shears", "bone-nibbler", "Rib shears", "肋骨剪", { r: 2.4, takes: ["bone", "tough", "soft"] });
addTool("thorax-cement", "inflator", "Cement injector", "骨水泥注射器");

/* ================= from in front: head up the picture, the patient's left at its right ================= */

const CLAV: V3[] = [[-58, -8, -20], [-36, -4, -18.6], [-12, 5, -17.6], [14, 14, -18.4], [42, 21, -20], [74, 22, -23]], clavS = rough(tube(CLAV, (u) => 6.2 + 1.9 * (1 - u) ** 3 + 0.9 * u * u), 0.35, 6, 3);
const MIDCLAV: V3 = new Curve(CLAV, 10).at(0.5), ALONG: V3 = norm(new Curve(CLAV, 10).tangent(0.5));
const ANGLE: V3[] = [[72, 20, 0], [46, 18, 0], [18, 11, 0], [-10, 1, 0], [-34, -8, 0], [-46, -15, 0], [-53, -27, 0], [-55, -40, 0], [-55, -56, 0], [-54, -74, 0]];
function front(): FieldSpec {
  const line = new Curve(CLAV.map((p): V3 => [p[0], p[1], 0]), 10), top = (x: number, y: number): number => { const { u, d } = line.nearest([x, y, 0]), up = y - line.at(u)[1]; return 4.6 * Math.exp(-((d / 10) ** 2)) - 5.5 * Math.exp(-(((up - 22) / 15) ** 2)) - 0.0011 * (x + 10) ** 2 - 0.0006 * y * y + 0.5 * Math.sin(x * 0.05) * Math.cos(y * 0.06); };
  const fat = 8, skin = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - fat - 2.6) * 0.9, 0.25, 9, 2), base = (x: number, y: number): number => top(x, y) - fat - 3 - 3.2 * Math.exp(-((line.nearest([x, y, 0]).d / 13) ** 2)) - 0.9 * fbm3(x / 12, y / 12, 2, 2);
  const flesh = cut(rough((x, y, z) => Math.max(z - base(x, y), -40 - z) * 0.88, 0.6, 7, 5), grow(clavS, 0.3)), cuff = cut(rough(both(grow(clavS, 3.3), (x, y, z) => Math.max(z - top(x, y) + fat + 2.9, -21 - z)), 0.7, 5, 6), grow(clavS, 0.15));
  const plateAt = add(MIDCLAV, [0, 0, 7.6]), hole = (k: number): V3 => { const p = mad(MIDCLAV, ALONG, k); return land(clavS, [p[0], p[1], 20], [0, 0, -1]); };
  const screw = (i: number, k: number): PropSpec => ({ id: `scr${i}`, name: n("a screw in the clavicle", "锁骨螺钉"), model: "screw", at: add(hole(k), [0, 0, 2.3]), dir: [0, 0, 1], size: 1.7, args: { length: 15 } });
  return {
    view: "open", size: 176, camera: { at: [0, -110, 480], target: [2, -14, -4], up: [0, 1, 0], fov: 20.5 }, down: [0, -0.1, -1], breathes: [0, 0, 0.6],
    volumes: [
      { id: "skin", name: n("the skin and fat over the clavicle", "锁骨区皮肤与皮下脂肪"), solid: skin, lo: [-108, -92, -48], hi: [112, 78, 8], h: 1.5, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia" }] },
      { id: "flesh", name: n("the muscles round the clavicle", "锁骨周围肌肉"), solid: flesh, lo: [-104, -90, -42], hi: [108, 74, -4], h: 1.75, moves: 0.5, still: true, fibre: [0.7, 0.45, 0], layers: [{ kind: "muscle" }] },
      { id: "cuff", name: n("the periosteum and muscle on the clavicle", "锁骨骨膜及附着肌肉"), solid: cuff, lo: [-68, -22, -30], hi: [86, 36, -4], h: 1.15, moves: 0.3, loose: true, fibre: [0.5, 0.8, 0], layers: [{ kind: "periosteum", in: (x, y, z) => clavS(x, y, z) - 1.4 }, { kind: "muscle" }] },
      { id: "clav", name: n("the left clavicle", "左锁骨"), solid: clavS, lo: [-70, -20, -34], hi: [88, 34, -6], h: 0.95, moves: 0, layers: [{ kind: "periosteum", in: patches(6, 0.24, 4), to: 0.7 }, { kind: "bone", to: 2 }, { kind: "cancellous" }] },
    ],
    slits: [{ id: "wound", name: n("the cut under the clavicle and down beside the breastbone, 18 cm", "锁骨下缘及胸骨旁切口（共约18 cm）"), path: ANGLE, out: [0, 0, 1], depth: fat + 3.4, max: 36, in: ["skin"], spring: 0.12, thread: "nylon" }],
    regions: { cuff: { in: "cuff", region: (x, y, z) => cuff(x, y, z) - 1, lo: [-52, -21, -29], hi: [68, 35, -5], name: n("the clavicle, under its periosteum", "锁骨（骨膜下）") } },
    margins: [{ id: "lateral", in: "clav", region: (x, y, z) => -((x - MIDCLAV[0]) * ALONG[0] + (y - MIDCLAV[1]) * ALONG[1] + (z - MIDCLAV[2]) * ALONG[2]), lo: add(MIDCLAV, [-10, -11, -11]), hi: add(MIDCLAV, [10, 11, 11]), width: 1.2, plane: { at: MIDCLAV, n: ALONG }, name: n("the outer half of the clavicle", "锁骨外侧半") }],
    props: [
      { id: "plate", name: n("the plate", "接骨板"), model: "plate", at: plateAt, dir: [0, 0, 1], up: ALONG, size: 9, args: { length: 74, holes: 6, screws: false } },
      ...[-30, -18, 18, 30].map((k, i) => screw(i, k)), ...[-30, -18, 18, 30].map((k, i): PropSpec => ({ ...screw(i, k), id: `seen${i}` })),
      drainOut([84, -34, top(84, -34)], 3.2, [0.8, -0.6, 0.1]),
    ],
    spots: { outer: mad(MIDCLAV, ALONG, 22), inner: mad(MIDCLAV, ALONG, -22), site: hole(0), bleed: hole(-10), ...Object.fromEntries([-30, -18, 18, 30].flatMap((k, i) => [[`in${i}`, add(hole(k), [0, 0, 1])], [`to${i}`, add(hole(k), [0, 0, -13])]])) },
    lo: [-104, -88, -40], hi: [108, 74, 10], drape: { shape: "slot", w: 186, h: 136, z: -6 },
  };
}
/* ---------------- behind the clavicle ---------------- */
const VEINP: V3[] = [[-62, -22, -46], [-44, -10, -44], [-22, 0, -41], [4, 4, -39], [32, -1, -39], [66, -12, -42]], ARTP: V3[] = [[-52, 0, -64], [-28, 17, -61], [0, 21, -57], [28, 14, -53], [66, 1, -49]];
const LIFTV: V3[] = [[-86, -14, -52], [-64, 3, -45], [-44, 17, -43], [-20, 26, -40], [6, 29, -38], [34, 24, -39], [68, 12, -42]], LIFTA: V3[] = [[-76, 2, -66], [-54, 12, -62], [-28, 32, -58], [0, 36, -54], [28, 31, -51], [68, 18, -49]];
const MASS: V3 = [4, -22, -84], tum: Sdf = rough(rough(ellipsoid(MASS, [30.5, 25.5, 23]), 2.2, 19, 4), 0.7, 6, 7);
const cord = (k: number, lift: number): V3[] => ([[-4, 58, -66], [12, 42, -62], [36, 27, -56], [70, 14, -51]] as V3[]).map((p) => add(p, [k * 0.6, k * 5.4 + lift * (p[0] > 20 ? 9 : 6), -Math.abs(k) * 0.9]));
const rim = frame({ w: 62, h: 47, size: 132, fat: 8, muscle: 6, soft: true });
/** The two cut halves of the clavicle, drawn aside over the edges of the wound. */
const halves: Sdf = rough(union(capsule([20, 41, -13], [92, 50, -17], 6.4, 7), capsule([-14, -42, -14], [-88, -52, -17], 6.4, 7.6)), 0.35, 6, 3);
/** The same body moved up the picture by `dy`. */
const shifted = (dy: number, v: VolSpec): VolSpec => (dy ? { ...v, solid: (x, y, z) => v.solid(x, y - dy, z), lo: add(v.lo, [0, dy, 0]), hi: add(v.hi, [0, dy, 0]), layers: v.layers.map((l) => { const f = l.in; return f ? { ...l, in: (x: number, y: number, z: number) => f(x, y - dy, z) } : l; }) } : v);
const halfVol = (dy = 0): VolSpec => shifted(dy, { id: "halves", name: n("the cut halves of the clavicle, held aside", "牵开的锁骨两断端"), solid: both(halves, (x) => Math.max(x > 3 ? 18.5 - x : x + 12.5, Math.abs(x) - 71)), lo: [-98, -62, -27], hi: [100, 60, -4], h: 1.25, moves: 0, still: true, layers: [{ kind: "cancellous", in: (x) => Math.min(Math.abs(x - 18.5), Math.abs(x + 12.5)) - 0.9 }, { kind: "bone" }] });
const seenAs = (size: number, at: V3, tilt = 0.72): Pick<FieldSpec, "view" | "size" | "camera" | "down" | "drape" | "breathes"> => ({ view: "open", size, camera: { at: [at[0], at[1] - size * tilt, at[2] + size * 2.72], target: at, up: [0, 1, 0], fov: 20.5 }, down: [0, -0.2, -1], drape: rim.drape, breathes: [0, 0, 0.7] });
const muscle = (id: string, name: [string, string], pts: V3[], r: number): TubeSpec => ({ id, name: n(...name), kind: "muscle", pts, r: (u) => r * (0.72 + 0.4 * Math.sin(Math.PI * u) ** 0.7), moves: 0.4 });
const sling = (id: string, name: [string, string], at: V3, along: V3, way: V3, size: number, mat: string): PropSpec => { const x = norm(along), z = norm(sub([0, 0, 1], [x[0] * x[2], x[1] * x[2], x[2] * x[2]])), y: V3 = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]]; return { id, name: n(...name), model: "thorax-sling", at, dir: z, up: y, size, args: { way, mat } }; };
const slings = (v: V3[], a: V3[], lift: number): PropSpec[] => { const V = new Curve(v, 8), A = new Curve(a, 8), P = new Curve(cord(0, lift), 8); return [sling("slingV", ["the loop round the vein", "静脉牵引带"], V.at(0.4), V.tangent(0.4), [-0.25, -0.75, 0.75], 6.6, "blue"), sling("slingA", ["the loop round the artery", "动脉牵引带"], A.at(0.66), A.tangent(0.66), [0.3, 0.75, 0.95], 5.6, "red"), sling("slingN", ["the loop round the plexus", "臂丛牵引带"], P.at(0.62), P.tangent(0.62), [0.55, 0.9, 0.95], 8.4, "yellow")]; };
function wallsBehind(): VolSpec[] {
  const deep = rough((x, y, z) => (z + 100 - 0.010 * x * x - 0.012 * (y + 6) ** 2) * 0.8, 2.2, 22, 4), lung = rough(ellipsoid([14, -74, -108], [66, 44, 34]), 2.6, 20, 3), arch = tube([[-70, -30, -112], [-56, -46, -100], [-40, -64, -96], [-20, -80, -110]], 15);
  return [
    { id: "deep", name: n("the back of the space", "术野深面"), solid: deep, lo: [-88, -82, -112], hi: [88, 82, -36], h: 2.4, moves: 0.2, still: true, fibre: [0.4, 1, 0], layers: [{ kind: "thorax-fat", in: patches(19, 0.05, 3) }, { kind: "thorax-between", in: (_x, y) => 10 - y }, { kind: "thorax-pleura" }] },
    { id: "lung", name: n("the apex of the left lung, let down", "萎陷的左肺尖"), solid: cut(lung, grow(tum, 0.6)), lo: [-54, -88, -128], hi: [82, -34, -66], h: 2.2, moves: 0.7, critical: true, still: true, layers: [{ kind: "thorax-lung" }] },
    { id: "arch", name: n("the aortic arch", "主动脉弓"), solid: arch, lo: [-88, -96, -124], hi: [-4, -14, -78], h: 2.3, moves: 0.2, beats: 0.5, critical: true, still: true, layers: [{ kind: "thorax-arteryveil" }] },
  ];
}
function deep(): FieldSpec {
  const cords = [-1, 0, 1].map((k) => cord(k, 0)), jug: V3[] = [[-42, 62, -50], [-42, 38, -47], [-43, 12, -45], [-44, -8, -45]], sca: V3[] = [[-16, 62, -54], [-12, 34, -51.5], [-7, 6, -49], [-3, -20, -50]], scm: V3[] = [[20, 62, -74], [22, 34, -70], [24, 8, -62], [22, -14, -58]], pec: V3[] = [[66, 22, -32], [56, 0, -31], [46, -22, -32], [40, -50, -36]];
  const keep = union(tube(VEINP, 7.4), tube(ARTP, 5.7), tube(jug, 6.6), ...cords.map((q) => tube(q, 3.1)), tube(sca, 6.8), tube(scm, 6), tube(pec, 6.4));
  const pad = cut(rough(both((x, y, z) => Math.max(z + 33.5 - 0.004 * x * x - 2.2 * noise3(x / 14, y / 14, 2), -60 - z), (x, y, z) => (Math.hypot(x / 68, (y - 2) / 50) - 1) * 46 + 1.1 * (z + 46)), 1.8, 8, 4), grow(keep, 0.2)), rib1 = tube([[40, 16, -70], [26, -8, -63], [4, -24, -55], [-26, -32, -50], [-52, -32, -48]], 6);
  const A = new Curve(ARTP, 10), f1: V3[] = [A.at(0.44), [-6, 10, -64], [-4, -2, -66], [-3, -10, -67]], f2: V3[] = [A.at(0.62), [18, 8, -62], [16, -4, -66], [14, -12, -67]];
  return {
    ...seenAs(136, [0, 2, -36]),
    volumes: [
      rim.rim, halfVol(), ...wallsBehind(),
      { id: "tumour", name: n("the tumour under the vessels", "血管深面的肿瘤"), solid: tum, lo: [-32, -52, -112], hi: [40, 8, -56], h: 1.8, moves: 0.3, critical: true, still: true, layers: [{ kind: "thorax-plum" }] },
      { id: "rib", name: n("the first rib", "第一肋"), solid: rough(rib1, 0.4, 6, 2), lo: [-62, -42, -78], hi: [48, 24, -40], h: 1.4, moves: 0, still: true, layers: [{ kind: "periosteum", to: 1 }, { kind: "bone" }] },
      { id: "pad", name: n("the fat over the vessels and the plexus", "血管及臂丛周围脂肪"), solid: pad, lo: [-70, -48, -62], hi: [70, 54, -26], h: 1.6, moves: 0.5, loose: true, layers: [{ kind: "thorax-film", in: patches(10, 0.18, 5) }, { kind: "thorax-fat" }] },
    ],
    tubes: [
      pipe("vein", ["the left subclavian vein", "左锁骨下静脉"], "thorax-vein", VEINP, 7, "vein", { critical: true }), pipe("jugular", ["the internal jugular vein", "颈内静脉"], "thorax-vein", jug, 6.2, "vein", { critical: true }), pipe("artery", ["the left subclavian artery", "左锁骨下动脉"], "thorax-artery", ARTP, 5.3, "artery", { critical: true }),
      ...cords.map((q, i) => pipe(`cord${i}`, ["the brachial plexus", "臂丛神经"], "thorax-brachial", q, 2.7, undefined, { critical: true })),
      muscle("anterior", ["the anterior scalene muscle", "前斜角肌"], sca, 6.4), muscle("middle", ["the middle scalene muscle", "中斜角肌"], scm, 5.6), muscle("minor", ["the tendon of pectoralis minor", "胸小肌止点"], pec, 6),
      pipe("feed1", ["the first feeding branch to the tumour", "第一支供瘤动脉"], "thorax-artery", wave(f1, 0.8, 3), 1.7, "artery"), pipe("feed2", ["the second feeding branch to the tumour", "第二支供瘤动脉"], "thorax-artery", wave(f2, 0.8, 5), 1.5, "artery"),
    ],
    regions: { pad: { in: "pad", region: (x, y, z) => pad(x, y, z) - 1, lo: [-58, -40, -60], hi: [58, 44, -27], name: n("the vein, the artery and the plexus", "锁骨下静脉、动脉及臂丛") } },
    props: slings(VEINP, ARTP, 0),
    spots: { vein: add(new Curve(VEINP, 8).at(0.4), [0, 0, 7]), artery: add(A.at(0.66), [0, 0, 5]), plexus: add(new Curve(cord(0, 0), 8).at(0.62), [0, 0, 3]), junction: add(jug[3], [0, 0, 6]), bleed: [6, -8, -56] },
    lo: [-84, -78, -104], hi: [84, 78, 6],
  };
}
/* ---------------- the first two ribs and the tumour ---------------- */
const low = frame({ w: 62, h: 55, size: 146, fat: 8, muscle: 6, soft: true }), DOWN = -14;
const RIB1: V3[] = [[52, 10, -72], [36, -6, -64], [12, -17, -55], [-16, -22, -48], [-44, -22, -44], [-70, -20, -42]], RIB2: V3[] = [[66, -18, -74], [46, -34, -64], [20, -44, -55], [-10, -48, -48], [-42, -47, -44], [-72, -44, -42]];
function chest(): FieldSpec {
  const r1 = tube(RIB1, 6.2), r2 = tube(RIB2, 6), bones = rough(union(r1, r2), 0.45, 6, 3), zs = (x: number, y: number): number => -52 - 0.0075 * Math.max(0, x + 10) ** 2 + 0.0016 * (y + 30) ** 2 * 0 - 0.6 * noise3(x / 9, y / 9, 1);
  const sheet = cut(rough((x, y, z) => Math.max(z - zs(x, y) - 1.8, zs(x, y) - z - 2.4, y - (RIB1[2][1] - 0.35 * Math.abs(x + 8) * (x > -8 ? -0.35 : 0)) - 2, -72 - y) * 0.8, 0.5, 6, 2), union(grow(bones, 0.2), grow(tum, 1)));
  const veil = cut(both(rough(grow(tum, 2.6), 0.7, 7, 5), (_x, _y, z) => MASS[2] - 4 - z), grow(tum, 0.2)), plane = cut(both(rough(grow(tum, 4.4), 1.6, 5, 8), (_x, _y, z) => z - MASS[2] - 7), union(grow(tum, 0.2), grow(veil, 0.3)));
  const end = (r: V3[], u: number): { at: V3; t: V3 } => { const c = new Curve(r, 10); return { at: c.at(u), t: norm(c.tangent(u)) }; }, stretch = (r: V3[], a: number, b: number): Sdf => { const p = end(r, a), q = end(r, b); return (x, y, z) => Math.max(-((x - p.at[0]) * p.t[0] + (y - p.at[1]) * p.t[1] + (z - p.at[2]) * p.t[2]), (x - q.at[0]) * q.t[0] + (y - q.at[1]) * q.t[1] + (z - q.at[2]) * q.t[2], tube(r, 9)(x, y, z)); };
  const under = (r: V3[], a: number, b: number): V3[] => Array.from({ length: 5 }, (_, i) => add(new Curve(r, 10).at(a + ((b - a) * i) / 4), [0, -7.4, -0.6]));
  const V = (id: string, r: V3[], a: number, b: number, en: string, zh: string): TubeSpec => pipe(id, [`the ${en} intercostal vessels`, `${zh}肋间血管`], "thorax-vein", under(r, a, b), 1.7, "artery", { moves: 0.2 });
  const gapEdge = Array.from({ length: 25 }, (_, i): V3 => { const a = (i / 24) * 2 * Math.PI; return [2 + 46 * Math.cos(a) * (1 - 0.08 * Math.sin(2 * a)), -32 + 23.5 * Math.sin(a), -40]; }), hem: Sdf = rough((x, y, z) => { const q = Math.hypot((x - 2) / 46, (y + 32) / 23.5), w = (q - 1) * 24; return Math.max(-w - 1.5, w - 13, Math.abs(z - zs(x, y) - 0.6) - 3.4) * 0.85; }, 0.7, 6, 3);
  const lig: V3[] = [[-46, -15, -38], [-52, -26, -30], [-58, -38, -22]];
  return {
    ...seenAs(150, [0, -14, -30], 0.3), drape: { ...low.drape!, w: 206, h: 176 },
    volumes: [
      shifted(DOWN, low.rim), halfVol(DOWN + 1), ...wallsBehind(),
      { id: "ribs", name: n("the left first and second ribs", "左侧第一、第二肋"), solid: bones, lo: [-82, -58, -84], hi: [76, 20, -34], h: 1.2, moves: 0, still: false, layers: [{ kind: "periosteum", in: patches(8, 0.05, 4), to: 0.9 }, { kind: "bone", to: 1.9 }, { kind: "cancellous" }] },
      { id: "sheet", name: n("the muscle between the ribs", "肋间肌"), solid: sheet, lo: [-74, -74, -84], hi: [72, 6, -44], h: 1.5, moves: 0.3, fibre: [0.8, 0.6, 0], layers: [{ kind: "muscle" }] },
      { id: "hem", name: n("the edge of the gap in the chest wall", "胸壁缺损边缘"), solid: hem, lo: [-60, -72, -84], hi: [66, 8, -40], h: 1.4, moves: 0.3, still: true, hidden: true, layers: [{ kind: "muscle", in: (x, y, z) => 5 * noise3(x / 7, y / 7, z / 7) + 1 }, { kind: "fascia" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: tum, lo: [-32, -52, -112], hi: [40, 8, -56], h: 1.45, moves: 0.35, critical: true, still: true, layers: [{ kind: "thorax-plum" }] },
      { id: "veil", name: n("the mediastinal pleura over the tumour", "肿瘤表面纵隔胸膜"), solid: veil, lo: [-36, -54, -90], hi: [44, 10, -54], h: 1.15, moves: 0.35, layers: [{ kind: "thorax-fat", in: patches(12, 0.27, 3) }, { kind: "thorax-film" }] },
      { id: "plane", name: n("the loose tissue round the tumour", "肿瘤周围疏松组织"), solid: plane, lo: [-38, -56, -112], hi: [46, 12, -70], h: 1.5, moves: 0.35, loose: true, layers: [{ kind: "thorax-fat", in: patches(8, 0.1, 6) }, { kind: "thorax-film" }] },
    ],
    tubes: [
      pipe("vein", ["the left subclavian vein, drawn up", "上牵的左锁骨下静脉"], "thorax-vein", LIFTV, 6.8, "vein", { critical: true }), pipe("artery", ["the left subclavian artery, drawn up", "上牵的左锁骨下动脉"], "thorax-artery", LIFTA, 5.2, "artery", { critical: true }), ...[-1, 0, 1].map((k, i) => pipe(`cord${i}`, ["the brachial plexus, drawn up", "上牵的臂丛神经"], "thorax-brachial", cord(k, 1.3), 2.7, undefined, { critical: true })),
      { id: "ligament", name: n("the costoclavicular ligament", "肋锁韧带"), kind: "tendon", pts: lig, r: (u) => 4.6 - 1.2 * Math.sin(Math.PI * u), moves: 0.1 },
      V("one-in", RIB1, 0.72, 0.9, "first", "第一"), V("one-out", RIB1, 0.12, 0.29, "first", "第一"), V("two-in", RIB2, 0.7, 0.88, "second", "第二"), V("two-out", RIB2, 0.14, 0.28, "second", "第二"),
    ],
    slits: [
      { id: "pleura", name: n("the mediastinal pleura over the tumour", "肿瘤表面纵隔胸膜"), path: [[-22, -26], [-10, -23], [4, -21], [18, -21], [30, -23]].map(([x, y]) => land(veil, [x, y, 0], [0, 0, -1])), out: [0, 0, 1], depth: 3.4, max: 40, in: ["veil"], spring: 0.2 },
      { id: "patchline", name: n("the patch, to the edge of the gap", "补片与缺损边缘"), path: gapEdge, out: [0, 0, 1], depth: 2, max: 1.2, in: ["hem"], thread: "prolene" },
    ],
    regions: {
      sheet: { in: "sheet", region: (x, y, z) => Math.max(sheet(x, y, z) - 1, Math.abs(x - 3) - 45), lo: [-42, -70, -83], hi: [48, 5, -45], name: n("the first and second spaces", "第一、第二肋间") },
      plane: { in: "plane", region: (x, y, z) => Math.max(plane(x, y, z) - 1, -96 - z), lo: [-37, -55, -96], hi: [45, 11, -71], name: n("the plane round the tumour", "肿瘤周围间隙") },
      veil: { in: "veil", region: (x, y, z) => veil(x, y, z) - 1, lo: [-35, -53, -89], hi: [43, 9, -55] },
    },
    margins: ([["rib1", RIB1, 0.26, 0.76, "first", "第一"], ["rib2", RIB2, 0.24, 0.74, "second", "第二"]] as [string, V3[], number, number, string, string][]).map(([id, r, a, b, en, zh]) => { const p = end(r, a).at, q = end(r, b).at; return { id, in: "ribs", region: stretch(r, a, b), lo: [Math.min(p[0], q[0]) - 9, Math.min(p[1], q[1], r[3][1]) - 9, Math.min(p[2], q[2]) - 9] as V3, hi: [Math.max(p[0], q[0]) + 9, Math.max(p[1], q[1]) + 9, Math.max(p[2], q[2]) + 9] as V3, width: 2, along: [p, q].flatMap((c, i) => Array.from({ length: 26 }, (_, k): V3 => { const t = i ? end(r, b).t : end(r, a).t, u = norm([-t[1], t[0], 0] as V3), w: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]], an = k * 2.4, rad = 5.8 * Math.sqrt((k + 0.5) / 26); return add(c, [u[0] * Math.cos(an) * rad + w[0] * Math.sin(an) * rad, u[1] * Math.cos(an) * rad + w[1] * Math.sin(an) * rad, u[2] * Math.cos(an) * rad + w[2] * Math.sin(an) * rad]); })), name: n(`the front part of the left ${en} rib`, `左侧${zh}肋前段`) }; }),
    props: [
      ...slings(LIFTV, LIFTA, 1.3).map((p) => ({ ...p, shown: true })),
      { id: "rule", name: n("the rule", "标尺"), model: "thorax-rule", at: [-46, -34, -36], dir: [0, 0.1, 1], up: [0, 1, 0], size: 96 },
      { id: "patch", name: n("the patch, trimmed to the gap", "裁剪后的补片"), model: "thorax-cover", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.9, args: { mat: "white", weave: true, cols: 17, along: Array.from({ length: 17 * 13 }, (_, i): V3 => { const u = (i % 17) / 8 - 1, v = Math.floor(i / 17) / 6 - 1, x = 2 + 49 * u * Math.sqrt(1 - (v * v) / 2), y = -32 + 26.5 * v * Math.sqrt(1 - (u * u) / 2); return [x, y, zs(x, y) + 5.2 + 2.4 * (1 - u * u) * (1 - v * v)]; }) } },
    ],
    spots: { tumour: land(tum, [2, -24, 0], [0, 0, -1]), gap: [2, -32, -46], arch: [-48, -48, -84], lung: [30, -62, -78], bleed: [16, -30, -58] },
    lo: [-84, -78, -108], hi: [84, 78, 6],
  };
}
/* ================= from behind: head to the left of the picture, the patient's left side below ================= */

const C = thorax(["C7", "T1", "T2", "T3", "T4", "T5"], "T2", { bend: 5 }), V2 = C.v.T2, TOP = 44, MIDY = -11, SCREWS = ["T1", "T4"], LEN: Record<string, number> = { T1: 30, T4: 34 };
const bow = (y: number): number => -5 * (y / 62) ** 2;
const all: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y + 6) < 46) d = Math.min(d, C.bones[id](x, y, z)); return d; }, allRibs: Sdf = (x, y, z) => { let d = all(x, y, z); for (const id of C.ids) if (C.ribs[id] && Math.abs(C.at[id][1] - y) < 42) d = Math.min(d, C.ribs[id](x, y, z)); return d; };
const lid: Sdf = (x, y, z) => Math.max(Math.abs(x) - 9 - 0.7 * Math.sin((y - 4) * 0.27) - 0.5 * fbm3(x > 0 ? 1 : 5, y / 4, z / 9, 2), y - C.at.T1[1] - 9, C.at.T3[1] - 26 - y, 0.6 - z);
/** What stays in the canal on the left of the sac, the waist in the foramina, and the lump beside the bodies. */
const LUMP: V3 = [-29, -29, -15], dumb: Sdf = rough(blend(5, ellipsoid([-3.4, -10, 5.4], [6.2, 17, 3.9]), capsule([-7, -9, 2.6], [-20, -13, -5], 4.4, 7.5), capsule([-7, -26, 1], [-19, -30, -6], 3.2, 6.5), ellipsoid(LUMP, [17.5, 28, 18.5])), 1.1, 7, 5);
const sac = theca(C, { rx: 6.8, rz: 5.7, z: -0.6, root: 1.9 });
const screwAt = (id: string, k: -1 | 1) => C.screw(id, k, LEN[id]), name4 = (id: string, k: -1 | 1): [string, string] => [`the ${k < 0 ? "left" : "right"} ${id} screw`, `${id}${k < 0 ? "左" : "右"}侧椎弓根螺钉`];
const screws: PropSpec[] = SCREWS.flatMap((id) => ([-1, 1] as const).map((k): PropSpec => ({ id: `${id}${k < 0 ? "L" : "R"}`, name: n(...name4(id, k)), model: "poly-screw", at: screwAt(id, k).at, dir: screwAt(id, k).dir, up: [0, 1, 0], size: 2.5, args: { length: LEN[id] } })));
const seat = (id: string, k: -1 | 1): V3 => mad(screwAt(id, k).at, screwAt(id, k).dir, 5.2);
const rodOf = (k: -1 | 1): PropSpec => { const a = seat("T1", k), b = seat("T4", k), c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + 1], pts = [add(a, [0, 7, -0.8]), a, add(c, [0, 0, 0.6]), b, add(b, [0, -7, -0.8])]; return { id: k < 0 ? "rodL" : "rodR", name: k < 0 ? n("the left rod", "左侧连接棒") : n("the first rod", "第一根连接棒"), model: "spine-rod", at: c, up: [0, 1, 0], size: 2.6, args: { along: pts.map((p) => sub(p, c)) } }; };
const track = (k: -1 | 1): { dir: V3; entry: V3; mid: V3; tip: V3 } => { const lean = 0.2, drop = 0.15, l = Math.hypot(lean, drop, 1), px = V2.cw / 2 + V2.pw / 2, at = (z: number): V3 => [k * (px + lean * (z + 2)), 0.6 + drop * (z + 2), z]; return { dir: [(k * lean) / l, drop / l, 1 / l], entry: at(12), mid: at(-3), tip: at(-V2.cd / 2 - V2.d * 0.66) }; };
const TR = track(1), TL = track(-1), far = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), bz = -V2.cd / 2 - V2.d / 2 + 1;
function prone(): FieldSpec {
  const w = back({ top: TOP, fat: 7, len: 138, at: [0, MIDY], w: 158, h: 190, floor: -3, slot: 4, max: 66, h0: 1.95, dome: 5 }), ends = union(C.bones.C7, C.bones.T4, C.bones.T5, C.ribs.T4, C.ribs.T5), up = union(C.bones.T1, C.bones.T2, C.bones.T3, C.ribs.T1, C.ribs.T2, C.ribs.T3), inTum = grow(dumb, 0.5);
  const strip = cling(all, { by: 3.4, wide: 42, bed: (x, y) => bow(y) + 14 - 0.004 * x * x, floor: (x, y) => bow(y) + (Math.abs(x) > 13 ? 2 - (Math.abs(x) - 13) * 0.12 : 7) });
  const zp = (x: number, y: number): number => bow(y) - 11 - 0.010 * Math.max(0, Math.abs(x) - 26) ** 2 + 1.2 * fbm3(x / 7, y / 9, 3, 2), flank = cut((x, y, z) => Math.max(z - zp(x, y) - 10 + 0.012 * Math.max(0, Math.abs(x) - 26) ** 2, zp(x, y) + 3 - z, 12 - Math.abs(x)) * 0.8, union(grow(allRibs, 0.2), grow(dumb, 1.2)));
  const fat = cut(cut((x, y, z) => Math.max((Math.hypot(x / 8.4, (z - bow(y) + 0.4) / 7.4) - 1) * 7.4 + 1.5 * fbm3(x / 3.4, y / 4, z / 3.4, 2) + 0.4, Math.abs(y - MIDY) - 58), grow(union(sac, dumb), 0.25)), grow(allRibs, 0.2));
  const bond = cut(both(rough(grow(dumb, 2), 0.9, 3, 4), (x, y, z) => Math.max(z - 7.8 + 0.09 * Math.abs(x), -26 - z, Math.abs(x + 20) - 32)), union(inTum, grow(sac, 0.15), grow(all, 0.4))), bed = rough((x, y, z) => (z + 40 - 0.012 * (x + 30) ** 2 + 0.004 * (y + 28) ** 2 * 0) * 0.8, 1.6, 12, 5);
  const upper = cut(up, inTum), l3 = C.at.T3[1];
  const needle = (k: "R" | "L", t: typeof TR): PropSpec => ({ id: `needle${k}`, name: n(`the ${k === "R" ? "right" : "left"} T2 needle`, `T2${k === "R" ? "右" : "左"}侧穿刺针`), model: "bone-needle", at: t.tip, dir: t.dir, up: [0, 1, 0], size: 1.5, args: { sink: far(t.entry, t.tip), length: 96 } });
  return {
    ...across(170, 12, 0.12, MIDY), down: [0, 0, -1],
    volumes: [
      { ...w.volume, moves: 0.5 },
      { id: "ends", name: n("C7, T4 and T5", "C7、T4、T5"), solid: cut(ends, inTum), lo: [-50, C.at.T5[1] - 32, -34], hi: [50, C.at.C7[1] + 14, 40], h: 1.22, moves: 0, layers: bony([], 1.8) },
      { id: "upper", name: n("T1 to T3", "T1～T3"), solid: upper, lo: [-52, l3 - 30, -18], hi: [52, C.at.T1[1] + 13, 40], h: 1.0, moves: 0, layers: bony([{ kind: "angioma", in: both(grow(C.bones.T2, -1.5), (_x, y) => Math.abs(y + 3) - 12) }], 1.7) },
      { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: strip, lo: [-42, C.at.T5[1] - 12, 0], hi: [42, C.at.C7[1] + 8, 40], h: 1.28, moves: 0.12, loose: true, fibre: [0.35, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.5, 13 - z) }, { kind: "stripped" }] },
      { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: cut(yellow(C), inTum), lo: [-13, C.at.T5[1], -4], hi: [13, C.at.C7[1], 17], h: 0.8, moves: 0.1, layers: [{ kind: "yellow" }] },
      { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: cut(sac, inTum), lo: [-20, C.at.T5[1] - 4, -12], hi: [20, C.at.C7[1] + 4, 7], h: 0.78, moves: 0.12, beats: 0.1, critical: true, still: true, layers: [{ kind: "theca" }] },
      { id: "fat", solid: fat, lo: [-10, C.at.T5[1] - 2, -10], hi: [10, C.at.C7[1] + 4, 9], h: 1, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
      { id: "flank", name: n("the muscle beside the spine", "椎旁肌深层"), solid: flank, lo: [-66, -84, -30], hi: [66, 74, 4], h: 1.8, moves: 0.3, still: true, fibre: [0.6, 1, 0], layers: [{ kind: "stripped" }] },
      { id: "pleura", name: n("the pleura beside the bodies", "椎体旁胸膜"), solid: both(bed, (x) => x + 13), lo: [-62, -72, -52], hi: [-12, 18, -20], h: 1.8, moves: 0.4, critical: true, still: true, layers: [{ kind: "thorax-pleura" }] },
      { id: "tumour", name: n("the tumour in the canal, the foramina and beside the bodies", "椎管内、椎间孔及椎体旁肿瘤"), solid: dumb, lo: [-50, -60, -37], hi: [6, 10, 11], h: 0.95, moves: 0.15, still: true, layers: [{ kind: "thorax-plum" }] },
      { id: "bond", name: n("what ties the tumour to dura, bone and pleura", "肿瘤与硬膜、椎体及胸膜间的粘连"), solid: bond, lo: [-52, -62, -28], hi: [8, 12, 8], h: 1.0, moves: 0.15, loose: true, layers: [{ kind: "film" }] },
    ],
    slits: [w.slit],
    regions: {
      left: { in: "strip", region: (x) => x + 2.8, lo: [-39, C.at.T4[1] - 20, 2], hi: [-2.8, C.at.T1[1] + 9, 36], name: n("the left laminae and joints, T1 to T4", "左侧T1～T4椎板与关节突") }, right: { in: "strip", region: (x) => 2.8 - x, lo: [2.8, C.at.T4[1] - 20, 2], hi: [39, C.at.T1[1] + 9, 36], name: n("the right laminae and joints, T1 to T4", "右侧T1～T4椎板与关节突") },
      roof: { in: "flavum", region: (x) => Math.abs(x) - 11, lo: [-11, l3 - 24, -2], hi: [11, C.at.T1[1] + 8, 17] }, rest: { in: "strip", region: (x) => Math.abs(x) - 10, lo: [-10, l3 - 30, 2], hi: [10, C.at.T1[1] + 9, 40] }, restL: { in: "strip", region: (x) => x + 8, lo: [-42, l3 - 22, -1], hi: [-8, 12, 36] },
      side: { in: "upper", region: rough((x, y, z) => Math.max(x + 9.4, -37 - x, y - 9 - 0.1 * x, l3 - 22 - y, -10 - z) * 0.95, 0.9, 6, 3), lo: [-37, l3 - 21, -9], hi: [-9.6, 11, 28], name: n("the left T2 joints, part of its pedicle, and the ribs over the tumour", "左侧T2关节突、部分椎弓根及肿瘤表面肋骨") },
      bondIn: { in: "bond", region: (x) => -14 - x, lo: [-14, -40, -8], hi: [7, 11, 7], name: n("the plane between the tumour and the dura", "肿瘤与硬膜间隙") }, bondOut: { in: "bond", region: (x) => x + 14, lo: [-51, -61, -27], hi: [-14, 6, 6], name: n("the plane along the bodies and the pleura", "肿瘤与椎体、胸膜间隙") },
    },
    margins: [{ id: "arch", in: "upper", region: lid, lo: [-12, l3 - 30, 3], hi: [12, C.at.T1[1] + 12, 40], width: 1.8, name: n("the T1 to T3 spinous processes and laminae", "T1～T3棘突及双侧椎板") }, { id: "whole", in: "tumour", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-20, -22, -2]], name: n("the whole tumour, 62 × 56 × 42 mm", "完整肿瘤（约62 × 56 × 42 mm）") }],
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, MIDY, TOP - 1], up: [0, 1, 0], size: 142, args: { gap: 67, blade: 42, deep: 28, end: 82 } },
      ...screws, needle("R", TR), needle("L", TL), rodOf(1), rodOf(-1),
      { id: "link", name: n("the cross-link", "横连接杆"), model: "thorax-crosslink", at: [0, (seat("T1", 1)[1] + seat("T4", 1)[1]) / 2, seat("T1", 1)[2] + 3.4], dir: [0, 0, 1], up: [0, 1, 0], size: 2 * seat("T1", 1)[0] },
      laid("drain", ["the wound drain", "切口引流管"], "thorax-drain", 2, [[-20, 24, 7], [-19, 0, 6], [-19, -30, 5], [-22, -60, 12], [-30, -84, 38], [-40, -104, 52]]),
    ],
    spots: { gripR: mad(TR.tip, TR.dir, 78), gripL: mad(TL.tip, TL.dir, 78), canal: [-3, -10, 9], lump: [-27, -28, 4], raw: [-26, -28, -26], lockR1: seat("T1", 1), lockR4: seat("T4", 1), lockL1: seat("T1", -1), lockL4: seat("T4", -1), bleed: [-14, -20, 2], bed: [0, -12, 6] },
    lo: [-74, -92, -44], hi: [74, 82, 50], drape: { shape: "slot", w: 152, h: 184, z: TOP - 5 }, breathes: [0, 0, 0.5],
  };
}
function arm(view: "ap" | "lat"): FieldSpec {
  const s = screen(C, view, { size: 136, at: view === "ap" ? [0, MIDY, 0] : [0, MIDY, -8], h: 1.45 }), cloud = (id: string, t: typeof TR, seed: number): PropSpec => ({ id, name: n("the cement in T2", "T2椎体内骨水泥"), model: "cement-cloud", at: mad(t.tip, t.dir, 1), up: [0, 1, 0], size: 7, args: { seed, shape: [0.95, 0.85, 1.1] as V3 } });
  const pin = (id: string, t: typeof TR): PropSpec => ({ id, name: n("a needle in T2", "T2穿刺针"), model: "bone-needle", at: t.tip, dir: t.dir, up: [0, 1, 0], size: 1.5, args: { length: 90, sink: 1 } });
  return { ...s, props: [...screws, cloud("cemR", TR, 2), cloud("cemL", TL, 7), pin("pinR", TR), pin("pinL", TL)], spots: { a: C.screw("T1", -1, 12).to, b: C.screw("T1", 1, 12).to, c: C.screw("T4", -1, 12).to, d: C.screw("T4", 1, 12).to, canal: [0, -3, -1], front: [0, -3, bz - V2.d / 2 - 2], body: [0, -3, bz] } };
}
const drillScrew = (id: string, k: -1 | 1): Goal => ({ do: "drill", at: screwAt(id, k).at, to: screwAt(id, k).to, r: 2.3, vol: id === "T4" ? "ends" : "upper", prop: `${id}${k < 0 ? "L" : "R"}`, tool: "driver", beyond: "dura", of: n(...name4(id, k)) });
const SEEN = ["T1L", "T1R", "T4L", "T4R"];
const tieOff = (id: string): Goal[] => [{ do: "clip", tube: id, at: [0.3, 0.7], kind: "tie", tool: "tie" }, { do: "divide", tube: id, at: 0.5, then: (t) => { if (/feed/.test(id)) return; } }];
const cutMuscle = (id: string, at: number, en: string, zh: string): Goal => ({ do: "divide", tube: id, at, tool: "bovie", say: n(en, zh) });

op({
  num: 75, field: front, also: { deep, chest, prone, ap: () => arm("ap"), lat: () => arm("lat") },
  steps: {
    incision: [
      { do: "cut", slit: "wound", say: n("Cut 12 cm along the lower border of the clavicle, then turn down 6 cm beside the breastbone", "沿锁骨下缘自外向内切开约12 cm，再于胸骨旁向下转约6 cm"), then: (t) => t.body.lose(25) },
      { do: "open", slit: "wound", share: 0.95 },
      { do: "clear", region: "cuff", tool: "elevator", share: 0.6, say: n("Strip the clavicle under its periosteum. The subclavian vessels lie just beneath", "骨膜下剥离锁骨全长，注意保护其下方锁骨下血管及臂丛") },
    ],
    "clavicle-division": [
      { do: "saw", margin: "lateral", tool: "saw", share: 0.88, say: n("Saw the clavicle across its middle", "于锁骨中点横行截断") },
      { do: "hold", at: "outer", tool: "clamp-forceps", s: 1.6, of: n("the outer end: draw it upwards", "外侧断端：向上牵开"), then: (t) => { t.pieceOf("lateral").goal = [3, 11, -2]; } },
      { do: "hold", at: "inner", tool: "clamp-forceps", s: 1.6, of: n("the inner end: draw it downwards", "内侧断端：向下牵开"), then: (t) => { t.field.vols.get("clav")!.poseGoal = [-3, -13, 4]; } },
    ],
    "vessel-control": [
      { do: "clear", in: "deep", region: "pad", tool: "dissector", share: 0.6, say: n("Open the fat behind the clavicle until vein, artery and plexus show", "分离锁骨后方脂肪，显露锁骨下静脉、动脉及臂丛"), then: (t) => t.body.lose(35) },
      { do: "look", spots: ["junction", "vein"], s: 0.8, say: n("Follow the vein in to the internal jugular and out to the axilla", "向内追踪锁骨下静脉至颈内静脉汇合处，向外至腋静脉") },
      cutMuscle("minor", 0.3, "Divide the fascia below the clavicle and the insertion of pectoralis minor on the coracoid", "切断喙锁筋膜及胸小肌喙突止点"),
      { do: "place", prop: "slingV", tool: "clamp-forceps", tol: 5, say: n("Pass a loop round the vein", "静脉套弹力带") },
      cutMuscle("anterior", 0.76, "Keep the phrenic nerve on its surface safe, then divide the anterior scalene at the first rib, in front of the artery", "先保护前斜角肌表面的膈神经，再于第一肋附着处切断前斜角肌"),
      { do: "place", prop: "slingA", tool: "clamp-forceps", tol: 5, say: n("Free the artery and pass a loop round it", "游离锁骨下动脉并套弹力带") },
      { do: "place", prop: "slingN", tool: "clamp-forceps", tol: 5, say: n("Pass a loop round the plexus", "臂丛套弹力带") },
    ],
    "feeder-ligation": [
      ...tieOff("feed1"), ...tieOff("feed2"),
      cutMuscle("middle", 0.72, "Lift the plexus and divide the middle scalene at the first rib", "提起臂丛，于第一肋处切断中斜角肌"),
      { do: "hold", at: "plexus", tool: "dissector", s: 1.8, of: n("the plexus: free it in to the spine and out to the axilla", "臂丛：向内游离至颈椎旁，向外至腋血管") },
    ],
    "rib-resection": [
      { do: "divide", in: "chest", tube: "ligament", at: 0.5, tool: "bovie", first: (t) => oneLung(t, 4), say: n("Left lung down. Divide the ligament between first rib and clavicle", "左肺萎陷。切断肋锁韧带") },
      ...["one-in", "one-out", "two-in", "two-out"].flatMap(tieOff),
      { do: "eat", region: "sheet", tool: "bovie", share: 0.6, say: n("Free the first and second spaces along the ribs", "沿肋骨游离第一、第二肋间") },
      { do: "sep", margin: "rib1", tool: "thorax-shears", share: 0.6, say: n("Cut the first rib at both ends", "于两端剪断第一肋") }, { do: "take", margin: "rib1", tool: "clamp-forceps" },
      { do: "sep", margin: "rib2", tool: "thorax-shears", share: 0.6, say: n("Cut the second rib at both ends", "于两端剪断第二肋") }, { do: "take", margin: "rib2", tool: "clamp-forceps", then: (t) => { t.clear("sheet"); t.body.lose(70); } },
      { do: "look", spots: ["tumour", "arch", "lung"], s: 0.9, say: n("The tumour: 6 × 5 cm, purple red, a whole capsule. Free of the arch and the lung", "肿瘤约6 × 5 cm，紫红色，包膜完整，与主动脉弓、肺无粘连") },
    ],
    "intrathoracic-mobilisation": [
      { do: "cut", slit: "pleura", tool: "bovie", say: n("Open the mediastinal pleura widely over the tumour", "广泛切开肿瘤表面纵隔胸膜") },
      { do: "open", slit: "pleura", then: (t) => { t.clear("veil"); mop(t); }, say: n("Draw the pleura off the capsule", "将胸膜自包膜表面翻开") },
      { do: "clear", region: "plane", tool: "peanut", share: 0.5, say: n("Free the chest part of the tumour all round. Do not pull on it: its other end lies beside the cord", "环绕游离胸内部分肿瘤，勿牵拉：另一端位于脊髓旁"), then: (t) => t.body.lose(60) },
    ],
    "anterior-closure": [
      { do: "place", prop: "rule", tool: "hand", tol: 6, first: (t) => t.field.show("hem"), say: n("Measure the gap in the chest wall", "测量胸壁缺损大小"), then: (t) => t.field.show("rule", false) },
      { do: "place", prop: "patch", tool: "hand", tol: 6, say: n("Lay the patch, trimmed to the gap", "将裁剪后的补片覆盖缺损") },
      { do: "stitch", slit: "patchline", n: 9, say: n("Sew the patch to the edge all round", "沿缺损边缘环形缝合固定补片") },
      { do: "reduce", in: "main", piece: "lateral", tool: "clamp-forceps", first: (t) => { twoLungs(t); t.field.vols.get("clav")!.poseGoal = [0, 0, 0]; }, say: n("Bring the outer half of the clavicle back on to the inner half", "将锁骨外侧半复位，与内侧半对合") },
      { do: "place", prop: "plate", tool: "holder", tol: 4, say: n("Lay the plate over the join", "接骨板跨骨折线放置") },
      ...[0, 1, 2, 3].map((i): Goal => ({ do: "drill", at: `in${i}`, to: `to${i}`, r: 1.3, prop: `scr${i}`, tool: "driver", of: n(`screw ${i + 1} of the plate`, `接骨板第${i + 1}枚螺钉`) })),
      { do: "stitch", slit: "wound", n: 9, first: (t) => lay(t, "drain-out"), say: n("Close muscle, fat and skin over a drain", "放置引流后逐层缝合肌层、皮下和皮肤") },
    ],
    "posterior-screws": [
      { do: "press", in: "prone", label: n("On the C-arm, count the levels and mark T1 to T4", "C臂透视计数，标记T1～T4节段") },
      { do: "cut", slit: "wound", to: 8, say: n("Now prone. Cut skin and fat in the midline from C7 to T5", "改俯卧位。C7～T5后正中切开皮肤和皮下脂肪") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go on through the fascia to the tips of the spinous processes", "切开深筋膜至棘突尖"), then: (t) => t.body.lose(40) },
      { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.66, say: n("Strip the left side close to the bone", "紧贴骨面剥离左侧") }, { do: "clear", region: "right", tool: "elevator", share: 0.66, say: n("Strip the right side in the same way", "同法剥离右侧"), then: (t) => t.body.lose(70) },
      drillScrew("T1", 1), drillScrew("T1", -1), drillScrew("T4", 1), drillScrew("T4", -1),
      { do: "look", in: "ap", spots: ["a", "b", "c", "d"], first: (t) => seen(t, SEEN), s: 0.6, say: n("On the C-arm: all four screws lie within their pedicles", "C臂透视：4枚螺钉均位于椎弓根内，深度良好") },
    ],
    vertebroplasty: [
      { do: "drill", in: "prone", at: TR.entry, to: TR.tip, r: 1.6, vol: "upper", prop: "needleR", tool: "cannula", say: n("Right T2 pedicle: line up the dot and stop in the front part of the body", "右侧T2椎弓根：圆点居中，进针至椎体前部停止") },
      { do: "drill", at: TL.entry, to: TL.tip, r: 1.6, vol: "upper", prop: "needleL", tool: "cannula", say: n("The same on the left", "左侧同法") },
      { do: "inflate", in: "lat", prop: "cemR", tool: "thorax-cement", label: n("Cement, right side", "右侧骨水泥"), unit: "mL", ok: [1.1, 1.3], max: 3, s: 5, first: (t) => { seen(t, [...SEEN, "pinR", "pinL"]); t.field.show("cemR"); t.body.cement(); }, say: n("Push slowly and watch it spread. Stop in the green", "缓慢推注，观察弥散，到绿色区停手") },
      { do: "look", spots: ["canal", "front"], s: 0.7, say: n("Nothing behind the back wall, nothing in front", "椎体后缘及前方均无渗漏") },
      { do: "inflate", prop: "cemL", tool: "thorax-cement", label: n("Cement, left side", "左侧骨水泥"), unit: "mL", ok: [1.1, 1.3], max: 3, s: 5, first: (t) => t.field.show("cemL"), say: n("The rest from the left: 2.5 mL in all", "左侧注入其余部分：共2.5 mL") },
      { do: "hold", in: "prone", at: "gripR", tool: "grasper", s: 1.3, of: n("the right needle: turn it and draw it out", "右侧穿刺针：旋转退出"), then: (t) => gone(t, "needleR") }, { do: "hold", at: "gripL", tool: "grasper", s: 1.3, of: n("the left needle: turn it and draw it out", "左侧穿刺针：旋转退出"), then: (t) => gone(t, "needleL") },
    ],
    laminectomy: [
      { do: "sep", margin: "arch", tool: "thinning-burr", share: 0.82, say: n("Burr a groove down each side of the T1 to T3 laminae. Put nothing under the bone", "沿T1～T3双侧椎板磨槽，勿将器械伸入椎板下方") },
      { do: "take", margin: "arch", tool: "clamp-forceps", say: n("Lift the three arches off, straight up", "垂直向上提起T1～T3棘突与椎板"), then: (t) => { t.clear("roof"); t.clear("rest"); t.body.lose(110); } },
      { do: "eat", region: "side", tool: "bone-nibbler", share: 0.55, first: (t) => { t.clear("restL"); }, say: n("Nibble away the left T2 joints, part of its pedicle, and the ribs over the tumour", "咬除左侧T2上下关节突、部分椎弓根及第2、3肋部分肋骨"), then: (t) => { t.field.show("flank", false); t.body.lose(120); t.body.give(500); } },
      { do: "look", spots: ["canal", "lump"], s: 1, say: n("Dark purple tumour lies on the left of the sac at T2 to T3 and runs out through the foramina", "T2～T3硬膜左背侧见暗紫色肿瘤，经椎间孔向外延伸") },
      { do: "place", prop: "rodR", tool: "holder", tol: 4, say: n("Fit a rod, so that the spine is held while the tumour comes out", "安装一根连接棒，切除肿瘤期间维持脊柱稳定") },
      { do: "hold", at: "lockR1", tool: "torque", s: 1.2, of: n("the T1 screw head: lock the rod", "T1钉尾：锁紧连接棒") }, { do: "hold", at: "lockR4", tool: "torque", s: 1.2, of: n("the T4 screw head: lock the rod", "T4钉尾：锁紧连接棒") },
    ],
    "en-bloc-resection": [
      { do: "clear", region: "bondIn", tool: "micro-dissector", share: 0.26, say: n("Part the tumour from the dura first, working away from the cord", "先分离肿瘤与硬膜，方向背离脊髓"), then: (t) => t.body.lose(60) },
      { do: "seal", tool: "bipolar", say: n("It bleeds freely: seal each point", "血供丰富，逐点止血") },
      { do: "clear", region: "bondOut", tool: "dissector", share: 0.5, say: n("Follow it out through the foramina and along the bodies and the pleura", "沿椎间孔向外，自椎体侧面及纵隔胸膜分离肿瘤"), then: (t) => { t.body.lose(130); t.body.give(500); } },
      { do: "take", margin: "whole", tool: "forceps", say: n("Lift the tumour out whole", "完整取出肿瘤"), then: (t) => { t.field.show("bond", false); mop(t); t.body.lose(90); } },
    ],
    closure: [
      { do: "seal", tool: "bipolar" },
      { do: "place", prop: "rodL", tool: "holder", tol: 4 },
      { do: "hold", at: "lockL1", tool: "torque", s: 1.2, of: n("the left T1 screw head: lock the rod", "左侧T1钉尾：锁紧连接棒") }, { do: "hold", at: "lockL4", tool: "torque", s: 1.2, of: n("the left T4 screw head: lock the rod", "左侧T4钉尾：锁紧连接棒") },
      { do: "place", prop: "link", tool: "holder", tol: 4 },
      { do: "wash", at: "bed", ml: 1000 }, { do: "place", prop: "drain", tool: "hand", tol: 6 },
      { do: "stitch", slit: "wound", n: 11, first: (t) => t.field.show("spread", false), say: n("Close muscle, fascia, fat and skin in layers", "逐层缝合肌肉、筋膜、皮下和皮肤") },
    ],
  },
  hazards: { "tumour-before-vessels": { hurts: ["artery", "vein", "cord0", "cord1", "cord2"] }, "pull-through-foramen": { hurts: ["dura"] } },
  synthetic: [
    "a fall of 4 points of saturation on one lung", "care of the phrenic nerve, and counting the levels on the C-arm before the cut (the record mentions neither)", "where along each vessel and muscle the ties and cuts are set", "a plate with four screws for the clavicle (the record does not name the device)",
    "nine stitches for the patch, and drains in both wounds", "length and lean of the pedicle screws (30 mm at T1, 34 mm at T4) and of the T2 needles", "half of the 2.5 mL of cement through each side",
    "that the three laminae come off in one piece after burred grooves", "that the first rod goes on the right so that the tumour can be reached (the report calls it the left rod both times)",
    "how the blood loss of about 900 mL is shared over the steps, and 1 L of fluid given", "shape and size of all structures, and that the front and back parts of the tumour are drawn as one piece only from behind",
  ],
});
