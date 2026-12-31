/** 027 · Root ends of 24 and 25 with a robot arm holding the bur: trapezoid flap, planned windows, 2 mm off each root, granulation curetted by hand, MTA, bone mineral under two layers of collagen membrane, seven stitches. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { behind, closed, flap, grains, guards, hang, jaw, kept, laid, markers, mouthVols, papillae, sameIn, seen, shut, splint, teethVol, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

/** Where the bone is lost: round 24 (it has broken through the outer plate) and round 25. */
const A24: V3 = [-3.5, 12.6, 0.9], A25: V3 = [3.9, 12.2, 0.2];
const c24 = rough(ellipsoid(A24, [3.2, 3.6, 3.9]), 0.35, 2.2, 5), c25 = rough(ellipsoid(A25, [2.9, 3.3, 3.4]), 0.3, 2.2, 8), lost: Sdf = (x, y, z) => Math.min(c24(x, y, z), c25(x, y, z));
const thin: Sdf = (x, y, z) => lost(x, y, z) - 1.05;
const make = (lip = true, fine?: number) => jaw({ arch: "upper", at: 24.5, teeth: [21, 22, 23, 24, 25, 26, 27], as: { 24: "U4s" }, fold: 21, lip: lip ? 0.75 : 0, hollow: lost, fine });
type J = ReturnType<typeof make>;
const ends = (j: J): [number, number] => { const a = j.tooth(24), b = j.tooth(25); return [a.s - a.half, b.s + b.half]; };
const lift = (j: J, base = -17.4) => { const [a, b] = ends(j); return flap(j, { from: a - 0.2, to: b + 0.2, base, sides: [3.2, 3.2], name: ["the trapezoid flap at 24 and 25", "24、25梯形黏骨膜瓣"] }); };
const guide = (j: J): string => splint(j, "027-guide", [21, 22, 23], { parts: () => markers([-15, -8, 2], [-5, -3, 12]) });

