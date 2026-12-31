/** 110 · A cancer of the urachus on the dome of the bladder: nodes cleared on both sides, urachus freed, dome cut out and sewn, and all of it brought out in one piece with the navel. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, norm, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { bowl, closeUp, cutIn, fan, front, laid, land, patches, runOn, scope, sigmoid, slope, wave, type PortAt } from "../fields/lap.ts";
import { froth, iliac, mop } from "../fields/lap2.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 30], mm: 12, name: ["camera", "观察孔"] },
  { at: [-46, -26], mm: 10, name: ["right pararectal", "右侧腹直肌旁"] },
  { at: [46, -26], mm: 10, name: ["left pararectal", "左侧腹直肌旁"] },
  { at: [-76, -54], mm: 5, name: ["right lower", "右下腹操作孔"] },
  { at: [76, -54], mm: 5, name: ["left lower", "左下腹操作孔"] },
];
const EYE: V3 = [0, 6, 106], TO: V3 = [0, 19, -34];
const C: V3 = [0, 10, -74], R: V3 = [55, 36, 46], TUM: V3 = [0, 19, -31];
const SAC = rough(ellipsoid(C, R), 1.4, 24, 3), INNER = ellipsoid(add(C, [0, -1, -1]), [49, 30, 40]);
const LUMP = rough(ellipsoid(TUM, [19, 14, 12]), 2.2, 9, 4), SOLID = blend(8, SAC, LUMP);
/** What is cut out: the dome with the tumour and a wide rim, straight sided along the line of sight. */
const DOME: Sdf = (x, y, z) => { const a = (x - TUM[0]) / 35, b = (y - TUM[1] - 0.12 * (z - TUM[2]) + 1) / 24.5, r = Math.hypot(a, b); return Math.max((r - 1) * 27, -62 - z); };
const onSac = (a: number, k = 1): V3 => land(SOLID, [Math.cos(a) * 35 * k, TUM[1] - 1 + Math.sin(a) * 24.5 * k, 40], [0, 0, -1]);
const URACHUS: V3[] = wave([[0, 28, -26], [1, 38, -16], [0, 49, -3], [0, 58, 18], [0, 62, 46]], 0.9, 3);
const SEAM = [-44, -33, -22, -11, 0, 11, 22, 33, 44].map((x): V3 => land(SAC, [x, 14 + 3 * Math.cos(x * 0.05), 40], [0, 0.05, -1])), OUT: V3 = norm([0, 0.12, 1]);

