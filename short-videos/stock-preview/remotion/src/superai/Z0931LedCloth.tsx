// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const NX = 96, NY = 50;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 960, 380, 60, 1250, [[0, '#2a1230'], [0.5, '#120818'], [1, '#050308']]); c.fillRect(0, 0, W, H); c.fillStyle = lgr(c, 0, 850, 0, H, [[0, '#1a0c20'], [1, '#060308']]); c.fillRect(0, 850, W, 230); c.save(); c.translate(960, 900); c.scale(1, 0.13); glow(c, 0, 0, 1000, '255,120,190', 0.55); c.restore(); c.fillStyle = '#3a2440'; c.fillRect(150, 70, 1620, 16); c.fillStyle = '#8d6a98'; c.fillRect(150, 70, 1620, 4);
  const Z = (u, v) => v * (88 * Math.sin(TAU * (u * 2.5 - t * 2 + v * 0.35)) + 48 * Math.sin(TAU * (u * 4.3 + t * 2 - v * 0.6)) + 30 * Math.sin(TAU * (u * 1.1 - t))), P = (i, j) => { const u = i / NX, v = j / NY, z = Z(u, v), f = 1300 / (1300 - z); return [960 + (u - 0.5) * 1540 * f + 14 * v * Math.sin(TAU * (v * 1.2 - 2 * t)), 88 + v * 680 * (0.94 + 0.06 * f) + z * 0.1, z]; }, G = rg(NY + 1, (j) => rg(NX + 1, (i) => P(i, j)));
  for (let j = 0; j < NY; j += 2) for (let i = 0; i < NX; i += 2) { const A = G[j][i], B = G[j][i + 2], D = G[j + 2][i + 2], E = G[j + 2][i], s = (B[2] - A[2]) / 32; pth(c, [A, B, D, E]); const l = cl(0.42 - s * 0.24); c.fillStyle = `rgb(${Math.round(16 + 58 * l)},${Math.round(10 + 34 * l)},${Math.round(24 + 62 * l)})`; c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.stroke(); }
  for (let j = 1; j < NY; j++) for (let i = 1; i < NX; i++) { const [x, y, z] = G[j][i], u = i / NX, v = j / NY, a = Math.sin(TAU * (u * 2 + 0.25 * Math.sin(TAU * (v + t)) - 2 * t)), b = Math.sin(TAU * (Math.hypot(u - 0.5, (v - 0.5) * 0.6) * 4 - 3 * t)), k = Math.pow(cl(0.5 + 0.34 * a + 0.34 * b), 2.2), q = cl(0.5 + 0.5 * Math.sin(TAU * (u + v * 0.5 - t))), s = (1.5 + 2.9 * k) * (1 + z / 900); c.fillStyle = `rgba(255,${Math.round(lp(110, 245, q))},${Math.round(lp(190, 250, q))},${0.16 + 0.84 * k})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); if (k > 0.72 && (i + j) % 3 === 0) glow(c, x, y, 20, q > 0.5 ? '255,225,245' : '255,110,190', 0.4 * k); }
};

/** kain jaring LED berkibar: kain beralun, corak cahaya bergerak. */
export const Z0931LedCloth: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
