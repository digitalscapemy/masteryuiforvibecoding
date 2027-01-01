import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plot violin sebagai badan violin, gesekan melintas. Teknik: kayu lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#2f4a4f', '#243a40'); A(14, (i) => R(c, i * 140, 0, 136, H, 0, al(i % 2 ? '#3f6068' : '#1c2e33', 0.28))); GL(c, 900, 300, 1100, '#ffe3b0', 0.24); A(6, (i) => { L(c, [[130, 280 + i * 120], [1790, 280 + i * 120]], al('#ffe9c8', 0.15), 3); R(c, 70, 274 + i * 120, 42, 12, 6, al('#ffe9c8', 0.35)); }); R(c, 0, 1000, W, 80, 0, LG(c, 0, 1000, 0, H, '#8f5a30', '#5a3418'));
  const n = 5, WB = ['#c9722c', '#a8481f', '#d98f3a', '#8a3a1a', '#bf6a28']; A(n, (i) => { const x = 300 + i * 330, y = 610, a = 1 + 0.24 * sn(t, 1, i * 0.19), b = 1 + 0.26 * sn(t, 1, i * 0.19 + 0.42), v = 1 + 0.1 * sn(t, 2, i * 0.23), k = WB[i], pr = (s: number): Pt[] => [[0, -262], [s * 52 * a, -250], [s * 92 * a, -196], [s * 88 * a, -130], [s * 56 * v, -84], [s * 46 * v, -30], [s * 62 * v, 18], [s * 108 * b, 62], [s * 126 * b, 140], [s * 96 * b, 218], [s * 44 * b, 250], [0, 256]], bd = [...pr(1), ...pr(-1).reverse().slice(1, -1)]; SE(c, x + 30, y + 50, 170, 300, 0.5, '#0c1518'); T(c, x, y, 0, 1, () => { SM(c, bd, true, mx(k, '#1a0802', 0.55)); T(c, -3, -5, 0, 0.965, () => { SM(c, bd, true, LG(c, -120, -250, 120, 250, mx(k, '#ffe0a0', 0.45), k, mx(k, '#1a0802', 0.25))); CP(c, () => { const q = bd; c.moveTo((q[q.length - 1][0] + q[0][0]) / 2, (q[q.length - 1][1] + q[0][1]) / 2); q.forEach((p, m) => { const e = q[(m + 1) % q.length]; c.quadraticCurveTo(p[0], p[1], (p[0] + e[0]) / 2, (p[1] + e[1]) / 2); }); }, () => A(22, (m) => SM(c, A(9, (q) => [-128 + m * 12.5 + 4 * Math.sin(q * 0.9 + m), -280 + q * 70]), false, null, al(m % 2 ? '#3a1404' : '#ffd99a', 0.15), 4))); SM(c, bd.map((p) => [p[0] * 0.9, p[1] * 0.94]), true, null, al('#1a0802', 0.5), 3.5); });
    for (const s of [-1, 1]) PA(c, `M${s * 34} -10C${s * 24} -22 ${s * 44} -36 ${s * 46} -20C${s * 50} 10 ${s * 30} 20 ${s * 38} 48C${s * 44} 62 ${s * 58} 52 ${s * 52} 42`, null, '#1a0802', 7); R(c, -15, -420, 30, 400, 6, LG(c, -15, 0, 15, 0, '#3a3236', '#17121a')); PA(c, 'M-20-420C-34-450-22-480 0-484C22-480 34-450 20-420Z', mx(k, '#1a0802', 0.2)); C(c, 0, -466, 11, mx(k, '#ffe0a0', 0.3)); for (const s of [-1, 1]) for (const q of [0, 1]) R(c, s * 22 - (s < 0 ? 22 : 0), -448 + q * 20, 22, 9, 4, '#17121a'); P(c, [[-24, 120], [24, 120], [13, 232], [-13, 232]], '#17121a'); R(c, -32, 54, 64, 10, 4, '#e5b878'); A(4, (q) => { const am = 2.6 * Math.exp(-(((x - bowx(t)) / 300) ** 2)); SM(c, [[-7.5 + q * 5, -410], [-9 + q * 6 + am * sn(t, 50, q * 0.25), -150], [-10.5 + q * 7, 54], [-7.5 + q * 5, 124]], false, null, '#f4f0e6', 2.2); }); }); const my = y - 20 + 90 * (b - a); C(c, x + 2, my + 4, 15, al('#1a0802', 0.4)); C(c, x, my, 15, '#fff6dc'); });
  const bx = bowx(t), by = 560 + 40 * sn(t, 2); T(c, bx, by, -0.12, 1, () => { L(c, [[-640 + 16, 22 + 30], [640 + 16, 30 + 30]], al('#0c1518', 0.35), 16); L(c, [[-620, 22], [600, 22]], '#f6f0e0', 9); SM(c, [[-650, 14], [-300, -2], [200, -8], [660, 8]], false, null, '#7a3a18', 15); SM(c, [[-650, 10], [-300, -6], [200, -12], [660, 4]], false, null, '#c97a44', 4); R(c, 560, 4, 62, 32, 6, '#17121a'); R(c, 640, -4, 44, 20, 6, '#d5d9de'); PA(c, 'M-660 8L-622 30L-610 14Z', '#f4ead4'); }); GR(c, 0.09);
};
const bowx = (t: number) => 960 + 420 * Math.sin(TAU * t * 2);

export const U0143ViolinPlotRow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
