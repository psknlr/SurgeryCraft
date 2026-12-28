/** Deterministic noise, the same as the laparoscopic view of ClinicalCraft Case 126 (its shader reads the same lattice). */
const CELLS = 8;
/** A small deterministic generator (mulberry32). */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


const lattice = ((): Float32Array => {
  const rnd = seeded(0x1a9);
  const g = new Float32Array(CELLS ** 3 * 3);
  for (let i = 0; i < CELLS ** 3; i++) {
    const z = rnd() * 2 - 1;
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    g.set([r * Math.cos(a), r * Math.sin(a), z], i * 3);
  }
  return g;
})();

const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);
const wrap = (i: number): number => ((i % CELLS) + CELLS) % CELLS;

/** Gradient noise, period `CELLS` in each axis, about −1…1 (the CPU twin of the shader's `lapNoise`). */
export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = fade(xf), v = fade(yf), w = fade(zf);
  let out = 0;
  for (let c = 0; c < 8; c++) {
    const dx = c & 1, dy = (c >> 1) & 1, dz = c >> 2;
    const k = (wrap(xi + dx) + CELLS * (wrap(yi + dy) + CELLS * wrap(zi + dz))) * 3;
    const d = lattice[k] * (xf - dx) + lattice[k + 1] * (yf - dy) + lattice[k + 2] * (zf - dz);
    out += d * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
  }
  return out * 1.6;
}

/** Fractal sum of `noise3` (about −1…1). */
export function fbm3(x: number, y: number, z: number, octaves = 3): number {
  let a = 0.5, s = 0, n = 0;
  for (let i = 0; i < octaves; i++) {
    s += a * noise3(x + i * 3.1, y + i * 1.7, z + i * 5.3);
    n += a;
    a *= 0.5;
    x *= 2.03;
    y *= 2.03;
    z *= 2.03;
  }
  return s / n;
}

