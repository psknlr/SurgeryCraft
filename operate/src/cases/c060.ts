/** 060 · A 9-year-old's left sole, bare over the joint of the great toe, covered with a skin flap from above the right inner ankle: raised on one vessel, the legs crossed and fixed, its nerve sewn on. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { tube, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { clamp, Curve, norm, smooth, type V3 } from "../core/vec.ts";
import { hinge } from "../fields/skull.ts";
import { above, calf, closedLine, cloth, cutOn, gauze, ground, hide, inked, micro, on, openLine, outline, plate2, raisedFlap, shank, show, sole, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

/** A child's leg: three quarters of a grown one. x 0 is the tip of the inner ankle; the front of the leg is up. */
const K = 0.74, FAT = 5, FLOOR = 2.1 + FAT + 1.2, D = ground(shank(K), [-76, -92], [232, 160], 1.1);
const DROP = 4, C: P2 = [100, -DROP], OVAL: P2[] = ([[110, -24], [122, -17], [129.5, -4], [128, 10], [118, 21], [102, 25.5], [85, 22], [73, 12], [70.5, -3], [77, -16], [90, -24]] as P2[]).map(([x, y]) => [x, y - DROP]), oval = outline(OVAL), EDGE = closedLine(OVAL, 74);
const tibia: Flat = (x, y) => -3 + 0.03 * (x - 100) + 1.4 * noise3(x / 14, 3, 1) - y;
const deepLayers = (cut: number): VolSpec["layers"] => [
  { kind: "soft-periosteum", in: (x, y, z) => Math.max(tibia(x, y), cut - D.d(x, y, z), D.d(x, y, z) - cut - 1.6) }, { kind: "bone", in: (x, y, z) => Math.max(tibia(x, y), cut + 1.6 - D.d(x, y, z)) },
  { kind: "soft-epimysium", in: (x, y, z) => Math.max(D.d(x, y, z) - cut - 1.1, cut - D.d(x, y, z), 1.6 * (fbm3(x / 11, y / 8, 3, 3) + 0.02)) },
];
const leg = (bare: boolean) => (): FieldSpec => ({
  ...above(222, [66, 6, 8], 12), lo: [-74, -84, -46], hi: [200, 100, 62], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.06],
  volumes: [
    hide({ D, lo: [-70, -78, -46], hi: [204, 102, 44], h: 1.42, fat: FAT, fascia: 1.2, deep: 44, more: deepLayers(FLOOR - 0.5), gone: bare ? (x, y, z) => Math.max(oval(x, y), D.d(x, y, z) - FLOOR + 0.3) : undefined, o: { name: n("the inner side of the right leg", "右小腿内侧"), fibre: [1, 0.12, 0] } }),
    cloth(-48, 240, [66, 0]),
  ],
  slits: bare ? [] : ([["edge", [[113, -23], [124, -14.5], [129.5, -2], [127, 11], [116, 22], [101.5, 25.5]], ["the upper and the outer edge of the flap", "皮瓣上缘与外侧缘"]], ["edge2", [[100.5, 25.5], [85, 22], [73.5, 12], [70.5, -2], [76, -14.5], [87, -23]], ["the lower edge", "皮瓣下缘"]]] as [string, P2[], [string, string]][]).map(([id, p, name]) => cutOn(id, D, p.map(([x, y]): P2 => [x, y - DROP]), name, { depth: FLOOR, max: 7, spring: 0.3 })),
  margins: bare ? [] : [{ id: "flap", in: "skin", region: (x, y, z) => Math.max(oval(x, y), D.d(x, y, z) - FLOOR), along: [D.at(100, 4, 5)], lo: [66, -30, 0], hi: [134, 30, 44], name: n("the flap, 5 × 6 cm", "5×6 cm皮瓣") }],
  props: bare ? [gauze("cover", D, [102, -1.5], 70, 60, ["paraffin gauze on the bare place", "供区油纱覆盖"], 2.8)] : [inked("plan", D, EDGE, 0.55, ["an oval of 5 × 6 cm, a little larger than the wound", "5×6 cm椭圆形皮瓣，略大于创面"]), inked("mark", D, [[97, -15], [103, -9], [100, -12], [97, -9], [103, -15]], 0.5, ["the vessel, 10 cm above the ankle", "内踝上10 cm穿支标记"], { shown: true })],
  spots: { perf: D.at(100, -12), mid: D.at(...C), ankle: D.at(4, 4), shin: D.at(100, 8, FLOOR) },
});

