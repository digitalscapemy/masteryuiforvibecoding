// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const NR = 5; let SPR: HTMLCanvasElement[] = []; const spr = () => { if (!SPR.length) SPR = rg(6, (i) => { const e = document.createElement('canvas'); e.width = e.height = 64; const q = e.getContext('2d')!, l = i / 5; q.fillStyle = rgr(q, 32, 32, 0, 32, [[0, `rgba(${Math.round(lp(120, 245, l))},${Math.round(lp(90, 235, l))},255,.5)`], [0.5, `rgba(${Math.round(lp(120, 245, l))},${Math.round(lp(90, 235, l))},255,.16)`], [1, 'rgba(120,90,255,0)']]); q.fillRect(0, 0, 64, 64); return e; }); return SPR; };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 1000, 600, 60, 1350, [[0, '#24164a'], [0.5, '#110a26'], [1, '#05030c']]); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; pth(c, [[1700, -40], [1980, -40], [760, H + 60], [180, H + 60]]); c.fillStyle = lgr(c, 1850, 0, 500, H, [[0, 'rgba(150,100,255,.22)'], [1, 'rgba(150,100,255,0)']]); c.fill(); for (let i = 0; i < 8; i++) glow(c, 300 + 1500 * fr(hs(i, 1) + t * (i % 2 ? 1 : -1)), 300 + 600 * hs(i, 2), 380, '100,70,190', 0.08 * Math.sin(Math.PI * fr(hs(i, 1) + t * (i % 2 ? 1 : -1))));
  const RG2 = rg(NR, (i) => fr(t * 2 * 1 + i / NR)).sort((a, b) => b - a); for (const u of RG2) { const x0 = lp(330, 1960, Math.pow(u, 0.8)), R = 74 + 150 * Math.pow(u, 0.7), tb = 16 + 34 * u, al = Math.min(1, u * 14) * Math.pow(1 - u, 0.75), K = 0.34, wob = 7 * u; for (const back of [1, 0]) for (let m = 0; m < 1100; m++) { const a = hs(m, 5) * TAU, z = Math.sin(a + 0) ; const fr0 = Math.cos(a) * -1; if ((fr0 > 0) === !!back) continue; const q = hs(m, 6) * TAU + TAU * u * 9 * (1 - 0.3 * u), d = tb * Math.sqrt(hs(m, 7)), rr = R + d * Math.cos(q) + wob * Math.sin(a * 5 + TAU * u * 2), dx = d * Math.sin(q), x = x0 - fr0 * rr * K + dx, y = 590 + Math.sin(a) * rr, s = (12 + 18 * u) * (0.7 + 0.6 * hs(m, 8)), l = cl(0.5 - Math.sin(a) * 0.35 + 0.25 * Math.sin(q)); c.globalAlpha = 0.17 * al; c.drawImage(spr()[Math.round(l * 5)], x - s, y - s, 2 * s, 2 * s); } c.globalAlpha = 1;
    for (let m = 0; m < 26; m++) { const k = m / 26, x = x0 - 40 - 170 * k, s = 22 + 40 * k; c.fillStyle = rgr(c, x, 590, 0, s, [[0, `rgba(190,170,255,${0.05 * al * (1 - k)})`], [1, 'rgba(190,170,255,0)']]); c.fillRect(x - s, 590 - s, 2 * s, 2 * s); } } c.globalCompositeOperation = 'source-over';
  const px = fr(t * 2 * NR + 0.12), pu = px < 0.12 ? ss(0, 0.12, px) : Math.pow(Math.max(0, 1 - (px - 0.12) * 2.2), 2), bx = -14 * pu; c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(190, 968, 330, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#1a1830'; pth(c, [[60, 700], [330, 700], [390, 966], [0, 966]]); c.fill(); c.fillStyle = lgr(c, 0, 400, 0, 780, [[0, '#6a64a0'], [0.3, '#a8a2dc'], [0.55, '#4a4578'], [1, '#1c1936']]); pth(c, [[-20 + bx, 380], [300 + bx, 470], [300 + bx, 710], [-20 + bx, 800]]); c.fill(); c.fillStyle = '#2b2750'; c.beginPath(); c.ellipse(300 + bx, 590, 42, 122, 0, 0, TAU); c.fill(); c.strokeStyle = '#c9c4f5'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#07050f'; c.beginPath(); c.ellipse(304 + bx, 590, 26, 78, 0, 0, TAU); c.fill(); glow(c, 304 + bx, 590, 170, '200,180,255', 0.3 + 0.6 * pu); for (let i = 0; i < 3; i++) { c.fillStyle = '#3a3565'; c.fillRect(40 + i * 86 + bx, 405 + i * 24, 15, 370 - i * 48); }
};

/** gelang asap dilancar dari meriam udara: gelang bergerak dan mengembang. */
export const Z0943VortexRings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
