import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
type Face = {p: V3[]; c: string; e?: number; s?: number};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };
/** Lukis mesh: susun ikut kedalaman, cahaya Lambert + kilauan. */
const draw3 = (c: C2, m: Face[], k: Cam, o: {l?: V3; amb?: number; spec?: number; cull?: boolean; dark?: string; edge?: string} = {}) => {
  const view = (p: V3) => rx(k.rx)(ry(k.ry ?? 0)(p)), d = k.d ?? 12, l = nrm(o.l ?? [-0.5, 0.9, 0.7]), hv = nrm([l[0], l[1], l[2] + 1]), amb = o.amb ?? 0.42, dk = rgb(o.dark ?? '#1a1030');
  const q: {z: number; s: number[][]; f: string}[] = [];
  for (const f of m) {
    const v = f.p.map(view), e1: V3 = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], z2 = v[v.length - 1], e2: V3 = [z2[0] - v[0][0], z2[1] - v[0][1], z2[2] - v[0][2]];
    let n = nrm(crs(e1, e2)); const g: V3 = [0, 0, 0]; v.forEach((p) => { g[0] += p[0] / v.length; g[1] += p[1] / v.length; g[2] += p[2] / v.length; });
    if (n[0] * -g[0] + n[1] * -g[1] + n[2] * (d - g[2]) < 0) { if (o.cull) continue; n = [-n[0], -n[1], -n[2]]; }
    const df = Math.max(0, n[0] * l[0] + n[1] * l[1] + n[2] * l[2]), sp = Math.pow(Math.max(0, n[0] * hv[0] + n[1] * hv[1] + n[2] * hv[2]), 40) * (f.s ?? o.spec ?? 0.3) * 255, i = f.e ?? Math.min(1.12, amb + df * (1.06 - amb) + 0.06), b = rgb(f.c);
    q.push({z: g[2], s: v.map((p) => { const w = d / (d - p[2]); return [k.x + p[0] * k.s * w, k.y - p[1] * k.s * w]; }), f: `rgb(${b.map((x, j) => Math.min(255, Math.round(dk[j] * (1 - Math.min(1, i)) * 0.5 + x * i + (f.e ? 0 : sp)))).join(',')})`});
  }
  q.sort((a, b) => a.z - b.z); c.lineWidth = 0.7;
  for (const f of q) { c.beginPath(); f.s.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = f.f; c.strokeStyle = o.edge ?? f.f; c.fill(); c.stroke(); }
};
/** Bayang mesh pada lantai y = g, lembut. */
const shade3 = (c: C2, m: Face[], k: Cam, a = 0.35, g = 0, l: V3 = [-0.5, 0.9, 0.7], col = '#1a1030', blur = 3) => soft(c, (o) => { const pr = cam3(k); o.fillStyle = col; o.beginPath(); for (const f of m) { const s = f.p.map((p) => { const u = (p[1] - g) / l[1]; return pr([p[0] - l[0] * u, g, p[2] - l[2] * u]); }); let ar = 0; s.forEach((p, i) => { const b = s[(i + 1) % s.length]; ar += p[0] * b[1] - b[0] * p[1]; }); if (ar < 0) s.reverse(); s.forEach((p, i) => (i ? o.lineTo(p[0], p[1]) : o.moveTo(p[0], p[1]))); o.closePath(); } o.fill(); }, blur, 4, 'source-over', a);

/** gerbang kirigami timbul dari kad; kad membuka, lapisan naik */
const LY = [[1.05, 2.15, 0, '#a9d4f7'], [1.55, 1.62, 1, '#2f7fe0'], [2.05, 1.12, 2, '#ff8a3d'], [2.55, 0.66, 3, '#ffffff']] as [number, number, number, string][], N = 60, HW = 2.9;
export const C0844KirigamiArch: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #f3ead9,0.55 #ead9be,1 #dcc49e')); const o = 0.06 + 0.94 * (0.5 + 0.5 * Math.cos(TAU * t)) ** 0.6, th = lerp(0.12, Math.PI / 2 + 0.06, o), F: V3 = [0, 0, 1], U: V3 = [0, Math.sin(th), Math.cos(th)]; const at3 = (x: number, d: number, h: number): V3 => [x, F[1] * d + U[1] * h, F[2] * d + U[2] * h], k: Cam = {x: 1000, y: 640, s: 150, rx: 0.44, ry: 0.42 + 0.1 * wave(t, 1), d: 15}, A: Face[] = []; const D = 3.6, n = 12;
    for (let i = 0; i < n; i++) { const a = -HW + (i * 2 * HW) / n, b = a + (2 * HW) / n; for (let j = 0; j < 6; j++) { const e = (j * D) / 6, g = ((j + 1) * D) / 6; A.push({p: [at3(a, e, 0), at3(b, e, 0), at3(b, g, 0), at3(a, g, 0)], c: '#f7f4ee', s: 0}, {p: [at3(a, 0, e), at3(b, 0, e), at3(b, 0, g), at3(a, 0, g)], c: '#f7f4ee', s: 0}); } }
    LY.forEach(([d, h, q, kk]) => { const w = [2.1, 2.3, 2.5, 2.7][q], ar = [0.8, 1.15, 1.5, 1.85][q]; for (let i = 0; i < N; i++) { const a = -w + (i * 2 * w) / N, b = a + (2 * w) / N, top = (m: number) => h * (0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - (m / w) ** 2)) + (q === 0 ? 0.3 * Math.exp(-((m / 0.5) ** 2)) : 0)), win = (m: number) => (Math.abs(m) < ar ? h * 0.66 * Math.sqrt(1 - (m / ar) ** 2) : 0), ha = top(a), hb = top(b), hh = (ha + hb) / 2; A.push({p: [at3(a, d, win(a)), at3(b, d, win(b)), at3(b, d, hb), at3(a, d, ha)], c: kk, s: 0}); const z0 = d - 0.16; A.push({p: [at3(a, d, ha), at3(b, d, hb), at3(b, z0, hb), at3(a, z0, ha)], c: mix(kk, '#ffffff', 0.3), s: 0}); if (i === 6 || i === 53) A.push({p: [at3(a, z0, hh), at3(b, z0, hh), at3(b, 0, hh), at3(a, 0, hh)], c: '#f7f4ee', s: 0}); } });
    shade3(c, A, k, 0.3, 0, [-0.6, 0.9, 0.15], '#5a3a1a', 4); draw3(c, A, k, {spec: 0, amb: 0.56, dark: '#3a4a7a', l: [-0.45, 0.4, 0.9]}); const pj = cam3(k); for (let i = 0; i < 9; i++) { const s = [-1.9, -1.4, -0.9, -0.3, 0.35, 0.95, 1.45, 2.0, 0][i], h = 1.5 + 0.9 * ((i * 0.37) % 1) + 0.12 * wave(t, 2, i * 0.13), p = pj(at3(s, 0.45, h * 1.15)); const a = sm(0.35, 0.8, o); P(c, star(p[0], p[1], 22 * a, 9 * a, 5, i + t * TAU * (i % 2 ? 1 : -1)), i % 2 ? '#ff8a3d' : '#2f7fe0'); } grain(c, 0.05); vig(c, 0.2, '#5a3a1a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
