/** 118 · Several haemangiomas of the liver: the left lateral section cut off with its tumour, the one in the caudate lobe cut out behind the lifted pedicle, and two on the right shelled out along their capsules. */
import type { FieldSpec, MarginSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, dot, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { apron, bagOut, closeUp, dome, falciform, fan, front, gallbladder, laid, land, liver, morePorts, openEntry, patches, porta, scope, slope, veiled, wave, type PortAt } from "../fields/lap.ts";
import { lay } from "../fields/lap2.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [58, 48], mm: 12, name: ["left upper", "左上腹主操作孔"] },
  { at: [-62, 34], mm: 5, name: ["right flank", "右侧腹操作孔"] },
  { at: [-36, 78], mm: 5, name: ["right subcostal", "右肋缘下操作孔"] },
];
/* ---------------- the left lateral section ---------------- */
const EYE: V3 = [4, 6, 118], TO: V3 = [20, 8, -30], AT: V3 = [-24, 0, -10];
const BASE = liver({ at: AT, k: 1.02 }), BULGE: V3 = [50, 13, -42];
const MASS = rough(ellipsoid(BULGE, [45, 27, 31]), 2.6, 17, 4), WHOLE = blend(11, BASE, grow(MASS, -0.6));
/** Just left of the falciform ligament: the plane of the cut holds the line of sight, so that its floor can be seen. */
const KNIFE: V3 = [-3, 4, -14], SIGHT = norm(sub(KNIFE, EYE)), ACROSS = norm(mad(cross(norm([0.08, 1, 0]), mul(SIGHT, -1)), SIGHT, -0.36)), PLANE = (p: V3): number => dot(sub(p, KNIFE), ACROSS) + 0.6 * Math.sin(p[1] * 0.16);
const onCut = (u: number, q: number, a = 0): V3 => add(KNIFE, add(mul(ACROSS, a), add([0, u, 0], mul(SIGHT, q))));
const LINE = [-28, -20, -10, 0, 10, 20, 30].map((u) => land(WHOLE, onCut(u, -60), SIGHT));

