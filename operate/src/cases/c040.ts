/** 40 · A cancer of the lower stomach: vessels and nodes taken, the lower stomach removed, and the rest joined to the small bowel. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, Curve, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { apron, bagOut, closeUp, dome, fan, front, laid, land, liver, morePorts, nodeFat, openEntry, pancreas, patches, runOn, scope, slope, wave, type PortAt } from "../fields/lap.ts";
import { malePelvis } from "../fields/lap2.ts";
import { bowel, colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [66, 16], mm: 12, name: ["left main", "左侧主操作孔"] },
  { at: [84, 56], mm: 5, name: ["left upper", "左上腹辅助孔"] },
  { at: [-66, 16], mm: 5, name: ["right lower", "右侧腹操作孔"] },
  { at: [-84, 56], mm: 5, name: ["right upper", "右上腹辅助孔"] },
];
const EYE: V3 = [2, 8, 116], TO: V3 = [2, -2, -30];
/** The stomach from the gullet to the second part of the duodenum. */
const PATH: V3[] = [[16, 50, -86], [36, 42, -66], [56, 22, -46], [54, -4, -30], [32, -21, -18], [4, -25, -14], [-20, -18, -20], [-36, -12, -32], [-52, -18, -42], [-60, -36, -48], [-54, -54, -50]];
const LINE = new Curve(PATH, 12), at = (u: number): V3 => LINE.at(u);
const R = (u: number): number => 9 + 17 * smooth(0.04, 0.26, u) - 6.5 * smooth(0.42, 0.62, u) - 9.5 * smooth(0.62, 0.73, u) + 2.5 * smooth(0.76, 0.84, u) + 0.5 * Math.sin(u * 40);
/** On the outside (greater) or inside (lesser) of its bend. */
const curveAt = (u: number, side: 1 | -1, by = 0, fore = 0.25): V3 => { const p = at(u), t = LINE.tangent(u), c = sub(p, [8, 16, -46]), g = norm(sub(c, mul(t, dot(c, t)))), f = norm(add(mul(g, side), [0, 0, fore])); return mad(p, f, R(u) + by); };
const TUMOUR = curveAt(0.6, -1, -1, 0.9);
const STUMP = 0.8, UPPER = 0.4;

/** Past (+) or before (−) a cut across the stomach at `u`. */
const side = (u: number) => { const c = at(u), t = LINE.tangent(u); return (p: V3): number => dot(sub(p, c), t); };
/** The two staple rows a cut leaves, one on each side, hidden until it is fired. */
const rows = (id: string, u: number): PropSpec[] => [-1, 1].map((k) => { const c = mad(at(u), LINE.tangent(u), k * 3.4), t = LINE.tangent(u), w = norm(cross(t, norm(sub(EYE, c)))), f = norm(cross(w, t)), out = dot(f, sub(EYE, c)) > 0 ? f : mul(f, -1), r = R(u) - 0.2; return laid(`${id}${k}`, ["the staple line", "钉线"], "staples", 1.05, [-1.25, -0.65, 0, 0.65, 1.25].map((a) => add(c, add(mul(w, Math.sin(a) * r), mul(out, Math.cos(a) * r)))), { out }); });
/** The stapler has fired: the stomach is parted there, its edges held by staples. */
const fired = (id: string, u: number) => (t: Theatre): void => { const f = t.field, c = at(u), s = side(u), r = R(u) + 5; f.take("body", (x, y, z) => Math.max(Math.abs(s([x, y, z])) - 1.3, Math.hypot(x - c[0], y - c[1], z - c[2]) - r - 4), add(c, [-r - 5, -r - 5, -r - 5]), add(c, [r + 5, r + 5, r + 5]), { at: c, dry: 0 }); for (const k of [-1, 1]) f.show(`${id}${k}`); };

