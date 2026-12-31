/** 070 · Robotic partial nephrectomy, right half of a horseshoe kidney: in behind the peritoneum, the two spaces joined, both right renal arteries found, the 5 cm tumour cut out cold with 5 mm of kidney, the pelvis and the bed sewn. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, mad, mul, norm, sub, dot, type V3 } from "../core/vec.ts";
import { noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { bagOut, closeUp, cutIn, dome, fan, laid, land, liver, nodeFat, patches, runOn, scope, slope, wave, type PortAt } from "../fields/lap.ts";
import { flank, froth, lay, mop, veil } from "../fields/lap2.ts";
import { colon, fatty } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [52, -2], mm: 12, name: ["camera", "观察孔"] },
  { at: [-34, -46], mm: 8, name: ["dorsal", "背侧操作孔"] },
  { at: [70, 28], mm: 12, name: ["assistant", "辅助孔"] },
  { at: [-34, 50], mm: 8, name: ["ventral", "腹侧操作孔"] },
];
/** The psoas with its long flat tendon and a little fat on it. */
const PSOAS: VolSpec["layers"] = [{ kind: "sheathing", in: (x, y, z) => Math.abs(z + 44 + 5 * noise3(x / 60, 1, 2)) - 4.5 - 2.5 * noise3(x / 8, y / 5, z / 2.5) }, { kind: "fatVeil", in: patches(15, 0.27, 6) }, { kind: "muscle" }];
const arm = (id: string, i: number, en: string, zh: string, dir: V3, up: V3, scopeArm = false): PropSpec => ({ id, name: n(en, zh), model: "robot-arm", at: [PORTS[i].at[0], PORTS[i].at[1], 26], dir, up, size: 46, args: { length: 150, scope: scopeArm } });
/* ---------------- the space behind the peritoneum: head to the left, front of the belly up ---------------- */
const EYE: V3 = [4, 12, 104], TO: V3 = [0, 2, -36];
function field(): FieldSpec {
  const wall = dome({ c: [0, 6, 8], r: [138, 90, 112], lo: [-130, -88, -108], hi: [130, 98, 68], h: 3.2, thick: 8, still: true });
  const psoas = rough(blend(10, capsule([-126, -58, -58], [126, -50, -52], 25), capsule([-126, -66, -20], [126, -62, -14], 22)), 1, 20, 3);
  const inner = rough(rough(blend(24, ellipsoid([-30, -8, -64], [74, 32, 34]), ellipsoid([26, -13, -66], [56, 27, 28]), capsule([-60, -10, -74], [-132, -6, -88], 24, 20), capsule([50, -18, -72], [132, -34, -84], 20, 15)), 4.2, 26, 5), 1.5, 9, 7), fat = fatty(inner, 1.6, 10, 4);
  const film: Sdf = rough((x, y, z) => Math.abs(inner(x, y, z) - 3.4) - 1.9, 0.5, 13, 2);
  const LIV = liver({ at: [-46, 74, -96], k: 0.9, big: 1.1 }), hep = both(LIV, (x, y, z) => 24 - y + 0.12 * z), col = colon([[-30, 46, -96], [0, 50, -90], [34, 48, -84], [70, 44, -76], [104, 38, -60], [130, 32, -40]], 15, 6), om = fatty(tube([[-50, 58, -80], [-6, 66, -72], [44, 64, -68], [96, 56, -50]], 9), 2, 8, 3);
  // the peritoneum runs from the front of the fat round the kidney out to the side wall
  const low = [-122, -80, -40, 0, 40, 80, 122].map((x): V3 => [x, 29 - 0.0007 * x * x + 2 * noise3(x / 30, 2, 1), -82 + 0.0008 * x * x]), high = [-122, -80, -40, 0, 40, 80, 122].map((x): V3 => [x, 72 - 0.0016 * x * x, -8 + 0.0006 * x * x]);
  const sheet = cut(fan(low, high, 2.9, 5, { lumps: 0.5, seed: 4, sag: [0, -5, 5] }), grow(wall.solid, -3));
  const FOLD: V3[] = [-34, -18, -2, 14, 30, 44].map((x): V3 => land(sheet, [x, 34, 40], [0, 0.12, -1]));
  const lumps = [[-66, 0, -26, 17], [-44, 10, -26, 15], [-26, 2, -20, 17], [-4, 10, -24, 15], [14, -4, -22, 17], [34, 6, -28, 15], [54, -8, -34, 16], [-50, -16, -26, 14], [-22, -20, -26, 14], [4, -22, -28, 14], [30, -22, -32, 14], [-84, -6, -34, 14], [72, 0, -44, 13]].map(([x, y, z, r], i) => ellipsoid([x, y, z], [r, r * (0.62 + 0.12 * noise3(i, 2, 1)), r * 0.42])), pad = cut(fatty(rough(blend(3.5, ...lumps), 1.8, 9, 3), 1.5, 6, 8), union(grow(inner, 6), union(grow(sheet, 1), grow(psoas, 0.5))));
  const between = cut(union(veil([[-78, 26, -60], [-40, 32, -56], [0, 33, -54], [40, 29, -58], [76, 20, -64]], [[-76, 12, -58], [-38, 20, -52], [0, 19, -50], [38, 11, -56], [72, 4, -66]], 1.5, 0.02, 4, [0, 0, 3]), froth(tube([[-70, 19, -66], [-34, 26, -62], [2, 26, -60], [40, 20, -66], [70, 12, -72]], 7), 0.04, [7, 3.4, 8], 6)), union(grow(inner, 6), grow(sheet, 0.6)));
  const DORSAL: V3[] = [-62, -40, -18, 4, 26, 48].map((x): V3 => land(film, [x, -20 - 0.0012 * x * x, 40], [0, 0, -1]));
  return {
    ...scope(EYE, TO, 124, [0, -0.96, 0.28]),
    volumes: [
      { ...wall.spec, name: n("the side wall and the back of the diaphragm", "侧腹壁与膈肌后部"), layers: [{ kind: "fatVeil", in: patches(20, 0.2, 3) }, { kind: "muscle" }] },
      { id: "psoas", name: n("the psoas", "腰大肌"), solid: psoas, lo: [-128, -88, -88], hi: [128, -26, 10], h: 2.8, still: true, critical: true, fibre: [1, 0.05, 0], layers: PSOAS },
      { id: "liver", name: n("the edge of the liver", "肝脏边缘"), solid: hep, lo: [-128, 22, -112], hi: [60, 92, -30], h: 2.8, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "colon", name: n("the hepatic flexure of the colon, with its fat", "结肠肝曲及脂肪"), solid: union(col.solid, om), lo: [-62, 14, -112], hi: [132, 78, -20], h: 2.6, critical: true, still: true, layers: [{ kind: "omentum", in: om }, { kind: "taenia", in: col.taenia }, { kind: "serosa" }] },
      { id: "fat", name: n("the fat round the kidney", "肾周脂肪"), solid: fat, lo: [-122, -48, -104], hi: [122, 34, -22], h: 2.3, moves: 0.6, layers: [{ kind: "perirenal" }] },
      { id: "gerota", name: n("the perirenal fascia", "肾周筋膜"), solid: film, lo: [-124, -54, -104], hi: [124, 38, -16], h: 1.95, layers: [{ kind: "gerota" }] },
      { id: "sheet", name: n("the lateral peritoneum", "侧腹膜"), solid: sheet, lo: [-126, 8, -92], hi: [126, 84, 10], h: 1.75, layers: [{ kind: "fatVeil", in: patches(18, 0.1, 3) }, { kind: "thinPeritoneum" }] },
      { id: "pad", name: n("the loose fat behind the peritoneum", "腹膜后脂肪"), solid: pad, lo: [-102, -36, -52], hi: [88, 26, -8], h: 1.7, loose: true, layers: [{ kind: "perirenal" }] },
      { id: "between", name: n("the loose tissue between peritoneum and perirenal fat", "腹膜与肾周脂肪间疏松组织"), solid: between, lo: [-84, -2, -80], hi: [82, 40, -40], h: 1.35, loose: true, layers: [{ kind: "cobweb" }] },
    ],
    slits: [
      { id: "fold", name: n("the lateral peritoneum", "侧腹膜"), path: FOLD, out: norm([0, -0.45, 1]), depth: 11, max: 30, in: ["sheet"], spring: 0.35 },
      { id: "dorsal", name: n("the back of the perirenal fascia, along the psoas", "背侧肾周筋膜（沿腰大肌）"), path: DORSAL, out: norm([0, -0.3, 1]), depth: 4.4, max: 15, in: ["gerota"], spring: 0.4 },
    ],
    regions: {
      pad: { in: "pad", region: () => -9, lo: [-102, -36, -52], hi: [88, 26, -8], name: n("the loose fat, from diaphragm to pelvis", "自膈穹隆至盆腔的腹膜后脂肪") },
      between: { in: "between", region: () => -9, lo: [-84, -2, -80], hi: [82, 40, -40], name: n("the bloodless plane in front of the kidney's fat", "肾周脂肪腹侧无血管间隙") },
    },
    props: [
      { id: "wrist1", name: n("the forceps on the other arm", "另一机械臂的抓钳"), model: "wrist", at: [-46, -4, -14], dir: norm([-0.35, -0.2, 1]), up: [0, 1, 0], size: 8, args: { way: [-0.55, -0.12, 0.85], jaws: "grasper", open: 0.22 } },
    ],
    spots: { liverAt: [-44, 44, -76], colonAt: [30, 40, -72], crest: FOLD[2], front: [4, 24, -58], psoasAt: [0, -36, -30], gerotaAt: [-10, 6, -30] },
    lo: [-122, -84, -104], hi: [122, 90, 50], breathes: [-1, 0.4, 0.3],
  };
}
/* ---------------- the back of the kidney, lifted off the psoas ---------------- */
const KEYE: V3 = [2, -14, 104], KTO: V3 = [0, -2, -40];
const HALF = rough(blend(16, ellipsoid([-24, 13, -56], [56, 28, 26]), capsule([14, 6, -58], [62, -2, -74], 20), capsule([62, -2, -74], [116, -12, -96], 16)), 1.7, 19, 4);
const SITE = land(HALF, KEYE, sub([-32, 6, -30], KEYE)), OUTN = slope(HALF, SITE, 8), TC = mad(SITE, OUTN, 4), LUMP = rough(blend(4, ellipsoid(TC, [24.5, 21.5, 21]), ellipsoid(add(TC, [10, 7, 6]), [12, 11, 11])), 0.8, 9, 6), TS = norm(sub(TC, KEYE));
/** 5 mm outside the tumour, and open towards the viewer. */
const RIM5: Sdf = (() => { const e = ellipsoid(TC, [29.5, 26.5, 26]); return (x, y, z) => { const q: V3 = [x - TC[0], y - TC[1], z - TC[2]], t = Math.min(0, dot(q, TS)); return e(x - TS[0] * t, y - TS[1] * t, z - TS[2] * t); }; })();
const MAINA: V3[] = wave([[-4, -52, -108], [0, -45, -94], [6, -36, -82], [8, -22, -72], [5, -8, -64]], 0.8, 3), LOWA: V3[] = wave([[30, -56, -110], [33, -46, -96], [38, -36, -85], [45, -24, -80], [50, -8, -78]], 0.8, 7);
const MAIN_AT = new Curve(MAINA, 8).at(0.62), LOW_AT = new Curve(LOWA, 8).at(0.62);
const around3 = (c: V3, r: number): { lo: V3; hi: V3 } => ({ lo: add(c, [-r, -r, -r]), hi: add(c, [r, r, r]) });
const wallK = (): ReturnType<typeof dome> => dome({ c: [0, 4, 8], r: [136, 88, 118], lo: [-128, -86, -114], hi: [128, 94, 66], h: 3.3, thick: 8, still: true });
const PSO = rough(blend(10, capsule([-126, -66, -74], [126, -60, -70], 25), capsule([-126, -74, -30], [126, -72, -26], 24)), 1, 20, 9), CAVA = rough(tube([[-126, -30, -104], [-60, -31, -101], [0, -30, -100], [60, -33, -102], [126, -40, -110]], 12.5), 0.5, 16, 3);
function kidney(): FieldSpec {
  const w = wallK(), arteries = union(tube(MAINA, 3.9), tube(LOWA, 3.3)), K = blend(3, HALF, LUMP), vessels = union(arteries, CAVA);
  const roll = cut(fatty(rough(blend(12, tube([[-104, 34, -62], [-60, 46, -52], [-10, 46, -50], [44, 34, -56], [104, 20, -72]], 15), ellipsoid([-86, 14, -66], [22, 24, 20])), 2, 16, 5), 2, 9, 3), grow(K, 0.6));
  const cap = cut(fatty(rough(blend(6, ...[[-34, 4, -4], [-52, 12, -11], [-18, 17, -9], [-42, -13, -10], [-16, -10, -13], [6, 10, -27], [25, 1, -35], [-58, -4, -20], [-34, 25, -14]].map(([x, y, z], i) => ellipsoid([x, y, z], [14 + (i % 3), 10, 7.5]))), 1.6, 8, 2), 1.6, 6, 4), grow(K, 0.4));
  const plane = cut(union(veil([[-66, -8, -42], [-34, -14, -38], [0, -14, -44], [34, -14, -50], [70, -20, -60]], [[-68, -42, -54], [-34, -44, -50], [0, -43, -50], [34, -43, -52], [70, -42, -58]], 1.5, 0.03, 5, [0, 0, 4]), froth(tube([[-60, -26, -58], [-20, -28, -58], [20, -28, -62], [58, -30, -70]], 9), 0.05, [8, 4, 7], 3)), union(union(grow(K, 0.4), grow(PSO, 0.4)), grow(vessels, 6)));
  const lymph = cut(cut(fatty(rough(blend(5, nodeFat([5, -34, -78], [17, 13, 10], 3), nodeFat([40, -34, -83], [15, 12, 10], 5), ellipsoid([22, -38, -86], [32, 9, 9])), 1, 7, 3), 1, 5, 6), grow(arteries, 0.5)), union(union(grow(K, 0.3), grow(PSO, 0.3)), grow(CAVA, 0.6)));
  // the same kidney with its bed sewn
  const SEAM = [-26, -17, -8, 0, 8, 17, 26].map((x): V3 => land(HALF, KEYE, sub(add(SITE, [x, 0.012 * x * x - 1, 0]), KEYE))), mended = cut(HALF, tube(SEAM, (u) => 0.8 + 3.4 * Math.sin(Math.PI * u) ** 0.6), 3), LAID = SEAM.map((q): V3 => land(mended, add(q, [0, 0, 30]), [0, 0, -1], 0.2));
  return {
    ...scope(KEYE, KTO, 118, [0, -0.97, 0.24]),
    volumes: [
      { ...w.spec, name: n("the side wall", "侧腹壁"), layers: [{ kind: "fatVeil", in: patches(20, 0.2, 3) }, { kind: "muscle" }] },
      { id: "psoas", name: n("the psoas", "腰大肌"), solid: PSO, lo: [-128, -88, -102], hi: [128, -34, 4], h: 2.8, still: true, critical: true, fibre: [1, 0.05, 0], layers: PSOAS },
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cut(CAVA, grow(PSO, 0.5)), lo: [-128, -56, -120], hi: [128, -14, -84], h: 2.1, still: true, critical: true, layers: [{ kind: "bigVein" }] },
      { id: "kidney", name: n("the right half of the horseshoe kidney", "马蹄肾右肾"), solid: K, lo: [-86, -28, -112], hi: [118, 46, 14], h: 1.65, moves: 0.4, critical: true, still: true, layers: [{ kind: "renalMass", in: LUMP }, { kind: "kidney", to: 1.5 }, { kind: "cortex", to: 9 }, { kind: "medulla", in: (x, y, z) => -HALF(x, y, z) < 17 ? 4 * noise3(x / 9, y / 9, z / 9) - 0.6 : 1 }, { kind: "urothelium", in: ellipsoid([-14, 2, -62], [22, 6, 7]) }, { kind: "cortex" }] },
      { id: "mended", name: n("the kidney, sewn", "缝合后的肾脏"), solid: mended, lo: [-86, -28, -112], hi: [118, 46, -18], h: 1.9, moves: 0.4, critical: true, still: true, hidden: true, layers: [{ kind: "kidney", in: (x, y, z) => -HALF(x, y, z) - 1.6 }, { kind: "cortex" }] },
      { id: "roll", name: n("the fat turned off the kidney", "翻开的肾周脂肪"), solid: roll, lo: [-120, -14, -90], hi: [120, 68, -24], h: 2.3, layers: [{ kind: "perirenal" }] },
      { id: "cap", name: n("the fat over the back of the kidney", "肾背侧脂肪"), solid: cap, lo: [-78, -30, -46], hi: [44, 40, 8], h: 1.6, loose: true, layers: [{ kind: "perirenal" }] },
      { id: "plane", name: n("the loose tissue between kidney and psoas", "肾与腰大肌间疏松组织"), solid: plane, lo: [-76, -48, -74], hi: [78, -4, -30], h: 1.35, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "lymph", name: n("the fat and lymph tissue round the arteries", "肾动脉周围脂肪淋巴组织"), solid: lymph, lo: [-18, -56, -100], hi: [62, -14, -60], h: 1.3, layers: [{ kind: "nodes" }] },
    ],
    tubes: [
      { id: "main", name: n("the main right renal artery", "右肾动脉主干"), kind: "bigArtery", pts: MAINA, r: 3.3, flow: "artery", critical: true },
      { id: "lower", name: n("the second right renal artery, to the lower part", "第二支右肾动脉（供应下部）"), kind: "bigArtery", pts: LOWA, r: 2.7, flow: "artery", critical: true },
    ],
    regions: {
      plane: { in: "plane", region: () => -9, lo: [-76, -48, -74], hi: [78, -4, -30], name: n("the bloodless plane between kidney and psoas", "肾背侧与腰大肌间无血管间隙") },
      lymph: { in: "lymph", region: () => -9, lo: [-18, -56, -100], hi: [62, -14, -60], name: n("the lymph tissue above, before and below the arteries", "动脉上下及前方淋巴组织") },
      cap: { in: "cap", region: () => -9, lo: [-78, -30, -46], hi: [44, 40, 8], name: n("the fat over the tumour", "瘤体表面脂肪") },
      moat: { in: "kidney", region: (x, y, z) => Math.max(Math.abs(RIM5(x, y, z)) - 3, dot(sub([x, y, z], TC), TS) - 10), ...around3(TC, 40), name: n("the kidney, 5 mm outside the tumour, all round", "瘤体外缘5 mm处肾实质（一周）") },
    },
    margins: [{ id: "mass", in: "kidney", region: RIM5, ...around3(TC, 38), width: 2.6, name: n("the tumour with 5 mm of kidney", "带5 mm正常肾组织的肿瘤") }],
    props: [
      { id: "wrist2", name: n("the forceps lifting the kidney", "抬起肾脏的抓钳"), model: "wrist", at: [-64, 30, -30], dir: norm([-0.4, 0.42, 1]), up: [0, 1, 0], size: 8, args: { way: [-0.4, 0.3, 0.9], jaws: "grasper", open: 0.24 } },
      laid("sewn", ["the barbed suture with its clips", "倒刺缝线及锁扣夹"], "running", 9, LAID, { out: mul(OUTN, 1), n: 9, gauge: 0.62 }), ...[0, 6].map((i): PropSpec => ({ id: `lk${i}`, name: n("a locking clip", "Hem-o-lok夹"), model: "lock-clip", at: LAID[i], dir: slope(HALF, LAID[i], 3), up: [0, 1, 0], size: 7 })),
      { id: "dog", name: n("the bulldog clamp", "哈巴狗钳"), model: "bulldog", at: mad(MAIN_AT, [0, 0, 1], 0.4), dir: [0.1, -0.25, 1], up: [0.25, 1, 0.2], size: 24 },
      { id: "dog2", name: n("the bulldog clamp on the second artery", "第二支动脉上的哈巴狗钳"), model: "bulldog", at: mad(LOW_AT, [0, 0, 1], 0.4), dir: [0.1, -0.25, 1], up: [0.25, 1, 0.2], size: 22 },
      { id: "bagIn", name: n("the retrieval bag", "标本袋"), model: "sack", at: add(TC, [6, 4, 40]), dir: [0.35, 0.3, 1], up: [0, 1, 0], size: 50 },
    ],
    spots: { artery: MAINA[4], artery2: LOWA[4], cavaAt: [22, -28, -88], tumour: mad(TC, TS, -21), fused: [84, -2, -72], base: mad(TC, TS, 22) },
    lo: [-122, -82, -108], hi: [122, 86, 46], breathes: [-0.6, 0.3, 0.2],
  };
}
/* ---------------- the bed the tumour came from, close to ---------------- */
function bed(): FieldSpec {
  const face: Sdf = (x, y, z) => z + 18 + 0.0052 * (y + 2) ** 2 + 0.0026 * (x - 6) ** 2 - 1.2 * noise3(x / 26, y / 26, 3), body: Sdf = (x, y, z) => Math.max(face(x, y, z) * 0.9, -z - 66);
  const hole = rough(ellipsoid([0, 2, -14], [31, 25, 21]), 1.6, 10, 5), PEL: V3[] = [-9, -4.5, 0, 4.5, 9].map((x): V3 => [x - 2, 1 + 0.03 * x * x, -35]), K = cut(body, hole, 1.6);
  const PATH = PEL.map((q): V3 => land(K, [q[0], q[1], 40], [0, 0, -1])), RUN = [-18, -11, -4, 4, 11, 18].map((x): V3 => land(K, [x, -10 + 0.012 * x * x, 40], [0, 0, -1]));
  // the same kidney once the thread is drawn tight: a narrow puckered groove
  const furrow = rough(tube([[-32, 3, -17], [-16, 4, -23], [0, 3, -25], [16, 4, -24], [32, 6, -18]], (u) => 2 + 5.4 * Math.sin(Math.PI * u) ** 0.6), 0.9, 6, 4), pucker: Sdf = (x, y, z) => { const r = Math.hypot(x / 40, (y - 3) / 24), k = Math.exp(-r * r * 1.7); return body(x, y, z + 3.4 * k) - 1.0 * k * Math.sin(x * 0.72) * Math.exp(-(((y - 3) / 11) ** 2)); };
  const K2 = blend(0.1, cut(pucker, furrow, 3)), seam = [-31, -22, -13, -4, 5, 14, 23, 31].map((x): V3 => land(K2, [x, 3.4 + 0.002 * x * x, 40], [0, 0, -1], 0.2)), side = (i: number, s: number): V3 => land(K2, add(seam[i], [0, s * 9.5, 40]), [0, 0, -1]);
  const clipAt = (id: string, q: V3, up: V3): PropSpec => ({ id, name: n("a locking clip", "Hem-o-lok夹"), model: "lock-clip", at: q, dir: slope(K2, q, 3), up, size: 7 });
  const fatRim = cut(fatty(rough(blend(9, tube([[-96, 44, -28], [-40, 50, -22], [20, 50, -24], [90, 40, -40]], 13), tube([[-96, 6, -40], [-90, -30, -46], [-60, -48, -46]], 12)), 2, 13, 4), 1.8, 8, 3), grow(body, -0.5));
  const vesselsAt: V3[][] = [[[-22, 12, -27], [-17, 9, -30.5]], [[17, -10, -29], [13, -7, -31.5]], [[20, 12, -27], [15, 10, -30.5]], [[-15, -13, -28], [-11, -9, -31.5]]];
  return {
    ...scope([2, -18, 66], [0, 1, -24], 82, [0, -0.97, 0.24]),
    volumes: [
      { id: "kidney", name: n("the bed in the kidney", "肾创面"), solid: K, lo: [-84, -58, -66], hi: [84, 58, -10], h: 1.4, moves: 0.7, critical: true, layers: [{ kind: "urothelium", in: tube(PATH.map((q) => add(q, [0, 0, -6])), 4.6) }, { kind: "kidney", in: (x, y, z) => -(body(x, y, z)) - 1.6 }, { kind: "medulla", in: (x, y, z) => { const a = Math.atan2(y - 2, x), r = Math.hypot(x / 1.2, y - 2); return Math.max(9.5 + 2 * noise3(x / 5, y / 5, 2) - r, r - 19 + 2 * noise3(x / 6, y / 6, 8), 3.2 * Math.sin(a * 5 + 0.6)); } }, { kind: "cortex" }] },
      { id: "drawn", name: n("the bed, drawn together", "收拢后的肾创面"), solid: K2, lo: [-84, -58, -66], hi: [84, 58, -8], h: 1.45, moves: 0.7, critical: true, hidden: true, layers: [{ kind: "kidney", in: (x, y, z) => -(pucker(x, y, z)) - 1.6 }, { kind: "cortex" }] },
      { id: "rim", name: n("the perirenal fat", "肾周脂肪"), solid: fatRim, lo: [-114, -66, -64], hi: [108, 70, -4], h: 2.2, layers: [{ kind: "perirenal" }] },
      { id: "psoas", name: n("the psoas", "腰大肌"), solid: rough(capsule([-110, -72, -70], [110, -68, -66], 24), 1, 18, 9), lo: [-112, -88, -96], hi: [112, -42, -40], h: 2.6, still: true, fibre: [1, 0.05, 0], layers: [{ kind: "muscle" }] },
      { id: "back", name: n("the fat beyond", "深部脂肪"), solid: (x, y, z) => z + 66 - 0.002 * (x * x + y * y) + 3 * noise3(x / 15, y / 15, 4), lo: [-112, -80, -84], hi: [112, 80, -34], h: 3, still: true, layers: [{ kind: "perirenal" }] },
    ],
    tubes: vesselsAt.map((pts, i) => ({ id: `stump${i}`, name: n("a small vessel in the bed", "创面小血管残端"), kind: i % 2 ? "bigVein" : "bigArtery", pts: [mad(pts[0], [0, 0, 1], 1.6), pts[0], pts[1], add(pts[1], [0, 0, -5])], r: 0.95, flow: (i % 2 ? "vein" : "artery") as "vein" | "artery" })),
    slits: [
      { id: "pelvis", name: n("the opening in the renal pelvis", "肾盂破口"), path: PATH, out: [0, 0, 1], depth: 6.5, max: 7.5, in: ["kidney"], open: true, thread: "vicryl" },
      { id: "floor", name: n("the bed, edge to edge", "肾创面两侧缘"), path: RUN, out: [0, 0, 1], depth: 3.5, max: 3, in: ["kidney"], open: true, thread: "vicryl" },
      { id: "groove", name: n("the last of the groove", "剩余创缘"), path: seam.slice(1, 7), out: [0, 0, 1], depth: 4, max: 4, in: ["drawn"], open: true, thread: "vicryl" },
    ],
    props: [
      laid("runner", ["the barbed suture, drawn tight", "收紧的倒刺缝线"], "running", 9, seam, { out: [0, 0, 1], n: 9, gauge: 0.62 }),
      clipAt("lock0", side(0, 0), [0, 1, 0]), clipAt("lock1", side(7, 0), [0.3, 1, 0]), clipAt("lock2", side(3, 1), [1, 0.2, 0]),
      laid("drain", ["the latex drain", "乳胶引流管"], "line", 4.2, [[78, -34, 24], [62, -44, -10], [30, -42, -24], [-14, -40, -28], [-52, -36, -32]], { mat: "rubber", holes: 6 }),
    ],
    spots: { floorAt: PATH[2], end0: seam[0], end1: seam[7], end2: side(3, 1), middle: seam[3], thread: add(seam[7], [6, 2, 6]) },
    lo: [-104, -76, -76], hi: [104, 68, 20], breathes: [-0.4, 0.3, 0.2],
  };
}
const skin = (): FieldSpec => flank({
  ports: PORTS, lens: [22], size: 226,
  props: [
    laid("crest", ["the crest of the hip bone, marked", "髂嵴标记线"], "line", 0.9, [[84, 62, 17.5], [80, 34, 19], [80, 8, 20], [84, -18, 19.5], [94, -46, 15]], { mat: "violet" }, true), laid("rib", ["the twelfth rib, marked", "第12肋标记线"], "line", 0.9, [[-112, -86, 6], [-92, -62, 10], [-70, -34, 13.5], [-60, -18, 15]], { mat: "violet" }, true),
    { id: "ball", name: n("the dilating balloon", "扩张球囊"), model: "dilator-ball", at: [PORTS[0].at[0], PORTS[0].at[1], 22], dir: [0, -0.2, 1], up: [0, 1, 0], size: 46 },
    arm("armC", 0, "the camera arm", "镜头臂", norm([0.62, -0.1, 0.78]), [0, 0, 1], true), arm("armD", 1, "arm 1, at the dorsal port", "1号臂（背侧孔）", norm([-0.35, -0.78, 0.62]), [0, 0, 1]), arm("armV", 3, "arm 2, at the ventral port", "2号臂（腹侧孔）", norm([-0.35, 0.8, 0.6]), [0, 0, 1]),
    { ...bagOut(PORTS[0].at, 50) }, laid("tail", ["the drain", "引流管"], "line", 4.4, [[70, 28, 8], [72, 31, 28], [82, 40, 38], [98, 56, 30], [112, 78, 16]], { mat: "rubber" }),
  ],
});
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); };
op({
  num: 70, field,
  also: { kidney, bed, skin },
  steps: {
    "retroperitoneal-access": [
      { do: "cut", in: "skin", slit: "port0", say: n("Cut the skin 2 cm above the right front hip spine", "于右侧髂前上棘上方2 cm切开皮肤") }, { do: "open", slit: "port0", say: n("Split the muscle and the lumbodorsal fascia apart, along the fibres", "沿肌纤维方向钝性撑开肌层及腰背筋膜") },
      { do: "hold", at: "fascia0", tool: "hand", s: 1.6, of: n("the space under the fascia: sweep the peritoneum forward with a finger", "筋膜深面间隙：手指将腹膜向腹侧推开") },
      { do: "place", prop: "ball", tool: "hand", tol: 5, say: n("Slide the balloon in and fill it to make the space", "置入扩张球囊并充气，建立腹膜后间隙"), then: (t) => t.field.show("ball", false) },
      ...cutIn(1), ...cutIn(2),
      { do: "place", prop: "trocar0", tool: "trocar", tol: 5, first: (t) => { t.field.slit("port0").want = 0.2; } }, { do: "stitch", slit: "port0", n: 2, say: n("Sew the cut snugly round the camera port, so that no gas leaks", "缝合切口两端，使观察孔套管周围不漏气") },
      { do: "dial", in: "main", label: n("gas pressure in the space", "腹膜后气压"), unit: "mmHg", min: 0, max: 24, step: 1, start: 4, ok: [12, 15], on: (t, v) => t.body.gas(v) },
    ],
    "combined-space": [
      { do: "cut", in: "main", slit: "fold", tool: "hook", say: n("Open the lateral peritoneum: liver and colon show behind it", "切开侧腹膜：其后可见肝脏与结肠") }, { do: "open", slit: "fold", tool: "soft-grasper" },
      { do: "look", spots: ["liverAt", "colonAt"], say: n("The two spaces are one. Liver and bowel lie clear of the wall", "两腔隙已贯通，肝脏与肠管远离腹壁") },
      { do: "cut", in: "skin", slit: "port3", say: n("Now the ventral port, in the anterior axillary line, level with the dorsal one", "于腋前线、与背侧孔同一水平切开腹侧操作孔") }, { do: "place", prop: "trocar3", tool: "trocar", tol: 5, say: n("Pass it in under vision, through the belly cavity into the space behind", "直视下经腹腔置入至腹膜后间隙") },
    ],
    docking: [
      { do: "dial", in: "skin", label: n("angle between the cart's line and the line from camera port to tumour", "机械臂车与“观察孔至肿瘤”连线的夹角"), unit: "°", min: 0, max: 60, step: 5, start: 40, ok: [0, 5] },
      { do: "place", prop: "armC", tool: "hand", tol: 6, say: n("Bring the camera arm to its port first and lock it", "先将镜头臂对接观察孔并锁定") }, { do: "place", prop: "armD", tool: "hand", tol: 6 }, { do: "place", prop: "armV", tool: "hand", tol: 6 },
      { do: "look", in: "main", first: (t) => { lay(t, "wrist1"); }, spots: ["gerotaAt", "psoasAt"], say: n("Bring scissors and forceps in under vision. Psoas below, the kidney's fat ahead", "直视下引入弯剪与抓钳：下方为腰大肌，前方为肾周脂肪") },
    ],
    "ventral-plane": [
      { do: "clear", region: "pad", tool: "robot-bipolar", share: 0.6 }, { do: "clear", region: "between", tool: "robot-bipolar", share: 0.5 },
      { do: "look", spots: ["front"], say: n("Follow the plane down to the front of the hilum: the front of the kidney is free", "沿间隙直达肾门腹侧，肾脏腹侧充分显露") },
    ],
    "dorsal-hilum": [
      { do: "cut", slit: "dorsal", tool: "robot-scissors", say: n("Open the back of the perirenal fascia, from diaphragm to pelvis", "自膈下至盆腔切开背侧肾周筋膜") }, { do: "open", slit: "dorsal", tool: "robot-spread" },
      { do: "clear", in: "kidney", region: "plane", tool: "robot-bipolar", share: 0.5, first: (t) => lay(t, "wrist2"), say: n("Lift the kidney and follow the psoas inwards until the vena cava shows", "抬起肾脏，沿腰大肌向内侧分离直至显露下腔静脉") },
      { do: "look", spots: ["cavaAt", "artery"], say: n("The vena cava. Where the pedicle crosses it, something beats", "下腔静脉；肾蒂跨越处可见动脉搏动") },
      { do: "eat", region: "lymph", tool: "harmonic", share: 0.6, then: (t) => { lost(20)(t); } },
    ],
    clamp: [
      { do: "clear", region: "cap", tool: "robot-bipolar", share: 0.62, say: n("Clear the fat off the upper back of the kidney until the whole tumour shows", "清除肾背侧上中部脂肪，完整显露肿瘤") },
      { do: "look", spots: ["tumour", "fused"], say: n("The tumour stands out, 5 × 5 cm. Below, the kidney runs across to join the other one", "肿瘤外生，约5.0×5.0 cm；肾下极向对侧延续融合") },
      { do: "hold", at: "artery2", tool: "robot-bipolar", s: 1.4, of: n("the second right renal artery: free it, so that both can be clamped", "第二支右肾动脉：游离，以便两支都能阻断") },
      { do: "clip", tube: "main", at: [0.62], kind: "clamp", tool: "vessel-clamp", then: (t) => lay(t, "dog"), say: n("Bulldog on the main artery. The clock starts", "哈巴狗钳夹闭右肾动脉主干，开始计算热缺血时间") },
      { do: "clip", tube: "lower", at: [0.62], kind: "clamp", tool: "vessel-clamp", then: (t) => lay(t, "dog2"), say: n("And one on the second artery. No artery to this half is left open before the kidney is cut", "再夹闭第二支动脉：切开肾实质前，供应右肾的动脉均已阻断") },
    ],
    excision: [
      { do: "eat", region: "moat", tool: "cold-scissors", share: 0.6, first: (t) => { const v = t.field.vols.get("kidney")!.spec; v.still = v.critical = false; }, then: lost(90), say: n("Cut the kidney with cold scissors, 5 mm outside the tumour, all the way round", "冷剪刀距瘤体5 mm环形剪开肾实质") },
      { do: "sep", margin: "mass", tool: "cold-scissors", share: 0.27, then: lost(80), say: n("Turn in under it, 5 mm below the base", "转向深面，于基底下方5 mm剪开") },
      { do: "take", margin: "mass", tool: "robot-grasper", then: (t) => { lost(30)(t); t.field.vols.get("kidney")!.spec.critical = true; } },
      { do: "place", prop: "bagIn", tool: "grasper", tol: 6, say: n("Straight into the bag, and park it in the belly cavity", "立即装入标本袋，暂置腹腔"), then: (t) => t.field.show("bagIn", false) },
      { do: "seal", in: "bed", tool: "robot-seal", first: (t) => { for (let i = 0; i < 4; i++) t.field.trim(`stump${i}`, 0.3, 1); }, share: 0.6, say: n("Touch the small bleeding vessels in the base", "点状凝闭基底散在小血管") },
    ],
    "pelvis-repair": [{ do: "stitch", in: "bed", slit: "pelvis", n: 4, tool: "robot-needle", say: n("The pelvis was opened under the base. Close it first, 4-0 absorbable", "基底离断时肾盂已开放：先以4-0可吸收线关闭") }],
    renorrhaphy: [
      { do: "stitch", slit: "floor", n: 6, tool: "robot-needle", say: n("Run 3-0 barbed suture along the base, over the bleeding points and the vessel stumps", "以3-0倒刺线连续缝合基底，关闭散在出血点及血管残端") },
      { do: "hold", at: "thread", tool: "robot-grasper", s: 1.5, of: n("the end of the barbed suture: draw it tight, and the edges come together", "倒刺线尾端：逐步收紧，使创缘靠拢"), then: (t) => { for (const id of ["kidney"]) t.field.show(id, false); for (let i = 0; i < 4; i++) t.field.show(`stump${i}`, false); for (const id of ["pelvis", "floor"]) { const q = t.field.slit(id); q.stitches.length = 0; q.sealed = true; } t.field.show("drawn"); mop(t); } },
      { do: "stitch", slit: "groove", n: 7, tool: "robot-needle", say: n("Go on from edge to edge, 5 mm from the cut and 5 mm between bites", "继续连续缝合创缘：边距约5 mm，针距约5 mm"), then: runOn("groove", "runner") },
      { do: "place", prop: "lock0", tool: "clip", tol: 4 }, { do: "place", prop: "lock1", tool: "clip", tol: 4 }, { do: "place", prop: "lock2", tool: "clip", tol: 4 },
      { do: "unclamp", in: "kidney", tube: "main", first: (t) => { t.field.show("kidney", false); t.field.show("mended"); lay(t, "sewn", "lk0", "lk6"); mop(t); }, then: (t) => { t.field.show("dog", false); }, say: n("Bulldog off the main artery first, at about 30 minutes", "约30分钟，先松开主干上的哈巴狗钳") },
      { do: "unclamp", tube: "lower", then: (t) => { t.field.show("dog2", false); lost(15)(t); }, say: n("Then the second one. Watch the bed: no fresh bleeding", "再松开第二支，观察创面无活动性出血") },
    ],
    "drain-retrieval": [{ do: "place", in: "bed", prop: "drain", tool: "grasper", tol: 5 },
      closeUp([], "bed")[0],
      { do: "hold", in: "skin", at: "fascia1", tool: "hand", s: 1.4, of: n("the arms: instruments out, unlock them, and roll the cart away", "机械臂：撤出器械、解除锁定并移开机械臂车"), then: (t) => { for (const id of ["armC", "armD", "armV"]) t.field.show(id, false); } },
      { do: "open", slit: "port0", first: (t) => { t.field.show("trocar0", false); const q = t.field.slit("port0"); q.stitches.length = 0; q.sealed = false; }, say: n("Take the camera port out and stretch its cut again", "拔除观察孔套管，重新撑开切口") },
      { do: "place", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the tumour out in its bag, for the pathologist", "经切口取出装有肿瘤的标本袋，送病理检查"), then: (t) => { t.field.show("sack", false); t.field.slit("port0").want = 0; lay(t, "tail"); } },
    ],
    closure: closeUp(PORTS, "bed").slice(1),
  },
  hazards: { "cut-before-control": { hurts: ["main", "lower", "cava"] }, "move-table-docked": { notes: ["setting"] } },
  synthetic: ["port sizes and where the three later ports lie on the skin", "balloon used to open the space, gas pressure 12 to 15 mmHg", "how the liver, colon, peritoneum and perirenal fat lie, and how much loose tissue is stroked away", "order in which the two working arms are docked", "where the two arteries cross the vena cava and where they enter the kidney", "a clamp on each of the two arteries, as the record's figure legend has it; the recorded text names the main one only", "gas let out before the camera port is taken out and its cut stretched", "tumour drawn half outside the kidney on the upper back of it", "how the 300 mL of blood loss is shared between the steps", "four stitches for the pelvis, six along the base, seven for the edges, three locking clips", "extraction through the widened camera port"],
});
