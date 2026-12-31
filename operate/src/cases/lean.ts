/**
 * How far the eye leans over an open wound. From straight above a wound is a hole with an outline; the layers it was cut through stand in its far wall,
 * and that is only seen from the side. An open view that has a wound to look into (not a port, nor a field so small that it is worked under a lens) and looks nearly straight down is leaned until it is this many degrees off the vertical.
 */
import type { FieldSpec } from "../core/field.ts";
import { add, cross, dist, dot, mad, mul, norm, sub, type V3 } from "../core/vec.ts";

const LEAN = 30;
/** Views that lean less, or stay as they were set (0), by case and field: leaned over further, the hands lose sight of something they have to reach. */
const LESS: Record<number, Record<string, number>> = {
  2: { main: 18 }, 15: { main: 20, leg: 20 }, 24: { main: 22 }, 37: { main: 22 }, 42: { apex: 20 }, 43: { entry: 22, belly: 22 }, 49: { main: 0 }, 52: { main: 0 }, 59: { main: 0, left: 0 },
  61: { main: 0 }, 62: { main: 0 }, 75: { main: 20, chest: 0, prone: 20 }, 78: { main: 20, palm: 20 }, 82: { main: 20 }, 97: { main: 22 }, 133: { main: 18 },
};

export function leaned(num: number, name: string, s: FieldSpec): FieldSpec {
  const to = LESS[num]?.[name] ?? LEAN;
  if (s.view !== "open" || s.size < 64 || !s.slits?.some((q) => q.max >= 14)) return s;
  const c = s.camera, fwd = norm(sub(c.target, c.at)), right = norm(cross(fwd, c.up ?? [0, 1, 0])), d = dist(c.at, c.target);
  /* out of the wound: the mean of its own directions, across the view */
  let out: V3 = [0, 0, 0];
  for (const q of s.slits) for (const o of (typeof q.out[0] === "number" ? [q.out] : q.out) as V3[]) out = add(out, norm(o));
  if (Math.hypot(...out) < 0.3) return s;
  out = norm(mad(out, right, -dot(out, right)));
  const side = cross(right, out), now = mul(fwd, -1), at = Math.atan2(dot(now, side), dot(now, out)) * (180 / Math.PI);
  if (Math.abs(at) >= to - 3) return s;
  const a = ((at < -2 ? -1 : 1) * to * Math.PI) / 180, off = add(mul(right, dot(now, right)), mul(add(mul(out, Math.cos(a)), mul(side, Math.sin(a))), Math.sqrt(Math.max(0, 1 - dot(now, right) ** 2))));
  return { ...s, camera: { ...c, at: mad(c.target, off, d) } };
}