/* ---------------- the flap folded back: the back of the leg is now at the top ---------------- */
const deep = (): FieldSpec => {
  const bed: Flat = (x, y) => -0.004 * x * x - 0.0035 * y * y + 0.6 * noise3(x / 15, y / 11, 1) - 1.8 * Math.exp(-(((y - 1.5 - 0.05 * x) / 2.6) ** 2)) + 0.8 * smooth(-7, -12, y), B = ground(bed, [-70, -60], [70, 60], 0.9), split: Flat = (x, y) => y - 1.5 - 0.05 * x;
  const line: Sdf = (x, y, z) => { const v = split(x, y); return Math.max(Math.abs(v) - 2.6 - 1.2 * fbm3(x / 6, y / 6, z / 6, 2) - 0.2 * z, bed(x, y) - 6 - z, z - bed(x, y) - 1.4 - 0.9 * noise3(x / 6, y / 5, 3), Math.abs(x) - 33 + 3 * noise3(y / 4, z / 4, 1)) * 0.8; };
  const f = raisedFlap({
    size: 92, hinge: 13, fat: 6.5, reach: 25, half: 36, near: 23, seed: 6, r: 0.95, bed, bedName: ["the deep muscles of the calf", "小腿深层肌肉"], fibre: [1, 0.08, 0], name: ["the perforator from the posterior tibial artery", "胫后动脉穿支"],
    way: [[-20, -1.2, -9], [-13, -0.4, -6.8], [-6, 0.8, -3.2], [-1, 3.6, 0.6], [2, 9, 5.5], [5, 19, 10]], twigs: [{ u: 0.3, to: [-6, -9, 2.4] }], web: { r: 3.6, from: 0.34 }, part: null,
    bedLayers: [{ kind: "soft-periosteum", in: (x, y, z) => Math.max(y + 9 + 1.3 * noise3(x / 9, 2, 1), B.d(x, y, z) - 1.3) }, { kind: "bone", in: (x, y) => y + 9 }, { kind: "soft-film", in: (x, y, z) => Math.max(Math.abs(split(x, y)) - 2.4, B.d(x, y, z) - 1.2) }, { kind: "soft-epimysium", in: (x, y, z) => Math.max(B.d(x, y, z) - 0.9, 1.5 * (fbm3(x / 10, y / 7, 3, 4) + (split(x, y) > 0 ? 0.08 : -0.06))) }, { kind: "soft-muscle" }],
  });
  const bedV = f.volumes[0], old = bedV.solid; bedV.solid = (x, y, z) => Math.max(old(x, y, z), -Math.max(Math.abs(split(x, y)) - 2.2 - 0.25 * (z + 8), -9.4 - z, Math.abs(x) - 34));
  f.volumes.push({ id: "plane", name: n("the layer between soleus and flexor digitorum longus", "比目鱼肌与趾长屈肌间隙"), solid: (x, y, z) => line(x, y, z), lo: [-38, -8, -11], hi: [38, 13, 6], h: 0.55, moves: 0.35, loose: true, layers: [{ kind: "soft-web" }] });
  f.regions = { ...f.regions, plane: { in: "plane", region: (x, y, z) => line(x, y, z) - 0.6, lo: [-34, -6, -10], hi: [34, 11, 5], name: n("the plane between soleus and flexor digitorum longus", "比目鱼肌与趾长屈肌间隙") } };
  f.tubes!.push({ id: "pta", name: n("the posterior tibial artery", "胫后动脉"), kind: "soft-artery", flow: "artery", critical: true, moves: 0.3, r: 1.5, pts: [[-44, -2.6, -9.2], [-20, -1.4, -9.4], [0, 0, -9.6], [22, 1.2, -9.4], [44, 2.2, -9.2]] });
  return f;
};

