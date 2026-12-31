/** The shaders. The tissue patterns, the light carried under a surface, the crevice shading and the finishing of the
 * picture follow the laparoscopic view of ClinicalCraft Case 126; the layers, wounds, fluids and the X-ray are new. */

export const MOTION = /* glsl */ `
uniform sampler3D uSoft; uniform vec3 uSoftLo; uniform vec3 uSoftStep;
uniform float uMoves; uniform vec3 uBreathe; uniform sampler2D uSlit; uniform float uSlitted;
uniform vec4 uWheal[8]; uniform vec4 uWhealN[8]; uniform int uWheals;
uniform vec4 uBeat; /* centre, squeeze (mm) */
uniform vec3 uHingeAt; uniform vec3 uHingeAlong; uniform vec3 uHingeUp; uniform vec2 uBend; /* angle, length */
vec3 softAt(vec3 p) { vec3 n = vec3(textureSize(uSoft, 0)); return texture(uSoft, ((p - uSoftLo) / uSoftStep + 0.5) / n).xyz; }
float slitRow(float s, float row) { float x = clamp(s, 0.0, 1.0) * 23.0; int i = int(min(floor(x), 22.0)); return mix(texelFetch(uSlit, ivec2(i, int(row)), 0).r, texelFetch(uSlit, ivec2(i + 1, int(row)), 0).r, x - float(i)); }
vec3 moved(vec3 p) {
  vec3 q = p + softAt(p) * uMoves + uBreathe;
  for (int i = 0; i < uWheals; i++) { vec3 d = p - uWheal[i].xyz; float k = dot(d, d) / (uWheal[i].w * uWheal[i].w); q += uWhealN[i].xyz * uWhealN[i].w * exp(-k); }
  if (uBeat.w != 0.0) { vec3 d = q - uBeat.xyz; float l = max(length(d), 1e-3); q -= d / l * uBeat.w * smoothstep(0.0, 24.0, l) * (0.7 + 0.3 * sin(d.y * 0.09 + 1.0)); }
  if (uBend.y > 0.0) {
    vec3 r = q - uHingeAt; vec3 al = uHingeAlong; vec3 out1 = cross(uHingeUp, al);
    float x = dot(r, out1), y = dot(r, uHingeUp), z = dot(r, al);
    float L = uBend.y, a = uBend.x, t = clamp(x / L, 0.0, 1.0), th = a * t, R = L / max(abs(a), 1e-3) * sign(a + 1e-6);
    vec2 c = abs(a) < 0.01 ? vec2(x, 0.0) : vec2(R * sin(th), R * (1.0 - cos(th))) + max(x - L, 0.0) * vec2(cos(a), sin(a));
    if (x < 0.0) c = vec2(x, 0.0);
    vec2 n = vec2(-sin(th), cos(th)); vec2 w = c + n * y;
    q = uHingeAt + out1 * w.x + uHingeUp * w.y + al * z;
  }
  return q;
}`;

export const TISSUE_VERT = /* glsl */ `
in vec3 aPos; in vec3 aNor; in vec4 aW0; in vec4 aW1; in vec2 aInfo; in vec4 aGape;
uniform mat4 uViewProj; uniform mat4 uModel; uniform float uUnit; uniform float uPulse;
out vec3 vRest; out vec3 vRestN; out vec3 vWorld; out vec3 vNor; out vec4 vW0; out vec4 vW1; out vec2 vInfo; out float vStretch;
${MOTION}
void main() {
  vec3 n = normalize(aNor), p = aPos + n * uPulse;
  vec3 m = moved(p);
  vec3 a = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0))), b = cross(n, a);
  float e = uUnit * 0.6;
  vec3 nn = cross(moved(p + a * e) - m, moved(p + b * e) - m);
  nn = dot(nn, nn) > 1e-12 ? normalize(nn) : n;
  vStretch = 0.0;
  if (uSlitted > 0.5 && aGape.w >= 0.0) {
    float dq = floor(aGape.w / 8.0), w8 = aGape.w - dq * 8.0, deep = dq / 20.0, i = floor(w8 * 0.5), s = w8 - 2.0 * i;
    float g = slitRow(s, i * 2.0), c = slitRow(s, i * 2.0 + 1.0), k = length(aGape.xyz);
    float open = smoothstep(c + 1.2 * uUnit, c - 0.6 * uUnit, deep);
    m += aGape.xyz * g * 0.5 * open;
    vStretch = g * open * (1.0 - smoothstep(0.0, 0.9, k)) * step(c * 0.55, deep);
  }
  vRest = aPos; vRestN = n; vW0 = aW0; vW1 = aW1; vInfo = aInfo;
  vec4 w = uModel * vec4(m, 1.0);
  vWorld = w.xyz; vNor = mat3(uModel) * nn;
  gl_Position = uViewProj * w;
}`;

