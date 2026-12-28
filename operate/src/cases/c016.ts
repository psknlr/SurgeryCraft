/** 016 · First stage of a new left wing for the nose: skin with cartilage from the bowl of the left ear, thigh skin to close the ear, and a narrow flap beside the mouth raised, lined with the ear graft and laid back to strengthen. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, mad, smooth, type V3 } from "../core/vec.ts";
import { above, baked, cloth, closedLine, cutOn, earField, gauze, ground, hairs, hide, inked, noseField, onto, openLine, outline, plate2, show, slope, solidProp, strip, vanish, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { hinge } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("a16-dots", "dermis", { a: [0.52, 0.27, 0.215], b: [0.60, 0.385, 0.32], c: [0.45, 0.10, 0.075], pattern: 3, size: 1.0, relief: [0.02, 0.05, 0.05], wet: 0.95, ooze: 1.6 });
addTissue("a16-wet", "scar", { a: [0.50, 0.485, 0.45], b: [0.62, 0.605, 0.57], c: [0.5, 0.4, 0.38], vessels: 0, pattern: 4, size: 0.9, relief: [0.10, 0.10, 0.05], wet: 0.5, rough: 0.8, ooze: 0 });
addTool("a16-dermatome", "bovie", "Skin graft knife", "取皮刀", { model: "scalpel", r: 1.5, dry: 0.6, sound: "slice", takes: ["soft", "tough"], speed: 9 });

/* ---------------- the bowl of the left ear ---------------- */
const C: P2 = [8.4, -2.6], disc = plate2(13.4, 15, C, 3), edge = closedLine(Array.from({ length: 14 }, (_, i): P2 => { const t = (i / 14) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c / 6.7) ** 3 + Math.abs(s / 7.5) ** 3) ** (-1 / 3); return [C[0] + c * r, C[1] + s * r]; }), 41).slice(1);
const ear = (): FieldSpec => {
  const f = earField({ size: 60, at: [6, -1], up: 10, h: 0.44 }), top = f.top, z0 = baked((x, y) => top(x, y), [-6, -16, 0], [22, 12, 1], 0.6), T: Flat = (x, y) => z0(x, y, 0), nz = baked((x, y) => slope(f.ear, [x, y, top(x, y)], 0.8)[2], [-6, -16, 0], [22, 12, 1], 0.8), dT: Sdf = (x, y, z) => (T(x, y) - z) * clamp(nz(x, y, 0), 0.3, 1);
  const vol = f.volumes[0], layers = [...vol.layers.slice(0, 5), { kind: "soft-graft" }], ring = closedLine(edge.filter((_, i) => i % 3 === 0).map(([x, y]): P2 => [C[0] + (x - C[0]) * 1.05, C[1] + (y - C[1]) * 1.05]), 25);
  return {
    ...f, volumes: [{ ...vol, layers }, { id: "under", solid: (x, y, z) => Math.max(disc(x, y) - 0.4, 2.95 - dT(x, y, z), dT(x, y, z) - 4.4) * 0.8, lo: [0, -11, -14], hi: [16.5, 6.5, 16], h: 0.42, moves: 0.35, still: true, layers: [{ kind: "soft-perichondrium" }] }, ...f.volumes.slice(1)],
    margins: [{ id: "composite", in: "ear", region: (x, y, z) => Math.max(disc(x, y), dT(x, y, z) - 2.9), width: 0.5, along: edge.flatMap(([x, y]) => [0.2, 1.3, 2.5].map((d): V3 => mad([x, y, T(x, y)], slope(f.ear, [x, y, T(x, y)], 0.8), -d))), lo: [0, -11, -12], hi: [16, 6, 16], name: n("skin with its cartilage from the bowl of the ear, 1.5 × 1.5 cm", "耳甲腔皮肤软骨复合组织（1.5×1.5 cm）") }],
    regions: { bed: { in: "ear", region: (x, y, z) => Math.max(disc(x, y) + 0.1, dT(x, y, z) - 3.2, 1.7 - dT(x, y, z) + 0.12 * noise3(x / 2, y / 2, 1)), lo: [0, -11, -12], hi: [16, 6, 14], name: n("the bare bed in the ear", "耳甲腔供区创面") } },
    slits: [{ id: "hem", name: n("the edge of the skin graft", "皮片边缘"), path: ring.slice(1, 23).map(([x, y]): V3 => [x, y, T(x, y)]), out: [0, 0, 1], depth: 0.8, max: 0.5, spring: 0, in: ["ear"], thread: "silk" }],
    props: [{ id: "line", name: n("the outline, 1.5 × 1.5 cm", "取材标线（1.5×1.5 cm）"), model: "soft-line", at: [0, 0, 0], up: [0, 1, 0], size: 0.2, args: { along: [...edge, edge[0]].map(([x, y]): V3 => [x, y, T(x, y) + 0.12]) } },
      { id: "bolster", name: n("the tied-over bolster", "打包加压敷料"), model: "soft-bolster", at: [C[0], C[1], T(...C) - 1.2], dir: slope(f.ear, [C[0], C[1], T(...C)]), up: [0, 1, 0], size: 14, args: { h: 16, t: 4.2 } }],
    spots: { mid: [C[0], C[1], T(...C) - 2.6], bleed: [C[0] + 2, C[1] - 3, T(...C) - 2.4] },
  };
};
/** The graft on the back table, on wet gauze. */
const table = (): FieldSpec => {
  const bowl: Flat = (x, y) => 2.4 + 0.012 * (x * x + 0.7 * y * y), top: Flat = (x, y) => bowl(x, y) + 3.0, g: Sdf = (x, y, z) => Math.max(z - top(x, y), bowl(x, y) - z, plate2(13.4, 15, [0, 0], 3)(x, y) + 0.35 * noise3(x / 2, y / 2, 1)) * 0.92, wet: Flat = (x, y) => 1.1 * fbm3(x / 12, y / 9, 1, 2) + 0.10 * Math.sin(x * 4.4) * Math.sin(y * 4.4), grid: V3[] = [];
  const lid = (x: number, y: number): number => Math.max(wet(x, y) + 0.5, 6.4 - Math.max(0, Math.hypot(x, y) - 7.6) * 1.1);
  for (let j = 0; j < 17; j++) for (let i = 0; i < 17; i++) { const x = (i / 16 - 0.5) * 34, y = (j / 16 - 0.5) * 30; grid.push([x, y, lid(x, y)]); }
  return {
    ...above(56, [0, 0, 2], 24), lo: [-42, -34, -6], hi: [42, 34, 16], drape: { shape: "none", w: 1, h: 1, z: 0 },
    volumes: [
      { id: "gauze", solid: (x, y, z) => Math.max(z - wet(x, y), -3 - z, plate2(62, 50, [0, 0], 7)(x, y) + 0.8 * noise3(x / 5, y / 5, 2)) * 0.8, lo: [-34, -28, -4], hi: [34, 28, 3], h: 0.42, moves: 0, still: true, layers: [{ kind: "a16-wet" }] }, cloth(-5, 80),
      { id: "graft", name: n("the ear graft: skin on cartilage", "耳甲腔皮肤软骨复合组织片"), solid: g, lo: [-8, -9, 1], hi: [8, 9, 8], h: 0.24, moves: 0.2, layers: [{ kind: "soft-face", in: (x, y, z) => top(x, y) - z - 0.35 }, { kind: "soft-dermis", in: (x, y, z) => top(x, y) - z - 1.15 }, { kind: "soft-earcartilage" }] },
    ],
    props: [{ id: "cover", name: n("gauze wet with saline", "盐水纱布"), model: "soft-gauze", at: [0, 0, 0], up: [0, 1, 0], size: 34, args: { grid, k: 17, lift: 0.5 } }],
    spots: { mid: [0, 0, 5] },
  };
};