function around(at: V3 = [0, 6, 10], h = 2.9, pale = false): { spec: VolSpec; solid: Sdf } { return dome({ c: at, r: [128, 88, 128], lo: [-148, -92, -124], hi: [140, 98, 88], h, still: true, thick: 6.5, tendon: pale ? undefined : [{ c: [6, 34, -112], r: [72, 46, 46] }] }); }
const gut = (y: number): { solid: Sdf; taenia: Sdf } => colon([[-136, y + 8, 8], [-92, y, 6], [-46, y - 6, 18], [2, y - 8, 26], [56, y - 4, 22], [108, y + 8, 6]], 16, 5);
const gutLayers = (c: { solid: Sdf; taenia: Sdf }): VolSpec["layers"] => [{ kind: "taenia", in: both(c.taenia, rind(c.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }];
function field(): FieldSpec {
  const d = around(undefined, undefined, true), L = cut(WHOLE, grow(d.solid, 1)), col = gut(-62), om = apron([[-74, -54, 20], [-20, -56, 34], [40, -56, 36], [100, -48, 24]], [[-60, -72, 48], [-10, -80, 58], [44, -80, 58], [104, -68, 48]], 3.4, 4);
  const fal = cut(falciform([[-14, -25, 4], [-15, -8, 4], [-16, 14, -2], [-17, 36, -24], [-17, 46, -56]], [[-34, 42, 24], [-32, 62, 16], [-30, 82, 0], [-26, 90, -26], [-22, 86, -58]], 4.6), union(grow(d.solid, -1.5), grow(L, -2)));
  const edge = [38, 56, 72, 86].map((x, i): V3 => land(L, [x, 90, -40 - i * 4], [0, -1, 0])), up = edge.map((q, i): V3 => land(d.solid, add(q, [0, 2, 2]), [0.1 + 0.16 * i, 1, -0.25]));
  const tri = cut(fan(edge.map((q) => add(q, [0, -3, 0])), up.map((q) => add(q, [0, 3, 0])), 2.4, 3, { lumps: 0.8, sag: [0, 0, 3] }), union(grow(d.solid, -1.5), grow(L, -2)));
  const sto = blend(5, rough(tube([[120, -6, -46], [98, -26, -26], [66, -42, -10], [30, -46, -6], [2, -42, -14]], (u) => 21 - 7 * u), 1.4, 28, 3), rough(tube([[8, -43, -13], [-14, -46, -16], [-38, -52, -18], [-58, -66, -20], [-70, -86, -18]], (u) => 11.5 + 2.5 * u), 0.8, 14, 6)), lesser = cut(fan([[14, -16, -46], [36, -18, -48], [62, -18, -48], [84, -12, -50]], [[8, -38, -20], [32, -38, -16], [62, -34, -20], [86, -22, -30]], 2, 4, { lumps: 0.8, seed: 5 }), union(grow(L, -1.5), grow(sto, -1.5)));
  const stuck = cut(fan([[78, 6, -16], [86, 14, -22], [90, 26, -34]], [[104, -8, -8], [112, 8, -14], [116, 26, -26]], 1.8, 3, { lumps: 0.9, seed: 9, sag: [0, 0, 4] }), union(grow(L, -1.5), grow(d.solid, -2)));
  const gb = gallbladder([-56, -32, 4], [-40, -36, -38], 10);
  const box = { lo: onCut(-36, -26, -14), hi: onCut(42, 26, 14) }, lo: V3 = [0, 1, 2].map((k) => Math.min(box.lo[k], box.hi[k]) - 4) as V3, hi: V3 = [0, 1, 2].map((k) => Math.max(box.lo[k], box.hi[k]) + 4) as V3;
  return {
    ...scope(EYE, TO, 132, [0.1, -0.93, 0.3]),
    volumes: [
      d.spec,
      { id: "liver", name: n("the liver", "肝脏"), solid: L, lo: [-130, -46, -124], hi: [102, 82, 26], h: 2.15, moves: 0.6, critical: true, still: true, layers: [{ kind: "angioma", in: MASS }, { kind: "hepar", to: 1.7 }, { kind: "liverRaw" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(L, -1)), lo: [-70, -48, -50], hi: [-26, -14, 18], h: 1.7, critical: true, layers: [{ kind: "gall" }] },
      { id: "falciform", name: n("the round and falciform ligaments", "肝圆韧带与镰状韧带"), solid: fal, lo: [-44, -36, -70], hi: [4, 98, 34], h: 1.8, layers: [{ kind: "omentum", in: patches(20, 0.12, 4) }, { kind: "thinPeritoneum" }] },
      { id: "triangular", name: n("the left triangular and coronary ligaments", "左三角韧带与左冠状韧带"), solid: tri, lo: [22, 26, -84], hi: [116, 92, -18], h: 1.6, layers: [{ kind: "thinPeritoneum" }] },
      { id: "lesser", name: n("the hepatogastric ligament", "肝胃韧带"), solid: lesser, lo: [2, -46, -58], hi: [92, -6, -8], h: 1.6, layers: [{ kind: "omentum", in: patches(14, 0.2, 2) }, { kind: "thinPeritoneum" }] },
      { id: "stuck", name: n("the adhesions round the left lobe", "左肝周围粘连"), solid: stuck, lo: [70, -14, -44], hi: [124, 36, 2], h: 1.3, layers: [{ kind: "adhesion" }] },
      { id: "stomach", name: n("the stomach and duodenum", "胃与十二指肠"), solid: sto, lo: [-86, -88, -72], hi: [142, 18, 16], h: 2.4, critical: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: col.solid, lo: [-136, -92, -14], hi: [128, -34, 48], h: 3, critical: true, layers: gutLayers(col) },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-80, -92, 6], hi: [112, -38, 70], h: 2.4, layers: [{ kind: "omentum" }] },
    ],
    tubes: [
      { id: "two", name: n("the pedicle to the upper part of the section", "左外叶上段Glisson蒂"), kind: "ligament", pts: [onCut(12, 11, -13), onCut(12, 10, -5), onCut(11, 10, 5), onCut(12, 11, 13)], r: 2.5, flow: "artery", hidden: true },
      { id: "three", name: n("the pedicle to the lower part of the section", "左外叶下段Glisson蒂"), kind: "ligament", pts: [onCut(-9, 9, -13), onCut(-9, 8, -5), onCut(-10, 8, 5), onCut(-9, 9, 13)], r: 2.6, flow: "artery", hidden: true },
      { id: "vein", name: n("the left hepatic vein", "肝左静脉"), kind: "bigVein", pts: [onCut(26, 14, -13), onCut(27, 12, -5), onCut(28, 12, 5), onCut(26, 13, 13)], r: 2.8, flow: "vein", hidden: true },
    ],
    slits: [{ id: "score", name: n("the line of the cut, just left of the falciform ligament", "镰状韧带左侧的切线"), path: LINE, out: LINE.map((q) => slope(WHOLE, q, 5)), depth: 2.4, max: 0.6, in: ["liver"], spring: 0 }],
    regions: {
      falciform: { in: "falciform", region: (x, y, z) => Math.max(fal(x, y, z) - 1, L(x, y, z) - 12, -40 - z), lo: [-43, -35, -40], hi: [3, 97, 33], name: n("the round and falciform ligaments, close to the liver", "近肝侧的肝圆韧带与镰状韧带") },
      triangular: { in: "triangular", region: (x, y, z) => tri(x, y, z) - 1, lo: [23, 27, -83], hi: [115, 91, -19], name: n("the left triangular and coronary ligaments", "左三角韧带与左冠状韧带") },
      lesser: { in: "lesser", region: (x, y, z) => lesser(x, y, z) - 1, lo: [3, -45, -57], hi: [91, -7, -9], name: n("the hepatogastric ligament", "肝胃韧带") },
      stuck: { in: "stuck", region: (x, y, z) => stuck(x, y, z) - 1, lo: [70, -14, -44], hi: [124, 36, 2], name: n("the adhesions round the left lobe", "左肝周围粘连") },
      cleft: { in: "liver", region: (x, y, z) => { const p: V3 = [x, y, z]; return Math.max(Math.abs(PLANE(p)) - 3.6, dot(sub(p, KNIFE), SIGHT) - 13); }, lo, hi, name: n("the liver along the line, a layer at a time", "沿切线逐层离断肝实质") },
    },
    margins: [{ id: "section", in: "liver", region: (x, y, z) => -PLANE([x, y, z]), lo: [-22, -44, -112], hi: [22, 66, 22], width: 3.4, name: n("the left lateral section with its tumour", "含血管瘤的左外叶") }],
    props: [
      { id: "swab", name: n("the white swab", "白纱布"), model: "lap-swab", at: onCut(1, 24, -1), dir: norm(add(mul(ACROSS, 0.9), mul(SIGHT, -0.3))), up: [0, 1, 0], size: 40, args: { height: 44, bow: 8 } },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [44, -16, 26], dir: [0.1, 0.35, 0.9], size: 82 },
      laid("dust", ["the haemostatic powder", "止血粉"], "dust", 0.62, Array.from({ length: 520 }, (_, i): V3 => { const h = (k: number): number => { const q = Math.sin(i * k + 1.7) * 43758.5453; return q - Math.floor(q); }, a = h(12.9898) * 6.2832, r = Math.sqrt(h(78.233)); return land(both(L, (x, y, z) => PLANE([x, y, z]) + 3.4), add(onCut(4 + 26 * r * Math.sin(a), 22 + 24 * r * Math.cos(a), 0), mul(ACROSS, 24)), mul(ACROSS, -1)); }), { out: ACROSS }),
      laid("drain", ["the drain", "引流管"], "line", 2.7, [[-104, 0, 50], [-88, -20, 24], [-66, -34, 0], [-36, -36, -14], [-6, -32, -24], [18, -26, -34]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { left: land(WHOLE, add(BULGE, [-12, 0, 80]), [0, 0, -1]), dome: [-74, 40, -8], gall: [-56, -32, 14], lesserAt: [48, -28, -28], raw: onCut(4, 22, -2), low: onCut(-12, 20, -2), floor: [20, -30, -20] },
    lo: [-122, -88, -112], hi: [118, 90, 70], breathes: [0.2, -1, 1],
  };
}
/* ---------------- behind the pedicle: the caudate lobe ---------------- */
const EYE2: V3 = [22, 0, 92], TUM2: V3 = [26, -2, -46], AWAY: V3 = [-13, 2, 6];
const CAUD = rough(blend(10, ellipsoid([28, 4, -66], [36, 25, 20]), ellipsoid([10, 22, -64], [18, 16, 18])), 0.8, 14, 2), MASS2 = rough(ellipsoid(TUM2, [25, 14.5, 15]), 1.5, 11, 6), CAUDATE = blend(6, CAUD, MASS2), S2 = norm(sub(TUM2, EYE2));
const ring = (centre: V3, r: V3, deep: number, s: V3): Sdf => { const e = ellipsoid(centre, r); return (x, y, z) => { const q: V3 = [x - centre[0], y - centre[1], z - centre[2]], t = Math.max(0, dot(q, s)); return e(x - s[0] * t * (1 - deep), y - s[1] * t * (1 - deep), z - s[2] * t * (1 - deep)); }; };
function caudate(): FieldSpec {
  const L = liver({ at: [-6, 50, -14], k: 1, big: 1.1 }), back = around([0, 0, 20], 3), hold = ring(TUM2, [27.5, 17, 18], 1, S2);
  const fold = rough(blend(10, tube([[-7, 22, -44], [-8, 0, -30], [-9, -22, -14], [-10, -48, -6]], (u) => 10 + 3 * u), capsule([-10, -22, -14], [4, -36, -10], 8)), 0.8, 9, 2), v = veiled(fold, [{ along: [[-14, 20, -44], [-15, -2, -28], [-17, -24, -12], [-18, -46, -4]].map((q): V3 => land(fold, [q[0], q[1], 50], [0, 0, -1])), r: 2.7, kind: "ligament" }, { along: [[0, 18, -44], [-2, -2, -30], [2, -22, -16], [12, -36, -14]].map((q): V3 => land(fold, [q[0], q[1], 50], [0, 0, -1])), r: 1.9, kind: "arteryVeil" }], { rise: 0.6 });
  const cava = tube([[4, 60, -84], [4, 20, -82], [6, -20, -78], [8, -80, -72]], 12), sto = rough(tube([[104, 20, -44], [92, -16, -30], [64, -42, -16], [32, -52, -8], [4, -52, -4]], (u) => 24 - 8 * u), 1.4, 26, 3), duo = tube([[4, -52, -4], [-16, -56, -2], [-40, -54, -8], [-54, -68, -18]], 14);
  const at = (a: number, u: number, k = 1): V3 => land(CAUDATE, add(TUM2, [a * 27.5 * k, u * 17 * k, 60]), norm([0, 0, -1])), RIM = Array.from({ length: 14 }, (_, i): V3 => { const a = 0.5 + (i / 13) * 5.6; return at(Math.cos(a), Math.sin(a) * 0.98, 0.98); });
  const IN: V3[] = wave([[-6, 2, -52], [-1, -3, -40], [4, -3, -35], [10, -3, -33]], 0.4, 2), OUT: V3[] = [[7, -19, -69], [7.5, -16, -60], [9, -13, -50], [15, -10, -42]];
  return {
    ...scope(EYE2, [16, -6, -36], 92, [0.1, -0.95, 0.2]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹壁"), layers: [{ kind: "fatVeil", in: patches(26, 0.02, 3) }, { kind: "thinPeritoneum" }] },
      { id: "roof", name: n("the under surface of the liver, held up", "被托起的肝脏脏面"), solid: L, lo: [-122, -14, -112], hi: [98, 98, 20], h: 2.5, moves: 0.6, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "caudate", name: n("the caudate lobe", "肝尾状叶"), solid: cut(CAUDATE, cava), lo: [-12, -28, -90], hi: [68, 42, -26], h: 1.25, moves: 0.5, critical: true, still: true, layers: [{ kind: "angioma", in: MASS2 }, { kind: "hepar", to: 1.4 }, { kind: "liverRaw" }] },
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cava, lo: [-12, -84, -100], hi: [24, 60, -56], h: 2, critical: true, still: true, layers: [{ kind: "bigVein" }] },
      { id: "pedicle", name: n("the hepatoduodenal ligament", "肝十二指肠韧带"), solid: v.solid, lo: [-32, -66, -62], hi: [22, 38, 12], h: 1.35, critical: true, layers: [{ kind: "ductVeil", in: v.layers[0].in }, v.layers[1], { kind: "omentum", in: patches(14, 0.18, 7) }, { kind: "thinPeritoneum" }] },
      { id: "stomach", name: n("the stomach and duodenum", "胃与十二指肠"), solid: blend(5, sto, duo), lo: [-72, -88, -72], hi: [132, 46, 22], h: 2.3, critical: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
    ],
    tubes: [
      { id: "feed", name: n("the vessel running into the tumour", "进入瘤体的血管"), kind: "bigArtery", pts: IN, r: 1.7, flow: "artery" },
      { id: "short", name: n("a short vein from the caudate lobe to the vena cava", "尾状叶汇入下腔静脉的肝短静脉"), kind: "bigVein", pts: OUT, r: 2.1, flow: "vein" },
    ],
    regions: { moat: { in: "caudate", region: (x, y, z) => Math.max(Math.abs(hold(x, y, z)) - 2.5, -52 - z), lo: [-6, -24, -52], hi: [58, 20, -26], name: n("the liver along the edge of the tumour", "沿血管瘤边缘的肝实质") } },
    margins: [{ id: "lump", in: "caudate", region: hold, lo: [-8, -26, -68], hi: [60, 22, -26], width: 2.4, name: n("the caudate-lobe haemangioma", "尾状叶血管瘤") }],
    props: [{ id: "tape", name: n("the tape round the pedicle", "肝蒂阻断带"), model: "tape", at: [-9, -10, -22], dir: [-0.1, -0.79, 0.6], up: [0, 0.6, 0.79], size: 23, shown: true }],
    spots: { ligament: [-6, -6, -10], tumour: at(0.1, 0.1), bed: [26, -2, -60], cavaAt: [6, -24, -62], rim: RIM[3] },
    lo: [-106, -84, -96], hi: [106, 86, 50], breathes: [0.2, -0.8, 0.9],
  };
}
/* ---------------- the right lobe ---------------- */
const EYE3: V3 = [-20, 0, 108], RLIV = liver({ at: [14, -2, -14], k: 1.04, big: 1.2, edge: 4 });
const spotOn = (x: number, y: number): V3 => land(RLIV, EYE3, sub([x, y, -20], EYE3));
const PA = spotOn(-76, 14), PB = spotOn(-18, -4), CA = mad(PA, slope(RLIV, PA, 6), -9), CB = mad(PB, slope(RLIV, PB, 6), -7);
const RA: V3 = [32, 20, 19], RB: V3 = [15, 14, 14], MA = rough(ellipsoid(CA, RA), 1.8, 12, 3), MB = rough(ellipsoid(CB, RB), 1.1, 9, 8), SA = norm(sub(CA, EYE3)), SB = norm(sub(CB, EYE3));
const HOLD_A = ring(CA, add(RA, [2, 2, 2]), 1, SA), HOLD_B = ring(CB, add(RB, [1.8, 1.8, 1.8]), 1, SB);
function right(): FieldSpec {
  const d = around([-12, 6, 10]), L = cut(blend(6, RLIV, MA, MB), grow(d.solid, 1)), gb = gallbladder([-2, -40, 0], [10, -42, -42], 11), col = gut(-64), om = apron([[-94, -56, 20], [-40, -58, 34], [20, -58, 36], [80, -50, 24]], [[-80, -74, 48], [-30, -82, 58], [24, -82, 58], [84, -70, 48]], 3.4, 6);
  const around3 = (c: V3, r: number): { lo: V3; hi: V3 } => ({ lo: add(c, [-r, -r, -r]), hi: add(c, [r, r, r]) }), rim = (c: V3, r: V3, a: number, s: V3): V3 => mad(add(c, [Math.cos(a) * r[0], Math.sin(a) * r[1], 0]), s, 1);
  const feed = (id: string, c: V3, r: V3, s: V3, a: number, w: number, kind: string, flow: "artery" | "vein", en: string, zh: string): TubeSpec => { const p = rim(c, r, a, s), o = norm([Math.cos(a), Math.sin(a), 0]); return { id, name: n(en, zh), kind, pts: [mad(mad(p, o, 11), s, 3), mad(p, o, 5), mad(p, o, -1), mad(mad(p, o, -7), s, 1)], r: w, flow, hidden: true }; };
  const moat = (id: string, hold: Sdf, c: V3, s: V3, r: number, en: string, zh: string): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: "liver", region: (x, y, z) => Math.max(Math.abs(hold(x, y, z)) - 2.9, dot(sub([x, y, z], c), s) - 5), ...around3(c, r), name: n(en, zh) } });
  const lump = (id: string, hold: Sdf, c: V3, r: number, en: string, zh: string): MarginSpec => ({ id, in: "liver", region: hold, ...around3(c, r), width: 2.8, name: n(en, zh) });
  return {
    ...scope(EYE3, [-44, 0, -34], 124, [0.25, -0.92, 0.2]),
    volumes: [
      d.spec,
      { id: "liver", name: n("the liver", "肝脏"), solid: L, lo: [-130, -76, -114], hi: [108, 82, 32], h: 2, moves: 0.7, critical: true, still: true, layers: [{ kind: "angioma", in: MA }, { kind: "angioma", in: MB }, { kind: "hepar", to: 1.7 }, { kind: "liverRaw" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(L, -1)), lo: [-20, -62, -56], hi: [28, -20, 20], h: 1.6, critical: true, layers: [{ kind: "gall" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: col.solid, lo: [-136, -92, -14], hi: [128, -34, 48], h: 3, critical: true, layers: gutLayers(col) },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-100, -92, 6], hi: [92, -40, 70], h: 2.4, layers: [{ kind: "omentum" }] },
    ],
    tubes: [
      feed("artA", CA, RA, SA, -0.5, 2, "ligament", "artery", "the pedicle running into the larger tumour", "进入较大血管瘤的管道"), feed("veinA", CA, RA, SA, 1.1, 2.2, "bigVein", "vein", "the vein running out of it", "引流静脉"),
      feed("artB", CB, RB, SB, 3.7, 1.8, "ligament", "artery", "the pedicle of the smaller tumour", "较小血管瘤的供血管道"),
    ],
    regions: { ...moat("moatA", HOLD_A, CA, SA, 42, "the edge of the larger tumour, down to its capsule", "较大血管瘤的边缘，直至包膜"), ...moat("moatB", HOLD_B, CB, SB, 25, "the edge of the smaller tumour, down to its capsule", "较小血管瘤的边缘，直至包膜") },
    margins: [lump("lumpA", HOLD_A, CA, 38, "the 7 × 4 cm haemangioma", "7×4 cm血管瘤"), lump("lumpB", HOLD_B, CB, 19, "the 3 × 3 cm haemangioma", "3×3 cm血管瘤")],
    spots: { big: PA, small: PB, bedA: mad(CA, SA, 16), bedB: mad(CB, SB, 12) },
    lo: [-130, -88, -112], hi: [116, 90, 70], breathes: [0.2, -1, 1],
  };
}
const soften = (vol: string) => (t: Theatre): void => { const v = t.field.vols.get(vol)!.spec; v.still = v.critical = false; };
const vessel = (id: string, first?: (t: Theatre) => void, kind: "clip" | "tie" = "clip"): Goal[] => [{ do: "clip", tube: id, at: [0.3, 0.68], first, kind, ...(kind === "tie" ? { tool: "tie", say: n("Tie this vessel on both sides", "两端结扎此血管") } : {}) }, { do: "divide", tube: id, at: 0.5 }];
const TAPE: PropSpec = { id: "tape", name: n("the tape round the pedicle", "肝蒂阻断带"), model: "tape", at: [-2, -10, -31], dir: [-0.1, -0.79, 0.6], up: [0, 0.6, 0.79], size: 23 };
op({
  num: 118, field,
  also: {
    hilum: () => porta({ props: [TAPE] }), caudate, right,
    skin: () => front({ ports: PORTS, target: [0, 36], size: 226, mini: { at: [58, 48], len: 22, dir: "x", name: ["the widened port cut, 2 cm", "扩大至2 cm的戳孔切口"] }, extra: { props: [bagOut([58, 48], 48), laid("tail", ["the drain", "引流管"], "line", 2.7, [[-62, 34, 14], [-65, 33, 32], [-74, 28, 42], [-92, 18, 40], [-108, 6, 28]], { mat: "white", stripe: "blue" }), { id: "tie", name: n("the drain's stitch", "引流管固定线"), model: "ligature", at: [-63, 34, 24], dir: [-0.15, -0.05, 1], size: 4 }] } }),
  },
  steps: {
    access: [...openEntry([11, 13]), ...morePorts(1, 3), { do: "look", in: "main", spots: ["left", "lesserAt", "gall"], say: n("Look round: a dark, soft, well-defined tumour fills the left lateral section", "探查：左外叶可见暗紫色、质软、边界清楚的肿瘤") }, { do: "look", in: "right", spots: ["big", "small"], say: n("On the right lobe, two more", "肝右叶另见两处") }],
    mobilise: [
      { do: "eat", in: "main", region: "stuck", tool: "harmonic", share: 0.6 }, { do: "eat", region: "falciform", tool: "harmonic", share: 0.6 },
      { do: "eat", region: "triangular", tool: "harmonic", share: 0.6 }, { do: "eat", region: "lesser", tool: "harmonic", share: 0.6 },
    ],
    "hilar-control": [
      { do: "clear", in: "hilum", region: "window", share: 0.6 },
      { do: "place", prop: "tape", tool: "grasper", tol: 4, say: n("Bring the tape round behind the ligament and out in front", "将阻断带自韧带后方绕过并引出") },
      { do: "dial", label: n("time agreed for one clamping, called out by the nurse", "与巡回护士约定的单次阻断时间"), unit: "min", min: 5, max: 40, step: 5, start: 5, ok: [20, 20], on: (t, v) => { if (v > 25) t.field.say({ type: "note", code: "setting" }); } },
    ],
    "left-lateral": [
      { do: "cut", in: "main", slit: "score", tool: "hook", say: n("Score the liver with diathermy just left of the falciform ligament", "于镰状韧带左侧以电凝标记切线") },
      { do: "press", label: n("Tape tightened: \"clamp on\", and the clock starts", "收紧阻断带：报“阻断开始”，计时"), cue: "ratchet" },
      { do: "eat", region: "cleft", tool: "hook", share: 0.7, first: soften("liver") },
      ...vessel("three", (t) => { for (const id of ["two", "three", "vein"]) t.field.show(id); }, "tie"), ...vessel("two", undefined, "tie"), ...vessel("vein", undefined, "tie"),
      { do: "sep", margin: "section", tool: "hook", share: 0.4, say: n("Go on down through the last of the liver until the section is free", "继续向深面离断，直至左外叶完全游离") },
      { do: "take", margin: "section", tool: "grasper", first: (t) => { for (const id of ["two", "three", "vein"]) t.field.trim(id, 0.51, 1); }, then: (t) => { t.body.lose(20); t.field.vols.get("liver")!.spec.critical = true; } },
      { do: "press", label: n("Tape loosened: \"clamp off\" at 20 minutes", "松开阻断带：20分钟，报“阻断结束”"), cue: "ratchet" },
      { do: "seal", tool: "bipolar" },
    ],
    caudate: [
      { do: "hold", in: "caudate", at: "ligament", tool: "grasper", s: 1.4, of: n("the hepatoduodenal ligament with its tape: draw it to her right", "带阻断带的肝十二指肠韧带：向右侧牵开"), then: (t) => { t.field.vols.get("pedicle")!.poseGoal = [...AWAY]; const q = t.field.props.get("tape")!; q.at = add(q.at, AWAY); } },
      ...vessel("feed"),
      { do: "eat", region: "moat", tool: "harmonic", share: 0.6, first: soften("caudate") },
      ...vessel("short"),
      { do: "sep", margin: "lump", tool: "harmonic", share: 0.36, say: n("Follow its edge down and under, off the vena cava", "沿肿瘤边缘向深面分离，避开下腔静脉") },
      { do: "take", margin: "lump", tool: "grasper", first: (t) => { t.field.trim("feed", 0.51, 1); t.field.trim("short", 0.51, 1); }, then: (t) => { t.body.lose(15); t.field.vols.get("caudate")!.spec.critical = true; } },
    ],
    "right-lobe": [
      { do: "eat", in: "right", region: "moatA", tool: "harmonic", share: 0.6, first: soften("liver") },
      ...vessel("artA", (t) => { t.field.show("artA"); t.field.show("veinA"); }), ...vessel("veinA"),
      { do: "sep", margin: "lumpA", tool: "blunt-sucker", share: 0.55, say: n("Shell it out: push along the capsule with the tip of the sucker", "用吸引器头沿包膜钝性剥离") },
      { do: "take", margin: "lumpA", tool: "grasper", first: (t) => { t.field.trim("artA", 0.51, 1); t.field.trim("veinA", 0.51, 1); } },
      { do: "eat", region: "moatB", tool: "harmonic", share: 0.6 }, ...vessel("artB", (t) => t.field.show("artB")),
      { do: "sep", margin: "lumpB", tool: "blunt-sucker", share: 0.55, say: n("Shell out the small one the same way", "同法剥离较小血管瘤") },
      { do: "take", margin: "lumpB", tool: "grasper", first: (t) => t.field.trim("artB", 0.51, 1), then: (t) => { t.body.lose(15); t.field.vols.get("liver")!.spec.critical = true; } },
      { do: "seal", tool: "bipolar" },
    ],
    haemostasis: [
      { do: "place", in: "main", prop: "bag", then: (t) => t.field.show("bag", false) },
      { do: "dial", label: n("gas pressure while you look for bleeding", "检查出血时的气腹压力"), unit: "mmHg", min: 8, max: 26, step: 1, start: 12, ok: [8, 12], on: (t, v) => { t.body.gas(v); if (v > 18) t.field.say({ type: "note", code: "overpressure" }); } },
      { do: "hold", at: "raw", tool: "powder-gun", s: 2.2, of: n("the raw liver: dust it with haemostatic powder", "肝创面：均匀喷洒止血粉"), then: (t) => lay(t, "dust") },
      { do: "place", prop: "swab", tool: "grasper", tol: 5, say: n("Press a clean white swab on the raw liver", "以洁净白纱布压迫肝创面") },
      { do: "hold", at: "raw", tool: "grasper", s: 1.8, of: n("the swab, then lift it: no bile, no fresh blood", "纱布，再提起观察：无胆汁、无活动性出血"), then: (t) => t.field.show("swab", false) },
    ],
    extraction: [
      { do: "cut", in: "skin", slit: "mini", first: (t) => t.field.show("trocar1", false) }, { do: "open", slit: "mini" },
      { do: "hold", at: "mini", tool: "grasper", s: 1.6, of: n("the soft tumour inside the closed bag: break it up so that it fits the 2 cm cut, and keep the bag whole", "密闭标本袋内的柔软瘤体：分碎以便通过2 cm切口，保持袋子完整") },
      { do: "place", prop: "sack", from: [26, 26, 60], tool: "grasper", tol: 5, say: n("Draw the bag out through the widened cut", "经扩大的切口取出标本袋"), then: (t) => { t.field.show("sack", false); t.field.slit("mini").want = 0; } },
    ],
    drain: [
      { do: "place", in: "main", prop: "drain", tool: "grasper", tol: 4 },
      { do: "hold", in: "skin", at: "fascia2", tool: "needle", s: 1.4, first: (t) => { t.field.show("trocar2", false); lay(t, "tail"); }, of: n("the drain at the right-sided port: tie it in", "右侧戳孔处引流管：缝线固定"), then: (t) => t.field.show("tie") },
    ],
    closure: [...closeUp([PORTS[0]]), { do: "hold", in: "skin", at: "mini", tool: "needle", s: 1.4, of: n("the fascia under the 2 cm cut: close it with a deep stitch", "2 cm切口深面筋膜：深部缝合关闭") }, { do: "stitch", slit: "mini", n: 3 }, { do: "stitch", slit: "port3", n: 1, first: (t) => t.field.show("trocar3", false) }],
  },
  hazards: { "high-pressure-tamponade": { notes: ["overpressure"] }, "untimed-pringle": { notes: ["setting"] } },
  synthetic: ["open first port, four ports, gas pressure 11 to 13 mmHg", "how the tumours sit in the liver and which vessels feed them: two pedicles and a vein for the left section, one artery and one short vein for the caudate tumour, two vessels for the larger and one for the smaller right-lobe tumour", "that the one clamping of 20 minutes was used for the left lateral section", "caudate lobe parted with ultrasonic shears; two ties or two clips on each vessel and a cut between them", "sucker used as a blunt dissector along the capsule of the right-lobe tumours", "powder, then a white swab pressed on the raw liver and read for bile", "left upper 12 mm port widened to 2 cm for the bag, the tumour broken up inside the closed bag, and the fascia of that cut closed", "drain out at the right flank port, tied to the skin"],
});
