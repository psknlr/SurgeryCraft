/** 021 · A cancer of the descending colon that blocks it, taken out with keyhole help: colon freed from the left flank with the ureter in view, its vessels tied, the bowel tied off above and below and wrapped in hot packs, stapled, brought out in the right groin, and the upper end made a colostomy on the right. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, clamp, norm, smooth, type V3 } from "../core/vec.ts";
import { colonVol, drawUp, grid, large, LEFT, lift, mature, plane, ripe, root, stapled, stoma, type Large } from "../fields/bowel.ts";
import { apron, closeUp, front, laid, land, morePorts, openEntry, patches, scope, wave, type PortAt } from "../fields/lap.ts";
import { froth, lay } from "../fields/lap2.ts";
import { packAt } from "../fields/organs.ts";
import { bowel } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [9, -7], mm: 12, name: ["camera", "观察孔"] },
  { at: [56, -30], mm: 12, name: ["left midclavicular", "左锁骨中线操作孔"] },
  { at: [92, 0], mm: 5, name: ["left anterior axillary", "左腋前线操作孔"] },
  { at: [-56, 20], mm: 5, name: ["right midclavicular", "右锁骨中线操作孔"] },
];
/* ---------------- the left flank: head to the left, feet to the right, the flank at the top ---------------- */
const EYE: V3 = [-2, -20, 122], SIZE = 160;
const PATH: V3[] = [[-150, 34, -52], [-112, 30, -34], [-74, 22, -26], [-36, 18, -24], [0, 16, -24], [36, 15, -27], [72, 13, -32], [108, 6, -40], [150, -10, -52]];
const xu = (x: number): number => (x + 152) / 306;
/** Blown up above the growth, slack below it, drawn in at the growth. */
const bore = (u: number): number => { const x = u * 306 - 152; return 13.5 + 9.5 * smooth(14, -34, x) - 3.5 * Math.exp(-((x / 13) ** 2)) - 1.6 * Math.exp(-(((Math.abs(x) - 70) / 5) ** 2)); };
const LUMP = rough(rough(ellipsoid([1, 17, -18], [19, 16, 17]), 3, 11, 4), 1, 4, 2);
const COLON = (): Large => large(PATH, bore, { seed: 5, tags: 11, tense: 0.55, swell: LUMP, growth: { s: rough(grow(LUMP, 0.8), 2.2, 7, 6), kind: "invaded" }, long: 0.8 });
const UPPER = xu(-78), LOWER = xu(80);
let high: ReturnType<typeof stapled> | null = null, low: ReturnType<typeof stapled> | null = null;
function flank(): FieldSpec {
  const g = COLON(), G = grid(g.solid, [-150, -20, -62], [150, 64, 10], 3);
  high = stapled(g, "colon", "high", UPPER, EYE);
  low = stapled(g, "colon", "low", LOWER, EYE);
  const back = plane((x, y) => -74 + 0.016 * Math.max(0, y - 34) ** 2 + 11 * Math.exp(-(((y - 20) / 24) ** 2) - ((x + 66) / 52) ** 2) + 5 * Math.exp(-(((y + 42) / 13) ** 2)) + 2 * fbm3(x / 26, y / 26, 3, 2) - 0.0005 * x * x, [-176, -108], [176, 116], 2.4);
  const wall: Sdf = (x, y, z) => { const d = z - back(x, y); if (d > 20) return d * 0.7; const e = 2, gx = (back(x + e, y) - back(x - e, y)) / (2 * e), gy = (back(x, y + e) - back(x, y - e)) / (2 * e); return Math.max(d / Math.sqrt(1 + gx * gx + gy * gy), -d - 12); };
  // the sheets that hold the colon: to the side wall with its white line, and to the midline
  const up = (x: number): number => 14 + bore(xu(x)) * 0.8 - 0.0006 * x * x + (x > 60 ? -(x - 60) * 0.16 : 0);
  const side = plane((x, y) => { const t = clamp((y - up(x) + 4) / 34, 0, 1); return (-30 - 0.0008 * x * x) * (1 - t) + (back(x, y) + 2) * t + 5 * Math.sin(Math.PI * t) + 1.4 * noise3(x / 17, y / 17, 6); }, [-152, 14], [152, 82], 2);
  const mid = plane((x, y) => { const t = clamp((14 - y) / 66, 0, 1); return (-38 - 0.0006 * x * x) * (1 - t) + (back(x, y) + 3) * t + 5 * Math.sin(Math.PI * t) + 1.6 * noise3(x / 20, y / 20, 9); }, [-152, -70], [152, 22], 2);
  const leaf = (h: (x: number, y: number) => number, thick: number, lo: number, hi: (x: number) => number): Sdf => (x, y, z) => { const e = Math.max(lo - y, y - hi(x)), d = Math.abs(z - h(x, y)); if (e > 5 || d > 14) return Math.max(e, d * 0.5); return Math.max((d - thick - 1.1 * Math.abs(fbm3(x / 8, y / 8, 4, 2))) * 0.72, e); };
  const fold = cut(leaf(side, 1.8, 16, (x) => up(x) + 34), grow(G, -1.4)), meso = cut(leaf(mid, 2.1, -58, () => 20), grow(G, -1.4));
  const URETER = wave([[-150, 30, -66], [-96, 30, -58], [-48, 29, -62], [-6, 26, -66], [34, 21, -66], [76, 8, -66], [150, -20, -70]].map(([x, y, z]): V3 => [x, y, Math.max(z, back(x, y) + 1.5)]), 1.2, 3), GONAD = wave([[-150, 46, -66], [-90, 44, -60], [-40, 41, -62], [10, 38, -68], [60, 33, -70], [150, 20, -72]].map(([x, y]): V3 => [x, y, back(x, y) + 1.4]), 1.2, 6);
  const lines = union(tube(URETER, 3), tube(GONAD, 2.6)), haze = cut(froth((x, y, z) => Math.max(back(x, y) + 0.8 - z, z - (y > 20 ? side(x, y) : mid(x, y)) + 3.4, Math.abs(x) - 92, y - up(x) - 26, -12 - y), 0.02, [9, 8, 9], 4), union(grow(lines, 0.4), grow(G, 0.4)));
  const small = union(bowel([[-140, -84, -30], [-96, -66, -14], [-54, -72, -6], [-14, -64, -8], [30, -74, -4], [74, -64, -12], [120, -78, -20], [150, -66, -30]], 17, 4), bowel([[-120, -110, 0], [-60, -98, 12], [0, -102, 12], [60, -96, 10], [130, -112, 0]], 17, 9));
  const om = apron([[-150, 66, -30], [-122, 58, -8], [-98, 52, -2], [-84, 58, -8]], [[-150, 18, 2], [-128, 8, 8], [-104, 14, 8], [-88, 30, 2]], 3.6, 5);
  const whole = (id: string, vol: string, f: Sdf, lo: V3, hi: V3, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: vol, region: f, lo, hi, name: n(...name) } });
  const tie = (id: string, x: number, name: [string, string]): PropSpec => { const q = g.line.at(xu(x)); return { id, name: n(...name), model: "bowel-tie", at: q, dir: g.line.tangent(xu(x)), up: [0, 0.35, 1], size: bore(xu(x)) + 0.4 }; };
  return {
    ...scope(EYE, [0, 2, -30], SIZE, [0, -0.72, -0.7]),
    volumes: [
      { id: "back", name: n("the back of the belly and the left flank", "后腹膜及左侧腹壁"), solid: wall, lo: [-172, -104, -92], hi: [172, 112, 6], h: 3, moves: 0.15, still: true, layers: [{ kind: "perirenal", in: (x, y, z) => Math.hypot((x + 66) / 58, (y - 20) / 27) * 27 - 27 + 5 * noise3(x / 13, y / 13, z / 13) }, { kind: "fatVeil", in: patches(27, 0.02, 4) }, { kind: "thinPeritoneum" }] },
      { ...colonVol("colon", ["the descending colon with the tumour", "降结肠及肿瘤"], g, 2.1), lo: [-150, -34, -78], hi: [150, 66, 14], moves: 0.8, still: true },
      { id: "fold", name: n("the peritoneum from the colon to the side wall", "降结肠外侧腹膜"), solid: fold, lo: [-148, 14, -74], hi: [148, 74, -4], h: 1.9, layers: [{ kind: "bowel-ligament", in: (x, y) => Math.abs(y - up(x) - 14 - 2 * Math.sin(x * 0.06)) - 2.4 - 1.2 * noise3(x / 9, y / 9, 2) }, { kind: "fatVeil", in: patches(17, 0.12, 7) }, { kind: "thinPeritoneum" }] },
      { id: "meso", name: n("the mesentery of the descending colon", "降结肠系膜"), solid: meso, lo: [-148, -62, -78], hi: [148, 22, -22], h: 2.1, moves: 0.7, still: true, layers: [{ kind: "bowel-film", in: (x, y) => fbm3(x / 19 + 3, y / 19, 2, 2) * 14 + 0.8 }, { kind: "bowel-meso" }] },
      { id: "haze", name: n("the loose tissue behind the colon", "降结肠后方疏松组织"), solid: haze, lo: [-94, -14, -76], hi: [94, 62, -30], h: 1.9, loose: true, still: true, layers: [{ kind: "cobweb" }] },
      { id: "small", name: n("the small bowel, wide with fluid", "扩张积液的小肠"), solid: small, lo: [-150, -112, -50], hi: [150, -42, 34], h: 2.5, critical: true, moves: 0.8, layers: [{ kind: "bowel-tense", to: 2.6 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the great omentum", "大网膜"), solid: cut(om, grow(G, -1)), lo: [-150, -4, -42], hi: [-74, 76, 24], h: 2.2, layers: [{ kind: "omentum" }] },
    ],
    tubes: [
      { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: URETER, r: (u) => 2.7 + 0.3 * Math.sin(u * 60), flow: "urine", critical: true }, { id: "gonad", name: n("the left gonadal vessels", "左生殖血管"), kind: "bigVein", pts: GONAD, r: 2.2, flow: "vein", critical: true },
      { id: "line", name: n("the bowel", "肠管"), kind: "bowel-coat", pts: Array.from({ length: 16 }, (_, i) => g.line.at(i / 15)), r: bore, flow: "bowel", hidden: true },
    ],
    regions: {
      ...whole("fold", "fold", (x, y) => Math.max(Math.abs(y - up(x) - 14) - 11 + 2 * noise3(x / 11, 1, 1), Math.abs(x) - 104), [-106, 16, -72], [106, 66, -6], ["the peritoneum beside the colon, along the white line", "沿Toldt白线切开降结肠外侧腹膜"]),
      ...whole("haze", "haze", () => -9, [-94, -14, -76], [94, 62, -30], ["the plane behind the colon, until the ureter lies bare", "降结肠后方间隙，直至显露输尿管"]),
    },
    margins: [{ id: "piece", in: "colon", region: (x, y, z) => { void y; void z; return Math.abs(x - 1) - 79; }, lo: [0, 0, 0], hi: [1, 1, 1], along: [[0, 16, -4]], name: n("the colon with the tumour", "含肿瘤的结肠标本") }],
    props: [
      ...high.props, ...low.props, tie("tieHigh", -70, ["the tie above the tumour", "肿瘤近端结扎带"]), tie("tieLow", 71, ["the tie below the tumour", "肿瘤远端结扎带"]),
      { ...packAt("packA", [-20, 44, -34], 150, 52, { bow: 6, seed: 4, shown: false }), dir: [0, -0.35, 1], name: n("a hot saline pack in the bed of the colon", "置于腹膜后创面的热盐水纱垫") }, { ...packAt("packB", [2, 14, 1], 62, 54, { bow: 14, seed: 7, shown: false }), name: n("a hot saline pack round the tumour", "包绕肿瘤的热盐水纱垫") },
      laid("drainA", ["the F22 drain to the splenic fossa", "脾窝F22引流管"], "line", 3.6, [[36, 84, 10], [10, 66, -24], [-30, 48, -46], [-74, 40, -44], [-116, 44, -44]], { mat: "white", stripe: "blue", holes: 14 }), laid("drainB", ["the F22 drain to the pelvis", "盆腔F22引流管"], "line", 3.6, [[-6, -58, 46], [18, -34, 10], [46, -22, -26], [84, -28, -52], [124, -44, -60]], { mat: "white", stripe: "blue", holes: 14 }),
    ],
    spots: { small: [-10, -72, 10], wide: g.at(xu(-46), 1.6, 1), tumour: land(g.solid, [2, 16, 60], [0, 0, -1]), lowPart: g.at(xu(46), 1.6, 1), edge: g.at(xu(30), 0.8, 1), ureterAt: URETER[4], gonadAt: GONAD[5], bed: [-10, 30, -58], packSpot: [-20, 44, -30], stumpLow: g.at(xu(92), 1.5, 1), stumpHigh: g.at(xu(-90), 1.5, 1), tags: g.at(xu(24), 2.0, 5) },
    lo: [-146, -100, -86], hi: [146, 100, 40], breathes: [0.4, 0.1, 0.7],
  };
}
/* ---------------- its vessels, from the midline ---------------- */
function vessels(): FieldSpec {
  const pts: V3[] = [[-124, 62, -34], [-84, 66, -18], [-40, 63, -8], [4, 60, -6], [44, 60, -10], [80, 48, -24], [118, 26, -48]], r = (u: number): number => 13 + 8 * smooth(0.52, 0.3, u) - 2 * Math.exp(-(((u - 0.52) / 0.05) ** 2)), lump = rough(ellipsoid([4, 60, 0], [17, 14, 15]), 2.6, 9, 4), g = large(pts, r, { seed: 5, tense: 0.55, swell: lump, growth: { s: rough(grow(lump, 0.8), 2, 7, 6), kind: "invaded" }, long: 0.8 });
  const L = tube(LEFT.left, 6), V = tube(LEFT.imv.slice(0, 6), 6.4);
  return root({
    colon: g, volumes: [colonVol("colon", ["the descending colon, held up by its fat", "经脂肪垂提起的降结肠"], g, 1.8)],
    regions: { feed: { in: "meso", region: (x, y, z) => { const q = lift(x, y); return Math.max(Math.min(L(x, y, q), Math.max(V(x, y, q), Math.abs(x + 56) - 34)) + 1.2 * noise3(x / 5, y / 5, 3), Math.abs(z - q) - 12); }, lo: [-96, -20, -66], hi: [-16, 58, 0], name: n("the fat round the left colic artery and the vein beside it", "左结肠动脉及伴行静脉周围脂肪") } },
  });
}
/* ---------------- skin ---------------- */
/** Where each drain leaves the skin, and the way it lies there. */
const STABS: { id: string; at: [number, number]; way: [number, number]; name: [string, string] }[] = [{ id: "A", at: [78, 34], way: [1, 0.35], name: ["the splenic drain", "脾窝引流管"] }, { id: "B", at: [44, -66], way: [0.8, -0.6], name: ["the pelvic drain", "盆腔引流管"] }];
const CUT: [number, number] = [-62, -40], SITE: [number, number] = [-88, -14];
function skin(): FieldSpec {
  const f = front({ ports: PORTS, target: [4, -10], size: 236, mini: { at: CUT, len: 58, dir: "x", name: ["the cut in the right iliac fossa", "右髂窝切口"] } }), wall = f.volumes[0].solid, z = (x: number, y: number): number => land(wall, [x, y, 60], [0, 0, -1])[2];
  // the first cut is 3 cm long
  f.slits = f.slits!.map((s) => (s.id === "port0" ? { ...s, path: [-15, -7, 0, 7, 15].map((k): V3 => [9 + 0.2 * k, -7 - k, z(9 + 0.2 * k, -7 - k)]), max: 9 } : s));
  const Z = z(...CUT), body: V3[] = [[CUT[0] + 4, CUT[1] + 4, Z - 34], [CUT[0], CUT[1], Z - 6], [CUT[0] + 6, CUT[1] - 4, Z + 20], [CUT[0] + 34, CUT[1] - 8, Z + 28], [CUT[0] + 62, CUT[1] - 14, Z + 22], [CUT[0] + 92, CUT[1] - 20, Z + 15]], lump = rough(ellipsoid([CUT[0] + 48, CUT[1] - 10, Z + 27], [15, 13, 13]), 2.4, 8, 4);
  const g = large(body, (u) => 12 + 3 * smooth(0.6, 0.3, u), { seed: 5, tense: 0.4, swell: lump, growth: { s: rough(grow(lump, 0.8), 2, 7, 6), kind: "invaded" }, long: 0.9 });
  f.volumes.push({ ...colonVol("out", ["the colon with the tumour", "含肿瘤的结肠"], g, 1.5), hidden: true, critical: false });
  f.props = [...(f.props ?? []), { id: "tension", name: n("the four tension sutures", "4针减张缝线"), model: "bowel-tension", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 15, args: { way: [0, 1, 0], along: [-21, -7, 7, 21].map((k): V3 => [CUT[0] + k, CUT[1], z(CUT[0] + k, CUT[1])]) } }, { id: "bud", name: n("the colostomy", "结肠造口"), model: "stoma", at: [SITE[0], SITE[1], z(...SITE)], dir: norm([-0.25, 0, 1]), up: [0, 1, 0], size: 34 }];
  f.slits.push(...STABS.map((q) => ({ id: `stab${q.id}`, name: n(`a stab of its own for ${q.name[0]}`, `${q.name[1]}的戳孔`), path: [-4.5, 0, 4.5].map((k): V3 => [q.at[0] + k, q.at[1], z(q.at[0] + k, q.at[1])]), out: [0, 0, 1] as V3, depth: 16, max: 8, in: ["wall"], spring: 0.5, thread: "silk" as const })));
  f.props.push(...STABS.map((q) => { const [x, y] = q.at, on = (k: number, up: number): V3 => { const a = x + q.way[0] * k, b = y + q.way[1] * k; return [a, b, z(a, b) + up]; }; return laid(`out${q.id}`, [`${q.name[0]}, out through its stab`, `${q.name[1]}，自戳孔引出`], "line", 3.6, [on(0, -10), on(0, 4), on(9, 9), on(22, 5), on(42, 5)], { mat: "white", stripe: "blue" }); }));
  f.spots = { ...f.spots, wound: [CUT[0], CUT[1], Z - 4], held: [CUT[0] + 20, CUT[1] - 6, Z + 40] };
  f.hi = [f.hi[0], f.hi[1], 60];
  return f;
}
const shift = (t: Theatre, by: V3): void => { for (const id of ["colon"]) t.field.vols.get(id)!.poseGoal = by; t.field.vols.get("meso")!.poseGoal = [by[0] * 0.6, by[1] * 0.6, by[2] * 0.4]; };
const ties = (tube: string, a: number, c: number, d: number, first?: Goal["first"]): Goal[] => [{ do: "clip", tube, at: [a, c, d], ...(first ? { first } : {}) }, { do: "divide", tube, at: (c + d) / 2 }];
op({
  num: 21, field: flank, also: { vessels, skin, site: () => stoma({ at: SITE, ports: [], size: 150, target: [-66, -16], tense: 0.4, r: 13.5, disc: 15 }) },
  steps: {
    ports: [
      { do: "cut", in: "skin", slit: "port0", say: n("Cut 3 cm, 1 cm to the left of the lower rim of the navel, and go in under sight", "于脐下缘左侧1 cm作3 cm切口，直视下进腹") }, { do: "place", prop: "trocar0", tool: "trocar", tol: 5 },
      openEntry([12, 14])[2], ...morePorts(1, 3),
    ],
    explore: [
      { do: "look", in: "main", spots: ["small", "wide"], say: n("Small bowel wide with fluid; colon blown up, its wall swollen and shining", "远端小肠扩张积液，降结肠及横结肠明显胀大、肠壁水肿") },
      { do: "hold", at: "tumour", tool: "probe", s: 1.4, of: n("the growth in the descending colon: the blockage is here. Touch it once, do not squeeze", "降结肠肿瘤：梗阻部位，仅轻触，勿挤压") },
    ],
    mobilise: [
      { do: "hold", at: "tags", tool: "bowel-lift", s: 1.3, of: n("a tag of fat below the tumour, not the swollen wall: draw the colon to the middle", "肿瘤下方脂肪垂（勿钳夹水肿肠壁）：将降结肠牵向内侧"), then: (t) => shift(t, [0, -7, 5]) },
      { do: "eat", region: "fold", tool: "harmonic", share: 0.6 },
      { do: "clear", region: "haze", tool: "dissector", share: 0.42, first: (t) => { ripe("haze")(t); shift(t, [0, -30, 14]); } },
      { do: "hold", at: "ureterAt", tool: "probe", s: 1.6, of: n("the left ureter: touch it, watch it squeeze, and leave it on the back wall", "左输尿管：轻触可见蠕动，确认并留于后方保护") }, { do: "look", spots: ["gonadAt"], s: 0.8, say: n("The gonadal vessels run beside it", "生殖血管伴行其外侧") },
    ],
    vessels: [
      { do: "cut", in: "vessels", slit: "window", tool: "hook", say: n("From the middle now: score the mesentery below the arch of the vessels", "转至内侧：于血管弓下方切开系膜浆膜") }, { do: "eat", region: "oval", tool: "hook", share: 0.6, first: ripe("haze", false), then: ripe("haze") },
      { do: "clear", region: "haze", tool: "dissector", share: 0.45, say: n("Join the space made from the side. The ureter is there, behind you", "与外侧间隙会合，再次确认输尿管位于后方") },
      { do: "eat", region: "feed", tool: "harmonic", share: 0.55 },
      ...ties("leftColic", 0.16, 0.26, 0.5), ...ties("imv", 0.3, 0.37, 0.5),
    ],
    "tie-off": [
      { do: "clip", in: "main", tube: "line", at: [xu(-70)], kind: "tie", tool: "tie", first: (t) => shift(t, [0, 0, 0]), say: n("Tie the bowel tight 8 cm above the tumour", "于肿瘤上方8 cm处用结扎带扎紧肠管"), then: (t) => lay(t, "tieHigh") }, { do: "clip", tube: "line", at: [xu(71)], kind: "tie", tool: "tie", say: n("And 8 cm below it", "再于肿瘤下方8 cm处扎紧"), then: (t) => lay(t, "tieLow") },
      { do: "place", prop: "packA", tool: "grasper", tol: 7, say: n("Fill the bed behind the colon with a hot saline pack", "以热盐水纱垫填塞腹膜后创面") }, { do: "place", prop: "packB", tool: "grasper", tol: 7, say: n("Wrap another round the tumour", "另取热盐水纱垫包绕肿瘤") },
    ],
    staple: [
      { do: "staple", tube: "line", at: LOWER, first: (t) => t.field.show("packB"), say: n("45 mm stapler across the sigmoid, 8 cm below the tumour: hold, then fire", "45 mm直线切割闭合器于肿瘤下方8 cm横断乙状结肠：压榨后击发"), then: (t) => low!.part(t) },
      { do: "staple", tube: "line", at: UPPER, say: n("And across the colon 8 cm above it", "再于肿瘤上方8 cm处横断结肠"), then: (t) => high!.part(t) },
      { do: "look", spots: ["stumpLow", "stumpHigh"], say: n("Both lines dry. The sigmoid stump stays closed in the belly", "两处钉线无出血，乙状结肠残端关闭旷置于腹腔") },
    ],
    extract: [
      { do: "cut", in: "skin", slit: "mini" }, { do: "open", slit: "mini" },
      { do: "hold", at: "wound", tool: "bowel-lift", s: 2, of: n("the stapled end: bring colon, tumour and omentum out, the tumour still in its pack until it is through", "标本断端：将结肠、肿瘤及大网膜一并经切口取出，肿瘤始终由纱垫包裹"), first: (t) => { const v = t.field.vols.get("out")!; v.pose = [-44, 4, -40]; v.poseGoal = [-44, 4, -40]; const f = t.fields.get("main"); if (f) for (const id of ["colon", "packB", "tieHigh", "tieLow", "low-1", "high1", "omentum"]) f.show(id, false); }, then: (t) => { t.field.show("out"); t.field.vols.get("out")!.poseGoal = [0, 0, 0]; t.body.lose(80); } },
      { do: "look", spots: ["held"], s: 1.2, say: n("Out whole: the growth, about 8 cm of bowel on each side, and the omentum", "标本完整：肿瘤及两侧各约8 cm肠管，连同大网膜") },
    ],
    colostomy: [...drawUp("site", { split: n("Open the external oblique in the line of its fibres and split the muscle", "沿纤维方向切开腹外斜肌腱膜并分开肌肉"), draw: n("the end of the transverse colon: out through the new hole, no twist", "横结肠近端：经造口处提出，无扭转") }), ...mature("site", { say: n("Fix it to the peritoneum, then turn the edge back and sew it to the skin all round", "肠壁与腹膜固定后，断端外翻与皮肤缝合一周"), bag: false })],
    closure: [
      { do: "hold", in: "main", at: "packSpot", tool: "grasper", s: 1.4, of: n("the hot pack in the bed of the colon: take it out. No pack stays behind", "腹膜后创面的热盐水纱垫：取出，不得遗留"), then: (t) => t.field.show("packA", false) },
      { do: "place", prop: "drainA", tool: "grasper", tol: 7 }, { do: "place", prop: "drainB", tool: "grasper", tol: 7 },
      ...STABS.flatMap((q, i): Goal[] => [
        { do: "cut", in: "skin", slit: `stab${q.id}`, first: (t) => { if (!i) { t.field.show("out", false); lay(t, "bud"); } } },
        { do: "place", prop: `out${q.id}`, tol: 4 }, { do: "stitch", slit: `stab${q.id}`, n: 1, say: n("Fix it to the skin", "将其缝扎固定于皮肤") },
      ]),
      { do: "press", label: n("Swabs, packs, needles and instruments: count correct", "纱布、纱垫、缝针、器械清点无误"), cue: "tick" },
      { do: "hold", in: "skin", at: "mini", tool: "needle", s: 2, first: (t) => { t.field.show("out", false); lay(t, "bud"); t.field.slit("mini").want = 12; }, of: n("peritoneum and muscle of the right-sided cut: close them in layers", "右髂窝切口腹膜及肌层：逐层关闭") },
      { do: "hold", at: "mini", tool: "needle", s: 1.8, of: n("four tension sutures of heavy nylon through all layers", "全层减张缝合4针"), then: (t) => { lay(t, "tension"); t.field.slit("mini").want = 3; } }, { do: "stitch", slit: "mini", n: 6 },
      ...closeUp(PORTS, "main"),
    ],
  },
  hazards: { "grasp-dilated": { hurts: ["colon", "small"] }, "ureter-blind": { hurts: ["ureter", "gonad"] } },
  synthetic: ["port sizes and gas pressure 12 to 14 mmHg", "how far the bowel is blown up above the growth and slack below it", "the lateral fold opened along the white line with ultrasonic shears", "the vessels taken are the left colic artery and the inferior mesenteric vein, three clips on each (the record does not say which)", "how the ureter and gonadal vessels lie", "the length of the right-sided cut, 58 mm", "disc of skin 30 mm across, colostomy sewn with eight stitches", "where the two drains lie and leave the skin, and the silk stitch that holds each", "the omentum comes out with the colon: how it was divided is not recorded and is not played", "the pack is taken out of the bed of the colon before the drains go in"],
});
