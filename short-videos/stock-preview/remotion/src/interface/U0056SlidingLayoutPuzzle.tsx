import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Puzzle geser kayu, blok layout menyusur membentuk susunan baru. Teknik: kayu lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const B0 = [[0, 0, 2, 2, '#3f7fc4'], [2, 0, 1, 1, '#e5b26a'], [3, 0, 1, 2, '#d6503c'], [2, 1, 1, 2, '#f0d3a0'], [0, 2, 1, 1, '#d6503c'], [1, 2, 1, 1, '#e5b26a'], [3, 2, 1, 1, '#3f7fc4']] as [number, number, number, number, string][];
const MV = [[5, 0, 1], [4, 0, 1], [3, 0, 1], [6, 0, 1], [6, 0, -1], [3, 0, -1], [4, 0, -1], [5, 0, -1]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e9dccb', '#dccab3', '#c9b295'); c.fillRect(0, 0, W, H); A(8, (i) => { L(c, [[0, i * 150 + 30], [W, i * 150 + 30]], al('#8a6a44', 0.16), 3); SM(c, A(12, (k) => [k * 180 - 30, i * 150 + 100 + Math.sin(k + i * 2) * 14]), false, null, al('#8a6a44', 0.08), 8); }); GL(c, 300, 80, 1100, '#ffffff', 0.5);
  const x0 = 250, y0 = 120, u = 205, pd = 30; SH(c, x0 - pd + 10, y0 - pd + 26, u * 4 + pd * 2, u * 4 + pd * 2, 30, 40, 0.45, '#4a2e12'); const wd = (x: number, y: number, w: number, h: number, r: number, k: string, sd: number) => { R(c, x, y, w, h, r, LG(c, x, y, x + w, y + h, mx(k, '#ffffff', 0.22), k, mx(k, '#3a1c00', 0.16))); CP(c, () => c.roundRect(x, y, w, h, r), () => A(Math.ceil(h / 15) + 2, (i) => SM(c, A(8, (q) => [x - 10 + (q * (w + 20)) / 7, y + i * 15 - 6 + Math.sin(q * 0.9 + i * 0.6 + sd) * 6]), false, null, al('#5a2f0c', 0.1 + (i % 3) * 0.04), 2 + (i % 3)))); }; wd(x0 - pd, y0 - pd, u * 4 + pd * 2, u * 4 + pd * 2, 30, '#b27a45', 1); R(c, x0 - 6, y0 - 6, u * 4 + 12, u * 4 + 12, 12, '#5a3517'); R(c, x0 - 6, y0 - 6, u * 4 + 12, 26, 12, al('#2a1405', 0.5));
  const n = MV.length, f = fr(t) * n, P0 = B0.map((b) => [b[0], b[1]]); MV.forEach((m, i) => { const v = sm(f - i, 0.15, 0.85); P0[m[0]][0] += m[1] * v; P0[m[0]][1] += m[2] * v; });
  B0.forEach((b, i) => { const x = x0 + P0[i][0] * u + 5, y = y0 + P0[i][1] * u + 5, w = b[2] * u - 10, h = b[3] * u - 10; R(c, x + 8, y + 14, w, h, 20, al('#1c0c02', 0.5)); wd(x, y, w, h, 20, b[4], i * 2); R(c, x + 3, y + 3, w - 6, h - 6, 18, null, al('#ffffff', 0.3), 4); const k = mx(b[4], '#2a1405', 0.45), kk = mx(b[4], '#ffffff', 0.35); const gr = (gx: number, gy: number, gw: number, gh: number) => { R(c, gx, gy + 2, gw, gh, 8, kk); R(c, gx, gy, gw, gh, 8, k); }; if (i === 0) { gr(x + 34, y + 34, w - 68, 190); gr(x + 34, y + 254, 220, 24); gr(x + 34, y + 300, 140, 18); } else if (w > h * 1.5 || h > w * 1.5) { gr(x + 34, y + 34, w - 68, 110); A(5, (q) => gr(x + 34, y + 176 + q * 38, w - 68 - (q % 2) * 40, 14)); } else { C(c, x + w / 2, y + h / 2 + 2, 42, kk); C(c, x + w / 2, y + h / 2, 42, k); } });
  GR(c, 0.06);
};

export const U0056SlidingLayoutPuzzle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
