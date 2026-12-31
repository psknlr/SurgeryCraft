/** 71 · A fatty cancer of the right cord come back in the scrotum after two hernia repairs: both groins and a long cut down the scrotum, the right cord tied high between scar and mesh, testis, cord and mass out in one piece, then the left testis. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, tube, blend } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { canal, canalAt, groinTop, scrotum, type V3 } from "../fields/neck.ts";
import { n, op } from "./book.ts";

const right = (): FieldSpec => canal({ side: 1, redo: true });
/** The left testis, drawn up out of the wound on its cord. */
const up = (u: number, v: number, z: number): V3 => { const [x, y] = canalAt(u, v); return [-x, y, z]; };
const T = up(40, -20, 13), testis = rough(blend(4, ellipsoid(T, [22, 14, 13]), ellipsoid([T[0] + 4, T[1] + 11, T[2] - 2], [17, 5, 6])), 0.3, 8), stem = tube([up(-22, 0, -32), up(0, -1, -22), up(20, -8, -4), T], 7);
const lifted: VolSpec = { id: "delivered", name: n("the left testis on its cord", "提出切口的左侧睾丸及精索"), hidden: true, solid: blend(6, testis, stem), lo: [T[0] - 26, T[1] - 18, -42], hi: [Math.max(T[0] + 26, 34), Math.max(T[1] + 20, 40), 28], h: 1.05, critical: true, layers: [{ kind: "nk-testis", in: (x, y, z) => testis(x, y, z) - stem(x, y, z) }, { kind: "nk-cremaster" }] };
const left = (): FieldSpec => canal({ side: -1, vols: [lifted], margins: [{ id: "leftT", in: "delivered", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [T], name: n("the left testis and cord", "左侧睾丸及精索") }] });
void groinTop;
const lose = (ml: number) => (t: Theatre): void => t.body.lose(ml);
const tied = (t: Theatre): void => { for (const i of ["vessels", "vas"]) t.field.trim(i, 0.29, 1); };

