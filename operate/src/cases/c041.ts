/** 041 · A recurrent GIST that fills the stump of the rectum, taken out from behind, face down: the anus sewn shut first, a 12 cm oval cut, the sphincter divided, both sides freed, a piece of the back wall of the vagina taken with it, the plane to the bladder opened, and the vagina and perineum closed. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { add, clamp, smooth, type V3 } from "../core/vec.ts";
import { grid, perineum, purseGoals, ripe } from "../fields/bowel.ts";
import { laid, land, patches } from "../fields/lap.ts";
import { froth, mop } from "../fields/lap2.ts";
import { lump } from "../fields/organs.ts";
import { n, op } from "./book.ts";

addTissue("gist-coat", "cyst", { a: [0.36, 0.115, 0.10], b: [0.52, 0.255, 0.205], c: [0.30, 0.02, 0.05], under: [0.7, 0.2, 0.16], thin: 0.4, size: 9, vessels: 1, sheet: 24, relief: [0.12, 0.05, 0.015], rough: 0.28, wet: 1, kPa: 20, ooze: 3 });
addTissue("gist-meat", "carcinoma", { a: [0.44, 0.20, 0.155], b: [0.60, 0.39, 0.31], c: [0.35, 0.02, 0.02], size: 5, vessels: 0.8, sheet: 14, relief: [0.2, 0.14, 0.05], wet: 1, ooze: 9 });
addTissue("gist-vagina", "mucosa", { a: [0.50, 0.185, 0.15], b: [0.62, 0.305, 0.245], c: [0.46, 0.04, 0.05], pattern: 5, size: 3.2, vessels: 0.7, sheet: 20, relief: [0.08, 0.10, 0.03], rough: 0.32, wet: 1, ooze: 2 });

const OVAL = { c: [0, -18] as [number, number], a: 25, b: 59 };
const outside = () => perineum({ female: true, prone: true, w: 190, h: 184, size: 142, see: 156, target: [0, -14, -6], ring: OVAL });
/* ---------------- the depth of the wound ---------------- */
const A: V3 = [0, 2, -10];
/** The stump, from the sewn anus to its blind end under the bladder. */
const AXIS: V3[] = [[0, 1, -25], [0, -5, -33], [1, -12, -44], [2, -20, -62], [2, -22, -80]];
const bulk = (u: number): number => 15 + 11.5 * smooth(0.02, 0.35, u) - 2.5 * smooth(0.75, 1, u);
const VAG: V3[] = [[0, 74, -24], [0, 56, -27], [0, 36, -42], [0, 25, -66], [0, 20, -94]];
const PATCH: V3 = [1, 25, -44];
function depth(): FieldSpec {
  const P = outside(), top = P.top, hole: Sdf = (x, y, z) => { const k = 1 + 0.0026 * z; return (Math.hypot((x - OVAL.c[0]) / (40 * k), (y - OVAL.c[1]) / (62 * k)) - 1) * 40 * k * 0.93; };
  const edge: Sdf = rough((x, y, z) => Math.max((z - top(x, y)) * 0.88, -58 - z, -hole(x, y, z)), 0.6, 8, 4), W = edge;
  const mass = rough(rough(tube(AXIS, bulk), 2.6, 15, 6), 0.9, 6, 2), G = grid(mass, [-46, -62, -114], [46, 38, 8], 2.4);
  const wide = (r: number): Sdf => { const t = tube(VAG, (u) => r + 1.5 * u); return (x, y, z) => t(x / 1.75, y, z); }, vag = rough(wide(12), 0.8, 11, 3), lumen = wide(7), V = grid(vag, [-42, 0, -112], [42, 88, 6], 2.2);
  const outer: Sdf = (x, y, z) => Math.max(z + 6 + 0.03 * Math.abs(x), -100 - z, hole(x, y, z) - 5);
  const bedIn = (x: number, y: number): number => (Math.hypot(x / 52, (y + 12) / 58) - 1) * 52 * 0.93;
  const ring = cut(cut(rough(tube([[0, 2, -8], [0, 0, -18], [0, -2, -30]], (u) => 21 + 3 * Math.sin(u * 7)), 0.8, 6, 3), grow(G, 0.3)), grow(V, 0.2));
  const sides = cut(cut(both(rough((x, y, z) => Math.max(G(x, y, z) - 17, -84 - z, z + 25, bedIn(x, y) + 1), 1.6, 8, 5), outer), grow(G, 0.35)), union(grow(V, 0.4), grow(ring, 0.5)));
  const bladder = rough(ellipsoid([0, 2, -128], [54, 48, 32]), 1.4, 20, 6), plane = cut(cut(froth((x, y, z) => Math.max(G(x, y, z) - 17, z + 74, -106 - z, bedIn(x, y) + 1), 0.02, [5, 5, 5], 7), grow(G, 0.3)), union(grow(bladder, 0.3), grow(V, 0.3)));
  const bed: Sdf = rough((x, y, z) => { const a = bedIn(x, y), b = -z - 112, h = Math.max(18 - Math.abs(a - b), 0) / 18, d = -(Math.max(a, b) + h * h * 4.5); return Math.max(d, z + 50, -d - 9); }, 1.4, 16, 3);
  const lid = (x: number, y: number): number => { const r = Math.hypot(x / 0.86, y); return top(x, y) + 5 * Math.exp(-((r / 6) ** 2)) - 1.6 * Math.exp(-((r / 2) ** 2)) + 0.5 * Math.cos(9 * Math.atan2(y, x)) * Math.exp(-(((r - 5) / 3) ** 2)); };
  const island: Sdf = cut(rough((x, y, z) => Math.max((z - lid(x, y)) * 0.88, -14 - z, (Math.hypot(x / 16.5, (y - 1) / 19) - 1) * 16), 0.3, 6, 2), (x, y, z) => G(x, y, z) + 2);
  const stuck: Sdf = (x, y, z) => { const e = ellipsoid(PATCH, [15, 10, 14]); return e(x, y, z); };
  const seam: V3[] = [-15, -9, -3, 3, 9, 15].map((k): V3 => land(vag, [PATCH[0] + k, 12 - 0.02 * k * k, 10], [0, 0.12, -1]));
  const vols: VolSpec[] = [
    { id: "edge", name: n("the edge of the wound", "切口边缘"), solid: W, lo: [-88, -100, -60], hi: [88, 74, 34], h: 2, moves: 0.3, still: true, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2.6 }, { kind: "bowel-levator", in: (x, y, z) => Math.abs(z + 41 + 0.05 * Math.abs(y) + 2 * noise3(x / 9, y / 9, 1)) - 4 }, { kind: "fat" }] },
    { id: "bed", name: n("the side walls of the pelvis and the sacrum", "盆侧壁及骶前"), solid: bed, lo: [-76, -84, -130], hi: [76, 72, -48], h: 2.8, still: true, moves: 0.1, layers: [{ kind: "bowel-presacral", in: (x, y) => y + 40 + 0.008 * x * x }, { kind: "bowel-levator", in: (_x, _y, z) => -z - 72 }, { kind: "fatVeil", in: patches(16, 0.1, 6) }, { kind: "thinPeritoneum" }] },
    { id: "bladder", name: n("the bladder", "膀胱"), solid: bladder, lo: [-58, -50, -132], hi: [58, 54, -92], h: 2, critical: true, still: true, layers: [{ kind: "fatVeil", in: patches(15, 0.28, 4) }, { kind: "detrusor" }] },
    { id: "vagina", name: n("the back wall of the vagina", "阴道后壁"), solid: cut(vag, lumen), lo: [-34, 2, -108], hi: [34, 76, -4], h: 1.5, critical: true, still: true, layers: [{ kind: "invaded", in: (x, y, z) => stuck(x, y, z) - 1 - 2 * noise3(x / 5, y / 5, z / 5) }, { kind: "gist-vagina", in: (x, y, z) => lumen(x, y, z) - 2 }, { kind: "womb" }] },
    { id: "mended", name: n("the vagina, with the gap in its back wall", "阴道后壁缺损"), solid: cut(vag, lumen), lo: [-34, 2, -108], hi: [34, 76, -4], h: 1.5, hidden: true, critical: true, layers: [{ kind: "gist-vagina", in: (x, y, z) => lumen(x, y, z) - 2.2 }, { kind: "womb" }] },
    { id: "mass", name: n("the stump of the rectum, packed with tumour", "充满肿瘤的直肠残端"), solid: mass, lo: [-38, -56, -112], hi: [38, 34, 4], h: 1.6, critical: true, still: true, layers: [{ kind: "bowel-coat", in: (x, y, z) => -z - 20 - 5 * noise3(x / 9, y / 9, 2) - 60 * smooth(-1.2, -2.4, mass(x, y, z)) }, { kind: "gist-coat", to: 2 }, { kind: "gist-meat" }] },
    { id: "island", name: n("the sewn anus on the end of the stump", "残端末端已缝闭的肛门"), solid: island, lo: [-24, -30, -16], hi: [24, 28, 12], h: 1.1, critical: true, still: true, layers: [{ kind: "bowel-anal", in: (x, y, z) => Math.max(Math.hypot(x / 0.86, y) - 12.5 - 3 * noise3(x / 6, y / 6, 1), lid(x, y) - z - 3) }, { kind: "skin", in: (x, y, z) => lid(x, y) - z - 2.6 }, { kind: "fat" }] },
    { id: "ring", name: n("the anal sphincter", "肛门括约肌"), solid: both(ring, outer), lo: [-30, -28, -38], hi: [30, 30, -4], h: 1.3, layers: [{ kind: "bowel-sphincter" }] },
    { id: "sides", name: n("the fat and levator holding the stump at both sides", "残端两侧脂肪及肛提肌"), solid: sides, lo: [-54, -70, -88], hi: [54, 46, -22], h: 1.9, still: true, layers: [{ kind: "bowel-levator", in: (x, y, z) => Math.abs(z + 42 + 2 * noise3(x / 7, y / 7, 2)) - 5 }, { kind: "scarred", in: patches(9, 0.05, 3) }, { kind: "fat" }] },
    { id: "plane", name: n("the loose tissue between tumour and bladder", "肿瘤与膀胱间疏松组织"), solid: plane, lo: [-52, -66, -108], hi: [52, 30, -72], h: 1.7, still: true, loose: true, layers: [{ kind: "cobweb" }] },
  ];
  const T: V3 = [0, -13, -34], far = 156 / (2 * Math.tan((11 * Math.PI) / 180)), reg = (id: string, vol: string, f: Sdf, i: number, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: vol, region: f, lo: vols[i].lo, hi: vols[i].hi, name: n(...name) } });
  return {
    view: "open", size: 128, camera: { at: [T[0], T[1] + far * 0.1, T[2] + far], target: T, up: [0, -1, 0], fov: 20 }, volumes: vols,
    regions: {
      ...reg("ring", "ring", () => -9, 7, ["the anal sphincter, all round", "环形离断肛门括约肌"]),
      // face down with the tail bone at the top of the picture: her left is +x
      ...reg("left", "sides", (x, y, z) => Math.max(-x + 0.6, -G(x, y, z) - 9), 8, ["the left side of the tumour, just outside its capsule", "肿瘤左侧，紧贴包膜外"]), ...reg("right", "sides", (x, y, z) => Math.max(x - 0.6, -G(x, y, z) - 9), 8, ["the right side of the tumour, just outside its capsule", "肿瘤右侧，紧贴包膜外"]),
      ...reg("plane", "plane", () => -9, 9, ["the plane between tumour and bladder", "肿瘤与膀胱间平面"]),
    },
    margins: [
      { id: "patch", in: "vagina", region: stuck, lo: add(PATCH, [-17, -12, -16]), hi: add(PATCH, [17, 12, 16]), width: 2.6, name: n("the piece of the vaginal wall stuck to the tumour", "与肿瘤粘连的阴道后壁") },
      lump("whole", "mass", [0, -10, -40], ["the stump with the tumour, whole", "直肠残端及肿瘤（完整标本）"]), lump("cap", "island", [0, 0, 0], ["the sewn anus", "已缝闭的肛门"]),
    ],
    slits: [{ id: "gap", name: n("the gap in the back wall of the vagina", "阴道后壁缺损"), path: seam, out: [0, -0.6, 0.8], depth: 6, max: 13, in: ["mended"], open: true, thread: "vicryl" }],
    props: [
      { id: "pursed", name: n("the purse-string", "荷包缝线"), model: "bowel-purse", at: [0, 0, 0.4], dir: [0, 0, 1], up: [0, 1, 0], size: 0.55, args: { along: Array.from({ length: 19 }, (_, i): V3 => { const t = Math.PI / 2 + 0.1 + (i / 18) * (2 * Math.PI - 0.2); return P.at(Math.cos(t) * 9.9, Math.sin(t) * 11); }) }, shown: true },
      laid("drain", ["the presacral drain", "骶前引流管"], "line", 3, [[58, -60, 26], [44, -54, 0], [28, -48, -34], [12, -46, -66], [0, -40, -88], [-8, -30, -100]], { mat: "white", stripe: "blue", holes: 12 }),
    ],
    spots: { finger: [0, 47, -20], massAt: [0, -34, -30], front: PATCH, bladderAt: [2, -14, -96], deepest: [0, -30, -90], muscle: [0, -26, -44], rightEdge: [-24, -14, -52], leftEdge: [26, -14, -52] },
    drape: { shape: "slot", w: 166, h: 162, z: -6 }, breathes: [0, 0, 0.5], lo: [-72, -80, -122], hi: [72, 66, 16],
  };
}
const closing = (): FieldSpec => { const o = { female: true, prone: true, w: 190, h: 184, size: 142, see: 156, target: [0, -14, -6] as V3, shut: [27, -72] as [number, number] }, at = perineum(o).at; return perineum({ ...o, props: [laid("tail", ["the presacral drain", "骶前引流管"], "line", 3, [at(34, -52, -12), at(36, -54, 2), at(44, -60, 7), at(58, -72, 5), at(76, -88, 9)], { mat: "white", stripe: "blue" }, true)] }).field; };

