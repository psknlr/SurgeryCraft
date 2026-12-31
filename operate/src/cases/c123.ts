/** 123 · Most of the bowel and the spleen have gone up through a hole in the left diaphragm: drawn back, untwisted, the hole sewn and covered with a mesh. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, mad, mul, norm, type V3 } from "../core/vec.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { astray, closeUp, dome, fan, front, laid, land, liver, morePorts, openEntry, pancreas, patches, pelvisView, runOn, scope, slope, type PortAt } from "../fields/lap.ts";
import { lay, sheetOn, veil } from "../fields/lap2.ts";
import { bowel, colon } from "../fields/parts.ts";
import { wall as skinWall } from "../fields/ports.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [-54, 46], mm: 10, name: ["right upper", "右上腹操作孔"] },
  { at: [70, 40], mm: 5, name: ["left upper", "左上腹操作孔"] },
  { at: [82, -4], mm: 5, name: ["left flank", "左侧腹辅助孔"] },
];
const EYE: V3 = [4, 8, 104], TO: V3 = [20, 2, -48];
const D = dome({ c: [0, 2, -6], r: [134, 94, 96], thick: 6.2, h: 2.15, lo: [-122, -94, -112], hi: [138, 98, 60], tendon: [{ c: [-34, 30, -98], r: [58, 44, 40] }] });
/** The middle of the hole, the way out of the muscle there, and the line along which it will be sewn. */
const MID = land(D.solid, [36, 4, 0], [0, 0, -1]), OUT = slope(D.solid, MID, 6);
const LINE = [-42, -31, -20, -10, 0, 10, 20, 31, 42].map((t): V3 => land(D.solid, [MID[0] + t * 0.97, MID[1] - t * 0.16 + 0.002 * t * t, 0], [0, 0, -1]));
const LUNGS: V3 = [-6, 58, -146];

