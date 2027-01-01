import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta radar sebagai layang-layang, bucunya ikut nilai. Teknik: kolaj kertas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#5aa7dc', '#a8d4ec', '#ffe2bf'); const cut = (p: Pt[], k: Paint, d = 7) => { P(c, p.map((v) => [v[0] + d, v[1] + d * 1.4]), al('#1f4a6b', 0.22)); P(c, p, k); }; A(5, (i) => { const x = fr(t + i * 0.21) * 2600 - 380, y = 170 + (i * 173) % 560, s = 1 + (i % 3) * 0.35; cut([[0, 40], [40, 8], [92, 14], [130, -22], [196, -16], [226, 18], [280, 22], [304, 54], [250, 74], [60, 76]].map((v) => [x + v[0] * s, y + v[1] * s]), i % 2 ? '#ffffff' : '#f2f7fa'); });
  A(3, (i) => cut([[-20, H + 10], [-20, 930 + i * 46], [300 + i * 120, 880 + i * 50], [760, 960 + i * 34], [1240 + i * 60, 890 + i * 50], [1700, 950 + i * 36], [1940, 910 + i * 50], [1940, H + 10]], ['#7fb58a', '#5f9c74', '#437e5c'][i])); const X = 760 + 46 * sn(t), Y = 440 + 30 * sn(t, 2, 0.1), rt = 0.12 * sn(t, 1, 0.2), n = 6, K = ['#ff6b4a', '#ffb23f', '#f4f0e4', '#2f8fc4', '#ff9f80', '#f7d774'], v = A(n, (i) => 0.58 + 0.42 * (0.5 + 0.5 * sn(t, 1 + (i % 2), i * 0.23))), pt = (i: number, r: number) => [Math.cos(-Math.PI / 2 + (i / n) * TAU) * r, Math.sin(-Math.PI / 2 + (i / n) * TAU) * r]; const ln = A(25, (i) => { const u = i / 24; return [lp(X, 1500, u) + 60 * Math.sin(u * Math.PI) * (1 + 0.3 * sn(t)), lp(Y, 1100, u) + 150 * Math.sin(u * Math.PI)]; }); SM(c, ln, false, null, al('#ffffff', 0.8), 3.5);
  const tl = A(20, (i) => [X + Math.sin(rt) * -300 + 54 * Math.sin(i * 0.55 - TAU * t * 3) * (i / 20) - i * 14, Y + 290 + i * 25]); SM(c, tl, false, null, '#ffffff', 5); A(6, (i) => { const q = tl[3 + i * 3], a = Math.sin(i * 1.6 - TAU * t * 3) * 0.5; T(c, q[0], q[1], a, 1, () => { cut([[0, 0], [-40, -20], [-40, 20]], K[i % 4], 4); cut([[0, 0], [40, -20], [40, 20]], K[(i + 1) % 4], 4); }); });
  T(c, X, Y, rt, 1, () => { const R0 = 330; P(c, A(n, (i) => pt(i, R0)).map((p) => [p[0] + 14, p[1] + 22]), al('#1f4a6b', 0.25)); P(c, A(n, (i) => pt(i, R0)), al('#ffffff', 0.55)); A(3, (k) => P(c, A(n, (i) => pt(i, R0 * (k + 1) / 3)), null, al('#2f6f9c', 0.35), 3)); A(n, (i) => { const a = pt(i, R0 * v[i]), b = pt((i + 1) % n, R0 * v[(i + 1) % n]); P(c, [[6, 9], [a[0] + 6, a[1] + 9], [b[0] + 6, b[1] + 9]], al('#1f4a6b', 0.2)); P(c, [[0, 0], a, b], K[i]); P(c, [[0, 0], a, [lp(a[0], b[0], 0.5), lp(a[1], b[1], 0.5)]], al('#ffffff', 0.16)); }); A(n, (i) => { L(c, [[0, 0], pt(i, R0)], '#8a5a34', 6); const a = pt(i, R0 * v[i]); C(c, a[0], a[1], 14, '#ffffff'); C(c, a[0], a[1], 7, '#2f6f9c'); }); C(c, 0, 0, 15, '#8a5a34'); }); GR(c, 0.1);
};

export const U0109KiteRadar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
