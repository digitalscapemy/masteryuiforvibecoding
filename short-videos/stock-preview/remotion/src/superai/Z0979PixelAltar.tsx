// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const ST = rg(420, (i) => [Math.floor(hs(i, 1) * 192), Math.floor(hs(i, 2) * 108), 3 + Math.floor(hs(i, 3) * 7), 2 + Math.floor(hs(i, 4) * 3), hs(i, 5)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const q = 10, B = (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(Math.round(x) * q, Math.round(y) * q, Math.round(w) * q, Math.round(h) * q); }; const F = Math.floor(t * 80 + 1e-6), sn = (n, p = 0) => Math.sin(TAU * (n * F / 80 + p));
  B(0, 0, 192, 108, '#140f2b'); for (const [x, y, w, h, v] of ST) { const d = Math.hypot(x - 96, (y - 58) * 1.3), k = d < 34 ? 3 : d < 54 ? 2 : d < 78 ? 1 : 0; B(x, y, w, h, [['#1c1638', '#191333'], ['#2a2152', '#241c48'], ['#3a2f70', '#322863'], ['#4f4494', '#453a84']][k][v > 0.5 ? 1 : 0]); B(x, y, w, 1, ['#231b45', '#352a63', '#4a3d88', '#6a5db8'][k]); }
  for (let x = 0; x < 192; x++) { const a = 9 + 7 * Math.sin(x * 0.11) + 5 * Math.sin(x * 0.31 + 1) + (x % 13 < 3 ? 7 - Math.abs(x % 13 - 1) * 3 : 0) + 10 * Math.abs(x - 96) / 96; B(x, 0, 1, a, '#0b0819'); B(x, a, 1, 1, '#2a2152'); const g = 90 + 2 * Math.sin(x * 0.2) + 1.5 * Math.sin(x * 0.53); B(x, g, 1, 20, '#0f0b22'); B(x, g, 1, 1, '#5a4a9c'); B(x, g + 1, 1, 2, '#2f2560'); const sd = 22 + 5 * Math.sin(x * 0.7); if (x < 2) for (let y = 0; y < 108; y += 3) { const w = 8 + 6 * Math.sin(y * 0.13 + x * 2) + 3 * Math.sin(y * 0.4) + 10 * Math.abs(y - 54) / 54; B(x ? 192 - w : 0, y, w, 3, '#0b0819'); } }
  const by = Math.round(2.4 * sn(1)), pls = 0.5 + 0.5 * sn(2);
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = 30 + 3 * sn(2, i / 6); const x = 96 + r * Math.cos(a), y = 47 + by + r * 0.9 * Math.sin(a); B(x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 3 ? '#4fd8ff' : '#a8f4ff'); }
  // altar
  [[60, 84, 72, 7, '#4a3f7a'], [66, 78, 60, 6, '#5c5092'], [74, 72, 44, 6, '#6f63a8']].forEach(([x, y, w, h, k]) => { B(x, y, w, h, k); B(x, y, w, 1, '#a89ae8'); B(x, y + h - 1, w, 1, '#2a2152'); for (let i = 3; i < w - 2; i += 8) B(x + i, y + 2, 4, 2, pls > 0.5 || (i / 8 | 0) % 2 ? '#4fd8ff' : '#2f8fc0'); }); B(86, 69, 20, 3, '#8f82cc'); B(88, 68, 16, 1, '#7ff0ff');
  for (let y = 62 + by; y < 68; y++) { const w = 4 + (y % 2) * 2 + Math.round(2 * pls); B(96 - w, y, w * 2, 1, y % 2 ? '#2f8fc0' : '#4fd8ff'); }
  // kristal
  const cw = [1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 10, 10, 10, 10, 9, 9, 8, 7, 7, 6, 5, 5, 4, 3, 3, 2, 1, 1]; cw.forEach((w, i) => { const y = 34 + i + by; B(96 - w - 1, y, w * 2 + 2, 1, '#123a6b'); B(96 - w, y, w, 1, '#4fd8ff'); B(96, y, w, 1, '#2a8fd8'); B(96 - Math.ceil(w * 0.45), y, Math.ceil(w * 0.45), 1, '#a8f4ff'); if (w > 4) B(96 + w - 2, y, 2, 1, '#1a5fa8'); }); const sh = Math.floor(fr(F / 40) * 44) - 8; cw.forEach((w, i) => { const x = sh - i; if (x > -w && x < w - 1) B(96 + x, 34 + i + by, 2, 1, '#ffffff'); });
  for (const [dx, s, p] of [[-26, 1, 0.3], [26, 1, 0.8], [-38, 0, 0.6], [38, 0, 0.1]]) { const y = (s ? 46 : 58) + Math.round(3 * sn(1, p)); for (let i = 0; i < 9; i++) { const w = [0, 1, 2, 3, 3, 2, 2, 1, 0][i]; B(96 + dx - w, y + i, w + 1, 1, s ? '#e0a8ff' : '#b07af0'); B(96 + dx, y + i, w + 1, 1, '#7a3fd0'); } }
  // obor
  for (const x of [34, 156]) { B(x - 2, 62, 5, 22, '#3a2a1c'); B(x - 1, 62, 2, 22, '#6b4a2c'); B(x - 4, 58, 9, 4, '#8a7a9c'); B(x - 4, 58, 9, 1, '#cfc4e8'); const s = (F >> 1) % 4, H2 = [[1, 3, 4, 4, 3, 3, 2, 1], [2, 3, 4, 3, 3, 2, 1, 1], [1, 3, 3, 4, 3, 2, 2, 1], [2, 4, 4, 3, 2, 2, 1, 0]][s], of = [[0, 0, 0, 1, 1, 0, 0, 1], [0, 0, 1, 0, 0, -1, -1, 0], [0, 0, 0, -1, 0, 1, 1, 0], [0, 0, -1, -1, 0, 0, 1, 1]][s]; H2.forEach((w, i) => { B(x - w + of[i], 57 - i, w * 2 + 1, 1, '#ff7a2a'); if (w > 1) B(x - w + 1 + of[i], 57 - i, w * 2 - 1, 1, '#ffc23a'); if (w > 2) B(x - 1 + of[i], 57 - i, 3, 1, '#fff3b0'); }); c.globalAlpha = 0.1; for (const r of [14, 20, 26]) for (let y = -r; y <= r; y += 2) { const w = Math.floor(Math.sqrt(r * r - y * y) / 2) * 2 + (s % 2); B(x - w, 54 + y, w * 2, 2, '#ff9a4a'); } c.globalAlpha = 1; }
  for (let i = 0; i < 34; i++) { const k = fr(F / 80 * (1 + i % 2) + hs(i, 7)), x = 14 + 164 * hs(i, 8) + 3 * Math.sin(TAU * (k + hs(i, 9))), y = 92 - 66 * k; if (k < 0.9) B(x, y, 1, 1, ['#4fd8ff', '#e0a8ff', '#ffc23a'][i % 3]); } for (const [x, h] of [[18, 7], [24, 4], [48, 5], [140, 6], [172, 8], [166, 4]]) for (let i = 0; i < h; i++) { const w = Math.min(2, Math.ceil(i / 2)); B(x - w, 91 - h + i, w, 1, '#7ff0c0'); B(x, 91 - h + i, w + 1, 1, '#2f9f8a'); }
};

/** altar kristal terapung dalam gua piksel: kristal naik turun, obor. */
export const Z0979PixelAltar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
