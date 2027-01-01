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
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 960, 520, 1200, [[0, '#4a0c18'], [0.6, '#260610'], [1, '#100308']]); c.fillRect(0, 0, W, H);
  [[0.5, 64, 74, 0.4], [0.74, 92, 104, 0.66], [1, 128, 142, 1]].forEach(([s, gx, gy, b], L) => { const n = Math.ceil(W / gx) + 2; for (let i = 0; i < n; i++) { const x = i * gx - (L % 2 ? gx / 2 : 0) - 20, u = Math.abs(x - 960) / 960, edge = 0.18 + 0.82 * u ** 1.5, len = H * clamp(edge * (1.16 - L * 0.1) + 0.05 * Math.sin(i * 2.3 + L)), sw = wave(t, 1, i * 0.07 + L * 0.3) * 7 * s, m = Math.floor(len / gy); c.strokeStyle = `rgba(190,130,60,${0.5 * b})`; c.lineWidth = 1.6 * s; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x, len / 2, x + sw, len); c.stroke(); for (let j = 0; j < m; j++) { const y = (j + 0.5) * gy, k = y / Math.max(1, len), xx = x + sw * k * k, q = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - x / 1100 + y / 900 + L * 0.2)), g = Math.pow(q, 2.2), R = 25 * s, gold = (i * 3 + j * 5) % 11 === 0, A = gold ? '#ffc24a' : '#ff4a30'; c.globalCompositeOperation = 'lighter'; if (g > 0.1) dot(c, xx, y, R * 2.7, rad(c, xx, y, R * 2.7, [[0, rgba(A, 0.34 * g * b)], [1, rgba(A, 0)]])); c.globalCompositeOperation = 'source-over'; const dk = (h: string, o: number) => mix('#1a040a', h, b * o); c.fillStyle = rad(c, xx - R * 0.15, y - R * 0.1, R * 1.15, [[0, dk(mix('#c83428', '#fff2b8', g), 1)], [0.5, dk(mix('#a81c20', gold ? '#ffb43c' : '#ff6438', g), 1)], [1, dk(mix('#5a0c14', gold ? '#b8681c' : '#b81a20', g), 1)]]); c.beginPath(); c.ellipse(xx, y, R, R * 0.86, 0, 0, TAU); c.fill(); c.strokeStyle = `rgba(80,8,12,${0.55 * b})`; c.lineWidth = 1.5 * s; for (const v of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(xx + v * R * 0.7, y - R * 0.84); c.quadraticCurveTo(xx + v * R * 1.9, y, xx + v * R * 0.7, y + R * 0.84); c.stroke(); } c.fillStyle = dk('#e9b04a', 0.6 + 0.4 * g); c.fillRect(xx - R * 0.4, y - R * 1.02, R * 0.8, R * 0.2); c.fillRect(xx - R * 0.4, y + R * 0.82, R * 0.8, R * 0.2); c.strokeStyle = dk(gold ? '#e9a03c' : '#d8302c', 0.6 + 0.4 * g); c.lineWidth = 2 * s; for (const v of [-0.22, 0, 0.22]) { c.beginPath(); c.moveTo(xx + v * R, y + R); c.lineTo(xx + v * R * 1.3, y + R * 1.7); c.stroke(); } } } if (L < 2) { c.fillStyle = 'rgba(26,4,10,0.2)'; c.fillRect(0, 0, W, H); } });
  c.globalCompositeOperation = 'lighter'; rng(4, 70, (r, i) => { const x = r() * W, y = mod(r() + t * (1 + (i % 2))) * (H + 40) - 20, s = 3 + r() * 7, o = (0.14 + 0.36 * r()) * (0.5 + 0.5 * wave(t, 2, r())); dot(c, x + wave(t, 1, r()) * 20, y, s, rad(c, x + wave(t, 1, r()) * 20, y, s, [[0, `rgba(255,220,140,${o})`], [1, 'rgba(255,180,80,0)']])); }); c.globalCompositeOperation = 'source-over';
};
export const X0547LanternCascade: React.FC = () => <Cv d={draw} />;
