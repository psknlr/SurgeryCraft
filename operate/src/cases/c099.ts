/** 099 · Left shoulder with four injuries: the acromion plated, the joint beside it held with a hook plate, a screw through the root of the coracoid, and the broken front edge of the socket put back. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, sphere, union, type Sdf } from "../core/sdf.ts";
import { add, cross, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { acromion, apart, at, bled, boneIn, boxed, camera, clavicle, coracoid, glenoid, headCap, held, hole, humerusHead, lay, limbTube, onto, own, parted, pin, scapulaBlade, screen, sewn, sheetAt, shut, skinOf, strapped, track, vanish, way, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

/* the breaks, in the shoulder's own frame (outwards, up, forwards) */
const crackA: Sdf = (x, y, z) => 0.92 * (z + 25) + 0.34 * (x - 22) + 0.9 * Math.sin(x * 0.55) + 0.5 * Math.sin(y * 0.8), offA: Sdf = (x) => 4 - x;
const base = cut(acromion, (x, y, z) => Math.max(-crackA(x, y, z) - 0.35, offA(x, y, z))), tip = both(acromion, (x, y, z) => Math.max(0.35 - crackA(x, y, z), offA(x, y, z))), acroJ = cut(acromion, (x, y, z) => Math.max(Math.abs(crackA(x, y, z)) - 0.4, offA(x, y, z)));
const nC = norm([-0.12, 0.62, 0.78]), C0: V3 = [-41.4, 23, 2], crackC: Sdf = (x, y, z) => (x - C0[0]) * nC[0] + (y - C0[1]) * nC[1] + (z - C0[2]) * nC[2] + 0.7 * Math.sin(x * 0.7) + 0.4 * Math.sin((y + z) * 0.6);
const beak = both(coracoid, (x, y, z) => 0.35 - crackC(x, y, z)), root = both(coracoid, (x, y, z) => crackC(x, y, z) + 0.35), coraJ = cut(coracoid, (x, y, z) => Math.abs(crackC(x, y, z)) - 0.4);
const nG = norm([0.30, -0.52, 0.80]), G0: V3 = [-30, -5, 4.4], crackG: Sdf = (x, y, z) => (x - G0[0]) * nG[0] + (y - G0[1]) * nG[1] + (z - G0[2]) * nG[2] + 0.5 * Math.sin(y * 0.6) + 0.3 * Math.sin(x * 0.9), offG: Sdf = (x) => -43 - x;
const rim = both(glenoid, (x, y, z) => Math.max(0.3 - crackG(x, y, z), offG(x, y, z))), neck = cut(glenoid, (x, y, z) => Math.max(-crackG(x, y, z) - 0.3, offG(x, y, z))), rimJ = cut(glenoid, (x, y, z) => Math.max(Math.abs(crackG(x, y, z)) - 0.35, offG(x, y, z)));
const face: Sdf = (x, y, z) => Math.hypot(x - 2.4, y, z) - 30.2;

/* the metal, once, for every view */
const metal = (f: Frame): Record<string, PropSpec> => {
  const up: V3 = [0, 1, 0], a = strapped(f, acromion, { id: "plateA", name: ["the distal clavicle plate on the acromion", "肩峰上的锁骨远端钢板"], line: [[-26, 60, -49], [-6, 60, -46], [12, 60, -39], [23, 60, -26], [27, 60, -11]], out: [[-0.05, 1, 0], up, up, [0.12, 0.98, 0.12], [0.24, 0.92, 0.30]], size: 8.6, args: { holes: 7, t: 2.6, flare: 1.5 } });
  const hk = strapped(f, clavicle, { id: "plateH", name: ["the clavicle hook plate", "锁骨钩钢板"], line: [[-74, 60, 9], [-54, 60, 1], [-34, 60, -7], [-16, 60, -10.6], [-6, 60, -11.6]], out: [up, up, up, up, up], size: 8.4, args: { holes: 6, t: 2.8 } });
  const M = hk.at, h = ([[-1.6, 49.4, -17], [1.6, 48.4, -22], [3.2, 46, -25.4], [5.2, 41, -26.4], [7.4, 34.4, -26], [12, 31.6, -24.6], [24, 31.4, -20]] as V3[]).map((q) => sub(at(f, q), M)), al = hk.args!.along as V3[], e = al[al.length - 1]; h.unshift(add(add(e, mul(norm(sub(al[al.length - 2], e)), 5)), mul(way(f, up), 1.3)), add(e, mul(way(f, up), 1.5)));
  const s = (id: string, name: [string, string], model: string, size: number, from: V3, to: V3, args: PropSpec["args"] = {}): PropSpec => pin(f, { id, name, model, size, from, to, args });
  const q = [a, { ...hk, model: "limb-hook-plate", args: { ...hk.args, hook: h } },
    s("kc", ["the guide wire through the coracoid", "喙突导针"], "limb-kwire", 0.7, [-42.6, 39.6, 14.2], [-37.6, 8, -13], { out: 40 }), s("cor", ["the cannulated screw through the root of the coracoid", "喙突基底空心钉"], "limb-lag", 1.9, [-42.6, 38.8, 13.6], [-37.6, 8, -13], { thread: 0.45 }),
    s("kg", ["the guide wire through the fragment", "盂骨块导针"], "limb-kwire", 0.6, [-31.6, -7.4, 13.2], [-47, -1.5, -12], { out: 46 }), s("glen", ["the cannulated screw in the socket's edge", "关节盂空心钉"], "limb-lag", 1.6, [-31.6, -7.4, 12.6], [-47, -1.5, -12], { thread: 0.5 }),
    s("anc", ["the suture anchor", "带线锚钉"], "bone-anchor", 3, [-28.6, -14.6, 8.2], [-41, -9, -1], { length: 12 })];
  return Object.fromEntries(q.map((k) => [k.id, k]));
};

