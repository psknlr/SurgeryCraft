/** 019 · A burst bladder with a belly full of urine and swollen bowel: the hole sewn and tested, a loop colostomy of the descending colon, washout and drain. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { blend, both, box, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { noise3 } from "../core/noise.ts";
import { add, type V3 } from "../core/vec.ts";
import { abdomen, apron, backwall, goIn, goOut, opened, organ, packAt, roundNavel } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

/** Loops of bowel, full of fluid, from the bend at the duodenum to the valve. */
const RUN: V3[] = [[44, 54, -62], [18, 46, -42], [-24, 44, -36], [-66, 40, -44], [-78, 14, -46], [-44, 4, -34], [2, 8, -30], [48, 14, -36], [70, -8, -44], [44, -28, -36], [0, -30, -30], [-46, -30, -36], [-74, -48, -46], [-40, -68, -44], [4, -70, -40], [44, -74, -46]];
function field(): FieldSpec {
  const f = opened({ w: 212, h: 196, size: 196, fat: 15, packs: [[200, 340]], blades: [[60, 46, 30], [120, 46, 30], [183, 42, 32], [-3, 42, 32]] });
  const gut = rough(tube(RUN, (u) => 19.5 * (1 + 0.045 * Math.sin(u * 90) + 0.05 * Math.sin(u * 37 + 1))), 0.9, 16, 3), deep = rough(tube(RUN.map(([x, y, z], i): V3 => [y * 0.9 + (i % 3) * 9 - 6, -x * 0.72 + 6, z - 30]), 18), 1, 18, 8);
  const col = colon([[-116, 26, -60], [-98, 62, -46], [-52, 76, -34], [0, 72, -30], [54, 80, -36], [98, 66, -48], [112, 24, -54], [108, -28, -56], [92, -78, -60]], 26, 5), cec = colon([[-114, 40, -66], [-112, -4, -56], [-104, -44, -54]], 25, 8), all = union(col.solid, cec.solid), om = apron([[-84, 66, -20], [-50, 62, -8], [-14, 56, -4], [24, 58, -4], [58, 64, -8], [86, 60, -24]], [[-90, 40, -26], [-58, 26, -12], [-28, 40, -8], [2, 14, -4], [30, 34, -6], [56, 22, -12], [84, 38, -28]], 3, 6);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ z: -98, w: 246, h: 226, kidneys: false, seed: 6 }),
      { id: "bowel", name: n("the small bowel, swollen with fluid", "扩张积液的小肠"), solid: cut(gut, grow(all, -0.6)), lo: [-104, -96, -84], hi: [94, 78, -6], h: 1.95, moves: 0.8, critical: true, layers: [{ kind: "gut", to: 2.4 }, { kind: "mucosa" }] },
      { id: "behind", name: n("more loops behind", "深面肠袢"), solid: cut(deep, gut), lo: [-94, -92, -112], hi: [104, 96, -36], h: 2.7, moves: 0.7, critical: true, layers: [{ kind: "gut", to: 3 }, { kind: "mucosa" }] },
      { id: "colon", name: n("the colon, blown up with gas", "胀气扩张的结肠"), solid: all, lo: [-146, -110, -96], hi: [144, 110, -2], h: 2.5, moves: 0.8, critical: true, layers: [{ kind: "taenia", in: both((x, y, z) => Math.min(col.taenia(x, y, z), cec.taenia(x, y, z)), rind(all, 0.8)) }, { kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the great omentum", "大网膜"), solid: cut(om, union(grow(gut, -1), grow(all, -1.5))), lo: [-98, 4, -42], hi: [98, 78, 6], h: 1.9, layers: [{ kind: "caul" }] },
    ],
    props: [...f.gear, laid("drain", ["the rubber drain, down to the pelvis", "盆腔橡胶引流管"], "line", 3.4, [[-112, -40, 6], [-92, -48, -10], [-58, -62, -16], [-20, -82, -24], [6, -98, -40]], { mat: "drainRed", holes: 10 })],
    spots: { treitz: [30, 50, -26], mid: [-60, 8, -20], valve: [-92, -36, -30], colon: [0, 74, -2], omentum: [4, 38, -2], pelvis: [20, -84, -24], bleed: [0, -10, -16] },
    fluid: { ml: 900, color: [0.34, 0.135, 0.10] }, basin: (x, y, z) => z < -8 && (x / 100) ** 2 + (y / 92) ** 2 < 1,
  };
}

