import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const FUR: Record<string, HTMLCanvasElement> = {};
const puff = (k: string) => { if (FUR[k]) return FUR[k]; const v = document.createElement('canvas'); v.width = v.height = 420; const g = v.getContext('2d')!; g.translate(210, 210); const r = mulberry32(k.charCodeAt(1) * 7 + k.charCodeAt(5)); g.lineCap = 'round'; for (let L = 0; L < 7; L++) { const R = 178 * (1 - L / 7.4); g.fillStyle = L > 5 ? mix(k, '#ffffff', 0.35) : mix(k, '#2a0618', 0.3 - L * 0.045); g.beginPath(); g.arc(-L * 7, -L * 9, R * 0.9, 0, TAU); g.fill(); for (let i = 0; i < 560; i++) { const a = r() * TAU, d = R * Math.sqrt(0.5 + r() * 0.5), x = Math.cos(a) * d - L * 7, y = Math.sin(a) * d - L * 9, sh = clamp(0.5 - (x * 0.55 + y * 0.75) / 300 + L * 0.055), q = a + (r() - 0.5) * 0.9, l = 20 + r() * 20; g.strokeStyle = mix(mix(k, '#2a0618', 0.55), mix(k, '#ffffff', 0.5), clamp(sh + (r() - 0.5) * 0.28)); g.lineWidth = 2.4 + r() * 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); g.stroke(); } } return (FUR[k] = v); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#dff5ee'], [0.5, '#b9e6d8'], [1, '#6fbfa8']]); c.fillRect(0, 0, W, H); const C = ['#e2303f', '#ffffff', '#2f9a70', '#ffc93c', '#ff8fa3'];
  for (let j = 0; j < 7; j++) { const z = j / 6, y0 = 470 + 600 * z ** 1.35, s = 0.3 + 0.66 * z, dx = 430 * s, n = Math.ceil(W / dx) + 2; for (let i = -1; i < n; i++) { const x = (i + (j % 2) * 0.5) * dx - 20, p = mod(t * 4 - (i * 0.9 + j * 0.5) / 7 * 1), b = 4 * p * (1 - p), h = b * 190 * s, sq = 1 - 0.16 * Math.exp(-((Math.min(p, 1 - p) / 0.07) ** 2)), R = 205 * s; c.save(); c.translate(x, y0 + 70 * s); c.scale(1, 0.24); dot(c, 0, 0, R * (0.95 - b * 0.3), rad(c, 0, 0, R * (0.95 - b * 0.3), [[0, `rgba(10,60,50,${0.5 - b * 0.25})`], [1, 'rgba(10,60,50,0)']])); c.restore(); c.save(); c.translate(x, y0 - h - R * 0.5 + 60 * s); c.scale((2 - sq) * 1, sq); c.rotate(wave(t, 2, i * 0.13 + j * 0.2) * 0.2); c.drawImage(puff(C[mod(i * 2 + j * 3, 5)]), -R, -R, R * 2, R * 2); c.restore(); } }
  c.fillStyle = lin(c, 0, 180, 0, 620, [[0, 'rgba(214,240,232,0)'], [0.36, 'rgba(214,240,232,0.85)'], [1, 'rgba(214,240,232,0)']]); c.fillRect(0, 180, W, 440); c.fillStyle = '#dff5ee'; c.globalAlpha = 0.0; c.fillRect(0, 0, W, 300); c.globalAlpha = 1;
  rng(6, 46, (r, i) => { const x = r() * W + wave(t, 1, r()) * 30, y = mod(r() + t * (1 + (i % 2))) * (H + 40) - 20; dot(c, x, y, 3 + r() * 6, 'rgba(255,255,255,0.85)'); });
};
export const X0499PompomField: React.FC = () => <Cv d={draw} />;
