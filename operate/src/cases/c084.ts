/** 084 · Phacoemulsification of a hard cataract and a lens in the bag: small cornea, shallow chamber, slack fibres. */
import type { FieldSpec } from "../core/field.ts";
import { both, cut, ellipsoid, type Sdf } from "../core/sdf.ts";
import { eye, limbus } from "../fields/eye.ts";
import { n, op } from "./book.ts";

const A = 4.75;
function field(): FieldSpec {
  const { spec, lens, top } = eye({ cornea: 2 * A, pupil: 7.2, depth: 1.57, lens: 4.4 }), mid = top - 2.2;
  const front: Sdf = both((x, y, z) => -(lens(x, y, z) + 0.3), (_x, _y, z) => mid + 0.6 - z), nucleus = ellipsoid([0, 0, mid - 0.05], [3.15, 3.15, 1.45]);
  const disc: Sdf = both((x, y) => Math.hypot(x, y) - 2.6, (x, y, z) => -(lens(x, y, z) + 0.46));
  const core: Sdf = both((x, y, z) => lens(x, y, z) + 0.36, (x, y, z) => Math.max(Math.hypot(x, y) - (z > mid + 0.7 ? 2.4 : 2.9), mid - 1.6 - z));
  return {
    ...spec,
    volumes: [...spec.volumes, { id: "lens", name: n("the cataract", "白内障"), solid: lens, lo: [-4.8, -4.8, mid - 2.5], hi: [4.8, 4.8, top + 0.3], h: 0.09, moves: 0.35, layers: [{ kind: "capsule", in: both(front, (x, y, z) => -(lens(x, y, z) + 0.13)) }, { kind: "reflex", in: both((x, y, z) => -(lens(x, y, z) + 0.62), (_x, _y, z) => z - mid + 0.3) }, { kind: "nucleus", in: nucleus }, { kind: "lens" }] }],
    slits: [
      { id: "main", name: n("the main corneal cut", "主切口"), path: limbus(A, -90, 2.6), out: [0, -0.35, 0.94], depth: 0.8, max: 0.24, in: ["white"], spring: 0.5, thread: "nylon" },
      { id: "side", name: n("the side port", "侧切口"), path: limbus(A, 8, 1.1), out: [0.35, 0, 0.94], depth: 0.8, max: 0.2, in: ["white"], spring: 0.5, thread: "nylon" },
    ],
    margins: [{ id: "rhexis", in: "lens", region: cut(disc, (_x, _y, z) => z - mid), lo: [-3, -3, mid], hi: [3, 3, top + 0.2], width: 0.2, name: n("a round window in the front of the capsule", "前囊连续环形撕囊口") }],
    regions: {
      nucleus: { in: "lens", region: core, lo: [-3.1, -3.1, mid - 1.7], hi: [3.1, 3.1, mid + 2], name: n("the hard nucleus", "硬核") },
      cortex: { in: "lens", region: cut(both((x, y, z) => lens(x, y, z) + 0.36, (x, y, z) => Math.hypot(x, y) - (z > mid + 0.7 ? 2.45 : 3.6)), core), lo: [-3.6, -3.6, mid - 2.1], hi: [3.6, 3.6, mid + 2], name: n("the soft cortex left in the bag", "囊袋内残留皮质") },
    },
    props: [...(spec.props ?? []), { id: "iol", name: n("the lens implant", "人工晶状体"), model: "iol", at: [0, 0, mid - 0.9], size: 6 }],
    spots: { chamber: [0, 0, top + 0.1], edge1: [-1.9, 1.7, top - 0.45], edge2: [1.9, 1.7, top - 0.45], edge3: [0, -2.4, top - 0.45], bag: [0.6, 0.4, mid - 1.6], main: [0, -A - 0.7, 0], side: [A + 0.7, 0.7, 0], centre: [0, 0, mid - 0.7] },
  };
}
op({
  num: 84, field,
  steps: {
    incision: [{ do: "cut", slit: "main", tool: "microblade" }, { do: "cut", slit: "side", tool: "microblade" }],
    viscoelastic: [{ do: "inject", spots: ["chamber"], ml: 0.25, of: n("viscoelastic gel into the front chamber, until it is deep", "向前房注入黏弹剂，直至前房加深") }],
    capsulorhexis: [{ do: "sep", margin: "rhexis", tool: "capsule-forceps", share: 0.85, say: n("Tear the capsule round in one unbroken circle, slowly", "用撕囊镊缓慢撕出连续完整的圆形囊口") }, { do: "take", margin: "rhexis", tool: "forceps" }],
    hydrodissection: [{ do: "inject", spots: ["edge1", "edge2", "edge3"], ml: 0.3, swell: 0, of: n("a gentle wave of fluid under the capsule edge", "囊缘下轻柔注水，使核游离") }],
    phaco: [
      { do: "dial", label: n("ultrasound power", "超声能量"), unit: "%", min: 10, max: 100, step: 5, start: 60, ok: [15, 40] },
      { do: "eat", region: "nucleus", tool: "phaco", share: 0.85, say: n("Take the hard nucleus down in the bag. Keep to the middle, off the edge and the back of the capsule", "在囊袋内乳化硬核，保持在中央，远离囊缘和后囊") },
    ],
    aspiration: [{ do: "eat", region: "cortex", tool: "aspirator", share: 0.6, say: n("Aspirate the soft cortex: draw it toward the centre, not outward", "吸除皮质：向中央剥离，不向外牵拉") }],
    iol: [{ do: "press", label: n("Read back the lens: right eye, model and power", "核对人工晶状体：右眼、型号与度数") }, { do: "place", prop: "iol", tool: "holder", say: n("Slide the folded lens through the cut and let it open in the bag", "将折叠的人工晶状体经主切口送入，在囊袋内展开") }],
    "ovd-removal": [{ do: "wash", at: "centre", ml: 20, of: n("the gel, from in front of and behind the lens", "人工晶状体前后的黏弹剂") }, { do: "press", label: n("Check his allergies again: no cefuroxime if he is allergic to cephalosporins", "再次核对过敏史：头孢类过敏者不用头孢呋辛") }, { do: "inject", spots: ["chamber"], ml: 0.1, of: n("cefuroxime 1 mg in 0.1 mL", "头孢呋辛 1 mg（0.1 mL）") }],
    closure: [{ do: "inject", spots: ["main", "side"], ml: 0.2, of: n("the walls of each cut, until they swell shut", "切口两侧基质，使其水密闭合"), then: (t) => { t.field.slit("main").want = 0; t.field.slit("side").want = 0; } }, { do: "hold", at: "centre", tool: "probe", s: 1.6, of: n("the eye: is it firm, and the lens in the centre", "眼球：眼压适中，人工晶状体居中"), reads: { label: n("Eye pressure", "眼压"), from: 6, to: 16, unit: "mmHg", digits: 0 } }],
  },
  hazards: { "high-energy": { notes: ["setting"] } },
  synthetic: ["whole technique: the report does not describe the steps", "cuts placed at the edge of the cornea", "width of the cuts (2.6 and 1.1 mm)", "size of the round window (5.2 mm)", "ultrasound power limit of 40%", "final eye pressure of 16 mmHg", "the antibiotic put into the eye at the end, and the allergy check before it"],
});
