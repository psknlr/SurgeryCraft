/** 066 · Two front teeth taken out and put back: 11, turned and flared, goes back in line; 22 has its palatal groove cleaned and sealed and its root end cut and filled in the hand. A fibre splint holds them. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { behind, guards, inHand, jaw, keepShape, luxate, M, meshOf, mouthVols, seen, teethVol, toothProp, toothShape, undye } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const smin = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const TEETH = [14, 13, 12, 11, 21, 22, 23, 24], loss = (): number => -1.6;
/** As they came: 11 turned about 60° and leaning to the lip. */
const make = () => jaw({ arch: "upper", at: 21, teeth: TEETH, stand: { 11: { turn: 58, w: 1.4, v: 1.0, tip: 10 } }, fold: 15, lip: 0.8, loss });
const after = () => jaw({ arch: "upper", at: 21, teeth: TEETH, fold: 15, lip: 0.8, loss });

/** A flat fibre band under resin across the lip side of 13 to 23. */
const band = (): string => keepShape("066-splint", () => {
  const J = after(), ids = [13, 12, 11, 21, 22, 23], ts = ids.map(J.tooth), solid: Sdf = (x, y, z) => { let d = 9; for (const t of ts) if (t.least(x, z) < d) d = Math.min(d, t.solid(x, y, z)); return d; };
  const P = ts.map((t): V3 => J.face(solid, t.s, 4.6)), poly: V3[] = [];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 6; k++) { const u = k / 6, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; poly.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u)) as V3); }
  poly.push(P[P.length - 1]);
  const f: Sdf = (x, y, z) => {
    let d = 9;
    for (let i = 0; i < poly.length - 1; i++) { const a = poly[i], b = poly[i + 1], ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * ab[0] + (y - a[1]) * ab[1] + (z - a[2]) * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2), 0, 1); d = Math.min(d, Math.hypot(x - a[0] - ab[0] * t, (y - a[1] - ab[1] * t) * 0.62, z - a[2] - ab[2] * t) - 0.62); }
    for (const p of P) d = smin(d, (Math.hypot((x - p[0]) / 2.5, (y - p[1]) / 1.9, (z - p[2]) / 0.8) - 1) * 0.8, 0.9);
    return Math.max(d + 0.05 * noise3(x / 0.8, y / 0.8, z / 0.8), 0.02 - solid(x, y, z));
  };
  const lo = [0, 1, 2].map((i) => Math.min(...P.map((p) => p[i])) - 3) as V3, hi = [0, 1, 2].map((i) => Math.max(...P.map((p) => p[i])) + 3) as V3;
  return [M(meshOf(f, lo, hi, 0.24), "toothCrown")];
});

