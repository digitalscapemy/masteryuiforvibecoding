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
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** pita bergulung membentuk bingkai; pita berpintal keluar dari tepi */

export const C1000StreamerFrame: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1200, '0 #fffaf0,0.65 #fdf0d8,1 #f6deb8')); const KS = ['#ff4f5f', '#ffb52e', '#2fb0d8', '#8a5ae0', '#4fc07a', '#ff7ab8', '#ff8a3a'], rb = (x0: number, y0: number, a: number, ln: number, am: number, w: number, k: string, p: number, tu: number) => { const n = Math.round(tu * 26), ca = Math.cos(a), sa = Math.sin(a), f = (v: number) => { const th = TAU * (v * tu - t * 2 + p), am1 = am * (0.55 + 0.45 * v) * sm(0, 0.12, v + 0.06), bn = 46 * Math.sin(v * 3 + TAU * (t + p)) * v, s = v * ln + 0.34 * am1 * Math.sin(th * 1), o = am1 * Math.cos(th) + bn; return [x0 + s * ca - o * sa, y0 + s * sa + o * ca, Math.sin(th)]; }; const qs = arr(n, (i) => { const u0 = i / n, u1 = (i + 1.06) / n, A = f(u0), B1 = f(u1), z = (A[2] + B1[2]) / 2, tp = 1 - sm(0.86, 1.02, u1) * 0.85, W0 = (w * tp) / 2, dx = ca * W0, dy = sa * W0; return {z, p: [[A[0] - dx, A[1] - dy], [A[0] + dx, A[1] + dy], [B1[0] + dx, B1[1] + dy], [B1[0] - dx, B1[1] - dy]]}; }); c.beginPath(); for (const q of qs) { q.p.forEach((v, i) => c[i ? 'lineTo' : 'moveTo'](v[0] + 11, v[1] + 18)); c.closePath(); } c.fillStyle = '#9a6a4a26'; c.fill(); qs.sort((u, v) => u.z - v.z); for (const q of qs) { const kk = q.z < 0 ? mix(k, '#3a1a3a', 0.2 + 0.24 * -q.z) : mix(k, '#ffffff', 0.5 * Math.pow(q.z, 3)); L(c, q.p, kk, 1.2, true, kk); } }; const r = mulberry32(8); const ED = [[-30, 130, 0.5, 430], [-30, 420, -0.12, 330], [-30, 700, 0.16, 350], [-30, 960, -0.5, 450], [1950, 120, Math.PI - 0.5, 440], [1950, 400, Math.PI + 0.14, 330], [1950, 690, Math.PI - 0.14, 350], [1950, 970, Math.PI + 0.5, 450], [330, -30, 1.35, 250], [640, -30, 1.7, 215], [960, -30, 1.5, 185], [1290, -30, 1.42, 220], [1610, -30, 1.8, 255], [330, 1110, -1.35, 250], [650, 1110, -1.7, 215], [970, 1110, -1.52, 185], [1290, 1110, -1.42, 220], [1600, 1110, -1.8, 255]]; ED.forEach(([x, y, a, l], i) => rb(x, y, a + 0.05 * wave(t, 1, i * 0.17), l, 40 + (i % 3) * 7, 30, KS[(i * 3) % 7], r(), Math.max(2.4, l / 88))); for (let i = 0; i < 90; i++) { const u = mod(r() + t), x = r() * W, y = -30 + u * 1140, e = clamp((Math.hypot((x - 960) / 560, (y - 540) / 300) - 0.9) * 3), s = (7 + r() * 8) * e; if (s < 1) continue; at(c, x + 26 * Math.sin(u * 9 + i), y, u * 9 + i, 1, 0.3 + 0.7 * Math.abs(Math.cos(u * 14 + i)), () => (i % 3 ? B(c, -s, -s * 0.5, s * 2, s, 2, KS[i % 7]) : E(c, 0, 0, s * 0.8, s * 0.8, KS[i % 7]))); } grain(c, 0.055);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
