import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Pokok jam bercabang H: denyut tiba serentak di semua hujung. Teknik: fraktal generatif. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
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
const HT: {a: number[]; b: number[]; d: number; l: number; n: number}[] = []; const ht1 = (x: number, y: number, l: number, h: boolean, n: number, d: number) => { for (const s of [-1, 1]) { const e = h ? [x + s * l, y] : [x, y + s * l]; HT.push({a: [x, y], b: e, d, l, n}); if (n < 9) ht1(e[0], e[1], h ? l * 0.5625 : l * 0.8889, !h, n + 1, d + l); } }; ht1(960, 540, 480, true, 0, 0); const DM = Math.max(...HT.map((h) => h.d + h.l));

const draw = (c: Ctx, t: number) => {
  BG(c, '#053327', '#07443a', '#032620'); G(c, 960, 540, 1100, '#1fa07a', 0.35); const F = (d: number, u: number) => Math.exp(-(((d - u) / 0.045) ** 2)), U = [fr(t * 2), fr(t * 2 + 0.5)].map((u) => u * 1.5), g1 = (d: number) => Math.max(F(d, U[0]), F(d, U[1])); for (const s of [...HT].reverse()) { const w = 15 * Math.pow(0.74, s.n); L(c, [[s.a[0] + 3, s.a[1] + 5], [s.b[0] + 3, s.b[1] + 5]], '#01140f77', w + 2); L(c, [s.a, s.b], '#8a6a24', w + 1.5); L(c, [s.a, s.b], '#d9b04a', w * 0.6 + 0.6); } for (const s of HT) { const w = 15 * Math.pow(0.74, s.n), m = 8; for (let i = 0; i < m; i++) { const u = (i + 0.5) / m, g = g1((s.d + s.l * u) / DM); if (g < 0.04) continue; const p = [mx(s.a[0], s.b[0], i / m), mx(s.a[1], s.b[1], i / m)], q = [mx(s.a[0], s.b[0], (i + 1) / m), mx(s.a[1], s.b[1], (i + 1) / m)]; L(c, [p, q], `rgba(255,236,160,${0.25 * g})`, w * 3.6 + 6); L(c, [p, q], `rgba(255,252,225,${g})`, w * 0.8 + 1.5); } } const tg = Math.max(...U.map((u) => (u > 0.97 ? Math.exp(-(u - 0.97) * 9) : Math.exp(-(((u - 0.97) / 0.03) ** 2))))); for (const s of HT) if (s.n === 9) { R(c, s.b[0] - 6, s.b[1] - 6, 12, 12, 2, M('#1f6a54', '#fff6c8', tg), '#d9b04a', 1.5); } if (tg > 0.05) for (let i = 0; i < 32; i++) for (let j = 0; j < 18; j++) if ((i + j) % 2) G(c, 30 + i * 60, 30 + j * 60, 70, '#ffe08a', 0.16 * tg); for (let k = 0; k < 2; k++) { const e = Math.exp(-((Math.min(U[k], 1.5 - U[k]) / 0.06) ** 2)); G(c, 960, 540, 260, '#fff0b0', 0.9 * e); } C(c, 960, 540, 30, '#d9b04a', '#053327', 5); C(c, 960, 540, 15, '#fffbe6');
};

export const Z0121ClockTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
