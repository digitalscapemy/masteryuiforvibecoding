import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Wafer berputar disalut cecair fotoresis: cecair merebak berpusar, titisan tercampak. Teknik: makro realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3a3f48', '#2a2e36', '#1c1f26'); const X = 740, Y = 540; C(c, X, Y, 520, LG(c, 240, 40, 1240, 1040, '#8f98a6', '#3a414d')); C(c, X, Y, 486, '#14171d'); C(c, X, Y, 486, undefined, '#b8c2d0', 4); const u = fr(t), ro = TAU * t * 12; for (let i = 0; i < 12; i++) { const a = i * 0.5236; L(c, [[X + Math.cos(a) * 430, Y + Math.sin(a) * 430], [X + Math.cos(a) * 480, Y + Math.sin(a) * 480]], '#2f3540', 12); }
  const sp = sm((u - 0.06) / 0.34), fo = 1 - sm((u - 0.9) / 0.09), KI = ['#f6b84a', '#e8783a', '#c84a8a', '#6a5ae0', '#3aa0e0', '#3fc49a', '#c8d84a']; C(c, X + 8, Y + 12, 392, '#00000088'); C(c, X, Y, 390, RG(c, X - 120, Y - 140, 620, '#f2f6fb', '#b8c4d4', '#7f8ca0')); c.save(); c.beginPath(); c.arc(X, Y, 386, 0, TAU); c.clip(); const rr = 30 + sp * 430; for (let i = 30; i >= 0; i--) { const r = (rr * (i + 1)) / 31, h = fr((i / 31) * (2.6 - sp * 1.2) + sp * 2), m = h * 7, k = M(KI[Math.floor(m) % 7], KI[(Math.floor(m) + 1) % 7], m % 1); c.globalAlpha = (0.72 - 0.25 * sp) * fo; S(c, A(36, (j) => { const a = (j / 36) * TAU + ro * 0, w = 1 + (1 - sp) * 0.14 * Math.sin(a * 5 + i * 0.12 + ro) + 0.02 * Math.sin(a * 9 - ro); return [X + Math.cos(a) * r * w, Y + Math.sin(a) * r * w]; }), k); } c.globalAlpha = 1; for (let i = 0; i < 24; i++) { const a = ro + (i / 24) * TAU; c.beginPath(); for (let j = 0; j < 14; j++) { const q = (j / 13) * 386, b = a + q * 0.0022; c.lineTo(X + Math.cos(b) * q, Y + Math.sin(b) * q); } c.strokeStyle = i % 2 ? '#ffffff22' : '#20283a1c'; c.lineWidth = 7; c.stroke(); } for (const a0 of [-0.9, 2.24]) { c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, 386, a0 - 0.28, a0 + 0.28); c.fillStyle = RG(c, X, Y, 386, '#ffffffaa', '#ffffff33'); c.fill(); } c.restore(); C(c, X, Y, 388, undefined, '#ffffff', 4);
  for (let i = 0; i < 70; i++) { const v = fr(t * 6 + i * 0.618), a = i * 2.4 + v * 0.5, al = sm((u - 0.28) * 8) * (1 - sm((u - 0.72) * 6)), r = 386 + v * 96; const s = (3 + (i % 5) * 1.6) * (1 - v) * al; if (s > 0.2) T(c, X + Math.cos(a) * r, Y + Math.sin(a) * r, a + 1.1, 1, () => E(c, 0, 0, s * 2.4, s, 0, KI[i % 7])); } const nz = sm((u - 0.0) * 20) * (1 - sm((u - 0.16) * 12)), nx = mx(1, 0, nz) * 560; L(c, [[W + 40, 120 - 60], [X + 300 + nx, Y - 300], [X + 60 + nx, Y - 62]], '#14171d', 44); L(c, [[W + 40, 120 - 60], [X + 300 + nx, Y - 300], [X + 60 + nx, Y - 62]], '#c9d2de', 30); L(c, [[W + 40, 112 - 60], [X + 300 + nx, Y - 308]], '#ffffff', 7); if (nz > 0.9) { L(c, [[X + 54, Y - 56], [X + 10, Y - 10]], '#e8783a', 15); L(c, [[X + 52, Y - 58], [X + 10, Y - 14]], '#ffc97a', 5); C(c, X, Y, 40, '#f09a4a'); C(c, X - 9, Y - 10, 12, '#ffe6b8'); } GR(c, 0.05);
};

export const Z0109SpinCoater: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
