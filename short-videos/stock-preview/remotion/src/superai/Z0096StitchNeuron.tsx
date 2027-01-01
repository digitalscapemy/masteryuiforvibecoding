import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Neuron disulam atas denim: benang melintas dari soma ke terminal. Teknik: sulaman. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
const rD = mulberry32(44), ND1: {p: number[][]; w: number; d: number}[] = []; const gd1 = (x: number, y: number, a: number, l: number, w: number, d: number, n: number) => { const p = [[x, y]]; for (let i = 0; i < 6; i++) { a += (rD() - 0.5) * 0.4; x += (Math.cos(a) * l) / 6; y += (Math.sin(a) * l) / 6; p.push([x, y]); } ND1.push({p, w, d}); if (n) for (const s of [-1, 1]) gd1(x, y, a + s * (0.4 + rD() * 0.3), l * 0.7, w * 0.72, d + l, n - 1); }; for (const a of [2.5, 3.3, 4.1, 4.9, 1.7]) gd1(470 + Math.cos(a) * 84, 430 + Math.sin(a) * 84, a, 120, 11, 0, 2); const AXS = A(60, (i) => { const u = i / 59; return [550 + u * 700, 470 + 260 * u * u + 56 * Math.sin(u * 7)]; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#33517e', '#2a4670'); c.save(); for (let i = -60; i < 340; i++) L(c, [[i * 7, 0], [i * 7 - 420, H]], i % 2 ? '#4f71a255' : '#1c305244', 3.2); for (let i = 0; i < 180; i++) L(c, [[0, i * 6], [W, i * 6]], '#ffffff08', 1.5); c.restore(); G(c, 600, 300, 1000, '#7f9fd0', 0.25);
  for (const y of [70, 96, 984, 1010]) for (let i = 0; i < 64; i++) { L(c, [[i * 30 + 4, y + 4], [i * 30 + 23, y + 4]], '#14233d77', 7); L(c, [[i * 30 + 4, y], [i * 30 + 23, y]], '#e8943a', 6); L(c, [[i * 30 + 6, y - 1.5], [i * 30 + 20, y - 1.5]], '#ffd08a', 2); } const st = (a: number[], b: number[], k: string, w: number) => { L(c, [[a[0] + 2, a[1] + 5], [b[0] + 2, b[1] + 5]], '#0f1c3577', w); L(c, [a, b], k, w); L(c, [[a[0] - 0.5, a[1] - w * 0.22], [b[0] - 0.5, b[1] - w * 0.22]], M(k, '#ffffff', 0.55), w * 0.3); }; const u0 = fr(t * 2 + 0.55), pl = (d: number) => Math.exp(-(((fr(d - u0 + 0.5) - 0.5) / 0.07) ** 2));
  const rope = (p: number[][], w: number, f: (v: number) => string, n: number) => { for (let i = 0; i < n; i++) { const v = (i + 0.5) / n, q = DP(p, v), a = q[2] + 0.62; st([q[0] - Math.cos(a) * w, q[1] - Math.sin(a) * w], [q[0] + Math.cos(a) * w, q[1] + Math.sin(a) * w], f(v), 6); } }; for (const d of ND1) { const l = 120 * (d.w / 11); rope(d.p, d.w * 0.85, (v) => M('#f2f4f8', '#ff9a2e', pl(0.34 - (d.d + v * l) / 1500)), Math.max(7, Math.round(l / 6.4))); const e = d.p[6]; if (d.w < 6) for (let i = 0; i < 5; i++) st(e, [e[0] + Math.cos(i * 1.257) * 12, e[1] + Math.sin(i * 1.257) * 12], '#ffc24a', 5); }
  rope(AXS, 10, (v) => M('#f2f4f8', '#ff9a2e', pl(0.44 + v * 0.4)), 118); for (let k = 0; k < 5; k++) { const p = AXS.slice(6 + k * 10, 14 + k * 10); rope(p, 24, (v) => M('#8fc4e8', '#ffd98a', pl(0.44 + ((6 + k * 10 + v * 8) / 60) * 0.4)), 17); } const e = AXS[59]; for (const s of [-0.9, -0.3, 0.3, 0.9]) { const q = A(7, (i) => [e[0] + Math.cos(0.5 + s) * i * 22, e[1] + Math.sin(0.5 + s) * i * 22]); rope(q, 7, () => M('#f2f4f8', '#ff9a2e', pl(0.88)), 16); const z = q[6]; for (let i = 0; i < 9; i++) { const a = i * 0.698; st([z[0] + Math.cos(a) * 4, z[1] + Math.sin(a) * 4], [z[0] + Math.cos(a) * 21, z[1] + Math.sin(a) * 21], M('#ffc24a', '#fff3c8', pl(0.92)), 7); } }
  for (let r = 0; r < 5; r++) { const n = [34, 28, 21, 14, 7][r], q = [92, 72, 52, 33, 15][r]; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + r * 0.3; st([470 + Math.cos(a) * (q - 13), 430 + Math.sin(a) * (q - 13)], [470 + Math.cos(a + 0.14) * (q + 11), 430 + Math.sin(a + 0.14) * (q + 11)], r > 2 ? M('#ffc24a', '#fff3c8', pl(0.38)) : M('#f2f4f8', '#ff9a2e', pl(0.36)), 8); } } const nv = fr(u0 - 0.4), nq = DP(AXS, cl(nv / 0.46)), na = sm(nv * 20) * (1 - sm((nv - 0.46) * 20)), bo = Math.abs(Math.sin(nv * 60)) * 26; if (na > 0.01) { c.globalAlpha = na; G(c, nq[0], nq[1], 150, '#ffb04a', 0.5); const e1 = [nq[0] + 16, nq[1] - 10 - bo], e2 = [nq[0] + 120, nq[1] - 120 - bo]; c.beginPath(); c.moveTo(nq[0], nq[1]); c.quadraticCurveTo(nq[0] + 190, nq[1] + 30, e2[0], e2[1]); c.strokeStyle = '#ff9a2e'; c.lineWidth = 5; c.stroke(); L(c, [[e1[0] + 10, e1[1] + 20], [e2[0] + 10, e2[1] + 20]], '#0f1c3566', 9); L(c, [e1, e2], '#9aa4b2', 9); L(c, [[e1[0], e1[1] - 2], [e2[0] - 2, e2[1] - 2]], '#ffffff', 3.5); c.globalAlpha = 1; } const sx0 = t * 3400 - 900; c.fillStyle = LG(c, sx0, 0, sx0 + 620, 160, '#ffffff00', '#dfeaff26', '#ffffff00'); c.fillRect(0, 0, W, H); GR(c, 0.12);
};

export const Z0096StitchNeuron: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
