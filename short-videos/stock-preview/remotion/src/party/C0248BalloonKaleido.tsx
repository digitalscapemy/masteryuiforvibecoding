import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kaleidoskop belon | cermin berputar enam lipatan | abstrak | hadapan | kaleidoskop | permen | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#ff5fa2', '#ffcf3f', '#3fd0ff', '#ff8a4c', '#a47bff', '#5fe3a1', '#ffffff'];
const B = many(26, 19, (r, i) => ({r: 60 + i * 42, a: r() * 0.52, s: 44 + r() * 56, c: C[i % 7], k: r() > 0.5 ? 1 : -1, p: r(), w: 20 + r() * 80}));
const spr: Record<string, HTMLCanvasElement> = {};
const ball = (c: string) => spr[c] ??= (() => { const k = document.createElement('canvas'); k.width = 300; k.height = 360; const g = k.getContext('2d')!, q = g.createRadialGradient(110, 100, 8, 150, 150, 165); q.addColorStop(0, mix(c, '#ffffff', 0.7)); q.addColorStop(0.4, c); q.addColorStop(1, mix(c, '#4a1a8a', 0.5)); g.fillStyle = q; g.beginPath(); g.moveTo(150, 6); g.bezierCurveTo(240, 6, 290, 74, 288, 150); g.bezierCurveTo(284, 230, 210, 296, 156, 316); g.lineTo(168, 342); g.lineTo(132, 342); g.lineTo(144, 316); g.bezierCurveTo(90, 296, 16, 230, 12, 150); g.bezierCurveTo(10, 74, 60, 6, 150, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(80, 90, 18, 40, 0.6, 0, TAU); g.fill(); return k; })();
const draw = (g: CanvasRenderingContext2D, t: number) => { const q = g.createRadialGradient(960, 540, 0, 960, 540, 1100); q.addColorStop(0, '#fff2c8'); q.addColorStop(0.35, '#ff9ac4'); q.addColorStop(0.7, '#8a5cf0'); q.addColorStop(1, '#2f1c8c'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.save(); g.translate(960, 540); g.rotate((TAU * t) / 6);
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.12)' : 'rgba(60,20,150,.12)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1200, (i / 12) * TAU, ((i + 1) / 12) * TAU); g.fill(); }
  for (const b of [...B].reverse()) for (let m = 0; m < 12; m++) { g.save(); g.rotate(Math.floor(m / 2) * (TAU / 6)); if (m % 2) g.scale(1, -1); const a = b.a + 0.3 * wave(t, 1, b.p), R = b.r + b.w * wave(t, 1, b.p + 0.3), s = b.s * (1 + 0.16 * wave(t, 2, b.p)); g.rotate(a); g.translate(R, 0); g.rotate(Math.PI / 2 + b.k * 0.5 + 0.5 * wave(t, 1, b.p + 0.6)); g.drawImage(ball(b.c), -s, -s, s * 2, s * 2.4); g.restore(); }
  for (let i = 0; i < 6; i++) { g.save(); g.rotate((i / 6) * TAU); g.translate(0, -52 - 8 * wave(t, 2)); g.drawImage(ball('#ffffff'), -38, -38, 76, 91); g.restore(); } g.restore(); };

export const C0248BalloonKaleido: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
