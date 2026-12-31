/** 97 · A melanoma of the back of the right foot that has eaten the medial cuneiform: skin and tumour out, the cuneiform and the base of the first metatarsal taken, tibialis anterior led through the navicular, a length of donor fibula screwed into the gap and a plate from talus to first metatarsal. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { mad, type V3 } from "../core/vec.ts";
import { dorsumTop as top, down, driveIn, faceOf, footDorsum as F, holeAt, look, oval, ownProp, P, recut, ringPath, screwProp, under } from "../fields/neck.ts";
import { meshOf } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const [LX, LY] = F.L, T = 6.6, CUT = F.cutY, tum = rough(blend(6, ellipsoid([9, 4, -20], [12.5, 14.5, 12]), ellipsoid([5, 9, -14], [11, 9, 6.6]), ellipsoid([14, -4, -16], [8, 8, 8])), 1.5, 6, 7);
/** The cuneiform with the growth in it, and what the growth has taken from its neighbours. */
const cunei = cut(blend(2, F.cun, tum), union(grow(F.nav, -1.2), grow(F.mt1, -0.6), grow(F.lesser, 0.2)), 0), navLeft = cut(F.nav, grow(tum, 0.4), 1), mtLeft = cut(F.mt1, grow(tum, 0.3), 1);
/** The donor fibula: a three-sided shaft, 38 mm, with its marrow hole. */
const G0 = CUT + 0.6, G1 = 16.6, GC: V3 = [8.6, (G0 + G1) / 2, -21], shaft: Sdf = (x, y, z) => { const a = x - GC[0], b = z - GC[2], r = Math.hypot(a, b), t = Math.atan2(b, a); return Math.max(r - 7.8 - 1.0 * Math.cos(3 * t - 1.6), y - G1, G0 - y); }, graft = rough(cut(shaft, both(capsule([GC[0], -60, GC[2]], [GC[0], 60, GC[2]], 3.2), () => -9)), 0.2, 5, 3);
const under1 = union(F.talus, navLeft, F.mt1, graft), ride = faceOf((x, y, z) => under1(x, y, z), 20, -50);
const LINE: V3[] = [[0.6, 63], [2, 48], [3.6, 32], [6.4, 17], [8.6, 2], [9.6, -14], [10.4, -30], [11.4, -47], [12.4, -64]].map(([x, y]): V3 => [x, y, Math.max(ride(x, y), -14.6 + 0.02 * Math.max(0, y - 30)) + 0.5]);
const HOLES = [0.055, 0.17, 0.33, 0.68, 0.81, 0.94], OUT: V3 = [0.06, 0, 1], PL: PropSpec = { id: "plate", name: n("the plate, talus to first metatarsal", "距骨至第1跖骨钢板"), model: "nk-plate", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 9.5, args: { along: LINE, thick: 1.9, holes: HOLES.map((u): V3 => [u, 0, 0]), out: OUT } };
const into = ["talus", "talus", "nav", "mt1", "mt1", "mt1"], where: [string, string][] = [["the first talar screw", "距骨螺钉1"], ["the second talar screw", "距骨螺钉2"], ["the navicular screw", "舟骨螺钉"], ["the first metatarsal screw, nearest the graft", "第1跖骨螺钉（近端）"], ["the middle metatarsal screw", "第1跖骨螺钉（中间）"], ["the last metatarsal screw", "第1跖骨螺钉（远端）"]];
const PS = HOLES.map((u, i) => { const h = holeAt(LINE, u, OUT); return screwProp(`p${i}`, where[i], h.at, h.dir, 1.7, i < 2 ? 26 : i === 2 ? 20 : 17, 1.6); });
const LAG = [screwProp("g0", ["the screw from the graft into the navicular", "异体骨至舟骨螺钉"], [13.4, 9, -14.6], [0.36, -0.86, 0.52], 1.6, 26, 0.4), screwProp("g1", ["the screw from the graft into the metatarsal", "异体骨至第1跖骨螺钉"], [14.4, -15, -14.8], [0.42, 0.84, 0.5], 1.6, 28, 0.4)];
const TUN: [V3, V3] = [[12.6, 27.4, -10], [14.6, 26, -37]];
const spec = (id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid, lo, hi, h: 0.95, moves: 0, layers: [{ kind: "nk-bone", to: 1.5 }, { kind: "cancellous" }], ...more });

