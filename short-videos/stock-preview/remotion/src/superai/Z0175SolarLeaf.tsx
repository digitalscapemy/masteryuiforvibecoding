import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Daun dengan sel suria antara urat: cahaya menyapu, elektron turun tangkai. Teknik: botani hibrid. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#bfe4f4', '#e9f6ee', '#d4ecc4'); G(c, 1650, 120, 760, '#fff6c8', 0.9); for (let i = 0; i < 14; i++) { const x = (i * 397) % W, y = (i * 263) % H; G(c, x + 20 * wave(t, 1, i * 0.1), y, 90 + (i * 53) % 130, i % 2 ? '#8fd08a' : '#ffffff', 0.28); } const BX = 190, BY = 980, AN = -0.56 + 0.022 * wave(t, 1), LN = 1230; T(c, BX, BY, AN, 1, () => { const hw = (u: number) => 300 * Math.pow(Math.sin(Math.pow(u, 0.78) * Math.PI), 0.82), mid = (u: number) => -34 * Math.sin(u * 3.1), X = (u: number) => 120 + u * LN, ol = [...A(50, (i) => [X(i / 49), mid(i / 49) - hw(i / 49)]), ...A(50, (i) => [X(1 - i / 49), mid(1 - i / 49) + hw(1 - i / 49)])]; c.save(); c.translate(26, 44); P(c, ol, '#3f7a4a33'); c.restore(); L(c, A(12, (i) => [-200 + i * 30, 30 - i * 2.7]), '#4f8a3a', 32); L(c, A(12, (i) => [-200 + i * 30, 24 - i * 2.7]), '#8fc86a', 12); P(c, ol, LG(c, 300, -300, 800, 300, '#8fd06a', '#4fa850', '#2f8048'), '#2f7040', 6); c.save(); c.beginPath(); ol.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.clip(); const sw = fr(t) * 2000 - 300, N = 11; for (const d of [-1, 1]) for (let i = 0; i < N; i++) { const u0 = 0.03 + i * 0.083, sl = 0.17, E1 = (u: number, v: number) => { const uu = Math.min(0.999, u + sl * v); return [X(uu), mid(uu) * (1 - v * 0.3) + d * v * 318]; }; const q = [E1(u0 + 0.011, 0.06), E1(u0 + 0.072, 0.06), E1(u0 + 0.072, 0.97), E1(u0 + 0.011, 0.97)]; P(c, q, LG(c, q[0][0], q[0][1], q[2][0], q[2][1], '#1f4a8f', '#2f6ac8', '#173a78'), '#bfe8a8', 3); for (let k = 1; k < 8; k++) { const v = 0.06 + 0.114 * k; L(c, [E1(u0 + 0.011, v), E1(u0 + 0.072, v)], '#9fd0ff88', 2); } for (const o of [0.031, 0.052]) L(c, [E1(u0 + o, 0.06), E1(u0 + o, 0.97)], '#dff0ff99', 2.4); for (let k = 0; k < 8; k++) { const m = E1(u0 + 0.041, 0.117 + k * 0.114), g = Math.exp(-(((m[0] + m[1] * 0.4 - sw) / 130) ** 2)); if (g > 0.02) P(c, [E1(u0 + 0.011, 0.06 + k * 0.114), E1(u0 + 0.072, 0.06 + k * 0.114), E1(u0 + 0.072, 0.174 + k * 0.114), E1(u0 + 0.011, 0.174 + k * 0.114)], `rgba(255,250,200,${0.72 * g})`); } const vn = A(12, (k) => E1(u0, k / 11)); L(c, vn, '#a8e080', 7); L(c, vn, '#e4f8c0', 2.5); for (let k = 0; k < 2; k++) { const w = fr(t * 2 + k / 2 + i * 0.37), m = E1(u0, 1 - w); G(c, m[0], m[1], 26, '#fff6a0', 0.9 * Math.sin(w * Math.PI)); C(c, m[0], m[1], 5.5 * Math.sin(w * Math.PI), '#ffffff'); } } c.restore(); const mr = A(40, (i) => [X(i / 39), mid(i / 39)]); mr.forEach((p, i) => { if (i < 39) L(c, [p, mr[i + 1]], '#a8e080', 22 * (1 - i / 42) + 3); }); for (let k = 0; k < 14; k++) { const u = fr(1 - fr(t * 2 + k / 14)), x = -200 + u * (LN + 300), y = x > 120 ? mid((x - 120) / LN) : 30 - ((x + 200) / 30) * 2.7; G(c, x, y, 34, '#fff08a', 0.95 * Math.sin(u * Math.PI)); C(c, x, y, 7 * Math.sin(u * Math.PI), '#ffffff'); } }); for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618); G(c, 300 + (i * 173) % 1500 + 30 * Math.sin(u * 7 + i), 1000 - u * 900, 14 + (i % 3) * 6, '#fff9d0', 0.8 * Math.sin(u * Math.PI)); } GR(c, 0.06);
};

export const Z0175SolarLeaf: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
