/** 15 · A boy's left jaw swollen by a bone-forming tumour from the joint to beside the midline: taken out along printed guides, 32 and the bone under it kept, and a fibula shaped while it still lives on its vessels put in its place and joined under the microscope. */
import type { FieldSpec, MarginSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, move, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { mad, type V3 } from "../core/vec.ts";
import { behind, jaw, meshOf, mouthVols, seen, type Jaw } from "../fields/mouth.ts";
import { across, beam, down, driveIn, faceOf, holeAt, look, ownProp, P, screwProp, under, type Top } from "../fields/neck.ts";
import { micro, undone } from "../fields/soft.ts";
import { bar, join } from "../view/shape.ts";
import { n, op } from "./book.ts";

addTissue("nk-ossify", "tumour", { a: [0.46, 0.335, 0.245], b: [0.60, 0.475, 0.365], c: [0.40, 0.10, 0.08], pattern: 3, size: 1.3, vessels: 0.7, sheet: 7, relief: [0.05, 0.08, 0.06], rough: 0.5, wet: 1, ooze: 3 });
addTissue("nk-masseter", "muscle", { a: [0.31, 0.065, 0.048], b: [0.46, 0.145, 0.105], c: [0.50, 0.29, 0.22], size: 1.5, vessels: 0.5, sheet: 15, relief: [0.05, 0.13, 0.05], wet: 1 });

/* ================ the left side of the jaw, from the side and below: chin at the left of the picture, the angle at the right ================ */
const top: Top = (x, y) => -(y > 0 ? y * y / 240 : y * y / 230) - 0.0046 * Math.max(0, -24 - x) ** 2 - 0.0034 * Math.max(0, x - 36) ** 2 + 0.8 * Math.sin(x * 0.045 + 2) * Math.cos(y * 0.05) - 3 * Math.exp(-(((y + 26 + 0.002 * x * x) / 12) ** 2)) + 3.4 * Math.exp(-(((x - 8) / 34) ** 2) - ((y - 6) / 20) ** 2);
const T = 7.6, zc = (x: number): number => -20 - 0.0105 * Math.max(0, -14 - x) ** 2 - 0.004 * Math.max(0, x - 26) ** 2;
/** Body and ramus; swollen from the neck of the joint to under 32. */
const plain = blend(5, beam([[-74, -1, zc(-74)], [-56, -0.6, zc(-56)], [-38, 0, zc(-38)], [-18, 0.4, zc(-18)], [30, 1.4, zc(30)]], 11.6, 5, 3.6), box([32, 5, -21], [11, 15, 4], 3.5), ellipsoid([30, -7, -21], [12, 6, 4.8]), capsule([37.5, 17, -21], [40.5, 32, -22], 4.6, 5.2), capsule([25, 16, -21], [21.5, 30, -21], 3.8, 2.4));
const swell = blend(8, ellipsoid([-8, -3.4, -19.4], [23, 16.6, 14]), ellipsoid([-32, -4.4, -25], [16, 10.4, 10.6]), ellipsoid([19, -1, -20], [17, 16, 11.6]), ellipsoid([33, 13, -21], [8, 9, 6]));
const crown = (x: number, w: number, y0: number, h = 6.4): Sdf => rough(blend(1.2, box([x, y0 + h / 2, zc(x) + 0.6], [w / 2, h / 2, 3.6], 1.8), ...[-1, 1].flatMap((a) => [-1, 1].map((b) => ellipsoid([x + (a * w) / 4.4, y0 + h, zc(x) + 0.6 + b * 1.8], [1.7, 1.4, 1.6])))), 0.15, 2, x);
const front = (x: number, w: number, y0: number, h = 8.4): Sdf => blend(1, box([x, y0 + h / 2, zc(x) + 1.6], [w / 2, h / 2, 1.8], 1.2), ellipsoid([x, y0 + 1, zc(x) + 1.2], [w / 2.3, 3, 2.8]));
const teeth15 = union(front(-54, 5.4, 11.5), front(-48.6, 5.6, 11.6), front(-41.6, 6.4, 11.6), crown(-33, 6.8, 12), crown(-24, 6.8, 13.2), crown(-9, 10.6, 14.4));
const jawB = rough(union(blend(4, plain, swell), teeth15), 0.5, 9, 3), stump0 = rough(union(plain, teeth15), 0.35, 7, 3);
/* where it is cut: across the neck of the joint; behind 32 down to 5 mm under its apex, forward there, and out through the lower border */
const NECK = 21, XA = -45, YH = -2.4, XB = -57, XCOR = 31, kerf = 0.62;
const segment: Sdf = (x, y) => Math.max(x > XCOR - 3 ? y - NECK : y - 60, y > YH ? XA - x : XB - x);
const cutAt = union((x, y) => Math.max(Math.abs(y - NECK) - kerf, XCOR - 4 - x), (x, y) => Math.max(Math.abs(x - XA) - kerf, YH - kerf - y), (x, y) => Math.max(Math.abs(y - YH) - kerf, XB - kerf - x, x - XA - kerf), (x, y) => Math.max(Math.abs(x - XB) - kerf, y - YH));
const stump = cut(stump0, grow(segment, kerf)), face = faceOf(jawB, 0, -70);
/** The fibula, as it will lie: along the body, then up the ramus. */
const FA: V3 = [-56.2, -7.8, zc(-56)], FA2: V3 = [-24, -7.4, -20.6], FM: V3 = [26.6, -6.6, -20.4], FT: V3 = [37.6, NECK - 0.8, -21.4], FW = 6.2;
const MIT = (x: number, y: number): number => 0.83 * (x - FM[0]) + 0.558 * (y - FM[1]);
const fibBody = rough(both(beam([FA, FA2, FM], FW, 5.4), (x, y) => Math.max(XB + 0.5 - x, MIT(x, y), y > YH - 0.6 ? XA + 0.6 - x : -9)), 0.2, 6, 5);
const ram: Sdf = (x, y, z) => { const dx = FT[0] - FM[0], dy = FT[1] - FM[1], L = Math.hypot(dx, dy), l = ((x - FM[0]) * dx + (y - FM[1]) * dy) / L, w = (-(x - FM[0]) * dy + (y - FM[1]) * dx) / L, q = z + 20.8; const a = Math.max(0, Math.abs(w) - FW + 2.4), b = Math.max(0, Math.abs(q) - 5.2 + 2.2 + 1.2 * Math.abs(w) / FW); return Math.max(Math.hypot(a, b) - 2.3, -7 - l, l - L); };
const fibRam = rough(both(ram, (x, y) => 0.5 - MIT(x, y)), 0.2, 6, 6), neo = union(fibBody, fibRam), rebuilt = union(stump, neo), faceN = faceOf(rebuilt, 0, -70);
const sleeve = (s: Sdf, k: number): Sdf => cut(rough((x, y, z) => Math.max(s(x, y, z) - 3.2, 0.05 - s(x, y, z), z - zc(Math.min(26, x)) - 1.5, XA + 4 - x, y - 18), 0.8, 5, k), stump);
const BIG: V3[] = [[-70, -8.6], [-64, -8.6], [-57, -8.8], [-46, -8.8], [-32, -8.4], [-14, -7.8], [6, -7.4], [21, -6.6], [29.4, -0.6], [33, 7.6], [36.4, 16], [38.8, 24], [40.2, 31]].flatMap((p, i, a) => (i ? [[(p[0] + a[i - 1][0]) / 2, (p[1] + a[i - 1][1]) / 2], p] : [p])).map(([x, y]): V3 => [x, y, Math.max(...[[0, 0], [2.4, 0], [-2.4, 0], [0, 2], [0, -2]].map(([a, b]) => faceN(x + a, y + b))) + 0.4]);
const HB = [0.035, 0.105, 0.31, 0.53, 0.75, 0.905, 0.975], outsB: V3[] = [[-0.55, 0, 0.84], [-0.35, 0, 0.94], [0, 0, 1], [0, 0, 1], [0.04, 0, 1]], outAt = (u: number): V3 => (u < 0.14 ? [-0.52, 0, 0.85] : u < 0.35 ? [-0.22, 0, 0.97] : [0.01, 0, 1]);
const PL: PropSpec = { id: "plate", name: n("the plate, bent on the printed model", "预弯重建钛板"), model: "nk-plate", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 6, args: { along: BIG, thick: 1.9, holes: HB.map((u): V3 => [u, 0, 0]), out: outsB } };
const where = ["front stump", "front stump", "fibula, body", "fibula, body", "fibula, ramus", "condylar stump", "condylar stump"], whereZ = ["前方残端", "前方残端", "腓骨体段", "腓骨体段", "腓骨升支段", "髁突残端", "髁突残端"];
const PS = HB.map((u, i) => { const h = holeAt(BIG, u, outAt(u)); return screwProp(`p${i}`, [`the screw in the ${where[i]}`, `${whereZ[i]}螺钉`], h.at, h.dir, 1.2, 10, 1.5); });
const LINE: V3[] = [[-72, -8.6], [-48, -13.4], [-18, -16], [12, -15.4], [42, -11], [66, -4.6]].map(([x, y]): V3 => [x, y, top(x, y)]);
const shellOver = (id: string, name: [string, string], on: Sdf, area: Sdf, lo: V3, hi: V3, mat = "nkGuide", t0 = 0.3, t1 = 3): PropSpec => ownProp(id, name, () => [P(meshOf((x, y, z) => { const d = on(x, y, z); return Math.max(d - t1, t0 - d, area(x, y, z)); }, lo, hi, 0.95), mat)]);

function neck(): FieldSpec {
  const lo: V3 = [-108, -112, -82], hi: V3 = [104, 96, 6];
  const skin = rough(under(top, 0, T), 0.2, 9, 2), wide = (x: number): number => zc(Math.max(-72, Math.min(50, x)));
  const floorAt: Top = (x, y) => { const q = y > 0 ? smoothUp((y - 26) / 22) : smoothUp((-y - 34) / 26); return wide(x) - 5.5 + 11 * q + 2.2 * fbm3(x / 15, y / 12, 3, 2) - 0.45 * Math.max(0, -58 - x) - 2 * Math.exp(-(((y + 24) / 8) ** 2)); };
  const belly = rough(union(tube([[-66, -20, zc(-60) - 1], [-30, -29, -22], [0, -36, -20.5], [26, -34, -19]], (u) => 7.4 - 4.8 * u), tube([[26, -34, -19], [44, -22, -21.5], [60, -4, -26]], (u) => 2.4 + 4.2 * u)), 0.4, 6, 2), scm = rough(tube([[92, 26, -24], [70, -16, -19], [48, -62, -18], [36, -98, -22]], (u) => 13 + 2 * u), 0.6, 9, 3), gland = rough(ellipsoid([4, -27, -19.5], [16, 8.4, 6.5]), 1.5, 6, 8);
  const bed = cut(rough((x, y, z) => Math.max(z - Math.min(floorAt(x, y), top(x, y) - T - 0.6), -80 - z) * 0.8, 0.5, 6, 4), grow(union(jawB, belly, scm, gland), 0.1));
  const roof = (d: number): Sdf => (x, y, z) => z - top(x, y) + T + d;
  const masseter = cut(both(rough((x, y, z) => { const e = oval2(x, y, 27, 12, 18, 21); return Math.max(jawB(x, y, z) - 6.2 + 2.6 * Math.max(0, e + 0.4), e * 14, wide(x) - z); }, 0.5, 6, 9), roof(0.4)), grow(jawB, 0.05));
  const film = cut(both(rough((x, y, z) => { const d = jawB(x, y, z); return Math.max(d - 1.6 - 0.9 * fbm3(x / 7, y / 6, z / 6, 2), wide(x) - 1 - z, Math.max(y - 10.6 - 0.04 * (x + 10), -99)); }, 0.3, 4, 3), roof(0.3)), union(grow(jawB, 0.04), masseter, teeth15));
  const lay: VolSpec["layers"] = [{ kind: "nk-skin", in: down(top, 1.7) }, { kind: "nk-dermis", in: down(top, 2.6) }, { kind: "nk-fat", in: down(top, 5.8) }, { kind: "nk-platysma" }];
  const tum: Sdf = (x, y, z) => swell(x, y, z) + 2.4, boneL: VolSpec["layers"] = [{ kind: "crown", in: (x, y, z) => teeth15(x, y, z) - 0.25 }, { kind: "nk-ossify", in: tum }, { kind: "sclerotic", in: (x, y, z) => tum(x, y, z) - 1.0 }, { kind: "nk-bone", to: 1.5 }, { kind: "cancellous" }];
  const saw = (id: string, name: [string, string], region: Sdf, at: V3, nrm: V3, u: V3, v: V3, U: [number, number], V: [number, number]): MarginSpec => ({ id, in: "jaw", name: n(...name), region, lo: [-66, -20, -60], hi: [50, 50, -4], width: 1.2, plane: { at, n: nrm }, along: across(jawB, at, u, v, U, V, 1.5) });
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1];
  return {
    ...look(150, 138, [-4, -3, -17], 0.14, -0.04),
    volumes: [
      { id: "skin", name: n("the skin and platysma below the jaw", "下颌下区皮肤与颈阔肌"), solid: skin, lo, hi, h: 1.7, fibre: [0.3, 1, 0], layers: lay },
      { id: "bed", name: n("the muscles of the floor of the mouth and cheek", "口底肌群与颊部软组织"), solid: bed, lo: [-96, -80, -82], hi: [92, 74, -4], h: 2.15, still: true, moves: 0.3, fibre: [1, 0.35, 0], layers: [{ kind: "nk-fat", in: (x, y) => 6 * fbm3(x / 11, y / 8, 7, 3) + (y < -12 ? 1 : 2.4) }, { kind: "nk-film", in: (x, y, z) => 5 * fbm3(x / 26, y / 7, z / 9, 3) - 0.5 - (y > 8 ? 1.6 : 0) }, { kind: "nk-platysma" }] },
      { id: "belly", name: n("the digastric", "二腹肌"), solid: cut(both(belly, roof(0.7)), gland), lo: [-72, -46, -44], hi: [72, 10, -8], h: 1.35, still: true, moves: 0.2, fibre: [1, -0.25, 0], layers: [{ kind: "nk-tendon", in: (x, y) => Math.hypot((x - 25) / 1.5, y + 34) - 7 }, { kind: "nk-masseter" }] },
      { id: "scm", name: n("the sternomastoid", "胸锁乳突肌"), solid: both(scm, roof(0.7)), lo: [28, -80, -40], hi: [96, 40, -4], h: 1.7, still: true, moves: 0.2, fibre: [0.35, 1, 0], layers: [{ kind: "nk-fascia", to: 0.7 }, { kind: "nk-masseter" }] },
      { id: "gland", name: n("the submandibular gland", "下颌下腺"), solid: both(gland, roof(0.7)), lo: [-14, -38, -29], hi: [22, -16, -9], h: 1.0, moves: 0.25, still: true, layers: [{ kind: "nk-gland" }] },
      { id: "masseter", name: n("the masseter", "咬肌"), solid: masseter, lo: [5, -12, -22], hi: [47, 42, -3], h: 1.05, moves: 0.2, loose: true, fibre: [0.3, 1, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => 3 * fbm3(x / 5, y / 14, z / 8, 2) - 0.9 + 0.12 * (y + 8) }, { kind: "nk-masseter" }] },
      { id: "film", name: n("the periosteum over the swelling", "肿物表面骨膜"), solid: film, lo: [-70, -18, -62], hi: [46, 14, -5], h: 1.0, moves: 0.1, loose: true, fibre: [1, 0.3, 0], layers: [{ kind: "nk-film" }] },
      { id: "gum", name: n("the gum", "牙龈"), solid: cut(both(rough((x, y, z) => Math.max(jawB(x, y, z) - 1.8, 8.6 + 0.06 * Math.max(0, x + 20) - y, y - 12.8 - 0.05 * (x + 30) + 1.1 * Math.cos((x + 41) * 0.86)), 0.2, 4, 6), (x, _y, z) => Math.max(x - 1, zc(x) - 3 - z)), grow(jawB, 0.03)), lo: [-72, 7, -64], hi: [2, 17, -6], h: 0.95, moves: 0.1, still: true, layers: [{ kind: "attached" }] },
      { id: "jaw", name: n("the left side of the jaw", "左侧下颌骨"), solid: jawB, lo: [-86, -18, -72], hi: [49, 48, -5], h: 0.98, moves: 0, layers: boneL },
      { id: "stump", name: n("what is left of the jaw", "下颌骨残端"), hidden: true, solid: stump, lo: [-86, -18, -72], hi: [49, 48, -10], h: 0.98, moves: 0, layers: [boneL[0], boneL[3], boneL[4]] },
      { id: "fibBody", name: n("the fibula, body part", "腓骨体段"), hidden: true, solid: fibBody, lo: [-59, -16, -46], hi: [36, 0, -12], h: 0.85, moves: 0, layers: [{ kind: "nk-bone", to: 1.8 }, { kind: "cancellous" }] },
      { id: "fibRam", name: n("the fibula, ramus part", "腓骨升支段"), hidden: true, solid: fibRam, lo: [16, -14, -29], hi: [47, 29, -13], h: 0.85, moves: 0, layers: [{ kind: "nk-bone", to: 1.8 }, { kind: "cancellous" }] },
      { id: "sleeve", name: n("the muscle left on the fibula", "腓骨瓣肌袖"), hidden: true, solid: sleeve(neo, 3), lo: [-44, -22, -40], hi: [48, 19, -12], h: 1.1, moves: 0.05, still: true, fibre: [1, 0.2, 0], layers: [{ kind: "nk-cuff" }] },
    ],
    tubes: [
      { id: "marginal", name: n("the marginal mandibular nerve", "面神经下颌缘支"), kind: "nk-nerve", pts: [[58, 14, 0], [47, 1, 0], [30, -9, 0], [6, -14.2, 0], [-14, -12, 0], [-30, -3, 0], [-40, 11, 0], [-46, 26, 0]].map(([x, y]): V3 => [x, y, Math.max(top(x, y) - T - 4, face(x, y) + 2.6)]), r: 0.95, critical: true, moves: 0.3 },
      { id: "fartery", name: n("the facial artery", "面动脉"), kind: "nk-artery", pts: [[20, -84, under0(20, -84)], [14, -62, under0(14, -62)], [8, -47, under0(8, -47)], [13, -36, -13.6], [7, -27, -11.6], [9, -18, -12], [5, -14, -7], ...[[4, -9], [4.8, -5], [5.6, 0], [4.4, 4], [2.4, 8], [1, 12]].map(([x, y]): V3 => [x, y, face(x, y) + 2]), [-2, 30, -11]], r: 1.35, flow: "artery", moves: 0.3 },
      { id: "fvein", name: n("the facial vein", "面静脉"), kind: "nk-vein", pts: [[34, -84, under0(34, -84)], [30, -62, under0(30, -62)], [24, -46, under0(24, -46)], [21, -32, -13], [16, -20, -12], [14.6, -13, -7], ...[[14, -8], [13, -4], [12, 0], [11, 4], [10.6, 8], [10.4, 12]].map(([x, y]): V3 => [x, y, face(x, y) + 2.4]), [9.4, 20, -9], [6, 32, -10]], r: 1.8, flow: "vein", moves: 0.3 },
      { id: "pedA", name: n("the artery of the flap", "皮瓣动脉（腓动脉）"), kind: "nk-artery", hidden: true, pts: [[-30, -15, -25], [-10, -16.4, -20], [2, -21, -14], [8, -29, -11], [10, -38, -11.4], [10, -48, -12.4]], r: 1.4, flow: "artery", critical: true, moves: 0.2 },
      { id: "pedV", name: n("the vein of the flap", "皮瓣静脉（腓静脉）"), kind: "nk-vein", hidden: true, pts: [[-28, -14, -27], [-4, -14.6, -21], [10, -18.6, -14.4], [18, -27, -11], [21, -37, -11], [22, -47, -12.2]], r: 1.8, flow: "vein", critical: true, moves: 0.2 },
    ],
    slits: [{ id: "wound", name: n("the cut under the chin and jaw", "颏下—下颌下切口"), path: LINE, out: [0, 0, 1], depth: T + 6, max: 86, in: ["skin"], thread: "nylon" }],
    regions: {
      film: { in: "film", region: (x, y) => Math.max(-66 - x, x - 45, Math.abs(y) - 20), lo: [-66, -18, -62], hi: [45, 13, -5], name: n("the body of the jaw", "下颌骨体部") },
      masseter: { in: "masseter", region: () => -9, lo: [5, -12, -22], hi: [47, 42, -3], name: n("the ramus", "下颌升支") },
    },
    margins: [
      saw("cN", ["the neck of the joint", "髁突基底部截骨"], (x, y) => Math.max(Math.abs(y - NECK) - kerf, XCOR - 3.4 - x), [38.4, NECK, -21], Y, X, Z, [-9, 8], [-7, 7]),
      saw("cA", ["behind 32, down to 5 mm below its apex", "32远中垂直截骨"], (x, y) => Math.max(Math.abs(x - XA) - kerf, YH - y), [XA, 0, zc(XA)], X, Y, Z, [YH, 13], [-7, 8]),
      saw("cH", ["level, 5 mm below the apex of 32", "32根尖下5 mm水平截骨"], (x, y) => Math.max(Math.abs(y - YH) - kerf, XB - kerf - x, x - XA), [-51, YH, zc(-51)], Y, X, Z, [XB + 51, XA + 51], [-10, 9]),
      saw("cB", ["out through the lower border", "下缘垂直截骨"], (x, y) => Math.max(Math.abs(x - XB) - kerf, y - YH), [XB, -6, zc(XB)], X, Y, Z, [-9, 3.4], [-8, 8]),
      { id: "seg", in: "jaw", region: segment, lo: [-60, -20, -64], hi: [50, 50, -4], width: 1, name: n("the tumour with its margin, whole", "肿瘤及安全边界骨段（整块）"), along: [[-30, -6, -16], [-4, 2, -8], [18, 6, -11], [31, 13, -14]] },
    ],
    props: [
      shellOver("guideA", ["the front cutting guide", "前方截骨导板"], jawB, (x, y, z) => Math.max(XB - 7 - x, x - XA - 10, y - 9.5, -15 - y, zc(x) - z, 1.6 - cutAt(x, y, z) - kerf, 1.5 - Math.hypot(x + 61, y + 6), 1.5 - Math.hypot(x + 39, y + 3)), [-68, -18, -58], [-32, 12, -10]),
      shellOver("guideB", ["the upper cutting guide", "髁突基底部截骨导板"], jawB, (x, y, z) => Math.max(24 - x, x - 48, NECK - 13 - y, y - NECK - 7, -21 - z, 1.6 - cutAt(x, y, z) - kerf, 1.4 - Math.hypot(x - 33, y - NECK + 8)), [20, 10, -24], [50, 40, -8]),
      ownProp("neojaw", ["the shaped flap with its vessels", "塑形后的腓骨瓣及血管蒂"], () => [P(meshOf(neo, [-60, -17, -46], [47, 30, -11], 1.3), "nkBone"), P(meshOf(sleeve(neo, 3), [-45, -23, -40], [49, 20, -11], 1.5), "nkMeat"), P(bar([[-10, -16.4, -20], [6, -24, -15], [18, -36, -12], [24, -50, -10]], 1.5), "nkRed"), P(bar([[-4, -14.6, -21], [14, -22, -15], [27, -35, -12], [33, -48, -10]], 1.9), "nkBlue")]),
      shellOver("seat", ["the repositioning guide", "复位导板"], rebuilt, (x, y, z) => Math.max(Math.min(Math.max(XB - 9 - x, x + 40, Math.abs(y + 3) - 6), Math.max(26 - x, x - 47, Math.abs(y - 22) - 8), Math.max(Math.abs(y - 2 + 0.05 * x) - 2.6, XB - 6 - x, x - 40)), zc(Math.min(26, x)) + 1 - z), [-70, -16, -62], [50, 40, -8], "nkGuide", 0.4, 3.4),
      PL, ...PS,
      { id: "drain", name: n("the drain in the neck", "颈部引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.8, args: { along: [[74, -60, 0], [62, -50, -4], [48, -40, -10], [26, -28, -13], [-4, -24, -13], [-34, -20, -16]] as V3[], mat: "clear" } },
    ],
    spots: { nerve: [6, -14, -10], nerve2: [30, -8, -10], tum: [-6, 2, -8], ramus: [32, 16, -13], ped: [6, -24, -13], ped2: [18, -28, -11], neckB: [14, -40, -13], bleed: [-20, -10, -14], bed: [0, -12, -24], a32: [-49, YH, zc(-49) + 6], stumpF: [-57, -6, -34], stumpC: [39, NECK + 3, -16] },
    lo: [-88, -72, -70], hi: [80, 66, 16], drape: { shape: "slot", w: 158, h: 128, z: -24 }, breathes: [0, 0, 0.2],
  };
}
const under0 = (x: number, y: number): number => top(x, y) - T - 3.4;
const smoothUp = (t: number): number => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };
const oval2 = (x: number, y: number, cx: number, cy: number, a: number, b: number): number => Math.hypot((x - cx) / a, (y - cy) / b) - 1;

