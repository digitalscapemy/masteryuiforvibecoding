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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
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
const rz = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k - p[1] * s, p[0] * s + p[1] * k, p[2]]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };

/** gelang kepingan kertas mengorbit; mengorbit dalam 3D */
const QS = (() => { const r = mulberry32(31); return Array.from({length: 620}, (_, i) => { const g = (r() + r() + r() - 1.5) / 1.5; return {a: r() * TAU, R: 4.5 + g * 1.0, y: ((r() + r() + r() - 1.5) / 1.5) * 0.62, q: 0.09 + r() * 0.12, k: i % 7, sh: i % 4, u: r() * TAU, v: r() * TAU, n: 1 + Math.floor(r() * 3), m: 1 + Math.floor(r() * 2), p: r()}; }); })();
export const C0957OrbitConfettiRing: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 480, 1200, '0 #ffffff,0.6 #f6f6fa,1 #dfe1ec')); const KC = ['#ff3f5f', '#ffb81f', '#1fb8e8', '#3fc86a', '#8f5af0', '#ff7ac0', '#ff7a2f'], K: Cam = {x: 960, y: 520, s: 152, rx: 0.5, ry: 0, d: 17}, pj = cam3(K), tl = rz(0.16 + 0.03 * wave(t, 1)); const ps = QS.map((z) => { const a = z.a - TAU * t, m = z.R + 0.14 * wave(t, 2, z.p), ctr = tl([m * Math.cos(a), z.y + 0.16 * wave(t, 1, z.p), m * Math.sin(a)]), f1 = rx(z.u + TAU * t * z.n), f2 = rz(z.v + TAU * t * z.m), cs: V3[] = (z.sh === 0 ? arr(4, (i) => [[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]][i]) : z.sh === 1 ? arr(12, (i) => [0.8 * Math.cos(i * 0.5236), 0.8 * Math.sin(i * 0.5236)]) : z.sh === 2 ? [[-0.9, -0.7], [0.9, -0.7], [0, 0.95]] : [[-1.5, -0.24], [1.5, -0.24], [1.5, 0.24], [-1.5, 0.24]]).map((p) => f2(f1([p[0] * z.q, p[1] * z.q, 0]))), nn = f2(f1([0, 0, 1])), v = cs.map((p) => pj([p[0] + ctr[0], p[1] + ctr[1], p[2] + ctr[2]])); return {z: pj(ctr)[2], v, k: KC[z.k], lt: nn[1] * 0.5 + nn[2] * 0.5, c: ctr}; }); soft(c, (o) => { o.fillStyle = '#5a5a88'; o.beginPath(); for (const p of ps) { const s = pj([p.c[0], -2.2, p.c[2]]); o.moveTo(s[0] + 14, s[1]); o.ellipse(s[0], s[1], 15, 8, 0, 0, TAU); } o.fill(); }, 6, 5, 'source-over', 0.1); ps.sort((a, b) => a.z - b.z); for (const p of ps) { const d = clamp((p.z + 5) / 10), l = Math.abs(p.lt); L(c, p.v, '', 0, true, mix(mix(p.lt > 0 ? p.k : mix(p.k, '#2a1a4a', 0.2), '#ffffff', 0.1 + 0.28 * l), '#eceef6', 0.42 * (1 - d))); } grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
