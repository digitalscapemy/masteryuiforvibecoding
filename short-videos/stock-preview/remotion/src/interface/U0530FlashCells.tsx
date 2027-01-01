// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;

/** sel storan pepejal terisi cahaya | sel terisi baris demi baris | papan litar | atas | corak UI | teal, hitam | tepi */
export const U0530FlashCells: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#050b0e'; c.fillRect(0, 0, W, H); const g0 = c.createLinearGradient(0, 0, W, H); g0.addColorStop(0, '#0b2028'); g0.addColorStop(0.5, '#071419'); g0.addColorStop(1, '#0c1f26'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
    const BX = 4, BY = 3, bw = 456, bh = 336;
    for (let by = 0; by < BY; by++) for (let bx = 0; bx < BX; bx++) { const X = 14 + bx * (bw + 22), Y = 14 + by * (bh + 22), id = by * BX + bx, ph = fr(t - ((id * 5) % 12) / 12), fill = ph < 0.62 ? ph / 0.62 : 1, er = ph > 0.84 ? (ph - 0.84) / 0.16 : 0; c.fillStyle = '#091a20'; c.beginPath(); c.roundRect(X, Y, bw, bh, 14); c.fill(); c.strokeStyle = '#1f4a55'; c.lineWidth = 2.5; c.stroke();
      const nx = 14, ny = 10, tot = nx * ny, n = fill * tot; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = j * nx + (j % 2 ? nx - 1 - i : i), x = X + 20 + i * 30, y = Y + 18 + j * 30.6, d = n - o, on = ph < 0.62 ? cl(d) : 1, hot = ph < 0.62 ? Math.exp(-Math.max(0, d) * 0.28) * cl(d) : 0, r = mulberry32(o * 7 + id * 300)(), er2 = cl(er * 1.6 - (i + j) / (nx + ny) * 0.6), v = on * (1 - er2) * (0.35 + 0.55 * r) + 0.08 * (Math.sin(TAU * (t * 3 + r)) * 0.5 + 0.5); c.fillStyle = `rgb(${Math.round(10 + 40 * v + 200 * hot)},${Math.round(40 + 190 * v + 60 * hot)},${Math.round(50 + 160 * v + 60 * hot)})`; c.beginPath(); c.roundRect(x, y, 25, 25, 5); c.fill(); if (hot > 0.15) { const g = c.createRadialGradient(x + 12, y + 12, 2, x + 12, y + 12, 40); g.addColorStop(0, `rgba(120,255,235,${0.6 * hot})`); g.addColorStop(1, 'rgba(120,255,235,0)'); c.fillStyle = g; c.fillRect(x - 28, y - 28, 80, 80); } if (v > 0.2) { c.fillStyle = `rgba(255,255,255,${0.16 * v})`; c.fillRect(x + 4, y + 4, 17, 4); } }
      c.strokeStyle = '#2f7f88'; c.lineWidth = 3; }
    for (let k = 0; k < 2; k++) { const y = 361 + k * 358; for (let m = 0; m < 3; m++) { c.strokeStyle = '#1f5f68'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, y - 6 + m * 6); c.lineTo(W, y - 6 + m * 6); c.stroke(); for (let p = 0; p < 5; p++) { const x = fr(p / 5 + t * (m % 2 ? 1 : -1) * 2 + m * 0.13) * (W + 200) - 100; const g = c.createLinearGradient(x - 60, 0, x + 60, 0); g.addColorStop(0, 'rgba(140,255,240,0)'); g.addColorStop(0.5, 'rgba(180,255,245,0.95)'); g.addColorStop(1, 'rgba(140,255,240,0)'); c.strokeStyle = g; c.beginPath(); c.moveTo(x - 60, y - 6 + m * 6); c.lineTo(x + 60, y - 6 + m * 6); c.stroke(); } } }
  });
  return (
    <AbsoluteFill style={{background: '#050b0e'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
