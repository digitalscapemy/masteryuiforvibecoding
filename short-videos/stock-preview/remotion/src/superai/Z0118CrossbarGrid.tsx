import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Palang silang dawai dengan sel memristor: sel bertukar rintangan, arus turun. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 1060, OY = 520;

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffe2cf', '#fbc7ae'); G(c, 500, 200, 1000, '#fff6ee', 0.8); const N = 9, Z = 92, h0 = -(N * Z) / 2; P(c, [I(h0 - 90, h0 - 90, -60), I(-h0 + 90, h0 - 90, -60), I(-h0 + 90, -h0 + 90, -60), I(h0 - 90, -h0 + 90, -60)].map((p) => [p[0] + 34, p[1] + 44]), '#c9785a44'); B(c, h0 - 80, h0 - 80, -66, N * Z + 160, N * Z + 160, 40, ['#8a9cf0', '#5a68c8', '#4752a8']); const row = (j: number) => Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 2 - j / N)), 4), val = (i: number, j: number) => 0.5 + 0.5 * Math.sin(i * 2.3 + j * 1.7 + 1.4 * Math.sin(i * j) + TAU * t);
  for (let i = 0; i < N; i++) { const x = h0 + i * Z + 26, cu = A(N, (j) => row(j) * val(i, j)).reduce((a, b) => a + b, 0) / 2.4; B(c, x, h0 - 60, -26, 38, N * Z + 120, 22, [M('#6fb4f0', '#ffffff', cu * 0.5), '#3f78c8', '#315fa8']); for (let k = 0; k < 6; k++) { const q = I(x + 19, h0 - 50 + fr(k / 6 + t * 3) * (N * Z + 100), -2); C(c, q[0], q[1], 8 * cl(cu), '#ffffff'); } const e = I(x + 19, -h0 + 62, -10); G(c, e[0], e[1], 76, '#8fd8ff', 0.8 * cl(cu)); } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = h0 + i * Z + 26, y = h0 + j * Z + 26, v = val(i, j), r = row(j); B(c, x, y, -4, 38, 38, 46, [M('#ffd0b8', '#e0418a', v), M(M('#f2a88a', '#b82a72', v), '#ffffff', r * 0.3), M('#d98a6c', '#96205c', v)]); } for (let j = 0; j < N; j++) { const y = h0 + j * Z + 26, r = row(j); B(c, h0 - 60, y, 42, N * Z + 120, 38, 20, [M('#b9a2f0', '#fff6c8', r * 0.9), M('#7a5fc8', '#f0b04a', r * 0.8), M('#644ca8', '#d8923a', r * 0.8)]); for (let i = 0; i < N; i++) { const v = val(i, j), q = I(h0 + i * Z + 45, y + 19, 62); E(c, q[0], q[1], 13, 7.5, 0, M('#ffd0b8', '#e0418a', v), '#ffffff88', 2); if (r > 0.3) G(c, q[0], q[1], 60, '#fff0a8', r * v * 0.8); } const s = I(h0 - 64, y + 19, 54); G(c, s[0], s[1], 90, '#fff0a8', r); }
};

export const Z0118CrossbarGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