function field(): FieldSpec {
  const b = bowl({ bladder: false, bed: [{ kind: "sheathing", in: rough(ellipsoid([0, 62, -76], [46, 17, 16]), 2, 9, 2) }], c: [0, 2, 6], r: [88, 66, 134], near: 78, h: 2.5, lo: [-96, -84, -136], hi: [96, 80, 68] }), sig = colon(sigmoid(), 14, 2), flip = (q: V3[]): V3[] => q.map((x) => [-x[0], x[1], x[2]]);
  // the front wall, the sheath behind the muscle, and the peritoneum that hangs from it to the bladder
  const xs = [-54, -36, -18, 0, 18, 36, 54], roof = xs.map((x): V3 => land(b.solid, [x, 20, 10 - 0.006 * x * x], [0, 1, 0])), hem = xs.map((x): V3 => land(SOLID, [x, 90, -46 - 0.004 * x * x], [0, -1, 0]));
  const onWall = (x: number, y: number, z: number, lift: number): V3 => land(b.solid, [0, 8, z], [x, y, 0], lift);
  const MUL: V3[] = wave([onWall(80, -34, -36, 0), onWall(80, -8, -36, 2), onWall(64, 18, -32, 5), onWall(44, 40, -20, 6), onWall(27, 48, 0, 4), onWall(16, 52, 22, 3), onWall(9, 54, 46, 2)], 1.2, 5);
  const cords = union(tube(URACHUS, 3.4), tube(MUL, 2.9), tube(flip(MUL), 2.9));
  const leaf = cut(fan(roof.map((q) => add(q, [0, 2, 0])), hem.map((q) => add(q, [0, -2, 0])), 2.3, 6, { lumps: 0.6, seed: 4, sag: [0, -5, 7] }), union(cords, grow(SOLID, -1.2)));
  const EPI: V3[] = wave([onWall(80, 6, -30, 0), onWall(74, 24, -30, 1.6), onWall(60, 40, -24, 1.8), onWall(48, 48, -10, 1.8), onWall(40, 50, 12, 1.8), onWall(34, 52, 42, 1.5)], 0.8, 7), EPV = EPI.map((q) => add(q, [4.2, -1.4, 0]));
  const space = cut(ellipsoid([0, 55, -52], [52, 13, 32]), union(grow(SOLID, 0.4), grow(leaf, 0.3))), web = cut(froth(space, 0.04, [4, 9, 9], 5), union(grow(b.solid, -1), tube(EPI, 2.6), tube(EPV, 2.8), cords));
  const sheath = cut(both(rough((x, y, z) => Math.abs(b.solid(x, y, z) - 2) - 1.8, 0.5, 9, 6), (x, y, z) => Math.max(Math.hypot(x / 46, (z + 26) / 22) * 24 - 24 + 2 * Math.sin(x * 0.2), 34 - y)), union(tube(EPI, 3), tube(EPV, 3.2), cords));
  const hollow = cut(SOLID, cut(INNER, grow(LUMP, 1.5))), gash = (r: number, deep: number): Sdf => { const s = tube(SEAM, r); return (x, y, z) => { if (s(x, y, z) > deep + 5) return 6; let m = 9; for (let k = -deep; k <= 4; k++) m = Math.min(m, s(x, y - OUT[1] * k, z - OUT[2] * k)); return m; }; };
  const lining = (o: Sdf): VolSpec["layers"] => [{ kind: "thinPeritoneum", in: (x, y, z) => Math.max(-o(x, y, z) - 1.1, y - 18 + 4 * Math.sin(x * 0.1)) }, { kind: "detrusor", in: (x, y, z) => -INNER(x, y, z) + 1.6 }, { kind: "vesicalLining" }];
  const bits = [-0.9, -2.3].map((a) => onSac(a, 1.2));
  return {
    ...scope(EYE, TO, 126, [0, -0.93, 0.36]),
    volumes: [
      { ...b.spec, name: n("the wall of the pelvis", "盆壁"), layers: b.spec.layers.filter((_, i) => i !== 6) },
      { id: "bladder", name: n("the bladder", "膀胱"), solid: hollow, lo: [-60, -32, -126], hi: [60, 52, -14], h: 1.75, moves: 0.6, critical: true, layers: [{ kind: "invaded", in: grow(LUMP, 0.2) }, ...lining(SOLID)] },
      { id: "sewn", name: n("the bladder, with the edges of its opening", "膀胱切口"), solid: cut(cut(SAC, ellipsoid(add(C, [0, -1, -1]), [48, 29, 39])), gash(1.7, 9)), lo: [-60, -32, -126], hi: [60, 52, -22], h: 1.9, moves: 0.6, hidden: true, critical: true, layers: lining(SAC) },
      { id: "sewn2", name: n("the bladder with its first layer closed", "已缝合首层的膀胱"), solid: cut(SAC, gash(1.4, 2)), lo: [-60, -32, -126], hi: [60, 52, -22], h: 1.9, moves: 0.6, hidden: true, critical: true, layers: lining(SAC) },
      { id: "leaf", name: n("the peritoneum of the front wall", "前腹壁腹膜"), solid: leaf, lo: [-66, 26, -62], hi: [66, 76, 24], h: 1.5, layers: [{ kind: "fatVeil", in: patches(15, 0.16, 3) }, { kind: "thinPeritoneum" }] },
      { id: "sheath", name: n("the posterior rectus sheath and arcuate line", "腹直肌后鞘及弓状线"), solid: sheath, lo: [-54, 34, -56], hi: [54, 76, 2], h: 1.4, layers: [{ kind: "sheathing" }] },
      { id: "web", name: n("the loose tissue in the space of Retzius", "Retzius间隙疏松组织"), solid: web, lo: [-54, 38, -88], hi: [54, 72, -18], h: 1.35, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), solid: sig.solid, lo: [-100, -76, -92], hi: [22, 16, 60], h: 1.9, critical: true, layers: [{ kind: "taenia", in: both(sig.taenia, rind(sig.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
    ],
    tubes: [
      { id: "urachus", name: n("the urachus", "脐尿管"), kind: "ligament", pts: URACHUS, r: (u) => 3.8 - 1.2 * u + 0.3 * Math.sin(u * 19) },
      { id: "cordR", name: n("the right medial umbilical ligament", "右侧脐内侧韧带"), kind: "ligament", pts: MUL, r: 2.6 }, { id: "cordL", name: n("the left medial umbilical ligament", "左侧脐内侧韧带"), kind: "ligament", pts: flip(MUL), r: 2.6 },
      { id: "epiR", name: n("the right inferior epigastric artery", "右侧腹壁下动脉"), kind: "bigArtery", pts: EPI, r: 1.7, flow: "artery", critical: true }, { id: "epiL", name: n("the left inferior epigastric artery", "左侧腹壁下动脉"), kind: "bigArtery", pts: flip(EPI), r: 1.7, flow: "artery", critical: true },
      { id: "epvR", name: n("the right inferior epigastric vein", "右侧腹壁下静脉"), kind: "bigVein", pts: EPV, r: 1.9, flow: "vein", critical: true }, { id: "epvL", name: n("the left inferior epigastric vein", "左侧腹壁下静脉"), kind: "bigVein", pts: flip(EPV), r: 1.9, flow: "vein", critical: true },
    ],
    slits: [
      { id: "mark", name: n("the line 3 cm clear of the tumour", "距肿瘤约3 cm的切线"), path: Array.from({ length: 17 }, (_, i) => onSac(2.75 + (i / 16) * 3.9)), out: Array.from({ length: 9 }, (_, i) => slope(SOLID, onSac(2.75 + (i / 8) * 3.9), 5)), depth: 1.8, max: 0.8, in: ["bladder"], spring: 0 },
      { id: "open", name: n("the opening in the bladder", "膀胱切口"), path: SEAM, out: OUT, depth: 7, max: 26, in: ["sewn"], open: true, thread: "vicryl" },
      { id: "groove", name: n("the outer layer over the first", "浆肌层"), path: SEAM, out: OUT, depth: 2, max: 4.5, in: ["sewn2"], open: true, thread: "vicryl" },
    ],
    regions: {
      leafR: { in: "leaf", region: (x, y, z) => Math.max(leaf(x, y, z) - 1.5, 7 - x), lo: [7, 26, -62], hi: [66, 76, 24], name: n("the peritoneum beside the right umbilical ligament", "右侧脐内侧韧带外侧腹膜") }, leafL: { in: "leaf", region: (x, y, z) => Math.max(leaf(x, y, z) - 1.5, x + 7), lo: [-66, 26, -62], hi: [-7, 76, 24], name: n("the peritoneum beside the left umbilical ligament", "左侧脐内侧韧带外侧腹膜") },
      sheath: { in: "sheath", region: (x, y, z) => sheath(x, y, z) - 1.5, lo: [-54, 34, -56], hi: [54, 76, 2], name: n("the posterior rectus sheath and arcuate line", "腹直肌后鞘及弓状线") },
      web: { in: "web", region: () => -9, lo: [-54, 38, -88], hi: [54, 72, -18], name: n("the space of Retzius, between bladder and pubis", "膀胱与耻骨间的Retzius间隙") },
      stalk: { in: "leaf", region: (x, y, z) => Math.max(leaf(x, y, z) - 1.5, Math.abs(x) - 9), lo: [-9, 26, -62], hi: [9, 76, 24], name: n("the urachus, close to the front wall, up towards the navel", "贴近前腹壁的脐尿管，直至脐部") },
    },
    margins: [
      { id: "dome", in: "bladder", region: DOME, lo: [-40, -10, -62], hi: [40, 50, -16], width: 3, name: n("the dome of the bladder with the tumour", "含肿瘤的膀胱顶") },
      ...bits.map((q, i) => ({ id: `bit${i}`, in: "bladder", region: sphere(q, 5.5), lo: add(q, [-7, -7, -7]), hi: add(q, [7, 7, 7]), width: 1.8, name: n(`a piece of the cut edge (${i + 1} of 2)`, `膀胱切缘组织（${i + 1}/2）`) })),
    ],
    props: [
      { id: "foley", name: n("the catheter balloon", "导尿管球囊"), model: "foley", at: [4, -8, -92], dir: [0.1, 0.25, 1], up: [0, 1, 0], size: 13, shown: true },
      { id: "bag", name: n("the specimen bag", "标本袋"), model: "bag", at: [28, -16, 24], dir: [0.1, 0.4, 0.9], size: 64 },
      laid("run", ["the running suture", "连续缝线"], "running", 4.2, SEAM, { out: OUT, n: 13, gauge: 0.36 }),
      laid("drain", ["the drain", "引流管"], "line", 2.9, [[90, 26, 40], [74, 8, 18], [58, -14, -6], [38, -30, -26], [12, -36, -44], [-16, -36, -52]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { tumour: land(SOLID, [0, TUM[1], 40], [0, 0, -1]), edge: onSac(-0.4, 0.98), edge2: onSac(3.6, 0.98), cord: URACHUS[4], sigmoid: [-40, -34, 20], pubis: [0, 56, -62], epi: EPI[4], epi2: [-EPI[4][0], EPI[4][1], EPI[4][2]], top: URACHUS[7], floor: [10, -34, -36] },
    lo: [-92, -78, -112], hi: [92, 78, 54], breathes: [0.2, 0.5, 0.8],
  };
}

/* ---------------- the skin ---------------- */
const NAVEL: Sdf = (x, y) => (Math.hypot(x / 13, (y - 2) / 20) - 1) * 15;
function skin(): FieldSpec {
  const f = front({ ports: PORTS, target: [0, -10], size: 218 }), top = (x: number, y: number): V3 => land(f.volumes[0].solid, [x, y, 60], [0, 0, -1]);
  const arc = (k: number): V3[] => Array.from({ length: 9 }, (_, i): V3 => { const a = Math.PI * (0.5 - (i / 8) * k); return top(Math.cos(a) * 13, 2 + Math.sin(a) * 20); }), ring = { out: [0, 0, 1] as V3, depth: 19, max: 4, in: ["wall"], spring: 0.6 };
  f.slits = [
    { id: "ringL", name: n("the skin round the left side of the navel", "脐左侧皮肤"), path: arc(1), ...ring }, { id: "ringR", name: n("the skin round the right side of the navel", "脐右侧皮肤"), path: arc(-1).map((q): V3 => top(-Math.abs(q[0]), 2 + (q[1] - 2))), ...ring },
    { id: "tail", name: n("the midline, 2 cm further down", "正中线向下延长2 cm"), path: [-19, -26, -33, -39].map((y) => top(0, y)), ...ring }, ...(f.slits ?? []),
  ];
  f.margins = [{ id: "navel", in: "wall", region: NAVEL, lo: [-16, -20, -24], hi: [16, 24, 22], width: 3.4, name: n("the navel, with urachus, tumour and cuff of bladder", "脐部连同脐尿管、肿瘤及膀胱袖片") }];
  f.props = [...(f.props ?? []), { id: "sack", name: n("the bag that hangs from the urachus", "与脐尿管相连的标本袋"), model: "sack", at: [0, -2, 54], dir: [0.1, -0.25, 1], up: [0, 1, 0], size: 50 }];
  return f;
}
/** After the navel has gone: one midline cut, and the ports. */
const shut = (): FieldSpec => { const f = front({ ports: PORTS, target: [0, -10], size: 218, mini: { at: [0, -2], len: 66, name: ["the midline cut where the navel was", "脐切除后的正中切口"] }, extra: { props: [laid("tail", ["the drain", "引流管"], "line", 2.8, [[76, -54, 2], [78, -56, 22], [86, -62, 32], [102, -72, 28], [116, -84, 12]], { mat: "white", stripe: "blue" }, true)] } }); return { ...f, slits: f.slits!.filter((s) => s.id !== "port0").map((s) => ({ ...s, open: true })) }; };
const swell = (t: Theatre, ml: number): void => { const f = t.field; f.wheals.length = 0; if (ml > 0) f.wheals.push({ at: add(C, [0, 6, 30]), n: norm([0, 0.35, 1]), r: 46, h: 10 * Math.min(1.4, ml / 200), tint: 0 }); };
const nodes = (inn: string, en: string, zh: string): Goal[] => [
  { do: "cut", in: inn, slit: "line", tool: "hook", say: n(`${en}: open the peritoneum along the external iliac artery`, `${zh}：沿髂外动脉切开腹膜`) },
  { do: "eat", region: `${inn}Leaf`, tool: "harmonic", share: 0.6, say: n("Turn the peritoneum and the vessel sheath aside", "翻开腹膜及血管鞘") },
  { do: "eat", region: `${inn}Ext`, tool: "harmonic", share: 0.6, say: n("Clear the nodes in front of, above, beside and behind the artery, from its far end towards you", "自远端向近端清除动脉前方、上方、外侧及后方淋巴结") },
  { do: "clear", region: `${inn}Haze`, share: 0.55, say: n("Before any energy goes deeper: tease the fat apart until the obturator nerve shows", "使用能量器械前，先钝性分离脂肪，直至看清闭孔神经") },
  { do: "hold", at: "nerveAt", tool: "probe", s: 1.4, of: n("the obturator nerve: name it, and keep the shears off it", "闭孔神经：确认并全程保护") },
  { do: "eat", region: `${inn}Obt`, tool: "harmonic", share: 0.55 },
  { do: "place", prop: "bag", say: n("Bag the nodes of this side on their own", "该侧淋巴结单独装袋"), then: (t) => t.field.show("bag", false) },
];
const swap = (from: string, to: string) => (t: Theatre): void => { t.field.show(from, false); t.field.show(to); mop(t); };
const last = (g: Goal): Goal => (g.in === "skin" ? { ...g, in: "shut" } : g);
op({
  num: 110, field,
  also: { left: () => iliac(-1, { swollen: true }), right: () => iliac(1), skin, shut },
  steps: {
    ports: [
      { do: "cut", in: "skin", slit: "port0", say: n("Keep the table level until the first trocar is in. Cut 1 cm of skin, 3 cm above the navel", "第一个穿刺器置入前床面保持水平。于脐上3 cm切开皮肤1 cm") },
      { do: "hold", at: "fascia0", tool: "cannula", s: 1.8, of: n("the Veress needle, with the edges lifted by towel clips: two clicks, then a low opening pressure", "布巾钳提起切口后穿刺气腹针：两次突破感，初始压力低"), reads: { label: n("Pressure at the needle", "气腹针压力"), from: 9, to: 4, unit: "mmHg" } },
      { do: "dial", label: n("gas pressure in the belly", "气腹压力"), unit: "mmHg", min: 0, max: 24, step: 1, start: 4, ok: [12, 14], on: (t, v) => t.body.gas(v) },
      { do: "place", prop: "trocar0", tool: "trocar", tol: 5 }, ...[1, 2, 3, 4].flatMap((i) => cutIn(i)),
      { do: "look", in: "main", spots: ["sigmoid", "tumour", "cord"], say: n("Look round: a mass of 3 × 4 cm on the dome of the bladder, joined to the urachus", "探查：膀胱顶3×4 cm肿物，与脐尿管相连") },
    ],
    lymphadenectomy: [...nodes("left", "Left side first, where the nodes are large", "先行左侧，可见淋巴结肿大"), ...nodes("right", "Now the right side", "再行右侧")],
    retzius: [
      { do: "eat", in: "main", region: "leafR", tool: "harmonic", share: 0.6 }, { do: "eat", region: "leafL", tool: "harmonic", share: 0.6 },
      { do: "look", spots: ["epi", "epi2"], say: n("Find the inferior epigastric vessels on each side, and keep them safe", "辨认两侧腹壁下血管并加以保护") },
      { do: "eat", region: "sheath", tool: "harmonic", share: 0.55 }, { do: "clear", region: "web", share: 0.55 },
    ],
    urachus: [
      { do: "hold", at: "cord", tool: "grasper", s: 1.2, of: n("the urachus: take it and draw it down", "脐尿管：钳夹并向下牵拉") },
      { do: "eat", region: "stalk", tool: "harmonic", share: 0.6, say: n("Free the urachus from the front wall, up towards the navel, then the bladder joined to it", "自前腹壁游离脐尿管至脐部，再游离与之相连的膀胱壁") },
    ],
    "saline-boundary": [
      { do: "dial", label: n("saline run into the bladder", "经导尿管注入生理盐水"), unit: "mL", min: 0, max: 320, step: 20, start: 0, ok: [200, 200], on: swell },
      { do: "hold", at: "edge", tool: "probe", s: 1.6, of: n("the edge of the mass against the full bladder: measure out from it", "充盈膀胱上的肿瘤边界：向外测量"), reads: { label: n("Clear of the tumour", "距肿瘤边缘"), from: 0, to: 3, unit: "cm", digits: 1 } },
      { do: "dial", label: n("saline left in the bladder: drain it", "排空膀胱：剩余生理盐水"), unit: "mL", min: 0, max: 200, step: 20, start: 200, ok: [0, 0], on: swell },
    ],
    "partial-cystectomy": [
      { do: "cut", slit: "mark", tool: "hook", say: n("Mark the line round it with the hook", "以电钩环绕标记切线") },
      { do: "sep", margin: "dome", tool: "harmonic", share: 0.7, say: n("Open the bladder on the line and go right round, seeing the inside as you go", "沿切线切开膀胱并环形切除，直视膀胱腔内") },
      { do: "place", prop: "bag", say: n("Bring the bag in first, open", "先置入并张开标本袋") },
      { do: "take", margin: "dome", tool: "grasper", say: n("Drop the dome with its tumour straight into the bag. It stays joined to the urachus", "将膀胱顶连同肿瘤直接放入标本袋，仍与脐尿管相连"), then: (t) => { t.field.show("bag", false); t.field.trim("urachus", 0, 0.45); t.body.lose(10); } },
    ],
    "frozen-section": [
      ...[0, 1].flatMap((i): Goal[] => [{ do: "sep", margin: `bit${i}`, tool: "scissors", share: 0.45 }, { do: "take", margin: `bit${i}`, tool: "grasper", say: n("Lift it out for the pathologist", "取出送冰冻切片") }]),
      { do: "press", label: n("Read back the frozen section: no tumour cells, margins clear", "复述冰冻结果：未见肿瘤细胞，切缘阴性") },
    ],
    "bladder-repair": [
      { do: "stitch", slit: "open", n: 9, first: swap("bladder", "sewn"), say: n("Close the full thickness with a running 2-0 absorbable suture", "以2-0可吸收线连续全层缝合膀胱"), then: runOn("open", "run") },
      { do: "stitch", slit: "groove", n: 6, first: (t) => { swap("sewn", "sewn2")(t); t.field.show("run", false); }, say: n("Bury it with single inverting stitches through the outer layer", "浆肌层间断内翻缝合包埋") },
      { do: "hold", at: "tumour", tool: "probe", s: 1.4, of: n("the seam while 150 mL is run in: no leak", "注水150 mL时观察缝合处：无渗漏"), reads: { label: n("Saline run in", "注入生理盐水"), from: 0, to: 150, unit: "mL" } },
    ],
    umbilectomy: [
      { do: "cut", in: "skin", slit: "ringL", first: (t) => t.field.show("trocar0", false) }, { do: "cut", slit: "ringR" }, { do: "cut", slit: "tail" },
      { do: "sep", margin: "navel", tool: "bovie", share: 0.6, say: n("Follow the ring down through the fascia, all the way round the navel", "沿环形切口向深面切开筋膜，完整游离脐部") },
      { do: "take", margin: "navel", tool: "grasper", say: n("Lift the navel: the urachus comes with it", "提起脐部，脐尿管随之牵出") },
      { do: "place", prop: "sack", from: [26, -30, 80], tool: "hand", tol: 5, say: n("Draw out the bag: navel, urachus, tumour and bladder cuff in one piece", "将标本袋一并取出：脐、脐尿管、肿瘤及膀胱袖片整块移除"), then: (t) => t.field.show("sack", false) },
    ],
    "haemostasis-drain": [
      { do: "seal", in: "main", tool: "bipolar", first: (t) => t.field.show("urachus", false) },
      { do: "place", prop: "drain", tool: "grasper", tol: 4 },
      { do: "look", spots: ["pubis", "tumour", "floor"], say: n("Last look: dry, the bladder closed, the drain in place", "最后检查：无出血，膀胱缝合完整，引流管位置良好") },
    ],
    closure: [closeUp([])[0], { do: "hold", in: "shut", at: "mini", tool: "needle", s: 2, of: n("the linea alba under the midline cut: close it with a strong running suture", "正中切口深面白线：强力线连续缝合") }, { do: "stitch", slit: "mini", n: 6 }, ...closeUp(PORTS).slice(3, -1).map(last)],
  },
  hazards: { "unbagged-extraction": { hurts: ["bladder"] }, "blind-obturator": { hurts: ["nerve"] } },
  synthetic: ["the three-way catheter is already in, its balloon in the bladder", "gas pressure 12 to 14 mmHg", "table level for the needle and the first trocar, tilted head down afterwards", "how the iliac vessels, obturator nerve, umbilical ligaments and epigastric vessels lie, and where the large nodes are", "the opening in the bladder is drawn about 2 to 3 cm clear of the tumour, as the picture has room for", "where the two frozen-section pieces are taken from", "nine bites in the first layer, six single stitches in the second", "150 mL leak test after the repair", "drain out through the left lower port", "linea alba closed first, then skin; fascia of the 10 mm ports closed"],
});
