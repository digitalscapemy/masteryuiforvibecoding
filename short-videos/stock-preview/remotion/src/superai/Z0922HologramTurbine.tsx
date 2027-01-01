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
const SP = [[-430, 150, 60, 0, 0, 0], [-330, 246, 66, 22, 1, 0], [-190, 226, 70, 26, -1, 0], [-70, 196, 72, 30, 1, 0], [60, 150, 90, 0, 0, 1], [190, 176, 74, 26, -1, 2], [310, 202, 80, 22, 1, 2], [450, 150, 50, 0, 0, 3]];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#040a16'], [0.7, '#0a1c36'], [1, '#050d1a']]); c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(70,140,230,.16)'; c.lineWidth = 2; for (let i = -14; i < 15; i++) { c.beginPath(); c.moveTo(960 + i * 70, 800); c.lineTo(960 + i * 230, H); c.stroke(); } for (let i = 0; i < 8; i++) { const y = 800 + i * i * 6; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } glow(c, 960, 600, 760, '50,130,255', 0.3);
  const o = ss(0.05, 0.95, 0.5 - 0.5 * Math.cos(TAU * (t + 0.08))), YW = -0.5 + 0.16 * Math.sin(TAU * t), pj = (x, r0, a) => { const q = R3([x, r0 * Math.sin(a), r0 * Math.cos(a)], YW, 0.2), f = 2200 / (2200 - q[2]); return [960 + q[0] * f, 580 + q[1] * f, q[2]]; };
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const ln = (P, col, w, cl2) => { c.strokeStyle = col; c.lineWidth = w; pth(c, P, cl2); c.stroke(); }, ring = (x, r0, k, w, n = 48) => { const P = rg(n + 1, (i) => pj(x, r0, i / n * TAU)); for (let i = 0; i < n; i += 4) { const z = P[Math.min(n, i + 2)][2], d = cl(0.55 + z / 620, 0.14, 1); ln(P.slice(i, i + 5), `rgba(${k},${d * 0.8})`, w, false); } };
  const A = pj(-430 - 300 * o - 90, 0, 0), D = pj(450 + 300 * o + 90, 0, 0); ln([A, D], 'rgba(160,210,255,.5)', 3, false);
  SP.forEach(([x0, r0, dp, nb, dir, kind], s) => { const x = x0 * (1 + 0.62 * o), k = kind === 1 ? '255,150,60' : kind === 2 ? '255,196,110' : '100,190,255';
    if (kind === 0 && nb === 0) { for (let i = 0; i <= 5; i++) ring(x - dp + i * 24, 12 + 130 * Math.sqrt(i / 5), k, 2.4); for (let j = 0; j < 12; j++) { const a = j / 12 * TAU + TAU * t; ln(rg(6, (i) => pj(x - dp + i * 24, 12 + 130 * Math.sqrt(i / 5), a + i * 0.08)), `rgba(${k},.4)`, 2, false); } return; }
    if (nb) { const sp = dir * TAU * t * 1; ring(x - dp / 2, r0, k, 2.6); ring(x + dp / 2, r0, k, 2.6); ring(x, 74, k, 3); for (let j = 0; j < nb; j++) { const a = j / nb * TAU + sp, tw = 0.24 * dir, P = [pj(x - 20, 74, a), pj(x - 26, r0 - 8, a + tw), pj(x + 26, r0 - 8, a + tw + 0.13), pj(x + 20, 74, a + 0.15)], d = cl(0.5 + P[1][2] / 520, 0.15, 1); pth(c, P); c.fillStyle = `rgba(${k},${0.16 * d})`; c.fill(); ln(P, `rgba(${k},${0.75 * d})`, 2, true); } return; }
    if (kind === 1) { for (let i = 0; i < 5; i++) ring(x - 46 + i * 23, r0 + 14 * Math.sin(Math.PI * i / 4), k, 2.4); for (let j = 0; j < 14; j++) { const a = j / 14 * TAU, b = 0.5 + 0.5 * Math.sin(TAU * (3 * t + j / 7)), p = pj(x, 110, a), d = cl(0.5 + p[2] / 400, 0.2, 1); ln([pj(x - 46, r0, a), pj(x + 46, r0, a)], `rgba(${k},${0.5 * d})`, 2, false); glow(c, p[0], p[1], 40, '255,150,60', 0.75 * b * d); } return; }
    for (let i = 0; i < 5; i++) ring(x - 40 + i * 32, r0 - i * 22, k, 2.4); for (let j = 0; j < 12; j++) { const a = j / 12 * TAU; ln(rg(5, (i) => pj(x - 40 + i * 32, r0 - i * 22, a)), `rgba(${k},.4)`, 2, false); } });
  for (let i = 0; i < 44; i++) { const u = fr(t * 2 + hs(i, 1)), a = hs(i, 2) * TAU + u * 2, x = lp(-720, 760, u), q = 90 + 90 * hs(i, 3), P = [pj(x, q, a), pj(x - 46, q, a - 0.1)]; ln(P, `rgba(${u > 0.5 ? '255,180,100' : '140,210,255'},${0.75 * Math.sin(Math.PI * u)})`, 3, false); } c.globalCompositeOperation = 'source-over';
};

/** enjin turbin hologram terpisah: bilah berputar, bahagian berpisah. */
export const Z0922HologramTurbine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