/** Light on a surface: the lamps, what they reflect in, and the film of fluid over it. */
export const LIGHT = /* glsl */ `
uniform vec3 uEye; uniform vec3 uKey; uniform vec3 uKeyDir; uniform vec3 uKeyCol; uniform vec3 uFill; uniform vec3 uFillCol; uniform vec3 uSky; uniform vec3 uGround; uniform vec3 uUp;
uniform float uScope; /* 1: lit by the instrument that looks */
uniform mat4 uShadowM; uniform sampler2DShadow uShadow; uniform float uShadowOn; uniform float uUnitL; uniform vec2 uLampCone;
const float PI = 3.14159265;
float ggx(float nh, float r) { float a = r * r, a2 = a * a, d = nh * nh * (a2 - 1.0) + 1.0; return a2 / (PI * d * d); }
float vis(float nl, float nv, float r) { float k = (r + 1.0) * (r + 1.0) / 8.0; return 0.25 / ((nl * (1.0 - k) + k) * (nv * (1.0 - k) + k)); }
vec3 fres(vec3 f0, float vh) { return f0 + (1.0 - f0) * pow(1.0 - vh, 5.0); }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float shadowed(vec3 p, vec3 n) {
  if (uShadowOn < 0.5) return 1.0;
  vec4 q = uShadowM * vec4(p + n * 0.7 * uUnitL, 1.0);
  vec3 s = q.xyz / q.w * 0.5 + 0.5;
  if (any(lessThan(s, vec3(0.0))) || any(greaterThan(s, vec3(1.0)))) return 1.0;
  float a = hash12(gl_FragCoord.xy) * 6.2831853, sum = 0.0;
  vec2 px = vec2(uScope > 0.5 ? 2.6 : 26.0) / vec2(textureSize(uShadow, 0));
  for (int i = 0; i < 16; i++) { float t = a + float(i) * 2.399963, r = sqrt((float(i) + 0.5) / 16.0); sum += texture(uShadow, vec3(s.xy + vec2(cos(t), sin(t)) * r * px, s.z - 0.0006 - (uScope > 0.5 ? 0.0 : 0.0012 * r))); }
  /* several lamp heads: no shadow of one is black */
  return uScope > 0.5 ? sum / 16.0 : 0.28 + 0.72 * sum / 16.0;
}
/* what a wet or polished surface mirrors: two operating lamps over a pale room, or the dark cavity round a scope */
vec3 around(vec3 r, float rough) {
  if (uScope > 0.5) { float u = dot(r, uUp) * 0.5 + 0.5; return mix(uGround, uSky, u); }
  float u = dot(r, uUp);
  vec3 c = mix(uGround, uSky, smoothstep(-0.3, 0.7, u));
  float w = 0.018 + rough * 0.25;
  float a = dot(r, uKeyDir), b = dot(r, uFill);
  float l1 = smoothstep(0.965 - w, 0.985 + w * 0.12, a), l2 = smoothstep(0.972 - w, 0.988 + w * 0.12, b);
  /* the lamp is a ring of small lights */
  c += uKeyCol * l1 * 5.0 / (1.0 + rough * 22.0) + uFillCol * l2 * 5.0 / (1.0 + rough * 22.0);
  return c;
}
vec3 aroundMetal(vec3 r, float rough) {
  if (uScope > 0.5) { float u = dot(r, uUp) * 0.5 + 0.5; return mix(vec3(0.05, 0.022, 0.018), vec3(0.16, 0.13, 0.12), u); }
  float u = dot(r, uUp), a = atan(r.x, r.z + 0.4);
  vec3 c = mix(vec3(0.045, 0.085, 0.092), vec3(0.42, 0.45, 0.48), smoothstep(-0.35, 0.85, u));
  c *= 0.45 + 0.75 * smoothstep(-0.25, 0.25, sin(a * 3.0 + 0.8) + 0.5 * u); /* people and shelves round the table */
  c = mix(c, vec3(0.34, 0.07, 0.05), 0.55 * smoothstep(-0.15, -0.85, dot(r, normalize(uEye - vec3(0.0)))));
  return c + around(r, rough) * 0.8;
}
struct Surf { vec3 col; vec3 n; vec3 film; float rough; float wet; float metal; vec3 under; float thin; float ao; vec3 glow; };
vec3 lit(Surf s, vec3 p, vec3 gn) {
  vec3 v = normalize(uEye - p);
  vec3 f0 = mix(vec3(0.028), s.col, s.metal), base = s.col * (1.0 - s.metal);
  float nv = max(dot(s.n, v), 0.02), fv = max(dot(s.film, v), 0.02);
  vec3 sum = vec3(0.0);
  float sh = shadowed(p, gn);
  for (int i = 0; i < 2; i++) {
    vec3 l; vec3 e;
    if (uScope > 0.5) {
      if (i == 1) break;
      vec3 d = uKey - p; float dl = length(d); l = d / dl;
      float cone = smoothstep(uLampCone.x, uLampCone.y, dot(-l, uKeyDir));
      e = uKeyCol * (cone / (dl * dl));
    } else { l = i == 0 ? uKeyDir : uFill; e = i == 0 ? uKeyCol : uFillCol; }
    float k = i == 0 ? sh : 1.0;
    float nl = dot(s.n, l);
    vec3 h = normalize(l + v);
    float vh = max(dot(v, h), 0.0);
    float carried = max(0.0, (nl + 0.55) / 1.55) - max(nl, 0.0) * 0.8;
    vec3 ks = vec3(0.35) + 0.65 * k;
    sum += e * base * (max(nl, 0.0) / PI * k + s.under * carried * s.thin * 1.5 / PI * ks) * mix(vec3(1.0), vec3(0.55 + 0.45 * s.ao), step(0.5, float(i)));
    if (nl > 0.0) sum += e * k * nl * fres(f0, vh) * ggx(max(dot(s.n, h), 0.0), max(s.rough, 0.06)) * vis(nl, nv, s.rough);
    float fl = dot(s.film, l);
    if (fl > 0.0 && s.wet > 0.0) sum += e * k * fl * s.wet * fres(vec3(0.04), vh) * ggx(max(dot(s.film, h), 0.0), 0.13) * vis(fl, fv, 0.13);
  }
  float open = s.ao;
  /* the lamps are aimed into the wound, and the surgeon wears a headlight: what is looked into is lit, so a wall is not a dark slot */
  if (uScope < 0.5) {
    float nlv = max(dot(s.n, v), 0.0), deep = 1.0 - 0.5 * open;
    sum += base * uKeyCol * 0.5 * nlv * deep;
    sum += uKeyCol * 0.25 * nlv * deep * fres(f0, nv) * ggx(max(dot(s.n, v), 0.0), max(s.rough, 0.06)) * vis(nlv, nv, s.rough);
  }
  vec3 amb = mix(uGround, uSky, dot(s.n, uUp) * 0.5 + 0.5) * open;
  /* light left in a hollow has come through tissue */
  sum += base * amb * mix(vec3(1.0), vec3(1.25, 0.72, 0.62), (1.0 - open) * (1.0 - s.metal));
  vec3 r = reflect(-v, s.n), rf = reflect(-v, s.film);
  float o2 = open * open;
  sum += (s.metal > 0.5 ? aroundMetal(r, s.rough) : around(r, s.rough)) * fres(f0, nv) * (1.0 - s.rough * 0.6) * o2 * (uScope > 0.5 ? (s.metal > 0.5 ? 0.6 : 0.25) : 0.8);
  sum += around(rf, 0.13) * fres(vec3(0.04), fv) * s.wet * o2 * (uScope > 0.5 ? 0.2 : 0.75);
  return sum + s.glow;
}`;

