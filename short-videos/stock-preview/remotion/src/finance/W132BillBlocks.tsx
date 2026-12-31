import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art: permainan blok jatuh; blok bil berikon memenuhi telaga hingga melimpah, kemudian baris dipadam. */
const S = 8, CW = W / S, CH = H / S, U = 12, GX = 28, GY = 6, C = 8, R = 10;
// Papan: jawapan lengkap 8×10, setiap kepingan {sel, warna}. Jatuh ikut urutan.
const PCS: {c: [number, number][]; k: number}[] = [
  {c: [[0, 9], [1, 9], [2, 9], [3, 9]], k: 0}, {c: [[4, 9], [5, 9], [4, 8], [5, 8]], k: 1}, {c: [[6, 9], [7, 9], [7, 8], [7, 7]], k: 2}, {c: [[0, 8], [1, 8], [2, 8], [1, 7]], k: 3},
  {c: [[3, 8], [3, 7], [2, 7], [4, 7]], k: 4}, {c: [[6, 8], [6, 7], [5, 7], [6, 6]], k: 3}, {c: [[0, 7], [0, 6], [0, 5], [1, 6]], k: 2}, {c: [[2, 6], [3, 6], [4, 6], [5, 6]], k: 0},
  {c: [[7, 6], [7, 5], [6, 5], [7, 4]], k: 4}, {c: [[1, 5], [2, 5], [1, 4], [2, 4]], k: 1}, {c: [[3, 5], [4, 5], [5, 5], [4, 4]], k: 3}, {c: [[5, 4], [6, 4], [5, 3], [6, 3]], k: 1},
];
const PAL = [['#ff5d5d', '#ffb0a0', '#a8263a'], ['#ffc94a', '#fff0a8', '#b57a12'], ['#4fd18a', '#b6f5cd', '#1f7a4c'], ['#5aa9ff', '#c3e0ff', '#2459a8'], ['#c07bff', '#e6cdff', '#6a35a8']];
const ICON = ['..##..,.####.,######,.####.,.#..#.,.####.', '..##..,.#..#.,#....#,#....#,.#..#.,..##..', '...##.,..##..,.####.,..##..,.##...,#.....', '######,######,......,.##...,......,######', '..##..,..##..,.####.,######,######,.####.'].map((s) => s.split(','));
const r = mulberry32(12), STAR = Array.from({length: 70}, () => ({x: Math.floor(r() * CW), y: Math.floor(r() * CH), p: r()}));

