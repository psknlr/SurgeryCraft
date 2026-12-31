/** 129 · A giant cyst in front of the sacrum, taken out from above and below: belly opened, left ureter found, the rectum drawn off the cyst and the cyst freed outside its capsule, a presacral vein pressed and stitched, then a curved cut beside the anus, the cyst emptied of its paste, followed up to the space made from above and drawn out whole. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { add, clamp, norm, smooth, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, join, put } from "../view/shape.ts";
import { MATS, type Mat } from "../view/instruments.ts";
import { colonVol, grid, large, perineum, ripe } from "../fields/bowel.ts";
import { apron, laid, land, patches, wave } from "../fields/lap.ts";
import { froth, lay, mop } from "../fields/lap2.ts";
import { abdomen, backwall, goIn, goOut, lump, opened, packAt } from "../fields/organs.ts";
import { n, op } from "./book.ts";

addTissue("tailgut-wall", "cyst", { a: [0.43, 0.285, 0.225], b: [0.565, 0.42, 0.335], c: [0.44, 0.035, 0.05], under: [0.70, 0.48, 0.34], thin: 0.6, size: 16, vessels: 1, sheet: 34, relief: [0.05, 0.03, 0.01], rough: 0.24, wet: 1, kPa: 30, ooze: 0.8 });
addTissue("tailgut-paste", "pus", { a: [0.50, 0.42, 0.285], b: [0.63, 0.56, 0.42], c: [0.5, 0.36, 0.2], under: [0.7, 0.58, 0.4], size: 2.6, vessels: 0, relief: [0.16, 0.16, 0.08], rough: 0.55, wet: 0.7, kPa: 2, ooze: 0 });
Object.assign(MATS, { "tailgut-curd": { c: [0.55, 0.47, 0.335], metal: 0, rough: 0.6, coat: 0.35 } });
/** Paste welling out of a hole: S across; it heaps up with the phase. */
addProp("tailgut-ooze", (S, _a, k) => ({ parts: [{ s: join(...Array.from({ length: Math.round(6 + 20 * clamp(k, 0, 1)) }, (_, i) => { const a = i * 2.4, r = S * 0.05 * Math.sqrt(i) * (1 + 0.3 * noise3(i, 1, 1)); return put(ball(S * (0.15 + 0.05 * noise3(i * 1.7, 2, 3)), 10), [Math.cos(a) * r, Math.sin(a) * r * 0.9 - i * S * 0.012, S * (0.18 - 0.011 * i) + S * 0.04 * noise3(i, 3, 2)], [i, i * 2, 0], [1.1, 0.85, 0.7]); })), m: "tailgut-curd" as Mat }], live: 0.1 }));