/* ---------------- the left thigh ---------------- */
const TZ: Flat = (x, y) => 106 * Math.sqrt(Math.max(0.05, 1 - (y / 124) ** 2)) - 106 - 0.0007 * x * x + 0.4 * noise3(x / 24, y / 24, 3), TD = ground(TZ, [-86, -66], [86, 66], 1.2), PATCH = plate2(66, 34, [0, 2], 8);
const thigh = (): FieldSpec => ({
  ...above(128, [0, 0, -4], 14), lo: [-84, -62, -46], hi: [84, 62, 16], drape: { shape: "slot", w: 118, h: 78, z: 0 }, breathes: [0, 0, 0.05],
  volumes: [
    hide({ D: TD, lo: [-82, -60, -46], hi: [82, 60, 4], h: 1.25, fat: 9, deep: 14, gone: (x, y, z) => Math.max(PATCH(x, y) + 0.4, TD.d(x, y, z) - 2.6), o: { name: n("the front of the left thigh", "左大腿前面皮肤") } }),
    { id: "patch", name: n("the skin of the thigh", "大腿供皮区"), solid: (x, y, z) => Math.max(-TD.d(x, y, z), TD.d(x, y, z) - 3.2, PATCH(x, y) - 0.3) * 0.97, lo: [-34, -16, -9], hi: [34, 20, 1.5], h: 0.38, moves: 0.6, layers: [{ kind: "soft-skin", in: (x, y, z) => TD.d(x, y, z) - 0.5 }, { kind: "a16-dots" }] },
  ],
  regions: { sheet: { in: "patch", region: (x, y, z) => Math.max(PATCH(x, y) + 1.6, TD.d(x, y, z) - 0.95), lo: [-32, -14, -8.38], hi: [32, 18, 5.77], name: n("a thin sheet of thigh skin", "左大腿刃厚皮片") } },
  props: [inked("box", TD, closedLine([[-31, -13], [0, -13], [31, -13], [31, 2], [31, 17], [0, 17], [-31, 17], [-31, 2]], 80), 0.4, ["the area for the graft", "取皮区标线"], { shown: true }), gauze("cover", TD, [0, 2], 80, 46, ["paraffin gauze on the donor site", "供皮区油纱敷料"], 2.4)],
  spots: { mid: TD.at(0, 2), i1: TD.at(-20, 2), i2: TD.at(20, 2) },
});

