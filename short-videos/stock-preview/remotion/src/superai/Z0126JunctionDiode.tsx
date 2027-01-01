import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Simpang dua bahan dengan pembawa cas: bola cas bertemu dan memancar cahaya. Teknik: gradien pastel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rK = mulberry32(42), CA = A(64, (i) => ({d: i % 2 ? 1 : -1, y: 0.12 + rK() * 0.76, p: rK(), w: rK(), r: 15 + rK() * 15, s: 1 + Math.floor(rK() * 2)}));

const draw = (c: Ctx, t: number) => {
  BG(c, '#fdf6f3', '#eef3fb'); const X = 960; R(c, 130, 250, X - 130, 620, 60, LG(c, 130, 0, X, 0, '#ffd9c8', '#ffb59a')); R(c, X, 250, X - 130, 620, 60, LG(c, X, 0, W - 130, 0, '#9fc8fa', '#cfe4fd')); R(c, 620, 250, 680, 620, 0, LG(c, 620, 0, 1300, 0, '#ffc4ad', '#ffc8b4', '#f4f0fa', '#b4d4fb', '#b3d3fb')); for (const d of [-1, 1]) { R(c, X + d * 830 - 32, 300, 64, 520, 22, d < 0 ? '#f0906c' : '#5a98e8'); L(c, [[X + d * 830, 560], [X + d * 1000, 560]], d < 0 ? '#f0906c' : '#5a98e8', 22); } R(c, 190, 276, 1540, 40, 20, '#ffffff66'); G(c, X, 560, 420, '#ffffff', 0.7 + 0.15 * wave(t, 2));
  for (const q of CA) { const u = fr(t * q.s + q.p), m = cl(u / 0.78), x0 = X + q.d * 740, x = mx(x0, X + q.d * 12, Math.pow(m, 1.25)), y = 290 + q.y * 540 + 26 * Math.sin(u * 9 + q.w * 6) * (1 - m * 0.6), a = sm(u * 9) * (1 - sm((u - 0.76) / 0.05)), f = u > 0.77 ? (u - 0.77) / 0.23 : 0; if (a > 0) { c.globalAlpha = a; const r = q.r; for (let k = 1; k < 5; k++) C(c, x + q.d * k * 15 * (0.3 + m), y, r * (1 - k * 0.15), q.d < 0 ? '#f0906c1e' : '#5a98e81e'); if (q.d < 0) { C(c, x, y, r, '#ffffffaa', '#ee7f58', 6); } else C(c, x, y, r, RG(c, x - r * 0.3, y - r * 0.3, r * 1.4, '#e6f2ff', '#6aa6f0', '#3a78d8')); c.globalAlpha = 1; } if (f > 0) { const e = Math.pow(1 - f, 1.5); G(c, X, y, 190 * (0.4 + f), '#fff0a0', e); C(c, X, y, 20 * (1 - f), '#ffffff'); C(c, X, y, 20 + f * 90, undefined, `rgba(255,200,90,${e * 0.8})`, 5); const px = X + (q.w - 0.5) * 500 * f, py = y - f * 560, n = A(18, (i) => { const v = i / 17; return [px + (q.w - 0.5) * -60 * v + Math.sin(v * 16 - f * 30) * 9, py + v * 110]; }); c.globalAlpha = e; L(c, n, '#f2a81e', 5); P(c, [[px, py - 20], [px + 12, py + 2], [px - 12, py + 2]], '#f2a81e'); c.globalAlpha = 1; } } GR(c, 0.04);
};

export const Z0126JunctionDiode: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