/* ---------------- the bladder, drawn up out of the pelvis ---------------- */
const B: V3 = [0, 4, -50], RENT: V3[] = [[-10.5, -31, -20], [-5, -33, -20], [0, -33.6, -20], [5, -33, -20], [10.5, -31.4, -20]];
function pelvis(): FieldSpec {
  const f = opened({ w: 200, h: 150, size: 140, see: 152, target: [0, -4, -36], packs: [[20, 160]], blades: [[182, 44, 44], [-2, 44, 44], [-90, 52, 34]] });
  const outer = rough(blend(14, ellipsoid(B, [47, 33, 27]), ellipsoid([0, -20, -50], [33, 22, 21]), tube([[0, -36, -53], [0, -54, -57], [0, -76, -62]], (u) => 14 - 6 * u)), 1.1, 14, 4), inner = blend(12, ellipsoid(B, [42.5, 28.5, 22.5]), ellipsoid([0, -20, -50], [28.5, 17.5, 16.5])), ragged = rough(tube(RENT.slice(1, 4).map((q): V3 => [q[0] * 1.3, q[1], -30]), 1.5), 1.2, 3.5, 4), gash: Sdf = (x, y, z) => ragged(x, y - 4, -30 + Math.max(0, Math.abs(z + 30) - 7)), bruise = rough(ellipsoid([0, -29.5, -30], [15, 8, 10]), 4, 7, 3);
  const bone: Sdf = (x, y, z) => { const q = Math.max(Math.abs(x) - 44, 0); return rough(blend(12, box([-26, -86, -40], [22, 15, 17], 9), box([26, -86, -40], [22, 15, 17], 9)), 1.4, 12, 3)(x, y, z) + q * 0.05; };
  const fat = rough(blend(8, tube([[-52, -44, -58], [-24, -60, -56], [0, -64, -52], [24, -60, -56], [52, -44, -58]], 10), ellipsoid([-40, -50, -66], [24, 16, 14]), ellipsoid([40, -50, -66], [24, 16, 14])), 3, 9, 5);
  const lay = (kind: string): VolSpec["layers"] => [{ kind }], sig = organ.colon([[112, 44, -58], [84, 44, -58], [44, 52, -66], [6, 58, -74], [-6, 74, -84]], 20, { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), lo: [-34, 14, -112], hi: [140, 102, -30], h: 2.3 });
  return {
    ...f,
    volumes: [
      f.wall, backwall({ z: -92, w: 230, h: 184, rise: 44, kidneys: false, seed: 11 }),
      { id: "bladder", name: n("the bladder", "膀胱"), solid: cut(outer, union(inner, gash)), fibre: [0.25, 1, 0.1], lo: [-52, -82, -84], hi: [52, 44, -18], h: 1.35, moves: 0.8, layers: [{ kind: "ductLining", in: (x, y, z) => inner(x, y, z) - 1.5 }, { kind: "bruised", in: bruise }, { kind: "lining", in: (x, y, z) => 10 - y - 6 * noise3(x * 0.05, 0, 1) + z * 0.1 }, { kind: "bladder" }] },
      { id: "pubis", name: n("the pubic bone under its muscle", "耻骨及其表面组织"), solid: bone, lo: [-60, -108, -66], hi: [60, -62, -14], h: 1.9, moves: 0, still: true, layers: lay("periosteum") },
      { id: "fat", name: n("the fat behind the pubic bone", "耻骨后脂肪"), solid: cut(fat, grow(outer, 0.4)), lo: [-72, -78, -84], hi: [72, -28, -36], h: 1.8, layers: lay("retrofat") }, sig,
      { id: "loops", name: n("the small bowel, held up", "向上推开的小肠"), solid: rough(tube([[-110, 40, -56], [-74, 54, -52], [-36, 62, -60], [-10, 88, -66]], 18), 1, 16, 2), lo: [-130, 14, -84], hi: [14, 108, -30], h: 2.4, critical: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
    ],
    slits: [{ id: "rent", name: n("the hole in the front of the bladder neck", "膀胱颈前壁破口"), path: RENT, out: [0, -0.35, 0.94], depth: 6, max: 8.5, in: ["bladder"], open: true, thread: "vicryl" }],
    props: [
      ...f.gear, packAt("packTop", [8, 56, -30], 190, 52, { bow: 11, seed: 6 }), { ...packAt("dry", [0, -30, -26], 40, 28, { bow: 5, seed: 3, shown: false }), name: n("a dry white swab", "干净白纱布") },
      laid("foley", ["the three-way catheter", "三腔导尿管"], "line", 3.4, [[0, -100, -66], [0, -76, -62], [0, -54, -56], [0, -34, -50], [2, -10, -48], [6, 8, -48]], { mat: "latex" }),
    ],
    spots: { rent: [0, -33, -28], dome: [0, 14, -22], neck: [0, -58, -48], bleed: [20, -30, -38] }, lo: [-90, -84, -100], hi: [90, 72, 2], breathes: [0, 0, 0.9],
  };
}

