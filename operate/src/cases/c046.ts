/** 046 · A schwannoma of the left facial nerve in the mastoid: the nerve's bony canal opened with a diamond burr, the tumour out with a margin at each end, frozen section of both stumps, and only then a graft from the great auricular nerve laid in the canal. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { rough, tube, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { Curve, mad, smooth, type V3 } from "../core/vec.ts";
import { behindEar, EAR, ear, FACIAL, show, spill } from "../fields/skull.ts";
import { n, op } from "./book.ts";

/* ---------------- the nerve and the swelling in the middle of its downward course ---------------- */
const NERVE = new Curve(FACIAL, 12), at = (u: number): V3 => NERVE.at(u), L = NERVE.length;
const MID = NERVE.nearest([-4.7, -7.4, -16]).u, half = 5 / L, U1 = MID - half - 2 / L, U2 = MID + half + 2 / L;
const belly = Array.from({ length: 13 }, (_, i): V3 => mad(at(MID - half + (2 * half * i) / 12), [0.25, 0, 0.6], Math.sin((Math.PI * i) / 12)));
const mass: Sdf = rough(tube(belly, (u) => 0.95 + 2.6 * Math.sin(Math.PI * u) ** 1.25), 0.22, 2.4, 5);
/** The bony canal opened along the nerve, from below the lateral canal to the foramen. */
const inY = Array.from({ length: 60 }, (_, i): V3 => at(0.3 + (0.7 * i) / 59)), level = (y: number): V3 => { let k = 0; while (k < 58 && inY[k + 1][1] > y) k++; const p = inY[k], q = inY[k + 1], t = Math.max(0, Math.min(1, (p[1] - y) / (p[1] - q[1] || 1))); return [p[0] + (q[0] - p[0]) * t, y, p[2] + (q[2] - p[2]) * t]; };
const shell: Sdf = (x, y, z) => { const c = level(y); return Math.max(Math.min(mass(x, y, z) - 1.9, Math.abs(x - c[0]) - 1.55 - 0.42 * Math.max(0, z - c[2])), y - at(U1)[1] - 2.7, at(U2)[1] - 2.6 - y, c[2] - 0.1 - z); };
const slice = (u: number): Sdf => { const p = at(u), t = NERVE.tangent(u); return (x, y, z) => { const d: V3 = [x - p[0], y - p[1], z - p[2]], a = d[0] * t[0] + d[1] * t[1] + d[2] * t[2]; return Math.max(Math.abs(a) - 0.42, Math.sqrt(Math.max(0, d[0] ** 2 + d[1] ** 2 + d[2] ** 2 - a * a)) - 0.98); }; };
const around = (p: V3, m: number): { lo: V3; hi: V3 } => ({ lo: [p[0] - m, p[1] - m, p[2] - m], hi: [p[0] + m, p[1] + m, p[2] + m] });
const GAP = Array.from({ length: 11 }, (_, i): V3 => { const u = U1 - 0.7 / L + ((U2 - U1 + 1.4 / L) * i) / 10; return mad(at(u), [0.9 * Math.sin(i * 1.4), 0, 1], 0.12 * Math.sin((Math.PI * i) / 10) * 3); });
const mBox = { lo: [-9.6, -14.4, -20.4] as V3, hi: [0.4, -0.6, -11.6] as V3 };
const micro = (): FieldSpec => ear({
  swelling: mass, chorda: false, size: 40, at: [-0.4, -2.5, -10], lean: [0.02, 0.05],
  extra: [
    { id: "tumour", name: n("the tumour in the facial nerve", "面神经肿瘤"), solid: mass, ...mBox, h: 0.24, moves: 0.12, critical: true, fibre: [0, 1, 0.1], layers: [{ kind: "facial-tumour" }] },
    ...([U1 - 0.9 / L, U2 + 0.9 / L].map((u, i) => ({ id: `slice${i}`, name: i ? n("a slice of the lower stump", "远端断端组织片") : n("a slice of the upper stump", "近端断端组织片"), solid: slice(u), ...around(at(u), 1.7), h: 0.14, moves: 0.05, hidden: true, layers: [{ kind: "facial" }] }))),
  ],
  margins: [
    { id: "lump", in: "tumour", region: () => -5, ...mBox, along: Array.from({ length: 11 }, (_, i) => i / 10).flatMap((v) => [-1, 1].map((k): V3 => { const p = belly[Math.round(v * 12)], q = 0.95 + 2.6 * Math.sin(Math.PI * v) ** 1.25; return [p[0] + k * (q * 0.86), p[1], p[2] + q * 0.45]; })), width: 1.1, name: n("the tumour, with its capsule whole", "包膜完整的肿瘤") },
    ...[0, 1].map((i) => ({ id: `cut${i}`, in: `slice${i}`, region: () => -5, ...around(at(i ? U2 + 0.9 / L : U1 - 0.9 / L), 1.7), along: [at(i ? U2 + 0.9 / L : U1 - 0.9 / L)], name: i ? n("a slice of the lower stump", "远端断端组织片") : n("a slice of the upper stump", "近端断端组织片") })),
  ],
  regions: { canal: { in: "mastoid", region: shell, lo: [-10.5, -18.5, -19.5], hi: [2.4, 3.2, -8], name: n("the last bone over the facial nerve", "面神经管表面骨质") } },
  props: [
    { id: "graft", name: n("the nerve graft", "神经移植段"), model: "nerve-graft", at: [0, 0, 0], up: [0, 1, 0], size: 1.0, args: { along: GAP } },
    { id: "foam1", name: n("gelatin sponge", "明胶海绵"), model: "sponge", at: mad(at(U1 + 0.22 * (U2 - U1)), [0, 0, 1], 1.9), dir: [0.1, 0.1, 1], up: [0.1, 1, 0], size: 7.4, args: { h: 6.6, t: 2, mat: "glove", seed: 4 } }, { id: "foam2", name: n("a second piece of gelatin sponge", "第二片明胶海绵"), model: "sponge", at: mad(at(U1 + 0.80 * (U2 - U1)), [0, 0, 1], 1.9), dir: [-0.1, -0.1, 1], up: [-0.1, 1, 0], size: 7.4, args: { h: 7, t: 2, mat: "glove", seed: 9 } },
  ],
  spots: { up: mad(at(U1), [0, 0, 1], 0.9), low: mad(at(U2), [0, 0, 1], 0.9), mass: mad(belly[6], [0, 0, 1], 3.4), fn: mad(at(U1 - 2 / L), [0, 0, 1], 1.4), fn2: mad(at(U2 + 1.5 / L), [0, 0, 1], 1.4) },
});