function field(): FieldSpec {
  const j = make(), F = lift(j), own = [24, 25], [a, b] = ends(j);
  const vols = mouthVols(j, { w: 50, y: [-11, 27], own, boneMore: [{ kind: "collagen", in: () => 9 }, { kind: "boneGraft", in: () => 9 }, { kind: "jawSpongy", in: (x, y, z) => Math.max(lost(x, y, z) - 0.5, z - 3.4) }, { kind: "jawThin", in: thin }] });
  const over: Sdf = (x, y) => Math.max(Math.abs(x - 0.2) - 8.2, Math.abs(y - 11.4) - 5.4);
  return {
    ...seen(46, [0, 5.2, 0], -3),
    volumes: [
      ...vols, closed(vols.find((v): v is VolSpec => v.id === "gum")!, [F]),
      teethVol("t24", own.map(j.tooth), 0.27, { name: n("24 and 25", "24、25牙"), more: [{ kind: "porcelain", in: (_x, y) => 2.3 + y }], fill: () => "gutta" }), behind(j),
      { id: "gran", name: n("the granulation tissue at the root ends", "根尖肉芽组织"), solid: (x, y, z) => Math.max(lost(x, y, z) + 0.05, 0.05 - j.roots(x, y, z), j.whole(x, y, z) - 0.15), lo: [-7.4, 8, -4], hi: [7.4, 17, 7], h: 0.3, moves: 0.2, layers: [{ kind: "granuloma" }] },
    ],
    slits: [F.slit, papillae(j, "pap", [a, (a + b) / 2, b]), upright(j, F, 0), upright(j, F, 1)],
    margins: [F.margin],
    regions: {
      sheet1: { in: "bone", region: laid(j.whole, over, 0.5), lo: [-9, 5, 0], hi: [9, 18, 9], name: n("the grafted cavity: first layer of membrane", "植骨区：第一层胶原膜") },
      sheet2: { in: "bone", region: laid(j.whole, (x, y, z) => over(x * 0.93 - 0.5, y * 0.95 + 0.4, z), 0.42, 0.45), lo: [-9.6, 4.6, 0], hi: [9.8, 18.4, 9.6], name: n("the grafted cavity: second layer of membrane", "植骨区：第二层胶原膜") },
    },
    props: [
      ...guards(20.4),
      { id: "guide", name: n("the positioning guide with its markers", "带标记点的定位导板"), model: "mouth:shape", at: [0, 0, 0], up: [0, 1, 0], args: { of: guide(j), sink: 0 } },
      { id: "arm", name: n("the robot's handpiece", "机械臂手机"), model: "robot-cut", at: [9, 10, 26], dir: [0.1, 0.12, 0.98], up: [0, 1, 0], size: 1.2, args: { burr: true, length: 12, head: 2.6, travel: 0, marker: false } },
    ],
    spots: { f1: j.face(j.gum, a + 3.5, -15), f2: j.face(j.gum, b - 3.5, -14.5), test: j.face(j.gum, (a + b) / 2, -4), palate: j.face(j.gum, (a + b) / 2, j.edge((a + b) / 2) - 1.5), m1: [-15, -7, 6], m2: [-6.5, -6, 6], m3: [9, -5.5, 6], look24: [-3.5, 12, 5.5], look25: [3.9, 12, 5] },
    lo: [-30, -14, -14], hi: [30, 28, 16],
  };
}
/** Through the microscope, from above the root ends. */
function micro(): FieldSpec {
  const j = make(false, 0.3), F = lift(j, -19), lo: V3 = [-12, 3, -6.5], hi: V3 = [12, 21.5, 8.5], v = mouthVols(j, { w: 16, y: [3, 21.5], own: [24, 25], boneH: 0.21, gumH: 0.34, boneMore: [{ kind: "jawSpongy", in: (x, y, z) => Math.max(lost(x, y, z) - 0.55, z - 3.3) }, { kind: "jawThin", in: thin }] });
  for (const q of v) if (!q.id.startsWith("T")) (q.lo = lo), (q.hi = q.id === "gum" ? [12, 24, 12] : hi);
  const gum = v.find((q) => q.id === "gum")!, g0 = gum.solid;
  gum.solid = (x, y, z) => Math.max(g0(x, y, z), -F.margin.region(x, y, z));
  const one = (id: 24 | 25) => {
    const t = j.tooth(id), tip = t.out(0, -14, 0), level = tip[1] - 2, c = id === 24 ? c24 : c25, A = id === 24 ? A24 : A25, on = t.out(0, -12, 0), deep = t.out(0, -9, 0), f: V3 = [on[0], level, on[2]], z = j.face(j.whole, t.s, -level - 1.4)[2];
    const slot: Sdf = (x, y, z2) => { const [u, , w] = t.into(x, y, z2); return Math.hypot(u, Math.max(0, Math.abs(w) - 1.25)) - 0.5; };
    return {
      t, level, c, A, f, deep, start: [A[0], level + 1.3, z + 0.3] as V3, end: [A[0], level + 1.3, f[2] + 2.4] as V3, stop: [A[0], level + 1.3, f[2] - 3.4] as V3,
      root: { id: `r${id}`, name: n(`the root of ${id}`, `${id}牙根`), solid: t.solid, lo: [tip[0] - 3.8, 3, -5.6], hi: [tip[0] + 3.8, tip[1] + 0.8, 5.8], h: 0.16, moves: 0, layers: [{ kind: "gutta", in: (x, y, z2) => Math.max(t.canal(x, y, z2) - 0.12, y - level + 0.8 + 0.5 * Math.sin(x * 4)) }, { kind: "canalOpen", in: t.canal }, { kind: "root", to: 0.3 }, { kind: "dentin" }, { kind: "mta" }] } as VolSpec,
      lesion: { id: `l${id}`, name: n(`the granulation tissue at ${id}`, `${id}根尖肉芽组织`), solid: (x, y, z2) => Math.max(c(x, y, z2) + 0.05, 0.05 - t.solid(x, y, z2), j.whole(x, y, z2) - 0.3), lo: [A[0] - 3.7, 8.2, -4], hi: [A[0] + 3.7, 17, 7.2], h: 0.22, moves: 0.2, layers: [{ kind: "granuloma" }, { kind: "boneGraft" }] } as VolSpec,
      apex: { id: `a${id}`, in: `r${id}`, region: (_x: number, y: number) => level - y, lo: [tip[0] - 3.6, level - 0.6, -4.6] as V3, hi: [tip[0] + 3.6, level + 0.6, 4.8] as V3, width: 0.3, name: n(`the end of ${id}, 2 mm`, `${id}根尖2 mm`) },
      region: { in: `l${id}`, region: (x: number, y: number, z2: number) => c(x, y, z2) - 0.4, lo: [A[0] - 3.7, 8.2, -4] as V3, hi: [A[0] + 3.7, 17, 7.2] as V3, name: n(`the bony cavity at ${id}`, `${id}根尖骨腔`) },
      slot: { in: `r${id}`, region: (x: number, y: number, z2: number) => Math.max(slot(x, y, z2), y - level, level - 3 - y), lo: [f[0] - 1.2, level - 3, f[2] - 2.6] as V3, hi: [f[0] + 1.2, level + 0.05, f[2] + 2.6] as V3, name: n(`the root end of ${id}`, `${id}根尖断端`) },
      graft: { in: `l${id}`, region: kept((x: number, y: number, z2: number) => { const q = c(x, y, z2) + 0.05; return q > 0.6 ? q : Math.max(q, j.whole(x, y, z2) + 0.3 + grains(x, y, z2), level > y && t.solid(x, y, z2) < 0.1 ? 1 : -9); }), lo: [A[0] - 3.7, 8.2, -4] as V3, hi: [A[0] + 3.7, 17, 6.4] as V3, name: n(`the cavity at ${id}, filled with bone mineral`, `${id}骨腔（填入Bio-Oss）`) },
    };
  };
  const p = one(24), q = one(25);
  return {
    ...seen(21, [0, 11.4, 0.6], 33, { view: "micro" }),
    volumes: [...v, p.root, q.root, p.lesion, q.lesion],
    regions: {
      l25: q.region, l24: p.region, s24: p.slot, s25: q.slot, g24: p.graft, g25: q.graft,
      front24: { in: "l24", region: (x, y, z) => Math.max(c24(x, y, z) - 0.4, 3.0 - z), lo: [A24[0] - 3.7, 8.2, 3.0], hi: [A24[0] + 3.7, 17, 7.2], name: n("the granulation tissue that has broken through the outer plate at 24", "24颊侧穿出骨板的肉芽组织") },
      rim25: { in: "bone", region: (x, y, z) => Math.max(thin(x, y, z) - 0.1, 0.9 - z, Math.hypot(x - A25[0], y - A25[1]) - 3.1, q.level - 0.9 - y), lo: [A25[0] - 3.1, q.level - 0.9, 0.9], hi: [A25[0] + 3.1, 15.4, 7.6], name: n("the edges of the window at 25", "25骨窗边缘") },
      rim24: { in: "bone", region: (x, y, z) => Math.max(thin(x, y, z) - 0.1, 0.9 - z, Math.hypot(x - A24[0], y - A24[1]) - 3.3, p.level - 0.9 - y), lo: [A24[0] - 3.3, p.level - 0.9, 0.9], hi: [A24[0] + 3.3, 16, 7.6], name: n("the edges of the window at 24", "24骨窗边缘") },
    },
    margins: [p.apex, q.apex],
    props: [
      { id: "cut25", name: n("the robot's bur, over 25", "机械臂钻针（25）"), model: "robot-cut", at: q.end, dir: [0, 0, 1], up: [0, 1, 0], size: 1.6, args: { burr: true, length: 5, head: 2.6, travel: 7, marker: false } },
      { id: "cut24", name: n("the robot's bur, over 24", "机械臂钻针（24）"), model: "robot-cut", at: p.end, dir: [0, 0, 1], up: [0, 1, 0], size: 1.6, args: { burr: true, length: 5, head: 2.6, travel: 7, marker: false } },
      { id: "new", name: n("the fresh bur", "更换的钻针"), model: "robot-burr", at: [p.start[0], p.start[1], p.start[2] + 5], dir: [0, 0, 1], up: [0, 1, 0], size: 1.6, args: { length: 5 } },
    ],
    spots: { w25: q.start, e25: q.end, s25: q.stop, w24: p.start, e24: p.end, s24: p.stop, f25: q.f, f24: p.f, d25: q.deep, d24: p.deep, floor24: [A24[0] + 0.4, 13.6, -2.4], floor25: [A25[0], 13.2, -2.6], rim: [A24[0] - 2.6, 13, 4], bleed: [A24[0], 14, -2] },
    lo, hi,
  };
}
/** The apex goes as the bur passes. */
const off = (id: 24 | 25) => (t: Theatre): void => { const q = t.pieceOf(`a${id}`); (q.out = true), (q.fade = 0); t.field.show(`cut${id}`, false); t.clear(`rim${id}`); t.field.epoch++; };
const leave = (t: Theatre): void => {
  const open: Sdf = (x, y, z) => Math.max(Math.min(Math.hypot(x - A24[0], y - A24[1]) - 3.2, Math.hypot(x - A25[0], y - A25[1]) - 3.0) + 0.3 * Math.sin(x * 2 + y), 0.6 - z), J1 = make();
  sameIn(t, "bone", open, [-8, 8, 0.4], [8, 17, 9], { f: (x, y, z) => Math.max(lost(x, y, z) + 0.05, J1.whole(x, y, z) + 0.3 + grains(x, y, z)), layer: 1 });
  t.field.show("arm", false); t.field.show("gran", false);
};
const NUMB = { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" };
op({
  num: 27, field, also: { micro },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "palate"], ml: 1.8, swell: 0.45, of: n("local anaesthetic round 24 and 25: aspirate, then inject slowly", "24、25周围局部浸润麻醉：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum over 24 and 25: is it numb?", "24、25处牙龈：是否已麻木"), reads: NUMB },
    ],
    registration: [
      { do: "place", prop: "guide", say: n("Seat the guide with its markers on the front teeth. It stays there until both teeth are done", "将带标记点的导板戴入前牙并就位，两牙完成前不得取下") },
      { do: "place", prop: "arm", say: n("Bring the arm in beside the field", "将机械臂移至术区旁") },
      { do: "look", spots: ["m1", "m2", "m3"], s: 0.8, say: n("Touch the points on the guide in turn with the bur tip", "依次用钻针尖端对准导板标记点完成配准") },
      { do: "hold", at: "m2", tool: "probe", s: 1.6, of: n("the last point: read the error of registration", "末一标记点：读取配准误差"), reads: { label: n("Error", "配准误差"), from: 1.8, to: 0.3, unit: "mm", digits: 1 } },
    ],
    flap: [
      { do: "cut", slit: "flap-cut", tool: "microblade", first: (t) => t.field.show("arm", false), say: n("Trapezoid cut at 24 and 25: round the necks, with a slanting cut at each end", "24、25梯形切口：沿龈缘切开，两端作斜行松弛切口") },
      { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Free the flap from the bone with the elevator", "骨膜剥离器贴骨面剥离黏骨膜瓣") },
      { do: "flap", margin: "flap", turn: 2.5, first: (t) => hang(t, lift(make())), say: n("Turn the flap up and see the granulation tissue at the root ends", "翻开黏骨膜瓣，显露根尖肉芽组织") }, { do: "seal" },
    ],
    "robot-25": [
      { do: "dial", in: "micro", label: n("planned length of root to come off 25", "25计划切除根尖长度"), unit: "mm", min: 0, max: 5, step: 0.5, start: 0, ok: [2, 2] },
      { do: "drill", at: "w25", to: "e25", r: 2.1, vol: "bone", prop: "cut25", tool: "robot-drill", ok: 1.05, say: n("Foot on the pedal: the arm opens the window over 25. Lift off when it is through", "踩下踏板，机械臂于25根尖区开窗；到位即松开") },
      { do: "drill", at: "e25", to: "s25", r: 1.9, vol: "r25", tool: "robot-drill", ok: 1.05, first: (t) => { t.field.show("cut25"); }, then: off(25), say: n("Let it take 2 mm off the root end. It alarms at the planned depth: stop there", "切除25根尖2 mm；到达计划深度报警后立即停止") },
    ],
    "curettage-25": [{ do: "eat", region: "l25", tool: "micro-curette", share: 0.82 }, { do: "wash", at: "floor25", ml: 30, of: n("the cavity at 25, with saline", "25骨腔（生理盐水）") }, { do: "dry" }],
    "robot-24": [
      { do: "place", prop: "new", tool: "holder", say: n("The arm moves over to 24: change the bur", "机械臂移至24：更换钻针"), then: (t) => t.field.show("new", false) },
      { do: "hold", in: "main", at: "m2", tool: "probe", s: 1.6, of: n("a marker on the guide: she has moved, so read the error again, and register again before you drill", "导板标记点：患者头部移动过，重新读取误差，重新配准后再钻"), reads: { label: n("Error", "配准误差"), from: 1.4, to: 0.3, unit: "mm", digits: 1 } },
      { do: "eat", in: "micro", region: "front24", tool: "micro-curette", share: 0.8, say: n("By hand: curette the granulation tissue off the cheek side first", "先手工刮除24颊侧肉芽组织") },
      { do: "drill", at: "w24", to: "e24", r: 2.2, vol: "bone", prop: "cut24", tool: "robot-drill", ok: 1.05, say: n("Foot on the pedal: the arm opens the window over 24", "踩下踏板，机械臂于24根尖区开窗") },
      { do: "drill", at: "e24", to: "s24", r: 1.9, vol: "r24", tool: "robot-drill", ok: 1.05, first: (t) => t.field.show("cut24"), then: off(24), say: n("Let it take 2 mm off the root end, and stop at the alarm", "切除24根尖2 mm，报警后立即停止") },
    ],
    "curettage-24": [
      { do: "eat", region: "l24", tool: "micro-curette", share: 0.82 }, { do: "wash", at: "floor24", ml: 30, of: n("the cavity at 24, with saline", "24骨腔（生理盐水）") }, { do: "dry" }, { do: "seal" },
      { do: "hold", at: "floor24", s: 1.4, of: n("the floor of the cavity: its depth", "骨腔底部：测量深度"), reads: { label: n("Depth", "深度"), from: 0, to: 7, unit: "mm", digits: 1 } },
      { do: "hold", at: "rim", s: 1.4, of: n("the edge of the cavity: its width", "骨腔边缘：测量宽度"), reads: { label: n("Width", "宽度"), from: 0, to: 7, unit: "mm", digits: 1 } },
    ],
    "mta-seal": [
      { do: "drill", at: "f24", to: "d24", r: 0.55, vol: "r24", tool: "ultratip", of: n("the root end of 24, along its axis", "24根尖（沿牙体长轴预备）") }, { do: "drill", at: "f25", to: "d25", r: 0.55, vol: "r25", tool: "ultratip", of: n("the root end of 25, along its axis", "25根尖（沿牙体长轴预备）") },
      { do: "pack", region: "s24", layer: 4, tool: "micro-packer", say: n("Seal the root end of 24 with MTA", "MTA封闭24根尖断端") }, { do: "pack", region: "s25", layer: 4, tool: "micro-packer", say: n("Seal the root end of 25 with MTA", "MTA封闭25根尖断端") },
    ],
    "graft-membrane": [
      { do: "pack", region: "g24", layer: 1 }, { do: "pack", region: "g25", layer: 1 },
      { do: "pack", in: "main", region: "sheet1", layer: 0, tool: "sheet-forceps", first: leave, say: n("Lay the first layer of collagen membrane over the graft", "于植骨面覆盖第一层胶原膜") }, { do: "pack", region: "sheet2", layer: 0, tool: "sheet-forceps", say: n("And a second layer over it", "再覆盖第二层胶原膜") },
    ],
    closure: [
      { do: "flap", margin: "flap", turn: 0.001, first: (t) => t.field.show("guide", false), then: (t) => shut(t, lift(make())), say: n("Both teeth are done and the guide is off. Lay the flap back", "两牙均已完成，取下导板，将瓣复位") },
      { do: "stitch", slit: "pap", n: 3, say: n("Three interrupted stitches through the papillae", "龈乳头间断缝合3针") }, { do: "stitch", slit: "flap-a", n: 2 }, { do: "stitch", slit: "flap-b", n: 2, say: n("The last two of the seven", "缝合最后两针，共七针") },
    ],
  },
  hazards: { "override-stop": { notes: ["plunge"] } },
  synthetic: [
    "local anaesthetic: volume (1.8 mL) and places of injection", "shape and place of the positioning guide (over 21 to 23) and the 0.3 mm registration error", "the check of the error before 24, after she turns her head (she is not recorded as moving)", "30 mL of saline for each cavity", "size of the two cavities (about 7 mm across and deep)", "24 shown with one root", "root ends prepared along the axis, 3 mm deep (not recorded)", "the edges of each window trimmed so that the cavity can be cleaned", "how the seven stitches are shared out: three papillae, two in each slanting cut",
  ],
});
