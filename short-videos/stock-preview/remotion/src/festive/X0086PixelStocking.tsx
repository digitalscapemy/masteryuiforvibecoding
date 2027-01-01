import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const Q = 8, GW = 240, GH = 135;
const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const t = Math.floor(t0 * 120 + 1e-6) / 120, f = Math.round(t * 120), px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); };
  px(0, 0, GW, GH, '#3b2a5c'); for (let j = 0; j < 12; j++) for (let i = 0; i < 21; i++) if ((i + j) % 2) px(i * 12, j * 10, 6, 5, '#43316a'); px(0, 112, GW, 23, '#6b3f3a'); for (let i = 0; i < 5; i++) px(0, 112 + i * 5, GW, 1, '#552f2f'); for (let i = 0; i < 24; i++) px((i * 23) % 240, 112 + (i % 5) * 5, 1, 5, '#552f2f'); px(0, 110, GW, 2, '#8a5a4a');
  // tingkap
  px(16, 20, 44, 44, '#d9a066'); px(19, 23, 38, 38, '#1c2450'); for (let i = 0; i < 26; i++) { const x = 19 + ((i * 17) % 38), y = 23 + mod(i * 0.37 + t * (1 + (i % 2))) * 37; px(x, y, 1, 1, '#ffffff'); } px(19, 56, 38, 5, '#dfe9ff'); px(37, 23, 2, 38, '#d9a066'); px(19, 41, 38, 2, '#d9a066'); px(13, 64, 50, 3, '#f0c48a');
  // perapian
  const X = 128; px(X - 6, 40, 108, 7, '#d9a066'); px(X - 6, 40, 108, 2, '#f7d6a0'); px(X, 47, 96, 65, '#a4453f'); for (let j = 0; j < 11; j++) for (let i = 0; i < 9; i++) { const x = X + i * 12 - (j % 2) * 6; const a = Math.max(X, x), b = Math.min(X + 96, x + 11); if (b > a) px(a, 47 + j * 6, b - a, 5, (i * 3 + j) % 4 ? '#c05a4c' : '#d0705c'); } px(X + 58, 66, 32, 46, '#2a1420'); px(X + 56, 64, 36, 3, '#7a2f34'); px(X + 56, 64, 3, 48, '#7a2f34'); px(X + 89, 64, 3, 48, '#7a2f34');
  for (let i = 0; i < 24; i++) { const h = 14 + 9 * Math.sin(i * 1.3 + 1) + 6 * Math.sin(TAU * (t * 6 + i * 0.27)) + 4 * Math.sin(TAU * (t * 10 + i * 0.41)); const e = 1 - Math.abs(i - 11.5) / 14, H1 = Math.max(2, h * e * 1.2 + 4); px(X + 62 + i, 107 - H1, 1, H1, '#ff6a2a'); px(X + 62 + i, 107 - H1 * 0.68, 1, H1 * 0.68, '#ffb52e'); px(X + 62 + i, 107 - H1 * 0.34, 1, H1 * 0.34, '#fff0a0'); } px(X + 61, 105, 26, 3, '#7a4a2a'); px(X + 64, 108, 22, 3, '#5c3420'); px(X + 61, 105, 2, 3, '#d9a066');
  for (let i = 0; i < 9; i++) { const p = mod(i * 0.31 + t * (2 + (i % 2))); px(X + 64 + ((i * 7) % 22), 96 - p * 26, 1, 1, p < 0.5 ? '#ffe07a' : '#ff8a3a'); }
  // barang melompat
  const SX = X + 10; const hop = (p: number) => { const q = mod(t * 2 + p); return q < 0.5 ? Math.round(Math.sin(q * 2 * Math.PI) * 26) : 0; };
  let h = hop(0); { const x = SX + 4, y = 50 - h; px(x, y - 12, 9, 12, '#3fb8e0'); px(x + 3, y - 12, 3, 12, '#fff3a0'); px(x, y - 8, 9, 2, '#fff3a0'); px(x + 1, y - 15, 3, 3, '#fff3a0'); px(x + 5, y - 15, 3, 3, '#fff3a0'); }
  h = hop(0.33); { const x = SX + 15, y = 50 - h; for (let k = 0; k < 15; k++) px(x, y - 15 + k, 3, 1, k % 4 < 2 ? '#ff4a5a' : '#ffffff'); px(x + 1, y - 18, 6, 3, '#ffffff'); px(x + 6, y - 17, 3, 5, '#ff4a5a'); px(x, y - 17, 2, 2, '#ff4a5a'); }
  h = hop(0.66); { const x = SX + 25, y = 50 - h; px(x - 1, y - 15, 3, 3, '#b0703a'); px(x + 7, y - 15, 3, 3, '#b0703a'); px(x, y - 14, 9, 8, '#c98a4a'); px(x + 2, y - 11, 1, 2, '#2a1420'); px(x + 6, y - 11, 1, 2, '#2a1420'); px(x + 3, y - 9, 3, 2, '#f0c48a'); px(x + 4, y - 9, 1, 1, '#2a1420'); px(x, y - 6, 9, 6, '#b0703a'); }
  // stoking
  const sw = Math.round(Math.sin(TAU * t * 2)); px(SX + 2, 44, 36, 4, '#2a1420'); for (let y = 0; y < 52; y++) { const s = Math.round((sw * y) / 30); let a = 4, b = 36; if (y > 33) { a = 4 - Math.min(14, (y - 33) * 1.7); if (y > 44) { a += (y - 44) * 1.2; } b = 36 - Math.max(0, y - 40) * 1.3; } const col = y > 33 && a < 2 ? '' : ''; void col; px(SX + a + s - 1, 52 + y, b - a + 2, 1, '#6b1428'); for (let x = Math.round(a); x < b; x++) { let k = y < 24 && y > 20 ? '#ffffff' : y > 8 && y < 20 && Math.abs(x - 20) + Math.abs(y - 14) < 5 ? '#ffe07a' : '#e0334a'; if (x > b - 5) k = mix(k, '#6b1428', 0.3); if (x < a + 3) k = mix(k, '#ffffff', 0.18); if (y > 33 && x < a + 9 && x < 4) k = '#3fa56a'; if (y > 28 && y < 42 && x > b - 8) k = '#3fa56a'; px(SX + x + s, 52 + y, 1, 1, k); } }
  px(SX, 47, 41, 11, '#ffffff'); px(SX, 56, 41, 2, '#cfd6f0'); for (let i = 0; i < 7; i++) px(SX + i * 6, 58, 4, 2, '#ffffff');
  // kalungan + bintang
  for (let i = 0; i < 27; i++) { const x = X - 6 + i * 4, y = 45 + Math.round(3 * Math.abs(Math.sin(i * 0.48))); px(x, y, 5, 3, i % 2 ? '#2f8f5a' : '#3fae6c'); const on = (i + Math.floor(f / 10)) % 3 === 0; if (i % 2) px(x + 1, y + 1, 2, 2, on ? '#ffffff' : ['#ff5a6a', '#ffe07a', '#5ad0ff'][i % 3]); }
  px(X + 72, 26, 5, 14, '#fff3e0'); px(X + 73, 20 - (f % 20 < 10 ? 1 : 0), 3, 6, '#ffb52e'); px(X + 74, 22, 1, 3, '#fff6c0'); px(X + 84, 30, 5, 10, '#fff3e0'); px(X + 85, 24 - (f % 20 < 10 ? 0 : 1), 3, 6, '#ffb52e'); px(X + 86, 26, 1, 3, '#fff6c0');
  [[74, 104, '#e0334a', '#ffe07a', 14, 12], [92, 106, '#3f7ae0', '#ffffff', 12, 10], [60, 107, '#3fa56a', '#ff8ab0', 11, 9]].forEach(([x, y, a, b, w, hh]) => { px(+x, +y - 4, +w, +hh, a as string); px(+x + Math.floor(+w / 2) - 1, +y - 4, 2, +hh, b as string); px(+x, +y, +w, 1, b as string); px(+x + Math.floor(+w / 2) - 3, +y - 6, 2, 2, b as string); px(+x + Math.floor(+w / 2) + 1, +y - 6, 2, 2, b as string); });
  const gl = 0.1 + 0.04 * Math.sin(TAU * t * 6); c.fillStyle = `rgba(255,150,60,${gl})`; for (let k = 0; k < 4; k++) { const r = 20 + k * 14; c.fillRect((X + 74 - r) * Q, (94 - r * 0.8) * Q, r * 2 * Q, r * 1.6 * Q); }
  for (let i = 0; i < 5; i++) { const q = mod(t * 2 + i * 0.2); if (q < 0.4) { const x = SX + 6 + i * 7, y = 30 - i * 3; px(x, y - 1, 1, 3, '#fff6c0'); px(x - 1, y, 3, 1, '#fff6c0'); } }
};
export const X0086PixelStocking: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#3b2a5c'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
