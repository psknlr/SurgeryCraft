/** 107 · Right femoral neck: a blood-filled cyst opened through a window, scraped clean and packed hard with bone from her own crest and from the bank; then a hip spica. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { add, mad, mul, norm, smooth, type V3 } from "../core/vec.ts";
import { apart, at, baked, bled, boxed, camera, crestCut, crestGraft, held, lay, limbTube, onto, own, parted, screen, sewn, sheetAt, shut, skinOf, sleeveAt, way, type Frame, type Limb } from "../fields/limb.ts";
import { femurHip, femurLayers, NECK } from "../fields/joints.ts";
import { n, op } from "./book.ts";

/** Her femur, and the cyst that has blown the neck out: 43 mm along it, 39 across, 27 from front to back. In the femur's own frame (shaft +x, neck −y, back +z). */
const Q = femurHip({ r: 22 }), ACROSS: V3 = [-NECK[1], NECK[0], 0], MID = add(mul(NECK, 18), [0, 0, -0.6]);
const egg = (a: number, b: number, c: number): Sdf => { const e = ellipsoid([0, 0, 0], [a, b, c]); return (x, y, z) => { const p = x - MID[0], q = y - MID[1], r = z - MID[2]; return e(p * NECK[0] + q * NECK[1], p * ACROSS[0] + q * ACROSS[1], r); }; };
const cyst = rough(egg(21.5, 19.5, 13.5), 1.2, 9, 4), femur0 = blend(7, Q.whole, rough(egg(22.6, 20.8, 15.2), 0.7, 11, 7)), femur = cut(femur0, cyst);
const H: Frame = { o: [12, -13, -42], e: [[1, 0, 0], [0, -1, 0], [0, 0, -1]] }, inn = (s: Sdf): Sdf => lay(H, s), pt = (q: V3): V3 => at(H, q);
const C0 = pt(MID), FRONT = onto(inn(femur0), add(C0, [0, 0, 40]), [0, 0, -1]), NK = way(H, NECK), AC: V3 = way(H, ACROSS);
const lid: Sdf = (x, y, z) => { const p = x - C0[0], q = y - C0[1], u = p * NK[0] + q * NK[1], v = p * AC[0] + q * AC[1]; return Math.max((Math.pow(Math.abs(u / 13.5) ** 2.6 + Math.abs(v / 10) ** 2.6, 1 / 2.6) - 1) * 10, C0[2] + 5 - z); };

const flank: Sdf = (x, y, z) => { const b = 4 - 0.0011 * x * x * (x < 0 ? 0.6 : 1) - (y < 0 ? 0.0034 * y * y : 0.0012 * y * y) + 3.4 * Math.exp(-(((x + 74) / 22) ** 2) - (((y + 24) / 20) ** 2)) - 5 * Math.exp(-(((y - 26 - 0.55 * x) / 13) ** 2)) * (x < 40 ? 1 : Math.exp(-(((x - 40) / 20) ** 2))); return (z - b) / Math.hypot(1, 0.006 * y); };
const scar: Sdf = (x, y, z) => Math.max(Math.abs(y + 41 + 0.12 * x + 1.4 * Math.sin(x * 0.12)) - 1.5 - 0.5 * Math.sin(x * 0.3), Math.abs(x - 22) - 34, -5 - z - 60);
const limb: Limb = { solid: flank, lo: [-96, -70, -84], hi: [96, 70, 12], h: 1.75, fat: 11, c: [-1, 1], long: 122, wide: 70, turn: 0.06, cutLong: 0.96, max: 24, depth: 15, floor: (x, y) => FRONT[2] - 13 - 0.05 * Math.max(0, Math.abs(x) - 20) - 0.02 * Math.abs(y), room: grow(inn(femur0), 3.2), front: [{ kind: "limb-sutured", in: (x, y, z) => Math.max(scar(x, y, z), -flank(x, y, z) - 2) }], name: ["the skin over the front of the hip", "髋前方皮肤"], slit: ["the incision over the front of the hip", "髋前方切口"] };
const S = skinOf(limb), C = crestGraft(), clip = { lo: [-84, -56, -86] as V3, hi: [84, 56, 0] as V3 };