/* ---------------- the skin edge at the upper and at the lower end: vein and nerve side by side ---------------- */
const VEIN: V3[] = [[-34, 1.6, -4.4], [-20, 2.4, -4.6], [-6, 1.4, -4.8], [8, 2.6, -4.8], [22, 1.8, -4.6], [34, 2.4, -4.4]], NERVE: V3[] = [[-34, -3.6, -4.8], [-20, -2.8, -5.2], [-6, -3.8, -5.2], [8, -2.8, -5.2], [22, -3.6, -5], [34, -3, -4.8]];
const ends = (upper: boolean) => (): FieldSpec => {
  const G = ground((x, y) => -0.008 * y * y - 0.0012 * x * x + 0.3 * noise3(x / 10, y / 9, 2), [-50, -40], [50, 40], 0.7), hole = outline([[-27, 0], [-23, 7], [-8, 9.6], [9, 9], [23, 7.4], [27, 0], [22, -8], [6, -10.4], [-10, -10], [-23, -7.4]]);
  const v = tube(VEIN, 1.7), w = tube(NERVE, 1.05), web: Sdf = (x, y, z) => Math.max(Math.min(v(x, y, z), w(x, y, z)) - 1.5 - 1.5 * fbm3(x / 4, y / 4, z / 4, 3), Math.abs(x) - 22.5 + 5 * noise3(y / 3, z / 3, 2), hole(x, y) + 0.6) * 0.8;
  return {
    ...above(66, [0, 0, -2], 20), lo: [-46, -34, -14], hi: [46, 34, 12], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [
      hide({ D: G, lo: [-46, -34, -13], hi: [46, 34, 2], h: 0.62, fat: 5, fascia: 1, deep: 12, gone: (x, y, z) => Math.max(hole(x, y) + 0.3 * (z + 3), G.d(x, y, z) - 6.6 - 0.5 * noise3(x / 4, y / 4, 1)), more: [{ kind: "soft-film", in: (x, y, z) => Math.max(6 - G.d(x, y, z), G.d(x, y, z) - 7.4, 1.4 * fbm3(x / 6, y / 5, 2, 3)) }], o: { name: n(upper ? "the upper edge of the flap" : "the lower edge of the flap", upper ? "皮瓣近端切缘" : "皮瓣远端切缘") } }),
      { id: "web", name: n("the fat round them", "周围脂肪组织"), solid: web, lo: [-26, -9, -8], hi: [26, 9, 2], h: 0.42, moves: 0.35, loose: true, layers: [{ kind: "soft-web" }] },
    ],
    tubes: [{ id: "gsv", name: n("the great saphenous vein", "大隐静脉"), kind: "soft-vein", flow: "vein", moves: 0.35, r: 1.7, pts: VEIN }, ...(upper ? [{ id: "nerve", name: n("the saphenous nerve", "隐神经"), kind: "soft-nerve" as const, critical: true, moves: 0.35, r: 1.05, pts: NERVE }] : [])],
    regions: { web: { in: "web", region: (x, y, z) => web(x, y, z) - 0.5, lo: [-24, -8, -7], hi: [24, 8, 1], name: n("the vein and the nerve beside it", "大隐静脉与伴行隐神经") } },
    spots: { nerve: [2, -3.2, -4.2], vein: [2, 2, -3] },
  };
};