/* ================ in the mouth ================ */
const bulge = ellipsoid([5, -17, 1], [21, 14, 9.4]), jawM = (): Jaw => jaw({ arch: "lower", at: 34.5, teeth: [31, 32, 33, 34, 35, 36], fold: 13.5, lip: 0.85, bulge, stand: { 36: { v: 0.8, tip: 6, w: 0.6 }, 35: { v: 0.3 } } });
const upper = (): Jaw => jaw({ arch: "upper", at: 24.5, teeth: [21, 22, 23, 24, 25, 26], fold: 15, lip: 0.8 });
const LIFT = 15.4, raise = (v: VolSpec): VolSpec => ({ ...v, id: `u-${v.id}`, solid: move(v.solid, [0, LIFT, 0]), lo: [v.lo[0], v.lo[1] + LIFT, v.lo[2]], hi: [v.hi[0], v.hi[1] + LIFT, v.hi[2]], still: true, critical: false, layers: v.layers.map((l) => (l.in ? { ...l, in: move(l.in, [0, LIFT, 0]) } : l)) });
function mouth(): FieldSpec {
  const j = jawM(), u = upper(), W = 58, low = mouthVols(j, { w: W, y: [-24, 13], z: [-15, 22], h: 0.42, gumH: 0.45, boneH: 0.6, teethH: 0.36 }), up = mouthVols(u, { w: W, y: [-12, 22], z: [-15, 18], h: 0.5, gumH: 0.5, boneH: 0.8, teethH: 0.36 }).filter((v) => v.id !== "bone").map(raise);
  const s0 = j.tooth(32).s, s1 = j.tooth(36).s + 6, path = Array.from({ length: 11 }, (_, i): V3 => j.face(j.gum, s0 + ((s1 - s0) * i) / 10, j.edge(s0 + ((s1 - s0) * i) / 10) - 1.4)), a = j.at(34, 0, 1), b = j.at(34, 0, 0), out: V3 = [a[0] - b[0], 0, a[2] - b[2]], L = Math.hypot(...out) || 1;
  return {
    ...seen(58, [0.6, 1.5, 0], 4),
    volumes: [...low.map((v) => (v.id === "gum" ? { ...v, critical: false } : v)), ...up, behind(j)],
    slits: [{ id: "sulcus", name: n("the cut in the gum sulcus", "口内龈沟切口"), path, out: [out[0] / L, 0, out[2] / L], depth: 3.6, max: 7, in: ["gum"], spring: 0.35, thread: "vicryl" }],
    props: [
      ownProp("pack", ["the throat pack", "咽部填塞纱条"], () => [P(bar(Array.from({ length: 40 }, (_, i): V3 => [-10 + 0.6 * i + 2 * Math.sin(i * 1.1), 9 + 1.6 * Math.sin(i * 0.7), 9 + 3 * Math.cos(i * 0.9)]), 1.3, { seg: 8, rings: 120 }), "nkLint")]),
    ],
    spots: { bulge: j.face(j.gum, j.tooth(35).s, -13), mid: [0, 6, 10] }, lo: [-32, -26, -16], hi: [34, 34, 24],
  };
}

