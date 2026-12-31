/** 85 · Bronchiectasis of the left lung: lower lobe and S3+4+5 taken out, S1+2 alone kept with its veins. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, mul, norm, sub, type V3 } from "../core/vec.ts";
import { grow, rough, union, type Sdf } from "../core/sdf.ts";
import { between, blend, both, cage, cut, dome, drainOut, fold, laid, land, lay, lump, lungSkin, mop, noise3, oneLung, onSurface, patches, pipe, portsIn, portsOut, scope, sideAt, sideOn, stapling, tube, twoLungs, underWater, wave, type PortAt } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** Left chest: the front of the patient is at the left of the picture. */
const PORTS: PortAt[] = [
  { at: [6, -46], mm: 10, name: ["camera", "观察孔"] },
  { at: [-34, 26], mm: 12, cut: 24, name: ["utility", "主操作孔"] },
  { at: [58, -38], mm: 10, name: ["rear", "后方操作孔"] },
];
const TO: V3 = [4, 4, -34], EYE: V3 = [10, -16, 76];
const LO: V3 = [-86, -86, -86], HI: V3 = [84, 96, -8];
/* ---------------- the hilum ---------------- */
const APEX = fold([18, 66, -28], [46, 30, 18], { spin: 0.12, seed: 3 }), FRONT = fold([-50, 12, -26], [30, 54, 17], { spin: 0.16, seed: 7 }), LOWER = fold([54, -34, -28], [33, 50, 19], { spin: 0.3, seed: 5 });
const Q = {
  trunk: [[-30, 8, -66], [-12, 25, -55], [4, 29, -51], [17, 22, -48], [23, 8, -45]] as V3[],
  lowerA: [[23, 8, -45], [25, -4, -42], [29, -15, -37], [37, -25, -30]] as V3[],
  a3: [[4, 29, -45], [-4, 32, -39], [-14, 35, -33], [-27, 37, -28]] as V3[],
  a45: [[21, 7, -40], [10, 5, -35], [-3, 2, -31], [-16, -2, -27], [-28, -4, -24]] as V3[],
  a12: [[12, 26, -44], [16, 36, -40], [19, 46, -35]] as V3[],
  spv: [[-26, -22, -58], [-22, -8, -52], [-17, 6, -49], [-9, 20, -46], [2, 36, -42], [10, 46, -36]] as V3[],
  v3: [[-17, 8, -46], [-24, 14, -40], [-32, 19, -32], [-38, 22, -28]] as V3[],
  v45: [[-22, -9, -49], [-28, -13, -42], [-34, -16, -34], [-40, -17, -28]] as V3[],
  ipv: [[-4, -35, -56], [8, -36, -47], [20, -38, -40], [34, -40, -32]] as V3[],
  main: [[-20, 16, -68], [-4, 11, -58], [6, 6, -54]] as V3[],
  b12: [[-2, 11, -55], [2, 24, -52], [10, 42, -42]] as V3[],
  b3: [[-3, 12, -53], [-9, 19, -46], [-18, 26, -38], [-30, 30, -30]] as V3[],
  b45: [[1, 5, -53], [-9, -2, -47], [-20, -8, -39], [-32, -11, -30]] as V3[],
  lowerB: [[6, 6, -54], [13, -6, -50], [21, -18, -44], [33, -29, -34]] as V3[],
};
const at = (q: V3[], u: number): V3 => new Curve(q, 8).at(u);
function hilum(): FieldSpec {
  const wall = cage(true, { lo: [-84, -96, -76], hi: [88, 112, 44], h: 3 }), mid = between(true, { lo: LO, hi: HI, h: 2.4 });
  const roots = union(tube(Q.trunk, 7.9), tube(Q.lowerA, 6.2), tube(Q.a3, 3.1), tube(Q.a45, 3.3), tube(Q.a12, 3.4), tube(Q.spv, 6), tube(Q.v3, 3.4), tube(Q.v45, 3.6), tube(Q.ipv, 6.4), tube(Q.main, 8), tube(Q.b3, 4), tube(Q.b45, 4.2), tube(Q.lowerB, 6.6)), keep = union(grow(roots, 0.15), grow(APEX, 0.3), grow(FRONT, 0.3), grow(LOWER, 0.3), grow(mid.solid, 0.3));
  const near: Sdf = blend(8, tube([[24, 8, -39], [27, -6, -36], [32, -18, -31]], 7), tube([[18, 8, -36], [4, 4, -31], [-10, 1, -27], [-20, -2, -25]], 6)), far: Sdf = blend(8, tube([[-20, 8, -43], [-28, 14, -37], [-34, 19, -31]], 7), tube([[-22, -9, -45], [-29, -13, -39], [-35, -15, -33]], 7), tube([[2, 31, -41], [-10, 34, -35], [-20, 36, -31]], 5.5));
  const padA = cut(rough(near, 2, 7, 4), keep), padB = cut(rough(far, 2, 7, 8), union(keep, grow(padA, 0.3))), padC = cut(rough(blend(7, tube([[8, 2, -48], [16, -12, -44], [24, -22, -38]], 9), tube([[14, -36, -46], [26, -38, -37]], 8.4)), 1.8, 7, 2), union(keep, grow(padA, 0.3)));
  const lung = (id: string, name: [string, string], s: Sdf, lo: V3, hi: V3, h: number, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid: s, lo, hi, h, moves: 0.7, critical: true, still: true, layers: lungSkin(), ...more });
  /** Lung ruined by its widened bronchi: shrunken, dusky, with small cysts under the pleura. */
  const ill = (s: Sdf, seed: number): VolSpec["layers"] => lungSkin(false, [{ kind: "thorax-lung-sick", in: (x, y, z) => Math.max(-s(x, y, z) - 2.2, -6 * noise3(x / 15 + seed, y / 15, z / 15) - 3 * noise3(x / 5, y / 5 + seed, z / 5) + 0.2) }]);
  const cysts = (s: Sdf, seed: number, c: V3, r: V3): Sdf => { const pts = Array.from({ length: 26 }, (_, i): V3 => land(s, [c[0] + r[0] * 1.5 * noise3(i * 1.7, seed, 2), c[1] + r[1] * 1.5 * noise3(i * 1.3, seed, 7), 40], [0, 0, -1])).filter((q) => q[2] < 30), rad = pts.map((_, i) => 2.7 + 2.4 * Math.abs(noise3(i * 2.1, 3, seed))); return (x, y, z) => { let d = s(x, y, z); if (d > 6 || d < -6) return d; for (let i = 0; i < pts.length; i++) { const q = Math.hypot(x - pts[i][0], y - pts[i][1], z - pts[i][2]) - rad[i], h = Math.max(2.4 - Math.abs(d - q), 0) / 2.4; d = Math.min(d, q) - h * h * 0.6; } return d; }; };
  const sickFront = cysts(FRONT, 3, [-50, 8, 0], [24, 44, 0]), sickLower = cysts(LOWER, 8, [54, -34, 0], [26, 42, 0]);
  const vessels: TubeSpec[] = [
    pipe("trunk", ["the left pulmonary artery", "左肺动脉"], "thorax-lung-artery", Q.trunk, 7.4, "artery", { critical: true }), pipe("a12", ["the artery to S1+2", "S1+2动脉"], "thorax-lung-artery", Q.a12, 3, "artery", { critical: true }), pipe("spv", ["the superior pulmonary vein with the branch from S1+2", "左上肺静脉及S1+2属支"], "thorax-lung-vein", Q.spv, (u) => 5.6 - 2.4 * u, "vein", { critical: true }),
    pipe("main", ["the left main bronchus", "左主支气管"], "thorax-bronchus", Q.main, 7.6, "air", { critical: true }), pipe("b12", ["the bronchus to S1+2", "S1+2支气管"], "thorax-bronchus", Q.b12, 4, "air", { critical: true }),
    pipe("lowerA", ["the lower lobe artery", "左肺下叶动脉"], "thorax-lung-artery", Q.lowerA, 5.6, "artery"), pipe("a45", ["the lingular artery", "舌段动脉"], "thorax-lung-artery", Q.a45, 2.8, "artery"), pipe("a3", ["the artery to the anterior segment", "前段动脉"], "thorax-lung-artery", Q.a3, 2.7, "artery"),
    pipe("ipv", ["the inferior pulmonary vein", "左下肺静脉"], "thorax-lung-vein", Q.ipv, 5.9, "vein"), pipe("v45", ["the lingular vein", "舌段静脉"], "thorax-lung-vein", Q.v45, 3.1, "vein"), pipe("v3", ["the vein of the anterior segment", "前段静脉"], "thorax-lung-vein", Q.v3, 2.9, "vein"),
    pipe("lowerB", ["the lower lobe bronchus", "左肺下叶支气管"], "thorax-bronchus", Q.lowerB, 6, "air"), pipe("b45", ["the lingular bronchus", "舌段支气管"], "thorax-bronchus", Q.b45, 3.7, "air"), pipe("b3", ["the bronchus of the anterior segment", "前段支气管"], "thorax-bronchus", Q.b3, 3.5, "air"),
  ];
  const pad = (id: string, name: [string, string], s: Sdf, lo: V3, hi: V3): VolSpec => ({ id, name: n(...name), solid: s, lo, hi, h: 1.2, moves: 0.4, loose: true, layers: [{ kind: "thorax-film", in: patches(8, 0.03, 4) }, { kind: "thorax-fat" }] });
  const region = (id: string, s: Sdf, lo: V3, hi: V3, name: [string, string]) => ({ [id]: { in: id, region: ((x, y, z) => s(x, y, z) - 1) as Sdf, lo: add(lo, [1, 1, 1]), hi: add(hi, [-1, -1, -1]), name: n(...name) } });
  const d = dome(true, { top: -80, lo: [-84, -126, -96], hi: [92, -74, 30], h: 3 });
  // S1+2 filled again, up in the dome of the chest, its cut face stapled
  const up = fold([14, 74, -26], [54, 38, 28], { spin: 0.1, seed: 3, aired: true });
  return {
    ...scope(EYE, TO, 126, [-0.05, -0.3, -0.95]),
    volumes: [
      wall.spec, mid.spec, d.spec,
      lung("apical", ["S1+2, to be kept", "拟保留的S1+2"], APEX, [-34, 30, -52], [70, 102, -4], 1.9), lung("front", ["S3+4+5, shrunken and scarred", "S3+4+5（支气管扩张）"], sickFront, [-86, -50, -48], [-14, 72, -2], 1.8, { layers: ill(FRONT, 2) }), lung("lower", ["the lower lobe, shrunken and scarred", "左肺下叶（支气管扩张）"], sickLower, [12, -90, -52], [96, 22, -2], 1.9, { layers: ill(LOWER, 5) }),
      lung("apicalUp", ["S1+2, filled, up in the apex", "复张并位于胸顶的S1+2"], up, [-46, 28, -58], [74, 114, 8], 2.3, { hidden: true, layers: lungSkin(true) }),
      pad("padA", ["the fat in the fissure over the arteries", "叶间裂内动脉表面组织"], padA, [-30, -30, -48], [44, 20, -14]), pad("padB", ["the fat over the veins in front", "前肺门静脉表面组织"], padB, [-46, -26, -56], [8, 46, -18]), pad("padC", ["the tissue over the bronchi and the inferior vein", "支气管及下肺静脉表面组织"], padC, [0, -50, -60], [38, 12, -24]),
    ],
    tubes: [...wall.bundles, ...mid.tubes, ...vessels],
    regions: { ...region("padA", padA, [-30, -30, -48], [44, 20, -14], ["the arteries in the fissure", "叶间动脉"]), ...region("padB", padB, [-46, -26, -56], [8, 46, -18], ["the veins in front, and the artery to S3", "前方静脉及S3动脉"]), ...region("padC", padC, [0, -50, -60], [38, 12, -24], ["the bronchi and the inferior vein", "支气管及下肺静脉"]) },
    margins: [lump("frontOut", "front", [-50, 12, -14], n("S3+4+5", "S3+4+5")), lump("lowerOut", "lower", [54, -34, -14], n("the lower lobe", "左肺下叶"))],
    props: [
      { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(land(FRONT, [-46, 20, 40], [0, 0, -1]), [0, 0, -3]), dir: [-0.55, 0.1, 0.83], up: [0, 1, 0], size: 9, shown: true },
      { id: "ring2", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(land(LOWER, [50, -22, 40], [0, 0, -1]), [0, 0, -3]), dir: [0.6, -0.1, 0.78], up: [0, 1, 0], size: 9, shown: true },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [6, -34, 6], dir: [0, 0.5, 0.86], size: 86 },
      { id: "water", name: n("saline in the chest", "胸腔内盐水"), model: "thorax-water", at: [4, 4, -4], dir: [0, 0, 1], up: [0, 1, 0], size: 190, args: { height: 150 } },
      laid("held", ["the staple line on S1+2", "S1+2肺钉线"], "staples", 1.05, onSurface(up, ([[-34, 60], [-24, 50], [-10, 44], [6, 42], [22, 41], [40, 43], [54, 48]] as [number, number][]).map(([x, y]): V3 => [x, y, -10]), norm(sub([10, 46, -8], EYE)), 0.2), { out: [0, -0.4, 0.9] }),
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.6, [[56, 92, -30], [66, 62, -28], [62, 26, -20], [44, -14, -4], [24, -50, 24], [10, -76, 44]]),
    ],
    spots: { front: land(FRONT, [-52, -6, 40], [0, 0, -1]), lower: land(LOWER, [56, -40, 40], [0, 0, -1]), apical: land(APEX, [16, 62, 40], [0, 0, -1]), stumpLow: at(Q.lowerB, 0.3), stump3: at(Q.b3, 0.35), apex: [16, 66, 2], line: [8, 44, -4], bleed: [6, 4, -46] },
    lo: [-80, -90, -80], hi: [84, 100, 20], breathes: [-0.1, -0.5, 0.4],
  };
}
/* ---------------- the plane between S1+2 and its neighbours ---------------- */
const PEYE: V3 = [-4, -20, 66], PTO: V3 = [-2, 4, -26];
const LOBE: Sdf = blend(16, fold([10, 30, -28], [54, 36, 19], { spin: 0.08, seed: 11 }), fold([-8, -22, -26], [58, 37, 19], { spin: 0.10, seed: 13 }), fold([2, 4, -29], [56, 30, 17], { spin: 0.06, seed: 15 }));
const up2 = (x: number, y: number): V3 => { const q = land(LOBE, [x, y, 40], [0, 0, -1]); return q[2] > 30 ? [x, y, -26] : q; };
const BORDER = ([[-70, 16], [-56, 14.5], [-40, 13], [-22, 10], [-4, 6.5], [14, 4], [32, 3.5], [48, 5], [66, 7]] as [number, number][]).map(([x, y]) => up2(x, y));
const V12A: V3[] = ([[52, 12.5], [42, 10], [30, 9], [16, 9.4], [2, 11.6], [-14, 15], [-28, 19], [-37, 26], [-42, 33]] as [number, number][]).map(([x, y]) => add(up2(x, y), [0, 0, -1.0])), V12D: V3[] = ([[25, 9.2], [18, 14], [8, 18], [0, 25], [-3, 36]] as [number, number][]).map(([x, y]) => add(up2(x, y), [0, 0, -1.0]));
const PLANE = stapling({ id: "cutp", vol: "lobe", solid: LOBE, line: BORDER, count: 3, across: [0, -1, 0], eye: PEYE, deep: 42, spare: grow(tube(V12A, 1.9), 0.8), lobe: n("the lung along the plane", "段间平面肺组织") });
function plane(): FieldSpec {
  const wall = cage(true, { lo: [-84, -90, -76], hi: [84, 112, 30], h: 3.2 }), veins = union(tube(V12A, 2), tube(V12D, 1.7));
  // lung still lying over the veins
  const over: Sdf = cut(both(rough(union(tube(V12A, 5), tube(V12D, 4.4)), 1.6, 6, 3), rough(grow(LOBE, 2.4), 0.7, 5, 5)), union(grow(LOBE, 0.15), grow(veins, 0.1)));
  const wedge: Sdf = (x, y, z) => -PLANE.side(x, y, z) + 1.6 * noise3(x / 4, y / 4, z / 4), look = norm(sub(PTO, PEYE));
  const box: Pick<VolSpec, "lo" | "hi"> = { lo: [-74, -66, -58], hi: [72, 74, 2] };
  return {
    ...scope(PEYE, PTO, 112, [-0.05, -0.3, -0.95]),
    volumes: [
      wall.spec,
      { id: "back", name: n("the mediastinum", "纵隔"), solid: rough((x, y, z) => (z + 60 - 0.003 * x * x) * 0.95, 2.4, 22, 4), lo: [-80, -80, -72], hi: [80, 90, -30], h: 3, moves: 0.3, still: true, layers: [{ kind: "thorax-fat", in: patches(24, 0.12, 5) }, { kind: "thorax-pleura" }] },
      { id: "lobe", name: n("the upper lobe", "左肺上叶"), solid: LOBE, ...box, h: 1.7, moves: 0.7, critical: true, still: true, hidden: true, layers: [PLANE.edge, ...lungSkin(false, [{ kind: "thorax-lung-aired", in: (x, y, z) => Math.max(wedge(x, y, z), -LOBE(x, y, z) - 1.8) }])] },
      { id: "dark", name: n("the upper lobe, let down", "萎陷的左肺上叶"), solid: LOBE, ...box, h: 2, moves: 0.7, critical: true, still: true, layers: lungSkin() }, { id: "aired", name: n("the upper lobe, filled", "充气的左肺上叶"), solid: grow(LOBE, 2.6), lo: [-78, -70, -60], hi: [76, 78, 5], h: 2.2, moves: 0.7, critical: true, still: true, hidden: true, layers: lungSkin(true) },
      { id: "over", name: n("the lung over the veins", "静脉表面的肺组织"), solid: over, lo: [-48, -2, -34], hi: [62, 42, 0], h: 0.95, moves: 0.7, loose: true, layers: [{ kind: "thorax-lung-raw", in: patches(7, 0.1, 6) }, { kind: "thorax-film" }] },
    ],
    tubes: [...wall.bundles, ...PLANE.tubes, pipe("v12a", ["V1+2a, between S1+2 and S3", "V1+2a（S1+2与S3之间）"], "thorax-lung-vein", V12A, (u) => 2 - 0.9 * u, "vein", { critical: true, moves: 0.7 }), pipe("v12d", ["V1+2d, between S1+2 and S3a, S4a", "V1+2d（S1+2与S3a、S4a之间）"], "thorax-lung-vein", V12D, (u) => 1.7 - 0.8 * u, "vein", { critical: true, moves: 0.7 })],
    regions: { over: { in: "over", region: (x, y, z) => over(x, y, z) - 1, lo: [-47, -1, -33], hi: [61, 41, -1], name: n("the two veins in the plane", "段间平面内的两支静脉") } },
    margins: [{ id: "gone", in: "lobe", region: (x, y, z) => -PLANE.side(x, y, z), lo: [0, 0, 0], hi: [1, 1, 1], along: [[-10, -24, -14]], name: n("S3+4+5", "S3+4+5") }],
    props: [...PLANE.props, { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(up2(26, 48), [0, 0, -3]), dir: [0.5, 0.4, 0.77], up: [0, 1, 0], size: 9, shown: true }],
    spots: { a: add(at(V12A, 0.7), [0, 0, 2]), d: add(at(V12D, 0.6), [0, 0, 2]), kept: up2(16, 40), leave: up2(-14, -24), bleed: up2(0, 20) },
    lo: [-76, -70, -66], hi: [76, 80, 16], breathes: [-0.1, -0.4, 0.4],
    ...(void look, void mul, {}),
  };
}
const skin = (): FieldSpec => sideOn({ left: true, ports: PORTS, props: [{ id: "sack", name: n("the bag with the specimen", "装有标本的标本袋"), model: "sack", at: add(sideAt(-34, 26, true), [0, 0, 32]), dir: [0.1, -0.2, 1], up: [0, 1, 0], size: 58 }, drainOut(sideAt(6, -46, true), 4.6, [0.7, -0.8, 0.1])] });
const fire = (tube: string, u: number, en: string, zh: string): Goal => ({ do: "staple", tube, at: u, say: n(en, zh), then: (t) => mop(t) });
const swap = (t: Theatre, on: string): void => { for (const id of ["dark", "aired", "lobe"]) t.field.show(id, id === on); };

