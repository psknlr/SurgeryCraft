/** Inside a hollow organ, down the barrel of a flexible scope: airway, gullet, colon, bladder. The scope looks along −z. */
import type { FieldSpec } from "../core/field.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import { noise3 } from "../core/noise.ts";
import { clamp, Curve, type V3 } from "../core/vec.ts";

export interface Way {
  path: V3[];
  r: number | ((u: number) => number);
}
/** The wall round one or more hollow ways joined (trachea and bronchi). Rings stand out of it every `gap` mm; `flat` leaves the back wall soft. */
export function hollow(ways: Way[], o: { wall?: number; ring?: number; gap?: number; folds?: number; join?: number; seed?: number } = {}): { solid: Sdf; inside: Sdf } {
  const c = ways.map((w) => ({ c: new Curve(w.path, 10), r: typeof w.r === "number" ? (): number => w.r as number : (w.r as (u: number) => number) })), wall = o.wall ?? 4, ring = o.ring ?? 0, gap = o.gap ?? 5, folds = o.folds ?? 0, k = o.join ?? 3, seed = o.seed ?? 0;
  const inside: Sdf = (x, y, z) => {
    let d = 1e9;
    for (const w of c) {
      const q = w.c.nearest([x, y, z]), s = q.u * w.c.length, a = Math.atan2(y, x);
      let r = w.r(q.u);
      if (ring) r -= ring * (0.5 + 0.5 * Math.cos((s / gap) * 2 * Math.PI)) ** 2 * clamp(0.75 + Math.sin(a) * 1.2, 0, 1);
      if (folds) r -= folds * Math.max(0, Math.sin((s / gap) * Math.PI + 1.6 * Math.sin(a * 1.5 + seed + Math.floor(s / gap)))) ** 5;
      const e = q.d - r, h = Math.max(k - Math.abs(d - e), 0) / k;
      d = Math.min(d, e) - h * h * k * 0.25;
    }
    return d + 0.25 * noise3(x * 0.3, y * 0.3, z * 0.3 + seed);
  };
  return { inside, solid: (x, y, z) => { const d = inside(x, y, z); return Math.max(-d, d - wall); } };
}
/** A rounded growth on a short stalk. */
export const polyp = (at: V3, r: number, foot: V3, stalk: number): Sdf => rough((x, y, z) => {
  const a = ellipsoid(at, [r, r * 0.94, r * 1.08])(x, y, z), px = x - foot[0], py = y - foot[1], pz = z - foot[2], bx = at[0] - foot[0], by = at[1] - foot[1], bz = at[2] - foot[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1), b = Math.hypot(px - bx * h, py - by * h, pz - bz * h) - stalk, q = Math.max(3 - Math.abs(a - b), 0) / 3;
  return Math.min(a, b) - q * q * 0.75;
}, 0.45, 2.6, 7);
/** The scope's own view: at the origin looking down −z. */
export const down = (size: number, far: number, fov = 74): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "lumen", size, camera: { at: [0, 0, 0], target: [0, 0, -far], up: [0, 1, 0], fov } });
