import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Alat kongsi unit newyear-01..04: rangka digit sendiri (bukan font), titik sepanjang garisan, medan jarak, canvas dan WebGL2. */
export type Pt = {x: number; y: number; a: number; u: number};
type Font = Record<string, string>;
/** Kotak digit 100 x 140, garisan tengah sahaja. */
export const FONTS: Record<string, Font> = {
  round: {
    '2': 'M10 42C10 -14 90 -14 90 40C90 74 44 94 10 140L94 140',
    '0': 'M50 0C78 0 94 28 94 70C94 112 78 140 50 140C22 140 6 112 6 70C6 28 22 0 50 0Z',
    '8': 'M50 64C26 64 14 50 14 33C14 14 29 0 50 0C71 0 86 14 86 33C86 50 74 64 50 64C22 64 6 80 6 102C6 124 24 140 50 140C76 140 94 124 94 102C94 80 78 64 50 64Z',
  },
  geo: {
    '2': 'M6 44C6 -15 94 -15 94 44C94 62 84 74 74 84L10 140L96 140',
    '0': 'M50 0C74 0 94 20 94 44L94 96C94 120 74 140 50 140C26 140 6 120 6 96L6 44C6 20 26 0 50 0Z',
    '8': 'M50 66C32 66 17 51 17 33C17 15 32 0 50 0C68 0 83 15 83 33C83 51 68 66 50 66C29 66 13 83 13 103C13 123 29 140 50 140C71 140 87 123 87 103C87 83 71 66 50 66Z',
  },
  block: {
    '2': 'M8 0L92 0L92 70L8 70L8 140L92 140',
    '0': 'M8 0L92 0L92 140L8 140Z',
    '8': 'M8 70L8 0L92 0L92 70L8 70L8 140L92 140L92 70Z',
  },
  script: {
    '2': 'M12 40C8 8 34 0 52 0C80 0 90 20 82 46C72 80 30 102 12 126C2 142 24 144 38 132C54 118 70 146 98 128',
    '0': 'M60 0C90 2 98 36 90 76C82 116 62 142 38 140C10 138 4 104 12 64C20 26 38 -2 60 0Z',
    '8': 'M84 22C72 -6 22 -8 22 32C22 66 84 68 84 106C84 150 8 150 8 106C8 70 74 62 86 34C88 29 86 26 84 22Z',
  },
};
/** Pecah path (M L C Z) jadi polyline jarak sama. */
const memo = new Map<string, Pt[]>();
export const poly = (d: string, step = 2): Pt[] => {
  const k = d + step; const c = memo.get(k); if (c) return c;
  const raw: [number, number][] = []; let p: [number, number] = [0, 0], s0: [number, number] = [0, 0];
  for (const m of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    const n = (m[2].match(/-?[\d.]+/g) ?? []).map(Number);
    if (m[1] === 'M') { p = s0 = [n[0], n[1]]; raw.push(p); }
    else if (m[1] === 'C') for (let i = 0; i < n.length; i += 6) {
      const [a, b, e, f, g, h] = n.slice(i, i + 6), q = p;
      for (let j = 1; j <= 60; j++) { const t = j / 60, v = 1 - t; raw.push([v ** 3 * q[0] + 3 * v * v * t * a + 3 * v * t * t * e + t ** 3 * g, v ** 3 * q[1] + 3 * v * v * t * b + 3 * v * t * t * f + t ** 3 * h]); }
      p = [g, h];
    } else { const L = m[1] === 'Z' ? [s0[0], s0[1]] : n; for (let i = 0; i < L.length; i += 2) { const q = p; p = [L[i], L[i + 1]]; for (let j = 1; j <= 40; j++) raw.push([q[0] + ((p[0] - q[0]) * j) / 40, q[1] + ((p[1] - q[1]) * j) / 40]); } }
  }
  const len = [0]; for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const T = len[len.length - 1], n = Math.max(2, Math.round(T / step)), out: Pt[] = []; let j = 0;
  for (let i = 0; i <= n; i++) {
    const l = (T * i) / n; while (j < len.length - 2 && len[j + 1] < l) j++;
    const f = (l - len[j]) / (len[j + 1] - len[j] || 1), A = raw[j], B = raw[j + 1];
    out.push({x: A[0] + (B[0] - A[0]) * f, y: A[1] + (B[1] - A[1]) * f, a: Math.atan2(B[1] - A[1], B[0] - A[0]), u: i / n});
  }
  memo.set(k, out); return out;
};
export type Glyph = {ch: string; d: string; x: number; y: number; s: number; i: number; pts: (step: number) => Pt[]};
/** Susun "2028": tengah cx, atas y, tinggi h. pts() dalam koordinat skrin, step dalam px skrin. */
export const word = (o: {txt?: string; font?: keyof typeof FONTS | string; cx?: number; y: number; h: number; gap?: number}): Glyph[] => {
  const {txt = '2028', font = 'round', cx = W / 2, y, h, gap = 40} = o, s = h / 140, n = txt.length, tot = (n * 100 + (n - 1) * gap) * s;
  return [...txt].map((ch, i) => {
    const d = FONTS[font][ch], x = cx - tot / 2 + i * (100 + gap) * s;
    return {ch, d, x, y, s, i, pts: (st: number) => poly(d, st / s).map((p) => ({...p, x: x + p.x * s, y: y + p.y * s}))};
  });
};
/** Jarak ke garisan tengah (px skrin); < w/2 = dalam digit. */
export const distTo = (g: Glyph[], step = 6) => { const P = g.map((q) => q.pts(step)); return (x: number, y: number) => { let m = 1e9; for (const a of P) for (const p of a) { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); }; };
/** Garis luar berkontras (batang menegak tebal, mendatar nipis), satu path nonzero. */
export const serif = (p: Pt[], thin: number, thick: number) => {
  const hw = (a: number) => (thin + (thick - thin) * Math.abs(Math.sin(a)) ** 1.5) / 2; let d = '';
  for (let i = 0; i < p.length - 1; i++) {
    const A = p[i], B = p[i + 1], a = Math.atan2(B.y - A.y, B.x - A.x), b = i < p.length - 2 ? Math.atan2(p[i + 2].y - B.y, p[i + 2].x - B.x) : a, w1 = hw(a), w2 = hw(b);
    const q = (P: Pt, an: number, w: number) => `${(P.x - Math.sin(an) * w).toFixed(1)} ${(P.y + Math.cos(an) * w).toFixed(1)}`;
    d += `M${q(A, a, w1)}L${q(B, b, w2)}L${q(B, b, -w2)}L${q(A, a, -w1)}Z`;
  }
  return d;
};
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Naik pada a..b, turun pada c..d (fasa loop). */
export const hold = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
export const mod = (x: number, n = 1) => ((x % n) + n) % n;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Canvas 4K; draw dalam unit 1920x1080. */
export const Cv: React.FC<{draw: (c: CanvasRenderingContext2D, t: number) => void; style?: React.CSSProperties; res?: number}> = ({draw, style, res = 2}) => {
  const r = useRef<HTMLCanvasElement>(null), t = useT();
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(res, 0, 0, res, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); });
  return <canvas ref={r} width={W * res} height={H * res} style={{position: 'absolute', inset: 0, width: W, height: H, ...style}} />;
};

