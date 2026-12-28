/** 077 · Cancer of the right colon with an abscess beside the pregnant uterus: belly opened above, uterus shielded, abscess opened and washed, colon turned in from the gutter over ureter and duodenum, its vessels tied at their root, the right colon taken out whole, ileum joined to transverse colon. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { Curve } from "../core/vec.ts";
import { addTissue } from "../core/tissue.ts";
import { add, clamp, norm, smooth, type V3 } from "../core/vec.ts";
import { colonVol, grid, large, ripe, stapled, type Large } from "../fields/bowel.ts";
import { apron, land, laid, patches, wave } from "../fields/lap.ts";
import { mop } from "../fields/lap2.ts";
import { abdomen, backwall, closeUpView, deepBlade, goIn, goOut, opened, packAt, tieCut, vessel } from "../fields/organs.ts";
import { n, op } from "./book.ts";

addTissue("gravid-pus", "pus", { a: [0.50, 0.44, 0.215], b: [0.62, 0.565, 0.33], c: [0.50, 0.30, 0.13], under: [0.7, 0.6, 0.3], thin: 0.5, size: 7, vessels: 0, relief: [0.05, 0.05, 0.02], rough: 0.22, wet: 1, kPa: 1.5, ooze: 0 });
addTissue("gravid-rind", "granulation", { a: [0.40, 0.155, 0.095], b: [0.565, 0.34, 0.185], c: [0.30, 0.012, 0.018], under: [0.7, 0.24, 0.1], thin: 0.35, size: 7, vessels: 1, sheet: 21, relief: [0.10, 0.09, 0.03], rough: 0.36, wet: 1, kPa: 26, ooze: 6 });

const EYE: V3 = [0, -30, 500];
/* ---------------- the belly: her right side is on the left of the picture ---------------- */
const COLON: V3[] = [[-50, -58, -38], [-66, -40, -34], [-82, -14, -36], [-88, 18, -42], [-84, 48, -46], [-60, 62, -36], [-28, 54, -24], [6, 47, -20], [44, 48, -23], [84, 58, -34], [122, 72, -52]];
const LUMP = rough(rough(blend(9, ellipsoid([-66, -38, -30], [27, 40, 24]), ellipsoid([-54, -56, -30], [22, 24, 21]), ellipsoid([-74, -18, -30], [18, 20, 19])), 3.4, 13, 4), 1.1, 4.5, 2);
const ILEUM: V3[] = [[-44, -40, -34], [-24, -30, -30], [0, -26, -30], [26, -30, -32], [52, -24, -34], [80, -32, -40], [116, -24, -54]];
const URETER: V3[] = wave([[-52, 104, -84], [-56, 60, -80], [-62, 20, -74], [-66, -14, -72], [-62, -50, -72], [-52, -96, -80]], 1.1, 4);
const SMV: V3[] = [[-2, 74, -66], [0, 34, -60], [2, 0, -60], [6, -40, -64]], SMA: V3[] = [[10, 74, -68], [11, 34, -62], [12, 0, -62], [16, -40, -66]];
const ICA: V3[] = [[10, 4, -56], [-8, -4, -47], [-26, -14, -40], [-42, -26, -40]], ICV: V3[] = [[0, 0, -56], [-12, -9, -46.5], [-28, -20, -40], [-42, -32, -40]], RCA: V3[] = [[10, 34, -57], [-10, 30, -47], [-34, 26, -40], [-62, 20, -42]], RCV: V3[] = [[-1, 28, -56], [-12, 24, -46.5], [-34, 19.5, -40], [-60, 13, -42]];
const CUT_T = 0.545, CUT_I = 0.43, SAC: V3 = [-29, -60, -9], VENT: V3 = [-24, -58, 9];
let colonEnd: ReturnType<typeof stapled> | null = null, ileumEnd: ReturnType<typeof stapled> | null = null;
function field(): FieldSpec {
  const f = opened({ w: 236, h: 190, size: 190, see: 200, tilt: -0.02, target: [0, -4, -34], fat: 22, packs: [[20, 160]], blades: [[64, 44, 34], [122, 44, 40], [181, 40, 40], [-1, 40, 40]] });
  const g = large(COLON, (u) => 18 - 3 * smooth(0.35, 0.55, u), { seed: 4, tags: 10, swell: LUMP, growth: { s: rough(grow(LUMP, 0.8), 2.4, 8, 6), kind: "invaded" } }), G = grid(g.solid, [-128, -96, -74], [128, 100, 8], 2.8);
  const line = new Curve(ILEUM, 8), ir = (u: number): number => 12 * (1 + 0.05 * Math.sin(u * 31) + 0.03 * Math.sin(u * 13)), il = rough(tube(ILEUM, ir), 0.7, 11, 3), I = { solid: il, line, r: ir } as unknown as Large;
  colonEnd = stapled(g, "colon", "endC", CUT_T, EYE); ileumEnd = stapled(I, "ileum", "endI", CUT_I, EYE);
  const back = backwall({ z: -94, w: 262, h: 224, rise: 46, seed: 2, under: [{ along: [[14, 116, -86], [14, 20, -86], [12, -100, -86]], r: 9, kind: "arteryVeil" }, { along: [[-18, 116, -88], [-18, 20, -88], [-18, -100, -88]], r: 11, kind: "veinVeil" }] }), B = grid(back.solid, [-130, -112, -110], [130, 112, -30], 3.6);
  const onBack = (q: [number, number][]): V3[] => q.map(([x, y]) => land(back.solid, [x, y, 0], [0, 0, -1], 3));
  const BR: V3[] = [[116, -24, -54], [80, -32, -40], [54, -26, -34], [28, -24, -28], [10, -10, -22], [4, 12, -18], [10, 34, -14], [16, 46, -18]];
  const duo = rough(tube([[-40, 82, -62], [-54, 62, -66], [-60, 36, -70], [-56, 8, -74], [-34, -6, -78], [-4, -8, -80], [20, -4, -80]], (u) => 13.5 + 0.8 * Math.sin(u * 30)), 1.1, 17, 5);
  const womb = rough(blend(20, ellipsoid([36, -108, -62], [84, 66, 58]), ellipsoid([44, -84, -56], [56, 46, 50])), 1.2, 30, 4), W = grid(womb, [-54, -120, -112], [128, -30, 4], 3.4);
  const sac = rough(blend(8, ellipsoid(SAC, [25, 19, 18]), ellipsoid([-44, -72, -14], [16, 14, 15])), 2, 11, 6), abscess = cut(sac, union(grow(G, -2.5), grow(W, -12)));
  // the mesentery, a fan from the great vessels to the inner side of the bowel
  const mesoS = apron([[8, 70, -56], [8, 36, -55], [8, 4, -55], [12, -26, -58]], [[-40, 52, -36], [-74, 24, -44], [-68, -14, -44], [-44, -38, -40]], 3, 4), lines = union(...[ICA, ICV, RCA, RCV].map((q) => tube(q, 1.4))), over = (x: number, y: number, z: number): number => blend(5, mesoS, tube(ICA, 4.4), tube(RCA, 4.2), tube(ICV, 4.4), tube(RCV, 4))(x, y, z);
  const nodes = union(...([[-4, 1, -44.5], [-15, -1, -41], [-21, -14, -38], [-3, 32, -45], [-20, 31, -41], [-34, -13, -36]] as V3[]).map((q, i) => ellipsoid(q, [4.6, 3.4 + (i % 2), 3.8]))), meso = cut(rough(blend(3, over, nodes), 0.8, 5, 3), union(grow(G, -1.2), grow(il, -1.2))), M = grid(meso, [-90, -60, -76], [20, 80, -24], 2.7);
  const wing = (y: number): number => -(70 + 18 * smooth(-60, 0, y) + 1 * smooth(0, 50, y)) - 15;
  const gutter = cut(cut((x, y, z) => { const x0 = wing(y), t = clamp((x0 - x) / 26, 0, 1), h = -40 - 6 * smooth(-10, 50, y) - 6 * t + 3 * Math.sin(Math.PI * t) + 1.4 * noise3(x / 12, y / 12, 7), e = Math.max(x - x0 - 14, -128 - x, y - 84 - 3 * noise3(x / 8, 1, 1), -78 - y), d = Math.abs(z - h); return e > 5 || d > 12 ? Math.max(e, d * 0.5) : Math.max((d - 1.9 - 1 * Math.abs(fbm3(x / 8, y / 8, 5, 2))) * 0.75, e); }, grow(G, -1.4)), B);
  const haze = cut(rough((x, y, z) => Math.max(Math.hypot((x + 80) / 34, (y - 2) / 74) * 34 - 34, z + 50, -B(x, y, z) * -1 - 12, 0.6 - B(x, y, z)), 1.5, 5, 4), union(grow(G, 0.5), tube(URETER, 3), grow(duo, 0.3)));
  const loops = rough(tube([[118, 14, -50], [84, 22, -46], [48, 16, -44], [30, 2, -46], [58, -6, -38], [92, 0, -42], [118, -8, -50]], 14), 0.9, 15, 5);
  const patch = cut(rough(ellipsoid([-58, -40, -70], [25, 27, 13]), 2.4, 9, 3), union(grow(B, 0.6), tube(URETER, 3.4))), RAG: V3 = [-60, -38, -64];
  const all = (id: string, s: VolSpec, r: Sdf, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: s.id, region: r, lo: s.lo, hi: s.hi, name: n(...name) } });
  const V: Record<string, VolSpec> = {
    gutter: { id: "gutter", name: n("the peritoneum of the right gutter", "右结肠旁沟腹膜"), solid: gutter, lo: [-126, -82, -66], hi: [-56, 88, -22], h: 1.9, layers: [{ kind: "fatVeil", in: patches(16, 0.12, 7) }, { kind: "thinPeritoneum" }] },
    haze: { id: "haze", name: n("the loose tissue behind the colon", "结肠后方疏松组织"), solid: haze, lo: [-118, -76, -92], hi: [-44, 80, -44], h: 2, loose: true, still: true, layers: [{ kind: "cobweb" }] },
    meso: { id: "meso", name: n("the mesentery of the right colon", "右半结肠系膜"), solid: rough(M, 0.5, 4, 2), lo: [-88, -58, -74], hi: [18, 78, -26], h: 1.7, moves: 0.6, still: true, layers: [{ kind: "nodes", in: nodes }, { kind: "bowel-film", in: (x, y) => fbm3(x / 17 + 3, y / 17, 2, 2) * 14 - 1.5 }, { kind: "bowel-meso" }] },
    abscess: { id: "abscess", name: n("the abscess", "腹腔脓肿"), solid: abscess, lo: [-64, -92, -36], hi: [2, -34, 16], h: 1.6, moves: 0.7, critical: false, still: true, layers: [{ kind: "gravid-rind", in: (_x, _y, z) => z + 16 }, { kind: "gravid-rind", to: 3.2 }, { kind: "gravid-pus" }] },
  };
  return {
    ...f,
    volumes: [
      f.wall, back,
      { id: "duo", name: n("the duodenum", "十二指肠"), solid: cut(duo, grow(B, -9)), lo: [-78, -26, -98], hi: [36, 98, -46], h: 2.2, critical: true, still: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { ...colonVol("colon", ["the right and transverse colon", "右半结肠与横结肠"], g, 2), lo: [-118, -98, -72], hi: [126, 98, 8], moves: 0.8, still: true },
      { id: "ileum", name: n("the last loop of ileum", "回肠末段"), solid: cut(il, grow(G, -1)), lo: [-58, -56, -72], hi: [122, -6, -12], h: 1.8, moves: 0.8, critical: true, still: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "bridge", name: n("the ileum, joined to the colon", "与横结肠吻合后的回肠"), solid: rough(tube(BR, (u) => 12.4 + 1.4 * smooth(0.85, 0.95, u)), 0.7, 10, 3), lo: [-12, -50, -72], hi: [122, 62, 2], h: 1.9, hidden: true, critical: true, still: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      V.meso, V.gutter, V.haze, V.abscess,
      { id: "womb", name: n("the pregnant uterus", "妊娠子宫"), solid: womb, lo: [-52, -112, -110], hi: [124, -34, 2], h: 2.5, moves: 0.3, critical: true, still: true, layers: [{ kind: "gravid" }] },
      { id: "loops", name: n("the small bowel", "小肠"), solid: cut(loops, union(grow(il, 0.3), grow(G, 0.3))), lo: [12, -26, -64], hi: [122, 40, -22], h: 2.2, critical: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "patch", name: n("the tissue behind, that the growth has reached", "受累的腹膜后组织"), solid: patch, lo: [-86, -70, -88], hi: [-30, -10, -56], h: 1.6, hidden: true, layers: [{ kind: "invaded" }] },
    ],
    tubes: [
      vessel("ureter", ["the right ureter", "右输尿管"], "ureter", URETER, (u) => 2.7 + 0.25 * Math.sin(u * 60), "urine", { critical: true }),
      vessel("smv", ["the superior mesenteric vein", "肠系膜上静脉"], "bigVein", SMV, 5.6, "vein", { critical: true }), vessel("sma", ["the superior mesenteric artery", "肠系膜上动脉"], "trunk", SMA, 3.8, "artery", { critical: true }),
      vessel("ica", ["the ileocolic artery", "回结肠动脉"], "trunk", ICA, 2, "artery"), vessel("icv", ["the ileocolic vein", "回结肠静脉"], "bigVein", ICV, 2.5, "vein"), vessel("rca", ["the right colic artery", "右结肠动脉"], "trunk", RCA, 1.8, "artery"), vessel("rcv", ["the right colic vein", "右结肠静脉"], "bigVein", RCV, 2.2, "vein"),
      { id: "lineI", name: n("the ileum", "回肠"), kind: "gut", pts: ILEUM, r: ir, flow: "bowel", hidden: true }, { id: "lineC", name: n("the transverse colon", "横结肠"), kind: "bowel-coat", pts: Array.from({ length: 20 }, (_, i) => g.line.at(i / 19)), r: (u) => g.r(u), flow: "bowel", hidden: true },
    ],
    regions: {
      ...all("gutter", V.gutter, (x, y) => Math.max(Math.abs(x - wing(y) + 9) - 9 - 1.6 * noise3(y / 9, 1, 1), Math.abs(y - 2) - 74), ["the peritoneum of the right gutter, a finger's breadth from the colon", "沿右结肠旁沟切开侧腹膜"]),
      ...all("haze", V.haze, () => -9, ["the plane behind the colon", "融合筋膜间隙"]),
      ...all("feed", V.meso, (x, y, z) => Math.max(lines(x, y, z) - 5.4 - 1.2 * noise3(x / 5, y / 5, 3), -26 - x, x - 8, -52 - z), ["the fat and nodes round the vessels at their root", "血管根部脂肪及淋巴结"]),
      ...all("strip", V.meso, (x, y, z) => Math.max(Math.min(tube([[8, 4, -54], [6, -8, -52], [2, -20, -44], [1, -30, -36]], 7)(x, y, z), tube([[4, 18, -52], [-2, 42, -52], [0, 56, -40], [2, 58, -28]], 7)(x, y, z)), -90 - z), ["the mesentery, from the tied vessels out to the ileum and to the transverse colon", "自血管根部向回肠及横结肠离断系膜"]),
      pus: { in: "abscess", region: (x, y, z) => Math.max(sac(x, y, z) + 2.6, -17 - z), lo: V.abscess.lo, hi: V.abscess.hi, name: n("the pus", "脓液") },
    },
    margins: [
      { id: "vent", in: "abscess", region: both(sphere(VENT, 10.5), (x, y, z) => -sac(x, y, z) - 7), lo: add(VENT, [-13, -13, -13]), hi: add(VENT, [13, 13, 13]), width: 2.2, name: n("the thin roof of the abscess", "脓肿顶壁") },
      { id: "piece", in: "colon", region: (x) => x + 4, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-70, -30, -20]], name: n("the right colon with its tumour", "右半结肠及肿瘤标本") },
      { id: "tail", in: "ileum", region: (x) => x - line.at(CUT_I)[0], lo: [0, 0, 0], hi: [1, 1, 1], along: [[-14, -28, -24]], name: n("the end of the ileum", "末端回肠") },
      { id: "rag", in: "patch", region: both(ellipsoid(RAG, [19, 20, 20]), () => -9), lo: add(RAG, [-22, -23, -22]), hi: add(RAG, [22, 23, 12]), width: 2.6, name: n("the tissue behind the growth", "受累腹膜后组织") },
    ],
    props: [
      ...f.gear, ...colonEnd.props, ...ileumEnd.props,
      { ...packAt("shield", [58, -70, 4], 138, 72, { bow: 26, seed: 5, shown: false, up: [0, 1, 0.12], dir: [0, 0.16, 1] }), name: n("the moist packs over the uterus", "覆盖子宫的湿纱垫") }, { ...packAt("side", [84, 10, -18], 92, 66, { bow: 14, seed: 8, shown: false, up: [0.1, 1, 0] }), name: n("the pack that holds the small bowel aside", "推挡小肠的纱垫") },
      laid("drainA", ["the drain in the abscess cavity", "脓腔引流管"], "line", 3.4, [[-116, -70, 8], [-104, -64, -14], ...onBack([[-88, -56], [-70, -48], [-52, -46], [-34, -52]])], { mat: "white", stripe: "blue", holes: 12 }), laid("drainB", ["the drain by the anastomosis", "吻合口旁引流管"], "line", 3.4, [[-122, 24, 8], [-112, 24, -10], ...onBack([[-98, 24], [-86, 26]]), [-70, 29, -51], [-54, 31, -46], [-34, 30, -45], [-14, 26, -42]], { mat: "white", stripe: "blue", holes: 12 }),
    ],
    spots: { tumour: land(g.solid, [-70, -34, 60], [0, 0, -1]), touch: [-6, -58, -8], womb: land(womb, [40, -76, 60], [0, 0, -1]), colonAt: g.at(0.27, 0.3, 1), vent: VENT, cavity: add(SAC, [0, 0, -2]), ureterAt: URETER[6], duoAt: land(duo, [-60, 30, 0], [0, 0, -1]), bed: [-60, -34, -68], ends: [0, 40, -10], ileumAt: line.at(0.36) },
    fluid: { ml: 40, color: [0.45, 0.33, 0.16] }, basin: (x, y, z) => z < -52 && Math.hypot((x + 40) / 60, y / 80) < 1,
  };
}
/* ---------------- the join ---------------- */
function joinView(): FieldSpec {
  const g = large([[-66, 26, -32], [-44, 24, -26], [-8, 20, -22], [34, 20, -24], [70, 26, -34], [104, 40, -56]], 16.5, { seed: 8, tags: 9 }), C: V3 = [-6, 6, -12], ILE: V3[] = [[104, -58, -62], [66, -60, -44], [30, -52, -28], [6, -36, -17], [-5, -16, -12], [-7, 2, -14], [-7, 14, -18]];
  const ile = rough(tube(ILE, (u) => 12.6 + 0.5 * Math.sin(u * 40) + 1.6 * smooth(0.72, 0.86, u)), 0.6, 10, 3), lumen = tube(ILE, 9.4), bore = tube([[-44, 24, -26], [-8, 20, -22], [34, 20, -24]], 12.4), one = rough(blend(3.2, g.solid, ile), 0.35, 5, 3);
  // the front of the join left open: lips of both ends, and the back row between them
  const win = blend(3, ellipsoid(add(C, [0, -3, 13]), [14, 12, 12]), ellipsoid(add(C, [0, 1, 6]), [10, 9, 9])), hole = blend(3, both(lumen, (x, y) => -26 - y), both(bore, (x) => Math.abs(x + 7) - 20)), half = cut(one, union(win, hole));
  const seam = (from: number, to: number, r: number, k = 9): V3[] => Array.from({ length: k }, (_, i) => { const a = from + ((to - from) * i) / (k - 1); return add(C, [Math.cos(a) * r, -1.5 + 1.2 * Math.cos(2 * a), Math.sin(a) * r]); });
  const bed = apron([[-96, 0, -70], [-20, -6, -66], [100, -2, -72]], [[-90, -74, -52], [-10, -84, -46], [96, -84, -54]], 6, 5), mes = cut(apron([[-60, 8, -44], [0, -6, -38], [40, -30, -48]], [[60, 4, -48], [84, -10, -58], [96, -30, -64]], 3.4, 9), union(grow(g.solid, -1), grow(ile, -1)));
  const loose: Sdf = rough(tube([[-110, 56, -72], [-60, 58, -70], [0, 56, -72], [60, 62, -74], [112, 70, -78]], 17), 1, 16, 4), low: Sdf = rough(tube([[-112, -20, -72], [-70, -30, -66], [-34, -46, -62], [0, -76, -62], [60, -92, -66]], 17), 1, 16, 7);
  return {
    ...closeUpView(120, 132, [0, -10, -16], 0.24),
    volumes: [
      { id: "bed", name: n("the mesentery behind", "后方肠系膜"), solid: blend(3, bed, (x, y, z) => Math.max(z + 80 + 3 * noise3(x / 22, y / 22, 2), -96 - z)), lo: [-116, -98, -98], hi: [116, 96, -30], h: 2.7, still: true, layers: [{ kind: "caul" }] },
      { id: "loops", name: n("the other bowel", "周围肠管"), solid: union(loose, low), lo: [-116, -112, -92], hi: [116, 90, -42], h: 2.6, critical: true, layers: [{ kind: "gut" }] },
      { id: "mes", name: n("the two mesenteries", "两侧肠系膜"), solid: mes, lo: [-66, -40, -72], hi: [102, 18, -26], h: 2, layers: [{ kind: "bowel-meso" }] },
      { ...colonVol("trans", ["the transverse colon", "横结肠"], g, 1.7), lo: [-88, -2, -70], hi: [112, 64, 4], still: true },
      { id: "ile", name: n("the ileum, brought to the colon", "拉至横结肠旁的回肠"), solid: rough(tube(ILE.slice(0, 6).map((q, i): V3 => i > 3 ? add(q, [0, -8, 6]) : q), 12.6), 0.6, 10, 3), lo: [-26, -80, -80], hi: [112, 16, 14], h: 1.7, critical: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "half", name: n("the back of the join", "吻合口后壁"), solid: half, lo: [-88, -80, -80], hi: [112, 64, 8], h: 1.6, hidden: true, critical: true, layers: [{ kind: "mucosa", in: (x, y, z) => hole(x, y, z) - 2.4 }, { kind: "mucosa", in: (x, y, z) => Math.max(win(x, y, z) - 1, one(x, y, z) + 2.6) }, { kind: "gut", in: (x, y, z) => ile(x, y, z) - g.solid(x, y, z) }, ...g.layers.slice(0, 6)] },
      { id: "whole", name: n("the join of ileum and colon", "回肠横结肠吻合口"), solid: one, lo: [-88, -80, -80], hi: [112, 64, 8], h: 1.6, hidden: true, critical: true, layers: [{ kind: "gut", in: (x, y, z) => ile(x, y, z) - g.solid(x, y, z) }, ...g.layers.slice(0, 6)] },
    ],
    slits: [
      { id: "mouth", name: n("the band of the colon, where the ileum will join", "横结肠对系膜缘拟吻合处"), path: [-20, -13, -6, 1, 8].map((x): V3 => land(g.solid, [x, 10, 40], [0, 0, -1])), out: norm([0, -0.35, 1]), depth: 3.6, max: 9, in: ["trans"], open: true },
      { id: "rear", name: n("the back row", "吻合口后壁"), path: seam(-0.7, -Math.PI + 0.7, 10.5), out: [0, -0.3, 1], depth: 1.6, max: 2, in: ["half"], open: true, thread: "vicryl" },
      { id: "front", name: n("the front row", "吻合口前壁"), path: seam(0.5, Math.PI - 0.5, 13.4).map((q) => land(one, [q[0], q[1] - 1, 40], [0, 0, -1])), out: norm([0, -0.2, 1]), depth: 3, max: 4.6, in: ["whole"], open: true, thread: "vicryl" },
    ],
    props: [packAt("packA", [-66, -56, -22], 90, 60, { seed: 3, bow: 14, up: [-0.3, 1, 0] }), packAt("packB", [66, 62, -26], 120, 46, { seed: 6, bow: 12 }), deepBlade("blade", [-54, 58, -6], [-0.1, 1, 0], 44, 60)],
    spots: { join: [-6, 4, 6], ileumAt: [-4, -20, 6], colonWall: g.at(0.55, 1.5, 1) }, lo: [-96, -84, -84], hi: [96, 70, 12],
  };
}
const PATH: [number, number][] = [112, 92, 72, 52, 34, 20, 8, -2, -14, -28].map((y) => [11 * Math.exp(-((Math.abs(y + 1) / 17) ** 2.4)), y]);
const skin = (): FieldSpec => abdomen({ path: PATH, name: ["the upper midline cut", "上腹正中切口"], target: [0, 30], w: 300, h: 240, max: 60, fat: 20, bulge: 20, thread: "nylon", round: (x, y) => 9 * Math.exp(-((x / 74) ** 2) - ((y + 62) / 56) ** 2) });
const shift = (t: Theatre, by: V3): void => { for (const id of ["colon", "abscess", "ileum"]) t.field.vols.get(id)!.poseGoal = id === "ileum" ? [by[0] * 0.4, by[1] * 0.4, by[2] * 0.7] : id === "abscess" ? [by[0] * 0.9, by[1], by[2] * 2.3] : by; t.field.vols.get("meso")!.poseGoal = [by[0] * 0.5, by[1] * 0.5, by[2] * 0.6]; };
const free = (t: Theatre, id: string): void => { const v = t.field.vols.get(id)!.spec; v.still = v.critical = false; };
op({
  num: 77, field, also: { skin, join: joinView },
  steps: {
    laparotomy: [
      ...goIn(n("Upper abdominal cut in the midline, above the pregnant uterus. She stays tilted to her left", "上腹部正中切口，位于妊娠子宫上方，保持左侧倾斜体位")),
      { do: "place", in: "main", prop: "shield", tool: "hand", tol: 9, say: n("Lay moist packs over the uterus. They cover it, they do not push it", "以湿纱垫覆盖保护子宫，仅遮盖，不推压") },
    ],
    explore: [
      { do: "hold", at: "tumour", tool: "bowel-hand", s: 1.4, of: n("the growth at the ileocaecal junction: 10 by 7 by 5 cm", "回盲部肿瘤：约10 cm×7 cm×5 cm") },
      { do: "look", spots: ["cavity", "touch"], say: n("An abscess round it, lying right against the uterus", "肿瘤周围脓肿形成，紧贴增大的妊娠子宫") },
      { do: "place", prop: "side", tool: "hand", tol: 8, say: n("Pack the small bowel to her left", "以湿纱垫将小肠推向左侧") },
    ],
    abscess: [
      { do: "sep", margin: "vent", tool: "bovie", share: 0.35, first: (t) => free(t, "abscess"), say: n("Open the roof of the abscess, on the side away from the uterus", "于远离子宫侧切开脓肿顶壁") }, { do: "take", margin: "vent", tool: "forceps" },
      { do: "hold", at: "vent", tool: "suction", s: 1.6, of: n("the first pus: into a pot for culture", "首先吸取的脓液：留取标本送细菌培养") },
      { do: "eat", region: "pus", tool: "suction", share: 0.42, say: n("Suck the cavity empty", "吸净脓腔") },
      { do: "wash", at: "cavity", ml: 800, of: n("the abscess cavity", "脓腔") }, { do: "dry" },
    ],
    mobilise: [
      { do: "hold", at: "colonAt", tool: "bowel-hand", s: 1.2, first: (t) => { t.field.vols.get("abscess")!.spec.still = true; }, of: n("the ascending colon: draw it towards the middle, away from the side wall", "升结肠：轻柔牵向内侧"), then: (t) => shift(t, [7, 3, 4]) },
      { do: "eat", region: "gutter", tool: "bovie", share: 0.58 },
      { do: "clear", region: "haze", tool: "dissector", share: 0.45, first: (t) => { ripe("haze")(t); shift(t, [38, 8, 16]); }, say: n("Wipe the colon off the back wall in the loose plane", "于融合筋膜间隙钝性分离，将右半结肠翻向内侧") },
      { do: "hold", at: "ureterAt", tool: "probe", s: 1.6, of: n("the right ureter: a light touch makes it move. Leave it on the back wall", "右输尿管：轻触可见蠕动，留于后方保护") }, { do: "look", spots: ["duoAt"], s: 1, say: n("The duodenum lies clear behind the bend of the colon", "十二指肠显露清楚，位于肝曲后方，注意保护") },
    ],
    vessels: [
      { do: "eat", region: "feed", tool: "bovie", share: 0.5, first: (t) => { mop(t); shift(t, [0, 0, 0]); t.field.vols.get("meso")!.spec.still = false; }, say: n("Clear fat and nodes off the vessels where they leave the superior mesenteric artery and vein", "于肠系膜上血管旁清扫根部脂肪及淋巴结，显露血管") },
      ...tieCut("ica", 0.24, 0.42, { say: n("Tie the ileocolic artery twice at its origin, and cut", "于根部双重结扎回结肠动脉并离断") }), ...tieCut("icv", 0.26, 0.42), ...tieCut("rca", 0.2, 0.36, { say: n("The right colic artery and vein the same", "同法处理右结肠动静脉") }), ...tieCut("rcv", 0.2, 0.36),
    ],
    resection: [
      { do: "eat", region: "strip", tool: "harmonic", share: 0.5 },
      { do: "staple", tube: "lineI", at: CUT_I, say: n("Divide the ileum", "切割闭合器离断末端回肠"), then: (t) => ileumEnd!.part(t) }, { do: "staple", tube: "lineC", at: CUT_T, say: n("Divide the transverse colon", "切割闭合器离断横结肠"), then: (t) => colonEnd!.part(t) },
      { do: "take", margin: "piece", tool: "hand", first: (t) => free(t, "colon"), say: n("Lift out the right colon with the growth in one piece", "整块移除右半结肠及肿瘤"), then: (t) => { free(t, "ileum"); t.field.free(t.field.margins.get("tail")!); t.toss("tail"); for (const id of ["meso", "abscess", "endC-1", "endI-1", "ica", "icv", "rca", "rcv"]) t.field.show(id, false); t.field.show("patch"); t.body.lose(25); t.field.blood.lost += 25; } },
      { do: "sep", margin: "rag", tool: "bovie", share: 0.35, say: n("Cut round the hard tissue behind it, off the ureter", "避开输尿管，切除受累腹膜后组织") }, { do: "take", margin: "rag", tool: "forceps", say: n("Send it in its own pot", "单独送病理检查"), then: (t) => t.field.show("patch", false) },
    ],
    anastomosis: [
      { do: "cut", in: "join", slit: "mouth", tool: "bovie", say: n("Open the transverse colon along its band", "沿横结肠对系膜缘结肠带切开肠壁") }, { do: "open", slit: "mouth" },
      { do: "stitch", slit: "rear", n: 5, first: (t) => { const f = t.field; f.show("trans", false); f.show("ile", false); f.show("half"); f.slit("mouth").want = 0; mop(t); }, say: n("Bring the ileum to it, no twist, no pull. The back row first", "回肠拉至横结肠，无扭转、无张力，先缝合后壁") },
      { do: "stitch", slit: "front", n: 7, first: (t) => { const f = t.field; f.show("half", false); f.slit("rear").stitches.length = 0; f.show("whole"); f.epoch++; }, say: n("Then the front row", "再缝合前壁") },
      { do: "look", spots: ["join", "ileumAt", "colonWall"], say: n("Pink on both sides, no pull, no leak when squeezed", "两侧肠管血运良好，吻合口无张力、挤压无渗漏") },
    ],
    washout: [
      { do: "wash", in: "main", at: "bed", ml: 2000, first: (t) => { const f = t.field; f.show("ileum", false); f.show("endI1", false); f.show("endC1", false); f.show("bridge"); }, of: n("the belly and the abscess cavity with warm saline", "以温生理盐水冲洗腹腔及脓腔") }, { do: "dry" }, { do: "seal" },
      { do: "look", spots: ["womb"], s: 1.4, first: (t) => t.field.show("shield", false), say: n("Packs off. The uterus: soft, whole, no bleeding", "移除保护纱垫，检查子宫：质软，无损伤、无出血") },
      { do: "place", prop: "drainA", tool: "forceps", tol: 7 }, { do: "place", prop: "drainB", tool: "forceps", tol: 7 },
    ],
    closure: goOut(11),
  },
  hazards: { "retract-uterus": { hurts: ["womb"], notes: ["over-retract"] } },
  synthetic: ["length and line of the upper abdominal cut", "the abscess opened on the side away from the uterus; 800 mL for the cavity and two litres for the belly", "colon freed along the right gutter over ureter and duodenum", "one ileocolic and one right colic artery and vein, tied twice each; the nodes round them", "bowel divided with a stapler", "a sewn join, end of ileum to side of transverse colon: five stitches behind and seven in front (the record gives no method)", "where the two drains lie", "the danger of lying flat on her back cannot be acted out here: she is already tilted"],
});
