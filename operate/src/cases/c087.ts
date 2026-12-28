/** 087 · The left carotid, the only one that feeds the brain: a coil of artery let out and a hidden aneurysm found in it, blood kept flowing through a shunt, the plaque turned out like a sleeve, the coil cut away and the ends joined straight. */
import type { FieldSpec, TubeSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, Curve, smooth, type V3 } from "../core/vec.ts";
import { laid } from "../fields/lap.ts";
import { lay, mop, wrap } from "../fields/lap2.ts";
import { tieCut } from "../fields/organs.ts";
import { endToEnd, hide, neckOpen, patchy, pour } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

/* ---------------- head to the right, windpipe up the picture ---------------- */
const CCA: V3[] = [[-96, 1, -31], [-62, 0, -28], [-30, 1, -25], [-6, 0, -23], [2, -1, -23]], ECA: V3[] = [[1, 1, -22.5], [10, 8, -21], [24, 17, -21], [44, 23, -25], [70, 27, -31], [96, 29, -36]];
const STEM: V3[] = [[-2, -2, -23], [4, -5, -22.5], [9, -8, -22]], LOOP: V3[] = [[9, -8, -22], [16, -13, -20.5], [25, -16.5, -18.5], [33, -13.5, -16], [33.5, -6, -14.8], [26.5, -2.6, -15.4], [26, 4, -17.4], [33, 6.4, -20], [42, 2, -23]], FAR: V3[] = [[42, 2, -23], [54, -3, -26], [72, -7, -30], [96, -10, -35]], STRAIGHT: V3[] = [[-4, -1, -23], [6, -4, -22.4], [18, -5.5, -21.6], [31, -4, -21.8], [43, -0.4, -23.4], [54, -3, -26]];
const IJV: V3[] = [[-96, -20, -31], [-40, -20, -29], [0, -23, -29], [40, -26, -30], [96, -29, -36]], VAGUS: V3[] = [[-96, -9, -36], [-40, -9, -34], [0, -13, -34], [40, -18, -34], [96, -21, -39]], TWELVE: V3[] = [[80, -24, -28], [62, -13, -22], [53, 1, -18.5], [52, 15, -18], [58, 32, -24]], THY: V3[] = [[5, 5, -21], [0, 14, -19.5], [-14, 21, -22], [-32, 27, -29]], FACIAL: V3[] = [[2, -20, -25], [5, -9, -15], [9, 6, -13], [15, 22, -15], [19, 36, -22]];
const SAC: V3 = [27.4, -11.9, -16.6];
const bulge = (u: number): number => 4.1 + 1.0 * smooth(0.72, 0.94, u);
function carotid(): FieldSpec {
  const f = neckOpen({ w: 134, h: 64, size: 104, see: 100, target: [4, 0, -20] }), fork = blend(3, both(tube(CCA, bulge), (x) => -24 - x), both(tube([...STEM, LOOP[1]], 3.9), (x) => x - 9.5), both(tube(ECA, 2.9), (x) => x - 12)), arteries = union(tube(CCA, bulge), tube(ECA, 2.9), tube([...STEM, ...LOOP.slice(1), ...FAR.slice(1)], 3.2)), cords = union(tube(VAGUS, 1.7), tube(TWELVE, 1.5), tube(IJV, 6.4), tube(THY, 1.5), tube(FACIAL, 2.2));
  const sac = rough(blend(1.2, ellipsoid(SAC, [2.5, 2.2, 2.2]), ellipsoid(add(SAC, [-0.4, -1.8, -0.4]), [1.4, 1.6, 1.5])), 0.2, 2, 3);
  const over = union(grow(arteries, 0.2), grow(f.ground, 0)), w = wrap(union(over, tube(IJV, 6.3)), [-74, -30], [74, 34], 20, { step: 2.4, thick: 2.6, lift: 0.7, soft: 4 });
  const web = cut(rough(blend(4, tube([[14, -8, -19], [24, -9, -16.5], [31, -9, -15.5]], 5.6), tube([[28, 0, -17], [30, 3, -19], [20, 0, -18]], 4.6), tube([[38, -4, -19], [46, 0, -23]], 5)), 1.4, 4.5, 6), union(grow(arteries, 0.25), grow(sac, 0.1), grow(cords, 0.3)));
  const t = (id: string, name: [string, string], kind: string, pts: V3[], r: TubeSpec["r"], flow: TubeSpec["flow"], more: Partial<TubeSpec> = {}): TubeSpec => ({ id, name: n(...name), kind, pts, r, flow, critical: true, moves: 0.35, ...more }), dog = (id: string, name: [string, string], c: V3[], u: number, r: number, size: number) => ({ id, name: n(...name), model: "bulldog", at: add(new Curve(c, 8).at(u), [0, 0, r]), dir: [0, -0.1, 1] as V3, up: [new Curve(c, 8).tangent(u)[1], -new Curve(c, 8).tangent(u)[0], 0] as V3, size });
  const S0 = new Curve(STRAIGHT, 10), ringAt = S0.at(0.5), healed = blend(3, both(tube(CCA, bulge), (x) => -24 - x), both(tube(STRAIGHT, (u) => 4.3 - 1.35 * smooth(0, 0.6, u)), (x) => x - 50), both(tube(ECA, 2.9), (x) => x - 12));
  return {
    ...f.frame,
    volumes: [
      f.wall, f.floor,
      { id: "fork", name: n("the carotid fork", "颈动脉分叉"), solid: fork, lo: [-26, -18, -32], hi: [14, 14, -14], h: 0.62, moves: 0.35, critical: true, still: true, layers: [{ kind: "sc-hardened", in: rough(ellipsoid([0, -2, -21], [12, 6.5, 6]), 2.4, 5, 3) }, { kind: "sc-carotid" }] },
      { id: "healed", name: n("the internal carotid artery, straight", "取直后的颈内动脉"), solid: healed, lo: [-26, -14, -32], hi: [51, 14, -14], h: 0.66, moves: 0.35, critical: true, still: true, hidden: true, layers: [{ kind: "sc-hardened", in: both(rough(ellipsoid([-2, 0, -21], [12, 6.5, 6]), 2.4, 5, 3), (x) => x - 20) }, { kind: "sc-carotid" }] },
      { id: "sac", name: n("the small aneurysm in the coil", "袢内小动脉瘤"), solid: sac, lo: add(SAC, [-4, -5, -4]), hi: add(SAC, [4, 4, 4]), h: 0.35, moves: 0.35, critical: true, still: true, layers: [{ kind: "sc-raw", in: (x, y, z) => 0.5 - 3 * noise3(x / 2, y / 2, z / 2) }, { kind: "sc-carotid" }] },
      { id: "web", name: n("the fibrous tissue that holds the coil", "束缚迂曲袢的纤维组织"), solid: web, lo: [6, -18, -28], hi: [54, 12, -8], h: 0.75, moves: 0.35, layers: [{ kind: "sc-sheath" }] },
      { id: "sheath", name: n("the carotid sheath", "颈动脉鞘"), solid: cut(w.solid, grow(f.ground, -1.2)), lo: [-72, -30, -38], hi: [72, 33, -6], h: 1, moves: 0.35, loose: true, layers: [{ kind: "sc-lardy", in: patchy(9, -0.1, 5) }, { kind: "sc-sheath" }] },
    ],
    tubes: [
      t("cca", ["the common carotid artery", "左颈总动脉"], "sc-carotid", CCA, bulge, "artery"), t("eca", ["the external carotid artery", "左颈外动脉"], "sc-carotid", ECA, (u) => 2.9 - 0.4 * u, "artery"), t("stem", ["the internal carotid artery at the fork", "颈内动脉起始部"], "sc-hardened", STEM, 3.8, "artery"), t("loop", ["the coil of the internal carotid artery", "颈内动脉迂曲袢"], "sc-carotid", LOOP, (u) => 3.1 - 0.9 * Math.exp(-(((u - 0.62) / 0.06) ** 2)), "artery"), t("far", ["the internal carotid artery beyond the coil", "袢远侧颈内动脉"], "sc-carotid", FAR, 2.9, "artery"),
      t("ijv", ["the internal jugular vein", "颈内静脉"], "sc-jugular", IJV, 6, "vein"), t("vagus", ["the vagus nerve", "迷走神经"], "nerve", VAGUS, 1.5, undefined), t("twelve", ["the hypoglossal nerve", "舌下神经"], "nerve", TWELVE, 1.2, undefined), t("thy", ["the superior thyroid artery", "甲状腺上动脉"], "sc-carotid", THY, 1.3, "artery"), t("facial", ["the common facial vein", "面总静脉"], "sc-jugular", FACIAL, 2, "vein", { critical: false }),
    ],
    regions: { sheath: { in: "sheath", region: (x, y) => Math.max(Math.abs(y - 0.02 * x) - 27, Math.abs(x) - 66), lo: [-68, -28, -38], hi: [68, 30, -6], name: n("the sheath over the carotid arteries", "颈动脉表面的动脉鞘") }, web: { in: "web", region: () => -9, lo: [6, -18, -28], hi: [54, 12, -8], name: n("the fibrous tissue in the coil", "迂曲袢间纤维组织") } },
    margins: [{ id: "sac", in: "sac", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [SAC], name: n("the coil with the aneurysm", "带动脉瘤的迂曲动脉段") }],
    props: [
      f.gear, dog("kI", ["the clamp on the internal carotid", "颈内动脉阻断夹"], FAR, 0.42, 3, 17), dog("kC", ["the clamp on the common carotid", "颈总动脉阻断夹"], CCA, 0.42, 4.4, 26), dog("kE", ["the clamp on the external carotid", "颈外动脉阻断夹"], ECA, 0.4, 2.9, 17),
      { id: "shunt", name: n("the shunt, carrying blood to the brain", "转流管（向颅内供血）"), model: "sc-shunt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.5, args: { full: true, along: [[-38, 1, -23], [-24, 1, -20], [-14, 0, -12], [-2, -12, -3], [18, -22, 0], [38, -16, -4], [50, -4, -16], [58, -4, -25], [66, -6, -28]] as V3[] } },
      laid("seam", ["the join, 6-0", "6-0吻合线"], "running", 1.4, Array.from({ length: 7 }, (_, i): V3 => { const a = -1.25 + (i / 6) * 2.5; return add(ringAt, [0.4 * Math.sin(a * 2), Math.sin(a) * 3.35, Math.cos(a) * 3.35]); }), { out: [0, 0, 1], n: 8, gauge: 0.17, mat: "blue" }),
      laid("drain", ["the drain", "引流管"], "line", 1.8, [[-30, 8, -20], [-46, 6, -18], [-60, -8, -8], [-74, -30, 6]], { mat: "white" }),
    ],
    spots: { fork: [2, -2, -17], vagusAt: [-20, -11, -32], twelveAt: [53, 4, -17], coil: [28, -8, -13], sac: add(SAC, [0, 0, 2.2]), icaAt: [58, -4, -23], bed: [0, -4, -26] },
    lo: [-76, -40, -46], hi: [76, 40, 10],
  };
}
/* ---------------- the opened fork, close to ---------------- */
const AX: V3[] = [[-44, 1, -9], [-22, 1, -5], [-6, 0, -3.4], [8, -3, -3.6], [22, -6, -5], [44, -10, -9]], AC = new Curve(AX, 10), wide = (u: number): number => 6.4 + 1.2 * Math.exp(-(((u - 0.42) / 0.12) ** 2)) - 2 * smooth(0.5, 0.78, u);
function opened(): FieldSpec {
  const ext: V3[] = [[-2, 3, -4], [9, 11, -5], [24, 19, -7], [44, 26, -11]], outer = rough(blend(2.4, tube(AX, wide), tube(ext, (u) => 4.7 - 0.8 * u)), 0.15, 5, 2), lumen = union(tube(AX, (u) => wide(u) - 1.2), tube(ext, (u) => 3.6 - 0.8 * u)), wall = cut(outer, lumen), core = rough(cut(both(grow(lumen, -0.1), tube(AX.slice(1, 5), 8)), tube(AX.map((q) => add(q, [0, 1.3, 0.8])), (u) => 1.9 + 1.6 * Math.abs(u - 0.5) * 2)), 0.5, 2.4, 4);
  const at = (u: number): V3 => { const q = AC.at(u); return [q[0], q[1], q[2] + wide(u) - 0.05]; }, line = [0.26, 0.33, 0.4, 0.47, 0.54, 0.6].map(at), far = [0.76, 0.785, 0.81, 0.835].map(at), bed: Sdf = (x, y, z) => (z + 16 - 0.003 * (x * x + y * y) + 1.7 * noise3(x / 9, y / 9, 3) + 0.5 * noise3(x / 3.4, y / 3.4, z / 3.4)) * 0.8;
  const way: V3[] = [AC.at(0.12), AC.at(0.24), add(AC.at(0.33), [0, 0, 5]), [-12, -8, 13], [4, -20, 17], [24, -21, 13], add(AC.at(0.77), [0, -1, 7]), AC.at(0.86), AC.at(0.96)];
  return {
    view: "open", size: 62, camera: { at: [0, -46, 182], target: [0, 0, -3], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1], drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0, 0.12],
    volumes: [
      { id: "wall", name: n("the wall of the carotid", "颈动脉壁"), solid: wall, lo: [-44, -20, -20], hi: [44, 34, 8], h: 0.55, moves: 0.5, layers: [{ kind: "sc-media", in: (x, y, z) => outer(x, y, z) + 0.75 }, { kind: "sc-hardened", in: rough(tube(AX.slice(1, 5), 9), 3, 7, 3) }, { kind: "sc-carotid" }] }, { id: "core", name: n("the plaque", "斑块"), solid: core, lo: [-26, -16, -16], hi: [26, 12, 7], h: 0.5, moves: 0.5, layers: [{ kind: "sc-clotdark", in: rough(ellipsoid([-1, -1, 0], [4, 2.4, 3.5]), 1.2, 2, 2) }, { kind: "sc-plaque" }] },
      { id: "bed", name: n("the tissue behind", "深面组织"), solid: cut(bed, grow(outer, -0.3)), lo: [-68, -46, -26], hi: [68, 46, 4], h: 1.15, still: true, moves: 0.1, layers: [{ kind: "sc-lardy", in: patchy(8, -0.06, 3) }, { kind: "sc-sheath" }] },
    ],
    tubes: [{ id: "vein", name: n("the jugular vein", "颈内静脉"), kind: "sc-jugular", pts: [[-60, -30, -14], [0, -31, -13], [60, -33, -15]], r: 8, flow: "vein", critical: true, moves: 0.2 }],
    slits: [{ id: "low", name: n("the common carotid into the fork", "颈总动脉远端至分叉部前壁"), path: line, out: [0, 0, 1], depth: 2.4, max: 7.5, in: ["wall"], spring: 0.1, thread: "prolene" }, { id: "high", name: n("the internal carotid, past the aneurysm", "动脉瘤远侧颈内动脉前壁"), path: far, out: [0, 0, 1], depth: 2.2, max: 5, in: ["wall"], spring: 0.1, thread: "prolene" }],
    props: [
      { id: "shuntA", name: n("the shunt, its far end in the internal carotid", "转流管（远端置入颈内动脉）"), model: "sc-shunt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.7, args: { a: 0, b: 1, along: [[-34, -30, 24], [-26, -28, 22], [-14, -22, 18], ...way.slice(4)] } }, { id: "shuntB", name: n("the shunt, both ends in place", "双端就位的转流管"), model: "sc-shunt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.7, args: { a: 1, b: 1, full: true, along: way } },
      { id: "back", name: n("blood running back from the brain", "颅内段反流血"), model: "sc-spurt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.7, args: { along: [[3, -34, 21], [3, -37, 20], [3, -40, 12], [3, -41, -2], [2, -41, -9]] as V3[] } },
    ],
    spots: { mouthFar: at(0.8), mouthNear: at(0.36), tap: [2, -33, 21], tapFlow: [3, -40, 6] }, lo: [-50, -44, -20], hi: [50, 38, 34],
  };
}
/* ---------------- the sleeve turned back ---------------- */
function sleeve(): FieldSpec {
  const ax: V3[] = [[-40, 0, -4], [-10, 0, 0], [14, 0, 0], [46, 2, -5]], core = rough(both(cut(tube(ax, (u) => 3.6 + 0.8 * Math.sin(u * 14) * (1 - u) - 3.0 * smooth(0.40, 0.66, u)), tube([[-40, 0, -4], [-10, 0.3, 0.4], [0, 0.3, 0.3]], 1.8)), (x) => Math.max(-17 - x, x - 14)), 0.6, 2.6, 5);
  const rolled = rough(blend(1.6, cut(tube([[0, 0, 0.1], [6, 0, 0.1], [12, 0, 0]], (u) => 7.6 - 0.5 * u), tube([[-4, 0, 0], [14, 0, 0]], (u) => 4.6 - 0.6 * u)), cut(tube([[6, 0, 0], [24, 0.5, -1.6], [46, 2, -5]], (u) => 5.6 - 0.9 * u), tube([[-4, 0, 0], [24, 0.5, -1.6], [47, 2, -5]], (u) => 4.5 - 1 * u))), 0.35, 3, 2), bed: Sdf = (x, y, z) => (z + 13 - 0.004 * (x * x + y * y) + 1.4 * noise3(x / 8, y / 8, 5) + 0.45 * noise3(x / 3, y / 3, z / 3)) * 0.8, blue = rough((x, y, z) => Math.max(Math.abs(z + 8.8 - 0.5 * noise3(x / 8, y / 8, 2)) - 0.35, Math.abs(x + 2) - 27, Math.abs(y) - 15) * 0.9, 0.12, 4, 1);
  const bare = rough(blend(1.2, cut(tube([[-1, 0, 0.1], [7, 0, 0.1], [13, 0, 0]], (u) => 7.4 - 0.6 * u), tube([[-4, 0, 0], [14, 0, 0]], 3.4)), tube([[12, 0, 0], [24, 0.5, -1.6], [46, 2, -5]], (u) => 5.4 - 0.9 * u)), 0.2, 3, 2);
  return {
    view: "open", size: 50, camera: { at: [2, -38, 146], target: [2, 0, -2], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1], drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0, 0.12],
    volumes: [
      { id: "cuff", name: n("the wall of the internal carotid, turned inside out", "外翻的颈内动脉壁"), solid: rolled, lo: [-4, -10, -14], hi: [46, 11, 9], h: 0.42, moves: 0.5, layers: [{ kind: "sc-media", in: (x, _y, _z) => x - 14.4 - 0.8 * noise3(_y, _z, 1) }, { kind: "sc-carotid" }] }, { id: "bare", name: n("the inner face, plaque gone", "斑块剥除后的内面"), solid: bare, lo: [-4, -10, -14], hi: [46, 11, 9], h: 0.42, moves: 0.5, hidden: true, layers: [{ kind: "sc-media", in: (x, y, z) => x - 14.4 - 0.8 * noise3(y, z, 1) }, { kind: "sc-carotid" }] },
      { id: "core", name: n("the plaque", "斑块"), solid: core, lo: [-20, -6, -7], hi: [16, 6, 6], h: 0.34, moves: 0.5, layers: [{ kind: "sc-clotdark", in: rough(ellipsoid([-9, 1, 3], [3.4, 2, 2]), 1, 2, 2) }, { kind: "sc-plaque" }] },
      { id: "blue", name: n("the blue sheet", "蓝色衬垫"), solid: blue, lo: [-31, -17, -11], hi: [27, 17, -6], h: 0.5, moves: 0, still: true, layers: [{ kind: "sc-bluesheet" }] }, { id: "bed", name: n("the tissue behind", "深面组织"), solid: bed, lo: [-56, -38, -22], hi: [58, 38, 4], h: 1, still: true, moves: 0.1, layers: [{ kind: "sc-lardy", in: patchy(8, -0.06, 3) }, { kind: "sc-sheath" }] },
    ],
    tubes: [], slits: [],
    margins: [{ id: "plaque", in: "core", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-6, 0, 0]], name: n("the plaque, 3 cm long", "长约3 cm的斑块") }], regions: { edge: { in: "core", region: (x, y, z) => Math.max(6.4 - x, -Math.hypot(y, z) + 0.4), lo: [6, -6, -7], hi: [16, 6, 6], name: n("the thin far end of the plaque", "斑块远端移行部") } },
    props: [{ id: "through", name: n("the shunt, running on inside", "贯穿其中的转流管"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.35, args: { along: [[-46, -16, 14], [-34, -8, 8], [-22, -1, 1.6], [-8, 0.2, 0.4], [10, 0.1, 0.2]] as V3[], mat: "sc-tubing" }, shown: true }, { id: "red", model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.85, args: { along: [[-46, -16, 14], [-34, -8, 8], [-22, -1, 1.6], [-8, 0.2, 0.4], [10, 0.1, 0.2]] as V3[], mat: "sc-bright" }, shown: true }],
    spots: { end: [11, 0, 7], face: [4, -1, 7.6], face2: [9, 3, 6.4] }, lo: [-50, -30, -18], hi: [50, 30, 22],
  };
}
const join = (): FieldSpec => endToEnd({ r: [4.4, 3.9], kinds: ["sc-hardened", "sc-carotid"], inside: [{ id: "through", name: n("the shunt inside the join", "吻合口内转流管"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.5, args: { along: [[-28, -2, -4], [-14, -1, -1], [0, 0, 0.5], [14, 0.6, -1], [28, 2, -4]] as V3[], mat: "sc-softblue" }, shown: true }], props: [
  { id: "out", name: n("the shunt, coming out", "取出的转流管"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.5, args: { along: [[-6, 0, 0], [-1, 1.4, 2.4], [2, 5, 9], [10, 14, 18], [28, 24, 24]] as V3[], mat: "sc-softblue" } }, { id: "back", name: n("blood running back", "反流血"), model: "sc-spurt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.45, args: { along: [[0.6, 2.6, 2.6], [1.4, 4.6, 4.4], [2.6, 7.6, 2], [3.4, 10, -4], [3.6, 11, -7.4]] as V3[] } },
] });
const top = (x: number, y: number): number => { const jaw = y - 30 + 0.22 * (x - 58), clav = -x - 78; return 13 - 0.0032 * (y + 6) ** 2 - 0.0007 * x * x + 3.4 * Math.exp(-(((y + 15 - 0.02 * x) / 14) ** 2)) + 7 / (1 + Math.exp(-jaw / 4.5)) * smooth(10, 40, x) + 5 / (1 + Math.exp(-clav / 6)) - 1.2 * Math.exp(-(((y - 9) / 8) ** 2)); };
const skin = (): FieldSpec => hide({ top, path: [[-62, -3], [-40, -4], [-18, -5], [4, -6.5], [26, -9], [46, -13], [62, -19]], name: ["the cut along the front edge of the sternomastoid", "胸锁乳突肌前缘切口"], w: 232, h: 156, size: 168, max: 34, spots: { edge: [0, -6, top(0, -6)], jaw: [60, 34, top(60, 34)] }, props: [laid("tail", ["the drain", "引流管"], "line", 1.9, [[-66, -2, 6], [-70, -8, 14], [-80, -22, 16], [-98, -42, 6]], { mat: "white" })] });
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); };
op({
  num: 87, field: carotid, also: { skin, opened, sleeve, join },
  steps: {
    exposure: [
      { do: "cut", in: "skin", slit: "wound", to: 4, say: n("Cut along the front edge of the sternomastoid, curving back below the jaw", "沿左侧胸锁乳突肌前缘切开皮肤，上端转向耳后") }, { do: "cut", slit: "wound", tool: "bovie", say: n("Through fat and platysma", "切开皮下组织与颈阔肌"), then: lost(5) }, { do: "seal" }, { do: "open", slit: "wound" },
      ...tieCut("facial", 0.32, 0.62, { say: n("The common facial vein crosses the fork: tie it twice", "面总静脉跨越分叉处，双重结扎") }).map((g, i) => (i ? g : { ...g, in: "main" })),
      { do: "clear", region: "sheath", tool: "scissors", share: 0.62, say: n("Open the sheath and bare the arteries. Leave the fork alone: loose plaque can fly off", "剪开动脉鞘显露各动脉；分叉部斑块处尽量少触碰"), then: (t) => t.field.show("facial", false) },
      { do: "look", spots: ["vagusAt", "twelveAt"], s: 1.1, say: n("Find both nerves and keep them safe: the vagus behind, the hypoglossal crossing high up", "辨认并保护迷走神经（后方）与舌下神经（高位跨越）") },
    ],
    "loop-release": [
      { do: "eat", region: "web", tool: "scissors", share: 0.68, say: n("Cut the bands between the limbs of the coil, on the tissue and not on the artery", "剪开迂曲袢间束带，紧贴束带而非动脉壁") },
      { do: "look", spots: ["sac", "coil"], s: 1.2, say: n("The loop is free: inside it is an aneurysm under 5 mm that no scan had shown, and a narrow place beside it", "松解后见袢内隐藏一未破裂动脉瘤（最宽处<5 mm，术前影像未显示），并合并狭窄") },
    ],
    shunt: [
      { do: "press", label: n("Heparin into a vein", "静脉推注肝素，全身肝素化"), cue: "click" }, { do: "dial", label: n("minutes to wait before any clamp", "阻断前等待时间"), unit: "min", min: 0, max: 8, step: 1, start: 0, ok: [3, 5] },
      { do: "clip", tube: "far", at: [0.42], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the internal carotid first, high up, so nothing can go to the brain", "首先于高位阻断颈内动脉，防止栓子入颅"), then: (t) => lay(t, "kI") }, { do: "clip", tube: "cca", at: [0.42], kind: "clamp", tool: "vessel-clamp", say: n("Then the common carotid", "再阻断颈总动脉"), then: (t) => lay(t, "kC") }, { do: "clip", tube: "eca", at: [0.4], kind: "clamp", tool: "vessel-clamp", say: n("Then the external", "再阻断颈外动脉"), then: (t) => lay(t, "kE") },
      { do: "cut", in: "opened", slit: "low", tool: "scalpel", say: n("Open the end of the common carotid", "切开颈总动脉远端") }, { do: "cut", slit: "high", tool: "scalpel", say: n("And the internal carotid, past the aneurysm", "切开动脉瘤远侧颈内动脉") }, { do: "open", slit: "low" }, { do: "open", slit: "high" },
      { do: "place", prop: "shuntA", tool: "forceps", tol: 5, say: n("Far end of the shunt into the internal carotid, and fill its balloon", "转流管远端置入颈内动脉，充盈球囊固定") },
      { do: "press", label: n("Open the side arm", "开放T形侧管"), cue: "click" }, { do: "look", spots: ["tap", "tapFlow"], s: 1.3, first: (t) => pour(t, "back"), say: n("Blood runs back from the brain, freely and with no bubbles", "可见颅内段反流血通畅，无气泡、无碎屑") },
      { do: "place", prop: "shuntB", tool: "forceps", tol: 5, first: (t) => { t.field.show("shuntA", false); t.field.show("back", false); }, say: n("Now the near end into the common carotid, balloon up", "再将近端置入颈总动脉，充盈球囊") }, { do: "press", label: n("Side arm shut, common carotid limb open: blood flows to the brain", "关闭侧管，开放颈总动脉端，建立顺行转流"), cue: "tick" },
      { do: "hold", in: "main", at: "icaAt", tool: "sc-doppler", first: (t) => lay(t, "shunt"), s: 1.6, of: n("the internal carotid beyond the shunt: listen for flow", "转流管远侧颈内动脉：探测血流信号"), reads: { label: n("oxygen in the brain, left", "左侧脑氧饱和度"), from: 51, to: 64, unit: "%", digits: 0 } },
    ],
    "eversion-cea": [
      { do: "divide", tube: "stem", at: 0.35, tool: "scissors", first: (t) => { for (const u of [0.12, 0.62]) t.field.close("stem", u, "burnt"); for (const u of [0.02, 0.1, 0.9, 0.98]) t.field.close("loop", u, "burnt"); }, say: n("Cut the internal carotid round, where it leaves the fork", "于分叉处环形离断颈内动脉") },
      { do: "eat", in: "sleeve", region: "edge", tool: "elevator", share: 0.4, say: n("Turn the wall back over itself like a sleeve and part the plaque from it, up to where it thins out", "将动脉壁向远侧外翻，沿中膜平面剥离斑块至其移行变薄处") }, { do: "take", margin: "plaque", tool: "forceps", say: n("It slides out in one cast, 3 cm long", "斑块呈管状完整剥出，长约3 cm"), then: (t) => { t.field.show("cuff", false); t.field.show("bare"); } },
      { do: "wash", at: "face", ml: 30, of: n("heparin saline over the bare inner face", "肝素盐水冲洗内膜剥脱面") }, { do: "look", spots: ["face", "end", "face2"], s: 0.8, say: n("Look for loose threads and for a step at the far end. Smooth", "检查有无游离碎片及远端内膜台阶：光滑平整") },
    ],
    "loop-resection": [
      { do: "divide", in: "main", tube: "loop", at: 0.05, tool: "scissors", say: n("Cut across below the coil", "于迂曲袢近侧横断") }, { do: "divide", tube: "loop", at: 0.95, tool: "scissors", say: n("And above it, past the aneurysm", "于动脉瘤远侧横断") }, { do: "take", margin: "sac", tool: "forceps", say: n("Take the piece out with the aneurysm in it", "切除带动脉瘤的迂曲段"), then: (t) => { for (const q of ["loop", "stem"]) t.field.show(q, false); t.toss("sac"); mop(t); lost(15)(t); } },
      { do: "stitch", in: "join", slit: "ring", n: 8, tool: "needle", say: n("Bring the ends together and sew round with fine polypropylene, inside to outside on the far part", "将两断端无张力对合，细聚丙烯线端端连续吻合，远侧由内向外进针") },
    ],
    "restore-flow": [
      { do: "place", prop: "out", tool: "forceps", tol: 4, first: (t) => t.field.show("through", false), say: n("Before the last stitches: let the balloons down and slip the shunt out", "缝合最后数针前，抽瘪球囊，取出转流管"), then: (t) => t.field.show("out", false) },
      { do: "look", spots: ["gap"], s: 1.1, first: (t) => pour(t, "back"), say: n("Let the internal carotid bleed back for a moment, then the common carotid forward", "短暂松开颈内动脉使其反流，再放颈总动脉血冲出"), then: (t) => t.field.show("back", false) }, { do: "wash", at: "gap", ml: 20, of: n("heparin saline into the gap: every bubble out", "肝素盐水冲洗并充满管腔，排尽气泡") },
      { do: "stitch", slit: "last", n: 3, tool: "needle", say: n("Tie the last stitches down", "完成最后数针并打结") },
      { do: "unclamp", in: "main", tube: "eca", first: (t) => { t.field.show("shunt", false); t.field.show("fork", false); t.field.show("healed"); t.field.trim("far", 0.2, 1); lay(t, "seam"); mop(t); }, then: (t) => t.field.show("kE", false), say: n("The external carotid first", "首先开放颈外动脉") }, { do: "unclamp", tube: "cca", then: (t) => t.field.show("kC", false), say: n("Then the common: whatever is loose goes to the face, not to the brain", "再开放颈总动脉，使残余碎屑或气泡进入颈外动脉") }, { do: "unclamp", tube: "far", then: (t) => { t.field.show("kI", false); lost(10)(t); }, say: n("After ten beats, the internal", "约10次心搏后开放颈内动脉") },
      { do: "hold", at: "icaAt", tool: "sc-doppler", s: 1.8, of: n("the straight internal carotid: flow is brisk and even", "取直后的颈内动脉：血流通畅"), reads: { label: n("oxygen in the brain, left", "左侧脑氧饱和度"), from: 63, to: 70, unit: "%", digits: 0 } },
    ],
    closure: [
      { do: "dry", say: n("Suck the wound dry and wait", "吸净创面并观察") }, { do: "look", spots: ["fork", "bed"], s: 0.8, say: n("The join is dry", "吻合口无渗血") }, { do: "place", prop: "drain", tool: "forceps", tol: 5, say: n("A small drain", "留置细引流管") },
      { do: "stitch", in: "skin", slit: "wound", n: 9, first: (t) => { lay(t, "tail"); t.field.slit("wound").want = 15; }, say: n("Platysma, then the skin", "依次缝合颈阔肌与皮肤") },
    ],
  },
  hazards: { "clamp-without-shunt": { notes: ["setting"] }, "open-shunt-unchecked": {} },
  synthetic: [
    "the way in along the sternomastoid and the tie on the facial vein",
    "3 to 5 minutes between heparin and the first clamp; internal carotid clamped first",
    "two openings for the shunt, one below and one above",
    "oxygen readings of the brain: 51 to 64% as the shunt opens, 70% at the end",
    "20 to 30 mL washes of heparin saline; 6-0 polypropylene for the join",
    "order of release: external, common, then internal after ten beats",
    "a small drain, blood loss of about 50 mL and the layers of the closure",
  ],
});
