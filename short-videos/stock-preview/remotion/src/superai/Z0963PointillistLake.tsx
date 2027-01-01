// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const D = rg(15000, (i) => { const y = hs(i, 1) * 1130 - 25; return [hs(i, 2) * 1960 - 20, y, hs(i, 3), hs(i, 4), hs(i, 5), hs(i, 6)]; }), TRE = [[120, 560, 190, 300], [330, 590, 130, 210], [1700, 560, 170, 290], [1870, 580, 170, 330], [1530, 600, 90, 150]];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const OX = 960 + 40 * Math.sin(TAU * t), OY = 400 + 22 * Math.sin(TAU * 2 * t), HZ = 620; c.fillStyle = '#e9d9c4'; c.fillRect(0, 0, W, H); const pal = (L, h) => { const q = Math.min(L.length - 1, Math.floor(h * L.length)); return L[q]; };
  const SKY1 = ['#4a5fb0', '#5f7cc8', '#7a6cb8', '#8fa0dc', '#3f4f9c'], SKY2 = ['#f29a5c', '#f7b978', '#e8748c', '#fbd59a', '#c97ab0'], WAT1 = ['#34508f', '#4a72b0', '#5b5f9c', '#2f3f78', '#6f9fc4'], TR1 = ['#1f4a44', '#2f6b52', '#3a4a78', '#4f8a5c', '#6a4a78'], ORB = ['#fff6c9', '#ffe08a', '#ffd25c', '#fffbe6', '#ffb85c'], HAL = ['#ffd98a', '#ffc27a', '#ffeab0', '#f7a8a0'];
  for (let i = 0; i < D.length; i++) { const [x, y, h, q, p, s0] = D[i]; let C, s = 7 + 5 * s0; const sh = Math.sin(TAU * ((1 + i % 3) * t + p)), h2 = fr(h + 0.14 * sh); const wat = y > HZ + 12 * (q - 0.5), yy = wat ? 2 * HZ - y : y, wx = wat ? x + 26 * Math.sin(y * 0.06 - TAU * 2 * t) : x; const dO = Math.hypot(wx - OX, (yy - OY) * (wat ? 0.8 : 1)), cb = Math.sin(x * 0.006 + yy * 0.018 + 1.5 * Math.sin(x * 0.0031 + TAU * t)); let tr = false; for (const [a, b, w, k] of TRE) if (((wx - a) / w) ** 2 + ((yy - b + k * 0.42) / (k * 0.62)) ** 2 < 0.85 + 0.35 * q && yy < HZ) tr = true; const hl = 560 - yy < 46 + 26 * Math.sin(wx * 0.005) + 14 * q && yy > 480;
    if (dO < 128 + 10 * q) C = pal(ORB, h2); else if (dO < 250 && h > (dO - 128) / 150) C = pal(HAL, h2); else if (tr) C = pal(TR1, h2); else if (hl && yy < HZ) C = pal(['#5a5a9c', '#7a6ab0', '#4a6f98', '#8a6a9c'], h2); else { const k = cl(yy / HZ) + 0.24 * (q - 0.5) + 0.12 * cb; C = k > 0.55 ? pal(SKY2, h2) : pal(SKY1, h2); if (cb > 0.72 && k < 0.8) C = pal(['#fbe3c4', '#f7c9b8', '#dfe3f5'], h2); } if (wat && h > 0.56 && dO > 150) C = pal(WAT1, fr(h2 * 2)); if (wat) s *= 1.05; c.fillStyle = C; c.beginPath(); if (wat) c.ellipse(x, y, s * 1.5, s * 0.72, 0, 0, TAU); else c.arc(x, y, s * (1 + 0.1 * sh), 0, TAU); c.fill(); }
};

/** orb terapung di tasik daripada titik warna: titik berkelip, pantulan. */
export const Z0963PointillistLake: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