/* ---------------- the colostomy, through a cut of its own ---------------- */
const H: V3 = [60, -34, 0];
function stoma(): FieldSpec {
  const s = abdomen({ path: roundNavel(90, -90), target: [34, -26], w: 260, h: 214, size: 150, see: 152, max: 34 }), z = s.top(H[0], H[1]), at = (x: number, y: number): V3 => [x, y, s.top(x, y)], C = s.volumes[0];
  s.slits![0].open = true;
  const arch: V3[] = [[H[0] + 5, H[1] + 34, z - 46], [H[0] + 4, H[1] + 22, z - 20], [H[0] + 2, H[1] + 12, z + 5], [H[0], H[1], z + 14], [H[0] - 2, H[1] - 12, z + 5], [H[0] - 4, H[1] - 22, z - 20], [H[0] - 5, H[1] - 34, z - 46]], c = colon(arch, 13.4, 3), hollow = tube(arch, 10);
  const well: Sdf = (x, y, z1) => Math.max(Math.hypot(x - H[0], y - H[1]) - 15.5, z - 46 - z1);
  C.critical = false;
  s.volumes.push({ id: "loop", name: n("the loop of descending colon", "降结肠袢"), solid: cut(c.solid, hollow), lo: [H[0] - 26, H[1] - 54, z - 62], hi: [H[0] + 28, H[1] + 54, z + 34], h: 1.25, hidden: true, layers: [{ kind: "ductLining", in: (x, y, q) => hollow(x, y, q) - 1.1 }, { kind: "taenia", in: both(c.taenia, rind(c.solid, 0.8)) }, { kind: "gut" }] });
  s.margins = [{ id: "disc", in: "skin", region: (x, y, q) => Math.max(Math.hypot(x - H[0], y - H[1]) - 15, z - 19.5 - q), lo: [H[0] - 19, H[1] - 19, z - 22], hi: [H[0] + 19, H[1] + 19, z + 4], width: 2.4, name: n("a disc of skin and fat, 3 cm across", "直径3 cm的圆形皮肤及皮下脂肪") }];
  s.regions = { muscle: { in: "skin", region: well, lo: [H[0] - 17, H[1] - 17, z - 46], hi: [H[0] + 17, H[1] + 17, z - 17], name: n("the fascia and rectus muscle, split to two fingers wide", "分开筋膜与腹直肌至可容两指") } };
  const ring: V3[] = Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * 2 * Math.PI * 0.985 + 0.3; return at(H[0] + Math.cos(a) * 16, H[1] + Math.sin(a) * 16.5); });
  s.slits!.push(
    { id: "taenia", name: n("the loop, along its band", "沿结肠带切开肠袢"), path: [[H[0] + 1.6, H[1] + 9, z + 30], [H[0] + 0.6, H[1] + 4, z + 32], [H[0] - 0.6, H[1] - 4, z + 32], [H[0] - 1.6, H[1] - 9, z + 30]], out: [0, 0, 1], depth: 5, max: 13, in: ["loop"], spring: 0.5 },
    { id: "ring", name: n("bowel to skin, all the way round", "肠壁与皮肤一周"), path: ring, out: [0, 0, 1], depth: 1.4, max: 0.5, in: ["skin"], thread: "vicryl" });
  s.props = [{ ...packAt("cover", [-6, 0, s.top(0, 40) + 4], 92, 236, { bow: 5, seed: 4 }), name: n("a pack over the open midline wound", "覆盖正中切口的纱垫") }, { id: "rod", name: n("the bridge under the loop", "造口支撑棒"), model: "bridge", at: [H[0], H[1], z + 1.5], dir: [0, 0, 1], up: [0, 1, 0], size: 58 }];
  s.spots = { ...s.spots, hole: [H[0], H[1], z - 8], loop: [H[0], H[1], z + 24], bleed: [H[0] + 14, H[1], z - 6] };
  return s;
}
const skin = (): FieldSpec => {
  const s = abdomen({ path: roundNavel(90, -90), name: ["the midline cut round the navel, 18 cm", "绕脐正中切口（长18.0 cm）"], target: [0, 2], w: 310, h: 262, max: 60, bulge: 22 }), at = (x: number, y: number): V3 => [x, y, s.top(x, y)];
  s.slits!.push({ id: "stab", name: n("a stab to the right of the wound", "切口右侧戳口"), path: [at(-82, -40), at(-76, -42), at(-70, -44)], out: [0, 0, 1], depth: 15, max: 9, in: ["skin"], spring: 0.5, thread: "silk" });
  s.props = [{ ...laid("drainOut", ["the drain, out through its stab", "引流管自戳口引出"], "line", 3.4, [add(at(-76, -42), [0, 0, -10]), add(at(-76, -42), [0, 0, 4]), add(at(-86, -50), [0, 0, 11]), add(at(-104, -66), [0, 0, 5]), add(at(-126, -92), [0, 0, 5])], { mat: "drainRed" }) }];
  // the finished stoma, seen again while the wound is closed
  const c = at(62, -46), bud = rough(blend(4, ellipsoid(add(c, [0, 9, 4]), [15, 13, 11]), ellipsoid(add(c, [0, -10, 4]), [14, 12, 10])), 1.1, 7, 3), mouths = union(ellipsoid(add(c, [0, 9, 14]), [5.5, 4, 14]), ellipsoid(add(c, [0, -10, 13]), [5, 3.6, 13]));
  s.volumes.push({ id: "bud", name: n("the loop colostomy", "降结肠袢式造口"), solid: cut(bud, mouths), lo: add(c, [-20, -27, -8]), hi: add(c, [20, 27, 20]), h: 0.95, hidden: true, layers: [{ kind: "mucosa", in: (x, y, z) => Math.min(mouths(x, y, z) - 6 - noise3(x * 0.3, y * 0.3, 1), 40) }, { kind: "gut" }] });
  return s;
};

