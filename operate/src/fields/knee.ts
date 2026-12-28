/** The knee: bent to a right angle on the table, looked at from its foot (open surgery). x to the medial side, y to the front, z to the operator along the thigh. */
import { blend, both, box, capsule, cut, cylinder, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";

export interface KneeShape {
  femur: Sdf;
  tibia: Sdf;
  patella: Sdf;
  outer: Sdf;
}
/** A distal femur about 74 mm across, distal end at z = 0; `worn`: osteophytes on the medial side. */
export function femurShape(worn = 0): Sdf {
  const body = blend(9,
    ellipsoid([22.5, -9, -25], [14.5, 24, 25.5]), ellipsoid([-22, -8, -25.5], [14.5, 24, 24.5]),
    ellipsoid([14, 10, -24], [17, 19, 21]), ellipsoid([-15, 11, -24], [19, 21, 21.5]),
    ellipsoid([0, 2, -42], [33, 24, 22]), capsule([0, 6, -46], [0, 8, -130], 17, 14.5), sphere([33, 0, -30], 7), sphere([-33, -2, -30], 6));
  const groove = tube([[-1, 40, -46], [-1, 37, -24], [-0.5, 29, -4], [0, 13, 5], [0, -2, 7]], (u) => 9.5 + 1.5 * Math.sin(u * 3));
  const notch = blend(4, capsule([0, -10, 6], [0, -17, -48], 9), capsule([0, -26, 4], [0, -36, -44], 10));
  let s = cut(cut(body, groove, 9), notch, 5);
  if (worn) {
    const spurs: Sdf[] = [];
    for (let i = 0; i < 11; i++) {
      const a = -1.25 + i * 0.235;
      spurs.push(ellipsoid([34.5 + Math.cos(a) * 1.5, -8 + Math.sin(a) * 25, -15 - Math.cos(a) * 5 + (i % 3) * 1.6], [3.4 + (i % 2) * 1.3, 3.6 + ((i * 7) % 3) * 0.8, 4 + (i % 4) * 0.6]));
    }
    for (let i = 0; i < 6; i++) spurs.push(sphere([-35.5 + (i % 2), -20 + i * 7, -17 + (i % 3) * 2], 2.6 + (i % 3) * 0.6));
    s = blend(4, s, ...spurs);
  }
  return rough(s, 0.35, 7, 3);
}
/** The upper tibia, plateau at y = −35, front at z ≈ 0 (its anatomical place under the bent femur). */
export function tibiaShape(worn = 0): Sdf {
  const plate = blend(8, ellipsoid([19, -47, -25], [18.5, 13.5, 25]), ellipsoid([-19, -47, -25], [18.5, 13, 23.5]), box([0, -49, -24], [30, 11, 21], 9));
  const top = both(plate, (x, y) => y + 34.5 + 0.0016 * (Math.abs(x) - 19) ** 2 * -1 - 0.8 * Math.exp(-((Math.abs(x) - 19) ** 2) / 60) * -1);
  const spine = blend(4, capsule([5, -35, -26], [5, -31, -28], 3.4, 2), capsule([-4.5, -35, -24], [-4.5, -31.5, -25], 3.2, 2));
  const shaft = blend(16, capsule([0, -62, -22], [0, -100, -19], 21, 15), capsule([0, -100, -19], [2, -170, -18], 14, 12), ellipsoid([-1, -70, -4], [8.5, 13, 7]));
  let s = blend(9, blend(5, top, spine), shaft);
  if (worn) s = blend(4, s, ...Array.from({ length: 8 }, (_, i): Sdf => ellipsoid([36.5 - Math.abs(i - 3.5) * 1.1, -39 - (i % 2) * 1.6, -44 + i * 5.4], [3.2 + (i % 3) * 0.7, 2.4 + (i % 2), 3.6])));
  return rough(s, 0.35, 7, 9);
}
/** The patella turned over to the lateral side: its joint face looks at the operator. */
export function patellaShape(at: V3): Sdf {
  const s = both(blend(4, ellipsoid(at, [21, 19.5, 11]), ellipsoid([at[0], at[1] - 12, at[2] - 1], [9, 11, 7])), (x, _y, z) => z - at[2] - 5.6 + 0.16 * Math.abs(x - at[0]));
  return rough(s, 0.3, 6, 5);
}
/** The outside of the bent knee. */
export function kneeOuter(fat = 0): Sdf {
  return rough(blend(26, capsule([0, 2, -30], [0, 6, -170], 47 + fat, 63 + fat), capsule([0, -34, -18], [0, -170, -20], 42 + fat, 37 + fat), ellipsoid([-2, 14, -2], [24, 22, 15 + fat * 0.7]), ellipsoid([0, -66, 6], [16, 20, 13])), 0.5, 26, 2);
}
export { rind, grow, cylinder };
