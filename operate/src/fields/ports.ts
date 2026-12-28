/** The skin of the belly or chest with its port wounds: where keyhole operations start and end. */
import type { FieldSpec, SlitSpec } from "../core/field.ts";
import { rind, rough, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import type { Goal } from "../core/goals.ts";
import { n } from "../cases/book.ts";

/** Port wounds at `at` (mm across the wall, about 200 mm field), `len` long. The first one is the camera's. */
export function wall(o: { at: [number, number][]; len?: number[]; fat?: number; navel?: [number, number] | null; shape?: "belly" | "chest"; h?: number }): FieldSpec {
  const fat = o.fat ?? 14, chest = o.shape === "chest", nv = o.navel === undefined ? ([0, 0] as [number, number]) : o.navel;
  const top = (x: number, y: number): number => {
    let z = chest ? -0.0032 * x * x - 0.0007 * y * y + 1.6 * Math.cos(y * 0.21 + x * 0.05) : 14 * Math.exp(-(x * x + y * y) / 9000) - 0.0016 * x * x - 0.0007 * y * y;
    if (nv) z -= 9 * Math.exp(-(((x - nv[0]) / 7) ** 2) - ((y - nv[1]) / 9) ** 2);
    return z;
  };
  const skin: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - fat - 9) * 0.9, 0.35, 11, 4);
  const slits: SlitSpec[] = o.at.map(([x, y], i) => {
    const L = o.len?.[i] ?? 11;
    return { id: `port${i}`, name: i ? n(`port wound ${i + 1}`, `第${i + 1}个戳孔`) : n("camera port wound", "观察孔切口"), path: [[x - L / 2, y, top(x - L / 2, y)], [x, y, top(x, y)], [x + L / 2, y, top(x + L / 2, y)]] as V3[], out: [0, 0, 1] as V3, depth: fat + 3, max: 5, in: ["wall"], spring: 0.35, thread: "nylon" as const };
  });
  return {
    view: "open", size: 150, camera: { at: [0, -170, 420], target: [0, 0, 2], up: [0, 1, 0], fov: 24 },
    volumes: [{ id: "wall", name: chest ? n("the chest wall", "胸壁") : n("the abdominal wall", "腹壁"), solid: skin, lo: [-120, -95, -fat - 26], hi: [120, 95, 20], h: o.h ?? 1.7, layers: [{ kind: "skin", in: rind(skin, 2) }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2 }, { kind: "muscle" }] }],
    slits, props: o.at.map(([x, y], i) => ({ id: `trocar${i}`, name: i ? n(`port ${i + 1}`, `第${i + 1}个套管`) : n("the camera port", "观察套管"), model: "trocar", at: [x, y, top(x, y) + 2] as V3, dir: [0.12 * Math.sign(-x), -0.1, 1] as V3, size: i ? 13 : 16 })),
    lo: [-120, -95, -fat - 26], hi: [120, 95, 30], drape: { shape: "slot", w: 210, h: 160, z: 0 }, breathes: [0, 0, 1.2],
  };
}
/** Cutting and placing the ports by hand. */
export const enter = (count: number, inn = "skin"): Goal[] => Array.from({ length: count }, (_, i): Goal[] => [{ do: "cut", slit: `port${i}`, ...(i ? {} : { in: inn }) }, { do: "place", prop: `trocar${i}`, tool: "trocar", tol: 5 }]).flat();
/** Ports out and wounds closed. */
export const leave = (count: number, inn = "skin"): Goal[] => Array.from({ length: count }, (_, i): Goal => ({ do: "stitch", slit: `port${i}`, n: 1, ...(i ? {} : { in: inn }), first: (t) => { for (let k = 0; k < count; k++) if (k <= i) t.field.show(`trocar${k}`, false); } }));