/** The right side, whose teeth all stay: here the bite is held, since the left lower teeth behind 32 have gone with the tumour. */
function bite(): FieldSpec {
  const j = jaw({ arch: "lower", at: 44.5, teeth: [41, 42, 43, 44, 45, 46], fold: 13.5, lip: 0.85 }), u = jaw({ arch: "upper", at: 14.5, teeth: [11, 12, 13, 14, 15, 16], fold: 15, lip: 0.8 }), W = 58;
  const low = mouthVols(j, { w: W, y: [-24, 13], z: [-15, 22], h: 0.5, gumH: 0.5, boneH: 0.8, teethH: 0.36 }), up = mouthVols(u, { w: W, y: [-12, 22], z: [-15, 18], h: 0.5, gumH: 0.5, boneH: 0.8, teethH: 0.36 }).filter((v) => v.id !== "bone").map(raise);
  const wire = (id: number, J: Jaw, dy: number, v: number): V3 => { const t = J.tooth(id); let w = 9; while (w > 0 && t.solid(...t.out(0, v, w)) > 0.05) w -= 0.1; const p = t.out(0, v, w + 0.55); return [p[0], p[1] + dy, p[2]]; };
  const archBar = (J: Jaw, ids: number[], dy: number, v: number): V3[] => ids.map((i) => wire(i, J, dy, v)), lowB = archBar(j, [41, 42, 43, 44, 45, 46], 0, 2.4), upB = archBar(u, [11, 12, 13, 14, 15, 16], LIFT, 2.4);
  const loops = [1, 2, 3, 5].map((i): V3[] => { const p = lowB[i], q = upB[Math.min(i, upB.length - 1)]; return [[p[0] - 0.9, p[1], p[2] + 0.5], [q[0] - 0.9, q[1], q[2] + 0.7], [q[0] + 0.9, q[1] + 0.3, q[2] + 0.7], [p[0] + 0.9, p[1] - 0.2, p[2] + 0.5], [p[0] - 0.9, p[1], p[2] + 0.5]]; });
  return {
    ...seen(58, [-0.6, 1.5, 0], 4),
    volumes: [...low, ...up, behind(j)],
    props: [
      ownProp("bars", ["the arch bars", "上下颌牙弓夹板"], () => [P(join(bar(lowB, 0.62, { seg: 8, flat: 0.7, up: [0, 0, 1] }), bar(upB, 0.62, { seg: 8, flat: 0.7, up: [0, 0, 1] }), ...[...lowB, ...upB].map((p, i) => bar([[p[0], p[1], p[2]], [p[0], p[1] + (i < lowB.length ? -1.5 : 1.5), p[2] + 0.9]], 0.4, { seg: 6 }))), "nkSteel")]),
      ...loops.map((l, i): PropSpec => ownProp(`loop${i}`, ["a wire between the jaws", "颌间结扎钢丝"], () => [P(join(bar(l, 0.2, { seg: 6, rings: 60 }), bar([[l[0][0], l[0][1] + 3, l[0][2] + 0.3], [l[0][0] - 1.4, l[0][1] + 2.4, l[0][2] + 1.3]], 0.34, { seg: 6 })), "satin")])),
    ],
    spots: { mid: [0, 6, 10] }, lo: [-34, -26, -16], hi: [32, 34, 24],
  };
}
/** The left side at the end: the teeth behind 32 are gone, and the lining is drawn together over the new bone. */
function ridge(): FieldSpec {
  const j0 = jawM(), j = jaw({ arch: "lower", at: 34.5, teeth: [31, 32], fold: 13.5, lip: 0.85 }), u = upper(), W = 58, low = mouthVols(j, { w: W, y: [-24, 13], z: [-15, 22], h: 0.42, gumH: 0.45, boneH: 0.6, teethH: 0.36 }), up = mouthVols(u, { w: W, y: [-12, 22], z: [-15, 18], h: 0.5, gumH: 0.5, boneH: 0.8, teethH: 0.36 }).filter((v) => v.id !== "bone").map(raise);
  const s0 = j0.tooth(33).s, s1 = j0.tooth(36).s + 6, a = j.at(34, 0, 1), b = j.at(34, 0, 0), out: V3 = [a[0] - b[0], 0, a[2] - b[2]], L = Math.hypot(...out) || 1;
  const path = Array.from({ length: 11 }, (_, i): V3 => { const q = s0 + ((s1 - s0) * i) / 10; return j.face(j.gum, q, j.edge(q) - 3.8); });
  return {
    ...seen(58, [0.6, 1.5, 0], 4),
    volumes: [...low.map((v) => (v.id === "gum" ? { ...v, critical: false } : v)), ...up, behind(j)],
    slits: [{ id: "seam", name: n("the lining of the mouth over the new bone", "覆盖骨瓣的口内黏膜切口"), path, out: [out[0] / L, 0, out[2] / L], depth: 3.4, max: 5, in: ["gum"], spring: 0.35, open: true, thread: "vicryl" }],
    spots: { mid: [0, 6, 10] }, lo: [-32, -26, -16], hi: [34, 34, 24],
  };
}

