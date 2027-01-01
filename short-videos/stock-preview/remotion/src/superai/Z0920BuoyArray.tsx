// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const NX = 15, NZ = 11, HZ = 380;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, HZ + 20, [[0, '#04120f'], [0.7, '#0f2f2a'], [1, '#2f6b5c']]); c.fillRect(0, 0, W, HZ + 20); for (let i = 0; i < 170; i++) { c.fillStyle = `rgba(220,255,240,${0.25 + 0.45 * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + i % 3) + hs(i, 1))))})`; c.beginPath(); c.arc(hs(i, 2) * W, hs(i, 3) * 350, 0.8 + 1.5 * hs(i, 4), 0, TAU); c.fill(); } c.fillStyle = lgr(c, 0, HZ, 0, H, [[0, '#215a4e'], [0.2, '#0f3a33'], [1, '#041512']]); c.fillRect(0, HZ, W, H - HZ);
  const hgt = (x, z) => 44 * Math.sin(TAU * (x * 0.17 + z * 0.13 - 2 * t)) + 24 * Math.sin(TAU * (z * 0.21 - x * 0.09 - t + 0.3)), pj = (x, z, y) => { const d = 1.1 + z * 0.62, k = 760 / d; return [960 + x * k * 0.34, HZ + (1.02 * k * 0.86 - y * k / 430) * 0.98 - 0, k / 690]; };
  for (let j = 44; j >= 0; j--) { const z = j * 0.27 - 0.6, P = rg(81, (i) => pj((i - 40) * 0.26 * (1 + z * 0.14), z, hgt((i - 40) * 0.26 * (1 + z * 0.14), z))); pth(c, [...P, [W + 50, H + 60], [-50, H + 60]]); const d = j / 44; c.fillStyle = mix(j % 2 ? '#06211c' : '#082a24', j % 2 ? '#1f5548' : '#23604f', d); c.fill(); c.strokeStyle = `rgba(140,240,205,${0.08 + 0.1 * (1 - d)})`; c.lineWidth = 1.5; pth(c, P, false); c.stroke(); }
  const B = []; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const z = j * 1.05 + 0.1, x = (i - 7 + (j % 2) * 0.5) * 0.98, y = hgt(x, z); B.push([z, x, y, i, j]); } B.sort((a, b) => b[0] - a[0]);
  for (const [z, x, y, i, j] of B) { const p = pj(x, z, y), k = p[2], s2 = (hgt(x + 0.3, z) - hgt(x - 0.3, z)) * -0.005; if (p[0] < -60 || p[0] > W + 60) continue; const ds = Math.hypot(x - 1.5, (z - 4) * 0.9), pu = Math.pow(Math.max(0, Math.cos(TAU * (ds * 0.14 - 2 * t) )), 8), on = 0.25 + 0.75 * pu; c.save(); c.translate(p[0], p[1]); c.rotate(s2); c.fillStyle = `rgba(150,255,210,${0.22 * on})`; c.beginPath(); c.ellipse(0, 5 * k, 62 * k, 11 * k, 0, 0, TAU); c.fill(); c.fillStyle = '#04110e'; c.beginPath(); c.ellipse(0, 0, 25 * k, 9 * k, 0, 0, TAU); c.fill(); c.fillStyle = mix('#e0563c', '#7a2f26', cl(z / 11)); c.beginPath(); c.moveTo(-22 * k, 0); c.lineTo(-13 * k, -22 * k); c.lineTo(13 * k, -22 * k); c.lineTo(22 * k, 0); c.fill(); c.fillStyle = '#f2fff9'; c.fillRect(-16 * k, -13 * k, 32 * k, 5 * k); c.strokeStyle = '#a9c9be'; c.lineWidth = 3.4 * k; c.beginPath(); c.moveTo(-8 * k, -22 * k); c.lineTo(0, -58 * k); c.lineTo(8 * k, -22 * k); c.stroke(); c.restore(); const lx = p[0] + 62 * k * s2, ly = p[1] - 62 * k; glow(c, lx, ly, (26 + 74 * pu) * k + 5, '170,255,215', 0.5 * on + 0.35 * pu); c.fillStyle = `rgba(${200 + 55 * pu},255,${225 + 30 * pu},${0.55 + 0.45 * pu})`; c.beginPath(); c.arc(lx, ly, 6.4 * k, 0, TAU); c.fill(); }
};

/** pelampung bercahaya di laut malam beralun: alun merambat, lampu bertukar. */
export const Z0920BuoyArray: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
