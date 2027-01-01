import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bebola jatuh ke lembah ingatan: bola bergolek ke dasar mangkuk. Teknik: jaring 3D. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const WL = [[-0.5, -0.28, 0.3], [0.38, -0.38, 0.27], [-0.06, 0.34, 0.33], [0.68, 0.32, 0.25], [-0.72, 0.5, 0.2]], HT = (x: number, y: number) => 0.16 * Math.sin(x * 5 + 1) * Math.cos(y * 4.4) + 0.16 - WL.reduce((s, w) => s + 0.86 * Math.exp(-((x - w[0]) ** 2 + (y - w[1]) ** 2) / (w[2] * w[2])), 0); const BL1 = A(15, (i) => { const r = mulberry32(i * 9 + 2); const w = WL[i % 5], a = r() * TAU, q = w[2] * (1.5 + r() * 0.5); return {w, a, q, p: r(), tw: 2 + Math.floor(r() * 2)}; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#04140f', '#08251b', '#03100c'); G(c, 960, 760, 1000, '#1f8a5a', 0.3); const ry = 0.16 * wave(t, 1), rx = -0.62; const pj = (x: number, y: number) => { const q = X3([x * 840, -HT(x, y) * 210, y * 560], ry, rx), k = 1900 / (1900 - q[2]); return [960 + q[0] * k, 640 + q[1] * k, q[2]]; }; const NX = 64, NY = 44; const G0 = A(NY + 1, (j) => A(NX + 1, (i) => pj((i / NX - 0.5) * 2.3, (j / NY - 0.5) * 2.3)));
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = ((i + 0.5) / NX - 0.5) * 2.3, y = ((j + 0.5) / NY - 0.5) * 2.3, h = cl((HT(x, y) + 0.8) / 1.1), ct = Math.pow(Math.max(0, Math.cos(TAU * (h * 3 + t * 2))), 10), ed = Math.min(1, (1.15 - Math.abs(x)) * 5, (1.15 - Math.abs(y)) * 5); c.globalAlpha = cl(ed); P(c, [G0[j][i], G0[j][i + 1], G0[j + 1][i + 1], G0[j + 1][i]], M(M('#c8f04a', '#0f4a34', Math.min(1, h * 2.2)), '#1c7a52', Math.max(0, h - 0.5)), M(M('#eaff9a', '#2f9a6a', Math.min(1, h * 2)), '#ffffff', ct * 0.6), 1.5); } c.globalAlpha = 1; for (const w of WL) { const p = pj(w[0], w[1]); G(c, p[0], p[1], 190 * (w[2] / 0.3), '#e8ff6a', 0.45 + 0.15 * wave(t, 2, w[0])); }
  BL1.map((b) => { const u = fr(t + b.p), v = cl((u - 0.06) / 0.62), r = b.q * Math.pow(1 - v, 1.5) * (0.5 + 0.5 * Math.cos(v * 9)), a = b.a + v * 4, al = Math.min(1, u * 12) * Math.min(1, (1 - u) * 8); return {b, u, v, al, tr: A(14, (k) => { const v2 = Math.max(0, v - k * 0.011), r2 = b.q * Math.pow(1 - v2, 1.5) * (0.5 + 0.5 * Math.cos(v2 * 9)), a2 = b.a + v2 * 4, x = b.w[0] + Math.cos(a2) * r2, y = b.w[1] + Math.sin(a2) * r2; return pj(x, y); }), r, a}; }).sort((p, q) => p.tr[0][2] - q.tr[0][2]).forEach((b) => { for (let k = 13; k > 0; k--) L(c, [[b.tr[k][0], b.tr[k][1] - 14], [b.tr[k - 1][0], b.tr[k - 1][1] - 14]], `rgba(255,240,120,${0.6 * (1 - k / 14) * b.al})`, 9 * (1 - k / 15)); const p = b.tr[0], dr = (1 - sm(b.u * 12)) * 80; E(c, p[0], p[1], 20 * b.al, 9 * b.al, 0, '#02100a99'); G(c, p[0], p[1] - 16 - dr, 62, '#fff6a0', 0.7 * b.al); C(c, p[0], p[1] - 17 - dr, 18 * b.al, RG(c, p[0] - 6, p[1] - 24 - dr, 26, '#ffffff', '#ffe95a', '#d8a01e')); });
};

export const Z0087HopfieldBowls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
