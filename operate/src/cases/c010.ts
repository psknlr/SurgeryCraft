/** 010 · Caesarean for a placenta covering the neck of the womb and grown into its back wall: the part that will not come is left alone and the team called, then the bed sewn, the womb packed, the aortic balloon worked in turns. */
import type { FieldSpec, SlitSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, cut, ellipsoid, grow, rough, torus, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { addTool } from "../core/tools.ts";
import { clamp, smooth, type V3 } from "../core/vec.ts";
import { abdomen, goIn, goOut, lowSkeleton, mass, opened, patches, tieCut, vessel, wave } from "../fields/organs.ts";
import { balloon, passed } from "../fields/cath.ts";
import { n, op } from "./book.ts";

addTool("fingers", "peanut", "Gloved fingers", "手指", { model: "hand", r: 3.4, speed: 15 });
addTool("oxytocin", "syringe", "Oxytocin 10 U", "缩宫素10 U", {});
addTool("carboprost", "syringe", "Carboprost 250 μg", "卡前列素氨丁三醇250 μg", {});

/* ---------------- the lower segment, through the old scar ---------------- */
const U: V3 = [0, 66, -118], UR: V3 = [142, 156, 102];
const OUTER = ellipsoid(U, UR);
/** Wall: about 3 mm low down, 9 mm higher up. */
const wall = (y: number): number => 3.4 + 5.6 * smooth(6, 56, y);
const top = (x: number, y: number): number => U[2] + UR[2] * Math.sqrt(Math.max(0.02, 1 - (x / UR[0]) ** 2 - ((y - U[1]) / UR[1]) ** 2));
const LINE: V3[] = [[-54, 6, 0], [-34, -1, 0], [-14, -4, 0], [14, -4, 0], [34, -1, 0], [54, 6, 0]].map(([x, y]): V3 => [x, y, top(x, y)]);
const field = (): FieldSpec => {
  const f = opened({ w: 192, h: 132, e: 2.3, size: 150, see: 158, fat: 22, target: [0, -4, -26], blades: [[-90, 78, 40], [90, 60, 26]], packs: [[20, 70], [110, 160]] });
  const skinU = rough(OUTER, 0.9, 24, 3), inner: Sdf = (x, y, z) => OUTER(x, y, z) + wall(y), womb = cut(skinU, inner);
  const sac = rough((x, y, z) => { const d = inner(x, y, z); return Math.max(d + 0.4, -d - 3.6); }, 0.5, 16, 5);
  const bl = rough(blend(10, ellipsoid([0, -52, top(0, -52) + 5], [50, 17, 9]), ellipsoid([-30, -58, top(-30, -58) + 4], [22, 14, 8]), ellipsoid([30, -58, top(30, -58) + 4], [22, 14, 8])), 1.8, 10, 4);
  const stuck = mass("stuck", ["the scar that binds the bladder to the lower segment", "膀胱与子宫下段之间的致密粘连"], (x, y, z) => { const g = Math.abs(y + 31 + 0.0022 * x * x) - 8.5 - 2.6 * noise3(x * 0.09, 3, 1); return Math.max(g * 0.8, OUTER(x, y, z) - 3.6 - 1.6 * fbm3(x / 8, y / 8, 2, 2), Math.abs(x) - 58); }, [0, -34, -26], [62, 20, 24], { keep: [grow(skinU, 0.1), grow(bl, 0.2)], h: 1.35 });
  const vein = (id: string, q: [number, number][], r: number, sd: number) => vessel(id, ["an engorged vein on the lower segment", "子宫下段怒张血管"], "caval", wave(q.map(([x, y], i): V3 => [x, y, top(x, y) + r * (i === 0 || i === q.length - 1 ? -1.5 : 0.2)]), 2.2, sd), (u) => r * (0.8 + 0.3 * Math.sin(u * 13 + sd)) * (0.35 + 0.65 * smooth(0, 0.16, Math.min(u, 1 - u))), "vein");
  const head = rough(blend(14, ellipsoid([-6, 10, -76], [44, 51, 42]), ellipsoid([4, 46, -80], [38, 30, 36])), 0.5, 14, 2), ear = blend(3, ellipsoid([31, 26, -56], [5, 10, 7]), ellipsoid([33, 22, -54], [3.4, 6, 5]));
  return {
    ...f,
    volumes: [
      f.wall,
      { id: "womb", name: n("the womb", "子宫"), solid: womb, lo: [-104, -78, -96], hi: [104, 92, -12], h: 1.65, moves: 0.7, critical: false, layers: [{ kind: "decidua", in: (x, y, z) => inner(x, y, z) - 1.2 }, { kind: "lining", in: (x, y, z) => Math.max(-y + 22 + 5 * Math.sin(x * 0.07), OUTER(x, y, z) * -1 - 1.6) }, { kind: "gravid" }] },
      { id: "membranes", name: n("the membranes, bulging with liquor", "膨出的胎膜"), solid: sac, lo: [-82, -46, -66], hi: [82, 60, -14], h: 1.6, layers: [{ kind: "amnion" }] },
      { id: "head", name: n("the baby's head", "胎头"), solid: union(head, ear), lo: [-56, -46, -114], hi: [48, 82, -20], h: 1.6, moves: 0.5, critical: true, still: true, layers: [{ kind: "newborn", in: (x, y) => 40 - y - 3 * Math.sin(x * 0.2) - 200 * (ear(x, y, -56) < 3 ? 1 : 0) < 0 ? -1 : 1 }, { kind: "vernix", in: rough(patches(9, 0.33, 5), 1.6, 3, 2) }, { kind: "scalp" }] },
      { id: "bladder", name: n("the bladder, stuck to the lower segment", "与子宫下段粘连的膀胱"), solid: cut(bl, grow(skinU, -0.4)), lo: [-62, -80, -54], hi: [62, -28, -4], h: 1.5, critical: true, layers: [{ kind: "bladder" }] },
      stuck.vol,
    ],
    tubes: [
      vein("v0", [[-70, 34], [-58, 16], [-48, -6], [-50, -26], [-40, -40]], 2.7, 2), vein("v1", [[66, 40], [60, 18], [50, 2], [52, -18], [44, -38]], 2.9, 5), vein("v2", [[-34, 42], [-26, 26], [-30, 12], [-20, 6]], 2, 8), vein("v3", [[20, 40], [28, 24], [22, 14], [32, 8]], 2.1, 11),
      vein("v4", [[-34, -16], [-14, -19], [4, -15], [26, -18]], 2.3, 14), { ...vein("low", [[-30, -28], [-10, -25], [12, -27], [32, -25]], 2.2, 17), hidden: true, name: n("a bleeding vein between bladder and womb", "膀胱与子宫间出血的静脉") },
      { ...vessel("funis", ["the cord", "脐带"], "funis", [[-50, 44, -40], [-40, 40, -10], [-14, 34, 2], [12, 35, 2], [36, 40, -8], [50, 48, -36]], 6.4, "vein", { hidden: true }) },
      { ...vessel("cord", ["the cord", "脐带"], "funis", wave([[-20, 14, -52], [-10, 6, -30], [6, -4, -12], [22, -18, 2], [42, -30, 8], [70, -44, 10]], 2, 6), 6.2, "vein", { hidden: true }) },
    ],
    slits: [
      { id: "low-cut", name: n("across the lower segment, 2 cm above the edge of the placenta", "子宫下段横切口（胎盘上缘上方2 cm）"), path: LINE, out: [0, -0.1, 1], depth: 6, max: 60, in: ["womb"], spring: 0.22, thread: "vicryl" },
      { id: "rupture", name: n("the membranes", "胎膜"), path: LINE.slice(1, 5).map(([x, y, z]): V3 => [x * 0.8, y + 2, z - 3]), out: [0, -0.1, 1], depth: 4.5, max: 46, in: ["membranes"], spring: 0.18 },
      { id: "second", name: n("a second layer over the first", "浆肌层加固缝合"), path: LINE.map(([x, y, z]): V3 => [x * 0.94, y + 1, z + 1]), out: [0, -0.1, 1], depth: 1.4, max: 1, in: ["womb"], thread: "vicryl" },
    ],
    regions: { ...stuck.region },
    margins: [{ id: "baby", in: "head", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-6, 14, -50]], name: n("the baby", "新生儿") }],
    props: [...f.gear],
    spots: { under: [0, 6, -24], neck: [0, 36, 4], fundus: [30, 40, -14], fundus2: [-30, 40, -14], segment: [0, 14, -14], squeeze: [0, 34, -12], bleed: [10, -26, -22], liquor: [0, -30, -20] },
    lo: [-104, -78, -100], hi: [104, 74, 6], breathes: [0, -0.2, 0.9], fluid: { ml: 0, color: [0.36, 0.35, 0.28] }, basin: (x, y, z) => y < -12 && y > -60 && Math.abs(x) < 78 && z < -14,
  };
};

