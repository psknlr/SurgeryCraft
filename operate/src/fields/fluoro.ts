/** The X-ray screen: chest and heart, belly, head or pelvis as the C-arm sees them. x to the picture's right (the patient's left), y towards the head, z towards the operator. Volumes give only what they stop. */
import type { PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import { blend, both, capsule, cut, ellipsoid, rough, tube, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";

/** A row of vertebrae up the picture. */
export function spine(x: number, y0: number, y1: number, z = -60, w = 16, tall = 24): Sdf {
  const s: Sdf[] = [];
  for (let y = y0; y < y1; y += tall) s.push(cut(ellipsoid([x, y, z], [w * 1.08, tall * 0.5, w]), ellipsoid([x, y, z - w * 1.1], [w * 0.55, tall, w * 0.6])), capsule([x - w * 0.62, y + 2, z - 12], [x - w * 0.62, y - 2, z - 14], 3.6), capsule([x + w * 0.62, y + 2, z - 12], [x + w * 0.62, y - 2, z - 14], 3.6), capsule([x, y - 2, z - 26], [x, y - 12, z - 30], 2.6), capsule([x - w * 1.0, y + 3, z - 12], [x - w * 1.9, y + 5, z - 16], 3, 2), capsule([x + w * 1.0, y + 3, z - 12], [x + w * 1.9, y + 5, z - 16], 3, 2));
  return union(...s);
}
/** Ribs of both sides, sloping down and round. */
export function ribs(x: number, y0: number, y1: number, half: number, gap = 25): Sdf {
  const s: Sdf[] = [];
  for (let y = y0; y < y1; y += gap)
    for (const k of [-1, 1]) {
      s.push(tube([[x + k * 20, y, -72], [x + k * half * 0.6, y + 3, -84], [x + k * half * 0.98, y - 12, -40], [x + k * half * 0.92, y - 34, 24]], 4));
      s.push(tube([[x + k * half * 0.92, y - 34, 24], [x + k * half * 0.66, y - 44, 58], [x + k * half * 0.40, y - 34, 68]], 3.2));
    }
  return union(...s);
}
/** Heart shape: right border at x ≈ −32, apex at (62, −46), base up at y ≈ 46. */
export const heart = (at: V3 = [0, 0, 0], k = 1): Sdf => rough(blend(26 * k, ellipsoid([at[0] + 18 * k, at[1] - 18 * k, at[2] + 6], [40 * k, 34 * k, 32 * k]), ellipsoid([at[0] - 12 * k, at[1] + 2 * k, at[2]], [25 * k, 36 * k, 26 * k]), ellipsoid([at[0] + 6 * k, at[1] + 34 * k, at[2]], [22 * k, 24 * k, 18 * k])), 1.2, 22, 1);
/** Chest seen from in front: soft tissue, lungs taken out of it, spine, ribs, heart, diaphragm. */
export function chest(o: { w?: number; h?: number; heartSize?: number; beats?: number } = {}): VolSpec[] {
  const w = o.w ?? 150, h = o.h ?? 130, hs = heart([0, 0, 0], o.heartSize ?? 1);
  const body = both(ellipsoid([0, 0, -8], [w * 1.25, h * 2.2, 98]), (_x, y) => Math.abs(y) - h);
  const lung = (k: number): Sdf => cut(ellipsoid([k * 78, 14, -10], [54, 116, 78]), ellipsoid([k * 70, -128, 0], [92, 72, 100]), 8);
  const bone = union(spine(0, -h, h), ribs(0, -h - 10, h, 118));
  const b: V3 = [w + 6, h + 4, 104];
  return [
    { id: "body", solid: cut(body, union(lung(-1), lung(1)), 6), lo: [-b[0], -b[1], -116], hi: b, h: 4.2, moves: 0, xray: true, layers: [{ kind: "muscle" }], mu: 0.0072 },
    { id: "bone", solid: bone, lo: [-b[0], -b[1] - 6, -100], hi: [b[0], b[1] + 6, 78], h: 2.5, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.021 },
    { id: "heart", name: n("the heart", "心脏"), solid: hs, lo: [-52, -66, -46], hi: [76, 70, 52], h: 2.6, moves: 0, beats: o.beats ?? 3.2, xray: true, layers: [{ kind: "heart" }], mu: 0.0085 },
  ];
}
/** A vessel on the screen: seen only while dye is in it. */
export const vessel = (id: string, name: [string, string], pts: V3[], r: TubeSpec["r"], flow: "artery" | "vein" = "artery"): TubeSpec => ({ id, name: n(...name), kind: flow, pts, r, flow, moves: 0, lumen: true });
/** Something passed along a vessel: a wire, catheter or lead. Its `route` is where it runs. */
export const along = (id: string, name: [string, string], model: "guidewire" | "catheter" | "lead", route: V3[], size: number, more: PropSpec["args"] = {}): PropSpec => ({ id, name: n(...name), model, at: [0, 0, 0], size, args: { along: route, ...more } });
