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
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#0a1a14'], [0.5, '#1a0a12'], [1, '#0a1210']]); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
  [[300, 250, 700, 'rgba(150,20,30,0.35)'], [1560, 820, 760, 'rgba(20,110,60,0.32)'], [1200, 160, 560, 'rgba(160,100,20,0.085)']].forEach(([x, y, r, k]: any, i) => { const u = x + wave(t, 1, i * 0.3) * 90, v = y + wave(t, 1, i * 0.3 + 0.25) * 60; dot(c, u, v, r, rad(c, u, v, r, [[0, k], [1, 'rgba(0,0,0,0)']])); });
  const C = ['#ff3b3f', '#35d07a', '#ffc24a', '#ffe9b8', '#ff6a3c', '#1fae6a'];
  rng(21, 92, (r, i) => { const z = r(), R = lerp(26, 150, z * z), k = 1 + (i % 2), x = r() * W + wave(t, k, r()) * (30 + 70 * z), y = mod(r() - t * (z > 0.55 ? 1 : 0) + wave(t, 1, r()) * 0.03) * (H + 320) - 160, col = C[Math.floor(r() * 6)], o = (0.16 + 0.34 * (1 - z)) * (0.55 + 0.45 * wave(t, 1 + (i % 3), r())), S = 0; c.fillStyle = rad(c, x, y, R, [[0, rgba(col, o * 0.55)], [0.82, rgba(col, o * 0.75)], [0.93, rgba(mix(col, '#ffffff', 0.4), o * 1.25)], [1, rgba(col, 0)]]); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); });
  rng(33, 60, (r, i) => { const x = r() * W + wave(t, 1, r()) * 20, y = r() * H + wave(t, 1, r()) * 20, k = Math.max(0, wave(t, 2 + (i % 3), r())); dot(c, x, y, 14 * k, rad(c, x, y, 14 * k + 0.1, [[0, rgba('#fff3cf', 0.9 * k)], [1, 'rgba(255,230,170,0)']])); }); c.globalCompositeOperation = 'source-over';
};
export const X0467BokehDrift: React.FC = () => <Cv d={draw} />;