/* ---------- from above: acromion and collar bone ---------- */
const A: Frame = { o: [4, -14, -50], e: [[1, 0, 0], [0, 0, 1], [0, -1, 0]] }, MA = metal(A), sa = (s: Sdf): Sdf => lay(A, s);
const topA: Sdf = (x, y, z) => { const u = x - 30, b = 5.5 - (u > 0 ? 0.021 * u * u : 0.0002 * u * u) - (y < 0 ? (u < 0 ? 0.0022 + 0.0026 * Math.exp(u / 24) : 0.0048) : 0.0040) * y * y + 1.5 * Math.exp(-(((y - 1 + 0.16 * Math.max(0, -x)) / 11) ** 2)) * Math.exp(-Math.max(0, x - 4) / 14) + 1.2 * Math.exp(-(((x - 36) / 12) ** 2) - (((y - 2) / 18) ** 2)), g = Math.hypot(1, u > 0 ? 0.042 * u : 0.002 * u, 0.009 * y); return (z - b) / g; };
const limbA: Limb = { solid: topA, lo: [-96, -66, -58], hi: [70, 66, 14], h: 1.75, fat: 7, deep: [{ kind: "periosteum", t: 2.6, near: 24 }], c: [-6, 4], long: 112, wide: 68, turn: 0.06, cutLong: 0.92, max: 22, depth: 11, line: (x) => 6 - 0.0050 * (x + 2) ** 2, floor: (x, y) => -18.5 - 0.03 * Math.abs(y) - 3 * Math.exp(-(((x - 10) / 12) ** 2)), room: grow(sa(union(clavicle, acromion)), 1.8), name: ["the skin over the top of the shoulder", "肩上方皮肤"], slit: ["the arched incision over the shoulder, 10 cm", "左肩弧形切口（约10 cm）"] };
const SA = skinOf(limbA), holesA = [0.0714, 0.2143, 0.3571, 0.5].map((u) => hole(MA.plateA, u)), holesH = [0.0833, 0.25, 0.4167, 0.5833, 0.75].map((u) => hole(MA.plateH, u));
const clip = { lo: [-92, -52, -40] as V3, hi: [64, 56, 8] as V3 };
function above(): FieldSpec {
  const B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(A, lo, hi, clip), bA = B([-40, 26, -60], [44, 52, 18]), bC = boxed(A, [-112, 28, -28], [12, 52, 34], { lo: [-73, -52, -40], hi: clip.hi });
  const film = rough(cut(blend(6, ...([[-42, -8, 13], [-24, -3, 14], [-6, 0, 15], [10, 4, 15], [26, 6, 15], [28, -10, 12], [22, 22, 13], [4, 22, 13]] as number[][]).map(([x, y, r]): Sdf => ellipsoid([x, y, -6.4], [r * 1.25, r, 4.4]))), grow(sa(union(acromion, clavicle)), 0.4)), 0.9, 6, 4);
  const clot = rough(blend(4, ellipsoid([32, 11, -7], [12, 4.6, 4.6]), ellipsoid([10, -2, -9], [6, 10, 5])), 1.2, 4, 6);
  return {
    ...camera(132, { target: [-6, 2, -12], tilt: 0.22 }),
    volumes: [SA.shut, SA.held,
      { id: "base", name: n("the root of the acromion", "肩峰基底部"), solid: sa(base), ...bA, h: 0.8, moves: 0, layers: boneIn(sa(acromion), 1.7, { film: 0.28 }) }, { id: "tip", name: n("the broken-off end of the acromion", "肩峰骨折块"), solid: sa(tip), ...bA, h: 0.8, moves: 0, layers: boneIn(sa(acromion), 1.7, { film: 0.28 }) },
      { id: "acro", name: n("the acromion", "肩峰"), solid: sa(acroJ), ...bA, h: 0.8, moves: 0, hidden: true, layers: boneIn(sa(acromion), 1.7, { film: 0.28 }) },
      { id: "clav", name: n("the outer end of the collar bone", "锁骨远端"), solid: sa(clavicle), ...bC, h: 0.85, moves: 0, layers: boneIn(sa(clavicle), 1.8, { film: 0.28, joint: sa((x) => -1 - x) }) },
      { id: "film", name: n("the muscle and fascia over the bone", "骨面肌筋膜组织"), solid: film, lo: [-74, -34, -22], hi: [56, 44, 0], h: 0.95, moves: 0.5, loose: true, hidden: true, fibre: [0.3, 1, 0], layers: [{ kind: "limb-film", in: rough(() => 0.2, 3, 7, 5) }, { kind: "muscle" }] },
      { id: "clot", name: n("the clot in the break and the joint", "骨折端与关节间血肿"), solid: cut(clot, grow(sa(union(acromion, clavicle)), 0.2)), lo: [0, -16, -20], hi: [50, 22, 0], h: 0.8, moves: 0.3, loose: true, layers: [{ kind: "clot" }] }],
    slits: [SA.slit],
    regions: { film: { in: "film", region: () => -1, lo: [-74, -34, -22], hi: [56, 44, 0], name: n("the acromion and the end of the collar bone", "肩峰与锁骨远端") }, clot: { in: "clot", region: () => -1, lo: [0, -16, -20], hi: [50, 22, 0], name: n("the break and the joint", "骨折端与肩锁关节间隙") } },
    margins: [{ id: "tipM", in: "tip", region: () => -1, ...bA, along: [at(A, [26, 42, -10])], name: n("the end of the acromion", "肩峰骨折块") }, { id: "clavM", in: "clav", region: () => -1, ...bC, along: [at(A, [-14, 45, -11])], name: n("the collar bone", "锁骨远端") }],
    props: [MA.plateA, MA.plateH, ...holesA.map((h, i): PropSpec => ({ id: `sa${i}`, model: "screw", at: mad(h.at, h.out, 0.2), dir: h.out, size: 1.2, args: { length: i < 2 ? 10 : 12, mat: "gold" } })), ...holesH.map((h, i): PropSpec => ({ id: `sh${i}`, model: "screw", at: mad(h.at, h.out, 0.2), dir: h.out, size: 1.3, args: { length: 14, mat: "gold" } })),
      { id: "gelpi", model: "limb-gelpi", at: [-50, 1, 2], dir: [0, 0, 1], up: norm([-0.06, 1, 0]), size: 12, args: { w: 46, deep: 14 } }],
    spots: { crack: at(A, [24, 45, -25]), joint: at(A, [5, 45, -13]), under: at(A, [18, 32, -21]), bleed: at(A, [14, 40, 4]), wound: onto(topA, [-6, 5, 30], [0, 0, -1]) },
    lo: [-96, -66, -60], hi: [70, 66, 16], drape: { shape: "round", w: 158, h: 118, z: -9 },
  };
}