function field(): FieldSpec {
  const B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(H, lo, hi, clip), F = inn(femur0), cy = inn(cyst), box1 = B([-42, -46, -22], [14, 8, 22]);
  const cap = rough(both(cut(grow(F, 2.8), grow(F, 0.25)), (x, y, z) => Math.max(Math.hypot(x - C0[0] + 6, y - C0[1] - 6) - 34, C0[2] - 2 - z)), 0.3, 4, 5);
  const film = rough(cut(blend(8, ...[[-34, 26, 16], [-14, 20, 16], [8, 8, 15], [28, -2, 14], [-26, -4, 13], [2, -16, 13]].map(([x, y, r]): Sdf => ellipsoid([x, y, FRONT[2] + 4], [r * 1.3, r, 7.5]))), grow(F, 2.9)), 1.4, 8, 4);
  const septa: Sdf = (x, y, z) => -0.8 + Math.abs(Math.sin(x * 0.30 + 1.2 * Math.sin(y * 0.22)) * 4 + Math.sin(y * 0.33 + z * 0.25) * 4) * 0.8;
  const lever = (id: string, q: V3, out: V3, size = 20): PropSpec => ({ id, model: "lever", at: q, dir: norm(add(mul(out, 0.40), [0, 0, 1])), up: out, size, args: { rise: 40 } });
  return {
    ...camera(136, { target: [-1, 1, -16], tilt: 0.16 }),
    volumes: [S.shut, S.held,
      { id: "femur", name: n("the neck of the femur", "股骨颈"), solid: inn(femur), ...B([-62, -68, -34], [92, 34, 34]), h: 1.05, moves: 0, layers: [{ kind: "limb-eggshell", in: rough(both(grow(cy, 2.7), (x, y, z) => -F(x, y, z) - 1.3), 1.6, 4, 5) }, { kind: "limb-rawbone", in: grow(cy, 2.2) }, ...femurLayers(Q, (s) => s === Q.whole ? F : inn(s), {})]  /* the neck keeps its periosteum outside the thinned window */ },
      { id: "capsule", name: n("the capsule of the hip", "髋关节囊"), solid: cap, ...B([-52, -58, -24], [26, 16, 10]), h: 0.95, moves: 0.3, hidden: true, fibre: [-0.6, 0.8, 0], layers: [{ kind: "limb-ligament" }] },
      { id: "film", name: n("the fat over the capsule", "关节囊前方脂肪组织"), solid: film, lo: [-60, -42, -46], hi: [52, 50, -6], h: 1.25, moves: 0.6, loose: true, hidden: true, layers: [{ kind: "fat", in: rough(() => -0.2, 2.4, 8, 6) }, { kind: "limb-film" }] },
      { id: "contents", name: n("the contents of the cyst", "囊内容物"), solid: rough(union(grow(cy, -1.9), both(grow(cy, -0.3), both(lid, (_x, _y, z) => C0[2] + 5 - z))), 0.9, 3.4, 3), ...box1, h: 0.95, moves: 0.3, loose: true, layers: [{ kind: "limb-membrane", in: septa }, { kind: "limb-abc" }] },
      { id: "sac", name: n("the lining of the cyst", "囊壁内膜"), solid: rough((x, y, z) => { const d = cy(x, y, z); return Math.max(d + 0.1, -2.1 - d, z > C0[2] + 6 ? 1.5 - lid(x, y, z) : -9); }, 0.4, 3, 6), ...box1, h: 0.8, moves: 0.2, loose: true, layers: [{ kind: "limb-membrane" }] },
      { id: "fill", name: n("the packed bone", "打压植骨"), solid: () => 5, ...box1, h: 0.95, moves: 0, layers: [{ kind: "limb-crumb", in: rough(() => 0.4, 3, 4, 3) }, { kind: "limb-allo" }] }],
    tubes: [
      { id: "lfcn", name: n("the nerve to the skin of the thigh", "股外侧皮神经"), kind: "nerve", pts: [[-70, 6, -12], [-34, 27, -20], [0, 31, -22], [34, 27, -20], [70, 22, -14]], r: 1.7, critical: true, hidden: true, moves: 0.4 },
      { id: "circ", name: n("the ascending branch of the lateral circumflex vessels", "旋股外侧血管升支"), kind: "artery", pts: [[34, 40, -34], [35, 14, -29], [31, -12, -30], [22, -34, -32]], r: 1.5, flow: "artery", hidden: true, moves: 0.3 }],
    slits: [S.slit, { id: "cap", name: n("the capsule, in line with the neck", "关节囊（沿股骨颈纵轴）"), path: [-24, -12, 0, 12, 24].map((k) => add(mad(C0, NK, k), [0, 0, 22])), out: [0, 0, 1], depth: 7, max: 27, in: ["capsule"], spring: 0.1, thread: "vicryl" }],
    regions: {
      film: { in: "film", region: () => -1, lo: [-60, -42, -46], hi: [52, 50, -6], name: n("the capsule over the neck", "股骨颈前方关节囊") },
      contents: { in: "contents", region: () => -1, ...box1, name: n("the cyst, emptied of clot and septa", "清除囊内血块与纤维间隔") }, sac: { in: "sac", region: () => -1, ...box1, name: n("the bony wall, clear of lining", "刮净囊壁内膜至骨面") },
      deep: { in: "fill", region: baked(both(cy, (_x, _y, z) => z - C0[2] - 1), box1.lo, box1.hi, 0.9), ...box1, name: n("the back half of the cavity", "骨腔后半部") }, rest: { in: "fill", region: baked(union(both(cy, (_x, _y, z) => z - C0[2] - 11), both(both(lid, F), (_x, _y, z) => C0[2] - z)), box1.lo, box1.hi, 0.9), ...box1, name: n("the rest of the cavity, up to the window", "其余骨腔，至骨窗平面") },
    },
    margins: [{ id: "lid", in: "femur", region: lid, lo: [C0[0] - 19, C0[1] - 19, C0[2] + 4], hi: [C0[0] + 19, C0[1] + 19, C0[2] + 26], width: 1, name: n("the window in the thinned bone, 27 by 20 mm", "变薄骨皮质上的骨窗（约27 mm×20 mm）") }],
    props: [lever("l1", add(mad(C0, AC, -23), [0, 0, 2]), mul(AC, -1)), lever("l2", add(mad(C0, AC, 24), [0, 0, 2]), AC),
      { id: "gelpi", model: "limb-gelpi", at: [-39, -1, 3], dir: [0, 0, 1], up: [0, 1, 0], size: 13, args: { w: 58, deep: 20 } }],
    spots: { neck: FRONT, bed: C0, wall: add(C0, [2, -4, -11]), bleed: add(FRONT, [16, -8, 0]), low: [24, -10, -30], scarAt: onto(flank, [22, -43, 20], [0, 0, -1]), cortex: add(FRONT, [2, 1, 0]) },
    lo: [-96, -70, -86], hi: [96, 70, 14], drape: { shape: "round", w: 172, h: 118, z: 3 },
  };
}
/** The C-arm, from in front: head of the patient up. */
const X: Frame = { o: [-6, 14, 0], e: [[0, -1, 0], [-1, 0, 0], [0, 0, -1]] };
const hd = Q.c, rel = (x: number, y: number, z: number): V3 => add(hd, [x, y, z]);
const socket = rough(blend(6, cut(blend(8, ellipsoid(rel(-15, -13, 0), [25, 25, 21]), ellipsoid(rel(16, -17, 6), [17, 13, 14])), sphere(hd, 24.4), 1), ellipsoid(rel(-66, 6, 2), [46, 34, 7]), ellipsoid(rel(-46, -30, 10), [34, 18, 9]), limbTube([rel(-2, -30, -10), rel(6, -52, -18), rel(8, -70, -20)], 7), limbTube([rel(20, -20, 12), rel(46, -24, 18), rel(58, -36, 10)], 9.5), limbTube([rel(58, -36, 8), rel(40, -56, -4), rel(18, -70, -18)], 5.5)), 0.7, 9, 3), tubeIn = blend(4, tube([[34, 0, 0], [70, 0, -1.5], [130, 0, -4]], 8), ellipsoid([30, 1, 0], [16, 6, 6]));
function fluoro(): FieldSpec {
  const x = (s: Sdf): Sdf => lay(X, s), b = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(X, lo, hi, { lo: [-84, -78, -50], hi: [92, 78, 50] }), m = at(X, MID);
  const spec = screen({
    size: 158, at: [12, 8, 0], flesh: x((q, r, z) => Math.max(Math.hypot((r - 6 + Math.max(0, -q) * 0.35) / (86 + Math.max(0, -q) * 0.9), z / 62) - 1) * 60), box: { lo: [-86, -80, -66], hi: [94, 80, 66] }, soft: 0.0065,
    bones: [
      { id: "fem", name: ["the femur", "股骨"], solid: x(cut(femur, tubeIn)), core: x(cut(cut((q, r, z) => femur0(q, r, z) + 2.2 + 3.4 * smooth(6, 44, q), grow(cyst, 1.6)), tubeIn)), fill: 0.40, mu: 0.062, ...b([-62, -72, -36], [100, 36, 36]), h: 1.05 },
      { id: "pel", solid: x(socket), core: x(grow(socket, -2)), fill: 0.4, mu: 0.040, ...b([-140, -130, -50], [70, 60, 50]), h: 1.5 },
      { id: "gr", solid: x(rough(grow(cyst, -0.4), 0.8, 3, 5)), core: x(rough(() => 1, 3, 4, 8)), fill: 0.6, mu: 0.034, ...b([-42, -46, -22], [14, 8, 22]), h: 1.0 }],
    props: [{ id: "point", name: n("the wire laid on the skin", "体表定位克氏针"), model: "limb-kwire", at: add(m, [-14, -10, 46]), dir: norm([-0.8, -0.6, 0.02]), size: 0.9, args: { length: 15, out: 60 }, shown: true }],
    spots: { mid: m, low: at(X, add(MID, mul(ACROSS, 17))), high: at(X, add(MID, mul(ACROSS, -17))), end: at(X, add(MID, mul(NECK, 18))) },
  });
  for (const v of spec.volumes) if (v.id.startsWith("gr")) v.hidden = true;
  return spec;
}
/** The whole body on the spica frame, head to the left, in a stockinette. */
function spica(): FieldSpec {
  const oval = (pts: V3[], r: (u: number) => number, k: number): Sdf => { const f = limbTube(pts.map(([x, y, z]): V3 => [x, y, z * k]), r, 18); return (x, y, z) => f(x, y, z * k) / (1 + (k - 1) * 0.45); };
  const body0 = blend(46, oval([[-460, 0, -8], [-330, 0, -4], [-190, 0, -10], [-90, 0, -4], [0, 0, -8]], (u) => 156 - 38 * Math.sin(Math.PI * Math.min(1, u * 1.35)) ** 1.6 + 6 * u, 1.42), limbTube([[-10, -78, -8], [150, -96, -4], [330, -112, -2], [470, -120, -10]], (u) => 88 - 32 * u), limbTube([[-10, 78, -8], [150, 96, -4], [330, 112, -2], [470, 120, -10]], (u) => 88 - 32 * u), ellipsoid([-30, 0, -26], [80, 150, 78]));
  const lo: V3 = [-470, -230, -130], hi: V3 = [400, 230, 130], s = baked(body0, lo, hi, 8), end = (x: number, y: number): number => Math.max(-232 - x + 0.10 * Math.abs(y), x - 318, Math.min(x - 40 + 0.55 * Math.max(0, y), y + 8 + 0 * x) > 0 ? Math.min(x - 40 + 0.55 * Math.max(0, y), y + 8) : -9);
  const belly: Sdf = (x, y) => (Math.hypot((x + 128) / 74, y / 60) - 1) * 60, dome = (x: number, y: number): number => 20 * Math.exp(-(((x + 128) / 78) ** 2) - (y / 72) ** 2);
  const front = (x: number, y: number, z: number): number => (z > 20 ? dome(x, y) : 0);
  return {
    ...camera(720, { target: [-40, 0, -20], tilt: 0.34 }), size: 1500, // hands and rolls of plaster on the scale of a whole body
    volumes: [
      { id: "body", name: n("the patient, in a stockinette", "患者（已穿衬套）"), solid: rough(s, 0.5, 26, 3), lo: [-440, -204, -122], hi: [398, 200, 118], h: 6.4, moves: 0, still: true, layers: [{ kind: "skin", in: (x) => Math.max(-300 - x, 0) > 0 ? -1 : x - 345 > 0 ? -1 : 1 }, { kind: "limb-padding" }] },
      { id: "towel", name: n("the folded towel over the belly", "腹部垫巾"), solid: rough((x, y, z) => Math.max(s(x, y, z) - 5 - dome(x, y) * 1.05, 1 - s(x, y, z), belly(x, y, z) - 16, 30 - z), 1.4, 12, 6), lo: [-240, -110, 40], hi: [-20, 110, 150], h: 4.6, moves: 0, hidden: true, layers: [{ kind: "limb-towel" }] },
      { id: "cast", name: n("the hip spica", "髋人字石膏"), solid: () => 9, lo: [-262, -208, -142], hi: [340, 208, 152], h: 5.6, moves: 0, layers: [{ kind: "limb-padding" }, { kind: "limb-plaster" }] }],
    regions: {
      pad: { in: "cast", region: (x, y, z) => Math.max(s(x, y, z) - 10, 1 - s(x, y, z), end(x, y)), lo: [-258, -204, -138], hi: [336, 204, 148], name: n("the padding, thick over the spines, the sacrum and the knee", "衬垫：髂嵴、骶骨、膝部骨突处加厚") },
      hard: { in: "cast", region: (x, y, z) => { const d = s(x, y, z) - front(x, y, z); return Math.max(d - 20 - 1.0 * Math.sin(x * 0.10 + 0.4 * Math.sin(y * 0.05)), 8.5 - d, end(x, y) + 12, z > 20 ? -belly(x, y, z) : -99); }, lo: [-258, -204, -138], hi: [336, 204, 148], name: n("the plaster, from the ribs to above the right knee, open over the belly", "石膏：自肋缘下至右膝上，腹部留空") } },
    props: [sheetAt(-190, 760, [-40, 0]), sleeveAt("chest", [-292, 0, -8], [-1, 0, 0], 168, { length: 260, r1: 190, flat: 0.74 }), sleeveAt("lleg", [300, 109, -4], norm([1, 0.05, 0]), 74, { length: 260, r1: 70 }), sleeveAt("rleg", [368, -114, -4], norm([1, -0.05, 0]), 68, { length: 220, r1: 66 }),
      { id: "dress", model: "limb-dress", at: [30, -104, 78], dir: norm([0, -0.35, 1]), up: [0, 1, 0], size: 90, args: { w: 1.5 }, shown: true }],
    spots: { bellyAt: [-128, 0, 96], groin: [70, -60, 60], knee: [300, -108, 58], foot: [320, -110, 56], ribs: [-226, 0, 92] },
    lo: [-470, -230, -142], hi: [400, 230, 156], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
op({
  num: 107, field, also: { crest: C.field, bench: C.bench, film: fluoro, spica },
  steps: {
    exposure: [
      { do: "look", spots: ["scarAt"], s: 0.6, say: n("The old scar lies well healed. The new cut keeps clear of it", "陈旧瘢痕愈合良好，新切口与其保持距离") },
      { do: "cut", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut skin and fat over the front of the hip. A slow stroke cuts deeper", "切开髋前方皮肤与皮下组织，刀走得越慢切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Open the fascia over the outer muscle, away from the nerve to the skin of the thigh", "切开阔筋膜张肌表面筋膜，避开内侧的股外侧皮神经") },
      { do: "open", slit: "wound", then: (t) => { held(t, ["film", "capsule", "lfcn", "circ", "gelpi"]); bled(t, 10, "low"); } },
      { do: "clip", tube: "circ", at: [0.36, 0.62], kind: "tie" }, { do: "divide", tube: "circ", at: 0.49 },
      { do: "clear", region: "film", tool: "elevator", share: 0.62 },
      { do: "cut", slit: "cap", tool: "scalpel", then: (t) => parted(t, "cap"), say: n("Open the capsule in line with the neck", "沿股骨颈纵轴切开关节囊") }, { do: "open", slit: "cap", then: (t) => { t.field.show("l1"); t.field.show("l2"); } },
    ],
    window: [
      { do: "look", in: "film", spots: ["end", "mid", "low", "high"], s: 0.6, say: n("C-arm, a wire laid over the hip: find the edges of the clear area in the neck", "C臂透视，体表置克氏针定位：确认股骨颈透亮区边界") },
      { do: "hold", in: "main", at: "cortex", tool: "probe", s: 1.2, of: n("the bulging front wall: the bone is thin and gives", "膨隆的前壁：骨皮质菲薄，可压陷"), reads: { label: n("Gives by", "下陷"), from: 0, to: 1, unit: "mm" } },
      { do: "sep", margin: "lid", tool: "limb-fineburr", share: 0.72, say: n("Cut the window with the fine burr, rounded at the corners", "用细磨钻开骨窗，四角圆钝") }, { do: "take", margin: "lid", then: (t) => bled(t, 30, "bed") },
    ],
    curettage: [
      { do: "clear", region: "contents", tool: "suction", share: 0.3, say: n("Dark blood wells up. Suck it away", "暗红色积血涌出，吸净") },
      { do: "eat", region: "contents", tool: "limb-bigcurette", share: 0.72, then: (t) => bled(t, 35, "wall") },
      { do: "clear", region: "sac", tool: "limb-bigcurette", share: 0.64, say: n("Scrape the lining off every wall, down to hard bone. The neck is thin: do not go through it", "逐面刮净囊壁内膜直至骨面。股骨颈皮质薄，切勿穿透"), then: (t) => bled(t, 25, "wall") },
      { do: "press", label: n("Hand off the specimen: contents and lining, labelled, for pathology", "交接标本：囊内容物与内膜，标注后送病理"), cue: "click" },
      { do: "wash", at: "bed", ml: 1500 }, { do: "hold", at: "wall", tool: "swab", s: 1.6, of: n("the cavity: pack it with gauze while the graft is taken", "骨腔：纱布填塞压迫，期间取髂骨") },
    ],
    "iliac-graft": [{ do: "press", label: n("Change gloves and take clean instruments before the hip bone is touched", "取髂骨前更换手套，改用干净器械"), cue: "click" }, ...C.take({ in: "crest" }), ...crestCut({ bench: "bench", chips: true })],
    impaction: [
      { do: "pack", in: "main", region: "deep", layer: 1, tool: "limb-impactor", of: n("bone from the bank, mixed with her own, into the depth", "同种异体骨混合自体骨，填入骨腔深部") },
      { do: "hold", at: "bed", tool: "mallet", s: 1.4, cue: "strike", of: n("the first layer: tamp it hard", "第一层植骨：逐层打压密实") },
      { do: "pack", region: "rest", layer: 0, tool: "limb-impactor", of: n("the rest, her own bone on top, up to the window", "其余植骨，表层为自体髂骨，至骨窗平面") },
      { do: "hold", at: "neck", tool: "mallet", s: 1.2, cue: "strike", of: n("the top layer: tamp it flush", "表层植骨：打压至与骨面平齐") },
      { do: "look", in: "film", spots: ["end", "mid", "low", "high"], s: 0.6, first: (t) => { t.field.show("gr"); t.field.show("gr-in"); t.field.show("point", false); }, say: n("C-arm: the clear area is full, right up to its edges", "C臂透视：透亮区已充填至边缘") },
    ],
    closure: [
      { do: "wash", in: "main", at: "neck", ml: 1000 }, { do: "seal", first: (t) => bled(t, 12, "bleed") },
      { do: "stitch", slit: "cap", n: 4, first: (t) => { t.field.show("l1", false); t.field.show("l2", false); } },
      { do: "stitch", slit: "wound", n: 7, first: (t) => { shut(t, ["gelpi", "lfcn", "circ", "capsule"]); t.field.slit("cap").stitches.length = 0; }, then: sewn(limb) },
      ...C.close({ in: "crest" }),
    ],
    spica: [
      { do: "pack", in: "spica", region: "pad", layer: 0, tool: "limb-roll", of: n("the padding", "衬垫"), then: (t) => t.field.show("dress", false) },
      { do: "hold", at: "bellyAt", tool: "hand", s: 1.4, of: n("a folded towel over the belly, to keep room for breathing and eating", "腹部放置折叠垫巾，预留呼吸与进食空间"), then: (t) => t.field.show("towel") },
      { do: "pack", region: "hard", layer: 1, tool: "limb-roll", of: n("the plaster", "石膏绷带") },
      { do: "hold", at: "bellyAt", tool: "hand", s: 1.4, of: n("the towel: draw it out and feel the room under the edge", "抽出垫巾，检查腹部空隙"), reads: { label: n("Room over the belly", "腹部空隙"), from: 0, to: 4, unit: "cm" }, then: (t) => t.field.show("towel", false) },
      { do: "hold", at: "foot", tool: "hand", s: 1.6, of: n("the right leg below the plaster: warm, with a pulse", "石膏远端右下肢：皮温、足背动脉搏动"), reads: { label: n("Colour returns in", "毛细血管充盈"), from: 5, to: 2, unit: "s" } },
    ],
  },
  hazards: { "discard-curettings": {}, "tight-spica": {} },
  synthetic: ["fresh gloves and instruments before the hip bone is opened", "approach from the front of the hip, its 12 cm cut and the vessels tied in it: the report records none", "place and size of the window (front of the neck, 27 by 20 mm)", "a wire on the skin for the C-arm", "where the old scar lies", "size of the bone column from the crest, and the spongy bone under it", "her own bone on top, banked bone deep, in about equal parts", "capsule closed; no drain, since none is recorded", "washing with 1500 mL and then 1000 mL of saline", "blood loss", "spica from the ribs to above the right knee, the belly left open", "the C-arm pictures are drawn from the model"],
});
void capsule; void apart; void own;
