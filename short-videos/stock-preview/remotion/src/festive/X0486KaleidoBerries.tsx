import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;
const ball3 = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, hi = 0.9) => { dot(c, x, y, r, rad(c, x - r * 0.3, y - r * 0.35, r * 1.35, [[0, mix(col, '#ffffff', 0.45)], [0.4, col], [1, mix(col, '#07041a', 0.75)]])); dot(c, x - r * 0.35, y - r * 0.4, r * 0.3, rad(c, x - r * 0.35, y - r * 0.4, r * 0.3, [[0, rgba('#ffffff', hi)], [1, 'rgba(255,255,255,0)']])); };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#04120e'; c.fillRect(0, 0, W, H); const N = 12, h = TAU / N, R = 1130; const wedge = () => { const u = wave(t, 1) * 90, v = wave(t, 1, 0.25) * 90; c.fillStyle = rad(c, 300, 60, 1000, [[0, '#1c6a4c'], [0.4, '#0c3a30'], [1, '#04120e']]); c.fillRect(0, -10, R, 620); c.lineCap = 'round';
    for (let b = 0; b < 7; b++) { const x0 = 90 + b * 160 + u * (b % 2 ? 1 : -1), y0 = 10 + (b * 67) % 190, a = 0.5 + b * 0.9 + t * TAU * (b % 2 ? 1 : -1), L = 210; c.strokeStyle = '#7a5230'; c.lineWidth = 8; c.beginPath(); c.moveTo(x0 - Math.cos(a) * L, y0 - Math.sin(a) * L); c.lineTo(x0 + Math.cos(a) * L, y0 + Math.sin(a) * L); c.stroke(); for (let i = 0; i < 44; i++) { const k = (i / 43) * 2 - 1, s = i % 2 ? 1 : -1, q = a + s * 0.62; c.strokeStyle = ['#2f9a68', '#57c48a', '#1d7a52', '#8fe0ae'][(i + b) % 4]; c.lineWidth = 4.6; const px = x0 + Math.cos(a) * L * k, py = y0 + Math.sin(a) * L * k; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(q) * 74, py + Math.sin(q) * 74); c.stroke(); } }
    for (let i = 0; i < 17; i++) { const x = mod(i * 139 + v * 1.4 + i * i * 7, 1150), y = mod(i * 71 + u * 0.8, 380) * (x / 1100 + 0.15), r = 20 + (i % 4) * 9; ball3(c, x, y, r, ['#d6202f', '#f0404a', '#b3142a'][i % 3]); dot(c, x + r * 0.2, y + r * 0.3, 4, '#3a0610'); }
    for (let i = 0; i < 9; i++) { const x = 110 + i * 124 - u * 0.7, y = 30 + mod(i * 53 - v, 240) * (x / 1000), s = 30 + (i % 3) * 13; c.fillStyle = ['#ffd568', '#fff3cf'][i % 2]; c.fill(new Path2D(star(x, y, s, i % 2 ? 6 : 5, 0.44, i * 20 + t * 360 * (i % 2 ? 1 : -1) * (i % 2 ? 1 : 1)))); c.fillStyle = 'rgba(160,90,10,0.35)'; c.fill(new Path2D(star(x, y, s * 0.5, i % 2 ? 6 : 5, 0.44, i * 20 + t * 360 * (i % 2 ? 1 : -1)))); } };
  const off = document.createElement('canvas'); off.width = Math.ceil(R); off.height = 640; const o = off.getContext('2d')!; const main = c; c = o; c.translate(0, 20); wedge(); c = main;
  c.save(); c.translate(960, 540); c.rotate((t * TAU) / 6); for (let i = 0; i < N; i++) { c.save(); c.rotate(i * h); if (i % 2) { c.rotate(h); c.scale(1, -1); } c.beginPath(); c.moveTo(-1, -1.2); c.lineTo(R, -2); c.lineTo(Math.cos(h) * R * 1.05, Math.sin(h) * R * 1.05 + 2); c.closePath(); c.clip(); c.drawImage(off, 0, -20); c.restore(); } c.restore();
  const g = 130 + 12 * wave(t, 2); dot(c, 960, 540, g, rad(c, 960, 540, g, [[0, 'rgba(255,246,214,0.95)'], [0.3, 'rgba(255,214,120,0.5)'], [1, 'rgba(255,200,90,0)']])); c.fillStyle = rad(c, 960, 540, 1180, [[0.4, 'rgba(0,0,0,0)'], [1, 'rgba(0,8,6,0.62)']]); c.fillRect(0, 0, W, H);
};
export const X0486KaleidoBerries: React.FC = () => <Cv d={draw} />;
