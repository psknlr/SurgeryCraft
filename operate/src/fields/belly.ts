/** The open belly: a wound held apart by a ring, the bowel and organs in its depth. Skin at z ≈ 0, the way out +z. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { both, rind, rough, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";
import { bed, over } from "./pocket.ts";

/** The wall round the wound, w × h mm inside, `fat` thick, with its cut face showing skin, fat, muscle and peritoneum. */
export function rim(w: number, h: number, o: { fat?: number; chest?: boolean } = {}): VolSpec {
  const fat = o.fat ?? 20, deep = fat + 17, hole = (x: number, y: number): number => (Math.hypot(x / (w / 2), y / (h / 2)) - 1) * Math.min(w, h) * 0.5;
  const top = (x: number, y: number): number => { const e = hole(x, y); return 6 * Math.exp(-e / 14) - 0.0012 * (x * x + y * y * 0.6); };
  // the edge rolls outward over the ring
  const solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep, -hole(x, y) + 0.10 * (top(x, y) - z)) * 0.85, 0.8, 9, 6);
  const W = w / 2 + 36, H = h / 2 + 33;
  return { id: "wall", name: n("the wound edge", "切口边缘"), solid, lo: [-W, -H, -deep - 26], hi: [W, H, 9], h: 1.9, moves: 0.3, still: true, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2.2 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 1.8 }, { kind: "muscle", in: (x, y, z) => top(x, y) - z - deep + 2 }, { kind: "peritoneum" }] };
}
/** The open belly around whatever `volumes` lie in it: wall, ring, drape and lamp view. `size` is how wide the picture is. */
export function belly(o: { w?: number; h?: number; size?: number; fat?: number; ring?: boolean; tilt?: number } = {}): Pick<FieldSpec, "view" | "size" | "camera" | "drape" | "breathes" | "lo" | "hi" | "down"> & { wall: VolSpec; ring: NonNullable<FieldSpec["props"]> } {
  const w = o.w ?? 170, h = o.h ?? 190, size = o.size ?? Math.max(w * 1.15, h * 0.95);
  return {
    ...over(size, o.tilt ?? 0.22), wall: rim(w, h, { fat: o.fat }),
    ring: o.ring === false ? [] : [{ id: "ring", name: n("the ring retractor", "环形拉钩"), model: "retractor-ring", at: [0, 0, 9], size: 60, args: { w: w * 0.5 + 9, h: h * 0.5 + 9 }, shown: true }],
    drape: { shape: "slot", w: w + 62, h: h + 56, z: -7 }, breathes: [0, 0, 1.4], lo: [-w / 2 - 20, -h / 2 - 20, -95], hi: [w / 2 + 20, h / 2 + 20, 12],
  };
}
/** The skin before it is opened and as it is closed: a midline cut (or `dir: "x"`, across). Its wound is "wound". */
export function skinOf(o: { len?: number; fat?: number; dir?: "x" | "y"; at?: [number, number]; w?: number; h?: number; name?: [string, string]; thread?: "staples" | "nylon" } = {}): FieldSpec {
  const len = o.len ?? 150, w = o.w ?? 220, h = o.h ?? 230, b = bed({ id: "skin", w, h, fat: o.fat ?? 18, deep: 48, dome: [16, 8], len, dir: o.dir ?? "y", cut: (o.fat ?? 18) + 6, max: 44, vox: 1.9, at: o.at, name: o.name ?? ["the abdominal wall", "腹壁"], thread: o.thread ?? "staples" });
  const navel: V3 = [0, -4, 0], solid: Sdf = (x, y, z) => Math.max(b.volume.solid(x, y, z), Math.abs(x) - w * 0.43 - 5, Math.abs(y) - h * 0.44 - 5, z + 7.5 * Math.exp(-(((x - navel[0]) / 7) ** 2) - ((y - navel[1]) / 9) ** 2) - b.top(x, y));
  return { ...over(Math.max(w, h) * 0.86), volumes: [{ ...b.volume, solid, layers: [{ kind: "skin", in: both(rind(solid, 2.4), (x, y, z) => b.top(x, y) - z - 14) }, ...b.volume.layers.slice(1)] }], slits: [b.slit], drape: { shape: "slot", w: w * 0.86, h: h * 0.88, z: -6 }, breathes: [0, 0, 1.4], lo: [-w / 2, -h / 2, -52], hi: [w / 2, h / 2, 12] };
}
