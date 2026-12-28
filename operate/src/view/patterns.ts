/** The noise volume and the vessel sheet the tissue shader reads (as in ClinicalCraft's laparoscopic view, Case 126). */
import { noise3, seeded } from "../core/noise.ts";
import { half, texture, type GL, type Tex } from "./gl.ts";
const N = 48, CELLS = 8, V = 1024;
export function noiseVolume(gl: GL): Tex {
  const val = new Float32Array(N ** 3);
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) val[x + N * (y + N * z)] = noise3((x / N) * CELLS, (y / N) * CELLS, (z / N) * CELLS);
  const at = (x: number, y: number, z: number): number => val[((x + N) % N) + N * (((y + N) % N) + N * ((z + N) % N))], k = N / CELLS / 2, d = new Uint16Array(N ** 3 * 4);
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (x + N * (y + N * z)) * 4;
    d[i] = half((at(x + 1, y, z) - at(x - 1, y, z)) * k);
    d[i + 1] = half((at(x, y + 1, z) - at(x, y - 1, z)) * k);
    d[i + 2] = half((at(x, y, z + 1) - at(x, y, z - 1)) * k);
    d[i + 3] = half(at(x, y, z));
  }
  return texture(gl, N, N, "rgba16f", d, { d: N, repeat: true });
}
export function vesselSheet(gl: GL): Tex {
  const px = new Float32Array(V * V), rnd = seeded(0x77e1);
  const dab = (x: number, y: number, r: number, a: number): void => {
    const R = Math.ceil(r + 1), xi = Math.round(x), yi = Math.round(y);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const c = a * Math.min(1, Math.max(0, r + 0.6 - Math.hypot(xi + i - x, yi + j - y)));
      if (c <= 0) continue;
      const k = ((xi + i) & (V - 1)) + V * ((yi + j) & (V - 1));
      if (c > px[k]) px[k] = c;
    }
  };
  const grow = (x: number, y: number, a: number, r: number, depth: number): void => {
    const length = (70 + rnd() * 90) * (0.45 + r / 3.2);
    let turn = (rnd() - 0.5) * 0.03;
    for (let s = 0; s < length; s++) {
      turn = (turn + (rnd() - 0.5) * 0.018) * 0.97;
      a += turn;
      x += Math.cos(a);
      y += Math.sin(a);
      const w = r * (1 - (0.28 * s) / length);
      dab(x, y, w, Math.min(1, 0.3 + w * 0.45));
      if (depth < 5 && r > 0.55 && rnd() < 0.014) grow(x, y, a + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.7), w * 0.55, depth + 1);
    }
    if (r < 0.42 || depth > 6) return;
    const split = 0.3 + rnd() * 0.45;
    grow(x, y, a + split, r * 0.74, depth + 1);
    grow(x, y, a - split * (0.6 + rnd() * 0.6), r * 0.66, depth + 1);
  };
  for (let i = 0; i < 9; i++) grow(rnd() * V, rnd() * V, rnd() * Math.PI * 2, 2.1 + rnd() * 1.3, 0);
  for (let i = 0; i < 46; i++) grow(rnd() * V, rnd() * V, rnd() * Math.PI * 2, 0.7 + rnd() * 0.35, 3);
  const d = new Uint8Array(V * V);
  for (let i = 0; i < d.length; i++) d[i] = Math.round(px[i] * 255);
  return texture(gl, V, V, "r8", d, { repeat: true, mips: true });
}