/* ---------------- inside the womb ---------------- */
const E: V3 = [0, 14, -64], ER: V3 = [90, 76, 56], EGG = ellipsoid(E, ER);
/** The back wall: how deep it lies. */
const back = (x: number, y: number): number => E[2] - ER[2] * Math.sqrt(Math.max(0.03, 1 - ((x - E[0]) / ER[0]) ** 2 - ((y - E[1]) / ER[1]) ** 2));
const OS: V3 = [0, -38, -100];
function cavity(): FieldSpec {
  const f = opened({ w: 192, h: 132, e: 2.3, size: 130, see: 138, fat: 22, target: [0, -2, -40], blades: [[-90, 78, 34], [90, 60, 24]], packs: [[20, 70], [110, 160]] });
  const thick = (y: number): number => 4 + 6 * smooth(-10, 40, y), mouth: Sdf = (x, y, z) => (Math.hypot(x / 66, (y + 2) / 39) - 1) * 34 + 0.06 * (z + 30);
  const room: Sdf = (x, y, z) => Math.max(EGG(x, y, z), OUTER(x, y, z) + thick(y)), shell = rough((x, y, z) => Math.max(OUTER(x, y, z), -room(x, y, z)), 0.9, 12, 3), hole = rough(ellipsoid(OS, [9, 6, 26]), 1, 7, 3), womb = cut(shell, union((x, y, z) => Math.max(mouth(x, y, z), -40 - z), hole), 3), lip = torus([OS[0], OS[1], back(OS[0], OS[1]) + 5], [0, 0.5, 1], 13, 5.5);
  const disc: Sdf = (x, y) => (Math.hypot(x / 60, (y + 9) / 41) - 1) * 41 + 4 * noise3(x * 0.06, y * 0.06, 2);
  const plac: Sdf = (x, y, z) => { const e = disc(x, y, z), h = 25 * smooth(2, -16, e) * (0.88 + 0.12 * Math.cos(x * 0.05)), b = Math.max(e * 0.8, z - (back(x, y) + 1.2 + h), back(x, y) - 2 - z); return b > 7 ? b : b + 1.8 * Math.abs(noise3(x / 13, y / 13, 4)) - 1.2 + 0.8 * fbm3(x / 6, y / 6, z / 6, 2); };
  const face = (x: number, y: number, up: number): V3 => { const e = disc(x, y, 0); return [x, y, back(x, y) + 0.8 + 25 * smooth(2, -16, e) * (0.88 + 0.12 * Math.cos(x * 0.05)) + up]; };
  const body = blend(3, womb, both(lip, (x, y, z) => -(z - back(x, y) + 4)));
  const free: Sdf = (x, y) => 18 - x + 4 * Math.sin(y * 0.12), rest: Sdf = (x, y) => x - 18 - 4 * Math.sin(y * 0.12);
  // two rolls of gauze, laid in folds from side to side
  const folds = (y0: number, y1: number, lift: number): Sdf => (x, y, z) => { const b = back(x, y), lat = Math.abs(x) - 58 - 5 * Math.sin(y * 0.4); return Math.max(lat, y0 - y, y - y1, b + lift - z, z - b - lift - 17 - 4.5 * Math.abs(Math.sin(y * 0.30 + 0.7 * Math.sin(x * 0.045))) - 2 * noise3(x * 0.12, y * 0.12, 3), mouth(x, y, -40) + 2) * 0.8; };
  const g1 = folds(-46, 6, 1), g2 = folds(-40, 38, 15);
  const row = (id: string, y: number, sd: number): SlitSpec => ({ id, name: n("the bed of the placenta, figure-of-eight stitches", "胎盘剥离面“8”字缝合"), path: [-40, -22, 0, 22, 40].map((x): V3 => [x, y + 2.5 * Math.sin(x * 0.09 + sd), back(x, y) + 8]), out: [0, 0, 1], depth: 1.6, max: 3.4, in: ["womb"], thread: "vicryl", open: true });
  return {
    ...f,
    volumes: [
      f.wall,
      { id: "womb", name: n("the womb, open", "切开的子宫"), solid: body, lo: [-104, -78, -132], hi: [104, 90, -10], h: 1.95, moves: 0.6, critical: false, layers: [{ kind: "ductLining", in: (x, y, z) => lip(x, y, z) - 1.5 + 0 * z }, { kind: "decidua", in: (x, y, z) => room(x, y, z) - 2.4 }, { kind: "decidua", in: (x, y, z) => mouth(x, y, z) - 5 }, { kind: "gravid" }] },
      { id: "placenta", name: n("the placenta", "胎盘"), solid: cut(plac, grow(shell, 0.2)), lo: [-70, -58, -126], hi: [70, 40, -74], h: 1.6, moves: 0.5, layers: [{ kind: "amnion", in: (x, y, z) => Math.max(disc(x, y, z) + 9 + 5 * fbm3(x / 11, y / 11, 1, 2), back(x, y) + 13 - z) }, { kind: "placenta" }] },
      { id: "gauze", name: n("the gauze", "纱布"), solid: () => 9, lo: [-68, -52, -124], hi: [68, 44, -56], h: 1.9, hidden: true, layers: [{ kind: "gauzy" }] },
    ],
    tubes: [
      { ...vessel("stump", ["the stump of the cord", "脐带残端"], "funis", [face(-14, -8, -3), face(-13, -8, 5), face(-9, -5, 14), face(0, 1, 19), face(9, 3, 17)], 5.6, "vein") },
      ...([[[-14, -8], [-26, -2], [-36, 6], [-44, 4]], [[-14, -8], [-22, -18], [-34, -22], [-42, -30]], [[-14, -8], [-10, 6], [-14, 16], [-10, 22]], [[-14, -8], [-6, -20], [2, -28], [4, -34]], [[-14, -8], [0, -4], [8, 4], [13, 2]], [[-26, -2], [-30, -10], [-42, -10], [-48, -12]], [[-10, 6], [0, 12], [6, 18], [8, 22]]] as [number, number][][]).map((q, i) => vessel(`chor${i}`, ["a vessel on the face of the placenta", "胎盘胎儿面血管"], i % 2 ? "trunk" : "caval", wave(q.map(([x, y]) => face(x, y, 2.2)), 0.8, i), (u) => 1.9 * (1 - 0.6 * u), "vein")),
    ],
    slits: [row("bedA", -4, 1), row("bedB", -22, 3), { id: "cervix", name: n("the neck of the womb, lifted by a stitch over its open vessels", "宫颈提拉缝合，关闭宫颈旁开放血管"), path: [[-17, -31, -70], [-9, -27, -70], [0, -25.5, -70], [9, -27, -70], [17, -31, -70]], out: [0, 0.2, 1], depth: 1.4, max: 2.4, in: ["womb"], thread: "vicryl", open: true }],
    regions: { rollA: { in: "gauze", region: g1, lo: [-66, -50, -122], hi: [66, 10, -72], name: n("the first gauze roll, from the bottom up", "第一卷纱布（自下而上）") }, rollB: { in: "gauze", region: g2, lo: [-66, -44, -112], hi: [66, 42, -58], name: n("the second gauze roll", "第二卷纱布") } },
    margins: [
      { id: "loose", in: "placenta", region: free, lo: [8, -56, -124], hi: [34, 38, -72], width: 2, name: n("the third of the placenta that has come away", "已自行剥离的约三分之一胎盘") },
      { id: "tight", in: "placenta", region: (x, y, z) => Math.max(rest(x, y, z), 0.5 * (disc(x, y, z) - 6)), lo: [-68, -56, -124], hi: [30, 38, -90], along: Array.from({ length: 58 }, (_, i): V3 => { const a = (i / 58) * 2 * Math.PI, r = 0.9 - 0.42 * (i % 3) * 0.5, x = clamp(-14 + Math.cos(a) * 44 * r, -56, 16), y = -9 + Math.sin(a) * 38 * r; return [x, y, back(x, y) + 2.4 + 22 * smooth(1, 0.62, r + 0.1) * (i % 3 ? 1 : 0.2)]; }), width: 2.6, name: n("the rest of the placenta, stuck to the back wall", "与子宫后壁粘连的胎盘") },
    ],
    props: [
      ...f.gear, ...([[-40, 33, 24], [0, 39, 90], [40, 33, 156], [-34, -36, -40], [34, -36, 220]] as V3[]).map(([x, y, a], i) => ({ id: `ga${i}`, name: n("a Green-Armytage clamp on the edge of the womb", "子宫切缘的Green-Armytage钳"), model: "edge-clamp", at: [x, y, -13 - Math.abs(x) * 0.09] as V3, dir: [Math.cos((a * Math.PI) / 180) * -0.7, Math.sin((a * Math.PI) / 180) * 0.7, 0.7] as V3, up: [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180), 0] as V3, size: 9, shown: true })),
    ],
    spots: { third: [38, -8, -92], stuckEdge: [-6, -6, back(-6, -6) + 24], bed: [0, -12, back(0, -12) + 1], oozeA: [-24, -26, back(-24, -26) + 1], oozeB: [18, -4, back(18, -4) + 1], os: [0, -26, -92], pack: [0, 0, -78], front: [0, -38, -26], bleed: [-10, -14, back(-10, -14)] },
    lo: [-98, -72, -130], hi: [98, 72, 2], breathes: [0, -0.2, 0.8], fluid: { ml: 0, color: [0.2, 0.03, 0.03] }, basin: (x, y, z) => EGG(x, y, z) < 0 && z < -60,
  };
}

