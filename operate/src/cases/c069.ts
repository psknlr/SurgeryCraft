/** 069 · Out, mended on ice, and back: the last good kidney taken through a small low cut, its tumour followed on the bench into the branch vein, clipped and cut out in one with the thrombus, the bed sewn and tested, and the kidney joined to the vessels of the pelvis. */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, Curve, mad, mul, norm, smooth, type V3 } from "../core/vec.ts";
import { closeUp, dome, fan, front, laid, land, openEntry, patches, runOn, scope, slope, wave, cutIn, type PortAt } from "../fields/lap.ts";
import { froth, lay, mop } from "../fields/lap2.ts";
import { closeUpView, opened, packAt, spleenAt } from "../fields/organs.ts";
import { colon } from "../fields/parts.ts";
import { drawTight, renal, renalBed } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [22, 18], mm: 10, name: ["camera", "观察孔"] }, { at: [30, 74], mm: 5, name: ["left hand", "左手操作孔"] }, { at: [66, -6], mm: 12, name: ["right hand", "右手操作孔"] }, { at: [92, 44], mm: 5, name: ["assistant", "辅助孔"] },
];
/* ---------------- through the scope: head to the left, the patient's left side up the picture ---------------- */
const EYE: V3 = [4, -30, 92], TO: V3 = [0, 2, -38];
const L = renal({ at: [0, 12, -62], long: [-1, 0.02, 0.05], lat: [0.02, 1, 0.12], half: [52, 27, 21], seed: 3 });
const TL = L.at(40, 7, -1), TUML: Sdf = rough(blend(3, ellipsoid(TL, [11.4, 10.4, 10.4]), ellipsoid(add(TL, [-3, 2, 3]), [8, 8, 7.4])), 0.8, 6, 2);
const VEINL: V3[] = wave([[14, -66, -92], [10, -52, -80], [6, -38, -70], [4, -24, -63], [2, -10, -62]], 0.6, 3), ARTL: V3[] = wave([[-14, -66, -98], [-13, -50, -86], [-10, -34, -76], [-6, -18, -68], [-2, -8, -66]], 0.8, 5), URL: V3[] = wave([[10, -8, -64], [26, -16, -62], [50, -22, -62], [78, -26, -66], [112, -34, -78]], 1.2, 6), GONL: V3[] = [[9, -44, -73], [26, -42, -72], [54, -42, -72], [84, -46, -76], [116, -54, -86]];
function flankIn(): FieldSpec {
  const w = dome({ c: [0, 4, 8], r: [136, 90, 116], lo: [-128, -88, -112], hi: [128, 96, 66], h: 3.3, thick: 8, still: true }), kid = blend(2, L.body, TUML), vessels = union(tube(VEINL, 6.6), tube(ARTL, 3.4), tube(URL, 2.6), tube(GONL, 2.2));
  const psoas = rough(blend(10, capsule([-126, -30, -112], [126, -36, -104], 24), capsule([-126, 22, -110], [126, 24, -104], 27)), 1.2, 20, 3), col = colon([[-118, -14, -70], [-80, -50, -48], [-36, -70, -40], [14, -76, -40], [64, -70, -42], [122, -56, -58]], 15, 6);
  const adrenal = rough(blend(3, ellipsoid([-52, -22, -64], [17, 7.5, 5.5]), ellipsoid([-38, -30, -65], [9, 6, 4.6]), ellipsoid([-63, -15, -66], [8, 6, 4.6])), 1, 5, 2), sp = spleenAt([-104, 48, -52], 0.82);
  const outer = rough(blend(9, grow(kid, 6), ellipsoid([44, 10, -68], [36, 25, 18]), ellipsoid([-46, -16, -68], [26, 17, 12])), 3, 15, 8), hilar = rough(blend(6, tube(VEINL.slice(1), 11), tube(ARTL.slice(1), 9), tube([[8, -12, -60], [40, -22, -60], [70, -26, -64]], 8)), 2.4, 9, 4), solidFat = (s: Sdf, more: Sdf[]): Sdf => cut(rough(s, 1.3, 6, 3), union(grow(kid, 0.5), grow(vessels, 0.5), grow(adrenal, 0.4), grow(psoas, -0.4), ...more));
  const low = [-112, -76, -38, 0, 38, 76, 114].map((x): V3 => [x, -54 - 0.0006 * x * x, -28 - 0.0016 * x * x]), mid = [-112, -76, -38, 0, 38, 76, 114].map((x): V3 => [x, 6, -19 - 0.0024 * x * x]), high = [-112, -76, -38, 0, 38, 76, 114].map((x): V3 => [x, 62 - 0.0012 * x * x, -32 - 0.0014 * x * x]), sheet = cut(blend(2, fan(low, mid, 2.7, 4, { lumps: 0.5, seed: 4 }), fan(mid, high, 2.7, 4, { lumps: 0.5, seed: 7 })), union(grow(col.solid, -1), grow(w.solid, -3)));
  const line = [-70, -46, -22, 4, 30, 54, 76].map((x): V3 => land(sheet, [x, 22 + 0.001 * x * x, 40], [0, 0, -1]));
  return {
    ...scope(EYE, TO, 124, [0, -0.93, 0.36]),
    volumes: [
      { ...w.spec, name: n("the side wall", "侧腹壁"), layers: [{ kind: "fatVeil", in: patches(20, 0.2, 3) }, { kind: "muscle" }] }, { id: "psoas", name: n("the psoas and the muscle beside it", "腰大肌与腰方肌"), solid: psoas, lo: [-128, -62, -140], hi: [128, 56, -76], h: 2.9, still: true, fibre: [1, 0.05, 0], critical: true, layers: [{ kind: "fatVeil", in: patches(16, 0.2, 6) }, { kind: "sheathing", in: (_x, y) => Math.abs(y + 8) - 5 }, { kind: "muscle" }] },
      { id: "colon", name: n("the descending colon, falling to the midline", "降结肠（向中线翻下）"), solid: col.solid, lo: [-128, -100, -90], hi: [128, 6, -18], h: 2.4, still: true, critical: true, layers: [{ kind: "taenia", in: col.taenia }, { kind: "serosa" }] }, { id: "spleen", name: n("the spleen", "脾脏"), solid: cut(sp, grow(outer, 1)), lo: [-128, 8, -100], hi: [-66, 92, -14], h: 2.4, still: true, critical: true, layers: [{ kind: "spleen" }] },
      { id: "kidney", name: n("the left kidney, tumour at its upper pole", "左肾及上极肿瘤"), solid: kid, lo: [-66, -20, -90], hi: [58, 46, -26], h: 1.6, moves: 0.4, critical: true, still: true, layers: [{ kind: "renalMass", in: grow(TUML, 0.3) }, ...L.layers] },
      { id: "adrenal", name: n("the left adrenal", "左肾上腺"), solid: adrenal, lo: [-76, -40, -76], hi: [-24, -4, -54], h: 1.1, moves: 0.4, layers: [{ kind: "sc-suprarenal" }] },
      { id: "fat", name: n("the fat over the kidney", "肾周脂肪"), solid: solidFat(outer, [grow(hilar, 0.3)]), lo: [-86, -38, -94], hi: [88, 56, -18], h: 1.8, moves: 0.5, loose: true, layers: [{ kind: "perirenal" }] },
      { id: "hilar", name: n("the tissue round the renal pedicle", "肾蒂周围组织"), solid: solidFat(hilar, []), lo: [-34, -66, -100], hi: [82, 6, -44], h: 1.4, moves: 0.5, loose: true, layers: [{ kind: "nodes", in: (x, y, z) => 4 * noise3(x / 10, y / 10, z / 10) - 0.4 }, { kind: "perirenal" }] },
      { id: "sheet", name: n("the peritoneum beside the colon", "结肠旁侧腹膜"), solid: sheet, lo: [-118, -62, -72], hi: [118, 66, -10], h: 1.7, layers: [{ kind: "fatVeil", in: patches(17, 0.12, 3) }, { kind: "thinPeritoneum" }] },
    ],
    tubes: [
      { id: "vein", name: n("the left renal vein", "左肾静脉"), kind: "bigVein", pts: VEINL, r: 6, flow: "vein", critical: true }, { id: "artery", name: n("the left renal artery", "左肾动脉"), kind: "bigArtery", pts: ARTL, r: 3.2, flow: "artery", critical: true }, { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: URL, r: 2.5, flow: "urine", critical: true }, { id: "gonadal", name: n("the left gonadal vein", "左性腺静脉"), kind: "bigVein", pts: GONL, r: 1.9, flow: "vein" },
    ],
    slits: [{ id: "toldt", name: n("the peritoneum along the outer side of the colon", "结肠外侧腹膜（Toldt线）"), path: line, out: [0, -0.1, 1], depth: 6, max: 52, in: ["sheet"], spring: 0.15 }],
    regions: { fat: { in: "fat", region: (_x, _y, z) => -66 - z, lo: [-80, -34, -66], hi: [80, 52, -18], name: n("the fat over the kidney and the adrenal", "肾及肾上腺表面脂肪") }, hilar: { in: "hilar", region: (_x, y, z) => Math.max(-84 - z, -56 - y), lo: [-32, -58, -84], hi: [80, 4, -44], name: n("the tissue round the renal vessels and the ureter", "肾血管及输尿管周围组织") } },
    margins: [["kidney", [0, 12, -62]], ["adrenal", [-50, -22, -64]], ["fat", [44, 20, -66]]].map(([id, at]) => ({ id: `all-${id as string}`, in: id as string, region: () => -9, lo: [0, 0, 0] as V3, hi: [1, 1, 1] as V3, along: [at as V3], name: n("the kidney and the adrenal, in one", "左肾及肾上腺") })),
    spots: { tumour: add(TL, [0, 0, 11]), pedicle: VEINL[3], psoasAt: [40, 34, -76] }, lo: [-118, -84, -108], hi: [118, 88, 40], breathes: [-0.8, 0.2, 0.3],
  };
}
/* ---------------- on the bench ---------------- */
const B = renal({ at: [2, 6, -6], long: [-1, 0.03, 0.04], lat: [0.03, 1, 0.05], half: [53, 28, 21], seed: 3, cold: true }), TB = B.at(40, 8, -1), TUMB: Sdf = rough(blend(3, ellipsoid(TB, [11.4, 10.4, 10.4]), ellipsoid(add(TB, [-3, 2, 3]), [8, 8, 7.4])), 0.8, 6, 2);
const V0: V3[] = [[2, -14, -3], [6, -28, 1], [10, -44, -4], [12, -58, -12]], V1: V3[] = [[2, -14, -3], [-10, -8, -2], [-22, -4, -2], [-34, 4, -1]], V2: V3[] = [[2, -14, -3], [14, -8, -4], [26, -6, -6]], A0: V3[] = [[-2, -14, -9], [-8, -30, -8], [-12, -46, -10], [-14, -56, -14]], U0: V3[] = [[10, -14, -9], [28, -26, -6], [52, -36, -8], [76, -44, -12], [92, -40, -16]];
const iceBed = (keep: Sdf, h: number): VolSpec => ({ id: "ice", name: n("the crushed ice", "碎冰"), solid: cut((x, y, z) => { const r = ((Math.abs(x) / 108) ** 2.6 + (Math.abs(y) / 74) ** 2.6) ** (1 / 2.6); return Math.max((z + 13 - 13 * smooth(0.55, 0.98, r) + 6 * fbm3(x / 15, y / 15, 3, 2) + 2.2 * Math.abs(noise3(x / 3.8, y / 3.8, z / 3.8))) * 0.8, (r - 1) * 74, -34 - z); }, grow(keep, 0.4)), lo: [-110, -76, -34], hi: [110, 76, 6], h, still: true, moves: 0, layers: [{ kind: "sc-slush" }] });
const basin: PropSpec = { id: "basin", name: n("the basin", "无菌盆"), model: "sc-basin", at: [0, 0, 3], up: [0, 1, 0], size: 109, args: { ry: 75 }, shown: true };
const coldView = (size: number, see: number, at: V3): Pick<FieldSpec, "view" | "size" | "camera" | "drape" | "breathes" | "pulses"> => ({ ...closeUpView(size, see, at, 0.24), breathes: [0, 0, 0], pulses: 0 });
const cloth: VolSpec = { id: "cloth", name: n("the drape on the back table", "修肾台无菌巾"), solid: (x, y, z) => z + 34 + 1.6 * fbm3(x / 40, y / 30, 2, 2), lo: [-190, -130, -46], hi: [190, 130, -26], h: 4.4, still: true, moves: 0, layers: [{ kind: "sc-towel" }] };
function bench(): FieldSpec {
  const kid = blend(2, B.body, TUMB), pipes = union(tube(V0, 6.4), tube(V1, 4), tube(V2, 3.6), tube(A0, 3.4), tube(U0, 2.6)), adrenal = rough(blend(3, ellipsoid([-52, -20, 0], [17, 8, 5.5]), ellipsoid([-40, -28, -1], [9, 6.5, 4.6]), ellipsoid([-63, -13, -2], [8, 6.5, 4.6])), 1, 5, 2), lie = union(kid, pipes);
  const fatS = cut(rough(rough(blend(6, tube([[-30, -26, -2], [-8, -26, 2], [12, -32, 0], [40, -30, -5], [66, -36, -8]], 11), ellipsoid([44, -4, 4], [22, 14, 12]), ellipsoid([-18, 18, 9], [24, 14, 11]), ellipsoid([18, 22, 6], [22, 13, 10])), 5.5, 12, 5), 1.8, 5, 2), union(grow(kid, 0.4), grow(pipes, 0.4), grow(adrenal, 0.3)));
  const warm: VolSpec["layers"] = [{ kind: "renalMass", in: grow(TUMB, 0.3) }, { kind: "sc-dusk", to: 1.4 }, { kind: "sc-cortex" }], pale: VolSpec["layers"] = [{ kind: "sc-coldmass", in: grow(TUMB, 0.3) }, ...B.layers], bx: { lo: V3; hi: V3 } = { lo: [-64, -26, -32], hi: [62, 42, 28] }, t = (id: string, name: [string, string], kind: string, pts: V3[], r: number): TubeSpec => ({ id, name: n(...name), kind, pts, r, moves: 0.3 });
  return {
    ...coldView(150, 152, [0, -4, -6]),
    volumes: [
      cloth, iceBed(union(lie, both(fatS, (x) => x - 80)), 2.1),
      { id: "warm", name: n("the kidney, still dusky with blood", "灌注前的肾脏"), solid: kid, ...bx, h: 1.5, moves: 0.3, still: true, critical: true, layers: warm }, { id: "kidney", name: n("the kidney, washed pale", "灌注后的肾脏"), solid: kid, ...bx, h: 1.3, moves: 0.3, still: true, hidden: true, critical: true, layers: pale },
      { id: "fat", name: n("the fat round kidney and ureter", "肾周及输尿管周围脂肪"), solid: fatS, lo: [-50, -52, -22], hi: [84, 40, 26], h: 1.35, moves: 0.4, loose: true, layers: [{ kind: "perirenal" }] }, { id: "adrenal", name: n("the adrenal", "左肾上腺"), solid: adrenal, lo: [-76, -40, -12], hi: [-26, -2, 10], h: 1, moves: 0.4, layers: [{ kind: "sc-suprarenal" }] },
    ],
    tubes: [t("vein", ["the renal vein", "肾静脉主干"], "sc-coldvein", V0, 6), t("v1", ["the vein branch to the upper pole", "上极静脉属支"], "sc-coldvein", V1, 3.7), t("v2", ["the vein branch to the lower part", "下部静脉属支"], "sc-coldvein", V2, 3.3), t("artery", ["the renal artery", "肾动脉"], "sc-coldartery", A0, 3), t("ureter", ["the ureter", "输尿管"], "ureter", U0, 2.4)],
    regions: { fat: { in: "fat", region: () => -9, lo: [-50, -52, -22], hi: [84, 40, 26], name: n("the fat round the kidney, the ureter and in the hilum", "肾周、输尿管周围及肾门脂肪") } },
    margins: [{ id: "adrenal", in: "adrenal", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-50, -20, 0]], name: n("the adrenal", "肾上腺") }],
    props: [basin, { id: "cannula", name: n("the cannula in the renal artery", "肾动脉灌注管"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.6, args: { along: [[-12, -45, -9.6], [-14, -55, -12], [-20, -68, 2], [-40, -84, 14], [-80, -96, 10], [-140, -100, 4]] as V3[], mat: "clear" } }],
    spots: { inlet: [-13, -52, -11], tumour: add(TB, [0, 0, 11]), veins: [-10, -8, 2], outlet: [12, -57, -10] }, lo: [-112, -78, -34], hi: [112, 78, 50],
  };
}
/* ---------------- where the tumour goes into the vein, close to ---------------- */
const BR: V3[] = [[-30, 6, -22], [-15, 4, -21.5], [0, 1, -22], [16, -4, -23.5], [32, -9, -27], [54, -17, -34]], BC = new Curve(BR, 10), TK: V3 = [-35, 8, -13];
function root(): FieldSpec {
  const face: Sdf = (x, y, z) => Math.max((z + 11 + 0.0048 * (y + 2) ** 2 + 0.0022 * (x - 14) ** 2 - 0.9 * noise3(x / 24, y / 24, 3)) * 0.92, -z - 54), mass = rough(blend(3, ellipsoid(TK, [12, 11, 10.6]), ellipsoid(add(TK, [3, -2, 3]), [8.4, 8.2, 7.8])), 0.8, 6, 4), tail = blend(3, mass, rough(tube([[-26, 7, -20], ...BR.slice(1, 3), [6, -0.4, -22.6]], (u) => 4.6 - 1.0 * u), 0.5, 3, 2)), vr = (u: number): number => 4.5 - 0.7 * u, ves = tube(BR, vr);
  const K = cut(cut(face, grow(mass, 2.4), 2), grow(ves, 0.35)), line = [-19, -10, 0, 10, 20, 31].map((x): V3 => { const u = BC.nearest([x, 0 - 0.3 * x, -23]).u, y = BC.at(u)[1]; let z = 0; while (K(x, y, z) > 0) z -= 0.15; return [x, y, z]; });
  return {
    ...coldView(92, 74, [2, 0, -14]),
    volumes: [
      { id: "ice", name: n("the crushed ice", "碎冰"), solid: (x, y, z) => (z + 42 - 0.0055 * (x * x + y * y) + 6 * noise3(x / 11, y / 11, 4) + 2.6 * Math.abs(noise3(x / 3.6, y / 3.6, z / 3.6))) * 0.72, lo: [-100, -70, -56], hi: [100, 70, 0], h: 2.3, still: true, moves: 0, layers: [{ kind: "sc-slush" }] },
      { id: "kidney", name: n("the kidney", "肾实质"), solid: K, lo: [-66, -48, -48], hi: [78, 50, -4], h: 1.1, moves: 0.5, layers: [{ kind: "sc-coldkidney", in: (x, y, z) => -face(x, y, z) - 1.5 }, { kind: "sc-coldpyramid", in: (x, y, z) => Math.max(9 - Math.hypot(x + 8, y - 8, z + 26) + 3 * noise3(x / 5, y / 5, z / 5), Math.hypot(x + 8, y - 8, z + 26) - 21, 3 * Math.sin(Math.atan2(y - 8, x + 8) * 6)) }, { kind: "sc-coldcortex" }] },
      { id: "mass", name: n("the tumour with the thrombus that leaves it", "肿瘤及其延续的瘤栓"), solid: mass, lo: [-66, -20, -34], hi: [-4, 36, 16], h: 0.95, moves: 0.5, critical: true, layers: [{ kind: "sc-coldmass" }] },
    ],
    tubes: [{ id: "branch", name: n("the vein branch, stretched by the thrombus", "被瘤栓撑大的静脉属支"), kind: "sc-coldvein", pts: BR, r: vr, moves: 0.5 }, { id: "clot", name: n("the thrombus in the vein", "静脉内瘤栓"), kind: "sc-thrombus", pts: [BC.at(0.1), BC.at(0.2), BC.at(0.32), BC.at(0.46), BC.at(0.625)], r: (u) => 4.0 * Math.sqrt(Math.max(0.05, 1 - Math.max(0, u * 1.25 - 0.3) ** 2)), moves: 0.5, hidden: true }],
    slits: [{ id: "along", name: n("the kidney over the vein branch", "沿静脉属支走行的肾实质"), path: line, out: [0, 0, 1], depth: 9, max: 12, in: ["kidney"], spring: 0.1 }],
    margins: [{ id: "mass", in: "mass", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [TK], name: n("the tumour and the thrombus, in one piece", "肿瘤及瘤栓（整块）") }],
    props: [{ id: "lock", name: n("the Hem-o-lok clip, on the side of the hilum", "Hem-o-lok夹（肾门侧）"), model: "lock-clip", at: add(BC.at(0.68), [0, 0, 3.4]), dir: [0, 0, 1], up: norm([0.33, 1, 0]).map((v) => v) as V3, size: 11 }],
    spots: { neck: add(BC.at(0.2), [0, 0, 5]), tip: add(BC.at(0.5), [0, 0, 5]), hilum: add(BC.at(0.7), [0, 0, 5]) }, lo: [-88, -62, -48], hi: [88, 62, 26],
  };
}
/** The whole tumour on ice, for the way round its false capsule. */
function peel(): FieldSpec {
  const f = bench(), kid = f.volumes.find((v) => v.id === "kidney")!, box = { lo: add(TB, [-17, -16, -15]), hi: add(TB, [17, 16, 18]) };
  f.volumes = f.volumes.filter((v) => !["warm", "fat", "adrenal"].includes(v.id)).map((v) => (v.id === "ice" ? iceBed(union(blend(2, B.body, TUMB), tube(V0, 6.4), tube(A0, 3.4), tube(U0, 2.6)), 2.2) : v)); kid.hidden = false; kid.critical = false; kid.h = 1.15;
  f.margins = [{ id: "mass", in: "kidney", region: grow(TUMB, 0.6), ...box, width: 2.2, name: n("the tumour, along its false capsule", "肿瘤假包膜平面") }]; f.regions = {}; f.props = [basin];
  return { ...f, ...coldView(118, 104, [-16, 2, 0]) };
}
/* ---------------- the bed on the bench ---------------- */
const bed = (): FieldSpec => { const f = renalBed({ long: 48, wide: 34, deep: 16, cold: true, round: "ice", see: 82, calyx: { r: [7.5, 4, 3.8], at: [5, 1, -28] }, stumps: [[[-15, 3, 0], "artery"], [[14, 7, 0], "vein"], [[-10, -9, 0], "vein"]] }); f.pulses = 0; for (const t of f.tubes ?? []) { t.flow = undefined; t.kind = t.kind === "bigVein" ? "sc-coldvein" : "sc-coldartery"; } return f; };
/* ---------------- in the left side of the pelvis: head up, the patient's left at the right ---------------- */
const fine = (q: V3[]): V3[] => { const c = new Curve(q, 8); return Array.from({ length: 25 }, (_, i) => c.at(i / 24)); };
const EIA: V3[] = fine(wave([[-52, 134, -84], [-34, 54, -74], [-22, 14, -66], [-8, -26, -60], [8, -64, -54], [22, -132, -54]], 0.9, 3)), EIV: V3[] = fine(wave([[-72, 134, -90], [-50, 54, -81], [-37, 14, -73], [-22, -26, -67], [-5, -64, -60], [9, -132, -60]], 0.8, 6)), GC: V3 = [44, 26, -56];
const G = renal({ at: GC, long: [0.16, 1, 0.05], lat: [1, -0.16, 0.12], half: [48, 27, 21], seed: 3, lumps: [] }), GA0 = new Curve(EIA, 8).at(0.5), GV0 = new Curve(EIV, 8).at(0.62), GAP: V3[] = [add(GA0, [2.4, 0, 2.4]), add(GA0, [9, 6, 7]), [6, 22, -52], [20, 27, -54]], GVP: V3[] = [add(GV0, [2, 0, 4]), add(GV0, [12, 8, 9]), [8, 2, -50], [20, 16, -52]], GU: V3[] = [[20, 10, -58], [16, -12, -50], [10, -36, -44], [2, -56, -42], [-9, -67, -42]];
function graft(): FieldSpec {
  const f = opened({ w: 176, h: 206, size: 150, see: 214, target: [2, -2, -34], blades: [[20, 40, 34], [-20, 40, 34], [160, 40, 34], [200, 40, 34]], fat: 18 }), ridge = capsule([34, 130, -118], [56, -130, -104], 34), pso: Sdf = blend(18, rough(ridge, 1.4, 18, 3), (x, y, z) => (z + 97 - 22 * smooth(50, 104, Math.abs(x)) - 16 * smooth(70, 120, Math.abs(y)) + 3 * fbm3(x / 26, y / 24, 3, 2) + 0.9 * noise3(x / 7, y / 7, z / 7)) * 0.85), blad = rough(ellipsoid([-34, -92, -66], [38, 26, 24]), 0.9, 12, 2), lines = union(tube(EIA, 5.4), tube(EIV, 7)), kid = G.body;
  const over = cut(rough(blend(7, tube(EIA.slice(4, 22), 9.5), tube(EIV.slice(4, 22), 10.5)), 2, 8, 5), union(grow(lines, 0.3), grow(pso, -0.5))), seamAt = (c: V3, dir: V3, r: number): V3[] => { const d = norm(dir), s = norm([-d[1], d[0], 0]); return [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => mad(mad(c, s, 0), d, k * r)).map((q, i): V3 => add(q, [0, 0, 1.3 + 1.4 * (1 - ((i - 2.5) / 2.5) ** 2)])); };
  const dA = norm(add(EIA[14], mul(EIA[12], -1))), dV = norm(add(EIV[16], mul(EIV[14], -1)));
  const cuff = blend(1.4, tube(EIA.slice(10, 16), 5.2), tube(GAP.slice(0, 2), 3.5)), cuffV = blend(1.8, tube(EIV.slice(12, 19), 6.8), tube(GVP.slice(0, 2), 5.4)), ringA = seamAt(add(GA0, [2.6, 0.6, 3.4]), dA, 5).map((q) => land(cuff, add(q, [0, 0, 14]), [0, 0, -1])), ringV = seamAt(add(GV0, [2.4, 0.6, 5]), dV, 7).map((q) => land(cuffV, add(q, [0, 0, 16]), [0, 0, -1]));
  const seamline = [-16, -10, -4, 2, 8, 14].map((k): V3 => { let q = G.at(28 + k * 0.3, k, -34); for (let i = 0; i < 160 && kid(...q) > 0; i++) q = add(q, [0, 0, -0.2]); return add(q, [0, 0, 0.4]); }), t = (id: string, name: [string, string], kind: string, pts: V3[], r: number, flow: TubeSpec["flow"], hidden = false): TubeSpec => ({ id, name: n(...name), kind, pts, r, flow, hidden, moves: 0.3, critical: !hidden });
  const bx: { lo: V3; hi: V3 } = { lo: [4, -34, -84], hi: [84, 86, -28] }, about = (c: V3, r: number): [V3, V3] => [add(c, [-r, -r, -r]), add(c, [r, r, r])], tip = GU[4];
  const v = (id: string, name: [string, string], solid: Sdf, kind: string, lo: V3, hi: V3, h: number, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid, lo, hi, h, layers: [{ kind }], ...more });
  return {
    ...f,
    volumes: [
      f.wall, v("bed", ["the iliac fossa", "左髂窝"], cut(pso, grow(blad, -1)), "muscle", [-112, -128, -118], [112, 128, -52], 2.8, { still: true, moves: 0.2, fibre: [0.1, 1, 0], layers: [{ kind: "muscle", in: (x, y, z) => Math.max(ridge(x, y, z) - 1.5, Math.abs(x - 50 + 0.09 * y) - 21 - 5 * noise3(x / 14, y / 18, 2), -patches(26, 0.16, 8)(x, y, z)) }, { kind: "lining", in: patches(30, -0.05, 6) }, { kind: "retrofat" }] }),
      v("bladder", ["the bladder", "膀胱"], blad, "bladder", [-76, -122, -94], [8, -62, -38], 1.7, { still: true, moves: 0.3, critical: true }), v("over", ["the tissue over the iliac vessels", "髂血管表面组织"], over, "nodes", [-72, -70, -100], [24, 70, -44], 1.5, { loose: true, layers: [{ kind: "nodes", in: (x, y, z) => 4 * noise3(x / 10, y / 10, z / 10) + 0.6 }, { kind: "retrofat" }] }),
      v("cold", ["the kidney, cold and pale", "低温苍白的移植肾"], kid, "sc-coldkidney", bx.lo, bx.hi, 1.5, { hidden: true, still: true, critical: true }), v("cuffV", ["the end of the renal vein on the iliac vein", "对合于髂外静脉的肾静脉断端"], cuffV, "bigVein", ...about(add(GV0, [4, 2, 3]), 19), 0.75, { hidden: true, moves: 0.2, layers: [{ kind: "sc-coldvein", in: tube([GVP[0], GVP[1], add(GVP[1], [6, 4, 5])], (u) => 5.9 - 3 * Math.max(0, 0.25 - u)) }, { kind: "bigVein" }] }), v("cuffA", ["the end of the renal artery on the iliac artery", "对合于髂外动脉的肾动脉断端"], cuff, "bigArtery", ...about(add(GA0, [3, 1, 2]), 14), 0.6, { hidden: true, moves: 0.2 }),
      v("warm", ["the kidney, pink again", "恢复血流的移植肾"], kid, "kidney", bx.lo, bx.hi, 1.5, { hidden: true, still: true, critical: true, layers: G.layers }),
    ],
    tubes: [
      t("eia", ["the left external iliac artery", "左髂外动脉"], "bigArtery", EIA, 4.8, "artery"), t("eiv", ["the left external iliac vein", "左髂外静脉"], "bigVein", EIV, 6.2, "vein"), t("gvc", ["the renal vein", "移植肾静脉"], "sc-coldvein", GVP, 5, undefined, true), t("gac", ["the renal artery", "移植肾动脉"], "sc-coldartery", GAP, 3, undefined, true), t("gvw", ["the renal vein", "移植肾静脉"], "bigVein", GVP, 5.7, "vein", true), t("gaw", ["the renal artery", "移植肾动脉"], "bigArtery", GAP, 3.6, "artery", true), t("gu", ["the ureter", "移植肾输尿管"], "ureter", GU, 2.4, undefined, true),
    ],
    slits: [{ id: "vjoin", name: n("the renal vein on the iliac vein, end to side", "肾静脉与髂外静脉端侧吻合"), path: ringV, out: [0, 0, 1], depth: 2.2, max: 2.6, in: ["cuffV"], open: true, thread: "prolene" }, { id: "ajoin", name: n("the renal artery on the iliac artery, end to side", "肾动脉与髂外动脉端侧吻合"), path: ringA, out: [0, 0, 1], depth: 2, max: 2, in: ["cuffA"], open: true, thread: "prolene" }, { id: "ujoin", name: n("the ureter into the dome of the bladder", "输尿管膀胱吻合"), path: [-8, -4, 0, 4, 8].map((k): V3 => land(blad, add(tip, [k * 0.95 - 9, k * 0.4 - 6, 40]), [0, 0, -1])), out: [0, 0, 1], depth: 4, max: 4.5, in: ["bladder"], spring: 0.1, thread: "vicryl" }],
    regions: { over: { in: "over", region: () => -9, lo: [-74, -72, -100], hi: [26, 72, -44], name: n("the tissue over the iliac artery and vein", "髂外动静脉表面组织") } },
    props: [
      ...f.gear, packAt("bowel", [-62, 40, -62], 96, 32, { dir: [0.5, 0, 0.86], up: [0.86, 0, -0.5], bow: 12, seed: 4 }), { id: "wrap", name: n("the kidney, in an ice pack", "冰屑纱布包裹的肾脏"), model: "pack", at: [46, 24, -28], dir: [0, 0, 1], up: [0.2, 1, 0], size: 62, args: { height: 44, bow: 8, seed: 6 } },
      ...([["ka1", EIA, 0.36, 24], ["ka2", EIA, 0.64, 24], ["kv1", EIV, 0.44, 30], ["kv2", EIV, 0.8, 30]] as [string, V3[], number, number][]).map(([id, c, u, s]): PropSpec => ({ id, name: n("a vessel clamp", "血管阻断钳"), model: "bulldog", at: add(new Curve(c, 8).at(u), [0, 0, s * 0.19]), dir: [-0.1, 0, 1], up: [-0.94, -0.34, 0], size: s })),
      laid("scar", ["the seam in the kidney", "肾创面缝合线"], "running", 7, seamline, { out: [0, 0, 1], n: 8, gauge: 0.5 }), laid("stent", ["the stent in the ureter", "输尿管支架管"], "line", 1.1, [[-20, -78, -46], tip, GU[3], GU[2]].map((q) => add(q as V3, [0, 0, 1.6])), { mat: "blue" }), laid("urine", ["clear urine", "清亮尿液"], "seep", 2.4, [tip, add(tip, [-5, -5, 1]), add(tip, [-12, -9, 0]), add(tip, [-20, -16, -4])].map((q) => land(union(blad, pso), add(q as V3, [0, 0, 30]), [0, 0, -1], -0.4)), { out: [0, 0, 1], mat: "sc-water" }),
      laid("drain", ["the drain", "引流管"], "line", 4.2, [[52, 60, -70], [78, 30, -66], [80, -20, -60], [62, -64, -44], [70, -100, -4]], { mat: "white" }),
    ],
    spots: { graft: add(GC, [0, 0, 22]), ureter: add(tip, [0, 0, 3]), fossa: [48, 24, -66], joinA: ringA[2], joinV: ringV[2] }, lo: [-90, -104, -100], hi: [92, 104, 10],
  };
}
const skin = (): FieldSpec => front({ ports: PORTS, target: [22, 0], size: 244, mini: { at: [60, -62], len: 92, dir: "x", name: ["the Gibson cut in the left lower belly", "左下腹Gibson切口"] } });
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); };
op({
  num: 69, field: flankIn, also: { skin, bench, peel, root, bed, graft },
  steps: {
    laparoscopy: [
      ...openEntry([12, 15]), ...[1, 2, 3].flatMap((i) => cutIn(i, i === 1)),
      { do: "cut", in: "main", slit: "toldt", tool: "hook", say: n("Open the peritoneum along the outer side of the colon", "沿Toldt线切开结肠外侧腹膜") }, { do: "open", slit: "toldt", tool: "soft-grasper", say: n("Let the colon fall to the midline", "将降结肠向中线翻下"), then: (t) => t.field.show("sheet", false) },
      { do: "clear", region: "fat", tool: "suction", share: 0.6, say: n("Free the kidney with the adrenal: work through the fat over them", "游离左肾及肾上腺，分离表面脂肪") }, { do: "clear", region: "hilar", tool: "hook", share: 0.52, say: n("Bare the renal vein, the artery behind it and the ureter", "骨骼化肾静脉、其后方肾动脉及输尿管") },
      { do: "look", spots: ["pedicle", "tumour"], say: n("Everything is free but the pedicle. The tumour is at the upper pole", "除肾蒂外已完全游离；肿瘤位于肾上极") },
    ],
    gibson: [
      { do: "cut", in: "skin", slit: "mini", to: 4, say: n("The cut the kidney will leave by, and come back through, is made before any vessel is divided", "离断肾蒂前先作左下腹Gibson切口，供取肾及自体移植使用") }, { do: "cut", slit: "mini", tool: "bovie", say: n("Down through the muscle to the peritoneum, and leave that closed so the gas stays in", "逐层切开至腹膜外，保持腹膜完整以维持气腹") }, { do: "open", slit: "mini" },
      { do: "press", label: n("Basin of ice and cold solution ready on the bench", "修肾台冰盆与低温保存液准备就绪"), cue: "tick" },
    ],
    pedicle: [
      { do: "clip", in: "main", tube: "ureter", at: [0.62, 0.68], tool: "clip", say: n("Clip the ureter low down", "于低位夹闭输尿管") }, { do: "divide", tube: "ureter", at: 0.65 }, { do: "clip", tube: "gonadal", at: [0.12, 0.2], tool: "clip" }, { do: "divide", tube: "gonadal", at: 0.16 },
      { do: "clip", tube: "artery", at: [0.18, 0.26], tool: "clip", say: n("The artery first, close to the aorta. The clock of warm ischaemia starts", "先于近主动脉处夹闭肾动脉，开始计热缺血时间") }, { do: "divide", tube: "artery", at: 0.4, first: (t) => t.field.close("artery", 0.46, "burnt") },
      { do: "clip", tube: "vein", at: [0.16, 0.26], tool: "clip", say: n("Then the vein", "再夹闭肾静脉") }, { do: "divide", tube: "vein", at: 0.38, first: (t) => t.field.close("vein", 0.44, "burnt") },
      { do: "take", margin: "all-kidney", tool: "grasper", say: n("Straight out through the low cut: warm for 3 minutes in all", "立即经Gibson切口取出，热缺血时间3 min"), then: (t) => { t.toss("all-adrenal"); t.toss("all-fat"); for (const q of ["ureter", "artery", "vein"]) void q; lost(30)(t); } },
    ],
    "cold-perfusion": [
      { do: "place", in: "bench", prop: "cannula", tool: "forceps", tol: 5, say: n("In the ice at once. Slip a cannula into the renal artery", "立即置入冰水中，肾动脉插入灌注管") }, { do: "dial", label: n("temperature of the preservation solution", "器官保存液温度"), unit: "°C", min: 0, max: 24, step: 1, start: 16, ok: [0, 4] },
      { do: "wash", at: "inlet", ml: 300, of: n("cold solution through the artery, until it runs clear from the vein", "经肾动脉低温灌注，直至静脉流出液清亮"), then: (t) => { t.field.show("warm", false); t.field.show("kidney"); mop(t); } }, { do: "look", spots: ["outlet", "tumour"], s: 0.9, say: n("The kidney has gone from purple to an even pale tan", "肾脏由暗紫色转为均匀的苍白色") },
    ],
    "bench-preparation": [
      { do: "eat", region: "fat", tool: "scissors", share: 0.66, say: n("Trim the fat off the kidney, out of the hilum and off the ureter. Keep the fine tissue next to the ureter", "修剪肾周、肾门及输尿管周围多余脂肪，保留输尿管旁血供组织") }, { do: "take", margin: "adrenal", tool: "forceps", say: n("Take the adrenal off", "切除肾上腺组织") },
      { do: "look", spots: ["tumour", "veins"], say: n("The tumour is bare, and so are the vein and its branches in the hilum", "肿瘤完全显露，肾静脉主干及属支清晰可见") },
    ],
    "tumour-dissection": [
      { do: "sep", in: "peel", margin: "mass", tool: "elevator", share: 0.55, say: n("Work round the tumour in the plane of its false capsule. Leave every bit of good kidney behind", "沿假包膜平面分离肿瘤，尽可能保留正常肾组织") },
      { do: "look", in: "root", spots: ["neck"], s: 1, say: n("It is free all round except at its base. There it runs on into a branch of the vein", "肿瘤四周已游离，仅基底部相连，由此进入静脉属支") },
    ],
    thrombectomy: [
      { do: "cut", slit: "along", tool: "scalpel", say: n("Open the kidney along the branch, a little at a time", "沿静脉属支走行逐步切开少量正常肾实质") }, { do: "open", slit: "along", tool: "retractor" }, { do: "look", spots: ["tip"], s: 1, say: n("The vein is wide and full as far as here. Past this it is flat and empty: that is the end of the thrombus", "静脉增粗饱满至此处为止，再向肾门侧塌陷空虚：此即瘤栓末端") },
      { do: "clip", tube: "branch", at: [0.68], tool: "clip", say: n("Hem-o-lok on the side of the hilum, past the end of the thrombus", "于瘤栓肾门侧以Hem-o-lok夹闭静脉属支"), then: (t) => lay(t, "lock") }, { do: "divide", tube: "branch", at: 0.6, tool: "scissors", say: n("Divide the vein between clip and thrombus", "于夹子与瘤栓之间离断静脉"), then: (t) => t.field.show("clot") },
      { do: "take", margin: "mass", tool: "forceps", first: (t) => { t.field.vols.get("mass")!.spec.critical = false; }, then: (t) => { t.field.trim("branch", 0.6, 1); t.field.show("clot", false); }, say: n("Lift tumour and thrombus out in one, nothing torn", "肿瘤连同瘤栓完整整块取出") },
    ],
    renorrhaphy: [
      { do: "stitch", in: "bed", slit: "pelvis", n: 4, say: n("Close the small opening in the collecting system", "缝合集合系统小破口") }, { do: "stitch", slit: "floor", n: 5, say: n("Run a barbed suture along the base, over each cut vessel", "倒刺线连续缝合基底，关闭每一处血管断端") },
      { do: "hold", at: "thread", tool: "needle", s: 1.4, of: n("the end of the suture: draw it up until the edges meet", "缝线尾端：逐步收紧使创缘对合"), then: drawTight }, { do: "stitch", slit: "groove", n: 7, say: n("Then the edges of the kidney", "再连续缝合肾实质创缘"), then: runOn("groove", "runner") }, { do: "place", prop: "lock0", tool: "clip", tol: 4 }, { do: "place", prop: "lock1", tool: "clip", tol: 4 },
      { do: "dial", label: n("pressure of cold solution in the renal artery, to test the repair", "经肾动脉灌注试漏压力"), unit: "mmHg", min: 0, max: 200, step: 10, start: 0, ok: [80, 120], on: (t, v) => { if (v > 150) t.field.say({ type: "note", code: "overpressure" }); } }, { do: "look", spots: ["end0", "middle", "end1"], s: 0.9, say: n("Follow the seam from end to end. Dry", "自一端至另一端检查缝合线，无渗漏") },
    ],
    autotransplant: [
      { do: "clear", in: "graft", region: "over", tool: "peanut", share: 0.55, say: n("Through the low cut, behind the peritoneum: bare the iliac artery and vein", "经Gibson切口于腹膜外显露髂外动静脉") },
      { do: "clip", tube: "eiv", at: [0.44, 0.8], kind: "clamp", tool: "vessel-clamp", then: (t) => lay(t, "kv1", "kv2") }, { do: "clip", tube: "eia", at: [0.36, 0.64], kind: "clamp", tool: "vessel-clamp", then: (t) => lay(t, "ka1", "ka2") },
      { do: "place", prop: "wrap", tool: "hand", tol: 8, say: n("Lay the kidney in the fossa, wrapped in ice", "将冰屑包裹的肾脏放入左髂窝"), then: (t) => { t.field.show("wrap", false); for (const q of ["cold", "gvc", "gac", "gu", "cuffV", "cuffA"]) t.field.show(q); lay(t, "scar"); } },
      { do: "stitch", slit: "vjoin", n: 8, say: n("Join the vein, end to side, with fine polypropylene", "肾静脉与髂外静脉端侧吻合，聚丙烯血管缝线连续缝合") }, { do: "stitch", slit: "ajoin", n: 7, say: n("Then the artery", "再行肾动脉与髂外动脉端侧吻合") },
      { do: "unclamp", tube: "eiv", say: n("Clamps off, the veins first", "松开阻断钳，先静脉"), then: (t) => { for (const q of ["kv1", "kv2", "gvc"]) t.field.show(q, false); t.field.show("gvw"); } }, { do: "unclamp", tube: "eia", say: n("Then the artery. Cold for 240 minutes", "再开放动脉，冷缺血时间240 min"), then: (t) => { for (const q of ["ka1", "ka2", "gac", "cold"]) t.field.show(q, false); t.field.show("gaw"); t.field.show("warm"); lost(40)(t); } },
      { do: "look", spots: ["graft", "ureter"], first: (t) => { t.field.show("urine"); const q = t.field.props.get("urine")!; q.phase = 0; q.goalPhase = 1; }, s: 1.2, say: n("It turns pink and firm, and clear urine runs from the ureter", "移植肾恢复红润饱满，输尿管可见清亮尿液流出") },
      { do: "cut", slit: "ujoin", tool: "bovie", first: (t) => t.field.show("urine", false), say: n("Open the dome of the bladder for the ureter", "切开膀胱顶部，准备输尿管膀胱吻合") }, { do: "place", prop: "stent", tool: "forceps", tol: 4, say: n("A stent across the join", "留置输尿管支架管") }, { do: "stitch", slit: "ujoin", n: 5, say: n("Sew the ureter into the bladder", "缝合输尿管与膀胱") },
    ],
    closure: [
      { do: "look", spots: ["joinV", "joinA", "graft"], s: 0.7, say: n("Joins dry, kidney pink", "吻合口无渗血，移植肾灌注良好") }, { do: "place", prop: "drain", tool: "forceps", tol: 6, say: n("A drain beside the graft", "移植肾旁留置引流管") },
      { do: "stitch", in: "skin", slit: "mini", n: 6, say: n("Close the Gibson cut in layers", "逐层缝合Gibson切口") }, ...closeUp(PORTS),
    ],
  },
  hazards: { "avulse-thrombus": { hurts: ["mass"] }, "skip-leak-test": { notes: ["setting"] } },
  synthetic: [
    "four ports, their places, and gas at 12 to 15 mmHg",
    "the colon turned down first; ureter and gonadal vein divided before the artery and the vein",
    "300 mL of cold solution; a leak test at 80 to 120 mmHg",
    "a small opening of the collecting system, a run along the base and two locking clips",
    "vein and artery both joined end to side to the external iliac vessels; the ureter sewn to the bladder over a stent",
    "drain, blood loss of about 100 mL, and the layers of the closure", "polypropylene for the vessel joins",
  ],
});
