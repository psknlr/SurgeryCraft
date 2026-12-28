/**
 * Tissue that can be sculpted: a grid of signed distances with the layers and parts it is made of. Cutting, drilling,
 * reaming, burring and curetting all take material away from the same grid, so what lies beneath really shows: skin over
 * fat over fascia over muscle, cortex over cancellous bone, a tumour inside its organ. The surface is remeshed in small
 * blocks (naive surface nets), only where it changed.
 */
import type { Sdf } from "./sdf.ts";
import { clamp, type V3 } from "./vec.ts";

/** What a volume is made of, first match wins: parts (`in`) before layers counted from the original surface (`to` mm deep). */
export interface Layer {
  kind: string;
  /** A part inside the volume. */
  in?: Sdf;
  /** A layer of the volume down to this depth below its original surface (omit for the rest). */
  to?: number;
  /** Structure id: reported when it is cut. */
  id?: string;
}

export const MAX_LAYERS = 8;
const B = 16;

export interface BlockMesh {
  position: Float32Array;
  normal: Float32Array;
  /** Layer weights, 8 per vertex (0–255). */
  weight: Uint8Array;
  /** Depth below the original surface (mm), openness (0–1). */
  info: Float32Array;
  index: Uint32Array;
}

export interface VolumeSpec {
  id: string;
  solid: Sdf;
  lo: V3;
  hi: V3;
  /** Voxel edge (mm). */
  h: number;
  layers: Layer[];
}

export interface Taken {
  /** Volume removed (mm³) by layer index. */
  by: Float64Array;
  total: number;
}

export class Volume {
  readonly id: string;
  readonly h: number;
  readonly n: V3;
  readonly lo: V3;
  readonly layers: Layer[];
  d: Float32Array;
  readonly d0: Float32Array;
  /** Material put in later (graft, cement, a patch): layer index + 1, 0 for none. */
  fill: Uint8Array | null = null;
  readonly blocks: V3;
  readonly dirty = new Set<number>();
  /** Bounds of what was carved since last asked, for anything that follows the surface. */
  changed = 0;

  constructor(s: VolumeSpec | { from: Volume; id: string }) {
    if ("from" in s) {
      const f = s.from;
      this.id = s.id;
      this.h = f.h;
      this.n = f.n;
      this.lo = f.lo;
      this.layers = f.layers;
      this.d = f.d.slice();
      this.d0 = f.d0;
      this.fill = f.fill ? f.fill.slice() : null;
      this.blocks = f.blocks;
      this.touchAll();
      return;
    }
    this.id = s.id;
    this.h = s.h;
    this.layers = s.layers;
    this.lo = s.lo;
    const n = [0, 1, 2].map((k) => Math.max(4, Math.ceil((s.hi[k] - s.lo[k]) / s.h) + 1)) as V3;
    this.n = n;
    this.blocks = [Math.ceil((n[0] - 1) / B), Math.ceil((n[1] - 1) / B), Math.ceil((n[2] - 1) / B)];
    this.d = new Float32Array(n[0] * n[1] * n[2]);
    this.sample(s.solid);
    this.d0 = this.d.slice();
    this.touchAll();
  }

