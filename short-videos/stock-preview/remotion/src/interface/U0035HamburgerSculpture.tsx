import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tiga bar konkrit menu jadi silang di plaza petang. Teknik: konkrit brutalis. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(18), PO = A(160, () => [r0() - 0.5, r0() - 0.5, 1 + r0() * 4]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, 0, 780, '#4f9bd1', '#a9d2e6', '#ffdcae'); c.fillRect(0, 0, W, 790); GL(c, 1780, 640, 900, '#ffb45a', 0.7); A(4, (i) => { const x = fr(t * 1 + i * 0.27) * 2700 - 400, y = 130 + i * 84; EL(c, x, y, 240 - i * 26, 15, al('#ffffff', 0.55)); EL(c, x + 80, y - 14, 140, 13, al('#ffffff', 0.45)); });
  P(c, [[0, 640], [180, 640], [180, 560], [300, 560], [300, 690], [420, 690], [420, 780], [0, 780]], '#8d98a8'); P(c, [[1560, 780], [1560, 600], [1680, 600], [1680, 520], [1800, 520], [1800, 660], [W, 660], [W, 780]], '#a99a98');
  P(c, [[0, 770], [W, 770], [W, H], [0, H]], LG(c, 0, 770, 0, H, '#d8b99a', '#b6947a')); A(16, (i) => L(c, [[960 + (i - 7.5) * 130, 770], [960 + (i - 7.5) * 420, H]], al('#6b4a3a', 0.22), 3)); A(5, (i) => L(c, [[0, 790 + i * i * 15 + i * 8], [W, 790 + i * i * 15 + i * 8]], al('#6b4a3a', 0.22), 3));
  const m = kf(t, [[0.08, 0], [0.36, 1], [0.56, 1], [0.86, 0]]), X = 700, Y = 480, wv = sm(m, 0, 0.45), rt = sm(m, 0.4, 1);
  const bar = (dy: number, r: number, sc: number) => { if (sc < 0.02) return; const pt = (x: number, y: number) => [X + x * sc * Math.cos(r) - y * Math.sin(r), Y + dy + x * sc * Math.sin(r) + y * Math.cos(r)], q = [pt(-330, -44), pt(330, -44), pt(330, 44), pt(-330, 44)], D = [42, 30]; P(c, q.map((p) => [p[0] - (980 - p[1]) * 0.62 - 30, 900 + (p[1] - Y) * 0.12 + 40]), al('#4a2f33', 0.28)); q.forEach((p, i) => { const n = q[(i + 1) % 4], nx = n[1] - p[1], ny = p[0] - n[0]; if (nx * D[0] + ny * D[1] > 0) P(c, [p, n, [n[0] + D[0], n[1] + D[1]], [p[0] + D[0], p[1] + D[1]]], nx > Math.abs(ny) ? '#e0b48c' : ny > 0 ? '#6f6a6c' : '#8b8584'); }); P(c, q, LG(c, q[0][0], q[0][1], q[2][0], q[2][1], '#a9a5a3', '#c4bcb5', '#dcc8b2')); PO.forEach((z) => { const k = pt(z[0] * 640, z[1] * 80); C(c, k[0], k[1], z[2], al('#4e4a4b', 0.22)); }); for (const e of [-1, 0, 1]) { L(c, [pt(e * 165, -44), pt(e * 165, 44)], al('#55504f', 0.35), 3); } };
  R(c, X - 46, Y + 40, 92, 440, 6, LG(c, X - 46, 0, X + 46, 0, '#7f797a', '#b5aca6')); P(c, [[X + 46, Y + 40], [X + 80, Y + 60], [X + 80, 935], [X + 46, 960]], '#e0b48c'); EL(c, X + 10, 950, 220, 34, '#8b8180'); EL(c, X + 10, 938, 220, 34, '#c4b8ae'); P(c, [[X - 46, 940], [X + 30, 945], [X - 560, 1080], [X - 800, 1080]], al('#4a2f33', 0.22));
  bar(0, 0, 1 - sm(m, 0.25, 0.5)); bar(lp(175, 0, wv), -rt * Math.PI / 4, 1); bar(lp(-175, 0, wv), rt * Math.PI / 4, 1);
  GR(c, 0.09);
};

export const U0035HamburgerSculpture: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
