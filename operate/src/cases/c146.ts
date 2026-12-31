/** 146 · A solid sellar haemangioblastoma by the Dolenc way: clinoid drilled off outside the dura, cavernous carotid shown for control, fissure split, distal ring opened, feeders cut one by one, the big draining vein last, the tumour out whole. */
import type { FieldSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { smooth, type V3 } from "../core/vec.ts";
import { bay, BONE, boneBack, boreHoles, closeScalp, cortex, cutFeeder, dome, Folds, lidded, meningeal, openDura, pane, pial, PIA, platesAt, seam, show, spill, turnScalp, vault, type Bay, type P2, type Vault } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("angioma", "vascularTumour", { a: [0.27, 0.022, 0.018], b: [0.46, 0.085, 0.048], c: [0.17, 0.006, 0.016], under: [0.85, 0.16, 0.06], thin: 0.4, pattern: 1, size: 4.2, vessels: 1, sheet: 9, relief: [0.15, 0.09, 0.02], rough: 0.24, wet: 1, ooze: 14 });
addTissue("optic", "nerve", { a: [0.50, 0.42, 0.33], b: [0.63, 0.56, 0.46], c: [0.40, 0.03, 0.03], vessels: 0.9, sheet: 7, size: 0.7, relief: [0.02, 0.05, 0.02], rough: 0.26, wet: 1, hard: "soft" });
addTissue("nerve-veil", "cyst", { a: [0.44, 0.35, 0.25], b: [0.58, 0.49, 0.36], c: [0.34, 0.05, 0.06], under: [0.5, 0.3, 0.3], thin: 0.5, vessels: 0.7, sheet: 9, relief: [0.03, 0.03, 0.01], rough: 0.22, wet: 1, ooze: 1 });
addTissue("inner-layer", "cyst", { a: [0.22, 0.14, 0.20], b: [0.40, 0.29, 0.34], c: [0.20, 0.02, 0.07], under: [0.4, 0.2, 0.4], thin: 0.8, vessels: 0.9, sheet: 9, relief: [0.04, 0.03, 0.01], rough: 0.22, wet: 1, ooze: 2 });
addTissue("fissure-web", "cyst", { a: [0.46, 0.36, 0.33], b: [0.60, 0.51, 0.47], c: [0.42, 0.03, 0.03], under: [0.6, 0.6, 0.7], thin: 0.9, vessels: 0.7, sheet: 10, pattern: 2, size: 1.1, relief: [0.03, 0.07, 0.03], rough: 0.18, wet: 1, ooze: 0.2 });

/* ---------------- the temple: right side, crown up, face to the right ---------------- */
const D = dome(66, 78), W = 62, H = 52, win = pane(W, H, [2, 0], 2.7), hole = (a: number): P2 => { const t = (a * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c / (W / 2)) ** 2.7 + Math.abs(s / (H / 2)) ** 2.7) ** (-1 / 2.7) - 1; return [2 + c * r, s * r]; };
const V: Vault = {
  D, win, box: { w: W, h: H, c: [2, 0] }, size: 142, view: { w: 164, h: 128 },
  cut: [[-20, -57], [-37, -36], [-41, -6], [-27, 24], [4, 41], [38, 36], [58, 18], [68, -3]], base: [[-20, -57], [68, -3]], hinge: 16, holes: [hole(22), hole(140), hole(238)],
  muscle: { thick: (x, y) => Math.min(6, 0.42 * (20 - y - 0.010 * (x - 2) ** 2)), fibre: [0.3, 1, 0] },
  sutures: [[[-36, 60], [-20, 34], [-10, 14], [-4, 2]], [[-4, 2], [-30, -4], [-52, -20]], [[-4, 2], [18, 2], [36, 10]]],
  flapName: n("the frontotemporal scalp flap", "额颞头皮瓣"),
  regions: { muscle: { in: "muscle", region: (x, y) => Math.max(win(x, y) - 7, 4 + 0.523 * (x + 20) - 0.852 * (y + 57)), lo: [-40, -42, -36], hi: [44, 36, 8], name: n("the pterion under the temporal muscle", "颞肌深面的翼点") } },
  tubes: meningeal(D, [{ p: [[-2, -36], [-4, -20], [2, -4], [8, 10], [4, 30]], r: 1.0 }, { p: [[-4, -20], [-18, -6], [-28, 10]], r: 0.7 }], BONE + 0.75),
  props: platesAt(D, [{ p: hole(22), a: 0.4, round: true }, { p: hole(140), a: 2.4, round: true }, { p: hole(238), a: 4.1, round: true }], 15),
};

