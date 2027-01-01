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

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#12081c'], [0.55, '#3a1020'], [1, '#14060e']]); c.fillRect(0, 0, W, H); dot(c, 960, 560, 900, rad(c, 960, 560, 900, [[0, 'rgba(255,120,50,0.4)'], [0.5, 'rgba(200,50,40,0.16)'], [1, 'rgba(200,50,40,0)']]));
  for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 6; i++) { const z = i / 6, x = 960 + s * (160 + z * 900), w = 70 + z * 240; c.fillStyle = lin(c, x - w / 2, 0, x + w / 2, 0, [[0, 'rgba(10,4,14,0)'], [0.5, 'rgba(10,4,14,0.55)'], [1, 'rgba(10,4,14,0)']]); c.fillRect(x - w / 2, 0, w, H); }
  const L: number[][] = []; for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 11; i++) { const z = (i + 0.4) / 11, q = z ** 1.7; L.push([960 + s * (90 + q * 930), 500 - q * 330 + (i % 2) * 20 * q, 20 + q * 118, i * 0.17 + (s > 0 ? 0.5 : 0), i % 4 === 3 ? 1 : 0]); }
  c.globalCompositeOperation = 'lighter'; L.sort((a, b) => a[2] - b[2]).forEach(([x0, y0, R, p, g]) => { const x = x0 + wave(t, 1, p) * R * 0.16, y = y0 + wave(t, 2, p) * R * 0.06, o = 0.72 + 0.2 * wave(t, 2, p * 2), A = g ? '#ffc24a' : '#ff4a30'; c.save(); c.translate(x, y); c.scale(1, 0.88); dot(c, 0, 0, R * 2.5, rad(c, 0, 0, R * 2.5, [[0, rgba(A, 0.3 * o)], [1, rgba(A, 0)]])); dot(c, 0, 0, R, rad(c, 0, 0, R, [[0, rgba(mix(A, '#fff0b8', 0.6), 0.75 * o)], [0.5, rgba(A, 0.62 * o)], [0.86, rgba(A, 0.42 * o)], [1, rgba(A, 0)]])); c.restore(); c.fillStyle = lin(c, 0, y + R * 0.8, 0, y + R * 1.9, [[0, rgba(A, 0.4 * o)], [1, rgba(A, 0)]]); c.beginPath(); c.ellipse(x, y + R * 1.3, R * 0.2, R * 0.6, 0, 0, TAU); c.fill(); });
  rng(12, 66, (r, i) => { const s = r() > 0.5 ? 1 : -1, q = r(), x = 960 + s * (40 + q * 940) + wave(t, 1, r()) * 20, y = 590 + r() * 330 * (0.3 + q), R = 8 + q * 46 * r() + 6, k = ['#ffd88a', '#ff8a5c', '#fff0d0', '#ff5c6a'][i % 4], o = 0.18 + 0.3 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r())); dot(c, x, y, R, rad(c, x, y, R, [[0, rgba(k, o * 0.7)], [0.84, rgba(k, o * 0.8)], [0.94, rgba(k, o * 1.2)], [1, rgba(k, 0)]])); });
  rng(21, 30, (r, i) => { const x = r() * W, y = mod(r() - t) * (H + 260) - 130, R = 24 + r() * 74, k = ['#ffb05c', '#ff6a5c', '#ffe0a0'][i % 3], o = 0.1 + 0.1 * (0.5 + 0.5 * wave(t, 2, r())); dot(c, x + wave(t, 1, r()) * 50, y, R, rad(c, x + wave(t, 1, r()) * 50, y, R, [[0, rgba(k, o * 0.6)], [0.88, rgba(k, o)], [1, rgba(k, 0)]])); }); c.globalCompositeOperation = 'source-over'; c.fillStyle = lin(c, 0, 840, 0, H, [[0, 'rgba(10,4,10,0)'], [1, 'rgba(10,4,10,0.7)']]); c.fillRect(0, 840, W, 240);
};
export const X0531LanternBlur: React.FC = () => <Cv d={draw} />;