export const TISSUE_FRAG = /* glsl */ `
in vec3 vRest; in vec3 vRestN; in vec3 vWorld; in vec3 vNor; in vec4 vW0; in vec4 vW1; in vec2 vInfo; in float vStretch;
uniform sampler3D uNoise; uniform sampler2D uVessels; uniform sampler2D uKinds; uniform int uKind[8];
uniform sampler3D uBlood; uniform vec3 uBloodLo; uniform vec3 uBloodSize; uniform float uBloodOn;
uniform vec3 uFibre; uniform vec3 uSeed; uniform float uGlow; uniform float uFade; uniform float uUnit; uniform float uPrep; uniform float uDry; uniform float uChar; uniform float uMess;
uniform vec4 uWhealT[8]; uniform int uWhealsT; uniform float uTintT[8];
uniform vec4 uWin; /* the window in the drape: its middle and half its size; 0 without one */ uniform float uWinN;
uniform vec4 uHot; /* where energy is on: place and heat */
out vec4 oCol;
${LIGHT}
vec4 N(vec3 p) { return texture(uNoise, p / 8.0); }
float vessel(vec3 p, vec3 n, float scale) {
  vec3 w = pow(abs(n), vec3(4.0)); w /= w.x + w.y + w.z; vec3 q = p * scale; vec3 k = step(vec3(0.0), n) * 0.43; /* each side its own */
  return texture(uVessels, q.yz + k.x).r * w.x + texture(uVessels, q.zx + 0.37 + k.y).r * w.y + texture(uVessels, q.xy + 0.71 + k.z).r * w.z;
}
vec3 hash3(vec3 c) {
  vec3 q = fract(c * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yxx) * q.zyx);
}
/** Fat in its lobules: the way to the middle of the one under this point (xyz), how far in it lies (w, 0 at a septum). */
vec4 lobule(vec3 p) {
  vec3 i = floor(p), f = p - i, best = vec3(0.0);
  float d1 = 9.0, d2 = 9.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z)), r = g + 0.18 + 0.64 * hash3(i + g) - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; best = r; }
    else if (d < d2) d2 = d;
  }
  return vec4(best, sqrt(d2) - sqrt(d1));
}
struct T { vec3 c; vec3 g; vec3 f; float rough; float wet; float thin; vec3 under; };
float gPix;
T tissue(int k, vec3 p, vec3 n, float raw, vec4 lo, vec4 mid, vec4 hi, vec4 fine) {
  vec4 a = texelFetch(uKinds, ivec2(0, k), 0), b = texelFetch(uKinds, ivec2(1, k), 0), c3 = texelFetch(uKinds, ivec2(2, k), 0), un = texelFetch(uKinds, ivec2(3, k), 0), re = texelFetch(uKinds, ivec2(4, k), 0), ro = texelFetch(uKinds, ivec2(5, k), 0);
  float s = b.w; int pat = int(a.w + 0.5);
  T t; t.rough = ro.x; t.wet = ro.y; t.thin = un.w; t.under = un.rgb;
  float m = smoothstep(-0.45, 0.55, lo.a + 0.35 * mid.a);
  vec3 g = lo.xyz * re.x + mid.xyz * re.y + hi.xyz * re.z + fine.xyz * re.z * 0.6, film = g * 0.55 + mid.xyz * 0.04 + hi.xyz * 0.045;
  vec3 col = mix(a.rgb, b.rgb, m);
  if (pat == 1 && ro.w > 0.5) {
    /* fat: lobules in lobules, each in a pale septum, no two the same, oily where they are opened */
    float oil = ro.w;
    vec4 warp = N(p * 0.55 / s + 11.3), warp2 = N(p * 1.7 / s + 4.9);
    vec3 q = p / s + warp.xyz * 0.26 + warp2.xyz * 0.1;
    vec4 lb = lobule(q), big = lobule(q * 0.42 + 5.5);               /* the small lobules, and the lobes they are gathered into */
    vec3 hh = hash3(floor(q + lb.xyz) + 3.7), hb = hash3(floor(q * 0.42 + 5.5 + big.xyz) + 1.9);
    vec4 sub = N(q * 3.1 + 2.1);
    float thin = 0.022 + 0.05 * hh.y + 0.03 * sub.a;                 /* a septum is a thread, and not everywhere the same */
    float deep = smoothstep(0.0, thin, lb.w) * (0.72 + 0.28 * smoothstep(0.0, 0.3, lb.w));
    float wide = smoothstep(0.0, 0.05 + 0.03 * hb.y, big.w);         /* the partings between the lobes run deeper */
    float site = 0.86 + 0.28 * N(p * 0.035 + 31.0).a;                /* fat is not the same shade from one part of the body to the next */
    vec3 body = mix(a.rgb, b.rgb, 0.42 + 0.56 * hh.x + 0.2 * (hb.x - 0.5)) * (0.95 + 0.1 * sub.a) * site;
    body = mix(body, body * vec3(1.06, 0.86, 0.74), 0.5 * hh.y);  /* some lobules carry more blood than others */
    vec3 pale = vec3(0.70, 0.49, 0.33) * (0.85 + 0.45 * dot(b.rgb, vec3(0.3, 0.52, 0.18)));  /* a septum is pale, but it is tissue: never white */
    vec3 septum = mix(mix(b.rgb, pale, 0.44), c3.rgb * 1.6 + 0.06, 0.18 * hh.z) * site * (1.0 + 0.22 * raw);  /* the partings are tissue, never shadow */
    col = mix(septum, body, deep * (0.66 + 0.34 * wide));
    /* the small vessels that run in the septa */
    float thread = (1.0 - deep) * smoothstep(0.6, 1.0, vessel(p, n, 2.6 / re.w)) * (0.3 + 0.7 * hh.z);
    col = mix(col, c3.rgb * 1.05 + 0.015, 0.5 * thread * (1.0 - 0.6 * raw));
    col = mix(col, body * 1.04 + 0.01, 0.3 * raw);                   /* a cut face: lobules opened, their walls cut across */
    vec3 dir = normalize(lb.xyz + 1e-4), dirB = normalize(big.xyz + 1e-4);
    float crease = 1.0 - smoothstep(0.0, 0.42, lb.w), cleft = 1.0 - smoothstep(0.0, 0.3, big.w);
    g = (lb.xyz * re.x * 13.0 + dir * re.x * 0.9 * crease + dirB * re.x * 0.9 * cleft) * (1.0 - 0.5 * raw) + sub.xyz * re.y * 1.6 + hi.xyz * re.z * 1.4 + fine.xyz * 0.03;  /* a lobule is a little dome, deepest at its wall; a cut face is sliced across and lies flatter */
    film = lb.xyz * re.x * 7.0 + dir * re.x * 0.5 * crease + dirB * re.x * 0.4 * cleft + hi.xyz * 0.06 + fine.xyz * 0.04;
    /* the oil stands on the lobules and not in the clefts between them */
    t.rough = mix(t.rough, mix(0.48, mix(0.30, 0.21, raw), deep * wide) * (0.88 + 0.24 * hh.z), 0.7 * oil);
    t.wet = max(t.wet * (1.0 - 0.55 * oil), (0.2 + 0.46 * deep * wide) * (0.72 + 0.2 * oil));
    t.under = mix(t.under, b.rgb * 1.15 + 0.04, 0.22 * oil);
    t.thin = mix(t.thin, min(1.0, t.thin + 0.12), oil);
  } else if (pat == 1) {
    vec4 l1 = N(p / s + mid.xyz * 0.22), l2 = N(p * 2.15 / s + l1.xyz * 0.12 + 1.7);
    float gr = smoothstep(0.0, 0.32, abs(l1.a)) * (0.55 + 0.45 * smoothstep(0.0, 0.3, abs(l2.a)));
    col = mix(a.rgb, b.rgb, gr); col = mix(col, b.rgb * 1.08, 0.35 * smoothstep(0.0, 0.7, lo.a + 0.3 * hi.a));
    vec3 lumps = sign(l1.a) * l1.xyz * re.x * smoothstep(0.0, 0.10, abs(l1.a)) + sign(l2.a) * l2.xyz * re.y * smoothstep(0.0, 0.12, abs(l2.a));
    g = lumps + hi.xyz * re.z + fine.xyz * 0.012; film = lumps * 0.8 + hi.xyz * 0.09 + fine.xyz * 0.04;
  } else if (pat == 2) {
    vec3 f = normalize(uFibre); vec3 q = (p - f * dot(p, f) * 0.94) / s;
    vec4 b1 = N(q + mid.xyz * 0.12), b2 = N(q * 2.6 + 3.1);
    float st = 0.62 * b1.a + 0.42 * b2.a;
    col = mix(a.rgb, b.rgb, smoothstep(-0.42, 0.5, st + 0.25 * lo.a));
    vec3 gg = b1.xyz * re.y * 1.5 + b2.xyz * re.z * 1.5; gg -= f * dot(gg, f) * 0.94;
    g = lo.xyz * re.x + gg; film = g * 0.8 + mid.xyz * 0.03;
    if (raw > 0.04) {
      /* cut across the grain: each bundle shows its end, in the pale sheath that holds it */
      vec4 cel = lobule(p / (s * 2.2) + 3.3);
      float sheath = smoothstep(0.0, 0.085, cel.w);
      vec3 pale2 = mix(b.rgb, vec3(0.80, 0.73, 0.66) * (0.45 + 0.9 * dot(b.rgb, vec3(0.35, 0.45, 0.2))), 0.55);
      vec3 face = mix(pale2, mix(a.rgb, b.rgb, 0.3 + 0.5 * hash3(floor(p / (s * 2.2) + 3.3 + cel.xyz)).x), sheath);
      col = mix(col, face, 0.8 * raw);
      g = mix(g, cel.xyz * re.y * 5.0 + fine.xyz * 0.05, 0.75 * raw);
      film = mix(film, cel.xyz * re.y * 2.0, 0.6 * raw);
    }
  } else if (pat == 3) {
    vec4 b1 = N(p / s), b2 = N(p * 1.9 / s + 2.3); float v = b1.a * 0.8 + b2.a * 0.5;
    float strut = smoothstep(-0.30, 0.34, v);
    col = mix(c3.rgb, mix(a.rgb, b.rgb, smoothstep(0.1, 0.6, v)), strut);
    g = (b1.xyz * 0.8 + b2.xyz * 0.6) * re.z * (0.4 + strut) + fine.xyz * 0.02; film = g * 0.6 + hi.xyz * 0.06;
    t.wet *= 1.0 - 0.35 * strut;
  } else if (pat == 4) {
    /* skin: small plateaus parted by a net of furrows drawn out along its lines of tension, a pore where furrows meet, blood and veins showing through from under it */
    vec3 q = p / s; q -= uFibre * dot(q, uFibre) * 0.42;
    vec4 slow = N(p * 0.09 + 3.0), mott = N(p * 0.34 + 13.0);
    vec4 ce = lobule(q * 1.75 + mott.xyz * 0.35 + 7.0), b2 = N(p * 1.7 / s + 5.1);
    float seen = clamp(1.5 - gPix / (s * 0.30), 0.0, 1.0), furrow = (1.0 - smoothstep(0.0, 0.20, ce.w)) * seen, cross2 = (1.0 - smoothstep(0.0, 0.10, abs(b2.a))) * seen;
    col = mix(a.rgb, b.rgb, 0.5 + 0.32 * (m - 0.5) + 0.22 * mott.a);
    float red = smoothstep(-0.15, 0.75, slow.a * 0.7 + 0.5 * mott.a); col = mix(col, col * vec3(1.05, 0.80, 0.77), 0.36 * red);
    float vein = smoothstep(0.35, 0.9, vessel(p + mid.xyz * 1.5, n, 0.0045)); col = mix(col, col * vec3(0.76, 0.90, 0.95), 0.30 * vein * smoothstep(-0.2, 0.5, lo.a + 0.2));
    col *= 1.0 - 0.10 * furrow - 0.05 * cross2; col *= 1.0 + 0.05 * fine.a + 0.05 * hi.a;
    float pore = smoothstep(0.58, 0.76, N(p * 1.15 / s + 9.0).a) * seen; col *= 1.0 - 0.26 * pore;
    float fr = smoothstep(0.74, 0.84, N(p * 0.42 + 21.0).a); col = mix(col, vec3(0.26, 0.11, 0.06), 0.34 * fr);
    g = lo.xyz * re.x + mott.xyz * 0.035 + ce.xyz * re.y * 2.6 * seen * smoothstep(0.55, 0.0, ce.w) + sign(b2.a) * b2.xyz * re.z * 0.6 * cross2 + fine.xyz * 0.035 * seen;
    film = g * 0.8;
    t.rough = mix(t.rough + 0.05, t.rough - 0.05, smoothstep(-0.4, 0.4, mott.a)) + 0.10 * furrow;
    /* the antiseptic paint: put on in strokes, thicker where one ran over another, standing in the furrows */
    if (uPrep > 0.0) {
      vec3 sw = p + lo.xyz * 3.5; float stroke = N(vec3(sw.x * 0.030 + sw.y * 0.014, sw.y * 0.16 - sw.x * 0.06, sw.z * 0.05) + 31.0).a + 0.45 * N(vec3(sw.x * 0.035 + sw.y * 0.02, sw.y * 0.62 - sw.x * 0.25, sw.z * 0.1) + 17.0).a;
      float pp = clamp(uPrep * (1.0 + 0.26 * stroke + 0.18 * furrow + 0.12 * mid.a), 0.0, 1.0);
      col = mix(col, col * vec3(0.90, 0.56, 0.26), pp); t.wet = max(t.wet, uPrep * (0.44 + 0.10 * stroke));
    }
    /* cut through: a line of epidermis, then pale dermis with the mouths of its small vessels */
    if (raw > 0.04) {
      vec3 derm = vec3(0.70, 0.55, 0.48) * (0.94 + 0.12 * hi.a); float dot1 = smoothstep(0.50, 0.68, N(p * 1.05 + 41.0).a);
      derm = mix(derm, vec3(0.42, 0.03, 0.025), 0.8 * dot1); col = mix(col, derm, 0.85 * raw); g = mix(g, hi.xyz * 0.12 + fine.xyz * 0.08, raw); film = mix(film, hi.xyz * 0.08, raw);
    }
  } else if (pat == 5) {
    vec4 b1 = N(p / s + mid.xyz * 0.1), b2 = N(p * 2.3 / s + 4.4);
    float line = 1.0 - smoothstep(0.0, 0.10, abs(b1.a)), line2 = 1.0 - smoothstep(0.0, 0.08, abs(b2.a));
    col = mix(col, c3.rgb, 0.42 * line * smoothstep(-0.3, 0.4, lo.a) + 0.16 * line2);
    col = mix(col, c3.rgb * 0.8, 0.5 * smoothstep(0.5, 0.75, hi.a) * smoothstep(0.0, 0.5, lo.a));
    g += sign(b1.a) * b1.xyz * 0.05 * (1.0 - smoothstep(0.0, 0.2, abs(b1.a)));
  } else if (pat == 7) {
    /* a thin fascia lying on fat: the lobules under it show through and raise it, and its own fibres cross the surface */
    vec4 warp = N(p * 0.5 / s + 7.7);
    vec3 q = p / s + warp.xyz * 0.22;
    vec4 lb = lobule(q), big = lobule(q * 0.45 + 2.3);
    vec3 hh = hash3(floor(q + lb.xyz) + 3.7);
    float deep = smoothstep(0.0, 0.07 + 0.04 * hh.y, lb.w), wide = smoothstep(0.0, 0.07, big.w);
    col = mix(a.rgb, b.rgb, 0.18 + 0.54 * deep * (0.55 + 0.45 * wide) + 0.3 * (hh.x - 0.5));  /* the fat shows through where it stands proud */
    vec3 f1 = normalize(uFibre), f2 = normalize(cross(n, f1) + vec3(1e-4));
    vec4 s1 = N((p - f1 * dot(p, f1) * 0.92) * 0.9 / s + 2.2), s2 = N((p - f2 * dot(p, f2) * 0.92) * 1.3 / s + 8.4);
    float strand = smoothstep(0.22, 0.78, max(abs(s1.a), abs(s2.a)));                        /* the areolar strands that hold it */
    col = mix(col, mix(b.rgb, vec3(0.78, 0.68, 0.58) * (0.5 + dot(b.rgb, vec3(0.4, 0.4, 0.2))), 0.5), 0.55 * strand * (1.0 - 0.5 * raw));
    g = lb.xyz * re.x * 5.0 + normalize(lb.xyz + 1e-4) * re.x * 0.5 * (1.0 - smoothstep(0.0, 0.4, lb.w)) + (s1.xyz + s2.xyz) * re.y * 1.1 * strand + fine.xyz * 0.03;
    film = lb.xyz * re.x * 2.6 + (s1.xyz + s2.xyz) * re.y * 0.5 + hi.xyz * 0.05;
    t.rough = mix(t.rough, 0.26 + 0.16 * strand, 0.8);
    t.wet = max(t.wet * 0.9, 0.74 - 0.3 * raw);
  }
  if (c3.w > 0.0) {
    float v = vessel(p, n, 1.0 / re.w), v2 = vessel(p.yzx, n.yzx, 2.9 / re.w);
    col = mix(col, pat == 5 ? vec3(0.4, 0.03, 0.03) : c3.rgb, clamp(c3.w * (0.9 * smoothstep(0.15, 0.95, v) + 0.42 * v2), 0.0, 1.0) * (1.0 - 0.65 * raw));
    g += 0.0;
  }
  col *= 0.95 + 0.10 * hi.a;
  float px = gPix / max(s, 0.05), hold = 1.0 / (1.0 + px * px * 9.0); g = mix(lo.xyz * re.x, g, hold); film = mix(lo.xyz * re.x * 0.6, film, hold); t.rough = mix(min(0.7, t.rough + 0.12), t.rough, hold);
  t.c = col; t.g = g; t.f = film; return t;
}
void main() {
  if (uWin.z > 0.0) { vec2 q = abs(vWorld.xy - uWin.xy) / uWin.zw; if (pow(q.x, uWinN) + pow(q.y, uWinN) > pow(1.045, uWinN)) discard; } /* under the cloth */
  vec3 gn = normalize(vNor); if (!gl_FrontFacing) gn = -gn;
  vec3 mm = mix(vRest, vWorld, clamp(vStretch * 0.6, 0.0, 1.0)) + uSeed, n0 = normalize(vRestN);
  vec3 dwx = dFdx(vWorld), dwy = dFdy(vWorld), drx = dFdx(vRest), dry = dFdy(vRest); gPix = max(length(drx), length(dry));
  float drawn = max(length(dwx) / max(length(drx), 1e-5), length(dwy) / max(length(dry), 1e-5)); /* tissue drawn out thin keeps the grain of tissue */
  mm = mix(vRest, vWorld, smoothstep(1.7, 2.6, drawn)) + uSeed;
  vec4 lo = N(mm * 0.055), mid = N(mm * 0.21 + lo.xyz * 0.35), hi = N(mm * 0.83 + mid.xyz * 0.2), fine = N(mm * 2.9);
  float raw = smoothstep(0.15, 0.8, vInfo.x / uUnit);
  /* the two strongest layers here, their border roughened */
  float w[8]; w[0] = vW0.x; w[1] = vW0.y; w[2] = vW0.z; w[3] = vW0.w; w[4] = vW1.x; w[5] = vW1.y; w[6] = vW1.z; w[7] = vW1.w;
  int a = 0, b = 0; float wa = -1.0, wb = -1.0;
  for (int i = 0; i < 8; i++) { float x = w[i] + 0.55 * w[i] * (1.0 - w[i]) * (i % 2 == 0 ? hi.a : mid.a); if (x > wa) { wb = wa; b = a; wa = x; a = i; } else if (x > wb) { wb = x; b = i; } }
  /* fat ends in a scallop of its own lobules, never in a drawn line: its border with what it lies on is torn at that size */
  float oilA = texelFetch(uKinds, ivec2(5, uKind[a]), 0).w, oilB = texelFetch(uKinds, ivec2(5, uKind[b]), 0).w, oily = max(oilA, oilB);
  if (oily > 0.5 && wb > 0.015) {
    float sz = max(texelFetch(uKinds, ivec2(1, uKind[oilA > oilB ? a : b]), 0).w, 0.6);
    vec4 tear = N(mm * 1.35 / sz + 19.0);
    if (wa - wb < oily * (0.30 * tear.a + 0.14 * N(mm * 3.1 / sz + 27.0).a)) { int k = a; a = b; b = k; float x = wa; wa = wb; wb = x; }
  }
  T t = tissue(uKind[a], mm, n0, raw, lo, mid, hi, fine);
  float mixb = smoothstep(0.14, 0.0, wa - wb) * 0.5;
  if (mixb > 0.02 && wb > 0.05) { T q = tissue(uKind[b], mm, n0, raw, lo, mid, hi, fine); t.c = mix(t.c, q.c, mixb); t.g = mix(t.g, q.g, mixb); t.f = mix(t.f, q.f, mixb); t.rough = mix(t.rough, q.rough, mixb); t.wet = mix(t.wet, q.wet, mixb); t.under = mix(t.under, q.under, mixb); t.thin = mix(t.thin, q.thin, mixb); }
  float perf = texelFetch(uKinds, ivec2(5, uKind[a]), 0).z;
  /* a fresh cut weeps */
  float weep = raw * perf * (1.0 - uDry) * (1.0 - 0.65 * oilA); /* a cut face of fat stays yellow: it weeps from points, not all over */
  t.c = mix(t.c, t.c * vec3(1.02, 0.55, 0.50) + vec3(0.012, 0.0, 0.0), 0.75 * weep * smoothstep(-0.35, 0.45, mid.a + 0.5 * hi.a));
  t.wet = mix(t.wet, max(t.wet, 0.85), raw * step(0.001, perf) * (1.0 - 0.5 * oilA)); /* cut fat glistens, but it is not a mirror */
  if (uChar > 0.0) {
    float ch = uChar * raw * smoothstep(0.0, 0.5, mid.a + 0.6 * hi.a), fatty = texelFetch(uKinds, ivec2(5, uKind[0]), 0).w;
    /* fat renders where it is burnt: it browns, shrinks back and runs, rather than going to black ash */
    vec3 burnt = mix(mix(vec3(0.34, 0.20, 0.10), vec3(0.05, 0.03, 0.02), smoothstep(0.1, 0.7, hi.a + 0.5 * fine.a)), mix(vec3(0.46, 0.26, 0.07), vec3(0.17, 0.085, 0.022), smoothstep(0.15, 0.8, hi.a + 0.5 * fine.a)), fatty);
    t.c = mix(t.c, burnt, ch * 0.8);
    t.wet *= 1.0 - 0.5 * ch * (1.0 - 0.8 * fatty);
    t.rough = mix(t.rough, 0.18, 0.5 * ch * fatty);
  }
  /* what an operation leaves on everything: a thin smear, more in the hollows */
  if (uMess > 0.0) { float skin = step(3.5, texelFetch(uKinds, ivec2(0, uKind[a]), 0).w) * step(texelFetch(uKinds, ivec2(0, uKind[a]), 0).w, 4.5);
    float e = uMess * (1.0 - skin) * smoothstep(0.02, 0.62, lo.a * 0.75 + mid.a * 0.55 + 0.30 * hi.a + 0.55 * (0.72 - vInfo.y)); float hard = step(0.9, wa) * step(texelFetch(uKinds, ivec2(5, uKind[a]), 0).z, 0.02); e *= (1.0 - 0.45 * hard) * (1.0 - 0.6 * oilA); /* blood beads on fat and does not stain it */
    t.c = mix(t.c, t.c * vec3(0.80, 0.22, 0.17), 0.45 * e); t.c = mix(t.c, vec3(0.20, 0.010, 0.008), 0.8 * smoothstep(0.55, 1.0, e + 0.28 * hi.a)); t.wet = max(t.wet, 0.8 * e * (1.0 - 0.45 * oilA)); }
  for (int i = 0; i < uWhealsT; i++) { vec3 d = vRest - uWhealT[i].xyz; float k = exp(-dot(d, d) / (uWhealT[i].w * uWhealT[i].w) * 1.3); vec3 tint = uTintT[i] < 0.5 ? t.c * 1.12 + 0.035 : uTintT[i] < 1.5 ? mix(t.c, vec3(0.10, 0.26, 0.46), 0.7) : mix(t.c, vec3(0.10, 0.55, 0.22), 0.6); t.c = mix(t.c, tint, k); t.wet = max(t.wet, 0.6 * k); }
  /* fluid lying on it */
  if (uBloodOn > 0.5) {
    vec3 q = (vWorld + (mid.xyz * 0.9 + hi.xyz * 0.5) * uUnit * 0.7 + gn * 0.5 * uUnit - uBloodLo) / uBloodSize;
    if (all(greaterThan(q, vec3(0.0))) && all(lessThan(q, vec3(1.0)))) {
      vec2 f = texture(uBlood, q).rg;
      float m = smoothstep(0.10, 0.58, f.r * 1.15 + 0.22 * mid.a + 0.16 * hi.a * f.r), deep = smoothstep(0.05, 0.8, f.g + 0.2 * f.r);
      vec3 bl = mix(vec3(0.27, 0.012, 0.009), vec3(0.085, 0.002, 0.002), deep);
      t.c = mix(t.c, mix(t.c * vec3(0.95, 0.30, 0.26), bl, 0.35 + 0.65 * deep), m * 0.94);
      t.g *= 1.0 - 0.75 * m * deep; t.f = mix(t.f, mid.xyz * 0.06 + hi.xyz * 0.05, m); t.rough = mix(t.rough, 0.33, m); t.wet = mix(t.wet, 0.9, m); t.thin *= 1.0 - 0.75 * m;
    }
  }
  Surf s;
  s.col = t.c; s.n = normalize(gn - (t.g - gn * dot(t.g, gn))); s.film = normalize(gn - (t.f - gn * dot(t.f, gn)));
  s.rough = t.rough; s.wet = t.wet * (0.45 + 0.55 * smoothstep(-0.35, 0.35, mid.a + 0.4 * lo.a)); s.metal = 0.0; s.under = t.under; s.thin = t.thin;
  s.ao = clamp(vInfo.y, 0.0, 1.0); s.ao = mix(s.ao * s.ao * 0.75 + 0.05, 1.0, s.ao);
  vec3 v = normalize(uEye - vWorld);
  /* relief on a face seen along its length may not turn away from the eye that sees it: that is what draws black clefts in the wall of a wound */
  float away = 0.30 - dot(s.n, v); if (away > 0.0) s.n = normalize(s.n + v * away * 1.1);
  away = 0.22 - dot(s.film, v); if (away > 0.0) s.film = normalize(s.film + v * away * 1.1);
  s.glow = uGlow * vec3(0.05, 0.22, 0.18) * (0.35 + 0.65 * pow(1.0 - abs(dot(s.n, v)), 2.0));
  float hot = uHot.w * exp(-dot(vWorld - uHot.xyz, vWorld - uHot.xyz) / (uUnit * uUnit * 1.2)); s.glow += hot * vec3(1.6, 0.6, 0.18); s.col = mix(s.col, vec3(0.75, 0.62, 0.5), hot * 0.5);
  if (uFade < 1.0 && hash12(gl_FragCoord.xy) > uFade) discard;
  oCol = vec4(lit(s, vWorld, gn), 1.0);
}`;