const gone = (...ids: string[]) => (t: Theatre): void => { for (const id of ids) t.field.show(id, false); };
const turn = (t: Theatre, by: V3): void => { for (const id of ["mass", "island"]) t.field.vols.get(id)!.poseGoal = by; const q = t.field.props.get("pursed")!; q.at = add(q.spec.at, by); t.field.epoch++; };
op({
  num: 41, field: () => outside().field, also: { depth, closing },
  steps: {
    "purse-string": purseGoals({}, n("Sew the anus shut with a purse-string of heavy silk before anything else, so that the tumour cannot break open", "先以粗丝线荷包缝闭肛门，防止术中肿瘤破裂出血")),
    incision: [
      { do: "cut", slit: "ring", tool: "scalpel", to: 6, say: n("Cut an oval round the anus, about 12 cm long, from the tail bone to the back of the vagina", "自骶尾部至阴道后壁作绕肛门梭形切口，长约12 cm") },
      { do: "cut", slit: "ring", tool: "bovie", say: n("Go on through the fat with diathermy", "电刀切开皮下脂肪") }, { do: "seal" },
    ],
    sphincter: [
      { do: "eat", in: "depth", region: "ring", tool: "bovie", share: 0.62, then: (t) => { ripe("sides")(t); t.body.lose(20); } },
      { do: "look", spots: ["massAt"], s: 1, say: n("There is the stump: stretched like a sausage by the tumour inside it. Keep off it", "显露直肠残端：肿瘤充满肠腔，呈腊肠样，避免直接钳夹") },
    ],
    lateral: [
      { do: "hold", at: "finger", tool: "bowel-hand", s: 1.5, of: n("a finger in the vagina: feel how thick the wall is over the tumour", "示指置入阴道引导：触摸肿瘤与阴道壁间厚度") },
      { do: "eat", region: "left", tool: "harmonic", share: 0.55, first: (t) => turn(t, [-5, 0, 1]) }, { do: "eat", region: "right", tool: "harmonic", share: 0.55, first: (t) => turn(t, [5, 0, 1]), then: (t) => t.body.lose(40) }, { do: "seal" },
    ],
    "vaginal-wall": [
      { do: "sep", margin: "patch", tool: "bovie", share: 0.36, first: (t) => { turn(t, [0, -11, 0]); const v = t.field.vols.get("vagina")!.spec; v.still = v.critical = false; }, say: n("Cut through the vaginal wall round the stuck part, and leave that piece on the tumour", "环绕粘连处切开阴道后壁全层，将受累阴道壁留于肿瘤上") },
      { do: "take", margin: "patch", tool: "forceps", say: n("Fold the freed piece on to the tumour: the capsule stays whole", "将游离的阴道壁随肿瘤翻起，保持假包膜完整"), then: (t) => { t.field.vols.get("vagina")!.spec.critical = true; t.body.lose(20); } },
    ],
    excision: [
      { do: "clear", region: "plane", tool: "dissector", share: 0.5, first: (t) => { ripe("plane")(t); turn(t, [0, 9, 8]); }, say: n("Now the deepest part: tease the tumour off the bladder in the loose plane", "向头侧仔细分离肿瘤与膀胱间平面") },
      { do: "take", margin: "cap", tool: "hand", first: (t) => { for (const id of ["mass", "island"]) t.field.vols.get(id)!.spec.critical = false; for (const id of ["whole", "cap"]) { const q = t.pieceOf(id); q.move = [0, 9, 8]; q.goal = [0, 9, 8]; } }, say: n("Lift stump and tumour out whole", "完整取出直肠残端及肿瘤"), then: (t) => { t.toss("whole"); mop(t); gone("pursed", "ring", "sides", "plane")(t); t.body.lose(20); } },
      { do: "look", spots: ["bladderAt"], s: 1.1, say: n("The bladder wall is pale but not invaded", "膀胱壁略苍白，未见肿瘤侵犯") }, { do: "seal" },
    ],
    "bladder-test": [
      { do: "dial", label: n("saline run into the bladder through the catheter", "经导尿管向膀胱注入生理盐水"), unit: "mL", min: 0, max: 700, step: 50, start: 0, ok: [500, 500], on: (t, v) => { t.field.vols.get("bladder")!.poseGoal = [0, -0.004 * v, 0.03 * v]; } },
      { do: "hold", at: "bladderAt", tool: "swab", s: 1.6, of: n("a dry swab on the full bladder: no leak. Then let it empty", "干纱布按压充盈的膀胱：无渗漏，随后排空"), then: (t) => { t.field.vols.get("bladder")!.poseGoal = [0, 0, 0]; } },
    ],
    irrigation: [{ do: "wash", at: "deepest", ml: 1000, of: n("the wound with saline", "以生理盐水冲洗创面") }, { do: "dry" }, { do: "seal" }],
    "vaginal-repair": [
      { do: "stitch", slit: "gap", n: 6, first: (t) => { t.field.show("vagina", false); t.field.show("mended"); }, say: n("Rebuild the back wall of the vagina with absorbable sutures, full thickness, edge to edge", "以可吸收线全层对合缝合，重建阴道后壁") },
      { do: "hold", at: "finger", tool: "bowel-hand", s: 1.2, of: n("a finger in the vagina again: closed, and still wide enough", "再次经阴道触诊：缝合严密，管腔通畅") },
    ],
    closure: [
      { do: "place", prop: "drain", tool: "forceps", tol: 6 },
      { do: "hold", in: "closing", at: "wound", tool: "needle", s: 2, of: n("the deep layers: bring muscle and fat together", "深层组织：分层缝合肌层及脂肪"), then: (t) => { t.field.slit("wound").want = 11; } },
      { do: "stitch", slit: "wound", n: 10, say: n("Then the skin. A pressure dressing goes on top", "缝合皮肤，外加压包扎") },
    ],
  },
  hazards: { "pull-tumour": { hurts: ["mass", "island"], notes: ["forced"] } },
  synthetic: ["heavy silk and eight bites for the purse-string", "shape and size of the stump and how far it reaches", "that sphincter, fat and levator are divided with diathermy and ultrasonic shears", "size of the piece of vaginal wall, about 30 by 28 mm, and six stitches to mend it", "the dry swab test on the filled bladder", "about 100 mL of loss added at the stages where it bleeds (the record gives none)", "washed with a litre of saline; drain in front of the sacrum, brought out beside the wound; deep layer then ten skin stitches"],
});
