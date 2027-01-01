import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Tatasusunan sistolik bergelombang pepenjuru: nilai mengalir, sel menyala. Teknik: visualisasi data. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#1a1446', '#221a5c', '#140f38'); const N = 11, M1 = 9, Z = 78, X0 = 560, Y0 = 250; G(c, 1000, 620, 800, '#5a3ae0', 0.35); const T0 = t * 24, hsh = (i: number, k: number) => fr(Math.sin(i * 12.99 + ((k % 24) + 24) % 24 * 78.2) * 437.58); for (let j = 0; j < M1; j++) { L(c, [[140, Y0 + j * Z], [X0 + N * Z - 20, Y0 + j * Z]], '#3c2f8a', 5); } for (let i = 0; i < N; i++) L(c, [[X0 + i * Z, 30], [X0 + i * Z, Y0 + M1 * Z - 20]], '#3c2f8a', 5);
  for (let j = 0; j < M1; j++) for (let i = 0; i < N; i++) { const w = Math.pow(0.5 + 0.5 * Math.cos(TAU * ((i + j) / 12 - t * 2)), 5), x = X0 + i * Z, y = Y0 + j * Z, v = hsh(i + j * 3, Math.floor(T0 / 4) + i), s = 27 + 5 * w; void v; R(c, x - s + 4, y - s + 6, s * 2, s * 2, 11, '#0c082866'); R(c, x - s, y - s, s * 2, s * 2, 11, M('#3a2c9a', '#c8f04a', w), M('#6a58d8', '#f4ffc8', w), 3); const b = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(i * 2.1 + j * 1.3 + TAU * t)); R(c, x - 14, y + 13 - 26 * b, 28, 26 * b, 4, M('#7a68e8', '#3a5a10', w)); if (w > 0.6) G(c, x, y, 70, '#c8f04a', (w - 0.6) * 0.9); }
  for (let j = 0; j < M1; j++) for (let k = 0; k < 15; k++) { const u = fr(k / 15 + t * 2 - j / 24 * 1), x = 140 + u * (N * Z + 400), a = Math.min(1, u * 9, (1 - u) * 7), r = 6 + 5 * hsh(j, k); if (x > X0 + N * Z - 40) continue; C(c, x, Y0 + j * Z, r * a, '#5fe0ff'); } for (let i = 0; i < N; i++) for (let k = 0; k < 12; k++) { const u = fr(k / 12 + t * 2 - i / 24), y = 30 + u * (M1 * Z + 220), a = Math.min(1, u * 9, (1 - u) * 7); if (y > Y0 + M1 * Z - 40) continue; C(c, X0 + i * Z, y, (6 + 4 * hsh(i + 40, k)) * a, '#ff8fc4'); } for (let j = 0; j < M1; j++) { const v = Math.pow(0.5 + 0.5 * Math.cos(TAU * ((N + j) / 12 - t * 2)), 2); R(c, X0 + N * Z - 10, Y0 + j * Z - 15, 60 + 250 * (0.3 + 0.7 * v) * (0.6 + 0.4 * Math.sin(j * 2.3)), 30, 8, LG(c, X0 + N * Z, 0, X0 + N * Z + 300, 0, '#c8f04a', '#5fe0a0')); }
};

export const Z0106SystolicArray: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
