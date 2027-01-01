import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 960, 540, 1150, [[0, '#6a1024'], [0.5, '#4a0a1a'], [1, '#22040e']]); c.fillRect(0, 0, W, H); const N = 26; for (let i = 0; i < N; i++) { const k = (i + mod(t * 4)) / N, R = 250 + k * 900, g = (Math.floor(i - t * 4) % 4 + 4) % 4, w = Math.sin(Math.PI * Math.min(1, k * 1.02)), st = 0; c.lineWidth = 1.6 + 3.6 * w; c.strokeStyle = lin(c, 960 - R, 540 - R, 960 + R, 540 + R, [[0, `rgba(255,236,170,${0.9 * w})`], [0.3, `rgba(216,150,60,${0.6 * w})`], [0.5, `rgba(255,240,190,${0.85 * w})`], [0.75, `rgba(180,110,40,${0.5 * w})`], [1, `rgba(255,226,150,${0.85 * w})`]]); c.beginPath(); for (let j = 0; j <= 240; j++) { const a = (j / 240) * TAU, amp = 15 * w * (0.5 + 0.5 * Math.sin(a * 3 + TAU * t)), r = R + Math.sin(a * 24 + k * 30 - TAU * t * 2) * amp * Math.pow(Math.sin(a * 1.5 + TAU * t * 0.0 + 0.4), 2) + st * g; j ? c.lineTo(960 + Math.cos(a) * r, 540 + Math.sin(a) * r) : c.moveTo(960 + Math.cos(a) * r, 540 + Math.sin(a) * r); } c.closePath(); c.stroke(); }
  c.strokeStyle = '#f2cf7a'; c.lineWidth = 5; c.beginPath(); c.arc(960, 540, 238 + 3 * wave(t, 4), 0, TAU); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(960, 540, 222 + 3 * wave(t, 4, 0.1), 0, TAU); c.stroke(); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + (t * TAU) / 48 * 2, k = 0.5 + 0.5 * wave(t, 4, i / 12); dot(c, 960 + Math.cos(a) * 262, 540 + Math.sin(a) * 262, 2.4 + 3.4 * k, `rgba(255,226,150,${0.4 + 0.6 * k})`); } c.globalCompositeOperation = 'lighter'; rng(5, 90, (r, i) => { const a = r() * TAU, k = mod(r() + t), R = 250 + k * 900, x = 960 + Math.cos(a) * R, y = 540 + Math.sin(a) * R, o = Math.sin(Math.PI * k) * (0.4 + 0.6 * r()); dot(c, x, y, 7, rad(c, x, y, 7, [[0, `rgba(255,232,170,${o})`], [1, 'rgba(255,200,110,0)']])); }); c.globalCompositeOperation = 'source-over';
};
export const X0577GongRipple: React.FC = () => <Cv d={draw} />;
