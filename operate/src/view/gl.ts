/** A thin layer over WebGL2: programs, meshes, textures and targets. */
export type GL = WebGL2RenderingContext;

export class Program {
  readonly p: WebGLProgram;
  private readonly at = new Map<string, WebGLUniformLocation | null>();
  private readonly gl: GL;
  constructor(gl: GL, vert: string, frag: string, defines = "") {
    this.gl = gl;
    const make = (type: number, src: string): WebGLShader => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, `#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2D;\nprecision highp sampler3D;\nprecision highp sampler2DShadow;\n${defines}\n${src}`);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        const log = gl.getShaderInfoLog(s) ?? "", line = Number(/0:(\d+)|:(\d+)\(/.exec(log)?.slice(1).find(Boolean) ?? 0);
        throw new Error(`${log}\n${src.split("\n").slice(Math.max(0, line - 12), line).join("\n")}`);
      }
      return s;
    };
    const p = (this.p = gl.createProgram()!);
    const v = make(gl.VERTEX_SHADER, vert), f = make(gl.FRAGMENT_SHADER, frag);
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    ATTR.forEach((a, i) => gl.bindAttribLocation(p, i, a));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    gl.deleteShader(v);
    gl.deleteShader(f);
  }
  use(): this {
    this.gl.useProgram(this.p);
    return this;
  }
  loc(n: string): WebGLUniformLocation | null {
    let l = this.at.get(n);
    if (l === undefined) this.at.set(n, (l = this.gl.getUniformLocation(this.p, n)));
    return l;
  }
  f(n: string, ...v: number[]): this {
    const g = this.gl, l = this.loc(n);
    if (l === null) return this;
    if (v.length === 1) g.uniform1f(l, v[0]);
    else if (v.length === 2) g.uniform2f(l, v[0], v[1]);
    else if (v.length === 3) g.uniform3f(l, v[0], v[1], v[2]);
    else g.uniform4f(l, v[0], v[1], v[2], v[3]);
    return this;
  }
  i(n: string, v: number): this {
    const l = this.loc(n);
    if (l !== null) this.gl.uniform1i(l, v);
    return this;
  }
  m(n: string, v: Float32Array): this {
    const l = this.loc(n);
    if (l !== null) this.gl.uniformMatrix4fv(l, false, v);
    return this;
  }
  v3(n: string, v: ArrayLike<number>): this {
    const l = this.loc(n);
    if (l !== null) this.gl.uniform3fv(l, v instanceof Float32Array ? v : new Float32Array(Array.from(v)));
    return this;
  }
  v4(n: string, v: ArrayLike<number>): this {
    const l = this.loc(n);
    if (l !== null) this.gl.uniform4fv(l, v instanceof Float32Array ? v : new Float32Array(Array.from(v)));
    return this;
  }
  ints(n: string, v: number[]): this {
    const l = this.loc(n);
    if (l !== null) this.gl.uniform1iv(l, new Int32Array(v));
    return this;
  }
  tex(n: string, unit: number, t: Tex): this {
    const g = this.gl;
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(t.kind, t.t);
    return this.i(n, unit);
  }
}
const ATTR = ["aPos", "aNor", "aW0", "aW1", "aInfo", "aGape", "aCol"];

