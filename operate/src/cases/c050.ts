/** 050 · A dumbbell tumour at C2/3 on the left, taken from both ends: from the canal through a small paramedian cut, and from outside down a 1.4 cm tube, the joint between them kept. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, cut, ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { mad, type V3 } from "../core/vec.ts";
import { back, bony, cling, nape, neckTheca, neckYellow, screen, upright } from "../fields/spine.ts";
import { n, op } from "./book.ts";

const C = nape(["C1", "C2", "C3", "C4"], "C3", { curve: 2 });
const VA = C.artery(-1), Y = 8;
/** The skin of the neck: half axes across and front to back; `arc` mm round from the midline on the left. */
const A = 63, B = 55, Z0 = -5;
const round = (arc: number): { at: V3; out: V3 } => { let s = 0, t = 0; while (s < arc) { s += Math.hypot(A * Math.cos(t), B * Math.sin(t)) * 0.002; t += 0.002; } const x = -A * Math.sin(t), z = Z0 + B * Math.cos(t), nx = x / (A * A), nz = (z - Z0) / (B * B), l = Math.hypot(nx, nz); return { at: [x, Y, z], out: [nx / l, 0, nz / l] }; };
const M = round(20), L = round(100);

/** The parts of the tumour: in the canal, in the foramen, and outside round the artery. */
const inner = rough(ellipsoid([-8.6, Y, 0.6], [6.2, 10, 6.2]), 0.5, 5, 2), waist = rough(ellipsoid([-16, Y + 0.4, -4.6], [8, 4.9, 5]), 0.4, 4, 3), outer = rough(blend(4, ellipsoid([-29, Y - 1, -9.5], [12, 12.5, 11]), ellipsoid([-20, Y - 1, -11], [7, 7.5, 7.5])), 0.9, 6, 5);
const whole = blend(3.5, inner, waist, outer);
const bones0: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 34) d = Math.min(d, C.bones[id](x, y, z)); return d; };
const eaten = cut(bones0, grow(whole, 0.7), 1);
const joint = box([-21.2, Y - 1, 2], [6.6, 14.5, 9.5], 1.5), gone = both(rough(box([-8.8, Y + 0.6, 14], [4.3, 9.2, 15], 2.4), 0.6, 3, 4), (_x, _y, z) => 1 - z);
const layer = (extra: VolSpec["layers"] = []): VolSpec["layers"] => bony([{ kind: "eaten", in: both(grow(whole, 1.5), (x) => x + 9) }, ...extra], 1.5);
const muscleBed = (o: { by: number }): Sdf => cut(cling(bones0, { by: o.by, wide: 60, bed: (x, y) => 11 - 0.004 * x * x - 0.05 * Math.abs(y - Y), floor: (x) => (x < -24 ? -6 : 5) }), grow(whole, 0.3));

