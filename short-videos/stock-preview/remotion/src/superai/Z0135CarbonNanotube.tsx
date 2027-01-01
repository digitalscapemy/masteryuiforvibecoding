import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Tiub nano karbon heksagon: tiub berputar, elektron meluncur dalam. Teknik: jaring 3D. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#020a0c'); const X = 960 + 50 * wave(t, 1), Y = 540 + 30 * wave(t, 1, 0.25); c.fillStyle = RG(c, X, Y, 1100, '#0f5a5e', '#07282e', '#020a0c'); c.fillRect(0, 0, W, H); const NA1 = 12, RD = 1, dz = (RD * TAU) / NA1 / Math.sqrt(3) , per = dz * 3, NZ = 54, mv = fr(t * 8) * per, rot = (t * TAU) / NA1 * 2, pr = (a: number, z: number) => { const k = 620 / (z + 0.25), b = 0.16 * Math.sin(z * 0.16) , cx = X + b * 620 * 0.8, cy = Y + 0.1 * Math.sin(z * 0.21) * 620; return [mx(X, cx, Math.min(1, z / 8)) + Math.cos(a) * k, mx(Y, cy, Math.min(1, z / 8)) + Math.sin(a) * k, z]; }; const lay: {z: number; a: number[]; b: number[]}[] = [], at: number[][] = []; for (let m = 0; m < NZ; m++) { const base = (Math.floor(m / 2) * 1.5) * dz * 1 + (m % 2 ? dz * 0.5 : 0), z = base + 0 - (mv % per) + 0.1, off = (Math.floor(m / 2) % 2) * 0.5; void off; if (z < 0.05) continue; const row = Math.floor(m / 2); for (let i = 0; i < NA1; i++) { const a0 = ((i + (row % 2 ? 0.5 : 0)) / NA1) * TAU + rot, a1 = a0 + (TAU / NA1) * 0.5; if (m % 2 === 0) { const p = pr(a0, z), q = pr(a1, z + dz * 0.5), q2 = pr(a0 - (TAU / NA1) * 0.5, z + dz * 0.5), up = pr(a1, z + dz * 1.5); at.push(p, q); lay.push({z, a: p, b: q}, {z, a: p, b: q2}, {z: z + dz, a: q, b: up}); } } } lay.sort((a, b) => b.z - a.z); for (const l of lay) { const d = Math.exp(-l.z * 0.2), pu = Math.pow(0.5 + 0.5 * Math.cos(TAU * (l.z / (per * 8) + t * 4)), 6), w = Math.min(26, 11 / (l.z + 0.15)); c.globalAlpha = d; if (w > 3) L(c, [l.a, l.b], '#1fb5b022', w * 2.2); L(c, [l.a, l.b], M('#1a8f90', '#d8fffa', pu), w); c.globalAlpha = 1; } at.sort((a, b) => b[2] - a[2]); for (const p of at) { const d = Math.exp(-p[2] * 0.2), r = Math.min(44, 17 / (p[2] + 0.15)); c.globalAlpha = d; if (r > 6) C(c, p[0], p[1], r, RG(c, p[0] - r * 0.3, p[1] - r * 0.3, r * 1.4, '#eafffc', '#3fd8d0', '#0a5a60')); else C(c, p[0], p[1], r, '#7ff0e8'); c.globalAlpha = 1; }
  for (let i = 0; i < 36; i++) { const u = fr(t * (2 + (i % 2)) + i * 0.618), z = 14 * (1 - u) + 0.3, a = i * 2.4, q = 0.16 + (i % 5) * 0.09, f = (zz: number) => { const k = 620 / (zz + 0.25); return [X + Math.cos(a) * k * q, Y + Math.sin(a) * k * q]; }, p = f(z), e = f(z + 0.5), al = Math.min(1, u * 5) * Math.min(1, (1 - u) * 8); L(c, [e, p], `rgba(255,224,130,${0.8 * al})`, Math.min(12, 4 / z + 1)); G(c, p[0], p[1], Math.min(120, 46 / z + 8), '#ffe08a', 0.8 * al); } G(c, X, Y, 210, '#d8fffa', 0.9);
};

export const Z0135CarbonNanotube: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