/* ---------------- the legs crossed: the right leg below seen from behind, the left sole above it ---------------- */
const LX = -100, LY = -35, FX = 113, FY = 44, TOP = -LY - 35 - 4, calfZ = calf(K), soleZ = sole(K), DEF: P2 = [0, 26];
const legTop = (x: number, y: number): number => calfZ(x - LX, y - LY), footTop = (x: number, y: number): number => soleZ(FX - x, FY - y) + 3;
/** Nothing of it lies in the cleft of the toe. */
const slim = (p: P2[]): P2[] => p.map(([x, y]) => [y > -1 ? x * 0.87 + 2.2 : x, y]);
const wound = outline(slim([[-20, 26], [-18.5, 40], [-8, 46], [7, 46], [19, 40], [22, 27], [18, 12], [6, 6], [-8, 6], [-18, 13]])), bridge = outline(slim([[-9, -11], [-10, -2], [-19, 7], [-25, 24], [-22, 42], [-9, 50], [8, 50.5], [23, 43], [27, 26], [20, 8], [11, -2], [10, -11]]));
const FT = ground(footTop, [-70, 0], [172, 100], 1), LT = ground(legTop, [-172, -80], [140, 4], 1);
const flapZ: Flat = (x, y) => { const t = smooth(-14, 12, y), a = LT.z(x, Math.min(y, -15)), b = FT.z(x, Math.max(y, 18)), e = bridge(x, y); return a * (1 - t) + b * t + 0.8 + 1.6 * Math.sin(Math.PI * clamp((y + 12) / 26, 0, 1)) - 2.8 * (1 - Math.sqrt(clamp(-e / 5, 0, 1))) + 0.4 * noise3(x / 9, y / 9, 2); };
/** The knee, far to the right: the foot swings down round it. */
const KNEE: P2 = [330, 60], SWING = 0.14;
const PZ = ground(flapZ, [-34, -18], [34, 60], 0.8), H0: V3 = [0, -8, PZ.z(0, -8) - 3], TILT = 0.95;
const both = (stage: 0 | 1 | 2) => (): FieldSpec => {
  const thick = (x: number, y: number, z: number): number => Math.max(-PZ.d(x, y, z), PZ.d(x, y, z) - 8, bridge(x, y)) * 0.9, ca = Math.cos(TILT), sa = Math.sin(TILT), tipped: Sdf = (x, y, z) => { const a = y - H0[1], b = z - H0[2]; if (a < -4) return thick(x, y, z); const k = smooth(-4, 5, a * ca + b * sa), y1 = a * ca + b * sa, z1 = -a * sa + b * ca; return thick(x, H0[1] + y1 * k + a * (1 - k), H0[2] + z1 * k + b * (1 - k)) * 0.8; };
  const own = stage === 1 ? (x: number, y: number, z: number): number => { const a = y - H0[1], b = z - H0[2]; return PZ.d(x, H0[1] + a * ca + b * sa, H0[2] - a * sa + b * ca); } : (x: number, y: number, z: number): number => PZ.d(x, y, z);
  const size = stage === 2 ? 128 : 236, dy = stage === 0 ? 46 : 0, back = (x: number, y: number): P2 => { if (!dy) return [x, y]; const c = Math.cos(SWING), s = Math.sin(SWING), a = x - KNEE[0], b = y - KNEE[1]; return [KNEE[0] + a * c - b * s, KNEE[1] + a * s + b * c]; }, FD = dy ? ground((x, y) => FT.z(...back(x, y)), [-80, 20], [172, 160], 1) : FT, w2: Flat = (x, y) => wound(...back(x, y)), fhl = (x: number, y: number, d: number): number => { const q = back(x, y); return Math.hypot(q[1] - 29 + 0.06 * q[0], d - 6.2) - 2.7; };
  const pins: P2[] = [[92, -38], [92, -20], [92, 40], [92, 58]];
  return {
    ...above(size, stage === 2 ? [2, 22, 2] : [14, stage === 0 ? 22 : 4, 0], stage === 2 ? 10 : 6), lo: [-126, -78, -44], hi: [160, 104 + dy, 60], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [
      hide({ id: "leg", name: n("the right leg, from behind and the inner side", "右小腿后内侧"), D: LT, lo: [stage === 2 ? -80 : -170, -74, -44], hi: [stage === 2 ? 84 : 138, 2, 26], h: stage === 2 ? 1.1 : 1.5, fat: 6, deep: 60 }),
      hide({ id: "foot", name: n("the left foot", "左足"), D: FD, lo: [dy ? -78 : -64, dy ? 30 : 4, -44], hi: [stage === 2 ? 86 : 168, dy ? 150 : 96, 26], h: stage === 2 ? 1.1 : 1.35, fat: 7, deep: 60, skin: "soft-sole", gone: stage === 2 ? undefined : (x, y, z) => Math.max(w2(x, y) + 0.25 * noise3(x / 4, y / 4, z / 4), FD.d(x, y, z) - 6.4 - 0.7 * noise3(x / 6, y / 5, 2), -fhl(x, y, FD.d(x, y, z))), more: [{ kind: "tendon", in: (x, y, z) => Math.max(fhl(x, y, FD.d(x, y, z)) - 0.5, 3.2 - FD.d(x, y, z)) }, { kind: "soft-red", in: (x, y, z) => Math.max(Math.abs(w2(x, y)) - 1.4, FD.d(x, y, z) - 0.9) }, { kind: "soft-capsule", in: (x, y, z) => Math.max(5.6 - FD.d(x, y, z), Math.hypot((back(x, y)[0] - 1) / 1.5, back(x, y)[1] - 28) - 10.5 - 2 * noise3(x / 5, y / 4, 1)) }] }),
      ...(stage === 0 ? [] : [{ id: "flap", name: n("the flap from the right leg", "右内踝上皮瓣"), solid: stage === 1 ? tipped : (x: number, y: number, z: number) => Math.max(thick(x, y, z), PZ.d(x, y, z) - 7), lo: [-30, -16, -14] as V3, hi: [32, 56, stage === 1 ? 80 : 24] as V3, h: stage === 2 ? 0.8 : 1, moves: 0.3, layers: [{ kind: "soft-skin", in: (x: number, y: number, z: number) => own(x, y, z) - 1 }, { kind: "soft-dermis", in: (x: number, y: number, z: number) => own(x, y, z) - 2.3 }, { kind: "soft-fat" }] } as VolSpec]),
      cloth(-46, 260, [10, 10]),
    ],
    slits: stage === 2 ? [
      { id: "far", name: n("the outer edge of the flap, in the sole", "皮瓣远侧缘（足底）"), path: openLine(slim([[-23, 33], [-17, 45], [-4, 50.6], [10, 50.4], [22, 44], [26.6, 31]]), 15).map(([x, y]) => [x, y, Math.max(PZ.z(x, y), FT.z(x, y))] as V3), out: [0, 0.1, 1], depth: 5, max: 3.6, open: true, in: ["flap", "foot"], thread: "nylon" },
      { id: "sides", name: n("the edge toward the toes", "皮瓣足趾侧缘"), path: openLine(slim([[-21.6, 14.5], [-23.4, 18], [-24.8, 23], [-24.8, 28]]), 11).map(([x, y]) => [x, y, Math.max(PZ.z(x, y), FT.z(x, y))] as V3), out: [-0.1, 0, 1], depth: 5, max: 3.2, open: true, in: ["flap", "foot"], thread: "nylon" },
      { id: "heel", name: n("the edge toward the heel", "皮瓣足跟侧缘"), path: openLine(slim([[22.4, 13], [24.8, 17], [26.8, 22.5], [27, 27]]), 11).map(([x, y]) => [x, y, Math.max(PZ.z(x, y), FT.z(x, y))] as V3), out: [0.1, 0, 1], depth: 5, max: 3.2, open: true, in: ["flap", "foot"], thread: "nylon" },
    ] : [],
    margins: stage === 0 ? [{ id: "limb", in: "foot", region: () => -1, along: [FD.at(20, 45 + dy, 4)], lo: [-80, 4, -44], hi: [170, 154, 28], name: n("the left foot", "左足") }] : stage === 1 ? [{ id: "lay", in: "flap", region: () => -1, along: [[0, 20, 30]], lo: [-30, -16, -14], hi: [32, 56, 80], name: n("the flap", "皮瓣") }] : [],
    props: stage === 2 ? [] : [{ id: "frame", name: n("the external fixator, on one side", "单边外固定架"), model: "exfix", at: [92, 10, 4], up: [0, 1, 0], size: 3.4, args: { length: 124, stand: 34, pins: pins.map(([, y]) => [0, y - 10, 0] as V3) }, shown: false }],
    spots: { ...Object.fromEntries(pins.map(([x, y], i) => [`p${i}`, (y < 0 ? LT : FT).at(x, y)])), joint: FT.at(0, 28, 6), tip: PZ.at(0, 42), root: PZ.at(0, -4) },
  };
};
const nerves = (): FieldSpec => micro({ size: 22, seed: 3, sheet: "soft-sheet-y", joins: [{ id: "nerve", kind: "nerve", y: 0.3, r: [1.15, 0.95], name: ["the saphenous nerve to the skin nerve of the foot", "隐神经与足背内侧皮神经"] }] });