/* ================ the leg ================ */
const legTop: Top = (x, y) => 46 * (Math.sqrt(Math.max(0, 1 - ((y + 2) / (58 - 0.06 * x)) ** 2)) - 1) - 0.0011 * x * x - 0.03 * x + 0.6 * Math.sin(x * 0.03);
const LX0 = -58, LX1 = 50, WED = -4, LC: V3 = [0, 0, -27], legBone = rough(beam([[-104, 0.5, -28.4], [0, 0, -27], [104, -0.5, -26]], 6.3, 5.6), 0.2, 7, 4), wedge = (x: number, y: number): number => Math.abs(x - WED) - 0.5 - 0.30 * (y + 6.4);
function leg(): FieldSpec {
  const TL = 9, skin = rough(under(legTop, 0, TL), 0.2, 10, 3), at = (x: number, y: number): V3 => [x, y, legTop(x, y)], line = [-88, -58, -28, 0, 28, 58, 84].map((x) => at(x, -1 + 0.6 * Math.sin(x * 0.05)));
  const roof: Sdf = (x, y, z) => z - legTop(x, y) + TL + 0.4, cu = grow(legBone, 2.6);
  const per = rough(both(union(tube([[-104, 14, -21], [0, 13, -20.5], [104, 9, -21]], 12.5), tube([[-104, 5, -17.5], [-20, 5, -18], [40, 5, -18.4], [104, 3, -20]], 7)), roof), 0.6, 9, 3), sol = rough(both(union(tube([[-104, -17, -24], [0, -17, -23], [104, -14, -26]], 13.4), tube([[-104, -7, -23], [104, -6, -23]], 5)), roof), 0.6, 9, 4);
  const deep = rough((x, y, z) => Math.max(z + 32 + 1.2 * fbm3(x / 16, y / 8, 2, 2) - 0.35 * Math.max(0, Math.abs(y) - 11), -62 - z), 0.4, 7, 5);
  const cuffL = cut(rough((x, y, z) => Math.max(legBone(x, y, z) - 2.4 - 0.7 * fbm3(x / 7, y / 5, z / 5, 2), 0.05 - legBone(x, y, z)), 0.3, 5, 6), (x) => Math.min(Math.abs(x - LX0) - 4.4, Math.abs(x - LX1) - 4.4, Math.abs(x - WED) - 7.4));
  const strip = cut(rough((x, y, z) => Math.max(legBone(x, y, z) - 2, 0.05 - legBone(x, y, z)), 0.2, 4, 7), grow(cuffL, 0.05));
  const flapOf: Sdf = (x) => Math.max(LX0 - x, x - LX1), saw = (id: string, name: [string, string], c: number, tilt = 0): MarginSpec => { const nr: V3 = [Math.cos(tilt), -Math.sin(tilt), 0], a: V3 = [c, 0, LC[2]]; return { id, in: "fibula", name: n(...name), region: (x, y) => Math.abs((x - c) * nr[0] + y * nr[1]) - 0.6, lo: [c - 7, -9, -36], hi: [c + 7, 9, -18], width: 1.2, plane: { at: a, n: nr }, along: across(legBone, a, [-nr[1], nr[0], 0], [0, 0, 1], [-9, 9], [-7, 7], 1.45) }; };
  const TA = 0.29, keep = cut(legBone, grow(flapOf, 0.6)), bent = 0.46, UP = 25, turnIt = (s: Sdf): Sdf => (x, y, z) => { const c = Math.cos(bent), q = Math.sin(bent), a = x - WED, b = y + 6.2; return s(WED + a * c + b * q, -6.2 - a * q + b * c, z); };
  const half1 = both(legBone, (x, y) => Math.max(LX0 + 0.6 - x, x - WED + 0.5 + 0.30 * (y + 6.4))), half2 = both(legBone, (x, y) => Math.max(WED + 0.5 + 0.30 * (y + 6.4) - x, x - LX1 + 0.6)), shaped = move(union(half1, turnIt(half2)), [0, 4, UP]), cuffS = move(union(both(cuffL, (x) => Math.max(LX0 + 5 - x, x - WED + 7)), turnIt(both(cuffL, (x) => Math.max(WED + 7 - x, x - LX1 + 5)))), [0, 4, UP]);
  const B: VolSpec["layers"] = [{ kind: "nk-bone", to: 1.9 }, { kind: "cancellous" }];
  const faceS = faceOf(shaped, 20, -20), c1 = Math.cos(bent), s1 = Math.sin(bent), dirY = shaped(WED + 30 * c1, -2.2 + 6.2 * c1 + 30 * s1, UP - 27) < 0 ? 1 : -1, plateAt = (a: number): V3 => { const p: [number, number] = a < 0 ? [WED + a, 4] : [WED + a * c1 + (dirY > 0 ? -6.2 * s1 : 6.2 * s1), -2.2 + 6.2 * c1 + dirY * a * s1]; return [p[0], p[1], faceS(p[0], p[1]) + 0.3]; };
  return {
    ...look(178, 166, [-2, -1, -20], 0.12),
    volumes: [
      { id: "skin", name: n("the skin of the outer side of the leg", "小腿外侧皮肤"), solid: skin, lo: [-124, -62, -60], hi: [124, 62, 4], h: 1.9, layers: [{ kind: "nk-skin", in: down(legTop, 1.8) }, { kind: "nk-dermis", in: down(legTop, 2.8) }, { kind: "nk-fat", in: down(legTop, 7.6) }, { kind: "nk-fascia" }] },
      { id: "per", name: n("the peroneal muscles", "腓骨长、短肌"), solid: cut(per, grow(cu, 0.2)), lo: [-108, -4, -36], hi: [108, 28, -8], h: 1.6, moves: 0.5, fibre: [1, 0.05, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => 3 * fbm3(x / 30, y / 4, z / 6, 2) - 0.8 }, { kind: "nk-masseter" }] },
      { id: "sol", name: n("soleus and the flexor of the great toe", "比目鱼肌与踇长屈肌"), solid: cut(sol, union(grow(union(cu, per), 0.2), tube([[-104, -10, -26], [0, -14, -25], [104, -13, -27]], 5.6))), lo: [-108, -34, -40], hi: [108, 2, -8], h: 1.6, moves: 0.5, fibre: [1, -0.08, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => 3 * fbm3(x / 26, y / 4, z / 6, 2) - 1.0 }, { kind: "nk-masseter" }] },
      { id: "deep", solid: cut(deep, grow(cu, 0.2)), lo: [-108, -36, -62], hi: [108, 36, -20], h: 2.1, still: true, moves: 0.2, fibre: [1, 0, 0], layers: [{ kind: "nk-film", in: (x, y, z) => 3 * fbm3(x / 22, y / 6, z / 6, 2) + 0.2 }, { kind: "nk-masseter" }] },
      { id: "fibula", name: n("the fibula", "腓骨"), solid: legBone, lo: [-108, -8, -36], hi: [108, 8, -19], h: 0.95, moves: 0, layers: B },
      { id: "cuffL", name: n("the muscle left on the bone", "保留的肌袖"), solid: cuffL, lo: [-108, -11, -39], hi: [108, 11, -17], h: 1.05, moves: 0.05, still: true, fibre: [1, 0, 0], layers: [{ kind: "nk-cuff" }] },
      { id: "strip", name: n("the periosteum where the bone is to be cut", "拟截骨处骨膜"), solid: strip, lo: [LX0 - 5, -9, -37], hi: [LX1 + 5, 9, -18], h: 0.95, moves: 0.05, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "ends", name: n("the ends of the fibula left in the leg", "残留腓骨两端"), hidden: true, solid: keep, lo: [-108, -8, -36], hi: [108, 8, -19], h: 0.95, moves: 0, layers: B },
      { id: "endCuff", name: n("the muscle left on the ends", "残端肌肉"), hidden: true, solid: cut(cuffL, grow(flapOf, 3)), lo: [-108, -11, -39], hi: [108, 11, -17], h: 1.05, moves: 0.05, still: true, fibre: [1, 0, 0], layers: [{ kind: "nk-cuff" }] },
      { id: "shaped", name: n("the shaped fibula", "塑形后的腓骨"), hidden: true, solid: shaped, lo: [LX0 - 1, -36, -12], hi: [LX1 + 4, 34, 7], h: 0.95, moves: 0, layers: B },
      { id: "cuffS", name: n("the muscle on the shaped fibula", "塑形后腓骨瓣肌袖"), hidden: true, solid: cuffS, lo: [LX0, -40, -15], hi: [LX1 + 4, 38, 9], h: 1.05, moves: 0.05, still: true, fibre: [1, 0, 0], layers: [{ kind: "nk-cuff" }] },
    ],
    tubes: [
      { id: "pa", name: n("the peroneal artery", "腓动脉"), kind: "nk-artery", pts: [[-104, -9, -27], [-70, -12.4, -23.4], [-40, -12.2, -23], [0, -12.6, -23.6], [40, -12.4, -24], [90, -12, -27]], r: 1.7, flow: "artery", critical: true, moves: 0.2 },
      { id: "pv", name: n("the peroneal vein", "腓静脉"), kind: "nk-vein", pts: [[-104, -13, -29], [-70, -16.6, -25.4], [-40, -16.2, -25.2], [0, -16.8, -25.6], [40, -16.6, -26], [90, -16, -29]], r: 2.1, flow: "vein", critical: true, moves: 0.2 },
      { id: "spn", name: n("the superficial peroneal nerve", "腓浅神经"), kind: "nk-nerve", pts: [[-104, 22, -10], [-40, 23, -10], [20, 21, -10.4], [104, 17, -13]].map(([x, y]): V3 => [x, y, legTop(x, y) - TL - 1.2]), r: 1.1, critical: true, moves: 0.6 },
    ],
    slits: [
      { id: "cut", name: n("the long cut on the outer side of the leg", "小腿外侧纵行切口"), path: line, out: [0, 0, 1], depth: TL + 3, max: 42, in: ["skin"], thread: "nylon" },
      { id: "plane", name: n("between the peroneal muscles and soleus", "腓骨肌与比目鱼肌之间"), path: [-90, -45, 0, 45, 88].map((x): V3 => [x, -2.6, legTop(x, -2.6) - TL - 0.6]), out: [0, 0, 1], depth: 13, max: 36, in: ["per", "sol"], thread: "vicryl" },
    ],
    regions: { strip: { in: "strip", region: () => -9, lo: [LX0 - 5, -9, -37], hi: [LX1 + 5, 9, -18], name: n("the bone at the lines of the cuts", "截骨线处骨面") } },
    margins: [saw("cD", ["the lower cut", "远端截骨"], LX1), saw("cP", ["the upper cut", "近端截骨"], LX0), saw("w1", ["the first side of the wedge", "楔形截骨第一刀"], WED - 1.4, TA), saw("w2", ["the second side of the wedge", "楔形截骨第二刀"], WED + 1.4, -TA)],
    props: [
      shellOver("guide", ["the shaping guide", "腓骨截骨塑形导板"], legBone, (x, y, z) => Math.max(LX0 - 8 - x, x - LX1 - 8, -26 - z, -4.6 - y, 1.5 - Math.abs(x - LX0), 1.5 - Math.abs(x - LX1), Math.abs(x - WED) < 9 ? 1.3 - Math.min(Math.abs((x - WED + 1.4) * Math.cos(TA) - y * Math.sin(TA)), Math.abs((x - WED - 1.4) * Math.cos(TA) + y * Math.sin(TA))) : -9, Math.min(...[-46, -26, 18, 38].map((c) => Math.hypot(x - c, y - 2))) < 1.6 ? 1 : -9), [-70, -9, -34], [62, 10, -14], "nkGuide", 2.7, 5.4),
      { id: "hold", name: n("a small plate over the bend", "塑形处小型钛板"), model: "nk-plate", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 4.4, args: { along: [-15, -9, -4, 4, 9, 15].map(plateAt), thick: 1.1, holes: [[0.09, 0, 0], [0.33, 0, 0], [0.67, 0, 0], [0.91, 0, 0]] as V3[], out: [0, 0, 1] } },
      { id: "legdrain", name: n("the drain in the leg", "小腿引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2, args: { along: [[104, -34, -14], [96, -22, -17], [80, -10, -24], [40, -6, -28], [-20, -6, -28], [-60, -4, -26]] as V3[], mat: "clear" } },
    ],
    spots: { ped: [-20, -13, -22], bone: [0, 0, -20], pedP: [-72, -13, -27], bed: [0, -4, -28], bleed: [20, 8, -20], nerve: [-10, 22, -14] },
    lo: [-104, -56, -60], hi: [104, 56, 12], drape: { shape: "slot", w: 196, h: 92, z: -30 }, breathes: [0, 0, 0],
  };
}

