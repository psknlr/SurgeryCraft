/** Skin, fat and the muscle beneath: a small open field for pockets, ports, cut-downs and flaps. The surface is z ≈ 0, the way out +z. */
import type { FieldSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { both, ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";

export interface Bed {
  volume: VolSpec;
  slit: SlitSpec;
  top: (x: number, y: number) => number;
}
/** Layers under a gently curved skin: `fat` mm of fat, fascia, then muscle down to `deep`. `dome` how curved (mm fall at the edge), `len` of the cut along `dir`. */
export function bed(o: { id?: string; w?: number; h?: number; fat?: number; deep?: number; dome?: [number, number]; len?: number; dir?: "x" | "y"; cut?: number; max?: number; vox?: number; at?: [number, number]; name?: [string, string]; thread?: SlitSpec["thread"]; hollow?: Sdf } = {}): Bed {
  const w = o.w ?? 130, h = o.h ?? 100, fat = o.fat ?? 9, deep = o.deep ?? 34, [dx, dy] = o.dome ?? [9, 6], L = o.len ?? 56, [cx, cy] = o.at ?? [0, 0];
  const top = (x: number, y: number): number => -dx * (2 * x / w) ** 2 - dy * (2 * y / h) ** 2 + 0.8 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06);
  const s: Sdf = (x, y, z) => { const q = Math.max(z - top(x, y), top(x, y) - z - deep) * 0.96; return o.hollow ? Math.max(q, -o.hollow(x, y, z)) : q; };
  const solid = rough(s, 0.25, 9, 2), t = o.dir ?? "x", at = (k: number): V3 => (t === "x" ? [cx + k, cy, top(cx + k, cy)] : [cx, cy + k, top(cx, cy + k)]);
  return {
    top,
    volume: { id: o.id ?? "skin", name: o.name ? n(...o.name) : n("the skin and fat", "皮肤与皮下脂肪"), solid, lo: [-w / 2, -h / 2, -deep - dx - dy - 2], hi: [w / 2, h / 2, 6], h: o.vox ?? 1.1, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.9 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 1.9 - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - 3.2 - fat }, { kind: "muscle" }] },
    slit: { id: "wound", name: n("the incision", "切口"), path: [at(-L / 2), at(-L / 4), at(0), at(L / 4), at(L / 2)], out: [0, 0, 1], depth: o.cut ?? fat + 2, max: o.max ?? 30, in: [o.id ?? "skin"], thread: o.thread ?? "nylon" },
  };
}
/** A plain view of it from above. */
export const over = (size: number, tilt = 0.28, far = 3.2): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "open", size, camera: { at: [0, -size * far * tilt, size * far], target: [0, 0, -4], up: [0, 1, 0], fov: 20 } });
/** The room to be made under the skin for a device. */
export const pouch = (c: V3, r: V3): Sdf => both(ellipsoid(c, r), (_x, _y, z) => z - c[2] - r[2] * 0.7);
