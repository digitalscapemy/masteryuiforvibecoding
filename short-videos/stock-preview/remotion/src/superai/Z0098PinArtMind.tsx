import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Papan pin logam membentuk otak: pin timbul dan tenggelam. Teknik: canvas pin 3D. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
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
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const BR = (u: number, v: number) => { const a = 1 - Math.hypot((u + 0.02) / 0.7, (v + 0.06) / (v > -0.06 ? 0.5 : 0.62)) ** 2.4, b = 1 - Math.hypot((u - 0.42) / 0.3, (v - 0.4) / 0.2) ** 2, s = Math.max(a, b * 0.72); if (s <= 0) return 0; const g = Math.abs(Math.sin(u * 8 + 1.5 * Math.sin(v * 7)) * Math.sin(v * 9 - 1.3 * Math.cos(u * 6))); return Math.sqrt(s) * (0.62 + 0.38 * Math.min(1, g * 2.2)); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c1220', '#16213a', '#080c16'); G(c, 1300, 150, 900, '#3a6ae0', 0.3); const NX = 78, NY = 46, o = sm(os(t) * 1.2 - 0.1), hz = (u: number, v: number) => o * BR(u * 1.12, v * 1.1) * 150 + (1 - o * 0.85) * (14 + 13 * Math.sin(u * 5 + v * 4 - TAU * t * 2) + 9 * Math.sin(u * 9 - v * 7 + TAU * t)); const P0 = (x: number, y: number, z: number) => { const q = X3([x, y, z], -0.34 + 0.12 * wave(t, 1), 0.42), k = 2100 / (2100 - q[2]); return [960 + q[0] * k, 545 + q[1] * k, k, q[2]]; }; const bw = 830, bh = 490; P(c, [P0(-bw, -bh, -36), P0(bw, -bh, -36), P0(bw, bh, -36), P0(-bw, bh, -36)], '#05080f', '#2a3a5c', 10); P(c, [P0(-bw, -bh, -4), P0(bw, -bh, -4), P0(bw, bh, -4), P0(-bw, bh, -4)], LG(c, 300, 100, 1600, 1000, '#1c2a48', '#0f1729'), '#4a62a0', 5); const it: number[][] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const u = ((i + (j % 2) * 0.5) / NX - 0.5) * 2, v = (j / (NY - 1) - 0.5) * 2; it.push([u * (bw - 18), v * (bh - 18), hz(u, v)]); } const q = it.map((p) => ({p, b: P0(p[0], p[1], 0), e: P0(p[0], p[1], p[2])})).sort((a, b) => a.e[3] - b.e[3]); for (const z of q) { const h = cl(z.p[2] / 150), r = 8.6 * z.e[2]; L(c, [z.b, z.e], M('#26334f', '#8fa8d8', h), 5 * z.e[2]); L(c, [[z.b[0] - 1.5, z.b[1]], [z.e[0] - 1.5, z.e[1]]], M('#4a5c84', '#dfeaff', h), 1.4); C(c, z.e[0], z.e[1], r, M('#33425f', '#6f8cc8', h)); C(c, z.e[0] - r * 0.12, z.e[1] - r * 0.14, r * 0.78, M('#6f7f9f', '#e8f1ff', h)); C(c, z.e[0] - r * 0.3, z.e[1] - r * 0.34, r * 0.3, '#ffffff'); } const sw = fr(t * 1) * 3000 - 700; c.fillStyle = LG(c, sw, 0, sw + 360, 120, '#8fb8ff00', '#8fb8ff22', '#8fb8ff00'); c.fillRect(0, 0, W, H);
};

export const Z0098PinArtMind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
