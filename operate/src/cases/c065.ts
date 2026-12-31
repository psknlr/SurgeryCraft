/** 065 · Root-end microsurgery on 11 with a robot arm holding the trephine: vertical incision, 4 mm window, 3 mm of root taken, root end cleaned and filled, CGF membrane in the crypt. */
import type { FieldSpec } from "../core/field.ts";
import { capsule, ellipsoid, grow, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { arm, behind, bench, film, flat, jaw, mouthVols, seen, teethVol } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const LESION: V3 = [0.6, 13.2, -1.2];
const cavity = rough(ellipsoid(LESION, [4.3, 3.9, 3.6]), 0.3, 2.4, 3);
const thin: Sdf = (x, y, z) => cavity(x, y, z) - 1.15;
const make = (lip = true, fine?: number) => jaw({ arch: "upper", at: 11, teeth: [14, 13, 12, 11, 21, 22, 23, 24], stump: { 11: 2.6 }, fold: 20.5, lip: lip ? 0.75 : 0, hollow: cavity, fine });
const CUT = 0.3, LINE = [-3.4, -7, -10, -13, -15, -17.6];

function field(): FieldSpec {
  const j = make(), t = j.tooth(11), P = (v: number): V3 => j.face(j.gum, t.s + CUT, v);
  return {
    ...seen(48, [0, 5.2, 0], -4),
    volumes: [
      ...mouthVols(j, { w: 50, z: [-14, 15], y: [-12, 28], own: [11], boneMore: [{ kind: "fibrinGel", in: () => 9 }, { kind: "jawThin", in: thin }] }), teethVol("t11", [t], 0.24, { fill: () => "gutta" }), behind(j),
      film(j, (x, y) => Math.max(Math.abs(x - 0.4) - 5.5, Math.abs(y - 10.5) - 8), [-5.6, 2, -1], [6.4, 19, 7]),
    ],
    slits: [{ id: "wound", name: n("the upright incision over the root of 11", "11根尖区纵行切口"), path: LINE.map(P), out: [0, 0, 1], depth: 2.8, max: 10, in: ["gum"], thread: "silk" }],
    regions: { film: { in: "film", region: (x, y) => Math.max(Math.abs(x - 0.4) - 4.9, Math.abs(y - 10.5) - 7.2), lo: [-4.6, 3.2, 0], hi: [5.4, 17.8, 6.8], name: n("the bone over the root end", "根尖区骨面") } },
    props: [
      { id: "post", model: "post", at: t.out(0.1, 2.2, 0.1), dir: [0, 0, 1], up: [0, -1, 0], size: 0.95, args: { length: 2.6 }, shown: true },
      { id: "blade", model: "lip-blade", at: [0.5, 19.6, 6.8], dir: [0, -0.35, 0.94], up: [0, 0.94, 0.35], size: 24, shown: true },
      { id: "cheekL", model: "cheek-guard", at: [-26, 4, 2], up: [0, 1, 0], size: 50, args: { side: -1 }, shown: true },
      { id: "cheekR", model: "cheek-guard", at: [26, 4, 2], up: [0, 1, 0], size: 50, args: { side: 1 }, shown: true },
      { id: "arm", name: n("the robot's handpiece", "机械臂手机"), model: "robot-handpiece", at: [13, -9, 15], dir: [-0.12, 0.2, 0.97], size: 3 },
      { id: "bur", name: n("the 4 mm × 10 mm trephine", "4 mm×10 mm环钻"), model: "trephine-bur", at: [12.7, -8.4, 17.6], dir: [-0.12, 0.2, 0.97], size: 2, args: { length: 10 } },
    ],
    spots: { f1: P(-14), f2: j.face(j.gum, t.s - 6, -13), pap: j.face(j.gum, 0, j.edge(0) - 1.5), test: P(-6), ball: [21, 0, 22] },
    lo: [-32, -14, -14], hi: [32, 28, 16],
  };
}
/** Through the microscope, from above the root end. */
function micro(): FieldSpec {
  const j = make(false, 0.3), t = j.tooth(11), lo: V3 = [-11, 2, -6.5], hi: V3 = [11, 22.5, 7.5], v = mouthVols(j, { w: 14, y: [2, 22.5], own: [11], boneH: 0.2, gumH: 0.27, boneMore: [{ kind: "jawSpongy", in: (x, y, z) => Math.max(cavity(x, y, z) - 0.6, z - 2.6) }, { kind: "jawThin", in: thin }] }), tip = t.out(0, -t.shape.kind.R, 0), level = tip[1] - 3;
  for (const q of v) if (!q.id.startsWith("T")) (q.lo = lo), (q.hi = hi);
  const root = t.solid, lesion: Sdf = (x, y, z) => Math.max(cavity(x, y, z) + 0.05, 0.05 - root(x, y, z)), face: V3 = [0, 1, 2].map((i) => { const a = t.out(0.25, -10, 0), b = t.out(0.25, -9.9, 0); return a[i] + ((b[i] - a[i]) * (a[1] - level)) / (a[1] - b[1]); }) as V3;
  const deep: V3 = t.out(0.1, -t.shape.kind.R + 6, 0), core: V3 = [face[0], level + 2, 6.4], plug = capsule([face[0], face[1] + 0.4, face[2]], deep, 0.52);
  return {
    ...seen(17, [0.4, 11.4, 0.6], 34, { view: "micro" }),
    volumes: [
      ...v,
      { id: "root", name: n("the root of 11", "11牙根"), solid: root, lo: [-4.5, 2, -5.5], hi: [5, tip[1] + 0.8, 5], h: 0.13, moves: 0, layers: [{ kind: "gutta", in: (x, y, z) => Math.max(t.canal(x, y, z), y - level + 3.4) }, { kind: "canalOpen", in: t.canal }, { kind: "root", to: 0.3 }, { kind: "dentin" }, { kind: "mta" }] },
      { id: "lesion", name: n("the granulation tissue round the root end", "根尖周肉芽组织"), solid: lesion, lo: [-4.6, 8.4, -5.8], hi: [5.8, 18, 3.6], h: 0.2, moves: 0.2, layers: [{ kind: "granuloma" }, { kind: "fibrinGel" }] },
    ],
    slits: [{ id: "wound", path: LINE.map((q) => j.face(j.gum, t.s + CUT, q)), out: [0, 0, 1], depth: 3.8, max: 11, in: ["gum"], open: true }],
    regions: {
      rim: { in: "bone", region: (x, y, z) => Math.max(thin(x, y, z), 0.9 - z, Math.hypot(x - LESION[0], (y - LESION[1] - 0.6) * 1.05) - 3.8, level - 1 - y), lo: [-3.6, level - 1, 0.9], hi: [4.8, 17.8, 6.8], name: n("the thin rim of bone over the crypt", "骨腔表面的薄骨缘") },
      lesion: { in: "lesion", region: grow(cavity, 0.3), lo: [-4.2, 9, -5.2], hi: [5.4, 17.5, 3], name: n("the granulation tissue round the root end", "根尖周肉芽组织") },
      plug: { in: "root", region: plug, lo: [face[0] - 1.2, face[1] - 3.6, face[2] - 1.4], hi: [face[0] + 1.2, face[1] + 0.05, face[2] + 1.4], name: n("the prepared root end of 11", "11倒预备腔") },
      crypt: { in: "lesion", region: (x, y, z) => Math.max(cavity(x, y, z) + 0.1, 0.05 - root(x, y, z), level - 1.4 - y, z - 3.2), lo: [-4.2, level - 1.4, -5.2], hi: [5.4, 17.5, 3.2], name: n("the bony crypt, with the CGF membrane", "骨腔（置入CGF膜）") },
    },
    margins: [{ id: "apex", in: "root", region: (_x, y) => level - y, lo: [-4, level - 0.6, -4], hi: [4, tip[1] + 0.6, 4], name: n("the 3 mm root tip with its plug of bone", "切下的3 mm根尖及骨芯") }],
    props: [{ id: "cut", name: n("the robot's trephine", "机械臂环钻"), model: "robot-cut", at: [core[0], core[1], core[2]], dir: [0, 0, 1], up: [0, 1, 0], size: 2, args: { length: 9, travel: 9 } }],
    spots: { core, inner: [core[0], core[1], core[2] - 9.2], face, deep, bleed: [2.6, 14, -2] },
    lo, hi,
  };
}
/** The same bone in the wide view, once the microscope has gone. */
const leave = (t: Theatre): void => { const v = t.field.vols.get("bone")!.vol; v.carve((x, y, z) => Math.hypot(x - LESION[0], y - LESION[1] - 0.4) - 3.7 + 0 * z, [-4, 9, 0.5], [5, 18, 8]); v.add((x, y, z) => Math.max(cavity(x, y, z), z - 2.6), [-4.5, 9, -5], [5.5, 18, 3], 0); t.field.shapes++; t.field.show("arm", false); t.field.show("bur", false); };
op({
  num: 65, field, also: { micro, arm, bench },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "pap"], ml: 1.7, swell: 0.45, of: n("local anaesthetic round 11: aspirate, then inject slowly", "11周围局部浸润麻醉：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum over 11: is it numb?", "11处牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    flap: [{ do: "cut", slit: "wound" }, { do: "open", slit: "wound", say: n("Hook the edge and draw it aside", "勾住切缘向外牵开") }, { do: "clear", region: "film", tool: "jaw-elevator", share: 0.8, say: n("Lift the periosteum with the elevator until the bone is bare", "用骨膜剥离器剥离骨膜，直至骨面完全显露") }, { do: "seal" }],
    trephine: [
      { do: "place", prop: "bur", first: (t) => t.field.show("arm"), say: n("Seat the 4 mm × 10 mm trephine in the robot's handpiece", "将4 mm×10 mm环钻装入机械臂手机") },
      { do: "look", spots: ["bur", "ball"], say: n("Check the bur against the plan, and that the marker balls are clear to the camera", "核对环钻与术前计划一致，确认标记球未被遮挡") },
    ],
    "robot-osteotomy": [
      { do: "dial", in: "micro", label: n("sterile saline on the bur", "术区无菌生理盐水冷却流量"), unit: "mL/min", min: 0, max: 100, step: 10, start: 0, ok: [40, 80] },
      { do: "drill", at: "core", to: "inner", r: 2, vol: "bone", prop: "cut", tool: "robot-drill", ok: 1.05, say: n("Foot on the pedal: let the robot cut along its path, and lift off when the depth is reached", "踩下脚踏，机械臂沿规划路径切割；到达预定深度立即松开"), then: (t) => t.field.show("cut", false) },
      { do: "take", margin: "apex", tool: "forceps", say: n("Lift out the 3 mm root tip with its plug of bone", "取出切下的3 mm根尖及骨芯") },
    ],
    curettage: [
      { do: "eat", region: "rim", tool: "bur-round", share: 0.75 },
      { do: "eat", region: "lesion", tool: "micro-curette", share: 0.82, say: n("Curette the granulation tissue out of the crypt", "刮净骨腔内的肉芽组织") },
      { do: "wash", at: "face", ml: 60 }, { do: "dry" }, { do: "seal" },
    ],
    retroprep: [
      { do: "look", spots: ["face"], s: 1.2, say: n("Look at the cut root face and find the canal in its middle", "观察根尖断面，确认中央的根管") },
      { do: "drill", at: "face", to: "deep", r: 0.5, vol: "root", tool: "ultratip", say: n("Root-end preparation along the axis of the root", "沿牙体长轴行根尖倒预备") },
    ],
    retrofill: [{ do: "pack", region: "plug", layer: 4, tool: "micro-packer", say: n("Fill the prepared root end and press it flush", "充填倒预备腔并压平") }],
    cgf: [
      { do: "drill", in: "arm", at: "vein0", to: "vein1", r: 0.6, vol: "skin", tool: "cannula", of: n("the vein at the elbow", "肘部静脉"), first: (t) => { t.body.block = 1; }, then: (t) => { t.field.show("needle"); t.field.show("tube"); } },
      { do: "inflate", prop: "tube", label: n("Blood drawn", "采血量"), unit: "mL", ok: [19, 21], max: 26, s: 3, say: n("Hold to draw 20 mL of blood, and stop in the green", "按住采血20 mL，到绿色区即停"), then: (t) => t.body.lose(20) },
      { do: "sep", in: "bench", margin: "red", tool: "scissors", share: 0.8, say: n("After the centrifuge: cut the red cells off the end of the gel", "离心后，剪除凝胶末端的红细胞层") }, { do: "take", margin: "red" },
      { do: "place", prop: "press", hits: 3, say: n("Press the gel into a membrane", "用压膜器将凝胶压成膜"), then: flat },
      { do: "pack", in: "micro", region: "crypt", layer: 1, say: n("Lay the CGF membrane into the bony crypt", "将CGF膜置入骨腔") },
    ],
    closure: [
      { do: "wash", in: "main", at: "test", ml: 40, first: leave },
      { do: "stitch", slit: "wound", n: 6 },
      { do: "hold", at: "test", tool: "swab", s: 2, of: n("wet gauze over the wound", "湿纱布压迫创口") },
    ],
  },
  hazards: { "dry-cut": { notes: ["setting"] }, "over-resection": { notes: ["plunge"] } },
  synthetic: [
    "local anaesthetic: volume (1.7 mL) and places of injection", "length and exact place of the upright incision", "cooling flow of 40 to 80 mL/min", "size and shape of the bone defect and the thickness of bone over it", "the thin rim of bone trimmed so that the crypt can be cleaned", "depth of the root-end preparation (3 mm)", "60 mL and 40 mL of saline for washing", "colour of the root-end filling (the material is not recorded)", "how the gel is parted and pressed, and the place the blood is drawn from", "number and kind of stitches", "the palatal side of the anaesthetic is not shown, as the view is from the lip side",
  ],
});
