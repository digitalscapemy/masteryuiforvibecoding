import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cip neuromorf dengan teras berdetik: kilat merebak antara teras. Teknik: grid jubin. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rL = mulberry32(97), SPE = A(26, () => [Math.floor(rL() * 16), Math.floor(rL() * 9), rL(), rL()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c0c0f'); const Z = 120; for (let i = 0; i < 17; i++) { L(c, [[i * Z, 0], [i * Z, H]], '#26262d', 9); for (let k = 0; k < 3; k++) { const u = fr(k / 3 + t * (i % 2 ? 2 : -2) + i * 0.17); C(c, i * Z, u * H, 3.4, '#ff6a5a99'); } } for (let j = 0; j < 10; j++) { L(c, [[0, j * Z], [W, j * Z]], '#26262d', 9); for (let k = 0; k < 4; k++) { const u = fr(k / 4 + t * (j % 2 ? 1 : -1) + j * 0.23); C(c, u * W, j * Z, 3.4, '#ff6a5a99'); } } for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { let g = 0; for (const s of SPE) { const u = fr(t * 2 + s[2]), d = Math.hypot(i - s[0], j - s[1]), q = u * 7 - d; g += q > 0 ? Math.exp(-q * 2.6) * Math.exp(-d * 0.55) : 0; } g = cl(g); const x = i * Z + 60, y = j * Z + 60; R(c, x - 46, y - 40, 92, 92, 9, '#000000aa'); R(c, x - 46, y - 46, 92, 92, 9, LG(c, x - 46, y - 46, x + 46, y + 46, M('#32323c', '#ff5a44', g), M('#1c1c22', '#a81e1a', g)), M('#4a4a56', '#ffb8a8', g), 2.5); if (g > 0.25) G(c, x, y, 130, '#ff4a3a', 0.4 * g); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const h = ((i * 7 + j * 5 + a * 3 + b * 11) % 10) / 10, l = cl(g * 1.6 - h * 0.7) + 0.16 * Math.pow(os(t, 2, h), 8); R(c, x - 33 + a * 17.5, y - 33 + b * 17.5, 13, 13, 3, M('#4a4a56', '#fff0e8', cl(l))); } for (let k = 0; k < 4; k++) { const a = (k * TAU) / 4; R(c, x + Math.cos(a) * 52 - 5, y + Math.sin(a) * 52 - 5, 10, 10, 2, M('#5f5f6c', '#ffb8a8', g)); } } for (const s of SPE) { const u = fr(t * 2 + s[2]), x = s[0] * Z + 60, y = s[1] * Z + 60, r = u * 420, e = Math.pow(1 - u, 2.2); if (u < 0.6) P(c, [[x, y - r], [x + r, y], [x, y + r], [x - r, y]], undefined, `rgba(255,120,100,${e * 0.5})`, 5); }
};

export const Z0136SpikingCores: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
