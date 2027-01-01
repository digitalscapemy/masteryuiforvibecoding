import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Lima bintang kaca terisi cecair emas bergilir. Teknik: cecair dalam bekas. */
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
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const star = (x: number, y: number, r: number) => A(60, (i) => { const k = i / 60 * 5, f = Math.abs(fr(k) - 0.5) * 2, q = r * (0.53 + 0.47 * f ** 1.5), a = -Math.PI / 2 + (i / 60) * TAU; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
const draw = (c: Ctx, t: number) => {
  BG(c, '#0f1a42', '#1c2c66'); GL(c, 960, 480, 1000, '#4460b8', 0.45); A(12, (i) => R(c, i * 170 - 30, 0, 78, 780, 0, al('#ffffff', 0.02)));
  P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#f3efe9', '#cfc8bf')); R(c, 0, 792, W, 26, 0, '#ffffff'); A(7, (i) => SM(c, A(7, (k) => [i * 290 - 60 + k * 90, 840 + k * 34 + Math.sin(k * 2 + i) * 20]), false, null, al('#8d8a92', 0.3), 3 + (i % 3) * 3));
  A(5, (i) => {
    const x = 340 + i * 310, y = 672, r = 160, f = kf(t, [[0.04 + i * 0.1, 0], [0.16 + i * 0.1, 1], [0.8, 1], [0.96, 0]]), lv = lp(y + 150, y - 168, f), p = star(x, y, r), am = 11 * Math.sin(Math.PI * cl(f)) + 3 * f;
    SE(c, x + 24, 812, 170, 26, 0.35, '#1c1410'); T(c, x, 880, 0, 1, () => OP(c, 0.16 * (0.3 + f), () => P(c, star(0, 0, r), '#e5a52c')), -0.5);
    P(c, p, al('#bcd0ff', 0.14)); CP(c, () => p.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))), () => {
      if (f > 0.005) { SM(c, [[x - 220, y + 220], ...A(13, (k) => [x - 190 + k * 32, lv + am * Math.sin(k * 0.9 - TAU * (t * 4))]), [x + 220, y + 220]], true, '#b9781a'); SM(c, [[x - 220, y + 220], ...A(13, (k) => [x - 190 + k * 32, lv + 8 + am * Math.sin(k * 0.8 + TAU * (t * 4) + 1)]), [x + 220, y + 220]], true, LG(c, x - 120, lv, x + 120, y + 160, '#ffe695', '#f2b234', '#c9801a')); A(9, (k) => { const u = fr(t * 3 + k * 0.17 + i * 0.3), by = lp(y + 130, lv + 12, u); C(c, x - 80 + ((k * 53) % 160), by, 3 + (k % 3) * 3, al('#fff6cf', 0.65 * (1 - u))); }); }
      P(c, [[x - 140, y - 180], [x - 60, y - 180], [x - 150, y + 180], [x - 230, y + 180]], al('#ffffff', 0.16)); });
    P(c, p, null, al('#e8f0ff', 0.85), 6); SM(c, star(x, y, r - 16).slice(46, 57), false, null, al('#ffffff', 0.75), 7); const g = pulse(t, 0.17 + i * 0.1, 0.03); if (g > 0.01) { GL(c, x, y, 300, '#ffd873', 0.6 * g); P(c, ST(x + 86, y - 100, 46 * g, 4, 0.16), '#fffbe2'); }
  }); GR(c, 0.05);
};

export const U0023LiquidStars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
