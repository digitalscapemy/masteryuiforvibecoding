import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kokun sutera dipintal filamen: filamen melilit membentuk bujur. Teknik: filamen halus. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const NL = 190, CO = A(NL, (i) => { const r = mulberry32(i + 5); return {ph: r() * TAU, am: 0.72 + r() * 0.3, ti: (r() - 0.5) * 1.5, w: 0.7 + r() * 1.7, k: r(), v: 3 + Math.floor(r() * 4)}; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#1d2b20', '#243627', '#121c15'); const X = 1290, Y = 560; G(c, X, Y, 820, '#7c9a63', 0.34); for (let i = 0; i < 20; i++) C(c, (i * 367) % W, (i * 211) % H, 50 + (i * 53) % 130, '#9fbf7f0c');
  const br = (o: number, k: string, w: number) => { c.beginPath(); c.moveTo(820, 1110 + o); c.bezierCurveTo(1010, 880 + o, 1480, 240 + o, 1990, 130 + o); c.strokeStyle = k; c.lineWidth = w; c.stroke(); }; br(6, '#0b120c', 54); br(0, '#5b4430', 44); br(-10, '#8a6a49', 14); br(-15, '#c29a6c', 4);
  for (const [x, y, a] of [[1700, 250, -2.1], [1810, 200, 0.7], [960, 940, -2.4], [1560, 330, 0.9]] as const) T(c, x, y, a + 0.05 * wave(t, 1, x / 900), 1, () => { Q(c, 'M0 0C40 -60 150 -70 230 0C150 60 40 50 0 0Z', '#6d8f4b', '#43602f', 3); L(c, [[0, 0], [215, 0]], '#b6cf86', 3); });
  const gp = (i: number, u: number) => { const q = CO[i], a = u * TAU * q.v + q.ph, v = Math.sin(u * TAU * (1 + (i % 3)) + q.ph * 2) * 0.98, rr = Math.sqrt(Math.max(0, 1 - v * v)) * 178 * q.am, x = Math.cos(a) * rr, y = v * 318 + Math.sin(a) * rr * 0.22 + q.ti * x * 0.3; const ro = 0.66; return [X + x * Math.cos(ro) - y * Math.sin(ro), Y + x * Math.sin(ro) + y * Math.cos(ro), Math.sin(a)]; };
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, s = gp(i, i / 26), e = [X + Math.cos(a) * (430 + (i * 37) % 170), Y + Math.sin(a) * (330 + (i * 53) % 120)], d = Math.abs((e[0] - 1290) * 0.66 + (e[1] - 560) * 1); if (d < 300) L(c, [s, e], '#f6f0d855', 1.3); }
  const M0 = T; M0(c, X, Y, 0.66, 1, () => { E(c, 0, 0, 158, 306, 0, RG(c, -40, -80, 360, '#fffdf0', '#e9dfbd', '#a99a6b', '#6f6844')); });
  CO.forEach((q, i) => { const p = A(90, (j) => gp(i, j / 89)); c.globalAlpha = 0.36 + 0.4 * q.k; L(c, p, q.k > 0.7 ? '#fffef4' : q.k > 0.3 ? '#efe4c0' : '#b9a878', q.w); }); c.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const u = fr(t + i / 16), p = A(34, (j) => gp(i * 7, u - j * 0.0035)); for (let j = 0; j < 33; j++) L(c, [p[j], p[j + 1]], `rgba(255,246,190,${(1 - j / 33) * 0.95})`, 4.5 * (1 - j / 40)); G(c, p[0][0], p[0][1], 32, '#fff3b0', 0.9); C(c, p[0][0], p[0][1], 4, '#ffffff'); }
  for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618); C(c, 300 + (i * 173) % 1500 + 30 * Math.sin(u * 7 + i), 1080 - u * 1080, 3 * Math.sin(u * Math.PI), '#f6f0c8aa'); }
};

export const Z0033SilkCocoon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