export const W132BillBlocks: React.FC = () => {
  const t = (useT() + 0.62) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const off = document.createElement('canvas'); off.width = CW; off.height = CH; const g = off.getContext('2d', {willReadFrequently: true})!;
    const px = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    px(0, 0, CW, CH, '#0e2a26'); for (let y = 0; y < CH; y += 2) px(0, y, CW, 1, '#0c2521');
    for (let y = 0; y < CH; y += 12) for (let x = (y / 12) % 2 ? 0 : 6; x < CW; x += 12) px(x, y, 1, 1, '#1d4a42');
    STAR.forEach((s) => { const q = Math.sin(6.2832 * (t * 3 + s.p)); if (q > 0.2) px(s.x, s.y, 1, 1, q > 0.8 ? '#d6ffe8' : '#3d8a78'); });
    const N = PCS.length, T1 = 0.8, s = Math.min(N, (t / T1) * N), cur = Math.floor(s), u = s - cur, clr = t > T1 ? (t - T1) / (1 - T1) : -1;
    // bingkai
    const bw = C * U, bh = R * U; px(GX - 5, GY - 2, bw + 10, bh + 7, '#071512'); px(GX - 4, GY - 2, bw + 8, bh + 6, '#5fd0b0'); px(GX - 3, GY - 2, bw + 6, bh + 5, '#1b5a4c'); px(GX - 1, GY - 2, bw + 2, bh + 3, '#071512');
    for (let i = 0; i <= C; i++) px(GX + i * U, GY, 1, bh, '#0f2f29'); for (let j = 0; j <= R; j++) px(GX, GY + j * U, bw, 1, '#0f2f29');
    g.save(); g.beginPath(); g.rect(GX - 1, GY - 2, bw + 2, bh + 2); g.clip();
    const cell = (x: number, y: number, k: number, fl: boolean) => { const p = PAL[k]; px(x, y, U, U, p[2]); px(x, y, U - 1, U - 1, p[1]); px(x + 1, y + 1, U - 2, U - 2, fl ? '#ffffff' : p[0]); if (!fl) ICON[k].forEach((row, j) => [...row].forEach((ch, i) => ch === '#' && px(x + 3 + i, y + 3 + j, 1, 1, p[2]))); };
    const danger = s > 9 && clr < 0;
    if (danger && Math.floor(t * 40) % 2 === 0) px(GX, GY, bw, 2, '#ff5d5d');
    PCS.forEach((p, n) => {
      if (n > cur) return; let dy = 0, dx = 0;
      if (n === cur) { const min = Math.min(...p.c.map((q) => q[1])), h = (min + 5) * U, v = u < 0.45 ? (u / 0.45) * 0.35 : u < 0.62 ? 0.35 + ((u - 0.45) / 0.17) * 0.65 : 1; dy = -Math.round((h * (1 - v)) / 4) * 4; dx = u < 0.16 ? U * 2 : u < 0.3 ? U : 0; if (cur % 2) dx = -dx; const mn = Math.min(...p.c.map((q) => q[0])), mx = Math.max(...p.c.map((q) => q[0])); dx = Math.max(-mn * U, Math.min((C - 1 - mx) * U, dx)); }
      p.c.forEach(([cx, cy]) => { let y = cy * U + dy, fl = n === cur && u > 0.62 && u < 0.76; if (clr >= 0) { const row = R - 1 - cy, st = row * 0.075; const q = (clr - st) / 0.3; if (q > 0 && q < 0.6) fl = Math.floor(q * 16) % 2 === 0; if (q >= 0.6) return; void y; } if (cy * U + dy > -U) cell(GX + cx * U + dx, GY + y, p.k, fl); });
    });
    g.restore();
    if (clr >= 0) for (let i = 0; i < 40; i++) { const st = Math.floor(i / 5) * 0.075 + 0.18, q = (clr - st) / 0.3; if (q > 0 && q < 1) px(GX + bw / 2 + Math.cos(i * 2.4) * (10 + q * 74), GY + bh - 6 - Math.floor(i / 5) * U + Math.sin(i * 2.4) * q * 30 + q * q * 24, 2, 2, PAL[i % 5][q > 0.6 ? 0 : 1]); }
    // panel kanan: kepingan seterusnya + bar amaran
    const X = 142; px(X, 8, 40, 34, '#071512'); px(X + 1, 9, 38, 32, '#5fd0b0'); px(X + 2, 10, 36, 30, '#0c2521');
    const nx = PCS[(cur + 1) % N], ax = Math.min(...nx.c.map((q) => q[0])), ay = Math.min(...nx.c.map((q) => q[1])); nx.c.forEach(([cx, cy]) => { const p = PAL[nx.k]; px(X + 8 + (cx - ax) * 6, 15 + (cy - ay) * 6, 6, 6, p[2]); px(X + 8 + (cx - ax) * 6, 15 + (cy - ay) * 6, 5, 5, p[0]); px(X + 8 + (cx - ax) * 6, 15 + (cy - ay) * 6, 5, 1, p[1]); });
    px(X, 50, 12, 76, '#071512'); px(X + 1, 51, 10, 74, '#5fd0b0'); px(X + 2, 52, 8, 72, '#0c2521'); const lv = clr >= 0 ? 12 * Math.max(0, 1 - clr * 1.25) : s; for (let i = 0; i < 12; i++) if (i < lv) px(X + 3, 119 - i * 6, 6, 5, i > 8 ? (Math.floor(t * 40) % 2 && danger ? '#ffffff' : '#ff5d5d') : i > 4 ? '#ffc94a' : '#4fd18a');
    if (danger && Math.floor(t * 20) % 2 === 0) { px(X + 18, 58, 14, 2, '#ff5d5d'); for (let i = 0; i < 12; i++) px(X + 25 - Math.floor(i * 0.6) - 1, 54 + i, Math.floor(i * 0.6) * 2 + 2, 1, '#ff5d5d'); px(X + 24, 57, 2, 5, '#0e2a26'); px(X + 24, 63, 2, 2, '#0e2a26'); }
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.imageSmoothingEnabled = false; c.drawImage(off, 0, 0, W * 2, H * 2);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
