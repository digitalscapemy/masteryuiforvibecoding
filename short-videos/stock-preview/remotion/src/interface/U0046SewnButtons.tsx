import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Butang baju dijahit pada denim sebagai butang tekan. Teknik: tekstil realistik. */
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
  c.fillStyle = LG(c, 0, 0, W, H, '#3f679b', '#2d4f80', '#213d68'); c.fillRect(0, 0, W, H); for (let i = -60; i < 260; i++) { L(c, [[i * 9, 0], [i * 9 + 540, H]], al(i % 3 ? '#8fb2dc' : '#14284a', 0.2), 2.4); } for (let i = 0; i < 180; i++) { c.fillStyle = al('#0f2242', 0.06 + (i % 5) * 0.015); c.fillRect(0, i * 6, W, 2); }
  GL(c, 400, 100, 1100, '#cfe2ff', 0.25); const seam = (x: number) => { L(c, [[x, -10], [x, H + 10]], al('#0c1c38', 0.35), 7); A(30, (i) => { const y = fr(i / 30 + t * 1 / 30 * 2) * 1140 - 30; L(c, [[x - 26, y], [x - 26, y + 22]], al('#0c1c38', 0.4), 8); L(c, [[x - 28, y - 2], [x - 28, y + 20]], '#e0a04a', 7); }); }; seam(420); seam(470);
  const B = [[820, 350, 180, '#d8342f', 0], [1330, 300, 130, '#f4bd35', 0.25], [1130, 740, 205, '#f1ece0', 0.5], [1600, 690, 150, '#2aa198', 0.75]] as [number, number, number, string, number][];
  B.forEach(([x, y, r, k, p], n) => {
    const pr = kf(t, [[fr(p + 0.02), 0], [fr(p + 0.06), 1], [fr(p + 0.12), 1], [fr(p + 0.18), 0]].sort((a, b) => a[0] - b[0])), s = 1 - 0.07 * pr; A(7, (i) => { const a = i * 0.9 + n; SM(c, [[x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9], [x + Math.cos(a + 0.08) * r * 1.2, y + Math.sin(a + 0.08) * r * 1.2], [x + Math.cos(a - 0.05) * r * 1.5, y + Math.sin(a - 0.05) * r * 1.5]], false, null, al('#0c1c38', 0.16 + 0.16 * pr), 9); });
    SE(c, x + 24 - 14 * pr, y + 36 - 20 * pr, r * 1.25, r * 1.22, 0.65, '#060f22'); T(c, x, y, 0.3 * n, s, () => { C(c, 0, 0, r, LG(c, -r * 0.7, -r * 0.8, r * 0.7, r * 0.8, mx(k, '#ffffff', 0.4), k, mx(k, '#000000', 0.35))); C(c, 0, 0, r * 0.8, LG(c, -r * 0.6, -r * 0.6, r * 0.6, r * 0.6, mx(k, '#000000', 0.32), mx(k, '#ffffff', 0.22))); C(c, 0, 0, r * 0.74, LG(c, -r * 0.5, -r * 0.6, r * 0.5, r * 0.6, mx(k, '#ffffff', 0.18), mx(k, '#000000', 0.1))); AR(c, 0, 0, r * 0.9, 3.5, 4.7, al('#ffffff', 0.55), r * 0.05); const o = r * 0.2; [[-o, -o], [o, -o], [o, o], [-o, o]].forEach((q) => { C(c, q[0], q[1], r * 0.095, '#101a2c'); C(c, q[0], q[1], r * 0.095, null, mx(k, '#000000', 0.4), 3); }); const tk = k === '#f1ece0' ? '#d8342f' : '#fff3da', th = (a: number[], b: number[], u: number) => A(3, (i) => { const w = (i - 1) * r * 0.05, e = [lp(a[0], b[0], u), lp(a[1], b[1], u)]; L(c, [[a[0] - w + 3, a[1] + w + 5], [e[0] - w + 3, e[1] + w + 5]], al('#000000', 0.3), r * 0.05); L(c, [[a[0] - w, a[1] + w], [e[0] - w, e[1] + w]], i % 2 ? tk : mx(tk, '#8a6a3a', 0.2), r * 0.048); }); const u = kf(t, [[fr(p + 0.14), 0], [fr(p + 0.3), 1], [fr(p + 0.9), 1], [fr(p + 0.02), 0]].sort((a, b) => a[0] - b[0])); th([-o, -o], [o, o], 1); th([o, -o], [-o, o], u); });
  }); GR(c, 0.1);
};

export const U0046SewnButtons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