export const SOLID_VERT = /* glsl */ `
in vec3 aPos; in vec3 aNor; in vec3 aCol;
uniform mat4 uViewProj; uniform mat4 uModel;
out vec3 vWorld; out vec3 vNor; out vec3 vLocal; out vec3 vCol;
void main() { vec4 w = uModel * vec4(aPos, 1.0); vWorld = w.xyz; vNor = mat3(uModel) * aNor; vLocal = aPos; vCol = aCol; gl_Position = uViewProj * w; }`;
export const SOLID_FRAG = /* glsl */ `
in vec3 vWorld; in vec3 vNor; in vec3 vLocal; in vec3 vCol;
uniform vec3 uColor; uniform float uMetal; uniform float uRough; uniform float uCoat; uniform vec3 uGlowC; uniform float uAlpha; uniform float uCloth; uniform float uBrush; uniform float uOpen; uniform float uSmear;
uniform sampler3D uNoise; uniform float uUnit;
out vec4 oCol;
${LIGHT}
void main() {
  vec3 gn = normalize(vNor); if (!gl_FrontFacing) gn = -gn;
  vec4 lo = texture(uNoise, vWorld * 0.04 / uUnit / 8.0), hi = texture(uNoise, vLocal * vec3(2.2, 2.2, 0.35) / 8.0);
  Surf s; s.col = uColor * vCol; s.metal = uMetal; float fw = max(length(dFdx(vLocal)), length(dFdy(vLocal))) * 2.2, fine1 = 1.0 / (1.0 + fw * fw * 6.0); s.rough = clamp(uRough + uBrush * hi.a * 0.16 * fine1, 0.05, 1.0); s.wet = uCoat; s.under = s.col; s.thin = uCloth * 0.35; s.ao = uOpen; s.glow = uGlowC;
  vec3 g = hi.xyz * uBrush * 0.022 * fine1;
  if (uCloth > 0.0) {
    vec3 q = vWorld / uUnit; vec2 th = q.xy * 2.6;
    float weave = sin(th.x * 6.2831) * sin(th.y * 6.2831); s.col *= 0.93 + 0.05 * weave + 0.10 * lo.a; g += vec3(cos(th.x * 6.2831), cos(th.y * 6.2831), 0.0) * 0.05; }
  if (uSmear > 0.0) { float m = uSmear * smoothstep(0.1, 0.5, lo.a * 0.7 + texture(uNoise, vWorld * 0.35 / uUnit / 8.0).a * 0.6 + 0.12); s.col = mix(s.col, vec3(0.30, 0.018, 0.014), m); s.metal *= 1.0 - m * 0.8; s.wet = max(s.wet, m); }
  s.n = normalize(gn - (g - gn * dot(g, gn))); s.film = gn;
  vec3 L = lit(s, vWorld, gn); float shine = max(L.r, max(L.g, L.b));
  oCol = vec4(L, uAlpha < 1.0 ? clamp(uAlpha + (shine - 0.7) * 0.8, uAlpha, 1.0) : 1.0);
}`;

