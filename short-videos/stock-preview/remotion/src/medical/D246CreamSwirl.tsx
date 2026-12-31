import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro kosmetik: pusaran krim dalam balang mawar, dilorek per piksel sebagai medan ketinggian; titis serum emas mengikut arus. */
const NW = 720, NH = 720, r = mulberry32(6);
const DR = Array.from({length: 9}, (_, i) => ({a: (i / 9) * TAU + r() * 0.3, d: 0.36 + r() * 0.42, s: 9 + r() * 12}));
export const D246CreamSwirl: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!, im = g.createImageData(NW, NH), D = im.data, F = new Float32Array((NW + 1) * (NH + 1));
    const A = TAU * t;
    for (let y = 0; y <= NH; y++) for (let x = 0; x <= NW; x++) {
      const dx = (x - 360) / 350, dy = (y - 360) / 350, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      // dua lengan spiral, puncak di tengah
      const s = (a - A) * 1 + d * 8.6, rg = 0.5 + 0.5 * Math.sin(s * 2 / 2 * 2), soft = rg ** 0.75;
      F[y * (NW + 1) + x] = (soft * 0.17 * Math.min(1, d * 3.2) * (1 - d * 0.32) + 0.44 * Math.exp(-((d / 0.2) ** 2)) + 0.07 * Math.exp(-(((d - 0.98) / 0.05) ** 2)) + 0.012 * Math.sin(s * 6 + d * 20) * Math.min(1, d * 3)) * 150;
    }
    for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
      const o = (y * NW + x) * 4, k = y * (NW + 1) + x, d = Math.hypot(x - 360, y - 360) / 350; if (d > 1.01) continue;
      const nx = F[k] - F[k + 1], ny = F[k] - F[k + NW + 1], L = 1 / Math.sqrt(nx * nx + ny * ny + 0.62), X = nx * L, Y = ny * L, Z = 0.787 * L;
      const di = Math.max(0, -X * 0.5 - Y * 0.58 + Z * 0.64), hx = -0.29, hy = -0.34, hz = 0.895, sp = Math.max(0, X * hx + Y * hy + Z * hz) ** 46, ao = Math.min(1, 0.72 + F[k] / 80), v = Math.min(1.08, (0.7 + di * 0.37) * ao);
      D[o] = Math.min(255, 262 * v + sp * 50); D[o + 1] = Math.min(255, 238 * v ** 1.45 + sp * 52); D[o + 2] = Math.min(255, 230 * v ** 1.5 + sp * 52); D[o + 3] = 255 * Math.min(1, (1.01 - d) * 90);
    }
    const c = document.createElement('canvas'); c.width = NW; c.height = NH; c.getContext('2d', {willReadFrequently: true})!.putImageData(im, 0, 0);
    g.setTransform(2, 0, 0, 2, 0, 0); g.imageSmoothingQuality = 'high';
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#fbe6e3'); bg.addColorStop(0.5, '#f4c9c6'); bg.addColorStop(1, '#dd9a9d'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const CX = 1290, CY = 545, R = 452;
    const sh = g.createRadialGradient(CX + 50, CY + 66, R * 0.8, CX + 50, CY + 66, R * 1.34); sh.addColorStop(0, 'rgba(120,44,54,0.6)'); sh.addColorStop(1, 'rgba(120,44,54,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    const ring = (q: number, a: string, b: string, m: string) => {const l = g.createLinearGradient(CX - q, CY - q, CX + q, CY + q); l.addColorStop(0, a); l.addColorStop(0.5, m); l.addColorStop(1, b); g.fillStyle = l; g.beginPath(); g.arc(CX, CY, q, 0, TAU); g.fill();};
    ring(R + 36, '#fff4f1', '#c4727a', '#f0b6b4'); ring(R + 18, '#c97f84', '#fff1ee', '#e3a3a4'); ring(R + 4, '#a85a63', '#d99396', '#b86c74');
    g.drawImage(c, CX - R, CY - R, R * 2, R * 2);
    // titis serum emas
    for (const d of DR) {
      const a = d.a + A, x = CX + Math.cos(a) * d.d * R, y = CY + Math.sin(a) * d.d * R, s = d.s * (1 + 0.08 * Math.sin(TAU * (3 * t) + d.a * 3)) * 1.7;
      g.fillStyle = 'rgba(150,80,40,0.35)'; g.beginPath(); g.ellipse(x + s * 0.34, y + s * 0.44, s, s * 0.94, 0, 0, TAU); g.fill();
      const q = g.createRadialGradient(x - s * 0.35, y - s * 0.4, 0, x, y, s); q.addColorStop(0, '#fff6cf'); q.addColorStop(0.35, '#ffcf66'); q.addColorStop(0.8, '#e09a2a'); q.addColorStop(1, '#ffe3a0'); g.fillStyle = q; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(x - s * 0.36, y - s * 0.42, s * 0.24, s * 0.15, -0.7, 0, TAU); g.fill();
    }
    // kilau pada bibir balang
    for (const [a0, w] of [[-2.5, 0.5], [0.7, 0.3]]) {g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(CX, CY, R + 27, a0 + Math.sin(A) * 0.12, a0 + w + Math.sin(A) * 0.12); g.stroke();}
  });
  return <AbsoluteFill style={{background: '#f4c9c6'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