export interface Shape {
  pos: Float32Array;
  nor: Float32Array;
  idx: Uint32Array;
}
export interface MeshData extends Shape {
  weight?: Uint8Array;
  info?: Float32Array;
  gape?: Float32Array;
  col?: Float32Array;
}
export class Mesh {
  private readonly vao: WebGLVertexArrayObject;
  private readonly bufs: WebGLBuffer[] = [];
  count = 0;
  private readonly gl: GL;
  constructor(gl: GL, d: MeshData) {
    this.gl = gl;
    this.vao = gl.createVertexArray()!;
    this.set(d);
  }
  set(d: MeshData): void {
    const g = this.gl;
    for (const b of this.bufs.splice(0)) g.deleteBuffer(b);
    g.bindVertexArray(this.vao);
    const put = (at: number, data: Float32Array | Uint8Array | undefined, size: number, stride = 0, off = 0): void => {
      if (!data) return g.disableVertexAttribArray(at);
      if (!off) {
        const b = g.createBuffer()!;
        this.bufs.push(b);
        g.bindBuffer(g.ARRAY_BUFFER, b);
        g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW);
      }
      g.enableVertexAttribArray(at);
      g.vertexAttribPointer(at, size, data instanceof Uint8Array ? g.UNSIGNED_BYTE : g.FLOAT, data instanceof Uint8Array, stride, off);
    };
    put(0, d.pos, 3);
    put(1, d.nor, 3);
    put(2, d.weight, 4, 8);
    put(3, d.weight, 4, 8, 4);
    put(4, d.info, 2);
    put(5, d.gape, 4);
    put(6, d.col, 3);
    const i = g.createBuffer()!;
    this.bufs.push(i);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, i);
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, d.idx, g.STATIC_DRAW);
    this.count = d.idx.length;
    g.bindVertexArray(null);
  }
  draw(): void {
    const g = this.gl;
    if (!this.count) return;
    g.bindVertexArray(this.vao);
    g.drawElements(g.TRIANGLES, this.count, g.UNSIGNED_INT, 0);
  }
  free(): void {
    for (const b of this.bufs) this.gl.deleteBuffer(b);
    this.gl.deleteVertexArray(this.vao);
  }
}

