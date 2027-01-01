import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bonsai dengan dahan seperti dendrit: cahaya memanjat, daun gugur. Teknik: dakwat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
type Tb = {p: number[][]; w: number; n: number}; const rv = mulberry32(36), TBR: Tb[] = []; const gb = (x: number, y: number, a: number, l: number, w: number, n: number) => { const p = [[x, y]]; for (let i = 0; i < 6; i++) { a += (rv() - 0.5) * 0.5; x += (Math.cos(a) * l) / 6; y += (Math.sin(a) * l) / 6; p.push([x, y]); } TBR.push({p, w, n}); if (n) { const k = rv() < 0.3 ? 3 : 2; for (let i = 0; i < k; i++) gb(x, y, mx(a, -Math.PI / 2, 0.1) + (i - (k - 1) / 2) * (0.8 + rv() * 0.4), l * (0.68 + rv() * 0.16), w * 0.62, n - 1); } }; gb(1290, 795, -1.95, 190, 54, 0); { const e = TBR[0].p[6]; gb(e[0], e[1], -2.75, 190, 22, 4); gb(e[0], e[1], -1.25, 190, 32, 4); gb((1290 + e[0]) / 2 + 6, (795 + e[1]) / 2, -0.35, 170, 17, 4); } const TIP = TBR.filter((b) => b.n === 0 && b.w < 20);

const draw = (c: Ctx, t: number) => {
  BG(c, '#f3ead8', '#e9dcc2'); G(c, 700, 400, 1000, '#fbf6ea', 0.8); C(c, 1450, 330, 230, '#d9482f'); G(c, 1450, 330, 330, '#e8765a', 0.2); for (let k = 0; k < 2; k++) P(c, [[-20, H], ...A(40, (i) => [i * 50, 830 + k * 60 - 90 * Math.exp(-(((i - 9 - k * 9) / 6) ** 2)) - 14 * Math.sin(i * 0.7)]), [W, H]], LG(c, 0, 720, 0, H, k ? '#8a867c44' : '#8a867c2a', '#8a867c00'));
  const sw = (x: number, y: number) => { const h = Math.max(0, 800 - y) / 800; return [x + 16 * h * wave(t, 1) + 5 * h * wave(t, 3, x / 900), y]; }; for (const b of TBR) { const p = b.p.map((q) => sw(q[0], q[1])); L(c, p, '#1c1a1833', b.w * 1.3 + 4); L(c, p, '#1c1a18', Math.max(2.4, b.w)); if (b.w > 10) L(c, p.map((q) => [q[0] - b.w * 0.2, q[1]]), '#6b645a66', b.w * 0.2); }
  TBR.forEach((b, i) => { const ph = (4 - b.n) * 0.13 + 0.05, u = fr(t * 2 - (b.w > 40 ? 0 : ph)) * 3.2; if (u < 1) { const p = b.p.map((q) => sw(q[0], q[1])), m = DP(p, u), g = Math.sin(u * Math.PI); G(c, m[0], m[1], 24 + b.w * 1.1, '#ffb13a', 0.9 * g); C(c, m[0], m[1], (3 + b.w * 0.16) * g, '#fff3c8'); } void i; });
  TIP.forEach((b, i) => { const e = b.p[6], q = sw(e[0], e[1]), r = mulberry32(i + 3); for (let k = 0; k < 5; k++) { const a = r() * TAU, d = r() * 30, s = 0.55 + r() * 0.5; T(c, q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d, a + 0.25 * wave(t, 2, r()), s, () => Q(c, 'M0 0C6 -14 22 -16 32 0C22 14 6 12 0 0Z', ['#c83c28', '#a82c20', '#e0653c', '#8a2018'][k % 4])); } });
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = 1000 + (i * 97) % 620 - u * 320 + 50 * Math.sin(u * 8 + i), y = 330 + u * 620; T(c, x, y, u * 9 + i, 0.8 * Math.min(1, u * 8, (1 - u) * 8), () => Q(c, 'M0 0C6 -14 22 -16 32 0C22 14 6 12 0 0Z', i % 2 ? '#c83c28' : '#e0653c')); }
  E(c, 1290, 960, 300, 24, 0, '#1c1a1833'); Q(c, 'M1060 800H1520L1484 918C1480 934 1100 934 1096 918Z', LG(c, 1060, 0, 1520, 0, '#2f4a52', '#5a8088', '#22363c'), '#16242a', 5); R(c, 1040, 784, 500, 30, 10, '#3f626a', '#16242a', 5); for (const x of [1130, 1450]) R(c, x - 28, 922, 56, 24, 5, '#22363c', '#16242a', 4); E(c, 1290, 786, 220, 22, 0, '#5f7a45'); for (let i = 0; i < 40; i++) C(c, 1090 + i * 10.3, 780 + (i % 3) * 5, 9, i % 2 ? '#6f8a50' : '#4f6a3a'); GR(c, 0.12);
};

export const Z0075NeuronBonsai: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
