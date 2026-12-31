/** 103 · A tumour at the lower back corner of the right parotid gland, taken out by robot through a cut hidden behind the ear and in the hairline: flap raised and held up without gas, great auricular nerve kept, the lobe divided through normal gland, the lowest branch of the facial nerve found by stimulation and freed. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, mad, norm, smooth, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { bar, join, put, ringOf, sheet } from "../view/shape.ts";
import { grid, ripe } from "../fields/bowel.ts";
import { dome, laid, land, patches, scope, wave } from "../fields/lap.ts";
import { froth, mop, wrap } from "../fields/lap2.ts";
import { auricle } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("parotid-lobe", "parotid", { a: [0.40, 0.205, 0.115], b: [0.56, 0.335, 0.205], c: [0.38, 0.04, 0.035], under: [0.75, 0.32, 0.18], pattern: 1, size: 3.6, vessels: 0.8, sheet: 15, relief: [0.24, 0.12, 0.04], rough: 0.36, wet: 1, ooze: 5 });
addTissue("parotid-warthin", "tumour", { a: [0.255, 0.105, 0.080], b: [0.385, 0.190, 0.145], c: [0.42, 0.022, 0.026], under: [0.6, 0.2, 0.14], thin: 0.45, size: 9, vessels: 1, sheet: 11, relief: [0.03, 0.03, 0.01], rough: 0.17, wet: 1, ooze: 5 });
addTissue("parotid-strap", "muscle", { a: [0.225, 0.040, 0.030], b: [0.37, 0.105, 0.072], c: [0.3, 0.015, 0.015], relief: [0.05, 0.13, 0.05], size: 2.1, vessels: 0.5, sheet: 26, wet: 0.9 });
addTissue("parotid-fascia", "fascia", { a: [0.44, 0.245, 0.185], b: [0.57, 0.39, 0.31], c: [0.42, 0.03, 0.03], under: [0.8, 0.4, 0.28], thin: 0.75, size: 4, vessels: 1, sheet: 19, relief: [0.03, 0.06, 0.02], rough: 0.24, wet: 1, ooze: 2 });
addTissue("parotid-flap", "fat", { oil: 0.6, a: [0.42, 0.205, 0.055], b: [0.56, 0.33, 0.105], c: [0.42, 0.03, 0.02], under: [0.8, 0.3, 0.07], pattern: 1, size: 5, vessels: 0.9, sheet: 26, relief: [0.14, 0.08, 0.02], rough: 0.36, wet: 1 });
addTissue("parotid-nerve", "nerve", { a: [0.52, 0.405, 0.275], b: [0.66, 0.545, 0.40], c: [0.46, 0.04, 0.04], under: [0.85, 0.6, 0.4], thin: 0.3, vessels: 0.8, sheet: 7, size: 0.7, relief: [0.03, 0.08, 0.03], rough: 0.24, wet: 1 });
addTissue("parotid-hair", "skin", { a: [0.27, 0.155, 0.110], b: [0.42, 0.265, 0.195], c: [0.10, 0.07, 0.06], size: 0.9, vessels: 0.1, relief: [0.03, 0.05, 0.05], rough: 0.55, wet: 0 });

addTissue("parotid-node", "tumour", { a: [0.36, 0.17, 0.125], b: [0.50, 0.28, 0.215], c: [0.42, 0.03, 0.03], under: [0.7, 0.26, 0.2], thin: 0.4, size: 5, vessels: 1, sheet: 6, relief: [0.05, 0.04, 0.01], rough: 0.22, wet: 1, ooze: 3 });

addTool("harmonic-tip", "harmonic", "Ultrasonic shears", "超声刀", { r: 1.4 });
addTool("maryland", "robot-bipolar", "Maryland bipolar forceps", "马里兰双极钳");
addTool("maryland-hold", "robot-grasper", "Maryland bipolar forceps", "马里兰双极钳", { model: "bipolar" });
addTool("maryland-seal", "robot-seal", "Maryland bipolar forceps", "马里兰双极钳");

/** The blade that holds the flap up, on its bar: S the width of the blade; the blade's edge at the origin, the bar running off along +y. */
addProp("flap-lift", (S, a) => {
  const L = (a.length as number) ?? S * 3, face = (k: number) => sheet((u, v) => { const y = -S * 0.95 + u * S * 1.15, x = (v - 0.5) * S * (1 - 0.22 * smooth(0.25, 0, u)); return [x, y, S * 0.05 * k * 0.6 + S * 0.10 * (2 * v - 1) ** 2 + S * 0.35 * smooth(0.72, 1, u) ** 2]; }, 26, 16);
  return { parts: [{ s: join(face(-1), face(1)), m: "steel" }, { s: bar([[0, S * 0.12, S * 0.3], [0, S * 0.45, S * 0.75], [0, L * 0.5, S * 1.05], [0, L, S * 1.05]], S * 0.075, { seg: 18 }), m: "satin" }, { s: put(ringOf(S * 0.13, S * 0.05, 26), [0, L * 0.42, S * 1.03], [Math.PI / 2, 0, 0]), m: "black" }] };
});
/** Two fine needle electrodes side by side, with their twisted lead. */
addProp("pair-electrode", (S, a) => { const way = (a.way as V3) ?? [S * 4, -S * 3, S]; return { parts: [{ s: join(...[-1, 1].map((k) => bar([[k * S * 0.22, 0, -S * 0.4], [k * S * 0.22, 0, S * 0.35]], S * 0.035, { seg: 8 }))), m: "steel" }, { s: join(...[-1, 1].map((k) => bar([[k * S * 0.22, 0, S * 0.2], [k * S * 0.22, S * 0.04, S * 0.55]], S * 0.10, { seg: 12 }))), m: a.mat === "red" ? "red" : "blue" }, { s: join(...[-1, 1].map((k) => bar(Array.from({ length: 24 }, (_, i): V3 => { const u = i / 23, t = u * 26 + (k > 0 ? Math.PI : 0), w = S * 0.05 * smooth(0, 0.12, u); return [k * S * 0.22 * (1 - smooth(0, 0.12, u)) + way[0] * u + Math.cos(t) * w, S * 0.04 + way[1] * u + Math.sin(t) * w, S * 0.5 + way[2] * Math.sin(u * Math.PI) - S * 0.4 * smooth(0.2, 1, u)]; }), S * 0.032, { seg: 6, rings: 60 }))), m: a.mat === "red" ? "red" : "blue" }] }; });

