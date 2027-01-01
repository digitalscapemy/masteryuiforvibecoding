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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };

/** barisan bandul berfasa; corak gelombang bandul */

export const C0995PendulumWave: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #e6e8ee,0.56 #f4f5f8,0.57 #d6d9e2,1 #c2c6d2')); const N = 19, KR = ['#ff4f5f', '#ff8a3a', '#ffc62e', '#4fc870', '#2fb0e0', '#5a6af0', '#c05ae8'], K: Cam = {x: 960, y: 560, s: 92, rx: 0.34, ry: 0, d: 15}, pj = cam3(K), LN = 4.1, TY = 4.5, bs = arr(N, (i) => { const th = 0.62 * Math.cos(TAU * (4 + i) * t + 0), x = (i - (N - 1) / 2) * 0.86, u = (i / (N - 1)) * 5.999; return {i, x, p: [x, TY - LN * Math.cos(th), LN * Math.sin(th)] as V3, k: mix(KR[Math.floor(u)], KR[Math.floor(u) + 1], u % 1)}; }); soft(c, (o) => { for (const b of bs) { const s = pj([b.p[0] + 0.2, -0.75, b.p[2]]); E(o, s[0], s[1], 42, 19, al(mix(b.k, '#3a3f5a', 0.6), 0.75)); } }, 3, 4, 'source-over', 0.5); const a = pj([-8.6, TY, 0]), e = pj([8.6, TY, 0]); for (const s of [-8.6, 8.6]) { const u = pj([s, TY, 0]), v = pj([s, -0.75, 0]); L(c, [[u[0], u[1]], [v[0], v[1]]], '#8a90a4', 15); L(c, [[u[0] - 3, u[1]], [v[0] - 3, v[1]]], '#c4c8d4', 4); E(c, v[0], v[1], 46, 14, '#8a90a4'); } for (const b of [...bs].sort((q, w) => q.p[2] - w.p[2])) { const s = pj(b.p), h = pj([b.x, TY, 0]), f = 15 / (15 - s[2]), R = 36 * f; L(c, [[h[0], h[1]], [s[0], s[1]]], '#6a7086', 2.6); E(c, s[0], s[1], R, R, rg(c, s[0], s[1], R * 1.05, `0 ${mix(b.k, '#ffffff', 0.55)},0.45 ${b.k},1 ${mix(b.k, '#1a1a4a', 0.42)}`, s[0] - R * 0.35, s[1] - R * 0.4)); E(c, s[0] - R * 0.36, s[1] - R * 0.44, R * 0.2, R * 0.13, '#ffffffcc', undefined, 0, -0.6); } L(c, [[a[0], a[1]], [e[0], e[1]]], '#7a8096', 24); L(c, [[a[0], a[1] - 5], [e[0], e[1] - 5]], '#d4d8e2', 7); for (const b of bs) { const h = pj([b.x, TY, 0]); E(c, h[0], h[1] + 7, 6, 6, '#4a5068'); } grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
