import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Stellarator berpilin dengan gegelung: plasma mengalir dalam gelung berpilin. Teknik: jaring 3D. */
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
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0b0712', '#150c1e', '#07050c'); const X = 860, Y = 545, NU1 = 150, NV = 16, FP = 5, R0 = 480; G(c, X, Y, 900, '#ff4a9a', 0.22); for (let i = 0; i < 70; i++) C(c, (i * 331) % W, (i * 197) % H, 1.2, '#ffb0d855'); const sf = (u: number, v: number, a: number) => { const th = u * TAU, ph = v * TAU, tw = th * FP * 0.5, ra = R0 + 34 * Math.cos(FP * th), e1 = a * 1.5 * Math.cos(ph), e2 = a * 0.78 * Math.sin(ph), r = ra + e1 * Math.cos(tw) - e2 * Math.sin(tw), y = e1 * Math.sin(tw) + e2 * Math.cos(tw) + 30 * Math.sin(FP * th); return [Math.cos(th) * r, y, Math.sin(th) * r]; }; const ry = (TAU / FP) * t, rx = 0.62, pj = (p: number[]) => { const q = X3(p, ry, -rx), k = 1900 / (1900 - q[2]); return [X + q[0] * k, Y + q[1] * k, q[2]]; };
  const it: {z: number; f: () => void}[] = []; const Gd = A(NU1 + 1, (i) => A(NV + 1, (j) => pj(sf(i / NU1, j / NV, 76 + 3 * wave(t, 4, i / NU1 * 5))))); for (let i = 0; i < NU1; i++) for (let j = 0; j < NV; j++) { const a = Gd[i][j], b = Gd[i + 1][j], d = Gd[i + 1][j + 1], e = Gd[i][j + 1], n = (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]), fl = Math.pow(0.5 + 0.5 * Math.cos(TAU * ((i / NU1) * 10 - t * 6)), 3), l = 0.5 + 0.5 * Math.cos((j / NV) * TAU * 2 - 1.2), k = M(M('#6a1450', '#ff5aa8', l), '#fff0f8', fl * 0.65 + (n > 0 ? 0 : 0.1)); it.push({z: (a[2] + d[2]) / 2, f: () => P(c, [a, b, d, e], k, k, 1.2)}); } const NC2 = 40; for (let i = 0; i < NC2; i++) { const u = (i + 0.5) / NC2, p = A(41, (j) => pj(sf(u + 0.008 * Math.sin((j / 40) * TAU * 2), j / 40, 128))); for (let j = 0; j < 40; j++) { const a = p[j], b = p[j + 1], l = 0.5 + 0.5 * Math.cos((j / 40) * TAU * 2 - 1.6), g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (u * 5 - t * 5)), 6); it.push({z: (a[2] + b[2]) / 2 - 12, f: () => L(c, [a, b], '#2a1208', 17)}); it.push({z: (a[2] + b[2]) / 2 + 2, f: () => { L(c, [a, b], M(M('#8a4218', '#ffc08a', l), '#fff0d8', g * 0.4), 12); L(c, [[a[0], a[1] - 3], [b[0], b[1] - 3]], M('#c9743a', '#fff3e0', l), 3); }}); } } it.sort((a, b) => a.z - b.z).forEach((q) => q.f()); for (let i = 0; i < 50; i++) { const u = fr(i / 50 + t * 2), q = pj(sf(u, i * 0.618 + t * 1, 84)); if (q[2] > -100) { G(c, q[0], q[1], 24, '#ffffff', 0.7); } }
};

export const Z0151StellaratorTwist: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