/* ---------------- outside the dura, along the sphenoid ridge: front to the right, crown up, depth away from the eye ---------------- */
type F2 = (x: number, y: number) => number;
const lobeTop = (x: number, z: number): number => 13.5 - 0.10 * z + 1.2 * noise3(x / 13, z / 13, 2) - 0.004 * x * x, lobeLow = (x: number, z: number): number => -15 + 0.12 * z + 1.2 * noise3(x / 13, z / 13, 7) + 0.004 * x * x;
const lens3 = (size: number, at: V3, lean: [number, number] = [0.04, 0.10]): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "micro", size, camera: { at: [at[0] - size * 3.1 * lean[0], at[1] - size * 3.1 * lean[1], at[2] + size * 3.1], target: at, up: [0, 1, 0], fov: 14.4 } });
const OPT: V3[] = [[-16, 9, -13], [-7, 8.6, -9], [2, 7.6, -7.4], [11, 6.2, -6.6], [21, 4.8, -6], [30, 4, -6]], CAR: V3[] = [[24, -9, -20], [18, -8, -14.5], [12, -4.6, -10.4], [5, -1.6, -8.6], [-2, -1.2, -7.6], [-10, -0.6, -9], [-18, 3, -12]];
const clinoid = blend(3, capsule([22, 0.4, -1.4], [4, -0.6, -2.4], 5.2, 4), capsule([4, -0.6, -2.4], [-4, -1.4, -4.4], 4, 2.3)), roofC = both(tube(OPT.slice(2), 4.6), (x, y, z) => Math.max(-9.5 - z, 2.6 - x, x - 25));
const base0 = rough(blend(3.5, (x: number, y: number, z: number): number => { const fl = -8.4 + 0.07 * (x + 6) - 0.010 * y * y + 1.0 * noise3(x / 9, y / 9, 3) - 7 * smooth(4, -14, x) - 5 * smooth(-3, -9, y); return Math.max(z - fl, fl - z - 9) * 0.8; }, clinoid, roofC, capsule([20, 9, -4], [32, 14, 0], 6)), 0.35, 4, 2);
const canal: Sdf = tube(OPT, 3.35), carotidRoom = tube(CAR, 2.7), bone = cut(cut(base0, canal, 0.5), carotidRoom, 0.5);
const bowl = capsule([-6, 0, -3], [13, 1.4, -2.2], 8.6, 8), drillC: Sdf = (x, y, z) => Math.max(clinoid(x, y, z) - 0.9, bowl(x, y, z) + 0.6 * noise3(x / 2.6, y / 2.6, z / 2.6), -(canal(x, y, z) + 0.05), -(carotidRoom(x, y, z) + 0.05)), drillR: Sdf = (x, y, z) => Math.max(roofC(x, y, z) - 1.2, capsule([2, 7, -6], [19, 6, -5], 7.4, 6)(x, y, z) + 0.6 * noise3(x / 2.6, y / 2.6, z / 2.6), OPT[0][2] + 4 - z);
const NERVES: { id: string; name: ReturnType<typeof n>; pts: V3[]; r: number }[] = [
  { id: "n3", name: n("the oculomotor nerve", "动眼神经"), r: 1.05, pts: [[-20, -5.4, -14], [-10, -6.2, -11.4], [0, -7, -9.4], [10, -7.4, -8.4], [20, -6.6, -8.6], [30, -5, -10]] },
  { id: "n4", name: n("the trochlear nerve", "滑车神经"), r: 0.65, pts: [[-20, -9, -15.6], [-10, -10.6, -13], [0, -11.6, -11], [10, -10.8, -9], [18, -8.4, -8], [28, -6.4, -9]] },
  { id: "v1", name: n("the first branch of the trigeminal nerve", "三叉神经眼支"), r: 1.35, pts: [[-20, -15.6, -17], [-10, -15.6, -14.6], [0, -15.2, -12.6], [10, -13.6, -10.8], [20, -11, -10], [30, -9, -11]] },
];
/** The side wall of the cavernous sinus: its thin inner layer, with the nerves in it, and the dura that is peeled off it. */
const wallZ = (x: number, y: number): number => -9.8 - 0.0035 * (x - 12) ** 2 + 0.42 * (y + 11) * 0.5 + 0.5 * noise3(x / 8, y / 8, 4), wallIn: F2 = (x, y) => Math.max(Math.abs(y + 11.2) - 6.4 - 0.03 * x, x - 24, -20 - x);
const cords: Sdf = union(...NERVES.map((q) => tube(q.pts.map(([x, y]): V3 => [x, y, wallZ(x, y) - q.r * 0.62]), q.r))), veil: Sdf = blend(0.8, (x, y, z) => Math.max(Math.abs(z - wallZ(x, y) + 0.7) - 0.62, wallIn(x, y)) * 0.9, both(grow(cords, 0.42), (x, y, z) => Math.max(wallIn(x, y), wallZ(x, y) - 0.9 - z)));
const TRI: V3[] = [[-8, -8.4, 0], [0, -9.2, 0], [7, -9.1, 0]].map(([x, y]) => [x, y, wallZ(x, y)]);
function extradural(): FieldSpec {
  const top: Sdf = (x, y, z) => Math.max(lobeTop(x, z) - y, z - 15) * 0.9, low: Sdf = (x, y, z) => Math.max(y - lobeLow(x, z) - 1.6, z - 15) * 0.9;
  return {
    ...lens3(43, [3, -1.5, -7]),
    volumes: [
      { id: "bone", name: n("the lesser wing and the anterior clinoid", "蝶骨小翼与前床突"), solid: bone, lo: [-26, -20, -30], hi: [36, 18, 6], h: 0.42, moves: 0, layers: [{ kind: "cortex", to: 1.1 }, { kind: "diploe", in: both(grow(clinoid, -0.9), (x) => 1 - x) }, { kind: "cortex" }] },
      { id: "frontal", name: n("the dura over the frontal lobe", "额叶硬脑膜"), solid: top, lo: [-30, 8, -32], hi: [38, 34, 16], h: 0.75, moves: 0.5, beats: 0.3, still: true, layers: [{ kind: "dura-mater" }] },
      { id: "temporal", name: n("the dura over the temporal lobe", "颞叶硬脑膜"), solid: low, lo: [-30, -36, -34], hi: [38, -10, 16], h: 0.75, moves: 0.5, beats: 0.3, still: true, layers: [{ kind: "dura-mater" }] },
      { id: "inner", name: n("the thin inner layer of the sinus wall", "海绵窦外侧壁内层（神经膜层）"), solid: veil, lo: [-22, -20, -20], hi: [26, -3, -4], h: 0.34, moves: 0.3, layers: [{ kind: "nerve-veil", in: (x, y, z) => cords(x, y, z) - 0.55 }, { kind: "inner-layer" }] },
      { id: "outer", name: n("the outer dural layer of the cavernous sinus", "海绵窦外侧壁硬膜层"), solid: rough((x, y, z) => Math.max(Math.abs(z - wallZ(x, y) - 1.15) - 0.72, wallIn(x, y) - 1.2) * 0.9, 0.12, 3, 4), lo: [-22, -21, -19], hi: [27, -2, -3], h: 0.38, moves: 0.3, loose: true, layers: [{ kind: "dura-mater" }] },
      { id: "sinus", name: n("the blood in the sinus", "海绵窦静脉血"), solid: (x, y, z) => Math.max(z - wallZ(x, y) + 5.2, wallZ(x, y) - 9 - z, wallIn(x, y)) * 0.9, lo: [-22, -20, -30], hi: [26, -3, -10], h: 0.7, moves: 0.2, still: true, layers: [{ kind: "clot" }] },
    ],
    tubes: [
      { id: "optic", name: n("the right optic nerve in its canal", "视神经管内右侧视神经"), kind: "optic", pts: OPT, r: 2.7, critical: true, moves: 0.1 }, { id: "carotid", name: n("the carotid beside the clinoid", "床突旁颈内动脉"), kind: "pial-artery", pts: CAR, r: 2.25, flow: "artery", critical: true, moves: 0.1 },
      { id: "cavernous", name: n("the cavernous carotid", "海绵窦段颈内动脉"), kind: "pial-artery", pts: [[-20, -12, -23], [-10, -10.4, -17.5], [0, -9.2, -14.6], [9, -8.6, -14.2], [18, -8, -14.5]], r: 2.15, flow: "artery", critical: true, moves: 0.1 },
      ...NERVES.map((q): TubeSpec => ({ id: q.id, name: q.name, kind: "nerve", pts: q.pts.map(([x, y]): V3 => [x, y, wallZ(x, y) - q.r * 0.62]), r: q.r, critical: true, moves: 0.3 })),
    ],
    slits: [{ id: "triangle", name: n("the supratrochlear triangle, between the oculomotor and trochlear nerves", "滑车上三角（动眼神经与滑车神经之间）"), path: TRI, out: [0, 0, 1], depth: 2, max: 3.4, in: ["inner"], spring: 0.75 }],
    regions: {
      clinoid: { in: "bone", region: drillC, lo: [-8, -8, -10.5], hi: [21, 8, 5], name: n("the anterior clinoid", "前床突") }, roof: { in: "bone", region: drillR, lo: [1, -2, -9], hi: [26, 15, 3], name: n("the roof of the optic canal, thinned and widened by the tumour", "视神经管上壁（受肿瘤侵蚀变宽）") },
      peel: { in: "outer", region: (x, y) => wallIn(x, y) - 0.6, lo: [-20, -19, -18], hi: [24, -4, -4], name: n("the dural layer, from the superior orbital fissure back and inwards", "硬膜层，自眶上裂向后内侧剥离") },
    },
    props: [{ id: "spat1", name: n("the retractor on the frontal dura", "额部脑压板"), model: "spatula", at: [-8, 14.4, -2], dir: [0, -0.35, 1], up: [0, 1, 0], size: 11, args: { to: [-10, 26, 24] }, shown: true }, { id: "spat2", name: n("the retractor on the temporal dura", "颞部脑压板"), model: "spatula", at: [-10, -15.6, -2], dir: [0, 0.35, 1], up: [0, 1, 0], size: 11, args: { to: [-14, -26, 24] }, shown: true }],
    spots: { acp: [2, -0.6, 1.4], optic: [12, 6, -3.4], cav: [0, -9.2, -12], bleed: [0, -9, -10], ica: [2, -9.1, -12.4] }, lo: [-28, -34, -32], hi: [38, 32, 18], breathes: [0, 0, 0.2], drape: { shape: "none", w: 0, h: 0, z: 0 },
  };
}

