/**
 * A slab of fat with a bed taken out of it, for judging how fat itself looks (docs/AUTHORING.md, the note on `oil`).
 * It is not a case and no operation uses it: `tools/look.ts tools/fatlab.ts /tmp/fat.png` draws it in a few seconds.
 */
import type { FieldSpec } from "../src/core/field.ts";
import { cut, rough, sphere, union } from "../src/core/sdf.ts";
import { n } from "../src/cases/book.ts";

const top = (x: number, y: number): number => 2 * Math.sin(x / 30) + 1.5 * Math.cos(y / 24);
const bed = union(sphere([-14, 0, -4], 16), sphere([12, 6, -2], 13), sphere([2, -14, -3], 11));
const spec: FieldSpec = {
  view: "open",
  size: 110,
  camera: { at: [0, -52, 104], target: [0, 0, -6], up: [0, 1, 0], fov: 34 },
  down: [0, 0, -1],
  lo: [-70, -70, -60],
  hi: [70, 70, 20],
  volumes: [
    {
      id: "slab",
      name: n("a slab of fat", "脂肪块"),
      solid: cut(rough((x, y, z) => Math.max(z - top(x, y), -40 - z, Math.abs(x) - 60, Math.abs(y) - 50), 0.3, 9, 2), rough(bed, 1.6, 5, 7)),
      lo: [-62, -52, -42],
      hi: [62, 52, 8],
      h: 1.0,
      layers: [
        { kind: "skin", in: (x, y, z) => Math.max(top(x, y) - z - 2, -bed(x, y, z) - 1) },
        { kind: "fat", in: (x, y, z) => top(x, y) - z - 26 },
        { kind: "fascia", in: (x, y, z) => top(x, y) - z - 28 },
        { kind: "muscle" },
      ],
    },
  ],
};
export const field = (): FieldSpec => spec;
