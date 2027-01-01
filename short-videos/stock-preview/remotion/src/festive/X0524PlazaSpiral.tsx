import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const X = 1190, Y = 540; c.fillStyle = '#4a4658'; c.fillRect(0, 0, W, H); const r0 = mulberry32(4); for (let R = 0; R < 15; R++) { const n = Math.max(6, R * 9), ri = R * 96, ro = ri + 92; for (let i = 0; i < n; i++) { const a = ((i + (R % 2) * 0.5) / n) * TAU, b = a + TAU / n - 4 / Math.max(50, ri + 46); c.fillStyle = mix('#565268', '#3d3a4c', r0()); c.beginPath(); c.arc(X, Y, ro, a, b); c.arc(X, Y, ri, b, a, true); c.closePath(); c.fill(); } }
  c.fillStyle = rad(c, X, Y, 1300, [[0, 'rgba(255,190,110,0.1)'], [0.4, 'rgba(10,8,30,0.28)'], [1, 'rgba(6,4,24,0.82)']]); c.fillRect(0, 0, W, H);
  const P = ar(230, (i) => { const k = i + 6, a = Math.sqrt(k) * 2.36 * 1, r = 29.5 * Math.sqrt(k) * 1.0 + 8; return [X + Math.cos(a * 1) * r, Y + Math.sin(a * 1) * r, i / 230, r]; }).filter((p) => p[3] < 515); const lum = (u: number) => 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (t * 3 - u * 4)), 2);
  c.globalCompositeOperation = 'lighter'; for (const [x, y, u] of P) { const o = lum(u); dot(c, x, y, 92, rad(c, x, y, 92, [[0, `rgba(255,130,50,${0.34 * o})`], [1, 'rgba(255,110,40,0)']])); } c.globalCompositeOperation = 'source-over';
  for (const [x, y, u] of P) { const o = lum(u), g = Math.floor(u * 230) % 7 === 0, sz = 17; dot(c, x + 4, y + 6, sz, 'rgba(0,0,10,0.4)'); dot(c, x, y, sz, rad(c, x - 3, y - 3, sz * 1.15, g ? [[0, mix('#c99a3c', '#fffbe0', o)], [0.6, mix('#a8701c', '#ffd35c', o)], [1, mix('#6a4210', '#d98a2a', o)]] : [[0, mix('#c8503c', '#fff0b0', o)], [0.55, mix('#8f1c1c', '#ff6a3c', o)], [1, mix('#5a0e14', '#c8281f', o)]])); c.strokeStyle = `rgba(70,8,8,0.55)`; c.lineWidth = 1.2; for (let m = 0; m < 4; m++) { const a = m * Math.PI / 4; c.beginPath(); c.moveTo(x - Math.cos(a) * sz, y - Math.sin(a) * sz); c.lineTo(x + Math.cos(a) * sz, y + Math.sin(a) * sz); c.stroke(); } dot(c, x, y, 5, '#e9b94a'); dot(c, x, y, 2, '#5a2a10'); }
  const q = 0.85 + 0.15 * wave(t, 3); dot(c, X, Y, 190, rad(c, X, Y, 190, [[0, `rgba(255,214,130,${0.7 * q})`], [1, 'rgba(255,180,90,0)']])); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + (t * TAU) / 12; c.save(); c.translate(X, Y); c.rotate(a); c.fillStyle = i % 2 ? '#ffd76a' : '#ff8a5c'; c.fill(new Path2D('M0 0C14 -12 34 -12 46 0C34 12 14 12 0 0Z')); c.restore(); } dot(c, X, Y, 12, '#fff6d8');
  [[130, 130], [130, 950], [1840, 120], [1850, 960], [420, 60], [400, 1030]].forEach(([x, y], i) => { const s = 1 + 0.03 * wave(t, 1, i * 0.2); dot(c, x + 16, y + 22, 108, 'rgba(0,0,10,0.3)'); for (let m = 0; m < 16; m++) { const a = m * 2.4, d = 20 + m * 4.7; dot(c, x + Math.cos(a) * d * s, y + Math.sin(a) * d * s, 36, mix(['#1f4a44', '#2a5f50', '#163a38'][m % 3], '#0a1030', 0.25)); } }); rng(9, 60, (r, i) => { const a = r() * TAU, d = 560 + r() * 700, k = Math.max(0, wave(t, 1 + (i % 3), r())); dot(c, X + Math.cos(a) * d, Y + Math.sin(a) * d * 0.9, 1.5 + 2.4 * k, `rgba(255,214,140,${0.5 * k})`); });
};
export const X0524PlazaSpiral: React.FC = () => <Cv d={draw} />;