/* ---------------- the balloon, on the screen ---------------- */
const ROUTE: V3[] = [[-66, -128, -10], [-52, -92, -16], [-30, -58, -26], [-7, -34, -34], [-1, -8, -36], [1, 40, -38]];
const screen = (): FieldSpec => {
  const bone = lowSkeleton(), lo: V3 = [-124, -152, -104], hi: V3 = [124, 118, 58], v = (id: string, solid: Sdf, kind: string, mu: number, h: number, name: [string, string]): VolSpec => ({ id, name: n(...name), solid, lo, hi, h, moves: 0, xray: true, layers: [{ kind }], mu });
  return {
    view: "xray", size: 176, camera: { at: [0, -20, 620], target: [0, -20, -30], up: [0, 1, 0], fov: 20 },
    volumes: [v("body", ellipsoid([0, -10, -20], [150, 260, 76]), "muscle", 0.0062, 5, ["the belly", "腹部"]), v("bone", bone.shell, "bone", 0.062, 2.2, ["the spine and pelvis", "脊柱与骨盆"]), v("marrow", bone.core, "bone", 0.0085, 4, ["the spine and pelvis", "脊柱与骨盆"]), v("plates", bone.plates, "bone", 0.027, 2.8, ["the spine and pelvis", "脊柱与骨盆"])],
    tubes: [vessel("aortaX", ["the aorta below the kidneys", "肾下腹主动脉"], "artery", [[3, 112, -40], [3, 60, -39], [2, 8, -36], [-2, -26, -34]], 9, "artery", { lumen: true, moves: 0 })],
    props: [passed("shaftX", ["the balloon catheter", "球囊导管"], "balloon-shaft", ROUTE, 1, { shown: true }), { ...balloon("balloon", ["the balloon in the aorta, below the kidneys and above its fork", "腹主动脉球囊（肾动脉下方、分叉上方）"], 17, 40, [1, 14, -37], [0.02, 1, -0.03], 1, { waist: 0, x: 0.9 }), shown: true }],
    spots: { balloon: [0, 14, -36], fork: [-3, -30, -34] }, lo, hi,
  };
};
const skin = (): FieldSpec => { const line = (k: number): [number, number] => [k * 60, -104 + 6 * (k * k) * 1.1]; return abdomen({ path: [-0.84, -0.56, -0.28, 0, 0.28, 0.56, 0.84].map(line), name: ["the lower abdominal wound along the old scar, 10 cm", "下腹原瘢痕处切口（长10 cm）"], scars: [[-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map(line)], target: [0, -66], w: 270, h: 200, size: 160, see: 156, bulge: 46, fat: 20, max: 44, thread: "nylon" }); };

const ring = (t: Theatre, id: string): void => { const v = t.field.vols.get(id); if (v) v.hidden = true; t.field.epoch++; t.field.blood.touch(); };
/** The assistant keeps the place dry while the stitches slow the oozing. */
const dab = (t: Theatre, k: number): void => { const b = t.field.blood; for (const s of b.sources) s.open *= k; b.pool = b.poolBlood = 0; };
const weep = (t: Theatre, k: number): void => { const f = t.field; for (const [i, id] of (["bed", "oozeA", "oozeB"] as const).entries()) f.blood.open(`bed-${i}`, f.spot(id), "vein", k * (4 - i)); f.blood.pool += 10 * k; f.blood.poolBlood += 9 * k; };

op({
  num: 10, field, also: { skin, cavity, screen },
  steps: {
    entry: [
      ...goIn(n("Open 10 cm of the old scar", "沿原瘢痕切开10 cm")),
      { do: "eat", in: "main", region: "stuck", tool: "scissors", share: 0.58, say: n("Free the bladder from the lower segment, sharp and blunt, keeping on the womb", "锐性加钝性分离膀胱与子宫下段粘连，贴近子宫面"), then: (t) => { t.field.vols.get("bladder")!.poseGoal = [0, -15, -5]; t.field.show("low"); t.body.lose(80); } },
      ...tieCut("low", 0.2, 0.75, { say: n("Tie the bleeding vein on both sides with 1-0 absorbable", "以1-0可吸收线结扎出血点") }), { do: "seal" },
    ],
    hysterotomy: [
      { do: "cut", slit: "low-cut", say: n("Cut across the lower segment, 2 cm above the edge of the placenta. It is thin: go gently", "于胎盘上缘上方2 cm横行切开子宫下段，肌层菲薄，轻柔切开"), then: (t) => t.body.lose(120) },
      { do: "cut", slit: "rupture", tool: "microblade", say: n("Nick the membranes", "切开胎膜"), then: (t) => { t.field.blood.pool += 200; } }, { do: "dry", say: n("Suck away the liquor: 400 mL, clear", "吸净羊水：清亮，400 mL") }, { do: "open", slit: "low-cut", say: n("Widen the cut with two fingers", "以手指钝性扩大子宫切口"), then: (t) => { ring(t, "membranes"); for (const id of ["v4", "low", "v2", "v3"]) t.field.show(id, false); } },
    ],
    delivery: [
      { do: "hold", at: "under", tool: "hand", s: 2.6, of: n("the head: slip a hand beneath and lift it out, the back of the head leading", "胎头：手伸入胎头下方，枕部朝前缓慢托出"), then: (t) => { const f = t.field; f.vols.get("head")!.poseGoal = [0, 0, 40]; f.show("funis"); } },
      { do: "hold", at: "neck", tool: "hand", s: 2, of: n("the loop of cord round the neck: slip it over the head", "绕颈一周的脐带：自胎头滑脱"), then: (t) => t.field.show("funis", false) },
      { do: "take", margin: "baby", tool: "hand", first: (t) => { const q = t.pieceOf("baby"); q.move = [0, 0, 40]; q.goal = [0, 0, 40]; }, say: n("Bring the baby out: a girl, 2630 g", "娩出胎儿：女婴，2630 g"), then: (t) => { t.field.show("cord"); t.body.add({ id: "birth", co: 1.08, svr: 0.94, on: 10, last: 60, off: 60 }); t.body.lose(120); } },
      ...tieCut("cord", 0.34, 0.6, { kind: "clip", say: n("Clamp the cord in two places. She is handed over: Apgar 10, 10, 10", "两处钳夹脐带；新生儿交儿科团队，Apgar评分10-10-10") }),
    ],
    uterotonics: [
      { do: "inject", spots: ["fundus"], ml: 1, swell: 0.7, tool: "oxytocin", say: n("Oxytocin 10 U into the muscle of the womb", "子宫肌层注射缩宫素10 U") }, { do: "inject", spots: ["fundus2"], ml: 1, swell: 0.7, tool: "carboprost", say: n("Carboprost 250 μg into the muscle", "子宫肌层注射卡前列素氨丁三醇250 μg"), then: (t) => { t.field.wheals.length = 0; t.body.add({ id: "oxytocin", svr: 0.9, hr: 1.08, on: 12, last: 60, off: 90 }); } },
      { do: "inflate", in: "screen", prop: "balloon", label: n("Saline in the aortic balloon", "腹主动脉球囊注水量"), unit: "mL", ok: [7, 9], max: 14, s: 2.6, first: (t) => { const q = t.field.props.get("balloon")!; q.phase = q.goalPhase = 0; t.field.tubes.get("aortaX")!.dye = 0.35; }, say: n("Hold to fill the aortic balloon, and stop in the green", "按住充盈腹主动脉球囊，到绿色区即停"), then: (t) => { t.body.add({ id: "balloon", svr: 1.22, on: 4, last: Infinity, off: 8 }); } },
    ],
    // The report's team freed the rest of the placenta by hand. That act stays in its record: here it is neither asked for nor scored.
    "separation-watch": [
      { do: "hold", in: "cavity", at: "third", tool: "hand", s: 3, of: n("the womb: a still hand, no pull on the cord, and see what comes away by itself", "子宫：手放稳，不牵拉脐带，观察胎盘能否自行剥离"), reads: { label: n("Minutes watched", "观察时间"), from: 0, to: 5, unit: "min", digits: 0 } },
      { do: "look", spots: ["third", "stuckEdge"], s: 0.9, say: n("About a third has come away by itself. The rest is stuck fast to the lower back wall: leave it alone", "约三分之一胎盘已自行剥离；其余与子宫后下壁致密粘连：不要去剥") },
    ],
    "haemorrhage-call": [
      { do: "hold", at: "third", tool: "hand", s: 1.4, of: n("the womb: hand still, nothing peeled or pulled", "子宫：停手，不剥离、不牵拉") },
      { do: "press", label: n("Say stop, activate the haemorrhage protocol with tranexamic acid, and call the whole team", "宣布停止剥离，启动产科大出血流程并给氨甲环酸，呼叫多学科团队"), cue: "alarm", say: n("Stop here. The stuck part stays where it is while the team comes", "就此停手。在团队到位前，粘连部分原位保留") },
      // the stuck placenta is still in the field; nothing moves until this break is read and acknowledged
      { do: "note", label: n("I have read this: go on", "我已阅读：继续"), say: n("What you see now is where your part ends: the stuck placenta is left alone, and freeing it by hand is not asked of you and earns nothing. In the report the team went on to remove the rest by hand. That is kept for looking back, not recommended and not scored. From here the scene jumps to what the report records next: the placenta is out, and the bed it leaves pours blood.", "你眼前的画面就是你该停下的位置：粘连胎盘原位保留，徒手剥离不作要求，也不计分。原报告中，团队随后徒手剥离了其余胎盘；该做法仅供回顾，不作推荐，也不计分。此处场景跳转至原报告的后续记录：胎盘已取出，剥离面活动性出血。"), then: (t) => {
        // the simulation picks up where the record does: placenta out, a rough bed that bleeds
        for (const id of ["loose", "tight"]) { t.pieceOf(id); t.toss(id); }
        for (const id of ["stump", ...[0, 1, 2, 3, 4, 5, 6].map((i) => `chor${i}`)]) t.field.show(id, false);
        weep(t, 1); t.body.lose(450);
      } },
      { do: "dry", say: n("The bed the placenta left pours blood: suck it dry", "胎盘剥离面活动性出血：吸净积血") },
    ],
    "bed-sutures": [
      { do: "stitch", slit: "bedA", n: 3, first: (t) => dab(t, 0.4), say: n("Figure-of-eight stitches of 1-0 absorbable across the bed: the first three", "1-0可吸收线“8”字缝合胎盘剥离面：前三针"), then: (t) => { dab(t, 0.5); } }, { do: "stitch", slit: "bedB", n: 3, say: n("Three more, six in all", "再缝三针，共六针"), then: (t) => { dab(t, 0.4); } },
      { do: "stitch", slit: "cervix", n: 3 }, { do: "look", spots: ["oozeA", "oozeB"], s: 0.9, say: n("The womb is firmer, but two small vessels in the bed still ooze", "子宫收缩好转，但后壁剥离面仍有两处小血管渗血"), then: (t) => t.body.lose(120) },
    ],
    packing: [
      { do: "pack", region: "rollA", layer: 0, first: (t) => t.field.show("gauze") }, { do: "pack", region: "rollB", layer: 0 },
      { do: "hold", at: "pack", tool: "hand", s: 4, of: n("the pack: wait ten minutes and watch the loss", "填塞纱布：观察10分钟，注意出血量"), reads: { label: n("Loss so far", "累计出血量"), from: 890, to: 1300, unit: "mL", digits: 0 }, then: (t) => { t.body.lose(410); t.body.add({ id: "unstable", svr: 0.92, on: 10, last: 40, off: 40 }); } },
    ],
    transfusion: [
      { do: "press", label: n("Call the level-3 haemorrhage alert and start the massive transfusion protocol", "启动三级出血预警与大量输血方案"), cue: "alarm" },
      { do: "dial", label: n("red cells asked for now, with 400 mL of plasma", "立即输注红细胞（同时血浆400 mL）"), unit: "U", min: 0, max: 10, step: 1, start: 0, ok: [4, 4], on: (t, v) => { if (v === 4) t.body.effects.some((e) => e.id === "unit") || (t.body.add({ id: "unit", on: 1, last: Infinity, off: 1 }), t.body.give(1200, true)); } },
      { do: "hold", in: "main", at: "squeeze", tool: "hand", s: 3, of: n("the womb between both hands while the blood goes in", "双手按压子宫，同时快速输血"), first: (t) => { for (const id of ["cord"]) t.field.show(id, false); } },
      { do: "dial", in: "screen", label: n("minutes with the balloon up before each release", "球囊每次阻断后放松的间隔"), unit: "min", min: 5, max: 90, step: 5, start: 60, ok: [30, 30] }, { do: "hold", at: "balloon", tool: "inflator", s: 2, of: n("the balloon: let it down, and have the foot pulses felt", "球囊：回抽放松，并确认足背动脉搏动"), then: (t) => { t.field.props.get("balloon")!.goalPhase = 0.05; t.body.end("balloon"); } },
    ],
    closure: [
      { do: "look", in: "cavity", spots: ["front", "pack"], s: 0.9, say: n("Look again: the front wall is thin and soft, about 0.3 cm, and the bed oozes all over. More stitches could tear it: embolisation will follow", "再评估：前壁下段菲薄约0.3 cm、质软，后壁剥离面弥漫渗血；继续局部缝合有坏死穿孔风险，决定二期栓塞") },
      { do: "stitch", in: "main", slit: "low-cut", n: 9, say: n("Close the womb", "缝合子宫切口") }, { do: "stitch", slit: "second", n: 6 }, { do: "dry" }, { do: "press", label: n("Swabs, needles and instruments: count correct. Two gauze rolls stay in the womb, written down and told to the next team", "纱布、缝针、器械清点无误；宫腔内留置纱卷2根，已记录并交班"), cue: "tick" }, ...goOut(9).slice(1),
    ],
  },
  hazards: { "balloon-continuous": { notes: ["setting"] } },
  synthetic: [
    "the womb, its veins, the bladder scar and the placenta as modelled: only that the bladder was densely stuck, the vessels engorged and the placenta over the neck of the womb is recorded",
    "the placenta watched for five minutes, and the stop with the call to the team: the record gives no time, and its team went on to free the rest by hand; that is told, not done here or scored",
    "one vein between bladder and womb, tied and cut, to stand for the bleeding points",
    "the opening widened with the fingers, and the clamps on its edges",
    "how the cord is slipped over the head, clamped and cut",
    "saline in the aortic balloon (7 to 9 mL) and its place on the screen; it is drawn from in front",
    "where on the bed the six stitches lie, and the course of the lifting stitch",
    "blood lost before the packing, about 890 mL, shared out over the steps; only the 1300 mL after it is recorded",
    "the womb squeezed between both hands while blood is given",
    "the old scar drawn as running across, two fingers above the pubis: the record gives only that it is on the lower abdomen",
    "two layers of stitches in the womb, and closure of the belly in small bites",
    "the ureteric stents put in beforehand are not shown",
    "tranexamic acid named with the haemorrhage call: the record does not say whether it was given",
    "the final count, with the two gauze rolls left in the womb written down",
  ],
});