/* ---------------- the side of the head and neck: face to the right, crown at the top ---------------- */
const EAR0: V3 = [-14, 26, 5], CY = -8;
const top = (x: number, y: number): number => {
  const jaw = y + 26 - 0.42 * Math.max(0, x - 6), neck = smooth(6, -14, jaw), scm = -14 + 0.42 * (20 - y);
  let z = 3 - 0.0019 * (x - 18) ** 2 * (1 - 0.35 * neck) - 0.0009 * (y - 20) ** 2 - 15 * neck + 4.2 * Math.exp(-(((x - 26) / 24) ** 2) - ((y + 12) / 20) ** 2);
  z += 6.5 * Math.exp(-(((x - scm) / 13) ** 2)) * smooth(24, -16, y) - 5 * Math.exp(-(((x + 3) / 7) ** 2) - ((y + 6) / 13) ** 2) + 2.8 * Math.exp(-(((x + 34) / 11) ** 2) - ((y - 14) / 18) ** 2) + 2.6 * Math.exp(-(((x - 2) / 13) ** 2) - ((y + 17) / 12) ** 2);
  return z - 8 * smooth(0.97, 1.05, (Math.abs((x - 4) / 92) ** 5 + Math.abs((y - CY) / 72) ** 5) ** 0.2);
};
const at = (x: number, y: number, by = 0): V3 => [x, y, top(x, y) + by];
const CUTLINE: V3[] = [[-24, 2], [-30, 9], [-36, 16], [-44, 21], [-52, 19], [-57, 11], [-59, -2], [-59, -18], [-57, -36], [-52, -53]].map(([x, y]) => at(x, y));
const hairline = (x: number, y: number): number => x + 52 - 5 * noise3(y / 13, 2, 1) - 22 * smooth(26, 52, y) - 0.0022 * (y + 6) ** 2;
function side(): FieldSpec {
  const ear0 = auricle(), pinna: Sdf = (x, y, z) => ear0(-(x - EAR0[0]), y - EAR0[1], z - top(-14, 26) - 0.5), solid = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - 24) * 0.92, 0.2, 7, 4), far = 150 / (2 * Math.tan((9 * Math.PI) / 180));
  return {
    view: "open", size: 130, camera: { at: [4, CY - far * 0.22, far], target: [4, CY, 0], up: [0, 1, 0], fov: 18 },
    volumes: [
      { id: "skin", name: n("the skin of the cheek and neck", "面颈部皮肤"), solid, lo: [-92, CY - 78, -46], hi: [100, CY + 78, 16], h: 1.5, layers: [{ kind: "parotid-hair", in: (x, y, z) => Math.max(top(x, y) - z - 2, hairline(x, y)) }, { kind: "skin", in: (x, y, z) => top(x, y) - z - 2 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 7 }, { kind: "parotid-strap" }] },
      { id: "pinna", name: n("the ear", "耳廓"), solid: pinna, lo: [-44, -10, -6], hi: [0, 62, 26], h: 0.72, critical: true, layers: [{ kind: "skin" }] },
    ],
    slits: [{ id: "wound", name: n("the cut behind the ear and along the hairline", "耳后发际线切口"), path: CUTLINE, out: [0, 0, 1], depth: 9, max: 17, in: ["skin"], spring: 0.3, thread: "nylon" }],
    props: [
      { id: "eoris", name: n("the electrode in the muscle round the mouth", "口轮匝肌电极"), model: "pair-electrode", at: at(76, -20), dir: [0, 0, 1], up: [0, 1, 0], size: 9, args: { way: [22, -34, 6], mat: "red" } }, { id: "eoculi", name: n("the electrode in the muscle round the eye", "眼轮匝肌电极"), model: "pair-electrode", at: at(72, 40), dir: [0, 0, 1], up: [0, 1, 0], size: 9, args: { way: [28, 16, 6] } },
      { id: "lift", name: n("the retractor that holds the flap up", "皮瓣悬吊拉钩"), model: "flap-lift", at: [-40, -14, 12], dir: norm([-0.55, 0, 0.84]), up: norm([0.84, 0.1, 0.55]), size: 30, args: { length: 150 } },
      ...([["armC", [-52, -10, 16], [-0.86, -0.1, 0.5], true, "the camera arm, in the middle", "镜头臂（居中）"], ["armM", [-52, -38, 14], [-0.74, -0.52, 0.42], false, "the arm with the Maryland forceps", "马里兰双极钳机械臂"], ["armH", [-50, 18, 16], [-0.74, 0.5, 0.45], false, "the arm with the ultrasonic shears", "超声刀机械臂"]] as [string, V3, V3, boolean, string, string][]).map(([id, p, dir, cam, en, zh]): PropSpec => ({ id, name: n(en, zh), model: "robot-arm", at: p, dir: norm(dir), up: [0, 0, 1], size: 38, args: { length: 130, scope: cam } })),
      laid("drain", ["the suction drain", "负压引流管"], "line", 1.7, [at(-66, -56, 6), at(-60, -50, 1.5), at(-54, -42, -2), at(-40, -26, -9), at(-20, -14, -11), at(0, -8, -12)], { mat: "white", stripe: "blue", holes: 9 }),
    ],
    spots: { flap: at(-46, -12, -2), deep: at(-44, -8, -6), cheek: at(24, -10), lump: at(2, -17), wound: at(-54, 0) },
    lo: [-90, CY - 76, -28], hi: [98, CY + 76, 30], drape: { shape: "slot", w: 176, h: 136, z: 0 }, breathes: [0, 0, 0.2],
  };
}
/* ---------------- under the flap: the ear is above, the back of the neck to the left, the face to the right ---------------- */
const EYE: V3 = [-14, -16, 64], TO: V3 = [5, -2, -16], C: V3 = [5, -13, -13];
const TUM = rough(blend(7, ellipsoid(C, [15, 17.5, 13.5]), ellipsoid(add(C, [4, 5, -1]), [12.5, 12.5, 12.5])), 0.5, 11, 3), NODE = rough(ellipsoid([-6, -36, -11], [5.2, 7, 4.2]), 0.4, 5, 2);
const GAN: V3[] = [[-50, -30, -14], [-38, -22, -3.5], [-26, -10, 0.6], [-17, 4, 0], [-11, 18, -2.5]], MIDB: V3[] = [[-17, 4, 0], [-12, 14, -1], [-4, 27, -4], [3, 42, -8]], POST: V3[] = [[-20, -1, 0.4], [-20, 12, -0.6], [-23, 26, -3], [-27, 42, -8]];
const MARG: V3[] = wave([[2, 26, -27], [4, 12, -26.5], [7, -2, -27], [13, -16, -25.5], [24, -28, -21], [38, -35, -17], [54, -38, -16]], 0.5, 3), RMV: V3[] = [[7, 34, -33], [8, 14, -32.5], [8, -6, -32.5], [4, -26, -31], [-2, -48, -28]], EJV: V3[] = [[-4, -34, -17], [-14, -44, -5], [-24, -58, -2], [-30, -74, -4]];
function field(): FieldSpec {
  const d = dome({ c: [2, -4, 22], r: [82, 70, 62], lo: [-84, -78, -46], hi: [88, 70, 56], h: 2.4, thick: 7, still: true });
  const scm = rough((x, y, z) => { const u = clamp((56 - y) / 130, 0, 1), cx = -40 + 30 * u + 4 * Math.sin(u * 3), w = 19 + 2 * Math.sin(u * 4), a = (x - cx) / w, b = (z + 15 - 1.5 * Math.sin(u * 3)) / 13; return (Math.sqrt(a * a + b * b) - 1) * 11.5; }, 0.7, 7, 4);
  const gland0 = rough(rough(blend(9, ellipsoid([22, 14, -18], [27, 32, 13]), ellipsoid([12, -6, -17], [18, 22, 12]), ellipsoid([40, 6, -20], [20, 22, 9])), 2, 8, 5), 0.8, 3.4, 2), masseter = rough(ellipsoid([48, -18, -33], [30, 34, 11]), 0.7, 5, 7), digastric = tube([[-14, 24, -34], [2, -18, -36], [24, -46, -30], [52, -56, -26]], 6.5);
  const keep = union(tube(MARG, 1.5), tube(RMV, 3.8)), near = (k: number): Sdf => (x, y, z) => TUM(x, y, z) - k, deepAt = (x: number, y: number): number => -23.5 + 0.03 * (x - 5) ** 2 * 0.1;
  const G0 = grid(both(gland0, (x, y, z) => -scm(x, y, z) + 0.6), [-14, -36, -36], [66, 52, 4], 1.7), T = grid(TUM, [-28, -48, -44], [40, 24, 16], 1.5);
  const gland = cut(G0, union(grow(T, 8.4), keep)), cuff = both(cut(G0, grow(T, 0.25)), (x, y, z) => Math.max(T(x, y, z) - 4.6, deepAt(x, y) - z)), seam = both(cut(G0, keep), (x, y, z) => Math.max(T(x, y, z) - 8.8, 4.1 - T(x, y, z), deepAt(x, y) - 1 - z));
  const floor: Sdf = blend(5, (x, y, z) => (z + 39 + 0.004 * x * x + 2 * noise3(x / 12, y / 12, 4)) * 0.85, digastric), over = union(union(scm, G0), union(T, union(NODE, masseter)));
  const W = wrap(over, [-54, -66], [66, 50], 14, { step: 2.4, thick: 1.9, lift: 0.5, soft: 7 }), sheetS: Sdf = cut(W.solid, union(...[GAN, MIDB, POST].map((q) => tube(q, 1.9)))), F = grid(sheetS, [-54, -66, -34], [66, 50, 14], 1.5);
  const deepWeb = cut(froth((x, y, z) => Math.max(T(x, y, z) - 7, -T(x, y, z) + 0.4, z - deepAt(x, y) + 0.4, -31 - z), -0.05, [3.4, 3.4, 3.4], 6), keep), groove = cut(froth((x, y, z) => Math.max(T(x, y, z) - 5, 0.4 - T(x, y, z), scm(x, y, z) - 5, 0.4 - scm(x, y, z), NODE(x, y, z) < 0.4 ? 1 : -9, -26 - z), -0.06, [3.6, 3.6, 3.6], 2), union(tube(EJV, 2.8), keep));
  const last = rough(both(tube([[25, -9, -12], [28, 0, -13], [26, 9, -14]], 6), (x, y, z) => Math.max(1 - T(x, y, z), deepAt(x, y) - z)), 1, 4, 3);
  const nerveFat = cut(rough(union(...[GAN, MIDB, POST].map((q) => tube(q.map((p): V3 => [p[0], p[1], p[2] - 0.2]), 3))), 0.9, 4, 3), union(union(...[GAN, MIDB, POST].map((q) => tube(q, 1.45))), grow(scm, 0.1)));
  const cord = tube(MARG, 0.1);
  const reg = (id: string, v: VolSpec, f: Sdf, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: v.id, region: f, lo: v.lo, hi: v.hi, name: n(...name) } });
  const V: Record<string, VolSpec> = {
    fascia: { id: "fascia", name: n("the fascia over gland and muscle", "腮腺咬肌筋膜"), solid: F, lo: [-52, -64, -32], hi: [64, 48, 12], h: 1.3, layers: [{ kind: "parotid-flap", in: patches(15, 0.24, 5) }, { kind: "parotid-fascia" }] },
    sleeve: { id: "sleeve", name: n("the tissue round the great auricular nerve", "耳大神经周围组织"), solid: nerveFat, lo: [-54, -36, -20], hi: [8, 48, 6], h: 0.95, loose: true, still: true, layers: [{ kind: "parotid-flap", in: patches(8, 0.0, 2) }, { kind: "cobweb" }] },
    groove: { id: "groove", name: n("the loose tissue between tumour and muscle", "肿瘤与胸锁乳突肌间疏松组织"), solid: groove, lo: [-24, -42, -28], hi: [16, 16, 4], h: 1.05, loose: true, still: true, layers: [{ kind: "cobweb" }] },
    seam: { id: "seam", name: n("normal gland round the tumour", "肿瘤旁正常腺体"), solid: seam, lo: [-20, -40, -28], hi: [32, 18, 2], h: 1, still: true, layers: [{ kind: "parotid-lobe" }] },
    deep: { id: "deep", name: n("the loose tissue deep to the tumour", "肿瘤深面疏松组织"), solid: deepWeb, lo: [-18, -40, -34], hi: [30, 14, -20], h: 1, loose: true, still: true, layers: [{ kind: "cobweb" }] },
    last: { id: "last", name: n("the last of the gland in front", "肿瘤前方残余腺体"), solid: last, lo: [10, -34, -26], hi: [38, 12, -4], h: 1.1, still: true, layers: [{ kind: "parotid-lobe" }] },
  };
  return {
    ...scope(EYE, TO, 74, [0.1, -0.85, 0.5]),
    volumes: [
      { ...d.spec, name: n("the raised flap and the walls of the space", "掀起的皮瓣及腔壁"), critical: true, layers: [{ kind: "parotid-strap", in: (x, y, z) => fbm3(x / 26 + 2, y / 9, z / 22, 2) * 20 - 3 }, { kind: "parotid-flap" }] },
      { id: "floor", name: n("the deep muscles of the neck", "颈深部肌肉"), solid: cut(floor, keep), lo: [-78, -70, -48], hi: [84, 62, -22], h: 2, critical: true, still: true, layers: [{ kind: "parotid-fascia", in: patches(14, 0.05, 3) }, { kind: "parotid-strap" }] },
      { id: "scm", name: n("the sternocleidomastoid muscle", "胸锁乳突肌"), solid: scm, lo: [-60, -76, -34], hi: [22, 62, 4], h: 1.6, critical: true, still: true, layers: [{ kind: "parotid-fascia", in: patches(17, 0.2, 9) }, { kind: "parotid-strap" }] },
      { id: "masseter", name: n("the masseter muscle", "咬肌"), solid: masseter, lo: [12, -54, -42], hi: [78, 22, -10], h: 1.8, critical: true, still: true, layers: [{ kind: "parotid-strap" }] },
      { id: "gland", name: n("the parotid gland that stays", "保留的腮腺"), solid: gland, lo: [-12, -34, -34], hi: [64, 50, 2], h: 1.25, critical: true, still: true, layers: [{ kind: "parotid-lobe" }] },
      { id: "cuff", name: n("the cuff of gland on the tumour", "肿瘤旁腺体袖"), solid: cuff, lo: [-18, -38, -28], hi: [28, 14, 4], h: 1, still: true, layers: [{ kind: "parotid-lobe" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: T, lo: [-13, -34, -30], hi: [24, 8, 4], h: 1, critical: true, still: true, layers: [{ kind: "parotid-warthin" }] },
      { id: "node", name: n("the lymph node beside it", "邻近淋巴结"), solid: NODE, lo: [-13, -45, -17], hi: [1, -27, -5], h: 0.7, still: true, layers: [{ kind: "parotid-node" }] },
      ...Object.values(V),
    ],
    tubes: [
      { id: "trunk", name: n("the great auricular nerve", "耳大神经主干"), kind: "parotid-nerve", pts: GAN, r: (u) => 1.15 - 0.25 * smooth(0.7, 1, u), critical: true }, { id: "middle", name: n("its middle branch", "耳大神经中支"), kind: "parotid-nerve", pts: MIDB, r: 0.95, critical: true }, { id: "posterior", name: n("its posterior branch", "耳大神经后支"), kind: "parotid-nerve", pts: POST, r: 0.9, critical: true },
      { id: "marginal", name: n("the marginal mandibular branch of the facial nerve", "面神经下颌缘支"), kind: "parotid-nerve", pts: MARG, r: 0.95, critical: true },
      { id: "rmv", name: n("the retromandibular vein", "下颌后静脉"), kind: "bigVein", pts: RMV, r: 3, flow: "vein", critical: true }, { id: "ejv", name: n("the external jugular vein", "颈外静脉"), kind: "bigVein", pts: EJV, r: 2.2, flow: "vein", critical: true },
    ],
    regions: {
      ...reg("border", V.fascia, (x, y, z) => Math.max(5.5 - tube(GAN, 0.1)(x, y, z), Math.abs(x + 15 - 0.10 * (y + 10)) - 8.5 - 1.5 * noise3(y / 6, 1, 1), Math.abs(y + 2) - 33), ["the fascia along the front edge of the muscle", "胸锁乳突肌前缘处的腮腺咬肌筋膜"]),
      ...reg("cover", V.fascia, (x, y) => Math.max(Math.hypot((x - 8) / 21, (y + 14) / 27) * 21 - 21 + 1.6 * noise3(x / 6, y / 6, 2), -9 - 0.1 * (y + 10) - x), ["the fascia over the tumour", "肿瘤表面筋膜"]),
      ...reg("sleeve", V.sleeve, () => -9, ["the tissue round the nerve and its branches", "耳大神经及分支周围组织"]), ...reg("groove", V.groove, () => -9, ["the groove between tumour and muscle", "肿瘤与胸锁乳突肌之间间隙"]),
      ...reg("seam", V.seam, (x, y, z) => Math.max(8.5 - cord(x, y, z), -19 - z), ["normal gland above and in front of the tumour", "肿瘤上缘及前方正常腺体"]), ...reg("deep", V.deep, () => -9, ["the tissue deep to the tumour, over nerve and vein", "肿瘤深面、神经及静脉表面组织"]), ...reg("last", V.last, (x, y, z) => 9 - cord(x, y, z), ["the last bridge of gland in front", "前方残余腺体"]),
    },
    margins: ([["whole", "tumour", C, "the tumour in its cuff of gland", "肿瘤及周围腺体"], ["rimmed", "cuff", [8, 2, -6], "the cuff of gland", "腺体袖"], ["nodeout", "node", [-6, -36, -8], "the lymph node", "淋巴结"]] as [string, string, V3, string, string][]).map(([id, vol, p, en, zh]) => ({ id, in: vol, region: () => -9, lo: [0, 0, 0] as V3, hi: [1, 1, 1] as V3, along: [p], name: n(en, zh) })),
    props: [{ id: "blade", name: n("the retractor blade under the flap", "皮瓣下拉钩叶片"), model: "flap-lift", at: [40, 26, 22], dir: norm([-0.5, -0.45, -0.75]), up: norm([0.6, 0.55, -0.5]), size: 34, args: { length: 90 }, shown: true }, { id: "sackA", name: n("the small specimen bag", "标本袋"), model: "sack", at: [2, -8, 16], dir: [0, 0, 1], up: [0, 1, 0], size: 26 }],
    spots: { nerveAt: mad(GAN[2], [0, 0, 1], 1.4), midAt: MIDB[2], postAt: POST[2], tumourAt: land(TUM, [2, -14, 40], [0, 0, -1]), nodeAt: [-6, -36, -7], stim: mad(MARG[3], [0, 0, 1], 0.9), cross: mad(MARG[2], [0, 0, 1], 1), bed: [6, -12, -26], line: land(seam, [4, 12, 40], [0, 0, -1]) },
    lo: [-74, -68, -42], hi: [78, 60, 48], breathes: [0, 0.1, 0.2],
  };
}
/* ---------------- goals ---------------- */
const free = (t: Theatre, ...ids: string[]): void => { for (const id of ids) { const v = t.field.vols.get(id)!.spec; v.still = v.critical = false; } };
const lift = (t: Theatre, by: V3): void => { for (const id of ["tumour", "cuff", "node"]) t.field.vols.get(id)!.poseGoal = by; };
const UP: V3 = [25, 10, 16], ARMS = ["armC", "armM", "armH"];
const hold = (id: string, t: Theatre): void => { const q = t.pieceOf(id); q.move = [...UP]; q.goal = [...UP]; };
op({
  num: 103, field, also: { side },
  steps: {
    "nerve-monitor": [
      { do: "place", in: "side", prop: "eoculi", tool: "hand", tol: 5, say: n("Needle electrodes in the muscle round the eye", "于眼轮匝肌置入针电极") }, { do: "place", prop: "eoris", tool: "hand", tol: 5, say: n("And in the muscle round the mouth", "于口轮匝肌置入针电极") },
      { do: "press", label: n("Monitor on: every channel shows a quiet baseline", "接通监测仪：各通道基线平稳") },
    ],
    flap: [
      { do: "cut", slit: "wound", to: 2.4, say: n("Cut in the crease behind the ear, over, and down along the hairline", "沿耳后沟转向发际线切开皮肤") }, { do: "cut", slit: "wound", tool: "bovie", say: n("Through fat, down to the surface of the muscle", "切开皮下组织至胸锁乳突肌表面") }, { do: "seal" },
      { do: "open", slit: "wound", say: n("Lift the front edge and raise the flap forwards on the muscle, under your own eyes", "提起前缘，直视下于胸锁乳突肌表面向前掀起皮瓣") },
      { do: "hold", at: "deep", tool: "metzenbaum", s: 2.2, of: n("the plane on the muscle: go on forwards to the back of the gland", "胸锁乳突肌表面层面：继续向前分离至腮腺后缘") },
    ],
    retractor: [{ do: "place", prop: "lift", tool: "hand", tol: 7, say: n("Set the retractor under the flap and fix it: a space with no gas", "置入专用拉钩悬吊皮瓣并固定，建立免充气腔隙") }],
    docking: [
      { do: "place", prop: "armC", tool: "hand", tol: 6, say: n("Camera in the middle", "镜头臂居中") }, { do: "place", prop: "armM", tool: "hand", tol: 6, say: n("Maryland forceps below it, about 30 degrees off", "马里兰双极钳位于下方，与镜头约成30°") }, { do: "place", prop: "armH", tool: "hand", tol: 6, say: n("Shears on the other side, the same angle", "超声刀位于另一侧，角度相同") },
      { do: "look", in: "main", spots: ["nerveAt", "tumourAt"], say: n("Both tips on the screen. From now on head and table stay still", "两器械尖端均在视野内。此后头部与手术床不可移动") },
    ],
    "great-auricular": [
      { do: "eat", region: "border", tool: "harmonic-tip", share: 0.5 },
      { do: "clear", region: "sleeve", tool: "maryland", share: 0.45, first: ripe("sleeve") },
      { do: "look", spots: ["nerveAt", "midAt", "postAt"], say: n("Trunk, middle branch, posterior branch: all three stay", "主干、中支、后支均完整保留") },
    ],
    "expose-tumour": [
      { do: "eat", region: "cover", tool: "harmonic-tip", share: 0.5 },
      { do: "clear", region: "groove", tool: "maryland", share: 0.42, first: ripe("groove") },
      { do: "hold", at: "tumourAt", tool: "maryland-hold", s: 1.3, of: n("the tumour, closed tips, do not grip it: smooth, whole, it moves. 3.0 by 3.5 cm", "肿瘤（钳尖闭合轻推，勿钳夹）：包膜光滑完整，活动度好，约3.0 cm×3.5 cm") }, { do: "look", spots: ["nodeAt"], s: 0.8, say: n("A lymph node of the lower pole lies beside it", "旁见腮腺下极淋巴结") },
    ],
    "superficial-lobe": [
      { do: "hold", at: "line", tool: "stimulator", s: 1.4, of: n("the gland along the line you mean to cut: touch it with the stimulating forceps first", "拟切开线上的腺体：先用神经监测钳轻触"), reads: { label: n("Orbicularis oris", "口轮匝肌"), from: 0, to: 0, unit: "µV", digits: 0 } },
      { do: "eat", region: "seam", tool: "harmonic", share: 0.45, first: ripe("seam"), say: n("No answer from the face, so no nerve is seen or heard on this line. Divide the lobe slowly, through normal gland, a few millimetres off the tumour, and stop at any pale cord", "面部无反应，此线上未发现神经。以超声刀距肿瘤数毫米于正常腺体内缓慢离断浅叶，遇白色条索即停"), then: (t) => { t.field.vols.get("seam")!.spec.still = true; lift(t, [5, 3, 4]); } }],
    "facial-nerve": [
      { do: "hold", at: "tumourAt", tool: "maryland-hold", s: 1.2, of: n("the cuff of gland, not the tumour: draw it forwards and up", "腺体袖（勿钳夹肿瘤）：向前上方牵引"), then: (t) => { lift(t, UP); t.field.show("seam", false); } },
      { do: "clear", region: "deep", tool: "maryland", share: 0.36, first: ripe("deep"), say: n("Spread gently in the line of the nerve. No shears here", "沿神经走行方向以马里兰钳轻柔分离，此处禁用超声刀") },
      { do: "hold", at: "stim", tool: "stimulator", s: 1.8, of: n("the pale cord that crosses the vein: touch it lightly with the stimulating forceps", "跨越下颌后静脉的条索：以神经监测钳轻触"), reads: { label: n("Orbicularis oris", "口轮匝肌"), from: 0, to: 310, unit: "µV", digits: 0 } },
      { do: "look", spots: ["cross", "stim"], s: 1, say: n("The mouth answers. It is the marginal mandibular branch: keep it", "口轮匝肌有反应，确认为面神经下颌缘支，予以保护") },
    ],
    excision: [
      { do: "eat", region: "last", tool: "harmonic", share: 0.36, first: ripe("last"), say: n("Last bridge of gland in front, well away from the nerve", "离断前方残余腺体，远离神经") },
      { do: "take", margin: "whole", tool: "forceps", first: (t) => { free(t, "tumour", "cuff", "node"); for (const id of ["whole", "rimmed", "nodeout"]) hold(id, t); }, say: n("Out whole, with its cuff of gland", "完整取出肿瘤及部分浅叶"), then: (t) => { t.toss("rimmed"); t.toss("nodeout"); t.field.show("last", false); } },
      { do: "press", label: n("Frozen section: Warthin tumour", "术中冰冻：腮腺Warthin瘤") },
    ],
    undock: [
      { do: "seal", tool: "maryland-seal" }, { do: "wash", at: "bed", ml: 200, of: n("the space with saline", "以生理盐水冲洗术腔") }, { do: "dry" },
      { do: "look", spots: ["bed", "stim", "nerveAt"], say: n("Dry. Both nerves whole", "无活动性出血，两神经完整") },
      { do: "hold", at: "stim", tool: "stimulator", s: 1.2, of: n("the marginal mandibular branch once more, before the arms leave: the mouth still answers", "撤机前再次轻触下颌缘支：口轮匝肌仍有反应"), reads: { label: n("Orbicularis oris", "口轮匝肌"), from: 0, to: 310, unit: "µV", digits: 0 } },
      { do: "press", in: "side", label: n("Instruments out first, then the arms, then the retractor", "先退出器械，再撤离机械臂，最后取出拉钩"), then: (t) => { for (const id of [...ARMS, "lift"]) t.field.show(id, false); } },
    ],
    closure: [
      { do: "place", prop: "drain", tool: "forceps", tol: 5, say: n("A suction drain into the space, out behind the hairline", "术腔置负压引流管，自发际内引出") },
      { do: "hold", at: "wound", tool: "needle", s: 2, first: mop, of: n("the deep layer of the flap", "皮瓣深层：分层缝合"), then: (t) => { t.field.slit("wound").want = 3; } }, { do: "stitch", slit: "wound", n: 12 },
      { do: "press", label: n("Electrodes out", "取出针电极"), then: (t) => { t.field.show("eoris", false); t.field.show("eoculi", false); } },
    ],
  },
  hazards: { "shears-on-nerve": { hurts: ["marginal", "trunk", "middle", "posterior"] } },
  synthetic: ["electrodes in two muscles only; the reading of 310 microvolts", "the gland tested with the stimulator before the lobe is divided, and the nerve tested again before undocking", "length and exact line of the cut", "how the great auricular nerve and its branches cross the muscle, and where the external jugular vein lies", "the cuff of gland, about 5 mm", "that the lymph node beside the tumour comes out with it", "the course of the nerve over the vein is drawn from anatomy", "200 mL of saline; where the drain lies; twelve skin stitches", "moving the docked patient cannot be acted out here: it is said when the robot is docked"],
});
