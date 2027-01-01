import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Pod wafer meluncur di rel siling: pod lalu pada rel, lampu bergerak. Teknik: perspektif satu titik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  const VX = 960, VY = 600, f0 = 620, pj = (x: number, y: number, z: number) => [VX + (x * f0) / z, VY + (y * f0) / z]; BG(c, '#f4f6f4', '#fffdf0', '#e4e9ea'); const Q4 = (a: number[], b: number[], d: number[], e: number[], k: Paint, s?: Paint, w = 2) => P(c, [pj(a[0], a[1], a[2]), pj(b[0], b[1], b[2]), pj(d[0], d[1], d[2]), pj(e[0], e[1], e[2])], k, s, w); const ZN = 0.7, ZF = 26, WX = 2.6, CY1 = -2.1, FY = 1.5; Q4([-WX, FY, ZN], [WX, FY, ZN], [WX, FY, ZF], [-WX, FY, ZF], LG(c, 0, VY, 0, H, '#f2f4f2', '#cfd8dc')); Q4([-WX, CY1, ZN], [WX, CY1, ZN], [WX, CY1, ZF], [-WX, CY1, ZF], LG(c, 0, VY, 0, 0, '#fffdf2', '#e9edee')); for (const d of [-1, 1]) Q4([d * WX, CY1, ZN], [d * WX, FY, ZN], [d * WX, FY, ZF], [d * WX, CY1, ZF], LG(c, VX, 0, VX + d * 960, 0, '#fff9e2', '#d5dde0'));
  for (let i = 26; i >= 0; i--) { const z = i + 1 - fr(t * 0), fog = cl((z - 2) / 22); for (const x of [-1.55, 0, 1.55]) Q4([x - 0.42, CY1, z], [x + 0.42, CY1, z], [x + 0.42, CY1, z + 0.72], [x - 0.42, CY1, z + 0.72], M('#ffe58a', '#fffbe6', fog)); for (let k = -3; k < 4; k++) Q4([k * 0.74 - 0.3, FY, z], [k * 0.74 + 0.3, FY, z], [k * 0.74 + 0.3, FY, z + 0.8], [k * 0.74 - 0.3, FY, z + 0.8], M('#dbe3e6', '#f4f5f0', fog)); for (const d of [-1, 1]) { const on = os(t, 2, fr(i * 0.37 + d * 0.2)); Q4([d * WX, -0.9, z + 0.06], [d * WX, FY, z + 0.06], [d * WX, FY, z + 0.94], [d * WX, -0.9, z + 0.94], M(i % 2 ? '#b8c6cf' : '#c9d5dc', '#f4f2e4', fog), M('#8fa2ae', '#e8e8dc', fog), 2); Q4([d * WX, -0.55, z + 0.2], [d * WX, 0.15, z + 0.2], [d * WX, 0.15, z + 0.8], [d * WX, -0.55, z + 0.8], M('#3f5a6c', '#dfe4dc', fog)); Q4([d * WX, 0.4, z + 0.25], [d * WX, 0.5, z + 0.25], [d * WX, 0.5, z + 0.45], [d * WX, 0.4, z + 0.45], M(M('#5f7a5a', '#5fe08a', on), '#eef0e4', fog)); } }
  for (const x of [-1, 1]) { const rx = x * 0.85; Q4([rx - 0.05, CY1 + 0.34, ZN], [rx + 0.05, CY1 + 0.34, ZN], [rx + 0.05, CY1 + 0.34, ZF], [rx - 0.05, CY1 + 0.34, ZF], '#7f919c'); Q4([rx - 0.05 * x, CY1 + 0.26, ZN], [rx - 0.05 * x, CY1 + 0.34, ZN], [rx - 0.05 * x, CY1 + 0.34, ZF], [rx - 0.05 * x, CY1 + 0.26, ZF], '#a9b8c1'); } const pd = [...A(6, (i) => ({x: -0.85, z: 1.2 + fr(i / 6 + t) * 24})), ...A(6, (i) => ({x: 0.85, z: 1.2 + fr(i / 6 + 0.4 - t) * 24}))].sort((a, b) => b.z - a.z); for (const p of pd) { const fog = cl((p.z - 2) / 23), al = Math.min(1, (p.z - 1.2) * 2.5, (25.2 - p.z) * 0.6), x = p.x, z = p.z, y0 = CY1 + 0.34, m = (k: string) => M(k, '#fffaf0', fog * 0.85); c.globalAlpha = cl(al); Q4([x - 0.32, y0 + 0.04, z], [x + 0.32, y0 + 0.04, z], [x + 0.32, y0 + 0.2, z], [x - 0.32, y0 + 0.2, z], m('#3f5a6c')); const sd = x < 0 ? 0.3 : -0.3; Q4([x + sd, y0 + 0.2, z], [x + sd, y0 + 0.82, z], [x + sd, y0 + 0.82, z + 0.6], [x + sd, y0 + 0.2, z + 0.6], m('#d9a02e')); Q4([x - 0.3, y0 + 0.82, z], [x + 0.3, y0 + 0.82, z], [x + 0.3, y0 + 0.82, z + 0.6], [x - 0.3, y0 + 0.82, z + 0.6], m('#b8831c')); Q4([x - 0.3, y0 + 0.2, z], [x + 0.3, y0 + 0.2, z], [x + 0.3, y0 + 0.82, z], [x - 0.3, y0 + 0.82, z], m('#ffc53d'), m('#b8831c'), 3); for (let i = 0; i < 5; i++) Q4([x - 0.22, y0 + 0.3 + i * 0.09, z], [x + 0.22, y0 + 0.3 + i * 0.09, z], [x + 0.22, y0 + 0.335 + i * 0.09, z], [x - 0.22, y0 + 0.335 + i * 0.09, z], m('#8a6ae0')); const g = pj(x, y0 + 0.12, z); C(c, g[0], g[1], (0.035 * f0) / z, m('#5fe0ff')); const sh = pj(x, FY, z + 0.3); E(c, sh[0], sh[1], (0.4 * f0) / z, (0.09 * f0) / z, 0, '#5a6f7a33'); c.globalAlpha = 1; } G(c, VX, VY - 20, 420, '#fffdf0', 0.9);
};

export const Z0124CeilingPods: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
