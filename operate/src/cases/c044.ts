/** 044 · A cochlear implant in the left ear of a child: the mastoid hollowed out while it keeps oozing, the bleeding settled first, then the facial recess opened between two nerves, the array slid in, and the implant tested on the table. */
import type { Name } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { V3 } from "../core/vec.ts";
import type { Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { behindEar, EAR, ear, show, SKIN, spill, type Behind, type P2 } from "../fields/skull.ts";
import { n, op } from "./book.ts";

/** The cut behind the ear, drawn on upwards and back; the implant lies along `WAY` from `BED`. */
const CUT: P2[] = [[1, -24], [9.4, -9], [12.6, 6], [16, 19], [25, 33]], BED: P2 = [23.5, 21], WAY: P2 = [0.72, 0.694], AC: P2 = [WAY[1], -WAY[0]];
const own = (x: number, y: number): P2 => [(x - BED[0]) * AC[0] + (y - BED[1]) * AC[1], (x - BED[0]) * WAY[0] + (y - BED[1]) * WAY[1]];
const well: Sdf = (x, y, z) => { const [u, v] = own(x, y); return Math.max(((Math.abs(u) / 13.6) ** 5 + (Math.abs(v) / 12.2) ** 5) ** 0.2 * 12.6 - 12.6, EAR.d(x, y, z) - 2.5, -1.5 - EAR.d(x, y, z)); };
const groove: Sdf = (x, y, z) => { const [u, v] = own(x, y); return Math.max(Math.abs(u + 0.10 * (v + 12)) - 1.5, v + 11, -27 - v, EAR.d(x, y, z) - 2.2, -1.5 - EAR.d(x, y, z)); };
const hollow: Sdf = (x, y, z) => Math.max((Math.hypot((x - 1.4 - 0.06 * y) / 13.2, (y + 0.5) / 19.5) - 1) * 14 + 0.3 * Math.max(0, -z), EAR.d(x, y, z) - 7.4, -2 - EAR.d(x, y, z));
const implantAt = (v: number, d: number): V3 => EAR.at(BED[0] + WAY[0] * v, BED[1] + WAY[1] * v, d), up: V3 = [WAY[0], WAY[1], 0];
const LEAD: V3[] = [[24, 21, 2.4], [18, 15.4, 0.6], [12, 10, -4], [5, 6, -9.4], [-1.4, 2.4, -12], [-7.4, -1.0, -14.8], [-8.4, -2.1, -18.6], [-9.0, -2.7, -22.2], [-11.0, -2.4, -25], [-14.4, -0.4, -26.4], [-16, 3, -26.6], [-13.6, 6, -27], [-10.6, 4.4, -27.4], [-10.8, 1.4, -27.8]];
const main = (o: Partial<Behind> = {}): ReturnType<typeof behindEar> => behindEar({
  at: [6, 4], size: 96, w: 122, h: 112, path: CUT, max: 35, ...o,
  regions: { well: { in: "bone", region: well, lo: [3, 1, -18], hi: [44, 42, 4], name: n("the bed for the implant", "植入体骨床") }, groove: { in: "bone", region: groove, lo: [-2, -4, -14], hi: [24, 22, 4], name: n("the channel for the lead", "电极导线骨槽") } },
  props: [
    { id: "template", name: n("the implant template", "植入体模板"), model: "ci-receiver", at: [...([BED[0] + WAY[0] * 13, BED[1] + WAY[1] * 13] as P2), EAR.z(BED[0] + WAY[0] * 13, BED[1] + WAY[1] * 13) + SKIN + 0.4], dir: EAR.up(BED[0] + WAY[0] * 13, BED[1] + WAY[1] * 13), up, size: 56, args: { flat: true } },
    { id: "implant", name: n("the receiver-stimulator", "接收刺激器"), model: "ci-receiver", at: implantAt(13, 0.6), dir: EAR.up(BED[0] + WAY[0] * 9, BED[1] + WAY[1] * 9), up, size: 56, args: { sink: 12 } },
    { id: "lead", model: "lead", at: [0, 0, 0], up: [0, 1, 0], size: 0.75, args: { along: [implantAt(-14, 0.4), implantAt(-19, 1.2), implantAt(-24, 1.8), [2, 1, -5], [-4, -1, -9]], poles: 0, mat: "white" } },
    { id: "coil", name: n("the headpiece in a sterile sleeve", "头件线圈（无菌套）"), model: "ci-coil", at: [BED[0] + WAY[0] * 24, BED[1] + WAY[1] * 24, EAR.z(BED[0] + WAY[0] * 24, BED[1] + WAY[1] * 24) + SKIN + 0.4], dir: EAR.up(BED[0] + 17, BED[1] + 17), up: [0, 1, 0], size: 30 },
  ],
  spots: { coil: [BED[0] + WAY[0] * 24, BED[1] + WAY[1] * 24, EAR.z(BED[0] + WAY[0] * 24, BED[1] + WAY[1] * 24) + SKIN + 5], rim: EAR.at(8, 6, 1), ...o.spots },
});
const micro = (): ReturnType<typeof ear> => ear();
/** The same, closer: the bone between the two nerves and what lies behind it. */
const close = (): ReturnType<typeof ear> => ear({
  size: 21, at: [-8, -0.4, -17], lean: [-0.03, 0.05], drilled: "cells", h: 0.23, block: { lo: [-20.5, -13.5, -26.8], hi: [4.5, 12.5, -7.5] },
  props: [{ id: "array", name: n("the electrode array", "电极阵列"), model: "ci-array", at: [0, 0, 0], up: [0, 1, 0], size: 0.55, args: { along: LEAD, length: 19, contacts: 16 } }, { id: "plug", name: n("a plug of soft tissue round the lead", "封闭圆窗的软组织"), model: "sponge", at: [-8.8, -2.6, -20.4], dir: [0.3, 0.1, 1], up: [0, 1, 0], size: 2.3, args: { h: 2.1, t: 1.2, mat: "red", seed: 3 } }],
});
/** Bleeding from everywhere in the hollowed bone: it wells up again until it is dealt with. */
const wells: V3[] = [[7, 7, -10.6], [5, -5, -13], [-1, -12, -12.4], [3, 11.6, -11], [9, -9, -10.4], [-3, 2, -14.4]];
const ooze = (t: Theatre): void => { wells.forEach((p, i) => t.field.blood.open(`mastoid-${i}`, p, "ooze", 3)); spill(45)(t); };
const back = (t: Theatre): void => { if (t.field.vols.has("bone")) t.field.take("bone", hollow, [-14, -22, -14], [18, 21, 3], { at: [1, 0, -4], dry: 0 }); };
const read = (label: Name, to: number, unit: string, digits: number, of: Name, from = 0): Goal => ({ do: "hold", at: "coil", tool: "probe", s: 1.1, of, reads: { label, from, to, unit, digits } });
const imp = (en: string, zh: string, v: number): Goal => read(n(`Impedance, ${en}`, `阻抗：${zh}`), v, "kΩ", 1, n(`the headpiece: measure ${en}`, `头件：测量${zh}阻抗`), 6);
const tnri = (c: number, v: number, en: string, zh: string): Goal => read(n(`Neural response threshold, contact ${c}`, `神经反应阈值（tNRI），电极${c}`), v, "CU", 0, n(`the headpiece while contact ${c} is stimulated: ${en}`, `头件：刺激电极${c}，${zh}`), 120);
op({
  num: 44, field: () => main(), also: { micro, close, rest: () => behindEar({ at: [6, 2], size: 96, w: 122, h: 112, path: CUT, rest: true, props: [{ id: "pad", name: n("the pressure dressing", "加压敷料"), model: "ear-dressing", at: [-9, 3, 18], dir: [0, 0, 1], up: [0, 1, 0], size: 92 }] }) },
  steps: {
    incision: [
      { do: "place", prop: "template", say: n("Lay the template on the skin, up and back from the ear, clear of the cut and of where the sound processor will sit", "将植入体模板置于耳廓后上方皮肤，避开切口与耳背机佩戴处") },
      { do: "cut", slit: "wound", to: 4, first: (t) => show(t, false, "template"), say: n("Cut the skin behind the ear, well back from the crease", "耳后沟后方作弧形切口，切开皮肤") }, { do: "seal" },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go through the layer over the bone and raise it as a flap", "切开肌骨膜层并掀起肌骨膜瓣") }, { do: "open", slit: "wound", say: n("Hold both layers apart: the mastoid, the edge of the ear canal, the bone behind", "牵开皮瓣与肌骨膜瓣，显露乳突骨面、外耳道后缘及其后方颅骨") },
    ],
    mastoidectomy: [
      { do: "eat", in: "micro", region: "cortex", tool: "cutter", share: 0.6, say: n("Take off the outer bone in wide strokes, deepest just behind the ear canal", "磨除乳突骨皮质，外耳道后方处最深") },
      { do: "eat", region: "cells", tool: "cutter", share: 0.52, say: n("Open the air cells down between ear canal, dura plate and sinus plate. The bone oozes from everywhere", "在外耳道后壁、鼓室盖与乙状窦骨板之间轮廓化气房；骨面弥漫渗血"), then: ooze },
      { do: "wash", at: "wash", ml: 200, of: n("the cavity: it fills with blood again and again", "术腔：血液反复充满，遮挡视野") },
      { do: "eat", region: "antrum", tool: "diamond", share: 0.55, say: n("Open the antrum with a diamond burr", "换金刚砂磨钻开放鼓窦"), then: (t) => { wells.slice(0, 4).forEach((p, i) => t.field.blood.open(`more-${i}`, [p[0] + 1.4, p[1] - 1.6, p[2] + 0.4], "ooze", 3)); spill(25)(t); } },
      { do: "look", spots: ["lsc", "incus"], s: 0.8, say: n("Two landmarks: the smooth white bulge of the lateral semicircular canal, and the short process of the incus", "两个标志：外半规管隆凸、砧骨短脚") },
    ],
    haemostasis: [
      { do: "seal", tool: "wax", say: n("Stop drilling. Rub wax into each bleeding point of bone", "停止磨骨，用骨蜡封闭骨面出血点") }, { do: "wash", at: "wash", ml: 300, of: n("the cavity, with warm saline", "术腔：温生理盐水冲洗") },
      { do: "hold", at: "wash", tool: "pledget", s: 3, of: n("the soaked cottonoid: press and wait", "止血棉片：压迫并等待"), reads: { label: n("Oozing", "渗血"), from: 100, to: 5, unit: "%", digits: 0 } },
      { do: "press", label: n("Tell the anaesthetist: go over the clotting tests and the blood loss", "告知麻醉医师，核对凝血结果与失血量") }, { do: "look", spots: ["lsc", "fn", "incus"], say: n("The field stays dry. Only now go on", "术野清晰、无继续渗血后方可继续") },
    ],
    "receiver-bed": [
      { do: "eat", in: "main", region: "well", tool: "cutter", share: 0.62, first: back, say: n("Drill the bed for the implant where the template lay", "在模板标记处磨制植入体骨床") }, { do: "eat", region: "groove", tool: "cutter", share: 0.55, say: n("Drill the channel for the lead, from the bed into the mastoid", "自骨床至乳突腔磨出导线骨槽") }, { do: "seal", tool: "wax" },
    ],
    "facial-recess": [
      { do: "hold", in: "close", at: "fn", tool: "probe", s: 1.8, of: n("the bone over the facial nerve with the monitor's probe: the face twitches, the nerve is here", "面神经表面骨质：神经监测探头刺激，面肌有反应，确认走行") }, { do: "look", spots: ["fn2", "fn", "chorda"], s: 0.7, say: n("The pink line of the facial nerve, and the chorda leaving it upwards and forwards", "辨认淡红色面神经垂直段及向前上方分出的鼓索") },
      { do: "eat", region: "recess", tool: "small-diamond", share: 0.44, say: n("Between the two, open the recess with a small diamond burr, stroking along the nerve, water running", "两神经之间用小金刚砂钻沿神经走行方向磨开面隐窝，持续冲水") },
      { do: "wash", at: "window", ml: 60, of: n("the recess", "面隐窝") }, { do: "look", spots: ["window"], s: 1, say: n("Through the recess: the round window niche", "经面隐窝可见圆窗龛") },
    ],
    electrode: [
      { do: "place", in: "main", prop: "implant", tool: "holder", say: n("Slide the implant into its bed, held firm by the bone and the flap, the coil under the scalp", "将植入体置入骨床，由骨床与肌骨膜瓣固定，线圈置于头皮下"), then: (t) => { const p = t.field.props.get("lead"); if (p) { show(t, true, "lead"); } } },
      { do: "hold", in: "close", at: "window", tool: "micro-knife", s: 1.2, of: n("the round window membrane: a short cut opens it", "圆窗膜：切一小口"), then: (t) => show(t, false, "windows") },
      { do: "thread", prop: "array", tool: "holder", route: "array", to: 1, say: n("Feed the array slowly through the recess and the round window. If it resists, stop and turn it, never push", "经面隐窝、圆窗缓慢送入电极阵列；遇阻力即停，调整方向，切勿强推") },
      { do: "place", prop: "plug", tool: "forceps", say: n("Pack soft tissue round it at the window", "以软组织封闭圆窗处电极周围") },
    ],
    testing: [
      { do: "place", in: "main", prop: "coil", say: n("Lay the headpiece over the implant's coil", "将头件线圈对准植入体线圈") },
      imp("contact 1", "电极1", 2.4), imp("contacts 2 to 5", "电极2至5", 1.9), imp("contacts 6 to 14", "电极6至14", 1.6), imp("contacts 15 and 16", "电极15至16", 1.3),
      tnri(2, 247, "a clear response", "波形良好"), tnri(5, 247, "a clear response", "波形良好"),
      { do: "press", label: n("Contact 10: no response (N/A). Write it down as it is", "电极10：未引出（N/A），如实记录") }, tnri(15, 294, "a small response", "波幅降低"),
    ],
    closure: [
      { do: "seal", first: (t) => show(t, false, "coil"), tool: "bipolar", say: n("Bipolar only, now that the implant is in", "植入体已置入，仅可使用双极止血") },
      { do: "stitch", slit: "wound", n: 11, say: n("Close the deep flap, then the skin", "依次缝合肌骨膜瓣与皮肤") }, { do: "place", in: "rest", prop: "pad", first: (t) => { t.field.slit("wound").want = 0; }, say: n("Put on the pressure dressing", "加压包扎") },
    ],
  },
  hazards: { "monopolar-implant": { notes: ["setting"] }, "blind-recess": { hurts: ["facial", "chorda"] } },
  synthetic: [
    "the shape of the cut, and the order of its layers",
    "where the implant lies, the size of its bed and its channel, and that bed and flap hold it",
    "the burrs used and how deep the mastoid is drilled",
    "how the oozing is stopped: wax, warm saline and pressure",
    "the nerve monitor's probe and its response",
    "the route through the round window, how it is opened and sealed: the record does not say",
    "how the array is coiled in the cochlea",
    "bipolar, layered closure and the dressing",
    "about 70 mL of blood lost: not recorded",
  ],
});