  /** Fill the grid from a shape: exactly near its surface, by interpolation away from it. */
  private sample(f: Sdf): void {
    const C = 4, [nx, ny, nz] = this.n, h = this.h, [ox, oy, oz] = this.lo;
    const cx = Math.ceil((nx - 1) / C) + 1, cy = Math.ceil((ny - 1) / C) + 1, cz = Math.ceil((nz - 1) / C) + 1;
    const c = new Float32Array(cx * cy * cz);
    for (let k = 0, i = 0; k < cz; k++) for (let j = 0; j < cy; j++) for (let a = 0; a < cx; a++) c[i++] = f(ox + a * C * h, oy + j * C * h, oz + k * C * h);
    const near = C * h * 1.75;
    for (let bk = 0; bk < cz - 1; bk++)
      for (let bj = 0; bj < cy - 1; bj++)
        for (let bi = 0; bi < cx - 1; bi++) {
          const q = bi + cx * (bj + cy * bk);
          const s = [c[q], c[q + 1], c[q + cx], c[q + cx + 1], c[q + cx * cy], c[q + cx * cy + 1], c[q + cx * cy + cx], c[q + cx * cy + cx + 1]];
          let lo = Infinity, hi = -Infinity;
          for (const x of s) (lo = Math.min(lo, x)), (hi = Math.max(hi, x));
          const exact = !(lo > near || hi < -near);
          for (let k = 0; k <= C; k++) {
            const z = bk * C + k;
            if (z >= nz) break;
            for (let j = 0; j <= C; j++) {
              const y = bj * C + j;
              if (y >= ny) break;
              let at = bi * C + nx * (y + ny * z);
              const v = j / C, w = k / C;
              const a0 = (s[0] * (1 - v) + s[2] * v) * (1 - w) + (s[4] * (1 - v) + s[6] * v) * w, a1 = (s[1] * (1 - v) + s[3] * v) * (1 - w) + (s[5] * (1 - v) + s[7] * v) * w;
              for (let i = 0; i <= C && bi * C + i < nx; i++, at++) {
                if ((i === C || j === C || k === C) && bi * C + i < nx - 1 && y < ny - 1 && z < nz - 1) continue; // the next block's
                this.d[at] = exact ? f(ox + (bi * C + i) * h, oy + y * h, oz + z * h) : a0 + ((a1 - a0) * i) / C;
              }
            }
          }
        }
  }

  touchAll(): void {
    for (let i = 0; i < this.blocks[0] * this.blocks[1] * this.blocks[2]; i++) this.dirty.add(i);
  }

  private read(g: Float32Array, x: number, y: number, z: number): number {
    const [nx, ny, nz] = this.n;
    const gx = clamp((x - this.lo[0]) / this.h, 0, nx - 1.001), gy = clamp((y - this.lo[1]) / this.h, 0, ny - 1.001), gz = clamp((z - this.lo[2]) / this.h, 0, nz - 1.001);
    const i = gx | 0, j = gy | 0, k = gz | 0, u = gx - i, v = gy - j, w = gz - k;
    const p = i + nx * (j + ny * k), q = p + nx * ny;
    const a = (g[p] * (1 - u) + g[p + 1] * u) * (1 - v) + (g[p + nx] * (1 - u) + g[p + nx + 1] * u) * v;
    const b = (g[q] * (1 - u) + g[q + 1] * u) * (1 - v) + (g[q + nx] * (1 - u) + g[q + nx + 1] * u) * v;
    return a * (1 - w) + b * w;
  }
  /** Distance to the tissue as it is now (outside the grid: at least the distance to it). */
  at(x: number, y: number, z: number): number {
    const ox = Math.max(this.lo[0] - x, 0, x - this.lo[0] - (this.n[0] - 1) * this.h), oy = Math.max(this.lo[1] - y, 0, y - this.lo[1] - (this.n[1] - 1) * this.h), oz = Math.max(this.lo[2] - z, 0, z - this.lo[2] - (this.n[2] - 1) * this.h);
    const out = ox + oy + oz;
    return out > 0 ? Math.max(out, this.read(this.d, x, y, z)) : this.read(this.d, x, y, z);
  }
  /** Depth below the original surface (mm). */
  depth(x: number, y: number, z: number): number {
    return -this.read(this.d0, x, y, z);
  }
  normal(p: V3, e = this.h): V3 {
    const x = this.read(this.d, p[0] + e, p[1], p[2]) - this.read(this.d, p[0] - e, p[1], p[2]);
    const y = this.read(this.d, p[0], p[1] + e, p[2]) - this.read(this.d, p[0], p[1] - e, p[2]);
    const z = this.read(this.d, p[0], p[1], p[2] + e) - this.read(this.d, p[0], p[1], p[2] - e);
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  }