/* ---------------- the dura open: the fissure between frontal and temporal lobe ---------------- */
const SYL: P2[] = [[-34, 4], [-22, 0.5], [-10, -2.5], [2, -6], [14, -10.5], [26, -16]], near = (x: number, y: number): number => { let d = 1e9; for (let i = 0; i < SYL.length - 1; i++) { const [ax, ay] = SYL[i], [bx, by] = SYL[i + 1], t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); d = Math.min(d, Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t)); } return d; };
const C = cortex(D, { wave: 13.5, seed: 21, swell: (x, y) => -3.2 * Math.exp(-((near(x, y) / 2.4) ** 2)) });
const B: Bay = {
  D, C, win, box: { w: W, h: H, c: [2, 0] }, micro: false, size: 74, at: [2, 0], lean: [0, 0.09], aim: 10, down: 25, h: 0.64, drape: 12,
  flap: { cut: [[30.5, -3], [27, 12], [14, 20.5], [-4, 21], [-19, 15], [-25, 1], [-22, -13], [-10, -21.5], [6, -23.5]], base: [[6, -23.5], [30.5, -3]], len: 9 }, net: { count: 60, seed: 4, not: (x, y) => near(x, y) - 3.4 },
  brain: [{ kind: "fissure-web", in: (x, y, z) => Math.max(near(x, y) - 1.5, D.d(x, y, z) - PIA - 4.6) }, { kind: "gyrus", in: (x, y, z) => Math.min(D.d(x, y, z) - C.deep(x, y) - 2.6, near(x, y) - 7) }, { kind: "whitematter" }],
  slits: [{ id: "fissure", name: n("the Sylvian fissure", "外侧裂"), path: C.lay(SYL), out: SYL.map((p) => D.up(...p)), depth: 15, max: 15, in: ["brain"], spring: 0.1 }, seam("sew", D, [[4, -23], [-10, -21], [-21.5, -13], [-24, 1], [-18, 14.5], [-4, 20], [14, 19.5], [26, 11.5], [29.5, -2]], n("the dural cut", "硬膜切口"))],
  tubes: [
    ...meningeal(D, [{ p: [[-2, -36], [-4, -20], [2, -4], [8, 10], [4, 30]], r: 0.95 }], BONE + 0.75),
    { id: "sylv", name: n("the superficial Sylvian vein", "侧裂浅静脉"), kind: "pial-vein", flow: "vein", critical: true, moves: 0.5, r: (u) => 1.0 + 0.5 * u, pts: C.lay([[-36, 9], [-22, 5.4], [-9, 2.6], [3, -0.6], [15, -5], [27, -11], [36, -18]], 0.6) },
    { id: "sylv2", kind: "pial-vein", flow: "vein", moves: 0.5, r: 0.7, pts: C.lay([[-14, 20], [-12, 12], [-9, 3]], 0.5) },
    ...pial(C, { not: (x, y) => near(x, y) - 5, veins: [{ from: [-30, -14], to: [6, -34], r: 0.9 }], arteries: [{ from: [40, 8], to: [0, 24], r: 0.6 }] }),
    ...([[[-30, 3, 9], [-18, -0.5, 11], [-6, -3.5, 13], [6, -7.6, 15], [18, -12.4, 16]], [[-24, -1.5, 13], [-14, -2, 14.5], [-4, -4.5, 16], [6, -7.6, 16]]] as V3[][]).map((p, i): TubeSpec => ({ id: `mca${i}`, name: n("a branch of the middle cerebral artery in the fissure", "外侧裂内大脑中动脉分支"), kind: "pial-artery", flow: "artery", critical: true, moves: 0.4, r: i ? 0.95 : 1.35, pts: p.map(([x, y, d]) => D.at(x, y, PIA + d - 2)) })),
  ],
  spots: { deepA: D.at(4, -7, PIA + 12), deepB: D.at(-10, -3, PIA + 10) },
};

