import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan titik data dari satu titik: zarah memancar keluar tanpa henti. Teknik: canvas zarah. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const r1 = mulberry32(21), N = 2600;
const PT0 = A(N, () => { const a = r1() * TAU, e = Math.acos(2 * r1() - 1); return [a, Math.sin(e) * (0.25 + r1() * 0.75), r1(), 0.5 + r1() * 1.6, r1(), 1 + Math.floor(r1() * 2)]; });
const KL = ['#ffffff', '#ff5fc4', '#7a6bff', '#4fc3ff', '#ffb0e6'];

const draw = (c: Ctx, t: number) => {
  BG(c, '#050314'); const X = 960, Y = 540;
  c.fillStyle = RG(c, X, Y, 1150, '#4a1f86', '#1d0f55', '#0a0626', '#040211'); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 64; i++) { const a = (i / 64) * TAU, l = 520 + 420 * os(t, 1 + (i % 3), i * 0.29); c.fillStyle = RG(c, X, Y, l, '#ffffff55', '#ff6fd01c', '#7a6bff00'); c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, l, a, a + 0.035 + 0.03 * ((i * 7) % 5) / 5); c.fill(); }
  for (const p of PT0) {
    const u = fr(t * p[5] + p[2]), d = (q: number) => 26 + Math.pow(q, 2.3) * 1500 * p[1], a = p[0] + 0.35 * u, d0 = d(u), d1 = d(Math.max(0, u - 0.035)), al = Math.min(1, u * 9) * Math.min(1, (1 - u) * 6), s = p[3] * (0.6 + u * 3.2);
    c.globalAlpha = al; const ca = Math.cos(a), sa = Math.sin(a), k = KL[Math.floor(p[4] * 5)];
    L(c, [[X + ca * d1, Y + sa * d1], [X + ca * d0, Y + sa * d0]], k, s * 0.7);
    if (p[4] > 0.62) { c.fillStyle = k; c.fillRect(X + ca * d0 - s, Y + sa * d0 - s, s * 2, s * 2); }
  }
  c.globalAlpha = 1;
  for (let k = 0; k < 3; k++) { const u = fr(t * 1 + k / 3); C(c, X, Y, 40 + u * u * 1150, undefined, `rgba(190,170,255,${0.42 * (1 - u) * Math.min(1, u * 8)})`, 3 + u * 26); }
  G(c, X, Y, 330 + 40 * wave(t, 3), '#ff8fe0', 0.8); G(c, X, Y, 150 + 14 * wave(t, 3), '#ffffff', 1);
};

export const Z0003DataBigBang: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
