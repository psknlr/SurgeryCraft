/** 115 · A hernia beside a colostomy, mended from outside the peritoneum: the spaces opened and joined, the bowel freed, the hole narrowed, and a mesh laid over it and the colon drawn to the side. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { add, norm, smooth, type V3 } from "../core/vec.ts";
import { noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { closeUp, cutIn, fan, front, laid, land, patches, runOn, scope, strands, wave, type PortAt } from "../fields/lap.ts";
import { froth, lay, mop, sheetOn, veil } from "../fields/lap2.ts";
import { bowel, colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [-76, -58], mm: 12, name: ["camera", "观察孔"] },
  { at: [-46, -76], mm: 5, name: ["right lower", "右下操作孔"] },
  { at: [-70, -4], mm: 5, name: ["right upper", "右上操作孔"] },
];
/* ---------------- in front of the bladder and behind the rectus, seen from the right hip across to the left: head to the left, feet to the right ---------------- */
const roofAt = (x: number, z: number): number => 45 - 0.0021 * (z + 30) ** 2 - 0.0012 * x * x + 1.2 * noise3(x / 26, z / 26, 2);
function field(): FieldSpec {
  const roof: Sdf = (x, y, z) => Math.max((roofAt(x, z) - y) * 0.86, y - roofAt(x, z) - 14), far: Sdf = (x, y, z) => (z + 116 + 0.0016 * x * x + 2 * noise3(x / 20, y / 20, 5)) * 0.9;
  const shell: Sdf = (x, y, z) => Math.max(blend(16, (a, b, c) => (roofAt(a, c) - b) * 0.86, far)(x, y, z), y - 62, -z - 124), pubis = rough(blend(8, capsule([84, -34, 60], [92, -26, -20], 15), capsule([92, -26, -20], [96, -16, -90], 13)), 1, 12, 3);
  const sacTop = rough(blend(14, ellipsoid([-26, -116, -40], [150, 88, 128]), ellipsoid([-60, -34, -60], [40, 16, 26]), ellipsoid([-10, -36, -24], [34, 13, 26])), 1.2, 20, 6), bladder = rough(ellipsoid([50, -48, -16], [40, 30, 44]), 1.4, 18, 2);
  const xs = [-122, -84, -42, 0, 42, 84, 122], high = xs.map((x): V3 => [x, roofAt(x, -30) + 1, -30]), low = xs.map((x): V3 => [x, -40 + 0.0012 * x * x, -100 + 0.0006 * x * x]);
  const hang = fan(high, low, 2.5, 3, { lumps: 0.35, seed: 4, sag: [0, -7, 3] }), sheath = cut(hang, union(grow(roof, -2.5), grow(pubis, -1)));
  const EPI = wave([[112, 8, -74], [78, 26, -72], [40, 36, -66], [0, 38, -62], [-44, 38, -60], [-104, 34, -58]], 1.4, 3), EPV = EPI.map((q) => add(q, [1, -1.5, 5])), lines = union(tube(EPI, 2.4), tube(EPV, 2.5)), bundles = [-52, -14, 24].map((x, i): V3[] => wave([[x - 6, -6, -108], [x - 2, 8, -101], [x + 3, 20, -96], [x + 8, 28, -88]], 0.8, i));
  const under = union(sacTop, bladder), floorAt = (x: number, z: number): number => land(under, [x, 40, z], [0, -1, 0], 0)[1];
  const curtain = (x0: number, x1: number, z0: number, z1: number, count: number, seed: number): Sdf => { const X = [0, 0.25, 0.5, 0.75, 1].map((t) => x0 + (x1 - x0) * t), wob = (i: number, k: number): number => 4 * noise3(i * 1.7, seed, k); return strands(X.map((x, i): V3 => { const z = z0 + wob(i, 1); return [x, roofAt(x, z) - 0.4, z]; }), X.map((x, i): V3 => { const z = z1 + wob(i, 5); return [x + 5 * noise3(i, seed, 9), floorAt(x, z), z]; }), count, seed, { r: 0.95, foot: 1.5, veil: 1.05, sag: [0, 0, 3] }); };
  const infront = cut(union(curtain(-72, 46, 14, 20, 10, 2), curtain(-78, 44, 2, 4, 11, 5), curtain(-74, 48, -10, -12, 10, 8)), grow(hang, 1)), retzius = cut(union(curtain(38, 92, -22, -8, 7, 3), curtain(34, 90, -36, -30, 7, 11), curtain(36, 88, -48, -50, 7, 6)), union(pubis, grow(hang, 1)));
  const behind = cut(froth(rough(tube([[-92, 26, -64], [-30, 28, -66], [30, 27, -66], [84, 16, -70]], 14), 2.5, 12, 3), 0.1, [7, 5, 5], 9), union(union(lines, ...bundles.map((q) => tube(q, 1.8))), union(grow(roof, -0.5), grow(hang, 0.5), grow(pubis, 0.5))));
  const strip = (x: number, y: number, z: number): number => Math.max(-z - 48 - 2 * Math.sin(x * 0.13), 33 - 0.0016 * x * x - y - 9, Math.abs(x + 4) - 82), arc = (x: number, _y: number, z: number): number => 26 - x + 0.012 * (z + 66) ** 2;
  return {
    ...scope([-6, -2, 92], [2, 5, -50], 130, [0, -0.94, 0.3]),
    volumes: [
      { id: "roof", name: n("the rectus muscle and side wall", "腹直肌与侧腹壁"), solid: shell, lo: [-122, -70, -124], hi: [122, 60, 66], h: 3, moves: 0.2, still: true, fibre: [1, 0.02, 0], layers: [{ kind: "sheathing", in: (_x, _y, z) => Math.abs(z + 24) - 5.5 - 1.2 * Math.sin(_x * 0.2) }, { kind: "sheathing", in: (x, y, z) => Math.abs(z + 97 - 0.05 * y) - 4 - 1.5 * Math.sin(x * 0.17) }, { kind: "fatVeil", in: patches(17, 0.2, 5) }, { kind: "muscle" }] },
      { id: "pubis", name: n("the pubic bone and Cooper's ligament", "耻骨及Cooper韧带"), solid: pubis, lo: [64, -56, -108], hi: [120, 2, 66], h: 2.2, moves: 0, still: true, layers: [{ kind: "sheathing", in: (_x, y) => -y - 20 }, { kind: "periosteum" }] },
      { id: "floor", name: n("the peritoneal sac", "腹膜囊"), solid: sacTop, lo: [-122, -70, -114], hi: [96, -14, 66], h: 2.4, critical: true, still: true, layers: [{ kind: "fatVeil", in: patches(22, 0.02, 3) }, { kind: "thinPeritoneum" }] },
      { id: "bladder", name: n("the bladder", "膀胱"), solid: bladder, lo: [6, -80, -64], hi: [94, -14, 32], h: 2.1, critical: true, still: true, layers: [{ kind: "perirenal", in: patches(14, -0.12, 8) }, { kind: "detrusor" }] },
      { id: "infront", name: n("the loose tissue in front of the peritoneum", "腹膜前疏松组织"), solid: infront, lo: [-84, -40, -24], hi: [56, 46, 32], h: 1.5, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "retzius", name: n("the loose tissue behind the pubis", "耻骨后间隙疏松组织"), solid: retzius, lo: [28, -40, -60], hi: [98, 46, 0], h: 1.5, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "sheath", name: n("the left posterior rectus sheath", "左侧腹直肌后鞘"), solid: sheath, lo: [-126, -44, -112], hi: [126, 52, -20], h: 1.95, layers: [{ kind: "thinPeritoneum", in: arc }, { kind: "sheathing" }] },
      { id: "behind", name: n("the loose tissue behind the left rectus", "左侧腹直肌后间隙疏松组织"), solid: behind, lo: [-108, 6, -86], hi: [100, 44, -46], h: 1.5, loose: true, layers: [{ kind: "cobweb" }] },
    ],
    tubes: [
      { id: "epiA", name: n("the left inferior epigastric artery", "左侧腹壁下动脉"), kind: "bigArtery", pts: EPI, r: 1.9, flow: "artery", critical: true }, { id: "epiV", name: n("the left inferior epigastric vein", "左侧腹壁下静脉"), kind: "bigVein", pts: EPV, r: 2, flow: "vein", critical: true },
      ...bundles.map((pts, i) => ({ id: `nv${i}`, name: n("a nerve to the rectus, at the semilunar line", "半月线处支配腹直肌的神经血管束"), kind: "cordNerve", pts, r: 1.4, critical: true })),
    ],
    regions: {
      infront: { in: "infront", region: () => -9, lo: [-84, -40, -24], hi: [56, 46, 32], name: n("the space in front of the bladder", "膀胱前间隙") }, retzius: { in: "retzius", region: () => -9, lo: [28, -40, -60], hi: [98, 46, 0], name: n("the space behind the pubis", "耻骨后间隙") },
      strip: { in: "sheath", region: (x, y, z) => Math.max(sheath(x, y, z) - 1.5, strip(x, y, z)), lo: [-90, 12, -54], hi: [82, 50, -22], name: n("the left posterior rectus sheath, 1 cm from the linea alba", "距白线1 cm处的左侧腹直肌后鞘") },
      behind: { in: "behind", region: () => -9, lo: [-108, 6, -86], hi: [100, 44, -46], name: n("the space behind the left rectus, out to the semilunar line", "左侧腹直肌后间隙，直至半月线") },
    },
    spots: { bladder: [44, -20, 14], cooper: [84, -14, -10], alba: [0, 40, -22], epi: EPI[5], semi: [-6, 14, -98], nerve: bundles[1][4], arcuate: [30, 6, -72] },
    lo: [-116, -66, -112], hi: [116, 56, 40], breathes: [0.2, 0.7, 0.3],
  };
}
/* ---------------- the release at the semilunar line, met face on ---------------- */
function release(): FieldSpec {
  const f = (x: number, y: number): number => -30 + 0.0022 * x * x + 0.0012 * y * y + 1.1 * noise3(x / 24, y / 24, 4), slab = (a: number, b: number): Sdf => (x, y, z) => Math.max(z - f(x, y) + a, f(x, y) - b - z) * 0.94;
  const front2 = slab(0, 9.5), deep: Sdf = (x, y, z) => (z + 53 - 0.0016 * x * x - 5 * Math.exp(-((x + 18) ** 2 + (y + 30) ** 2) / 900) - 5 * Math.exp(-((x - 26) ** 2 + (y - 22) ** 2) / 800) - 1.6 * noise3(x / 13, y / 13, 8)) * 0.8, between = cut(froth(both(slab(10.5, 23), (x, y) => Math.hypot(x / 38, y / 36) * 30 - 30), 0.08, [6, 6, 5], 5), grow(deep, 0.2));
  const LINE = [-27, -18, -9, 0, 9, 18, 27].map((x): V3 => [x, -2 + 0.006 * x * x, f(x, -2)]), beams = [-46, -8, 34].map((x, i): V3[] => wave([[x, 58, f(x, 58) + 1.4], [x + 3, 42, f(x + 3, 42) + 1.6], [x + 5, 27, f(x + 5, 27) + 1.4], [x + 6, 17, f(x + 6, 17) + 0.6], [x + 6.5, 12, f(x + 6.5, 12) - 5]], 0.8, i + 2));
  return {
    ...scope([-4, -14, 66], [0, 0, -34], 96, [0, -0.94, 0.3]),
    volumes: [
      { id: "lamina", name: n("the posterior sheath and transversus abdominis", "腹直肌后鞘与腹横肌"), solid: front2, lo: [-86, -66, -44], hi: [86, 66, 4], h: 1.45, moves: 0.8, fibre: [0.05, 1, 0], layers: [{ kind: "sheathing", in: (x, y, z) => f(x, y) - z - 2.6 }, { kind: "muscle" }] },
      { id: "between", name: n("the loose tissue under the muscle", "腹横肌深面疏松组织"), solid: between, lo: [-44, -42, -58], hi: [44, 42, -34], h: 1.2, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "deep", name: n("the peritoneum with its fat", "腹膜及腹膜外脂肪"), solid: both(deep, (_x, _y, z) => -z - 64), lo: [-86, -66, -66], hi: [86, 66, -30], h: 1.9, moves: 0.5, critical: true, still: true, layers: [{ kind: "fatVeil", in: patches(16, 0.05, 3) }, { kind: "thinPeritoneum" }] },
    ],
    tubes: beams.map((pts, i) => ({ id: `nv${i}`, name: n("a nerve and its vessels at the semilunar line", "半月线处神经血管束"), kind: i === 1 ? "bigVein" : "cordNerve", pts, r: 1.5, critical: true })),
    slits: [{ id: "tar", name: n("the posterior sheath, 1 cm inside the semilunar line, 5 cm long", "半月线内侧1 cm处后鞘（长5 cm）"), path: LINE, out: [0, 0, 1], depth: 9.5, max: 30, in: ["lamina"], spring: 0.2 }],
    regions: { between: { in: "between", region: (x, y) => Math.hypot(x / 36, y / 21) * 20 - 20, lo: [-37, -22, -58], hi: [37, 22, -34], name: n("the space out beyond the mid-axillary line", "腋中线以外的侧方腹膜外间隙") } },
    spots: { nerves: beams[1][2], lateral: [0, -2, -46], edge: [-22, 8, -30], edge2: [22, 8, -30] },
    lo: [-80, -60, -60], hi: [80, 60, 16], breathes: [0.2, 0.3, 0.8],
  };
}
/* ---------------- the hole, from inside: her... his left flank is to the left ---------------- */
const zw = (x: number, y: number): number => -48 + 0.0019 * x * x + 0.0022 * y * y;
const HOLE: V3 = [-24, 0, -50], SEAM = [-14, -4, 6, 16, 26, 36].map((x): V3 => [x, 0.004 * (x - 8) ** 2 - 1, zw(x, 0)]);
const NOW: V3[] = [[2, -96, 22], [-4, -70, 6], [-14, -42, -10], [-22, -18, -26], [-24, -3, -46], [-22, 5, -64], [-18, 8, -86]], ASIDE: V3[] = [[-112, -66, 2], [-104, -40, -12], [-88, -20, -22], [-66, -9, -29], [-44, -4, -34], [-29, -1, -43], [-22, 3, -60], [-18, 8, -86]];
function stoma(): FieldSpec {
  const plate2: Sdf = (x, y, z) => (z - zw(x, y) - 0.9 * noise3(x / 19, y / 19, 3)) * 0.93, sheet2: Sdf = (x, y, z) => Math.max(plate2(x, y, z), -z - 78 + 0.0019 * x * x), pocket = rough(blend(8, ellipsoid([6, 2, -66], [36, 25, 17]), ellipsoid(add(HOLE, [0, 0, -10]), [16, 15, 26])), 1.4, 12, 6), gate = tube([[HOLE[0], HOLE[1], -20], [HOLE[0], HOLE[1], -60]], 14.2);
  const thin = tube(SEAM, 1.6), thru: Sdf = (x, y, z) => (z > -34 || z < -66 ? 6 : Math.max(thin(x, y, zw(x, y)), -99)), wall = cut(cut(sheet2, gate, 3), union(thru, both(pocket, (x, y, z) => z - zw(x, y) + 9.5)));
  const col = colon(NOW, 13.5, 3), colB = colon(ASIDE, 13, 3), loop = bowel([[108, -52, 4], [74, -36, -14], [42, -16, -30], [18, -4, -48], [4, 6, -60], [16, 13, -60], [36, 12, -48], [62, 18, -30], [104, 34, -10]], 10.5, 5);
  const stuck = cut(union(veil([[-8, 15, -46], [8, 20, -48], [26, 18, -46], [40, 10, -44]], [[2, 9, -54], [12, 14, -56], [26, 13, -52], [38, 12, -46]], 1.5, 0.02, 3, [0, 0, 3]), veil([[-10, -14, -46], [8, -19, -47], [26, -18, -45], [42, -10, -43]], [[8, -2, -52], [18, -8, -48], [28, -12, -42], [38, -16, -36]], 1.5, 0.02, 6, [0, 0, 3]), veil([[-14, -8, -46], [-16, 4, -48], [-12, 14, -48]], [[2, -2, -52], [-2, 6, -56], [2, 12, -58]], 1.4, 0.04, 9)), union(loop, col.solid));
  // the peritoneum still tethered round the stoma colon: a collar that runs out on to the sac below
  const collarAt = (x: number, y: number): number => { const r = Math.hypot(x + 18, y + 24); return -22 + 13 * smooth(44, 12, r) + 0.0016 * r * r * 0.4; }, collar: Sdf = (x, y, z) => Math.max((Math.abs(z - collarAt(x, y) - 0.8 * noise3(x / 9, y / 9, 2)) - 1.6) * 0.8, Math.hypot((x + 18) / 1.12, y + 24) - 38 - 3 * noise3(x / 11, y / 11, 7));
  const tether = cut(collar, union(grow(col.solid, 0.2), grow(loop, 0.6)));
  const back = sheetOn([-4, 0, 0], [1, 0, 0], [0, 1, 0], 184, 138, (q) => land(union(plate2, colB.solid), [q[0], q[1], 60], [0, 0, -1], 2), 31, 23, [0, 0, 1]), laying = (x: number, y: number): V3 => land(union(plate2, colB.solid), [x, y, 60], [0, 0, -1], 1.6);
  const TACKS: [number, number][][] = [[[-86, 58], [-52, 62], [-18, 62]], [[16, 62], [50, 62], [80, 54]], [[84, 16], [84, -18], [80, -54]], [[46, -62], [10, -62], [-26, -62]], [[-60, -60], [-94, 24], [28, 12]]];
  const hemAt = (x: number, y: number): number => zw(x, y) + 9 + 13 * smooth(-10, -78, y) + 1.4 * noise3(x / 16, y / 16, 5), hem: Sdf = (x, y, z) => Math.max((Math.abs(z - hemAt(x, y)) - 1.7) * 0.8, y + 22 + 6 * Math.sin(x * 0.04) + 2 * noise3(x / 9, 3, 1)), GAP = [-44, -26, -8, 10, 28, 46].map((x): V3 => [x, -50 + 0.004 * x * x, hemAt(x, -50) + 1.7]);
  const wallKinds: VolSpec["layers"] = [{ kind: "thinPeritoneum", in: (x, y, z) => Math.max(pocket(x, y, z) - 4, z - zw(x, y) + 4) }, { kind: "sheathing", in: (x, y) => Math.hypot((x - 5) / 47, y / 34) * 34 - 34 + 3 * noise3(x / 8, y / 8, 4) }, { kind: "sheathing", in: (x, y) => Math.abs(x - 72 - 0.05 * y) - 5 }, { kind: "fatVeil", in: patches(16, 0.24, 7) }, { kind: "muscle" }];
  return {
    ...scope([8, -30, 98], [-2, -4, -38], 176, [0, -0.6, 0.8]),
    volumes: [
      { id: "wall", name: n("the abdominal wall round the hole", "缺损周围腹壁"), solid: wall, lo: [-136, -92, -86], hi: [136, 92, 12], h: 2, moves: 0.6, fibre: [0.06, 1, 0], still: true, layers: wallKinds },
      { id: "colon", name: n("the stoma colon", "造口肠管"), solid: col.solid, lo: [-44, -114, -92], hi: [24, 26, 42], h: 1.7, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "aside", name: n("the stoma colon, laid against the side wall", "外置贴向侧腹壁的造口肠管"), solid: colB.solid, lo: [-134, -86, -92], hi: [2, 26, 22], h: 1.8, critical: true, hidden: true, layers: [{ kind: "taenia", in: both(colB.taenia, rind(colB.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "loop", name: n("the bowel stuck in the sac", "疝囊内粘连肠管"), solid: loop, lo: [-14, -68, -76], hi: [122, 52, 20], h: 1.6, critical: true, layers: [{ kind: "jejunal", to: 2.2 }, { kind: "mucosa" }] },
      { id: "stuck", name: n("the adhesions in the sac", "疝囊内粘连"), solid: stuck, lo: [-22, -26, -64], hi: [48, 26, -28], h: 1.1, layers: [{ kind: "adhesion" }] },
      { id: "tether", name: n("the peritoneum round the stoma colon", "造口肠管周围腹膜"), solid: tether, lo: [-66, -68, -28], hi: [30, 20, 6], h: 1.35, layers: [{ kind: "fatVeil", in: patches(12, 0.24, 5) }, { kind: "thinPeritoneum" }] },
      { id: "hem", name: n("the edge of the peritoneal sac", "腹膜囊边缘"), solid: hem, lo: [-124, -92, -44], hi: [124, -10, 24], h: 1.8, hidden: true, layers: [{ kind: "fatVeil", in: patches(20, 0.1, 5) }, { kind: "thinPeritoneum" }] },
    ],
    slits: [
      { id: "defect", name: n("the hole and the base of the sac", "缺损及疝囊底部"), path: SEAM, out: [0, 0, 1], depth: 9, max: 36, in: ["wall"], open: true, thread: "vicryl" },
      { id: "gap", name: n("the opening in the peritoneum", "腹膜切口"), path: GAP, out: norm([0, 0.2, 1]), depth: 5, max: 17, in: ["hem"], open: true, thread: "vicryl" },
    ],
    regions: {
      tether: { in: "tether", region: () => -9, lo: [-66, -68, -28], hi: [30, 20, 6], name: n("the peritoneum, all the way round the stoma colon", "造口肠管周围一圈腹膜") },
      stuck: { in: "stuck", region: () => -9, lo: [-22, -26, -64], hi: [48, 26, -28], name: n("the adhesions, close to the sac and off the bowel wall", "贴近疝囊、远离肠壁的粘连") },
    },
    props: [
      { id: "mesh", name: n("the polypropylene mesh, 15 × 20 cm", "15×20 cm聚丙烯补片"), model: "drape-net", at: [-4, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { ...back } },
      ...TACKS.map((row, i) => ({ id: `tack${i}`, name: n("tacks", "可吸收钉"), model: "tacks", at: [0, 0, 0] as V3, dir: [0, 0, 1] as V3, up: [0, 1, 0] as V3, size: 4.4, args: { along: row.map(([x, y]) => laying(x, y)) } })),
      laid("seam", ["the barbed suture", "倒刺缝线"], "running", 6, SEAM, { out: [0, 0, 1], n: 7, gauge: 0.5 }), laid("run", ["the running suture", "连续缝线"], "running", 4.6, GAP, { out: norm([0, 0.2, 1]), n: 11, gauge: 0.42 }),
      laid("drain", ["the suction drain", "负压引流管"], "line", 2.9, [[104, -84, 30], [92, -56, -8], [80, -20, -22], [58, 14, -32], [22, 30, -38], [-20, 36, -38]], { mat: "white", stripe: "blue", holes: 16 }),
    ],
    spots: { colonAt: [-14, -46, 4], colonGrip: [-10, -60, 14], loopGrip: [44, -14, -20], rim: [6, 19, -46], rimL: [38, 0, -44], asideAt: [-70, -6, -14], ...Object.fromEntries(TACKS.map((row, i) => [`t${i}`, laying(...row[1])])), over: [0, 40, -40] },
    lo: [-124, -88, -82], hi: [124, 88, 40], breathes: [0.2, 0.4, 1],
  };
}
const tack = (i: number): Goal => ({ do: "hold", at: `t${i}`, tool: "tacker", s: 1, cue: "clip", of: n(`the edge of the mesh, three tacks here (${(i + 1) * 3} of 15)`, `补片边缘：此处3枚钉（${(i + 1) * 3}/15）`), reads: { label: n("Tacks in", "已固定"), from: i * 3, to: (i + 1) * 3, unit: "" }, then: (t) => lay(t, `tack${i}`) });
const skin = (): FieldSpec => front({ ports: PORTS, target: [0, -18], size: 226, extra: { props: [{ id: "bud", name: n("the colostomy", "结肠造口"), model: "stoma", at: [58, -26, 13], dir: [0.12, -0.06, 1], up: [0, 1, 0], size: 36, shown: true }] } });
op({
  num: 115, field,
  also: { release, stoma, skin },
  steps: {
    access: [
      { do: "cut", in: "skin", slit: "port0", say: n("Cut 12 mm of skin, 2 cm above the right anterior superior iliac spine", "于右侧髂前上棘上方2 cm切开皮肤12 mm") },
      { do: "place", prop: "trocar0", tool: "trocar", tol: 5, say: n("Twist the clear-tipped trocar in with the scope inside it, watching each layer of muscle part. Stop outside the peritoneum", "可视穿刺器内置镜头，直视下逐层旋转分开肌层，止于腹膜外") },
      { do: "dial", in: "main", label: n("gas pressure in the space", "腹膜外间隙气压"), unit: "mmHg", min: 0, max: 24, step: 1, start: 4, ok: [12, 12], on: (t, v) => t.body.gas(v) },
    ],
    ports: [
      { do: "clear", region: "infront", tool: "scope-tip", share: 0.55, say: n("Push the scope gently down and across: the loose tissue parts in front of the bladder", "镜推法向下并向对侧轻柔推进，分开膀胱前疏松组织") },
      ...cutIn(1, true), ...cutIn(2),
      { do: "clear", in: "main", region: "retzius", tool: "dissector", share: 0.55, say: n("Now with two hands open the space behind the pubis, down to Cooper's ligament", "双手操作充分打开耻骨后间隙，显露Cooper韧带") },
      { do: "look", spots: ["cooper", "bladder", "alba"], say: n("Name what you see: Cooper's ligament, bladder, linea alba above", "辨认：Cooper韧带、膀胱及上方白线") },
    ],
    retrorectus: [
      { do: "eat", region: "strip", tool: "hook", share: 0.6, say: n("Cut the left posterior sheath 1 cm beyond the linea alba, along its length", "于白线左侧1 cm处沿长轴切开左侧腹直肌后鞘") },
      { do: "clear", region: "behind", tool: "dissector", share: 0.5 },
      { do: "look", spots: ["epi", "semi", "nerve"], say: n("Epigastric vessels stay up on the muscle. At the semilunar line the nerves come through: go no further here", "腹壁下血管留于肌肉侧。半月线处可见神经血管束：此处勿再向外") },
    ],
    tar: [
      { do: "cut", in: "release", slit: "tar", to: 2.8, tool: "hook", say: n("Open the posterior sheath 1 cm inside the semilunar line, 5 cm downwards", "于半月线内侧1 cm切开后鞘，向下5 cm") },
      { do: "cut", slit: "tar", tool: "hook", say: n("Now the transversus muscle under it: lift its fibres on the hook and divide them", "再以电钩挑起并离断深面的腹横肌纤维") },
      { do: "open", slit: "tar", tool: "soft-grasper" },
      { do: "clear", region: "between", tool: "dissector", share: 0.5 },
      { do: "look", spots: ["nerves", "lateral"], say: n("The space runs out to the side. The nerves above the cut are whole", "侧方间隙已打开，切口上方神经血管束完整") },
    ],
    peritoneum: [
      { do: "eat", in: "stoma", region: "tether", tool: "harmonic", share: 0.6, say: n("Cut the peritoneum all the way round the stoma colon and out to the side, so that the spaces meet behind it", "环形切开造口肠管周围腹膜并向侧方延长，使其后方各间隙贯通") },
      { do: "hold", at: "colonAt", tool: "grasper", s: 1.2, of: n("the stoma colon: lift it and see that the space runs on behind it", "造口肠管：提起确认其后方间隙贯通") },
    ],
    sac: [
      { do: "eat", region: "stuck", tool: "harmonic", share: 0.6 },
      { do: "hold", at: "loopGrip", tool: "grasper", s: 1.4, of: n("the freed bowel: draw it gently out of the sac", "已松解肠管：轻柔牵出疝囊"), then: (t) => { t.field.vols.get("loop")!.poseGoal = [34, -40, 34]; } },
      { do: "look", spots: ["loopGrip"], s: 1.4, say: n("Look along the freed bowel: no hole, no burn. If it were open, this mesh would not go in", "逐段查看松解后的肠壁：无破口、无热损伤。若有破损，则不放此补片") },
      { do: "hold", at: "rim", tool: "probe", s: 1.6, first: (t) => t.field.show("loop", false), of: n("the edge of the hole: measure it", "缺损边缘：测量"), reads: { label: n("Longest measure of the hole", "缺损长径"), from: 0, to: 6, unit: "cm", digits: 1 } },
    ],
    "defect-closure": [
      { do: "hold", at: "colonGrip", tool: "grasper", s: 1.3, of: n("the stoma colon: lay it over against the side wall. It reaches without pull", "造口肠管：贴向侧腹壁，长度充裕、无张力"), then: (t) => { t.field.show("colon", false); t.field.show("aside"); mop(t); } },
      { do: "dial", label: n("room to leave beside the colon", "造口肠管旁预留间隙"), unit: "mm", min: 0, max: 20, step: 1, start: 0, ok: [8, 14], on: (t, v) => { if (v > 0 && v < 4) t.field.say({ type: "note", code: "setting" }); } },
      { do: "stitch", slit: "defect", n: 6, say: n("Close the hole with the base of the sac, 2-0 barbed suture, from the middle towards the colon. Stop short of it", "以2-0倒刺线连同疝囊底部自内侧向肠管方向关闭缺损，近肠管处留空"), then: runOn("defect", "seam") },
    ],
    mesh: [{ do: "place", prop: "mesh", tool: "grasper", tol: 6, say: n("Lay the mesh over the closed hole and over the colon that runs to the side", "将补片平铺，覆盖已关闭的缺损及外侧走行的造口肠管") }, ...[0, 1, 2, 3, 4].map(tack)],
    "peritoneal-closure": [{ do: "stitch", slit: "gap", n: 8, first: (t) => { t.field.show("hem"); mop(t); }, say: n("Close the peritoneum with running 3-0 absorbable suture, so that no bowel touches the mesh", "以3-0可吸收线连续缝合关闭腹膜，使肠管不接触补片"), then: runOn("gap", "run") }],
    closure: [
      { do: "place", prop: "drain", tool: "grasper", tol: 5, say: n("Lay a suction drain in the space in front of the peritoneum, on low suction", "腹膜前间隙放置负压引流管，维持低负压") },
      { do: "look", spots: ["over", "asideAt"], say: n("Let the gas down slowly and watch the peritoneum press the mesh flat", "直视下缓慢放气，观察腹膜将补片压平") },
      ...closeUp(PORTS, "stoma"),
    ],
  },
  hazards: { "hook-on-bowel": { hurts: ["loop", "colon"] }, "strangle-stoma": { hurts: ["aside"], notes: ["setting"] } },
  synthetic: ["how the bladder, pubis, epigastric vessels, nerves and semilunar line lie in the space", "size and place of the two 5 mm ports, given in the record as teaching design", "the sheath and the transversus cut in two passes along the same line", "how the bowel and the stoma colon sit in the sac, and how far each moves when drawn", "the freed bowel looked over and found whole", "a gap of 8 to 14 mm kept beside the colon", "six bites for the hole and eight for the peritoneum", "where the fifteen tacks go, three at a time", "drain laid over the mesh and brought out low on the right"],
});
