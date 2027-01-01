import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kotak semak tanah, tunas tumbuh jadi tanda semak. Teknik: papercut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const sh = (c: Ctx, p: Pt[], k: Paint, d = 8) => { SM(c, p.map((v) => [v[0] + d * 0.6, v[1] + d]), true, al('#3b2a18', 0.2)); SM(c, p, true, k); };
const leaf = (c: Ctx, x: number, y: number, a: number, s: number, k: string) => T(c, x, y, a, s, () => { PA(c, 'M0 0C20 -46 90 -58 150 -20C110 24 40 34 0 0Z', al('#21401f', 0.2)); PA(c, 'M0 -5C20 -51 90 -63 150 -25C110 19 40 29 0 -5Z', k); PA(c, 'M8 -6Q70 -26 138 -24', null, al('#ffffff', 0.4), 4); });
const draw = (c: Ctx, t: number) => {
  BG(c, '#f6ead2'); GL(c, 300, 100, 900, '#ffffff', 0.7);
  const hill = (b: number, p: number, k: string, v: number) => { const q = A(25, (i) => [i * 84 - 40, b + Math.sin(i * 0.5 + p) * 46 + 7 * sn(t, 1, v)]); SM(c, [[-60, 1200], ...q.map((z) => [z[0], z[1] - 12]), [2000, 1200]], true, al('#6a5a30', 0.15)); SM(c, [[-60, 1200], ...q, [2000, 1200]], true, k); };
  C(c, 1560, 250, 128, al('#7a5a1c', 0.15)); C(c, 1552, 240, 124, '#f5bd4b'); C(c, 1552, 240, 92, '#f9d07a');
  hill(660, 0.4, '#cfe0b0', 0); hill(740, 2.2, '#a9cc8d', 0.3); hill(840, 4, '#7fb06d', 0.6);
  [0, 1, 2].forEach((i) => {
    const x = 400 + i * 560, y = 850, s = 300, g = kf(t, [[0.05 + i * 0.16, 0], [0.24 + i * 0.16, 1], [0.84, 1], [0.97, 0]]), sw = 0.05 * sn(t, 2, i * 0.3) * g;
    SE(c, x, y + 168, 210, 26, 0.35, '#1e3a1a'); R(c, x - s / 2 + 10, y - s / 2 + 16, s, s, 34, al('#3b2a18', 0.3)); R(c, x - s / 2, y - s / 2, s, s, 34, '#fffaf0'); R(c, x - s / 2 + 26, y - s / 2 + 26, s - 52, s - 52, 22, '#8d5f3a');
    CP(c, () => c.roundRect(x - s / 2 + 26, y - s / 2 + 26, s - 52, s - 52, 22), () => { SM(c, [[x - 170, y + 200], ...A(8, (k) => [x - 150 + k * 43, y - 70 + Math.sin(k * 1.7 + i) * 16]), [x + 190, y + 200]], true, '#70482a'); SM(c, [[x - 170, y + 220], ...A(8, (k) => [x - 150 + k * 43, y - 4 + Math.sin(k * 2.1 + i) * 14]), [x + 190, y + 220]], true, '#563520'); A(14, (k) => C(c, x - 110 + ((k * 83) % 220), y - 20 + ((k * 47) % 130), 5 + (k % 3) * 3, '#a97a50')); R(c, x - s / 2 + 26, y - s / 2 + 26, s - 52, 16, 0, al('#2a1608', 0.35)); });
    if (g > 0.01) T(c, x - 20, y + 68, sw, 1, () => { const a = cl(g / 0.3), b = cl((g - 0.3) / 0.7), p0 = [-96, -84], p1 = [0, 0], p2 = [170, -300]; L(c, [[6, 10], [6 + p0[0] * a, 10 + p0[1] * a]], al('#21401f', 0.2), 30); L(c, [p1, [p0[0] * a, p0[1] * a]], '#3f8f4a', 30); if (b > 0) { const q = A(13, (k) => { const u = (k / 12) * b; return [p2[0] * u - 26 * Math.sin(Math.PI * u), p2[1] * u]; }); L(c, q.map((v) => [v[0] + 6, v[1] + 10]), al('#21401f', 0.2), 30); L(c, q, '#3f8f4a', 30); L(c, q.map((v) => [v[0] - 7, v[1]]), '#67b565', 7); const e = q[12]; leaf(c, e[0], e[1], -1.2, 0.85 * sm(b, 0.5, 1), '#67b565'); leaf(c, e[0], e[1], -0.25, 0.75 * sm(b, 0.55, 1), '#8fce6f'); if (b > 0.5) leaf(c, q[6][0], q[6][1], -2.5, 0.62 * sm(b, 0.5, 0.9), '#8fce6f'); } leaf(c, p0[0] * a, p0[1] * a, -2.2, 0.6 * sm(a, 0.5, 1), '#67b565'); });
  });
  hill(1060, 1, '#4d8a50', 0.1); A(26, (i) => { const x = i * 78 - 10, y = 1050 + Math.sin(x / 84 * 0.5 + 1) * 46; leaf(c, x, y, -1.57 + 0.5 * Math.sin(i * 2.3) + 0.08 * sn(t, 2, i * 0.13), 0.45 + (i % 3) * 0.12, i % 2 ? '#3b7744' : '#5c9c58'); });
  GR(c, 0.07);
};

export const U0011SproutCheckbox: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
