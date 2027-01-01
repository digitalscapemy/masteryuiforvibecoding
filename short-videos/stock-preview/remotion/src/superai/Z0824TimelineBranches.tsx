// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const r = mulberry32(77), SEG = []; const LEAFS = [];
const grow = (x, y, a, d, par) => { const n = 9, l = (d ? 158 : 300) + r() * 90, P = [[x, y]]; let X = x, Y = y, A = a; for (let i = 0; i < n; i++) { A += (r() - 0.5) * 0.34 - (A) * 0.05; X += l / n * Math.cos(A); Y += l / n * Math.sin(A); P.push([X, Y]); } const id = SEG.length; SEG.push({P, d, par}); if (X > 2000 || d > 7) { LEAFS.push(id); return; } const k = d === 0 ? 3 : r() < 0.72 ? 2 : 1; for (let i = 0; i < k; i++) grow(X, Y, cl(A + (k === 1 ? 0 : (i - (k - 1) / 2) * (0.95 - d * 0.07)) + (r() - 0.5) * 0.2, -0.95, 0.95), d + 1, id); };
grow(-60, 650, -0.06, 0, -1);
const PATHS = rg(16, (i) => { let s = LEAFS[Math.floor((i + 0.5) / 16 * LEAFS.length)]; const Q = []; while (s >= 0) { Q.unshift(...SEG[s].P.slice(Q.length ? 0 : 0)); s = SEG[s].par; } return Q; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 400, 640, 50, 1700, [[0, '#2b2a72'], [0.5, '#151746'], [1, '#080a22']]); c.fillRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round';
  for (let i = 0; i < 90; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H; c.fillStyle = `rgba(200,205,255,${0.1 + 0.25 * hs(i, 3) * (0.6 + 0.4 * Math.sin(TAU * (t * (1 + i % 3) + hs(i, 4))))})`; c.beginPath(); c.arc(x, y, 1 + 2 * hs(i, 5), 0, TAU); c.fill(); }
  for (const pass of [0, 1, 2]) for (const s of SEG) { const w = 11 * Math.pow(0.72, s.d); c.strokeStyle = pass === 0 ? 'rgba(120,110,255,.12)' : pass === 1 ? `rgba(226,170,80,${0.75 - s.d * 0.05})` : 'rgba(255,240,200,.55)'; c.lineWidth = pass === 0 ? w * 4 + 6 : pass === 1 ? w : w * 0.3; pth(c, s.P, false); c.stroke(); if (pass === 1) { const e = s.P[s.P.length - 1]; c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(e[0], e[1], w * 0.9 + 1.5, 0, TAU); c.fill(); } }
  PATHS.forEach((P, i) => { const n = P.length, h = fr(t * 2 + i * 0.381966) * 1.35 * n, L = 15; for (let j = 0; j < L; j += 0.5) { const u = h - j, k = Math.floor(u); if (k < 0 || k >= n - 1) continue; const e = u - k, x = lp(P[k][0], P[k + 1][0], e), y = lp(P[k][1], P[k + 1][1], e), v = 1 - j / L; c.fillStyle = `rgba(255,${210 + 40 * v},${130 + 110 * v},${v * v})`; c.beginPath(); c.arc(x, y, 1 + 8 * v * (1 - 0.45 * u / n), 0, TAU); c.fill(); if (j === 0) glow(c, x, y, 90, '255,214,130', 0.8); } });
  glow(c, 0, 648, 420, '255,205,120', 0.35 + 0.1 * Math.sin(TAU * t * 2));
};

/** garis masa bercabang seperti dahan kilat perlahan: denyut memilih cabang. */
export const Z0824TimelineBranches: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