/* ---------- from in front: coracoid and socket ---------- */
const F: Frame = { o: [22, -6, -48], e: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] }, MF = metal(F), sf = (s: Sdf): Sdf => lay(F, s), pt = (q: V3): V3 => at(F, q);
const chest: Sdf = (x, y, z) => { const u = x - 22, b = 5 - (u > 0 ? 0.0066 * u * u : 0.0021 * u * u) - (y > 0 ? 0.0042 : 0.0010) * y * y + 1.2 * Math.sin(x * 0.04 + 1) - 2.6 * Math.exp(-(((x - 0.18 * y + 4) / 9) ** 2)), g = Math.hypot(1, 0.011 * u, 0.006 * y); return (z - b) / g; };
const limbF: Limb = { solid: chest, lo: [-84, -84, -66], hi: [84, 74, 14], h: 1.8, fat: 9, c: [-6, -1], long: 112, wide: 72, turn: -1.36, cutLong: 0.9, max: 24, depth: 14, floor: (x, y) => -43 + 0.03 * Math.abs(y) + 5 * Math.exp(-(((x - 30) / 20) ** 2)), room: grow(sf(union(coracoid, glenoid, humerusHead)), 2), fibre: [0.35, 1, 0], name: ["the skin in front of the shoulder", "肩前方皮肤"], slit: ["the lower limb of the arched incision", "弧形切口下段（胸大肌三角肌间隙）"] };
const SF = skinOf(limbF), clipF = { lo: [-72, -70, -86] as V3, hi: [70, 58, 0] as V3 };
const conj = (id: string, by: number, hidden: boolean): NonNullable<FieldSpec["tubes"]>[number] => ({ id, name: n("the conjoint tendon", "联合腱"), kind: "tendon", hidden, moves: 0.35, r: (u) => 5 + 3.4 * Math.min(1, u * 2), pts: ([[-28.6, 25, 36.5], [-27, 12, 38], [-23, -8, 37], [-18, -34, 33], [-13, -70, 26], [-10, -96, 20]] as V3[]).map(([x, y, z], i) => pt([x - by * Math.sin(Math.min(1, i / 2.4) * 1.57), y, z - by * 0.22 * Math.min(1, i / 2)])) });
function front(): FieldSpec {
  const B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(F, lo, hi, clipF), bK = B([-54, 0, -20], [-18, 44, 44]), bG = B([-72, -26, -30], [-18, 26, 14]);
  const deep = union(humerusHead, glenoid, grow(coracoid, 0.6)), shell = blend(9, both(sphere([0, 0, 0], 34), (x) => x - 14), ellipsoid([-32, 0, 4], [18, 24, 17]), ellipsoid([-58, -6, -2], [22, 26, 17]));
  const sub0 = rough(cut(both(shell, (x, y, z) => Math.max(y - 21 + 0.1 * x, -25 - y, 8 - z - 0.12 * (x + 20))), grow(deep, 1.2)), 0.6, 6, 4);
  const film = rough((x, y, z) => { const zs = -2.5 - 0.0030 * (x + 4) ** 2 - 0.0008 * y * y + 1.4 * Math.sin(x * 0.16 + y * 0.09) + 1.1 * Math.sin(y * 0.2 - x * 0.1), e = (Math.hypot((x + 3 + 0.2 * y) / 33, (y + 4) / 53) - 1) * 33; return Math.max(Math.abs(z - zs) - 2.3, e) * 0.9; }, 1.0, 6, 4);
  const lab = rough(blend(1, limbTube([[-26.8, 10, 12.4], [-26.4, 0, 13.6], [-26.6, -10, 11.4], [-27.4, -17, 6.4]], 2.1)), 0.25, 1.6, 4), clot = rough(ellipsoid([-29.6, -5, 9.6], [6, 11, 5]), 1.2, 3, 5);
  return {
    ...camera(136, { target: [-6, -2, -22], tilt: 0.06, side: 0.10 }),
    volumes: [SF.shut, SF.held,
      { id: "root", name: n("the root of the coracoid", "喙突基底"), solid: sf(root), ...bK, h: 0.62, moves: 0, layers: boneIn(sf(coracoid), 1.4, { film: 0.28 }) }, { id: "beak", name: n("the coracoid", "喙突骨块"), solid: sf(beak), ...bK, h: 0.62, moves: 0, layers: boneIn(sf(coracoid), 1.4, { film: 0.28 }) }, { id: "cora", name: n("the coracoid", "喙突"), solid: sf(coraJ), ...bK, h: 0.62, moves: 0, hidden: true, layers: boneIn(sf(coracoid), 1.4, { film: 0.28 }) },
      { id: "neck", name: n("the socket", "肩胛盂"), solid: sf(neck), ...bG, h: 0.68, moves: 0, layers: boneIn(sf(glenoid), 1.5, { film: 0.28, joint: sf(face) }) }, { id: "rim", name: n("the broken front edge of the socket", "肩胛盂前缘骨块"), solid: sf(rim), ...B([-48, -26, -14], [-20, 16, 14]), h: 0.55, moves: 0, layers: boneIn(sf(glenoid), 1.5, { film: 0.28, joint: sf(face) }) }, { id: "sock", name: n("the socket", "肩胛盂"), solid: sf(rimJ), ...bG, h: 0.68, moves: 0, hidden: true, layers: boneIn(sf(glenoid), 1.5, { film: 0.28, joint: sf(face) }) },
      { id: "head", name: n("the head of the humerus", "肱骨头"), solid: sf(humerusHead), ...B([-26, -64, -26], [34, 26, 28]), h: 1, moves: 0, still: true, layers: boneIn(sf(humerusHead), 1.6, { film: 0.28, joint: sf(headCap) }) },
      { id: "sub", name: n("the subscapularis", "肩胛下肌"), solid: sf(sub0), ...B([-70, -28, -4], [18, 24, 38]), h: 0.95, moves: 0.35, fibre: [1, 0.05, 0], layers: [{ kind: "tendon", in: sf(rough((x) => -10 - x, 2.4, 6, 4)) }, { kind: "muscle" }] },
      { id: "film", name: n("the fascia under the two muscles", "胸锁筋膜与疏松组织"), solid: film, lo: [-34, -78, -16], hi: [44, 50, 6], h: 1.15, moves: 0.6, loose: true, hidden: true, layers: [{ kind: "fat", in: rough(() => 0.2, 3, 7, 6) }, { kind: "limb-film" }] },
      { id: "clot", name: n("the clot under the fragment", "骨块下血肿"), solid: sf(cut(clot, grow(union(rim, neck), 0.15))), ...B([-38, -18, 2], [-22, 8, 18]), h: 0.55, moves: 0.3, loose: true, layers: [{ kind: "clot" }] },
      { id: "labrum", name: n("the labrum", "盂唇"), solid: sf(lab), ...B([-32, -22, 1], [-22, 15, 18]), h: 0.5, moves: 0.4, hidden: true, layers: [{ kind: "limb-ligament" }] }],
    tubes: [
      { id: "ceph", name: n("the cephalic vein", "头静脉"), kind: "vein", pts: [[-26, 60, -12], [-14, 34, -9], [-5, 6, -8.4], [4, -24, -8.6], [12, -56, -10], [16, -84, -12]], r: 2, flow: "vein", critical: true, hidden: true, moves: 0.4 },
      { id: "ceph2", name: n("the cephalic vein", "头静脉"), kind: "vein", pts: [[-26, 60, -12], [0, 40, -12], [27, 12, -14], [30, -20, -15], [24, -54, -14], [16, -84, -12]], r: 1.9, flow: "vein", critical: true, hidden: true, moves: 0.4 },
      conj("conj", 0, false), conj("conj2", 25, true),
      { id: "mcn", name: n("the musculocutaneous nerve", "肌皮神经"), kind: "nerve", pts: ([[-74, 22, 12], [-62, 2, 24], [-50, -22, 30], [-38, -42, 30], [-28, -62, 24]] as V3[]).map(pt), r: 1.7, critical: true, moves: 0.35 }],
    slits: [SF.slit,
      { id: "split", name: n("the subscapularis, split along its fibres", "肩胛下肌（沿肌纤维劈开）"), path: [-52, -40, -28, -16, -4, 6].map((x) => pt([x, -3 - 0.03 * (x + 24), 40])), out: [0, 0, 1], depth: 11, max: 27, in: ["sub"], spring: 0.1, thread: "vicryl" },
      { id: "lab", name: n("the torn labrum, back to the edge of the socket", "盂唇撕裂缘"), path: ([[-26.6, 3, 16.5], [-26.6, -4, 16.5], [-26.9, -10, 15.5], [-27.4, -14, 13]] as V3[]).map(pt), out: norm([0.35, -0.1, 1]), depth: 1.6, max: 1.2, in: ["labrum"], spring: 0.4, thread: "silk" }],
    regions: { film: { in: "film", region: () => -1, lo: [-34, -78, -16], hi: [44, 50, 6], name: n("the coracoid and the conjoint tendon", "喙突与联合腱") }, clot: { in: "clot", region: () => -1, ...B([-38, -18, 2], [-22, 8, 18]), name: n("the bed of the fragment", "骨块骨床") } },
    margins: [{ id: "beakM", in: "beak", region: () => -1, ...bK, along: [pt([-34, 36, 24])], name: n("the coracoid", "喙突骨块") }, { id: "rimM", in: "rim", region: () => -1, ...bG, along: [pt([-29.6, -7, 12])], name: n("the fragment of the socket's edge", "盂缘骨块") }],
    props: [MF.kc, MF.cor, MF.kg, MF.glen, MF.anc,
      { id: "dl", model: "lever", at: [27, 4, -18], dir: norm([0.16, 0.02, 1]), up: norm([1, 0.12, 0]), size: 30, args: { rise: 30 } }, { id: "pl", model: "lever", at: [-37, -12, -18], dir: norm([-0.16, 0, 1]), up: norm([-1, -0.12, 0]), size: 28, args: { rise: 30 } },
      { id: "lev", model: "lever", at: pt([-46, -8, 2]), dir: norm([-0.42, 0.02, 1]), up: norm([-1, 0.05, 0]), size: 19, args: { rise: 42 } }, { id: "push", model: "lever", at: pt([-14, -2, 24]), dir: norm([0.5, 0, 1]), up: norm([1, -0.05, 0]), size: 20, args: { rise: 34 } }],
    spots: { groove: [-3, 0, -8], conj: pt([-24, -4, 42]), beak: pt([-34, 38, 22]), rimAt: pt([-29, -6, 13]), knot: pt([-27.6, -13, 12]), bleed: pt([-14, -30, 30]), face: pt([-26, 2, 4]), arm: [30, -52, -4], wound: onto(chest, [-3, -4, 30], [0, 0, -1]) },
    joint: { at: pt([0, 0, 0]), along: [0, 1, 0], up: [1, 0, 0], of: { head: 0 } },
    lo: [-84, -84, -86], hi: [84, 74, 16], drape: { shape: "round", w: 158, h: 138, z: -7 },
  };
}
/** The C-arm, from in front. */
const X: Frame = { o: [16, 4, 0], e: [[0.94, 0, 0.342], [0, 1, 0], [-0.342, 0, 0.94]] }, MX = metal(X);
function fluoro(): FieldSpec {
  const x = (s: Sdf): Sdf => lay(X, s), b = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(X, lo, hi, { lo: [-98, -88, -80], hi: [86, 88, 80] });
  const ribs = union(...[0, 1, 2, 3].map((i): Sdf => limbTube([[-150, 34 - i * 30, -60], [-112, 28 - i * 30, -44], [-90, 8 - i * 30, -6], [-108, -10 - i * 30, 34], [-150, -18 - i * 30, 52]], 4.4)));
  const scap = union(acroJ, coraJ, rimJ, scapulaBlade), flesh = blend(30, limbTube([[-190, 6, -6], [-100, 4, -6], [-30, 10, -6]], (u) => 80 - 34 * u), limbTube([[14, 14, -4], [20, -60, -4], [22, -190, -4]], (u) => 50 - 8 * u), limbTube([[-170, 90, -20], [-100, 56, -14], [-20, 32, -10]], (u) => 44 - 16 * u));
  const canal = blend(5, limbTube([[15, -46, -4], [17, -70, -5], [18, -190, -5]], 7.4), ellipsoid([13.6, -38, -3], [5.4, 14, 5.4]));
  return screen({
    size: 178, at: [-6, 6, 0], flesh: x(flesh), box: { lo: [-102, -92, -96], hi: [92, 92, 96] }, soft: 0.0066,
    bones: [
      { id: "hum", name: ["the humerus", "肱骨"], solid: x(cut(humerusHead, canal)), core: x(cut((q, r, s) => humerusHead(q, r, s) + 1.4 + 3.2 * smooth(16, 52, -r), canal)), fill: 0.4, mu: 0.05, ...b([-26, -110, -26], [34, 26, 28]), h: 1.15 },
      { id: "scap", name: ["the shoulder blade", "肩胛骨"], solid: x(scap), core: x(grow(scap, -1.7)), fill: 0.35, mu: 0.038, ...b([-116, -106, -62], [46, 54, 44]), h: 1.6 },
      { id: "clav", name: ["the collar bone", "锁骨"], solid: x(clavicle), core: x(grow(clavicle, -2)), fill: 0.3, mu: 0.05, ...b([-120, 28, -26], [12, 54, 34]), h: 1.0 }, { id: "ribs", solid: x(ribs), core: x(grow(ribs, -1.6)), fill: 0.3, mu: 0.026, ...b([-120, -110, -66], [-70, 46, 58]), h: 1.6 }],
    props: [...["plateA", "plateH", "cor", "glen", "kg"].map((k) => ({ ...MX[k], shown: k !== "kg" })), { ...MX.anc, shown: true },
      ...[0.0714, 0.2143, 0.3571, 0.5].map((u, i): PropSpec => { const h = hole(MX.plateA, u); return { id: `sa${i}`, model: "screw", at: h.at, dir: h.out, size: 1.2, args: { length: 11 }, shown: true }; }), ...[0.0833, 0.25, 0.4167, 0.5833, 0.75].map((u, i): PropSpec => { const h = hole(MX.plateH, u); return { id: `sh${i}`, model: "screw", at: h.at, dir: h.out, size: 1.3, args: { length: 14 }, shown: true }; })],
    spots: { ac: at(X, [6, 42, -14]), hook: at(X, [16, 32, -22]), cor: at(X, [-40, 24, 0]), glen: at(X, [-34, -6, 4]), line: at(X, [-26, 4, 0]) },
  });
}
const lock = (id: string, i: number, k: number): Goal => ({ do: "hold", at: `${id}${i}`, tool: "driver", s: 0.8, cue: "ratchet", of: n(`locking screw ${i + 1} of ${k}`, `锁定螺钉（第${i + 1}枚，共${k}枚）`), then: (t) => { const q = t.field.props.get(`${id}${i}`)!; q.shown = 1; q.phase = 0.4; q.goalPhase = 1; } });
const tr = (id: string): { at: V3; to: V3 } => track({ props: Object.values(MF) } as FieldSpec, id);
const on = (t: Parameters<NonNullable<Goal["then"]>>[0], ids: string[], v = true): void => { for (const k of ids) t.field.show(k, v); };
op({
  num: 99, field: above, also: { front, film: fluoro },
  steps: {
    incision: [
      { do: "cut", slit: "wound", to: 6, then: (t) => parted(t, "wound", 6), say: n("Cut skin and fat along the arch, about 10 cm, over the acromion and the end of the collar bone", "沿弧形标线切开皮肤与皮下约10 cm，越过肩峰与锁骨远端") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Deepen through the fascia in the same line", "电刀沿同线切开筋膜") },
      { do: "open", slit: "wound", then: (t) => { held(t, ["film", "gelpi"]); apart(t, "tipM", way(A, [4, -7, 5]), 0.28, A.e[2]); apart(t, "clavM", way(A, [-6, 11, -5]), 0.10, A.e[2]); bled(t, 8, "bleed"); } },
      { do: "clear", region: "film", tool: "elevator", share: 0.62 }, { do: "clear", region: "clot", tool: "suction", share: 0.6 },
      { do: "look", spots: ["crack", "joint"], s: 0.7, say: n("Look: the end of the acromion broken off and dropped, the collar bone standing high out of its joint", "查看：肩峰骨折块分离下沉，锁骨远端向上脱出肩锁关节") },
    ],
    "acromion-plate": [
      { do: "reduce", piece: "tipM", tool: "clamp-forceps", say: n("Lift the broken end of the acromion back up until the crack closes", "上提肩峰骨折块复位，使骨折线对合"), then: (t) => { vanish(t, "tipM"); on(t, ["base", "tip"], false); on(t, ["acro"]); } },
      { do: "place", prop: "plateA", tool: "holder", tol: 4, say: n("Lay the distal clavicle plate over the break, its broad end on the tip", "将锁骨远端钢板跨骨折线置于肩峰上面，宽端位于肩峰尖侧") },
      ...[0, 1, 2, 3].map((i) => lock("sa", i, 6)),
      ...[[25, 47, -15], [30, 47, -14]].map((q, i): Goal => ({ do: "hold", at: at(A, q as V3), tool: "driver", s: 0.8, cue: "ratchet", of: n(`locking screw ${i + 5} of 6, in the broad end`, `锁定螺钉（第${i + 5}枚，共6枚，钢板宽端）`) })),
    ],
    "hook-plate": [
      { do: "reduce", piece: "clavM", tool: "clamp-forceps", say: n("Press the collar bone down and out until it is level with the acromion", "向下、向外按压锁骨远端，复位肩锁关节至与肩峰平齐") },
      { do: "hold", at: "under", tool: "elevator", s: 1.2, of: n("the way for the hook, behind the joint and under the acromion", "肩锁关节后方、肩峰下的钩板通道") },
      { do: "place", prop: "plateH", tool: "holder", tol: 4, say: n("Pass the hook under the acromion behind the joint, then bring the plate down on to the collar bone", "先将钩端经关节后方插入肩峰下，再将钢板压贴于锁骨上面"), then: (t) => { const q = t.field.pieces?.length; void q; } },
      ...[0, 1, 2, 3, 4].map((i) => lock("sh", i, 5)),
    ],
    deltopectoral: [
      { do: "cut", in: "front", slit: "wound", then: (t) => parted(t, "wound"), say: n("Now the lower limb of the same cut, over the groove between the two muscles", "沿同一弧形切口下段，切开三角肌胸大肌间沟表面组织") },
      { do: "open", slit: "wound", then: (t) => { held(t, ["film", "ceph", "dl", "pl"]); apart(t, "beakM", [3, -5, 5], 0.2, [1, 0, 0]); apart(t, "rimM", [3.4, -5.4, 2.4], 0.3, [0, 0, 1]); } },
      { do: "hold", at: "groove", tool: "retractor", s: 1, of: n("the cephalic vein: draw it outwards with the deltoid", "头静脉：随三角肌向外侧牵开"), then: (t) => { on(t, ["ceph"], false); on(t, ["ceph2"]); } },
      { do: "clear", region: "film", tool: "dissector", share: 0.62 },
    ],
    "coracoid-screw": [
      { do: "reduce", piece: "beakM", tool: "clamp-forceps", say: n("Take the coracoid by its tip and press it back on its root", "夹持喙突尖部，将其压回基底复位"), then: (t) => { vanish(t, "beakM"); on(t, ["root", "beak"], false); on(t, ["cora"]); } },
      { do: "drill", ...tr("kc"), r: 0.8, vol: "cora", prop: "kc", tool: "limb-wire", say: n("Guide wire from the bend of the coracoid through its root into the neck of the shoulder blade", "导针自喙突转折处经基底钻入肩胛颈") },
      { do: "drill", ...tr("cor"), r: 1.7, vol: "cora", prop: "cor", tool: "driver", say: n("Drive the cannulated screw over the wire", "沿导针拧入空心钉"), then: (t) => on(t, ["kc"], false) },
    ],
    "glenoid-exposure": [
      { do: "hold", at: "conj", tool: "retractor", s: 1.6, of: n("the conjoint tendon: draw it inwards gently, never hard", "联合腱：轻柔向内侧牵开，切勿暴力"), reads: { label: n("Pull", "牵引力"), from: 0, to: 2, unit: "kg", digits: 1 }, then: (t) => { on(t, ["conj"], false); on(t, ["conj2"]); } },
      { do: "cut", slit: "split", tool: "bovie", then: (t) => parted(t, "split"), say: n("Split the subscapularis along its fibres, with the capsule under it", "沿肌纤维劈开肩胛下肌及其深面关节囊") },
      { do: "open", slit: "split", then: (t) => { on(t, ["lev", "push", "labrum"]); bled(t, 6, "bleed"); } },
      { do: "look", spots: ["rimAt", "face"], s: 0.7, say: n("There it is: the front lower edge of the socket broken off, with its labrum", "可见肩胛盂前下缘骨块连同盂唇分离，即骨性Bankart损伤") },
    ],
    bankart: [
      { do: "clear", region: "clot", tool: "curette", share: 0.6 },
      { do: "reduce", piece: "rimM", tool: "clamp-forceps", say: n("Bring the fragment up until its gristle is level with the socket", "上提骨块复位，使关节软骨面平齐"), then: (t) => { vanish(t, "rimM"); on(t, ["neck", "rim"], false); on(t, ["sock"]); } },
      { do: "drill", ...tr("kg"), r: 0.7, vol: "sock", prop: "kg", tool: "limb-wire", say: n("Guide wire through the fragment, angled inwards, away from the joint", "导针经骨块向内后方钻入，背离关节面") },
      { do: "look", in: "film", spots: ["glen", "line"], s: 0.6, first: (t) => { on(t, ["glen", "anc"], false); on(t, ["kg"]); }, say: n("C-arm before the screw: the wire is clear of the joint", "拧钉前C臂透视：导针位于关节外") },
      { do: "drill", in: "front", ...tr("glen"), r: 1.4, vol: "sock", prop: "glen", tool: "driver", then: (t) => on(t, ["kg"], false) },
      { do: "drill", ...tr("anc"), r: 1.3, vol: "sock", prop: "anc", say: n("Drill for the anchor at the edge, below the screw, and seat it", "于螺钉下方盂缘钻孔并置入带线锚钉") },
      { do: "stitch", slit: "lab", n: 2, tool: "needle" },
      { do: "hold", at: "knot", tool: "limb-tie", s: 1.2, of: n("the knots, tied off the joint surface", "打结，线结远离关节面") },
    ],
    "stability-check": [
      { do: "bend", from: -28, to: 34, say: n("Turn the arm in and out: the head stays centred and nothing moves at the breaks", "内外旋肩关节：肱骨头居中，各骨折端无活动"), first: (t) => on(t, ["push"], false) },
      { do: "look", in: "film", spots: ["ac", "hook", "cor", "glen", "line"], s: 0.6, first: (t) => { on(t, ["glen", "anc"]); on(t, ["kg"], false); }, say: n("C-arm: joint level, hook under the acromion, both screws outside the joint", "C臂透视：肩锁关节平齐，钩端位于肩峰下，两枚空心钉均在关节外") },
    ],
    closure: [
      { do: "wash", in: "front", at: "rimAt", ml: 1000 }, { do: "seal", first: (t) => bled(t, 10, "bleed") },
      { do: "stitch", slit: "split", n: 4, first: (t) => on(t, ["lev"], false) },
      { do: "stitch", slit: "wound", n: 6, first: (t) => { shut(t, ["dl", "pl", "ceph2", "conj2", "mcn", "labrum"]); t.field.slit("split").stitches.length = 0; t.field.slit("lab").stitches.length = 0; on(t, ["sub"], false); }, then: sewn(limbF) },
      { do: "stitch", in: "main", slit: "wound", n: 7, first: (t) => shut(t, ["gelpi", "film"]), then: sewn(limbA) },
      { do: "hold", at: "wound", tool: "swab", s: 1.4, of: n("sterile gauze over the wound, the arm in a sling", "无菌纱布包扎，上肢悬吊") },
    ],
  },
  hazards: { "hard-retraction": { hurts: ["mcn"], notes: ["over-retract", "forced"] }, "blind-glenoid-screw": { notes: ["plunge", "too-deep", "malposition", "off-axis"] } },
  synthetic: ["shape of the four breaks and how far each piece is displaced", "one arched incision used for both windows: its upper part over the acromion, its lower limb over the groove", "number of holes and screws in the two plates, screw lengths", "split of the subscapularis along its fibres: the report does not say how the socket was reached", "guide wires and the C-arm check before the socket screw", "one anchor with two stitches in the labrum, below the screw", "arc of the stability test", "wash volume and blood loss; no drain is recorded, so none is left", "the C-arm picture is drawn from the model", "the arm in a sling"],
});
void capsule; void cross; void mul; void own; void add; void sheetAt; void ellipsoid;