export const POOL_FRAG = /* glsl */ `
in vec3 vWorld; in vec3 vNor; in vec3 vLocal; in vec3 vCol;
uniform sampler3D uNoise; uniform float uUnit; uniform float uTime; uniform vec4 uTintP; /* colour, how thick */
out vec4 oCol;
${LIGHT}
void main() {
  vec3 gn = normalize(vNor); vec3 q = vWorld / uUnit;
  vec4 a = texture(uNoise, (q * 0.12 + vec3(0.0, 0.0, uTime * 0.10)) / 8.0), b = texture(uNoise, (q * 0.35 + vec3(uTime * 0.13, 0.0, 0.0)) / 8.0);
  vec3 g = a.xyz * 0.05 + b.xyz * 0.03;
  Surf s; s.col = uTintP.rgb; s.n = s.film = normalize(gn - (g - gn * dot(g, gn))); s.metal = 0.0; s.rough = 0.2; s.wet = 1.0; s.under = uTintP.rgb * 2.0; s.thin = 0.25; s.ao = 0.9; s.glow = vec3(0.0);
  oCol = vec4(lit(s, vWorld, gn), uTintP.a);
}`;

export const DEPTH_FRAG = "void main() {}";
export const DEPTH_TISSUE_VERT = TISSUE_VERT;

