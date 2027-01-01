import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Organ paip yang memainkan tenaga: paip menyala dan naik ikut irama. Teknik: surreal gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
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
  BG(c, '#1d1040', '#3a1f6a', '#150b30'); const X = 960; for (let i = 0; i < 9; i++) { const x = X + (i - 4) * 240; R(c, x - 26, -20, 52, 900, 0, LG(c, x - 26, 0, x + 26, 0, '#2a1758', '#5a3a98', '#2a1758')); c.beginPath(); c.arc(x + 120, 210, 94, Math.PI, TAU); c.strokeStyle = '#4a2e88'; c.lineWidth = 16; c.stroke(); } G(c, X, 480, 900, '#8f5cff', 0.35); G(c, X, 250, 560, '#ffd28a', 0.22); const N = 31, mid = 15; for (let i = 0; i < N; i++) { const d = Math.abs(i - mid), x = X + (i - mid) * 50, e = Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 2 - d / 16)), 2) * 0.6 + 0.4 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (t * 3 + i * 0.37)), 2), grp = d < 4 ? 590 - d * 46 : d < 10 ? 380 + Math.abs(d - 7) * 44 : 450 - (d - 10) * 34, h = grp * (0.88 + 0.2 * e), yb = 820, yt = yb - h, w = 20; G(c, x, yt - 20, 110, '#ffe6a0', 0.75 * e); for (let k = 0; k < 3; k++) { const u = fr(t * 2 + k / 3 + i * 0.17); C(c, x + 9 * Math.sin(u * 9 + i), yt - 20 - u * 190, 5.5 * Math.sin(u * Math.PI) * (0.3 + e), M('#8fd0ff', '#ffe9a8', fr(i * 0.37))); } R(c, x - w, yt, w * 2, h - 70, 3, LG(c, x - w, 0, x + w, 0, M('#6a3f12', '#a8641e', e), M('#e0a038', '#ffdc7a', e), M('#fff0b0', '#ffffff', e), M('#c98a2a', '#ffc04a', e), M('#5a340e', '#9a5a1a', e)), '#2a1408', 2); E(c, x, yt, w, 6.5, 0, M('#3a200a', '#fff3c8', e), '#ffe9a8', 2.5); P(c, [[x - w, yb - 72], [x + w, yb - 72], [x + 7, yb + 14], [x - 7, yb + 14]], LG(c, x - w, 0, x + w, 0, '#6a3f12', '#f2c060', '#5a340e'), '#2a1408', 2); P(c, [[x - 11, yb - 104], [x + 11, yb - 104], [x, yb - 138]], M('#2a1408', '#ffb84a', e)); R(c, x - 13, yb - 104, 26, 13, 3, M('#1c0d05', '#fff0c0', e)); }
  for (const [x0, x1, y] of [[X - 800, X + 800, 690]]) { R(c, x0, y, x1 - x0, 24, 8, LG(c, 0, y, 0, y + 24, '#c98a3a', '#6a3f16'), '#2a1408', 3); } R(c, X - 830, 820, 1660, 54, 10, LG(c, 0, 820, 0, 874, '#8a5a2e', '#4a2c14'), '#1c0f06', 4); R(c, X - 780, 870, 1560, 230, 6, LG(c, 0, 870, 0, H, '#5f3a1e', '#2c190c')); for (let i = 0; i < 7; i++) { R(c, X - 740 + i * 214, 900, 186, 170, 8, '#4a2c16', '#8a5a2e', 4); S(c, A(8, (k) => { const a = (k / 8) * TAU, r = k % 2 ? 24 : 52; return [X - 647 + i * 214 + Math.cos(a) * r, 985 + Math.sin(a) * r]; }), M('#8a5a2e', '#ffd88a', os(t, 2, -Math.abs(i - 3) / 8) * 0.7)); } for (let i = 0; i < 5; i++) { const a = -0.5 + i * 0.25 + 0.05 * wave(t, 1, i * 0.2); c.fillStyle = LG(c, X, 1000, X + Math.sin(a) * 900, 100, '#ffe6a000', '#ffe6a01c', '#ffe6a000'); P(c, [[X + Math.sin(a) * 200, 820], [X + Math.sin(a - 0.06) * 1500, -60], [X + Math.sin(a + 0.06) * 1500, -60]], c.fillStyle); } GR(c, 0.08);
};

export const Z0170PowerOrgan: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
