import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Batu geod terbelah dengan hablur dalam: hablur menyala bergilir. Teknik: low-poly. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const r6 = mulberry32(61), JT = A(400, () => r6());
const ringP = (n: number, r: number, j: number, s: number) => A(n, (i) => { const a = (i / n) * TAU; return [Math.cos(a) * r * (1 + (JT[(i * 7 + s) % 400] - 0.5) * j), Math.sin(a) * r * 0.94 * (1 + (JT[(i * 11 + s) % 400] - 0.5) * j)]; });
const O1 = ringP(30, 420, 0.1, 1), O2 = ringP(30, 352, 0.05, 1), O3 = ringP(30, 320, 0.05, 1), O4 = ringP(30, 296, 0.05, 1);
const half = (c: Ctx, t: number, ph: number) => {
  for (let i = 0; i < 30; i++) { const j = (i + 1) % 30, l = 0.5 + 0.5 * Math.cos((i / 30) * TAU + 2.2); P(c, [O1[i], O1[j], O2[i]], M('#2c2933', '#85808f', l)); P(c, [O1[j], O2[j], O2[i]], M('#232029', '#6b6675', l)); P(c, [O2[i], O2[j], O3[j], O3[i]], i % 2 ? '#f0d9c8' : '#e2c3b4'); P(c, [O3[i], O3[j], O4[j], O4[i]], i % 2 ? '#a07fc4' : '#8f6cb8'); }
  P(c, O4, '#1f0c3d');
  for (let k = 0; k < 4; k++) { const n = 34 - k * 7, r = 300 - k * 62; for (let i = 0; i < n; i++) { const a = ((i + k * 0.5) / n) * TAU, q = JT[(i * 13 + k * 50) % 400], w = (TAU / n) * 0.72, h = 70 + q * 70, g = Math.pow(os(t, 2, ph - (i / n) * 2 - k * 0.12), 3), p = (an: number, d: number) => [Math.cos(an) * d, Math.sin(an) * d * 0.94], tip = p(a + (q - 0.5) * 0.1, r - h), m = p(a, r - h * 0.28), l = p(a - w, r), rr = p(a + w, r), ml = p(a - w * 0.9, r - h * 0.45), mr = p(a + w * 0.9, r - h * 0.45); const k1 = M(M('#4a1f8c', '#8a4fd8', q), '#ffd9ff', g), k2 = M(M('#6d36b8', '#b583f5', q), '#ffffff', g), k3 = M('#32125f', '#c77dff', g); P(c, [l, ml, m, p(a, r)], k1); P(c, [rr, mr, m, p(a, r)], k3); P(c, [ml, tip, m], k2); P(c, [mr, tip, m], M(k1, k3, 0.5)); } }
  G(c, 0, 0, 260, '#e9a8ff', 0.3 + 0.3 * os(t, 2, ph));
};

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a2438', '#463a5a', '#6d5a78');
  for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) { const x = i * 150 - 40, y = j * 150 - 40, q = JT[(i * 17 + j * 31) % 400]; P(c, [[x, y], [x + 150, y], [x, y + 150]], `rgba(255,220,240,${q * 0.045})`); P(c, [[x + 150, y], [x + 150, y + 150], [x, y + 150]], `rgba(10,0,30,${q * 0.09})`); }
  P(c, [[700, 900], [1900, 880], [1960, 1100], [560, 1100]], '#3c3149'); P(c, [[700, 900], [1900, 880], [1780, 960], [900, 985]], '#574866'); E(c, 1340, 925, 540, 42, 0, '#1a122599');
  T(c, 1625, 560, 0.18, 0.74, () => half(c, t, 0.35)); T(c, 1180, 535, -0.1, 1, () => half(c, t, 0));
  for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618), a = i * 2.4; P(c, [[0, -9], [6, 0], [0, 9], [-6, 0]].map((p) => [1180 + Math.cos(a) * (120 + i * 8) + p[0] * Math.sin(u * Math.PI), 560 - u * 520 + Math.sin(a) * 120 + p[1] * Math.sin(u * Math.PI)]), '#f6d8ff'); }
};

export const Z0009GeodeAwake: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
