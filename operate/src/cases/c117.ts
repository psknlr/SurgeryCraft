/** 117 · A 7 cm cyst behind the right lobe of the thyroid, taken out by keyhole from the chest: three small cuts round the breasts, a space under the skin of the neck, the cyst drained first and its whole wall freed from the nerve. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { norm, smooth, type V3 } from "../core/vec.ts";
import { down, dressing, faceOf, isRing, look, openNeck, ownProp, P, windpipe, type Top } from "../fields/neck.ts";
import { ball, bar, join, put } from "../view/shape.ts";
import "../fields/lap.ts";
import "../fields/lap2.ts";
import { n, op } from "./book.ts";

addTissue("nk-bleb", "cyst", { a: [0.150, 0.150, 0.150], b: [0.270, 0.255, 0.235], c: [0.40, 0.03, 0.035], under: [0.40, 0.46, 0.44], thin: 0.8, pattern: 0, size: 11, vessels: 1, sheet: 8, relief: [0.03, 0.02, 0.02], rough: 0.10, wet: 1, kPa: 6, ooze: 0.8 });
addTissue("nk-sac", "cyst", { a: [0.33, 0.27, 0.25], b: [0.47, 0.40, 0.36], under: [0.46, 0.40, 0.37], thin: 0.45, relief: [0.09, 0.05, 0.03], rough: 0.2 });
addTissue("nk-areola", "areola", { a: [0.36, 0.150, 0.105], b: [0.47, 0.225, 0.160] });
addTissue("nk-clear", "gel", { a: [0.36, 0.38, 0.34], b: [0.46, 0.48, 0.42], c: [0.3, 0.3, 0.3], under: [0.6, 0.66, 0.6], thin: 1, vessels: 0, relief: [0.01, 0.01, 0.01], rough: 0.08, wet: 1, ooze: 0 });

/* ================ the neck, seen from the chest: the skin overhead, the strap muscles below, the chin far off ================ */
const C0 = -7.6, CY: V3 = [-19, -32, -28], full = rough(ellipsoid(CY, [18, 35.5, 18]), 0.5, 13, 3), slackBase = rough(blend(5, ellipsoid([-18.5, -20, -33], [11, 17, 7]), ellipsoid([-19.5, -44, -34], [10, 16, 6.4])), 2.2, 7, 5);
const pipe = windpipe(-96, C0, 10.2, C0), rlnPts: V3[] = [[-13.6, -96, -43], [-13.4, -60, -42], [-13, -30, -40.6], [-13.6, -8, -36.4], [-14.4, 5, -34]], nerve = tube(rlnPts, 1.4);
const lobe = rough(blend(4, ellipsoid([-16, -1, -21.5], [8.4, 20, 9.6]), capsule([-10, -11, -16], [-1, -13, -14.8], 4.2)), 0.6, 6, 6), lobeLeft = rough(blend(4, ellipsoid([16.4, -5, -24], [8, 21, 10]), capsule([10, -12, -16], [-1, -13, -14.8], 4.2)), 0.6, 6, 7);
const carotid: V3[] = [[-33, -98, -41], [-37, -66, -40], [-40, -32, -39.6], [-38, 0, -38], [-34, 30, -37], [-36, 66, -39]], jug: V3[] = [[-40, -98, -37], [-45, -66, -35], [-48.6, -30, -34], [-46, 4, -33], [-43, 34, -33], [-46, 66, -37]], vag: V3[] = [[-37, -98, -44], [-41, -60, -43], [-44, -30, -42.6], [-42, 4, -41], [-39, 40, -41]];
const ceil: Top = (x, y) => 34 - 0.0088 * x * x - 44 * smooth(14, 48, y) + 1.6 * fbm3(x / 14, y / 18, 4, 2);