function field(): FieldSpec {
  const all = union(F.talus, F.nav, F.lesser, F.mt1, cunei), open = oval(4, -2, 26, 74, 3), patch = oval(LX, LY, 16, 21), lesion: Sdf = (x, y) => patch(x, y, 0) + 5 + 5.5 * fbm3(x / 9, y / 9, 3, 3), core: Sdf = (x, y) => Math.hypot((x - LX) / 8, (y - LY) / 10) * 8 - 7 + 3.4 * fbm3(x / 6, y / 6, 5, 2);
  const raise = (x: number, y: number): number => top(x, y) + 2.6 * Math.exp(-(((x - LX) / 13) ** 2) - ((y - LY) / 16) ** 2) + (core(x, y, 0) < 0 ? 0.9 * Math.abs(fbm3(x / 3.4, y / 3.4, 2, 2)) : 0), lay: VolSpec["layers"] = [{ kind: "melanoma", in: both(core, down(top, 1.8)) }, { kind: "nk-stain", in: both(lesion, down(top, 1.5)) }, { kind: "nk-skin", in: down(top, 1.7) }, { kind: "nk-dermis", in: down(top, 2.7) }, { kind: "nk-fat" }];
  const soft = cut(rough((x, y, z) => { const d = top(x, y) - z; return Math.max(9.6 + 8.5 * Math.exp(-(((x - 7 + 6 * Math.min(1, Math.max(0, (y - 12) / 26))) / 15) ** 4)) + 1.0 * fbm3(x / 7, y / 9, 1, 2) - d, d - 44) * 0.8; }, 0.5, 5, 3), grow(all, 0.15));
  const veil = cut(both(rough((x, y, z) => { const b = Math.min(F.talus(x, y, z), F.nav(x, y, z), F.mt1(x, y, z)); return Math.max(Math.abs(b - 0.8) - 0.85, top(x, y) - z - 15.5, z - top(x, y) + T + 0.1) * 0.9; }, 0.3, 4, 2), open), grow(union(all), 0.02));
  const at = (x: number, y: number): V3 => [x, y, top(x, y)], tnd = (p: V3[]): V3[] => p;
  const lo: V3 = [-56, -98, -40], hi: V3 = [55, 90, 14];
  const v0 = look(128, 104, [3, -2, -8], 0), lying = { ...v0, camera: { ...v0.camera, at: [v0.camera.at[0] - 40, v0.camera.at[1], v0.camera.at[2]] as V3, up: [1, 0, 0] as V3 } };
  return {
    ...lying,
    volumes: [
      { id: "skin", name: n("the skin of the back of the foot", "足背皮肤"), solid: rough((x, y, z) => Math.max(z - raise(x, y), top(x, y) - z - T) * 0.86, 0.15, 6, 2), lo, hi, h: 1.25, layers: lay },
      { id: "after", name: n("the skin of the back of the foot", "足背皮肤"), hidden: true, solid: rough(under(top, 0, T), 0.15, 6, 2), lo, hi, h: 1.25, layers: lay.slice(2) },
      { id: "soft", name: n("the ligaments between the bones", "骨间韧带及软组织"), solid: soft, lo: [-54, -96, -56], hi: [42, 88, -3], h: 1.5, moves: 0.2, still: true, fibre: [0.3, 1, 0], layers: [{ kind: "nk-fat", in: (x, y, z) => 5 * fbm3(x / 8, y / 10, z / 8, 2) - 0.2 }, { kind: "nk-fascia", in: (x) => 14 - Math.abs(x - 6) }, { kind: "nk-muscle", in: (x, y, z) => 3 * fbm3(x / 9, y / 12, z / 9, 2) + (x + 4) * 0.4 }, { kind: "nk-fascia" }] },
      { id: "veil", name: n("the capsule and periosteum", "关节囊与骨膜"), solid: veil, lo: [-24, -76, -26], hi: [32, 74, -3], h: 0.75, moves: 0.1, loose: true, fibre: [0.2, 1, 0], layers: [{ kind: "nk-film" }] },
      spec("talus", ["the talus", "距骨"], F.talus, [-22, 30, -48], [24, 86, -8], { layers: [{ kind: "cartilage", in: (_x, y, z) => Math.max(y - 43, z + 13.5) }, { kind: "nk-bone", to: 1.5 }, { kind: "cancellous" }] }),
      spec("nav", ["the navicular", "足舟骨"], navLeft, [-23, 11, -42], [31, 40, -7], { layers: [{ kind: "nk-melano", in: (x, y, z) => tum(x, y, z) - 1.9 }, { kind: "nk-bone", to: 1.4 }, { kind: "cancellous" }] }),
      spec("mt1", ["the first metatarsal", "第1跖骨"], mtLeft, [-2, -96, -42], [26, -6, -9], { layers: [{ kind: "nk-melano", in: (x, y, z) => tum(x, y, z) - 1.2 }, { kind: "nk-bone", to: 1.6 }, { kind: "cancellous" }] }),
      spec("lesser", ["the other bones of the foot", "其余跗跖骨"], F.lesser, [-52, -96, -42], [0, 28, -8], { h: 1.2, still: true }),
      spec("cun", ["the medial cuneiform, eaten by the tumour", "被肿瘤破坏的内侧楔骨"], cunei, [-7, -15, -42], [27, 23, -5], { h: 0.85, layers: [{ kind: "melanoma", in: (x, y, z) => Math.max(tum(x, y, z), 0.30 - fbm3(x / 5 + 2, y / 5, z / 5, 3)) }, { kind: "nk-melano", in: tum }, { kind: "nk-bone", to: 1.2 }, { kind: "cancellous" }] }),
      spec("graft", ["the donor fibula", "同种异体腓骨段"], graft, [-3, G0 - 1, -33], [20, G1 + 1, -9], { h: 0.72, hidden: true, layers: [{ kind: "nk-allograft", to: 1.8 }, { kind: "nk-allomarrow" }] }),
      { id: "sewn", name: n("the tendon turned back on itself", "返折缝合的胫骨前肌腱"), hidden: true, solid: rough(blend(2, tube([[5, 60, -9.4], [8, 48, -9], [11.6, 34, -9.4]], (u) => 3.4 + 1.1 * Math.sin(Math.PI * u)), tube([[9, 47, -8.6], [15, 40, -9.4], [18.6, 32, -13]], 2.4)), 0.15, 3), lo: [0, 27, -19], hi: [24, 65, -3], h: 0.62, moves: 0.3, fibre: [0.3, -1, 0], layers: [{ kind: "nk-tendon" }] },
    ],
    tubes: [
      { id: "ta", name: n("tibialis anterior, half torn", "胫骨前肌腱（部分断裂）"), kind: "nk-tendon", pts: tnd([[-4, 92, -7], [1, 70, -8.6], [6, 50, -9], [10.4, 32, -9.2], [13.4, 21, -9.6]]), r: (u) => 3.6 - 1.5 * Math.max(0, u - 0.8) * 5 * 0.4, moves: 0.3 },
      { id: "slip", name: n("the last strand of tibialis anterior", "胫骨前肌腱残存纤维束"), kind: "nk-tendon", pts: tnd([[11.4, 30, -8.4], [15, 20, -8.4], [18.4, 9, -10], [20, 1, -13]]), r: 1.25, moves: 0.3 },
      { id: "led", name: n("tibialis anterior, through the navicular", "经舟骨骨道的胫骨前肌腱"), kind: "nk-tendon", hidden: true, pts: tnd([[-4, 92, -7], [1, 70, -8.6], [6, 50, -8.8], [10.6, 36, -8.6], [12.6, 28, -11], [14, 26.4, -24], [15, 26, -36], [21, 27, -36], [26.6, 29, -27], [23, 34, -15], [17, 40, -9.2]]), r: 2.7, moves: 0.1 },
      { id: "ehl", name: n("the long extensor of the great toe", "踇长伸肌腱"), kind: "nk-tendon", pts: tnd([[-15, 92, -6.6], [-12, 60, -8.4], [-9.6, 20, -8.2], [-6, -20, -7.8], [0, -60, -8], [6, -96, -8.6]]), r: 2.1, moves: 0.5, critical: true },
      { id: "dp", name: n("the dorsal artery of the foot", "足背动脉"), kind: "nk-artery", pts: tnd([[-20, 92, -8.4], [-17.4, 60, -9.8], [-15.4, 20, -9.8], [-13, -8, -9.6], [-13.6, -22, -13]]), r: 1.25, flow: "artery", critical: true, moves: 0.5 },
      { id: "dpn", name: n("the deep peroneal nerve", "腓深神经"), kind: "nk-nerve", pts: tnd([[-23, 92, -8.4], [-20.4, 60, -9.6], [-18.4, 20, -9.4], [-15.6, -20, -9.2], [-13, -60, -9.4]]), r: 0.8, critical: true, moves: 0.5 },
    ],
    slits: [
      { id: "ring", name: n("round the pigmented skin", "环绕色素病变的切口"), path: ringPath(LX, LY, 16, 21, top, -90, 270, 36), out: [0, 0, 1], depth: T - 0.6, max: 2.6, in: ["skin"], spring: 0.6, thread: "nylon" },
      { id: "long", name: n("the cut carried up to the ankle and down the metatarsal", "切口向踝部及第1跖骨延长"), path: [[-1, 66], [3, 46], [7, 24], [8, 4], [9, -18], [10, -44], [11, -66]].map(([x, y]) => at(x, y)), out: [0, 0, 1], depth: T + 4.4, max: 38, in: ["skin", "after"], thread: "nylon" },
      { id: "weave", name: n("tendon to tendon", "肌腱返折缝合"), path: [[7.4, 53, -5.4], [10, 47, -5.4], [12.6, 41, -5.6], [15, 36, -6.4]], out: [0.2, 0, 1], depth: 1.2, max: 0.7, in: ["sewn"], open: true, thread: "prolene" },
    ],
    regions: {
      belt: { in: "veil", region: (x, y) => Math.max(CUT - 5 - y, y + 5, Math.abs(x - 10) - 15), lo: [-5, CUT - 5, -26], hi: [25, -5, -5], name: n("the first metatarsal, bared where it is to be cut", "第1跖骨拟截骨处（剥离骨膜）") },
      veil: { in: "veil", region: (x, y, z) => Math.max(open(x, y, z), top(x, y) - z - 15), lo: [-20, -72, -24], hi: [30, 70, -4], name: n("the talus, navicular and first metatarsal, bared for the plate", "距骨、舟骨及第1跖骨背侧（显露骨面）") },
      navEdge: { in: "nav", region: (x, y, z) => tum(x, y, z) - 2.1, lo: [-6, 11, -36], hi: [24, 24, -8], name: n("the diseased edge of the navicular", "舟骨受累边缘") },
    },
    margins: [
      { id: "patch", in: "skin", region: patch, lo: [LX - 18, LY - 23, -14], hi: [LX + 18, LY + 23, 8], width: 1.2, name: n("the pigmented skin", "色素病变皮肤"), along: ringPath(LX, LY, 14.6, 19.4, (x, y) => top(x, y) - T + 0.5, 0, 345, 24).concat(ringPath(LX, LY, 8, 11, (x, y) => top(x, y) - T + 0.4, 0, 330, 12)) },
      { id: "whole", in: "cun", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 1.1, name: n("the medial cuneiform with the tumour", "内侧楔骨及肿瘤"), along: [...Array.from({ length: 12 }, (_, i): V3 => { const x = -2 + 22 * (i / 11); return [x, 17.6 - 0.02 * (x - 8) ** 2, faceOf(cunei, 10, -40)(x, 17 - 0.02 * (x - 8) ** 2) - 0.6]; }), ...Array.from({ length: 12 }, (_, i): V3 => { const y = 15 - 24 * (i / 11); return [-3.4 + 0.3 * Math.sin(i), y, faceOf(cunei, 10, -40)(-2.6, y) - 0.5]; })].filter((p) => p[2] > -34) },
      { id: "joint", in: "mt1", region: (_x, y) => CUT - y, lo: [-2, CUT - 3, -42], hi: [26, -6, -9], width: 1.3, plane: { at: [10, CUT, -24], n: [0, 1, 0] }, name: n("the joint end of the first metatarsal", "第1跖骨近端关节面") },
    ],
    props: [
      ownProp("bone", ["the length of donor fibula", "同种异体腓骨段"], () => [P(meshOf((x, y, z) => graft(x + GC[0], y + GC[1], z + GC[2]), [-10, -21, -10], [10, 21, 10], 0.8), "nkBone")], { at: GC }),
      ...LAG, PL, ...PS,
    ],
    spots: { ta: [13, 22, -8], cun: [LX + 2, 6, -8], nav: [8, 15, -14], bed: [10, 2, -34], tunA: TUN[0], tunB: TUN[1], gap: [9, -3, -24], stump: [12.6, 27, -9], mid: [8, 0, -13], bleed: [2, -6, -30] },
    lo: [-46, -88, -46], hi: [38, 84, 12], drape: { shape: "slot", w: 78, h: 160, z: -8 }, breathes: [0, 0, 0],
  };
}
/** The C-arm: from above, or from the inner side. */
function film(view: "top" | "side"): FieldSpec {
  const bones = union(F.talus, navLeft, F.lesser, both(F.mt1, (_x, y) => y - CUT)), shell: Sdf = (x, y, z) => { const d = bones(x, y, z); return Math.max(d, -d - 1.7); }, size = 178, t: V3 = [-2, -4, -22], up: V3 = view === "top" ? [0, 1, 0] : [0, 0, 1];
  return {
    view: "xray", size, camera: { at: view === "top" ? [t[0], t[1], 620] : [620, t[1], t[2]], target: t, up, fov: 2 * Math.atan(size / 1.46 / 2 / 620) * (180 / Math.PI) },
    volumes: [
      { id: "flesh", solid: blend(14, capsule([-6, -90, -26], [-8, 70, -30], 38, 32), capsule([-6, 60, -36], [-10, 130, -30], 34, 34), capsule([6, -60, -30], [12, -130, -28], 22, 14)), lo: [-60, -140, -76], hi: [50, 128, 16], h: 4, moves: 0, xray: true, layers: [{ kind: "muscle" }], mu: 0.019 },
      { id: "shell", solid: shell, lo: [-54, -98, -46], hi: [34, 88, -6], h: 1.35, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.10 }, { id: "inside", solid: grow(bones, -1.7), lo: [-54, -98, -46], hi: [34, 88, -6], h: 1.6, moves: 0, xray: true, layers: [{ kind: "cancellous" }], mu: 0.022 },
      { id: "graft", name: n("the donor fibula", "同种异体腓骨段"), solid: graft, lo: [-3, G0 - 1, -33], hi: [20, G1 + 1, -9], h: 0.9, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.075 },
    ],
    props: [PL, ...PS, ...LAG].map((p) => ({ ...p, shown: true })), spots: { talus: [2, 54, -20], graft: [GC[0], GC[1], GC[2]], mt: [11, -46, -22], joinA: [8, 16, -20], joinB: [10, CUT, -22] }, lo: [-60, -100, -60], hi: [50, 100, 20],
  };
}
void noise3; void mad;
const lose = (ml: number) => (t: Theatre): void => t.body.lose(ml);
op({
  num: 97, field, also: { top: () => film("top"), side: () => film("side") },
  steps: {
    "lesion-excision": [
      { do: "cut", slit: "ring", say: n("Cut round the pigmented skin on the planned margin, clear of its edge", "按计划切缘，于色素病变边缘外环形切开皮肤") },
      { do: "sep", margin: "patch", tool: "scalpel", share: 0.6 }, { do: "take", margin: "patch", say: n("Take the skin off: grey-black in the middle, and firm, greyish-white to pale yellow tumour beneath", "取下病变皮肤：中央灰黑色，深面为质韧的灰白淡黄色肿瘤") },
      { do: "cut", slit: "long", say: n("Carry the cut up towards the ankle and down over the first metatarsal", "切口向近端踝部及远端第1跖骨方向延长") }, { do: "open", slit: "long", first: (t) => { t.field.show("skin", false); t.field.show("after"); recut(t, "long", "after"); } }, { do: "seal", then: lose(30) },
      { do: "look", spots: ["ta", "cun", "nav"], say: n("Tibialis anterior is half torn, the medial cuneiform destroyed, the edge of the navicular gone", "胫骨前肌腱部分断裂，内侧楔骨破坏，舟骨边缘缺损") },
    ],
    "bone-resection": [
      { do: "divide", tube: "slip", at: 0.5, tool: "scissors", say: n("Divide the last strand of tibialis anterior where the tumour holds it", "于肿瘤附着处切断胫骨前肌腱残存纤维") },
      { do: "clear", region: "belt", tool: "elevator", share: 0.5 },
      { do: "saw", margin: "joint", tool: "saw", share: 0.8, say: n("Saw across the first metatarsal, square to its shaft, beyond its joint end", "垂直骨干截断第1跖骨近端") },
      { do: "sep", margin: "whole", tool: "scalpel", share: 0.7, say: n("Cut the ligaments between the cuneiform and its neighbours", "切断内侧楔骨与邻骨间韧带") },
      { do: "take", margin: "whole", tool: "clamp-forceps", say: n("Lift out the cuneiform with the tumour, whole", "完整取出内侧楔骨及肿瘤"), then: (t) => { t.field.trim("slip", 0, 1); t.body.lose(40); } }, { do: "take", margin: "joint", tool: "clamp-forceps" },
    ],
    inactivation: [
      { do: "eat", region: "navEdge", tool: "curette", share: 0.45, say: n("Curette the eaten edge of the navicular to clean bone", "刮除舟骨受累边缘，至健康骨质") },
      { do: "wash", at: "bed", ml: 3000, say: n("Soak and wash the bed of the tumour", "瘤床灭活并反复冲洗") }, { do: "dry" }, { do: "seal", tool: "bipolar" },
      { do: "press", label: n("Send samples from the cut faces of the navicular and the metatarsal. Nothing is rebuilt until they are clear", "舟骨与跖骨断面取样送检，确认无肿瘤后再重建"), cue: "tick", say: n("The record gives no margin check here, and its final histology found tumour in the navicular too", "原报告未记录术中切缘检查，术后病理在舟骨内也查见肿瘤") },
      { do: "press", label: n("New gloves and clean instruments before anything is rebuilt", "重建前更换手套及无菌器械"), cue: "click" },
    ],
    "tendon-reconstruction": [
      { do: "clear", region: "veil", tool: "elevator", share: 0.5, say: n("Lift the capsule and periosteum off the talus, navicular and metatarsal", "剥离距骨、舟骨及跖骨背侧关节囊与骨膜") },
      { do: "drill", at: "tunA", to: "tunB", r: 2.7, vol: "nav", tool: "drill", say: n("Drill a tunnel through the inner part of the navicular, from top to sole", "于舟骨内侧部自背侧向足底钻骨道") },
      { do: "hold", at: "tunA", tool: "nk-mark-stitch", s: 1.8, of: n("lead the end of tibialis anterior through the tunnel on its suture, foot held up", "踝背伸位，以缝线牵引胫骨前肌腱断端穿过骨道"), then: (t) => { for (const i of ["ta", "slip"]) t.field.show(i, false); t.field.show("led"); t.field.show("sewn"); } },
      { do: "stitch", slit: "weave", n: 4, say: n("Turn it back and sew it to itself, tight", "肌腱返折后与自身缝合，保持张力") },
    ],
    allograft: [
      { do: "hold", at: "gap", tool: "nk-calliper", s: 1.5, of: n("the gap from navicular to metatarsal", "舟骨至第1跖骨间缺损长度"), reads: { label: n("Length", "长度"), from: 0, to: Math.round(G1 - G0), unit: "mm" } },
      { do: "place", prop: "bone", tool: "clamp-forceps", hits: 3, tol: 4, say: n("Set the length of donor fibula into the gap and tap it home", "将同种异体腓骨段嵌入缺损并轻击到位"), then: (t) => { t.field.show("bone", false); t.field.show("graft"); } },
      driveIn(LAG[0], "graft", { say: n("Screw the graft to the navicular", "螺钉固定异体骨与舟骨") }), driveIn(LAG[1], "graft", { say: n("Screw it to the metatarsal", "螺钉固定异体骨与第1跖骨") }),
    ],
    plating: [{ do: "place", prop: "plate", tool: "holder", tol: 4, say: n("Lay the plate over the graft, from talus to first metatarsal", "钢板跨越异体骨，置于距骨至第1跖骨背侧") }, ...[0, 5, 1, 4, 2, 3].map((i) => driveIn(PS[i], into[i]))],
    "fixation-check": [
      { do: "look", in: "top", spots: ["talus", "joinA", "joinB", "mt"], say: n("C-arm from above: the graft fills the gap, the plate runs from talus to metatarsal", "C臂正位：异体骨充填缺损，钢板自距骨至第1跖骨") },
      { do: "look", in: "side", spots: ["talus", "graft", "mt"], say: n("From the side: every screw lies in bone", "侧位：各螺钉均位于骨内，位置良好") },
    ],
    closure: [
      { do: "wash", in: "main", at: "mid", ml: 1000 }, { do: "seal" },
      { do: "stitch", slit: "long", n: 12, say: n("Close the wound in layers", "逐层缝合切口") },
    ],
  },
  hazards: { "contaminated-reconstruction": { notes: ["setting"] } },
  synthetic: [
    "the samples from the cut faces of bone and that they are clear: no margin check is recorded",
    "size of the piece of skin taken (3.2 × 4.2 cm in the model) and the longer cut up and down the foot",
    "order: metatarsal sawn first, then the cuneiform with the tumour freed and lifted out",
    "how far the navicular was eaten, and that its edge was curetted; how the bed was inactivated is not recorded and is shown only as soaking and washing",
    "size and direction of the tunnel in the navicular (5.4 mm, top to sole), and tibialis anterior led through it, turned back and sewn to itself with four stitches",
    "length of the donor fibula (38 mm in the model) and its two oblique screws",
    "length of the plate, its six holes and the lengths of the screws (17 to 26 mm)",
    "sizes of the bones of the foot",
    "closure with twelve stitches; whether skin had to be brought in is not recorded",
    "blood loss (about 0.1 L in the model, none is recorded)",
  ],
});