export const INK_VERT = /* glsl */ `
in vec3 aPos; in vec3 aNor; in vec3 aCol; uniform mat4 uViewProj; out vec3 vCol; out vec3 vP;
void main() { vCol = aCol; vP = aPos; gl_Position = uViewProj * vec4(aPos, 1.0); gl_Position.z -= 0.0012 * gl_Position.w; }`;
export const INK_FRAG = /* glsl */ `
in vec3 vCol; in vec3 vP; uniform vec3 uColor; uniform float uAlpha; uniform sampler3D uNoise; uniform float uUnit; out vec4 oCol;
void main() { float e = abs(vCol.x); float n = texture(uNoise, vP / uUnit * 0.6 / 8.0).a; float a = smoothstep(1.0, 0.55, e + 0.25 * n) * uAlpha; oCol = vec4(uColor, a); }`;

export const SPARK_VERT = /* glsl */ `
in vec3 aPos; in vec3 aNor; uniform mat4 uViewProj; uniform float uScale; out vec3 vD;
void main() { vD = aNor; vec4 p = uViewProj * vec4(aPos, 1.0); gl_Position = p; gl_PointSize = clamp(aNor.x * uScale / max(p.w, 0.01), 1.0, 420.0); }`;
export const SPARK_FRAG = /* glsl */ `
in vec3 vD; out vec4 oCol;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard;
  if (vD.z < 0.5) { float a = 1.0 - r; oCol = vec4(vec3(0.62, 0.60, 0.58), a * a * 0.17 * vD.y); }
  else { vec3 n = vec3(q, sqrt(1.0 - r)); vec3 c = vD.z < 1.5 ? vec3(0.24, 0.005, 0.004) : vD.z < 2.5 ? vec3(0.36, 0.28, 0.03) : vD.z < 3.5 ? vec3(0.45, 0.52, 0.55) : vec3(0.75, 0.62, 0.45); oCol = vec4(c * (0.4 + 0.9 * n.z) + pow(n.z, 60.0) * 0.5, vD.y); }
}`;

