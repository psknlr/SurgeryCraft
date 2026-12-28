/** The front of the eye through the operating microscope: white of the eye, clear cornea, iris, lens in its bag. mm; limbus at z = 0, the way out +z. */
import type { FieldSpec } from "../core/field.ts";
import { both, cut, ellipsoid, rough, sphere, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { bar, lathe, join } from "../view/shape.ts";
import { n } from "../cases/book.ts";

addProp("cornea", (S) => ({ parts: [{ s: lathe(Array.from({ length: 19 }, (_, i): [number, number] => { const a = (i / 18) * S; return [a, 2.75 * (1 - (a / S) ** 2) ** 0.62]; }).reverse(), 72, 1), m: "cornea" }] }));
addProp("speculum", (S) => ({ parts: [{ s: join(...[1, -1].map((k) => bar([[-S * 1.5, k * S * 0.3, 2.4], [-S * 0.62, k * S * 0.96, 1.9], [0, k * S * 1.06, 1.7], [S * 0.62, k * S * 0.96, 1.9], [S * 1.5, k * S * 0.3, 2.4]], 0.3, { seg: 12, rings: 60 }))), m: "steel" }] }));

export function eye(o: { cornea?: number; pupil?: number; depth?: number; lens?: number; size?: number } = {}): { spec: FieldSpec; lens: Sdf; top: number } {
  const R = 12, a = (o.cornea ?? 11.6) / 2, zc = -Math.sqrt(R * R - a * a), pu = (o.pupil ?? 7.4) / 2, dz = -(o.depth ?? 2.6) + 2.6, T = o.lens ?? 4.4, top = dz - 0.1;
  const ball = sphere([0, 0, zc], R), open: Sdf = (x, y) => Math.hypot(x, y) - a;
  const white = both(cut(rough(ball, 0.05, 3), open), (x, y, z) => -(ball(x, y, z) + 1.35));
  const lens = ellipsoid([0, 0, top - T / 2], [Math.min(4.7, a - 0.3), Math.min(4.7, a - 0.3), T / 2]);
  const iris: Sdf = (x, y, z) => {
    const r = Math.hypot(x, y), t = Math.atan2(y, x), k = (r - pu) / (a - pu), w = Math.min(1, Math.max(0, k * 5)) * Math.max(0, 1 - k * 0.5), f = Math.sin(t * 47 + 2.2 * Math.sin(r * 1.7 + t * 3)) + 0.7 * Math.sin(t * 29 - 1.8 * Math.sin(r * 2.3)) + 0.6 * Math.sin(r * 9 + 2 * Math.sin(t * 5)) * k;
    const mid = top - 0.02 - (top + 0.35) * k + 0.07 * f * w;
    return Math.max(Math.abs(z - mid) - 0.22, pu + 0.03 * Math.sin(t * 41) - r, r - a - 0.5);
  };
  const c = o.size ?? 15;
  return {
    lens, top,
    spec: {
      view: "micro", size: c, camera: { at: [0, -14, 118], target: [0, 0, -0.6], up: [0, 1, 0], fov: 7.6 },
      volumes: [
        { id: "white", name: n("the white of the eye", "巩膜"), solid: white, lo: [-11.5, -9.5, -9], hi: [11.5, 9.5, 0.6], h: 0.16, moves: 0.2, layers: [{ kind: "sclera" }] },
        { id: "iris", name: n("the iris", "虹膜"), solid: iris, lo: [-6.4, -6.4, -2.4], hi: [6.4, 6.4, 1.4], h: 0.085, moves: 0.3, critical: true, layers: [{ kind: "iris" }] },
      ],
      props: [{ id: "cornea", model: "cornea", at: [0, 0, 0], size: a, shown: true }, { id: "speculum", model: "speculum", at: [0, 0, 0], size: 7.2, shown: true }],
      lo: [-11, -9, -8], hi: [11, 9, 4], drape: { shape: "round", w: 21, h: 19, z: -1.4 },
    },
  };
}
/** A cut at the edge of the cornea: `at` degrees round (−90 is nearest the surgeon), `w` mm wide. */
export const limbus = (a: number, at: number, w: number): V3[] => [-1, -0.33, 0.33, 1].map((k): V3 => { const t = (at * Math.PI) / 180 + (k * w) / 2 / (a + 0.75); return [Math.cos(t) * (a + 0.75), Math.sin(t) * (a + 0.75), -0.35]; });
