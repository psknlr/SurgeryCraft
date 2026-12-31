/** 049 · A cyst on the right T10 root in the T10/11 foramen: opened under the microscope, the leak shown by lung inflation, plugged and packed with her own muscle and fat. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3 } from "../core/noise.ts";
import { both, box, cut, ellipsoid, grow, rough, sphere, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { across, back, bony, cling, column, screen, theca, yellow } from "../fields/spine.ts";
import { n, op } from "./book.ts";

const C = column(["T9", "T10", "T11"], "T10", { scale: 0.95, bend: 1.5 });
const TOP = 46, AT: V3 = [27, -14.5, -10.5], RAD: V3 = [18.5, 12.5, 15], WIN: V3 = [14.6, -13.4, 9], LEAK: V3 = [16.5, -11.4, -15.5];
const ROOT: V3[] = [[5.5, -3.4, -1.5], [10.5, -7.4, -7], [15.5, -11.6, -18.2], [22, -14.4, -22.6], [31, -16.6, -22.8], [41, -18.6, -17], [48, -20, -11]];

/** `deep`: the same place through the microscope, as the first part left it. */
function field(deep = false): FieldSpec {
  const cyst0 = rough(ellipsoid(AT, RAD), 0.5, 7, 3), shell: Sdf = (x, y, z) => { const d = cyst0(x, y, z); return Math.max(d, -d - 1.25); };
  const room = grow(cyst0, 0.7), window = rough(box([WIN[0], WIN[1], 14], [7.5, 7.4, 13.5], 3), 0.7, 3.2, 6);
  const bones0: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 44) d = Math.min(d, C.bones[id](x, y, z), C.ribs[id](x, y, z)); return d; };
  const bones = cut(bones0, room, 1.5), open = cut(bones, window, 0.6);
  const flav = cut(yellow(C), room), dura = cut(theca(C, { rx: 6.8, rz: 5.8, z: -0.4, out: -4 }), grow(room, 0.6), 1);
  const wall = back({ top: TOP, fat: 9, len: 76, w: 122, h: 112, floor: 1, slot: 3.5, max: 46, h0: deep ? 1.4 : 1.55, dome: 6, at: [12, -12] });
  // fat and fascia over the cyst, between the bones
  const sheet: Sdf = (x, y, z) => Math.max(cyst0(x, y, z) - 2.9 - 1.6 * fbm3(x / 5, y / 5, z / 5, 2), 0.55 - cyst0(x, y, z), -2 - z);
  const veil = cut(cut(sheet, grow(bones0, 0.1)), grow(union(dura, flav), 0.2));
  const strip = cut(cling(bones0, { by: 3.4, wide: 60, bed: (x) => 12.5 - 0.0025 * x * x, floor: (x) => (x > 17 ? 4.2 : 8) }), grow(cyst0, 2.4));
  const under: Sdf = (x, y, z) => { const t = -17 - 0.012 * Math.max(0, Math.abs(x) - 16) ** 2 * 0.4 + 1.2 * fbm3(x / 8, y / 10, 2, 2); return Math.max(z - t, t - 6 - z, 13 - Math.abs(x)) * 0.8; };
  const cap = (r: number): Sdf => (x, y, z) => Math.max(Math.hypot((x - 17) / 1.12, y + 13.4) - r, -4 - z);
  const h = deep ? 0.52 : 0.85, lo: V3 = deep ? [-8, -42, -27] : [-22, -52, -24], hi: V3 = deep ? [48, 16, 26] : [54, 42, 36];
  const vols: VolSpec[] = [
    { ...wall.volume, moves: 0.5 },
    { id: "bones", name: n("the bones, T9 to T11", "T9～T11骨性结构"), solid: deep ? open : bones, lo, hi, h, moves: 0, layers: bony(deep ? [{ kind: "cancellous", in: both(grow(window, 0.8), grow(bones0, 1.5)) }] : [], 1.7) },
    { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: deep ? cut(flav, window) : flav, lo: [-15, -44, -4], hi: [15, 30, 18], h: 0.62, moves: 0.1, layers: [{ kind: "yellow" }] },
    { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: dura, lo: [-16, -48, -12], hi: [22, 36, 8], h: deep ? 0.5 : 0.7, moves: 0.12, beats: 0.2, critical: true, layers: [{ kind: "theca" }] },
    { id: "canal", solid: cut(cut((x, y, z) => Math.max((Math.hypot(x / 11.5, (z + 1.4) / 6.6) - 1) * 6.6 + 1.6 * fbm3(x / 4, y / 5, z / 4, 2) + 0.3, Math.abs(y + 14) - 34), grow(union(dura, room), 0.3)), grow(deep ? open : bones, 0.2)), lo: [-14, -50, -10], hi: [14, 22, 5], h: 0.8, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
    { id: "floor", solid: cut(under, room), lo: [-60, -56, -34], hi: [60, 40, -10], h: 1.9, moves: 0.2, still: true, layers: [{ kind: "pleura" }] },
    { id: "veil", name: n("the fat and fascia over the cyst", "囊肿表面的脂肪与筋膜"), solid: veil, lo: [2, -34, -4], hi: [50, 4, 16], h: 0.62, moves: 0.3, loose: true, layers: [{ kind: "lobes" }] },
    { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: deep ? cut(strip, (x) => 2.6 - x) : strip, lo: [-24, -58, 0], hi: [58, 34, 38], h: 1.15, moves: 0.12, loose: true, fibre: [0.35, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.4, 14 - z) }, { kind: "stripped" }] },
  ];
  if (deep)
    vols.push(
      { id: "cyst", name: n("the wall of the cyst", "囊肿壁"), solid: shell, lo: [6, -29, -27], hi: [48, 0, 6.5], h: 0.46, moves: 0.35, layers: [{ kind: "web" }] },
      { id: "pack", name: n("the packing", "填塞物"), solid: sphere([24, -14, -38], 1.2), lo: [7, -28, -40], hi: [42, 0, 11], h: 0.58, moves: 0.2, layers: [{ kind: "glue" }, { kind: "stripped" }, { kind: "lobes" }, { kind: "sponge" }] },
    );
  else vols.push({ id: "packed", solid: rough(both(grow(cyst0, -0.4), (_x, _y, z) => z - 4), 0.9, 4), lo: [6, -29, -27], hi: [48, 0, 6.5], h: 0.95, moves: 0.2, hidden: true, layers: [{ kind: "glue", in: (x, y) => 3.2 - Math.abs(fbm3(x / 6, y / 6, 1, 2)) * 9 }, { kind: "stripped" }] });
  const inside = grow(cyst0, -1.35);
  return {
    ...(deep ? across(44, 0, 0.10, -13.4, 17, true) : across(92, 12, 0.13, -11, 12)),
    volumes: vols,
    tubes: deep ? [{ id: "root", name: n("the T10 nerve root", "T10神经根"), kind: "nerve", pts: ROOT, r: (u) => 1.75 + 0.75 * Math.exp(-(((u - 0.42) / 0.16) ** 2)), critical: true, moves: 0.25 }] : [],
    slits: [{ ...wall.slit, name: n("the incision, just right of the midline", "中线右侧切口"), open: deep || undefined }],
    regions: {
      right: { in: "strip", region: (x) => 2.6 - x, lo: [2.6, -52, 2], hi: [48, 26, 36], name: n("the right T10 transverse process and the T10/11 joint", "右侧T10横突与T10/11关节突关节") },
      window: { in: "bones", region: window, lo: [7, -21, 1], hi: [22.2, -5.8, 22], name: n("a window 1.5 × 1.5 cm at the lower edge of T10", "T10下缘约1.5 × 1.5 cm骨窗") },
      thin: { in: "flavum", region: window, lo: [5, -21, 1], hi: [16, -5, 18], name: n("the ligament under the window", "骨窗下的黄韧带") },
      ...(deep ? {
        veil: { in: "veil", region: cap(9.4), lo: [6, -23, -4], hi: [28, -4, 14], name: n("the cyst under its fat and fascia", "脂肪与筋膜下的囊肿") },
        plug: { in: "pack", region: rough(both(box([LEAK[0], LEAK[1], LEAK[2] + 2.2], [2.6, 2.6, 2.7], 1), inside), 0.3, 1.6), lo: [13, -15, -17.5], hi: [20, -8, -10], name: n("a 5 mm cube of her own muscle, into the leak", "0.5 cm自体肌肉块，填入漏口") },
        gluea: { in: "pack", region: both(ellipsoid([LEAK[0], LEAK[1] - 0.4, LEAK[2] + 4.6], [5.4, 4.6, 1.9]), inside), lo: [11, -17, -15], hi: [23, -6, -7.5], name: n("fibrin glue over the plug", "覆盖肌肉栓的纤维蛋白胶") },
        block: { in: "pack", region: rough(both(box([24, -14, -9], [10, 7.6, 9.2], 3), inside), 0.9, 3.5, 3), lo: [13, -23, -19], hi: [35, -5, 1], name: n("the cavity, with a block of muscle", "囊腔，以肌肉块填充") },
        fat: { in: "pack", region: rough(both(ellipsoid([17.5, -13, 0.4], [8.2, 7, 3.6]), grow(cyst0, 0.2)), 0.9, 3, 9), lo: [9, -21, -4], hi: [27, -5, 5], name: n("a little fat on the muscle", "肌肉表面少许脂肪") },
        gaps: { in: "pack", region: both(cut(cap(8.6), ellipsoid([17, -13.4, 0], [6.4, 5.6, 40])), (_x, _y, z) => Math.max(z - 5, -3 - z)), lo: [7, -23, -3], hi: [28, -4, 5.4], name: n("gelatin sponge in the gaps", "间隙内的明胶海绵") },
        glueb: { in: "pack", region: rough(both(cap(8.2), (x, y, z) => Math.abs(z - 5.2 + 0.02 * ((x - 17) ** 2 + (y + 13) ** 2)) - 1.3), 0.35, 4), lo: [7, -23, 1], hi: [27, -4, 7.4], name: n("fibrin glue over it all", "再次喷涂纤维蛋白胶") },
      } : {}),
    },
    margins: deep ? [{ id: "roof", in: "cyst", region: cap(7.2), lo: [8, -22, -4], hi: [27, -5, 6], width: 1.1, name: n("part of the cyst wall", "部分囊壁") }] : [],
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [12, -12, TOP - 2], up: [0, 1, 0], size: 60, args: { gap: 47, blade: 26, deep: 26, end: 44 }, shown: deep },
      ...(deep ? [{ id: "bead", name: n("CSF from in front of the root", "神经根前方涌出的脑脊液"), model: "bead", at: [LEAK[0] + 1, LEAK[1] + 0.4, LEAK[2] + 1.6] as V3, up: [0, 1, 0] as V3, size: 1.7 }] : []),
    ],
    spots: { tp: [25, 4.5, 21], facet: [13.5, -17, 13], hole: [15, -10, 12], puncture: [17, -13.4, 4.6], leak: LEAK, rootA: ROOT[2], rootB: ROOT[3], rootC: [27, -15.8, -22], bleed: [15, -13, 6], deep: [17, -13, -8], fascia: [12, -12, 30], donor: [37, -8, 30] },
    lo: [-58, -66, -36], hi: [70, 44, 50], drape: { shape: "slot", w: 112, h: 104, z: TOP - 4 }, breathes: [0, 0, 0.5], basin: deep ? (x, y, z) => cyst0(x, y, z) < -0.6 : undefined,
  };
}
const level = (): FieldSpec => ({ ...screen(C, "ap", { size: 142 }), props: [{ id: "needle", name: n("the marker needle, at the right T10/11 joint", "定位针（右侧T10/11关节突）"), model: "wire", at: [14, -14, 22], dir: [0.5, -0.12, 0.86], size: 0.9, args: { length: 2, out: 80 } }], spots: { t9: [0, C.at.T9[1], 0], t10: [0, 0, 0], t11: [0, C.at.T11[1], 0] } });
/** The lungs held inflated: pressure in the chest drives fluid down to the leak. */
const breathe = (t: Theatre, on: boolean): void => { if (on) t.body.add({ id: "valsalva", co: 0.86, hr: 1.05, on: 3, last: 14, off: 6 }); else t.body.end("valsalva"); };
op({
  num: 49, field: () => field(), also: { level, micro: () => field(true) },
  steps: {
    exposure: [
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm: bring the marker needle to the right T10/11 joint", "C臂透视：将定位针对准右侧T10/11关节突") },
      { do: "look", spots: ["t9", "t10", "t11"], say: n("Count T9, T10 and T11 before any cut", "切皮前逐一确认T9、T10、T11") },
      { do: "cut", in: "main", slit: "wound", to: 9 }, { do: "cut", slit: "wound", tool: "bovie", say: n("Go on through the fascia and split the right back muscles down to the bone", "切开筋膜，分开右侧椎旁肌直达骨面") },
      { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "right", tool: "elevator", share: 0.68 }, { do: "seal" },
      { do: "look", spots: ["tp", "facet"], say: n("Find the right T10 transverse process and the T10/11 joint", "确认右侧T10横突和T10/11关节突关节") },
    ],
    window: [
      { do: "drill", at: [WIN[0], -9.4, 14.6], to: [WIN[0], -9.4, 6.4], r: 1.9, vol: "bones", tool: "drill", of: n("a hole at the lower edge of the right T10 lamina", "右侧T10椎板下缘钻孔") },
      { do: "eat", region: "window", tool: "kerrison", share: 0.8, say: n("Widen the hole with the Kerrison punch to a window of 1.5 × 1.5 cm", "用椎板咬骨钳扩大至约1.5 × 1.5 cm骨窗"), then: (t) => t.clear("thin") },
      { do: "hold", at: "hole", tool: "probe", s: 1.5, of: n("the width of the window", "骨窗宽度"), reads: { label: n("Window", "骨窗"), from: 0, to: 1.5, unit: "cm", digits: 1 } },
    ],
    "open-cyst": [
      { do: "clear", in: "micro", region: "veil", tool: "micro-dissector", share: 0.6, say: n("Under the microscope: part the fat and fascia until the clear, bluish cyst shows", "显微镜下分开脂肪和筋膜，显露半透明囊肿") },
      { do: "drill", at: "puncture", to: [17, -13.4, 0.6], r: 0.7, vol: "cyst", tool: "cannula", of: n("the cyst wall: puncture it and let the fluid out", "囊壁：穿刺放液"), then: (t) => { t.field.blood.irrigate([17, -13.4, -4], 3, 5); t.field.blood.settle(); } },
      { do: "dry", say: n("Clear fluid runs out. Take it up with the sucker", "清亮脑脊液流出，用吸引器吸净") },
      { do: "sep", margin: "roof", tool: "microscissors", share: 0.8, say: n("Cut out part of the wall with the micro scissors. Leave what clings to the root", "用显微剪切除部分囊壁，保留与神经根粘连的囊壁") },
      { do: "take", margin: "roof", tool: "forceps", say: n("Take the piece out for histology", "取出囊壁，送病理") },
    ],
    explore: [
      { do: "look", spots: ["rootA", "rootB", "rootC"], s: 0.8, say: n("Follow the root along the inner and front wall of the cyst. It is stuck there: do not peel it", "沿囊肿内侧、前壁探查神经根。神经根与囊壁粘连，不可剥离") },
      { do: "hold", at: "leak", tool: "probe", s: 1.6, of: n("the angle beside the root: no leak to be seen", "神经根旁间隙：未见脑脊液漏") },
    ],
    valsalva: [
      { do: "dial", label: n("ask the anaesthetist to hold the lungs inflated at", "请麻醉医生鼓肺，维持气道压"), unit: "cmH₂O", min: 10, max: 50, step: 5, start: 15, ok: [30, 40], on: (t, v) => { if (v >= 30) breathe(t, true); } },
      { do: "look", spots: ["leak"], s: 1.4, first: (t) => { const p = t.field.props.get("bead")!; p.shown = 1; p.goalPhase = 1; t.field.blood.irrigate(LEAK, 2, 1.2); }, say: n("Now it shows: clear fluid wells up from in front of the root", "漏口显现：清亮脑脊液自神经根前方涌出"), then: (t) => breathe(t, false) },
    ],
    plug: [
      { do: "hold", in: "main", at: "donor", tool: "scissors", s: 1.8, of: n("the right back muscle at the edge of the wound: cut a 5 mm cube, then a block of 1.5 × 1.5 × 2 cm with a little fat", "切口右缘椎旁肌：剪取0.5 cm肌肉块，再取1.5 × 1.5 × 2 cm肌肉块（带少量脂肪）") },
      { do: "pack", in: "micro", region: "plug", layer: 1, first: (t) => { t.field.show("bead", false); t.field.blood.pool = 0; }, say: n("Press a 5 mm cube of her own muscle into the leak and hold", "将0.5 cm自体肌肉块压入漏口并保持") },
      { do: "pack", region: "gluea", layer: 0, tool: "fibrin", say: n("Fix it with fibrin glue", "用纤维蛋白胶固定") },
    ],
    pack: [
      { do: "pack", region: "block", layer: 1, say: n("Lay a block of muscle, 1.5 × 1.5 × 2 cm, softly into the cavity. Do not press it on the root", "将1.5 × 1.5 × 2 cm肌肉块松软填入囊腔，不可压迫神经根") }, { do: "pack", region: "fat", layer: 2 }, { do: "pack", region: "gaps", layer: 3 }, { do: "pack", region: "glueb", layer: 0, tool: "fibrin" },
    ],
    recheck: [
      { do: "dial", label: n("a second lung inflation, held at", "再次鼓肺，维持气道压"), unit: "cmH₂O", min: 10, max: 50, step: 5, start: 15, ok: [30, 40], on: (t, v) => { if (v >= 30) breathe(t, true); } },
      { do: "look", spots: ["puncture", "deep"], s: 1.2, say: n("Watch the whole field while the lungs are up: it stays dry", "鼓肺时观察整个术野：无脑脊液流出"), then: (t) => breathe(t, false) },
    ],
    closure: [
      { do: "wash", in: "main", ml: 200, at: "facet", first: (t) => { t.field.show("veil", false); t.field.show("packed"); } }, { do: "seal" },
      { do: "stitch", slit: "wound", n: 10, first: (t) => t.field.show("spread", false), say: n("Close muscle, fascia and skin in turn", "依次缝合肌肉、筋膜和皮肤") },
    ],
  },
  hazards: { "strip-root": { hurts: ["root", "dura"] } },
  synthetic: ["length and place of the incision (just right of the midline)", "exact site of the bone window (lower edge of the right T10 lamina, after the post-operative CT described)", "airway pressure of 30 to 40 cmH2O for the lung inflation", "sizes of the vertebrae and the course of the root inside the cyst", "source of the muscle and fat: from the edge of the same wound", "volume of the wash"],
});
