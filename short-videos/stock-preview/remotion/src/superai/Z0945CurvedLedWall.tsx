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
const NC = 84, NR = 30;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#06070f'], [0.3, '#0d1020'], [1, '#05060c']]); c.fillRect(0, 0, W, H); for (let i = -7; i < 8; i++) { c.strokeStyle = 'rgba(90,100,160,.18)'; c.lineWidth = 7; c.beginPath(); c.moveTo(960 + i * 110, 190); c.lineTo(960 + i * 330, -20); c.stroke(); } for (let i = 0; i < 9; i++) { const x = 240 + i * 180; c.fillStyle = '#1b2036'; c.fillRect(x - 17, 60 + 24 * Math.abs(i - 4), 34, 34); glow(c, x, 100 + 24 * Math.abs(i - 4), 60, '170,190,255', 0.3); }
  const A0 = 1.12, P = (i, v) => { const a = (i / NC - 0.5) * 2 * A0, z = 620 * (1 - Math.cos(a)) * 1.05, x = 900 * Math.sin(a), f = 1150 / (1150 - z + 150); return [960 + x * f, 560 + (v - 0.62) * 560 * f, f]; }, col = (u, v) => { const a = Math.sin(TAU * (u * 1.6 - t + 0.35 * Math.sin(TAU * (v * 0.8 + t)))), b = Math.sin(TAU * (v * 1.3 + u * 0.9 + 2 * t) + 2 * a), w = cl(0.5 + 0.5 * a), q = cl(0.5 + 0.5 * b), rb = Math.exp(-(((v - 0.5 - 0.26 * Math.sin(TAU * (u * 1.5 - t))) / 0.07) ** 2)) + 0.7 * Math.exp(-(((v - 0.52 - 0.3 * Math.sin(TAU * (u * 1.1 + t) + 1)) / 0.045) ** 2)); return [lp(20, 220, w * q) + 190 * rb, lp(40, 50, w) + 60 * (1 - w) * q + 190 * rb, lp(190, 190, w) * (0.45 + 0.55 * q) + 170 * rb]; };
  c.fillStyle = '#0a0c18'; c.fillRect(0, 760, W, 320);
  for (const pass of [1, 0]) for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) { const v0 = j / NR, v1 = (j + 1) / NR, k = col(i / NC, v0); if (pass) { const A = P(i, 2 - v1 + 0.05), B = P(i + 1, 2 - v1 + 0.05), D = P(i + 1, 2 - v0 + 0.05), E = P(i, 2 - v0 + 0.05); if (Math.min(A[1], D[1]) > H) continue; const al = 0.42 * Math.pow(v0, 1.3); pth(c, [A, B, D, E]); c.fillStyle = `rgba(${k.map(Math.round).join(',')},${al})`; c.fill(); } else { const A = P(i, v0), B = P(i + 1, v0), D = P(i + 1, v1), E = P(i, v1); pth(c, [A, B, D, E]); c.fillStyle = `rgb(${k.map((q) => Math.round(Math.min(255, q))).join(',')})`; c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 0.9; c.stroke(); } }
  c.strokeStyle = 'rgba(4,5,14,.35)'; c.lineWidth = 2; for (let i = 0; i <= NC; i += 6) { pth(c, [P(i, 0), P(i, 1)], false); c.stroke(); } for (let j = 0; j <= NR; j += 6) { pth(c, rg(NC + 1, (i) => P(i, j / NR)), false); c.stroke(); } c.strokeStyle = '#2a3054'; c.lineWidth = 12; pth(c, rg(NC + 1, (i) => { const p = P(i, 0); return [p[0], p[1] - 5]; }), false); c.stroke(); pth(c, rg(NC + 1, (i) => { const p = P(i, 1); return [p[0], p[1] + 5]; }), false); c.stroke();
  for (let i = 0; i < 7; i++) { c.strokeStyle = 'rgba(160,170,255,.06)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 850 + i * i * 7); c.lineTo(W, 850 + i * i * 7); c.stroke(); } c.fillStyle = lgr(c, 0, 820, 0, H, [[0, 'rgba(5,6,12,0)'], [1, 'rgba(5,6,12,.75)']]); c.fillRect(0, 820, W, 260); c.fillStyle = rgr(c, 960, 520, 620, 1200, [[0, 'rgba(3,4,10,0)'], [1, 'rgba(3,4,10,.6)']]); c.fillRect(0, 0, W, H);
};

/** dinding LED melengkung dalam dewan kosong: warna mengalir, pantulan lantai. */
export const Z0945CurvedLedWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
