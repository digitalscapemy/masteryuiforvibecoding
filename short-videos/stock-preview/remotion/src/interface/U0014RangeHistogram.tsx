import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Slider julat dua tombol bawah histogram. Teknik: flat vector. */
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
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const r0 = mulberry32(77), HV = A(40, (i) => 0.16 + 0.84 * Math.exp(-(((i - 15) / 7.5) ** 2)) * (0.75 + r0() * 0.3) + 0.35 * Math.exp(-(((i - 31) / 3.5) ** 2)));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e8ebff', '#f7f4ff', '#ffeef2'); c.fillRect(0, 0, W, H); C(c, 1720, 130, 300, al('#c9d0ff', 0.5)); C(c, 150, 1000, 260, al('#ffd3dd', 0.55)); A(5, (i) => AR(c, 1720, 130, 340 + i * 34, 0, TAU, al('#8f9bff', 0.12), 3));
  const x = 360, y = 320, w = 1200, h = 620; SH(c, x, y + 30, w, h, 50, 60, 0.16, '#3a3f8f'); R(c, x, y, w, h, 50, '#ffffff');
  const a = kf(t, [[0, 0.06], [0.22, 0.3], [0.42, 0.18], [0.64, 0.52], [0.84, 0.06]]), b = kf(t, [[0, 0.95], [0.22, 0.58], [0.42, 0.72], [0.64, 0.9], [0.84, 0.95]]), bx = x + 90, bw = w - 180, by = y + 430;
  HV.forEach((v, i) => { const u = (i + 0.5) / 40, on = sm(u, a - 0.012, a + 0.012) * (1 - sm(u, b - 0.012, b + 0.012)), hh = v * 270 * (0.94 + 0.06 * sn(t, 2, i * 0.05)); R(c, bx + i * bw / 40 + 4, by - hh, bw / 40 - 8, hh, [8, 8, 0, 0], on > 0.01 ? LG(c, 0, by - 280, 0, by, mx('#e4e6f3', '#7b6cff', on), mx('#e4e6f3', '#4338e0', on)) : '#e4e6f3'); });
  R(c, bx, by + 50, bw, 14, 7, '#e4e6f3'); R(c, bx + a * bw, by + 50, (b - a) * bw, 14, 7, '#4f43ea');
  [a, b].forEach((v, i) => { const px = bx + v * bw, lf = Math.abs(sn(t, 2, i * 0.1)); GL(c, px, by + 57, 90, '#4f43ea', 0.16 + 0.14 * lf); SE(c, px, by + 70, 52, 40, 0.35, '#1f1a80'); C(c, px, by + 57, 34, '#ffffff'); C(c, px, by + 57, 34, null, '#4f43ea', 9); L(c, [[px - 6, by + 49], [px - 6, by + 65]], '#4f43ea', 4); L(c, [[px + 6, by + 49], [px + 6, by + 65]], '#4f43ea', 4); });
  TX(c, bx, y + 60, [230], '#2a2670', 18); TX(c, bx, y + 94, [150], '#c6c9e2', 12); const n = (b - a); R(c, x + w - 330, y + 52, 240, 56, 28, '#eef0ff'); R(c, x + w - 322, y + 60, 224 * n, 40, 20, '#ff7c93'); [a, b].forEach((v, i) => { const px = bx + v * bw; R(c, px - 52, by + 112, 104, 42, 12, '#2a2670'); P(c, [[px - 11, by + 113], [px + 11, by + 113], [px, by + 101]], '#2a2670'); R(c, px - 32, by + 128, 64 * (0.5 + 0.5 * v), 10, 5, '#ffffff'); });
  GR(c, 0.02);
};

export const U0014RangeHistogram: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
