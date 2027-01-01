// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PR = (v) => 92 + 96 * Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.85) * 1.02 + 0.1)) ** 1.4 * (1 - 0.1 * v) + 74 * ss(0.78, 1, v) - 14 * ss(0.55, 0.8, v) * (1 - ss(0.85, 1, v)), NV = 64, NA = 48;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, W, H, [[0, '#1b1c22'], [0.6, '#101116'], [1, '#08080b']]); c.fillRect(0, 0, W, H); const X = 1260, Y = 900, HT = 640, u = fr(t + 0.5), g = ss(0.02, 0.72, u) , fd = 1 - ss(0.86, 0.98, u), a0 = TAU * t, pj = (r0, v, a) => { const q = R3([r0 * Math.cos(a), -v * HT, r0 * Math.sin(a)], 0, 0.3), f = 2300 / (2300 - q[2]); return [X + q[0] * f, Y + q[1] * f, q[2]]; };
  for (let i = 0; i < 12; i++) { c.strokeStyle = 'rgba(255,255,255,.035)'; c.lineWidth = 2; c.beginPath(); c.moveTo(i * 180, 0); c.lineTo(i * 180, H); c.stroke(); } c.strokeStyle = '#3a3c46'; c.lineWidth = 24; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X + s * 430, 990); c.lineTo(X + s * 430, 70); c.stroke(); } c.beginPath(); c.moveTo(X - 442, 78); c.lineTo(X + 442, 78); c.stroke(); c.strokeStyle = '#5b5e6c'; c.lineWidth = 4; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X + s * 430 - 8, 990); c.lineTo(X + s * 430 - 8, 78); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(X, Y + 62, 420, 100, 0, 0, TAU); c.fill(); c.fillStyle = '#2b2d36'; c.beginPath(); c.ellipse(X, Y + 30, 360, 106, 0, 0, TAU); c.fill(); c.fillStyle = '#3d404d'; c.beginPath(); c.ellipse(X, Y + 8, 360, 106, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.ellipse(X, Y + 8, i * 84, i * 24.8, 0, 0, TAU); c.stroke(); } glow(c, X, Y, 360, '255,80,60', 0.14 * fd);
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const top = g * NV, seg = (P, k, w) => { for (let i = 0; i < P.length - 1; i += 2) { const z = P[i][2], d = cl(0.5 + z / 420, 0.1, 1); c.strokeStyle = `rgba(${k},${d * 0.75 * fd})`; c.lineWidth = w; pth(c, P.slice(i, i + 3), false); c.stroke(); } };
  for (let j = 0; j <= top; j++) { const v = j / NV, hot = Math.exp(-(top - j) / 3.5) * (1 - ss(0.74, 0.8, u)); seg(rg(NA + 1, (i) => pj(PR(v), v, i / NA * TAU + a0)), `${lp(190, 255, hot)},${lp(215, 110, hot)},${lp(245, 80, hot)}`, 1.5 + 2.4 * hot); } for (let i = 0; i < NA; i += 2) { const n = Math.floor(top); if (n > 1) seg(rg(n + 1, (j) => pj(PR(j / NV), j / NV, i / NA * TAU + a0 + j * 0.018)), '150,185,235', 1.2); }
  if (u < 0.78) { const v = g, al = 1 - ss(0.73, 0.78, u), P = pj(PR(v), v, fr(t * 22) * TAU), hy = pj(0, v, 0)[1], R = rg(61, (i) => pj(PR(v), v, i / 60 * TAU)); c.strokeStyle = `rgba(255,70,50,${0.9 * al})`; c.lineWidth = 4; pth(c, R, false); c.stroke(); pth(c, R); c.fillStyle = `rgba(255,60,40,${0.12 * al})`; c.fill(); for (const s of [-1, 1]) { const E = [X + s * 418, hy]; pth(c, [E, pj(PR(v), v, 1.2), pj(PR(v), v, -1.2)]); c.fillStyle = `rgba(255,60,40,${0.05 * al})`; c.fill(); c.strokeStyle = `rgba(255,80,60,${0.75 * al})`; c.lineWidth = 2.6; pth(c, [E, P], false); c.stroke(); } glow(c, P[0], P[1], 90, '255,120,80', al); c.fillStyle = `rgba(255,255,255,${al})`; c.beginPath(); c.arc(P[0], P[1], 7, 0, TAU); c.fill(); for (let i = 0; i < 14; i++) { const k = fr(t * 20 + hs(i, 1)), q = hs(i, 2) * TAU; c.fillStyle = `rgba(255,200,140,${(1 - k) * al})`; c.fillRect(P[0] + Math.cos(q) * 70 * k, P[1] + Math.sin(q) * 40 * k + 50 * k * k, 3.4, 3.4); } }
  c.globalCompositeOperation = 'source-over'; const hy = pj(0, u < 0.78 ? g : lp(1, 0.02, ss(0.78, 1, u)), 0)[1]; for (const s of [-1, 1]) { c.fillStyle = '#c9ccd8'; c.beginPath(); c.roundRect(X + s * 430 - 32, hy - 32, 64, 64, 12); c.fill(); c.fillStyle = '#3a3c46'; c.beginPath(); c.roundRect(X + s * 430 - 20, hy - 18, 40, 36, 8); c.fill(); c.fillStyle = '#ff4a34'; c.beginPath(); c.arc(X + s * 410, hy, 9, 0, TAU); c.fill(); }
};

/** laser membina pasu cahaya lapis demi lapis: lapisan naik. */
export const Z0942LaserVase: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