op({
  num: 19, field, also: { skin, pelvis, stoma },
  steps: {
    laparotomy: goIn(),
    explore: [
      { do: "dry", in: "main", say: n("Suck out the fluid: about 1500 mL, pale red and slightly cloudy", "吸净腹盆腔淡红色略浑浊液体约1500 mL"), then: (t) => t.body.give(1000) },
      { do: "look", spots: ["omentum", "colon"], say: n("Omentum looks normal; the colon is wide with gas", "大网膜外观正常；结肠广泛胀气扩张") },
      { do: "look", spots: ["treitz", "mid", "valve"], s: 0.9, say: n("Run the small bowel from the ligament of Treitz to the ileocaecal valve: full of fluid, no hole", "自屈氏韧带至回盲瓣逐段探查小肠：扩张积液，未见穿孔") },
      { do: "hold", in: "pelvis", at: "rent", tool: "probe", s: 2, of: n("the front of the bladder neck: here is the hole. Urology is called", "膀胱颈前壁：发现破口，请泌尿外科会诊"), reads: { label: n("Hole across", "破口直径"), from: 0, to: 2, unit: "cm", digits: 1 } },
    ],
    "bladder-repair": [{ do: "stitch", slit: "rent", n: 7, say: n("Close the hole with a running 2-0 absorbable stitch through the full thickness", "2-0可吸收线连续全层缝合破口") }, { do: "seal" }],
    "leak-test": [
      { do: "thread", prop: "foley", tool: "catheter", route: "neck", from: 0.15, to: 1, tol: 0.08, say: n("Pass a three-way catheter up into the bladder", "经尿道置入三腔导尿管") },
      { do: "dial", label: n("saline run into the bladder", "向膀胱内注入生理盐水"), unit: "mL", min: 0, max: 600, step: 20, start: 0, ok: [200, 300], on: (t, v) => { t.field.vols.get("bladder")!.poseGoal = [0, 0.006 * v, 0.026 * v]; if (v > 400) t.field.say({ type: "note", code: "overpressure" }); } },
      { do: "place", prop: "dry", tol: 4, say: n("Lay a dry white swab on the repair", "以干净白纱布覆盖缝合处") }, { do: "hold", at: "rent", tool: "forceps", s: 2, of: n("the swab, then lift it: dry, no leak", "纱布，随后揭开观察：干燥，无渗漏"), then: (t) => { t.field.show("dry", false); t.field.vols.get("bladder")!.poseGoal = [0, 0, 0]; } },
    ],
    colostomy: [
      { do: "look", in: "main", spots: ["colon"], say: n("Before any stoma, go over the colon again: wide with gas, no hole seen", "决定造口前再次检查结肠：广泛胀气，未见破口") },
      { do: "sep", in: "stoma", margin: "disc", tool: "scalpel", share: 0.75, say: n("Cut a circle 3 cm across in the left lower belly, well away from the midline wound", "于左下腹另作直径约3 cm圆形切口，远离正中切口") }, { do: "take", margin: "disc" },
      { do: "clear", region: "muscle", tool: "dissector", share: 0.55, say: n("Split the fascia and rectus until two fingers pass", "分开筋膜及腹直肌，至可通过两指") },
      { do: "hold", at: "hole", tool: "grasper", s: 2.2, of: n("the descending colon: draw a loop up through the hole without twist or pull", "降结肠：经切口无张力、无扭转提出肠袢"), first: (t) => { const v = t.field.vols.get("loop")!; v.pose = [0, 0, -42]; v.poseGoal = [0, 0, -42]; t.field.show("loop"); }, then: (t) => { t.field.vols.get("loop")!.poseGoal = [0, 0, 0]; } },
      { do: "place", prop: "rod", tool: "holder", tol: 4 }, { do: "stitch", slit: "ring", n: 9, say: n("Fix the bowel wall to the skin all round", "将肠壁与皮肤缝合固定一周") },
      { do: "cut", slit: "taenia", tool: "bovie" }, { do: "open", slit: "taenia" }, { do: "look", spots: ["loop"], s: 0.9, say: n("Look at the lining: pink, no dead tissue, no leak", "观察造口黏膜：红润，无坏死，无渗漏") },
    ],
    lavage: [{ do: "wash", in: "main", at: "mid", ml: 3000, of: n("the belly and pelvis with warm saline, until it runs clear", "腹盆腔（温生理盐水），直至冲洗液清亮"), first: (t) => { t.field.spec.fluid!.color = [0.32, 0.30, 0.28]; } }, { do: "dry" }, { do: "seal" }],
    drain: [{ do: "place", prop: "drain", tol: 5 }, { do: "cut", in: "skin", slit: "stab", first: (t) => { t.field.show("bud"); t.field.slit("wound").want = 24; } }, { do: "place", prop: "drainOut", tol: 4 }, { do: "stitch", slit: "stab", n: 2, say: n("Fix the drain to the skin", "将引流管固定于皮肤") }],
    closure: goOut(12).map((g) => (g.do === "stitch" ? { ...g, tool: "skin-stapler", say: n("Staple the skin", "用皮肤缝合器钉合皮肤") } : g)),
  },
  synthetic: [
    "a second look at the colon before the stoma",
    "the shape of the bladder, its hole and the bruise round it",
    "seven bites in the bladder repair",
    "saline for the leak test (200 to 300 mL) and the white swab laid on the repair",
    "the disc of skin, the split in the muscle, and the bridge under the loop",
    "the loop opened along its band and sewn to the skin with nine stitches",
    "3000 mL of washout, and 1000 mL of fluid given",
    "where the drain lies and the silk stitch that holds it",
    "closure in small bites, staples in the skin",
  ],
});
