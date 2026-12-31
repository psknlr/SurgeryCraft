/** 013 · A huge tumour standing out of the right liver: seen through the laparoscope, then removed with segments V, VI and VIII by an open operation, with the gallbladder and nodes. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { add, smooth, type V3 } from "../core/vec.ts";
import { abdomen, backwall, fan, gallbladder, goIn, goOut, lump, mass, nodeFat, opened, organ, packAt, strands, tieCut, vessel } from "../fields/organs.ts";
import { apron, dome, falciform, front, gallbladder as gb0, laid, land, liver, morePorts, openEntry, patches, scope, type PortAt } from "../fields/lap.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

/* ---------------- through the laparoscope ---------------- */
const PORTS: PortAt[] = [{ at: [0, 0], mm: 10, name: ["camera", "观察孔"] }, { at: [4, 78], mm: 12, name: ["upper midline", "上腹正中操作孔"] }];
const EYE: V3 = [34, 0, 126];
function scopeView(): FieldSpec {
  const lo: V3 = [-140, -92, -124], hi: V3 = [120, 98, 88], d = dome({ c: [-12, 6, 10], r: [124, 88, 128], lo, hi, h: 2.8, still: true, thick: 6.5, tendon: [{ c: [-20, 34, -112], r: [70, 46, 46] }] });
  const L = liver({ at: [16, 6, -20], k: 1.04, big: 1.18, edge: 4 }), T: V3 = [-54, -2, 4], mass1 = rough(blend(12, ellipsoid(T, [44, 37, 32]), ellipsoid(add(T, [24, 16, 8]), [22, 20, 18]), ellipsoid(add(T, [-22, 14, 6]), [20, 19, 17]), ellipsoid(add(T, [6, -20, 10]), [22, 17, 17])), 2.4, 14, 3), whole = cut(L, grow(d.solid, 1));
  const top = [-84, -66, -44, -24].map((x): V3 => land(mass1, [x, 90, 0], [0, -1, 0])), roof = top.map((q): V3 => land(d.solid, q, [0.05, 1, -0.2]));
  const col = colon([[-132, -62, 14], [-104, -62, 10], [-60, -68, 24], [0, -70, 30], [54, -66, 26], [108, -54, 10]], 16, 5), fal = cut(falciform([[34, -20, 0], [30, 0, -4], [26, 22, -14], [22, 40, -40], [20, 50, -80]], [[52, 44, 16], [48, 66, 8], [42, 84, -8], [34, 88, -34], [28, 80, -80]], 4.4), union(grow(d.solid, -1.5), grow(L, -2)));
  return {
    ...scope(EYE, [-30, 0, -20], 124, [0.25, -0.92, 0.2]),
    volumes: [
      d.spec, { id: "liver", name: n("the liver", "肝脏"), solid: whole, lo: [-134, -80, -118], hi: [112, 92, 30], h: 2.5, moves: 0.7, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: mass1, lo: [-108, -50, -34], hi: [0, 48, 48], h: 1.7, moves: 0.7, critical: true, still: true, layers: [{ kind: "hepar", in: (x, y, z) => 0.5 * (z - 14) + 14 * fbm3(x / 22, y / 22, z / 22, 2) }, { kind: "cystic", in: rough(sphere(add(T, [24, 18, 16]), 15), 2, 9, 2) }, { kind: "treated" }] },
      { id: "bandsL", name: n("the light adhesions to the diaphragm", "肿瘤与膈肌间的疏松粘连"), solid: strands(top, roof, 8, 3, { r: 1, foot: 2, veil: 1.1 }), lo: [-104, 14, -40], hi: [-8, 98, 48], h: 1.6, layers: [{ kind: "adhesion" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: gb0([4, -34, 2], [10, -30, -44], 11), lo: [-16, -56, -56], hi: [30, -10, 22], h: 1.6, critical: true, layers: [{ kind: "gall" }] },
      { id: "falciform", name: n("the round and falciform ligaments", "肝圆韧带与镰状韧带"), solid: fal, lo: [10, -40, -94], hi: [68, 98, 28], h: 1.9, layers: [{ kind: "omentum", in: patches(20, 0.12, 4) }, { kind: "thinPeritoneum" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: col.solid, lo: [-150, -94, -20], hi: [120, -34, 54], h: 2.8, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, (x, y, z) => -col.solid(x, y, z) - 0.8) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: apron([[-70, -56, 28], [-20, -58, 42], [40, -58, 42], [92, -50, 28]], [[-60, -74, 56], [-10, -82, 64], [44, -82, 64], [92, -70, 54]], 3.4, 4), lo: [-80, -94, 10], hi: [104, -40, 78], h: 2.4, layers: [{ kind: "omentum" }] },
    ],
    spots: { tumour: add(T, [0, 0, 34]), bulge: add(T, [24, 18, 26]), bands: [-54, 52, 8], left: [66, 30, 0], low: [10, -72, 60] }, lo: [-130, -90, -118], hi: [112, 94, 70], breathes: [0.2, -1, 1],
  };
}

/* ---------------- the open operation: right liver drawn forward ---------------- */
const T: V3 = [-59, -10, -16];
/** Where the liver is parted: along the middle hepatic vein, then to the right below segment VII. Inside (−) goes. */
const PART: Sdf = (x, y, z) => { const in1 = 0.25 * Math.max(0, -z - 10), a = x - 9 - 2.4 * Math.sin(y * 0.05) + in1, b = (y - (64 + 0.36 * x)) * 0.94 + 1.6 * Math.sin(x * 0.06) + in1, h = Math.max(22 - Math.abs(a - b), 0) / 22; return Math.max(a, b) + h * h * 5.5; };
const LINE: [number, number][] = [[10, -15], [9, -7], [8, 3], [10, 16], [11, 36], [6, 52], [-8, 57], [-30, 52], [-56, 43], [-80, 35], [-100, 27]];
const TUMOUR = rough(blend(12, ellipsoid(T, [46, 39, 30]), ellipsoid(add(T, [24, 16, 8]), [21, 20, 18]), ellipsoid(add(T, [-24, 13, 5]), [21, 20, 17]), ellipsoid(add(T, [2, -21, 7]), [24, 17, 18]), ellipsoid(add(T, [-26, -14, 2]), [18, 16, 15])), 2.6, 15, 3);
const LIVER: Sdf = ((): Sdf => {
  const right = ellipsoid([-46, 34, -62], [92, 78, 48]), left = ellipsoid([72, 46, -52], [66, 40, 27]), mid = ellipsoid([10, 42, -60], [66, 62, 42]), body = blend(30, right, mid, left), notch = capsule([46, -34, 2], [43, -8, -24], 7, 2), fissure = capsule([16, -46, -46], [22, 4, -86], 13, 8);
  return (x, y, z) => { const d = body(x, y, z); if (d > 24) return d * 0.9; const e = -34 + 0.0022 * (x + 40) ** 2 * (x > -40 ? 1 : 0.6) + 3 * Math.sin(x * 0.05 + 1) + 1.5 * noise3(x * 0.06, 2, 0), under = (e - 0.7 * Math.min(0, z + 26) * (1 - 0.3 * smooth(-60, -90, z)) - y) * 0.78, h = Math.max(9 - Math.abs(d - under), 0) / 9, m = Math.max(d, under) + h * h * 2.2, c = -Math.min(notch(x, y, z), fissure(x, y, z)), h2 = Math.max(6 - Math.abs(m - c), 0) / 6; return (Math.max(m, c) + h2 * h2 * 1.5 + 0.7 * fbm3(x / 17, y / 17, z / 17, 2)) * 0.88; };
})();
const over = (x: number, y: number): V3 => land(LIVER, [x, y, 40], [0, 0, -1]);
const GB = gallbladder([14, -54, -36], [30, -22, -66], 12);
function field(): FieldSpec {
  const f = opened({ w: 252, h: 196, size: 200, packs: [[205, 335]], blades: [[62, 46, 34], [118, 46, 34], [182, 44, 40], [-2, 40, 36], [-128, 36, 34]] });
  const solid = cut(blend(9, LIVER, grow(TUMOUR, -2.6)), grow(TUMOUR, 0.1));
  const inner: V3[] = [[-98, 30, -14], [-104, 14, -12], [-104, -6, -14], [-101, -26, -16], [-90, -42, -20]], outer: V3[] = [[-122, 44, -34], [-130, 20, -34], [-130, -8, -36], [-124, -32, -38], [-108, -56, -44]];
  const adh = mass("adhesion", ["the light adhesions between tumour and diaphragm", "肿瘤与膈肌之间的疏松粘连"], blend(2, strands(inner, outer, 11, 6, { r: 1.5, sag: [0, 0, 7], foot: 2.6, veil: 1.9 })), [-106, -6, -22], [32, 58, 28], { h: 1.6, keep: [grow(TUMOUR, 0.5)], only: (x, y, z) => 4 - TUMOUR(x, y, z) });
  const tri = mass("triangular", ["the right triangular ligament", "右三角韧带"], fan([[-128, 62, -46], [-134, 40, -48], [-132, 12, -50], [-124, -12, -52]], [[-110, 68, -44], [-116, 42, -42], [-114, 14, -44], [-108, -10, -46]], 3, 5, { lumps: 0.9, seed: 5, sag: [0, 0, 6] }), [-120, 28, -44], [22, 52, 22], { kind: "lining", keep: [grow(solid, -1)], h: 1.8 });
  const cleft: Sdf = (x, y, z) => Math.max(PART(x, y, z) - 0.6, -PART(x, y, -10) - 17, 0.4 - TUMOUR(x, y, z), -100 - z);
  const cr = colon([[-126, -66, -70], [-88, -76, -56], [-30, -86, -46], [30, -92, -44], [90, -80, -52], [128, -58, -70]], 17, 4), bed = grow(cut(GB, grow(LIVER, 0.8)), 0.2);
  const hollow = rough(tube([[132, 18, -80], [104, -8, -66], [74, -34, -56], [46, -52, -60], [26, -60, -68]], (u) => 26 - 13 * u), 1.2, 22, 5);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ kidneys: false, under: [{ along: [[4, 110, -92], [4, 40, -96], [2, -40, -98], [2, -110, -94]], r: 12, kind: "caval" }], bare: ellipsoid([-56, 10, -90], [68, 50, 20]) }),
      { id: "liver", name: n("the liver", "肝脏"), solid, lo: [-142, -58, -112], hi: [140, 112, 6], h: 2.4, moves: 0.5, critical: true, still: true, layers: [{ kind: "hepatic", to: 2.2 }, { kind: "hepaticCut" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: TUMOUR, lo: [-114, -60, -54], hi: [-4, 40, 26], h: 1.7, moves: 0.5, critical: true, layers: [{ kind: "hepatic", in: (x, y, z) => 0.55 * (z + 6) + 15 * fbm3(x / 24 + 2, y / 24, z / 24, 2) }, { kind: "cystic", in: rough(sphere(add(T, [25, 18, 15]), 16), 2.4, 9, 2) }, { kind: "bulge" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(GB, grow(solid, -1.5)), lo: [-2, -70, -84], hi: [48, -6, -18], h: 1.5, critical: true, layers: [{ kind: "bile" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: cr.solid, lo: [-146, -112, -94], hi: [146, -36, -22], h: 2.7, critical: true, layers: [{ kind: "taenia", in: both(cr.taenia, (x, y, z) => -cr.solid(x, y, z) - 0.8) }, { kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "stomach", name: n("the stomach and duodenum", "胃与十二指肠"), solid: hollow, lo: [8, -80, -112], hi: [140, 48, -36], h: 2.6, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      adh.vol, tri.vol,
    ],
    tubes: [
      vessel("bile", ["the bile duct", "胆总管"], "bileduct", [[24, -8, -78], [26, -30, -72], [24, -50, -72], [20, -70, -80]], 4, "bile", { critical: true }), vessel("artery", ["the hepatic artery", "肝固有动脉"], "trunk", [[36, -6, -80], [37, -28, -74], [40, -44, -74], [54, -54, -82]], 2.8, "artery", { critical: true }), vessel("portal", ["the portal vein", "门静脉"], "caval", [[32, 0, -86], [32, -30, -83], [34, -60, -88]], 7, "vein", { critical: true }),
      vessel("cystic", ["the cystic duct", "胆囊管"], "bileduct", [[31, -26, -62], [32, -36, -62], [28, -44, -67]], 1.9, "bile"), vessel("cysticA", ["the cystic artery", "胆囊动脉"], "trunk", [[37, -20, -72], [40, -28, -62], [33, -38, -56], [25, -40, -52]], 1.6, "artery"),
      vessel("middleV", ["the middle hepatic vein", "肝中静脉"], "caval", [[1, -8, -56], [1, 14, -58], [2, 36, -62], [0, 56, -72], [3, 82, -86]], 4.4, "vein", { critical: true }), vessel("rightV", ["the right hepatic vein, kept for segment VII", "肝右静脉（保留，引流VII段）"], "caval", [[-98, 21, -58], [-70, 31, -60], [-38, 42, -64], [-14, 52, -72], [2, 80, -86]], 4.4, "vein", { critical: true }),
      vessel("v5", ["a vein from segment V", "V段肝静脉属支"], "caval", [[3, -2, -55], [3, -3, -47], [-4, -5, -41], [-14, -8, -40], [-26, -10, -42]], 2.4, "vein"), vessel("v8", ["a vein from segment VIII", "VIII段肝静脉属支"], "caval", [[2, 32, -60], [3, 31, -50], [-3, 30, -41], [-13, 28, -39], [-26, 24, -42]], 2.5, "vein"),
      vessel("anterior", ["the right anterior pedicle, to segments V and VIII", "右前叶Glisson蒂（V、VIII段）"], "glisson", [[12, 12, -66], [6, 13, -52], [-2, 13, -45], [-13, 12, -44], [-26, 10, -48]], 3.8, "artery"), vessel("six", ["the pedicle to segment VI", "VI段Glisson蒂"], "glisson", [[-60, 46, -62], [-61, 40, -50], [-62, 31, -43], [-64, 20, -42], [-66, 6, -46]], 3, "artery"),
    ],
    slits: [{ id: "score", name: n("the line of division, drawn by ultrasound", "超声标记的离断线"), path: LINE.map(([x, y]) => over(x, y)), out: [0, 0, 1], depth: 2.6, max: 0.8, in: ["liver"], spring: 0 }],
    regions: { ...adh.region, ...tri.region, cleft: { in: "liver", region: cleft, lo: [-138, -56, -104], hi: [26, 70, 4], name: n("the liver along the line, down to its vessels", "沿离断线逐层离断肝实质，显露管道") } },
    margins: [
      { id: "bed", in: "gall", region: bed, lo: [-2, -70, -84], hi: [48, -6, -18], name: n("the gallbladder, off its bed", "胆囊（自胆囊床剥离）") },
      { id: "block", in: "liver", region: PART, lo: [-140, -56, -110], hi: [24, 72, 4], width: 3.4, name: n("segments V, VI and VIII with the tumour", "含肿瘤的V、VI、VIII段肝") }, lump("lump", "tumour", T, ["the tumour", "肿瘤"]),
    ],
    props: [
      ...f.gear, packAt("lift", [-96, -40, -40], 84, 50, { shown: false, bow: 14, up: [0.5, 1, 0], seed: 5 }), { ...packAt("dry", [-46, 14, -52], 100, 74, { shown: false, bow: 8, seed: 9 }), name: n("the dry white pack", "干净白纱垫") },
      { id: "tape", name: n("the tape round the pedicle", "肝蒂阻断带"), model: "tape", at: [32, -46, -76], dir: [0.05, -0.55, 0.83], up: [0, 0.83, 0.55], size: 24 },
      laid("drain", ["the drain, by the raw liver", "肝断面引流管"], "line", 3, [[-134, -34, 6], [-110, -26, -30], [-70, 0, -62], [-30, 14, -70], [-4, 20, -66]], { mat: "white", stripe: "blue", holes: 12 }),
    ],
    spots: { tumour: add(T, [0, 0, 32]), probe: over(24, 22), raw: [-20, 34, -62], pedicle: [30, -36, -66], bleed: [-10, 40, -60], left: over(80, 40), seven: over(-60, 74) },
  };
}

/* ---------------- the nodes: liver up, duodenum rolled over ---------------- */
function hilum(): FieldSpec {
  const f = opened({ w: 190, h: 146, size: 150, see: 158, target: [-6, 4, -40], blades: [[60, 44, 44], [122, 44, 44], [184, 38, 40], [-4, 38, 40]], packs: [[215, 325]] }), lv = ellipsoid([-20, 118, -50], [120, 62, 40]);
  const roll: V3[] = [[-6, 22, -42], [8, 10, -40], [18, -10, -40], [16, -36, -42], [2, -56, -48]], duo = rough(tube(roll, (u) => 13 * (1 + 0.05 * Math.sin(u * 30))), 1, 18, 3), head = rough(blend(10, ellipsoid([44, -14, -52], [26, 32, 14]), tube([[44, 0, -54], [72, 8, -58], [110, 22, -66]], 13)), 2, 5.5, 5), col = organ.colon([[-108, -52, -62], [-60, -72, -50], [0, -84, -46], [60, -76, -48], [108, -50, -60]], 16, { lo: [-126, -104, -84], hi: [126, -28, -26], h: 2.5 });
  const cava: V3[] = [[-30, 100, -86], [-29, 30, -86], [-28, -30, -86], [-27, -100, -86]], aorta: V3[] = [[8, 100, -92], [8, 30, -92], [8, -30, -90], [7, -100, -88]], renal: V3[] = [[-20, 6, -84], [-4, 6, -79], [14, 5, -80], [36, 4, -90]];
  const keep = [tube([[-34, 78, -54], [-34, 50, -52], [-30, 26, -54]], 4.8), tube([[-22, 80, -56], [-20, 52, -53], [-12, 34, -52]], 3.4), tube([[-28, 80, -64], [-26, 50, -63], [-16, 24, -62]], 7.6), grow(duo, 0.3), grow(head, 0.3)];
  const st = (id: string, name: [string, string], c: V3, r: V3, seed: number, more: Sdf[] = []) => mass(id, name, nodeFat(c, r, seed), c, add(r, [6, 6, 8]), { kind: "lymph", keep: [...keep, ...more], h: 1.2 });
  const s12 = st("twelve", ["the nodes of station 12, in the ligament", "第12组淋巴结（肝十二指肠韧带内）"], [-28, 52, -53], [19, 19, 9], 3), s13 = st("thirteen", ["the nodes of station 13, behind the head of the pancreas", "第13组淋巴结（胰头后方）"], [6, -14, -28], [11, 20, 6], 6), s16 = st("sixteen", ["the nodes of station 16, beside the aorta", "第16组淋巴结（腹主动脉旁）"], [-9, -28, -80], [11, 24, 9], 8, [tube(renal, 5.6)]);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ z: -90, w: 230, h: 180, kidneys: false, under: [{ along: cava, r: 12.5, kind: "caval" }, { along: aorta, r: 10, kind: "trunk" }, { along: renal, r: 4.6, kind: "caval" }], bare: ellipsoid([-14, -10, -82], [46, 50, 18]), seed: 2 }),
      { id: "liver", name: n("the rest of the liver", "剩余肝脏"), solid: rough(lv, 1, 17, 2), lo: [-120, 50, -96], hi: [104, 92, 2], h: 2.4, critical: true, still: true, layers: [{ kind: "hepatic" }] },
      { id: "duodenum", name: n("the duodenum, rolled to the left", "十二指肠（向左翻起）"), solid: duo, lo: [-26, -76, -66], hi: [36, 40, -20], h: 1.9, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      { id: "head", name: n("the head of the pancreas", "胰头"), solid: cut(head, grow(duo, -0.4)), lo: [10, -52, -84], hi: [112, 44, -32], h: 1.8, critical: true, layers: [{ kind: "gland" }] }, col, s12.vol, s13.vol, s16.vol,
    ],
    tubes: [vessel("bile", ["the common bile duct", "胆总管"], "bileduct", [[-34, 78, -54], [-34, 50, -52], [-30, 26, -54], [-12, 8, -58]], 4.2, "bile", { critical: true }), vessel("artery", ["the hepatic artery", "肝固有动脉"], "trunk", [[-22, 80, -56], [-20, 52, -53], [-12, 34, -52], [14, 30, -56], [40, 34, -66]], 2.9, "artery", { critical: true }), vessel("portal", ["the portal vein", "门静脉"], "caval", [[-28, 80, -64], [-26, 50, -63], [-16, 24, -62], [10, -4, -66]], 7, "vein", { critical: true })],
    regions: { ...s12.region, ...s13.region, ...s16.region }, props: [...f.gear], spots: { bleed: [-10, -20, -78] }, lo: [-108, -84, -100], hi: [106, 86, 2],
  };
}
const free = (t: Theatre): void => { const v = t.field.vols.get("liver")!.spec; v.still = v.critical = false; };
const out = (t: Theatre): void => { const f = t.field; t.pieceOf("lump"); t.toss("lump"); f.trim("v5", 0.47, 1); f.trim("v8", 0.47, 1); f.trim("anterior", 0.47, 1); f.trim("six", 0.47, 1); f.show("lift", false); t.body.lose(150); };

op({
  num: 13, field, also: { ports: () => front({ ports: PORTS, target: [0, 40], size: 224 }), scope: scopeView, skin: () => abdomen({ path: [[-134, 34], [-98, 40], [-56, 48], [-18, 56], [-3, 66], [0, 90], [0, 118], [0, 142]], name: ["the cut below the right ribs, turned up the midline", "右肋缘下反L形切口"], target: [-18, 58], max: 66 }), nodes: hilum },
  steps: {
    laparoscopy: [
      ...openEntry([11, 13], "scope").map((g) => (g.in === "skin" ? { ...g, in: "ports" } : g)), ...morePorts(1, 1).map((g) => (g.in === "skin" ? { ...g, in: "ports" } : g)),
      { do: "look", in: "scope", spots: ["tumour", "bulge", "bands", "left", "low"], say: n("Look round: a huge tumour standing out of the right lobe, bulging through the capsule, lightly stuck to the diaphragm; the left liver is normal; no fluid or deposits", "探查：右肝巨大外生性肿瘤，局部突破肝包膜，与膈肌轻度粘连；左肝正常；无腹水及种植灶") },
    ],
    convert: [{ do: "dial", label: n("let the gas out: pressure", "放出气体：气腹压力"), unit: "mmHg", min: 0, max: 14, step: 1, start: 12, ok: [0, 0], on: (t, v) => t.body.gas(v) }, ...goIn()],
    mobilise: [
      { do: "eat", in: "main", region: "adhesion", tool: "bovie", share: 0.6, then: (t) => t.field.show("adhesion", false), say: n("Free the light adhesions on the diaphragm side, away from the tumour's capsule", "贴近膈肌侧分离疏松粘连，勿损伤肿瘤包膜") },
      { do: "eat", region: "triangular", tool: "bovie", share: 0.58, say: n("Divide the right triangular ligament", "离断右三角韧带") },
      { do: "place", prop: "lift", tol: 5, say: n("Slip a pack behind the right liver to bring it forward. Do not pull on the tumour", "于右肝后方垫入纱垫将其托起，勿牵拉肿瘤") },
    ],
    cholecystectomy: [...tieCut("cysticA", 0.3, 0.62), ...tieCut("cystic", 0.32, 0.74), { do: "sep", margin: "bed", tool: "bovie", share: 0.72 }, { do: "take", margin: "bed" }],
    transection: [
      { do: "hold", at: "probe", tool: "ultrasound", s: 2.4, of: n("the liver: find the middle hepatic vein, and how far the tumour is from it", "肝脏：术中超声定位肝中静脉，测量其与肿瘤的距离"), reads: { label: n("Tumour to vein", "肿瘤至肝中静脉"), from: 0, to: 14, unit: "mm", digits: 0 } },
      { do: "cut", slit: "score", tool: "bovie", say: n("Mark the line: along the middle vein, then to the right below segment VII", "标记离断线：沿肝中静脉走行，再转向右侧，保留VII段") },
      { do: "place", prop: "tape", tool: "grasper", tol: 4, say: n("Bring a tape round the pedicle for the inflow clamp", "绕肝蒂置阻断带") },
      { do: "press", label: n("Tape tight: 15 minutes on, 5 off", "收紧阻断带：阻断15分钟，开放5分钟"), cue: "ratchet" },
      { do: "eat", region: "cleft", tool: "cusa", share: 0.5, first: free, then: (t) => { t.body.lose(200); const m = t.field.margins.get("block")!, v = t.field.vols.get("liver")!.vol; m.points.forEach((q, k) => { if (v.at(...q) > -1) m.mark(k); }); } },
      ...(["v5", "v8", "anterior", "six"] as const).flatMap((id) => tieCut(id, 0.3, 0.64, { kind: id[0] === "v" ? "clip" : "tie" })),
      { do: "sep", margin: "block", tool: "harmonic", share: 0.55, say: n("Go on to the back of the liver until the block is free", "继续向深面离断，直至标本完全游离") },
      { do: "take", margin: "block", tool: "hand", then: out, say: n("Lift out segments V, VI and VIII with the tumour whole", "完整取出V、VI、VIII段肝及肿瘤") },
      { do: "press", label: n("Tape off: let the blood back in and note the total clamp time", "松开阻断带，恢复入肝血流，记录阻断总时间"), cue: "ratchet", then: (t) => t.field.show("tape", false) }, { do: "seal" },
    ],
    lymphadenectomy: [{ do: "eat", in: "nodes", region: "twelve", tool: "harmonic", share: 0.6 }, { do: "eat", region: "thirteen", tool: "harmonic", share: 0.6 }, { do: "eat", region: "sixteen", tool: "harmonic", share: 0.58, then: (t) => t.body.lose(50) }, { do: "seal" }],
    closure: [
      { do: "place", in: "main", prop: "dry", tol: 6, say: n("Lay a dry white pack on the raw liver", "以干净白纱垫覆盖肝断面") }, { do: "hold", at: "raw", tool: "hand", s: 2.2, of: n("the pack, then lift it: no yellow of bile, no fresh blood", "纱垫，随后揭开观察：无黄染，无活动性出血"), then: (t) => t.field.show("dry", false) },
      { do: "place", prop: "drain", tol: 4 }, ...goOut(12).map((g) => (g.do === "stitch" ? { ...g, tool: "skin-stapler", say: n("Staple the skin", "用皮肤缝合器钉合皮肤") } : g)),
    ],
  },
  hazards: { "aspirate-cyst": { hurts: ["tumour"] }, "tear-capsule": { hurts: ["tumour"] } },
  synthetic: [
    "the laparoscope's ports and the gas pressure of 12 mmHg",
    "the incision: down the midline, then out to the right",
    "the triangular ligament divided and a pack behind the liver",
    "the distance from tumour to middle hepatic vein read on ultrasound (14 mm)",
    "the line of division, the dissector used, and inflow stopped 15 minutes at a time with 5 between",
    "which branches in the liver are tied or clipped, and where",
    "the nodes as modelled; only that four came from stations 12, 13 and 16 is recorded",
    "the duodenum and head of the pancreas already turned to the left to reach stations 13 and 16",
    "dry pack test for bile and blood, one drain, layered closure",
    "about 400 mL of blood lost: not recorded",
  ],
});
