import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Acuan memotong doh jadi blok layout halaman. Teknik: makanan realistik. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(23), FL = A(220, () => [r0() * W, r0() * H, 2 + r0() * 7, r0()]), DB = [[330, 250, 640, 110], [330, 390, 300, 300], [660, 390, 310, 140], [660, 560, 310, 130], [330, 720, 195, 150], [552, 720, 195, 150], [775, 720, 195, 150]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#4f86ad', '#3a6d94', '#2b5577'); c.fillRect(0, 0, W, H); A(7, (i) => L(c, [[0, i * 170 + 80], [W, i * 170 + 80]], al('#173a55', 0.3), 5)); GL(c, 400, 60, 1100, '#ffffff', 0.28); FL.forEach((f) => C(c, f[0], f[1], f[2], al('#ffffff', 0.16 + 0.34 * f[3]))); A(6, (i) => EL(c, 1150 + i * 60, 860 - i * 24, 190 - i * 12, 60, al('#ffffff', 0.08), null, 0, -0.3));
  const dp = A(44, (i) => { const a = (i / 44) * TAU, e = 1 / (Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4) ** 0.25; return [650 + Math.cos(a) * 480 * e * (1 + 0.025 * Math.sin(i * 2.3)), 560 + Math.sin(a) * 430 * e * (1 + 0.03 * Math.sin(i * 1.7))]; }); SM(c, dp.map((p) => [p[0] + 14, p[1] + 24]), true, al('#0e2a40', 0.4)); SM(c, dp, true, '#d9b27c'); SM(c, dp.map((p) => [p[0] - 5, p[1] - 9]), true, LG(c, 200, 150, 1100, 980, '#fbe6bd', '#f3d5a1', '#e6bf86')); FL.slice(0, 120).forEach((f) => C(c, 200 + f[0] * 0.46, 160 + f[1] * 0.72, f[2] * 0.7, al(f[3] > 0.5 ? '#ffffff' : '#c99d62', 0.35)));
  const n = DB.length, f = fr(t) * (n + 1.6); DB.forEach((b, i) => { const ct = f - i > 0.5 && f < n + 1.1, lf = sm(f - i, 0.55, 0.95) * (1 - sm(f, n + 0.5, n + 1.3)), [x, y, w, h] = b; if (lf > 0) { R(c, x - 7, y - 7, w + 14, h + 14, 30, al('#a87a42', 0.75 * Math.min(1, lf * 2))); R(c, x + 6, y + 12, w, h, 26, al('#7a4f1e', 0.4 * lf)); R(c, x - 6 * lf, y - 10 * lf, w, h, 26, '#dfb577'); R(c, x - 6 * lf, y - 14 * lf, w, h - 4, 26, LG(c, x, y, x + w, y + h, '#fff0cd', '#f7dcaa', '#edc78f')); A(Math.round((w * h) / 9000), (k) => C(c, x + 24 + ((k * 71) % (w - 48)), y + 20 + ((k * 43) % (h - 40)) - 14 * lf, 4, al('#b98a4e', 0.6))); } void ct; });
  const i = Math.min(n - 1, Math.floor(f)), u = f - i, act = f < n, b = DB[i], pr = act ? kf(u, [[0.1, 0], [0.42, 1], [0.55, 1], [0.85, 0]]) : 0, pv = DB[Math.max(0, i - 1)], mv = act && i > 0 ? sm(u, -0.15, 0.25) : 1, en = f < 1 ? sm(u, 0, 0.35) : 1, ex = f > n - 0.2 ? sm(f, n - 0.15, n + 0.5) : 0, [x, y, w, h] = b.map((v, k) => lp(pv[k], v, mv)), z = (1 - pr) * 70 + 500 * ex * 0; const ox = (1 - en) * 1300 + ex * 1300, k = mx('#d98a55', '#ffffff', 0);
  if (ox < 1299) T(c, ox, 0, 0, 1, () => { R(c, x - 8 + z * 0.5, y - 8 + z * 0.9 + 8, w + 16, h + 16, 34, null, al('#3a1f08', 0.35), 18); for (let q = 6; q >= 0; q--) R(c, x - 8 - z * 0.1, y - 8 - z * 0.35 - q * 0 + q * 4, w + 16, h + 16, 34, null, mx('#8a4a22', k, 1 - q / 7), 12); R(c, x - 8 - z * 0.1, y - 8 - z * 0.35 - 3, w + 16, h + 16, 34, null, LG(c, x, y, x + w, y + h, '#ffd9b8', '#c9703a', '#ffc79c', '#a3572a'), 9); });
  T(c, 1560, 330, 0.5, 1, () => { R(c, -250 + 14, -56 + 26, 500, 112, 50, al('#0e2a40', 0.4)); R(c, -330, -22, 660, 44, 22, LG(c, 0, -22, 0, 22, '#d9a066', '#8f5a2a')); R(c, -250, -56, 500, 112, 30, LG(c, 0, -56, 0, 56, '#f5cf9c', '#d9a066', '#a66f38')); A(5, (m) => L(c, [[-230, -36 + m * 18], [230, -32 + m * 18]], al('#8f5a2a', 0.2), 3)); }); GR(c, 0.07);
};

export const U0068CookieCutterLayout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.78) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
