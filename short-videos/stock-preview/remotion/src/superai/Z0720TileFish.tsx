import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** kepingan mozek tersusun jadi ikan | jubin hinggap */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const TL = R(11, 80 * 45, (r, i) => ({x: (i % 80) * 24.3 + 10, y: Math.floor(i / 80) * 24.3 + 8, k: r(), a: (r() - 0.5) * 0.22}));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#e9e2d2'; c.fillRect(0, 0, W, H); const CX = 960, CY = 540, w = TAU * t;
for (const q of TL) { const dx = (q.x - CX) / 1, x = -dx, bend = 34 * Math.sin(x / 210 + w * 3) * ss(-120, 560, x), y = q.y - CY - bend, bd = (x / 430) ** 2 + (y / (168 * (1 - 0.35 * ss(0, 420, x)))) ** 2, tf = x > 330 && x < 650 && Math.abs(y) < (x - 330) * 0.72 * (1 - 0.25 * Math.exp(-((Math.abs(y) / 50) ** 2))) && Math.abs(y) > (x - 540) * 0.9, fn = x > -170 && x < 180 && y < -110 && y > -110 - 120 * Math.sin((x + 170) / 350 * Math.PI) - 20 * Math.sin(x / 30 + w * 2), pf = Math.hypot((x + 60) / 110, (y - 150 - 20 * Math.sin(w * 3)) / 62) < 1; let col = '', fi = 0;
  if (bd < 1) { fi = 1; const sc = Math.sin(x / 19 + Math.round(y / 24) % 2 * Math.PI) * 0.5 + 0.5; col = x < -250 ? cm('#f7b23c', '#ffdf8a', q.k) : cm(cm('#f0632c', '#ffa53c', sc), '#fff0c0', y > 60 ? 0.6 : 0.12 * q.k); if (Math.abs(x + 245) < 13) col = '#c2401f'; if (Math.hypot(x + 320, y + 34) < 32) col = Math.hypot(x + 320, y + 34) < 17 ? '#1d2b3a' : '#ffffff'; if (x > -200 && x < 250 && Math.sin(x / 60) > 0.55 && y < 30) col = cm('#ffffff', '#ffe9cf', q.k); } else if (tf || fn || pf) { fi = 1; col = cm(['#e0482a', '#ff8a3c'][Math.floor((x + y) / 26) & 1], '#ffd08a', q.k * 0.5); }
  else { const v = 0.5 + 0.5 * Math.sin(q.x / 120 + Math.sin(q.y / 70 + w) * 1.6 - w * 2), d = q.y / H; col = cm(cm('#37c5bf', '#0f7f9a', d), '#c9f5ec', v ** 4 * 0.75 + q.k * 0.16); N(3).forEach((i) => { const u = mod(t * 2 + i / 3), bx = CX + 470 + i * 46, by = CY - 20 - u * 560; const D = Math.hypot(q.x - bx, q.y - by); if (D < 30 + i * 8 && D > 12 + i * 6) col = '#ffffff'; }); }
  const ph = mod(q.x / 1920 * 0.9 + q.y / H * 0.35 - t * 2), fp = Math.abs(Math.cos(Math.PI * Math.min(1, ph / 0.16))), sh1 = 11.2 * (ph < 0.16 ? Math.max(0.08, fp) : 1), C = Math.cos(q.a), S1 = Math.sin(q.a); col = ph < 0.16 ? cm(col, '#ffffff', 0.35 * (1 - fp)) : col; void fi;
  c.fillStyle = col; c.beginPath(); [[-sh1, -11.2], [sh1, -11.2], [sh1, 11.2], [-sh1, 11.2]].forEach(([a, b], i) => { const X = q.x + a * C - b * S1, Y = q.y + a * S1 + b * C; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fill(); c.strokeStyle = al('#ffffff', 0.35); c.lineWidth = 1.6; c.beginPath(); c.moveTo(q.x - sh1, q.y + 9); c.lineTo(q.x - sh1, q.y - 10); c.lineTo(q.x + sh1 * 0.8, q.y - 10); c.stroke(); }
};

export const Z0720TileFish: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