function around(h: boolean): { back: VolSpec; liver: VolSpec; colon: VolSpec; col: Sdf; lv: Sdf } {
  const back = dome({ c: [0, 0, 20], r: [124, 94, 116], lo: [-124, -98, -104], hi: [124, 100, 76], h: 3.1, thick: 9, still: true });
  const lv = liver({ at: [-30, 56, -30], k: 0.98 }), col = colon([[-116, -46, -8], [-88, -58, 6], [-46, -64, 14], [2, -66, 18], [54, -62, 14], [94, -46, 2], [118, -26, -18]], 14, 3);
  return {
    lv, col: col.solid,
    back: { ...back.spec, name: n("the back wall", "后腹膜"), layers: [{ kind: "fatVeil", in: patches(24, 0.05, 3) }, { kind: "thinPeritoneum" }] },
    liver: { id: "liver", name: n("the liver", "肝脏"), solid: lv, lo: [-122, 10, -120], hi: [72, 102, 2], h: 2.6, moves: 0.6, critical: true, still: true, layers: [{ kind: "hepar" }] },
    colon: { id: "colon", name: n("the transverse colon", "横结肠"), solid: col.solid, lo: [-122, -90, -36], hi: [122, -10, 40], h: h ? 2.6 : 3, moves: 0.7, critical: true, still: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }] },
  };
}
function field(): FieldSpec {
  const a = around(true), sto = rough(blend(18, tube(PATH, R), ellipsoid([62, 42, -66], [27, 27, 25])), 1.3, 26, 3);
  const pan = pancreas([[96, 18, -84], [62, 14, -74], [28, 8, -66], [2, 4, -60], [-20, -4, -58], [-38, -22, -60], [-46, -44, -60]], (u) => 11 + 3 * smooth(0.7, 1, u));
  const us = [0.24, 0.32, 0.4, 0.48, 0.56, 0.64, 0.7], hem = us.map((u) => curveAt(u, 1, -1));
  const drape = cut(apron(hem, hem.map((q, i): V3 => [q[0] * 1.12 + (i - 3) * -1.5, Math.min(q[1] - 14, -54 + 12 * smooth(50, 90, q[0])), 20 - 0.0012 * q[0] ** 2]), 2.8, 6), union(grow(sto, -1.5), grow(a.col, -1.5)));
  const film = cut(fan([0.12, 0.22, 0.34, 0.46, 0.58, 0.68].map((u) => curveAt(u, -1, -1, 0)), [[6, 50, -84], [2, 42, -76], [-6, 36, -68], [-16, 32, -62], [-28, 28, -58], [-40, 22, -56]], 1.5, 5, { lumps: 0.8, seed: 5, sag: [0, 0, 4] }), union(grow(sto, -1.5), grow(a.lv, -1.5)));
  const EPI = wave([[-24, -46, -48], [-22, -42, -36], [-20, -37, -24], curveAt(0.66, 1, 2.5, 0.5), curveAt(0.56, 1, 3, 0.6), curveAt(0.46, 1, 3, 0.6), curveAt(0.35, 1, 3, 0.6), curveAt(0.28, 1, 0, 0.3)], 0.8, 2), EPV = wave([[-32, -50, -46], [-30, -44, -34], [-27, -38, -22], add(curveAt(0.65, 1, 3, 0.5), [-3, -3, 1]), add(curveAt(0.56, 1, 3.2, 0.5), [0, -3.4, 0]), add(curveAt(0.46, 1, 3, 0.5), [1, -3.4, 0]), add(curveAt(0.35, 1, 3, 0.5), [3.2, -1, 0]), add(curveAt(0.28, 1, 1, 0.3), [2, 0, -4])], 0.8, 7);
  const RG = wave([[-34, 16, -58], [-34, 10, -50], [-32, 4, -42], [-26, -1, -34]], 0.8, 3);
  const LGA = wave([[4, 14, -58], [9, 20, -56], [16, 24, -54], [24, 24, -50], curveAt(0.3, -1, 0, 0.4)], 0.8, 4), LGV = wave([[-6, 10, -56], [0, 15, -54], [8, 17, -51], [18, 18, -48], curveAt(0.36, -1, 0, 0.4)], 0.8, 9);
  const CHA = wave([[6, 12, -60], [-8, 10, -56], [-22, 11, -56], [-34, 16, -60], [-40, 30, -64]], 1, 5), SPL = wave([[6, 12, -60], [22, 18, -62], [44, 20, -66], [70, 26, -74], [96, 30, -84]], 2.4, 3);
  const six = cut(nodeFat([-26, -38, -28], [12, 9, 10], 2), union(grow(sto, 0.3), tube(EPI, 2.6), tube(EPV, 2.8), grow(a.col, 0.5))), five = cut(nodeFat([-30, 5, -42], [9, 8, 8], 5), union(grow(sto, 0.3), tube(RG, 2.2))), seven = cut(nodeFat([6, 14, -52], [18, 8, 8], 8), union(grow(sto, 0.3), tube(LGA, 2.8), tube(LGV, 2.8), tube(CHA, 5)));
  const bump = both(rough(ellipsoid(TUMOUR, [12, 10, 10]), 2.6, 6, 3), rough((x, y, z) => Math.abs(sto(x, y, z)) - 2.4, 1.1, 5, 6)), b = (c: V3, r: number): { lo: V3; hi: V3 } => ({ lo: add(c, [-r, -r, -r]), hi: add(c, [r, r, r]) });
  const reg = (id: string, s: Sdf, c: V3, r: number, name: [string, string]): Record<string, { in: string; region: Sdf; lo: V3; hi: V3; name: ReturnType<typeof n> }> => ({ [id]: { in: id, region: (x, y, z) => s(x, y, z) - 1, ...b(c, r), name: n(...name) } });
  return {
    ...scope(EYE, TO, 104, [0, -0.86, 0.5]),
    volumes: [
      a.back, a.liver, a.colon,
      { id: "pancreas", name: n("the pancreas", "胰腺"), solid: pan, lo: [-64, -62, -92], hi: [108, 34, -44], h: 1.9, moves: 0.3, critical: true, still: true, layers: [{ kind: "lobules" }] },
      { id: "body", name: n("the stomach", "胃"), solid: sto, lo: [-76, -72, -100], hi: [96, 76, 10], h: 1.95, moves: 0.6, critical: true, still: true, layers: [{ kind: "belly", to: 3.4 }, { kind: "mucosa" }] },
      { id: "drape", name: n("the gastrocolic ligament", "胃结肠韧带"), solid: drape, lo: [-46, -68, -44], hi: [100, 22, 34], h: 1.6, layers: [{ kind: "omentum" }] },
      { id: "film", name: n("the lesser omentum", "小网膜"), solid: film, lo: [-50, -14, -92], hi: [50, 60, -16], h: 1.35, loose: true, layers: [{ kind: "omentum", in: patches(15, 0.15, 2) }, { kind: "thinPeritoneum" }] },
      { id: "six", name: n("the infrapyloric nodes", "幽门下淋巴结"), solid: six, ...b([-26, -38, -28], 16), h: 1.1, layers: [{ kind: "nodes" }] },
      { id: "five", name: n("the suprapyloric nodes", "幽门上淋巴结"), solid: five, ...b([-30, 5, -42], 13), h: 1.1, layers: [{ kind: "nodes" }] },
      { id: "seven", name: n("the nodes along the left gastric and common hepatic arteries", "胃左动脉与肝总动脉旁淋巴结"), solid: seven, ...b([6, 14, -52], 23), h: 1.3, layers: [{ kind: "nodes" }] },
      { id: "tumour", name: n("the tumour in the antrum", "胃窦肿瘤"), solid: bump, ...b(TUMOUR, 16), h: 1.1, critical: true, still: true, layers: [{ kind: "invaded" }] },
    ],
    tubes: [
      { id: "stomach", name: n("the stomach", "胃"), kind: "belly", pts: PATH, r: R, flow: "bowel", hidden: true },
      { id: "epiA", name: n("the right gastroepiploic artery", "胃网膜右动脉"), kind: "bigArtery", pts: EPI, r: 1.6, flow: "artery" }, { id: "epiV", name: n("the right gastroepiploic vein", "胃网膜右静脉"), kind: "bigVein", pts: EPV, r: 1.9, flow: "vein" },
      { id: "rightGastric", name: n("the right gastric artery", "胃右动脉"), kind: "bigArtery", pts: RG, r: 1.3, flow: "artery" },
      { id: "leftA", name: n("the left gastric artery", "胃左动脉"), kind: "bigArtery", pts: LGA, r: 2, flow: "artery" }, { id: "leftV", name: n("the left gastric vein", "胃左静脉"), kind: "bigVein", pts: LGV, r: 2, flow: "vein" },
      { id: "hepatic", name: n("the common hepatic artery", "肝总动脉"), kind: "bigArtery", pts: CHA, r: 2.6, flow: "artery", critical: true }, { id: "splenic", name: n("the splenic artery", "脾动脉"), kind: "bigArtery", pts: SPL, r: 2.7, flow: "artery", critical: true },
    ],
    regions: {
      drape: { in: "drape", region: (x, y, z) => Math.max(drape(x, y, z) - 1.5, x - 66), lo: [-45, -67, -43], hi: [68, 21, 33], name: n("the gastrocolic ligament, along the colon", "沿横结肠上缘的胃结肠韧带") },
      film: { in: "film", region: (x, y, z) => film(x, y, z) - 1, lo: [-49, -13, -91], hi: [49, 59, -17], name: n("the lesser omentum", "小网膜") },
      ...reg("six", six, [-26, -38, -28], 16, ["the infrapyloric nodes with their fat", "幽门下淋巴结及脂肪"]), ...reg("five", five, [-30, 5, -42], 13, ["the suprapyloric nodes", "幽门上淋巴结"]), ...reg("seven", seven, [6, 14, -52], 23, ["the nodes along the left gastric and common hepatic arteries", "胃左动脉及肝总动脉旁淋巴结"]),
    },
    margins: [{ id: "distal", in: "body", region: (x, y, z) => { const p: V3 = [x, y, z]; return Math.max(-side(UPPER)(p), side(STUMP)(p)); }, lo: [0, 0, 0], hi: [1, 1, 1], along: [at(0.62)], name: n("the lower stomach", "远端胃") }],
    props: [...rows("pylorus", STUMP), ...rows("gastric", UPPER)],
    spots: { liver: land(a.lv, [-50, 30, 80], [0, 0.05, -1]), tumour: add(TUMOUR, [0, 2, 6]), colon: [20, -60, 34], fundus: [66, 40, -40], body: curveAt(UPPER, 1, 1, 2) },
    lo: [-112, -86, -94], hi: [114, 94, 56], breathes: [0.15, -0.6, 0.6],
  };
}

