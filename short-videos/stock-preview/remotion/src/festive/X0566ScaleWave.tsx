import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
  c.fillStyle = '#04241c'; c.fillRect(0, 0, W, H); const w = 128, h = 74, p = new Path2D('M-64 -44C-64 20 -30 64 0 86C30 64 64 20 64 -44C30 -58 -30 -58 -64 -44Z'), q = new Path2D('M-46 -40C-46 10 -22 42 0 60C22 42 46 10 46 -40Z');
  for (let j = Math.ceil(H / h) + 1; j >= -1; j--) for (let i = -1; i <= W / w + 1; i++) { const x = i * w + (j & 1 ? w / 2 : 0), y = j * h, f = Math.sin(TAU * (t * 2 - x / 1000 - y / 1300)) , f2 = Math.sin(TAU * (t - x / 1900 + y / 900)), k = Math.pow(0.5 + 0.5 * (f * 0.75 + f2 * 0.25), 2), s = 1 + k * 0.17; c.save(); c.translate(x, y - k * 15); c.save(); c.translate(6 + k * 12, 12 + k * 26); c.fillStyle = 'rgba(0,12,10,0.5)'; c.fill(p); c.restore(); c.scale(s, s * (1 - k * 0.1)); c.fillStyle = lin(c, -40, -50, 30, 86, [[0, mix('#8a5c1c', '#fff0b0', 0.3 + k * 0.7)], [0.5, mix('#c98f2c', '#ffdf80', k)], [1, mix('#7a4c14', '#f2b84a', k)]]); c.fill(p); c.save(); c.translate(0, -2); c.scale(0.88, 0.88); c.fillStyle = rad(c, -14, -18 + k * 24, 110, [[0, mix('#1f9c70', '#a8ffd8', k * 0.85)], [0.45, mix('#0f6e4e', '#2fc08a', k)], [1, mix('#06382a', '#0f6e4e', k)]]); c.fill(p); c.strokeStyle = `rgba(190,255,225,${0.14 + 0.4 * k})`; c.lineWidth = 2.6; c.stroke(q); c.beginPath(); c.moveTo(0, -36); c.lineTo(0, 56); c.stroke(); for (const u of [-1, 1]) { c.beginPath(); c.moveTo(0, 20); c.quadraticCurveTo(u * 20, 0, u * 30, -34); c.stroke(); } c.restore(); c.restore(); }
  rng(7, 50, (r, i) => { const k = Math.max(0, wave(t, 2 + (i % 3), r())) ** 6, x = r() * W, y = r() * H, s = (10 + r() * 20) * k; if (s < 1) return; c.globalCompositeOperation = 'lighter'; dot(c, x, y, s, rad(c, x, y, s, [[0, `rgba(255,246,200,${0.9 * k})`], [1, 'rgba(255,220,120,0)']])); c.globalCompositeOperation = 'source-over'; });
};
export const X0566ScaleWave: React.FC = () => <Cv d={draw} />;
