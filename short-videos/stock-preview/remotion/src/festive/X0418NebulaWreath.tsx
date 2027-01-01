import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const P = rng(5, 7500, (r) => { const g = (r() + r() + r() - 1.5) / 1.5; return {a: r() * TAU, d: g, z: (r() + r() - 1) * 0.9, s: r(), c: r(), k: 1 + Math.floor(r() * 2), p: r()}; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 960, 540, 1150, [[0, '#0b1030'], [0.45, '#0a1a2c'], [0.75, '#120a30'], [1, '#04040f']]); c.fillRect(0, 0, W, H);
  rng(2, 380, (r) => { const s = r(); dot(c, r() * W, r() * H, 0.5 + s * s * 1.8, rgba(r() > 0.7 ? '#ffd9a8' : '#dfeaff', 0.25 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(r() * 4), r())))); });
  c.globalCompositeOperation = 'lighter'; const R = 340;
  for (let i = 0; i < 46; i++) { const a = (i / 46) * TAU + t * TAU / 46, m = 1 + 0.06 * Math.sin(i * 1.7), q = i * TAU / 46, x = 960 + Math.cos(a) * R * m, y = 540 + Math.sin(a) * R * m, rr = 205 + 60 * Math.sin(q * 3 + TAU * t); dot(c, x, y, rr, rad(c, x, y, rr, [[0, i % 7 === 0 ? 'rgba(190,40,70,0.3)' : i % 3 ? 'rgba(20,150,90,0.24)' : 'rgba(20,90,170,0.24)'], [1, 'rgba(0,0,0,0)']])); }
  for (const p of P) { const a = p.a + TAU * t * p.k * (p.k === 1 ? 1 : 1) * 0 + TAU * (Math.round(1) * t), b = p.a * 9 + TAU * t * p.k * 2, w = 185 * p.d, r = R + w * Math.cos(b) + 34 * Math.sin(p.a * 5 + TAU * t) * Math.abs(p.d) + p.z * 20, x = 960 + Math.cos(a) * r, y = 540 + Math.sin(a) * r + p.z * 22, tw = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 2 + (p.k % 3), p.p)), co = p.c < 0.62 ? '#4dffa6' : p.c < 0.8 ? '#1fd1c0' : p.c < 0.92 ? '#ff5468' : '#ffe59a', s = 0.9 + p.s * p.s * 3.4; c.fillStyle = rgba(co, (1 - Math.abs(p.d) * 0.55) * tw * 0.85); c.fillRect(x - s / 2, y - s / 2, s * 1.3, s * 1.3); }
  ar(16, (i) => { const g = Math.floor(i / 3), a = g * 1.17 + (i % 3) * 0.13 + t * TAU, pu = (0.5 + 0.22 * (i % 3)) * (0.85 + 0.15 * wave(t, 2, i * 0.3)), f = ((i * 7) % 5 - 2) * 26, x = 960 + Math.cos(a) * (R + f), y = 540 + Math.sin(a) * (R + f); dot(c, x, y, 62 * pu, rad(c, x, y, 62 * pu, [[0, 'rgba(255,90,100,0.95)'], [0.2, 'rgba(255,60,80,0.5)'], [1, 'rgba(255,40,60,0)']])); dot(c, x, y, 7, '#fff0e8'); });
  rng(12, 26, (r, i) => { const a = r() * TAU, d = 250 + r() * 210, x = 960 + Math.cos(a) * d, y = 540 + Math.sin(a) * d, k = Math.max(0, wave(t, 1 + (i % 3), r())), l = (16 + r() * 34) * k; if (l > 1) { c.strokeStyle = 'rgba(255,250,225,0.9)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x - l, y); c.lineTo(x + l, y); c.moveTo(x, y - l); c.lineTo(x, y + l); c.stroke(); dot(c, x, y, l * 0.6, rad(c, x, y, l * 0.6, [[0, 'rgba(255,250,220,0.8)'], [1, 'rgba(255,250,220,0)']])); } });
  c.globalCompositeOperation = 'source-over';
};
export const X0418NebulaWreath: React.FC = () => <Cv d={draw} />;