export interface Tex {
  t: WebGLTexture;
  kind: number;
  w: number;
  h: number;
}
type Fmt = "rgba8" | "rgba16f" | "rgba32f" | "r8" | "rg8" | "r32f" | "depth";
export function texture(gl: GL, w: number, h: number, fmt: Fmt, data: ArrayBufferView | null = null, o: { d?: number; repeat?: boolean; linear?: boolean; mips?: boolean; compare?: boolean } = {}): Tex {
  const kind = o.d ? gl.TEXTURE_3D : gl.TEXTURE_2D, t = gl.createTexture()!;
  const [i, f, ty] = { rgba8: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], rgba16f: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], rgba32f: [gl.RGBA32F, gl.RGBA, gl.FLOAT], r8: [gl.R8, gl.RED, gl.UNSIGNED_BYTE], rg8: [gl.RG8, gl.RG, gl.UNSIGNED_BYTE], r32f: [gl.R32F, gl.RED, gl.FLOAT], depth: [gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT] }[fmt];
  gl.activeTexture(gl.TEXTURE0 + 15);
  gl.bindTexture(kind, t);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  if (o.d) gl.texImage3D(kind, 0, i, w, h, o.d, 0, f, ty, data);
  else gl.texImage2D(kind, 0, i, w, h, 0, f, ty, data);
  const lin = (o.linear ?? true) && fmt !== "rgba32f" && fmt !== "r32f" && (fmt !== "depth" || o.compare);
  gl.texParameteri(kind, gl.TEXTURE_MIN_FILTER, o.mips ? gl.LINEAR_MIPMAP_LINEAR : lin ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(kind, gl.TEXTURE_MAG_FILTER, lin ? gl.LINEAR : gl.NEAREST);
  const wrap = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
  gl.texParameteri(kind, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(kind, gl.TEXTURE_WRAP_T, wrap);
  if (o.d) gl.texParameteri(kind, gl.TEXTURE_WRAP_R, wrap);
  if (o.compare) {
    gl.texParameteri(kind, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(kind, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  }
  if (o.mips) gl.generateMipmap(kind);
  return { t, kind, w, h };
}
export function target(gl: GL, color: Tex | null, depth: Tex | null): WebGLFramebuffer {
  const f = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  if (color) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color.t, 0);
  if (depth) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth.t, 0);
  return f;
}
/** float → half. */
const hb = new ArrayBuffer(4), hf = new Float32Array(hb), hi = new Uint32Array(hb);
export function half(x: number): number {
  hf[0] = x;
  const b = hi[0], s = (b >>> 16) & 0x8000, e = ((b >>> 23) & 255) - 112, m = b & 0x7fffff;
  if (e <= 0) return e < -10 ? s : s | (((m | 0x800000) >> (1 - e)) >> 13);
  return e > 30 ? s | 0x7bff : s | (e << 10) | (m >> 13);
}

/* ---------------- matrices (column-major) ---------------- */
import type { V3 } from "../core/vec.ts";
import { cross, dot, norm, sub } from "../core/vec.ts";
export type M4 = Float32Array;
export const perspective = (fov: number, aspect: number, near: number, far: number): M4 => {
  const f = 1 / Math.tan((fov * Math.PI) / 360), n = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * n, -1, 0, 0, 2 * far * near * n, 0]);
};
export const ortho = (w: number, h: number, near: number, far: number): M4 => new Float32Array([2 / w, 0, 0, 0, 0, 2 / h, 0, 0, 0, 0, -2 / (far - near), 0, 0, 0, -(far + near) / (far - near), 1]);
export const look = (at: V3, to: V3, up: V3): M4 => {
  const z = norm(sub(at, to)), x = norm(cross(up, z)), y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, at), -dot(y, at), -dot(z, at), 1]);
};
export const mul4 = (a: M4, b: M4): M4 => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
/** An object at `at`, its +z along `dir` and +y near `up`, scaled. */
export const place = (at: V3, dir: V3, up: V3, s: number | V3 = 1): M4 => {
  const z = norm(dir);
  let x = cross(up, z);
  if (dot(x, x) < 1e-8) x = cross(Math.abs(z[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], z);
  x = norm(x);
  const y = cross(z, x), k: V3 = typeof s === "number" ? [s, s, s] : s;
  return new Float32Array([x[0] * k[0], x[1] * k[0], x[2] * k[0], 0, y[0] * k[1], y[1] * k[1], y[2] * k[1], 0, z[0] * k[2], z[1] * k[2], z[2] * k[2], 0, at[0], at[1], at[2], 1]);
};
export const IDENT: M4 = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
export const inverse = (m: M4): M4 => {
  const o = new Float32Array(16), [a, b, c, d, e, f, g, h, i, j, k, l, n, p, q, r] = m;
  const b0 = a * f - b * e, b1 = a * g - c * e, b2 = a * h - d * e, b3 = b * g - c * f, b4 = b * h - d * f, b5 = c * h - d * g, b6 = i * p - j * n, b7 = i * q - k * n, b8 = i * r - l * n, b9 = j * q - k * p, b10 = j * r - l * p, b11 = k * r - l * q;
  const t = 1 / (b0 * b11 - b1 * b10 + b2 * b9 + b3 * b8 - b4 * b7 + b5 * b6);
  o.set([(f * b11 - g * b10 + h * b9) * t, (c * b10 - b * b11 - d * b9) * t, (p * b5 - q * b4 + r * b3) * t, (k * b4 - j * b5 - l * b3) * t, (g * b8 - e * b11 - h * b7) * t, (a * b11 - c * b8 + d * b7) * t, (q * b2 - n * b5 - r * b1) * t, (i * b5 - k * b2 + l * b1) * t, (e * b10 - f * b8 + h * b6) * t, (b * b8 - a * b10 - d * b6) * t, (n * b4 - p * b2 + r * b0) * t, (j * b2 - i * b4 - l * b0) * t, (f * b7 - e * b9 - g * b6) * t, (a * b9 - b * b7 + c * b6) * t, (p * b1 - n * b3 - q * b0) * t, (i * b3 - j * b1 + k * b0) * t]);
  return o;
};
export const apply = (m: M4, p: V3): V3 => {
  const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15] || 1;
  return [(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w, (m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]) / w];
};