op({
  num: 85, field: hilum, also: { skin, plane },
  steps: {
    ports: portsIn({ ports: PORTS }),
    exploration: [
      { do: "look", in: "main", spots: ["front", "lower", "apical"], first: (t) => oneLung(t, 4), say: n("Look round: S3+4+5 and the lower lobe are shrunken, dusky and cystic. S1+2 looks sound", "探查：S3+4+5及左肺下叶萎缩、暗红、呈囊状改变，S1+2外观尚好") },
      { do: "hold", at: "lower", tool: "thorax-hold", s: 1.5, of: n("the lower lobe: stiff, with widened bronchi inside", "左肺下叶：质韧，内有扩张支气管") },
    ],
    vessels: [
      { do: "eat", region: "padA", tool: "harmonic", share: 0.62, say: n("Open the fissure down on to the artery and free its branches", "打开叶间裂，显露并游离动脉分支") },
      fire("lowerA", 0.52, "White cartridge across the lower lobe artery", "白色钉仓离断左肺下叶动脉"),
      fire("a45", 0.5, "Then the lingular artery", "离断舌段动脉"),
      { do: "eat", region: "padB", tool: "harmonic", share: 0.62, say: n("Clear the front of the hilum: the veins of S3 and the lingula, and the artery to S3", "分离前肺门：显露S3及舌段静脉、S3动脉") },
      fire("a3", 0.56, "The artery to the anterior segment. The one to S1+2 stays", "离断前段动脉，保留S1+2动脉"),
      fire("v3", 0.55, "The vein of the anterior segment", "离断前段静脉"),
      fire("v45", 0.55, "The lingular vein", "离断舌段静脉"),
      { do: "eat", region: "padC", tool: "harmonic", share: 0.6, say: n("Divide the ligament below and clear the inferior vein and the bronchi", "离断下肺韧带，游离下肺静脉及支气管") },
      fire("ipv", 0.55, "The inferior pulmonary vein", "离断左下肺静脉"),
    ],
    bronchi: [
      fire("lowerB", 0.55, "Green cartridge across the lower lobe bronchus", "绿色钉仓离断左肺下叶支气管"),
      fire("b45", 0.52, "The lingular bronchus", "离断舌段支气管"),
      fire("b3", 0.55, "The bronchus of the anterior segment", "离断前段支气管"),
      { do: "look", spots: ["stumpLow", "stump3"], s: 0.8, say: n("The bronchus, artery and vein of S1+2 are whole", "S1+2的支气管、动脉、静脉完整") },
    ],
    "intersegmental-veins": [
      { do: "clear", in: "plane", region: "over", tool: "dissector", share: 0.6, say: n("Tease the lung off the two veins that mark the plane, V1+2a and V1+2d", "钝性分离，显露标志段间平面的V1+2a和V1+2d") },
      { do: "look", spots: ["a", "d"], s: 0.8, say: n("Both veins run on the side to be kept. Leave them there", "两支静脉位于保留侧，予以保留") },
    ],
    "inflation-deflation": [
      { do: "dial", label: n("airway pressure to fill the whole upper lobe", "使左肺上叶全部充气的气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 5, ok: [15, 25], then: (t) => swap(t, "aired") },
      { do: "dial", label: n("let it down again: airway pressure", "再次萎陷：气道压"), unit: "cmH₂O", min: 0, max: 25, step: 1, start: 20, ok: [0, 0], then: (t) => swap(t, "lobe") },
      { do: "look", spots: ["kept", "leave"], s: 1, say: n("S1+2 empties through its bronchus. S3+4+5 stays full of air, and the border is the plane", "S1+2经其支气管萎陷，S3+4+5仍充气，两者分界即段间平面") },
    ],
    "plane-division": [
      ...PLANE.goals.map((g, i): Goal => ({ ...g, say: [n("Set the stapler along the border from the front edge, below the vein. Hold, then fire", "自前缘沿分界置钉，位于静脉下方，压榨后击发"), n("Carry on along the plane. Keep V1+2a and V1+2d out of the jaws", "沿段间平面继续，勿将V1+2a、V1+2d夹入钉仓"), n("Last cartridge, to the back edge", "末枚钉仓，直至后缘")][i] })),
      { do: "take", margin: "gone", tool: "grasper", say: n("Lift S3+4+5 off the plane", "沿段间平面提起S3+4+5"), first: (t) => { t.pieceOf("gone"); for (let i = 0; i < 3; i++) t.field.show(`cutp${i}row1`, false); } },
      { do: "take", in: "main", margin: "lowerOut", tool: "grasper", say: n("Gather the lower lobe with it, ready for the bag", "连同左肺下叶一并提起，准备装袋"), first: (t) => { const f = t.field; for (const id of ["frontOut", "lowerOut"]) t.pieceOf(id); for (const [id, u] of [["lowerA", 0.57], ["a45", 0.56], ["a3", 0.62], ["v3", 0.6], ["v45", 0.6], ["ipv", 0.6], ["lowerB", 0.6], ["b45", 0.58], ["b3", 0.6]] as const) f.trim(id, u, 1); for (const id of ["ring", "ring2", "padA", "padB", "padC"]) f.show(id, false); }, then: (t) => { t.toss("frontOut"); mop(t); } },
      { do: "place", prop: "bag", tool: "grasper", then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the bag out through the utility cut", "经主操作孔取出标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    "re-expansion": [
      { do: "seal", in: "main", tool: "bipolar", say: n("Check the stumps and the cut face and seal the oozing points", "检查各残端及段间创面，处理渗血点") },
      { do: "hold", at: "apical", tool: "thorax-hold", s: 1.8, of: n("S1+2: lead it up into the apex, untwisted, while it is filled", "S1+2：充气时将其摆放至胸顶，避免扭转"), then: (t) => { twoLungs(t); mop(t); lay(t, "apicalUp", "held"); t.field.show("apical", false); } },
      ...underWater({ at: "line", ml: 1000, ok: [10, 20], spots: ["stumpLow", "stump3", "line"], look: n("Stumps and staple line under water: no bubbles", "水下观察各残端及钉线：无气泡") }),
      { do: "look", spots: ["apex"], s: 1.2, say: n("S1+2 fills the apex and its veins run straight", "S1+2充分复张，充填胸顶，静脉走行无扭转") },
    ],
    closure: [
      { do: "place", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the chest drain up behind S1+2", "将胸腔引流管置于S1+2后方") },
      { do: "hold", in: "skin", at: "port0", tool: "needle", s: 1.8, of: n("the drain, out through the camera port: tie it in and connect the water seal", "引流管（经观察孔引出）：缝扎固定并接水封瓶"), first: (t) => { t.field.show("trocar0", false); lay(t, "drain-out"); } },
      ...portsOut({ ports: PORTS }),
    ],
  },
  hazards: { "staple-intersegmental-vein": { hurts: ["v12a", "v12d"] }, "close-collapsed": {} },
  synthetic: [
    "a fall of 4 points of saturation on one lung",
    "order of the nine vessels and bronchi, and the colour of the cartridges",
    "airway pressures: 15 to 25 cmH2O to show the plane, 10 to 20 for the test under water",
    "that S3+4+5 stays full while S1+2 empties when the lung is let down",
    "three firings along the plane",
    "drain through the camera port, saline volume, number of stitches",
    "shape of the hilum and of the lobes, and the small cysts drawn on the sick lung",
  ],
});
