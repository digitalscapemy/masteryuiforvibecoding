import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bunga kertas lipat terbuka dengan kiub cahaya: kelopak melipat keluar masuk. Teknik: origami. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f7ead9', '#f3dcc8'); G(c, 500, 300, 1100, '#ffffff', 0.6); const X = 700, Y = 545, o = sm(os(t)) ;
  for (let i = 0; i < 9; i++) L(c, [[0, 120 * i + 40], [W, 120 * i - 30]], '#e9cdb855', 2);
  const ring = (n: number, off: number, len: number, wd: number, k: string[], lift: number) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + off, op = sm(o * 1.5 - lift), l = len * mx(0.42, 1, op), w = wd * mx(1.05, 1, op), lt = 0.5 + 0.5 * Math.cos(a + 2.3);
    c.save(); c.translate(X, Y); c.rotate(a); c.fillStyle = `rgba(120,60,40,${0.12 * op + 0.06})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.52 + 16, -w + 24); c.lineTo(l + 20, 26); c.lineTo(l * 0.52 + 16, w + 24); c.fill(); c.restore();
    T(c, X, Y, a, 1, () => { const fold = mx(0.42, 1, op); P(c, [[0, 0], [l * 0.52, -w * fold], [l, 0]], M(k[0], k[1], lt)); P(c, [[0, 0], [l * 0.52, w * fold], [l, 0]], M(k[1], k[2], lt)); P(c, [[l * 0.52, -w * fold], [l, 0], [l * 0.66, -w * 0.15]], M(k[0], '#ffffff', 0.35)); L(c, [[0, 0], [l, 0]], '#ffffff88', 2.5); }); } };
  ring(8, 0.39, 480, 128, ['#9fd8c4', '#6fbfa8', '#4c9c88'], 0); ring(8, 0, 400, 120, ['#ff9f86', '#f77b62', '#d85c48'], 0.12); ring(8, 0.39, 300, 92, ['#fff3e2', '#ffdcbf', '#f2bd99'], 0.25); ring(8, 0, 205, 64, ['#ffc27d', '#ffa553', '#e5853a'], 0.38);
  const g = sm(o * 1.7 - 0.5); G(c, X, Y, 420 * g + 10, '#fff2a8', 0.9 * g); const s = 20 + 52 * g, rt = TAU * t / 4 * 1;
  const v = A(4, (i) => { const a = rt + (i * TAU) / 4; return [Math.cos(a) * s * 1.2, Math.sin(a) * s * 0.75]; }), up = s * 1.5;
  for (let i = 0; i < 4; i++) { const a = v[i], b = v[(i + 1) % 4]; if ((a[1] + b[1]) > 0) P(c, [[X + a[0], Y + a[1] + up / 3], [X + b[0], Y + b[1] + up / 3], [X + b[0], Y + b[1] - up * 0.66], [X + a[0], Y + a[1] - up * 0.66]], M('#ffd75e', '#ffb02e', (a[0] + b[0]) / (s * 4) + 0.5), '#fff8d5', 3); }
  P(c, v.map((p) => [X + p[0], Y + p[1] - up * 0.66]), '#fffbe0', '#ffffff', 3);
  for (let i = 0; i < 22; i++) { const u = fr(t * 2 + i * 0.618), a = i * 2.4, d = 90 + u * 420; T(c, X + Math.cos(a) * d, Y + Math.sin(a) * d, u * 6 + i, g * Math.sin(u * Math.PI), () => P(c, [[-9, 8], [0, -12], [9, 8]], '#fff6c8', '#f2b84b', 1.5)); }
  GR(c, 0.05);
};

export const Z0011OrigamiBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
