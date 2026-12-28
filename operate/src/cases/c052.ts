/** 052 · A schwannoma through the left C5/6 foramen, taken from behind with an ultrasound probe in the wound to find the vertebral artery and the mass. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { norm, sub, type V3 } from "../core/vec.ts";
import { across, back, bony, cling, nape, neckTheca, neckYellow, screen } from "../fields/spine.ts";
import { n, op } from "./book.ts";

const C = nape(["C3", "C4", "C5", "C6", "C7"], "C5", { curve: 1.5 });
const y6 = C.at.C6[1], MASS: V3 = [-28.6, -9.6, -5.6], VA = C.artery(-1).map((p): V3 => [p[0], p[1], p[2] - 1.2]);
// 15 × 16 × 17 mm, with a tail through the foramen into the canal
const ball = rough(ellipsoid(MASS, [7.5, 8, 8.5]), 0.45, 5, 4), tail = blend(3, capsule([-22, -8.4, -3.6], [-13.4, -6, -1], 3.7, 3.2), ellipsoid([-10.6, -5.4, -0.6], [3.6, 4.2, 3.6]));
const tumour = blend(3, ball, tail);
const ROOT: V3[] = [[-5, -3, 0.4], [-9.4, -5, -3.2], [-14.4, -7.2, -6.4], [-19.5, -9.8, -7.6], [-27.5, -14, -14.6], [-35, -20, -17], [-41, -26, -20]];
const bones0: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 32) d = Math.min(d, C.bones[id](x, y, z)); return d; };
const eaten = cut(bones0, grow(tumour, 0.6), 1);
/** What stands in the way of the beam: the back of the C5 and C6 transverse processes. Then the edge of the laminae and joint over the mass. */
const horns = rough(box([-29.6, -8.6, -4], [5.4, 14, 9], 2), 0.6, 3, 2), roof = rough(box([-12.8, -8.2, 9], [4.7, 7.4, 10.5], 3), 0.6, 3.2, 5);

