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
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1a0a1c'], [0.5, '#0c0816'], [1, '#050410']]); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
  const L = rng(6, 19, (r, i) => ({x: 40 + i * 104 + r() * 60, w: 24 + r() * 40, c: ['#ff3c28', '#ffb43c', '#ff6a2c', '#ffd98a', '#e2203a'][Math.floor(r() * 5)], p: r(), l: 0.7 + r() * 0.3}));
  for (const l of L) { c.fillStyle = lin(c, 0, 0, 0, H * l.l, [[0, rgba(l.c, 0.22)], [1, rgba(l.c, 0)]]); c.fillRect(l.x - l.w * 2.4, 0, l.w * 4.8, H); }
  const n = 150; for (let j = 0; j < n; j++) { const k = j / n, y = -12 + (H + 24) * Math.pow(k, 1.25), h = 4 + 11 * k; for (const l of L) { const a = Math.sin(y * 0.055 - TAU * 3 * t + l.p * 6 + Math.sin(l.x * 0.01 + TAU * t) * 1.4), b = Math.sin(y * 0.021 + TAU * 2 * t + l.x * 0.012), d = Math.sin(y * 0.13 - TAU * 5 * t + l.x * 0.03), w = l.w * (0.55 + 0.9 * k) * clamp(0.5 + 0.65 * a + 0.3 * d), o = clamp(1 - k / l.l) ** 0.6 * (0.7 + 0.3 * wave(t, 2, l.p)); if (w < 2 || o < 0.02) continue; const x = l.x + b * (8 + 34 * k) + d * 9 * k; c.fillStyle = rgba(l.c, 0.5 * o); c.beginPath(); c.ellipse(x, y, w * 1.5, h * 0.72, 0, 0, TAU); c.fill(); c.fillStyle = rgba(mix(l.c, '#fff6d8', 0.6), 0.75 * o * clamp(a)); c.beginPath(); c.ellipse(x, y, w * 0.72, h * 0.36, 0, 0, TAU); c.fill(); } }
  rng(9, 120, (r, i) => { const x = r() * W, y = r() * H, k = Math.max(0, wave(t, 2 + (i % 4), r())) ** 4, s = (6 + r() * 14) * k; if (s > 1) { c.fillStyle = rgba('#fff0c8', 0.9 * k); c.beginPath(); c.ellipse(x, y, s * 1.9, s * 0.26, 0, 0, TAU); c.fill(); } }); c.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 26; i++) { const y = mod(i / 26 + t) * (H + 40) - 20; c.strokeStyle = 'rgba(4,2,14,0.4)'; c.lineWidth = 2 + 7 * (y / H); c.beginPath(); for (let x = -40; x <= W + 40; x += 48) { const yy = y + Math.sin(x * 0.006 + i * 1.7 + TAU * t) * (4 + 15 * (y / H)); x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
};
export const X0530WaterStreaks: React.FC = () => <Cv d={draw} />;
