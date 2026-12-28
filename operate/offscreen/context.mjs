/** The part of WebGL2 the view uses, over gl.c. Run under xvfb-run; build with build.sh. */
import { createRequire } from "node:module";
import { deflateSync, crc32 } from "node:zlib";
import fs from "node:fs";
const n = createRequire(import.meta.url)(process.env.SC_GL ?? "/tmp/sc-gl/gl.node");
const K = { VERTEX_SHADER: 0x8b31, FRAGMENT_SHADER: 0x8b30, COMPILE_STATUS: 0x8b81, LINK_STATUS: 0x8b82, ACTIVE_UNIFORMS: 0x8b86, ARRAY_BUFFER: 0x8892, ELEMENT_ARRAY_BUFFER: 0x8893, STATIC_DRAW: 0x88e4, DYNAMIC_DRAW: 0x88e8, FLOAT: 0x1406, HALF_FLOAT: 0x140b, UNSIGNED_BYTE: 0x1401, UNSIGNED_SHORT: 0x1403, UNSIGNED_INT: 0x1405, TEXTURE_2D: 0xde1, TEXTURE_3D: 0x806f, TEXTURE0: 0x84c0, TEXTURE_MIN_FILTER: 0x2801, TEXTURE_MAG_FILTER: 0x2800, TEXTURE_WRAP_S: 0x2802, TEXTURE_WRAP_T: 0x2803, TEXTURE_WRAP_R: 0x8072, TEXTURE_COMPARE_MODE: 0x884c, TEXTURE_COMPARE_FUNC: 0x884d, COMPARE_REF_TO_TEXTURE: 0x884e, LEQUAL: 0x203, LESS: 0x201, NEAREST: 0x2600, LINEAR: 0x2601, LINEAR_MIPMAP_LINEAR: 0x2703, REPEAT: 0x2901, CLAMP_TO_EDGE: 0x812f, RGBA: 0x1908, RG: 0x8227, RED: 0x1903, RGBA8: 0x8058, RG8: 0x822b, R8: 0x8229, RGBA16F: 0x881a, RGBA32F: 0x8814, R32F: 0x822e, R16F: 0x822d, DEPTH_COMPONENT: 0x1902, DEPTH_COMPONENT24: 0x81a6, DEPTH_COMPONENT32F: 0x8cac, FRAMEBUFFER: 0x8d40, READ_FRAMEBUFFER: 0x8ca8, DRAW_FRAMEBUFFER: 0x8ca9, RENDERBUFFER: 0x8d41, COLOR_ATTACHMENT0: 0x8ce0, DEPTH_ATTACHMENT: 0x8d00, FRAMEBUFFER_COMPLETE: 0x8cd5, COLOR_BUFFER_BIT: 0x4000, DEPTH_BUFFER_BIT: 0x100, DEPTH_TEST: 0xb71, CULL_FACE: 0xb44, BLEND: 0xbe2, POLYGON_OFFSET_FILL: 0x8037, SRC_ALPHA: 0x302, ONE_MINUS_SRC_ALPHA: 0x303, ONE: 1, ZERO: 0, FRONT: 0x404, BACK: 0x405, TRIANGLES: 4, POINTS: 0, FUNC_ADD: 0x8006, SAMPLES: 0x80a9, UNPACK_ALIGNMENT: 0xcf5, NONE: 0, CCW: 0x901, MAX_SAMPLES: 0x8d57 };
const SIG = { shaderCompile: 0, compileShader: "i", attachShader: "ii", linkProgram: "i", useProgram: "i", deleteShader: "i", deleteProgram: "i", bindBuffer: "ii", bindTexture: "ii", bindFramebuffer: "ii", bindRenderbuffer: "ii", bindVertexArray: "i", activeTexture: "i", enableVertexAttribArray: "i", disableVertexAttribArray: "i", vertexAttribPointer: "iiiiip", vertexAttrib4f: "iffff", texParameteri: "iii", generateMipmap: "i", pixelStorei: "ii", framebufferTexture2D: "iiiii", framebufferRenderbuffer: "iiii", renderbufferStorage: "iiii", renderbufferStorageMultisample: "iiiii", blitFramebuffer: "iiiiiiiiii", viewport: "iiii", clearColor: "ffff", clear: "i", enable: "i", disable: "i", depthMask: "i", depthFunc: "i", colorMask: "iiii", blendFunc: "ii", blendFuncSeparate: "iiii", cullFace: "i", frontFace: "i", polygonOffset: "ff", drawElements: "iiip", drawArrays: "iii", uniform1i: "ii", uniform1f: "if", uniform2f: "iff", uniform3f: "ifff", uniform4f: "iffff", flush: "", finish: "", texSubImage3D: "iiiiiiiiiip" };
const NAME = { renderbufferStorage: "glRenderbufferStorage" };
export function makeContext(w, h) {
  n.init();
  const cache = {}, fn = (s) => (cache[s] ??= n.proc(s));
  const gl = { ...K, drawingBufferWidth: w, drawingBufferHeight: h };
  for (const [k, s] of Object.entries(SIG)) if (typeof s === "string") { const p = () => fn(NAME[k] ?? "gl" + k[0].toUpperCase() + k.slice(1)); let q; gl[k] = (...a) => n.call((q ??= p()), s, ...a.map((x) => (x === null || x === undefined ? 0 : x))); }
  const gen = (f) => () => { const a = new Uint32Array(1); n.call(fn(f), "ip", 1, a); return a[0]; };
  const del = (f) => (x) => { if (x) n.call(fn(f), "ip", 1, new Uint32Array([x])); };
  for (const [k, g] of [["Buffer", "Buffers"], ["Texture", "Textures"], ["Framebuffer", "Framebuffers"], ["Renderbuffer", "Renderbuffers"], ["VertexArray", "VertexArrays"]]) (gl["create" + k] = gen("glGen" + g)), (gl["delete" + k] = del("glDelete" + g));
  gl.createShader = (t) => n.call(fn("glCreateShader"), "i", t);
  gl.createProgram = () => n.call(fn("glCreateProgram"), "");
  gl.shaderSource = (s, t) => n.source(fn("glShaderSource"), s, t);
  const log = (f) => (o) => { const b = new Uint8Array(8192), l = new Int32Array(1); n.call(fn(f), "iipp", o, 8192, l, b); return Buffer.from(b.buffer, 0, l[0]).toString(); };
  const get = (f) => (o, p) => { const a = new Int32Array(1); n.call(fn(f), "iip", o, p, a); return a[0]; };
  gl.getShaderInfoLog = log("glGetShaderInfoLog"); gl.getProgramInfoLog = log("glGetProgramInfoLog"); gl.getShaderParameter = get("glGetShaderiv"); gl.getProgramParameter = get("glGetProgramiv");
  gl.getUniformLocation = (p, s) => { const r = n.call(fn("glGetUniformLocation"), "is", p, s); return r < 0 ? null : r; };
  gl.bindAttribLocation = (p, i, s) => n.call(fn("glBindAttribLocation"), "iis", p, i, s);
  gl.bufferData = (t, d, u) => (typeof d === "number" ? n.call(fn("glBufferData"), "iipi", t, d, 0, u) : n.call(fn("glBufferData"), "iipi", t, d.byteLength, d, u));
  gl.bufferSubData = (t, o, d) => n.call(fn("glBufferSubData"), "iiip", t, o, d.byteLength, d);
  gl.texImage2D = (...a) => n.call(fn("glTexImage2D"), "iiiiiiiip", ...a.map((x) => x ?? 0));
  gl.texImage3D = (...a) => n.call(fn("glTexImage3D"), "iiiiiiiiip", ...a.map((x) => x ?? 0));
  for (const [k, c] of [["1f", 1], ["2f", 2], ["3f", 3], ["4f", 4]]) gl[`uniform${k}v`] = (l, d) => l !== null && n.call(fn(`glUniform${k}v`), "iip", l, d.length / c, d instanceof Float32Array ? d : new Float32Array(d));
  gl.uniform1iv = (l, d) => l !== null && n.call(fn("glUniform1iv"), "iip", l, d.length, d instanceof Int32Array ? d : new Int32Array(d));
  gl.uniformMatrix4fv = (l, t, d) => l !== null && n.call(fn("glUniformMatrix4fv"), "iiip", l, d.length / 16, 0, d);
  for (const k of ["1i", "1f", "2f", "3f", "4f"]) { const f = gl["uniform" + k]; gl["uniform" + k] = (l, ...a) => l !== null && f(l, ...a); }
  gl.checkFramebufferStatus = (t) => { const r = n.call(fn("glCheckFramebufferStatus"), "i", t); return r; };
  gl.getError = () => n.call(fn("glGetError"), "");
  gl.getExtension = () => ({ loseContext() {} });
  gl.getParameter = (p) => { const a = new Int32Array(4); n.call(fn("glGetIntegerv"), "ip", p, a); return a[0]; };
  gl.readPixels = (x, y, W, H, f, t, b) => n.call(fn("glReadPixels"), "iiiiiip", x, y, W, H, f, t, b);
  gl.isContextLost = () => false;
  // the page's canvas: a target of its own stands in for it
  const tex = gl.createTexture(), fb = gl.createFramebuffer(), bind = gl.bindFramebuffer;
  n.call(fn("glEnable"), "i", 0x8642); n.call(fn("glEnable"), "i", 0x8861); // point sizes from the shader, as WebGL has them
  gl.bindTexture(K.TEXTURE_2D, tex); gl.texImage2D(K.TEXTURE_2D, 0, K.RGBA8, w, h, 0, K.RGBA, K.UNSIGNED_BYTE, null); gl.texParameteri(K.TEXTURE_2D, K.TEXTURE_MIN_FILTER, K.LINEAR);
  bind(K.FRAMEBUFFER, fb); gl.framebufferTexture2D(K.FRAMEBUFFER, K.COLOR_ATTACHMENT0, K.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer = (t, f) => bind(t, f || fb);
  gl.still = (file) => { gl.finish(); bind(K.FRAMEBUFFER, fb); const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, K.RGBA, K.UNSIGNED_BYTE, b); if (file) fs.writeFileSync(file, png(b, w, h)); return b; };
  return gl;
}
export function png(b, w, h) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0, o = y * (w * 3 + 1) + 1, i = (h - 1 - y) * w * 4; x < w; x++, i += 4) (raw[o++] = b[i]), (raw[o++] = b[i + 1]), (raw[o++] = b[i + 2]);
  const chunk = (t, d) => { const c = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(8 + d.length + 4); o.writeUInt32BE(d.length, 0); c.copy(o, 4); o.writeUInt32BE(crc32(c) >>> 0, 8 + d.length); return o; };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ih), chunk("IDAT", deflateSync(raw, { level: 6 })), chunk("IEND", Buffer.alloc(0))]);
}