/** Medan jarak digit: kotak lebar BW x tinggi BH unit (1 unit = tinggi digit), teks di tengah. R = jarak ke tepi (negatif = dalam). */
const SW = 1024, SH = 384;
const sdfData = (txt: string, font: string, thin: number, thick: number, gap: number, ln: number) => {
  const k = ['sdf', txt, font, thin, thick, gap].join(); const S: [number, number, number, number, number, number][] = [];
  const G = word({txt, font, cx: 0, y: -0.5, h: 1, gap}), out = new Float32Array(SW * SH * 2); void k;
  for (const g of G) { const p = g.pts(0.022); for (let i = 0; i < p.length - 1; i++) { const a = Math.abs(Math.sin(Math.atan2(p[i + 1].y - p[i].y, p[i + 1].x - p[i].x))); S.push([p[i].x, p[i].y, p[i + 1].x, p[i + 1].y, (thin + (thick - thin) * a ** 1.5) / 2, g.i + p[i].u]); } }
  const BW = ln, BH = (ln * SH) / SW;
  for (let j = 0; j < SH; j++) for (let i = 0; i < SW; i++) {
    const x = ((i + 0.5) / SW - 0.5) * BW, y = ((j + 0.5) / SH - 0.5) * BH; let m = 9, u = 0;
    for (const s of S) { if (Math.abs(x - s[0]) - 0.1 > m + 0.1) continue; const ex = s[2] - s[0], ey = s[3] - s[1], h = clamp(((x - s[0]) * ex + (y - s[1]) * ey) / (ex * ex + ey * ey)); const d = Math.hypot(x - s[0] - ex * h, y - s[1] - ey * h) - s[4]; if (d < m) { m = d; u = s[5]; } }
    out[(j * SW + i) * 2] = m; out[(j * SW + i) * 2 + 1] = u;
  }
  return out;
};
export const GLSL = `#version 300 es
precision highp float; precision highp sampler2D;
uniform float T; uniform vec2 R; uniform sampler2D S; uniform float LN; out vec4 O;
#define TAU 6.2831853
#define sat(x) clamp(x,0.,1.)
/* T = fasa 0..1; y ke ATAS; num(p): p dalam unit tinggi digit, x = jarak ke tepi, y = indeks digit + u */
vec2 num(vec2 p){vec2 q=vec2(p.x,-p.y)/vec2(LN,LN*.375);vec2 c=clamp(q,-.495,.495);vec2 v=vec2(textureLod(S,c+.5,0.).r,texelFetch(S,ivec2((c+.5)*vec2(1024.,384.)),0).g);v.x+=length((q-c)*vec2(LN,LN*.375));return v;}
float h1(float n){return fract(sin(n*127.1)*43758.5453);} float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float ext(float d,float z,float h){vec2 w=vec2(d,abs(z)-h);return min(max(w.x,w.y),0.)+length(max(w,0.));}
float smin(float a,float b,float k){float h=sat(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1.-h);}
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
`;
/** Shader penuh skrin. body mesti takrif `void mainImage(out vec4 o, vec2 p)`; p: y -1..1, x ikut nisbah. */
export const Gl: React.FC<{body: string; res?: number; txt?: string; font?: string; thin?: number; thick?: number; gap?: number; ln?: number; style?: React.CSSProperties}> = ({body, res = 2, txt = '2028', font = 'round', thin = 0.2, thick = 0.2, gap = 40, ln = 4.4, style}) => {
  const r = useRef<HTMLCanvasElement>(null), t = useT(), st = useRef<{g: WebGL2RenderingContext; u: WebGLUniformLocation | null} | null>(null);
  useLayoutEffect(() => {
    if (!st.current) {
      const g = r.current!.getContext('webgl2', {preserveDrawingBuffer: true, antialias: false, alpha: true, premultipliedAlpha: true}); if (!g) throw new Error('tiada webgl2');
      const sh = (ty: number, s: string) => { const o = g.createShader(ty)!; g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error('GLSL ' + g.getShaderInfoLog(o)); return o; };
      const p = g.createProgram()!; g.attachShader(p, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}'));
      g.attachShader(p, sh(g.FRAGMENT_SHADER, GLSL + body + '\nvoid main(){vec2 p=(gl_FragCoord.xy*2.-R)/R.y;mainImage(O,p);O.rgb+=(h2(gl_FragCoord.xy)-.5)/200.*O.a;}')); g.linkProgram(p); g.useProgram(p);
      g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.getExtension('OES_texture_float_linear');
      g.texImage2D(g.TEXTURE_2D, 0, g.RG32F, SW, SH, 0, g.RG, g.FLOAT, sdfData(txt, font, thin, thick, gap, ln));
      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
      g.viewport(0, 0, W * res, H * res); g.uniform2f(g.getUniformLocation(p, 'R'), W * res, H * res); g.uniform1f(g.getUniformLocation(p, 'LN'), ln);
      st.current = {g, u: g.getUniformLocation(p, 'T')};
    }
    const {g, u} = st.current; g.uniform1f(u, t); g.drawArrays(g.TRIANGLES, 0, 3); g.finish();
  });
  return <canvas ref={r} width={W * res} height={H * res} style={{position: 'absolute', inset: 0, width: W, height: H, ...style}} />;
};
/** Sprite canvas tersimpan (kunci unik setiap scene). w,h unit 1920; dilukis 2x. */
const spr = new Map<string, HTMLCanvasElement>();
export const sprite = (k: string, w: number, h: number, f: (c: CanvasRenderingContext2D) => void) => {
  let s = spr.get(k); if (!s) { s = document.createElement('canvas'); s.width = w * 2; s.height = h * 2; const c = s.getContext('2d', {willReadFrequently: true})!; c.scale(2, 2); f(c); spr.set(k, s); } return s;
};
/** Lukis sprite berpusat x,y dengan putaran dan skala. */
export const put = (c: CanvasRenderingContext2D, s: HTMLCanvasElement, x: number, y: number, a = 0, k = 1, ky = k) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(k, ky); c.drawImage(s, -s.width / 4, -s.height / 4, s.width / 2, s.height / 2); c.restore(); };
/** Ray-march: map(p)->(jarak,id), shade(q,n,rd,id), bg(rd,p). cam: GLSL yang mengisi ro, ta, F. box = separuh saiz kotak objek (sinar luar kotak terus bg). */
export const Rm: React.FC<{map: string; shade: string; bg: string; cam?: string; box?: [number, number, number]; steps?: number; res?: number; eps?: number; k?: number; post?: string; txt?: string; font?: string; thin?: number; thick?: number; gap?: number; ln?: number}> = ({map, shade, bg, cam = '', box = [2.2, 0.75, 0.4], steps = 56, eps = 0.0018, k = 1, post = '', ...g}) => (
  <Gl {...g} body={`
vec2 map(vec3 p);
vec3 nor(vec3 q){vec2 e=vec2(1,-1)*.0025;return normalize(e.xyy*map(q+e.xyy).x+e.yyx*map(q+e.yyx).x+e.yxy*map(q+e.yxy).x+e.xxx*map(q+e.xxx).x);}
float ao(vec3 q,vec3 n){float a=0.,s=1.;for(int i=1;i<5;i++){float h=.05*float(i);a+=(h-map(q+n*h).x)*s;s*=.6;}return sat(1.-3.*a);}
float shd(vec3 q,vec3 l,float mx){float r=1.,t=.03;for(int i=0;i<16;i++){float d=map(q+l*t).x;r=min(r,9.*d/t);t+=clamp(d,.03,.3);if(r<.01||t>mx)break;}return sat(r);}
vec3 stu(vec3 r,vec3 lo,vec3 hi){vec3 c=mix(lo,hi,smoothstep(-.6,.9,r.y));c+=1.5*smoothstep(.75,.95,sin(r.x*4.+r.y*2.5+.8))*smoothstep(-.2,.4,r.y);c+=2.2*smoothstep(.9,.97,r.y);c+=.5*smoothstep(.5,.9,-r.x)*smoothstep(.9,.2,abs(r.y));return c;}
${map}
${bg}
${shade}
void mainImage(out vec4 o,vec2 p){vec3 ro=vec3(0,0,5),ta=vec3(0);float F=2.;{${cam}}
vec3 f=normalize(ta-ro),s=normalize(cross(f,vec3(0,1,0))),u=cross(s,f),rd=normalize(p.x*s+p.y*u+F*f);
vec3 B=vec3(${box.map((b) => b.toFixed(3)).join()}),m=1./rd,a=-m*ro-abs(m)*B,b=-m*ro+abs(m)*B;float tn=max(max(a.x,a.y),max(a.z,0.)),tf=min(min(b.x,b.y),b.z);
vec3 col;bool hit=false;float t=tn;vec2 h;
if(tn<tf){for(int i=0;i<${steps};i++){h=map(ro+rd*t);if(h.x<${eps}){hit=true;break;}t+=h.x*${k.toFixed(2)};if(t>tf)break;}}
if(hit){vec3 q=ro+rd*t;col=shade(q,nor(q),rd,h.y);}else col=bg(ro,rd,p);
${post}
o=vec4(pow(max(col,0.),vec3(.4545)),1);}`} />
);
/** Bantal 2D untuk shader rata: xyz normal, w jarak. w = lebar cerun. */
export const PIL = `vec4 pil(vec2 p,float w){float e=.006;vec3 h;for(int i=0;i<3;i++){float d=num(p+(i==1?vec2(e,0):i==2?vec2(0,e):vec2(0))).x;float x=1.-sat(-d/w);h[i]=w*sqrt(max(0.,1.-x*x));}return vec4(normalize(vec3((h.x-h.yz)/e,1.)),num(p).x);}`;
/** Garisan digit SVG; strokeWidth dalam px skrin. */
export const Dig: React.FC<{g: Glyph[]; w: number; c: string; dx?: number; dy?: number} & Omit<React.SVGProps<SVGPathElement>, 'd'>> = ({g, w, c, dx = 0, dy = 0, strokeDasharray, strokeDashoffset, ...p}) => (
  <>{g.map((q) => <path key={q.i} d={q.d} transform={`translate(${q.x + dx} ${q.y + dy}) scale(${q.s})`} fill="none" stroke={c} strokeWidth={w / q.s} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={strokeDasharray === undefined ? undefined : String(strokeDasharray).split(' ').map((v) => +v / q.s).join(' ')} strokeDashoffset={strokeDashoffset === undefined ? undefined : +strokeDashoffset / q.s} {...p} />)}</>
);
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Piksel digit: 5x7 dan 3x5; on(c,r) untuk susunan "2028" dengan jarak 1 lajur. */
const PX5: Record<string, string[]> = {'2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
const PX3: Record<string, string[]> = {'2': ['111', '001', '111', '100', '111'], '0': ['111', '101', '101', '101', '111'], '8': ['111', '101', '111', '101', '111']};
const PXB: Record<string, string[]> = {'2': ['11111', '00001', '00001', '11111', '10000', '10000', '11111'], '0': ['11111', '10001', '10001', '10001', '10001', '10001', '11111'], '8': ['11111', '10001', '10001', '11111', '10001', '10001', '11111']};
export const pix = (big: boolean | 'sq' = true, gap = 1, txt = '2028') => { const F = big === 'sq' ? PXB : big ? PX5 : PX3, w = big ? 5 : 3, h = big ? 7 : 5; return {cols: txt.length * (w + gap) - gap, rows: h, on: (c: number, r: number) => { if (c < 0 || r < 0 || r >= h) return false; const i = Math.floor(c / (w + gap)), k = c - i * (w + gap); return i < txt.length && k < w && F[txt[i]][r][k] === '1'; }}; };
/** Kabur warna heks ke rgba. */
export const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
/** Lukisan sapuan berus: scene(c,t) dilukis kecil (480x270), warnanya disampel oleh n sapuan. ang = arah sapuan. */
const low: {c?: HTMLCanvasElement} = {};
export const paint = (c: CanvasRenderingContext2D, t: number, o: {scene: (x: CanvasRenderingContext2D, t: number) => void; ang: (x: number, y: number, t: number) => number; n?: number; len?: number; w?: number; seed?: number; jit?: number; alpha?: number}) => {
  const {scene, ang, n = 3400, len = 46, w = 15, seed = 1, jit = 26, alpha = 0.95} = o; if (!low.c) { low.c = document.createElement('canvas'); low.c.width = 480; low.c.height = 270; }
  const x = low.c.getContext('2d', {willReadFrequently: true})!; x.setTransform(0.25, 0, 0, 0.25, 0, 0); scene(x, t); const D = x.getImageData(0, 0, 480, 270).data, r = mulberry32(seed); c.drawImage(low.c, 0, 0, W, H); c.lineCap = 'round';
  const nx = Math.round(Math.sqrt((n * W) / H)), ny = Math.ceil(n / nx);
  for (let k = 0; k < nx * ny; k++) { const i = (k * 7919) % (nx * ny), X = ((i % nx) + r() * 1.4 - 0.2) * (W / nx), Y = (Math.floor(i / nx) + r() * 1.4 - 0.2) * (H / ny), p = (clamp(Math.floor(Y / 4), 0, 269) * 480 + clamp(Math.floor(X / 4), 0, 479)) * 4, a = ang(X, Y, t) + (r() - 0.5) * 0.5, L = len * (0.5 + r() * 0.7), q = (r() - 0.5) * jit * 2, dx = (Math.cos(a) * L) / 2, dy = (Math.sin(a) * L) / 2, ww = w * (0.55 + r() * 0.7);
    c.strokeStyle = `rgba(${D[p] + q},${D[p + 1] + q},${D[p + 2] + q * 0.8},${alpha})`; c.lineWidth = ww; c.beginPath(); c.moveTo(X - dx, Y - dy); c.quadraticCurveTo(X + dy * 0.2, Y - dx * 0.2, X + dx, Y + dy); c.stroke();
    if (k % 3 === 0) { c.strokeStyle = `rgba(${D[p] + q + 42},${D[p + 1] + q + 40},${D[p + 2] + q + 34},.5)`; c.lineWidth = ww * 0.24; c.beginPath(); c.moveTo(X - dx + dy * 0.16, Y - dy - dx * 0.16); c.lineTo(X + dx * 0.7 + dy * 0.16, Y + dy * 0.7 - dx * 0.16); c.stroke(); } }
};
/** Jalur lebar berubah sepanjang titik: w(u) = separuh lebar. */
export const ribbon = (p: {x: number; y: number}[], w: (u: number) => number) => { const n = p.length - 1, L: string[] = [], Rr: string[] = []; p.forEach((q, i) => { const A = p[Math.max(0, i - 1)], B = p[Math.min(n, i + 1)], l = Math.hypot(B.x - A.x, B.y - A.y) || 1, k = w(i / n), dx = (-(B.y - A.y) / l) * k, dy = ((B.x - A.x) / l) * k; L.push(`${(q.x + dx).toFixed(1)} ${(q.y + dy).toFixed(1)}`); Rr.push(`${(q.x - dx).toFixed(1)} ${(q.y - dy).toFixed(1)}`); }); return `M${L.join('L')}L${Rr.reverse().join('L')}Z`; };