/* ================ under the microscope ================ */
const vessels = (): FieldSpec => micro({ size: 24, seed: 3, joins: [{ id: "ja", kind: "artery", y: 3.4, r: [1.35, 1.25], name: ["the artery: neck to flap", "动脉吻合口"] }, { id: "jv", kind: "vein", y: -3.4, r: [1.6, 1.75], name: ["the vein: flap to neck", "静脉吻合口"] }] });

const go = (t: Theatre, off: string[], on: string[]): void => { for (const i of off) t.field.show(i, false); for (const i of on) t.field.show(i); };
const flapIn = (t: Theatre): void => go(t, ["neojaw", "fartery", "fvein"], ["fibBody", "fibRam", "sleeve", "pedA", "pedV"]);
const plateGoals: Goal[] = [{ do: "place", prop: "plate", tol: 4, tool: "hand", say: n("Lay the plate bent on the printed model from stump to stump, clear of the vessels", "安放模型上预弯的重建钛板，确认不压迫血管蒂") }, ...[0, 6, 1, 5, 2, 3, 4].map((i, k) => driveIn(PS[i], i < 2 || i > 4 ? "stump" : i < 4 ? "fibBody" : "fibRam", k === 0 ? { say: n("Fix both stumps first, then the fibula with short screws", "先固定两侧残端，再以短螺钉固定腓骨段") } : {}))];
op({
  num: 15, field: neck, also: { mouth, bite, ridge, leg, vessels },
  steps: {
    "neck-approach": [
      { do: "cut", slit: "wound", to: 4, say: n("Cut from under the chin back along the crease below the jaw", "沿左侧颏下—下颌下作切口") }, { do: "seal" }, { do: "cut", slit: "wound", tool: "bovie", say: n("Through platysma", "切开颈阔肌") }, { do: "open", slit: "wound" },
      { do: "look", spots: ["nerve", "nerve2"], s: 0.9, say: n("Find the thin nerve to the lower lip, crossing the vessels, before anything is cut near it", "先找到跨越面血管浅面的面神经下颌缘支并予以保护") },
      { do: "clear", region: "masseter", tool: "elevator", share: 0.75, say: n("Lift the masseter off the ramus", "自下颌升支表面剥离咬肌") }, { do: "clear", region: "film", tool: "elevator", share: 0.7, say: n("Bare the swollen body of the jaw", "显露膨隆的下颌骨体部") }, { do: "seal", tool: "swab" },
      { do: "cut", in: "mouth", slit: "sulcus", say: n("In the mouth: cut in the gum sulcus along the necks of the teeth, down to bone, and join the two wounds", "口内沿牙颈部作龈沟切口，深达骨面，与颈部切口相通") }, { do: "seal", tool: "swab" },
    ],
    "fibula-harvest": [
      { do: "cut", in: "leg", slit: "cut", to: 6, say: n("The second team at the same time: a long cut on the outer side of the leg", "第二组同时进行：小腿外侧纵行切口") }, { do: "seal" }, { do: "cut", slit: "cut", tool: "bovie" }, { do: "open", slit: "cut" },
      { do: "cut", slit: "plane", tool: "scissors", say: n("Go in between the peroneal muscles and soleus", "经腓骨肌与比目鱼肌间隙进入") }, { do: "open", slit: "plane", say: n("Hold them apart: the fibula, with a thin sleeve of muscle left on it", "牵开肌肉显露腓骨，骨面保留薄层肌袖") },
      { do: "look", spots: ["ped"], s: 0.9, say: n("Its vessels run along its inner side. They stay joined for now", "血管蒂沿腓骨内侧走行，暂不离断") }, { do: "clear", region: "strip", tool: "elevator", share: 0.7, say: n("Bare the bone only at the lines to be cut", "仅剥离截骨线处骨膜") },
    ],
    resection: [
      { do: "place", in: "main", prop: "guideA", tol: 4, tool: "hand", say: n("Seat the front cutting guide", "安放前方截骨导板") }, { do: "place", prop: "guideB", tol: 4, tool: "hand", say: n("Seat the upper cutting guide", "安放髁突基底部截骨导板") },
      { do: "saw", margin: "cN", tool: "nk-fine-saw", share: 0.72, then: (t) => { t.toss("cN"); t.field.show("guideB", false); }, say: n("Cut across the neck of the joint", "于髁突基底部截骨") },
      { do: "saw", margin: "cA", tool: "nk-fine-saw", share: 0.7, then: (t) => t.toss("cA"), say: n("Behind 32: down to 5 mm below its apex", "32远中垂直截骨至根尖下5 mm") },
      { do: "saw", margin: "cH", tool: "nk-fine-saw", share: 0.7, then: (t) => t.toss("cH"), say: n("Then level, under 32: the tooth and the bone round it stay", "于32根尖下5 mm水平截骨，保留32及其基骨") },
      { do: "saw", margin: "cB", tool: "nk-fine-saw", share: 0.68, then: (t) => { t.toss("cB"); t.field.show("guideA", false); }, say: n("And out through the lower border", "再向下截断下缘") },
      { do: "clip", tube: "fartery", at: [0.53], kind: "clamp", say: n("Clamp the facial artery and vein low, and keep them long: they may take the flap's vessels", "低位夹闭并保留足够长度的面动、静脉，备作受区血管") }, { do: "clip", tube: "fvein", at: [0.5], kind: "clamp" }, { do: "clip", tube: "fartery", at: [0.67], kind: "tie", tool: "tie", of: n("the facial artery on the side of the jaw", "面动脉近颌骨侧") }, { do: "clip", tube: "fvein", at: [0.7], kind: "tie", tool: "tie", of: n("the facial vein on the side of the jaw", "面静脉近颌骨侧") }, { do: "divide", tube: "fartery", at: 0.6 }, { do: "divide", tube: "fvein", at: 0.6, then: (t) => { t.field.trim("fartery", 0.6, 1); t.field.trim("fvein", 0.6, 1); } },
      { do: "take", margin: "seg", tool: "hand", say: n("Lift the whole piece out", "完整取出肿瘤骨段，送病理"), then: (t) => { go(t, ["jaw", "film", "masseter", "gum"], ["stump"]); t.body.lose(60); } }, { do: "seal", tool: "swab" },
    ],
    "fibula-shaping": [
      { do: "place", in: "leg", prop: "guide", tol: 5, tool: "hand", say: n("The vessels still feed it. Set the shaping guide on the fibula", "血管蒂未断，腓骨血供仍在：安放截骨塑形导板") },
      { do: "saw", margin: "cD", tool: "nk-fine-saw", share: 0.72, then: (t) => t.toss("cD"), say: n("Cut through the guide: the lower end. Leave the rest of the lower fibula in place for the ankle", "经导板远端截骨，其远侧腓骨予以保留，以稳定踝关节") }, { do: "saw", margin: "cP", tool: "nk-fine-saw", share: 0.72, then: (t) => t.toss("cP"), say: n("The upper end, well below the nerve at the neck of the fibula", "近端截骨，远离腓骨颈处的腓总神经") },
      { do: "saw", margin: "w1", tool: "nk-fine-saw", share: 0.7, then: (t) => t.toss("w1"), say: n("And a wedge where the angle of the jaw will be", "于拟成下颌角处楔形截骨") }, { do: "saw", margin: "w2", tool: "nk-fine-saw", share: 0.7, then: (t) => { t.toss("w2"); go(t, ["guide", "fibula", "cuffL", "strip"], ["ends", "endCuff", "shaped", "cuffS"]); } },
      { do: "place", prop: "hold", tol: 4, tool: "forceps", say: n("Fold it to the planned angle and hold it with a small plate", "按设计角度对合成形并以小钛板固定") },
      { do: "press", label: n("Hold the peroneal artery shut for a trial: the foot stays pink and its pulses are felt", "暂时夹闭腓动脉：足部红润，足背及胫后动脉搏动可触及"), cue: "click" }, { do: "clip", tube: "pa", at: [0.20], kind: "tie", say: n("Only now: tie the artery, then the vein, high up", "塑形完成后再断蒂：高位结扎腓动脉、腓静脉") }, { do: "clip", tube: "pv", at: [0.20], kind: "tie" }, { do: "divide", tube: "pa", at: 0.25 },
      { do: "divide", tube: "pv", at: 0.25, say: n("The time without blood starts now", "记录缺血开始时间"), then: (t) => { for (const v of ["pa", "pv"]) t.field.trim(v, 0.25, 1); go(t, ["shaped", "cuffS", "hold"], []); } },
    ],
    inset: [
      { do: "place", in: "bite", prop: "bars", tol: 4, tool: "hand", say: n("Hold the bite on the teeth that are left: arch bars on both rows, right side", "于余留牙维持咬合：右侧上、下颌牙弓夹板就位") }, ...[0, 1, 2, 3].map((i): Goal => ({ do: "place", prop: `loop${i}`, tol: 3, tool: "forceps", ...(i ? {} : { say: n("Wire the two together", "颌间结扎，固定咬合关系") }) })),
      { do: "place", in: "main", prop: "neojaw", tol: 6, tool: "hand", say: n("Set the shaped flap in the gap, its vessels below and to the inner side", "将塑形腓骨瓣置入缺损区，血管蒂位于其内下方"), then: flapIn }, { do: "place", prop: "seat", tol: 5, tool: "hand", say: n("Check it with the repositioning guide", "以复位导板核对腓骨位置") },
      { do: "look", spots: ["ped", "ped2"], s: 0.9, say: n("The vessels lie straight: no twist, nothing pressing", "血管蒂走行顺直，无扭转、无受压"), then: (t) => t.field.show("seat", false) },
    ],
    fixation: [...plateGoals, { do: "press", label: n("Take the wires off the teeth and close the jaw: the bite is the same", "拆除颌间结扎，闭合检查：咬合关系保持不变"), cue: "click" }],
    anastomosis: [
      { do: "stitch", in: "vessels", slit: "ja", n: 8, say: n("Under the microscope: the artery first, eight stitches round", "显微镜下先行动脉端端吻合") }, { do: "stitch", slit: "jv", n: 8, say: n("Then the vein", "再行静脉吻合") },
      { do: "press", label: n("Clamps off: vein, then artery", "松开血管夹：先静脉后动脉"), cue: "click", then: undone("ja", "jv") }, { do: "look", spots: ["ja-out", "jv-out"], s: 1, say: n("Both fill at once and do not leak", "吻合口通畅、无漏血") },
      { do: "look", in: "main", spots: ["ped", "ped2", "neckB"], s: 0.8, say: n("The muscle on the fibula bleeds bright red: the flap is alive", "腓骨瓣肌袖渗血鲜红，血供良好") },
    ],
    closure: [
      { do: "wash", at: "bed", ml: 500 }, { do: "dry" }, { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("A drain in the neck, away from the joined vessels", "颈部放置引流管，避开吻合口") }, { do: "stitch", slit: "wound", n: 11, say: n("Close the neck in layers", "分层缝合颈部切口") },
      { do: "stitch", in: "ridge", slit: "seam", n: 7, say: n("Close the lining of the mouth over the new bone, watertight", "于骨瓣表面严密缝合口内黏膜") },
      { do: "thread", in: "leg", prop: "legdrain", route: "legdrain", to: 1, tool: "catheter", say: n("A drain in the leg", "小腿放置引流管") }, { do: "stitch", slit: "cut", n: 12, first: (t) => { const s = t.field.slit("plane"); s.want = 0; }, say: n("Close the leg in layers", "分层缝合小腿切口") },
      { do: "press", label: n("Take out the throat pack and record it", "取出咽部填塞纱条并记录"), cue: "click" },
    ],
  },
  hazards: { "marginal-branch": { hurts: ["marginal"] }, "twisted-pedicle": { hurts: ["pedA", "pedV", "pa", "pv"] } },
  synthetic: [
    "The line and length of the cut under the jaw and of the cut in the leg; the side of the donor leg (the record does not give it; the left leg is drawn).",
    "The shape of the swelling, the step in the front cut, and where it leaves the lower border. The record gives a level cut 5 mm below the apex of 32. It keeps 32, though its own examination calls 32 missing; both are left as printed.",
    "The order of the saw cuts, a fine saw for all of them, and the look of the printed guides.",
    "The facial artery and vein as the vessels that take the flap, each tied on the side of the jaw: the record does not say which vessels were used.",
    "One wedge in the fibula at the angle of the jaw, about 26 degrees in the leg picture, and the small plate that holds it.",
    "Ties high on the peroneal artery and vein, the artery first; before them, the trial of holding the artery shut while the foot is checked.",
    "How much of the fibula is left at each end, and taking the wires off the teeth once the plate is on: the record does not say when the bite was released.",
    "Arch bars and four wire loops for holding the bite, drawn on the right side, since the left lower teeth behind 32 leave with the piece.",
    "Seven screws in the plate: two in each stump, three in the fibula, and their order.",
    "End-to-end joins, artery first, eight stitches each; the record gives no order, number or kind of join.",
    "The drains' course, the water for washing, the number of stitches and the blood loss. No tourniquet is shown: the record names none.",
  ],
});
