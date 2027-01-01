import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Watak sel saraf tanah liat: dendrit melambai, mata kelip, melantun. Teknik: claymation. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffe8d6', '#ffd3ba'); G(c, 960, 420, 900, '#fff8ee', 0.9); E(c, 760, 900, 620, 120, 0, '#a8e6cf'); E(c, 760, 888, 620, 116, 0, '#c4f2df'); const b = Math.abs(wave(t, 2)), sq = 1 - 0.13 * Math.exp(-b * 7), jy = -96 * b, X = 720, Y = 600; E(c, X, 872, 190 * (1 - 0.35 * b), 30 * (1 - 0.35 * b), 0, '#5fae9066');
  c.save(); c.translate(X, 860); c.scale(1 / Math.sqrt(sq), sq); c.translate(-X, -860 + jy); const limb = (x0: number, y0: number, a: number, l: number, w: number, ph: number, k: string[]) => { const p = A(18, (i) => { const u = i / 17, h = a + 0.5 * Math.sin(u * 3 - TAU * t * 2 + ph) * u; return [x0 + Math.cos(h) * l * u, y0 + Math.sin(h) * l * u]; }), e = p[17], h = Math.atan2(e[1] - p[14][1], e[0] - p[14][0]); for (const s of [-1, 0, 1]) { const q = [e[0] + Math.cos(h + s * 0.7) * 52, e[1] + Math.sin(h + s * 0.7) * 52]; L(c, [e, q], k[1], w * 0.62); L(c, [[e[0] - 2, e[1] - 4], [q[0] - 2, q[1] - 4]], k[0], w * 0.34); C(c, q[0], q[1], w * 0.52, RG(c, q[0] - 5, q[1] - 6, w * 0.8, '#fff3c8', '#ffc93c', '#e09a1e')); } for (let i = 0; i < 17; i++) L(c, [p[i], p[i + 1]], k[1], w * (1.35 - i * 0.03)); for (let i = 0; i < 17; i++) L(c, [[p[i][0] - 3, p[i][1] - w * 0.2], [p[i + 1][0] - 3, p[i + 1][1] - w * 0.2]], k[0], w * (0.7 - i * 0.016)); };
  const k = ['#c9a0ff', '#8a5cd8']; limb(X - 100, Y - 90, -2.5, 190, 34, 0, k); limb(X - 40, Y - 130, -1.9, 190, 32, 1.4, k); limb(X + 50, Y - 130, -1.2, 190, 32, 2.6, k); limb(X + 110, Y - 90, -0.55, 200, 34, 3.8, k);
  const ax = A(26, (i) => { const u = i / 25; return [X + 120 + u * 470, Y + 70 + 90 * u * u + 30 * Math.sin(u * 6 - TAU * t * 2) * u]; }); L(c, ax, '#8a5cd8', 26); for (let i = 0; i < 4; i++) { const s = ax.slice(3 + i * 5, 7 + i * 5); L(c, s, '#3fa88a', 56); L(c, s, '#7fdcc0', 46); L(c, s.map((q) => [q[0] - 2, q[1] - 11]), '#d0fff0', 12); } const ae = ax[25]; for (const s of [-0.7, 0, 0.7]) { const q = [ae[0] + Math.cos(s) * 66, ae[1] + Math.sin(s) * 66]; L(c, [ae, q], '#8a5cd8', 20); C(c, q[0], q[1], 20, RG(c, q[0] - 6, q[1] - 7, 28, '#ffe0ea', '#ff8fb0', '#d85c84')); }
  for (const d of [-1, 1]) { R(c, X + d * 66 - 24, Y + 130, 48, 120, 24, '#8a5cd8'); E(c, X + d * 72, Y + 248, 50, 24, 0, RG(c, X + d * 72 - 10, Y + 238, 60, '#c9a0ff', '#8a5cd8')); } S(c, A(18, (i) => { const a = (i / 18) * TAU, r = 186 * (1 + 0.035 * Math.sin(a * 5 + 1)); return [X + Math.cos(a) * r, Y + 20 + Math.sin(a) * r * 0.95]; }), RG(c, X - 70, Y - 70, 330, '#efdcff', '#c49aff', '#9a68e6', '#6f42b8')); E(c, X - 76, Y - 96, 54, 24, -0.6, '#ffffff77');
  const bk = Math.max(pulse(t, 0.15, 0.013), pulse(t, 0.62, 0.013), pulse(t, 0.67, 0.013)); for (const d of [-1, 1]) { E(c, X + d * 66, Y + 6, 30, 36 * (1 - 0.92 * bk), 0, '#2a1746'); if (bk < 0.5) { C(c, X + d * 66 - 9 + 5 * wave(t, 1), Y - 8, 11, '#ffffff'); C(c, X + d * 66 + 10, Y + 16, 5, '#ffffffaa'); } E(c, X + d * 118, Y + 54, 28, 17, 0, '#ff8fb088'); } c.beginPath(); c.arc(X, Y + 46, 36, 0.15, Math.PI - 0.15); c.closePath(); FS(c, '#5a1f4a'); c.save(); c.clip(); E(c, X, Y + 84, 26, 16, 0, '#ff7f9f'); c.restore(); c.restore();
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i * 0.618), a = -2.9 + i * 0.33; P(c, A(8, (m) => { const r = (m % 2 ? 7 : 22) * Math.sin(u * Math.PI), h = m * 0.785 + u * 2; return [X + Math.cos(a) * (330 + u * 120) + Math.cos(h) * r, Y - 60 + Math.sin(a) * (330 + u * 120) + Math.sin(h) * r]; }), ['#ffc93c', '#ff8fb0', '#7fdcc0'][i % 3]); } GR(c, 0.06);
};

export const Z0085ClayNeuron: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