export const QUAD_VERT = /* glsl */ `in vec3 aPos; out vec2 vUv; void main() { vUv = aPos.xy * 0.5 + 0.5; gl_Position = vec4(aPos.xy, 0.0, 1.0); }`;

export const AO_FRAG = /* glsl */ `
in vec2 vUv; out vec4 oCol; uniform sampler2D uDepth; uniform mat4 uProj; uniform mat4 uInv; uniform vec2 uSize; uniform float uUnit;
vec3 at(vec2 uv) { float d = texture(uDepth, uv).r; vec4 p = uInv * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
void main() {
  vec3 p = at(vUv); vec2 px = 1.0 / uSize;
  vec3 dx = at(vUv + vec2(px.x, 0.0)) - p, dx2 = p - at(vUv - vec2(px.x, 0.0)), dy = at(vUv + vec2(0.0, px.y)) - p, dy2 = p - at(vUv - vec2(0.0, px.y));
  vec3 n = normalize(cross(abs(dx.z) < abs(dx2.z) ? dx : dx2, abs(dy.z) < abs(dy2.z) ? dy : dy2));
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853, occ = 0.0;
  for (int s = 0; s < 2; s++) {
    float R = (s == 0 ? 3.0 : 9.0) * uUnit, r = R * uProj[1][1] * 0.5 / max(-p.z, 1.0), sum = 0.0;
    for (int i = 0; i < 7; i++) {
      float a = float(i) * 2.399963 + jitter + float(s), k = sqrt((float(i) + 0.5) / 7.0);
      vec3 q = at(vUv + vec2(cos(a) * uSize.y / uSize.x, sin(a)) * r * k) - p; float d = length(q);
      sum += max(0.0, dot(n, q) / max(d, 1e-4) - 0.08) * (1.0 - smoothstep(R * 0.8, R * 2.0, d));
    }
    occ += sum / 7.0 * (s == 0 ? 0.85 : 0.85);
  }
  oCol = vec4(clamp(1.0 - occ * 1.1, 0.0, 1.0), 0.0, 0.0, 1.0);
}`;
export const BRIGHT_FRAG = /* glsl */ `
in vec2 vUv; out vec4 oCol; uniform sampler2D uMap; uniform vec2 uPx;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1.0 : 1.0, i % 2 == 0 ? -1.0 : 1.0); c += min(texture(uMap, vUv + o * uPx).rgb, vec3(12.0)); } c *= 0.25; float l = max(c.r, max(c.g, c.b)); oCol = vec4(c * smoothstep(1.1, 3.4, l), 1.0); }`;
export const BLUR_FRAG = /* glsl */ `
in vec2 vUv; out vec4 oCol; uniform sampler2D uMap; uniform vec2 uPx;
void main() { vec3 c = texture(uMap, vUv).rgb * 0.227; c += (texture(uMap, vUv + uPx * 1.385).rgb + texture(uMap, vUv - uPx * 1.385).rgb) * 0.316; c += (texture(uMap, vUv + uPx * 3.231).rgb + texture(uMap, vUv - uPx * 3.231).rgb) * 0.0703; oCol = vec4(c, 1.0); }`;

