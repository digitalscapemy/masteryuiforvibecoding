import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** kanvas piksel mengisi sendiri dengan matahari terbit | piksel muncul */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const Q = 12, IW = 52, IH = 36, HA = (x: number, y: number) => mod(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.35) % 1;
const d = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, w * Q, h * Q); }; d(0, 0, 160, 90, '#3b2f63'); for (let y = 0; y < 66; y += 6) for (let x = (y / 6) % 2 ? 0 : 6; x < 160; x += 12) d(x, y, 1, 1, '#4a3d78'); d(0, 66, 160, 1, '#8f6a8a'); d(0, 67, 160, 23, '#7a4a52'); for (let y = 67; y < 90; y += 5) { d(0, y, 160, 1, '#693c46'); for (let x = (y * 7) % 23; x < 160; x += 23) d(x, y, 1, 5, '#693c46'); }
d(10, 12, 30, 26, '#8a5a44'); d(12, 14, 26, 22, '#1d1a45'); N(9).forEach((i) => d(14 + (i * 7) % 23, 16 + (i * 5) % 17, 1, 1, wave(t, 3, i * 0.3) > 0 ? '#fff' : '#7f78c0')); d(28, 17, 5, 5, '#ffe9c0'); d(28, 17, 2, 2, '#1d1a45'); d(24, 14, 1, 22, '#8a5a44'); d(12, 24, 26, 1, '#8a5a44');
d(8, 58, 22, 3, '#b5764a'); d(10, 61, 2, 12, '#8a5433'); d(26, 61, 2, 12, '#8a5433'); [['#ff6a5a', 0], ['#ffc94a', 1], ['#5ad0c0', 2]].forEach(([k, i]) => { d(10 + +i * 6, 53, 4, 5, k as string); d(10 + +i * 6, 52, 4, 1, '#dfe6ee'); }); 
const X0 = 84, Y0 = 12; d(X0 + 25, 6, 3, 74, '#a86a42'); N(30).forEach((i) => { d(X0 + 12 - Math.floor(i / 3), 50 + i, 2, 1, '#a86a42'); d(X0 + 39 + Math.floor(i / 3), 50 + i, 2, 1, '#8a5433'); }); d(X0 - 4, Y0 + IH + 2, IW + 8, 3, '#c98a5a'); d(X0 - 2, Y0 - 2, IW + 4, IH + 4, '#f7f0e2'); d(X0, Y0, IW, IH, '#fffaf0');
const img = (x: number, y: number) => { const D = Math.hypot(x - 26, y - 21); if (y > 21) { const r = Math.abs(x - 26) < 2 + (y - 21) * 0.5 + (y % 2) * 2; return r && mod(y + Math.floor(t * 20), 3) ? '#ffd98a' : ['#3f5aa8', '#34498f', '#2b3a78', '#243066'][Math.floor((y - 22) / 4)]; } if (D < 9) return D < 7 ? '#fff0b0' : '#ffc95a'; const c2 = [6, 30, 42][Math.floor(HA(1, Math.floor(x / 18)) * 3)]; void c2; if ((y === 8 && x > 5 && x < 17) || (y === 7 && x > 8 && x < 14) || (y === 12 && x > 35 && x < 48) || (y === 11 && x > 39 && x < 45)) return '#ffd9c0'; return ['#4a3a8a', '#6a3f94', '#98478f', '#cf5a80', '#f27a5f', '#ffa35a'][Math.min(5, Math.floor((y + (HA(x, y) > 0.7 ? 1 : 0)) / 3.7))]; };
const k = trap(t, 0.02, 0.62, 0.86, 0.98), n: number[][] = []; for (let y = 0; y < IH; y++) for (let x = 0; x < IW; x++) { const th = 0.55 * (1 - Math.hypot(x - 26, y - 21) / 38) * -1 + 0.55 + HA(x, y) * 0.42; if (k >= th) d(X0 + x, Y0 + y, 1, 1, img(x, y)); else if (k > th - 0.06 && k > 0.01) n.push([x, y, th]); } n.forEach(([x, y, th]) => { const u = (th - k) / 0.06; d(X0 + x + Math.round((HA(y, x) - 0.5) * 26 * u), Y0 + y + Math.round(14 * u + (HA(x + 3, y) - 0.5) * 16 * u), 1, 1, img(x, y)); });
for (let j = 0; j < 9; j++) { const w = Math.round(Math.sqrt(81 - (j * 2 - 8) ** 2) * 2.6); d(56 - w, 76 + j, w * 2, 1, j % 2 ? '#c95a6a' : '#e88a7a'); } const tl = Math.round(1.4 * wave(t, 2)); d(49, 71, 11, 8, '#f2a04a'); d(56, 64, 9, 8, '#f2a04a'); d(56, 62, 2, 2, '#f2a04a'); d(63, 62, 2, 2, '#f2a04a'); d(50, 72, 2, 5, '#d97f30'); d(54, 72, 2, 4, '#d97f30'); d(46, 75 - Math.abs(tl), 3, 2, '#d97f30'); d(44 , 72 - tl, 2, 4, '#d97f30'); const bk = pulse(mod(t * 3), 0.5, 0.03) > 0.4; d(61, 67, 1, bk ? 1 : 2, '#2b1c30'); d(64, 67, 1, bk ? 1 : 2, '#2b1c30'); d(62, 69, 2, 1, '#ff8fa0'); d(57, 78, 3, 2, '#fff0dc'); d(51, 78, 3, 2, '#fff0dc');
};

export const Z0718PixelSelfEasel: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
