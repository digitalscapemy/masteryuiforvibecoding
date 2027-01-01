import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Titisan timah dipancar laser jadi plasma: titisan jatuh sebaris, kilat bulat. Teknik: fotografi kelajuan tinggi. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const rI = mulberry32(77), EJ = A(150, () => [rI() * TAU, 0.3 + rI() * 0.9, rI(), 1.5 + rI() * 4]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#050914', '#0a1222', '#04070f'); const X = 1180, Y = 560, n = 6, u = fr(t * n + 0.35), GAP = 210; G(c, X, Y, 1000, '#2a4a8f', 0.25); for (let i = 0; i < 40; i++) C(c, (i * 331) % W, (i * 197) % H, 1.2, '#8fb0ff44'); L(c, [[X, -10], [X, 70]], '#5a6880', 60); L(c, [[X - 12, -10], [X - 12, 70]], '#c9d6ea', 8); P(c, [[X - 30, 70], [X + 30, 70], [X + 9, 116], [X - 9, 116]], '#8f9db5');
  const fl = Math.exp(-u * 7); const lz = Math.exp(-(((u - 0.985) / 0.02) ** 2)) + Math.exp(-((u / 0.03) ** 2)); for (const [w, a] of [[90, 0.1], [44, 0.2], [18, 0.5], [6, 1]] as const) L(c, [[-20, Y], [X - 18, Y]], `rgba(255,90,70,${a * lz})`, w); for (let k = 0; k < 4; k++) { const y = Y - GAP * (k + 1 - u) * 1; if (y < 110) continue; const sq = 1 + 0.06 * Math.sin(u * TAU * 2 + k); T(c, X, y, 0, 1, () => { E(c, 0, 0, 25 * sq, 25 / sq, 0, RG(c, -8, -9, 36, '#ffffff', '#c9d8f0', '#5a6c8c', '#1f2a40')); E(c, -9, -10, 7, 5, -0.5, '#ffffff'); }); L(c, [[X, y - 34], [X, y - 80]], '#8fb0e022', 18); }
  if (u < 1) { const r = 40 + u * 560, al = Math.pow(1 - u, 1.4); for (let k = 0; k < 3; k++) C(c, X, Y, r * (1 - k * 0.13), undefined, `rgba(${k ? '150,190,255' : '255,255,255'},${al * (0.7 - k * 0.2)})`, 14 * (1 - u) + 1); G(c, X, Y, 560 * (0.5 + 0.6 * u), '#7fa8ff', 0.75 * fl); G(c, X, Y, 300 * (0.5 + u), '#ff9fd0', 0.8 * fl); G(c, X, Y, 190, '#ffffff', fl); for (const e of EJ) { const q = 1 - Math.pow(1 - u, 2.2), d = (e[1] * 420 + 20) * q, x = X + Math.cos(e[0]) * d * 1.12 + 40 * q, y = Y + Math.sin(e[0]) * d, d2 = Math.max(0, d - 46 * (1 - u)), a = Math.pow(1 - u, 0.9); L(c, [[X + Math.cos(e[0]) * d2 * 1.12 + 40 * q, Y + Math.sin(e[0]) * d2], [x, y]], M('#8fb8ff', '#fff0c8', e[2]) + Math.round(a * 230).toString(16).padStart(2, '0'), e[3] * (1 - u * 0.6)); C(c, x, y, e[3] * 1.1 * (1 - u), '#ffffff'); } const dk = cl(u * 2.4); S(c, A(26, (i) => { const a = (i / 26) * TAU; return [X + 20 * dk + Math.cos(a) * (12 + 46 * dk), Y + Math.sin(a) * (30 + 170 * dk) * (1 + 0.06 * Math.sin(i * 2.7))]; }), `rgba(190,214,255,${0.5 * (1 - dk)})`); }
  const cr = [[1690, 130], [1770, 560], [1690, 990]]; c.beginPath(); c.moveTo(cr[0][0], cr[0][1]); c.quadraticCurveTo(1800, 560, cr[2][0], cr[2][1]); c.strokeStyle = '#2c3a58'; c.lineWidth = 40; c.stroke(); c.strokeStyle = M('#5a6f9a', '#dfe9ff', fl); c.lineWidth = 9; c.stroke();
};

export const Z0111TinDroplets: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