  /** Weights of the layers at a point, into `out` (sums to 1). */
  weights(x: number, y: number, z: number, out: Float32Array | number[]): void {
    let left = 1;
    const soft = this.h * 1.4;
    if (this.fill) {
      const f = this.fill[this.cell(x, y, z)];
      for (let i = 0; i < this.layers.length; i++) out[i] = 0;
      if (f) {
        out[f - 1] = 1;
        return;
      }
    }
    const depth = this.depth(x, y, z);
    for (let i = 0; i < this.layers.length; i++) {
      const l = this.layers[i];
      let w = 1;
      if (l.in) w = clamp(0.5 - l.in(x, y, z) / soft, 0, 1);
      if (l.to !== undefined) w *= clamp(0.5 + (l.to - depth) / Math.min(soft, l.to * 0.9), 0, 1);
      out[i] = left * w;
      left *= 1 - w;
    }
    if (left > 0) out[this.layers.length - 1] += left;
  }
  private readonly tmp = new Float32Array(MAX_LAYERS);
  /** The layer a point lies in. */
  layerAt(p: V3): Layer {
    this.weights(p[0], p[1], p[2], this.tmp);
    let b = 0;
    for (let i = 1; i < this.layers.length; i++) if (this.tmp[i] > this.tmp[b]) b = i;
    return this.layers[b];
  }
  cell(x: number, y: number, z: number): number {
    const i = clamp(Math.round((x - this.lo[0]) / this.h), 0, this.n[0] - 1), j = clamp(Math.round((y - this.lo[1]) / this.h), 0, this.n[1] - 1), k = clamp(Math.round((z - this.lo[2]) / this.h), 0, this.n[2] - 1);
    return i + this.n[0] * (j + this.n[1] * k);
  }

  private each(lo: V3, hi: V3, f: (at: number, x: number, y: number, z: number) => boolean): void {
    const [nx, ny, nz] = this.n, h = this.h, o = this.lo;
    const a = [0, 1, 2].map((k) => Math.max(0, Math.floor((lo[k] - o[k]) / h))), b = [0, 1, 2].map((k) => Math.min(this.n[k] - 1, Math.ceil((hi[k] - o[k]) / h)));
    let x0 = nx, x1 = -1, y0 = ny, y1 = -1, z0 = nz, z1 = -1;
    for (let k = a[2]; k <= b[2]; k++)
      for (let j = a[1]; j <= b[1]; j++) {
        let at = a[0] + nx * (j + ny * k);
        for (let i = a[0]; i <= b[0]; i++, at++)
          if (f(at, o[0] + i * h, o[1] + j * h, o[2] + k * h)) {
            if (i < x0) x0 = i;
            if (i > x1) x1 = i;
            if (j < y0) y0 = j;
            if (j > y1) y1 = j;
            if (k < z0) z0 = k;
            if (k > z1) z1 = k;
          }
      }
    if (x1 < 0) return;
    this.changed++;
    // openness reads a little way off, so blocks a few voxels away change too
    const R = 3, bl = this.blocks;
    for (let k = Math.max(0, (z0 - R) >> 4); k <= Math.min(bl[2] - 1, (z1 + R) >> 4); k++)
      for (let j = Math.max(0, (y0 - R) >> 4); j <= Math.min(bl[1] - 1, (y1 + R) >> 4); j++) for (let i = Math.max(0, (x0 - R) >> 4); i <= Math.min(bl[0] - 1, (x1 + R) >> 4); i++) this.dirty.add(i + bl[0] * (j + bl[1] * k));
  }

