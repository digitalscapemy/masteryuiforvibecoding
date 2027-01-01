import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kaleidoskop kepingan kaca | putar cermin */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

const SH = R(15, 26, (r) => ({a: r() * 0.9 - 0.2, d: 60 + r() * 1050, s: 70 + r() * 120, n: 3 + Math.floor(r() * 3), k: r() > 0.5 ? 1 : -1, c: Math.floor(r() * 7), p: r(), q: r()})), CL = ['#e5333f', '#1f6fd6', '#f5b21e', '#1fa06a', '#8b3fd0', '#f2702a', '#19b5c4'];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fff3d2', '#3a2450', '#140b22'], [960, 540, 1150]); const SG = 12, half = Math.PI / SG;
for (let g = 0; g < SG * 2; g++) { c.save(); c.translate(960, 540); c.rotate(Math.floor(g / 2) * half * 2 + TAU * t / SG); if (g % 2) c.scale(1, -1); c.beginPath(); c.moveTo(0, 0); c.lineTo(1400, 0); c.lineTo(1400 * Math.cos(half), 1400 * Math.sin(half)); c.closePath(); c.clip();
  for (const s of SH) { const a = s.a * half * 1.3 + 0.12 * wave(t, 1, s.p), d = s.d + 46 * wave(t, 1, s.q), x = Math.cos(a) * d, y = Math.sin(a) * d, ro = s.p * 9 + s.k * TAU * t; c.beginPath(); for (let i = 0; i < s.n; i++) { const b = ro + (i / s.n) * TAU, r = s.s * (0.8 + 0.3 * Math.sin(i * 2.4 + s.p * 9)); i ? c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r) : c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); } c.closePath(); c.fillStyle = al(CL[s.c], 0.72); c.fill(); c.strokeStyle = '#1a1024'; c.lineWidth = 7; c.stroke(); c.strokeStyle = al('#ffffff', 0.35); c.lineWidth = 2; c.stroke(); }
  c.restore(); }
glc(c, 960, 540, 420, '#fff2c8', 0.55); c.strokeStyle = '#1a1024'; c.lineWidth = 9; [70, 300].forEach((r, i) => { c.beginPath(); N(25).forEach((j) => { const a = (j / 24) * TAU + (i ? -1 : 1) * TAU * t / SG, q = r * (j % 2 ? 1.0 : 0.82 + 0.06 * wave(t, 2)); j ? c.lineTo(960 + Math.cos(a) * q, 540 + Math.sin(a) * q) : c.moveTo(960 + Math.cos(a) * q, 540 + Math.sin(a) * q); }); c.closePath(); if (!i) { c.fillStyle = '#f5b21e'; c.fill(); } c.stroke(); });
};

export const Z0712GlassKaleido: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
