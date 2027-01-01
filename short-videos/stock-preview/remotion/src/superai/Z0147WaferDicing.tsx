import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bilah berlian memotong wafer: bilah berputar, air menyembur. Teknik: fotografi kelajuan tinggi. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rN = mulberry32(101), DRPW = A(210, () => ({a: -2.9 + rN() * 1.15, v: 0.5 + rN() * 1, p: rN(), s: 2 + rN() * 6, k: Math.floor(rN() * 3) + 3}));

const draw = (c: Ctx, t: number) => {
  BG(c, '#2b3240', '#434e60', '#1f2530'); G(c, 500, 150, 900, '#a8c4e0', 0.3); const HZ = 470, pj = (x: number, z: number) => { const k = 900 / (z + 900); return [960 + x * k, HZ + 560 * k]; }; const KI = ['#8f7ae8', '#5fa8f0', '#5fe0c8', '#d8e88a', '#f0b87a', '#e88ac0']; P(c, [pj(-3600, 5200), pj(3600, 5200), pj(1400, -60), pj(-1400, -60)], '#566078'); const off = fr(t * 4) * 150; for (let j = 34; j >= -1; j--) for (let i = -14; i < 14; i++) { const x = i * 150 + 8, z = j * 150 - off + 8; if (z < -60) continue; const a = pj(x, z), b = pj(x + 134, z), d = pj(x + 134, z + 134), e = pj(x, z + 134); if (a[0] > W + 50 || b[0] < -50) continue; const h = fr(x * 0.00035 + (j * 150 - off) * 0.00022 + 0.15 * Math.sin(x * 0.002)) * 6, m = Math.floor(h), k = M(KI[m % 6], KI[(m + 1) % 6], h - m), fg = cl(z / 4200); P(c, [a, b, d, e], M(M(k, '#dfe6f4', 0.28), '#566078', fg)); if (z < 1500) { const q = (u: number, v: number) => pj(x + u * 134, z + v * 134); for (const [u, v, w, hh] of [[0.12, 0.12, 0.34, 0.3], [0.55, 0.14, 0.32, 0.5], [0.12, 0.55, 0.3, 0.32], [0.52, 0.74, 0.36, 0.14]]) P(c, [q(u, v), q(u + w, v), q(u + w, v + hh), q(u, v + hh)], '#2a306055'); } }
  const kf = [pj(-7, -60), pj(7, -60), pj(7, 620), pj(-7, 620)]; P(c, kf, '#0c0f16'); const BX = pj(0, 430)[0], BY = pj(0, 430)[1], Rr = 360; E(c, BX, BY + 6, 120, 18, 0, '#00000055'); for (const g of DRPW) { const u = fr(t * g.k + g.p), d = u * g.v * 760, x = BX + Math.cos(g.a) * d, y = BY - 30 + Math.sin(g.a) * d * 0.9 + 360 * u * u, al = Math.sin(Math.min(1, u * 5) * 1.57) * (1 - u); L(c, [[x - Math.cos(g.a) * 26 * (1 - u), y - Math.sin(g.a) * 20 * (1 - u)], [x, y]], `rgba(225,242,255,${0.75 * al})`, g.s * (1 - 0.5 * u)); C(c, x, y, g.s * 0.7 * (1 - 0.5 * u), `rgba(255,255,255,${al})`); } for (let i = 0; i < 8; i++) { const u = fr(t * 3 + i / 8); G(c, BX - 90 - u * 560, BY - 60 - u * 260 + 100 * u * u, 90 + u * 260, '#dff0ff', 0.28 * (1 - u) * Math.min(1, u * 6)); } const CYY = BY - Rr + 26, CXX = BX + 30; c.save(); c.beginPath(); c.rect(0, -400, W, BY + 404); c.clip(); E(c, CXX, CYY, 128, Rr, 0.0, LG(c, CXX - 128, 0, CXX + 128, 0, '#6a7280', '#e8eef6', '#8f99aa', '#f6f9fd', '#5a6270'), '#3a4250', 4); E(c, CXX - 11, CYY, 124, Rr - 7, 0, LG(c, CXX - 130, CYY - 300, CXX + 110, CYY + 300, '#f4f8fd', '#a8b4c4', '#e4ebf4', '#8793a6')); for (let i = 0; i < 9; i++) { const a = TAU * t * 16 + (i / 9) * TAU; c.beginPath(); c.moveTo(CXX - 11, CYY); c.ellipse(CXX - 11, CYY, 122, Rr - 9, 0, a, a + 0.16); c.closePath(); c.fillStyle = '#ffffff44'; c.fill(); } for (let i = 0; i < 46; i++) { const a = TAU * t * 16 + (i / 46) * TAU; C(c, CXX - 11 + Math.cos(a) * 121, CYY + Math.sin(a) * (Rr - 9), 3.5, '#4a5262'); } E(c, CXX - 14, CYY, 46, 130, 0, LG(c, CXX - 60, 0, CXX + 32, 0, '#3a4250', '#a8b4c4', '#2c333f'), '#1a1f28', 4); E(c, CXX - 18, CYY, 17, 48, 0, '#1a1f28'); c.restore(); L(c, [[CXX + 20, CYY], [W + 60, CYY - 30]], '#1a1f28', 124); L(c, [[CXX + 30, CYY], [W + 60, CYY - 30]], LG(c, 0, CYY - 60, 0, CYY + 60, '#8f99aa', '#dfe6ef', '#4a5262'), 104); P(c, [[CXX - 150, CYY - 400], [CXX + 190, CYY - 400], [CXX + 190, CYY - 130], [CXX + 120, CYY - 250], [CXX - 150, CYY - 260]], '#2c3340', '#8f99aa', 5); L(c, [[BX + 330, BY - 250], [BX + 120, BY - 70]], '#1a1f28', 36); L(c, [[BX + 330, BY - 250], [BX + 120, BY - 70]], '#8f99aa', 22); for (let i = 0; i < 7; i++) L(c, [[BX + 114, BY - 66 + i * 2], [BX + 14, BY - 8 + (i - 3) * 7 + 4 * wave(t, 12, i * 0.2)]], '#dff0ff88', 5); G(c, BX, BY - 14, 120, '#ffffff', 0.7 + 0.2 * wave(t, 14)); GR(c, 0.06);
};

export const Z0147WaferDicing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