  /** Take away what a shape covers; says how much of each layer went. */
  carve(shape: Sdf, lo: V3, hi: V3, spare?: (x: number, y: number, z: number) => boolean): Taken {
    const by = new Float64Array(this.layers.length), v = this.h ** 3;
    let total = 0;
    this.each(lo, hi, (at, x, y, z) => {
      const s = -shape(x, y, z), was = this.d[at];
      if (s <= was) return false;
      if (spare?.(x, y, z)) return false;
      const gone = clamp(0.5 - was / this.h, 0, 1) - clamp(0.5 - s / this.h, 0, 1);
      if (gone > 0) {
        this.weights(x, y, z, this.tmp);
        for (let i = 0; i < by.length; i++) by[i] += this.tmp[i] * gone * v;
        total += gone * v;
      }
      this.d[at] = s;
      return was < this.h * 3 || s > -this.h * 3;
    });
    return { by, total };
  }
  /** Put material in: a graft, cement, a patch, a clot. */
  add(shape: Sdf, lo: V3, hi: V3, layer: number): void {
    this.fill ??= new Uint8Array(this.d.length);
    this.each(lo, hi, (at, x, y, z) => {
      const s = shape(x, y, z);
      if (s >= this.d[at]) return false;
      if (this.d[at] > -this.h * 0.3) this.fill![at] = layer + 1;
      this.d[at] = s;
      return true;
    });
  }
  /** Part this volume along a region: what lies in it becomes a volume of its own. */
  split(region: Sdf, id: string): Volume {
    const piece = new Volume({ from: this, id });
    const big: V3 = [1e5, 1e5, 1e5], small: V3 = [-1e5, -1e5, -1e5];
    piece.carve((x, y, z) => -region(x, y, z), small, big);
    this.carve(region, small, big);
    piece.touchAll();
    return piece;
  }
  /** Volume of tissue now (mL). */
  ml(): number {
    let n = 0;
    for (let i = 0; i < this.d.length; i++) n += clamp(0.5 - this.d[i] / this.h, 0, 1);
    return (n * this.h ** 3) / 1000;
  }

  /** Where a ray meets the tissue: the distance along it, or null. `from` may lie outside the grid. */
  ray(from: V3, dir: V3, far = 2000): number | null {
    // enter the grid's box
    let t0 = 0, t1 = far;
    for (let k = 0; k < 3; k++) {
      const a = (this.lo[k] - from[k]) / (dir[k] || 1e-12), b = (this.lo[k] + (this.n[k] - 1) * this.h - from[k]) / (dir[k] || 1e-12);
      t0 = Math.max(t0, Math.min(a, b));
      t1 = Math.min(t1, Math.max(a, b));
    }
    if (t0 > t1) return null;
    let t = t0 + 1e-3;
    for (let i = 0; i < 400 && t < t1; i++) {
      const d = this.read(this.d, from[0] + dir[0] * t, from[1] + dir[1] * t, from[2] + dir[2] * t);
      if (d < 0.02) {
        if (i === 0) return null; // the ray starts inside: this is the cut side of the block
        return t;
      }
      t += Math.max(d * 0.85, this.h * 0.12);
    }
    return null;
  }

