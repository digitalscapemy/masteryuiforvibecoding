import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plasma dalam botol magnet: zarah berpilin ulang-alik antara cermin magnet. Teknik: canvas zarah. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0a0614', '#150a26', '#07040f'); const X = W / 2, Y = 590, LN = 700, rr = (u: number) => 62 + 178 * Math.pow(Math.cos((u * Math.PI) / 2), 1.5), xp = (u: number) => X + u * LN; G(c, X, Y, 620, '#8a3ad8', 0.34); for (let i = 0; i < 9; i++) G(c, xp(-0.8 + i * 0.2), Y, rr(-0.8 + i * 0.2) * 1.5, i % 2 ? '#ff8a3a' : '#c05aff', 0.16 + 0.07 * wave(t, 2, i / 9)); const fl = (v: number) => A(61, (i) => { const u = -1.25 + (i / 60) * 2.5; return [xp(u), Y + v * (Math.abs(u) < 1 ? rr(u) : 62 + (Math.abs(u) - 1) * 420) * 1.16]; }); for (let k = -4; k <= 4; k++) L(c, fl(k / 4), `rgba(140,120,255,${0.16 + 0.12 * os(t, 2, k / 9)})`, 3); const coil = (x: number, r: number, f: boolean) => { for (let m = 0; m < 4; m++) { const xx = x - 42 + m * 28; c.beginPath(); c.ellipse(xx, Y, r * 0.26, r, 0, f ? -Math.PI / 2 : Math.PI / 2, f ? Math.PI / 2 : Math.PI * 1.5); c.strokeStyle = '#1c0e08'; c.lineWidth = 31; c.stroke(); c.strokeStyle = M(f ? '#c8703a' : '#6a3418', '#ffd8a8', 0.45 * Math.pow(os(t, 4, m / 4), 3)); c.lineWidth = 23; c.stroke(); if (f) { c.strokeStyle = '#ffdcb866'; c.lineWidth = 5; c.stroke(); } } }; const CX = [-0.98, 0.98], r2 = 128; for (const u of CX) coil(xp(u), r2, false); for (const u of [-0.5, 0.5]) { c.beginPath(); c.ellipse(xp(u), Y, 66, 262, 0, Math.PI / 2, Math.PI * 1.5); c.strokeStyle = '#3f2a66'; c.lineWidth = 15; c.stroke(); } const pos = (i: number, tt: number, cyc: number): number[] => { const ph = fr(i * 0.618), u = 0.93 * Math.sin(TAU * (tt * cyc + ph)) * (0.72 + 0.28 * fr(i * 0.377)), g = TAU * (tt * (18 + (i % 3) * 4) + i * 0.37) + u * 9, q = rr(u) * (0.35 + 0.6 * fr(i * 0.271)); return [xp(u) + Math.cos(g) * q * 0.2, Y + Math.sin(g) * q, Math.cos(g)]; }; for (let i = 0; i < 46; i++) { const cyc = 1 + (i % 2), k = ['255,150,70', '200,110,255', '255,90,160', '130,170,255'][i % 4]; let pv = pos(i, t, cyc); for (let j = 1; j < 24; j++) { const q = pos(i, t - j * 0.0011, cyc), a = (1 - j / 24) * (q[2] > 0 ? 1 : 0.45); L(c, [pv, q].map((z) => [z[0], z[1]]), `rgba(${k},${a * 0.8})`, 6 * (1 - j / 26)); pv = q; } const h = pos(i, t, cyc); G(c, h[0], h[1], 30, '#ffe0c0', h[2] > 0 ? 0.9 : 0.4); C(c, h[0], h[1], h[2] > 0 ? 5 : 3.4, '#ffffff'); } for (const u of [-0.5, 0.5]) { c.beginPath(); c.ellipse(xp(u), Y, 66, 262, 0, -Math.PI / 2, Math.PI / 2); c.strokeStyle = '#7a5ac0'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#c8b0ff88'; c.lineWidth = 4; c.stroke(); } for (const u of CX) coil(xp(u), r2, true); GR(c, 0.06);
};

export const Z0192PlasmaBottle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
