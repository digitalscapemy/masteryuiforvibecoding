// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const X0 = 940, X1 = 1680, PY = 800, ST = rg(150, (i) => [lp(X0, X1, (i + hs(i, 1)) / 150), hs(i, 2), 2 + Math.floor(hs(i, 3) * 3), 130 + 330 * hs(i, 4), hs(i, 5)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#050914'], [0.74, '#0b1a30'], [0.742, '#0a1526'], [1, '#03060d']]); c.fillRect(0, 0, W, H); const M = (X0 + X1) / 2; glow(c, M, 420, 820, '70,130,255', 0.35); glow(c, M, PY, 560, '150,200,255', 0.4);
  c.fillStyle = '#0d1830'; c.fillRect(X0 - 40, 0, X1 - X0 + 80, 34); c.fillStyle = '#9fc6ff'; c.fillRect(X0 - 20, 30, X1 - X0 + 40, 5); c.globalCompositeOperation = 'lighter';
  for (const [x, p, k, L, q] of ST) { const e = Math.sin(Math.PI * (x - X0) / (X1 - X0)) ** 0.4; c.fillStyle = `rgba(${90 + 60 * q},${150 + 50 * q},255,${0.1 * e})`; c.fillRect(x - 2.5, 34, 5, PY - 34); for (let j = 0; j < 2; j++) { const y = 34 + fr(t * k + p + j / 2) * (PY + L - 34), y0 = Math.max(34, y - L), y1 = Math.min(PY, y); if (y1 <= y0) continue; const g = c.createLinearGradient(0, y - L, 0, y); g.addColorStop(0, 'rgba(90,150,255,0)'); g.addColorStop(0.7, `rgba(${130 + 60 * q},${180 + 40 * q},255,${0.5 * e})`); g.addColorStop(1, `rgba(255,255,255,${0.95 * e})`); c.fillStyle = g; const w = 1.6 + 3.2 * q; c.fillRect(x - w / 2, y0, w, y1 - y0); const g2 = c.createLinearGradient(0, PY, 0, PY + 240); g2.addColorStop(0, `rgba(150,195,255,${0.26 * e})`); g2.addColorStop(1, 'rgba(90,150,255,0)'); c.fillStyle = g2; c.fillRect(x - w + 4 * Math.sin(TAU * 2 * t + x), PY + 4, w * 2, 240 * (0.4 + 0.6 * q)); } }
  for (let i = 0; i < 420; i++) { const u = fr(t * (3 + i % 2) + hs(i, 11)), x = lp(X0, X1, hs(i, 12)), a = (hs(i, 13) - 0.5) * 2.2, v = 90 + 150 * hs(i, 14), px = x + v * a * u, py = PY - v * 1.5 * u * (1 - u) * 1.6 - 4 * (1 - u), s = (1.3 + 2.8 * hs(i, 15)) * (1 - u * 0.6); c.fillStyle = `rgba(${200 + 55 * hs(i, 16)},${225},255,${0.9 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(px, py, s, 0, TAU); c.fill(); }
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9), rx = 380 + 620 * u; c.strokeStyle = `rgba(150,200,255,${0.4 * (1 - u) * Math.min(1, u * 8)})`; c.lineWidth = 3; c.beginPath(); c.ellipse(M, PY + 12 + 30 * u, rx, rx * 0.15, 0, 0, TAU); c.stroke(); } c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(210,232,255,.55)'; c.beginPath(); c.ellipse(M, PY, (X1 - X0) / 2 + 20, 11, 0, 0, TAU); c.fill();
};

/** jalur cahaya mencurah ke kolam gelap: jalur jatuh, percikan titik. */
export const Z0919LightWaterfall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
