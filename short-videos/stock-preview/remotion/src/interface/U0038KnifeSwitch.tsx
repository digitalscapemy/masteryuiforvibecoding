import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Suis pisau tembaga makmal menyalakan mentol. Teknik: ukiran kayu woodcut. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const K = '#1b1712', hl = (c: Ctx, x: number, y: number, w: number, h: number, n: number, v: boolean, th = 3) => A(n, (i) => { const u = (i + 0.5) / n, z = th * (0.3 + 1.5 * u); if (v) L(c, [[x + w * u, y], [x + w * u, y + h]], K, z); else L(c, [[x, y + h * u], [x + w, y + h * u]], K, z); });
const draw = (c: Ctx, t: number) => {
  const a = kf(t, [[0.06, 1], [0.26, 0], [0.62, 0], [0.84, 1]]), on = sm(1 - a, 0.94, 1); BG(c, '#f0e4c9'); const X = 1400, Y = 380;
  A(44, (i) => { const q = (i / 44) * TAU, r1 = 215 + (i % 2) * 20, r2 = lp(250, i % 2 ? 900 : 640, on) * (1 + 0.02 * sn(t, 6, i * 0.3)); P(c, [[X + Math.cos(q - 0.02) * r1, Y + Math.sin(q - 0.02) * r1], [X + Math.cos(q + 0.02) * r1, Y + Math.sin(q + 0.02) * r1], [X + Math.cos(q) * r2, Y + Math.sin(q) * r2]], i % 2 ? '#ef7d22' : K); });
  A(30, (i) => { const y = 20 + i * 13; L(c, [[0, y], [700 - i * 14 + 60 * Math.sin(i * 1.7), y]], K, 1 + (1 - i / 30) * 4); });
  C(c, X, Y, 205, '#f0e4c9'); C(c, X, Y, 190, mx('#f0e4c9', '#ffb347', on), K, 9); if (on > 0) C(c, X, Y, 140, al('#ffe39a', on)); CP(c, () => c.arc(X, Y, 186, 0, TAU), () => A(15, (i) => AR(c, X - 30, Y - 30, 150 + i * 11, 0.1, 1.5, K, 1 + i * 0.35))); R(c, X - 72, Y + 176, 144, 60, 8, '#f0e4c9', K, 8); PA(c, `M${X - 44} ${Y + 190}L${X - 52} ${Y + 20}L${X - 26} ${Y - 30}L${X - 8} ${Y + 14}L${X + 8} ${Y - 30}L${X + 26} ${Y + 14}L${X + 52} ${Y - 20}L${X + 44} ${Y + 190}`, null, on > 0.5 ? '#c43c0c' : K, 8); R(c, X - 84, Y + 232, 168, 120, 10, '#f0e4c9', K, 9); A(5, (i) => R(c, X - 92, Y + 244 + i * 21, 184, 12, 6, K)); AR(c, X - 50, Y - 50, 92, 3.2, 4.3, '#fffaf0', 13);
  R(c, 1180, 740, 440, 46, 8, '#f0e4c9', K, 8); hl(c, 1184, 752, 432, 32, 5, false, 3);
  R(c, 120, 800, 1680, 190, 12, '#f0e4c9', K, 10); A(8, (i) => SM(c, A(15, (k) => [130 + k * 118, 818 + i * 22 + Math.sin(k * 0.8 + i * 0.7) * 7]), false, null, K, 2 + i * 0.7)); R(c, 90, 985, 1740, 36, 8, K);
  SM(c, [[1000, 840], [1080, 900], [1200, 890], [1290, 800], [1320, 740]], false, null, K, 20); SM(c, [[1000, 840], [1080, 900], [1200, 890], [1290, 800], [1320, 740]], false, null, mx('#f0e4c9', '#ef7d22', on), 8);
  for (const x of [380, 900]) { R(c, x - 58, 742, 116, 62, 6, '#f0e4c9', K, 8); hl(c, x + 4, 746, 50, 54, 7, true, 4); R(c, x - 30, 640, 20, 108, 3, '#ef7d22', K, 6); R(c, x + 10, 640, 20, 108, 3, '#ef7d22', K, 6); }
  const r = -a * 1.05; T(c, 380, 672, r, 1, () => { R(c, -40, -15, 640, 30, 5, '#ef7d22', K, 7); hl(c, 0, 3, 540, 11, 3, false, 2.5); R(c, 596, -32, 210, 64, 26, K); A(4, (i) => R(c, 620, -22 + i * 12, 160 - i * 12, 4.5, 2, '#f0e4c9')); C(c, 826, 0, 34, K); C(c, 816, -10, 9, '#f0e4c9'); }); C(c, 380, 672, 20, '#f0e4c9', K, 7); C(c, 380, 672, 6, K);
  const sp = pulse(t, 0.25, 0.02) + pulse(t, 0.64, 0.015); if (sp > 0.05) A(11, (i) => { const q = -Math.PI * (i + 0.5) / 11, l = 60 + 90 * sp * (i % 2 ? 1 : 0.6); P(c, [[900 + Math.cos(q - 0.1) * 40, 640 + Math.sin(q - 0.1) * 40], [900 + Math.cos(q + 0.1) * 40, 640 + Math.sin(q + 0.1) * 40], [900 + Math.cos(q) * l, 640 + Math.sin(q) * l]], '#ef7d22', K, 3); });
  GR(c, 0.12);
};

export const U0038KnifeSwitch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
