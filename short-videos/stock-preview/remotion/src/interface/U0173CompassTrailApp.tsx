import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App kompas atas batu denai, jarum berputar dan kontur mengalir. Teknik: ukiran kayu woodcut. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const BO = (x: number, y: number, r: number, n: number, j: number, sd: number, ky = 1) => { const q = mulberry32(sd); return A(n, (i) => { const a = (i / n) * TAU, k = r * (1 - j / 2 + q() * j); return [x + Math.cos(a) * k, y + Math.sin(a) * k * ky]; }); };

const K = '#16302a', CR = '#f1e6cb', r0 = mulberry32(37), STN = A(16, (i) => ({x: (i % 6) * 360 + r0() * 90 - 40, y: Math.floor(i / 6) * 400 + r0() * 90 + 40, r: 150 + r0() * 70, s: i + 3}));
const draw = (c: Ctx, t: number) => {
  BG(c, K); STN.forEach((s) => { const p = BO(s.x, s.y, s.r, 12, 0.34, s.s, 0.78); SM(c, p, true, '#8fa584', K, 10); CP(c, () => p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))), () => A(12, (i) => { const u = i / 11; SM(c, A(7, (k) => [s.x - s.r * 1.1 + (k / 6) * s.r * 2.2, s.y - s.r * 0.1 + u * s.r * 0.95 + Math.sin(k * 1.3 + i * 0.6) * 8]), false, null, K, 1.5 + u * 9); })); }); const fern = (x: number, y: number, a: number, s: number) => T(c, x, y, a + 0.03 * sn(t, 1, x * 0.001), s, () => { L(c, [[0, 0], [330, 0]], K, 17); L(c, [[0, 0], [330, 0]], '#3f7a5a', 8); A(13, (i) => { const u = (i + 1) / 14, l = 120 * Math.sin(Math.PI * (0.1 + u * 0.88)); for (const d of [-1, 1]) T(c, u * 330, 0, d * 1.05, 1, () => { PA(c, `M0 0Q${l * 0.5} -17 ${l} 0Q${l * 0.5} 17 0 0Z`, '#3f7a5a', K, 6); L(c, [[8, 0], [l * 0.8, 0]], CR, 2.5); }); }); }); fern(1900, 190, 2.75, 1.25); fern(1940, 900, 3.5, 1.35); fern(-30, 130, 0.5, 1.1); fern(-20, 980, -0.5, 1.25);
  const cone = (x: number, y: number, a: number) => T(c, x, y, a, 1, () => { EL(c, 0, 0, 62, 92, '#b0683a', K, 9); A(7, (j) => A(4, (i) => { const yy = -78 + j * 25, w = 56 * Math.sqrt(Math.max(0, 1 - (yy / 94) ** 2)); const x0 = -w + ((i + (j % 2) * 0.5) * w * 2) / 3.5; if (Math.abs(x0) < w) PA(c, `M${x0 - 17} ${yy}Q${x0} ${yy + 32} ${x0 + 17} ${yy}`, null, K, 6); })); }); cone(1460, 800, 0.9); cone(1610, 620, -0.5);
  const X = 720, Y = 540; T(c, X, Y, -0.09, 1, () => { R(c, -268 + 24, -430 + 30, 536, 860, 74, K); R(c, -268, -430, 536, 860, 74, '#2f6b52', K, 12); R(c, -232, -392, 464, 784, 46, CR, K, 10); CP(c, () => c.roundRect(-226, -386, 452, 772, 42), () => { A(13, (i) => { const r = 120 + i * 46; SM(c, A(25, (q) => { const a = (q / 24) * TAU, z = r + 18 * Math.sin(a * 3 + i * 0.3 + TAU * t) + 11 * Math.sin(a * 5 - TAU * t + i * 0.5); return [60 + Math.cos(a) * z, 330 + Math.sin(a) * z * 0.8]; }), true, null, al('#3f7a5a', 0.55), i % 4 ? 3.5 : 7); }); }); const cy = -90; C(c, 0, cy, 196, CR, K, 12); C(c, 0, cy, 170, null, K, 5); A(48, (i) => { const a = (i / 48) * TAU; L(c, [[Math.cos(a) * 166, cy + Math.sin(a) * 166], [Math.cos(a) * (i % 4 ? 150 : 134), cy + Math.sin(a) * (i % 4 ? 150 : 134)]], K, i % 4 ? 4 : 8); }); T(c, 0, cy, 0, 1, () => { A(8, (i) => { const a = (i / 8) * TAU, r = i % 2 ? 70 : 122, q = a + 0.39, z = a - 0.39; P(c, [[0, 0], [Math.cos(z) * 30, Math.sin(z) * 30], [Math.cos(a) * r, Math.sin(a) * r]], CR, K, 4); P(c, [[0, 0], [Math.cos(q) * 30, Math.sin(q) * 30], [Math.cos(a) * r, Math.sin(a) * r]], '#3f7a5a', K, 4); }); }); const an = kf(t, [[0, -0.5], [0.13, 0.75], [0.22, 0.35], [0.3, 0.5], [0.5, 2.1], [0.59, 1.7], [0.66, 1.84], [0.86, -0.72], [0.94, -0.42]]); T(c, 0, cy, an, 1, () => { P(c, [[0, -150], [21, 0], [-21, 0]], '#d8392b', K, 7); P(c, [[0, 150], [21, 0], [-21, 0]], CR, K, 7); A(5, (i) => L(c, [[4, 24 + i * 21], [16 - i * 2.6, 24 + i * 21]], K, 4)); }); C(c, 0, cy, 15, K); C(c, 0, cy, 6, CR); R(c, -120, 178, 240, 26, 0, K); R(c, -80, 224, 160, 14, 0, '#3f7a5a'); A(5, (i) => R(c, -150 + i * 64, 290 - (18 + ((i * 37) % 44)), 44, 18 + ((i * 37) % 44), 0, i === 2 ? '#d8392b' : K)); }); GR(c, 0.14);
};

export const U0173CompassTrailApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
