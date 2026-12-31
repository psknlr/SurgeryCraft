/** 007 · Left Bosworth fracture-dislocation: the upper fibula locked behind the tibia is drawn free, then fibula, back edge of the tibia, inner ankle and the joint between the two bones are fixed. */
import type { Goal } from "../core/goals.ts";
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, mad, mul, norm, type V3 } from "../core/vec.ts";
import { ankleFrame, apart, at, baked, bled, boneIn, boxed, calcaneus, camera, canalF, canalT, fibulaLow, footSkin, held, hole, lay, midfoot, parted, pin, screen, sewn, sheetAt, shut, sleeveAt, skinOf, strapped, talus, tibiaLow, track, vanish, way, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

const F: Frame = ankleFrame([40, 0, -43], 0.80, -1);
/** The long spiral of the fibula, low in front and high behind; the triangle off the back of the tibia; the tip of the inner ankle. */
const spiral: Sdf = (x, y, z) => 0.39 * (y - 21) + 0.92 * (z + 2.5) + 1.1 * Math.sin(x * 0.5 + y * 0.12) + 0.5 * Math.sin(y * 0.55);
const wedge: Sdf = (x, y, z) => 0.95 * (z + 8.5) + 0.306 * y + 0.7 * Math.sin(x * 0.45 + 1) + 0.4 * Math.sin(y * 0.6), inPM = both(wedge, (x) => -4.5 - x);
const tip: Sdf = (x, y, z) => Math.max(y + 1.5 + 0.35 * (x + 20) + 0.8 * Math.sin(z * 0.5), x + 13);
const fibUp = rough(both(fibulaLow, (x, y, z) => 0.3 - spiral(x, y, z)), 0.25, 2, 3), fibLow = rough(both(fibulaLow, (x, y, z) => spiral(x, y, z) + 0.3), 0.25, 2, 5);
const fibJoined = cut(fibulaLow, (x, y, z) => Math.abs(spiral(x, y, z)) - 0.42), tibiaRest = cut(tibiaLow, (x, y, z) => Math.min(wedge(x, y, z), 1e3) > 0.3 || x < -4.8 ? 9 : wedge(x, y, z) - 0.3);
const pm = rough(both(tibiaLow, (x, y, z) => Math.max(wedge(x, y, z) + 0.3, -4.2 - x)), 0.2, 2, 2), tibiaJoined = cut(tibiaLow, (x, y, z) => Math.max(Math.abs(wedge(x, y, z)) - 0.4, -4.5 - x));
void inPM;

const skin = footSkin(0), limb: Limb = {
  solid: lay(F, skin), lo: [-118, -92, -122], hi: [118, 66, 20], h: 1.85, fat: 4.5, deep: [{ kind: "limb-retinaculum", t: 0.8 }, { kind: "tendon", t: 3.4, near: 30 }], c: [-6, -5], long: 152, wide: 60, turn: 0.03, cutLong: 0.98, max: 24, depth: 9,
  floor: (x, y) => -35.5 + 1.2 * Math.sin(x * 0.07) - 0.10 * Math.max(0, -y - 14) + 0.05 * Math.max(0, x - 30), room: lay(F, blend(6, grow(fibulaLow, 2.4), grow(both(tibiaLow, (x) => -6 - x), 2))),
  name: ["the skin behind the outer ankle", "外踝后方皮肤与皮下组织"], slit: ["the posterolateral incision, 15 cm", "后外侧纵行切口（约15 cm）"],
};
const S = skinOf(limb), clip = { lo: [-108, -52, -80] as V3, hi: [92, 40, -6] as V3 };

/* the metal, given once in the ankle's own frame */
const metal = (f: Frame): Record<string, PropSpec> => {
  const plate = strapped(f, fibulaLow, { id: "plate", name: ["the anatomical locking plate", "外踝解剖锁定钢板"], line: [[21, 96, -6], [23, 60, -5.5], [25, 30, -4], [26, 6, -3.4], [25, -17, -3.6]], out: [[0.97, 0, -0.24], [0.97, 0, -0.22], [0.985, 0, -0.17], [0.99, -0.02, -0.1], [0.97, -0.24, 0]], size: 8.6, args: { flare: 1.5, holes: 8, t: 2.6 } });
  const back = strapped(f, tibiaLow, { id: "pm-plate", name: ["the plate on the posterior malleolus", "后踝钢板"], line: [[7, 40, -14], [8, 26, -15], [8.5, 12, -16], [8.5, 3, -16]], out: [[0.1, 0.05, -1], [0.1, 0.05, -1], [0.1, 0, -1], [0.1, -0.05, -1]], size: 8, args: { holes: 4, t: 2.2 } });
  const pins: PropSpec[] = [
    pin(f, { id: "k0", name: ["the 2.0 mm wire from fibula to tibia", "2.0 mm克氏针（腓骨至胫骨）"], model: "limb-kwire", size: 1, from: [26.5, 50, -6.5], to: [-10, 52, 5], args: { out: 26 } }),
    pin(f, { id: "k1", name: ["the first wire across the fracture", "第一枚横穿骨折线的克氏针"], model: "limb-kwire", size: 0.8, from: [30, 14, -11], to: [21, 26, 3], args: { out: 24 } }),
    pin(f, { id: "k2", name: ["the second wire across the fracture", "第二枚横穿骨折线的克氏针"], model: "limb-kwire", size: 0.8, from: [27.5, 34, -10], to: [20, 40, 1.5], args: { out: 24 } }),
    pin(f, { id: "lag1", name: ["the first lag screw, square to the fracture", "第一枚拉力螺钉（垂直骨折线）"], model: "limb-lag", size: 1.5, from: [23.6, 27.5, -9.6], to: [23, 34, 2.6] }),
    pin(f, { id: "lag2", name: ["the second lag screw", "第二枚拉力螺钉"], model: "limb-lag", size: 1.5, from: [24.6, 16.5, -11.4], to: [24, 23.5, 3.8] }),
    pin(f, { id: "syn", name: ["the syndesmotic screw", "下胫腓联合螺钉"], model: "screw", size: 1.75, from: [26.6, 30, -10.2], to: [-11, 30, 11.5], args: { mat: "steel" } }),
    pin(f, { id: "mm1", name: ["the first 1.5 mm wire in the medial malleolus", "内踝第一枚1.5 mm克氏针"], model: "limb-kwire", size: 0.75, from: [-23, -17, -2], to: [-7, 33, -4], args: { out: 9 } }),
    pin(f, { id: "mm2", name: ["the second wire", "内踝第二枚1.5 mm克氏针"], model: "limb-kwire", size: 0.75, from: [-23.5, -15, 6], to: [-11, 34, 4], args: { out: 9 } }),
  ];
  return Object.fromEntries([plate, back, ...pins].map((q) => [q.id, q]));
};
const M = metal(F), pmHoles = [0.125, 0.375, 0.625, 0.875].map((u) => hole(M["pm-plate"], u)), lockHoles = [0.0625, 0.1875, 0.3125, 0.4375, 0.5625, 0.6875, 0.8125].map((u) => hole(M.plate, u));

const bump = (y: number): number => Math.exp(-(((y - 26) / 46) ** 2));
/** The two peroneal tendons, held back behind the fibula or drawn forward over it. `q` gives how far out and how far back they lie. */
const tendons = (id: string, q: (y: number) => [number, number], hidden: boolean): NonNullable<FieldSpec["tubes"]> => [0, 1].map((k) => ({ id: `${id}${k}`, name: n("the peroneal tendons", "腓骨长、短肌腱"), kind: "tendon", hidden, critical: !k, moves: 0.3, r: (u: number) => (k ? 3.4 : 3.7) - 1.1 * Math.min(1, u * 2), pts: [130, 88, 54, 24, 0, -20].map((y): V3 => { const [l, b] = q(y); return at(F, [l - k * 3.6, y, -b - k * 2.6 + (y < -10 ? 6 : 0)]); }) }));
function field(): FieldSpec {
  const inn = (s: Sdf): Sdf => lay(F, s), B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(F, lo, hi, clip);
  const clotS = rough(blend(4, capsule([24, 34, -12], [27, 12, -9], 6), ellipsoid([17, 20, -14], [10, 16, 6]), capsule([30, 26, -2], [30, 4, 4], 4)), 1.6, 5, 4);
  const fhl = rough(blend(6, tube([[6, 110, -20], [5, 60, -20], [5, 28, -21.5], [3, 4, -23], [0, -12, -24]], (u) => 10.5 - 4 * u), ellipsoid([12, 30, -17.5], [8, 26, 5])), 0.8, 7, 3), clear = grow(union(fibulaLow, tibiaLow), 0.5);
  const film = both(rough(blend(5, tube([[26, 108, 2], [28, 60, 3], [31, 22, 5], [32, 0, 5]], 8.5), tube([[25, 100, -8], [29, 40, -8], [31, 2, -7]], 7)), 1.2, 6, 9), cut(grow(skin, -3.6), grow(fibulaLow, 0.5)));
  const pt = (q: V3): V3 => at(F, q);
  return {
    ...camera(168, { target: [-4, -3, -20], tilt: 0.14 }),
    volumes: [
      S.shut, S.held,
      { id: "tibia", name: n("the lower tibia", "胫骨远端"), solid: inn(tibiaRest), ...B([-32, -24, -24], [24, 150, 22]), h: 1.05, moves: 0, layers: boneIn(inn(tibiaLow), 1.8, { joint: inn(grow(both(tibiaLow, (_x, y) => y - 3), 0)), marrow: inn(canalT) }) },
      { id: "tibiaJ", name: n("the lower tibia, its back edge in place", "复位后的胫骨远端"), solid: inn(tibiaJoined), ...B([-32, -24, -24], [24, 150, 22]), h: 1.05, moves: 0, hidden: true, layers: boneIn(inn(tibiaLow), 1.8, { marrow: inn(canalT) }) },
      { id: "fibUp", name: n("the upper part of the fibula", "腓骨近端骨块"), solid: inn(fibUp), ...B([8, -4, -20], [34, 150, 12]), h: 0.85, moves: 0, layers: boneIn(inn(fibulaLow), 1.7, { marrow: inn(canalF) }) },
      { id: "fibLow", name: n("the outer ankle", "外踝骨块"), solid: inn(fibLow), ...B([14, -30, -16], [36, 52, 12]), h: 0.85, moves: 0, layers: boneIn(inn(fibulaLow), 1.7) },
      { id: "fibula", name: n("the fibula", "腓骨"), solid: inn(fibJoined), ...B([8, -30, -20], [36, 150, 12]), h: 0.85, moves: 0, hidden: true, layers: boneIn(inn(fibulaLow), 1.7, { marrow: inn(canalF) }) },
      { id: "pm", name: n("the back edge of the tibia", "后踝骨块"), solid: inn(pm), ...B([-7, -6, -26], [24, 32, -4]), h: 0.8, moves: 0, layers: boneIn(inn(tibiaLow), 1.6) },
      { id: "chips", name: n("the small loose pieces", "粉碎小骨片"), solid: inn(rough(union(ellipsoid([26, 9, 7.6], [2.6, 4.4, 1.7]), ellipsoid([24.4, 1, 8.4], [2.2, 3, 1.6]), ellipsoid([17.4, 1.5, -11.5], [2.5, 2.4, 2.2])), 0.5, 1.6, 3)), ...B([10, -8, -16], [32, 18, 13]), h: 0.55, moves: 0, still: true, hidden: true, layers: [{ kind: "cancellous" }] },
      { id: "talus", name: n("the talus", "距骨"), solid: inn(talus), ...B([-18, -44, -26], [18, 0, 30]), h: 1.1, moves: 0, still: true, layers: [{ kind: "cartilage" }] },
      { id: "clot", name: n("the clot over the break", "骨折血肿"), solid: inn(cut(clotS, union(grow(fibulaLow, -0.4), grow(tibiaLow, -0.3)))), ...B([4, -8, -26], [38, 56, 12]), h: 0.95, moves: 0.3, loose: true, hidden: true, layers: [{ kind: "clot" }] },
      { id: "fhl", name: n("the long flexor of the big toe", "踇长屈肌"), solid: inn(cut(cut(fhl, clear), grow(clotS, -1))), ...B([-10, -14, -36], [22, 130, -8]), h: 1.15, moves: 0.6, loose: true, fibre: [1, 0, 0], layers: [{ kind: "fat", in: inn(rough((x, y) => 9.5 - x + 0.03 * y, 2.5, 6, 4)) }, { kind: "muscle" }] },
      { id: "film", name: n("the loose tissue over the nerve", "腓浅神经表面疏松组织"), solid: inn(film), ...B([20, -12, -22], [42, 112, 14]), h: 0.95, moves: 0.6, loose: true, hidden: true, layers: [{ kind: "fat", in: rough(() => 0.1, 3, 7, 6) }, { kind: "limb-film" }] },
    ],
    tubes: [
      { id: "spn", name: n("the superficial peroneal nerve", "腓浅神经"), kind: "nerve", pts: [pt([21, 118, 5]), pt([24, 80, 5]), pt([27, 46, 6]), pt([27.5, 16, 9.5]), pt([22, -14, 18])], r: 1.45, critical: true, hidden: true, moves: 0.3 },
      ...tendons("back", (y) => [13 + 4 * bump(y), 25 + 2 * bump(y)], false), ...tendons("front", (y) => [14 + 15.5 * bump(y), 21 - 19 * bump(y)], true),
    ],
    slits: [S.slit],
    regions: {
      film: { in: "film", region: () => -1, ...B([20, -12, -22], [42, 112, 14]), name: n("the superficial peroneal nerve, in front of the fibula", "腓骨前方的腓浅神经") },
      clot: { in: "clot", region: () => -1, ...B([4, -8, -26], [38, 56, 12]), name: n("the broken fibula", "腓骨骨折端") },
      fhl: { in: "fhl", region: inn((x, y, z) => Math.max(3.5 - x, y - 44 + 3 * Math.sin(x * 0.7) + 2.5 * Math.sin(z * 0.6))), ...B([2, -14, -36], [22, 46, -8]), name: n("the back edge of the tibia, between the peroneal tendons and the long flexor of the big toe", "后踝（经腓骨长短肌与踇长屈肌间隙显露）") },
    },
    margins: [
      { id: "upper", in: "fibUp", region: () => -1, ...B([8, -4, -20], [34, 150, 12]), along: [pt([22, 46, -5]), pt([22.6, 38, -5])], name: n("the upper part of the fibula", "腓骨近端骨块") },
      { id: "lower", in: "fibLow", region: () => -1, ...B([14, -30, -16], [36, 52, 12]), along: [pt([25, 4, -4]), pt([25, -6, -4])], name: n("the outer ankle", "外踝骨块") },
      { id: "pmM", in: "pm", region: () => -1, ...B([-7, -6, -26], [24, 32, -4]), along: [pt([7, 10, -15])], name: n("the back edge of the tibia", "后踝骨块") },
    ],
    props: [
      sheetAt(-128, 168), sleeveAt("sleeve", [-90, 13, -33], [-1, 0, 0], 50, { length: 90, r1: 60 }), sleeveAt("sock", at(F, [1, -45, 52]), way(F, [0, -0.12, 1]), 38, { length: 90, r1: 36, sock: true }),
      ...Object.values(M).filter((q) => !q.id.startsWith("mm")),
      ...lockHoles.map((h, i): PropSpec => ({ id: `lock${i}`, model: "screw", at: mad(h.at, h.out, 0.3), dir: h.out, size: 1.15, args: { length: 15, mat: "gold" } })),
      ...pmHoles.map((h, i): PropSpec => ({ id: `ps${i}`, name: n(`screw ${i + 1} of the back plate`, `后踝钢板第${i + 1}枚螺钉`), model: "screw", at: mad(h.at, h.out, 0.2), dir: h.out, size: 1.2, args: { length: 24, mat: "gold" } })),
      { id: "gelpi", model: "limb-gelpi", at: [-46, -4, -2], dir: [0, 0, 1], up: [0, 1, 0], size: 13, args: { w: 47, deep: 14 } },
      { id: "lev", model: "lever", at: at(F, [4, 26, -24]), dir: norm([0, 0.42, 1]), up: norm([0.12, 1, 0]), size: 17, args: { rise: 34 } },
      { id: "drain", name: n("the suction drain", "负压引流管"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.9, args: { along: [[-104, 34, -8], [-84, 20, -17], [-58, 10, -27], [-20, 4, -31], [16, 1, -30]] as V3[], mat: "white" } },
    ],
    spots: { break: pt([28, 24, -8]), lock: pt([12, 46, -20]), tillaux: pt([17.4, 1.5, -11.5]), chip: pt([27, 8, 7]), nerve: pt([31.5, 52, 11.5]), joint: pt([20, 30, -6]), bleed: pt([24, 40, -12]), calf: [-70, 10, -4], foot: [70, 8, -20], ankle: pt([24, 0, -10]) },
    lo: [-118, -92, -122], hi: [118, 66, 22], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
/** The C-arm, from in front with the foot turned in a little: roof, talus and both ankles clear of each other. */
const X: Frame = { o: [0, 6, 0], e: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] }, MX = metal(X);
const bonesX = (o: { mm?: boolean } = {}): ReturnType<typeof screen>["volumes"] => { void o; return []; };
void bonesX;
function fluoro(): FieldSpec {
  const B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(X, lo, hi), tib = cut(tibiaJoined, (x, y, z) => Math.abs(tip(x, y, z)) - 0.5);
  return screen({
    size: 150, at: [2, 14, 0], flesh: lay(X, skin), box: { lo: [-62, -74, -70], hi: [62, 104, 80] },
    bones: [
      { id: "tib", name: ["the tibia", "胫骨"], solid: lay(X, tib), core: lay(X, blend(12, canalT, both(grow(tibiaLow, -1.7), (x, y) => y - 30 + 0.02 * (x + 3) ** 2))), ...B([-32, -24, -24], [24, 110, 22]), h: 0.95 },
      { id: "fib", name: ["the fibula", "腓骨"], solid: lay(X, fibJoined), core: lay(X, union(canalF, both(grow(fibulaLow, -1.6), (_x, y) => y - 24))), ...B([8, -30, -20], [36, 110, 12]), h: 0.95, mu: 0.075 },
      { id: "tal", solid: lay(X, talus), ...B([-18, -44, -26], [18, 0, 48]), h: 1.2 }, { id: "calc", solid: lay(X, calcaneus), ...B([-20, -72, -58], [20, -32, 36]), h: 1.5, mu: 0.03 },
      { id: "mid", solid: lay(X, midfoot), ...B([-30, -64, 40], [32, -18, 80]), h: 1.6, mu: 0.022 },
    ],
    props: [...Object.values(MX).map((q) => ({ ...q, shown: !["mm1", "mm2", "syn", "k0", "k1", "k2"].includes(q.id) })),
      ...[0.0625, 0.1875, 0.3125, 0.4375, 0.5625, 0.6875, 0.8125].map((u, i): PropSpec => { const h = hole(MX.plate, u); return { id: `lock${i}`, model: "screw", at: h.at, dir: h.out, size: 1.15, args: { length: 15 }, shown: true }; }),
      ...[0.125, 0.375, 0.625, 0.875].map((u, i): PropSpec => { const h = hole(MX["pm-plate"], u); return { id: `ps${i}`, model: "screw", at: h.at, dir: h.out, size: 1.2, args: { length: 24 }, shown: true }; })],
    spots: { lateral: at(X, [25, 6, 0]), posterior: at(X, [8, 16, -12]), medial: at(X, [-21, -4, 2]), space: at(X, [15, 14, 0]), clear: at(X, [-14.5, -12, 0]), roof: at(X, [0, 0, 0]) },
  });
}
/** The whole lower leg, for bandage and plaster. */
const C: Frame = ankleFrame([46, 0, -40], 0.35, -1);
function cast(): FieldSpec {
  const s = baked(lay(C, footSkin(0)), [-196, -186, -122], [128, 78, 44], 4), toes = (y: number): number => -150 - y, end = (x: number): number => -126 - x;
  const line = Array.from({ length: 9 }, (_, i): V3 => { const x = -66 + i * 15.5; return [x, 3, 0]; }).map(([x, y]): V3 => { let z = 40; while (s(x, y, z) > 0.4) z -= Math.max(0.2, s(x, y, z) * 0.8); return [x, y, z]; });
  const pad: Sdf = (x, y, z) => Math.max(s(x, y, z) - 5.5, end(x), toes(y)), hard: Sdf = (x, y, z) => Math.max(s(x, y, z) - 9.5 - 0.5 * Math.sin(x * 0.42 + 0.5 * y * 0.1), end(x) + 7, toes(y) + 6);
  return {
    ...camera(360, { target: [-14, -52, -34], tilt: 0.26 }),
    volumes: [
      { id: "leg", name: n("the leg", "小腿与足"), solid: rough(s, 0.3, 12, 3), lo: [-190, -178, -112], hi: [125, 72, 22], h: 3.4, moves: 0, still: true, layers: [{ kind: "skin" }] },
      { id: "cast", name: n("the plaster", "石膏"), solid: () => 6, lo: [-150, -184, -120], hi: [124, 76, 32], h: 3.4, moves: 0, layers: [{ kind: "limb-padding" }, { kind: "limb-plaster" }] },
    ],
    regions: { pad: { in: "cast", region: (x, y, z) => Math.max(pad(x, y, z), 0.5 - s(x, y, z)), lo: [-148, -182, -118], hi: [122, 74, 30], name: n("the padding", "石膏衬垫") }, hard: { in: "cast", region: (x, y, z) => Math.max(hard(x, y, z), 5 - s(x, y, z)), lo: [-148, -182, -118], hi: [122, 74, 30], name: n("the plaster, from the toes to below the knee", "石膏（自足趾至膝下）") } },
    props: [sheetAt(-104, 360, [0, -40]), sleeveAt("sleeve", [-132, 16, -34], [-1, 0, 0], 58, { length: 190, r1: 72 }), { id: "sewn", model: "limb-stitches", at: [0, 0, 0], size: 0.55, args: { along: line, count: 11, w: 9 }, shown: true }],
    spots: { sole: [70, -90, -10], heel: [70, 20, -30], wound: [0, 3, 2] }, lo: [-190, -184, -120], hi: [126, 80, 40], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const lock = (i: number): Goal => ({ do: "hold", at: `lock${i}`, tool: "driver", s: 0.8, cue: "ratchet", of: n(`locking screw ${i + 1} of 9`, `锁定螺钉（第${i + 1}枚，共9枚）`), then: (t) => { const q = t.field.props.get(`lock${i}`)!; q.shown = 1; q.phase = 0.4; q.goalPhase = 1; } });
const d = (l: number, u: number, a: number): V3 => way(F, [l, u, a]);

op({
  num: 7, field, also: { film: fluoro, cast },
  steps: {
    tourniquet: [
      { do: "hold", at: "calf", tool: "hand", s: 1.8, of: n("the raised leg, so that the blood drains out of it", "抬高的小腿，使静脉血回流"), say: n("Lift the leg and hold it up. No bandage is wrapped round it: he has a leg fracture and a clot risk", "抬高小腿并保持。下肢骨折、有血栓风险，不缠驱血带") },
      { do: "dial", label: n("thigh tourniquet pressure", "大腿止血带压力"), unit: "kPa", min: 0, max: 60, step: 2, start: 0, ok: [26, 34], on: (t, v) => void (t.body.tourniquet = v * 7.5), say: n("Set it from his systolic pressure: add 70 to 130 mmHg. For about 128 mmHg that is 26 to 34 kPa. The report used 50 kPa", "按收缩压设定：加70~130 mmHg。收缩压约128 mmHg时为26~34 kPa。原报告用50 kPa") },
      { do: "press", label: n("Say the time aloud: tourniquet up", "大声报时：止血带已充气"), cue: "click" },
    ],
    exposure: [
      { do: "cut", slit: "wound", to: 6, then: (t) => parted(t, "wound", 6), say: n("Cut skin and fat behind the outer ankle, 15 cm along the mark. A slow stroke cuts deeper", "沿标线在外踝后方作约15 cm纵行切口，切开皮肤与皮下。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "scissors", then: (t) => parted(t, "wound"), say: n("Open the deep fascia in the same line", "沿同一方向剪开深筋膜") },
      { do: "open", slit: "wound", then: (t) => { held(t, ["gelpi", "film", "clot", "chips", "spn"]); apart(t, "upper", d(-8, 5, -15), 0.02, d(0.2, 0, 1)); apart(t, "lower", d(4, -3, -6), 0.12, d(1, 0, 0)); apart(t, "pmM", d(0, 4.5, -3.5)); bled(t, 8, "bleed"); } },
      { do: "clear", region: "film", tool: "dissector", share: 0.62, say: n("Spread the loose tissue in front of the fibula with blunt strokes until the nerve shows", "钝性分开腓骨前方疏松组织，直到看清腓浅神经") },
      { do: "look", spots: ["nerve"], say: n("There it is: the superficial peroneal nerve. Keep it in front of every retractor", "已见腓浅神经，牵开时始终将其保护在前方") },
    ],
    explore: [
      { do: "clear", region: "clot", tool: "suction", share: 0.6, say: n("Suck the clot away from the break. Leave the small pieces on their soft tissue", "吸除骨折端血肿，粉碎小骨块勿剥离") },
      { do: "look", spots: ["break", "lock", "tillaux", "chip"], say: n("Look: the long spiral of the fibula, its upper part locked behind the tibia, the small free piece in the joint, the splinters in front", "查看：腓骨长螺旋形骨折、近端骨块锁于胫骨后外侧、关节内游离小骨块、前缘粉碎骨片") },
    ],
    unlock: [
      { do: "reduce", piece: "upper", tool: "clamp-forceps", say: n("Take hold of the upper part of the fibula and draw it out from behind the tibia, steadily", "夹住腓骨近端骨块，稳稳牵引，使其自胫骨后外侧解脱并复位") },
      { do: "drill", ...tr("k0"), r: 1, prop: "k0", tool: "limb-wire" },
    ],
    "fibula-plate": [
      { do: "reduce", piece: "lower", tool: "clamp-forceps", say: n("Pull the outer ankle down and forward until the spiral closes", "牵引并复位外踝骨块，使螺旋形骨折线对合"), then: (t) => { vanish(t, "upper"); vanish(t, "lower"); t.field.show("fibula"); } },
      ...["k1", "k2"].map((k): Goal => ({ do: "drill", ...tr(k), r: 0.8, vol: "fibula", prop: k, tool: "limb-wire" })),
      { do: "place", prop: "plate", tool: "holder", tol: 4, first: (t) => { t.field.show("k1", false); t.field.show("k2", false); }, say: n("Lay the plate along the outer side of the fibula, its broad end on the ankle", "将解剖锁定钢板贴合腓骨外侧，宽端位于外踝") },
      ...[0, 1, 2, 3, 4, 5, 6].map(lock),
      { do: "hold", at: at(F, [28, -9, -6]), tool: "driver", s: 0.8, cue: "ratchet", of: n("locking screw 8 of 9, in the broad end", "锁定螺钉（第8枚，共9枚，钢板远端）") },
      { do: "hold", at: at(F, [28, -9, 0]), tool: "driver", s: 0.8, cue: "ratchet", of: n("locking screw 9 of 9", "锁定螺钉（第9枚，共9枚）"), then: (t) => bled(t, 10, "bleed") },
      ...["lag1", "lag2"].map((k): Goal => ({ do: "drill", ...tr(k), r: 1.2, vol: "fibula", prop: k, tool: "driver" })),
    ],
    "posterior-malleolus": [
      { do: "clear", region: "fhl", tool: "elevator", share: 0.62, say: n("Go in between the peroneal tendons and the long flexor of the big toe, and sweep the muscle off the tibia", "经腓骨长短肌与踇长屈肌间隙进入，将肌肉自胫骨后面推开"), first: (t) => { for (const k of [0, 1]) { t.field.show(`back${k}`, false); t.field.show(`front${k}`); } }, then: (t) => t.field.show("lev") },
      { do: "reduce", piece: "pmM", tool: "clamp-forceps", say: n("Draw the piece down until its edge is level with the joint", "将后踝骨块向下牵拉复位，使关节面平整"), then: (t) => { vanish(t, "pmM"); t.field.show("tibia", false); t.field.show("tibiaJ"); } },
      { do: "place", prop: "pm-plate", tool: "holder", tol: 4 },
      ...[0, 1, 2, 3].map((i): Goal => ({ do: "drill", at: pmHoles[i].at, to: mad(pmHoles[i].at, pmHoles[i].out, -24), r: 1.1, vol: "tibiaJ", prop: `ps${i}`, tool: "driver" })),
    ],
    "medial-wires": [
      { do: "look", in: "film", spots: ["lateral", "posterior", "medial", "space"], s: 0.6, say: n("C-arm: check the outer, back and inner malleoli, and the space between tibia and fibula", "C臂透视：核对外踝、后踝、内踝及下胫腓间隙复位") },
      ...["mm1", "mm2"].map((k): Goal => ({ do: "drill", at: MX[k].at, to: mad(MX[k].at, MX[k].dir!, -(MX[k].args!.length as number)), r: 0.75, vol: "tib", prop: k, tool: "limb-wire", say: k === "mm1" ? n("Through the skin on the screen: drive a 1.5 mm wire from the tip of the inner ankle up across the break", "透视下经皮闭合穿针：1.5 mm克氏针自内踝尖向上穿过骨折线") : undefined })),
    ],
    "syndesmotic-screw": [
      { do: "dial", in: "main", label: n("angle of the drill, forwards from the outer side", "钻入方向（自后外向前内）"), unit: "°", min: 0, max: 60, step: 5, start: 0, ok: [30, 30] },
      { do: "drill", ...tr("syn"), r: 1.4, vol: "tibiaJ", prop: "syn", tool: "driver", say: n("3 cm above the joint, level with it: drive the screw from the back of the fibula to the front inner side of the tibia", "关节面上方3 cm，水平置入：自腓骨后外侧向胫骨前内侧拧入下胫腓螺钉"), then: (t) => t.field.show("k0", false) },
      { do: "look", in: "film", spots: ["roof", "clear", "space", "lateral"], s: 0.6, first: (t) => t.field.show("syn"), say: n("C-arm again: smooth roof, even clear space on the inner side, the two bones together", "再次透视：关节面平整，内侧间隙与下胫腓间隙恢复，内固定位置良好") },
    ],
    closure: [
      { do: "wash", in: "main", at: "break", ml: 1000, of: n("the wound and the joint", "切口及踝关节腔") }, { do: "seal", first: (t) => bled(t, 12, "bleed") },
      { do: "thread", prop: "drain", route: "drain", to: 1 },
      { do: "stitch", slit: "wound", n: 9, first: (t) => { shut(t, ["gelpi", "lev", "spn"]); }, then: sewn(limb) },
      { do: "pack", in: "cast", region: "pad", layer: 0, tool: "limb-roll", of: n("the compression dressing and padding", "加压敷料与石膏衬垫") },
      { do: "hold", at: "sole", tool: "hand", s: 1.6, of: n("the foot, at a right angle to the leg", "足部，使踝关节保持功能位"), reads: { label: n("Ankle", "踝关节角度"), from: 112, to: 90, unit: "°" } },
      { do: "pack", region: "hard", layer: 1, tool: "limb-roll", of: n("the below-knee plaster", "小腿石膏") },
      { do: "dial", label: n("tourniquet let down to", "止血带放气至"), unit: "kPa", min: 0, max: 60, step: 5, start: 30, ok: [0, 0], on: (t, v) => { t.body.tourniquet = v * 7.5; bled(t, 20); } },
    ],
  },
  hazards: { "forced-manipulation": { notes: ["forced"] }, "blind-anterior-dissection": { hurts: ["spn"], notes: ["over-retract", "stray"] } },
  synthetic: ["shape of the bones and of the three breaks, after the words of the report", "how nine screws are shared along the plate", "lengths of the screws and wires", "how far each piece is displaced", "the dropped wires and the first wire between the bones taken out once the screws are in", "drain path and wash volume", "how the small free piece in the joint was dealt with is not recorded: it is left as found", "the C-arm picture is drawn from the model", "the tourniquet pressure accepted, 26 to 34 kPa: systolic pressure plus 70 to 130 mmHg after BOAST 2021; the report used 50 kPa", "how far round and how high the plaster goes: the report says only a plaster in the functional position"],
});
function tr(id: string): { at: V3; to: V3 } { return track({ props: Object.values(M) } as FieldSpec, id); }
void add; void mul; void box; void tr;
