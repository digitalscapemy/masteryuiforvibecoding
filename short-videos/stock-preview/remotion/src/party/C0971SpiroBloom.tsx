import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** corak spirograf dilukis pen; pen berputar, kelopak garis lengkap */

export const C0971SpiroBloom: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fbf9f4'); for (let i = 0; i < 49; i++) L(c, [[i * 40, 0], [i * 40, H]], '#dfe6ee', 1.5); for (let i = 0; i < 28; i++) L(c, [[0, i * 40], [W, i * 40]], '#dfe6ee', 1.5); const X = 960, Y = 540, R = 486, r0 = R * (5 / 12), th0 = TAU * 5 * t, pt = (th: number, d: number, o: number) => { const a = th + o, b = -((R - r0) / r0) * th + o; return [X + (R - r0) * Math.cos(a) + d * Math.cos(b), Y + (R - r0) * Math.sin(a) + d * Math.sin(b)]; }; E(c, X + 8, Y + 14, R + 34, R + 34, null, '#8a90a033', 44); const N = 1500, RB = ['#ff4f6a', '#ff9a3a', '#f2c81f', '#3fc07a', '#2fa8e8', '#7a5af0', '#e84fb8']; for (const [d, w, q] of [[176, 4.6, 0], [122, 3.6, 0.33], [66, 3, 0.66]] as [number, number, number][]) for (let i = 0; i < N; i += 5) { const age = mod(t - i / N), a = age > 0.985 ? 1 - 1 : 1 - age ** 5 * 0.92, u = mod(i / N + q) * 7, k = mix(RB[Math.floor(u) % 7], RB[(Math.floor(u) + 1) % 7], u % 1), e = Math.min(5, age * N); if (a <= 0 && age <= 0.985) continue; const fa = age > 0.9 ? clamp((1 - age) / 0.1) : 1; void e; const m = Math.floor(t * N), last = i <= m && i + 5 > m ? (t * N - i) / 5 : 1; L(c, arr(4, (j) => pt(TAU * 5 * ((i + (j / 3) * 5 * last) / N), d, 0)), al(k, 0.95 * fa), w * (0.75 + 0.25 * fa)); } const tooth = (x: number, y: number, rr: number, n: number, a: number, inn: boolean) => { c.beginPath(); for (let i = 0; i < n * 4; i++) { const b = a + (i / (n * 4)) * TAU, q = rr + ((i % 4) < 2 ? (inn ? -7 : 7) : 0); c.lineTo(x + q * Math.cos(b), y + q * Math.sin(b)); } c.closePath(); }; tooth(X, Y, R + 9, 96, 0, true); c.moveTo(X + R + 54, Y); c.arc(X, Y, R + 54, 0, TAU); c.fillStyle = '#8fd0f04d'; c.fill('evenodd'); c.strokeStyle = '#4f9ac4'; c.lineWidth = 3.5; c.stroke(); for (let i = 0; i < 24; i++) E(c, X + (R + 33) * Math.cos((i * TAU) / 24), Y + (R + 33) * Math.sin((i * TAU) / 24), 7, 7, '#fbf9f4', '#4f9ac4', 2.5); const gx = X + (R - r0) * Math.cos(th0), gy = Y + (R - r0) * Math.sin(th0), ga = -((R - r0) / r0) * th0; tooth(gx + 7, gy + 12, r0 - 4, 40, ga, false); c.fillStyle = '#3a2a5a1f'; c.fill(); tooth(gx, gy, r0 - 4, 40, ga, false); c.fillStyle = '#ff9ac455'; c.fill(); c.strokeStyle = '#d9509a'; c.lineWidth = 3.5; c.stroke(); for (let i = 0; i < 26; i++) { const a = ga + i * 0.62, q = 24 + i * 6.4; E(c, gx + q * Math.cos(a), gy + q * Math.sin(a), 6, 6, '#ffffffaa', '#d9509a', 2); } for (const [d, k] of [[176, '#ff4f6a'], [122, '#3fc07a'], [66, '#7a5af0']] as [number, string][]) { const p = pt(th0, d, 0); E(c, p[0], p[1], 10, 10, k, '#ffffff', 3); } { const p = pt(th0, 176, 0); at(c, p[0], p[1], 0.5, 1, 1, () => { P(c, 'M10 10L60 -40L330 -210', null, '#3a2a5a18', 40); P(c, 'M0 0L-13 -44H13Z', '#ffe2c0', '#c9a07a', 2); P(c, 'M0 0L-5 -16H5Z', '#ff4f6a'); B(c, -15, -330, 30, 288, 5, lg(c, -15, 0, 15, 0, '0 #ffb03a,0.35 #ffe08a,0.7 #ff9a2a,1 #d9781a')); B(c, -15, -356, 30, 30, 4, '#c9ccd6'); B(c, -15, -392, 30, 40, 11, '#ff7a9a'); }); } grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