  /** The mesh of one block, or null when no surface passes through it. */
  mesh(b: number): BlockMesh | null {
    const [nx, ny, nz] = this.n, bl = this.blocks, g = this.d, h = this.h, o = this.lo;
    const bi = (b % bl[0]) * B, bj = (Math.floor(b / bl[0]) % bl[1]) * B, bk = Math.floor(b / (bl[0] * bl[1])) * B;
    const S = B + 1, map = SCRATCH.fill(-1);
    const pos: number[] = [], idx: number[] = [];
    const sy = nx, sz = nx * ny;
    for (let k = -1; k < B; k++) {
      const z = bk + k;
      if (z < 0 || z >= nz - 1) continue;
      for (let j = -1; j < B; j++) {
        const y = bj + j;
        if (y < 0 || y >= ny - 1) continue;
        for (let i = -1; i < B; i++) {
          const x = bi + i;
          if (x < 0 || x >= nx - 1) continue;
          const p = x + sy * y + sz * z;
          const d0 = g[p], d1 = g[p + 1], d2 = g[p + sy], d3 = g[p + sy + 1], d4 = g[p + sz], d5 = g[p + sz + 1], d6 = g[p + sz + sy], d7 = g[p + sz + sy + 1];
          const m = (d0 < 0 ? 1 : 0) | (d1 < 0 ? 2 : 0) | (d2 < 0 ? 4 : 0) | (d3 < 0 ? 8 : 0) | (d4 < 0 ? 16 : 0) | (d5 < 0 ? 32 : 0) | (d6 < 0 ? 64 : 0) | (d7 < 0 ? 128 : 0);
          if (m === 0 || m === 255) continue;
          let vx = 0, vy = 0, vz = 0, c = 0;
          const e = (a: number, q: number, ax: number, ay: number, az: number, axis: number): void => {
            if (a < 0 === q < 0) return;
            const t = a / (a - q);
            vx += ax + (axis === 0 ? t : 0);
            vy += ay + (axis === 1 ? t : 0);
            vz += az + (axis === 2 ? t : 0);
            c++;
          };
          e(d0, d1, 0, 0, 0, 0); e(d2, d3, 0, 1, 0, 0); e(d4, d5, 0, 0, 1, 0); e(d6, d7, 0, 1, 1, 0);
          e(d0, d2, 0, 0, 0, 1); e(d1, d3, 1, 0, 0, 1); e(d4, d6, 0, 0, 1, 1); e(d5, d7, 1, 0, 1, 1);
          e(d0, d4, 0, 0, 0, 2); e(d1, d5, 1, 0, 0, 2); e(d2, d6, 0, 1, 0, 2); e(d3, d7, 1, 1, 0, 2);
          map[i + 1 + S * (j + 1 + S * (k + 1))] = pos.length / 3;
          pos.push(o[0] + (x + vx / c) * h, o[1] + (y + vy / c) * h, o[2] + (z + vz / c) * h);
        }
      }
    }
    if (!pos.length) return null;
    const at = (i: number, j: number, k: number): number => map[i + 1 + S * (j + 1 + S * (k + 1))];
    const quad = (a: number, q: number, c: number, d: number, flip: boolean): void => {
      if (a < 0 || q < 0 || c < 0 || d < 0) return;
      if (flip) idx.push(a, c, q, q, c, d);
      else idx.push(a, q, c, q, d, c);
    };
    for (let k = 0; k < B; k++) {
      const z = bk + k;
      if (z >= nz - 1) break;
      for (let j = 0; j < B; j++) {
        const y = bj + j;
        if (y >= ny - 1) break;
        for (let i = 0; i < B; i++) {
          const x = bi + i;
          if (x >= nx - 1) break;
          const p = x + sy * y + sz * z, a = g[p] < 0;
          if (y > 0 && z > 0 && a !== g[p + 1] < 0) quad(at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j - 1, k), at(i, j, k), !a);
          if (x > 0 && z > 0 && a !== g[p + sy] < 0) quad(at(i - 1, j, k - 1), at(i, j, k - 1), at(i - 1, j, k), at(i, j, k), a);
          if (x > 0 && y > 0 && a !== g[p + sz] < 0) quad(at(i - 1, j - 1, k), at(i, j - 1, k), at(i - 1, j, k), at(i, j, k), !a);
        }
      }
    }
    if (!idx.length) return null;
    const count = pos.length / 3, L = this.layers.length;
    const position = new Float32Array(pos), normal = new Float32Array(count * 3), weight = new Uint8Array(count * 8), info = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = position[i * 3], y = position[i * 3 + 1], z = position[i * 3 + 2];
      const n = this.normal([x, y, z]);
      normal.set(n, i * 3);
      // the layer is read just under the surface, so a face cut along a boundary shows what is behind it
      const q = h * 0.35;
      this.weights(x - n[0] * q, y - n[1] * q, z - n[2] * q, this.tmp);
      for (let l = 0; l < L; l++) weight[i * 8 + l] = Math.round(this.tmp[l] * 255);
      info[i * 2] = this.depth(x, y, z);
      let open = 0;
      for (const [s, w] of OPEN) open += w * clamp(this.at(x + n[0] * s * h, y + n[1] * s * h, z + n[2] * s * h) / (s * h * 0.86), 0, 1);
      info[i * 2 + 1] = open;
    }
    return { position, normal, weight, info, index: new Uint32Array(idx) };
  }
}
const SCRATCH = new Int32Array((B + 1) ** 3);
const OPEN: readonly [number, number][] = [[1.6, 0.25], [4.5, 0.35], [11, 0.4]];
