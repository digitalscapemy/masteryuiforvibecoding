// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const BK = rg(54, (i) => [hs(i, 1) * W, 330 + hs(i, 2) * 620, 26 + hs(i, 3) * 66, ['255,168,84', '90,150,255', '255,110,120', '120,220,255', '255,214,140'][i % 5], hs(i, 4)]), SD = rg(430, (i) => [hs(i, 21) * W, hs(i, 22) * H, 2 + 8 * hs(i, 23) ** 2.4]), RN = rg(20, (i) => [60 + (i + hs(i, 31) * 0.7) * 92, hs(i, 32), 13 + 11 * hs(i, 33), 1 + (i % 2), hs(i, 34)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#0c1630'], [0.5, '#1d2f58'], [1, '#101a34']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(8,14,34,${0.35})`; c.fillRect(i * 170 - 20, 330 + 200 * hs(i, 8), 150, 800); }
  const bok = (x, y, r, k, a) => { c.fillStyle = rgr(c, x, y, 0, r, [[0, `rgba(${k},${a * 0.55})`], [0.82, `rgba(${k},${a * 0.75})`], [0.93, `rgba(${k},${a})`], [1, `rgba(${k},0)`]]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  for (const [x, y, r0, k, p] of BK) bok(x + 14 * Math.sin(TAU * (t + p)), y, r0, k, 0.2 + 0.1 * Math.sin(TAU * ((1 + Math.floor(p * 3)) * t + p)));
  const ox = 1300 + 60 * Math.sin(TAU * t), oy = 430 + 40 * Math.sin(TAU * 2 * t); glow(c, ox, oy, 560, '255,190,110', 0.75); c.fillStyle = rgr(c, ox, oy, 10, 176, [[0, 'rgba(255,248,226,1)'], [0.6, 'rgba(255,226,166,.95)'], [0.85, 'rgba(255,180,100,.6)'], [1, 'rgba(255,160,80,0)']]); c.beginPath(); c.arc(ox, oy, 176, 0, TAU); c.fill();
  c.fillStyle = 'rgba(190,215,255,.05)'; c.fillRect(0, 0, W, H);
  const PO = RN.map(([x, p, r0, k, q]) => { const u = fr(t * k + p), v = u + 0.05 * Math.sin(TAU * 3 * u) , y = -80 + v * 1260, xx = (yy) => x + 15 * Math.sin(yy * 0.011 + q * 9) + 6 * Math.sin(yy * 0.031 + q * 5); return [xx(y), y, r0, xx, u]; });
  const drop = (x, y, r0, e = 1) => { const near = Math.exp(-(((x - ox) ** 2 + (y - oy) ** 2) / 260000)); c.fillStyle = 'rgba(4,8,20,.38)'; c.beginPath(); c.ellipse(x + r0 * 0.1, y + r0 * 0.16, r0 * 1.04, r0 * 1.1 * e, 0, 0, TAU); c.fill(); c.fillStyle = lgr(c, 0, y - r0 * e, 0, y + r0 * e, [[0, `rgba(${14 + 40 * near},${22 + 24 * near},${48},.92)`], [0.55, `rgba(${70 + 140 * near},${104 + 70 * near},${170 - 40 * near},.75)`], [1, `rgba(${190 + 65 * near},${214},${250 - 90 * near},.95)`]]); c.beginPath(); c.ellipse(x, y, r0, r0 * 1.06 * e, 0, 0, TAU); c.fill(); if (r0 > 3.4) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x - r0 * 0.32, y - r0 * 0.42 * e, r0 * 0.17, 0, TAU); c.fill(); } };
  for (const [x, y, r0] of SD) { let g = 1; for (const q of PO) { const d = q[1] - y; if (Math.abs(x - q[3](y)) < q[2] + r0 && d > -q[2] && d < 620) g = Math.min(g, ss(160, 620, d)); } if (g > 0.05) drop(x, y, r0 * g); }
  for (const [x, y, r0, xx] of PO) { c.lineCap = 'round'; for (let k = 0; k < 26; k++) { const a = y - k * 15, b = a - 15; c.strokeStyle = `rgba(170,205,255,${0.17 * (1 - k / 26)})`; c.lineWidth = r0 * 1.25 * (1 - k / 40); c.beginPath(); c.moveTo(xx(a), a); c.lineTo(xx(b), b); c.stroke(); } for (let k = 1; k < 6; k++) { const a = y - r0 * 1.5 - k * 46; drop(xx(a) + 3 * hs(k, r0 | 0) , a, r0 * 0.34 * (1 - k / 7)); } drop(x, y, r0, 1.3); }
  c.fillStyle = rgr(c, 960, 500, 520, 1180, [[0, 'rgba(3,6,16,0)'], [1, 'rgba(3,6,16,.6)']]); c.fillRect(0, 0, W, H);
};

/** titis hujan di kaca, orb kabur di belakang: titis meluncur, orb terapung. */
export const Z0890RainPaneOrb: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