function field(): FieldSpec {
  const j = make(), H = after(), a = j.tooth(11), b = H.tooth(11), c = j.tooth(22);
  const vols = mouthVols(j, { w: 50, y: [-13, 22], own: [11, 22], deep: 6 }), gum = vols.find((v): v is VolSpec => v.id === "gum")!, bone = vols.find((v): v is VolSpec => v.id === "bone")!, b0 = bone.solid;
  bone.solid = (x, y, z) => Math.max(b0(x, y, z), 0.2 - b.solid(x, y, z));
  const near: Sdf = (x, y) => Math.max(Math.abs(x - b.at[0]) - 9, y - 18);
  void near;
  return {
    ...seen(48, [-3.4, 1.5, 0], -9),
    volumes: [
      ...vols, { ...gum, id: "gum2", solid: (x, y, z) => Math.min(Math.max(H.gum(x, y, z), 0.05 - b.solid(x, y, z), 0.05 - c.solid(x, y, z)), 9), hidden: true }, behind(j),
      teethVol("T11", [a], 0.25, { tones: false }), teethVol("T22", [c], 0.25, { tones: false }), teethVol("T11b", [b], 0.25, { tones: false, name: n("11, in line", "已排齐的11"), hidden: true }), teethVol("T22b", [c], 0.25, { tones: false, name: n("22, back in its socket", "已回植的22"), hidden: true }),
    ],
    slits: [],
    margins: [luxate(a, "out11", "T11", j), luxate(c, "out22", "T22", j)],
    regions: {},
    props: [
      ...guards(16.4, { up: true, at: [-4, 16.2, 9] }),
      { id: "eleven", name: n("11, turned into line", "旋正后的11"), model: "mouth:shape", at: b.out(0, 0, 0), dir: [0, 0, 1], up: [0, -1, 0], args: { of: toothProp("066-11", "U1", 0.24, { side: 1 }) } },
      { id: "twentytwo", name: n("22, sealed", "已封闭的22"), model: "mouth:shape", at: c.out(0, 0, 0), dir: [0, 0, 1], up: [0, -1, 0], args: { of: toothProp("066-22", "U2", 0.24, { side: -1, cut: -toothShape("U2").kind.R + 3 }) } },
      { id: "splint", name: n("the fibre splint, 13 to 23", "13～23唇侧纤维夹板"), model: "mouth:shape", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { of: band() } },
    ],
    spots: {
      f1: j.face(j.gum, a.s, 10), f2: j.face(j.gum, c.s, 10), test: j.face(j.gum, j.tooth(21).s, 3), c11: b.out(0, 4.6, 4), c22: c.out(0, 4.6, 3.4),
      ...Object.fromEntries([13, 12, 11, 21, 22, 23].map((id) => { const t = H.tooth(id); return [`e${id}`, H.face(t.solid, t.s, 4.6)]; })),
    },
    lo: [-30, -14, -12], hi: [28, 24, 18],
  };
}
/** Straight up into the two sockets. */
function sockets(): FieldSpec {
  const j = make(), a = j.tooth(11), c = j.tooth(22), H = after(), b = H.tooth(11);
  const vols = mouthVols(j, { w: 34, y: [-5, 17], z: [-13, 9], own: [11, 22], deep: 3, h: 0.32 }).map((v) => (v.id === "bone" ? { ...v, lo: [-17, -5, -13] as V3, hi: [15, 17, 10] as V3 } : v.id === "gum" ? { ...v, lo: [-19, -5, -13] as V3, hi: [18, 12, 11] as V3 } : v));
  const sac = (t: typeof a): Sdf => (x, y, z) => { const q = t.into(x, y, z); return Math.max(t.solid(x, y, z) + 0.12, q[1] + 3.4 + 0.9 * fbm3(x / 1.6, y / 1.6, z / 1.6, 2)); };
  const lump = (id: string, t: typeof a, name: [string, string]): VolSpec => ({ id, name: n(...name), solid: sac(t), lo: t.lo, hi: t.hi, h: 0.26, moves: 0.2, loose: true, layers: [{ kind: "granuloma" }] });
  return {
    ...seen(36, [-1.4, 0, 1], -64),
    volumes: [...vols, lump("g11", a, ["granulation tissue in the socket of 11", "11牙槽窝肉芽组织"]), lump("g22", c, ["granulation tissue at the end of the socket of 22", "22根尖肉芽组织"]), teethVol("S22", [c], 0.3, { tones: false, name: n("22", "22") }), teethVol("S11", [b], 0.3, { tones: false, name: n("11, in line", "已排齐的11"), hidden: true })],
    regions: {
      g11: { in: "g11", region: (x, y, z) => a.solid(x, y, z) - 0.1, lo: a.lo, hi: a.hi, name: n("the socket of 11", "11牙槽窝") },
      g22: { in: "g22", region: (x, y, z) => c.solid(x, y, z) - 0.1, lo: c.lo, hi: c.hi, name: n("the socket of 22", "22牙槽窝") },
    },
    spots: { in11: a.out(0, -4, 0), in22: c.out(0, -4, 0) },
    lo: [-20, -8, -14], hi: [19, 18, 14],
  };
}
/** 11 held by its crown, its root to be scaled. */
function eleven(): FieldSpec {
  const H = inHand("U1", 1, 1), S = H.S, at = (f: (u: number, v: number, w: number) => number): Sdf => (x, y, z) => { const q = H.own(x, y, z); return f(q[0], q[1], q[2]); };
  const crust = (u: number, v: number, w: number): number => Math.max(S.solid(u, v, w) - 0.75 * Math.max(0, fbm3(u / 1.5, v / 1.5, w / 1.5 + 7, 3) + 0.30) * Math.exp(-(((v + 3.4) / 3.2) ** 4)), v + 0.6);
  const f = H.spec({ solid: at((u, v, w) => Math.min(S.solid(u, v, w), crust(u, v, w))), layers: [{ kind: "crown", in: at((u, v, w) => S.cej(u, w) - v) }, { kind: "tartar", in: at((u, v, w) => 0.04 - S.solid(u, v, w)) }, { kind: "ligament", in: at((u, v, w) => Math.max(-S.solid(u, v, w) - 0.25 + 0.2 * Math.sin(v * 2 + u * 3), v + 6.4 + 0.8 * Math.sin(u * 2))) }, { kind: "root" }] });
  return { ...f, regions: { crust: { in: "tooth", region: at((u, v, w) => Math.max(crust(u, v, w) - 0.2, 0.06 - S.solid(u, v, w), v + 0.3, -v - 8, -w - 1.2)), lo: box2(H, [-4.6, -8, -1.4], [4.6, -0.3, 4.6])[0], hi: box2(H, [-4.6, -8, -1.4], [4.6, -0.3, 4.6])[1], name: n("the calculus on the root of 11", "11根面牙石") } }, spots: { root: H.out(0, -8, 3.2) } };
}
const box2 = (H: ReturnType<typeof inHand>, a: V3, b: V3): [V3, V3] => { const p = H.out(...a), q = H.out(...b); return [[0, 1, 2].map((i) => Math.min(p[i], q[i])) as V3, [0, 1, 2].map((i) => Math.max(p[i], q[i])) as V3]; };
/** 11 with its root in wet gauze, its crown to be reshaped. */
function crown(): FieldSpec {
  const H = inHand("U1", 1, 1, { crown: true }), S = H.S, W = S.kind.W / 2, at = (f: (u: number, v: number, w: number) => number): Sdf => (x, y, z) => { const q = H.own(x, y, z); return f(q[0], q[1], q[2]); };
  const f = H.spec({ size: 30, layers: [{ kind: "crownEdge", in: at((u, v, w) => S.kind.H * 0.8 + 0.3 * Math.sin(u * 2) - v + 0 * w) }, { kind: "crown", in: at((u, v, w) => S.cej(u, w) - v), to: 1.6 }, { kind: "dentin", in: at((u, v, w) => S.cej(u, w) - v) }, { kind: "root" }] }), b = box2(H, [-W - 0.6, 1.2, -4], [W + 0.6, S.kind.H + 0.6, 4.4]);
  return { ...f, regions: { sides: { in: "tooth", region: at((u, v, w) => Math.max(S.solid(u, v, w) - 0.2, 1.6 - v, -0.2 - w, W - 0.8 + 0.10 * (v - 6) ** 2 * 0.12 - Math.abs(u))), lo: b[0], hi: b[1], name: n("both side faces of the crown of 11", "11牙冠近远中邻面") } }, spots: { mid: H.out(0, 6, 3.6) } };
}
/** 22, its palatal side up: the groove under what fills it, the root end to be cut. */
function groove(): FieldSpec {
  const H = inHand("U2", -1, 1), S = H.S, R = S.kind.R, END = -R + 3, at = (f: (u: number, v: number, w: number) => number): Sdf => (x, y, z) => { const q = H.own(x, y, z); return f(q[0], q[1], q[2]); };
  const mid = (v: number): [number, number] => { let b: [number, number] = [0, 0], d = 9; for (let u = -1.6; u <= 1.6; u += 0.1) for (let w = -1.6; w <= 1.6; w += 0.1) { const q = S.canal(u, v, w); if (q < d) (d = q), (b = [u, w]); } return b; }, c0 = mid(END), c1 = mid(END + 3);
  const line = (v: number): number => -0.55 - 0.05 * (2 - v) + 0.2 * Math.sin(v * 0.7);
  const cleft = (u: number, v: number, w: number): number => { const k = smoothEnds(v), s = S.solid(u, v, w); return w > 0 ? 3 : Math.max(Math.sqrt(((u - line(v)) * 1.1) ** 2 + (s * 0.72) ** 2) - 0.66 * k, -0.02 + (k <= 0.05 ? 1 : 0)); };
  const cover = (u: number, v: number, w: number): number => Math.max(S.solid(u, v, w) - 0.15 - 0.85 * Math.max(0, fbm3(u / 1.8, v / 1.8, w / 1.8 + 3, 3) + 0.34) - 0.9 * Math.exp(-(((v + R) / 2.6) ** 2)), v + 1.2 + 0.5 * Math.sin(u * 2.4), w - 0.3);
  const root = (u: number, v: number, w: number): number => Math.max(S.solid(u, v, w), -cleft(u, v, w)), soft = (u: number, v: number, w: number): number => Math.max(S.solid(u, v, w) + 0.12, cleft(u, v, w));
  const B = (a: V3, b: V3): { lo: V3; hi: V3 } => { const [lo, hi] = box2(H, a, b); return { lo, hi }; };
  const f = H.spec({
    size: 30, up: 14, side: 24, h: 0.14, solid: at((u, v, w) => Math.min(root(u, v, w), cover(u, v, w), soft(u, v, w))),
    layers: [
      { kind: "bioceramic", in: () => 9 },
      { kind: "tartar", in: at((u, v, w) => Math.max(0.04 - S.solid(u, v, w), -4.6 - v, 0.05 - noise3(u / 0.9, v / 0.9, w / 0.9))) }, { kind: "granuloma", in: at((u, v, w) => 0.04 - S.solid(u, v, w)) }, { kind: "softDentine", in: at((u, v, w) => Math.max(cleft(u, v, w) + 0.14, S.solid(u, v, w))) },
      { kind: "crown", in: at((u, v, w) => S.cej(u, w) - v) }, { kind: "necrosis", in: at((u, v, w) => S.canal(u, v, w)) }, { kind: "root", to: 0.35 }, { kind: "dentin" },
    ],
  });
  const T = f.volumes!.find((v) => v.id === "tooth")!;
  T.lo = [T.lo[0], T.lo[1] - 1, T.lo[2] - 1]; T.hi = [T.hi[0] + 2, T.hi[1] + 1, T.hi[2] + 1.6];
  return {
    ...f,
    margins: [{ id: "apex", in: "tooth", region: at((_u, v) => v - END), width: 0.35, ...B([-3.4, -R - 1.6, -3.8], [3.4, END + 0.8, 3.8]), name: n("the last 3 mm of the root", "根尖3 mm") }],
    regions: {
      cover: { in: "tooth", region: at((u, v, w) => Math.max(cover(u, v, w) - 0.25, 0.05 - S.solid(u, v, w), w - 0.7)), ...B([-4, -R - 2.4, -5.4], [4, 0, 0.8]), name: n("granulation tissue and calculus on the root", "根面肉芽组织与牙石") },
      soft: { in: "tooth", region: at((u, v, w) => Math.max(cleft(u, v, w) - 0.12, S.solid(u, v, w) - 0.4)), ...B([-3.4, -7.4, -5], [2, 3, 0]), name: n("the softened dentine in the groove", "沟内软化牙本质") },
      groove: { in: "tooth", region: at((u, v, w) => Math.max(cleft(u, v, w) - 0.2, S.solid(u, v, w) + 0.03 + 0.04 * noise3(u / 0.5, v / 0.5, w / 0.5))), ...B([-3.4, -7.4, -5], [2, 3, 0]), name: n("the palatal groove", "腭侧沟") },
      prep: { in: "tooth", region: at((u, v, w) => Math.max(Math.hypot(u - c0[0] - ((c1[0] - c0[0]) * (v - END)) / 3, w - c0[1] - ((c1[1] - c0[1]) * (v - END)) / 3) - 0.78, END + 0.05 - v, v - END - 3)), ...B([-2.4, END - 0.2, -2.4], [2.4, END + 3.4, 2.4]), name: n("the root-end hole", "倒预备窝洞") },
    },
    spots: { g0: H.out(line(2), 2.2, -2.9), g1: H.out(line(-6.4), -6.4, -2.2), a: H.out(c0[0], END, c0[1]), b: H.out(c1[0], END + 3, c1[1]), end: H.out(c0[0], END, c0[1]), root: H.out(0, -6, -2.6) },
  };
}
const smoothEnds = (v: number): number => { const a = clamp((2.6 - v) / 1.2, 0, 1), b = clamp((v + 6.6) / 1.2, 0, 1), k = Math.min(a, b); return k * k * (3 - 2 * k); };
/** The lower front teeth that would strike the two. */
function lower(): FieldSpec {
  const j = jaw({ arch: "lower", at: 31, teeth: [43, 42, 41, 31, 32, 33], fold: 15, lip: 0.8 }), ids = [41, 31, 32], ts = ids.map(j.tooth), vols = mouthVols(j, { w: 34, y: [-12, 11], own: ids, h: 0.36 });
  const all: Sdf = (x, y, z) => { let d = 9; for (const t of ts) if (t.least(x, z) < d) d = Math.min(d, t.solid(x, y, z)); return d; }, v = teethVol("low", ts, 0.24, { name: n("the lower front teeth", "对颌下前牙") }), top = Math.max(...ts.map((t) => t.hi[1]));
  return {
    ...seen(32, [0.5, 1.5, 1], 30), volumes: [...vols, behind(j), v],
    regions: { edge: { in: "low", region: (x, y, z) => Math.max(all(x, y, z) - 0.2, ts[0].neck + ts[0].shape.kind.H - 0.85 - y), lo: [v.lo[0], top - 3, v.lo[2]], hi: v.hi, name: n("the biting edges of 41, 31 and 32", "41、31、32切缘") } },
    props: guards(-15.6, { up: false, at: [1, -15.6, 8] }), spots: { bite: ts[1].out(0, ts[1].shape.kind.H, 0) }, lo: [-20, -16, -12], hi: [20, 12, 14],
  };
}
op({
  num: 66, field, also: { sockets, eleven, crown, groove, lower },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2"], ml: 1.8, swell: 0.45, of: n("mepivacaine round 11 and 22: draw back first, then inject slowly", "11、22区甲哌卡因局部浸润：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum: is it numb?", "术区牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    "extract-11": [
      { do: "sep", margin: "out11", tool: "periotome", share: 0.75, say: n("Part the ligament round 11 a little at a time. No levering", "分次、轻柔分离11牙周膜，勿用力撬动") },
      { do: "take", margin: "out11", tool: "extraction-forceps", say: n("Draw 11 out slowly by its crown, and wrap the root in wet gauze at once", "钳夹牙冠缓慢拔出11，牙根立即以盐水湿纱布包裹") },
    ],
    "debride-11": [
      { do: "eat", in: "sockets", region: "g11", tool: "micro-curette", share: 0.75, say: n("Seen from below: curette the granulation tissue out of the socket of 11", "切端观：搔刮11牙槽窝内肉芽组织") }, { do: "wash", at: "in11", ml: 60 }, { do: "dry" },
      { do: "eat", in: "eleven", region: "crust", tool: "endo-tip", share: 0.8, say: n("Clear the calculus near the neck with the ultrasonic tip, and leave the ligament below it alone", "超声去除颈部根面牙石，勿伤及下方牙周膜") }, { do: "wash", at: "root", ml: 60, of: n("the root, to keep it moist", "牙根（保持湿润）") },
    ],
    "reposition-11": [
      { do: "eat", in: "crown", region: "sides", tool: "bur-round", share: 0.6, say: n("Reshape the crown so that it fits between its neighbours, its root in wet gauze", "湿纱布包裹牙根，涡轮机修整牙冠外形以适应邻牙间隙") },
      { do: "place", in: "main", prop: "eleven", say: n("Turn 11 into line and seat it in its socket", "将11旋转至与邻牙协调后植回牙槽窝"), then: (t) => { const f = t.field; f.show("eleven", false); f.show("T11b"); f.show("gum", false); f.show("gum2"); } },
      { do: "look", spots: ["c11"], s: 0.8, say: n("11 stands in line with 12 and 21", "11与12、21排列协调") },
    ],
    "extract-22": [
      { do: "sep", margin: "out22", tool: "periotome", share: 0.75, say: n("Part the ligament of 22 gently: the groove has weakened its root", "轻柔分离22牙周膜：深沟已削弱牙根") }, { do: "take", margin: "out22", tool: "extraction-forceps", say: n("Draw 22 out by its crown, and wrap the root in wet gauze at once", "钳夹牙冠缓慢拔出22，牙根立即以盐水湿纱布包裹") },
      { do: "look", in: "groove", spots: ["root", "end"], s: 0.8, say: n("Look the root over: calculus on it, granulation tissue over its surface and end", "检查牙根：根面附着牙石，根面及根尖覆盖肉芽组织") },
    ],
    "groove-22": [
      { do: "eat", region: "cover", tool: "endo-tip", share: 0.8, say: n("Clear the granulation tissue and calculus off the root", "清除根面肉芽组织与牙石") }, { do: "eat", region: "soft", tool: "bur-round", share: 0.85, say: n("Take the softened dentine out of the groove", "去除沟内软化牙本质") }, { do: "wash", at: "root", ml: 60 },
      { do: "look", spots: ["g0", "g1"], s: 0.7, say: n("Follow the groove: from the crown into the last third of the root, about 9 mm", "探查腭侧沟：自牙冠延伸至根尖1/3，长约9 mm") },
    ],
    "apicectomy-22": [
      { do: "saw", margin: "apex", tool: "bur-fissure", share: 0.85, say: n("Cut off the last 3 mm of the root, square to its length", "垂直牙体长轴切除根尖约3 mm") }, { do: "take", margin: "apex" },
      { do: "drill", at: "a", to: "b", r: 0.7, vol: "tooth", tool: "ultratip", of: n("the canal from the root end, 3 mm deep", "根管逆行预备（深3 mm）") }, { do: "wash", at: "end", ml: 40 },
    ],
    "seal-22": [
      { do: "pack", region: "prep", layer: 0, tool: "micro-packer", say: n("Fill the root end with iRoot BP Plus", "iRoot BP Plus充填根尖窝洞") }, { do: "pack", region: "groove", layer: 0, tool: "micro-packer", say: n("Fill the palatal groove with iRoot BP Plus, level with the root", "iRoot BP Plus充填腭侧沟，与根面平齐") },
      { do: "look", spots: ["g0", "end"], s: 0.7, say: n("Look it over: groove and root end sealed, level with the root", "检查：腭侧沟与根尖封闭严密，与根面平齐") },
    ],
    "replant-22": [
      { do: "eat", in: "sockets", region: "g22", tool: "micro-curette", share: 0.75, first: (t) => { t.field.show("S22", false); t.field.show("S11"); }, say: n("Curette the granulation tissue from the end of the socket of 22", "搔刮22牙槽窝根尖区肉芽组织") }, { do: "wash", at: "in22", ml: 60 },
      { do: "place", in: "main", prop: "twentytwo", say: n("Seat 22 in its socket: no more than 10 minutes out of the mouth", "将22植回牙槽窝：离体时间不超过10 min"), then: (t) => { t.field.show("twentytwo", false); t.field.show("T22b"); } },
    ],
    splint: [
      { do: "inject", spots: ["e13", "e12", "e11", "e21", "e22", "e23"], tool: "dye", ml: 0.2, tint: 1, swell: 0.4, say: n("Etch the lip side of 13 to 23 with the blue gel", "13～23唇面涂布蓝色酸蚀凝胶") }, { do: "wash", at: "c11", ml: 60, then: undye }, { do: "dry" },
      { do: "place", prop: "splint", say: n("Bond the fibre splint across 13 to 23", "13～23唇侧粘接纤维夹板") },
      { do: "hold", at: "c11", tool: "hand", s: 2, of: n("the curing light on the resin", "光固化树脂"), reads: { label: n("Light", "光照"), from: 0, to: 20, unit: "s" } },
      { do: "eat", in: "lower", region: "edge", tool: "bur-round", share: 0.75, say: n("Take a little off the lower front teeth, so that nothing strikes 11 and 22", "调磨对颌下前牙，使11、22无咬合接触") },
      { do: "press", label: n("Close the teeth together: 11 and 22 touch nothing", "咬合检查：11、22无咬合接触"), cue: "click" },
    ],
  },
  hazards: { "forced-extraction": { notes: ["forced"] } },
  synthetic: ["1.8 mL of mepivacaine", "how far 11 leans (its turn of about 60° is recorded)", "how much of the crown of 11 is reshaped", "where the calculus lies on 11 and 22", "exact course of the groove on the palatal side of 22", "3 mm deep root-end hole", "saline for each wash (40 or 60 mL)", "etching gel and 20 seconds of curing light", "which lower teeth are reduced (41, 31, 32) and by how much"],
});
void (null as unknown as Theatre);