/* ---------------- the left side of the nose and the groove beside the mouth ---------------- */
const FOLD: P2[] = [[22.6, 8], [24.8, -2], [28.4, -12], [31.6, -23], [33.2, -34], [33.4, -44], [32.6, -51]], wide: P2[] = [[25.6, 8.4], [27.9, -1], [31.4, -11.2], [34.6, -22.4], [36.2, -34], [36.4, -44], [35.0, -50.4], [32.4, -52.4], [30.0, -50.6], [30.4, -44], [30.2, -34], [28.6, -23.6], [25.4, -12.8], [21.7, -3], [19.6, 7.6]];
const flap = outline(wide, true), LO: V3 = [-38, -62, -32], HI: V3 = [79, 32, 28];
const LOST: Sdf = ellipsoid([17.2, -6.4, 10], [10.2, 7.4, 7.6]);
const look = { face: { age: 0.62, add: (x: number, y: number) => -0.4 * Math.exp(-(((x - 6) / 5) ** 2) - ((y + 9) / 4) ** 2) }, lo: LO, hi: HI, h: 0.92, size: 108, at: [22, -17] as P2, up: 10, side: 16, more: [{ kind: "soft-scar", in: (x: number, y: number, z: number) => LOST(x, y, z) - 1.1 - 0.5 * noise3(x / 2.4, y / 2.4, z / 2.4) }], gone: LOST, drape: { shape: "none" as const, w: 1, h: 1, z: 0 } };
const thick: Flat = (_x, y) => 4.2 + 1.8 * smooth(-10, 6, y);
/** Vessels in the root of the flap: they come up beside the wing of the nose. */
const root = (F: { solid: Sdf }): FieldSpec["tubes"] => [{ id: "angular", name: n("the vessels in the root of the flap", "皮瓣蒂内血管（内眦动脉分支）"), kind: "soft-artery", flow: "artery", critical: true, moves: 0.3, r: 0.9, pts: ([[30, -22], [27.4, -12], [24.4, -3], [22.4, 5], [20.6, 13], [18, 24]] as P2[]).map(([x, y]) => { const p = onto(F.solid, [[x, y]])[0]; return [x, y, p[2] - 5.6 - 1.2 * smooth(0, -20, y)] as V3; }) }];
const cheek = (): FieldSpec => {
  const f = noseField(look), S = f.volumes[0].solid, U1 = wide.slice(0, 15);
  return {
    ...f, tubes: root(f.F),
    slits: [{ id: "outline", name: n("the outline of the flap, 0.6 × 6.0 cm", "0.6×6.0 cm鼻唇沟瓣切口"), path: onto(S, openLine(U1, 17)), out: openLine(U1, 17).map(([x, y]) => slope(S, onto(S, [[x, y]])[0], 1.4)), depth: 4.4, max: 2.2, spring: 0.7, in: ["nose"], thread: "nylon" }],
    margins: [{ id: "flap", in: "nose", region: (x, y, z) => Math.max(flap(x, y), -(f.F.solid(x, y, z) + thick(x, y))), along: onto(S, [[31.6, -30]], -1), lo: [18, -54, -30], hi: [38, 10, 16], name: n("the narrow flap beside the mouth", "鼻唇沟皮瓣") }],
    props: [{ ...inked("plan", f.F.Z, openLine(U1, 60), 0.26, ["the flap, 0.6 × 6.0 cm", "皮瓣设计线（0.6×6.0 cm）"]), args: { along: onto(S, openLine(U1, 60), 0.2), dash: 0 } },
      { ...inked("spot", f.F.Z, closedLine([[28, -43], [38, -43], [38.6, -51], [33, -55], [27.6, -51]], 34), 0.24, ["where the ear graft will lie", "复合组织片埋植位置"], { dash: 1.6 }), args: { along: onto(S, closedLine([[27, -42], [39, -42], [39.6, -51], [33, -56], [26.6, -51]], 34), 0.2), dash: 1.6 } }],
    spots: { wing: [15, -5, 9], far: onto(S, [[33, -50]])[0], base: onto(S, [[22.6, 7]])[0] },
  };
};
/** The flap turned up over the cheek, its raw side to the operator, and the ear graft to go on its end. */
const raised = (): FieldSpec => {
  const f = noseField({ ...look, gone: (x, y, z) => Math.min(LOST(x, y, z), Math.max(flap(x, y), -(f0.F.solid(x, y, z) + thick(x, y)))) }), F = f.F, H = strip(F, [[23.4, 5], [26, 13], [33, 20], [43, 22.6], [53, 20], [61, 13], [64, 6]], (u) => 3.1 + 0.5 * smooth(0.2, 0, u), (u) => 2.0 + 3 * Math.sin(Math.PI * Math.min(1, u * 1.2)) * (1 - u) - 3.4 * smooth(0.12, 0, u), 2.0), hlo: V3 = [17, -3, -30], hhi: V3 = [69, 30, 26];
  const at = (u: number): { p: V3; t: V3; o: V3; l: V3 } => { const p = H.c.at(u), t = H.c.tangent(u), l: V3 = [t[1], -t[0], 0], k = Math.hypot(l[0], l[1]) || 1, L: V3 = [l[0] / k, l[1] / k, 0], o: V3 = [t[1] * L[2] - t[2] * L[1], t[2] * L[0] - t[0] * L[2], t[0] * L[1] - t[1] * L[0]]; return { p, t, l: L, o: o[2] < 0 ? [-o[0], -o[1], -o[2]] : o }; };
  const G = at(0.9), inG = (x: number, y: number, z: number): V3 => { const d: V3 = [x - G.p[0], y - G.p[1], z - G.p[2]]; return [d[0] * G.l[0] + d[1] * G.l[1] + d[2] * G.l[2], d[0] * G.t[0] + d[1] * G.t[1] + d[2] * G.t[2], d[0] * G.o[0] + d[1] * G.o[1] + d[2] * G.o[2]]; };
  const pl = plate2(13.4, 14.4, [0, 0], 3), low: Flat = (a, b) => 2.0 + 0.010 * (a * a + b * b), graft: Sdf = (x, y, z) => { const [a, b, c] = inG(x, y, z); return Math.max(c - low(a, b) - 2.9, low(a, b) - c, pl(a, b)) * 0.9; }, gTop = (a: number, b: number): V3 => { const c = low(a, b) + 2.9; return [0, 1, 2].map((i) => G.p[i] + G.l[i] * a + G.t[i] * b + G.o[i] * c) as V3; };
  const glo = G.p.map((v) => v - 12) as V3, ghi = G.p.map((v) => v + 12) as V3, hem = closedLine(Array.from({ length: 12 }, (_, i): P2 => { const t = (i / 12) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c / 5.7) ** 3 + Math.abs(s / 6.2) ** 3) ** (-1 / 3); return [c * r, s * r]; }), 25).slice(1, 23);
  const carried = solidProp("graft16", graft, glo, ghi, 0.42, "softSkinM");
  return {
    ...f, ...above(100, [36, -8, 2], 8, 14), tubes: root(F), props: [{ id: "piece", name: n("the ear graft", "耳甲腔复合组织片"), model: "soft-solid", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { of: carried } }],
    volumes: [...f.volumes,
      { id: "strip", name: n("the raised flap", "掀起的鼻唇沟瓣"), solid: H.f, lo: hlo, hi: hhi, h: 0.55, moves: 0.4, layers: [{ kind: "soft-film", in: (x, y, z) => Math.max(-H.own(x, y, z).up + 0.9, 0.2 - fbm3(x / 5, y / 5, z / 5, 2) - 0.1) }, { kind: "soft-fat", in: (x, y, z) => -H.own(x, y, z).up - 0.7 }, { kind: "soft-face" }] },
      { id: "graft", name: n("the ear graft: its skin looks out, its cartilage lies on the flap", "复合组织片：皮肤面朝外，软骨面贴皮瓣"), solid: graft, lo: glo, hi: ghi, h: 0.36, moves: 0.4, hidden: true, layers: [{ kind: "soft-face", in: (x, y, z) => { const [a, b, c] = inG(x, y, z); return low(a, b) + 2.4 - c; } }, { kind: "soft-dermis", in: (x, y, z) => { const [a, b, c] = inG(x, y, z); return low(a, b) + 1.7 - c; } }, { kind: "soft-earcartilage" }] }],
    slits: [{ id: "hem", name: n("the edge of the ear graft", "复合组织片边缘"), path: hem.map(([a, b]) => gTop(a, b)), out: G.o, depth: 1, max: 0.5, spring: 0, in: ["graft"], thread: "vicryl" }],
    spots: { graft: gTop(0, 0), root: H.c.at(0.1), bed: onto(F.solid, [[33, -36]], -4)[0], bleed: onto(F.solid, [[31, -24]], -4)[0] },
  };
};
const f0 = noseField(look);
/** The flap back in its bed, standing up where the graft lies under it. */
const back = (): FieldSpec => {
  const f = noseField({ ...look, face: { ...look.face, add: (x, y) => look.face.add(x, y) + 0.7 * smooth(1, -2, flap(x, y)) + 2.6 * Math.exp(-(Math.hypot((x - 33) / 8.4, (y + 47.6) / 9) ** 4)) } }), S = f.volumes[0].solid, L = wide.slice(0, 8), R = wide.slice(7);
  const cut2 = (id: string, p: P2[], name: [string, string]): NonNullable<FieldSpec["slits"]>[number] => { const q = openLine(p, 15); return { id, name: n(...name), path: onto(S, q), out: q.map(([x, y]) => slope(S, onto(S, [[x, y]])[0], 1.4)), depth: 3, max: 2.4, in: ["nose"], open: true, thread: "nylon" }; };
  return {
    ...f, slits: [cut2("outer", L, ["the outer edge of the flap", "皮瓣外侧缘"]), cut2("inner", R, ["the inner edge of the flap", "皮瓣内侧缘"])],
    props: [{ id: "wick", name: n("a rubber drain strip under the flap", "皮瓣下橡皮引流条"), model: "soft-strip", at: [0, 0, 0], up: [0, 1, 0], size: 3, args: { along: [...onto(S, [[31.8, -30], [33, -40], [34.4, -49]], -3), ...onto(S, [[36.6, -55]], 0.6), ...onto(S, [[40, -61]], 1.4)] } }, gauze("pad", f.F.Z, [33, -23], 25, 66, ["the dressing", "无菌敷料"], 2.6)],
    spots: { far: onto(S, [[33, -46]])[0], base: onto(S, [[22.6, 7]])[0] },
  };
};
const quiet = (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= 0.3; };
void [clamp, mad, hairs, cutOn, null as unknown as VolSpec];
op({
  num: 16, field: ear, also: { table, thigh, cheek, raised, back },
  steps: {
    "conchal-harvest": [
      { do: "thread", prop: "line", tool: "soft-marker", route: "skin", to: 1, say: n("Mark 1.5 × 1.5 cm in the bowl of the left ear, where its curve matches the good wing of the nose", "于左耳甲腔选取与健侧鼻翼弧度相近处，标记1.5×1.5 cm") },
      { do: "sep", margin: "composite", tool: "scalpel", share: 0.7, first: wipe(), then: quiet, say: n("Cut round it through skin and cartilage together. Leave the skin at the back of the ear", "沿标线全层切开皮肤及软骨，保留耳背侧皮肤") },
      { do: "take", margin: "composite", first: wipe("line"), say: n("Lift skin and cartilage out as one piece", "将皮肤软骨复合组织整块取下") },
      { do: "place", in: "table", prop: "cover", tool: "soft-holder", tol: 5, say: n("Wrap the graft in saline gauze at once and tell the scrub nurse where it is", "立即以盐水纱布包裹，并告知器械护士单独放置") },
    ],
    "thigh-harvest": [
      { do: "seal", in: "main", tool: "bipolar", of: n("the bed in the ear", "耳甲腔供区") },
      { do: "eat", in: "thigh", region: "sheet", tool: "a16-dermatome", share: 0.6, first: wipe("box"), say: n("Keep the thigh skin flat and shave off a thin sheet. Fine bleeding points show the depth is right", "绷紧大腿皮肤，取刃厚皮片；创面呈均匀点状渗血即深度合适") },
      { do: "place", prop: "cover", tool: "hand", tol: 6, say: n("Dress the thigh", "覆盖大腿供皮区") },
    ],
    "concha-graft": [
      { do: "pack", in: "main", region: "bed", layer: 5, tool: "soft-holder", say: n("Lay the thigh skin over the bare bed in the ear", "将刃厚皮片平铺于耳甲腔创面") },
      { do: "stitch", slit: "hem", n: 8, say: n("Stitch the skin graft round its edge and leave the threads long", "缝合皮片边缘，缝线留长") }, { do: "place", prop: "bolster", tool: "soft-holder", tol: 4, say: n("Tie the threads over a bolster, to press the graft down", "以留长缝线打包加压固定") },
    ],
    "flap-raise": [
      { do: "hold", in: "cheek", at: "wing", tool: "probe", s: 1.6, of: n("the missing part of the left wing of the nose", "左侧鼻翼外层缺损"), reads: { label: n("Lost", "缺损占比"), from: 0, to: 66, unit: "%", digits: 0 } },
      { do: "thread", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw the flap down the groove beside the mouth, 0.6 × 6.0 cm, its root beside the nose", "沿左鼻唇沟设计0.6×6.0 cm皮瓣，蒂在鼻翼旁") }, { do: "thread", prop: "spot", tool: "soft-marker", route: "skin", to: 1, say: n("Measure and mark where the ear graft will lie under its far end", "测量并标记远端复合组织片埋植位置与大小") },
      { do: "cut", slit: "outline", tool: "scalpel", then: quiet, say: n("Cut round the flap and leave its root whole", "沿设计线切开，保留蒂部") },
      { do: "flap", margin: "flap", turn: 2.6, first: (t) => { wipe("plan", "spot")(t); const S = t.field.vols.get("nose")!.spec.solid; hinge(t, "flap", onto(S, [[23, 5]])[0], [0.3, -1, 0], slope(S, onto(S, [[25, -4]])[0], 2), 9); }, then: (t) => vanish(t, "flap"), say: n("Lift the flap from its far end up to its root. Keep the fat round the vessels there", "自远端向蒂部掀起皮瓣，保留蒂部皮下组织及血管") },
    ],
    prefabricate: [
      { do: "seal", in: "raised", tool: "bipolar" },
      { do: "place", prop: "piece", tool: "soft-holder", tol: 3.4, then: (t) => { show(t, false, "piece"); show(t, true, "graft"); }, say: n("Lay the ear graft on the raw side of the flap's far end, cartilage down on the flap, skin looking out", "将复合组织片置于皮瓣远端深面，软骨面贴皮瓣基底，皮肤面朝外") },
      { do: "stitch", slit: "hem", n: 6, say: n("Stitch it there round its edge", "沿边缘缝合固定") },
    ],
    closure: [
      { do: "thread", in: "back", prop: "wick", tool: "soft-holder", route: "wound", to: 1, say: n("Lay a rubber drain strip in the bed and lay the flap back over it", "创面放置橡皮引流条，皮瓣原位复位") },
      { do: "stitch", slit: "outer", n: 7, say: n("Stitch the flap back where it came from, outer edge", "皮瓣原位缝合（延迟）：外侧缘") }, { do: "stitch", slit: "inner", n: 7, say: n("And the inner edge", "缝合内侧缘") },
      { do: "hold", at: "far", tool: "soft-finger", s: 1.5, of: n("the far end of the flap: pale for a moment, then pink", "皮瓣远端：按压后颜色恢复") }, { do: "place", prop: "pad", tool: "hand", tol: 6 },
    ],
  },
  hazards: { "dry-graft": { notes: ["setting"] }, "thin-pedicle": { hurts: ["angular"] } },
  synthetic: [
    "where in the bowl of the ear the graft is cut, and that the skin at the back of the ear is left", "size and depth of the thigh graft, and the knife used", "which end of the flap is its root: here beside the wing of the nose", "the course and size of the vessels in the root", "thickness of the flap, 4 to 6 mm", "the shape of the old defect within the recorded two thirds of the left wing", "threads and number of stitches; kind of drain strip", "blood loss: not recorded",
  ],
});
