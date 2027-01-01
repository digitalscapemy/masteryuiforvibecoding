import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gegelung tesla memancar arka: arka bercabang berubah. Teknik: canvas kilat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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
  BG(c, '#07050f', '#130c26', '#0a0716'); G(c, 480, 380, 900, '#6a3ad8', 0.45); for (let i = 0; i < 12; i++) R(c, i * 166, 0, 4, 860, 0, '#ffffff08'); c.fillStyle = LG(c, 0, 860, 0, H, '#2a1c48', '#0c0818'); c.fillRect(0, 860, W, 220); L(c, [[0, 861], [W, 861]], '#6a4ac0', 3); const X = 480, TY = 380; E(c, X, 880, 430, 46, 0, '#8f5cff33'); const bolt = (x0: number, y0: number, x1: number, y1: number, s: number, am: number, w: number, a: number, dep = 0) => { const N = [30, 12, 7][dep], dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, pts = A(N + 1, (i) => { const u = i / N, e = Math.sin(u * Math.PI) ** 0.7; const n = Math.sin(i * 0.9 + s * 7 + TAU * t * 3) * 0.5 + Math.sin(i * 2.3 + s * 3 - TAU * t * 5) * 0.34 + Math.sin(i * 4.7 + s * 11 + TAU * t * 8) * 0.22 + (i % 2 ? 0.13 : -0.13) * Math.sin(s * 5 + TAU * t * 11 + i); return [x0 + dx * u + nx * n * am * e, y0 + dy * u + ny * n * am * e]; }); for (const [m, k, al] of [[9, '120,70,255', 0.1], [4, '160,110,255', 0.28], [1.5, '215,190,255', 0.75], [0.6, '255,255,255', 1]] as const) L(c, pts, `rgba(${k},${al * a})`, w * m); if (dep < 2) for (let b = 0; b < 3; b++) { const i = Math.round(N * (0.28 + b * 0.24)), p = pts[i], an = Math.atan2(dy, dx) + (b % 2 ? 1 : -1) * (0.55 + 0.25 * Math.sin(s * 3 + b + TAU * t * 2)), ll = l * (0.3 - dep * 0.08) * (0.75 + 0.25 * Math.sin(s + b * 2 + TAU * t * 3)); bolt(p[0], p[1], p[0] + Math.cos(an) * ll, p[1] + Math.sin(an) * ll, s * 1.7 + b + 1, am * 0.45, w * 0.55, a * 0.75, dep + 1); } return pts[N]; };
  const rod = [1640, 560]; R(c, rod[0] - 9, rod[1], 18, 310, 4, LG(c, rod[0] - 9, 0, rod[0] + 9, 0, '#4a3a6a', '#c9b8f0', '#3a2c58')); R(c, rod[0] - 70, 852, 140, 30, 8, '#2c2048', '#6a4ac0', 3); C(c, rod[0], rod[1], 26, RG(c, rod[0] - 8, rod[1] - 8, 30, '#ffffff', '#b8a0f0', '#4a3a78')); const A1 = [[rod[0], rod[1], 0.3, 1, 0], [1180, 90, 1.7, 0.9, 0.3], [1060, 860, 2.9, 0.85, 0.62], [120, 40, 4.1, 0.85, 0.15], [20, 640, 5.3, 0.8, 0.8], [820, 20, 6.1, 0.7, 0.5]]; for (const [x, y, s, a, p] of A1) { const g = 0.3 + 0.7 * Math.pow(os(t, 3, p), 1.5), an = Math.atan2(y - TY, x - X), ex = x + (s === 0.3 ? 0 : 60 * wave(t, 1, p)), sx = X + Math.cos(an) * 196, sy = TY + Math.sin(an) * 62; bolt(sx, sy, ex, y, s, 92, 3.4, a * g); G(c, ex, y, 120, '#c8a8ff', 0.8 * a * g); } for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU + 0.3, g = Math.pow(os(t, 4, k * 0.37), 2); bolt(X + Math.cos(a) * 190, TY + Math.sin(a) * 58, X + Math.cos(a) * (270 + 60 * g), TY + Math.sin(a) * (160 + 50 * g), k * 2.1 + 9, 22, 1.6, g, 1); }
  R(c, X - 240, 800, 480, 70, 10, LG(c, X - 240, 0, X + 240, 0, '#2c1f14', '#7a5636', '#2c1f14'), '#120c08', 4); for (let i = 0; i < 6; i++) { E(c, X, 790 - i * 13, 210 - i * 15, 34 - i * 2, 0, undefined, '#3a1c0c', 15); E(c, X, 790 - i * 13, 210 - i * 15, 34 - i * 2, 0, undefined, M('#b8642a', '#ffd8a8', Math.pow(os(t, 6, i / 6), 3)), 9); } R(c, X - 62, TY + 50, 124, 380, 8, LG(c, X - 62, 0, X + 62, 0, '#5a2c12', '#e89a5c', '#ffd8a8', '#b8642a', '#4a220c'), '#1c0e06', 3); for (let i = 0; i < 62; i++) { const y = TY + 60 + i * 6; L(c, [[X - 61, y], [X, y + 5], [X + 61, y]], '#3a1a0a88', 2); } const gy = TY + 420 - fr(t * 3) * 360; for (let k = 0; k < 2; k++) { const y = TY + 420 - fr(t * 3 + k / 2) * 360; G(c, X, y, 120, '#c8a8ff', 0.5 * Math.sin(((TY + 420 - y) / 360) * Math.PI)); } void gy; E(c, X, TY, 210, 66, 0, LG(c, 0, TY - 66, 0, TY + 66, '#f0e8ff', '#a89ac8', '#4a3f68', '#8f7cc0'), '#1c1430', 4); E(c, X, TY - 12, 128, 22, 0, LG(c, 0, TY - 34, 0, TY + 10, '#5a4c80', '#c8bce8')); E(c, X - 60, TY - 40, 90, 9, -0.06, '#ffffffbb'); G(c, X, TY, 330, '#a078ff', 0.35 + 0.2 * os(t, 3)); GR(c, 0.05);
};

export const Z0179TeslaArcs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
