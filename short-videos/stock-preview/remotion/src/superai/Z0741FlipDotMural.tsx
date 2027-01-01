import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** papan flip-dot memaparkan ombak dan burung | titik flip */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#121214'; c.fillRect(0, 0, W, H); const G = 24, NX = 80, NY = 45, on = (x: number, y: number, T: number) => { for (let w = 0; w < 3; w++) { const b = 24 + w * 7 + 3.4 * Math.sin(x / (8 + w * 2.0) * 1 + TAU * (T * (w % 2 ? -2 : 2) + w * 0.3)) * 1 + 1.6 * Math.sin(x / 80 * TAU * (2 + w) - TAU * T * 2); const d = y - b; if (d >= 0 && d < 1.2) return 1; if (d > 1.2 && d < 7 && mod(x * 3 + y * 5 + w * 2, 9) < [1, 3, 4][w]) return 1; } if (y > 42) return 1; if (Math.hypot(x - 63, y - 9) < 5.2) return 1; if (Math.hypot(x - 63, y - 9) < 8.5 && Math.hypot(x - 63, y - 9) > 7.4 && mod(Math.round(Math.atan2(y - 9, x - 63) * 4 + T * TAU * 2), 3) === 0) return 1; for (let i = 0; i < 4; i++) { const bx = mod(T * 110 + i * 27, 110) - 14, by = 9 + (i * 5) % 11 + 1.5 * Math.sin(TAU * (T * 2 + i * 0.3)), dx = x - bx, f = 3.4 * Math.sin(TAU * (T * 8 + i * 0.27)); if (Math.abs(dx) < 7 && Math.abs(y - (by - Math.abs(dx) * f / 7 + 0.07 * dx * dx * 0.4)) < 0.75) return 1; } return 0; };
const dl = 1 / 120;
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const q = Math.floor(t * 60 + 1e-6), f = t * 60 - q + 0, a = on(i, j, mod(q / 60)), b = on(i, j, mod((q - 1) / 60)), x = i * G + 12, y = j * G + 12, fl = a !== b ? Math.cos(Math.PI * Math.min(1, f)) : -1, s = a !== b ? (fl > 0 ? b : a) : a, w = Math.max(0.1, Math.abs(fl)); c.fillStyle = '#1d1d21'; c.fillRect(x - 11, y - 11, 22, 22); c.fillStyle = s ? cm('#ffd21f', '#fff3a8', (1 - w) * 0.7 + 0.12 * (1 - j / NY)) : '#2b2b31'; c.beginPath(); c.ellipse(x, y, 10.2, 10.2 * w, -0.6, 0, TAU); c.fill(); if (s) { c.fillStyle = al('#ffffff', 0.28); c.beginPath(); c.ellipse(x - 2.6, y - 3.4 * w, 4, 2.2 * w, -0.6, 0, TAU); c.fill(); } } void dl;
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, al('#ffffff', 0.07)); g.addColorStop(0.5, al('#ffffff', 0)); g.addColorStop(1, al('#000000', 0.3)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};

export const Z0741FlipDotMural: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
