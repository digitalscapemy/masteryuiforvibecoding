import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dua titik sentuh merapat menjauh, bingkai membesar mengecil. Teknik: konstruktivis geometri. */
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
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f2e8d5'); T(c, 1480, 300, -0.35 + 0.05 * sn(t), 1, () => { R(c, -420, -60, 900, 52, 0, '#1b1a19'); R(c, -250, 30, 620, 22, 0, '#c9271e'); R(c, 120, -190, 26, 420, 0, '#1b1a19'); }); C(c, 1630, 840, 190, '#e7d9bd'); C(c, 1630, 840, 190, null, '#1b1a19', 5); T(c, 150, 980, -0.35, 1, () => R(c, -200, -30, 620, 60, 0, '#d9c8a6'));
  const z = kf(t, [[0.05, 0], [0.3, 1], [0.42, 0.8], [0.52, 1], [0.84, 0]]), s = lp(0.52, 1.12, z), rt = lp(-0.16, 0.05, z), X = 690, Y = 540;
  T(c, X + 26, Y + 34, rt, s, () => R(c, -400, -300, 800, 600, 0, al('#1b1a19', 0.22)));
  T(c, X, Y, rt, s, () => { R(c, -400, -300, 800, 600, 0, '#1b1a19'); CP(c, () => c.rect(-376, -276, 752, 552), () => { c.fillStyle = '#f7efe0'; c.fillRect(-376, -276, 752, 552); T(c, 0, 0, -rt * 1.5, 1.5 - z * 0.5, () => { C(c, 130, -70, 150, '#c9271e'); P(c, [[-520, 330], [-130, -130], [130, 330]], '#1b1a19'); P(c, [[-170, 330], [170, 20], [520, 330]], '#4b4844'); T(c, -60, 40, -0.6, 1, () => { R(c, -500, -12, 1000, 24, 0, '#f7efe0'); R(c, -400, 26, 560, 10, 0, '#c9271e'); }); [[-250, -180, 40], [-180, -210, 18], [270, 120, 26]].forEach((q) => R(c, q[0], q[1], q[2], q[2], 0, '#c9271e')); }); }); [[-400, -300], [400, -300], [400, 300], [-400, 300]].forEach((q) => R(c, q[0] - 20 / s, q[1] - 20 / s, 40 / s, 40 / s, 0, '#f2e8d5', '#c9271e', 8 / s)); });
  const d = lp(215, 560, z), a = -0.62 + rt; [-1, 1].forEach((k) => { const x = X + Math.cos(a) * d * k, y = Y + Math.sin(a) * d * k, ps = 1 + 0.06 * sn(t, 6); C(c, x + 8, y + 12, 70, al('#1b1a19', 0.25)); C(c, x, y, 70 * ps, '#c9271e'); C(c, x, y, 50, null, '#f2e8d5', 7); C(c, x, y, 20, '#f2e8d5'); const v = kf(t, [[0.05, 1], [0.3, 1], [0.42, -1], [0.44, 1], [0.52, 1], [0.6, -1], [0.84, -1]]) * k; A(3, (i) => T(c, x + Math.cos(a) * k * (105 + i * 32), y + Math.sin(a) * k * (105 + i * 32), a + (v > 0 ? 0 : Math.PI), 1, () => P(c, [[-9, -17], [13, 0], [-9, 17]], al('#1b1a19', 0.9 - i * 0.28)))); });
  c.setLineDash([16, 14]); L(c, [[X - Math.cos(a) * (d - 76), Y - Math.sin(a) * (d - 76)], [X + Math.cos(a) * (d - 76), Y + Math.sin(a) * (d - 76)]], al('#c9271e', 0.55), 5); c.setLineDash([]); GR(c, 0.1);
};

export const U0041PinchFrames: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