/* ---------------- the side of the neck: the great auricular nerve on the sternomastoid ---------------- */
const nkZ = (x: number, y: number): number => 3 - ((x + 2) ** 2) / 150 - 1.2 * smooth(10, 30, y), muscleZ = (x: number, y: number): number => { const s = x + 0.42 * y; return -8.4 + 4.6 * Math.exp(-(((s + 1) / 17) ** 4)) - (x * x) / 190 + 0.35 * noise3(x / 5, y / 14, 2); };
const onMuscle = (p: [number, number][], up: number): V3[] => p.map(([x, y]) => [x, y, muscleZ(x, y) + up]);
const GAN = new Curve(onMuscle([[17, -20], [12.6, -13], [7.6, -6], [3, 1.6], [0.2, 9], [-2, 17], [-3.4, 29]], 1.0), 12), G1 = 0.5 - 12.7 / GAN.length, G2 = 0.5 + 12.7 / GAN.length;
function neck(): FieldSpec {
  const plan = (x: number, y: number): number => ((Math.abs(x) / 38) ** 5 + (Math.abs(y) / 36) ** 5) ** 0.2 - 1, wall: Sdf = (x, y, z) => Math.max(z - nkZ(x, y), muscleZ(x, y) + 1.9 - z, plan(x, y) * 34) * 0.95;
  const web: Sdf = (x, y, z) => Math.max(z - muscleZ(x, y) - 2.1 - 0.7 * fbm3(x / 4, y / 4, 1, 2), muscleZ(x, y) + 0.15 - z, Math.hypot(x - 1, y * 0.86) - 24) * 0.8;
  return {
    view: "open", size: 58, camera: { at: [0, -16, 180], target: [0, 0, 0], up: [0, 1, 0], fov: 14.4 },
    volumes: [
      { id: "wall", name: n("the skin and platysma of the neck", "颈部皮肤与颈阔肌"), solid: rough(wall, 0.1, 5, 3), lo: [-39, -37, -16], hi: [39, 37, 5], h: 0.72, moves: 0.5, layers: [{ kind: "skin", in: (x, y, z) => nkZ(x, y) - z - 1.7 }, { kind: "fat", in: (x, y, z) => nkZ(x, y) - z - 4.6 }, { kind: "muscle" }] },
      { id: "scm", name: n("the sternomastoid muscle", "胸锁乳突肌"), solid: (x, y, z) => Math.max(z - muscleZ(x, y), muscleZ(x, y) - 9 - z, plan(x, y) * 34) * 0.9, lo: [-39, -37, -30], hi: [39, 37, -1], h: 0.95, moves: 0.3, still: true, fibre: [-0.42, 1, 0], layers: [{ kind: "fascia", in: (x, y, z) => Math.max(muscleZ(x, y) - z - 0.8, 2.2 * (fbm3(x / 9, y / 22, 3, 3) + 0.10)) }, { kind: "muscle" }] },
      { id: "web", name: n("the loose tissue over the nerve", "神经表面疏松组织"), solid: web, lo: [-25, -30, -14], hi: [27, 30, 0], h: 0.5, moves: 0.4, loose: true, layers: [{ kind: "web" }] },
    ],
    tubes: [
      { id: "gan", name: n("the great auricular nerve", "耳大神经"), kind: "facial", moves: 0.3, r: 1.05, pts: GAN.spaced(18) },
      { id: "ganb", name: n("a small front branch", "耳大神经前支"), kind: "facial", moves: 0.3, r: 0.42, pts: onMuscle([[2.4, 2.6], [-3.4, 7], [-8, 13], [-12, 21]], 0.7) },
      { id: "ejv", name: n("the external jugular vein", "颈外静脉"), kind: "pial-vein", flow: "vein", critical: true, moves: 0.4, r: 1.9, pts: onMuscle([[2, -30], [-2, -18], [-7.6, -6], [-12.6, 6], [-16, 18], [-18, 30]], 1.2) },
    ],
    slits: [{ id: "neckcut", name: n("a cut along a skin crease of the neck", "沿颈部皮纹的切口"), path: ([[-13, 9], [-7, 3.6], [0, 0], [8, -2], [16, -2]] as [number, number][]).map(([x, y]): V3 => [x, y, nkZ(x, y)]), out: [0, 0, 1], depth: 10, max: 32, in: ["wall"], thread: "nylon" }],
    regions: { web: { in: "web", region: (x, y, z) => Math.max(Math.hypot((x - 2.4 + 0.45 * y) / 1.0, y / 1.7) - 9.6, web(x, y, z) - 1), lo: [-16, -18, -13], hi: [22, 18, 0], name: n("the great auricular nerve on the muscle, beside the vein", "胸锁乳突肌表面的耳大神经（其旁为颈外静脉）") } },
    props: [{ id: "rule", name: n("a ruler: 2.5 cm", "量尺：2.5 cm"), model: "rule-strip", at: [12.4, 5, -0.6], dir: [0, 0, 1], up: [-0.36, 0.93, 0], size: 25 }],
    spots: { nerve: GAN.at(0.5), a: GAN.at(G1), b: GAN.at(G2), bleed: [4, -3, -4] }, lo: [-42, -40, -30], hi: [42, 40, 20], drape: { shape: "slot", w: 70, h: 64, z: 0 }, breathes: [0, 0, 0.25],
  };
}
const burn: Goal[] = [{ do: "seal", tool: "pledget" }];
const gone = (t: Theatre, ...ids: string[]): void => show(t, false, ...ids);
op({
  num: 46, field: () => behindEar({ at: [4, 2], size: 84 }), also: { micro, neck, rest: () => behindEar({ at: [-8, 1], size: 74, w: 100, h: 104, rest: true, props: [{ id: "ribbon", name: n("iodoform gauze in the ear canal", "外耳道碘仿纱条"), model: "ribbon-pack", at: [-20.2, 0.3, 8.4], dir: [0, 0, 1], up: [0, 1, 0], size: 6.6 }, { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "ear-dressing", at: [-11, 2, 19], dir: [0, 0, 1], up: [0, 1, 0], size: 82 }] }) },
  steps: {
    incision: [
      { do: "cut", slit: "wound", to: 4, say: n("Cut the skin behind the ear", "耳后弧形切开皮肤") }, { do: "seal" }, { do: "cut", slit: "wound", tool: "bovie", say: n("Cut the periosteum down to bone and raise it", "切开并掀起骨膜，直达骨面") },
      { do: "open", slit: "wound", say: n("Hold the edges apart. The small pitted area behind the ear canal is the way into the mastoid", "牵开切口。外耳道后方的筛区即进入乳突的部位") }, { do: "look", spots: [EAR.at(-4, 4, 0)], say: n("The pitted bone behind and above the ear canal: start here", "外耳道后上方筛区：由此进入") },
    ],
    mastoidectomy: [
      { do: "eat", in: "micro", region: "cortex", tool: "cutter", share: 0.6, say: n("Open the mastoid with the cutting burr", "用切割钻开放乳突") }, { do: "eat", region: "cells", tool: "cutter", share: 0.52, say: n("Hollow it out: ear canal wall in front, dura plate above, sinus plate behind", "轮廓化乳突：前为外耳道后壁，上为鼓室盖，后为乙状窦骨板"), then: spill(30) }, { do: "seal", tool: "wax" },
      { do: "eat", region: "antrum", tool: "diamond", share: 0.55, say: n("Open the antrum: the lateral canal and the short process of the incus show where the nerve runs", "开放鼓窦：以外半规管隆凸和砧骨短脚定位面神经") }, { do: "look", spots: ["lsc", "incus"], s: 0.7 },
      { do: "eat", region: "canal", tool: "diamond", share: 0.5, say: n("Near the nerve, change to the diamond burr, water running all the time. Thin the canal to an eggshell and lift it off along the nerve", "近面神经管时改用金刚砂钻并持续冲水，沿神经走行磨成蛋壳样后剥除"), then: spill(10) },
      { do: "wash", at: "mass", ml: 100, of: n("the opened canal", "已开放的面神经管") }, { do: "look", spots: ["fn", "mass", "fn2"], s: 0.8, say: n("A spindle swelling in the middle of the nerve's downward course, about 1.0 by 0.7 cm, with normal nerve above and below", "面神经垂直段中部见约1.0×0.7 cm梭形肿物，上下神经外观正常") },
    ],
    excision: [
      { do: "sep", margin: "lump", tool: "micro-dissector", share: 0.6, say: n("Free the tumour from its bed with blunt strokes. Keep the capsule whole", "钝性分离肿瘤与骨床，保持包膜完整") },
      { do: "divide", tube: "facial", at: U1, tool: "microscissors", first: (t) => { t.field.tubes.get("facial")!.spec.critical = false; }, say: n("Cut the nerve cleanly 0.2 cm above the tumour", "于肿瘤上方0.2 cm处锐性切断神经") }, { do: "divide", tube: "facial", at: U2, tool: "microscissors", say: n("And 0.2 cm below it", "于肿瘤下方0.2 cm处切断") },
      { do: "take", margin: "lump", tool: "forceps", say: n("Lift the tumour out with its cuffs of nerve, for the pathologist", "完整取出肿瘤及两端神经，送病理"), then: (t) => { t.field.trim("facial", U1, U2); gone(t, "tumour"); show(t, true, "slice0", "slice1"); } },
    ],
    "frozen-section": [
      { do: "take", margin: "cut0", tool: "forceps", say: n("Take a thin slice of the upper stump", "取近端断端薄片"), then: (t) => { gone(t, "slice0"); t.field.trim("facial", U1 - 0.7 / L, U1); } }, { do: "take", margin: "cut1", tool: "forceps", say: n("And one of the lower stump. Label them apart", "取远端断端薄片，分别标记"), then: (t) => { gone(t, "slice1"); t.field.trim("facial", U2, U2 + 0.7 / L); } },
      { do: "press", label: n("Wait for the frozen section: schwannoma, both ends clear", "等待冰冻结果：神经鞘瘤，两端切缘阴性") },
    ],
    "gan-harvest": [
      { do: "cut", in: "neck", slit: "neckcut", say: n("A second cut, in a crease of the left side of the neck", "左颈部沿皮纹另作切口") }, ...burn, { do: "open", slit: "neckcut" },
      { do: "clear", region: "web", tool: "dissector", share: 0.55, say: n("Find the great auricular nerve where it crosses the muscle, beside the external jugular vein", "于胸锁乳突肌表面、颈外静脉旁找到耳大神经并游离") }, { do: "place", prop: "rule", tool: "holder", say: n("Measure off 2.5 cm", "量取2.5 cm") },
      { do: "divide", tube: "gan", at: G1, tool: "microscissors", say: n("Cut the nerve at the lower mark", "于下方标记处切断神经") }, { do: "divide", tube: "gan", at: G2, tool: "microscissors", say: n("And at the upper mark", "于上方标记处切断") },
      { do: "take", margin: "gan", part: [G1, G2], tool: "forceps", say: n("Lift the graft out and keep it moist", "取出神经移植段，保持湿润"), then: (t) => { gone(t, "rule"); } },
      { do: "stitch", slit: "neckcut", n: 7, first: (t) => { t.field.slit("neckcut").want = 22; }, say: n("Close the neck", "缝合颈部切口") },
    ],
    graft: [
      { do: "hold", in: "micro", at: "low", tool: "probe", s: 1.6, of: n("the gap between the stumps", "两断端间距"), reads: { label: n("Gap to bridge", "缺损长度"), from: 0, to: Math.round((U2 - U1) * L + 1.4), unit: "mm", digits: 0 } },
      { do: "press", label: n("Trim the graft square at both ends, 1 to 2 mm longer than the gap", "修齐移植神经两端，较缺损长1–2 mm") },
      { do: "place", prop: "graft", tool: "forceps", tol: 3, say: n("Lay the graft in the old bony canal, end to end with both stumps, without tension", "将移植神经置于原面神经骨槽内，两端与断端端端对合，无张力") }, { do: "look", spots: ["up", "low"], s: 1, say: n("Both joins lie flush, held by the canal. The report's discussion says no stitch was used; if a join slips, fix it with glue or a fine stitch", "两处对合良好，由骨槽固定。原报告讨论称未缝合；如对合处移位，用纤维蛋白胶或细线固定") },
    ],
    closure: [
      { do: "place", prop: "foam1", tool: "forceps" }, { do: "place", prop: "foam2", tool: "forceps" },
      { do: "stitch", in: "main", slit: "wound", n: 10, first: (t) => { t.field.slit("wound").want = 26; }, say: n("Close the periosteum, then the skin", "依次缝合骨膜与皮肤") },
      { do: "place", in: "rest", prop: "ribbon", tool: "forceps", say: n("Pack iodoform gauze into the ear canal. It stays in on purpose: write it down", "外耳道填塞碘仿纱条；属有意留置，须记录") }, { do: "place", prop: "pad", say: n("Put on the pressure dressing", "加压包扎") },
    ],
  },
  hazards: { "graft-before-margins": { notes: ["setting"] }, "cutting-burr-nerve": { hurts: ["facial"] } },
  synthetic: [
    "the shape of the cut and how the periosteum is raised",
    "how far the mastoid is drilled, and opening the antrum to find the nerve",
    "the thickness of the bone left over the nerve, and how it is lifted off",
    "the chorda tympani is left out of the picture: the record does not say what became of it",
    "how the slices of the stumps are taken",
    "where the neck is cut, and the course of the nerve and vein there",
    "the length of the gap in the model, 14 to 15 mm",
    "that both joins are laid end to end with no stitch, held by the canal alone",
    "sewing the neck and the wound",
    "the advice to fix a join that slips with glue or a fine stitch",
    "about 40 mL of blood lost: not recorded",
  ],
});