/* ---------------- from above ---------------- */
const CYST: V3 = [-8, -44, -64], R: V3 = [40, 41, 25];
const SAC = rough(blend(9, ellipsoid(CYST, R), ellipsoid(add(CYST, [20, 22, 5]), [23, 20, 20]), ellipsoid(add(CYST, [-20, -14, 6]), [22, 24, 20])), 1.2, 17, 4);
const BOWEL: V3[] = [[128, 56, -62], [104, 28, -50], [76, 10, -40], [46, 6, -30], [18, -6, -24], [2, -26, -24], [-4, -52, -28], [-4, -84, -44], [-2, -112, -70]];
const AA: V3[] = [[8, 120, -80], [8, 60, -79], [5, 22, -78]], RA: V3[] = [[5, 22, -78], [-14, 2, -77], [-42, -26, -82], [-72, -60, -90], [-98, -96, -98]], LA: V3[] = [[5, 22, -78], [26, 4, -79], [52, -22, -84], [82, -56, -90], [106, -92, -98]];
const RV: V3[] = [[-20, 120, -86], [-18, 30, -86], [-30, 0, -88], [-56, -32, -92], [-86, -70, -98]], LV: V3[] = [[-16, 14, -90], [20, -8, -90], [54, -36, -94], [88, -74, -100]];
const URETER: V3[] = wave([[66, 120, -76], [62, 66, -74], [56, 26, -74], [50, -2, -72], [52, -36, -76], [58, -70, -82], [54, -108, -86]], 1.2, 4), RURETER: V3[] = [[-68, 120, -80], [-62, 60, -80], [-54, 14, -80], [-56, -30, -84], [-66, -70, -90]];
const POINT: V3 = [16, 4, -78];
const REST: V3 = [26, 3, 9];
function field(): FieldSpec {
  const f = opened({ w: 214, h: 188, size: 172, see: 186, tilt: -0.28, target: [2, -22, -50], fat: 24, packs: [[18, 162]], blades: [[182, 46, 44], [-2, 46, 44], [-90, 54, 40]] });
  const back = backwall({ z: -96, w: 252, h: 234, kidneys: false, seed: 5, rise: 40, under: [{ along: AA, r: 9, kind: "arteryVeil" }, { along: [...RA].reverse().concat(LA.slice(1)), r: 5.6, kind: "arteryVeil" }, { along: [...RV].reverse(), r: 7, kind: "veinVeil" }, { along: LV, r: 7, kind: "veinVeil" }, { along: RURETER, r: 1.9, kind: "ligament" }], bare: rough(ellipsoid(add(CYST, [0, 0, -26]), [44, 46, 24]), 4, 9, 2) });
  const g = large(BOWEL, (u) => 16 - 2 * smooth(0.5, 0.75, u), { seed: 7, rectum: 0.62, tags: 9 }), G = grid(g.solid, [-34, -112, -92], [128, 74, 6], 2.6), S = grid(SAC, [-66, -100, -100], [54, 16, -20], 2.4), B = grid(back.solid, [-124, -114, -112], [124, 114, -40], 3.4);
  const womb = rough(blend(12, ellipsoid([4, -108, -52], [31, 22, 25]), ellipsoid([4, -92, -76], [17, 16, 18])), 1.1, 16, 5);
  // the fat behind the rectum, and the sheets of peritoneum on both sides
  const meso = rough(cut(cut(tube(BOWEL.slice(3, 9).map((q): V3 => [q[0] + 3, q[1] - 3, q[2] - 10]), (u) => 15 - 5 * u), grow(G, -1.2)), grow(S, 0.5)), 1, 9, 6);
  const leafAt = (x: number, y: number): number => { const t = clamp((x - 18) / 66, 0, 1.3); return -40 * (1 - t) - 74 * t + 7 * Math.sin(Math.PI * t) - 0.05 * Math.max(0, -y - 20) * 6 * (1 - t) + 1.8 * noise3(x / 15, y / 15, 3); }, leaf = cut(cut((x, y, z) => { const e = Math.max(14 - x + 4 * noise3(y / 9, 2, 2), x - 104, -98 - y, y - (x < 46 ? 4 : x < 104 ? 4 + (x - 46) * 0.4 : 30)), d = Math.abs(z - leafAt(x, y)); return e > 5 || d > 12 ? Math.max(e, d * 0.5) : Math.max((d - 1.7 - 0.9 * Math.abs(fbm3(x / 8, y / 8, 2, 2))) * 0.75, e); }, grow(G, -1.4)), union(grow(B, 0), grow(S, 0.4)));
  const inside: Sdf = (x, y, z) => 1.2 - B(x, y, z), glue = (s: Sdf): Sdf => cut(cut(both(s, inside), union(grow(S, 0.35), grow(womb, 0.4))), union(grow(G, 0.4), tube(URETER, 3.2)));
  const near: Sdf = (x, y, z) => S(x, y, z) - 9, front = glue(rough((x, y, z) => Math.max(S(x, y, z) - 2.6 - 1.1 * noise3(x / 11, y / 11, 8), -60 - z), 0.5, 5, 6)), dense = glue(rough((x, y, z) => Math.max(near(x, y, z) + 1, z + 57, -y - 78), 1.4, 6, 8));
  const vols: VolSpec[] = [
    f.wall, back,
    { id: "cyst", name: n("the cyst in front of the sacrum", "骶前囊肿"), solid: SAC, lo: [-62, -96, -98], hi: [50, 12, -26], h: 1.7, moves: 0.4, critical: true, still: true, layers: [{ kind: "tailgut-wall", to: 2.6 }, { kind: "tailgut-paste" }] },
    { ...colonVol("rectum", ["the sigmoid colon and rectum", "乙状结肠与直肠"], g, 2), lo: [-30, -110, -92], hi: [124, 80, 4], moves: 0.8, still: true },
    { id: "meso", name: n("the fat behind the rectum", "直肠系膜"), solid: meso, lo: [-26, -110, -92], hi: [72, 26, -18], h: 2, moves: 0.7, critical: true, still: true, layers: [{ kind: "bowel-envelope", to: 2.4 }, { kind: "bowel-tag" }] },
    { id: "womb", name: n("the womb, held forwards", "向前牵开的子宫"), solid: womb, lo: [-34, -110, -98], hi: [42, -72, -20], h: 1.9, critical: true, still: true, layers: [{ kind: "womb" }] },
    { id: "leaf", name: n("the peritoneum to the left of the sigmoid", "乙状结肠左侧腹膜"), solid: leaf, lo: [10, -98, -88], hi: [108, 36, -26], h: 1.8, layers: [{ kind: "fatVeil", in: patches(17, 0.1, 5) }, { kind: "thinPeritoneum" }] },
    { id: "root", name: n("the mesentery of the sigmoid", "乙状结肠系膜"), solid: cut(apron([[4, 74, -62], [6, 44, -64], [4, 20, -62], [2, 0, -54]], [[118, 58, -58], [92, 28, -46], [58, 12, -36], [24, 0, -28]], 3.4, 9), union(grow(G, -1), grow(S, 0.5))), lo: [-4, -8, -80], hi: [122, 82, -16], h: 2.1, moves: 0.7, critical: true, still: true, layers: [{ kind: "bowel-meso" }] },
    { id: "front", name: n("the loose tissue between rectum and cyst", "直肠与囊肿间疏松组织"), solid: front, lo: [-74, -108, -60], hi: [64, 26, -22], h: 1.9, loose: true, still: true, layers: [{ kind: "fatVeil", in: patches(15, 0.13, 12) }, { kind: "thinPeritoneum" }] },
    { id: "dense", name: n("the dense adhesions between cyst and sacrum", "囊肿与骶前筋膜间致密粘连"), solid: dense, lo: [-74, -82, -98], hi: [64, 26, -54], h: 1.9, still: true, layers: [{ kind: "scarred" }] },
    { id: "small", name: n("the small bowel, behind its pack", "纱垫后方小肠"), solid: rough(tube([[-108, 66, -52], [-66, 82, -44], [-20, 74, -46], [26, 90, -42], [72, 82, -46], [112, 98, -50]], 17), 1, 16, 2), lo: [-126, 40, -76], hi: [126, 118, -18], h: 2.8, critical: true, layers: [{ kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
    { id: "omentum", name: n("the omentum", "大网膜"), solid: apron([[-80, 100, -22], [-20, 96, -14], [40, 98, -16], [96, 104, -26]], [[-76, 44, -26], [-20, 30, -16], [36, 40, -16], [90, 52, -28]], 3, 6), lo: [-96, 20, -44], hi: [108, 112, 4], h: 2.4, layers: [{ kind: "caul" }] },
    { id: "closed", name: n("the floor of the pelvis, its peritoneum to be closed", "待关闭的盆底腹膜"), solid: (x, y, z) => Math.max((Math.abs(z + 60 - 0.10 * y - 0.0046 * x * x - 1.5 * noise3(x / 16, y / 16, 4)) - 2.1) * 0.8, Math.hypot((x + 4) / 84, (y + 40) / 62) * 60 - 60 - 5 * noise3(x / 14, y / 14, 8), B(x, y, z) * -1 - 2), lo: [-90, -100, -82], hi: [84, 26, -26], h: 1.9, hidden: true, layers: [{ kind: "fatVeil", in: patches(16, 0.16, 8) }, { kind: "thinPeritoneum" }] },
  ];
  const reg = (id: string, i: string, region: Sdf, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: vols.find((v) => v.id === i)!.id, region, lo: vols.find((v) => v.id === i)!.lo, hi: vols.find((v) => v.id === i)!.hi, name: n(...name) } });
  const SEAM: V3[] = [[-6, 2], [-3, -14], [-6, -32], [-2, -50], [-6, -68]].map(([x, y]): V3 => [x, y, -40]);
  return {
    ...f, volumes: vols,
    tubes: [
      { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: URETER, r: (u) => 2.6 + 0.25 * Math.sin(u * 50), flow: "urine", critical: true },
      { id: "plexus", name: n("a presacral vein", "骶前静脉"), kind: "caval", pts: [[34, 16, -80], [26, 9, -79], POINT, [8, -4, -80], [-2, -16, -84]], r: 2, flow: "vein" },
    ],
    slits: [
      { id: "eight", name: n("the bleeding vein and the fascia round it", "出血点及周围骶前筋膜"), path: [add(POINT, [6, 5, 0]), POINT, add(POINT, [-6, -5, 0])], out: [0.1, 0.25, 1], depth: 1.4, max: 1.4, in: ["back"], thread: "vicryl", spring: 0 },
      { id: "floor", name: n("the peritoneum over the pelvis", "盆底腹膜"), path: SEAM, out: [0, 0.1, 1], depth: 5, max: 16, in: ["closed"], open: true, thread: "vicryl" },
    ],
    regions: {
      ...reg("leaf", "leaf", (x, y) => Math.max(Math.abs(x - 50 + 0.10 * (y + 20)) - 15 - 2 * noise3(y / 9, 1, 2), y - 56, -88 - y), ["the peritoneum along the white line, from the descending colon down to the pelvis", "自降乙交界至腹膜反折的左侧腹膜"]),
      ...reg("front", "front", () => -9, ["the space between rectum and cyst", "直肠后间隙"]),
      ...reg("denseR", "dense", (x, y, z) => Math.max(x - 4, -S(x, y, z) - 9), ["the adhesions on the right and behind, just outside the capsule", "囊肿右侧及后方粘连，紧贴包膜外"]),
      ...reg("denseL", "dense", (x, y, z) => Math.max(4 - x, -S(x, y, z) - 9), ["the adhesions round the bleeding point", "出血点周围粘连"]),
    },
    props: [
      ...f.gear, { ...packAt("up", [0, 74, -14], 204, 62, { bow: 13, seed: 5, shown: false }), name: n("the packs that hold the small bowel up", "推挡小肠的纱垫") },
      { ...packAt("wet", [0, -20, 2], 190, 150, { bow: 9, seed: 9, shown: false }), name: n("wet packs over the wound", "覆盖切口的湿纱垫") },
    ],
    spots: { liver: [-60, 84, -20], fluid: [-46, -70, -60], mass: land(SAC, [-28, -34, 20], [0, 0, -1]), sigmoid: g.at(0.42, 1.6, 1), rectumAt: g.at(0.68, 1.6, 1), ureterAt: URETER[6], ureterLow: URETER[9], bleeding: POINT, bed: [-10, -44, -88], floorAt: [-4, -30, -54] },
    fluid: { ml: 30, color: [0.36, 0.26, 0.17] }, basin: (x, y, z) => z < -40 && (x / 86) ** 2 + ((y + 20) / 80) ** 2 < 1,
  };
}
/* ---------------- from below ---------------- */
const LOW: V3 = [-38, -18, -16], bulge = (x: number, y: number): number => 11 * Math.exp(-(((x + 38) / 25) ** 2) - ((y + 16) / 27) ** 2);
const BAG = rough(blend(8, ellipsoid(LOW, [25, 29, 23]), ellipsoid([-32, -20, -38], [21, 23, 22]), ellipsoid([-22, -20, -62], [18, 19, 18])), 1, 14, 5), LAX = rough(rough(blend(9, ellipsoid([-36, -19, -26], [18, 22, 13]), ellipsoid([-30, -20, -42], [16, 18, 14]), ellipsoid([-22, -21, -62], [14, 16, 14])), 3.4, 9, 3), 1.2, 4, 6);
const MOUTH: V3 = [-40, -26, 5];
function below(): FieldSpec {
  const G = grid(BAG, [-72, -56, -86], [8, 22, 18], 2), L = grid(LAX, [-66, -52, -84], [4, 14, -4], 2);
  const P = perineum({ female: true, size: 126, bump: bulge, deep: 84, minus: grow(union(G, L), 0.5) }), arc = Array.from({ length: 9 }, (_, i): V3 => { const a = ((132 + (i / 8) * 124) * Math.PI) / 180; return P.at(Math.cos(a) * 33 - 1, Math.sin(a) * 33 - 5); });
  const hole = both(sphere(MOUTH, 9), (x, y, z) => -G(x, y, z) - 6), web = cut(froth((x, y, z) => Math.max(G(x, y, z) - 0.3, -(L(x, y, z) - 0.4)), 0.02, [3.6, 3.6, 4], 3), grow(L, 0.4)), RING: V3 = [-14.5, -8, -14];
  const f = P.field;
  f.volumes.push(
    { id: "bag", name: n("the lower part of the cyst", "囊肿下部"), solid: BAG, lo: [-66, -50, -82], hi: [2, 16, 12], h: 1.45, critical: true, still: true, layers: [{ kind: "tailgut-wall", to: 2.6 }, { kind: "tailgut-paste" }] },
    { id: "lax", name: n("the emptied cyst", "减压后塌陷的囊肿"), solid: LAX, lo: [-60, -46, -80], hi: [-2, 8, -8], h: 1.4, hidden: true, critical: true, still: true, layers: [{ kind: "tailgut-wall", to: 3 }, { kind: "tailgut-paste" }] },
    { id: "web", name: n("the tissue holding the capsule", "囊肿包膜周围组织"), solid: web, lo: [-66, -50, -82], hi: [2, 16, 12], h: 1.5, hidden: true, loose: true, layers: [{ kind: "adhesion" }] },
  );
  f.slits = [...f.slits!.filter((s) => s.id === "mouth"), { id: "curve", name: n("the curved cut over the mass, 2 cm from the anal margin", "距肛缘右侧2 cm弧形切口"), path: arc, out: norm([-0.15, 0, 1]), depth: 22, max: 30, in: ["skin"], spring: 0.3, thread: "silk" }];
  f.regions = {
    paste: { in: "bag", region: (x, y, z) => Math.max(G(x, y, z) + 2.4, -58 - z), lo: [-64, -48, -58], hi: [0, 14, 10], name: n("the cheesy paste inside", "囊内豆渣样内容物") },
    web: { in: "web", region: () => -9, lo: [-66, -50, -82], hi: [2, 16, 12], name: n("the capsule, all the way up to the space made from above", "沿包膜分离，直至与腹腔游离面会合") },
  };
  f.margins = [
    { id: "vent", in: "bag", region: hole, lo: add(MOUTH, [-11, -11, -11]), hi: add(MOUTH, [11, 11, 11]), width: 2.2, name: n("a small opening at the lowest point of the cyst", "囊肿最低点小切口") },
    { id: "bit", in: "skin", region: ellipsoid(RING, [6, 9, 9]), lo: add(RING, [-8, -11, -11]), hi: add(RING, [8, 11, 11]), width: 2.4, name: n("the part of the anorectal ring stuck to the cyst", "与囊肿粘连的部分肛直肠环") },
    lump("sac", "lax", [-36, -18, -16], ["the whole cyst", "完整囊肿"]),
  ];
  f.props = [
    { id: "ooze", name: n("the paste welling out", "涌出的豆渣样内容物"), model: "tailgut-ooze", at: add(MOUTH, [0, 0, 2]), dir: norm([-0.2, -0.2, 1]), up: [0, 1, 0], size: 34 },
    { ...packAt("guard", [-74, -34, 8], 36, 78, { bow: 6, seed: 4, shown: false, up: [0.25, 1, 0], dir: [-0.25, 0, 1] }), name: n("a pack that guards the wound", "保护创面的纱垫") },
    laid("drain", ["the drain at the sacrococcygeal region", "骶尾部引流管"], "line", 3, [P.at(-58, -62, 14), P.at(-50, -52, 8), P.at(-42, -40, -4), [-34, -28, -26], [-26, -22, -50], [-18, -18, -72]], { mat: "white", stripe: "blue", holes: 12 }),
  ];
  f.spots = { ...f.spots, capsule: [-40, -20, 6], vent: MOUTH, deep: [-26, -20, -74], ringAt: RING };
  return f;
}
const PATH: [number, number][] = [22, 14, 6, 0, -8, -18, -32, -52, -76, -100].map((y) => [12 * Math.exp(-((Math.abs(y + 1) / 17) ** 2.4)), y]);
function skin(): FieldSpec {
  const s = abdomen({ path: PATH, name: ["the lower midline cut, round the left side of the navel", "下腹正中切口（绕脐左侧）"], target: [0, -38], w: 292, h: 226, max: 56, fat: 22 }), at = (q: [number, number]): V3 => [q[0], q[1], s.top(q[0], q[1])];
  s.props = [{ id: "tension", name: n("the three No. 10 nylon tension sutures", "3针10号尼龙减张缝线"), model: "bowel-tension", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 24, args: { along: [[2, 10], [1, -34], [0, -78]].map((q) => at(q as [number, number])) } }];
  return s;
}
/** Blood lost that the play itself does not draw: it counts for the body and for the tally. */
const bleed = (t: Theatre, ml: number): void => { t.body.lose(ml); t.field.blood.lost += ml; };
const pull = (t: Theatre, by: V3): void => { for (const id of ["rectum", "meso", "root"]) t.field.vols.get(id)!.poseGoal = by; };
const inMain = (t: Theatre, ...ids: string[]): void => { const f = t.fields.get("main"); if (f) for (const id of ids) f.show(id, false); };
op({
  num: 129, field, also: { skin, below },
  steps: {
    laparotomy: goIn(n("Open the skin in the midline from the pubis to 2 cm above the navel, passing it on her left", "自耻骨联合至脐上2 cm作下腹正中切口，绕脐左侧")),
    exploration: [
      { do: "look", in: "main", spots: ["liver", "fluid"], say: n("No deposits on liver or spleen; a little fluid in the pelvis", "肝脾未见明显转移灶，盆腔少量积液") }, { do: "dry" },
      { do: "place", prop: "up", tool: "hand", tol: 9, say: n("Wound protector in. Push the small bowel up behind packs", "置入切口保护套，以纱垫将小肠推向上腹部"), then: (t) => { t.field.show("omentum", false); t.field.show("small", false); } },
      { do: "hold", at: "mass", tool: "bowel-hand", s: 1.6, of: n("the mass behind the rectum: big, tense, fixed to the sacrum", "直肠后肿物：巨大、张力高，与骶骨固定") },
    ],
    "left-ureter": [
      { do: "hold", at: "sigmoid", tool: "bowel-lift", s: 1.2, of: n("the sigmoid: lift it to her right", "乙状结肠：向右侧提起"), then: (t) => pull(t, [-16, 6, 10]) },
      { do: "eat", region: "leaf", tool: "bovie", share: 0.6 },
      { do: "hold", at: "ureterAt", tool: "probe", s: 1.6, of: n("the left ureter: it crawls when touched. Follow it down and keep it on the side wall", "左输尿管：轻触可见蠕动，向下追踪并保护") }, { do: "look", spots: ["ureterLow"], s: 0.9, say: n("Whole, down to the pelvic brim", "输尿管完整，已追踪至骨盆入口") },
    ],
    "retrorectal-dissection": [
      { do: "eat", region: "front", tool: "harmonic", share: 0.45, first: (t) => { ripe("front")(t); pull(t, REST); }, say: n("Draw the rectum forwards to her left and open the space behind it, off the cyst", "将直肠向左前方牵开，进入直肠后间隙，与囊肿分离") },
      { do: "eat", region: "denseR", tool: "harmonic", share: 0.45, first: ripe("dense"), then: (t) => { bleed(t, 110); t.field.breach("plexus", 0.5, 0.5, "torn"); } },
    ],
    "presacral-haemostasis": [
      { do: "hold", at: "bleeding", tool: "bowel-hand", s: 2.6, of: n("the bleeding point in front of the sacrum: a finger on it, now. No clamp, no diathermy", "骶前出血点：立即以手指压迫，勿盲目钳夹或电凝"), then: (t) => { t.field.close("plexus", 0.47, "burnt"); bleed(t, 280); t.body.give(500); } },
      { do: "eat", region: "denseL", tool: "harmonic", share: 0.3, say: n("Finger still on it: free the adhesions round it quickly to make room", "持续压迫下，快速游离周围粘连以显露空间") },
      { do: "stitch", slit: "eight", n: 2, tool: "needle", say: n("A figure-of-eight with 3-0 absorbable suture through vein and fascia. Tie it gently", "以3-0可吸收线作8字缝合，轻柔打结避免撕裂"), then: (t) => { t.field.close("plexus", 0.53, "tie"); t.field.show("plexus", false); bleed(t, 150); } },
      { do: "dry" }, { do: "seal" }, { do: "look", spots: ["bleeding"], s: 1.2, say: n("It holds: dry", "止血确切，无活动性出血") },
    ],
    "abdominal-irrigation": [
      { do: "wash", at: "floorAt", ml: 2000, of: n("the belly with plenty of saline", "以大量生理盐水冲洗腹腔") }, { do: "dry" },
      { do: "place", prop: "wet", tool: "hand", tol: 9, say: n("Cover the wound with wet packs. The perineal team begins", "以湿纱垫覆盖切口，会阴组开始操作") },
    ],
    "perineal-incision": [
      { do: "cut", in: "below", slit: "curve", tool: "scalpel", to: 4 }, { do: "cut", slit: "curve", tool: "bovie", say: n("Go on through the fat, down on to the capsule and not into it", "电刀切开皮下组织至囊肿包膜，勿切破") }, { do: "seal" }, { do: "open", slit: "curve" },
      { do: "hold", at: "capsule", tool: "bowel-hand", s: 1.2, of: n("the capsule: whole, but the cyst is too big to come out as it is", "包膜完整，但囊肿巨大，难以直接剥出") },
    ],
    decompression: [
      { do: "place", prop: "guard", tool: "hand", tol: 6 },
      { do: "sep", margin: "vent", tool: "scalpel", share: 0.4, first: (t) => { const v = t.field.vols.get("bag")!.spec; v.still = v.critical = false; } }, { do: "take", margin: "vent", tool: "forceps", then: (t) => { t.field.show("ooze"); const q = t.field.props.get("ooze")!; q.phase = 0; q.goalPhase = 1; } },
      { do: "hold", at: "vent", tool: "suction", s: 2.4, of: n("the cheesy paste as it wells out", "涌出的大量豆渣样内容物"), then: (t) => t.field.show("ooze", false) },
      { do: "eat", region: "paste", tool: "suction", share: 0.3, say: n("Empty the cyst through the small hole", "经小切口吸净囊内容物") },
    ],
    "perineal-excision": [
      { do: "eat", region: "web", tool: "harmonic", share: 0.45, first: (t) => { const f = t.field; f.show("bag", false); f.show("web"); f.show("lax"); f.show("guard", false); mop(t); } },
      { do: "sep", margin: "bit", tool: "bovie", share: 0.35, say: n("Where the anorectal ring is stuck, take a sliver of it with the cyst", "肛直肠环粘连处，连同少许肌环一并切除") }, { do: "take", margin: "bit", tool: "forceps" },
      { do: "take", margin: "sac", tool: "hand", first: (t) => { const v = t.field.vols.get("lax")!.spec; v.still = v.critical = false; }, say: n("Draw the whole cyst down and out through the perineum", "将囊肿完整经会阴切口取出"), then: (t) => { inMain(t, "cyst", "front", "dense"); bleed(t, 60); } },
      { do: "seal" },
    ],
    "pelvic-irrigation": [
      { do: "wash", in: "main", at: "bed", ml: 1500, first: (t) => { t.field.show("wet", false); mop(t); }, of: n("the pelvis with 1500 mL of sterile water", "以1500 mL灭菌注射用水冲洗盆腔") }, { do: "dry" },
      { do: "look", spots: ["bleeding", "bed", "rectumAt"], say: n("No bleeding from the bed, and the wall of the rectum is whole", "创面无活动性出血，直肠壁完整") },
      { do: "stitch", slit: "floor", n: 7, first: (t) => { t.field.show("closed"); t.field.show("leaf", false); pull(t, [14, 0, 6]); }, say: n("Close the peritoneum over the pelvis", "缝合关闭盆底腹膜") },
    ],
    "perineal-closure": [
      { do: "wash", in: "below", at: "deep", ml: 500, of: n("the perineal wound with saline", "以生理盐水冲洗会阴切口") }, { do: "dry" },
      { do: "place", prop: "drain", tool: "forceps", tol: 6 },
      { do: "hold", at: "capsule", tool: "needle", s: 1.8, of: n("the deep layers of the perineal wound", "会阴切口深层组织：分层缝合"), then: (t) => { t.field.slit("curve").want = 12; } }, { do: "stitch", slit: "curve", n: 8 },
    ],
    closure: [...goOut(10).slice(0, 2), { do: "hold", at: "wound", tool: "needle", s: 1.8, of: n("three tension sutures of No. 10 nylon", "10号尼龙线减张缝合3针"), then: (t) => { lay(t, "tension"); t.field.slit("wound").want *= 0.3; } }, goOut(10)[2]],
  },
  hazards: { "blind-presacral-diathermy": { notes: ["stray"] }, "preop-needle-biopsy": { hurts: ["cyst"] } },
  synthetic: ["shape of the cyst, in several lobes, and where it is stuck", "that the bleeding came as the adhesions on the right and behind were cut (the record does not say when)", "how the 600 mL of loss is spread over the operation, and 500 mL of fluid given", "two litres of saline for the first washout", "the hole in the cyst about 18 mm across", "how much of the anorectal ring is taken", "seven stitches in the pelvic peritoneum, eight in the perineum, staples in the belly", "the wound protector is named but not drawn", "the running small-bite stitch in the fascia of the belly, and the pack that guards the perineal wound", "the look at the wall of the rectum before the pelvis is closed"],
});
