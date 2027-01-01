import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Memori bertingkat dengan lif data: lif kecil naik turun antara tingkat. Teknik: keratan rentas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fdf1de', '#f7e0c0'); C(c, 1560, 260, 150, '#ffd98a'); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2500 - 290; R(c, x, 120 + (i * 97) % 330, 260, 40, 20, '#ffffffbb'); R(c, x + 60, 96 + (i * 97) % 330, 130, 50, 25, '#ffffffbb'); } const X0 = 250, WW = 900, FH = 98, NF = 8, Y0 = 950; R(c, 0, Y0 + 20, W, 200, 0, '#2c4f7c'); for (let i = 0; i < 30; i++) R(c, i * 66, Y0 + 40, 40, 9, 4, '#4a78b0'); R(c, X0 - 70, Y0 - 30, WW + 140, 60, 12, '#1f3a5e'); const KF = [['#4f8fd0', '#3a74b4'], ['#f6a04a', '#dc8430']]; for (let f = 0; f < NF; f++) { const y = Y0 - 30 - (f + 1) * FH; R(c, X0, y, WW, FH - 12, 8, '#fffaf0', '#1f3a5e', 6); R(c, X0, y, WW, 18, 6, KF[f % 2][0], '#1f3a5e', 4); for (let i = 0; i < 12; i++) { const x = X0 + 30 + i * 72; if ([2, 5, 8].includes(i)) continue; const on = os(t, 2, fr(i * 0.31 + f * 0.47)); R(c, x, y + 32, 52, 42, 6, M('#d8e4f0', KF[(f + i) % 2][0], on)); R(c, x + 9, y + 42, 34 * (0.4 + 0.6 * on), 7, 3, '#ffffffcc'); R(c, x + 9, y + 56, 22, 7, 3, '#ffffffaa'); } for (let i = 0; i < 9; i++) C(c, X0 + 60 + i * 98, y + FH - 6, 9, '#8fa0b8', '#1f3a5e', 3); }
  for (let e = 0; e < 3; e++) { const x = X0 + 30 + [2, 5, 8][e] * 72 - 8, top = Y0 - 30 - NF * FH; R(c, x, top - 16, 68, NF * FH + 16, 6, '#1f3a5ee6'); L(c, [[x + 34, top], [x + 34, Y0 - 30]], '#4a6a94', 4); const SEQ = [[0, 5, 2, 7, 0], [6, 1, 4, 0, 6], [3, 7, 1, 5, 3]][e], s = fr(t) * 4, k = Math.floor(s), m = mx(SEQ[k], SEQ[k + 1], sm(((s - k) - 0.22) / 0.72)), y = Y0 - 30 - (m + 1) * FH + 6, mv = sm(((s - k) - 0.22) * 9), dr = Math.sin(cl((s - k) / 0.21) * Math.PI) * 24; void mv; L(c, [[x + 34, top], [x + 34, y]], '#dfe8f4', 4); R(c, x + 4, y, 60, 78, 8, '#ffe08a', '#1f3a5e', 5); R(c, x + 12, y + 40, 20, 26, 4, KF[(k + e) % 2][0], '#1f3a5e', 3); R(c, x + 36, y + 34, 20, 32, 4, KF[(k + e + 1) % 2][0], '#1f3a5e', 3); c.globalAlpha = 0.75; R(c, x + 7, y + 20, 27 - dr, 54, 2, '#8fb0d8'); R(c, x + 34 + dr, y + 20, 27 - dr, 54, 2, '#8fb0d8'); c.globalAlpha = 1; C(c, x + 34, top - 30, 20, '#c9d4e4', '#1f3a5e', 5); const a = m * 3; L(c, [[x + 34 - Math.cos(a) * 15, top - 30 - Math.sin(a) * 15], [x + 34 + Math.cos(a) * 15, top - 30 + Math.sin(a) * 15]], '#1f3a5e', 4); G(c, x + 34, y + 38, 90, '#ffe08a', 0.5); } for (let i = 0; i < 12; i++) { const u = fr(i / 12 + t * 2), x = 1150 + u * 800; R(c, x, Y0 - 16, 34, 26, 5, i % 2 ? '#f6a04a' : '#4f8fd0', '#1f3a5e', 3); } GR(c, 0.06);
};

export const Z0119MemoryElevator: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
