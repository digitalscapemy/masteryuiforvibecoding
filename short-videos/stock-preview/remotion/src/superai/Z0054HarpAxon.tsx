import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Neuron sebagai harpa bertali: tali bergetar, nada naik. Teknik: art deco. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#07211c', '#0b3029', '#051713'); const X = 640; for (let i = 0; i < 23; i++) { const a = -Math.PI / 2 + (i - 11) * 0.12; P(c, [[X, 1120], [X + Math.cos(a - 0.03) * 1500, 1120 + Math.sin(a - 0.03) * 1500], [X + Math.cos(a + 0.03) * 1500, 1120 + Math.sin(a + 0.03) * 1500]], i % 2 ? '#0f4236' : '#0c382e'); } G(c, X, 560, 700, '#2f8f6a', 0.35); R(c, 24, 24, W - 48, H - 48, 0, undefined, '#c9a04a', 4); R(c, 38, 38, W - 76, H - 76, 0, undefined, '#c9a04a77', 2);
  const gd = LG(c, 380, 100, 960, 980, '#fff3c0', '#e0b04a', '#8a5f1c', '#f3d482'), N = 21, tp = (u: number) => [430 + u * 400, 250 - 118 * Math.sin(u * 3.3 - 0.1) + 70 * u], bt = (u: number) => [430 + u * 404, 936 - 574 * Math.pow(u, 0.94)];
  for (let i = 0; i < N; i++) { const u = (i + 0.8) / N, a = tp(u), b = bt(u), k = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - u * 0.9))), 8), am = 13 * k * Math.sin(TAU * 40 * t), q = A(20, (j) => { const v = j / 19; return [mx(a[0], b[0], v) + Math.sin(v * Math.PI) * am, mx(a[1], b[1], v)]; }); if (k > 0.03) L(c, q, `rgba(255,232,150,${k * 0.25})`, 18); L(c, q, M('#b98f3e', '#fffbe0', k), 2.2 + 2.6 * k); const v = fr(t * 2 - u * 0.9 + 0.25) * 2; if (v < 1) { const y = mx(b[1], a[1], v), x = mx(b[0], a[0], v); G(c, x, y, 46, '#aaffd8', 0.9 * Math.sin(v * Math.PI)); C(c, x, y, 5 * Math.sin(v * Math.PI), '#ffffff'); } }
  Q(c, 'M352 236C340 420 372 700 392 950L432 950C420 700 404 420 412 250Z', gd, '#3c2508', 4); for (let i = 0; i < 6; i++) L(c, [[366 + i * 8, 330], [392 + i * 7, 880]], '#6d470f88', 2); Q(c, 'M352 250C330 110 470 40 560 96C640 146 700 210 800 218C870 224 900 270 884 330C860 300 820 290 770 282C680 268 600 210 530 168C480 140 430 170 412 262Z', gd, '#3c2508', 4); Q(c, 'M392 950C560 900 800 560 838 320L890 330C880 620 660 920 440 992Z', gd, '#3c2508', 4); for (let i = 0; i < N; i++) { const a = tp((i + 0.8) / N); C(c, a[0], a[1] - 9, 6, '#fff3c0', '#3c2508', 2); }
  const den = (x: number, y: number, a: number, l: number, w: number, n: number) => { const sw = 0.05 * wave(t, 1, n * 0.13 + a * 0.1), e = [x + Math.cos(a + sw) * l, y + Math.sin(a + sw) * l]; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + e[0]) / 2 + l * 0.16 * (n % 2 ? 1 : -1), (y + e[1]) / 2, e[0], e[1]); c.strokeStyle = gd; c.lineWidth = w; c.stroke(); if (!n) { const g = os(t, 2, a * 0.3); G(c, e[0], e[1], 34, '#ffe9a0', 0.8 * g); C(c, e[0], e[1], 7, '#fff3c0'); return; } den(e[0], e[1], a - 0.42, l * 0.72, w * 0.66, n - 1); den(e[0], e[1], a + 0.4, l * 0.72, w * 0.66, n - 1); }; for (const a of [-2.9, -2.35, -1.8, -1.2]) den(385, 190, a, 84, 15, 2); S(c, A(14, (i) => { const a = (i / 14) * TAU, r = i % 2 ? 66 : 50; return [385 + Math.cos(a) * r, 190 + Math.sin(a) * r]; }), gd, '#3c2508', 4); C(c, 385, 190, 24, '#0b3029', '#fff3c0', 4); C(c, 385, 190, 10 + 3 * wave(t, 2), '#aaffd8');
  P(c, [[300, 1030], [320, 978], [520, 978], [540, 1030]], gd, '#3c2508', 4); for (let i = 0; i < 5; i++) P(c, [[336 + i * 38, 1022], [355 + i * 38, 986], [374 + i * 38, 1022]], '#0b3029');
};

export const Z0054HarpAxon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
