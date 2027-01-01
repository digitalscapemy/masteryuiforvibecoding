import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Pita kertas bertitik melalui kepala pembaca: pita bergerak, lengan menaip titik. Teknik: flat mekanikal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const TP = A(20, (i) => ((i * 7 + (i * i) % 5) % 3 === 0 ? 1 : 0));

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffc93f', '#ffb52e'); for (let i = 0; i < 12; i++) P(c, [[i * 200 - 300, 0], [i * 200 - 220, 0], [i * 200 - 720, H], [i * 200 - 800, H]], '#ffffff14');
  const Y = 790, CW = 120, n = 10, s = t * n, k = Math.floor(s), f = s - k, mv = sm((f - 0.5) / 0.5), X = 960; R(c, 0, 905, W, 200, 0, '#e2553a'); R(c, 0, 905, W, 16, 0, '#b93e28');
  for (const x of [150, 1770]) { const a = -(k + mv) * 1.2566 * (x < 900 ? 1 : 1); C(c, x, 560, 150, '#7b2d22'); C(c, x, 560, 128, '#fff5dd', '#e8d3a5', 6); for (let i = 1; i < 6; i++) C(c, x, 560, 50 + i * 14, undefined, '#e8d3a5', 3); for (let i = 0; i < 5; i++) T(c, x, 560, a + i * 1.2566, 1, () => R(c, 16, -11, 104, 22, 10, '#c9452f')); C(c, x, 560, 30, '#7b2d22'); C(c, x, 560, 11, '#ffc93f'); }
  L(c, [[30, 560], [60, Y - 20], [80, Y + 0]], '#fff5dd', 10); R(c, -20, Y - 62, W + 40, 124, 0, '#fff8e6'); L(c, [[-20, Y + 62], [W + 20, Y + 62]], '#d9bd86', 8);
  for (let i = -10; i < 11; i++) { const id = (((i + k) % n) + n) % n, x = X + (i - mv) * CW, past = i < 0 || (i === 0 && f > 0.28); L(c, [[x - 60, Y - 62], [x - 60, Y + 62]], '#e5cfa0', 4); for (const y of [-48, 48]) C(c, x - 60, Y + y, 6, '#e2a92e'); const v = TP[id], w = past ? 1 - v : v, pop = i === 0 && f > 0.28 && f < 0.5 ? 1 + 0.35 * Math.sin(((f - 0.28) / 0.22) * Math.PI) : 1; if (w) C(c, x, Y, 30 * pop, past ? '#c9452f' : '#22335c'); else C(c, x, Y, 27 * pop, undefined, past ? '#c9452f' : '#22335c', 8); }
  const dn = Math.exp(-(((f - 0.28) / 0.1) ** 2)); R(c, X - 250, 180, 500, 330, 44, '#1d2b4f'); R(c, X - 250, 170, 500, 320, 44, '#2c4378'); R(c, X - 205, 212, 410, 132, 22, '#16213e');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 13; i++) { const on = (i * 5 + j * 3 + k * (j + 1) * 3) % 7 < 3 ? 1 : 0; C(c, X - 180 + i * 30, 236 + j * 28, 8, on ? ['#ffc93f', '#ff7a5a', '#8fe3d0', '#ffffff'][j] : '#2c4378'); }
  for (let i = 0; i < 3; i++) { R(c, X - 190 + i * 84, 376, 62, 62, 14, '#16213e'); R(c, X - 184 + i * 84, 382 + ((k + i) % 3 === 0 && f < 0.5 ? 6 : 0), 50, 46, 11, ['#ff7a5a', '#8fe3d0', '#ffc93f'][i]); } T(c, X + 132, 408, (k + mv) * 1.2566, 1, () => { P(c, A(20, (i) => { const r = i % 4 < 2 ? 54 : 41, a = (i / 20) * TAU; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#fff5dd'); C(c, 0, 0, 17, '#2c4378'); });
  R(c, X - 70, 486, 140, 56, 10, '#16213e'); R(c, X - 26, 530, 52, 90 + 82 * dn, 8, '#8fa3cf'); R(c, X - 42, 600 + 86 * dn, 84, 44, 12, '#ff7a5a'); P(c, [[X - 26, 642 + 86 * dn], [X + 26, 642 + 86 * dn], [X, 682 + 86 * dn]], '#c9452f'); R(c, X - 78, Y - 76, 156, 152, 20, undefined, '#1d2b4f', 12);
  for (const d of [-1, 1]) { R(c, X + d * 210 - 20, 486, 40, 380, 0, '#1d2b4f'); R(c, X + d * 210 - 46, 860, 92, 50, 10, '#16213e'); }
};

export const Z0031TuringTape: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
