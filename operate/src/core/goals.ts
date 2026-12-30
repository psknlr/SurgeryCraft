/**
 * What the hands have to do at a recorded step, in the case files' own short form. A goal is met by the state of the
 * field, never by a click: tissue cut, a wound held open, a vessel closed, an implant seated.
 */
import type { Name } from "./field.ts";
import type { V3 } from "./vec.ts";
import type { Theatre } from "./theatre.ts";

export interface Read {
  label: Name;
  from: number;
  to: number;
  unit: string;
  digits?: number;
}
export type Goal = {
  /** Words for this step in place of the usual ones. */
  say?: Name;
  /** The instrument handed over (else the usual one for the task). */
  tool?: string;
  /** What follows when it is done. */
  then?: (t: Theatre) => void;
  /** What happens as it starts. */
  first?: (t: Theatre) => void;
  /** The field it is done in, when a case has more than one (`also`): stays there until another goal says otherwise. */
  in?: string;
  /** Name of what is worked on, when the field's own will not do. */
  of?: Name;
} & (
  | { do: "cut"; slit: string; to?: number }
  | { do: "open"; slit: string; share?: number }
  | { do: "clear"; region: string; share?: number }
  | { do: "eat"; region: string; share?: number }
  | { do: "sep"; margin: string; share?: number }
  | { do: "saw"; margin: string; share?: number }
  | { do: "take"; margin: string; to?: V3; part?: [number, number] }
  | { do: "reduce"; piece: string }
  | { do: "flap"; margin: string; turn: number; axis?: V3 }
  | { do: "drill"; at: V3 | string; to: V3 | string; r: number; vol?: string; prop?: string; beyond?: string; ok?: number }
  | { do: "place"; prop: string; from?: V3; hits?: number; tol?: number }
  | { do: "strike"; prop: string; hits?: number }
  | { do: "stitch"; slit: string; n?: number }
  | { do: "clip"; tube: string; at: number[]; kind?: "clip" | "tie" | "clamp" }
  | { do: "divide"; tube: string; at: number }
  | { do: "staple"; tube: string; at: number }
  | { do: "unclamp"; tube: string }
  | { do: "inject"; spots: (string | V3)[]; ml: number; tint?: number; swell?: number }
  | { do: "wash"; ml?: number; at?: string | V3 }
  | { do: "dry" }
  | { do: "seal"; share?: number }
  | { do: "hold"; at: string | V3; s: number; reads?: Read; cue?: string }
  | { do: "look"; spots: (string | V3)[]; s?: number }
  | { do: "dial"; label: Name; unit: string; min: number; max: number; step: number; start: number; ok: [number, number]; on?: (t: Theatre, v: number) => void }
  | { do: "press"; label: Name; cue?: string }
  /** The scene stops: what `say` holds is put up over the field, and play goes on only when the reader presses `label`. */
  | { do: "note"; label: Name; cue?: string }
  | { do: "bend"; from: number; to: number; zero?: number }
  | { do: "thread"; prop: string; route: string | string[]; from?: number; to: number; tol?: number }
  | { do: "inflate"; prop: string; label?: Name; unit?: string; ok: [number, number]; max: number; s?: number; on?: (t: Theatre, v: number) => void }
  | { do: "deploy"; prop: string; s?: number }
  | { do: "pack"; region: string; layer: number; share?: number }
);
export type Do = Goal["do"];

export const USUAL: Record<Do, string> = {
  cut: "scalpel", open: "retractor", clear: "dissector", eat: "burr", sep: "bovie", saw: "saw", take: "forceps", reduce: "clamp-forceps", flap: "forceps", drill: "drill", place: "hand", strike: "mallet", stitch: "needle", clip: "clip", divide: "scissors", staple: "stapler", unclamp: "vessel-clamp", inject: "syringe", wash: "irrigator", dry: "suction", seal: "bipolar", hold: "probe", look: "eye", dial: "hand", press: "hand", note: "hand", bend: "hand", thread: "wire", inflate: "inflator", deploy: "catheter", pack: "packer",
};

const N = (en: string, zh: string): Name => ({ en, zh });
/** The usual words: what to do, with {x} for what it is done to. */
export const WORDS: Record<Do | "holdPlain", Name> = {
  cut: N("Cut along the line: {x}. A slow stroke cuts deeper", "沿标线切开：{x}。刀走得越慢，切得越深"),
  open: N("Hook the edge and drag it apart: {x}", "勾住切缘向外拖开：{x}"),
  clear: N("Stroke the tissue away until you see {x}", "来回推剥，直到看清{x}"),
  eat: N("Work over the marked area and take it down: {x}", "在标记范围内逐步去除：{x}"),
  sep: N("Follow the marked border and free it: {x}", "沿标记边界分离：{x}"),
  saw: N("Keep to the marked plane and cut right through: {x}", "保持在标记平面内完全截断：{x}"),
  take: N("Take hold and lift it out: {x}", "夹住并取出：{x}"),
  reduce: N("Take hold and draw it back into place: {x}", "夹住并复位：{x}"),
  flap: N("Take the free edge and turn it into the defect: {x}", "提起游离缘，转入缺损区：{x}"),
  drill: N("Start on the mark, line up the dot, and stop when the gauge is full: {x}", "从标记点进入，让圆点居中，刻度到位即停：{x}"),
  place: N("Bring it to its place and let go when it sits: {x}", "移到位，贴合后松手：{x}"),
  strike: N("Seat it with steady blows, and stop when the note rises: {x}", "稳稳击入，音调升高即停：{x}"),
  stitch: N("Take a bite on one side and drag across to the other: {x}", "一侧进针，拖到对侧出针：{x}"),
  clip: N("Close it at the marks: {x}", "在标记处夹闭：{x}"),
  divide: N("Divide it between the closures: {x}", "在两处夹闭之间剪断：{x}"),
  staple: N("Set the jaws across it, hold until it is compressed, then let go to fire: {x}", "钳口横跨，按住压榨，松手击发：{x}"),
  unclamp: N("Take the clamp off and watch: {x}", "松开血管夹并观察：{x}"),
  inject: N("Press at each mark and hold while it goes in: {x}", "在每个标记点按住注入：{x}"),
  wash: N("Hold and sweep to wash out: {x}", "按住并移动冲洗：{x}"),
  dry: N("Clear the field with suction", "用吸引器清理术野"),
  seal: N("Find what is bleeding and seal it", "找到出血点并止血"),
  hold: N("Hold it on the mark and watch the reading: {x}", "放在标记处并保持，观察读数：{x}"),
  /** A hold with nothing to read. */
  holdPlain: N("Hold it on the mark until it is done: {x}", "放在标记处保持，直至完成：{x}"),
  look: N("Look at each marked place: {x}", "逐一观察标记处：{x}"),
  dial: N("Set {x}", "设定{x}"),
  press: N("{x}", "{x}"),
  note: N("{x}", "{x}"),
  bend: N("Hold the limb and move the joint through its arc, both ways", "扶住肢体，把关节在两个方向上活动到位"),
  thread: N("Hold to advance. Ease off when it resists: {x}", "按住推进，遇阻力即松：{x}"),
  inflate: N("Hold to raise the pressure, and stop in the green: {x}", "按住加压，到绿色区即停：{x}"),
  deploy: N("Slide it into line with the marks, then hold to release it: {x}", "移到标记处对齐，按住释放：{x}"),
  pack: N("Press the material in until the space is full: {x}", "逐步压实填满：{x}"),
};
