import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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

const P = rng(8, 5200, (r) => ({a: r() * TAU, y: r(), d: r() + r() - 1, s: r(), p: r(), k: 1 + Math.floor(r() * 2)}));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 1240, 620, 1200, [[0, '#15543f'], [0.45, '#0a2f27'], [1, '#03110f']]); c.fillRect(0, 0, W, H); const X = 1240;
  c.globalCompositeOperation = 'lighter'; dot(c, X, 640, 620, rad(c, X, 640, 620, [[0, 'rgba(255,190,80,0.28)'], [1, 'rgba(255,190,80,0)']])); c.save(); c.translate(X, 985); c.scale(1, 0.16); dot(c, 0, 0, 620, rad(c, 0, 0, 620, [[0, 'rgba(255,205,110,0.6)'], [0.5, 'rgba(255,180,70,0.18)'], [1, 'rgba(255,180,70,0)']])); c.restore();
  for (const p of P) { const y = mod(p.y + t * p.k), R = (1 - y) ** 0.9 * 360 + 8, arm = Math.round(p.a / TAU * 3) / 3 * TAU, a = arm + p.d * 0.42 + y * 13 - TAU * 3 * t * 1, x = X + Math.cos(a) * R * (1 + p.d * 0.08), yy = 985 - y * 840 + Math.sin(a) * R * 0.19, z = Math.sin(a), tw = 0.45 + 0.55 * Math.abs(wave(t, 3 + (p.k % 2) * 2, p.p)), fa = Math.min(1, y * 9, (1 - y) * 9), s = (0.9 + p.s * p.s * 3.4) * (1 + z * 0.3); c.fillStyle = rgba(p.p > 0.8 ? '#ffffff' : p.p > 0.4 ? '#ffd778' : '#ffb03c', (0.5 + 0.35 * z) * tw * fa); c.fillRect(x - s / 2, yy - s / 2, s, s); }
  rng(4, 30, (r, i) => { const y = mod(r() + t), a = r() * TAU - TAU * 2 * t + y * 9, R = (1 - y) * 390 + 10, x = X + Math.cos(a) * R, yy = 985 - y * 840 + Math.sin(a) * R * 0.19, k = Math.sin(Math.PI * y) * (0.5 + 0.5 * wave(t, 4, r())), s = (16 + r() * 26) * k; if (s > 1) { dot(c, x, yy, s, rad(c, x, yy, s, [[0, 'rgba(255,240,190,0.9)'], [0.25, 'rgba(255,205,110,0.35)'], [1, 'rgba(255,200,100,0)']])); c.fillStyle = 'rgba(255,252,235,0.9)'; c.fill(new Path2D(star(x, yy, s * 0.9, 4, 0.08))); } });
  const q = 0.8 + 0.2 * wave(t, 2); dot(c, X, 130, 190 * q, rad(c, X, 130, 190 * q, [[0, 'rgba(255,246,210,1)'], [0.12, 'rgba(255,222,130,0.6)'], [1, 'rgba(255,200,90,0)']])); c.fillStyle = '#fffbe8'; c.fill(new Path2D(star(X, 130, 74 * q, 4, 0.1))); c.fill(new Path2D(star(X, 130, 42 * q, 4, 0.14, -45)));
  rng(12, 120, (r, i) => { const x = r() * W + wave(t, 1, r()) * 30, y = mod(r() - t * (1 + (i % 2))) * (H + 20) - 10; dot(c, x, y, 0.8 + r() * 2.2, rgba('#ffd778', 0.15 + 0.4 * Math.abs(wave(t, 2, r())))); }); c.globalCompositeOperation = 'source-over';
};
export const X0466GoldDustVortex: React.FC = () => <Cv d={draw} />;
