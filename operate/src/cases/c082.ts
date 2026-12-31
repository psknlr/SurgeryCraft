/** 082 · Right scaphoid nonunion: ends freshened, length and curve restored, graft wrapped round BMP-2, a memory-metal staple warmed until it squeezes. */
import type { Goal } from "../core/goals.ts";
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, move, rough, sphere, turn, union, type Sdf } from "../core/sdf.ts";
import { add, cross, dot, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { apart, at, bled, boneIn, boxed, camera, carpals, handSkin, held, lay, metacarpals, onto, parted, pin, radiusLow, scaphoid, screen, SCA, SCB, sewn, sheetAt, shut, skinOf, sleeveAt, track, ulnaLow, way, wristFrame, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

const F = wristFrame([-12, -9, -23], 0.65), inn = (s: Sdf): Sdf => lay(F, s), pt = (q: V3): V3 => at(F, q), clip = { lo: [-52, -40, -50] as V3, hi: [48, 22, 0] as V3 };
const B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(F, lo, hi, clip);
/** Along the bone, from its inner pole to its outer end, measured from the break. */
const AX = norm(sub(SCB, SCA)), MID: V3 = [11.2, -13.2, -1.4], t: Sdf = (x, y, z) => dot(sub([x, y, z], MID), AX), jag: Sdf = (x, y, z) => 0.45 * Math.sin(x * 1.3 + z) + 0.3 * Math.sin(z * 1.9 + y);
const GAP0 = -2.1, GAP1 = 3.1;
/** The outer half as it lies at the start: slid in and bent towards the palm. */
const fallen = (s: Sdf): Sdf => move(turn(s, MID, [1, 0, 0], -0.30), mul(AX, -2.2));
const inner0 = both(scaphoid, (x, y, z) => t(x, y, z) + jag(x, y, z) + 0.6), outer0 = fallen(both(scaphoid, (x, y, z) => 2.3 - t(x, y, z) + jag(x, y, z)));
const inner = cut(both(scaphoid, (x, y, z) => t(x, y, z) - GAP0 + 0.5 * jag(x, y, z)), ellipsoid(mad(MID, AX, GAP0 + 1), [3.6, 3.6, 3.6]), 0.8), outer = cut(both(scaphoid, (x, y, z) => GAP1 - t(x, y, z) + 0.5 * jag(x, y, z)), ellipsoid(mad(MID, AX, GAP1 - 1), [3.4, 3.4, 3.4]), 0.8);
const space = both(grow(scaphoid, -0.35), (x, y, z) => Math.max(GAP0 - 1.6 - t(x, y, z), t(x, y, z) - GAP1 - 1.6)), room = cut(space, union(inner, outer));

const limb: Limb = {
  solid: inn(handSkin), lo: [-70, -58, -62], hi: [86, 56, 8], h: 1.3, fat: 2.6, skin: 1.4, deep: [{ kind: "limb-retinaculum", t: 0.9 }, { kind: "tendon", t: 3.0 }], c: [2, -3], long: 38, wide: 31, turn: 1.42, cutLong: 0.92, max: 15, depth: 6,
  floor: (x, y) => -18.6 + 0.6 * Math.sin(x * 0.3) - 0.10 * Math.max(0, y - 4), room: inn(grow(union(scaphoid, both(union(radiusLow, carpals), (x) => 1 - x)), 1.7)),
  name: ["the skin over the wrist", "腕背桡侧皮肤"], slit: ["the crosswise cut at the wrist crease", "腕横纹平面背桡侧横切口"],
};
const S = skinOf(limb), N = norm(sub([0.02, 0.10, 1], mul(way(F, AX), dot([0.02, 0.10, 1], way(F, AX))))), NL: V3 = norm([dot(N, F.e[0]), dot(N, F.e[1]), dot(N, F.e[2])]);

/* the metal */
const foot = (k: number): V3 => onto(scaphoid, mad(mad(MID, AX, k), NL, 20), mul(NL, -1), 40), P0 = foot(-6.2), P1 = foot(7), WIDE = Math.hypot(...sub(P1, P0)), LINE = norm(sub(P1, P0)), OUT = norm(sub(NL, mul(LINE, dot(NL, LINE)))), SEAT = mad(mul(add(P0, P1), 0.5), OUT, -0.1);
const metal = (f: Frame): PropSpec[] => {
  const st = (id: string, name: [string, string], args: PropSpec["args"], model = "limb-niti", size = 0.72): PropSpec => ({ id, name: n(...name), model, at: at(f, SEAT), dir: way(f, OUT), up: cross(way(f, OUT), way(f, LINE)), size, args: { w: WIDE, leg: 10, ...args } });
  return [
    st("staple", ["the memory-metal staple", "形状记忆合金钉脚固定器"], { shut: 0.02 }), st("warm", ["the staple", "钉脚固定器"], { shut: 0.24, rise: 0 }), st("guide", ["the drill guide, across the graft", "配套导向器"], {}, "limb-guide2", 2.1),
    pin(f, { id: "axis", name: ["the 1.5 mm wire along the scaphoid", "沿舟骨长轴的1.5 mm克氏针"], model: "limb-kwire", size: 0.75, from: mad(SCB, AX, 6.6), to: mad(SCA, AX, -4.4), args: { out: 26 } }),
  ];
};
const M = metal(F), legs = [P0, P1].map((q) => ({ at: pt(q), to: pt(mad(q, OUT, -9.4)) }));

function field(): FieldSpec {
  const cap0 = union(scaphoid, radiusLow, carpals), cap = rough(both(cut(grow(cap0, 2.5), grow(cap0, 0.9)), (x, y, z) => Math.max(z * -0.8 - x * 0.6 + 1, Math.abs(y + 11) - 19)), 0.3, 3, 4);
  const scar = rough(cut(blend(1.5, both(grow(blend(3, inner0, outer0), 1), (x, y, z) => Math.abs(t(x, y, z)) - 2.6), ellipsoid(mad(MID, NL, 4.6), [4.4, 4.4, 2.2])), grow(union(inner0, outer0), 0.05)), 0.4, 1.8, 2);
  const lid = both(box([-1.2, 21, 7], [4.4, 5, 5.5], 1), (x, y, z) => -radiusLow(x, y, z) - 60), dug = ellipsoid([4, 21, 3.4], [5, 6.4, 5.2]);
  const film = both(rough(blend(3, capsule([20, 8, 6], [22, -26, 2], 4.6), capsule([9, 10, 13], [11, -26, 12], 4.6), capsule([14, 4, 9], [16, -24, 7], 4)), 0.9, 3.4, 5), (x, y, z) => grow(handSkin, 4)(x, y, z));
  const tendon = (id: string, name: [string, string], pts: V3[], r: number, hidden = false): NonNullable<FieldSpec["tubes"]>[number] => ({ id, name: n(...name), kind: "tendon", pts: pts.map(pt), r, moves: 0.3, critical: true, hidden });
  const L = ["the long radial wrist extensor", "桡侧腕长伸肌腱"] as [string, string], T = ["the short extensor of the thumb", "拇短伸肌腱"] as [string, string];
  return {
    ...camera(92, { target: [-2, -8, -12], tilt: 0.12 }),
    volumes: [
      S.shut, S.held,
      { id: "radius", name: n("the end of the radius", "桡骨远端"), solid: inn(radiusLow), ...B([-15, -12, -12], [21, 40, 14]), h: 0.62, moves: 0, layers: boneIn(inn(radiusLow), 1.7, { joint: inn(ellipsoid([4, -10.4, 0], [15.6, 12.6, 12])) }) },
      { id: "carpals", name: n("the other wrist bones", "其他腕骨"), solid: inn(both(carpals, (x) => -6 - x)), ...B([-8, -40, -16], [26, 2, 10]), h: 0.75, moves: 0, still: true, layers: [{ kind: "cartilage", in: rough(() => 0.1, 2, 5, 3) }, { kind: "limb-ligament" }] },
      { id: "old", name: n("the two ends of the scaphoid", "舟骨两断端"), solid: inn(rough(union(inner0, outer0), 0.15, 1.5, 2)), ...B([-1, -29, -16], [23, 2, 10]), h: 0.42, moves: 0, layers: [{ kind: "sclerotic", in: inn((x, y, z) => Math.abs(t(x, y, z)) - 2.4) }, ...boneIn(inn(union(both(scaphoid, (x, y, z) => t(x, y, z) - 0.6), outer0)), 1.1, { joint: inn(cut(grow(scaphoid, 1), capsule([14, -6, 6], [18, -20, 1], 4))) })] },
      ...([["inner", inner, ["the near half", "舟骨近端骨块"], [-1, -20, -9], [18, 2, 10]], ["outer", outer, ["the far half", "舟骨远端骨块"], [5, -29, -14], [22, -10, 6]]] as [string, Sdf, [string, string], V3, V3][]).map(([id, s, nm, lo, hi]) => ({ id, name: n(...nm), solid: inn(s), ...B(lo, hi), h: 0.42, moves: 0, hidden: true, layers: boneIn(inn(scaphoid), 1.1, { joint: inn(cut(grow(scaphoid, 1), capsule([14, -6, 6], [18, -20, 1], 4))) }) })),
      { id: "fill", name: n("the graft", "植骨"), solid: () => 5, ...B([3, -22, -10], [20, -5, 8]), h: 0.42, moves: 0, layers: [{ kind: "graft" }, { kind: "gel" }] },
      { id: "scar", name: n("the scar between the ends", "断端间瘢痕组织"), solid: inn(scar), ...B([3, -22, -10], [22, -5, 9]), h: 0.42, moves: 0.2, loose: true, layers: [{ kind: "scar" }] },
      { id: "capsule", name: n("the capsule of the wrist", "腕关节囊"), solid: inn(cap), ...B([-14, -31, -8], [28, 9, 16]), h: 0.62, moves: 0.3, fibre: [1, 0.2, 0], layers: [{ kind: "limb-ligament" }] },
      { id: "film", name: n("the loose tissue round the tendons", "肌腱周围疏松组织"), solid: inn(cut(film, grow(cap0, 2.4))), ...B([2, -28, -4], [30, 14, 20]), h: 0.62, moves: 0.6, loose: true, hidden: true, layers: [{ kind: "fat", in: rough(() => 0.1, 3, 5, 6) }, { kind: "limb-film" }] },
    ],
    tubes: [
      tendon("ecrl", L, [[7, 34, 11], [8, 8, 13], [10, -14, 12.6], [12, -40, 8]], 2.1), tendon("epb", T, [[17, 30, 5], [20, 6, 6], [22.5, -14, 4.4], [29, -42, 1]], 1.6),
      tendon("ecrl2", L, [[-6, 36, 11], [-6, 20, 12.5], [-2.5, 2, 14.5], [0, -14, 14], [10, -40, 8]], 2.1, true), tendon("epb2", T, [[18, 30, 3], [24, 6, 3.4], [27, -14, 1.5], [30, -42, 0]], 1.6, true),
      { id: "artery", name: n("the radial artery in the snuffbox", "鼻烟窝内桡动脉"), kind: "artery", pts: ([[18, 24, -10], [22, 2, -6], [22, -14, -3], [19.5, -26, 3], [15, -34, 4]] as V3[]).map(pt), r: 1.35, flow: "artery", critical: true, moves: 0.3 },
      { id: "srn", name: n("a branch of the superficial radial nerve", "桡神经浅支分支"), kind: "nerve", pts: ([[20, 34, 9], [23.4, 10, 8.4], [25.6, -12, 6], [29, -36, 4]] as V3[]).map(pt), r: 0.75, critical: true, hidden: true, moves: 0.5 },
      { id: "feeder", name: n("the vessels entering the dorsal ridge", "舟骨背嵴滋养血管"), kind: "artery", pts: [pt([21, -21, 0]), pt([18, -20.4, 1.6]), pt(onto(scaphoid, [14.6, -18.6, 12], [0, 0, -1]))], r: 0.5, flow: "artery", critical: true, moves: 0 },
    ],
    slits: [S.slit,
      { id: "cap", name: n("the capsule, in line with the scaphoid", "关节囊（沿舟骨纵轴）"), path: [-11, -5, 1, 7, 12].map((k) => mad(pt(mad(MID, AX, k)), N, 9)), out: N, depth: 6, max: 15, in: ["capsule"], spring: 0.2, thread: "vicryl" },
      { id: "donor", name: n("a short cut just above the knob on the back of the radius", "Lister结节近侧小切口"), path: [31, 25, 19, 13].map((y): V3 => [pt([0, y, 0])[0], -10.4, 0]), out: norm([0, -0.12, 1]), depth: 14, max: 14, in: ["skin", "wall"], spring: 0.2, thread: "nylon" }],
    regions: {
      film: { in: "film", region: () => -1, ...B([2, -28, -4], [30, 14, 20]), name: n("the two tendons", "两条肌腱") },
      scar: { in: "scar", region: () => -1, ...B([3, -22, -10], [22, -5, 9]), name: n("the break", "骨折断端") },
      fresh: { in: "old", region: inn((x, y, z) => Math.abs(t(x, y, z) + 0.3) - 2.1), ...B([1, -23, -11], [22, -4, 9]), name: n("the hard dead bone, back to bone that bleeds", "硬化坏死骨（至骨面渗血）") },
      cup: { in: "old", region: inn(ellipsoid(mad(MID, AX, -0.3), [4.4, 4.4, 4.6])), ...B([4, -19, -7], [18, -7, 5]), name: n("a hollow in the middle of each end", "两断端中央凹形植骨床") },
      cancellous: { in: "radius", region: inn(dug), ...B([-2, 13, -3], [10, 29, 10]), name: n("spongy bone from the radius", "桡骨远端松质骨") },
      base: { in: "fill", region: inn(both(room, (x, y, z) => dot(sub([x, y, z], MID), NL) + 1.4)), ...B([3, -22, -10], [20, -5, 8]), name: n("the floor of the bed, a third of the way up", "植骨床底部（约占横截面三分之一）") },
      bmp: { in: "fill", region: inn(both(grow(room, -0.9), (x, y, z) => Math.abs(dot(sub([x, y, z], MID), NL) - 0.1) - 1.7)), ...B([3, -22, -10], [20, -5, 8]), name: n("rhBMP-2, clear of both sides", "rhBMP-2（两侧不外露）") },
      wrap: { in: "fill", region: inn(room), ...B([3, -22, -10], [20, -5, 8]), name: n("the rest of the graft, over and round it", "其余松质骨（包裹覆盖）") },
    },
    margins: [
      { id: "lid", in: "radius", region: inn(box([4.6, 21, 9], [3.4, 5, 4], 0.8)), ...B([-1, 14, 3], [10, 28, 15]), width: 0.7, name: n("a small window of bone just above the knob", "Lister结节近侧骨皮质窗") },
      { id: "outerM", in: "outer", region: () => -1, ...B([5, -29, -14], [22, -10, 6]), along: [pt(mad(MID, AX, 7.5))], name: n("the far half of the scaphoid", "舟骨远端骨块") },
    ],
    props: [
      sheetAt(-58, 110), sleeveAt("sleeve", [-54, -11, -25], [-1, 0, 0], 37, { length: 60, r1: 44 }), 
      ...M,
      { id: "r1", model: "lever", at: pt([-1, -11, 12]), dir: norm([0.02, 0.3, 1]), up: norm([0, -1, 0.1]), size: 11, args: { rise: 18 } }, { id: "r2", model: "lever", at: pt([26, -10, 1]), dir: norm([0, -0.2, 1]), up: norm([0.1, 1, 0]), size: 11, args: { rise: 20 } },
    ],
    spots: { arm: [-40, -14, -1], epbAt: pt([22, -10, 6]), ecrlAt: pt([9.5, -10, 14.6]), gap: pt(mad(MID, NL, 4)), donorAt: pt([4.6, 21, 9]), staple: pt(SEAT), bleed: pt([12, -4, 8]), warmAt: pt(mad(SEAT, OUT, 2)) },
    lo: [-70, -58, -62], hi: [86, 56, 14], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
/** The staple in its bowl of ice water. */
const dish = (): FieldSpec => ({
  ...camera(70, { target: [0, 0, 6], tilt: 0.45 }),
  volumes: [{ id: "none", solid: () => 5, lo: [-4, -4, -4], hi: [4, 4, 4], h: 2, moves: 0, hidden: true, layers: [{ kind: "steel" }] }],
  props: [sheetAt(-2, 80), { id: "bowl", model: "limb-bowl", at: [0, 0, 0], size: 26, shown: true }, { id: "cold", name: n("the staple in ice water", "冰水中的钉脚固定器"), model: "limb-niti", at: [0, 1, 12.5], dir: [0, -0.93, 0.36], up: [0, 0.36, 0.93], size: 0.9, args: { w: 17, leg: 14, shut: 0.02, apart: -0.24, rise: 0 } }],
  spots: { cold: [0, 0, 12] }, lo: [-40, -30, -4], hi: [40, 30, 30], drape: { shape: "none", w: 1, h: 1, z: 0 },
});
/** The C-arm, back of the hand up. */
const X: Frame = { o: [0, -8, 0], e: [[-1, 0, 0], [0, -1, 0], [0, 0, 1]] };
function fluoro(): FieldSpec {
  const b = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(X, lo, hi);
  return screen({
    size: 96, at: [-2, 2, 0], flesh: lay(X, handSkin), box: { lo: [-46, -42, -30], hi: [40, 48, 26] }, soft: 0.012, bone: 0.085,
    bones: [
      { id: "rad", name: ["the radius", "桡骨"], solid: lay(X, radiusLow), core: lay(X, grow(radiusLow, -1.2)), fill: 0.42, ...b([-15, -12, -12], [21, 36, 14]), h: 0.6 }, { id: "uln", solid: lay(X, ulnaLow), core: lay(X, grow(ulnaLow, -1.2)), fill: 0.42, ...b([-28, -6, -9], [-10, 36, 13]), h: 0.6 },
      { id: "car", solid: lay(X, carpals), core: lay(X, grow(carpals, -0.8)), fill: 0.55, mu: 0.07, ...b([-28, -40, -16], [27, 2, 11]), h: 0.6 }, { id: "meta", solid: lay(X, metacarpals), core: lay(X, grow(metacarpals, -1.1)), fill: 0.45, ...b([-30, -58, -18], [36, -34, 12]), h: 0.7 },
      { id: "sca", name: ["the scaphoid", "舟骨"], solid: lay(X, union(inner, outer)), core: lay(X, grow(union(inner, outer), -0.8)), fill: 0.55, mu: 0.085, ...b([-1, -29, -14], [22, 2, 10]), h: 0.5 }, { id: "gr", solid: lay(X, room), ...b([3, -22, -10], [20, -5, 8]), h: 0.5, mu: 0.05, core: () => 5 },
    ],
    props: metal(X).filter((q) => q.id === "staple" || q.id === "axis"),
    spots: { length: at(X, MID), leg0: at(X, mad(P0, OUT, -5)), leg1: at(X, mad(P1, OUT, -5)), joint: at(X, [6, 1, 0]) },
  });
}
op({
  num: 82, field, also: { film: fluoro, dish },
  steps: {
    tourniquet: [
      { do: "hold", at: "arm", tool: "swab", s: 1.6, of: n("the arm: wrap the rubber bandage from the hand up to drive the blood out", "上肢：自手部向近端缠绕驱血带") },
      { do: "dial", label: n("upper-arm tourniquet pressure", "上臂止血带压力"), unit: "mmHg", min: 100, max: 350, step: 10, start: 150, ok: [180, 230], on: (th, v) => void (th.body.tourniquet = v), say: n("Set it from his systolic pressure: add 50 to 100 mmHg", "按收缩压设定：加50~100 mmHg") },
      { do: "press", label: n("Say the time aloud: tourniquet up", "大声报时：止血带已充气"), cue: "click" },
    ],
    exposure: [
      { do: "cut", slit: "wound", then: (th) => parted(th, "wound"), say: n("Cut the skin across the wrist crease on the thumb side. Only the skin: a branch of the nerve lies just beneath", "沿腕横纹背桡侧横行切开皮肤，仅切皮肤，其下即为桡神经浅支") },
      { do: "open", slit: "wound", then: (th) => held(th, ["film", "srn"]) },
      { do: "clear", region: "film", tool: "dissector", share: 0.62, say: n("Spread the fat bluntly and find the two tendons", "钝性分离皮下组织，找到两条肌腱") },
      { do: "hold", at: "ecrlAt", tool: "retractor", s: 1, of: n("the long wrist extensor: draw it to the little-finger side", "桡侧腕长伸肌腱：向尺侧牵开"), then: (th) => { th.field.show("ecrl", false); th.field.show("ecrl2"); th.field.show("r1"); } },
      { do: "hold", at: "epbAt", tool: "retractor", s: 1, of: n("the short thumb extensor: draw it to the thumb side", "拇短伸肌腱：向桡侧牵开"), then: (th) => { th.field.show("epb", false); th.field.show("epb2"); th.field.show("r2"); } },
      { do: "cut", slit: "cap", tool: "scalpel", then: (th) => parted(th, "cap"), say: n("Open the capsule in line with the scaphoid. Strip as little as you can: the bone is fed along its ridge", "沿舟骨纵轴切开关节囊，尽量少剥离，舟骨血供经背嵴进入") },
      { do: "open", slit: "cap" },
    ],
    debridement: [
      { do: "clear", region: "scar", tool: "curette", share: 0.6, say: n("Curette the scar out of the break", "刮除断端间瘢痕组织") },
      { do: "eat", region: "fresh", tool: "curette", share: 0.7 },
      { do: "eat", region: "cup", tool: "burr", share: 0.66, then: (th) => bled(th, 2, "gap") },
    ],
    "radius-graft": [
      { do: "hold", at: "gap", tool: "probe", s: 1.6, of: n("the gap, with the bone drawn out to length", "试复位后的骨缺损"), reads: { label: n("Gap at full length", "恢复长度后的缺损"), from: 1, to: 5, unit: "mm", digits: 1 } },
      { do: "cut", slit: "donor", then: (th) => parted(th, "donor") }, { do: "open", slit: "donor" },
      { do: "sep", margin: "lid", tool: "osteotome", share: 0.75, say: n("Open a small window in the back of the radius with the fine osteotome", "用骨凿在桡骨远端背侧皮质开窗") }, { do: "take", margin: "lid" },
      { do: "eat", region: "cancellous", tool: "curette", share: 0.66, then: (th) => bled(th, 3, "donorAt") },
    ],
    reduction: [
      { do: "reduce", piece: "outerM", tool: "clamp-forceps", first: (th) => { th.field.show("old", false); th.field.show("inner"); th.field.show("outer"); apart(th, "outerM", mul(way(F, AX), -4.6), 0.28, F.e[1]); }, say: n("Draw the far half out and up until the bone has its length and its curve again", "将远端骨块牵出并背伸，恢复舟骨长度与弧度") },
      { do: "drill", ...track({ props: M } as FieldSpec, "axis"), r: 0.75, vol: "inner", prop: "axis", tool: "limb-wire" },
    ],
    "staple-prep": [
      { do: "inflate", in: "dish", prop: "cold", tool: "limb-hands", first: (th) => { const q = th.field.props.get("cold")!; q.shown = 1; q.phase = q.goalPhase = 1; }, label: n("Legs spread in the ice water", "冰水中撑开两钉脚"), unit: "°", ok: [88, 96], max: 120, s: 2.2 },
      { do: "place", in: "main", prop: "guide", tool: "holder", tol: 4, say: n("Set the guide across the graft gap, square to the break and off the joint surface", "将导向器跨骨折线放置，尽量垂直骨折线，避开关节面") },
      ...legs.map((q, i): Goal => ({ do: "drill", at: q.at, to: q.to, r: 0.75, vol: i ? "outer" : "inner", of: n(i ? "the hole in the far half" : "the hole in the near half", i ? "远端骨块钉孔" : "近端骨块钉孔") })),
      { do: "look", in: "film", spots: ["leg0", "leg1", "joint"], s: 0.6, first: (th) => th.field.show("axis"), say: n("C-arm: length back, wire down the axis, both holes clear of the joint", "C臂透视：长度恢复，克氏针居长轴，两孔均未进入关节面") },
      { do: "hold", in: "main", at: mad(M[3].at, M[3].dir!, 12), tool: "driver", s: 1, cue: "ratchet", first: (th) => th.field.show("guide", false), of: n("the wire: back it out", "临时克氏针：退出"), then: (th) => th.field.show("axis", false) },
    ],
    "graft-bmp": [
      { do: "wash", at: "gap", ml: 200 }, { do: "dry", say: n("Dab the bed dry. Nothing is washed after this", "吸干并蘸干植骨床，此后不再冲洗") },
      { do: "pack", region: "base", layer: 0, of: n("spongy bone on the floor of the bed, a third of the way up", "松质骨铺底，约占横截面三分之一") },
      { do: "pack", region: "bmp", layer: 1, tool: "limb-lay", of: n("rhBMP-2, 0.25 mg, not reaching either side", "rhBMP-2（0.25 mg），两侧不外露") },
      { do: "pack", region: "wrap", layer: 0, of: n("the rest of the bone, so that none of it shows", "其余松质骨，完全包裹覆盖") },
    ],
    "staple-fixation": [
      { do: "place", prop: "staple", tool: "holder", hits: 4, tol: 4, say: n("Hold the bone reduced, bring both legs to their holes, then tap the staple home", "维持舟骨复位，将两钉脚对准钉孔，再用小锤轻敲至完全就位") },
      { do: "inflate", prop: "warm", tool: "limb-warm", first: (th) => { th.field.show("staple", false); th.field.show("warm"); }, label: n("Warm compress on the staple", "温敷钉脚固定器"), unit: "°C", ok: [43, 47], max: 56, s: 3, then: (th) => { const q = th.pieceOf("outerM"); q.goal = mul(way(F, AX), -0.5); th.cue("click"); } },
      { do: "hold", at: "gap", tool: "probe", s: 1.4, of: n("the break, while the wrist is moved: it must stay shut", "活动腕关节，检查断端稳定性"), reads: { label: n("Movement at the break", "断端活动"), from: 1.5, to: 0, unit: "mm", digits: 1 } },
      { do: "look", in: "film", spots: ["length", "leg0", "leg1"], s: 0.6, first: (th) => { th.field.show("axis", false); th.field.show("staple"); const q = th.field.props.get("staple")!; q.phase = q.goalPhase = 1; } },
    ],
    closure: [
      { do: "stitch", in: "main", slit: "cap", n: 4 },
      { do: "stitch", slit: "donor", n: 3, first: (th) => { shut(th, ["r1", "r2", "warm", "staple", "ecrl2", "epb2", "srn"]); const s = th.field.slit("cap"); s.stitches.length = 0; th.field.show("capsule", false); }, then: sewn(limb, "donor") },
      { do: "stitch", slit: "wound", n: 5, then: sewn(limb) },
      { do: "dial", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 260, step: 10, start: 210, ok: [0, 0], on: (th, v) => { th.body.tourniquet = v; bled(th, 5); } },
    ],
  },
  hazards: { "wide-stripping": { hurts: ["feeder"], notes: ["outside"] }, "staple-in-joint": { notes: ["malposition", "off-axis", "too-deep", "plunge"] } },
  synthetic: ["tourniquet pressure (180 to 230 mmHg accepted: systolic pressure, about 128 mmHg, plus 50 to 100 after BOAST 2021)", "shape of the nonunion and of the collapse, and a gap of about 5 mm at full length", "a separate short cut over the back of the radius for the graft: the report gives only the window in the bone", "staple size (legs about 13 mm apart, 10 mm long)", "place of the radial artery, the nerve branch and the vessels of the ridge", "wash volume", "stitches of the capsule", "the C-arm picture is drawn from the model", "width of the staple holes (1.5 mm)"],
});
void sphere;
