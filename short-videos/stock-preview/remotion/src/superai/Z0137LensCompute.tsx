import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Kanta dan topeng mendarab cahaya: berkas menyempit dan mengembang. Teknik: line art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#131c46', '#182456', '#0e1536'); const Y = 560, X = [150, 470, 790, 1110, 1430, 1750], N = 9; L(c, [[70, 940], [1850, 940]], '#ffffff', 7); L(c, [[70, 962], [1850, 962]], '#ffffff66', 3); for (let i = 0; i < 46; i++) L(c, [[80 + i * 39, 940], [80 + i * 39, i % 5 ? 952 : 964]], '#ffffff88', 3); for (let i = 0; i < 6; i++) { L(c, [[X[i], 800], [X[i], 940]], '#ffffff', 6); P(c, [[X[i] - 46, 940], [X[i] + 46, 940], [X[i] + 30, 916], [X[i] - 30, 916]], '#131c46', '#ffffff', 5); } const ro = (i: number) => Y - 200 + i * 50, wt = (i: number, j: number) => 0.5 + 0.5 * Math.sin(i * 2.7 + j * 3.9 + TAU * t * 1), inn = (i: number) => 0.25 + 0.75 * os(t, 2, i * 0.137), ray = (a: number[], b: number[], g: number, ph: number, k = '255,224,110') => { if (g < 0.03) return; L(c, [a, b], `rgba(${k},${0.1 + 0.5 * g})`, 1.5 + 3 * g); const u = fr(t * 4 + ph); L(c, [[mx(a[0], b[0], u), mx(a[1], b[1], u)], [mx(a[0], b[0], Math.min(1, u + 0.09)), mx(a[1], b[1], Math.min(1, u + 0.09))]], `rgba(255,255,255,${g})`, 4 + 3 * g); };
  for (let i = 0; i < N; i++) { const g = inn(i); R(c, X[0] - 30, ro(i) - 17, 46, 34, 7, `rgba(255,224,110,${g})`, '#ffffff', 4); G(c, X[0] + 10, ro(i), 60, '#ffe06e', 0.6 * g); ray([X[0] + 20, ro(i)], [X[1], ro(i)], g, 0); for (let j = 0; j < N; j++) { const fy = mx(ro(i), ro(j), 1); ray([X[1], ro(i)], [X[2], fy], g * 0.3, i * 0.11 + j * 0.03); const w = wt(i, j); void w; } } for (let j = 0; j < N; j++) { const v = A(N, (i) => inn(i) * wt(i, j)).reduce((a, b) => a + b, 0) / N, w2 = 0.3 + 0.7 * os(t, 1, j * 0.21); ray([X[2], ro(j)], [X[3], ro(j)], v * 1.4, 0.2, '255,170,110'); for (let k = 0; k < N; k += 1) if ((j + k) % 2 === 0) ray([X[3], ro(j)], [X[4], ro(k)], v * w2 * 0.55, j * 0.13 + k * 0.05, '255,170,110'); ray([X[4], ro(j)], [X[5] - 20, ro(j)], cl(v * w2 * 1.9), 0.4, '255,120,140'); R(c, X[5] - 20, ro(j) - 17, 46, 34, 7, `rgba(255,120,140,${cl(v * w2 * 2)})`, '#ffffff', 4); R(c, X[5] + 40, ro(j) - 9, 90 * cl(v * w2 * 1.9), 18, 5, '#ff788c'); }
  for (const [i, w] of [[1, 46], [3, 46]] as const) { Q(c, `M${X[i]} ${Y - 270}C${X[i] + w * 1.6} ${Y - 130} ${X[i] + w * 1.6} ${Y + 130} ${X[i]} ${Y + 270}C${X[i] - w * 1.6} ${Y + 130} ${X[i] - w * 1.6} ${Y - 130} ${X[i]} ${Y - 270}Z`, '#8fb8ff33', '#ffffff', 6); Q(c, `M${X[i] - 32} ${Y - 110}C${X[i] - 44} ${Y - 40} ${X[i] - 44} ${Y + 20} ${X[i] - 38} ${Y + 70}`, undefined, '#ffffff99', 6); L(c, [[X[i], Y + 270], [X[i], 800]], '#ffffff', 6); } for (const i of [2, 4]) { R(c, X[i] - 24, Y - 254, 48, 508, 8, '#131c46', '#ffffff', 6); for (let j = 0; j < N * 2; j++) for (let m = 0; m < 2; m++) { const g = wt(j + i, m + i * 2); R(c, X[i] - 17 + m * 18, Y - 242 + j * 27.4, 15, 22, 3, `rgba(255,255,255,${0.08 + 0.85 * g})`); } L(c, [[X[i], Y + 254], [X[i], 800]], '#ffffff', 6); } for (const i of [0, 5]) { R(c, X[i] - 46, Y - 250, 84, 500, 12, undefined, '#ffffff', 6); L(c, [[X[i], Y + 250], [X[i], 800]], '#ffffff', 6); }
};

export const Z0137LensCompute: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
