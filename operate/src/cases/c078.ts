/** 078 · Three tight places in one right arm: the ulnar nerve freed and moved in front of the elbow, the carpal tunnel opened, the thumb's tendon sheath cut back. */
import type { Goal } from "../core/goals.ts";
import type { FieldSpec, PropSpec, TubeSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, move, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { cross, dot, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { at, baked, bled, boneIn, boxed, camera, handSkin, held, lay, limbTube, metacarpals, nerveScope, oval, parted, phalanges, sewn, sheetAt, shut, skinOf, sleeveAt, vanish, wristFrame, way, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

/* ---------------- the elbow, its inner side up, the hand to the right ---------------- */

/** To the inner side, up the arm, forwards. */
const E: Frame = { o: [6, -2, -36], e: [[0, 0, 1], [-1, 0, 0], [0, -1, 0]] }, ei = (s: Sdf): Sdf => lay(E, s), ep = (q: V3): V3 => at(E, q);
const armSkin = blend(12, oval(limbTube([[0, 190, 2], [2, 90, 1], [3, 40, -1], [2, 6, -3]], (u) => 46 - 7 * smooth(0, 0.6, u) + 1.5 * smooth(0.7, 1, u)), 1.06), limbTube([[2, 8, -3], [2, -30, 1], [1, -90, 2], [0, -180, 1]], (u) => 41 - 2 * Math.sin(u * 3) - 10 * smooth(0.4, 1, u)), ellipsoid([27, 13, -4], [9, 12, 11]), ellipsoid([0, 10, -30], [13, 18, 10]));
const humerus = rough(blend(6, limbTube([[2, 160, 0], [2, 70, 0], [3, 32, -1]], (u) => 10.5 + 1.5 * u), box([2, 6, 1], [22, 9, 8], 6), ellipsoid([25.5, 12.5, -1.5], [7.4, 9.6, 6.6]), limbTube([[24, 16, -1], [15, 38, -1], [8, 60, 0]], (u) => 5.5 - 1.5 * u)), 0.3, 5, 3);
const ulna = rough(blend(5, ellipsoid([1, 11, -21], [9.5, 14, 9]), limbTube([[1, 2, -20], [4, -24, -15], [5, -60, -11], [4, -150, -8]], (u) => 9 - 3 * u)), 0.3, 5, 5);
const ROOF: V3[] = [[24.5, 70, -11], [27, 34, -13.5], [27.6, 14, -14.6], [25.6, 0, -13.4], [23, -20, -11], [20, -46, -9]];
const UPATH: V3[] = [[17, 118, -4], [22, 78, -8], [23.6, 40, -11], [24.2, 15, -13.6], [21.6, -8, -12.4], [17, -34, -10], [11, -74, -8]];
const UNEW: V3[] = [[17, 118, -4], [23, 78, -5], [30, 46, 1], [34, 18, 7.5], [37.4, -4, 9], [35.6, -24, 4], [25, -45, -5], [11, -74, -8]];
const nerveR = (u: number): number => 2.25 + 1.0 * Math.exp(-(((u - 0.54) / 0.055) ** 2)) - 0.35 * Math.exp(-(((u - 0.63) / 0.03) ** 2));
const elbow: Limb = {
  solid: ei(armSkin), lo: [-108, -52, -84], hi: [112, 46, 12], h: 1.7, fat: 5, c: [-2, 4], long: 116, wide: 52, turn: -0.06, cutLong: 0.96, max: 26, depth: 9, fibre: [1, -0.1, 0],
  floor: (x, y) => -19 - 0.012 * (y - 8) ** 2 + 0.8 * Math.sin(x * 0.12), room: ei(blend(3, tube(UPATH, 5.2), grow(ellipsoid([25.5, 12.5, -1.5], [7.4, 9.6, 6.6]), 1), ...[])),
  name: ["the skin over the inner side of the elbow", "肘内侧皮肤"], slit: ["the cut behind the inner knob of the elbow", "肘内侧（尺侧）切口"],
};
const ES = skinOf(elbow);
function arm(): FieldSpec {
  const b = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(E, lo, hi, { lo: [-78, -34, -66], hi: [78, 40, 9] });
  const tunnelIn = tube(UPATH, (u) => 3.5 + 0.9 * Math.exp(-(((u - 0.54) / 0.09) ** 2)));
  const roof = rough(both(blend(2, tube(ROOF, (u) => 5.4 + 1.6 * smooth(0.5, 0.9, u)), ellipsoid([25, 8, -20], [5, 14, 5])), (x, y, z) => Math.max(-tunnelIn(x, y, z), 21.5 - x - 0.02 * Math.abs(y), y - 60, -44 - y)), 0.35, 4, 2);
  const flexors = rough(blend(6, ...[0, 1, 2, 3].map((i): Sdf => limbTube([[27 - i, 10 - i * 3, 2 + i * 2], [24 - i * 2, -30, 6 + i * 6], [16 - i * 3, -100, 6 + i * 7]], (u) => 5 + 6 * Math.min(1, u * 2)))), 0.6, 6, 3), cubital = rough(blend(5, limbTube([[22, -8, -18], [19, -36, -17], [14, -100, -14]], (u) => 6 + 5 * u), limbTube([[23, -14, -6], [20, -36, -4], [15, -100, 0]], (u) => 3 + 6 * u)), 0.5, 6, 4);
  const triceps = rough(blend(6, limbTube([[2, 14, -26], [10, 50, -22], [14, 110, -20]], (u) => 7 + 7 * u), limbTube([[18, 40, -22], [22, 110, -18]], 7)), 0.5, 6, 7), brachialis = rough(limbTube([[18, 26, 12], [20, 60, 12], [16, 118, 12]], (u) => 8 + 4 * u), 0.5, 6, 6);
  const tunnel = grow(tube(UPATH, nerveR), 0.7), sheet0 = both(cut(grow(flexors, 1.5), grow(flexors, 0.1)), (x, y, z) => Math.max(12 - x, Math.abs(y + 22) - 26, z - 34));
  const FL: V3 = [27, -20, 12], strip: Sdf = (x, y, z) => Math.max(Math.abs(y + 20) - 10, Math.abs(z - 12) - 7, 16 - x);
  const cord = (id: string, pts: V3[], hidden: boolean): TubeSpec => ({ id, name: n("the ulnar nerve", "尺神经"), kind: "nerve", pts: pts.map(ep), r: nerveR, critical: true, moves: 0.3, hidden });
  void FL;
  return {
    ...camera(136, { target: [0, 2, -16], tilt: 0.12 }),
    volumes: [
      ES.shut, ES.held,
      { id: "humerus", name: n("the inner knob of the humerus", "肱骨内上髁"), solid: ei(humerus), ...b([-4, -6, -14], [36, 74, 12]), h: 0.95, moves: 0, still: true, layers: boneIn(ei(humerus), 2) },
      { id: "ulna", name: n("the olecranon", "尺骨鹰嘴"), solid: ei(ulna), ...b([-10, -76, -34], [16, 27, -4]), h: 1.2, moves: 0, still: true, layers: boneIn(ei(ulna), 2) },
      { id: "muscle", name: n("the muscles round the elbow", "肘部肌肉"), solid: ei(cut(cut(union(flexors, cubital, triceps, brachialis), tunnel), grow(union(humerus, ulna), 0.4))), ...b([-4, -78, -42], [40, 78, 38]), h: 1.1, moves: 0.4, fibre: [1, 0.05, 0], still: true, layers: [{ kind: "tendon", in: ei(rough((x, y, z) => Math.hypot(x - 26, y - 6, z - 2) - 15, 3, 5, 3)) }, { kind: "muscle" }] },
      { id: "roof", name: n("the roof of the cubital tunnel", "肘管顶（Osborne韧带与尺侧腕屈肌腱膜）"), solid: ei(cut(roof, grow(humerus, 0.2))), ...b([18, -46, -26], [37, 62, -4]), h: 0.72, moves: 0.3, fibre: [0.25, 1, 0], layers: [{ kind: "limb-film", in: ei(rough((_x, y) => 24 - y, 4, 6, 3)) }, { kind: "limb-ligament" }] },
      { id: "sling", name: n("the sling of fascia", "筋膜吊带"), solid: ei(rough(both(cut(tube(UNEW, 5), tube(UNEW, 3.7)), (x, y, z) => Math.max(Math.abs(y + 15) - 7, 31.5 - x - 0.5 * Math.max(0, z - 8))), 0.2, 3, 2)), ...b([28, -24, -3], [44, -6, 18]), h: 0.6, moves: 0.4, hidden: true, fibre: [0, 1, 0], layers: [{ kind: "fascia" }] },
      { id: "sheetF", name: n("the fascia of the forearm muscles", "前臂屈肌筋膜"), solid: ei(sheet0), ...b([12, -50, -8], [38, 6, 36]), h: 0.72, moves: 0.4, fibre: [1, 0, 0], layers: [{ kind: "fascia" }] },
    ],
    tubes: [cord("ulnar", UPATH, false), cord("ulnar2", UNEW, true),
      { id: "mabc", name: n("a branch of the skin nerve of the forearm", "前臂内侧皮神经分支"), kind: "nerve", pts: ([[34, 62, 4], [37, 24, 10], [36, -8, 6], [33, -40, 0]] as V3[]).map(ep), r: 0.9, critical: true, moves: 0.5, hidden: true },
      { id: "collateral", name: n("the vein beside the nerve", "尺侧上副静脉"), kind: "vein", pts: ([[17, 110, -12], [21, 60, -14.5], [22, 28, -18], [19, 4, -18]] as V3[]).map(ep), r: 1.1, flow: "vein", moves: 0.3 }],
    slits: [ES.slit, { id: "osborne", name: n("the roof of the tunnel, along the nerve", "肘管顶（沿神经走行）"), path: [50, 30, 14, 0, -18, -36].map((y): V3 => { const q = ROOF.reduce((a, c) => (Math.abs(c[1] - y) < Math.abs(a[1] - y) ? c : a)); return ep([q[0] + 6, y, q[2]]); }), out: [0, 0.12, 1], depth: 5.5, max: 13, in: ["roof"], spring: 0.25 }],
    margins: [{ id: "flap", in: "sheetF", region: ei(strip), ...b([15, -34, 2], [38, -7, 22]), width: 0.9, name: n("a flap of forearm fascia", "前臂筋膜瓣") }],
    props: [
      sheetAt(-90, 150), sleeveAt("sleeve", [-92, -4, -36], [-1, 0, 0], 47, { length: 70, r1: 54 }), sleeveAt("sock", [96, -6, -36], [1, 0, 0], 44, { length: 90, r1: 30 }),
      { id: "moving", name: n("the ulnar nerve", "尺神经"), model: "limb-moving", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.3, args: { along: UPATH.map(ep), to: UNEW.map(ep), lift: [0, 0, 10] as V3, thick: 1.4, at: 0.54 } },
      { id: "gelpi", model: "limb-gelpi", at: [-34, 4, -4], dir: [0, 0, 1], up: [0, 1, 0], size: 11, args: { w: 42, deep: 9 } }, { id: "gelpi2", model: "limb-gelpi", at: [44, 0, -6], dir: [0, 0, 1], up: [0, -1, 0], size: 11, args: { w: 34, deep: 9 } },
      { id: "strip", name: n("the drain strip", "引流条"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.8, args: { along: [[66, 34, 6], [58, 22, 3], [48, 12, -6], [30, 6, -12], [6, 4, -14]] as V3[], mat: "white" } },
    ],
    spots: { tight: ep([27, 14, -13.6]), knob: ep([32, 12.5, -1.5]), arcade: ep([24, 62, -9]), front: ep([31, 10, 14]), upper: [-60, -2, 2], bleed: ep([26, 30, -4]) },
    lo: [-108, -52, -90], hi: [112, 46, 14], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const elbowScope = (): FieldSpec => nerveScope({ r: (x) => 2.6 + 1.1 * Math.exp(-(((x + 1) / 6.5) ** 2)), name: ["the ulnar nerve", "尺神经"], long: 34, size: 27, k: 11 });
const wristScope = (): FieldSpec => nerveScope({ r: (x) => 2.9 - 0.75 * Math.exp(-((x / 5) ** 2)) + 0.5 * Math.exp(-(((x + 12) / 4) ** 2)), flat: 1.55, name: ["the median nerve", "正中神经"], long: 34, size: 27, k: 12 });

/* ---------------- the palm, thumb towards the bottom of the picture ---------------- */

const H = wristFrame([-8, 0, -21], Math.PI), hi = (s: Sdf): Sdf => lay(H, s), hp = (q: V3): V3 => at(H, q);
const palm: Limb = {
  solid: hi(handSkin), lo: [-62, -56, -44], hi: [92, 50, 12], h: 1.3, fat: 2.6, skin: 1.4, c: [4, 5], long: 62, wide: 27, turn: -0.06, cutLong: 0.95, max: 13, depth: 5.2, line: (x) => 4.5 + 3.2 * Math.sin((x - 4) * 0.075) , fibre: [1, 0, 0],
  floor: (_x, y) => -11.5 - 0.02 * (y - 4) ** 2,
  name: ["the skin of the palm and wrist", "手掌与腕部皮肤"], slit: ["the curved cut at the wrist", "腕掌侧弧形切口"],
};
const PS = skinOf(palm), MED: V3[] = [[1, 34, -9], [1.5, 12, -11.4], [2.4, -6, -11.6], [2.6, -22, -11.2], [2, -36, -11.4], [1, -52, -11.2]];
function hand(): FieldSpec {
  const b = (lo: V3, h2: V3): { lo: V3; hi: V3 } => boxed(H, lo, h2);
  const tcl = rough(both(box([1.5, -21, -14.6], [19, 14.5, 1.35], 0.9), (x, y) => Math.abs(x - 1.5) - 17 + 0.03 * (y + 21) ** 2 * 0.2), 0.25, 4, 3), fore = rough(both(box([0, 6, -14], [17, 13, 0.9], 0.6), (_x, y) => -7.5 - y), 0.2, 4, 5);
  const flex: TubeSpec[] = [[8.4, -9.4, 0], [-3.2, -10, 1], [-7, -9.4, 2], [-10.6, -8.2, 3], [6.4, -6.6, 4], [0, -6, 5], [-5, -6, 6], [-10.4, -5.4, 7], [11.4, -7.4, 8]].map(([x, z, i]): TubeSpec => ({ id: `t${i}`, name: n("a flexor tendon", "屈指肌腱"), kind: "tendon", pts: [hp([x * 0.9, 40, z + 1.6]), hp([x, 8, z]), hp([x, -22, z]), hp([x * 1.4 - 1, -50, z + 1.6]), hp([x * 1.8 - 1, -74, z + 3])], r: 1.9, moves: 0.2 }));
  const syn = rough(both(blend(3, box([-1, -8, -8.4], [13, 40, 3.0], 2), ellipsoid([6, -6, -10], [5, 16, 3])), (x, y, z) => -tube(MED, (u) => 3.6 + 0.3 * u)(x, y, z)), 0.9, 3, 6);
  return {
    ...camera(96, { target: [6, 2, -8], tilt: 0.12 }),
    volumes: [
      PS.shut, PS.held,
      { id: "tcl", name: n("the roof of the carpal tunnel", "腕横韧带"), solid: hi(tcl), ...b([-19, -37, -18], [22, -5, -11]), h: 0.55, moves: 0.1, fibre: [0, 1, 0], layers: [{ kind: "limb-ligament" }] },
      { id: "fore", name: n("the fascia of the forearm", "前臂筋膜"), solid: hi(fore), ...b([-18, -9, -17], [18, 20, -11]), h: 0.55, moves: 0.2, fibre: [0, 1, 0], layers: [{ kind: "limb-film" }] },
      { id: "syn", name: n("the lining round the tendons", "屈肌腱滑膜"), solid: hi(syn), ...b([-15, -49, -14], [13, 33, -4]), h: 0.8, moves: 0.3, still: true, layers: [{ kind: "limb-film" }] },
      { id: "median", name: n("the median nerve, pressed flat", "正中神经（受压变扁）"), solid: hi((x, y, z) => { const k = 1.6 - 0.5 * Math.min(1, Math.abs(y + 14) / 26), r = 2.6; const c = 2.2 + 0.4 * Math.sin(y * 0.08), d = -11.6; return (Math.hypot((x - c) / k, (z - d) * k) - r) / k; }), ...b([-4, -54, -15.6], [9, 36, -7.6]), h: 0.45, moves: 0.3, critical: true, fibre: [1, 0, 0], layers: [{ kind: "limb-scarred", in: hi(rough((_x, y) => Math.abs(y + 16) - 9, 2, 3, 2)) }, { kind: "limb-epineurium" }] },
    ],
    tubes: [...flex,
      { id: "motor", name: n("the motor branch to the thumb", "正中神经返支（大鱼际支）"), kind: "nerve", pts: ([[4.4, -33, -12], [8, -37, -13.4], [12, -34, -15], [16, -28, -17]] as V3[]).map(hp), r: 0.75, critical: true, moves: 0.3 },
      { id: "ulnarA", name: n("the ulnar artery", "尺动脉"), kind: "artery", pts: ([[-17, 36, -12], [-16, 2, -14.6], [-15, -24, -14.4], [-6, -46, -10.4], [6, -52, -10]] as V3[]).map(hp), r: 1.2, flow: "artery", critical: true, moves: 0.3 },
      { id: "pal", name: n("the palmar skin branch", "正中神经掌皮支"), kind: "nerve", pts: ([[7, 30, -12], [8.6, 4, -16.6], [9, -12, -17.4]] as V3[]).map(hp), r: 0.55, critical: true, moves: 0.4, hidden: true }],
    slits: [PS.slit, { id: "band", name: n("the roof of the carpal tunnel, on its little-finger side", "腕横韧带（尺侧缘）"), path: [16, 4, -8, -20, -30, -38].map((y) => hp([-4.6, y, -19])), out: [0, 0, 1], depth: 3.4, max: 11, in: ["tcl", "fore"], spring: 0.35 }],
    props: [sheetAt(-46, 120), sleeveAt("sleeve", [-46, 1, -21], [-1, 0, 0], 36, { length: 60, r1: 44 }), { id: "g1", model: "limb-gelpi", at: [-16, 5, -2], dir: [0, 0, 1], up: [0, 1, 0], size: 8, args: { w: 22, deep: 5 } }],
    spots: { flat: hp([2.2, -14, -14.4]), arm: [-36, 0, 0], recurrent: hp([10, -36, -14.6]), bleed: hp([6, 8, -14]) }, lo: [-62, -56, -50], hi: [92, 50, 14], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}

/* ---------------- the thumb, its pulp side up ---------------- */

const tAx = norm([9, -32, -5]), tV0: V3 = [-0.6, -0.1, -0.8], tV = norm(sub(tV0, mul(tAx, dot(tV0, tAx)))), tS = cross(tV, tAx);
const T0: Frame = { o: [0, 0, 0], e: [[tAx[0], tS[0], tV[0]], [tAx[1], tS[1], tV[1]], [tAx[2], tS[2], tV[2]]] }, mcp = at(T0, [40, -76, -18]);
const T: Frame = { ...T0, o: [-mcp[0], -mcp[1], -mcp[2] - 12] }, ti = (s: Sdf): Sdf => lay(T, s);
const thumb: Limb = {
  solid: baked(ti(handSkin), [-52, -46, -60], [66, 62, 12], 1.6), lo: [-50, -44, -44], hi: [64, 50, 8], h: 0.95, fat: 1.9, skin: 1.1, c: [0, 0.5], long: 17, wide: 15, turn: Math.PI / 2, cutLong: 0.98, max: 8.5, depth: 2.6, fibre: [1, 0, 0],
  floor: () => -6.2, name: ["the skin of the thumb", "拇指皮肤"], slit: ["the crosswise cut in the crease at the root of the thumb", "拇指掌指关节掌侧横纹切口"],
};
const TS = skinOf(thumb);
function thumbField(): FieldSpec {
  const sheath = rough(both(cut(oval(capsule([-14, 0, -6.4], [30, 0.4, -6.6], 3.9), 0.92), oval(capsule([-14, 0, -6.4], [30, 0.4, -6.6], 2.5), 0.96)), (x) => Math.max(-5.2 - x, x - 5.4)), 0.12, 1.6, 2), rest = both(cut(capsule([-20, 0, -6.4], [30, 0.4, -6.6], 3.2), capsule([-20, 0, -6.4], [30, 0.4, -6.6], 2.55)), (x) => Math.max(4.8 - x, x - 13));
  const cord = (id: string, name: [string, string], pts: V3[], r: number, kind: string, flow?: "artery"): TubeSpec => ({ id, name: n(...name), kind, pts, r, flow, critical: true, moves: 0.3, hidden: true });
  return {
    ...camera(52, { target: [3, 0.5, -4], tilt: 0.12 }),
    volumes: [
      TS.shut, TS.held,
      { id: "sheath", name: n("the thickened sheath", "增厚的屈肌腱鞘"), solid: sheath, lo: [-7, -5.6, -11.6], hi: [7, 5.6, -1.6], h: 0.27, moves: 0.1, fibre: [0, 1, 0], layers: [{ kind: "limb-scarred" }] },
      { id: "sheath2", solid: rest, lo: [4, -5, -11], hi: [14, 5, -2], h: 0.3, moves: 0.1, still: true, fibre: [0, 1, 0], layers: [{ kind: "limb-film" }] },
      { id: "fatty", name: n("the fat over the sheath", "腱鞘表面脂肪"), solid: rough(both(box([0, 0, -2.2], [9, 7.5, 1.5], 1), cut(() => -1, sheath)), 0.6, 2, 4), lo: [-9, -8, -4.6], hi: [9, 8, 0], h: 0.36, moves: 0.6, loose: true, hidden: true, layers: [{ kind: "fat" }] },
      { id: "bones", solid: ti(union(metacarpals, phalanges)), lo: [-24, -9, -22], hi: [34, 9, -8], h: 0.8, moves: 0, still: true, layers: [{ kind: "periosteum" }] },
    ],
    tubes: [
      { id: "fpl", name: n("the long flexor of the thumb", "拇长屈肌腱"), kind: "tendon", pts: [[-26, -1, -6.6], [-10, 0, -6.4], [0, 0.1, -6.3], [12, 0.3, -6.5], [32, 0.4, -7]], r: 2.3, moves: 0 },
      cord("radialN", ["the radial digital nerve of the thumb", "拇指桡侧指神经"], [[-13, 3.4, -3.4], [-6, -1.6, -2.4], [0, -4.4, -2.6], [8, -6, -3.6], [18, -6.4, -5]], 0.62, "nerve"), cord("ulnarN", ["the ulnar digital nerve of the thumb", "拇指尺侧指神经"], [[-13, 5.6, -5], [0, 5.6, -3.8], [12, 6, -5], [20, 6.2, -6]], 0.62, "nerve"),
      cord("digA", ["the digital artery", "指动脉"], [[-13, 6.8, -5.6], [0, 6.7, -4.6], [12, 7, -5.6]], 0.5, "artery", "artery"),
    ],
    slits: [TS.slit],
    regions: { fatty: { in: "fatty", region: () => -1, lo: [-9, -8, -4.6], hi: [9, 8, 0], name: n("both digital nerves and the sheath between them", "两侧指神经及其间腱鞘") } },
    margins: [{ id: "part", in: "sheath", region: (x, y, z) => Math.max(Math.abs(x) - 4.3, Math.abs(y - 0.2) - 1.9, -6.4 - z), lo: [-5, -2.6, -6.6], hi: [5, 3, -1.6], width: 0.34, name: n("the thick front of the sheath", "增厚腱鞘的掌侧部分") }],
    props: [sheetAt(-52, 76), { id: "l1", model: "lever", at: [-5.6, 0.5, -3.4], dir: norm([-0.2, 0, 1]), up: [-1, 0.1, 0], size: 6, args: { rise: 8 } }, { id: "l2", model: "lever", at: [6.6, 0.5, -3.4], dir: norm([0.2, 0, 1]), up: [1, 0.1, 0], size: 6, args: { rise: 8 } }],
    spots: { rad: [0, -4.4, -2.2], uln: [0, 5.6, -3.4], tip: [26, 0, 0], tendon: [0, 0, -4], bleed: [3, 3, -4], arm: [-30, 4, 2] }, lo: [-50, -44, -54], hi: [64, 50, 12], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
/** Hand and forearm, for the plaster. */
const C = wristFrame([-8, 2, -26], Math.PI);
function cast(): FieldSpec {
  const pit: V3 = [58, 4, -14], s = baked(lay(C, handSkin), [-180, -74, -70], [214, 70, 20], 3), back = (x: number): number => Math.max(-134 - x, x - 62);
  const seam = (pts: V3[], count: number, w: number, id: string): PropSpec => ({ id, model: "limb-stitches", at: [0, 0, 0], size: 0.4, args: { along: pts, count, w }, shown: true });
  const drop = (x: number, y: number): V3 => { let z = 14; while (s(x, y, z) > 0.3) z -= Math.max(0.2, s(x, y, z) * 0.8); return [x, y, z]; };
  return {
    ...camera(320, { target: [12, -8, -26], tilt: 0.2 }),
    volumes: [
      { id: "hand", name: n("the hand and forearm", "手与前臂"), solid: rough(s, 0.2, 9, 3), lo: [-150, -74, -66], hi: [214, 66, 14], h: 2.4, moves: 0, still: true, layers: [{ kind: "skin" }] },
      { id: "cast", name: n("the plaster", "石膏"), solid: () => 6, lo: [-140, -66, -70], hi: [70, 66, 14], h: 2.3, moves: 0, layers: [{ kind: "limb-padding" }, { kind: "limb-plaster" }] },
    ],
    regions: { pad: { in: "cast", region: (x, y, z) => Math.max(Math.min(s(x, y, z) - 4.4, Math.hypot((x - pit[0]) / 1.4, y - pit[1], z - pit[2]) - 17), 0.4 - s(x, y, z), back(x)), lo: [-138, -64, -68], hi: [68, 64, 12], name: n("the dressing and padding", "敷料与衬垫") }, slab: { in: "cast", region: (x, y, z) => Math.max(Math.min(s(x, y, z) - 8.2, Math.hypot((x - pit[0]) / 1.4, y - pit[1], z - pit[2]) - 20.5) - 0.4 * Math.sin(x * 0.5), 3.4 - s(x, y, z), back(x) + 6), lo: [-138, -64, -68], hi: [68, 64, 12], name: n("the forearm plaster", "前臂石膏") } },
    props: [sheetAt(-72, 330), sleeveAt("sleeve", [-138, 2, -26], [-1, 0, 0], 47, { length: 120, r1: 58 }), seam([-22, -10, 2, 14, 26].map((x) => drop(x, 7 + 3 * Math.sin((x - 4) * 0.075))), 6, 7, "sewn")],
    spots: { wrist: [0, 0, 0] }, lo: [-150, -74, -72], hi: [216, 70, 16], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const up = (inn: string, at0: string): Goal[] => [
  { do: "hold", in: inn, at: at0, tool: "swab", s: 1.2, of: n("the arm: drive the blood out again with the rubber bandage", "上肢：再次缠绕驱血") },
  { do: "dial", label: n("upper-arm tourniquet up to", "上臂止血带再次充气至"), unit: "mmHg", min: 0, max: 350, step: 10, start: 100, ok: [180, 230], on: (t, v) => void (t.body.tourniquet = v) },
];
const down = (ml: number): Goal => ({ do: "dial", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 260, step: 10, start: 210, ok: [0, 0], on: (t: Theatre, v: number) => { t.body.tourniquet = v; bled(t, ml, "bleed"); } });

op({
  num: 78, field: arm, also: { "scope-elbow": elbowScope, palm: hand, "scope-wrist": wristScope, thumb: thumbField, cast },
  steps: {
    tourniquet: [
      { do: "hold", at: "upper", tool: "swab", s: 1.6, of: n("the arm: wrap the rubber bandage from the hand up", "上肢：自手部向近端缠绕驱血带") },
      { do: "dial", label: n("upper-arm tourniquet pressure", "上臂止血带压力"), unit: "mmHg", min: 100, max: 350, step: 10, start: 150, ok: [180, 230], on: (t, v) => void (t.body.tourniquet = v), say: n("Set it from his systolic pressure: add 50 to 100 mmHg", "按收缩压设定：加50~100 mmHg") },
      { do: "press", label: n("Say the time aloud: tourniquet up", "大声报时：止血带已充气"), cue: "click" },
    ],
    "elbow-exposure": [
      { do: "cut", slit: "wound", then: (t) => parted(t, "wound"), say: n("Cut skin and fascia on the inner side of the elbow, along the mark", "沿标线在肘内侧切开皮肤与筋膜") },
      { do: "open", slit: "wound", then: (t) => held(t, ["gelpi", "gelpi2", "mabc"]) },
      { do: "cut", slit: "osborne", tool: "scissors", then: (t) => parted(t, "osborne"), say: n("Open the tunnel over the nerve, from above the knob down between the two heads of the wrist flexor", "沿神经表面剪开肘管顶，自内上髁上方至尺侧腕屈肌两头之间") },
      { do: "open", slit: "osborne" },
      { do: "look", spots: ["tight", "knob"], say: n("The nerve rides half over the knob. Here it is thick and hard", "尺神经半脱位，于内上髁处受压，局部增粗变硬") },
    ],
    "ulnar-neurolysis": [
      { do: "cut", in: "scope-elbow", slit: "epi", tool: "limb-microscissors", then: (t) => parted(t, "epi"), say: n("Under the microscope: slit the thick outer wrapping along the nerve. Nothing deeper", "显微镜下：沿神经纵轴切开增厚的神经外膜，勿伤及深面神经束") },
      { do: "open", slit: "epi", tool: "limb-microspread" },
      { do: "clear", region: "band", tool: "limb-snip", share: 0.6, say: n("Trim the scarred wrapping away until the bundles lie free", "剪除瘢痕化外膜，直至神经束松解") },
      { do: "hold", in: "main", at: "arcade", tool: "probe", s: 1.6, of: n("the arcade of Struthers, up the arm: does anything hold the nerve?", "上臂Struthers弓：探查有无卡压"), reads: { label: n("Room beside the nerve", "神经旁间隙"), from: 0, to: 4, unit: "mm" } },
    ],
    transposition: [
      { do: "sep", margin: "flap", tool: "scissors", share: 0.6, say: n("Cut a small flap in the fascia of the forearm muscles", "在前臂屈肌筋膜上切取小筋膜瓣") },
      { do: "thread", prop: "moving", route: "ulnar", to: 1, tool: "limb-loop", first: (t) => { t.field.show("ulnar", false); }, then: (t) => { t.field.show("moving", false); t.field.show("ulnar2"); }, say: n("Lift the nerve in a soft loop and carry it over the knob to the front. If it holds, stop and free it", "用橡皮条轻提神经，越过内上髁移至其前方。遇牵拉即停，先松解") },
      { do: "flap", margin: "flap", turn: 0.9, axis: [1, 0, 0], then: (t) => { vanish(t, "flap"); t.field.show("sling"); }, say: n("Turn the flap over as a loose sling. A finger must pass beneath it", "翻转筋膜瓣作为松弛吊带，瓣下应能通过指尖") },
      down(8), { do: "seal" }, { do: "wash", at: "front", ml: 300 },
      { do: "thread", prop: "strip", route: "strip", to: 1, say: n("Lay the drain strip", "放置引流条") },
      { do: "stitch", slit: "wound", n: 8, first: (t) => shut(t, ["gelpi", "gelpi2", "ulnar2", "mabc", "sling"]), then: sewn(elbow) },
    ],
    "carpal-tunnel": [
      ...up("palm", "arm"),
      { do: "cut", slit: "wound", then: (t) => parted(t, "wound"), say: n("Curved cut from the wrist crease into the palm, along the mark", "沿标线自腕横纹向手掌作弧形切口") },
      { do: "open", slit: "wound", then: (t) => held(t, ["g1", "pal"]) },
      { do: "cut", slit: "band", tool: "scissors", then: (t) => parted(t, "band"), say: n("Divide the ligament from end to end under your eyes, on its little-finger side, away from the branch to the thumb", "直视下靠尺侧全长切断腕横韧带，远离正中神经返支（大鱼际支）") },
      { do: "open", slit: "band" },
      { do: "look", spots: ["flat", "recurrent"], say: n("The median nerve: pressed flat, its wrapping drawn tight. The branch to the thumb is whole", "正中神经：受压变扁、外膜变窄；返支完好") },
    ],
    "median-neurolysis": [
      { do: "cut", in: "scope-wrist", slit: "epi", tool: "limb-microscissors", then: (t) => parted(t, "epi") }, { do: "open", slit: "epi", tool: "limb-microspread" },
      { do: "clear", region: "band", tool: "limb-snip", share: 0.6 },
      { ...down(5), in: "palm" } as Goal, { do: "seal" }, { do: "wash", at: "flat", ml: 200 },
      { do: "stitch", slit: "wound", n: 7, first: (t) => shut(t, ["g1", "pal"]), then: sewn(palm) },
    ],
    "thumb-sheath": [
      ...up("thumb", "arm"),
      { do: "cut", slit: "wound", then: (t) => parted(t, "wound"), say: n("Crosswise in the crease, skin only: the radial digital nerve crosses just beneath", "沿横纹仅切开皮肤，桡侧指神经即在皮下斜行越过") },
      { do: "open", slit: "wound", then: (t) => held(t, ["l1", "l2", "fatty", "radialN", "ulnarN", "digA"]) },
      { do: "clear", region: "fatty", tool: "limb-spread", share: 0.6, say: n("Spread bluntly until both digital nerves are seen, and keep them to the sides", "钝性分离，看清并保护两侧指神经") },
      { do: "look", spots: ["rad", "uln"], s: 0.5 },
      { do: "sep", margin: "part", tool: "limb-snip", share: 0.7, say: n("Slip one blade under the thick sheath and cut round the piece to come out, the tendon safe beneath", "将剪刀一叶探入增厚腱鞘下，沿标记剪开拟切除部分，保护深面肌腱") }, { do: "take", margin: "part", say: n("Lift out the thick piece of sheath", "切除并取出增厚的部分腱鞘") },
      { do: "hold", at: "tip", tool: "hand", s: 2, of: n("the end of the thumb: bend and straighten it", "拇指末节：被动屈伸"), reads: { label: n("Tendon glides", "肌腱滑动"), from: 0, to: 12, unit: "mm" } },
    ],
    closure: [
      down(3), { do: "hold", at: "bleed", tool: "swab", s: 1.6, of: n("the wound, until it no longer oozes", "创面，压迫至不再渗血") },
      { do: "stitch", slit: "wound", n: 3, first: (t) => shut(t, ["l1", "l2", "radialN", "ulnarN", "digA", "fpl"]), then: sewn(thumb) },
      { do: "pack", in: "cast", region: "pad", layer: 0, tool: "limb-roll", of: n("the sterile dressing, not tight, and the padding", "无菌敷料（勿过紧）与衬垫") },
      { do: "pack", region: "slab", layer: 1, tool: "limb-roll", of: n("the forearm plaster", "前臂石膏") },
    ],
  },
  hazards: { "blind-thumb-cut": { hurts: ["radialN", "ulnarN"], notes: ["too-deep", "stray"] }, "radial-side-release": { hurts: ["motor", "median"], notes: ["stray", "outside"] } },
  synthetic: ["tourniquet pressures (180 to 230 mmHg accepted: systolic pressure, about 128 mmHg, plus 50 to 100 after BOAST 2021)", "length and exact line of the three cuts", "size and place of the fascial flap", "how much of the outer wrapping is trimmed", "course of the small nerves and vessels beside each cut", "size of the piece of thumb sheath removed", "wash volumes and blood loss (about 16 mL)", "the plaster runs from the palm to below the elbow", "where the drain strip lies at the elbow"],
});
void grow; void move; void rind; void way;