/** Pieces that belong in the belly, where they come to lie. */
const SMALL: V3[] = [[-46, -46, -30], [-22, -38, -20], [4, -44, -18], [26, -52, -26], [12, -64, -24], [-12, -60, -14], [-36, -66, -20], [-60, -60, -34], [-66, -46, -44], [-46, -36, -50], [-18, -32, -44], [10, -36, -48], [32, -42, -48]];
const COLON: V3[] = [[98, -58, -46], [86, -66, -26], [62, -68, -14], [38, -72, -10], [54, -54, -24], [78, -44, -42]];
const SPLEEN_AT: V3 = [97, -14, -34];
const UP_SMALL: V3 = [50, 54, -34], UP_COLON: V3 = [-26, 66, -42], UP_SPLEEN: V3 = [-58, 20, -68];
function field(): FieldSpec {
  const thin = tube(LINE, 1.7), thru: Sdf = (x, y, z) => { if (thin(x, y, z) > 11) return 9; let m = 1e9; for (let k = -8; k <= 8; k++) m = Math.min(m, thin(x - OUT[0] * k, y - OUT[1] * k, z - OUT[2] * k)); return m; };
  const lip = both(tube(LINE, (u) => 5.5 + 1.2 * Math.sin(u * 14)), grow(D.solid, 1.6)), muscle = cut(blend(4, D.solid, lip), thru);
  // the chest behind it: ribs under the pleura, the squashed lung, the heart in its sac
  const hollow = ellipsoid([30, 30, -156], [92, 82, 78]), ribs = [0, 1, 2, 3, 4].map((i) => tube([[128, 76 - i * 27, -120], [104, 58 - i * 27, -176], [54, 44 - i * 27, -222], [-4, 40 - i * 27, -230]], 5.5)), chest: Sdf = (x, y, z) => { const d = hollow(x, y, z), w = Math.max(-d, d - 7); if (d < -16 || d > 9) return w; let r = 1e9; for (const s of ribs) r = Math.min(r, s(x, y, z)); const h = Math.max(6 - Math.abs(w - r), 0) / 6; return Math.max(Math.min(w, r) - h * h * 1.5, d - 7); };
  const lung = rough(blend(12, ellipsoid(LUNGS, [40, 22, 40]), ellipsoid(add(LUNGS, [16, -16, -16]), [28, 18, 26])), 2, 9, 4), heart = rough(ellipsoid([-46, -2, -150], [46, 52, 52]), 1, 20, 2);
  const lv = cut(liver({ at: [-88, 30, -18], k: 0.94 }), grow(D.solid, 1)), sto = rough(tube([[-32, 24, -92], [-24, 10, -80], [-26, -12, -62], [-40, -28, -40], [-64, -34, -28], [-90, -30, -34]], (u) => 11 + 13 * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.08)) ** 0.8), 1.3, 24, 3);
  const down = colon([[128, 26, -34], [116, 0, -42], [110, -30, -34], [112, -64, -14]], 15, 7);
  const small = bowel(SMALL, 11.5, 4), big = colon(COLON, 16, 3), app = tube([[94, -46, -44], [92, -36, -34], [84, -32, -24], [74, -36, -18]], 2.8), bigA = blend(3, big.solid, app);
  const spl = rough(cut(ellipsoid(SPLEEN_AT, [21, 33, 20]), blend(5, ellipsoid(add(SPLEEN_AT, [-26, -4, 4]), [15, 22, 16]), ...[0, 1].map((i) => capsule(add(SPLEEN_AT, [-20, 10 + i * 13, 16]), add(SPLEEN_AT, [-8, 12 + i * 12, 22]), 2.2))), 5), 0.7, 10, 2), tail = pancreas([add(SPLEEN_AT, [-6, -2, -8]), add(SPLEEN_AT, [-20, -9, -2]), add(SPLEEN_AT, [-34, -20, 2])], (u) => 8 - 2 * u);
  const rim = (a: number, r = 1): V3 => land(D.solid, [MID[0] + Math.cos(a) * 45 * r, MID[1] - 6 * Math.cos(a) + Math.sin(a) * 30 * r, 0], [0, 0, -1]);
  const bands = cut(union(veil([-0.5, -0.1, 0.3, 0.7].map((a) => rim(a, 1.1)), [[106, -22, -44], [106, -4, -44], [108, 10, -42], [112, 22, -40]], 1.7, 0.02, 3, [0, 0, 6]), veil([-0.7, -0.3, 0.1].map((a) => rim(a, 1.2)), [[98, -34, -32], [99, -16, -34], [101, -2, -34]], 1.6, 0.03, 8, [0, 0, 8])), union(grow(D.solid, -1.5), grow(down.solid, -1)));
  const coat = both(rough((x, y, z) => Math.abs(D.solid(x, y, z) - 1.2) - 1.7, 0.8, 5, 3), (x, y, z) => { const a = (x - MID[0]) / 52, b = (y - MID[1] + 0.16 * (x - MID[0])) / 13, r = Math.hypot(a, b); return Math.max(r - 1, z + 60) * 12; });
  const wrapGut: VolSpec["layers"] = [{ kind: "dusky", to: 2.4 }, { kind: "mucosa" }];
  return {
    ...scope(EYE, TO, 168, [0.1, -0.9, -0.42]),
    volumes: [
      { ...D.spec, name: n("the left diaphragm", "左侧膈肌"), solid: muscle },
      { id: "chest", name: n("the chest wall inside", "胸壁内面"), solid: chest, lo: [-66, -58, -240], hi: [128, 116, -96], h: 2.9, moves: 0, still: true, layers: [{ kind: "chestwall" }] },
      { id: "lung", name: n("the squashed left lung", "受压实变的左肺"), solid: lung, lo: [-52, 14, -198], hi: [44, 88, -100], h: 2.2, moves: 0, still: true, layers: [{ kind: "collapsed" }] },
      { id: "heart", name: n("the heart in its sac", "心包"), solid: heart, lo: [-94, -58, -204], hi: [4, 54, -98], h: 2.9, moves: 0, still: true, critical: true, layers: [{ kind: "centralTendon" }] },
      { id: "liver", name: n("the liver", "肝脏"), solid: lv, lo: [-124, -10, -106], hi: [14, 94, 14], h: 2.5, moves: 0.6, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "stomach", name: n("the stomach", "胃"), solid: sto, lo: [-116, -62, -112], hi: [6, 42, -2], h: 2.1, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "down", name: n("the descending colon", "降结肠"), solid: down.solid, lo: [84, -92, -70], hi: [138, 40, 14], h: 2.1, critical: true, layers: [{ kind: "taenia", in: both(down.taenia, rind(down.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "small", name: n("the small bowel", "小肠"), solid: small, lo: [-84, -84, -66], hi: [50, -16, 4], h: 1.8, critical: true, layers: wrapGut },
      { id: "big", name: n("the colon, with caecum and appendix", "结肠（含盲肠及阑尾）"), solid: bigA, lo: [16, -94, -68], hi: [120, -20, 14], h: 2, critical: true, layers: [{ kind: "taenia", in: both(big.taenia, rind(big.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "spleen", name: n("the spleen", "脾"), solid: blend(4, spl, tail), lo: add(SPLEEN_AT, [-52, -40, -30]), hi: add(SPLEEN_AT, [24, 40, 36]), h: 1.75, critical: true, layers: [{ kind: "lobules", in: (x, y, z) => tail(x, y, z) - spl(x, y, z) - 1 }, { kind: "milt" }] },
      { id: "bands", name: n("the adhesions between colon and diaphragm", "结肠与膈肌间粘连"), solid: bands, lo: [58, -44, -98], hi: [122, 42, -14], h: 1.35, layers: [{ kind: "adhesion" }] },
      { id: "coat", name: n("the thin sac over the edge of the hole", "缺损边缘的疝囊膜"), solid: cut(coat, thru), lo: [-26, -28, -112], hi: [92, 34, -60], h: 1.3, layers: [{ kind: "thinPeritoneum" }] },
    ],
    slits: [{ id: "hole", name: n("the hole in the diaphragm, 8 × 6 cm", "膈肌缺损（8×6 cm）"), path: LINE, out: OUT, depth: 12, max: 56, in: ["diaphragm", "coat"], open: true, thread: "vicryl" }],
    regions: {
      bands: { in: "bands", region: (x, y, z) => bands(x, y, z) - 1, lo: [58, -44, -98], hi: [122, 42, -14], name: n("the adhesions between colon and diaphragm", "结肠与膈肌间粘连") },
      coat: { in: "coat", region: (x, y, z) => coat(x, y, z) - 1, lo: [-26, -28, -112], hi: [92, 34, -60], name: n("the edge of the hole, all the way round", "缺损边缘一周") },
    },
    margins: ([["smallBowel", "small", [-12, -58, -2], "the small bowel", "小肠"], ["bigBowel", "big", [44, -64, 8], "the colon, with caecum and appendix", "结肠（含盲肠及阑尾）"]] as const).map(([id, vol, at, en, zh]) => ({ id, in: vol, region: () => -9, lo: [0, 0, 0] as V3, hi: [1, 1, 1] as V3, along: [[...at] as V3], name: n(en, zh) })),
    props: [
      laid("tube", ["the chest drain", "胸腔引流管"], "line", 4.4, [[124, 34, -150], [104, 40, -168], [76, 50, -178], [46, 60, -174], [22, 62, -160]], { mat: "clear", stripe: "blue", holes: 9 }),
      laid("seam", ["the barbed suture", "倒刺缝线"], "running", 8, LINE, { out: OUT, n: 13, gauge: 0.5 }),
      { id: "mesh", name: n("the biological mesh, 10 × 15 cm", "10×15 cm生物补片"), model: "biomesh", at: MID, dir: [0, 0, 1], up: [0, 1, 0], args: { ...sheetOn(MID, norm([1, -0.12, 0]), norm([0.12, 1, 0]), 138, 88, (q) => land(D.solid, [q[0], q[1], 0], [0, 0, -1], 3)) } },
      ...([[-0.8, 0.86], [0.9, 0.9], [2.4, 1], [3.9, 0.95]] as const).map(([a, r], i) => { const q = mad(land(D.solid, [MID[0] + Math.cos(a) * 74 * r, MID[1] + Math.sin(a) * 48 * r, 0], [0, 0, -1]), OUT, 4.6), t = land(D.solid, [q[0] - Math.sin(a) * 16, q[1] + Math.cos(a) * 12, 0], [0, 0, -1]); return laid(`glue${i}`, ["the glue", "医用胶"], "seep", 6.5, [q, mad(t, OUT, 4.6)], { out: OUT, mat: "glue" }); }),
      laid("drain", ["the abdominal drain", "腹腔引流管"], "line", 2.9, [[124, 34, 0], [112, 24, -22], [98, 34, -50], [74, 46, -70], [44, 50, -80], [16, 46, -84]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { pole: add(add(SPLEEN_AT, UP_SPLEEN), [2, -12, 18]), pole2: add(add(SPLEEN_AT, mul(UP_SPLEEN, 0.55)), [0, -10, 20]), hole: mad(MID, OUT, 4), stomach: [-40, -24, -20], lungAt: [2, 38, -112], pleura: [70, 6, -170], stuckAt: [92, 0, -36], g0: rim(-0.8, 1.45), g1: rim(0.9, 1.45), g2: rim(2.4, 1.45), g3: rim(3.9, 1.45), over: mad(MID, OUT, 6), edge: rim(1.7, 0.95) },
    lo: [-116, -90, -200], hi: [132, 92, 50], breathes: [0.3, -1.4, 1],
  };
}

/* ---------------- the twisted mesentery ---------------- */
const ROOT: V3 = [-6, 22, -34];
const ARC: V3[] = Array.from({ length: 25 }, (_, i): V3 => { const u = i / 24, a = (200 + 140 * u) * Math.PI / 180, k = i % 2 ? 9 : -9; return [Math.cos(a) * (72 + k) - 4, 10 + Math.sin(a) * (56 + k), 2 + (i % 4 < 2 ? 7 : -7) - 10 * Math.abs(u - 0.5)]; });
function twisted(): FieldSpec {
  const back = dome({ c: [0, 4, 20], r: [120, 92, 100], lo: [-122, -94, -86], hi: [122, 98, 70], h: 3, thick: 8.5, still: true });
  const gut = bowel(ARC, 9.6, 6), leaf = fan(ARC.map((q) => add(q, [0, 0, -3])), [[-14, 24, -36], [-11, 21, -34], [-7, 19, -34], [-2, 19, -34], [3, 21, -34], [6, 24, -36]], 2.6, 13, { lumps: 0.6, seed: 3, sag: [0, 0, 5] });
  // the stalk while it is still twisted: strands wound round each other
  const rope = blend(3, ...[0, 1, 2].map((k): Sdf => tube(Array.from({ length: 9 }, (_, i): V3 => { const u = i / 8, a = u * 8 + k * 2.094, r = 5.5 - 1.5 * Math.sin(u * 3); return [ROOT[0] + Math.cos(a) * r, ROOT[1] + 22 - u * 40, ROOT[2] + 14 + Math.sin(a) * r * 0.8 + 8 * Math.sin(u * 3)]; }), 4.6))), big = colon([[-112, -34, -20], [-104, 10, -26], [-84, 48, -20], [-34, 60, -8], [22, 62, -6], [76, 52, -16], [104, 16, -26], [112, -36, -20]], 16, 3), om = fan([[-90, 58, -8], [-30, 72, 6], [30, 74, 8], [84, 62, -2]], [[-80, 44, 12], [-28, 52, 22], [28, 54, 24], [74, 46, 14]], 3.4, 7, { lumps: 1.2, seed: 6 });
  return {
    ...scope([0, 14, 112], [0, 2, -10], 156, [0, -0.7, -0.7]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹壁"), layers: [{ kind: "fatVeil", in: patches(24, 0.05, 3) }, { kind: "thinPeritoneum" }] },
      { id: "fan", name: n("the small bowel on its mesentery", "小肠及其系膜"), solid: blend(3, gut, leaf), lo: [-100, -72, -44], hi: [92, 36, 26], h: 1.5, critical: true, layers: [{ kind: "omentum", in: (x, y, z) => 0.7 - gut(x, y, z) }, { kind: "dusky", to: 2.4 }, { kind: "mucosa" }] },
      { id: "rope", name: n("the twisted stalk", "扭转的系膜蒂"), solid: rough(rope, 0.6, 5, 2), lo: [-26, -8, -44], hi: [14, 54, 2], h: 1.3, still: true, layers: [{ kind: "omentum" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: big.solid, lo: [-134, -58, -48], hi: [134, 84, 16], h: 2.3, critical: true, layers: [{ kind: "taenia", in: both(big.taenia, rind(big.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: cut(om, grow(big.solid, -1)), lo: [-98, 36, -16], hi: [92, 84, 34], h: 2.1, layers: [{ kind: "omentum" }] },
    ],
    margins: [{ id: "spread", in: "fan", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-4, -20, 6]], name: n("the small bowel on its mesentery", "小肠及其系膜") }],
    spots: { stalk: [-6, 24, -10], end: ARC[2], loop: ARC[12], hepatic: [-84, 48, -4], splenic: [84, 48, 0], transverse: [0, 62, 10], leaf: [-4, -10, -10] },
    lo: [-118, -88, -80], hi: [118, 92, 50], breathes: [0.2, 0.5, 0.8],
  };
}
const twist = (t: Theatre): void => { const q = t.pieceOf("spread"); q.axis = [0, 0, 1]; astray(t, "spread", [16, 20, 6], 2.75); };
/** The side of the chest, over the eighth space. */
function side(): FieldSpec {
  const w = skinWall({ at: [[0, 0]], len: [17], navel: null, shape: "chest", fat: 9 });
  return { ...w, drape: { shape: "slot", w: 176, h: 128, z: 0 }, slits: w.slits!.map((s) => ({ ...s, id: "space", name: n("the cut in the eighth space, mid-axillary line", "腋中线第8肋间切口"), max: 9 })), props: [
    laid("tube", ["the chest drain", "胸腔引流管"], "line", 4.6, [[0, 0, -14], [2, 1, 6], [10, 4, 28], [28, 8, 44], [56, 10, 46], [92, 4, 30], [128, -8, 14]], { mat: "clear", stripe: "blue" }),
    { id: "tie", name: n("the drain's stitch", "引流管固定线"), model: "ligature", at: [2.6, 1.4, 9], dir: [0.25, 0.1, 1], size: 6 },
  ], spots: { space: [0, 0, 1] } };
}
const pull = (piece: string, en: string, zh: string, first?: Goal["first"], then?: Goal["then"]): Goal => ({ do: "reduce", piece, tool: "grasper", say: n(en, zh), first, then });
op({
  num: 123, field,
  also: {
    pelvis: () => ({ ...pelvisView(), fluid: { ml: 12, color: [0.36, 0.33, 0.2] as V3 } }), twisted, side,
    skin: () => front({ ports: PORTS, target: [10, 26], size: 232, extra: { props: [laid("tail", ["the abdominal drain", "腹腔引流管"], "line", 2.9, [[70, 40, 12], [73, 40, 32], [82, 36, 42], [100, 24, 38], [116, 8, 24]], { mat: "white", stripe: "blue" }), { id: "tie", name: n("the drain's stitch", "引流管固定线"), model: "ligature", at: [70.6, 40, 23], dir: [0.15, 0, 1], size: 4.2 }] } }),
  },
  start: (t) => { astray(t, "smallBowel", UP_SMALL, 0.2); astray(t, "bigBowel", UP_COLON, -0.2); const v = t.field.vols.get("spleen")!; v.pose = [...UP_SPLEEN]; v.poseGoal = [...UP_SPLEEN]; },
  steps: {
    access: [...openEntry([8, 10]), ...morePorts(1, 3)],
    exploration: [
      { do: "look", in: "main", spots: ["stomach", "hole", "stuckAt"], say: n("The belly is nearly empty: stomach, and bowel running up through a hole in the left diaphragm", "腹腔近乎空虚：可见胃，肠管经左侧膈肌缺损进入胸腔") },
      { do: "look", in: "twisted", spots: ["stalk", "leaf"], first: twist, say: n("Follow the bowel down: its mesentery is twisted on itself", "沿肠管向下探查：肠系膜自身扭转") },
    ],
    ascites: [{ do: "dry", in: "pelvis", say: n("Suck up the clear fluid in the pelvis, about 200 mL", "吸净盆腔清亮积液（约200 mL）") }],
    reduction: [
      { ...pull("smallBowel", "Take the small bowel gently and draw it down out of the chest, hand over hand", "轻柔钳夹小肠，双钳交替逐段自胸腔回纳"), in: "main" },
      pull("bigBowel", "Then the colon, with caecum and appendix", "再回纳结肠，连同盲肠和阑尾"),
      { do: "hold", at: "pole", tool: "grasper", s: 1.6, of: n("the lower pole of the spleen: support it with the closed grasper and ease it to the hole. Do not grip it", "脾下极：以闭合抓钳托住，缓慢移至缺损口，切勿钳夹"), then: (t) => { t.field.vols.get("spleen")!.poseGoal = mul(UP_SPLEEN, 0.55); } },
      { do: "hold", at: "pole2", tool: "grasper", s: 1.6, of: n("the spleen again, and the tail of the pancreas with it: bring both down into the belly", "再次托住脾脏，连同胰尾一并回纳腹腔"), then: (t) => { t.field.vols.get("spleen")!.poseGoal = [0, 0, 0]; } },
      { do: "look", spots: ["lungAt", "pleura"], say: n("Look into the chest: the lung is squashed small and solid, nothing else is left there", "观察胸腔：左肺受压实变，无其他腹腔脏器残留") },
    ],
    "chest-drain": [
      { do: "cut", in: "side", slit: "space" },
      { do: "open", slit: "space", tool: "soft-grasper", say: n("Spread the muscle over the upper edge of the ninth rib with the clamp, into the pleura", "沿第9肋上缘钝性分开肌层，进入胸膜腔") },
      { do: "place", in: "main", prop: "tube", tool: "grasper", tol: 5, say: n("Watch the drain come in, and lay it along the back of the chest", "直视下置入胸腔引流管，沿胸腔后侧放置") },
      { do: "hold", in: "side", at: "space", tool: "needle", s: 1.4, first: (t) => lay(t, "tube"), of: n("the chest drain at the skin: tie it in, then connect the underwater seal", "皮肤处胸管：缝线固定后接水封瓶"), then: (t) => { t.field.show("tie"); t.body.add({ id: "lung", co: 1.04, spo2: 1.0, on: 20, last: 900, off: 60 }); } },
    ],
    untwist: [
      { ...pull("spread", "Take the bowel by its edge and turn it back until the mesentery lies flat", "提起肠袢逆扭转方向复位，直至系膜平展"), in: "twisted", then: (t) => t.field.show("rope", false) },
      { do: "hold", at: "end", tool: "grasper", s: 1, of: n("the first loop: lay it in its natural place", "起始肠袢：按正常走行理顺") }, { do: "hold", at: "splenic", tool: "grasper", s: 1, of: n("the colon at the splenic flexure: lay it in place", "结肠脾曲：恢复正常走行") },
      { do: "look", spots: ["loop", "leaf", "transverse"], say: n("Bowel pink, mesentery flat, no twist left", "肠管血运良好，系膜平展，无残余扭转") },
    ],
    mobilise: [
      { do: "eat", in: "main", region: "bands", tool: "harmonic", share: 0.62 },
      { do: "eat", region: "coat", tool: "harmonic", share: 0.42, say: n("Free the edge of the hole all round, so that the stitches hold in muscle", "游离缺损边缘一周，使缝线能缝合于肌层") },
    ],
    suture: [{ do: "stitch", slit: "hole", n: 12, say: n("Close the hole with a running non-absorbable barbed suture, from one end to the other", "以不可吸收倒刺线自一端向另一端连续缝合关闭缺损"), then: runOn("hole", "seam") }],
    mesh: [
      { do: "place", prop: "mesh", tool: "grasper", tol: 6, say: n("Lay the mesh over the seam, 3 cm past it on every side", "将补片平铺于缝合处，各方向超出缺损边缘约3 cm") },
      ...[0, 1, 2, 3].map((i): Goal => ({ do: "hold", at: `g${i}`, tool: "glue-gun", s: 1, of: n(`the edge of the mesh: glue it down (${i + 1} of 4)`, `补片边缘：涂胶固定（${i + 1}/4）`), then: (t) => lay(t, `glue${i}`) })),
    ],
    drain: [
      { do: "look", spots: ["over", "stuckAt"], say: n("Check: dry, and the mesh lies flat", "检查：无活动性出血，补片平整") },
      { do: "place", prop: "drain", tool: "grasper", tol: 5 },
      { do: "hold", in: "skin", at: "fascia2", tool: "needle", s: 1.4, first: (t) => { t.field.show("trocar2", false); lay(t, "tail"); }, of: n("the drain at the left upper port: tie it in", "左上腹戳孔处引流管：缝线固定"), then: (t) => t.field.show("tie") },
    ],
    closure: [...closeUp(PORTS.slice(0, 2)), { do: "stitch", slit: "port3", n: 1, first: (t) => t.field.show("trocar3", false) }],
  },
  hazards: { "forced-reduction": { hurts: ["spleen", "small", "big"], notes: ["forced"] }, "high-pressure": { notes: ["overpressure"] } },
  synthetic: ["open first port, four ports in all, gas pressure 8 to 10 mmHg", "order in which the organs come down: small bowel, colon, then spleen with the tail of the pancreas", "how the mesentery is twisted, and that it is turned back in one movement", "chest drain laid along the back of the chest and tied to the skin", "adhesions and the thin sac on the edge of the hole divided with ultrasonic shears", "running barbed suture of twelve bites, non-absorbable: the record names Vicryl 3-0", "four beads of glue at the edge of the mesh", "drain out at the left upper port, fascia closed at the two 10 mm ports"],
});
