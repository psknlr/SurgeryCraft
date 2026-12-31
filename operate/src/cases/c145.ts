/** 145 · The right breast taken out from under its skin and nipple through the fold below it, five sentinel nodes from the armpit, and an expander laid under the chest muscle. */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, tube, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { clamp, Curve, smooth, type V3 } from "../core/vec.ts";
import { above, areola, bust, closedLine, cloth, cutOn, gauze, ground, hide, inked, NIPPLE, openLine, outline, pit, raisedFlap, ready, rounded, show, towel, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

const FOLD: P2[] = [[-138, -51], [-122, -59.5], [-98, -66], [-68, -61], [-52, -52]], PIT: P2[] = [[-145, 58], [-136, 65], [-126, 73], [-117, 81]];
const field = (stage: "before" | "after") => (): FieldSpec => {
  const D = ground(bust({ full: [stage === "before" ? 1 : 0.74, 1] }), [-262, -150], [70, 170], 1.6), N = NIPPLE(-1), ar = areola(-1);
  return {
    ...above(262, [-100, 4, -14], 14), lo: [-250, -96, -112], hi: [60, 150, 60], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.7],
    volumes: [
      hide({ D, lo: [-226, -106, -104], hi: [40, 118, 46], h: 2.15, fat: 15, deep: 58, skin: "soft-skin-calm", more: [{ kind: "soft-areola", in: (x, y, z) => Math.max(ar(x, y), D.d(x, y, z) - 1.2) }], o: { name: n("the right breast", "右乳房") } }),
      towel((x, y) => Math.max(-106, D.z(clamp(x, -258, 66), clamp(y, -148, 166))), rounded(-184, -94, 26, 100, 44), [-262, -150, -116], [72, 146, 40], 2.4), cloth(-112, 300, [-100, 10]),
    ],
    slits: stage === "before" ? [
      cutOn("pit", D, PIT, ["a short cut in the armpit", "腋窝小切口"], { depth: 15, max: 15 }), cutOn("fold", D, FOLD, ["the cut in the fold under the breast", "乳房下皱襞切口"], { depth: 15, max: 17 }),
    ] : [
      cutOn("fold", D, [[-134, -54], [-119, -61], [-98, -66], [-72, -62], [-56, -54]], ["the cut in the fold under the breast", "乳房下皱襞切口"], { depth: 10, max: 9, open: true }), cutOn("pit", D, PIT, ["the cut in the armpit", "腋窝切口"], { depth: 10, max: 8, open: true }),
    ],
    props: stage === "before" ? [inked("m1", D, openLine(PIT, 24), 0.7, ["the cut in the armpit", "腋窝切口标线"]), inked("m2", D, openLine(FOLD, 40), 0.7, ["the cut in the fold under the breast", "乳房下皱襞切口标线"])] : [
      ...([["d1", [[-60, 30, 26], [-104, 40, 26], [-140, 10, 24], [-156, -30, 14], [-162, -44, -1], [-168, -60, -3], [-196, -96, 6]]], ["d2", [[-70, -40, 22], [-104, -48, 22], [-144, -56, 14], [-153, -64, -1], [-158, -78, -3], [-172, -118, 8]]]] as [string, [number, number, number][]][]).map(([id, q]): PropSpec => ({ id, name: n(id === "d1" ? "the first drain, over the muscle" : "the second drain, along the fold", id === "d1" ? "第一根引流管（胸肌表面）" : "第二根引流管（下皱襞）"), model: "soft-drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.4, args: { along: q.map(([x, y, d]) => D.at(x, y, d)), inside: 0.6 } })),
      gauze("dress", D, [-97, -60], 106, 36, ["the dressing", "切口敷料"], 4),
    ],
    spots: { nipple: [N[0], N[1], D.z(...N) - 1], upper: D.at(-90, 42), side: D.at(-140, 6), arm: D.at(-138, 70), below: D.at(-100, -40) },
  };
};

/* ---------------- the armpit ---------------- */
const NODES: [V3, V3][] = [[[-15, 3, -15], [6.4, 4.6, 4.2]], [[-3, -5, -17], [5.4, 4.2, 3.8]], [[7, 4, -14.6], [7, 4.8, 4.4]], [[17, -3.5, -16.4], [5, 4, 3.6]], [[1, 12.6, -20], [4.6, 3.6, 3.4]]];
const armpit = (): FieldSpec => {
  const hole = outline([[-33, -2], [-26, 11], [-8, 18.5], [12, 18], [28, 10], [33, -2], [25, -13], [6, -18.5], [-14, -18], [-28, -11]]), one = NODES.map(([c, r]) => ellipsoid(c, r)), nodes: Sdf = (x, y, z) => Math.min(...one.map((f) => f(x, y, z))) - 0.55 * noise3(x / 4, y / 4, z / 4) - 0.25 * noise3(x / 1.8, y / 1.8, z / 1.8) + 1.1 * Math.min(...NODES.map(([c, r]) => 0 - Math.exp(-(((x - c[0]) / 2) ** 2) - ((y - c[1] + r[1]) / 1.8) ** 2))) * -1;
  const fat: Sdf = (x, y, z) => Math.max(z + 13.2 - 2.4 * fbm3(x / 9, y / 8, 2, 3) - 2 * Math.exp(-((nodes(x, y, z) / 4) ** 2)), hole(x, y) + 1.5, -25 - z) * 0.85;
  return pit({
    size: 82, hole, floor: 24, fat: 17, seed: 3, deep: 10, wall: 0.3, skin: "soft-skin-calm", name: ["the edge of the armpit wound", "腋窝切口边缘"],
    more: {
      volumes: [
        { id: "fat", name: n("the armpit fat over the nodes", "淋巴结表面腋窝脂肪"), solid: (x, y, z) => Math.max(fat(x, y, z), -nodes(x, y, z) + 0.1), lo: [-34, -20, -25.5], hi: [34, 20, -7], h: 0.62, moves: 0.35, loose: true, layers: [{ kind: "soft-film", in: (x, y, z) => fat(x, y, z) + 1.1 }, { kind: "soft-fat" }] },
        { id: "nodes", name: n("a sentinel node", "前哨淋巴结"), solid: nodes, lo: [-23, -11, -23], hi: [24, 16, -8], h: 0.42, moves: 0.35, layers: [{ kind: "soft-lymph" }] },
      ],
      tubes: [
        { id: "icbn", name: n("the nerve that crosses the armpit to the arm", "肋间臂神经"), kind: "soft-nerve", critical: true, moves: 0.3, r: 1.1, pts: [[-32, 11, -11], [-20, 10.6, -14.2], [-6, 8.6, -15.4], [12, 10.4, -15.6], [24, 9.5, -14], [33, 8, -11]] },
        { id: "trunk", name: n("the small vessels and lymph channel of the nodes", "淋巴结血管淋巴管束"), kind: "soft-vein", flow: "vein", moves: 0.35, r: 0.95, pts: [[-33, -7, -14], [-22, -5, -17], [-12, -4.4, -18.8], [4, -10, -19], [16, -8, -18], [30, -8, -15]] },
      ],
      margins: NODES.map(([c, r], i) => ({ id: `n${i + 1}`, in: "nodes", region: (x: number, y: number, z: number) => one[i](x, y, z) - 0.9, along: [c], lo: c.map((v, k) => v - r[k] - 1.5) as V3, hi: c.map((v, k) => v + r[k] + 1.5) as V3, name: n(`sentinel node ${i + 1} of 5`, `第${i + 1}枚前哨淋巴结（共5枚）`) })),
      regions: { fat: { in: "fat", region: (x, y, z) => Math.max(fat(x, y, z) - 0.6, Math.hypot(x / 27, (y - 1) / 15) * 15 - 15, -19.6 - z), lo: [-26, -13, -19.5], hi: [27, 15, -8], name: n("the nodes in the fat of the armpit", "腋窝脂肪内的前哨淋巴结") } },
      spots: { hot: [7, 4, -11], bed: [2, 0, -22] },
    },
  });
};

/* ---------------- the skin lifted off the breast ---------------- */
const GLAND: Flat = (x, y) => 5 - 0.0036 * x * x - 0.0030 * (y - 6) ** 2 + 2.2 * fbm3(x / 13, y / 10, 2, 3) + 1.0 * noise3(x / 5, y / 5, 4), HY = 10;
const flaps = (): FieldSpec => {
  const S = 128, o = { size: S, hinge: HY, fat: 5.4, reach: 44, half: 70, near: 60, seed: 11, bare: true, rimless: true, way: [[0, 0, 0], [0, 10, 4], [0, 20, 8]] as V3[], bed: GLAND, up: 16, bedName: ["the breast", "乳腺"] as [string, string], bedLayers: [{ kind: "soft-breast" }], skin: "soft-skin-calm", flapName: ["the skin flap, its deep side", "皮瓣深面"] as [string, string] };
  const f0 = raisedFlap(o), T = f0.top, NP: P2 = [2, 25], dark = (x: number, y: number): number => Math.hypot(x - NP[0], (y - NP[1]) / 0.92) - 14 - 1.2 * noise3(x / 4, y / 4, 3);
  const f = raisedFlap({ ...o, deepSide: (deep, lie) => [{ kind: "soft-dermis", in: (x, y, z) => Math.max(dark(x, y), deep(x, y, z) - 1.6) }, { kind: "soft-film", in: (x, y, z) => Math.max(deep(x, y, z) - 1.5, 1.4 * (fbm3(x / 8, y / 8, 3, 4) + 0.10)) }, { kind: "soft-skin-calm", in: (x, y, z) => z - lie(x, y) - 1.1 }, { kind: "soft-dermis", in: (x, y, z) => z - lie(x, y) - 2.8 }, { kind: "soft-fat" }] });
  // the plane: loose fascia and white strands standing between skin and breast
  const strands = Array.from({ length: 10 }, (_, i) => { const x = -54 + i * 12 + 3 * Math.sin(i * 2.3), a = 3 + 3 * Math.sin(i * 1.7), m = i % 3 ? 0.35 : 0.7; return tube([[x, HY - 6 - a, GLAND(x, HY - 6 - a) - 0.6], [x + 1.5, HY - 1, GLAND(x, HY) + 4 + Math.sin(i)], [x + 3.4 * Math.sin(i), HY + 6 + a * 0.6, T(x, HY + 6 + a * 0.6) - 0.6]], (u) => m + 1.3 * Math.abs(2 * u - 1) ** 3); });
  const web: Sdf = (x, y, z) => { const v = y - HY, roof = GLAND(x, y) + 1.4 + 11 * smooth(-9, 7, v) + 1.4 * fbm3(x / 9, y / 6, 2, 3), sheet = Math.max(z - roof, GLAND(x, y) - 1 - z, v - 9, -v - 10 + 3.5 * noise3(x / 9, 2, 5)); return Math.max(sheet, Math.abs(x) - 62) * 0.7; };
  const cords: Sdf = (x, y, z) => (Math.min(...strands.map((s) => s(x + 1.1 * noise3(x / 3, y / 3, z / 3), y, z))) - 0.3 * noise3(x / 1.7, y / 3, z / 3)) * 0.8;
  const DUCT: V3[] = [[2, HY - 5, GLAND(2, HY - 5) - 2], [2, HY - 1, GLAND(2, HY) + 5], [2, HY + 6, T(2, HY + 6) + 2.4], [2, NP[1] - 3, T(2, NP[1] - 3) + 0.6]], dc = new Curve(DUCT, 10), ducts: Sdf = (x, y, z) => { const { u, d } = dc.nearest([x, y, z]); return (d - (5.2 + 2.2 * (2 * u - 1) ** 2) - 0.7 * Math.sin(Math.atan2(x - 2, z) * 7) * 0.5 - 0.5 * noise3(x / 2, y / 5, z / 4)) * 0.85; };
  const ringAt = (u: number): V3[] => { const c = dc.at(u), t = dc.tangent(u), b: V3 = [1, 0, 0], q: V3 = [0, t[2], -t[1]], r = 5.2 + 2.2 * (2 * u - 1) ** 2; return Array.from({ length: 13 }, (_, i) => { const a = -1.3 + (i / 12) * (Math.PI + 2.6), k = Math.cos(a) * r, w = -Math.sin(a) * r; return [0.35, 0.8].map((e): V3 => [c[0] + b[0] * k * e, c[1] + q[1] * w * -e, c[2] + q[2] * w * -e]); }).flat(); };
  const sub = (id: string, p: P2[], r: number, vein: boolean): TubeSpec => ({ id, name: n("the vessels under the skin that feed the nipple", "供应乳头的真皮下血管"), kind: vein ? "soft-vein" : "soft-artery", flow: vein ? "vein" : "artery", critical: true, moves: 0.4, r, pts: p.map(([x, y]) => [x, y, T(x, y) - r * 0.25]) });
  f.volumes.push(
    { id: "ducts", name: n("the ducts behind the nipple", "乳头后方导管束"), solid: ducts, lo: [-10, -2, -4], hi: [14, 32, 26], h: 0.55, moves: 0.4, fibre: [0, 0.7, 0.7], layers: [{ kind: "soft-duct" }] },
    { id: "cords", name: n("the strands between skin and breast", "Cooper韧带"), solid: (x, y, z) => Math.max(cords(x, y, z), 0.4 - ducts(x, y, z)), lo: [-64, -8, -10], hi: [66, 24, 24], h: 0.75, moves: 0.4, loose: true, layers: [{ kind: "soft-dermis" }] },
    { id: "plane", name: n("the superficial fascia", "浅筋膜层"), solid: (x, y, z) => Math.max(web(x, y, z), 0.6 - ducts(x, y, z), 0.2 - cords(x, y, z)), lo: [-64, -4, -12], hi: [64, 21, 24], h: 0.85, moves: 0.4, loose: true, layers: [{ kind: "soft-film", in: (x, y, z) => fbm3(x / 6, y / 6, z / 6, 3) - 0.05 }, { kind: "soft-web" }] },
  );
  f.tubes = [sub("s0", [[-44, 20], [-30, 25], [-16, 24], [-9, 27], [-4, 33]], 0.75, false), sub("s1", [[44, 24], [30, 30], [18, 27], [11, 30], [6, 35]], 0.7, false), sub("s2", [[-32, 48], [-24, 40], [-13, 36], [-8, 34]], 0.85, true), sub("s3", [[34, 47], [24, 41], [14, 37], [9, 36]], 0.8, true)];
  f.regions = { plane: { in: "plane", region: (x, y, z) => web(x, y, z) - 0.6, lo: [-60, 1, -8], hi: [60, 18, 22], name: n("the layer between skin fat and breast", "皮下脂肪与腺体间的浅筋膜层") }, cords: { in: "cords", region: (x, y, z) => cords(x, y, z) - 0.6, lo: [-62, 1, -8], hi: [64, 23, 24], name: n("the white strands from breast to skin", "连接腺体与皮肤的Cooper韧带") } };
  f.margins = [{ id: "core", in: "ducts", region: (x, y, z) => { const { u } = dc.nearest([x, y, z]); return (Math.abs(u - 0.58) - 0.26) * 28; }, width: 1.2, lo: [-10, -2, -4], hi: [14, 32, 26], along: [...ringAt(0.32), ...ringAt(0.84)], name: n("the tissue behind the nipple", "乳头后方组织") }];
  f.spots = { nipple: [NP[0], NP[1] + 4, T(NP[0], NP[1] + 4)], thick: [-34, 34, T(-34, 34)] };
  return f;
};

/* ---------------- the breast lifted off the chest muscle ---------------- */
const PEC: Flat = (x, y) => -0.0022 * x * x - 0.0010 * y * y + 1.0 * noise3((x + y) / 26, (x - y) / 9, 1), HG = 12;
const off = (): FieldSpec => {
  const S = 158, o = { size: S, hinge: HG, round: 15, taper: 0.011, fat: 23, reach: 46, half: 62, near: 42, seed: 5, bare: true, way: [[0, 0, 0], [0, 10, 4], [0, 20, 8]] as V3[], bed: PEC, up: 18, bedName: ["the pectoralis major muscle", "胸大肌"] as [string, string], fibre: [1, 0.75, 0] as V3, skin: "soft-skin-calm", flapName: ["the breast, its deep side", "乳腺深面"] as [string, string] };
  const f0 = raisedFlap(o), T = f0.top, f = raisedFlap({ ...o, deepSide: (deep) => [{ kind: "soft-film", in: (x, y, z) => Math.max(deep(x, y, z) - 1.8, 1.3 * (fbm3(x / 13, y / 12, 3, 4) - 0.02)) }, { kind: "soft-breast" }] });
  const web: Sdf = (x, y, z) => { const v = y - HG, roof = PEC(x, y) + 1.2 + 17 * smooth(-12, 8, v) + 1.8 * fbm3(x / 10, y / 6, 2, 3); return Math.max(z - roof, PEC(x, y) - 0.8 - z, v - 9, -v - 13 + 4 * noise3(x / 11, 2, 5), Math.abs(x) - 57) * 0.62; };
  f.volumes.push({ id: "plane", name: n("the loose layer on the chest muscle", "乳腺后间隙"), solid: web, lo: [-60, -6, -10], hi: [60, 23, 24], h: 1, moves: 0.4, loose: true, layers: [{ kind: "soft-film", in: (x, y, z) => fbm3(x / 7, y / 6, z / 6, 3) + 0.02 }, { kind: "soft-web" }] });
  const perf = (id: string, x: number, r: number, vein: boolean): TubeSpec => ({ id, name: n("a vessel through the chest muscle into the breast", "胸廓内血管穿支"), kind: vein ? "soft-vein" : "soft-artery", flow: vein ? "vein" : "artery", moves: 0.35, r, pts: [[x + 3, -14, PEC(x + 3, -14) - 2], [x + 2, -8, PEC(x + 2, -8) + 0.6], [x + 0.6, 0, PEC(x, 0) + 5], [x, HG - 2, PEC(x, HG) + 14], [x - 1, HG + 8, T(x - 1, HG + 8) - 0.8], [x - 2, HG + 18, T(x - 2, HG + 18) - 1.4]] });
  f.tubes = [perf("p1", 26, 1.5, false), perf("p2", 33, 1.8, true)];
  f.regions = { plane: { in: "plane", region: (x, y, z) => web(x, y, z) - 0.6, lo: [-56, -1, -8], hi: [56, 20, 22], name: n("the loose layer between breast and chest muscle", "乳腺后间隙") } };
  f.margins = [{ id: "breast", in: "flap", region: () => -1, along: [[0, 30, 30]], lo: [-120, 0, -8], hi: [120, 90, 66], name: n("the whole right breast", "右侧全乳腺") }];
  f.spots = { bed: [-10, -12, PEC(-10, -12)], bed2: [18, -14, PEC(18, -14)] };
  return f;
};

/* ---------------- under the chest muscle ---------------- */
const pocket = (full: boolean) => (): FieldSpec => {
  const S = 150, hole = outline([[-60, 2], [-48, 26], [-16, 37], [22, 36], [52, 22], [61, -4], [48, -28], [14, -38], [-24, -37], [-50, -22]]), up: Flat = (x, y) => (full ? 13 * Math.max(0, 1 - ((x + 2) / 58) ** 2 - ((y - 4) / 37) ** 2) ** 0.6 : 0);
  const M: Flat = (x, y) => -13 - 0.0022 * x * x - 0.001 * y * y + 0.9 * noise3((x + y) / 24, (x - y) / 8, 1) + up(x, y), edge: P2[] = [[-46, -14], [-26, -20], [-2, -23], [22, -21], [42, -13]];
  const G = ground(M, [-90, -60], [90, 60], 1), rib: Flat = (x, y) => -26 - 0.0022 * x * x + 2.6 * Math.max(0, Math.cos((y - 0.28 * x) / 4.1)) ** 0.5;
  const f = pit({ size: S, hole, floor: 25, fat: 6, deep: 10, wall: 0.15, skin: "soft-skin-calm", name: ["the skin flaps, held up", "牵起的皮瓣"], h: 1.4, more: {} });
  f.volumes.push(
    { id: "pec", name: n("the pectoralis major muscle", "胸大肌"), solid: (x, y, z) => Math.max(-G.d(x, y, z), G.d(x, y, z) - 5.6, hole(x, y) - 5), lo: [-68, -46, -34], hi: [68, 46, 6], h: 1.05, moves: 0.4, fibre: [1, 0.7, 0], layers: [{ kind: "soft-epimysium", in: (x, y, z) => Math.max(G.d(x, y, z) - 1.1, 1.5 * (fbm3(x / 15, y / 10, 3, 4) + 0.0)) }, { kind: "soft-muscle" }] },
    { id: "chest", name: n("the ribs", "肋骨与肋间肌"), solid: (x, y, z) => Math.max(z - rib(x, y), -38 - z, hole(x, y) - 8), lo: [-72, -50, -39], hi: [72, 50, -20], h: 1.4, moves: 0.1, still: true, fibre: [0.6, 1, 0], layers: [{ kind: "soft-periosteum", in: (x, y) => 0.35 - Math.cos((y - 0.28 * x) / 4.1) }, { kind: "soft-muscle" }] },
  );
  if (full) f.volumes.push({ id: "bag", name: n("the expander", "组织扩张器"), solid: (x: number, y: number, z: number) => Math.max((z - M(x, y) + 6.7) * 0.9, rib(x, y) - z, Math.hypot((x + 2) / 57, (y - 3) / 36) * 36 - 36), lo: [-62, -36, -34], hi: [58, 42, 0], h: 1.5, moves: 0.3, still: true, layers: [{ kind: "soft-bag" }] });
  else f.volumes.push({ id: "loose", name: n("the loose layer under the muscle", "胸大肌深面疏松层"), solid: (x, y, z) => Math.max(z - M(x, y) + 6.4, rib(x, y) - z - 0.5, hole(x, y) - 4, -99) * 0.9, lo: [-64, -42, -36], hi: [64, 42, -14], h: 1.1, moves: 0.3, loose: true, layers: [{ kind: "soft-web" }] });
  const path = openLine(edge, 15);
  return {
    ...f,
    slits: [{ id: "edge", name: n("the lower outer border of the chest muscle", "胸大肌外下缘"), path: path.map(([x, y]) => G.at(x, y)), out: path.map(([x, y]) => G.up(x, y)), depth: 6.2, max: full ? 9 : 24, open: full, in: ["pec"], thread: "vicryl" }],
    regions: full ? {} : { loose: { in: "loose", region: (x, y, z) => Math.max(z - M(x, y) + 5.4, Math.hypot(x / 42, (y + 18 - 0.004 * x * x) / 10) * 10 - 10), lo: [-40, -30, -30], hi: [40, -4, -17], name: n("the space under the chest muscle", "胸大肌下间隙") } },
    props: full ? [{ id: "port", name: n("the filling port", "扩张器注射壶"), model: "nothing", at: [0, 10, G.z(0, 10)], up: [0, 1, 0], size: 4, args: {} }] : [{ id: "exp", name: n("the tissue expander, nearly empty", "组织扩张器（少量充注）"), model: "soft-expander", at: [0, 0, 0], up: [0, 1, 0], size: 40, args: { full: 0.12, along: [[10, -96, 34], [6, -70, 22], [3, -46, 4], [1, -30, -15], [0, -14, -21.5], [-1, 2, -22], [-2, 16, -21.6]] as V3[] } }],
    spots: { mid: [-4, 6, G.z(-4, 6)], fill: [0, 10, G.z(0, 10)], w1: [-26, 12, G.z(-26, 12)], w2: [28, 6, G.z(28, 6)] },
  };
};

const calm = (k = 0.2) => (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= k; }, lose = (ml: number) => (t: Theatre): void => { t.body.lose(ml); calm()(t); };
void [closedLine, show, ready];
const nodeGoals: Goal[] = NODES.map((_, i) => ({ do: "take", margin: `n${i + 1}`, tool: "soft-holder", ...(i === 0 ? { say: n("Lift out the nodes that count high, one by one, each into its own pot", "逐枚取出高计数淋巴结，分别装瓶送检") } : {}) }));
op({
  num: 145, field: field("before"), also: { armpit, flaps, off, pocket: pocket(false), filled: pocket(true), after: field("after") },
  steps: {
    sentinel: [
      { do: "thread", prop: "m1", tool: "soft-marker", route: "skin", to: 1, say: n("Mark a short cut in the armpit, in a skin crease", "于腋窝皮纹处标记小切口") },
      { do: "cut", slit: "pit", first: wipe("m1"), then: calm(), say: n("Cut skin and fat in the armpit", "切开腋窝皮肤与皮下脂肪") },
      { do: "clear", in: "armpit", region: "fat", tool: "soft-scissors", share: 0.6, say: n("Spread the armpit fat until the nodes show. Keep the nerve that crosses above them", "分离腋窝脂肪显露淋巴结，保护其上方肋间臂神经") },
      { do: "hold", at: "hot", tool: "probe", s: 1.6, of: n("the node under the probe", "探头下的淋巴结"), reads: { label: n("Count", "计数"), from: 40, to: 1860, unit: "/s" } },
      ...nodeGoals, { do: "clip", tube: "trunk", at: [0.42], tool: "clip", say: n("Clip the small vessels and lymph channel that fed them", "夹闭淋巴结血管淋巴管束") },
    ],
    flaps: [
      { do: "thread", in: "main", prop: "m2", tool: "soft-marker", route: "skin", to: 1, say: n("Mark the cut in the fold under the breast", "标记乳房下皱襞切口") },
      { do: "cut", slit: "fold", first: wipe("m2"), then: calm(), say: n("Cut along the fold, through skin and fat", "沿下皱襞切开皮肤及皮下") }, { do: "open", slit: "fold", share: 0.7, tool: "retractor" },
      { do: "clear", in: "flaps", region: "plane", tool: "soft-scissors", share: 0.6, then: lose(25), say: n("Hold the skin up and work in the fascia between skin fat and breast. The fat stays on the skin, with its vessels", "提起皮肤，在浅筋膜层分离；皮下脂肪及真皮下血管保留于皮瓣") },
      { do: "clear", region: "cords", tool: "soft-scissors", share: 0.45, then: calm(), say: n("Snip the white strands close to the breast", "贴近腺体剪断Cooper韧带") },
      { do: "hold", at: "thick", tool: "soft-finger", s: 1.5, of: n("the skin flap: even, and not too thin", "皮瓣：厚薄均匀，未过薄"), reads: { label: n("Thickness", "厚度"), from: 0, to: 8, unit: "mm" } },
    ],
    "nipple-base": [
      { do: "sep", margin: "core", tool: "scalpel", share: 0.6, then: calm(), say: n("Behind the nipple cut sharply, with no heat: the ducts come off, the vessels round them stay", "乳头后方以刀锐性切取导管组织，不用电凝，保留周围真皮下血管") },
      { do: "take", margin: "core", tool: "soft-holder", say: n("Send it for frozen section", "送冰冻切片") }, { do: "press", label: n("Frozen section: no tumour. The nipple stays", "冰冻结果：未见癌，保留乳头乳晕") },
    ],
    mastectomy: [
      { do: "clear", in: "off", region: "plane", tool: "soft-scissors", share: 0.6, then: lose(40), say: n("Lift the breast and free it from the chest muscle, in the loose layer", "提起腺体，自胸大肌表面疏松层分离") },
      { do: "clip", tube: "p1", at: [0.34, 0.52], tool: "clip", say: n("A vessel comes through the muscle beside the breastbone. Clip it before you cut it", "胸骨旁穿支：先夹闭再切断") }, { do: "clip", tube: "p2", at: [0.34, 0.52], tool: "clip" }, { do: "divide", tube: "p1", at: 0.43 }, { do: "divide", tube: "p2", at: 0.43 },
      { do: "take", margin: "breast", tool: "soft-holder", then: lose(30), say: n("Lift the breast out whole, marked for the pathologist", "完整取出右乳腺，标记方位送病理") },
    ],
    pocket: [
      { do: "seal", tool: "bipolar" }, { do: "wash", in: "pocket", at: "mid", ml: 300, say: n("Rinse the space", "冲洗腔隙") },
      { do: "cut", slit: "edge", tool: "bovie", then: calm(), say: n("Open the lower outer border of the chest muscle", "切开胸大肌外下缘") }, { do: "open", slit: "edge", share: 0.75 },
      { do: "clear", region: "loose", tool: "dissector", share: 0.55, then: calm(), say: n("Lift the muscle off the ribs and make a space for the expander. Stay on top of the ribs: the lung is just below the gaps between them", "自肋骨表面掀起胸大肌，形成扩张器腔隙；沿肋骨表面分离，不进入肋间，其深面即胸膜") }, { do: "dry" },
    ],
    expander: [
      { do: "press", label: n("Rinse once more, change gloves, open the expander now", "再次冲洗，更换手套后再打开扩张器") },
      { do: "thread", prop: "exp", tool: "hand", route: "pocket", to: 1, say: n("Slide the expander under the muscle. It touches nothing but clean gloves", "以无接触技术将扩张器置入胸大肌下") },
      { do: "hold", in: "filled", at: "fill", tool: "syringe", s: 2.4, say: n("Fill it a little through its port, and stop while the skin and the nipple are still pink", "经注射壶少量充注，以皮瓣与乳头保持红润为度"), of: n("the port of the expander", "扩张器注射壶"), reads: { label: n("Saline in it", "已注入盐水"), from: 0, to: 120, unit: "mL" } },
      { do: "stitch", slit: "edge", n: 6, say: n("Sew the border of the muscle down over it", "缝合胸大肌外下缘覆盖扩张器") },
    ],
    closure: [
      { do: "thread", in: "after", prop: "d1", tool: "catheter", route: "wound", to: 1, say: n("Lay a drain over the muscle and bring it out at the side", "胸大肌表面放置引流管，自外侧引出") }, { do: "thread", prop: "d2", tool: "catheter", route: "wound", to: 1, say: n("And a second one along the fold", "沿下皱襞放置第二根引流管") },
      { do: "stitch", slit: "fold", n: 8, say: n("Close the fold in layers", "分层缝合下皱襞切口") }, { do: "stitch", slit: "pit", n: 5, say: n("Close the armpit", "缝合腋窝切口") },
      { do: "hold", at: "nipple", tool: "soft-finger", s: 1.8, of: n("the nipple: press, let go, watch it turn pink", "乳头乳晕：按压后观察回血"), reads: { label: n("Colour returns in", "毛细血管再充盈"), from: 4, to: 2, unit: "s" } },
      { do: "place", prop: "dress", tool: "hand", tol: 8, say: n("Dress the cut only. The nipple stays in view", "仅覆盖切口，乳头乳晕外露便于观察") },
    ],
  },
  hazards: { "touch-expander": { notes: ["forced"] }, "burn-nipple": { hurts: ["s0", "s1", "s2", "s3"] } },
  synthetic: [
    "the cut in the fold under the breast and a separate one in the armpit: the record gives neither", "a counting probe to find the nodes: the tracer is not recorded", "where the five nodes, the nerve and the small vessels lie", "the plane and the thickness of the skin flaps (8 mm)", "that the frozen section was of the tissue behind the nipple", "two vessels through the chest muscle", "the pocket under the chest muscle", "120 mL of saline as the first fill", "two drains", "about 100 mL of blood lost", "threads and number of stitches",
  ],
});
