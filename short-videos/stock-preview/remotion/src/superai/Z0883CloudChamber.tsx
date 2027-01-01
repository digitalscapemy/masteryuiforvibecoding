// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const TK = rg(64, (i) => { const r = mulberry32(i * 31 + 7), ty = i < 26 ? 0 : i < 52 ? 1 : 2, a = r() * TAU, src = ty === 0; const x = src ? 960 : 120 + r() * 1680, y = src ? 540 : 100 + r() * 880, L = ty === 0 ? 170 + r() * 190 : ty === 1 ? 300 + r() * 500 : 1500, n = ty === 0 ? 22 : 46; let A = a, X = x + (src ? 34 * Math.cos(a) : ty === 2 ? -900 * Math.cos(a) : 0), Y = y + (src ? 34 * Math.sin(a) : ty === 2 ? -900 * Math.sin(a) : 0); const cu = (r() - 0.5) * (ty === 1 ? 0.16 : 0), P = []; for (let k = 0; k <= n; k++) { P.push([X, Y, (r() - 0.5), r()]); A += cu + (ty === 1 ? (r() - 0.5) * 0.3 * (k / n) : (r() - 0.5) * 0.02); X += (ty === 2 ? 1900 : L) / n * Math.cos(A); Y += (ty === 2 ? 1900 : L) / n * Math.sin(A); } return {P, ty, p: r(), k: 1 + Math.floor(r() * 2), dr: [(r() - 0.5) * 40, 14 + r() * 26]}; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 960, 520, 40, 1150, [[0, '#2f4140'], [0.5, '#17211f'], [1, '#070b0b']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const x = 960 + 760 * Math.cos(TAU * (t + i / 9)) * hs(i, 3), y = 540 + 380 * Math.sin(TAU * (t + i / 9)) * hs(i, 4); glow(c, x, y, 360, '150,200,186', 0.07); }
  for (let i = 0; i < 260; i++) { const k = fr(t * (1 + i % 3) + hs(i, 1)); c.fillStyle = `rgba(210,240,230,${0.28 * Math.sin(Math.PI * k)})`; c.beginPath(); c.arc(hs(i, 2) * W + 20 * k, hs(i, 3) * H + 26 * k, 1.3 + 1.4 * hs(i, 4), 0, TAU); c.fill(); }
  c.lineCap = 'round'; for (const T of TK) { const u = fr(t * T.k * 2 + T.p), g = cl(u / 0.06), a = u < 0.06 ? 1 : Math.pow(1 - (u - 0.06) / 0.94, 1.7), sp = ss(0.05, 1, u), w = [15, 5, 7][T.ty] * (1 + 2.4 * sp), N = T.P.length, m = Math.floor(g * N); const dx = T.dr[0] * sp, dy = T.dr[1] * sp;
    for (let k = 0; k < m - 1; k++) { const p = T.P[k], q = T.P[k + 1], ed = Math.min(1, (k + 1) / 3), wb = 16 * sp; const A = [p[0] + dx + p[2] * wb, p[1] + dy + p[3] * wb], B = [q[0] + dx + q[2] * wb, q[1] + dy + q[3] * wb]; c.strokeStyle = `rgba(226,250,240,${a * (T.ty === 1 ? 0.12 : 0.16) * ed})`; c.lineWidth = w * 2.3; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.strokeStyle = `rgba(240,255,250,${a * 0.6 * ed * (0.6 + 0.4 * p[3])})`; c.lineWidth = w * (0.55 + 0.4 * p[3]) * (1 - 0.4 * sp); c.stroke(); if (T.ty !== 1 || k % 2) { c.fillStyle = `rgba(255,255,255,${a * 0.5 * p[3]})`; c.beginPath(); c.arc(A[0] + p[2] * w * 2, A[1] + (p[3] - 0.5) * w * 2, 1.5 + 2 * p[3], 0, TAU); c.fill(); } } }
  // sumber logam di tengah dan bingkai kebuk
  c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.arc(966, 550, 32, 0, TAU); c.fill(); c.fillStyle = rgr(c, 960, 540, 2, 30, [[0, '#f4fff9'], [0.5, '#93aaa3'], [1, '#33453f']], 950, 530); c.beginPath(); c.arc(960, 540, 28, 0, TAU); c.fill(); c.fillStyle = '#9dff9a'; c.beginPath(); c.arc(960, 540, 8 + 1.5 * Math.sin(TAU * 4 * t), 0, TAU); c.fill(); glow(c, 960, 540, 90, '157,255,154', 0.5);
  c.fillStyle = rgr(c, 960, 540, 560, 1120, [[0, 'rgba(3,6,6,0)'], [1, 'rgba(3,6,6,.8)']]); c.fillRect(0, 0, W, H);
};

/** kebuk awan dengan jejak zarah: jejak kabus muncul dan pudar. */
export const Z0883CloudChamber: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