/* ---------------- in the depth: tumour between the optic nerve and the carotid ---------------- */
const folds = new Folds(9.5, 17, 0.6), ribs = (x: number, z: number): number => 1.5 * smooth(-0.4, -0.9, folds.at(x, z * 1.3)) - 0.5 * smooth(-0.6, 0.7, folds.at(x, z * 1.3));
const mass0 = rough(ellipsoid([2.6, 0.6, -3.6], [11.4, 9.8, 9.2]), 1.5, 6.5, 6), bumps: Sdf = (x, y, z) => mass0(x, y, z) + 0.4 * noise3(x / 2.2, y / 2.2, z / 2.2);
const ON: V3[] = [[-13, 10.4, -9], [-5, 12.4, -4], [4, 12.2, -1.6], [12, 9.4, -2.6], [19, 6.6, -4.2], [30, 4.6, -5]], ICA: V3[] = [[30, -8.6, -15], [22, -7.4, -10.6], [15, -9.2, -6.6], [6, -11.6, -3.2], [-3, -12.4, -1.4], [-11, -9.8, -0.6], [-14.5, -9.4, 0.3]], MC: V3[] = [[-11, -9.8, -0.6], [-18, -9.2, 1.4], [-27, -7.4, 4.4], [-38, -6, 7]], AC: V3[] = [[-11, -9.8, -0.6], [-15.4, -4.6, -3.6], [-16, 2.6, -6.6], [-14, 10.6, -7.4], [-9, 16.6, -8]];
const FEED: Record<string, { name: ReturnType<typeof n>; pts: V3[]; r: number; vein?: boolean; hidden?: boolean }> = {
  oph1: { name: n("the first ophthalmic branch into the tumour", "眼动脉供瘤支（一）"), r: 0.62, hidden: true, pts: [[25, 1.4, -6], [20, 1.6, -3], [15.4, 2.4, -1], [11.6, 2.6, 0]] }, oph2: { name: n("the second ophthalmic branch", "眼动脉供瘤支（二）"), r: 0.52, hidden: true, pts: [[25, -2.6, -7], [20, -2.8, -4], [15.6, -2.6, -1.4], [11.6, -2.8, -0.4]] },
  aca: { name: n("the branch from the anterior cerebral artery", "大脑前动脉供瘤支"), r: 0.55, pts: [[-15.8, 3.6, -6], [-12.6, 5.6, -0.4], [-8.4, 6.4, 1.6], [-4, 5.8, 1.6]] }, cho: { name: n("the branch from the choroidal artery", "脉络膜动脉供瘤支"), r: 0.5, pts: [[-7, -13.4, -2.4], [-9.4, -10, 2.4], [-7.4, -7, 3], [-3.4, -4.6, 2.2]] },
  vein: { name: n("the large draining vein", "粗大引流静脉"), r: 1.75, vein: true, pts: [[2.6, 2.2, 3.4], [-1.6, 1.8, 5.4], [-7, 0.6, 7.2], [-13.5, -0.4, 7.2], [-21, 1, 8], [-32, 5, 9.6]] },
};
const nerveBand = (p: V3[], r: number, k: number): Sdf => { const t = tube(p.map(([x, y, z]): V3 => [x, y, z * k]), r); return (x, y, z) => t(x, y, z * k) / Math.max(1, k * 0.8); };
const chiasm = blend(2.4, nerveBand(ON, 2.15, 1.5), nerveBand([[-13, 10.4, -9], [-6, 16.6, -11.4], [4, 20, -12.4], [16, 21.4, -12]], 1.9, 1.4), nerveBand([[-13, 10.4, -9], [-20, 7, -10], [-30, 5.6, -10]], 1.9, 1.4));
function depth(): FieldSpec {
  const frontal: Sdf = (x, y, z) => Math.max(12.6 + 0.012 * (x + 4) ** 2 - 0.18 * z + 2.6 * smooth(-4, -18, z) + 1.4 * smooth(8, 20, x) * 4 + ribs(x, z) - y, z - 13.5 + 0.02 * (x + 6) ** 2 * 0.4 - 0.10 * (y - 16)) * 0.75, temporal: Sdf = (x, y, z) => Math.max(y + 15.4 + 0.010 * (x + 6) ** 2 - 0.16 * z + ribs(x + 40, z + 9), z - 13 + 0.01 * x * x) * 0.75;
  const ledge = (x: number, y: number): number => 0.4 - 0.05 * (x - 20) ** 2 * 0.2 + 1.3 * Math.exp(-(((y - 6.4) / 4) ** 2)) - 0.030 * (y + 1) ** 2 + 0.4 * noise3(x / 5, y / 5, 2), sheetD = (x: number, y: number): number => Math.max(13.4 + 0.8 * noise3(y / 4, 2, 1) + 0.03 * (y - 1) ** 2 - x, x - 36);
  const cdura: Sdf = (x, y, z) => Math.max(Math.abs(z - ledge(x, y)) - 0.62, sheetD(x, y)) * 0.85, bed: Sdf = (x, y, z) => { const fl = ledge(x, y) - 5.4 - 1.4 * Math.exp(-(((y - 1) / 3.4) ** 2)); return Math.max(z - fl, fl - z - 7, 14 - x, 4.4 - Math.abs(y + 7.9 - 0.12 * (x - 22)) - 0.5 * noise3(x / 2, y / 2, 3)) * 0.85; };
  const glue: Sdf = (x, y, z) => Math.max(Math.abs(bumps(x, y, z) - 0.2) - 0.75, chiasm(x, y, z) - 3.6 - 0.8 * noise3(x / 2.4, y / 2.4, z / 2.4), -chiasm(x, y, z) + 0.05, -2.5 - z - 0.4 * (x + 9) * 0.1);
  const vols: VolSpec[] = [
    { id: "frontal", name: n("the frontal lobe", "额叶"), solid: cut(frontal, grow(chiasm, 0.8)), lo: [-40, 6, -26], hi: [38, 38, 17], h: 0.62, moves: 0.6, beats: 0.3, still: true, layers: [{ kind: "gyrus" }] }, { id: "temporal", name: n("the temporal lobe", "颞叶"), solid: temporal, lo: [-40, -38, -26], hi: [38, -8, 16], h: 0.62, moves: 0.6, beats: 0.3, still: true, layers: [{ kind: "gyrus" }] },
    { id: "floor", solid: rough((x, y, z) => { const fl = -15.5 + 0.006 * (x * x + y * y) + 1.4 * noise3(x / 9, y / 9, 1); return Math.max(z - fl, fl - z - 5) * 0.9; }, 0.4, 4), lo: [-40, -26, -24], hi: [38, 26, -4], h: 0.95, moves: 0.1, still: true, layers: [{ kind: "cistern" }] },
    { id: "chiasm", name: n("the optic nerve and chiasm", "视神经与视交叉"), solid: rough(chiasm, 0.18, 3, 2), lo: [-32, 1, -18], hi: [32, 26, 2.5], h: 0.42, moves: 0.35, critical: true, fibre: [1, -0.25, 0], layers: [{ kind: "optic" }] },
    { id: "tumour", name: n("the haemangioblastoma", "血管母细胞瘤"), solid: cut(bumps, grow(chiasm, 0.12)), lo: [-12, -13, -15.5], hi: [17, 13.5, 8], h: 0.36, moves: 0.4, beats: 0.35, critical: true, layers: [{ kind: "angioma" }] },
    { id: "strands", name: n("the adhesions between tumour, chiasm and optic nerve", "肿瘤与视交叉、视神经间的粘连"), solid: glue, lo: [-13, 3, -6], hi: [17, 15, 7], h: 0.34, moves: 0.4, loose: true, layers: [{ kind: "fissure-web" }] },
    { id: "bed", name: n("the drilled bone under it", "已磨除的床突骨床"), solid: bed, lo: [12, -19, -16], hi: [38, 18, 0], h: 0.6, moves: 0, still: true, layers: [{ kind: "diploe", in: (_x, y) => 4 * (0.1 - fbm3(y / 3, _x / 3, 2, 2)) }, { kind: "cortex" }] },
    { id: "cdura", name: n("the dura over the clinoid and the optic canal", "前床突及视神经管表面硬膜"), solid: cdura, lo: [10, -18, -9], hi: [38, 18, 5], h: 0.4, moves: 0.2, layers: [{ kind: "dura-inner" }] },
    { id: "ring", name: n("the distal ring of the carotid", "颈内动脉远环"), solid: rough((x, y, z) => { const a = Math.hypot((y + 7.7) * 0.97, z + 11 + (x - 22.4) * -0.3); return Math.max(Math.abs(a - 3.0) - 0.75, Math.abs(x - 22) - 1.2) * 0.9; }, 0.15, 1.8), lo: [19.6, -13.4, -16.6], hi: [24.4, -2.4, -5.6], h: 0.3, moves: 0.1, hidden: true, layers: [{ kind: "dura-inner" }] },
  ];
  const slits: SlitSpec[] = [{ id: "to-clinoid", name: n("the dura along the fissure towards the clinoid", "沿外侧裂向前床突方向的硬膜"), path: [[14, -8.4, 0], [19, -7.4, 0], [25, -6.6, 0], [31, -6.4, 0]].map(([x, y]): V3 => [x, y, ledge(x, y)]), out: [0, 0, 1], depth: 1.6, max: 6, in: ["cdura"], spring: 0.5 }, { id: "mouth", name: n("the dura at the mouth of the optic canal", "视神经管开口处硬膜"), path: [[14, 1.2, 0], [19, 0.6, 0], [25, 0, 0], [31, -0.4, 0]].map(([x, y]): V3 => [x, y, ledge(x, y)]), out: [0, 0, 1], depth: 1.6, max: 6.4, in: ["cdura"], spring: 0.5 }];
  return {
    ...lens3(50, [-1, 0.4, -2], [0.03, 0.07]), volumes: vols, slits,
    tubes: [
      { id: "ica", name: n("the communicating segment of the carotid", "颈内动脉交通段"), kind: "pial-artery", flow: "artery", critical: true, moves: 0.3, r: (u) => 2.0 - 0.68 * smooth(0.66, 0.92, u), pts: ICA }, { id: "mca", name: n("the middle cerebral artery", "大脑中动脉"), kind: "pial-artery", flow: "artery", critical: true, moves: 0.3, r: 1.5, pts: MC }, { id: "a1", name: n("the anterior cerebral artery", "大脑前动脉"), kind: "pial-artery", flow: "artery", critical: true, moves: 0.3, r: 1.1, pts: AC },
      { id: "acho", name: n("the anterior choroidal artery", "脉络膜前动脉"), kind: "pial-artery", flow: "artery", critical: true, moves: 0.3, r: 0.5, pts: [[-6, -11.6, -1.4], [-10, -14.6, -4.4], [-17, -16, -8], [-27, -16.4, -11]] }, { id: "n3", name: n("the oculomotor nerve", "动眼神经"), kind: "nerve", critical: true, moves: 0.3, r: 1.25, pts: [[-28, -13, -12], [-16, -15.4, -9], [-3, -16.6, -6.6], [10, -15, -7], [22, -12, -9], [32, -10, -12]] },
      ...Object.entries(FEED).map(([id, q]): TubeSpec => ({ id, name: q.name, kind: q.vein ? "red-vein" : "pial-artery", flow: q.vein ? "vein" : "artery", moves: 0.4, r: q.r, pts: q.pts, hidden: q.hidden })),
    ],
    margins: [{ id: "whole", in: "tumour", region: () => -5, lo: [-12, -13, -15.5], hi: [17, 13.5, 8], along: [[2.6, 0.6, 4]], name: n("the tumour, in one piece", "完整肿瘤") }, { id: "cuff", in: "ring", region: (_x, _y, z) => -11.4 - z, lo: [19.6, -13.4, -11.4], hi: [24.4, -2.4, -5.6], along: [-1, 0, 1].flatMap((k) => Array.from({ length: 5 }, (_, i): V3 => { const t = 0.25 + (i / 4) * 2.64; return [22 + k * 1.0, -7.7 + Math.cos(t) * 3.4, -11 + Math.sin(t) * 3.4]; })), width: 0.6, name: n("the distal ring", "颈内动脉远环") }],
    regions: { strands: { in: "strands", region: () => -5, lo: [-13, 3, -6], hi: [17, 15, 7], name: n("the plane between tumour, chiasm and right optic nerve", "肿瘤与视交叉、右视神经间的界面") } },
    props: [{ id: "patty", name: n("a cottonoid on the frontal lobe", "额叶表面棉片"), model: "patty", at: [-14, 19.5, 11.6], dir: [0, -0.1, 1], up: [0.1, 1, 0], size: 14, args: { seed: 4, h: 6.4, out: [-14, 6, 8] }, shown: true }, { id: "patty2", name: n("a cottonoid on the temporal lobe", "颞叶表面棉片"), model: "patty", at: [-10, -21, 10.8], dir: [0, 0.1, 1], up: [-0.1, 1, 0], size: 14, args: { seed: 6, h: 6, out: [-16, -7, 8] }, shown: true }],
    spots: { mass: [4, 0, 5.4], drain: FEED.vein.pts[2], ica: ICA[3], n3: [2, -16.4, -5.4], canal: [15, 8.4, -1], chi: [-12, 10.6, -7], on: [5, 12, 0.4], bleed: [2, -2, -13], bedA: [2, 0, -14.6] },
    lo: [-38, -30, -24], hi: [38, 32, 18], breathes: [0, 0, 0.2], drape: { shape: "none", w: 0, h: 0, z: 0 },
  };
}
const f = FEED, feeder = (id: string, u = 0.5): Goal[] => cutFeeder(id, u, f[id].name, 0.16);
op({
  num: 146, field: () => vault(V), also: { ridge: extradural, fissure: () => bay(B), deep: depth, skin: () => lidded(V) },
  steps: {
    pterional: [
      ...turnScalp(V, { cut: n("Cut the scalp behind the hairline, from in front of the ear towards the midline", "发际内自耳前向中线作弧形切口，切开头皮"), turn: n("Turn the flap forwards and down", "将头皮瓣向前下方翻开") }),
      { do: "clear", region: "muscle", tool: "elevator", share: 0.55, say: n("Strip the temporal muscle down off the pterion", "向下剥离颞肌，显露翼点") }, { do: "seal" },
      ...boreHoles(V, 5.4), { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.8, say: n("Join the holes with the craniotome", "用铣刀连接骨孔") }, { do: "take", margin: "bone-flap", then: spill(60) },
    ],
    clinoidectomy: [
      { do: "eat", in: "ridge", region: "clinoid", tool: "diamond", share: 0.62, say: n("Outside the dura: hollow out the anterior clinoid with the diamond burr, water running, in light strokes", "硬膜外用金刚砂磨钻、持续冲水、轻柔间断磨除前床突") },
      { do: "wash", at: "optic", ml: 100, of: n("the drilled bone: keep it cool beside the nerve", "磨骨区：冲水降温，保护视神经") },
      { do: "eat", region: "roof", tool: "diamond", share: 0.6, say: n("Thin the roof of the optic canal to an eggshell and lift the last of it off. The nerve lies just beneath", "将视神经管上壁磨成蛋壳样薄层后剥除，视神经就在其下") }, { do: "seal", tool: "wax" },
    ],
    cavernous: [
      { do: "clear", region: "peel", tool: "dura-peeler", share: 0.6, say: n("From the superior orbital fissure, peel the dural layer of the cavernous sinus back and inwards. The nerves show through the thin layer left behind", "自眶上裂向后内侧剥离海绵窦硬膜层，透过内层可见各脑神经"), then: (t) => show(t, false, "outer") },
      { do: "cut", slit: "triangle", tool: "microblade", say: n("Open the thin inner layer between the oculomotor and trochlear nerves", "在动眼神经与滑车神经之间切开内层，进入滑车上三角"), then: (t) => { t.field.slit("triangle").want = 3.4; show(t, false, "sinus"); spill(30)(t); } },
      { do: "seal", tool: "pledget", say: n("Venous blood wells up: stop it with soft packing, no heat beside the nerves", "静脉性出血：以柔软填塞压迫止血，神经旁不用热凝") }, { do: "hold", at: "ica", tool: "doppler", s: 1.8, of: n("the cavernous carotid: found, ready to be held if it has to be", "海绵窦段颈内动脉：已显露，可行近端控制") },
    ],
    sylvian: [
      ...openDura(B).map((g, i): Goal => (i ? g : { ...g, in: "fissure" })),
      { do: "cut", slit: "fissure", tool: "microscissors", to: 6, say: n("Cut the arachnoid of the fissure, on the frontal side of the vein", "在静脉额侧锐性切开外侧裂蛛网膜") }, { do: "cut", slit: "fissure", tool: "micro-knife", say: n("Follow the branches of the middle cerebral artery down into the depth", "沿大脑中动脉分支向深部分离") },
      { do: "open", slit: "fissure", tool: "retractor", share: 0.85, say: n("Let the two lobes fall apart", "轻柔牵开额、颞叶") },
      { do: "look", in: "deep", spots: ["mass", "drain", "ica", "n3", "canal"], s: 0.6, say: n("In the depth: the tumour, its large draining vein, the carotid, the oculomotor nerve, and tumour running into the optic canal", "深部可见肿瘤、粗大引流静脉、颈内动脉交通段及动眼神经，部分肿瘤突入视神经管") },
    ],
    "distal-ring": [
      { do: "cut", slit: "to-clinoid", tool: "microblade", say: n("Carry the dural cut along the fissure towards the clinoid", "沿外侧裂向前床突方向剪开硬膜"), then: (t) => { t.field.slit("to-clinoid").want = 6; show(t, true, "ring"); } },
      { do: "sep", margin: "cuff", tool: "ring-scissors", share: 0.7, say: n("Cut the distal ring round the carotid. Now the space inside the dura and the space outside it are one", "环形剪开颈内动脉远环，使硬膜下与硬膜外间隙贯通") }, { do: "take", margin: "cuff", tool: "forceps" }, { do: "look", spots: ["mass", "ica"], say: n("The whole tumour is in view", "肿瘤全貌显露") },
    ],
    "ophthalmic-feeders": [
      { do: "cut", slit: "mouth", tool: "microblade", say: n("Open the dura at the mouth of the optic canal", "切开视神经管开口处硬膜"), then: (t) => { t.field.slit("mouth").want = 6.4; show(t, true, "oph1", "oph2"); } }, ...feeder("oph1", 0.55), ...feeder("oph2", 0.55),
    ],
    "other-feeders": [
      { do: "clear", region: "strands", tool: "micro-dissector", share: 0.6, say: n("Free the tumour from the chiasm and the right optic nerve in small sharp and blunt steps. It is stuck tight: do not pull. Then cut each feeding branch close to the tumour and keep the main arteries", "锐性与钝性结合，逐步分离肿瘤与视交叉、右视神经的紧密粘连，不可牵拉；随后贴近肿瘤离断各供瘤支，保留主干动脉"), then: (t) => show(t, false, "strands") }, ...feeder("aca", 0.5), ...feeder("cho", 0.5),
    ],
    "draining-vein": [
      { do: "look", spots: ["mass"], s: 1, say: n("The supply is cut: the tumour pales and softens. Only the vein is left", "供血动脉全部离断，肿瘤颜色变淡、张力下降，仅余引流静脉") }, ...feeder("vein", 0.55),
      { do: "take", margin: "whole", tool: "forceps", say: n("Lift the tumour out in one piece", "将肿瘤完整取出"), then: (t) => { for (const id of Object.keys(FEED)) if (id !== "vein") t.field.show(id, false); t.field.trim("vein", 0, 0.58); show(t, false, "tumour"); spill(70)(t); } },
      { do: "look", spots: ["chi", "on"], say: n("The chiasm and the right optic nerve lie bare, badly out of shape from long pressure", "视交叉与右视神经因长期受压明显变形") },
    ],
    closure: [
      { do: "seal", tool: "pledget" }, { do: "wash", at: "bedA", ml: 200, then: (t) => { t.field.blood.pool = 0; } },
      { do: "stitch", in: "fissure", slit: "sew", n: 9, first: (t) => { t.field.slit("fissure").want = 0.6; show(t, false, "dura-fold", "arachnoid"); const q = t.pieceOf("dura-flap"); q.out = false; q.fade = 1; q.hinge = null; q.turn = q.turnGoal = 0; q.vol.touchAll(); t.field.epoch++; }, say: n("Lay the dura back and sew it", "硬膜复位，严密缝合") },
      ...boneBack(V, ["plate0", "plate1", "plate2"], [28, -16, 15]), { do: "hold", in: "skin", at: "scalp-cut", tool: "needle", s: 2, of: n("the deep layer of the scalp, the flap laid back: buried absorbable stitches", "头皮瓣复位后，可吸收线缝合帽状腱膜") }, ...closeScalp(12, n("Then the skin, with staples", "皮肤缝合器缝合皮肤"), { galea: false }),
    ],
  },
  hazards: { "dry-drilling": { hurts: ["optic"] }, piecemeal: { hurts: ["tumour"] } },
  synthetic: [
    "the skin cut, three burr holes and the size of the bone window",
    "how the clinoid is drilled, and washing during it",
    "the course of the cranial nerves in the side wall of the sinus, and a Doppler check of the cavernous carotid",
    "the side of the vein on which the fissure is opened, and how wide",
    "the size of the tumour as modelled (about 2.3 cm) and its place between the optic nerve and the carotid",
    "two branches from the ophthalmic artery and one each from the anterior cerebral and choroidal arteries (drawn from the anterior choroidal), and where they enter",
    "how the distal ring is cut",
    "cottonoids and retractors",
    "the dura sewn, covers over the burr holes, layered closure: only that they were closed is recorded",
    "about 160 mL of blood lost: not recorded",
    "the deep layer of the scalp stitched and the skin stapled",
  ],
});
void box; void union;