/* ---------------- the joins ---------------- */
const LIMB: V3[] = [[74, -70, -14], [44, -60, 4], [23, -44, 10], [34, -16, 12], [18, 0, 12], [-8, -8, 12], [-7, -42, 10], [-26, -62, 2], [-58, -72, -10], [-98, -76, -26]];
function joins(): FieldSpec {
  const a = around(false), gut = bowel(LIMB, 12.5, 4), rest = rough(tube([[30, 66, -76], [54, 56, -58], [52, 38, -38], [34, 25, -18], [22, 19, -9]], (u) => 14 + 13 * smooth(0, 0.35, u) - 5 * smooth(0.7, 1, u)), 1.2, 24, 3);
  const topOnly: Sdf = (_x, y) => -24 - y, lowOnly: Sdf = (_x, y) => y + 21, top = both(gut, topOnly), low = both(gut, lowOnly);
  const joinA = both(blend(7, gut, rest), topOnly), joinB = blend(9, low, both(ellipsoid([8, -44, 10], [9, 14, 9]), lowOnly));
  const seamA = [-1, 8, 17, 26, 35].map((x): V3 => land(joinA, [x, 9.5 - 0.004 * (x - 17) ** 2, 80], [0, 0, -1])), seamB = [-33, -39, -45, -51, -56].map((y): V3 => land(joinB, [8, y, 80], [0, 0, -1]));
  const outA = slope(joinA, seamA[2], 4), outB = slope(joinB, seamB[2], 4), gash = (s: V3[], o: V3): Sdf => { const t = tube(s, 2.1); return (x, y, z) => { if (t(x, y, z) > 9) return 6; let m = 9; for (let k = -6; k <= 3; k++) m = Math.min(m, t(x - o[0] * k, y - o[1] * k, z - o[2] * k)); return m; }; };
  const stump = tube([[-40, -8, -36], [-54, -16, -42], [-62, -36, -48], [-54, -58, -50]], 12), om = apron([[-90, -52, 14], [-40, -58, 24], [20, -60, 26], [84, -46, 16]], [[-80, -76, 40], [-30, -84, 48], [24, -86, 50], [90, -70, 40]], 3.2, 8);
  const gutLayers: VolSpec["layers"] = [{ kind: "jejunal", to: 2.2 }, { kind: "mucosa" }];
  return {
    ...scope([4, 0, 112], [8, -14, -8], 92, [0, -0.86, 0.5]),
    volumes: [
      a.back, a.liver,
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-100, -96, 0], hi: [100, -36, 60], h: 2.4, still: true, layers: [{ kind: "omentum" }] },
      { id: "stump", name: n("the duodenal stump", "十二指肠残端"), solid: rough(stump, 0.8, 12, 2), lo: [-78, -76, -66], hi: [-24, 8, -20], h: 2, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "remnant", name: n("the rest of the stomach", "残胃"), solid: rest, lo: [4, -6, -96], hi: [88, 92, 18], h: 2.1, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "loop", name: n("the loop of jejunum", "空肠袢"), solid: top, lo: [-26, -26, -6], hi: [52, 18, 30], h: 1.6, moves: 0.6, critical: true, still: true, layers: gutLayers },
      { id: "limbs", name: n("the two limbs of the loop", "输入袢与输出袢"), solid: low, lo: [-104, -90, -42], hi: [92, -18, 28], h: 2, moves: 0.6, critical: true, still: true, layers: gutLayers },
      { id: "meso", name: n("the mesentery of the loop", "空肠系膜"), solid: cut(fan([[23, -46, 4], [32, -30, 5], [30, -15, 6], [16, -8, 6], [0, -16, 6], [-6, -40, 4]], [[20, -66, -24], [16, -62, -28], [12, -60, -30], [8, -60, -30], [2, -62, -28], [-4, -68, -24]], 2, 4, { lumps: 0.8, seed: 3 }), grow(gut, -1.5)), lo: [-14, -76, -36], hi: [44, 0, 14], h: 1.4, still: true, layers: [{ kind: "omentum" }] },
      { id: "joinA", name: n("the stomach joined to the jejunum", "胃空肠吻合口"), solid: cut(joinA, gash(seamA, outA)), lo: [-26, -26, -96], hi: [88, 92, 30], h: 1.75, moves: 0.5, hidden: true, layers: [{ kind: "belly", in: (x, y, z) => rest(x, y, z) - gut(x, y, z) + 40 * smooth(2.6, 3.4, -joinA(x, y, z)) }, { kind: "mucosa", in: (x, y, z) => joinA(x, y, z) + 2.8 }, { kind: "jejunal" }] },
      { id: "joinB", name: n("the two limbs joined", "Braun吻合口"), solid: cut(joinB, gash(seamB, outB)), lo: [-104, -90, -42], hi: [92, -18, 30], h: 1.9, moves: 0.5, hidden: true, layers: gutLayers },
    ],
    slits: [
      { id: "openA", name: n("the opening left by the stapler, stomach to jejunum", "胃空肠共同开口"), path: seamA, out: outA, depth: 6, max: 9, in: ["joinA"], open: true, thread: "vicryl" },
      { id: "openB", name: n("the opening left by the stapler, between the limbs", "两肠袢共同开口"), path: seamB, out: outB, depth: 6, max: 8, in: ["joinB"], open: true, thread: "vicryl" },
    ],
    props: [
      laid("runA", ["the running suture", "连续缝线"], "running", 3.6, seamA, { out: outA, n: 10, gauge: 0.34 }), laid("runB", ["the running suture", "连续缝线"], "running", 3.4, seamB, { out: outB, n: 7, gauge: 0.34 }),
      laid("lineS", ["the staple line on the stump", "十二指肠残端钉线"], "staples", 1.1, [[-41, 4, -31], [-32, -1, -27], [-31, -10, -25], [-37, -19, -28]], { out: [0.75, 0.2, 0.62] }, true),
      laid("drain", ["the drain", "引流管"], "line", 2.6, [[-96, 6, 40], [-74, 0, 6], [-54, 4, -20], [-34, 8, -28], [-14, 12, -32]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { loop: [16, 2, 26], cross: lerp3(seamA[2], [17, 8, 26], 0.5), braun: [8, -44, 22], stump: [-36, -8, -24], treitz: [58, -66, 2], away: [8, -44, 22] },
    lo: [-110, -88, -88], hi: [110, 92, 50], breathes: [0.15, -0.6, 0.6],
  };
}
const gone = (t: Theatre): void => { const f = t.field; for (const id of ["tumour", "epiA", "epiV", "drape", "gastric1", "pylorus-1"]) f.show(id, false); f.trim("rightGastric", 0.5, 1); f.trim("leftA", 0.5, 1); f.trim("leftV", 0.5, 1); };
const vessel = (id: string, a: number, b: number, c: number): [{ do: "clip"; tube: string; at: number[] }, { do: "divide"; tube: string; at: number }] => [{ do: "clip", tube: id, at: [a, b, c] }, { do: "divide", tube: id, at: (b + c) / 2 }];
op({
  num: 40, field,
  also: { joins, survey: () => malePelvis({}), skin: () => front({ ports: PORTS, target: [0, 34], size: 224, mini: { at: [0, 66], len: 50, name: ["the small upper abdominal cut", "上腹小切口"] }, extra: { props: [{ ...bagOut([0, 66], 44), at: [0, 66, 52] }] } }) },
  steps: {
    ports: [...openEntry([11, 13]), ...morePorts(1, 4)],
    explore: [{ do: "look", in: "main", spots: ["liver", "tumour", "colon", "fundus"], say: n("Look round: liver, the mass in the antrum near the lesser curve, colon and omentum, upper stomach", "探查：肝脏、胃窦近小弯侧肿物、结肠与网膜、胃上部") }, { do: "look", in: "survey", spots: ["pouch", "left"], say: n("The pelvis and the lining of the belly: no spread", "盆腔与腹膜：未见转移") }],
    "greater-curve": [
      { do: "eat", in: "main", region: "drape", tool: "harmonic", share: 0.62 },
      ...vessel("epiV", 0.1, 0.2, 0.34), ...vessel("epiA", 0.06, 0.12, 0.22),
      { do: "eat", region: "six", tool: "harmonic", share: 0.6 },
    ],
    duodenum: [
      { do: "clear", region: "film", share: 0.6 },
      ...vessel("rightGastric", 0.12, 0.3, 0.62),
      { do: "eat", region: "five", tool: "harmonic", share: 0.6 },
      { do: "staple", tube: "stomach", at: STUMP, say: n("Set the stapler across the duodenum just below the pylorus, hold, then fire", "于幽门下方横跨十二指肠置入闭合器，压榨后击发"), then: fired("pylorus", STUMP) },
    ],
    "lesser-curve": [
      ...vessel("leftV", 0.12, 0.26, 0.48), ...vessel("leftA", 0.12, 0.24, 0.46),
      { do: "eat", region: "seven", tool: "harmonic", share: 0.6 }, { do: "seal", tool: "bipolar" },
    ],
    "gastric-transection": [
      { do: "hold", at: "tumour", tool: "probe", s: 2, of: n("the tumour, by the light of the gastroscope inside: measure up to the line of division", "借助胃镜光源确认肿瘤位置：测量至预定切线的距离"), reads: { label: n("Tumour to the line", "肿瘤至切线"), from: 0, to: 5, unit: "cm", digits: 1 } },
      { do: "staple", tube: "stomach", at: UPPER, say: n("Set the stapler across the body of the stomach, hold, then fire", "横跨胃体置入闭合器，压榨后击发"), then: fired("gastric", UPPER) },
      { do: "take", margin: "distal", tool: "grasper", first: gone, say: n("Lift the lower stomach away with its nodes", "将远端胃连同淋巴结整块移开") },
    ],
    gastrojejunostomy: [
      { do: "look", in: "joins", spots: ["treitz", "loop"], say: n("Follow the bowel from the ligament of Treitz to a loop that reaches the stomach easily", "自屈氏韧带起选取可无张力上提的空肠袢") },
      { do: "hold", at: "loop", tool: "stapler", s: 2.6, of: n("the stapler, one jaw in the stomach and one in the jejunum: hold to compress, then it fires", "闭合器两钳口分别置入残胃与空肠：压榨后击发"), reads: { label: n("Compression", "压榨"), from: 0, to: 15, unit: "s", digits: 0 }, cue: "staple", then: (t) => { const f = t.field; f.show("joinA"); f.show("remnant", false); f.show("loop", false); } },
      { do: "stitch", slit: "openA", n: 9, say: n("Close the common opening with a running stitch", "连续缝合关闭共同开口"), then: runOn("openA", "runA") },
    ],
    braun: [
      { do: "hold", at: "braun", tool: "stapler", s: 2.6, of: n("the stapler between the two limbs, side to side: hold to compress, then it fires", "闭合器行输入袢与输出袢侧侧吻合：压榨后击发"), reads: { label: n("Compression", "压榨"), from: 0, to: 15, unit: "s", digits: 0 }, cue: "staple", then: (t) => { const f = t.field; f.show("joinB"); f.show("limbs", false); } },
      { do: "stitch", slit: "openB", n: 7, say: n("Close this opening too", "关闭共同开口"), then: runOn("openB", "runB") },
    ],
    extraction: [
      { do: "cut", in: "skin", slit: "mini" }, { do: "open", slit: "mini" },
      { do: "place", prop: "sack", tool: "hand", tol: 5, say: n("Draw the bag with the stomach out through the small cut", "经小切口取出装有标本的标本袋"), then: (t) => t.field.show("sack", false) },
      { do: "wash", in: "joins", at: "cross", ml: 1000, of: n("the belly: the small cut is covered and the gas is back", "腹腔（小切口暂时封闭，恢复气腹）") }, { do: "dry" },
      { do: "look", spots: ["stump", "loop", "braun"], say: n("Check the duodenal stump and both joins: dry and pink", "检查十二指肠残端与两处吻合口：无出血，血运良好") },
      { do: "place", prop: "drain", tool: "grasper", tol: 4 },
    ],
    closure: [{ do: "stitch", in: "skin", slit: "mini", n: 5, say: n("Close the small cut: fascia first, then skin", "关闭小切口：先缝筋膜，再缝皮肤") }, ...closeUp(PORTS, "joins")],
  },
  hazards: { "blind-transection": { hurts: ["tumour"] } },
  synthetic: ["open first port, five ports in the usual fan, gas pressure 11 to 13 mmHg", "right gastroepiploic, right gastric and left gastric vessels clipped at their origin with three clips each", "extent of the node clearance: infrapyloric, suprapyloric, and along the left gastric and common hepatic arteries", "linear stapler across the duodenum just below the pylorus and across the body of the stomach, 5 cm above the tumour", "tumour found by the light of a gastroscope", "stapled side-to-side joins, the openings closed with a running stitch, for both the gastrojejunostomy and the Braun join", "upper midline cut of 5 cm, 1 L washout, a drain by the duodenal stump", "the small cut covered so that the gas holds during the last look"],
});