function neck(): FieldSpec {
  const F = openNeck({ apron: { low: -40, up: 60, half: 66, hinge: 64 } }), take = (id: string): VolSpec => F.volumes.find((v) => v.id === id)!, keep = (id: string): VolSpec => ({ ...take(id), lo: [take(id).lo[0], Math.max(take(id).lo[1], -92), take(id).lo[2]] });
  const lar = take("larynx").solid, sR = take("scm-1"), straps = take("straps").solid, vessels = union(tube(carotid, 4.4), tube(jug, 6.4), tube(vag, 1.8)), cyst = cut(full, union(grow(pipe, 0.5), grow(vessels, 0.4), tube(rlnPts, 1.7), grow(lar, 0.3))), slack = cut(slackBase, union(grow(pipe, 0.8), grow(vessels, 0.6), tube(rlnPts, 1.8), grow(lar, 0.3)));
  const lobeR = cut(lobe, union(grow(pipe, 0.2), grow(lar, 0.2), cyst)), veil = cut(rough((x, y, z) => Math.max(cyst(x, y, z) - 2.4 - 0.6 * fbm3(x / 6, y / 7, z / 6, 2), -38 - z, y - 6), 0.4, 4, 4), union(grow(cyst, 0.05), grow(lobeR, 0.1), grow(pipe, 0.1), vessels, nerve));
  const bedT: Top = (x, y) => -46 + 9 * smooth(28, 60, Math.abs(x)) + 1.8 * fbm3(x / 12, y / 16, 2, 2), bed = rough(cut((x, y, z) => Math.max(z - bedT(x, y), -64 - z), union(grow(slack, 0.4), vessels)), 0.5, 6, 3);
  const veil2 = cut(rough((x, y, z) => Math.max(slack(x, y, z) - 1.9 - 0.7 * fbm3(x / 5, y / 6, z / 5, 2), -42 - z), 0.4, 3.4, 6), union(grow(slack, 0.05), grow(lobeR, 0.1), grow(pipe, 0.1), vessels, nerve, grow(bed, 0.05)));
  const scmL = take("scm1").solid, web: typeof straps = (x, y, z) => { // the muscles are read once, for both faces of the layer
    const top = z - (-2.4 + 3.4 * fbm3(x / 9, y / 10, 3, 3)) + 0.006 * x * x, box = Math.max(top, y - 24, -86 - y, Math.abs(x) - 46);
    if (box > 2.5) return box;
    const s = Math.min(straps(x, y, z), sR.solid(x, y, z), scmL(x, y, z)), d = Math.max(box, s - 7, 0.1 - s) + 0.8 * fbm3(x / 5, y / 5, z / 5, 2);
    return d > 2.5 ? d : Math.max(d, 0.1 - s, 0.4 - Math.min(lobeR(x, y, z), lobeLeft(x, y, z), lar(x, y, z), cyst(x, y, z)), -pipe(x, y, z));
  };
  const roof = rough((x, y, z) => Math.max(ceil(x, y) - z, z - 50), 0.7, 6, 5), face = faceOf(slack, 0, -60), strapF = faceOf(straps, 6, -40);
  const along: V3[] = []; for (let i = 0; i < 36; i++) { const a = (i / 36) * 2 * Math.PI; for (let k = 1.06; k > 0.4; k -= 0.03) { const x = -19 + 12 * k * Math.cos(a), y = -32 + 30 * k * Math.sin(a), z = face(x, y); if (z > -40) { along.push([x, y, z - 0.6]); break; } } }
  const holeAt0 = faceOf(cyst, 0, -50), hp = (x: number, y: number): V3 => [x, y, holeAt0(x, y)], tubes = F.tubes!.filter((q) => !/^(sln|sla|acc)/.test(q.id) && !/-1$/.test(q.id));
  const T = (id: string, name: [string, string], kind: string, pts: V3[], r: number, flow?: "artery" | "vein") => ({ id, name: n(...name), kind, pts, r, critical: true, moves: 0.2, ...(flow ? { flow } : {}) });
  const fr: V3 = [5, -90, 17], to: V3 = [-9, -27, -17];
  return {
    view: "scope", size: 80, camera: { at: fr, target: to, up: [0.04, 0, 1], fov: 66 }, down: [0, -0.2, -1],
    volumes: [
      { id: "roof", name: n("the lifted skin and platysma", "提起的皮瓣与颈阔肌"), solid: roof, lo: [-76, -136, -22], hi: [76, 76, 43], h: 2.7, still: true, moves: 0.3, fibre: [0.15, 1, 0], layers: [{ kind: "nk-fat", in: (x, y) => 7 * fbm3(x / 10, y / 14, 3, 3) - 0.4 }, { kind: "nk-film", in: (x, y) => 5 * fbm3(x / 6, y / 20, 8, 2) - 0.6 }, { kind: "nk-platysma" }] },
      { id: "sill", name: n("the front of the breast bone", "胸骨柄前面"), solid: rough((x, y, z) => Math.max(z - (-7.5 - 0.0062 * x * x - 34 * smooth(-82, -66, y - 0.004 * x * x) + 1.4 * fbm3(x / 12, y / 12, 6, 2)), -60 - z), 0.6, 5, 9), lo: [-76, -136, -60], hi: [76, -50, 4], h: 2.3, still: true, moves: 0.1, fibre: [1, 0.3, 0], layers: [{ kind: "nk-fat", in: (x, y, z) => 6 * fbm3(x / 9, y / 9, z / 9, 3) + 0.6 }, { kind: "nk-film" }] },
      { id: "bed", name: n("the deep muscles", "颈深部肌群"), solid: bed, lo: [-72, -100, -66], hi: [72, 70, -30], h: 2.5, still: true, moves: 0.1, fibre: [0.2, 1, 0], layers: [{ kind: "nk-fat", in: (x, y) => 6 * fbm3(x / 10, y / 10, 3, 3) + 2 }, { kind: "nk-between", in: (x, y, z) => 4 * fbm3(x / 7, y / 20, z / 7, 3) }, { kind: "nk-strap" }] },
      { ...sR, still: true }, { ...take("scm1"), still: true }, { ...keep("straps"), h: 1.4, solid: union(both(straps, (x) => Math.abs(x) - 35), (x, y, z) => Math.max(Math.abs(x) - 3.6, Math.abs(z - strapF(4.4, y) + 1.5) - 1.3, y - 34, -84 - y)) }, { ...take("larynx"), still: true, critical: false },
      { id: "trach", name: n("the windpipe", "气管"), solid: pipe, lo: [-13, -94, -48], hi: [13, -6, -12], h: 1.1, still: true, critical: true, moves: 0.2, layers: [{ kind: "nk-gristle", in: (x, y, z) => isRing(x, y, z, C0) }, { kind: "nk-between" }] },
      { id: "lobeR", name: n("the right lobe of the thyroid", "甲状腺右叶"), solid: lobeR, lo: [-28, -24, -34], hi: [-1, 22, -9], h: 0.95, moves: 0.3, critical: true, layers: [{ kind: "nk-thyroid" }] }, { id: "lobeL", name: n("the left lobe", "甲状腺左叶"), solid: cut(lobeLeft, union(grow(pipe, 0.2), grow(lar, 0.2))), lo: [-1.4, -28, -36], hi: [27, 18, -9], h: 1.1, still: true, moves: 0.2, layers: [{ kind: "nk-thyroid" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: cyst, lo: [-39, -69, -47], hi: [2, 5, -8], h: 0.98, moves: 0.4, layers: [{ kind: "nk-bleb", to: 1.6 }, { kind: "nk-clear" }] },
      { id: "veil", name: n("the thin layer on the cyst", "囊壁表面疏松组织"), solid: veil, lo: [-42, -72, -40], hi: [4, 8, -6], h: 0.92, moves: 0.3, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "slack", name: n("the emptied cyst", "减压后的囊壁"), hidden: true, solid: slack, lo: [-33, -64, -44], hi: [-5, 1, -23], h: 0.72, moves: 0.3, layers: [{ kind: "nk-sac" }] }, { id: "veil2", name: n("the strands that still hold it", "囊壁周围残余粘连"), hidden: true, solid: veil2, lo: [-36, -67, -44], hi: [-3, 4, -21], h: 0.9, moves: 0.3, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "web", name: n("the loose tissue under the skin of the neck", "颈阔肌深面疏松组织"), solid: web, lo: [-48, -88, -30], hi: [48, 42, 2], h: 1.5, moves: 0.4, loose: true, layers: [{ kind: "nk-fat", in: (x, y, z) => 6 * fbm3(x / 8, y / 9, z / 8, 2) + 1.2 }, { kind: "nk-film" }] },
    ],
    tubes: [...tubes, T("art-1", ["right common carotid artery", "右颈总动脉"], "nk-artery", carotid, 4, "artery"), T("vein-1", ["right internal jugular vein", "右颈内静脉"], "nk-vein", jug, 5.8, "vein"), T("vag-1", ["right vagus nerve", "右迷走神经"], "nk-nerve", vag, 1.4), T("rln-1", ["right recurrent laryngeal nerve", "右侧喉返神经"], "nk-nerve", rlnPts, 1)],
    slits: [
      { id: "alba", name: n("the white line between the strap muscles", "颈白线"), path: [-68, -54, -40, -26, -12, 2].map((y): V3 => [0, y, strapF(4.4, y)]), out: [0, -0.5, 0.866], depth: 7, max: 48, in: ["straps"], thread: "vicryl" },
      { id: "hole", name: n("a small opening in the cyst", "囊壁小切口"), path: [-3, 0, 3].map((k): V3 => hp(-18 + k, -34)), out: [0, 0, 1], depth: 6, max: 6, in: ["cyst"], spring: 0.9 },
    ],
    regions: {
      web: { in: "web", region: () => -9, lo: [-46, -80, -30], hi: [46, 38, 2], name: n("the space over the strap muscles, out to both sternomastoids", "带状肌表面间隙，两侧至胸锁乳突肌表面") },
      veil: { in: "veil", region: (_x, _y, z) => -31 - z, lo: [-42, -72, -31], hi: [4, 8, -6], name: n("the wall of the cyst", "囊壁") },
      fluid: { in: "cyst", region: both(ellipsoid([-18, -34, -19], [9, 13, 9.5]), grow(cyst, 1.7)), lo: [-28, -48, -30], hi: [-8, -20, -8], name: n("the clear fluid", "清亮囊液") },
      veil2: { in: "veil2", region: (_x, _y, z) => -39 - z, lo: [-36, -67, -39], hi: [-3, 4, -21], name: n("the strands on the cyst wall, bluntly", "囊壁粘连（钝性分离）") },
    },
    margins: [{ id: "sac", in: "slack", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 1, name: n("the wall of the cyst, whole", "完整囊壁"), along }],
    props: [
      ownProp("clamp", ["a clamp on the opening", "夹闭囊壁开口的血管夹"], () => [P(join(bar([[-5, -1.6, 1], [5, -1.6, 1.4]], 1, { seg: 10 }), bar([[-5, 1.6, 1], [5, 1.6, 1.4]], 1, { seg: 10 }), put(ball(1.7, 14), [5.4, 0, 1.2])), "steel")], { at: hp(-18, -34).map((q, i) => (i === 2 ? -26.4 : q)) as V3 }),
      { id: "drain", name: n("the high-suction drain", "高负压引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.9, args: { along: [[34, -114, 6], [22, -92, 2], [6, -74, -8], [-10, -58, -20], [-18, -36, -34], [-19, -12, -34]] as V3[], mat: "clear" } } as PropSpec,
      { id: "bag", name: n("the wall of the cyst in a bag", "装有囊壁的标本袋"), model: "bag", at: [-8, -58, 2], dir: [0.1, -0.6, 0.8], size: 24 },
    ],
    spots: { cyst: hp(-18, -34), cystHigh: hp(-20, -16), carotid: [-40, -30, -35.4], lobe: [-15, -4, -12.4], nerveA: [-13.2, -36, -39.6], nerveB: [-13.2, -18, -38], bed: [-20, -30, -40], origin: [-18, -20, -30], alba: [0, -30, -8], bleed: [-24, -20, -34] },
    lo: [-66, -128, -60], hi: [66, 66, 40], breathes: [0, 0, 0.4],
  };
}

/* ================ the chest ================ */
const NIP: V3[] = [[-70, -46, 0], [70, -46, 0]], AR = 17;
const bust: Top = (x, y) => { const m = (k: number): number => { const a = (x - k * 74) / 62, b = (y + 40 + 0) / (y < -44 ? 40 : 66); return 44 * Math.exp(-((a * a + b * b) ** 1.3)); }; return m(1) + m(-1) - 0.0011 * x * x - 0.0008 * y * y - 3 * Math.exp(-((x / 9) ** 2)) * smooth(60, 0, Math.abs(y + 10)) - 9 * Math.exp(-((x / 15) ** 2) - ((y - 104) / 12) ** 2) + 3.6 * Math.exp(-(((y - 96 - 0.10 * Math.abs(x)) / 7) ** 2)) * smooth(10, 28, Math.abs(x)); };
const oC = (k: number, r = AR): [number, number] => [NIP[k][0] - r * Math.sin(Math.PI / 6), NIP[k][1] + r * Math.cos(Math.PI / 6)], WOUND: [number, number][] = [oC(0), [NIP[0][0] + 30, NIP[0][1]], oC(1)], LENS = [7, 10, 7];
function chest(): FieldSpec {
  const at = (x: number, y: number, up = 0): V3 => [x, y, bust(x, y) + up], solid = rough((x, y, z) => Math.max(z - bust(x, y), bust(x, y) - z - 22) * 0.85, 0.3, 12, 3), names: [string, string][] = [["the port at the edge of the right areola, 0.5 cm", "右乳晕11点操作孔（0.5 cm）"], ["the camera port, 1 cm", "右乳3点观察孔（1 cm）"], ["the port at the edge of the left areola, 0.5 cm", "左乳晕11点操作孔（0.5 cm）"]];
  const out = (x: number, y: number): V3 => { const e = 1.5; return norm([(bust(x - e, y) - bust(x + e, y)) / (2 * e), (bust(x, y - e) - bust(x, y + e)) / (2 * e), 1]); };
  const rodAlong = (i: number): V3[] => { const [x, y] = WOUND[i], e: [number, number] = [[-9, 98], [0, 98], [9, 98]][i] as [number, number]; return Array.from({ length: 8 }, (_, k): V3 => { const u = k / 7 - 0.18, X = x + (e[0] - x) * u, Y = y + (e[1] - y) * u; return [X, Y, bust(X, Y) + (u < 0 ? 14 * -u * 5 + 2 : 1.2 - 2.4 * smooth(0, 0.12, u))]; }); };
  return {
    ...look(270, 250, [0, 10, 10], 0.62),
    volumes: [{ id: "skin", name: n("the skin of the chest", "胸前壁皮肤"), solid, lo: [-150, -112, -52], hi: [150, 132, 48], h: 2.1, layers: [{ kind: "nk-areola", in: (x, y, z) => Math.max(Math.min(...NIP.map((p) => Math.hypot(x - p[0], y - p[1]))) - AR - 0.7 * fbm3(x / 5, y / 5, 1, 2), bust(x, y) - z - 3) }, { kind: "nk-skin", in: down(bust, 3) }, { kind: "nk-fat" }] }],
    slits: WOUND.map(([x, y], i) => { const L = LENS[i], ang = i === 1 ? Math.PI / 2 : Math.PI / 6, c = Math.cos(ang), s = Math.sin(ang); return { id: `port${i}`, name: n(...names[i]), path: [-0.5, 0, 0.5].map((k): V3 => at(x + k * L * c, y + k * L * s)), out: out(x, y), depth: 9, max: 5, in: ["skin"], spring: 0.4, thread: "nylon" as const }; }),
    props: [
      ...NIP.map((p, i) => dressing(`pad${i}`, ["a small dressing", "乳头保护敷贴"], bust, [p[0], p[1]], 19, 19, { lift: 3.4 })).map((p) => ({ ...p, shown: true })),
      ...WOUND.map(([x, y], i): PropSpec => { const o = out(x, y); return { id: `trocar${i}`, name: n(...names[i]), model: "lap-port", at: at(x, y, 0.6), dir: norm([o[0] * 0.5 + (i === 2 ? 0.25 : -0.12), -0.62, 0.72]), up: [0, 1, 0], size: i === 1 ? 11 : 7, args: { band: i === 1 ? "blue" : "green" } }; }),
      ...[0, 1, 2].map((i): PropSpec => ownProp(`rod${i}`, ["the tunnelling rod", "皮下分离棒"], () => [P(bar(rodAlong(i), 3.1, { seg: 16, rings: 60 }), "satin")])),
      { id: "drainOut", name: n("the drain, out through the left cut", "经左侧切口引出的引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.2, args: { along: [at(WOUND[2][0], WOUND[2][1], -3), at(WOUND[2][0] - 4, WOUND[2][1] - 6, 5), at(92, -86, 6), at(118, -112, 5)] as V3[], mat: "clear" } },
    ],
    spots: { i0: at(-48, 0), i1: at(-28, 36), i2: at(-10, 70), i3: at(48, 0), i4: at(28, 36), i5: at(10, 70), i6: at(0, 92), ...Object.fromEntries(WOUND.map(([x, y], i) => [`w${i}`, at(x, y)])) },
    lo: [-140, -100, -40], hi: [140, 124, 40], drape: { shape: "slot", w: 262, h: 214, z: -26 }, breathes: [0, 0, 1],
  };
}

const show = (t: Theatre, ...i: string[]): void => { for (const x of i) t.field.show(x); }, hide = (t: Theatre, ...i: string[]): void => { for (const x of i) t.field.show(x, false); };
const move = (t: Theatre, by: V3, ...i: string[]): void => { for (const x of i) t.field.vols.get(x)!.poseGoal = by; };
const tunnel = (i: number, say?: Goal["say"]): Goal => ({ do: "place", prop: `rod${i}`, tool: "hand", tol: 9, ...(say ? { say } : {}), then: (t) => hide(t, `rod${i}`) });
op({
  num: 117, field: neck, also: { chest },
  steps: {
    incisions: [{ do: "cut", in: "chest", slit: "port0", say: n("0.5 cm at 11 o'clock on the edge of the right areola", "右乳晕11点处作0.5 cm切口") }, { do: "cut", slit: "port1", say: n("1 cm at 3 o'clock on the right breast, 3 cm from the nipple: for the camera", "右乳3点、距乳头3 cm处作1 cm观察孔切口") }, { do: "cut", slit: "port2", say: n("0.5 cm at 11 o'clock on the edge of the left areola", "左乳晕11点处作0.5 cm切口") }],
    tunnels: [
      { do: "inject", spots: ["i0", "i1", "i2", "i3", "i4", "i5", "i6"], ml: 60, swell: 0.7, say: n("Adrenaline-saline under the skin, up to the notch above the breast bone", "皮下注射肾上腺素盐水，至胸骨切迹") },
      tunnel(0, n("Push the rod just under the skin, up to the notch, from each cut", "以分离棒经各切口在皮下向胸骨切迹潜行分离，建立隧道")), tunnel(1), tunnel(2), ...[1, 0, 2].map((i, k): Goal => ({ do: "place", prop: `trocar${i}`, tool: "trocar", tol: 7, ...(k ? {} : { say: n("Ports in: the camera first", "置入套管：先置观察套管") }) })),
    ],
    "working-space": [
      { do: "dial", in: "main", label: n("gas pressure", "二氧化碳压力"), unit: "mmHg", min: 0, max: 16, step: 1, start: 0, ok: [5, 8], say: n("Low pressure only: this is the neck", "颈部手术仅用低压") },
      { do: "clear", region: "web", tool: "harmonic", share: 0.5, say: n("Free the skin and platysma off the muscles, out over both sternomastoids", "于颈阔肌深面游离，两侧至胸锁乳突肌表面，建立操作空间") }, { do: "dry" },
    ],
    "linea-alba": [{ do: "cut", slit: "alba", tool: "harmonic", say: n("Find the white line of the neck (linea alba) and open it with the shears", "辨认颈白线，以超声刀切开") }, { do: "open", slit: "alba", tool: "soft-grasper", say: n("Free the strap muscles to the right", "向右侧游离带状肌") }],
    "expose-cyst": [
      { do: "hold", at: "lobe", tool: "grasper", s: 1.2, of: n("the right lobe: draw it to the middle", "甲状腺右叶：向内侧牵拉"), then: (t) => move(t, [5.5, 6, 3.4], "lobeR"), say: n("A thin-walled cyst bulges from behind and below the lobe", "囊肿自甲状腺后下方向前膨出") }, { do: "look", spots: ["carotid"], s: 0.9, say: n("The common carotid lies along its outer side", "显露颈总动脉，位于囊肿外侧") },
    ],
    "free-wall": [{ do: "clear", region: "veil", tool: "dissector", share: 0.42, say: n("Peel the thin layer off its front and sides, blunt strokes", "钝性游离囊壁前方及两侧") }, { do: "look", spots: ["cyst", "cystHigh"], s: 0.8, say: n("Clear fluid, a whole thin wall, where the lower right parathyroid should be", "囊壁菲薄完整，内含清亮液体，位于右下甲状旁腺区") }],
    decompress: [
      { do: "cut", slit: "hole", tool: "scissors", say: n("Too big to come out whole. Make one small opening", "囊肿巨大、壁薄易破，无法完整取出：先作一小开口") }, { do: "eat", region: "fluid", tool: "suction", share: 0.3, say: n("Suck out most of the fluid", "吸除大部分囊液"), then: (t) => { hide(t, "cyst", "veil"); show(t, "slack", "veil2"); } }, { do: "place", prop: "clamp", tool: "forceps", tol: 5, say: n("Clamp the opening", "夹闭开口") },
    ],
    excision: [
      { do: "clear", region: "veil2", tool: "dissector", share: 0.4, say: n("Go on round the wall, blunt only. No shears near the groove", "继续沿囊壁钝性分离，气管食管沟旁禁用超声刀") }, { do: "look", spots: ["nerveA", "nerveB"], s: 1, say: n("There is the nerve to the voice box, behind the wall", "于囊壁后方见右侧喉返神经") },
      { do: "sep", margin: "sac", tool: "dissector", share: 0.55, say: n("Free the last of it with the nerve in view", "直视喉返神经下完成分离") }, { do: "take", margin: "sac", tool: "grasper", say: n("Out with the whole wall", "完整取出囊壁"), then: (t) => { hide(t, "veil2", "clamp"); move(t, [0, 0, 0], "lobeR"); } }, { do: "press", label: n("Frozen section: a parathyroid cyst", "冰冻病理：（右）甲状旁腺囊肿"), cue: "click" },
    ],
    "haemostasis-drain": [{ do: "wash", at: "bed", ml: 300 }, { do: "dry" }, { do: "look", spots: ["nerveA", "bed"], s: 0.8, say: n("The nerve is whole and nothing bleeds", "喉返神经完整，无活动性出血") }, { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("A high-suction drain, out through the left chest cut", "放置高负压引流管，经左胸切口引出") }],
    closure: [
      { do: "press", label: n("Instruments and swabs counted: correct", "器械、纱布清点无误"), cue: "click" },
      ...[0, 1, 2].map((i): Goal => ({ do: "stitch", ...(i ? {} : { in: "chest" }), slit: `port${i}`, n: i === 1 ? 2 : 1, first: (t) => { for (let k = 0; k <= i; k++) hide(t, `trocar${k}`); if (i === 2) { const q = t.field.props.get("drainOut")!; q.phase = q.goalPhase = 1; show(t, "drainOut"); } }, ...(i ? {} : { say: n("Close the three cuts in layers", "逐层缝合三处切口") }) })),
    ],
  },
  hazards: { "shears-in-groove": { hurts: ["rln-1"] } },
  synthetic: [
    "The small dressings over the nipples; everything else on the chest follows the recorded places and lengths of the three cuts.",
    "How much adrenaline-saline goes in, and that each tunnel is made with one push of a rod.",
    "Gas at 5 to 8 mmHg: the record gives no pressure.",
    "The shape of the cyst and how it lies. The record gives 7.1 by 4.0 cm, behind and below the right lobe, thin wall, clear fluid.",
    "How far the lobe is drawn over, and the course of the carotid and of the nerve behind the cyst.",
    "The place and size of the opening, how much fluid is left, the kind of clamp, and the folds of the emptied wall.",
    "The nerve seen behind the wall: the record says it was protected, not that it was seen.",
    "The water for washing, the line of the drain, and the number of stitches.",
  ],
});
