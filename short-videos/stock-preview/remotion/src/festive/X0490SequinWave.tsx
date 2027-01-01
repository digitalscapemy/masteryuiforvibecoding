import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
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
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#2a040c'; c.fillRect(0, 0, W, H); const S = 34, vy = 21;
  for (let j = -2; j < H / vy + 3; j++) for (let i = -1; i < W / S + 2; i++) { const x = i * S + (mod(j, 2) ? S / 2 : 0), y = j * vy, q = ((i * 37 + j * 91) % 17) / 17, f = Math.sin(x * 0.0042 + y * 0.0026 + 1.5 * Math.sin(y * 0.005 + TAU * t) - TAU * t) + 0.28 * Math.sin(x * 0.013 - y * 0.009 + TAU * 2 * t), a = Math.PI * ss(-0.34, 0.34, f + (q - 0.5) * 0.12), co = Math.cos(a), gold = co < 0, sy = Math.max(0.08, Math.abs(co)), wob = Math.sin(TAU * (t * 2 + q) + x * 0.02) * 0.16, base = gold ? ['#fff0b0', '#e8b640', '#8a5a10'] : ['#ff7a80', '#d11f34', '#6e0a1c'], sp = Math.pow(clamp(0.5 + 0.5 * Math.sin(x * 0.03 + y * 0.041 + q * 9 + TAU * 3 * t)), 9); c.save(); c.translate(x, y + 2); c.transform(1, wob * 0.35, 0, sy, 0, 0); dot(c, 2.5, 5, 20.5, 'rgba(20,0,6,0.5)'); const gr = lin(c, -16, -20, 14, 20, [[0, mix(base[0], '#ffffff', sp)], [0.46, mix(base[1], '#ffffff', sp * 0.7)], [1, base[2]]]); dot(c, 0, 0, 20, gr); c.strokeStyle = `rgba(255,255,255,${0.16 + sp * 0.5})`; c.lineWidth = 1.6; c.beginPath(); c.arc(0, 0, 18.4, 3.4, 5.4); c.stroke(); dot(c, 0, -13, 2.2, 'rgba(20,0,6,0.75)'); c.restore(); }
  c.globalCompositeOperation = 'lighter'; rng(5, 90, (r, i) => { const x = r() * W, y = r() * H, k = Math.max(0, wave(t, 2 + (i % 4), r())) ** 5, s = (16 + r() * 30) * k; if (s > 2) { dot(c, x, y, s, rad(c, x, y, s, [[0, 'rgba(255,246,220,0.9)'], [0.3, 'rgba(255,220,150,0.3)'], [1, 'rgba(255,200,120,0)']])); c.fillStyle = 'rgba(255,255,240,0.9)'; c.fill(new Path2D(star(x, y, s, 4, 0.06))); } }); c.globalCompositeOperation = 'source-over'; c.fillStyle = rad(c, 960, 540, 1180, [[0.45, 'rgba(0,0,0,0)'], [1, 'rgba(20,0,8,0.55)']]); c.fillRect(0, 0, W, H);
};
export const X0490SequinWave: React.FC = () => <Cv d={draw} />;