/** `deep`: the same place through the microscope, as the first part left it. */
function field(deep = false): FieldSpec {
  const top = 43, wall = back({ top, fat: 8, neck: true, len: 82, w: 142, h: 112, floor: -8, slot: 3.4, roof: 33, max: 80, h0: deep ? 1.6 : 1.7, dome: 6, at: [0, -9] });
  const bones = deep ? cut(cut(eaten, horns), roof) : eaten;
  const strip = cut(cling(bones0, { by: 2.8, wide: 62, bed: (x) => 9 - 0.006 * x * x, floor: (x) => (x < -24 ? -13 : x > 24 ? -4 : 4) }), grow(tumour, 0.4));
  const lo: V3 = deep ? [-38, -34, -24] : [-38, -51, -24], hi: V3 = deep ? [6, 14, 22] : [27, 28, 39];
  const front: Sdf = cut((x, y, z) => { const t = -15.5 - 0.02 * Math.max(0, Math.abs(x) - 20) ** 2 + 1.3 * fbm3(x / 7, y / 9, 1, 2); return Math.max(z - t, t - 6 - z, 8 - Math.abs(x)) * 0.85; }, grow(union(tumour, bones0), 0.3));
  const vols: VolSpec[] = [
    { ...wall.volume, moves: 0.5 },
    { id: "bones", name: n("the C5 and C6 laminae and transverse processes", "C5、C6椎板与横突"), solid: bones, lo, hi, h: deep ? 0.54 : 0.86, moves: 0, layers: bony(deep ? [{ kind: "cancellous", in: both(union(grow(horns, 0.7), grow(roof, 0.7)), grow(bones0, 1.4)) }] : [], 1.5) },
    { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: deep ? cut(neckYellow(C), grow(roof, 0.8)) : neckYellow(C), lo: [-14, -46, -2], hi: [14, 28, 15], h: 0.6, moves: 0.1, layers: [{ kind: "yellow" }] },
    { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: cut(neckTheca(C, { rx: 8.6, rz: 5.6, bare: ["C6L"] }), grow(tumour, 0.35), 0.6), lo: [-17, -48, -9], hi: [17, 32, 8], h: deep ? 0.5 : 0.66, moves: 0.15, beats: 0.3, critical: true, layers: [{ kind: "theca" }] },
    { id: "tumour", name: n("the tumour", "肿瘤"), solid: tumour, lo: [-38, -20, -16], hi: [-6, 1, 5], h: deep ? 0.42 : 0.62, moves: 0.3, hidden: false, layers: [{ kind: "web", to: 0.6 }, { kind: "schwannoma" }] },
    { id: "deepfloor", solid: front, lo: [-62, -56, -34], hi: [62, 40, -8], h: 1.6, moves: 0.2, still: true, fibre: [0.3, 1, 0], layers: [{ kind: "stripped" }] },
    { id: "canal", solid: cut(cut((x, y, z) => Math.max((Math.hypot(x / 11.8, (z + 0.6) / 6.4) - 1) * 6.4 + 1.5 * fbm3(x / 4, y / 5, z / 4, 2) + 0.2, Math.abs(y + 9) - 34), grow(union(neckTheca(C, { rx: 8.6, rz: 5.6, bare: ["C6L"] }), tumour), 0.25)), grow(bones, 0.2)), lo: [-14, -46, -9], hi: [14, 28, 8], h: 0.8, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
    { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: deep ? cut(strip, (x) => 2.4 + x) : strip, lo: [-54, -60, -14], hi: [40, 38, 41], h: 1.15, moves: 0.12, loose: true, fibre: [0.3, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.2, 11 - z) }, { kind: "stripped" }] },
  ];
  return {
    ...(deep ? across(42, -2, 0.02, -8.5, -20.5, true) : across(92, 8, 0.06, -9, -11)), volumes: vols,
    tubes: [
      { id: "va", name: n("the left vertebral artery", "左椎动脉"), kind: "artery", pts: VA, r: 2, flow: "artery", critical: true, moves: 0.15 },
      { id: "root", name: n("the left C6 nerve root", "左侧C6神经根"), kind: "nerve", pts: ROOT, r: (u) => 1.5 + 0.6 * Math.exp(-(((u - 0.45) / 0.2) ** 2)), critical: true, moves: 0.25 },
    ],
    slits: [{ ...wall.slit, open: deep || undefined }],
    regions: {
      left: { in: "strip", region: (x, y) => Math.max(x + 2.5, Math.abs(y + 9) - 32), lo: [-41, -40, -13], hi: [-2.5, 23, 33], name: n("the left C5 and C6 laminae and transverse processes", "左侧C5、C6椎板与横突") },
      horns: { in: "bones", region: horns, lo: [-35.5, -23, -13], hi: [-24, 6, 5.5], name: n("the parts of the C5 and C6 transverse processes that block the beam", "C5、C6横突遮挡声束的部分") },
      roof: { in: "bones", region: roof, lo: [-18.4, -16.4, -2], hi: [-7.4, 0, 20], name: n("the edge of the C5 and C6 laminae over the mass", "肿瘤表面C5、C6椎板边缘") },
      thin: { in: "flavum", region: grow(roof, 0.9), lo: [-14, -17, -2], hi: [-6.6, 1, 15] },
      core: { in: "tumour", region: both(grow(ball, 0.6), (x, y, z) => Math.min(-10.4 - z, 0) + (z < -8.6 + 0.9 * fbm3(x / 3, y / 3, 1, 2) ? 2 : -0.1)), lo: [-37, -19, -10], hi: [-20, -1, 4.5], name: n("the middle of the tumour, piece by piece", "肿瘤中心，逐块切除") },
      rind: { in: "tumour", region: both(grow(ball, 0.6), (x) => x + 21), lo: [-37, -19, -16], hi: [-21, 0, 4.5], name: n("the rest of its capsule, off the nerve root", "残余包膜，自神经根表面剥离") },
      tail: { in: "tumour", region: (x) => -21.4 - x, lo: [-21.4, -19, -15], hi: [-6, 1, 5], name: n("its tail in the foramen and the canal", "椎间孔及椎管内的肿瘤尾部") },
    },
    props: [{ id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, -9, top - 1.5], up: [0, 1, 0], size: 60, args: { gap: 81, blade: 30, deep: 26, end: 50 }, shown: deep }],
    spots: { va: [VA[4][0] - 0.5, -8.4, 3], mass: [-28.6, -9.6, 4], side: [-13, -8, 2], lamina: [-11, -9, 9], tp5: [-28.5, 0, -2], tp6: [-29, y6, -2], rootA: ROOT[2], rootB: ROOT[3], rootC: ROOT[4], bleed: [-20, -9, 4], bed: [-22, -9, -4], cap: [-29, -9.6, 2.6] },
    lo: [-66, -62, -34], hi: [66, 46, 46], drape: { shape: "slot", w: 136, h: 104, z: top - 4 }, breathes: [0, 0, 0.4],
  };
}
const level = (): FieldSpec => ({ ...screen(C, "lat", { size: 116, at: [0, -8, -4], h: 1.25 }), props: [{ id: "needle", name: n("the marker needle, at C5/6", "定位针（C5/6）"), model: "wire", at: [-10, -11, 15], dir: [0, -0.16, 1], up: [0, 1, 0], size: 0.8, args: { length: 2, out: 60 } }], spots: { c5: [0, 0, -15], c6: [0, y6, -15], c7: [0, C.at.C7[1] - 4, 30] } });
op({
  num: 52, field: () => field(), also: { level, micro: () => field(true) },
  steps: {
    incision: [
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm, from the side: bring the marker needle to C5/6", "C臂侧位透视：将定位针对准C5/6") }, { do: "look", spots: ["c7", "c6", "c5"], say: n("Count up from the long process of C7: the needle points at C5/6", "从C7长棘突向上计数：定位针指向C5/6") },
      { do: "cut", in: "main", slit: "wound", to: 9 },
    ],
    muscles: [
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go down the midline ligament to the spinous processes", "沿项韧带切开至棘突") }, { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.62, say: n("Strip the left side only, out to the transverse processes", "仅剥离左侧，直至横突") }, { do: "seal" },
    ],
    "drill-tp": [
      { do: "hold", at: "va", tool: "doppler", s: 2.2, of: n("the vertebral artery: find it before you drill", "椎动脉：磨骨前先定位"), reads: { label: n("Depth of the artery", "椎动脉深度"), from: 0, to: 14, unit: "mm" } },
      { do: "eat", region: "horns", tool: "burr", share: 0.62, say: n("Drill away only the bone that blocks the beam. The artery lies deeper and nearer the midline", "仅磨除遮挡声束的骨质，椎动脉位于其深部内侧") },
    ],
    pocus: [
      { do: "hold", at: "mass", tool: "pocus", s: 2, of: n("the mass: round, dark, sharp edged", "肿块：圆形低回声，边界清楚"), reads: { label: n("Width of the mass", "肿块横径"), from: 0, to: 15, unit: "mm" } },
      { do: "hold", at: "tp6", tool: "pocus", s: 1.8, of: n("the tail of the mass running into the foramen, and the artery beside it", "肿块尾部伸入椎间孔，椎动脉位于其旁") },
    ],
    laminae: [
      { do: "eat", region: "roof", tool: "burr", share: 0.7, then: (t) => t.clear("thin") }, { do: "seal" },
      { do: "look", in: "micro", spots: ["cap", "side"], say: n("Under the microscope: a firm, round mass in a clean capsule. The nerve root runs along its front, out of sight", "显微镜下：肿块质韧、圆形、包膜完整，神经根走行于其腹侧") },
    ],
    resect: [
      { do: "hold", at: "cap", tool: "bipolar", s: 1.6, of: n("the vessels on the capsule", "包膜表面血管") },
      { do: "eat", region: "core", tool: "cusa", share: 0.7, say: n("Hollow the tumour out piece by piece. Do not pull on it", "逐块掏空肿瘤，不可牵拉") },
      { do: "clear", region: "rind", tool: "micro-dissector", share: 0.6, say: n("Now fold the thin capsule in and ease it off the nerve root in front", "将变薄的包膜向内翻，自腹侧神经根表面轻柔剥离") },
      { do: "eat", region: "tail", tool: "cusa", share: 0.6, say: n("From the canal side, follow the tail out through the foramen, in front of the joint", "自椎管侧沿椎间孔切除尾部（关节突前方）") },
      { do: "look", spots: ["rootA", "rootB", "rootC"], say: n("The root is whole from the dura to the end of the wound. Send the pieces for histology", "神经根自硬膜至术野外侧完整。标本送病理") },
    ],
    "pocus-confirm": [{ do: "hold", at: "bed", tool: "pocus", s: 2.2, of: n("the empty bed: no mass left, and the artery still flows", "瘤床：无肿瘤残留，椎动脉血流通畅"), reads: { label: n("Mass still seen", "残留肿块"), from: 15, to: 0, unit: "mm" } }],
    closure: [
      { do: "seal", tool: "bipolar", first: (t) => {
        // what still oozes lies on the raw muscle and bone, clear of the root
        const f = t.field, eye = f.spec.camera.at;
        for (const x of f.blood.sources) x.open = 0;
        [[-30, 2], [-31, -4], [-9, -15.5]].forEach(([x, y], i) => { const h = f.pick(eye, norm(sub([x, y, x < -20 ? -6 : 6], eye)), { tubes: false, pieces: false }); if (h) f.blood.open(`raw${i}`, h.world, "ooze", 1.6 * f.unit ** 2); });
      } },
      { do: "wash", in: "main", ml: 300, at: "side", first: (t) => t.field.show("tumour", false), then: (t) => { t.field.show("spread", false); t.field.slit("wound").want = 34; } },
      { do: "stitch", slit: "wound", n: 12, first: (t) => t.field.show("spread", false), say: n("Close muscle, fascia and skin in layers", "逐层缝合肌肉、筋膜和皮肤") },
    ],
  },
  hazards: { "blind-tp-drill": { hurts: ["va"] }, "en-bloc-pull": { hurts: ["root"] } },
  synthetic: ["length of the incision (8 cm)", "level check with a marker needle", "Doppler search for the artery before the drilling, and its depth", "how much of the transverse processes, laminae and joint edge is drilled", "that the tumour was hollowed out first and its capsule then eased off the root", "sizes of the vertebrae and the course of the root", "wash and layered closure"],
});
