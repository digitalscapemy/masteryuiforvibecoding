import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isyarat otak bertindan jadi bukit pasir: puncak garis bergerak. Teknik: garis generatif. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#4a2a5e', '#a8506a', '#f09a6a', '#ffd9a0'); C(c, 1380, 400, 118, '#fff0c8'); G(c, 1380, 400, 420, '#ffe0a0', 0.6); const N = 46; for (let j = 0; j < N; j++) { const d = j / (N - 1), y0 = 430 + Math.pow(d, 1.35) * 690, amp = 46 + 150 * d, p = A(150, (i) => { const u = i / 149, x = u * (W + 40) - 20, c1 = 0.28 + 0.3 * Math.sin(j * 0.23 + 1) + 0.02 * wave(t, 1, j * 0.05), e = Math.exp(-(((u - c1 - 0.14) / 0.2) ** 2)) + 0.55 * Math.exp(-(((u - 0.86 + 0.05 * Math.sin(j * 0.3)) / 0.13) ** 2)); const n = Math.sin(u * 34 - TAU * t * 2 + j * 0.5) * 0.34 + Math.sin(u * 61 + TAU * t * 3 + j * 1.3) * 0.2 + Math.sin(u * 103 - TAU * t * 4 + j * 2.1) * 0.1; return [x, y0 - amp * e * (0.66 + n * 0.8) - 5 * Math.sin(u * 20 + j)]; }); P(c, [[-20, H + 20], ...p, [W + 20, H + 20]], M(M('#8a3f6a', '#c9604a', d * 1.6), '#3a1a3e', Math.max(0, d * 1.9 - 0.9))); L(c, p, M('#ffd9a8', '#ff9f6a', d), 2 + 2.6 * d); const q = fr(t * 2 + j * 0.037), m = p[Math.floor(q * 149)]; if (j % 3 === 0) { G(c, m[0], m[1], 20 + 34 * d, '#fff3c8', 0.9 * Math.sin(q * Math.PI)); C(c, m[0], m[1], 3 + 4 * d, '#fff8e0'); } } GR(c, 0.07);
};

export const Z0069BrainwaveDunes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
