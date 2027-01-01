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
  c.fillStyle = rad(c, 1240, 540, 1250, [[0, '#4a1414'], [0.4, '#260a14'], [1, '#0a0410']]); c.fillRect(0, 0, W, H); const X = 1240, N = 26, O: {z: number; f: () => void}[] = [], A = TAU * t;
  const lan = (x: number, y: number, s: number, z: number, p: number, gold: boolean) => { const g = 0.8 + 0.2 * wave(t, 2, p), d = clamp(0.55 + z * 0.45), A0 = gold ? '#ffb43c' : '#ff3c28'; c.save(); c.translate(x, y); c.scale(s, s); c.globalCompositeOperation = 'lighter'; dot(c, 0, 0, 120, rad(c, 0, 0, 120, [[0, rgba(A0, 0.42 * g * d)], [1, rgba(A0, 0)]])); c.globalCompositeOperation = 'source-over'; c.save(); c.scale(1, 0.84); dot(c, 0, 0, 52, rad(c, -8, -6, 62, [[0, mix('#1a0608', '#fff0b0', d)], [0.4, mix('#1a0608', gold ? '#ffb43c' : '#ff5a34', d)], [1, mix('#1a0608', gold ? '#a8581c' : '#96101c', d)]])); c.restore(); c.strokeStyle = rgba(gold ? '#8a4a14' : '#6a0c14', 0.7); c.lineWidth = 1.8; for (const u of [-0.7, -0.36, 0, 0.36, 0.7]) { c.beginPath(); c.moveTo(u * 24, -43); c.quadraticCurveTo(u * 92, 0, u * 24, 43); c.stroke(); } c.fillStyle = mix('#1a0608', '#f2c65c', d); c.fillRect(-20, -52, 40, 10); c.fillRect(-20, 42, 40, 10); c.strokeStyle = mix('#1a0608', gold ? '#ffb43c' : '#e8303a', d); c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 6, 52); c.lineTo(i * 7 + wave(t, 2, p) * 4, 84 - Math.abs(i) * 3); c.stroke(); } c.restore(); };
  const H2 = 1500, rise = t * (H2 / N) * 2; for (let s = 0; s < 2; s++) for (let i = -2; i < N + 2; i++) { const yy = i * (H2 / N) - rise * 0 - 160, a = i * 0.42 + s * Math.PI + A, z = Math.sin(a), x = X + Math.cos(a) * 330, y = yy + z * 46, k = 1 / (1.45 - z * 0.42), sx = X + (x - X) * (0.86 + 0.14 * k); O.push({z, f: () => lan(sx, y, k * 0.98, z, i * 0.08 + s * 0.5, (i + 50) % 4 === 0)}); if (s === 0 && i % 1 === 0) { const b = a + Math.PI, zb = Math.sin(b); O.push({z: -0.02, f: () => { c.strokeStyle = 'rgba(242,198,92,0.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(X + Math.cos(a) * 300, yy + z * 46); c.lineTo(X + Math.cos(b) * 300, yy + zb * 46); c.stroke(); }}); } }
  O.sort((a, b) => a.z - b.z).forEach((o) => o.f()); c.globalCompositeOperation = 'lighter'; rng(7, 170, (r, i) => { const a = r() * TAU + A * (i % 3 === 0 ? 2 : 1), R = 380 + r() * 620, z = Math.sin(a), x = X + Math.cos(a) * R, y = mod(r() - t * (1 + (i % 2))) * (H + 60) - 30 + z * 50, q = 1.4 + (z + 1) * 1.9 * r(), o = (0.25 + 0.6 * r()) * (0.6 + 0.4 * wave(t, 3, r())); dot(c, x, y, q * 3, rad(c, x, y, q * 3, [[0, `rgba(255,222,150,${o})`], [0.35, `rgba(255,190,90,${o * 0.4})`], [1, 'rgba(255,170,70,0)']])); }); c.globalCompositeOperation = 'source-over'; c.fillStyle = lin(c, 0, 0, 0, H, [[0, 'rgba(10,4,16,0.75)'], [0.2, 'rgba(10,4,16,0)'], [0.8, 'rgba(10,4,16,0)'], [1, 'rgba(10,4,16,0.75)']]); c.fillRect(0, 0, W, H);
};
export const X0536HelixStack: React.FC = () => <Cv d={draw} />;