export const FINAL_FRAG = /* glsl */ `
in vec2 vUv; out vec4 oCol;
uniform sampler2D uMap; uniform sampler2D uAo; uniform sampler2D uBloom; uniform vec2 uSize; uniform vec2 uAoPx; uniform float uTime; uniform float uExposure; uniform float uBloodL; uniform float uFog; uniform float uAoOn;
uniform float uLens; /* 0 the open eye, 1 a scope, 2 a microscope */
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 film(vec3 x) { x = max(vec3(0.0), x); vec3 per = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14); float l = max(1e-4, max(x.r, max(x.g, x.b))); float t = (l * (2.51 * l + 0.03)) / (l * (2.43 * l + 0.59) + 0.14); return clamp(mix(x / l * t, per, 0.35 + 0.65 * smoothstep(1.2, 4.0, l)), 0.0, 1.0); }
void main() {
  vec2 q = vUv * 2.0 - 1.0; float aspect = uSize.x / uSize.y; vec2 e = vec2(q.x * aspect, q.y);
  float r2 = dot(e, e) / (1.0 + aspect * aspect), scope = step(0.5, uLens) * step(uLens, 1.5);
  vec2 uv = mix(vUv, (q * (0.93 + 0.085 * r2)) * 0.5 + 0.5, scope), ca = q * r2 * (scope > 0.5 ? 0.0011 : 0.0003);
  vec3 c; c.r = texture(uMap, uv + ca).r; c.g = texture(uMap, uv).g; c.b = texture(uMap, uv - ca).b;
  if (uAoOn > 0.5) {
    float ao = 0.0;
    for (int i = 0; i < 9; i++) { vec2 o = vec2(float(i % 3) - 1.0, float(i / 3) - 1.0); ao += texture(uAo, uv + o * 1.6 * uAoPx).r * (2.0 - abs(o.x)) * (2.0 - abs(o.y)); }
    ao /= 16.0; c *= mix(vec3(ao * ao * 0.9 + 0.02, ao * ao * ao, ao * ao * ao), vec3(1.0), ao);
  }
  c += texture(uBloom, uv).rgb * 0.30;
  if (uFog > 0.0) { float s = vnoise(e * 1.6 + vec2(uTime * 0.13, uTime * -0.21)) * 0.6 + vnoise(e * 3.7 + vec2(-uTime * 0.2, uTime * -0.33)) * 0.4; c = mix(c, vec3(0.55, 0.53, 0.51), clamp(uFog * (0.25 + 0.9 * s), 0.0, 0.7)); }
  if (uBloodL > 0.0) { float s = vnoise(e * 2.3) * 0.65 + vnoise(e * 5.1 + 7.0) * 0.35; float m = uBloodL * smoothstep(0.25, 0.75, s + 0.35 * r2); c = mix(c, c * vec3(0.55, 0.05, 0.04) + vec3(0.10, 0.003, 0.002), m); }
  c = film(c * uExposure);
  float l = dot(c, vec3(0.299, 0.587, 0.114)); c = max(vec3(0.0), mix(vec3(l), c, 1.08)); c = pow(c, vec3(1.0 / 2.2)); c = mix(c, c * c * (3.0 - 2.0 * c), uLens < 0.5 ? 0.42 : 0.6);
  c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.014;
  float d = length(e);
  if (uLens > 0.5) { float edge = d / (uLens > 1.5 ? 1.30 : 1.46); c *= 1.0 - smoothstep(uLens > 1.5 ? 0.90 : 0.965, 1.0, edge); c *= 1.0 - 0.38 * smoothstep(0.45, 1.0, edge); }
  else c *= 1.0 - 0.26 * smoothstep(0.6, 1.7, d);
  oCol = vec4(c, 1.0);
}`;

/** X-ray: how much each solid stops the beam, added up front to back. */
export const XRAY_FRAG = /* glsl */ `
in vec3 vWorld; in vec3 vNor; in vec3 vLocal; in vec3 vCol; uniform vec3 uEye; uniform float uMu; out vec4 oCol;
void main() {
#ifdef THIN
  /* wires and implants: each face stands for half of what the beam crosses, in whatever order the faces come */
  vec3 e = normalize(uEye - vWorld); oCol = vec4(uMu * abs(dot(normalize(vNor), e)), 0.0, 0.0, 1.0);
#else
  float d = length(vWorld - uEye); oCol = vec4((gl_FrontFacing ? -1.0 : 1.0) * d * uMu * vCol.x, 0.0, 0.0, 1.0);
#endif
}`;
export const XRAY_FINAL = /* glsl */ `
in vec2 vUv; out vec4 oCol; uniform sampler2D uMap; uniform sampler2D uLive; uniform sampler2D uSoftX; uniform vec2 uSize; uniform float uTime; uniform float uDsa; uniform float uDose;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float blur(sampler2D t, vec2 uv, float r) { float s = 0.0; for (int i = 0; i < 12; i++) { float a = float(i) * 2.399963, k = sqrt((float(i) + 0.5) / 12.0) * r; s += texture(t, uv + vec2(cos(a) * uSize.y / uSize.x, sin(a)) * k).r; } return s / 12.0; }
void main() {
  vec2 q = vUv * 2.0 - 1.0; float aspect = uSize.x / uSize.y; vec2 e = vec2(q.x * aspect, q.y);
  float th = texture(uMap, vUv).r, lv = blur(uLive, vUv, 0.0016), sc = blur(uMap, vUv, 0.02);
  float x = max(th, 0.0) * (1.0 - 0.94 * uDsa) + max(lv, 0.0);
  float i = exp(-x) * 0.90 + 0.10 * exp(-sc * 0.6);
  vec2 g = floor(gl_FragCoord.xy * 0.75);
  float nz = hash(g + floor(uTime * 15.0) * 17.0) + hash(g * 0.5 + floor(uTime * 15.0) * 31.0) - 1.0;
  i += nz * 0.045 * sqrt(max(i, 0.03)) / uDose;
  float v = pow(clamp(i * 1.12, 0.0, 1.0), 0.62);
  float edge = max(abs(e.x) - min(aspect, 1.0) * 0.985, abs(e.y) - 0.985), cor = max(edge, (abs(e.x) + abs(e.y)) - 1.72);
  v *= 1.0 - smoothstep(-0.012, 0.004, cor); v *= 1.0 - 0.22 * dot(e, e) * 0.5;
  oCol = vec4(vec3(v) * vec3(0.93, 0.98, 1.0), 1.0);
}`;
