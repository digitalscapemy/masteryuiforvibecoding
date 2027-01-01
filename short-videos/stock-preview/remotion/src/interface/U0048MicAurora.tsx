import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Butang mikrofon dengan gelombang suara aurora. Teknik: gradien aurora. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#070b1f', '#0d1433', '#131036'); const X = 960, Y = 610; A(4, (b) => { const k = ['#25e6a5', '#4a7dff', '#9a4dff', '#2ad4d9'][b]; c.beginPath(); for (let i = 0; i <= 48; i++) { const x = i * 40, y = 190 + b * 44 + 60 * Math.sin(i * 0.16 + b * 1.4 + TAU * t) + 30 * Math.sin(i * 0.31 - TAU * t * 2 + b); i ? c.lineTo(x, y) : c.moveTo(x, y); } for (let i = 48; i >= 0; i--) { const x = i * 40, y = 190 + b * 44 + 60 * Math.sin(i * 0.16 + b * 1.4 + TAU * t) + 30 * Math.sin(i * 0.31 - TAU * t * 2 + b) - 230; c.lineTo(x, y); } c.closePath(); c.fillStyle = LG(c, 0, 20, 0, 340 + b * 44, al(k, 0), al(k, 0.2), al(k, 0.02)); c.fill(); });
  GL(c, X, Y, 700, '#5a3aff', 0.35); const am = 0.35 + 0.65 * (0.5 + 0.3 * sn(t, 3) + 0.2 * sn(t, 7));
  for (let n = 8; n >= 0; n--) { const R0 = 170 + n * 44, k = mx(mx('#25e6a5', '#6a5cff', n / 5), '#e05cff', (n - 4) / 5); const p = A(72, (i) => { const a = (i / 72) * TAU, q = R0 + am * (10 + n * 4.2) * (Math.sin(a * 3 + TAU * t * 2 + n * 0.5) * 0.6 + Math.sin(a * 5 - TAU * t * 3 + n) * 0.5 + Math.sin(a * 2 - TAU * t + n * 0.3) * 0.5); return [X + Math.cos(a) * q, Y + Math.sin(a) * q]; }); SM(c, p, true, al(k, 0.05), al(k, 0.75 - n * 0.075), 5 - n * 0.35); }
  GL(c, X, Y, 260, '#25e6a5', 0.5); C(c, X, Y + 10, 132, al('#02040f', 0.5)); C(c, X, Y, 128 * (1 + 0.025 * am * sn(t, 6)), LG(c, X - 90, Y - 100, X + 90, Y + 100, '#45f2b6', '#3b8cff', '#8b47ff')); AR(c, X, Y, 114, 3.5, 4.9, al('#ffffff', 0.55), 7); R(c, X - 25, Y - 66, 50, 88, 25, '#ffffff'); AR(c, X, Y - 2, 45, 0.15, Math.PI - 0.15, '#ffffff', 10); L(c, [[X, Y + 44], [X, Y + 66]], '#ffffff', 10); L(c, [[X - 26, Y + 68], [X + 26, Y + 68]], '#ffffff', 10);
  A(2, (s) => A(13, (i) => { const h = 12 + 74 * am * Math.abs(Math.sin(i * 1.3 + 1)) * (0.4 + 0.6 * os(t, 4, i * 0.11)) * (1 - i / 15), x = X + (s ? 1 : -1) * (640 + i * 26); R(c, x - 5, Y - h / 2, 10, h, 5, al(mx('#25e6a5', '#e05cff', i / 12), 0.75 - i * 0.045)); })); A(60, (i) => C(c, (i * 331) % 1920, (i * 197) % 1080, 1.2 + (i % 3), al('#ffffff', 0.12 + 0.35 * os(t, 2, i * 0.13)))); GR(c, 0.045);
};

export const U0048MicAurora: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