const pin = (i: number, en: string, zh: string): Goal => ({ do: "drill", at: `p${i}`, to: [92, [-38, -20, 40, 58][i], -20], r: 1.7, vol: i < 2 ? "leg" : "foot", of: n(en, zh) });
void [Curve, norm, plate2, on, TOP, DEF];
const tame = (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= 0.15; };
op({
  num: 60, field: leg(false), also: { deep, upper: ends(true), lower: ends(false), apart: both(0), crossed: both(1), inset: both(2), nerves, donor: leg(true) },
  steps: {
    design: [
      { do: "hold", at: "perf", tool: "soft-doppler", s: 1.8, of: n("the marked vessel, 10 cm above the inner ankle: a clear pulse", "内踝上10 cm穿支标记处：搏动信号清晰") },
      { do: "thread", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw an oval of 5 × 6 cm on the vessel, its lower edge about 7 cm above the tip of the inner ankle. It is a little larger than the wound in the sole", "按穿支位置画5×6 cm椭圆形皮瓣，下缘约在内踝尖上7 cm，略大于足底创面") },
    ],
    tourniquet: [{ do: "dial", label: n("tourniquet on the right leg, up to", "右下肢止血带充气至"), unit: "mmHg", min: 60, max: 350, step: 10, start: 60, ok: [180, 230], on: (t, v) => void (t.body.tourniquet = v) }],
    "flap-incision": [
      { do: "cut", slit: "edge", tool: "scalpel", first: wipe("plan"), then: tame, say: n("Cut the upper and the outer edge, through the deep fascia", "切开皮瓣上缘与外侧缘，达深筋膜下") }, { do: "cut", slit: "edge2", tool: "scalpel", then: tame, say: n("Cut the lower edge. The back edge stays whole", "切开下缘，后缘皮肤保留") }, { do: "open", slit: "edge", share: 0.7 },
      { do: "flap", margin: "flap", turn: 2.2, first: (t) => { wipe("mark")(t); hinge(t, "flap", D.at(100, -24 - DROP, 6), [0, 1, 0], D.up(100, -20), 13); }, say: n("Lift the flap with its deep fascia and turn it back", "自深筋膜下掀起皮瓣，向后翻转") },
      { do: "hold", at: "shin", tool: "swab", s: 1.4, of: n("the periosteum on the shin bone: left whole", "胫骨骨膜：保持完整") },
    ],
    perforator: [
      { do: "clear", in: "deep", region: "plane", tool: "soft-scissors", share: 0.62, say: n("Open the plane between soleus and the long flexor of the toes", "打开比目鱼肌与趾长屈肌间隙") },
      { do: "clear", region: "web", tool: "soft-scissors", share: 0.6, say: n("Follow the vessel up into the flap, and leave a little loose tissue on it", "沿穿支向皮瓣方向分离，保留少许疏松组织") },
      { do: "hold", at: "exit", tool: "soft-doppler", s: 1.8, of: n("the perforator, coming off the posterior tibial artery where the Doppler placed it", "穿支发自胫后动脉，与术前多普勒定位一致") },
    ],
    saphenous: [
      { do: "clear", in: "upper", region: "web", tool: "soft-scissors", share: 0.6, say: n("At the upper edge free the vein, and the nerve that runs beside it, about 5 cm up the leg", "于皮瓣近端分离大隐静脉及伴行隐神经，向近侧游离约5 cm") },
      { do: "divide", tube: "nerve", at: 0.86, tool: "scissors", say: n("Cut the nerve high up, so that it reaches the foot", "在近侧约5 cm处切断隐神经，留足长度") },
    ],
    pedicle: [
      { do: "dial", in: "main", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 300, step: 10, start: 200, ok: [0, 0], on: (t, v) => void (t.body.tourniquet = v), first: (t) => { const q = t.pieceOf("flap"); q.turnGoal = 0; for (const s of t.field.blood.sources) s.open = Math.min(1, s.open * 1.5); } },
      { do: "hold", at: "mid", tool: "soft-finger", s: 1.8, of: n("the flap: it turns pink on its vessel and 2 cm of skin", "皮瓣：依靠穿支与2 cm皮蒂，血运良好"), reads: { label: n("Colour returns in", "毛细血管再充盈"), from: 4, to: 2, unit: "s" } },
      { do: "clip", in: "upper", tube: "gsv", at: [0.34, 0.5], kind: "tie", tool: "tie", say: n("Now tie the great saphenous vein at the upper edge", "于皮瓣近端结扎大隐静脉") }, { do: "divide", tube: "gsv", at: 0.42 },
      { do: "clear", in: "lower", region: "web", tool: "soft-scissors", share: 0.55, say: n("Find the vein again at the lower edge", "于皮瓣远端显露大隐静脉") }, { do: "clip", tube: "gsv", at: [0.42, 0.58], kind: "tie", tool: "tie" }, { do: "divide", tube: "gsv", at: 0.5 },
    ],
    "cross-leg-fix": [
      { do: "flap", in: "apart", margin: "limb", turn: SWING, axis: [0, 0, 1], tool: "hand", first: (t) => { const q = t.pieceOf("limb"); const c = [...q.centre]; Object.defineProperty(q, "goal", { configurable: true, get: () => { const a = c[0] - KNEE[0], b = c[1] - KNEE[1], k = Math.cos(q.turnGoal), s = Math.sin(q.turnGoal); return [KNEE[0] + a * k - b * s - c[0], KNEE[1] + a * s + b * k - c[1], 0]; } }); }, say: n("Bend the left knee to about 90° and bring the foot down to the right leg", "屈左膝约90°，将足底创面移至右小腿皮瓣旁") },
      pin(0, "the right shin bone, first pin, clear of the growth plate", "右胫骨第1枚固定针，避开骺板"), pin(1, "the right shin bone, second pin", "右胫骨第2枚固定针"),
      { do: "place", in: "crossed", prop: "frame", tol: 8, tool: "hand", say: n("Two pins in the left heel as well, then the bar down one side. The legs cannot move apart", "左跟骨同样置针，安装单边外固定架，锁定双下肢") },
    ],
    "flap-cover": [
      { do: "press", label: n("Cut the sole wound back to clean, bleeding tissue and wash it with saline", "足底创面清创至新鲜出血组织，生理盐水冲洗"), cue: "click" },
      { do: "flap", margin: "lay", turn: -TILT, axis: [1, 0, 0], tool: "soft-holder", first: (t) => { const q = t.pieceOf("lay"); for (let i = 0; i < 3; i++) q.centre[i] = H0[i]; q.goal = [0, 0, 0]; }, say: n("Lay the flap into the sole, over the bare joint and tendon", "将皮瓣铺入足底创面，覆盖外露关节囊与肌腱") },
      { do: "hold", at: "root", tool: "soft-finger", s: 1.4, of: n("the bridge of skin: loose, with no twist", "皮蒂：松弛、无扭转") },
    ],
    nerve: [{ do: "stitch", in: "nerves", slit: "nerve", n: 4, say: n("Join the nerve in the flap end to end to the skin nerve of the foot, without pull", "隐神经与足背内侧皮神经端端吻合，无张力") }],
    inset: [
      { do: "stitch", in: "inset", slit: "far", n: 8, say: n("Sew the flap to the edge of the wound", "皮瓣与创缘缝合") }, { do: "stitch", slit: "sides", n: 2 }, { do: "stitch", slit: "heel", n: 2, say: n("The last side. The bridge itself stays loose", "缝合另一侧缘，皮蒂处保持松弛") },
      { do: "hold", at: "tip", tool: "soft-finger", s: 1.6, of: n("the far edge of the flap: press, let go, watch the colour return", "皮瓣远端：按压后观察回血") },
      { do: "place", in: "donor", prop: "cover", tool: "hand", tol: 6, say: n("Lay paraffin gauze on the bare place on the leg until the flap is divided", "供区油纱覆盖，待断蒂时处理") },
    ],
  },
  hazards: { "inset-before-fixation": { notes: ["forced"] }, "transfer-under-tourniquet": { hurts: ["perf", "pta"] } },
  synthetic: [
    "the pressure in the tourniquet (180 to 230 mmHg taken)", "the exact outline of the flap and of the wound within the recorded sizes", "the depth of the plane and a side branch", "where the pins of the fixator go: two in the right shin bone, two in the left heel", "how the legs lie in the picture: the right one seen from behind, the left sole above it", "the cleaning of the wound before the flap goes on: the record does not describe it", "four stitches in the nerve, twelve in the skin", "the patient's leg drawn at three quarters of a grown one",
  ],
});
void show;