/** This view is turned round the neck, so that both cuts face the surgeon: `P`, a place of the neck as it lies here. */
const PHI = 0.98, SN = Math.sin(PHI), CS = Math.cos(PHI), P = (p: V3): V3 => [p[0] * CS + p[2] * SN, p[1], -p[0] * SN + p[2] * CS];
function neck(): FieldSpec {
  const outside: Sdf = (x1, y, z1) => { const x = x1 * CS - z1 * SN, z = x1 * SN + z1 * CS, w = 1 + 0.0012 * (Y - y) + (y < -26 ? 0.0006 * (-26 - y) ** 1.6 : 0) + (y > 42 ? 0.0010 * (y - 42) ** 1.7 : 0), p = x / (A * w), q = (z - Z0) / (B * w), k0 = Math.hypot(p, q), k1 = Math.hypot(p / (A * w), q / (B * w)) || 1e-9; return (k0 * (k0 - 1)) / k1 + (z > 0 ? 2.4 * Math.exp(-((x / 7) ** 2)) - 1.2 * Math.exp(-(((Math.abs(x) - 19) / 10) ** 2)) : 0); };
  const m = { at: P(M.at), out: P(M.out) }, l = { at: P(L.at), out: P(L.out) }, zc = P([0, 0, Z0])[2], xc = (m.at[0] + l.at[0]) / 2;
  const skin = rough((x, y, z) => { const d = outside(x, y, z); return Math.max(d, -d - 33, Math.abs(y - Y) - 47, zc - 12 - z); }, 0.25, 9, 2);
  const ink = (len: number): V3[] => [-0.5, -0.25, 0, 0.25, 0.5].map((k): V3 => [0.3 * Math.sin(k * 7), k * len, 0.2]);
  return {
    ...upright(122, 30, 0.08, [xc, Y]), down: [-SN * 0.9, 0, -CS],
    volumes: [{ id: "wall", name: n("the back and side of the neck", "颈后外侧"), solid: skin, lo: [xc - 70, Y - 49, zc - 14], hi: [xc + 68, Y + 49, 66], h: 1.45, layers: [{ kind: "skin", in: (x, y, z) => -outside(x, y, z) - 2.2 }, { kind: "fat", in: (x, y, z) => -outside(x, y, z) - 8 }, { kind: "fascia", in: (x, y, z) => -outside(x, y, z) - 9.8 }, { kind: "muscle", in: (x, y, z) => -outside(x, y, z) - 22 }, { kind: "fascia", in: (x, y, z) => -outside(x, y, z) - 23.4 }, { kind: "muscle" }], fibre: [0.3, 1, 0] }],  /* the back of the neck has two muscle planes, with their own plane between them */
    slits: [
      { id: "medial", name: n("the cut 2 cm from the midline, 4 cm long", "距中线2 cm切口（长4 cm）"), path: [-1, -0.5, 0, 0.5, 1].map((k): V3 => [m.at[0], Y + k * 20, m.at[2]]), out: m.out, depth: 32, max: 20, in: ["wall"], thread: "nylon" },
      { id: "lateral", name: n("the cut 10 cm from the midline, 2 cm long", "距中线10 cm切口（长2 cm）"), path: [-1, -0.5, 0, 0.5, 1].map((k): V3 => [l.at[0], Y + k * 10, l.at[2]]), out: l.out, depth: 32, max: 16, in: ["wall"], thread: "nylon" },
    ],
    props: [
      { id: "inkM", name: n("the line 2 cm from the midline", "距中线2 cm标线"), model: "ink", at: m.at, dir: m.out, up: [0, 1, 0], size: 0.6, args: { along: ink(40) } },
      { id: "inkL", name: n("the line 10 cm from the midline", "距中线10 cm标线"), model: "ink", at: l.at, dir: l.out, up: [0, 1, 0], size: 0.6, args: { along: ink(20) } },
      { id: "port", name: n("a slim retractor in the inner cut", "内侧切口窄拉钩"), model: "spine-retractor", at: mad(m.at, m.out, 0.5), dir: m.out, up: [0, 1, 0], size: 30, args: { gap: 21, blade: 14, deep: 24, end: 31 } },
      { id: "dil", name: n("the dilators", "逐级扩张管"), model: "dilator", at: mad(l.at, l.out, -28), dir: l.out, up: [0, 1, 0], size: 6.4, args: { length: 60 } },
      { id: "tube", name: n("the 1.4 cm working tube", "1.4 cm工作通道"), model: "work-tube", at: mad(l.at, l.out, -28), dir: l.out, up: [0, 1, 0], size: 7, args: { length: 34, mat: "dark" } },
    ],
    spots: { m1: [m.at[0], Y + 16, m.at[2]], m2: [m.at[0], Y - 16, m.at[2]], l1: [l.at[0], Y + 8, l.at[2]], l2: [l.at[0], Y - 8, l.at[2]], bleed: m.at },
    lo: [xc - 74, Y - 74, zc - 14], hi: [xc + 74, Y + 74, 72], drape: { shape: "slot", w: 118, h: 88, z: 20 },
  };
}
/** Through the inner cut, down the microscope: the left C2 and C3 laminae, the canal and the joint. */
function medial(): FieldSpec {
  const wall = back({ top: 47, fat: 7, neck: true, len: 44, w: 92, h: 78, floor: 4, slot: 3.5, max: 27, h0: 1.5, dome: 5, at: [-15, Y] });
  const all = eaten, keep = both(all, joint), rest = cut(all, grow(joint, -0.7));
  const dura = (free: boolean): Sdf => cut(neckTheca(C, { rx: 9, rz: 6, bare: ["C3L"], squeeze: free ? undefined : { at: [-13.5, Y, 1.2], r: 12 } }), grow(free ? waist : whole, 0.4), 0.8);
  const lo: V3 = [-36, -16, -24], hi: V3 = [12, 34, 36];
  return {
    ...upright(46, 4, 0.12, [-13, Y], true),
    volumes: [
      { ...wall.volume, moves: 0.4 },
      { id: "bones", name: n("the C2 and C3 laminae", "C2、C3椎板"), solid: rest, lo, hi, h: 0.56, moves: 0, layers: layer() },
      { id: "facet", name: n("the left C2/3 joint", "左侧C2/3关节突关节"), solid: keep, lo: [-29, -8, -9], hi: [-13, 23, 13], h: 0.52, moves: 0, critical: true, layers: layer() },
      { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: neckYellow(C), lo: [-14, -20, -2], hi: [13, 34, 16], h: 0.55, moves: 0.1, layers: [{ kind: "yellow" }] },
      { id: "dura", name: n("the dura, pushed aside by the tumour", "受肿瘤推挤的硬脊膜"), solid: dura(false), lo: [-15, -20, -9], hi: [13, 36, 9], h: 0.5, moves: 0.15, beats: 0.15, critical: true, layers: [{ kind: "theca" }] },
      { id: "freed", name: n("the dura, full again", "减压后复位的硬脊膜"), solid: dura(true), lo: [-15, -20, -9], hi: [13, 36, 9], h: 0.5, moves: 0.15, beats: 0.4, critical: true, hidden: true, layers: [{ kind: "theca" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: cut(whole, grow(bones0, 0.1)), lo: [-43, -8, -23], hi: [0, 24, 9], h: 0.55, moves: 0.3, layers: [{ kind: "web", to: 0.55 }, { kind: "schwannoma" }] },
      { id: "floor", solid: cut((x, y, z) => { const t = -9 - 0.05 * Math.max(0, -x - 12) + fbm3(x / 6, y / 6, 1, 2); return Math.max(z - t, -27 - z); }, grow(union(whole, bones0), 0.3)), lo: [-44, -30, -29], hi: [20, 46, -5], h: 1.2, moves: 0.2, still: true, layers: [{ kind: "lobes" }] },
      { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: cut(muscleBed({ by: 3 }), (x, y, z) => Math.max(-x - 4.4 - 0.9 * fbm3(y / 4, z / 4, 1, 2), 6 - z)), lo: [-42, -30, -4], hi: [14, 46, 37], h: 0.95, moves: 0.15, loose: true, fibre: [0.5, 1, 0.1], layers: [{ kind: "stripped" }] },
    ],
    slits: [{ ...wall.slit, open: true }],
    regions: {
      strip: { in: "strip", region: (x, y) => Math.max(x + 0.5, -26.5 - x - 1.6 * fbm3(y / 6, 1, 1, 2), Math.abs(y - Y) - 20), lo: [-28, Y - 19, -3], hi: [-0.5, Y + 19, 37], name: n("the left C2 and C3 laminae", "左侧C2、C3椎板") },
      lamina: { in: "bones", region: gone, lo: [-14, -8.6, 2], hi: [-4.7, 17.8, 22], name: n("part of the left C2 and C3 laminae, up to the joint but not into it", "左侧C2/3部分椎板，止于关节突，不进入关节") },
      thin: { in: "flavum", region: (x) => x + 1.4, lo: [-13, -7, 0], hi: [-1.4, 18, 15], name: n("the yellow ligament over the tumour", "肿瘤表面的黄韧带") },
      inside: { in: "tumour", region: both(grow(whole, 0.6), (x) => -12.6 - x), lo: [-13, -3, -13], hi: [-1, 19, 8], name: n("the tumour in the canal", "椎管内肿瘤") },
      neck: { in: "tumour", region: both(grow(whole, 0.6), (x) => x + 12.2), lo: [-24, -2, -13], hi: [-12, 18, 3], name: n("the tumour in the foramen, from the canal side", "椎间孔内肿瘤（自椎管侧）") },
    },
    spots: { cap: [-9, Y, 6], cord: [-2, Y, 5.8], facet: [-20, Y - 6, 7.6], gate: [-14.4, Y, -2], bleed: [-10, Y, 4] },
    props: [{ id: "spread", model: "spine-retractor", at: [-15, Y, 44], up: [0, 1, 0], size: 40, args: { gap: 31, blade: 22, deep: 26, end: 26 }, shown: true }],
    lo: [-46, -34, -24], hi: [28, 50, 50], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
/** Down the tube from the side: the outer part of the tumour, with the vertebral artery running through it. */
function lateral(): FieldSpec {
  const clear = cut(whole, inner), va = VA, foot = -40.5;
  const meat = cut(rough((x, y, z) => { const r = Math.hypot(y - Y, (z + 9) * 0.95); return Math.max(foot + 0.6 - x - 3.2 * Math.exp(-(((r - 9) / 3) ** 2)), x + 22, 6.2 - r + 0.18 * (x + 40)) * 0.8; }, 0.9, 5, 6), grow(union(whole, bones0), 0.25));
  const deep = cut(rough((x, y, z) => Math.max(-x - 13 + 0.02 * ((y - Y) ** 2 + (z + 9) ** 2) - 0, x + 7) + 0 * (y + z), 0.8, 4, 9), grow(union(whole, bones0), 0.2));
  const size = 25;
  return {
    view: "micro", size, camera: { at: [-28 - size * 3.3, Y + 4, -7], target: [-28, Y, -9], up: [0, 1, 0], fov: 14.4 }, down: [0, 0, -1],
    volumes: [
      { id: "tumour", name: n("the tumour outside the canal", "椎管外肿瘤"), solid: clear, lo: [-43, -7, -23], hi: [-8, 22, 6], h: 0.44, moves: 0.35, layers: [{ kind: "web", to: 0.5 }, { kind: "schwannoma" }] },
      { id: "bones", name: n("C2 and C3", "C2、C3椎体"), solid: eaten, lo: [-31, -14, -26], hi: [-7, 30, 9], h: 0.56, moves: 0, critical: true, layers: layer() },
      { id: "meat", solid: meat, lo: [-46, -12, -28], hi: [-20, 28, 10], h: 0.66, moves: 0.4, fibre: [0.2, 1, 0.3], layers: [{ kind: "stripped" }] },
      { id: "deep", solid: deep, lo: [-16, -8, -24], hi: [-6, 24, 8], h: 0.8, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
      { id: "dura", name: n("the dura", "硬脊膜"), solid: neckTheca(C, { rx: 9, rz: 6, bare: ["C3L"] }), lo: [-15, -10, -9], hi: [2, 26, 9], h: 0.55, moves: 0.1, beats: 0.3, critical: true, layers: [{ kind: "theca" }] },
    ],
    tubes: [
      { id: "va", name: n("the left vertebral artery", "左椎动脉"), kind: "artery", pts: va, r: 2, flow: "artery", critical: true, moves: 0.25 },
      { id: "root", name: n("the C3 nerve root", "C3神经根"), kind: "nerve", pts: [[-7, Y + 2, -1], [-13, Y + 0.5, -5], [-20.5, Y - 1.4, -5.4], [-27, Y - 5, -5.2], [-34, Y - 11, -7]], r: 1.3, critical: true, moves: 0.3 },
    ],
    regions: {
      shell: { in: "tumour", region: both(grow(whole, 0.6), (x, y, z) => x + 18.4 + 1.3 * fbm3(y / 5, z / 5, 2, 2)), lo: [-42, -5, -21], hi: [-17, 21, 3], name: n("the tumour lateral to the artery, piece by piece", "椎动脉外侧的肿瘤，逐块切除") },
      cuff: { in: "tumour", region: both(grow(whole, 0.6), (x) => Math.max(x + 12.6, -21 - x)), lo: [-21, -3, -20], hi: [-12.6, 17, 0], name: n("the tumour round the artery and in the foramen", "包绕椎动脉及椎间孔内的肿瘤") },
      last: { in: "tumour", region: (x) => x + 9, lo: [-44, -8, -24], hi: [-9, 23, 6] },
    },
    props: [{ id: "tube", model: "work-tube", at: [foot, Y, -9], dir: [-1, 0, 0], up: [0, 1, 0], size: 7, args: { length: 34, arm: false, mat: "dark" }, shown: true }],
    spots: { va: [VA[1][0] - 2, Y + 0.5, -11.4], cap: [-40, Y, -9], gate: [-12, Y, -4], bleed: [-24, Y, -10] },
    lo: [-46, -14, -28], hi: [2, 30, 12], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const level = (): FieldSpec => ({ ...screen(C, "lat", { size: 112, at: [0, 6, -4], h: 1.05 }), props: [{ id: "needle", name: n("the marker needle, at C2/3", "定位针（C2/3）"), model: "wire", at: [-20, Y - 1, 13], dir: [0, 0.10, 1], up: [0, 1, 0], size: 0.8, args: { length: 2, out: 60 } }], spots: { c1: [0, 19, 18], c2: [0, 17, 22], c3: [0, -3, 20], gap: [0, C.at.C2[1] - 10, -15] } });

op({
  num: 50, field: neck, also: { level, medial, lateral },
  steps: {
    mark: [
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm, from the side: bring the marker needle to C2/3", "C臂侧位透视：将定位针对准C2/3") },
      { do: "look", spots: ["c2", "c3", "gap"], say: n("Count from the ring of C1 and the big process of C2: the needle points at C2/3", "从C1后弓和粗大的C2棘突计数：定位针指向C2/3") },
      { do: "hold", in: "main", at: "m1", tool: "pen", s: 1.2, of: n("the first line: 2 cm left of the midline, 4 cm long", "第一条标线：中线左侧2 cm，长4 cm"), then: (t) => t.field.show("inkM") },
      { do: "hold", at: "l1", tool: "pen", s: 1.2, of: n("the second line: 10 cm round from the midline, 2 cm long", "第二条标线：距中线10 cm，长2 cm"), then: (t) => t.field.show("inkL") },
    ],
    "medial-exposure": [
      { do: "cut", slit: "medial", to: 9, first: (t) => t.field.show("inkM", false) }, { do: "cut", slit: "medial", tool: "bovie", say: n("Go through the fascia and split the muscle down to the laminae", "切开筋膜，分开肌肉直达椎板") },
      { do: "open", slit: "medial", then: (t) => t.field.show("port") },
      { do: "clear", in: "medial", region: "strip", tool: "elevator", share: 0.62, say: n("Under the microscope: sweep the last muscle off the left C2 and C3 laminae. Leave the midline ligaments alone", "显微镜下推开左侧C2、C3椎板表面肌肉，保留中线韧带结构") },
      { do: "seal" },
    ],
    laminotomy: [
      { do: "eat", region: "lamina", tool: "burr", share: 0.72 },
      { do: "eat", region: "thin", tool: "kerrison", share: 0.6 },
      { do: "look", spots: ["facet", "cap"], say: n("The joint is whole. The tumour bulges into the canal beside the dura", "关节突关节完整。肿瘤突入椎管，位于硬脊膜旁") },
    ],
    intraspinal: [
      { do: "hold", at: "cap", tool: "bipolar", s: 1.6, of: n("the vessels on the tumour's surface", "肿瘤表面血管") },
      { do: "eat", region: "inside", tool: "cusa", share: 0.7, say: n("Take the tumour in the canal piece by piece, working away from the cord", "逐块切除椎管内肿瘤，操作方向背离脊髓"), then: (t) => { t.field.show("dura", false); t.field.show("freed"); } },
      { do: "look", spots: ["cord"], say: n("The dura fills out again and beats: the cord is free", "硬脊膜重新充盈并搏动：脊髓已减压") },
    ],
    "lateral-channel": [
      { do: "cut", in: "main", slit: "lateral", first: (t) => t.field.show("inkL", false) },
      { do: "place", prop: "dil", tool: "holder", tol: 4, say: n("Pass the dilators along the planned line, down to the tumour outside the canal. Check each one on the C-arm", "沿术前规划路径置入逐级扩张管，直至椎管外肿瘤，每一级均透视核对") },
      { do: "place", prop: "tube", tool: "holder", tol: 4, say: n("Slide the 1.4 cm working tube over them and fix it", "沿扩张管置入1.4 cm工作通道并固定"), then: (t) => t.field.show("dil", false) },
    ],
    extraspinal: [
      { do: "hold", in: "lateral", at: "va", tool: "doppler", s: 2, of: n("the vertebral artery inside the tumour: find it before any cutting", "肿瘤内的椎动脉：切除前先确认位置"), reads: { label: n("Artery flow signal", "动脉血流信号"), from: 0, to: 48, unit: "cm/s" } },
      { do: "hold", at: "cap", tool: "bipolar", s: 1.4, of: n("the capsule at the bottom of the tube, away from the artery", "通道底部的肿瘤包膜，避开动脉") },
      { do: "eat", region: "shell", tool: "cusa", share: 0.7, say: n("Take the outer tumour piece by piece. Stay off the artery you have just found", "分块切除外侧肿瘤，避开刚才确认的动脉") },
      { do: "clear", region: "cuff", tool: "micro-dissector", share: 0.45, say: n("Free the artery bit by bit. Never pull on the tumour", "逐块剥离包绕动脉的肿瘤，不可牵拉肿瘤") },
    ],
    meet: [
      { do: "eat", in: "medial", region: "neck", tool: "cusa", share: 0.55, say: n("From the canal side: take the tumour in the foramen, in front of the joint", "自椎管侧切除椎间孔内肿瘤（关节突前方）") },
      { do: "hold", at: "gate", tool: "probe", s: 1.8, of: n("the foramen: the probe passes through to the tube. The two routes have met", "椎间孔：探针可通至外侧通道，内外会师") },
      { do: "look", in: "lateral", spots: ["va", "gate"], first: (t) => t.clear("last"), say: n("Down the tube: the artery is bare and beating, and the way into the canal is open", "经通道观察：椎动脉裸露、搏动良好，与椎管相通") },
      { do: "look", in: "medial", spots: ["facet"], say: n("The left C2/3 joint is still whole: no fixation", "左侧C2/3关节突关节保持完整，无需固定") },
    ],
    closure: [
      { do: "seal" },
      { do: "stitch", in: "main", slit: "medial", n: 6, first: (t) => { for (const k of ["port", "tube"]) t.field.show(k, false); for (const x of t.field.slits) x.kerf *= 0.6; } }, { do: "stitch", slit: "lateral", n: 3 },
    ],
  },
  hazards: { facetectomy: { hurts: ["facet"] }, "traction-va": { hurts: ["va", "root"] } },
  synthetic: ["how the tumour was coagulated, broken up and freed from the artery", "that the dura was left closed and the tumour in the canal lay outside it", "sizes of the vertebrae and of each part of the tumour", "dilators under the working tube, and a slim retractor in the inner cut", "Doppler reading of the artery, and finding the artery before the outer tumour is cut", "C-arm checks of the dilators", "how each cut was closed"],
});
