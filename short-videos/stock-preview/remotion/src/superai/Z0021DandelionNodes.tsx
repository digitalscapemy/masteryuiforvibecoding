import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga dandelion berbiji nod: biji terlepas ditiup angin. Teknik: siluet. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const rc = mulberry32(19), SD = A(64, () => { const a = rc() * TAU, d = Math.sqrt(rc()); return [Math.cos(a) * d, Math.sin(a) * d, rc()]; });
const GS = A(170, () => [rc() * 2000 - 40, 60 + rc() * 190, rc(), rc() * 60 - 30]);
const seed = (c: Ctx, s: number, k: string, g: string) => { L(c, [[0, 0], [0, -62 * s]], k, 2.6); for (let i = -4; i < 5; i++) { const a = -Math.PI / 2 + i * 0.27, x = Math.cos(a) * 42 * s, y = -62 * s + Math.sin(a) * 42 * s; L(c, [[0, -62 * s], [x, y]], k, 1.8); C(c, x, y, 3.4 * s, g); } C(c, 0, -62 * s, 4.5 * s, g); E(c, 0, 7 * s, 4 * s, 11 * s, 0, k); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#2c1a4f', '#6d2e6e', '#d1596a', '#ffa45c'); G(c, 1330, 800, 760, '#ffe09a', 0.8); C(c, 1330, 830, 128, '#fff0c0');
  for (let k = 0; k < 5; k++) { const x = fr(k / 5 + t) * 2700 - 400; E(c, x, 250 + k * 92, 330, 13, 0, '#ffd0a02e'); E(c, x + 120, 268 + k * 92, 210, 9, 0, '#ffd0a02e'); }
  for (let k = 0; k < 3; k++) P(c, [[-10, H], ...A(40, (i) => [i * 50, 890 + k * 44 + Math.sin(i * 0.21 + k * 2) * 34]), [W + 40, H]], ['#7a2f62', '#4d1f4e', '#271236'][k]);
  const D = (x: number, y: number, s: number, p: number) => { const sw = 26 * wave(t, 1, p), hx = x + sw, hy = y; c.beginPath(); c.moveTo(x - 50, 1100); c.quadraticCurveTo(x - 40, (1100 + y) / 2, hx, hy); c.strokeStyle = '#160a22'; c.lineWidth = 13 * s; c.stroke(); G(c, hx, hy, 260 * s, '#ffcf8a', 0.5); for (const q of SD) T(c, hx + q[0] * 24 * s, hy + q[1] * 24 * s, Math.atan2(q[1], q[0]) + Math.PI / 2 + 0.05 * wave(t, 2, q[2]), s * (1.1 + q[2] * 0.75), () => seed(c, 1, '#1d0d2acc', '#ffe7b8')); C(c, hx, hy, 29 * s, '#160a22'); };
  D(560, 430, 1.25, 0); D(250, 690, 0.8, 0.3);
  for (let i = 0; i < 34; i++) { const u = fr(t + i * 0.618), x = 600 + u * 1500, y = 430 - 300 * Math.pow(u, 0.8) * (0.3 + ((i * 37) % 100) / 90) + 190 * ((i * 53) % 100) / 100 * u + 34 * Math.sin(u * 9 + i); T(c, x, y, 0.55 + 0.4 * Math.sin(u * 7 + i), 0.9 * Math.min(1, u * 8) * (0.6 + (i % 5) * 0.14), () => seed(c, 1, '#2a1238', '#fff0cf')); }
  const nd = A(9, (i) => { const u = fr(t + i * 0.618); return [700 + i * 0 + u * 1400, 250 + (i * 61) % 380 + 20 * Math.sin(u * 8 + i), u]; }); nd.forEach((a, i) => nd.slice(i + 1).forEach((b) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 380) L(c, [a, b], `rgba(255,235,200,${(1 - d / 380) * 0.5 * Math.min(1, a[2] * 6, b[2] * 6, (1 - a[2]) * 6, (1 - b[2]) * 6)})`, 2.5); }));
  for (const g of GS) { const s = g[3] + 16 * wave(t, 2, g[0] / 1500 + g[2] * 0.1); c.beginPath(); c.moveTo(g[0] - 6, H); c.quadraticCurveTo(g[0], H - g[1] * 0.6, g[0] + s, H - g[1]); c.quadraticCurveTo(g[0] + 6, H - g[1] * 0.5, g[0] + 7, H); c.fillStyle = '#160a22'; c.fill(); }
};

export const Z0021DandelionNodes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
