// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PT = rg(1500, (i) => [hs(i, 1), (hs(i, 2) + hs(i, 3) - 1), hs(i, 4), 1 + (i % 2), hs(i, 5)]), HZ = 400;
const mid = (z) => 960 + 420 * Math.sin(z * 5.2 + 0.6) * (1 - z) ** 1.3 * (0.35 + z) , wall = (s, L) => { const r = mulberry32(L * 9 + (s > 0 ? 50 : 1)); return rg(15, (i) => { const u = i / 14; return [s < 0 ? lp(-40, 860 - L * 30, u) : lp(1960, 1060 + L * 30, u), lp([40, 120, 240][L], HZ - 20, Math.pow(u, 0.8)) + (r() - 0.5) * (100 - 70 * u)]; }); }, WL = [2, 1, 0].map((L) => [L, wall(-1, L), wall(1, L)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, HZ + 60, [[0, '#0b0e2c'], [0.7, '#2a2460'], [1, '#8a4a78']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 150; i++) { c.fillStyle = `rgba(255,255,255,${0.25 + 0.4 * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + i % 3) + hs(i, 9))))})`; c.beginPath(); c.arc(hs(i, 7) * W, hs(i, 8) * 380, 0.8 + 1.5 * hs(i, 6), 0, TAU); c.fill(); } glow(c, 960, HZ, 420, '255,150,90', 0.65);
  for (const [L, A, B] of WL) for (const [s, P] of [[-1, A], [1, B]]) { const ft = rg(12, (i) => { const u = 1 - i / 11, z = Math.pow(1 - u, 1.6), y = lp(HZ + 6, H + 60, z), hw = lp(26, 900, z) * (1 + 0.28 * (2 - L)); return [lp(960, mid(z), 1) + s * hw, y]; }).reverse(); pth(c, [...P, ...ft.reverse().map((p) => p), [s < 0 ? -60 : 1980, H + 80]]); const C = [['#3a1e4e', '#16102e'], ['#2c1740', '#100b24'], ['#1e0f30', '#0a0718']][2 - L]; c.fillStyle = lgr(c, s < 0 ? 0 : W, 0, 960, 0, [[0, C[1]], [1, C[0]]]); c.fill(); c.strokeStyle = `rgba(255,170,120,${0.16 + 0.06 * L})`; c.lineWidth = 3; pth(c, P, false); c.stroke(); for (let q = 1; q < 6; q++) { c.strokeStyle = `rgba(255,150,110,${0.07})`; c.lineWidth = 4; pth(c, P.map((p, i) => [p[0], p[1] + q * (66 - i * 3.4)]), false); c.stroke(); } }
  const BD = rg(41, (i) => { const z = Math.pow(i / 40, 1.5), y = lp(HZ + 4, H + 40, z), hw = lp(10, 620, z); return [mid(z), y, hw]; }); pth(c, [...BD.map((b) => [b[0] - b[2], b[1]]), ...BD.slice().reverse().map((b) => [b[0] + b[2], b[1]])]); c.fillStyle = lgr(c, 0, HZ, 0, H, [[0, 'rgba(255,190,120,.95)'], [0.3, 'rgba(230,90,40,.65)'], [1, 'rgba(120,30,50,.6)']]); c.fill();
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (const [p, o, h, k, q] of PT) { const u = fr(p + t * k), z = Math.pow(u, 2.3), z2 = Math.pow(Math.max(0, u - 0.014), 2.3), f = (v) => { const y = lp(HZ + 4, H + 50, v), hw = lp(9, 600, v); return [mid(v) + o * hw + 22 * v * Math.sin(TAU * (2 * t + h)), y - 90 * v * h * h * (q > 0.8 ? 1 : 0.15)]; }, A = f(z), B = f(z2), a = Math.min(1, u * 7) * (0.35 + 0.5 * q); c.strokeStyle = `rgba(255,${Math.round(120 + 130 * q)},${Math.round(40 + 130 * q * q)},${a})`; c.lineWidth = 0.8 + 7.5 * z * (0.3 + 0.7 * h); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); if (q > 0.93) glow(c, A[0], A[1], 10 + 60 * z, '255,190,110', 0.5); } glow(c, 960, HZ + 6, 200, '255,220,160', 0.8);
};

/** sungai titik cahaya mengalir di ngarai: zarah mengalir ke arah kamera. */
export const Z0902CanyonStream: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
