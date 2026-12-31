/** 125 · The right half of the liver taken out by robot without turning it first: hepatic veins found at the top, gallbladder out, right pedicle clamped on trial and divided, the liver cut through along the middle hepatic vein to the front of the vena cava, short veins and the right hepatic vein divided, the ligaments last. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { add, cross, dot, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { grid } from "../fields/bowel.ts";
import { apron, bagOut, closeUp, dome, falciform, fan, front, gallbladder, laid, land, liver, morePorts, openEntry, patches, PORTA, porta, scope, slope, veiled, wave, type PortAt } from "../fields/lap.ts";
import { froth, mop } from "../fields/lap2.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

addTissue("hemi-dusk", "liver", { a: [0.070, 0.028, 0.034], b: [0.112, 0.046, 0.050], under: [0.22, 0.05, 0.06], thin: 0.1, relief: [0.05, 0.035, 0.014], rough: 0.42, wet: 0.7 });
addTissue("hemi-growth", "liver", { a: [0.235, 0.115, 0.075], b: [0.40, 0.235, 0.150], c: [0.20, 0.012, 0.022], under: [0.6, 0.3, 0.14], thin: 0.25, size: 10, vessels: 1, sheet: 27, relief: [0.10, 0.07, 0.02], rough: 0.4, wet: 0.8, kPa: 30, ooze: 6 });

/** Blood lost that the play itself does not draw: it counts for the body and for the tally. */
const bleed = (t: Theatre, ml: number): void => { t.body.lose(ml); t.field.blood.lost += ml; };
const PORTS: PortAt[] = [
  { at: [-8, -4], mm: 8, name: ["camera (C)", "镜头孔（C）"] },
  { at: [46, 12], mm: 8, name: ["first working arm (R1)", "主操作孔（R1）"] },
  { at: [-58, 14], mm: 8, name: ["second working arm (R2)", "副操作孔（R2）"] },
  { at: [90, 40], mm: 8, name: ["traction arm (T)", "牵引孔（T）"] },
  { at: [20, -34], mm: 12, name: ["assistant (A)", "助手孔（A）"] },
];
const arm = (id: string, i: number, en: string, zh: string, dir: V3, cam = false): PropSpec => ({ id, name: n(en, zh), model: "robot-arm", at: [PORTS[i].at[0], PORTS[i].at[1], 24], dir: norm(dir), up: [0, 0, 1], size: 44, args: { length: 150, scope: cam } });
/* ---------------- the liver from the front: her right side is on the left of the picture ---------------- */
const EYE: V3 = [6, 2, 124], TO: V3 = [-26, 2, -34];
const LIVER = liver({ at: [10, -2, -14], k: 1.04, big: 1.2, edge: 4 }), TC: V3 = [-82, 9, -40];
const TUMOUR = rough(rough(blend(10, ellipsoid(TC, [44, 40, 52]), ellipsoid(add(TC, [16, -14, 14]), [29, 25, 34]), ellipsoid(add(TC, [-8, 14, 12]), [31, 27, 36])), 3, 17, 4), 0.9, 6, 2), WHOLE = blend(10, LIVER, grow(TUMOUR, 0.6));
/** The plane between the halves, tipped so that the eye sees into the cut. */
const KNIFE: V3 = [-16, 4, -10], SIGHT = norm(sub(KNIFE, EYE)), ACROSS = norm(mad(cross(norm([0.16, 1, 0]), mul(SIGHT, -1)), SIGHT, -0.28)), PLANE = (p: V3): number => dot(sub(p, KNIFE), ACROSS) + 0.7 * Math.sin(p[1] * 0.15);
const onCut = (u: number, q: number, a = 0): V3 => add(KNIFE, add(mul(ACROSS, a), add([0.16 * u, u, 0], mul(SIGHT, q))));
const LINE = [-32, -23, -12, 0, 12, 24, 36, 46].map((u) => land(WHOLE, onCut(u, -60), SIGHT));
const PULL: V3 = [9, 2, 3];
function field(): FieldSpec {
  const d = dome({ c: [-10, 6, 10], r: [128, 88, 128], lo: [-142, -92, -124], hi: [122, 98, 88], h: 3, still: true, thick: 6.5, tendon: [{ c: [-14, 34, -112], r: [72, 46, 46] }] });
  const cava = rough(tube([[-22, 88, -118], [-33, 44, -97], [-39, -8, -89], [-42, -52, -92], [-46, -92, -104]], 13), 0.6, 15, 2), L = cut(WHOLE, union(grow(d.solid, 1), grow(cava, 1.5))), G = grid(L, [-144, -80, -114], [106, 84, 40], 3), gb = gallbladder([-26, -37, 2], [-6, -40, -42], 11);
  const fal = cut(falciform([[23, -26, 0], [22, -8, 3], [21, 16, -5], [20, 36, -27], [19, 47, -60]], [[52, 40, 16], [48, 62, 10], [42, 84, -2], [36, 90, -26], [30, 88, -60]], 4.6), union(grow(d.solid, -1.5), grow(L, -2)));
  const hem = [60, 46, 30, 14, -4].map((y, i): V3 => land(WHOLE, [-185, y, -22 - i * 5], [1, 0, 0])), wall = hem.map((q, i): V3 => land(d.solid, add(q, [-1.5, 1, 2]), [-1, 0.75 - i * 0.22, 0.42]));
  const tri = cut(fan(hem.map((q) => add(q, [3, 0, 0])), wall.map((q) => add(q, [-3, 1, 1])), 2.6, 4, { lumps: 0.9, sag: [0, 0, 3] }), union(grow(d.solid, -1.5), grow(WHOLE, -2)));
  const col = colon([[-134, -58, 6], [-112, -60, 0], [-84, -62, 6], [-46, -66, 14], [0, -68, 22], [54, -63, 20], [104, -50, 6]], 17, 5), om = apron([[-74, -56, 20], [-20, -58, 34], [40, -56, 36], [92, -48, 24]], [[-60, -74, 48], [-10, -80, 58], [44, -80, 58], [92, -68, 48]], 3.4, 4);
  const duo = rough(tube([[62, -34, -46], [34, -44, -40], [6, -48, -46], [-18, -58, -54], [-20, -84, -58]], (u) => 17 - 4 * u), 0.9, 15, 5);
  const back: Sdf = (x, y, z) => Math.max(z + 84 - 0.0011 * (x + 10) ** 2 - 4 * noise3(x / 26, y / 26, 3), -118 - z, y - 60);
  const box = { lo: onCut(-46, -30, -16), hi: onCut(58, 30, 16) }, lo: V3 = [0, 1, 2].map((k) => Math.min(box.lo[k], box.hi[k]) - 4) as V3, hi: V3 = [0, 1, 2].map((k) => Math.max(box.lo[k], box.hi[k]) + 4) as V3;
  const LV = (id: string, dusk: boolean): VolSpec => ({ id, name: n("the liver", "肝脏"), solid: G, lo: [-140, -78, -112], hi: [104, 82, 36], h: 2.25, moves: 0.7, critical: true, still: true, hidden: dusk, layers: [{ kind: "hemi-growth", in: (x, y, z) => TUMOUR(x, y, z) - 4.2 + 2.6 * noise3(x / 9, y / 9, z / 9) }, ...(dusk ? [{ kind: "hemi-dusk", in: (x: number, y: number, z: number) => Math.max(PLANE([x, y, z]) + 0.5 + 1.2 * noise3(x / 6, y / 6, z / 6), G(x, y, z) * -1 - 1.8) }] : []), { kind: "hepar", to: 1.8 }, { kind: "liverRaw" }] });
  // the falciform ligament sewn back to the wall
  const againA = [[14, -24, 6], [15, -4, 8], [15, 16, 0], [15, 34, -20]].map((q): V3 => land(WHOLE, [q[0] + 6, q[1], 70], [0, 0, -1], -0.6)), againB: V3[] = [[44, 38, 24], [40, 58, 18], [36, 78, 6], [30, 86, -20]].map((q) => q as V3), again = cut(rough(fan(againA, againB, 2.4, 5, { lumps: 1, seed: 6, sag: [3, -2, 3] }), 0.4, 6, 3), grow(d.solid, -1.5));
  return {
    ...scope(EYE, TO, 132, [0.2, -0.93, 0.3]),
    volumes: [
      { ...d.spec, name: n("the diaphragm and the wall", "膈肌与腹壁") },
      { id: "back", name: n("the back of the belly", "后腹膜"), solid: back, lo: [-124, -90, -116], hi: [104, 60, -56], h: 3.4, still: true, layers: [{ kind: "fatVeil", in: patches(26, 0.0, 3) }, { kind: "thinPeritoneum" }] },
      LV("liver", false), LV("dusky", true),
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cava, lo: [-62, -92, -118], hi: [-6, 84, -68], h: 2.4, critical: true, still: true, layers: [{ kind: "bigVein" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(G, -1)), lo: [-42, -60, -58], hi: [10, -16, 20], h: 1.7, critical: true, layers: [{ kind: "gall" }] },
      { id: "falciform", name: n("the round and falciform ligaments", "肝圆韧带与镰状韧带"), solid: fal, lo: [2, -46, -72], hi: [62, 96, 30], h: 1.8, layers: [{ kind: "omentum", in: patches(20, 0.12, 4) }, { kind: "thinPeritoneum" }] },
      { id: "again", name: n("the falciform ligament, sewn back", "重建的镰状韧带"), solid: again, lo: [2, -40, -40], hi: [58, 94, 46], h: 1.8, hidden: true, layers: [{ kind: "omentum", in: patches(18, 0.14, 4) }, { kind: "thinPeritoneum" }] },
      { id: "triangular", name: n("the right triangular and coronary ligaments", "右三角韧带与右冠状韧带"), solid: tri, lo: [-142, -24, -62], hi: [-76, 88, 10], h: 1.5, still: true, layers: [{ kind: "thinPeritoneum" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: col.solid, lo: [-140, -92, -30], hi: [116, -30, 46], h: 3, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }] },
      { id: "duo", name: n("the duodenum", "十二指肠"), solid: duo, lo: [-42, -92, -76], hi: [84, -12, -16], h: 2.6, critical: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-80, -92, 6], hi: [104, -38, 70], h: 2.5, layers: [{ kind: "omentum" }] },
    ],
    slits: [
      { id: "score", name: n("the line where the colour changes", "缺血分界线"), path: LINE, out: LINE.map((q) => slope(WHOLE, q, 5)), depth: 2.4, max: 0.6, in: ["dusky"], spring: 0 },
      { id: "anchor", name: n("the edge of the falciform ligament on the liver", "镰状韧带与肝缘"), path: againA.map((q, i) => mad(q, norm(sub(againB[i], q)), 3)), out: [-0.4, 0.1, 1], depth: 1.4, max: 1.2, in: ["again"], spring: 0, thread: "prolene" },
    ],
    regions: {
      falciform: { in: "falciform", region: (x, y, z) => Math.max(fal(x, y, z) - 1, G(x, y, z) - 11, -46 - z), lo: [3, -45, -46], hi: [61, 95, 29], name: n("the round and falciform ligaments, close to the liver", "近肝侧的肝圆韧带与镰状韧带") },
      triangular: { in: "triangular", region: (x, y, z) => tri(x, y, z) - 1, lo: [-141, -23, -61], hi: [-77, 87, 9], name: n("the right triangular and coronary ligaments", "右三角韧带与右冠状韧带") },
      cleft: { in: "dusky", region: (x, y, z) => { const p: V3 = [x, y, z]; return Math.max(Math.abs(PLANE(p)) - 3.8, dot(sub(p, KNIFE), SIGHT) - 13); }, lo, hi, name: n("the liver along the line, in small bites", "沿标记线小口离断肝实质") },
    },
    margins: [
      { id: "half", in: "dusky", region: (x, y, z) => PLANE([x, y, z]), lo: [0, 0, 0], hi: [1, 1, 1], along: [[-70, -10, 0]], name: n("the right half of the liver", "右半肝标本") },
      
    ],
    props: [
      laid("loop", ["the glove-rubber loop that hangs the liver", "手套圈弹力牵引带"], "line", 1.7, [[36, -33, 2], [24, -38, 8], [15, -29, 15], [22, -19, 19], [36, -14, 24], [58, 4, 30], [82, 22, 26], [108, 40, 8]], { mat: "blue" }),
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [-50, -14, 20], dir: [0.1, 0.35, 0.9], size: 92 },
      laid("drain", ["the drain under the raw surface", "肝断面引流管"], "line", 2.7, [[-104, -34, 34], [-88, -38, 6], [-64, -34, -30], [-40, -18, -62], [-28, 8, -70], [-26, 30, -72]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { tumour: land(TUMOUR, EYE, sub([-80, 4, -20], EYE)), left: [56, 12, -8], gall: [-26, -37, 14], line: LINE[3], leftAt: land(WHOLE, [40, 8, 70], [0, 0, -1]), rightAt: land(WHOLE, [-46, -14, 70], [0, 0, -1]), raw: onCut(6, 24, 1), bed: [-50, 6, -70], hang: [22, -24, 8] },
    lo: [-130, -90, -114], hi: [106, 90, 70], breathes: [0.2, -1, 1],
  };
}
/* ---------------- the top of the liver, where the great veins run in ---------------- */
function crown(): FieldSpec {
  const d = dome({ c: [0, -10, 14], r: [122, 92, 116], lo: [-126, -100, -106], hi: [126, 90, 90], h: 3, still: true, thick: 7, tendon: [{ c: [2, 30, -100], r: [84, 60, 46] }] });
  const CAVA: V3[] = [[0, -34, -74], [0, 6, -62], [1, 30, -60], [2, 62, -74]], RHV: V3[] = [[-3, 26, -56], [-14, 18, -46], [-28, 6, -38], [-44, -12, -36]], MHV: V3[] = [[5, 26, -54], [10, 16, -42], [10, 0, -30], [4, -18, -24]], LHV: V3[] = [[10, 18, -44], [22, 12, -38], [38, 4, -34], [54, -6, -36]];
  const veins = union(tube(CAVA, 12.5), tube(RHV, 6.6), tube(MHV, 6), tube(LHV, 4.6)), body = blend(22, ellipsoid([-52, -44, -54], [72, 56, 48]), ellipsoid([46, -40, -54], [66, 50, 42])), L = rough(cut(body, blend(6, grow(veins, 0.2), ellipsoid([-6, 14, -44], [15, 15, 15]), ellipsoid([-2, 26, -52], [26, 13, 14])), 6), 0.9, 15, 4);
  const film = cut(froth((x, y, z) => Math.max(Math.hypot((x - 2) / 44, (y - 12) / 26) * 26 - 26, Math.min(L(x, y, z), veins(x, y, z)) - 5.4 - 1.4 * noise3(x / 8, y / 8, 4)), -0.12, [5, 5, 5], 6), union(grow(L, 0.2), grow(veins, 0.3))), F = grid(film, [-48, -20, -72], [52, 44, -12], 1.7);
  const fal = cut(fan([[34, -58, -6], [30, -36, -8], [26, -14, -16], [20, 2, -28]], [[52, -40, 44], [48, -4, 40], [40, 24, 26], [30, 40, 0]], 2, 5, { lumps: 0.8, seed: 3 }), union(grow(L, -1.5), grow(d.solid, -1.5)));
  return {
    ...scope([2, -8, 78], [2, 6, -40], 92, [0, -0.7, 0.7]),
    volumes: [
      { ...d.spec, name: n("the diaphragm", "膈肌") },
      { id: "liver", name: n("the top of the liver", "肝脏膈面"), solid: L, lo: [-124, -98, -104], hi: [112, 18, 2], h: 2.1, moves: 0.6, critical: true, still: true, layers: [{ kind: "adhesion", in: (x, y, z) => Math.max(Math.hypot((x - 2) / 40, (y - 14) / 22) * 22 - 22 + 4 * noise3(x / 7, y / 7, z / 7), 0) }, { kind: "hepar" }] },
      { id: "veins", name: n("the vena cava and the three hepatic veins", "下腔静脉与肝静脉汇合部"), solid: rough(blend(5, tube(CAVA, 12.5), tube(RHV, 6.6), tube(MHV, 6), tube(LHV, 4.6)), 0.5, 12, 3), lo: [-52, -40, -88], hi: [62, 60, -14], h: 1.7, critical: true, still: true, layers: [{ kind: "bigVein" }] },
      { id: "film", name: n("the loose tissue over the veins", "第二肝门疏松结缔组织"), solid: F, lo: [-46, -18, -70], hi: [50, 42, -14], h: 1.5, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "falciform", name: n("the falciform ligament, cut", "已离断的镰状韧带"), solid: fal, lo: [14, -64, -34], hi: [58, 46, 50], h: 1.9, layers: [{ kind: "omentum", in: patches(18, 0.1, 4) }, { kind: "thinPeritoneum" }] },
    ],
    regions: { film: { in: "film", region: () => -9, lo: [-46, -18, -70], hi: [50, 42, -14], name: n("the loose tissue over the veins, at the top of the liver", "第二肝门前方疏松组织") } },
    spots: { middle: land(veins, [11, 8, 0], [0, 0, -1]), right: land(veins, [-18, 14, 0], [0, 0, -1]), groove: [-5, 16, -46] },
    lo: [-112, -92, -96], hi: [112, 84, 70], breathes: [0.1, -0.9, 0.7],
  };
}
/* ---------------- the hilum from below ---------------- */
const CYST: V3[] = wave([[-27, 5, -37], [-23, -3, -30], [-18, -12, -23], [-11, -21, -14]], 0.7, 2), CART: V3[] = wave([[-4, 3, -32], [-11, 6, -31], [-19, 8, -31], [-28, 11, -30]], 0.6, 6), RIGHT: V3[] = [[-1, 6, -37], [-10, 13, -40], [-21, 19, -45], [-35, 26, -54], [-54, 35, -66]], LEFTP: V3[] = [[0, 8, -37], [12, 16, -41], [27, 21, -46], [44, 27, -56]];
function hilum(): FieldSpec {
  const f = porta({ props: [{ id: "tape", name: n("the tape round the pedicle", "肝蒂阻断带"), model: "tape", at: [-2, -10, -31], dir: [-0.1, -0.79, 0.6], up: [0, 0.6, 0.79], size: 23 }] }), L0 = liver({ at: [-4, 60, -14], k: 1, big: 1.1 }), gb = gallbladder([-60, 32, 2], [-27, 7, -38], 11.5), trough = blend(4, tube(RIGHT, 8.4), tube(LEFTP, 7.4)), L = cut(L0, trough, 4);
  const fold = f.volumes.find((v) => v.id === "pedicle")!, web = cut(both(blend(3, capsule([-25, 0, -34], [-10, -16, -20], 8), capsule([-26, 8, -36], [-6, 4, -36], 6.5)), (x, y, z) => z + 17 - 0.3 * (x + 16) + noise3(x / 5, y / 5, z / 5)), union(union(grow(gb, 0.2), grow(fold.solid, 0.2)), union(tube(CYST, 2.6), tube(CART, 1.7))));
  const bed = cut(cut((x, y, z) => gb(x, y, z) - 2.6 - 0.8 * noise3(x / 5, y / 5, z / 5), grow(gb, 0.3)), (x, y, z) => Math.min(L(x, y, z) + 1, 5 - L(x, y, z))), plate = cut(rough(rough((x, y, z) => Math.max(trough(x, y, z) - 2.6 + 0.0026 * (x + 6) ** 2, Math.abs(x + 6) - 44), 1.4, 6, 7), 0.7, 2.6, 3), union(union(grow(tube(RIGHT, 5.2), 0.3), grow(tube(LEFTP, 4.4), 0.3)), union(grow(L, 0.3), grow(fold.solid, 0.2))));
  f.volumes = f.volumes.map((v) => (v.id === "liver" ? { ...v, solid: L, lo: [-118, -4, -108], hi: [98, 96, 14], still: true } : v.id === "gall" ? { ...v, solid: cut(gb, grow(L, -1.5)), lo: [-78, -8, -56], hi: [-10, 50, 20], still: true } : v));
  f.volumes.push(
    { id: "calot", name: n("the fat and peritoneum of Calot's triangle", "胆囊三角脂肪结缔组织"), solid: web, lo: [-36, -26, -54], hi: [8, 20, -6], h: 1.15, loose: true, layers: [{ kind: "omentum", in: patches(9, 0.05, 4) }, { kind: "cobweb" }] },
    { id: "bed", name: n("the loose layer between gallbladder and liver", "胆囊床疏松层"), solid: bed, lo: [-78, -8, -62], hi: [-8, 56, 22], h: 1.4, loose: true, still: true, layers: [{ kind: "adhesion" }] },
    { id: "plate", name: n("the hilar plate, round the sheaths", "肝门板及Glisson鞘周围组织"), solid: plate, lo: [-46, -6, -76], hi: [34, 40, -28], h: 1.35, loose: true, still: true, layers: [{ kind: "cobweb" }] },
  );
  Object.assign(f, scope([12, 0, 62], [-10, 6, -34], 78, [0.1, -0.95, 0.2]));
  f.tubes = [
    { id: "cystic", name: n("the cystic duct", "胆囊管"), kind: "gall", pts: CYST, r: 2.1, flow: "bile" }, { id: "cysticA", name: n("the cystic artery", "胆囊动脉"), kind: "bigArtery", pts: CART, r: 1.2, flow: "artery" },
    { id: "right", name: n("the right pedicle in its sheath", "右肝蒂（Glisson鞘）"), kind: "ligament", pts: RIGHT, r: (u) => 5.4 - 0.8 * u, flow: "artery" }, { id: "leftP", name: n("the left pedicle", "左肝蒂"), kind: "ligament", pts: LEFTP, r: 4.5, flow: "artery", critical: true },
  ];
  f.regions = { ...f.regions,
    calot: { in: "calot", region: () => -9, lo: [-36, -26, -54], hi: [8, 20, -6], name: n("the tissue round cystic duct and artery", "胆囊管及胆囊动脉周围组织") },
    bed: { in: "bed", region: () => -9, lo: [-78, -8, -62], hi: [-8, 56, 22], name: n("the layer between gallbladder and liver", "胆囊与胆囊床之间层面") },
    plate: { in: "plate", region: (x) => x - 8, lo: [-46, -6, -76], hi: [34, 40, -28], name: n("the tissue round the right pedicle, outside its sheath", "右肝蒂鞘外组织") },
  };
  f.margins = [{ id: "bladder", in: "gall", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-52, 22, 4]], name: n("the gallbladder", "胆囊") }];
  f.spots = { ...f.spots, neck: [-26, 6, -28], rightP: mad(RIGHT[2], norm(sub(PORTA.eye, RIGHT[2])), 5), stump: RIGHT[1] };
  return f;
}
/* ---------------- in the cut: both halves apart, the vena cava at the bottom ---------------- */
const gap = (z: number): number => 8 + 0.17 * Math.max(0, z + 74), MID: V3[] = [[20, -40, -8], [17, -24, -22], [14.5, -6, -36], [12.5, 12, -50], [10, 28, -64], [5, 40, -78]];
const EIGHT: V3[] = [[12, 14, -51], [4, 18, -46], [-8, 21, -42], [-22, 24, -40], [-36, 28, -38]], RHV: V3[] = [[-4, 40, -86], [-14, 38, -78], [-26, 36, -73], [-40, 34, -70], [-60, 32, -68]];
const SHORT: V3[][] = [-36, -20, -3, 14].map((y, i): V3[] => [[-6, y, -84], [-13, y + 1, -78 + (i % 2)], [-22, y + 2.5, -75], [-34, y + 3, -73], [-50, y + 4, -72]]), CO = (z: number): number => 0.5 * (z > -45 ? 1 : 0);
function split(): FieldSpec {
  const body = rough(both(ellipsoid([0, 2, -66], [150, 68, 72]), (x, y, z) => -44 + 0.10 * (z + 60) - y), 1.2, 22, 5), wob = (y: number, z: number): number => 1.5 * noise3(y / 13, z / 13, 5) + 0.7 * noise3(y / 4, z / 4, 2);
  const cava = rough(tube([[0, -96, -84], [0, -30, -86], [0, 20, -88], [2, 66, -94]], 12.5), 0.5, 14, 2), mid = tube(MID, 4.6), rightFace = (x: number, y: number, z: number): number => x + gap(z) + wob(y, z), leftFace = (x: number, y: number, z: number): number => gap(z) + wob(z, y) - x;
  const R = cut((x, y, z) => { const a = body(x, y, z), b = rightFace(x, y, z), h = Math.max(7 - Math.abs(a - b), 0) / 7; return Math.max(a, b) + h * h * 1.7; }, grow(cava, 3)), Lf = cut((x, y, z) => { const a = body(x, y, z), b = leftFace(x, y, z), h = Math.max(7 - Math.abs(a - b), 0) / 7; return Math.max(a, b) + h * h * 1.7; }, union(grow(cava, 1), grow(mid, -0.4)));
  const core = cut(rough((x, y, z) => Math.max(Math.abs(x) - gap(z) - 1.5, body(x, y, z) + 1, z + 12 + 5 * noise3(x / 9, y / 9, 1) + 0.0022 * y * y, -73 - z), 1.4, 6, 8), union(union(grow(cava, 1.2), grow(mid, 0.3)), union(grow(tube(EIGHT, 2.5), 0.3), union(grow(tube(RHV, 5.4), 0.3), union(...SHORT.map((q) => tube(q, 2.6)))))));
  const pits = (x: number, y: number, z: number): number => fbm3(x / 3.4, y / 3.4, z / 3.4, 2) * 5 + 1.1, back: Sdf = (x, y, z) => { const h = -97 + 0.011 * Math.max(0, -x - 34) ** 2 + 0.006 * Math.max(0, y - 40) ** 2 - 2 * noise3(x / 20, y / 20, 1); return Math.max((z - h) * 0.8, h - 14 - z); };
  return {
    ...scope([3, 2, 82], [0, 3, -50], 98, [0.1, -0.9, 0.3]),
    volumes: [
      { id: "back", name: n("the back wall", "后腹壁"), solid: back, lo: [-124, -94, -112], hi: [124, 92, -10], h: 3.4, still: true, layers: [{ kind: "fatVeil", in: patches(22, 0, 2) }, { kind: "thinPeritoneum" }] },
      { id: "rightHalf", name: n("the right half of the liver", "右半肝"), solid: R, lo: [-118, -48, -108], hi: [-4, 72, 8], h: 2, critical: true, still: true, layers: [{ kind: "liverRaw", in: (x, y, z) => -rightFace(x, y, z) - 2.4 }, { kind: "hemi-dusk", to: 1.8 }, { kind: "liverRaw" }] },
      { id: "leftHalf", name: n("the left half of the liver", "左半肝"), solid: Lf, lo: [4, -48, -108], hi: [118, 72, 8], h: 2, critical: true, still: true, layers: [{ kind: "liverRaw", in: (x, y, z) => -leftFace(x, y, z) - 2.4 }, { kind: "hepar", to: 1.8 }, { kind: "liverRaw" }] },
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cava, lo: [-16, -92, -108], hi: [18, 68, -70], h: 1.7, critical: true, still: true, layers: [{ kind: "bigVein" }] },
      { id: "core", name: n("the liver still to be cut", "尚未离断的肝实质"), solid: core, lo: [-24, -46, -76], hi: [26, 66, 0], h: 1.6, still: true, layers: [{ kind: "hemi-dusk", in: (x, y, z) => pits(x, y, z) + 0.6 }, { kind: "liverRaw" }] },
    ],
    tubes: [
      { id: "middle", name: n("the middle hepatic vein", "肝中静脉"), kind: "bigVein", pts: MID, r: (u) => 3.4 + 1.6 * u, flow: "vein", critical: true },
      { id: "eight", name: n("the vein of segment eight", "第Ⅷ段肝静脉"), kind: "bigVein", pts: EIGHT, r: 2.3, flow: "vein" },
      { id: "rhv", name: n("the right hepatic vein", "肝右静脉"), kind: "bigVein", pts: RHV, r: 5.2, flow: "vein" },
      ...SHORT.map((q, i) => ({ id: `short${i}`, name: n(`short hepatic vein ${i + 1}, counted from below`, `肝短静脉${i + 1}（自尾侧起）`), kind: "bigVein", pts: q, r: [2.1, 1.7, 2.4, 1.8][i], flow: "vein" as const })),
    ],
    regions: {
      upper: { in: "core", region: (_x, _y, z) => -43 - z, lo: [-24, -46, -46], hi: [26, 66, 0], name: n("the front half of the depth, along the middle hepatic vein", "肝实质浅层，沿肝中静脉") },
      lower: { in: "core", region: (_x, _y, z) => z + 40, lo: [-24, -46, -76], hi: [26, 66, -38], name: n("the deep half, down to the front of the vena cava", "肝实质深层，直至下腔静脉前方") },
    },
    spots: { middleAt: mad(MID[2], [-0.7, 0, 0.7], 4.6), cavaAt: [-2, -14, -73], rhvAt: mad(RHV[2], [0, 0, 1], 5), face: [16, 6, -26] },
    lo: [-104, -88, -104], hi: [104, 84, 50], breathes: [0.1, -0.5, 0.5],
  };
}
/* ---------------- goals ---------------- */
const free = (t: Theatre, id: string): void => { const v = t.field.vols.get(id)!.spec; v.still = v.critical = false; };
const clipCut = (tube: string, a: number, b: number, c: number, o: { first?: Goal["first"]; say?: Goal["say"]; then?: Goal["then"] } = {}): Goal[] => [{ do: "clip", tube, at: [a, b], ...(o.first ? { first: o.first } : {}), ...(o.say ? { say: o.say } : {}) }, { do: "divide", tube, at: c, tool: "robot-scissors", ...(o.then ? { then: o.then } : {}) }];
const hang = (t: Theatre, by: V3): void => { for (const id of ["dusky", "liver"]) t.field.vols.get(id)!.poseGoal = by; };
const fell = (t: Theatre, by: V3): void => { t.field.vols.get("rightHalf")!.poseGoal = by; };
op({
  num: 125, field,
  also: {
    crown, hilum, split,
    skin: () => front({ ports: PORTS, target: [6, 5], size: 240, mini: { at: [0, -62], len: 84, dir: "x", name: ["the cut for the specimen", "取标本切口"] }, extra: { props: [bagOut([0, -62], 74), arm("armC", 0, "the camera arm", "镜头臂", [0.05, -0.9, 0.62], true), arm("armR1", 1, "arm R1", "R1机械臂", [0.5, -0.75, 0.6]), arm("armR2", 2, "arm R2", "R2机械臂", [-0.6, -0.7, 0.6]), arm("armT", 3, "the traction arm", "牵引臂", [0.85, -0.2, 0.62])] } }),
  },
  steps: {
    ports: [
      ...openEntry([12, 14]), ...morePorts(1, 4),
      { do: "place", prop: "armC", tool: "hand", tol: 6, say: n("Dock the robot: the camera arm first", "对接机械臂：先对接镜头臂") }, { do: "place", prop: "armR1", tool: "hand", tol: 6 }, { do: "place", prop: "armR2", tool: "hand", tol: 6 }, { do: "place", prop: "armT", tool: "hand", tol: 6 },
      { do: "look", in: "main", spots: ["tumour", "left", "gall"], say: n("An 11 cm tumour in the right lobe, up to the capsule. Look, do not lean on it", "肝右叶肿瘤约11 cm，已达肝包膜，仅观察，勿按压") },
    ],
    ligaments: [{ do: "eat", region: "falciform", tool: "robot-scissors", share: 0.62, say: n("Divide the round ligament and the falciform ligament", "离断肝圆韧带及镰状韧带") }],
    "second-hilum": [
      { do: "clear", in: "crown", region: "film", tool: "robot-bipolar", share: 0.5 },
      { do: "look", spots: ["right", "groove", "middle"], say: n("Right hepatic vein, the groove beside it, and the root of the middle hepatic vein", "显露肝右静脉、静脉间隙及肝中静脉根部") },
    ],
    cholecystectomy: [
      { do: "clear", in: "hilum", region: "calot", tool: "robot-bipolar", share: 0.55 },
      ...clipCut("cysticA", 0.3, 0.6, 0.45), ...clipCut("cystic", 0.3, 0.62, 0.46),
      { do: "eat", region: "bed", tool: "robot-scissors", share: 0.45, first: (t) => { t.field.vols.get("bed")!.spec.still = false; } },
      { do: "take", margin: "bladder", tool: "robot-grasper", first: (t) => { free(t, "gall"); t.field.trim("cystic", 0, 0.45); t.field.trim("cysticA", 0.46, 1); t.field.show("bed", false); }, say: n("Lift the gallbladder off its bed", "将胆囊自胆囊床取下") },
      { do: "clear", region: "window", tool: "robot-bipolar", share: 0.6 },
      { do: "place", prop: "tape", tool: "robot-grasper", tol: 4, say: n("Bring the tape round behind the ligament: it will close the inflow", "将阻断带绕过肝十二指肠韧带，备行入肝血流阻断") },
    ],
    pedicle: [
      { do: "clear", region: "plate", tool: "robot-bipolar", share: 0.5, first: (t) => { t.field.vols.get("plate")!.spec.still = false; }, say: n("Stay outside the sheath: free the right pedicle from the liver round it", "沿Glisson鞘外分离，游离右肝蒂") },
      { do: "clip", tube: "right", at: [0.34], kind: "clamp", tool: "vessel-clamp", say: n("A trial clamp first, well to the right of the fork", "先行试夹闭，位置远离左右肝蒂分叉") },
      { do: "look", in: "main", spots: ["rightAt", "leftAt"], s: 1, first: (t) => { t.field.show("liver", false); t.field.show("gall", false); t.field.show("dusky"); }, say: n("The right half goes dark. The left keeps its colour: the clamp is on the right pedicle alone", "右半肝变暗，左半肝色泽正常：确认仅阻断右肝蒂") },
      { do: "staple", in: "hilum", tube: "right", at: 0.44, say: n("Now divide it with the stapler", "确认后以切割闭合器离断右肝蒂") },
    ],
    transection: [
      { do: "cut", in: "main", slit: "score", tool: "hook", first: mop, say: n("Mark the line along the change of colour", "沿缺血分界线以电凝标记切线") },
      { do: "place", prop: "loop", tool: "robot-grasper", tol: 6, say: n("Sling the round ligament with a glove-rubber loop: a soft steady pull to her left", "以手套圈悬吊肝圆韧带，向左侧弹性牵引"), then: (t) => hang(t, PULL) },
      { do: "dial", label: n("inflow clamped for, each time", "单次入肝血流阻断时间"), unit: "min", min: 5, max: 40, step: 5, start: 5, ok: [15, 15], on: (t, v) => { if (v > 20) t.field.say({ type: "note", code: "setting" }); } },
      { do: "press", label: n("Tape tight. First clamping, clock running", "收紧阻断带：第1次阻断，开始计时"), cue: "ratchet" },
      { do: "eat", region: "cleft", tool: "harmonic", share: 0.62, first: (t) => { free(t, "dusky"); }, then: (t) => { bleed(t, 45); t.field.vols.get("dusky")!.spec.still = true; } },
      { do: "press", label: n("Tape loose for five minutes, then on again: second clamping", "松开阻断带5分钟后再次收紧：第2次阻断"), cue: "ratchet" },
      { do: "eat", in: "split", region: "upper", tool: "harmonic", share: 0.5, first: (t) => { t.field.vols.get("core")!.spec.still = false; }, then: (t) => bleed(t, 60) },
      { do: "look", spots: ["middleAt"], s: 1.2, say: n("The middle hepatic vein lies bare on the left cut face. It is the guide: keep it whole", "左侧断面显露肝中静脉，沿其引导离断，注意保护") },
      ...clipCut("eight", 0.3, 0.62, 0.46, { say: n("The vein of segment eight crosses to the right: clip it twice and divide", "第Ⅷ段肝静脉跨越断面：两端夹闭后离断") }),
      { do: "press", label: n("Loose for five minutes, then on: third and fourth clampings", "松开5分钟后再阻断：第3、4次阻断"), cue: "ratchet" },
      { do: "eat", region: "lower", tool: "harmonic", share: 0.5, then: (t) => { bleed(t, 70); fell(t, [-13, 0, 5]); } },
      { do: "press", label: n("Tape off", "解除阻断"), cue: "ratchet" }, { do: "seal", tool: "robot-seal" },
      { do: "look", spots: ["cavaAt"], s: 1, say: n("The front of the vena cava", "显露下腔静脉前壁") },
    ],
    "short-hepatic": [
      ...clipCut("short0", 0.2, 0.5, 0.35, { first: mop, say: n("The short veins on the right of the vena cava, from below upwards", "下腔静脉右侧肝短静脉：自尾侧向头侧逐支处理") }), ...clipCut("short1", 0.2, 0.5, 0.35), ...clipCut("short2", 0.2, 0.5, 0.35), ...clipCut("short3", 0.2, 0.5, 0.35, { then: (t) => bleed(t, 25) }),
    ],
    rhv: [
      { do: "hold", at: "rhvAt", tool: "robot-bipolar", s: 1.6, of: n("the root of the right hepatic vein: pass gently round it", "肝右静脉根部：轻柔绕过游离") },
      { do: "staple", tube: "rhv", at: 0.4, say: n("Staple the right hepatic vein. The two halves are apart", "以切割闭合器离断肝右静脉，肝实质离断完成"), then: (t) => { bleed(t, 20); fell(t, [-20, -2, 7]); } },
    ],
    mobilise: [
      { do: "eat", in: "main", region: "triangular", tool: "robot-scissors", share: 0.55, first: (t) => { t.field.vols.get("triangular")!.spec.still = false; }, say: n("The ligaments last: free the right half from the diaphragm", "最后离断右侧肝周韧带，使右半肝完全游离") },
      { do: "take", margin: "half", tool: "robot-grasper", first: (t) => { free(t, "dusky"); const q = t.pieceOf("half"); q.move = [...PULL]; q.goal = [...PULL]; }, say: n("Lift the right half away by its normal liver, with the tumour inside it", "钳夹正常肝组织，将右半肝连同肿瘤完整移开"), then: (t) => { const v = t.field.vols.get("dusky")!.spec; v.critical = true; t.field.show("loop", false); hang(t, [0, 0, 0]); bleed(t, 25); } },
      { do: "seal", in: "split", tool: "robot-seal", first: (t) => { const f = t.field; f.show("rightHalf", false); f.trim("eight", 0.46, 1); f.trim("rhv", 0.41, 1); for (let i = 0; i < 4; i++) f.trim(`short${i}`, 0.35, 1); } }, { do: "hold", at: "face", tool: "robot-seal", s: 2, of: n("the raw surface of the left liver: look for bile and blood, coagulate the points", "左肝断面：检查有无胆漏及渗血，逐点止血") },
      { do: "place", in: "main", prop: "bag", tool: "grasper", tol: 7, then: (t) => t.field.show("bag", false) },
    ],
    fixation: [
      { do: "stitch", slit: "anchor", n: 4, tool: "robot-needle", first: (t) => { t.field.show("falciform", false); t.field.show("again"); }, say: n("Sew the falciform ligament back, so that the left liver cannot twist", "缝合重建镰状韧带，固定左肝，防止扭转") },
      { do: "place", prop: "drain", tool: "robot-grasper", tol: 5 },
    ],
    closure: [
      { do: "press", in: "skin", label: n("Undock: instruments out first, then the arms", "撤离机械臂：先退出器械，再移开机械臂"), then: (t) => { for (const id of ["armC", "armR1", "armR2", "armT"]) t.field.show(id, false); } },
      closeUp([], "main")[0],
      { do: "cut", in: "skin", slit: "mini", first: (t) => t.field.show("trocar4", false) }, { do: "open", slit: "mini" },
      { do: "place", prop: "sack", tool: "hand", tol: 7, say: n("Bring the bag out whole", "完整取出标本袋"), then: (t) => { t.field.show("sack", false); t.field.slit("mini").want = 12; } },
      { do: "hold", at: "mini", tool: "needle", s: 2, of: n("the deep layers of this cut", "取标本切口深层：分层关闭"), then: (t) => { t.field.slit("mini").want = 3; } }, { do: "stitch", slit: "mini", n: 8 },
      ...closeUp(PORTS, "main").slice(1),
    ],
  },
  hazards: { "pedicle-unclamped": { hurts: ["leftP"] }, "hard-traction": { hurts: ["liver", "dusky"], notes: ["over-retract"] } },
  synthetic: ["where the five ports sit in millimetres, camera 8 mm, gas pressure 12 to 14 mmHg", "how the tumour lies in the right lobe and how much of it shows", "one cystic duct and one cystic artery, clipped twice", "the right pedicle divided with a stapler after the trial clamp", "cut opened first from the front, then shown with both halves apart; the clampings are called at four points of the cut", "one vein of segment eight and four short hepatic veins, clipped at both ends", "how the 250 mL of blood loss is spread", "specimen brought out through an 84 mm cut above the pubis (the record gives none)", "four stitches for the falciform ligament, one drain under the raw surface"],
});
