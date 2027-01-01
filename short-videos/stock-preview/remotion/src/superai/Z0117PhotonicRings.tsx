import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Gelang pandu gelombang cahaya atas cip: cahaya berkeliling gelang dan berpindah. Teknik: garis cahaya. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#16181d', '#1d2027', '#101216'); for (let i = 0; i < 48; i++) L(c, [[i * 40, 0], [i * 40, H]], '#ffffff06', 1.5); for (let i = 0; i < 27; i++) L(c, [[0, i * 40], [W, i * 40]], '#ffffff06', 1.5); const lit = (p: number[][], f: (u: number) => number, w = 7) => { L(c, p, '#0a0b0e', w + 13); L(c, p, '#4a4f5c', w + 7); L(c, p, '#2a2e37', w + 2); const n = p.length - 1; for (let i = 0; i < n; i++) { const g = f(i / n); if (g < 0.02) continue; L(c, [p[i], p[i + 1]], `rgba(255,50,60,${0.22 * g})`, w * 5); L(c, [p[i], p[i + 1]], `rgba(255,70,70,${0.9 * g})`, w); L(c, [p[i], p[i + 1]], `rgba(255,236,226,${g})`, w * 0.4); } }; const RW = [[300, 300, 118, 0], [620, 300, 92, 0.25], [900, 300, 70, 0.5], [300, 760, 96, 0.6], [620, 760, 124, 0.85], [960, 760, 78, 0.35]];
  const pk = (x: number, w: number) => Math.exp(-((fr(x + 0.5) - 0.5) ** 2) / (w * w)); for (const [row, y] of [[0, 430], [1, 900]]) { const p = A(90, (i) => [-20 + i * 14.2, y as number]); const e = [[1246, y as number], ...A(20, (i) => [1246 + (i / 19) * 170, mx(y as number, 620 + (row as number) * 60, sm(i / 19))]), [W + 20, 620 + (row as number) * 60]]; lit([...p, ...e.slice(1)], (u) => 0.16 + 0.84 * (pk(u * 2.4 - t * 4 + (row as number) * 0.5, 0.11)) * (1 - 0.35 * u)); } for (const r of RW) { const [x, y, rr, ph] = r, g = os(t, 2, ph), p = A(73, (i) => [x + Math.cos((i / 72) * TAU) * rr, y + Math.sin((i / 72) * TAU) * rr]); G(c, x, y, rr * 2.1, '#ff3a44', 0.34 * g); lit(p, (u) => 0.1 + (0.25 + 0.9 * g) * Math.max(pk(u + t * 8, 0.13), pk(u + t * 8 + 0.5, 0.13) * 0.7), 8); C(c, x, y, rr * 0.5, undefined, '#3a3f4a', 3); for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; L(c, [[x + Math.cos(a) * rr * 0.5, y + Math.sin(a) * rr * 0.5], [x + Math.cos(a) * rr * 0.16, y + Math.sin(a) * rr * 0.16]], '#c9a05a', 6); } C(c, x, y, rr * 0.16, M('#8a6a34', '#ffe6a8', g), '#16181d', 3); } for (const [y, k] of [[620, 0], [680, 1]] as const) { const g = pk(0.9 - t * 4 + k * 0.5, 0.2); R(c, 1760, y - 24, 110, 48, 8, '#2a2e37', '#5a6070', 3); R(c, 1772, y - 14, 86, 28, 5, M('#4a1a20', '#ff6a5a', g)); G(c, 1814, y, 120, '#ff4a4a', 0.7 * g); }
  for (let i = 0; i < 9; i++) { R(c, 90 + i * 130, 28, 74, 50, 5, '#c9a05a', '#16181d', 3); L(c, [[127 + i * 130, 78], [127 + i * 130, 120 + (i % 3) * 20]], '#8a6a34', 6); }
};

export const Z0117PhotonicRings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
