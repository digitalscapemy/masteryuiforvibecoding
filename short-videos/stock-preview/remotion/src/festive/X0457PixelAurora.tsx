import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};

const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const P = 8, w = 240, h = 135, t = Math.floor(t0 * 120 + 1e-6) / 120, pal = ['#070a24', '#0d1440', '#1a2260', '#2a2f7e'], au = ['#0f5a5e', '#1f9a78', '#4fe0a0', '#b8ffd0'], pu = ['#3a2a7a', '#6a3fa8', '#b05fd0', '#f0a0e8'];
  const hz = 92, put = (x: number, y: number, f: string) => { c.fillStyle = f; c.fillRect(x * P, y * P, P, P); };
  const sky = (x: number, y: number): string => { const d = (B4[(y % 4) * 4 + (x % 4)] + 0.5) / 16, g = (y / hz) * 3, b = pal[Math.min(3, Math.floor(g + d * 0.98))]; let best = 0, col = b; for (let k = 0; k < 3; k++) { const yc = 30 + k * 12 + 9 * Math.sin(x * 0.036 + TAU * (t + k * 0.3)) + 5 * Math.sin(x * 0.083 - TAU * (2 * t - k * 0.2)), dy = yc - y, ray = 0.62 + 0.38 * Math.sin(x * 0.5 + 3 * Math.sin(x * 0.11 + TAU * t) + k * 2), v = dy > 0 ? Math.exp(-dy / (15 + 9 * ray)) * ray * (0.72 + 0.28 * Math.sin(x * 0.03 - TAU * t + k)) : Math.exp(dy / 2.4) * ray; if (v > best) { best = v; const q = v * 4.4 + d - 1; col = q < 0 ? b : (k === 1 ? pu : au)[Math.min(3, Math.floor(q))]; } } return col; };
  for (let y = 0; y < hz; y++) for (let x = 0; x < w; x++) put(x, y, sky(x, y));
  rng(4, 90, (r, i) => { const x = Math.floor(r() * w), y = Math.floor(r() * 70); if (wave(t, 1 + (i % 4), r()) > -0.5) put(x, y, i % 3 ? '#ffffff' : '#c9d6ff'); });
  const mt = (x: number, a: number, s: number, f: number) => Math.round(a * (0.5 + 0.5 * Math.sin(x * f + s)) + a * 0.5 * Math.abs(((x * f * 1.7 + s) % 2) - 1)); for (let x = 0; x < w; x++) { const a = 14 + mt(x, 20, 2, 0.045), b = 6 + mt(x, 12, 5, 0.07); for (let y = hz - a; y < hz; y++) put(x, y, y - (hz - a) < 4 + ((x * 7) % 5) ? '#c9d6f6' : (x + y) % 2 && y - (hz - a) < 11 ? '#8fa0d8' : '#39407f'); for (let y = hz - b; y < hz; y++) put(x, y, y - (hz - b) < 2 + (x % 3) ? '#8fa0d8' : '#232a60'); }
  for (let y = hz; y < 117; y++) for (let x = 0; x < w; x++) { const sy = Math.max(0, Math.round(hz - (y - hz) * 2.6)), sx = clamp(x + Math.round(1.6 * Math.sin(y * 0.9 + TAU * 2 * t)), 0, w - 1); put(x, y, (y + Math.floor(t * 40 + 1e-6)) % 5 === 0 && (x * 13 + y * 7) % 11 < 4 ? '#5f74c4' : sy > hz - 18 ? '#1a2158' : sky(sx, sy)); }
  for (let x = 0; x < w; x++) { const g = 110 + Math.round(3 * Math.sin(x * 0.05) + 1.5 * Math.sin(x * 0.16)); for (let y = g; y < h; y++) put(x, y, y - g < 2 ? '#ffffff' : (x + y) % 2 && y - g < 7 ? '#dfe8ff' : '#b4c4ee'); }
  const tree = (x: number, y: number, n: number) => { for (let j = 0; j < n; j++) { const q = 1 + (j % 4) + Math.floor(j / 5); for (let i = -q; i <= q; i++) put(x + i, y - n + j, j % 4 === 0 || i === -q ? '#dfe8ff' : '#16324a'); } put(x, y, '#3a2430'); put(x, y + 1, '#3a2430'); }; [[18, 114, 26], [34, 118, 20], [52, 113, 15], [222, 116, 28], [204, 120, 19], [150, 112, 12]].forEach(([x, y, n]) => tree(x, y, n));
  const X = 172, Y = 104; for (let j = 0; j < 10; j++) for (let i = 0; i < 24; i++) put(X + i, Y + j + 2, j % 3 === 2 ? '#4a2a24' : '#7a4630'); for (let j = 0; j < 9; j++) for (let i = -2 - j + 8; i < 18 + j; i++) put(X + i, Y - 7 + j, j < 7 ? '#ffffff' : '#c9d6f6'); [[3, 5], [16, 5]].forEach(([a, b]) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) put(X + a + i, Y + b + j, i === 2 || j === 2 ? '#a0581f' : '#ffd86a'); }); for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) put(X + 10 + i, Y + 5 + j, '#3a1c18'); for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) put(X + 17 + i, Y - 11 + j, j ? '#5a3a34' : '#fff'); ar(5, (i) => { const k = mod(t * 3 + i / 5), q = Math.floor(k * 16); ar(1 + Math.floor(k * 3), (m) => put(X + 18 + Math.round(Math.sin(q * 0.5 + i) * 2) + m, Y - 13 - q, k > 0.7 ? '#5f6aa0' : '#c9d6f6')); }); ar(12, (i) => put(X - 1 + i * 2, Y + 2 + (i % 2), ['#ff5f5f', '#ffe06a', '#6affb0'][(i + Math.floor(t * 20 + 1e-6)) % 3]));
};
export const X0457PixelAurora: React.FC = () => <Cv d={draw} />;
