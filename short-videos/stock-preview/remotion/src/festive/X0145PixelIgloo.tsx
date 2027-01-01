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

const PX = 12, CW = 160, CH = 90;
const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const N = 80, f = Math.floor(mod(t0) * N), t = f / N; const px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * PX, Math.round(y) * PX, w * PX, h * PX); };
  ['#0b1030', '#0e1740', '#122050', '#182c62', '#204074', '#2c5684'].forEach((k, i) => px(0, i * 11, CW, 12, k)); for (let i = 0; i < 6; i++) for (let x = i % 2; x < CW; x += 2) if (i) px(x, i * 11 - 1, 1, 1, ['#0b1030', '#0e1740', '#122050', '#182c62', '#204074'][i - 1]);
  rg(4, 60, (r, i) => { const b = wave(t, 2 + (i % 3), r()) > 0.2; px(r() * CW, r() * 46, 1, 1, b ? '#ffffff' : '#6a86b8'); return 0; }); px(132, 9, 8, 8, '#fff3c0'); px(130, 11, 12, 4, '#fff3c0'); px(134, 7, 4, 12, '#fff3c0'); px(134, 11, 2, 2, '#e6d28a'); px(137, 14, 1, 1, '#e6d28a');
  for (let x = 0; x < CW; x++) for (let b = 0; b < 3; b++) { const y = 14 + b * 8 + 5 * Math.sin(TAU * (x / 80 + t + b * 0.3)) + 3 * Math.sin(TAU * (x / 32 - t + b * 0.2)), h = 9 + 4 * Math.sin(TAU * (x / 53.3 + 2 * t + b * 0.4)); c.globalAlpha = 0.34; px(x, y, 1, Math.round(h), ['#39e08a', '#2fd0b0', '#8af0a0'][b]); c.globalAlpha = 0.6; px(x, y + Math.round(h), 1, 2, ['#8affc0', '#7af5e0', '#d0ffd0'][b]); c.globalAlpha = 1; }
  for (let x = 0; x < CW; x++) { const h = 8 + Math.round(6 * Math.abs(Math.sin(x / 13)) + 4 * Math.abs(Math.sin(x / 7.3 + 1))); px(x, 62 - h, 1, h, '#3f6a9a'); px(x, 62 - h, 1, h > 13 ? 3 : 1, '#cfe4f5'); }
  px(0, 62, CW, 28, '#dcebf7'); px(0, 62, CW, 1, '#ffffff'); rg(8, 46, (r, i) => { px(r() * CW, 65 + r() * 24, 3 + r() * 9, 1, i % 2 ? '#b5d0e8' : '#ffffff'); return 0; }); for (let x = 0; x < CW; x += 1) if (Math.sin(TAU * (x / 40 + t)) > 0.3) px(x, 63, 1, 1, '#9fe6c8');
  const IX = 48, IY = 72; for (let y = 0; y < 26; y++) { const w = Math.round(Math.sqrt(26 * 26 - (25 - y) ** 2 * 1) * 1.05 - 0 + (y > 0 ? 0 : 3)), Y = IY - 25 + y; for (let x = -w; x <= w; x++) { const row = Math.floor(y / 5), br = y % 5 === 4 || (x + 60 + (row % 2) * 4) % 9 === 0, lit = x + y * 0.3 < -4; px(IX + x, Y, 1, 1, br ? '#8fb4d6' : lit ? '#ffffff' : x > w * 0.45 ? '#b8d2e8' : '#dceaf6'); } px(IX - w, Y, 1, 1, '#5f8ab4'); px(IX + w, Y, 1, 1, '#5f8ab4'); }
  for (let y = 0; y < 15; y++) { const w = Math.round(Math.sqrt(Math.max(0, 81 - (y < 8 ? (8 - y) ** 2 : 0)))); px(IX + 6 - w, IY - 14 + y, w * 2, 1, '#c6dcef'); px(IX + 6 - w, IY - 14 + y, 2, 1, '#8fb4d6'); px(IX + 4 + w, IY - 14 + y, 2, 1, '#8fb4d6'); } const fl = Math.round(wave(t, 9) + wave(t, 5)); for (let y = 0; y < 11; y++) { const w = Math.round(Math.sqrt(Math.max(0, 30 - (y < 5 ? (5 - y) ** 2 : 0)))); px(IX + 6 - w, IY - 10 + y, w * 2, 1, y > 6 + fl * 0.5 ? '#ffd27a' : y > 3 ? '#f2963f' : '#8a4a2f'); } for (let i = 0; i < 5; i++) px(IX + 6 - 5 - i * 1, IY + 1 + i, 10 + i * 2, 1, i % 2 ? '#ffe2a6' : '#ffd08a');
  px(IX - 14, IY - 31, 6, 9, '#7a8fa6'); px(IX - 15, IY - 32, 8, 2, '#ffffff'); for (let i = 0; i < 7; i++) { const p = mod(t * 2 + i / 7), s = 2 + Math.round(p * 5); c.globalAlpha = p > 0.75 ? 0.4 : 0.85; px(IX - 12 + Math.round(4 * Math.sin(p * 7)) + p * 7, IY - 35 - p * 30, s, s, '#dfe9f2'); px(IX - 12 + Math.round(4 * Math.sin(p * 7)) + p * 7, IY - 35 - p * 30 + s - 1, s, 1, '#a9bed2'); c.globalAlpha = 1; }
  [[12, 66, 1], [84, 66, 0], [150, 68, 1], [128, 65, 0]].forEach(([x, y, b]) => { const h = b ? 20 : 13; px(x - 1, y - 2, 2, 3, '#5a4038'); for (let i = 0; i < h; i++) { const w = 1 + Math.floor((i % 7) * 0.7 + i * 0.16); px(x - w, y - 2 - h + i, w * 2, 1, i % 7 < 2 ? '#ffffff' : '#2f6a6a'); if (i % 7 >= 2) px(x, y - 2 - h + i, w, 1, '#23525a'); } });
  const wk = Math.floor(t * 40) % 2, X = -10 + t * 180, Y = 80 - (wk ? 1 : 0); px(X - 1, 81, 11, 1, '#a9c6e0'); px(X + 1, Y - 11, 7, 10, '#1c2540'); px(X + 2, Y - 15, 6, 5, '#1c2540'); px(X + 4, Y - 9, 4, 8, '#ffffff'); px(X + 5, Y - 14, 3, 3, '#ffffff'); px(X + 6, Y - 14, 1, 1, '#1c2540'); px(X + 8, Y - 13, 2, 1, '#ffa63a'); px(X + (wk ? 0 : 1), Y - 9, 2, 5, '#2c3a62'); px(X + 2 + wk, 80, 3, 1, '#ffa63a'); px(X + 6 - wk, 80, 3, 1, '#ffa63a'); px(X + 1, Y - 11, 7, 1, '#e5484a'); px(X, Y - 10, 2, 3, '#e5484a');
  for (let i = 0; i < 12; i++) { const a = X - 4 - i * 6; if (a > 0) { c.globalAlpha = 1 - i / 12; px(a, 82 + (i % 2), 2, 1, '#9fbedb'); c.globalAlpha = 1; } }
  rg(12, 80, (r, i) => { const k = 1 + (i % 2); px(mod((r() * CW + 3 * wave(t, 1, r())) / CW) * CW, mod(r() + t * k) * (CH + 2) - 1, i % 9 ? 1 : 2, i % 9 ? 1 : 2, '#ffffff'); return 0; });
};
export const X0145PixelIgloo: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0b1030'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
