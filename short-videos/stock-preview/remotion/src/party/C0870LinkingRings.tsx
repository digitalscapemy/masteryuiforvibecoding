import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
type Face = {p: V3[]; c: string; e?: number; s?: number};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const ramp = (cs: string[], u: number) => { const k = mod(u) * cs.length, i = Math.floor(k) % cs.length; return mix(cs[i], cs[(i + 1) % cs.length], k - Math.floor(k)); };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const rz = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k - p[1] * s, p[0] * s + p[1] * k, p[2]]; };
const mv = (x: number, y: number, z: number, s = 1) => (p: V3): V3 => [p[0] * s + x, p[1] * s + y, p[2] * s + z];
/** Tiub sepanjang laluan 3D. */
const tube = (path: V3[], r: number | ((i: number) => number), n: number, col: (i: number, j: number) => string, closed = false): Face[] => { const m = path.length, ring: V3[][] = path.map((p, i) => { const a = path[closed ? (i - 1 + m) % m : Math.max(0, i - 1)], b = path[closed ? (i + 1) % m : Math.min(m - 1, i + 1)], t = nrm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), u0: V3 = Math.abs(t[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], u = nrm(crs(t, u0)), v = crs(t, u), q = typeof r === 'number' ? r : r(i); return Array.from({length: n}, (_, j) => { const k = (TAU * j) / n, cs = Math.cos(k) * q, sn = Math.sin(k) * q; return [p[0] + u[0] * cs + v[0] * sn, p[1] + u[1] * cs + v[1] * sn, p[2] + u[2] * cs + v[2] * sn] as V3; }); }); const o: Face[] = []; for (let i = 0; i < (closed ? m : m - 1); i++) for (let j = 0; j < n; j++) o.push({p: [ring[i][j], ring[(i + 1) % m][j], ring[(i + 1) % m][(j + 1) % n], ring[i][(j + 1) % n]], c: col(i, j)}); return o; };
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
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

/** gelang krom silap mata; bersambung dan terpisah */
const MP = 80, EN = ['#f6fbff', '#dfeefb', '#9fc0e0', '#3f5f8f', '#15233f', '#0a1228', '#2f4a78', '#8fb0d8', '#ffffff', '#c6dcf2', '#5f83b0', '#1f3358', '#101c38', '#4a6c9c'];
export const C0870LinkingRings: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #050a22,0.6 #0e2358,1 #060c26')); full(c, rg(c, 960, 430, 820, `0 #3f7fe0 ${(0.5 + 0.08 * wave(t, 2)).toFixed(3)},1 #0e2358 0`)); for (let i = 0; i < 5; i++) { const x = 320 + i * 320 + 60 * wave(t, 1, i / 5); P(c, `M${x - 20} 0H${x + 20}L${x + 190} 1080H${x - 190}Z`, lg(c, 0, 0, 0, 1080, '0 #9fc8ff 0.16,1 #9fc8ff 0')); } const r = mulberry32(5); for (let i = 0; i < 60; i++) { const u = mod(r() - t), x = r() * W + 30 * wave(t, 1, r()); E(c, x, u * H, 2.4, 2.4, al('#cfe4ff', 0.6 * Math.sin(u * Math.PI))); }
    const k: Cam = {x: 960, y: 420, s: 150, rx: 0.08, d: 14}, lk = (ph: number) => sm(0.1, 0.9, 0.5 + 0.5 * wave(t, 1, ph)), R = 1.5, ringF = (x: number, y: number, z: number, a: number, b: number, rot: number): Face[] => { const m = tube(arr(MP, (i) => [R * Math.cos((i * TAU) / MP), R * Math.sin((i * TAU) / MP), 0] as V3), 0.13, 14, () => '#8fb0d8', true), fx = [rz(rot), rx(a), ry(b), mv(x, y, z)]; return m.map((f, q) => { const i = Math.floor(q / 14), j = q % 14, ph = (j / 14 + 0.18 * Math.sin((i / MP) * TAU * 2 + b * 2 + a) + rot * 0) * EN.length; return {p: f.p.map((p) => fx.reduce((v, g) => g(v), p)), c: ramp(EN, ph / EN.length), s: 1.6} as Face; }); };
    const A: Face[] = [], p = [lk(0), lk(0.33), lk(0.66)]; const xs = [-3.3 + 0.75 * p[0], -1.1 + 0.1 * wave(t, 1), 1.1 + 0.1 * wave(t, 1, 0.5), 3.3 - 0.75 * p[1]]; [0, 1, 2, 3].forEach((i) => A.push(...ringF(xs[i], (i % 2 ? 0.16 : -0.16) + 0.16 * wave(t, 2, i * 0.2), 0, i % 2 ? 1.16 + 0.2 * wave(t, 1, i * 0.2) : 0.12 * wave(t, 1, i * 0.3), (i % 2 ? 0.1 : 0.5) + 0.22 * wave(t, 2, i * 0.25), TAU * t * (i % 2 ? 1 : -1))));
    soft(c, (o) => draw3(o, A, k, {amb: 0.8}), 7, 6, 'lighter', 0.35);  c.fillStyle = lg(c, 0, 700, 0, H, '0 #060c26 0,1 #060c26 0.9'); c.fillRect(0, 700, W, 380); draw3(c, A, k, {amb: 0.78, spec: 1.6, dark: '#050a22', l: [-0.3, 0.8, 0.6]}); for (let i = 0; i < 9; i++) { const q = mulberry32(i + 7), a = pulse(t, q(), 0.03), x = 420 + q() * 1080, y = 230 + q() * 380; if (a > 0.05) P(c, star(x, y, 74 * a, 5 * a, 4), al('#ffffff', a)); } vig(c, 0.45, '#020410'); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
