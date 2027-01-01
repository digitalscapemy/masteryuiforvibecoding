import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** bandar piksel dengan dron, tren, lampu | tren, dron */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const Q = 10, B1 = R(3, 22, (r, i) => ({x: i * 9, w: 7 + Math.floor(r() * 5), h: 22 + Math.floor(r() * 26), k: r()})), B2 = R(9, 15, (r, i) => ({x: i * 13 - 2, w: 9 + Math.floor(r() * 4), h: 16 + Math.floor(r() * 30), k: r(), c: Math.floor(r() * 4)})), SS = R(2, 80, (r) => [Math.floor(r() * 192), Math.floor(r() * 50), r()]);
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
const d = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, w * Q, h * Q); };
['#140f3a', '#1d1550', '#2b1c66', '#43257a', '#66308a', '#8f3d92', '#b94f92'].forEach((k, i) => { d(0, i * 12, 192, 13, k); if (i) for (let x = 0; x < 192; x += 2) d(x + (i % 2), i * 12 - 1, 1, 1, k); });
SS.forEach((s) => d(s[0], s[1], 1, 1, s[2] + 0.5 * wave(t, 2, s[2]) > 0.5 ? '#ffffff' : '#8f7fd0'));
for (let j = -9; j <= 9; j++) { const w = Math.round(Math.sqrt(90 - j * j)); d(150 - w, 20 + j, w * 2, 1, '#ffe9c4'); } d(146, 16, 3, 2, '#e9c79a'); d(153, 22, 4, 3, '#e9c79a'); d(148, 25, 2, 1, '#e9c79a');
B1.forEach((b) => { d(b.x, 86 - b.h, b.w, b.h + 20, '#33206e'); d(b.x, 86 - b.h, 1, b.h + 20, '#4a2f8c'); for (let y = 88 - b.h; y < 84; y += 4) for (let x = b.x + 2; x < b.x + b.w - 1; x += 3) if (mod(x * 7 + y * 13, 5) < 2) d(x, y, 1, 2, mod(x + y * 3 + Math.floor(t * 20), 17) < 2 ? '#33206e' : '#8f6fe0'); if (b.k > 0.7) { d(b.x + 3, 80 - b.h, 1, 6, '#4a2f8c'); d(b.x + 3, 79 - b.h, 1, 1, Math.floor(t * 20) % 4 < 2 ? '#ff5d7a' : '#5a2a5a'); } });
B2.forEach((b, n) => { const P = ['#1e1a4a', '#241550', '#181c52', '#2a1448'][b.c], H0 = 98 - b.h; d(b.x, H0, b.w, b.h + 12, P); d(b.x + b.w - 1, H0, 1, b.h + 12, '#110c30'); d(b.x, H0, b.w, 1, '#5a4fb0'); for (let y = H0 + 3; y < 96; y += 4) for (let x = b.x + 2; x < b.x + b.w - 2; x += 3) { const q = mod(x * 11 + y * 7 + n, 7), on = q < 3 && mod(q * 5 + x + Math.floor(t * 10), 10) > 0; d(x, y, 2, 2, on ? ['#ffd76a', '#7df0ff', '#ff8fc4'][q] : '#2f2a66'); } if (b.k > 0.6) { const on = Math.floor(t * 20 + n) % 5; d(b.x + 1, H0 + 8, 3, 10, '#0d0a26'); N(4).forEach((i) => d(b.x + 2, H0 + 9 + i * 2, 1, 1, on === i ? '#ffffff' : '#ff5db0')); } });
d(0, 74, 192, 2, '#6a5fc0'); d(0, 76, 192, 1, '#3a3180'); N(9).forEach((i) => { d(i * 24 + 6, 77, 3, 26, '#3a3180'); d(i * 24 + 6, 77, 1, 26, '#6a5fc0'); });
N(2).forEach((m) => { const x = mod(t * 320 + m * 160, 320) - 70; N(4).forEach((i) => { const X = x + i * 15; d(X, 67, 14, 7, '#e9edff'); d(X, 72, 14, 1, '#ff5db0'); N(3).forEach((w) => d(X + 2 + w * 4, 68, 3, 3, '#ffd76a')); d(X + 14, 70, 1, 3, '#6a5fc0'); }); d(x + 60, 68, 2, 6, '#e9edff'); d(x + 62, 70, 1, 4, '#e9edff'); d(x + 62, 72, 1, 1, '#fff6a8'); for (let i = 0; i < 10; i++) if (i % 2) d(x + 64 + i, 71 + Math.floor(i / 5), 1, 1, '#fff6a8'); });
N(4).forEach((i) => { const u = mod(t + i * 0.27), x = (i % 2 ? 1 - u : u) * 230 - 20, y = 26 + i * 8 + Math.round(2 * wave(t, 3, i * 0.3)), f = Math.floor(t * 60) % 2; d(x, y, 7, 2, '#dfe6ff'); d(x - 2, y - 1, f ? 4 : 2, 1, '#9fb0ff'); d(x + (f ? 5 : 7), y - 1, f ? 4 : 2, 1, '#9fb0ff'); d(x + 1, y + 2, 5, 4, '#e8a04e'); d(x + 3, y + 2, 1, 4, '#fff0c8'); d(x + (i % 2 ? 0 : 6), y, 1, 1, Math.floor(t * 20) % 2 ? '#ff5d7a' : '#7dffb0'); });
d(0, 100, 192, 8, '#0d0a26'); d(0, 100, 192, 1, '#4a3f98'); for (let x = -12; x < 192; x += 12) d(x + mod(0, 12), 104, 6, 1, '#4a3f98'); N(5).forEach((i) => { const x = mod(i * 47 + (i % 2 ? 1 : -1) * 235 * t * 2, 235) - 20, r = i % 2; d(x, 101 + r * 3, 9, 2, ['#ff5db0', '#7df0ff', '#ffd76a', '#9be86a', '#e9edff'][i]); d(x + 2, 100 + r * 3, 5, 1, '#2f2a66'); d(x + (r ? 9 : -1), 102 + r * 3, 1, 1, '#fff6a8'); });
};

export const Z0677PixelDistrict: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
