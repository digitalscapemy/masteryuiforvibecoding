import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const PX = 10, CW = 192, CH = 108;
const HZ = [[0, 20, 46, '#a8503c', '#7f3a2e', 0], [21, 17, 54, '#5a4a5e', '#433648', 1], [39, 19, 48, '#c98a5a', '#a06a42', 2], [59, 16, 58, '#8a3f34', '#682d28', 0], [76, 21, 44, '#3f5a6e', '#2e4454', 1], [98, 18, 56, '#b86a4a', '#904e36', 2], [117, 17, 50, '#6e5a4a', '#524236', 0], [135, 20, 46, '#a34a44', '#7c3632', 1], [156, 17, 57, '#4f6a5a', '#3a5044', 2], [174, 19, 49, '#c27a52', '#985c3c', 0]] as [number, number, number, string, string, number][];
const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const N = 100, t = Math.floor(mod(t0) * N) / N, BY = 78; const px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * PX, Math.round(y) * PX, w * PX, h * PX); };
  ['#0a1030', '#0f183f', '#15214e', '#1d2c5e', '#283a70'].forEach((k, i) => { px(0, i * 16, CW, 17, k); if (i) for (let x = i % 2; x < CW; x += 2) px(x, i * 16 - 1, 1, 1, k); }); rg(4, 70, (r, i) => { px(r() * CW, r() * 40, 1, 1, wave(t, 1 + (i % 4), r()) > 0 ? '#ffffff' : '#5f74a8'); return 0; }); px(160, 8, 8, 10, '#fff0c0'); px(159, 10, 10, 6, '#fff0c0'); px(161, 7, 6, 12, '#fff0c0'); px(163, 11, 2, 2, '#e0cc90');
  const house = (x: number, w: number, h: number, a: string, b: string, g: number, i: number) => { const y = BY - h; px(x, y, w, h, a); for (let j = 0; j < h; j += 3) for (let k = (j % 2) * 3; k < w; k += 6) px(x + k, y + j, 2, 1, b); px(x + w - 2, y, 2, h, b); const m = x + w / 2; if (g === 0) for (let j = 0; j < 4; j++) { px(x + j * 2 + 1, y - 2 - j * 3, w - j * 4 - 2, 3, a); px(x + j * 2, y - 3 - j * 3, 3, 1, '#ffffff'); px(x + w - 3 - j * 2, y - 3 - j * 3, 3, 1, '#ffffff'); } else if (g === 1) { for (let j = 0; j < 9; j++) { const q = Math.round((w / 2) * (1 - (j / 10) ** 1.6)); px(m - q, y - 1 - j, q * 2, 1, a); px(m - q - 1, y - 1 - j, 2, 1, '#ffffff'); px(m + q - 1, y - 1 - j, 2, 1, '#ffffff'); } px(m - 3, y - 11, 6, 2, '#ffffff'); } else { px(m - 4, y - 10, 8, 10, a); px(m - 5, y - 11, 10, 1, '#ffffff'); px(x, y - 2, w, 2, '#ffffff'); px(m - 7, y - 4, 3, 2, '#e8ddc8'); px(m + 4, y - 4, 3, 2, '#e8ddc8'); } px(m - 1, y - 6, 2, 3, '#1a1a2c'); px(m - 0.5, y - 9, 1, 2, '#1a1a2c');
    for (let r = 0; r < Math.floor((h - 14) / 10); r++) for (let q = 0; q < 3; q++) { const wx = x + 2 + Math.round((q * (w - 8)) / 2), wy = y + 4 + r * 10, on = mod(t + ((i * 7 + r * 5 + q * 3) % 17) / 17) < 0.64; px(wx - 1, wy - 1, 6, 8, '#e8ddc8'); px(wx, wy, 4, 6, on ? ((i + r + q) % 3 ? '#ffd070' : '#ffb04a') : '#1c2644'); px(wx, wy + 2, 4, 1, '#e8ddc8'); if (on && (i + q + r) % 5 === 0) { px(wx + 1, wy + 4, 2, 2, '#3a7a4a'); px(wx + 1, wy + 3, 1, 1, '#e5483a'); } px(wx - 1, wy + 7, 6, 1, '#ffffff'); } const d = x + Math.round(w / 2) - 2; px(d - 1, BY - 10, 6, 10, '#e8ddc8'); px(d, BY - 9, 4, 9, ['#2f5a4a', '#8a2f2a', '#24406a'][i % 3]); px(d + 1, BY - 7, 2, 2, '#3f9a5a'); px(d - 2, BY - 1, 8, 1, '#bfc8d8'); };
  HZ.forEach(([x, w, h, a, b, g], i) => house(x, w, h, a, b, g, i)); px(0, BY, CW, 4, '#8a93a8'); px(0, BY, CW, 2, '#ffffff'); for (let x = 0; x < CW; x += 8) px(x, BY + 2, 1, 2, '#6a7288');
  [[14, 1], [66, 0], [112, 1], [168, 0]].forEach(([x, k]) => { px(x, BY - 14, 1, 15, '#141a30'); px(x - 1, BY - 17, 3, 3, '#ffe6a0'); px(x - 1, BY - 18, 3, 1, '#ffffff'); c.globalAlpha = 0.16 + 0.05 * (wave(t, 2, k * 0.3) > 0 ? 1 : 0); px(x - 5, BY - 20, 11, 10, '#ffcf70'); px(x - 3, BY - 22, 7, 14, '#ffcf70'); c.globalAlpha = 1; }); [[88, 1], [148, 1]].forEach(([x]) => { px(x, BY - 4, 4, 1, '#c9352f'); px(x - 2, BY - 2, 3, 3, '#20283f'); px(x + 3, BY - 2, 3, 3, '#20283f'); px(x - 1, BY - 1, 1, 1, '#8a93a8'); px(x + 4, BY - 1, 1, 1, '#8a93a8'); px(x + 4, BY - 6, 1, 3, '#c9352f'); px(x, BY - 5, 2, 1, '#ffffff'); });
  for (let y = BY + 4; y < CH; y++) { const src = BY - (y - BY - 4) * 1.6; const d = Math.round(1.4 * Math.sin(TAU * (t * 3 - y * 0.21))); px(0, y, CW, 1, y % 2 ? '#13284c' : '#102244'); for (const [x, w, h, a, , ] of HZ) if (src > BY - h) { c.globalAlpha = 0.42; px(x + d, y, w, 1, a); c.globalAlpha = 1; } HZ.forEach(([x, w, h], i) => { const r = Math.floor((src - (BY - h) - 4) / 10), f = mod(src - (BY - h) - 4, 1) * 0 + ((src - (BY - h) - 4) % 10); if (r >= 0 && r < Math.floor((h - 14) / 10) && f < 6) for (let q = 0; q < 3; q++) { const on = mod(t + ((i * 7 + r * 5 + q * 3) % 17) / 17) < 0.64; if (on) { c.globalAlpha = 0.6; px(x + 2 + Math.round((q * (w - 8)) / 2) + d, y, 4, 1, '#f2b450'); c.globalAlpha = 1; } } }); }
  rg(8, 34, (r) => { const y = BY + 6 + Math.floor(r() * 23), x = mod(r() + t) * CW; px(x, y, 3 + r() * 6, 1, '#4f78a8'); return 0; });
  const X = CW + 10 - mod(t + 0.55) * (CW + 62), bb = wave(t, 4) > 0 ? 1 : 0, Y = 93 + bb; px(X + 2, Y, 38, 5, '#8a2f2a'); px(X, Y - 1, 42, 2, '#f0e2c8'); px(X + 4, Y + 5, 34, 1, '#5f1f1e'); px(X + 12, Y - 8, 22, 7, '#2f5a4a'); px(X + 11, Y - 10, 24, 2, '#ffffff'); for (let k = 0; k < 4; k++) px(X + 14 + k * 5, Y - 7, 3, 4, '#ffd070'); px(X + 30, Y - 14, 2, 4, '#20283f'); for (let k = 0; k < 4; k++) { const p = mod(t * 6 + k / 4); c.globalAlpha = 1 - p; px(X + 31 + p * 14, Y - 16 - p * 9, 2 + Math.round(p * 2), 2, '#c9d3e6'); c.globalAlpha = 1; } for (let k = 0; k < 10; k++) px(X + 2 + k * 4, Y + 1, 1, 1, (k + Math.floor(t * 50)) % 2 ? '#ffe070' : '#e5483a'); px(X + 42, Y + 4, 8, 1, '#a9c6e6'); px(X + 44, Y + 6, 10, 1, '#6f98c4');
  rg(12, 110, (r, i) => { px(mod(r() * CW + 2 * wave(t, 1, r()), CW as never) * 0 + mod((r() * CW + 3 * wave(t, 1, r())) / CW) * CW, mod(r() + t * (1 + (i % 2))) * (CH + 2) - 1, 1, 1, '#ffffff'); return 0; });
};
export const X0171CanalHouses: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0a1030'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
