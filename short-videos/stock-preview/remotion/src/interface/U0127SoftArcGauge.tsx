import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tolok separuh bulat lembut dengan jarum menyapu. Teknik: neumorphic. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f8f0e4', '#efe5d6', '#e5d9c6'); c.fillRect(0, 0, W, H); const X = 720, Y = 720, v = kf(t, [[0, 0.12], [0.2, 0.7], [0.28, 0.63], [0.48, 0.93], [0.58, 0.88], [0.78, 0.35], [0.84, 0.4], [0.97, 0.12]]), a = Math.PI + v * Math.PI; const em = (r: number) => { SE(c, X + 34, Y + 40, r * 1.34, r * 1.34, 0.45, '#b3a083'); SE(c, X - 34, Y - 36, r * 1.3, r * 1.3, 0.95, '#ffffff'); C(c, X, Y, r, LG(c, X - r * 0.7, Y - r * 0.7, X + r * 0.7, Y + r * 0.7, '#fbf5ea', '#e6dac8')); }; em(500);
  AR(c, X, Y, 390, Math.PI, TAU, '#d6c8b1', 82); AR(c, X + 3, Y + 5, 390, Math.PI, TAU, '#eee3d2', 68); AR(c, X, Y, 424, Math.PI * 1.02, Math.PI * 1.98, al('#a8926e', 0.28), 7); const N = 60; for (let q = 0; q < N * v; q++) { const b0 = Math.PI + (q / N) * Math.PI, b1 = Math.PI + Math.min(v, (q + 1.3) / N) * Math.PI; c.lineCap = q === 0 ? 'round' : 'butt'; AR(c, X, Y, 390, b0, b1, mx('#ffc874', '#f0662e', q / N), 54); } c.lineCap = 'round'; const e = [X + Math.cos(a) * 390, Y + Math.sin(a) * 390]; GL(c, e[0], e[1], 130, '#ff9a4a', 0.5); C(c, e[0], e[1], 27, mx('#ffc874', '#f0662e', v)); AR(c, X, Y, 402, Math.PI * 1.01, Math.PI * (1 + v), al('#ffffff', 0.45), 9);
  A(31, (i) => { const b = Math.PI + (i / 30) * Math.PI, on = i / 30 <= v; L(c, [[X + Math.cos(b) * (i % 5 ? 304 : 290), Y + Math.sin(b) * (i % 5 ? 304 : 290)], [X + Math.cos(b) * 318, Y + Math.sin(b) * 318]], on ? '#f0813a' : '#cbbca2', i % 5 ? 4 : 7); }); T(c, X + 16, Y + 26, a, 1, () => P(c, [[0, -17], [270, -4], [270, 4], [0, 17]], al('#8f7a58', 0.3))); T(c, X, Y, a, 1, () => { P(c, [[0, -17], [276, -4], [276, 4], [0, 17]], LG(c, 0, -17, 0, 17, '#6b5a44', '#3f3324')); }); SE(c, X + 12, Y + 18, 105, 100, 0.5, '#a08a66'); C(c, X, Y, 76, LG(c, X - 50, Y - 56, X + 50, Y + 56, '#ffffff', '#e0d3be')); C(c, X, Y, 34, mx('#ffc874', '#f0662e', v));
  R(c, X - 100, Y + 130, 200, 46, 23, '#d9ccb6'); R(c, X - 92, Y + 138, 184 * (0.25 + v * 0.75), 30, 15, mx('#ffc874', '#f0662e', v)); R(c, X - 60, Y + 206, 120, 13, 6, '#cbbca2'); GR(c, 0.03);
};

export const U0127SoftArcGauge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