op({
  num: 71, field: right, also: { scrotum, left },
  steps: {
    "right-incision": [
      { do: "cut", slit: "wound", say: n("Cut along the old scar in the right groin, 9 cm, down to the external oblique", "沿右腹股沟旧瘢痕切开约9 cm，直达腹外斜肌腱膜") }, { do: "open", slit: "wound" }, { do: "seal", then: lose(15) },
    ],
    canal: [
      { do: "cut", slit: "roof", say: n("Open the external oblique along its fibres. It is stuck to what lies beneath", "顺纤维方向切开腹外斜肌腱膜，其与深面组织粘连") }, { do: "open", slit: "roof" },
      { do: "eat", region: "scar", tool: "scissors", share: 0.55, say: n("Dense scar with the old mesh in it. Cut through scar and mesh wide of the cord. Mesh that sticks to the cord stays on it and comes out with it", "致密瘢痕内可见旧补片。离开精索一段距离切断瘢痕与补片，粘在精索上的补片不剥离，随标本一并切除"), then: (t) => { t.field.show("meshmid", false); t.body.lose(25); } },
      { do: "look", spots: ["cord", "ring"], say: n("There is the cord: swollen, with fatty tissue in it, between scar and mesh", "辨认精索：位于瘢痕与补片之间，增粗，内有脂肪样组织") },
    ],
    "cord-control": [
      { do: "clear", region: "loose", tool: "nk-finger", share: 0.5, say: n("Free the cord all round, up to the internal ring", "沿精索全周钝性游离，直至内环") },
      { do: "place", prop: "tape", tool: "holder", tol: 4, say: n("Pass a tape round it and lift", "绕过牵引带，提起精索") },
      { do: "clear", region: "bare", tool: "dissector", share: 0.5, say: n("At the internal ring open its coverings and show the vessels and the vas", "于内环口处分开精索被膜，显露精索血管与输精管") },
      { do: "clip", tube: "vessels", at: [0.17], kind: "clamp", tool: "nk-soft-clamp", say: n("Put a soft clamp on the vessels before anyone touches the scrotum", "在处理阴囊内容物之前，先以软钳控制精索血管") }, { do: "clip", tube: "vas", at: [0.17], kind: "clamp", tool: "nk-soft-clamp" },
    ],
    "high-ligation": [
      { do: "clip", tube: "vessels", at: [0.215, 0.33], kind: "tie", tool: "tie", say: n("Transfix and tie the vessels at the internal ring, by themselves", "于内环口单独贯穿缝扎精索血管") }, { do: "divide", tube: "vessels", at: 0.275 },
      { do: "clip", tube: "vas", at: [0.215, 0.33], kind: "tie", tool: "tie", say: n("Tie the vas by itself", "单独结扎输精管") }, { do: "divide", tube: "vas", at: 0.275 },
      { do: "unclamp", tube: "vessels" }, { do: "unclamp", tube: "vas" },
      { do: "look", spots: ["stumpV"], say: n("The tied stump is dry. Then let it go", "残端结扎牢固、无出血后方可松开") },
    ],
    "scrotal-incision": [
      { do: "cut", in: "scrotum", slit: "scrotal", tool: "scalpel", say: n("Cut down the length of the scrotum, 9 cm, so that the mass can come out whole", "作阴囊纵行切口约9 cm，以便肿物完整取出"), then: lose(20) }, { do: "open", slit: "scrotal" }, { do: "seal" },
      { do: "clear", region: "film", tool: "nk-finger", share: 0.42, say: n("Work round the mass with a finger, outside its covering. Do not enter it", "手指沿包膜外钝性分离肿物全周，勿进入肿瘤"), then: lose(40) },
      { do: "clip", tube: "guber", at: [0.36, 0.64], kind: "tie", tool: "tie" }, { do: "divide", tube: "guber", at: 0.5 },
    ],
    "right-removal": [
      { do: "look", spots: ["m0", "m1", "m2"], tool: "nk-mark-stitch", s: 0.7, say: n("Mark the cord end, the front and the outer side with stitches, before it moves", "离体前以缝线标记精索断端、前面及外侧"), then: (t) => { for (const i of ["d0", "d1", "d2"]) t.field.show(i); } },
      { do: "take", margin: "whole", tool: "hand", first: (t) => { for (const i of ["d0", "d1", "d2"]) t.field.show(i, false); }, say: n("Bring the testis, cord and mass out through the scrotum in one piece, 13 × 9 × 5.5 cm", "将睾丸、精索及肿物经阴囊切口整块取出，约13 cm × 9 cm × 5.5 cm"), then: (t) => { t.field.show("film", false); t.body.lose(50); } },
    ],
    "left-orchiectomy": [
      { do: "press", label: n("Stop before the second testis. It cannot be told from the mass by eye or hand, the scans say it is involved, and his consent covers it", "切除第二个睾丸前暂停核对：肉眼与触诊无法将其与肿块分开，影像提示受累，知情同意已包括此项"), cue: "tick", say: n("If the left testis had come away clean, a frozen section would come first, to keep it if possible. In the report the left side proved free of tumour", "如左侧睾丸能与肿块分开，应先送冰冻，争取保留。原报告中左侧术后证实无肿瘤") },
      { do: "cut", in: "left", slit: "wound" }, { do: "open", slit: "wound" }, { do: "cut", slit: "roof" }, { do: "open", slit: "roof" },
      { do: "clear", region: "loose", tool: "nk-finger", share: 0.45, say: n("Free the left cord. No scar here", "游离左侧精索，此侧无瘢痕") }, { do: "place", prop: "tape", tool: "holder", tol: 4 }, { do: "clear", region: "bare", tool: "dissector", share: 0.45 },
      { do: "clip", tube: "vessels", at: [0.215, 0.33], kind: "tie", tool: "tie" }, { do: "divide", tube: "vessels", at: 0.275 }, { do: "clip", tube: "vas", at: [0.215, 0.33], kind: "tie", tool: "tie" }, { do: "divide", tube: "vas", at: 0.275 },
      { do: "take", margin: "leftT", tool: "hand", first: (t) => { tied(t); for (const i of ["cord", "filler", "tape"]) t.field.show(i, false); t.field.show("delivered"); }, say: n("Push the left testis up out of the scrotum on its cord and take it out", "将左侧睾丸自阴囊推出切口，连同精索一并取出"), then: lose(20) },
    ],
    haemostasis: [
      { do: "look", spots: ["stumpV"], say: n("The left stump: dry", "左侧精索残端：无出血") }, { do: "seal" },
      { do: "look", in: "main", spots: ["stumpV"], first: (t) => { tied(t); for (const i of ["cord", "tape", "filler"]) t.field.show(i, false); }, say: n("The right stump at the internal ring, beside what is left of the mesh: dry. Nothing hard is felt here", "右侧内环口残端（位于剩余补片旁）：无出血，触诊无硬结") }, { do: "seal" },
      { do: "wash", in: "scrotum", at: "bed", ml: 500 }, { do: "seal" }, { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("Leave a drain in the scrotum, out through its own stab", "阴囊内留置引流管，另戳孔引出") },
    ],
    closure: [
      { do: "stitch", slit: "scrotal", n: 9, say: n("Close the scrotum: dartos, then skin", "缝合阴囊肉膜及皮肤") },
      { do: "stitch", in: "main", slit: "roof", n: 7, say: n("Close the right external oblique", "缝合右侧腹外斜肌腱膜") }, { do: "stitch", slit: "wound", n: 8, say: n("Close the right groin in layers", "逐层缝合右腹股沟切口") },
      { do: "stitch", in: "left", slit: "roof", n: 7, say: n("Close the left external oblique", "缝合左侧腹外斜肌腱膜") }, { do: "stitch", slit: "wound", n: 8, say: n("Close the left groin in layers", "逐层缝合左腹股沟切口") },
    ],
  },
  hazards: { piecemeal: { hurts: ["mass"] } },
  synthetic: [
    "the pause before the second testis, and that it could not be told from the mass: the record gives the scans only",
    "length and line of both groin cuts (9 cm, the right one in the old scar) and of the scrotal cut (9 cm)",
    "that the mesh lay in the scar over the front of the cord, that what stuck to the cord came out with it, and how much was left",
    "the tape and the soft clamps on the cord at the internal ring",
    "vessels and vas tied and cut separately, two ties on each side of the cut",
    "how the 13 × 9 × 5.5 cm of the mass, the testis and the cord lie in the scrotum, and which parts are fatty and which solid",
    "three marking stitches",
    "the left testis brought out through the left groin",
    "the scrotal drain",
    "blood loss (about 0.2 L in the model; none is recorded) and how it is shared out",
    "layers and number of stitches at closure; how the canal floor was repaired is not recorded and is not shown", "the right testis, cord and mass brought out through the scrotal cut, and the gubernaculum tied",
  ],
});
