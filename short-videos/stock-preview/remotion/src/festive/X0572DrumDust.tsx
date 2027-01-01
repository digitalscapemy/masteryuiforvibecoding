import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const r = mulberry32(8), PT = Array.from({length: 7600}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.98; return [Math.cos(a) * d, Math.sin(a) * d, r(), r()]; });
const MD = [[2, 3], [5, 2], [3, 5], [6, 3]], F = (x: number, y: number, [n, m]: number[]) => { const p = Math.PI * 0.92; return Math.cos(n * p * x) * Math.cos(m * p * y) - Math.cos(m * p * x) * Math.cos(n * p * y); };
const SET = MD.map((M) => PT.map(([x, y]) => { let a = x, b = y; for (let k = 0; k < 46; k++) { const e = 0.004, v = F(a, b, M), gx = (F(a + e, b, M) - v) / e, gy = (F(a, b + e, M) - v) / e, g = gx * gx + gy * gy + 1.2; a -= (v * gx / g) * 0.42; b -= (v * gy / g) * 0.42; const d = Math.hypot(a, b); if (d > 0.97) { a *= 0.97 / d; b *= 0.97 / d; } } return [a, b]; }));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const X = 1200, Y = 540, R = 480; c.fillStyle = lin(c, 0, 0, W, H, [[0, '#a81c26'], [0.6, '#861420'], [1, '#560a14']]); c.fillRect(0, 0, W, H); rng(4, 120, (q) => { c.strokeStyle = `rgba(40,0,8,${0.06 + q() * 0.1})`; c.lineWidth = 2 + q() * 5; const y = q() * H; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + 20 * q(), 1200, y - 24 * q(), W, y + 10); c.stroke(); });
  dot(c, X + 22, Y + 32, R + 62, 'rgba(30,0,6,0.45)'); dot(c, X, Y, R + 56, rad(c, X - 160, Y - 200, 1000, [[0, '#f0503c'], [0.5, '#b81c28'], [1, '#5a0a14']])); dot(c, X, Y, R + 14, '#4a0812'); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, x = X + Math.cos(a) * (R + 35), y = Y + Math.sin(a) * (R + 35); dot(c, x + 2, y + 4, 13, 'rgba(30,0,6,0.5)'); dot(c, x, y, 12.5, rad(c, x - 4, y - 5, 17, [[0, '#fff6c8'], [0.5, '#e8ac3c'], [1, '#8a5414']])); } dot(c, X, Y, R, rad(c, X - 90, Y - 120, 760, [[0, '#fff4dc'], [0.6, '#f2dcb4'], [1, '#c8a06c']]));
  const q = t * 4, i0 = Math.floor(q) % 4, f = q - Math.floor(q), k = ss(0.62, 0.94, f), A = SET[i0], B = SET[(i0 + 1) % 4], sh = Math.sin(Math.PI * clamp((f - 0.62) / 0.32)); for (let m = 0; m < 5; m++) { const u = mod(m / 5 + t * 12); c.strokeStyle = `rgba(150,90,40,${0.16 * (1 - u) * (0.35 + sh)})`; c.lineWidth = 4; c.beginPath(); c.arc(X, Y, u * R, 0, TAU); c.stroke(); }
  c.fillStyle = 'rgba(120,70,30,0.28)'; for (let i = 0; i < PT.length; i++) { const p = PT[i], z = Math.sin(Math.PI * clamp((f - 0.62) / 0.32)) * (10 + p[2] * 40), x = X + lerp(A[i][0], B[i][0], k) * R + (p[2] - 0.5) * 12, y = Y + lerp(A[i][1], B[i][1], k) * R + (p[3] - 0.5) * 12; c.fillRect(x + 2 + z * 0.3, y + 3 + z * 0.5, 3.4, 3.4); } for (let i = 0; i < PT.length; i++) { const p = PT[i], jx = Math.sin(TAU * (60 * t + p[2] * 9)) * (0.8 + sh * 5), jy = Math.cos(TAU * (60 * t + p[3] * 9)) * (0.8 + sh * 5), x = X + lerp(A[i][0], B[i][0], k) * R + (p[2] - 0.5) * 12 + jx, y = Y + lerp(A[i][1], B[i][1], k) * R + (p[3] - 0.5) * 12 + jy; c.fillStyle = i % 4 === 0 ? '#c8202c' : i % 4 === 1 ? '#8f1420' : '#a82c20'; const s = 2.6 + p[2] * 1.8; c.fillRect(x - s / 2, y - s / 2, s, s); } c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 5; c.beginPath(); c.arc(X, Y, R - 5, 3.5, 4.5); c.stroke();
  const bx = 250, by = 850; [[-28, 0], [18, 60]].forEach(([a, d]) => { c.save(); c.translate(bx + d, by); c.rotate((a * Math.PI) / 180); c.fillStyle = 'rgba(30,0,6,0.35)'; c.beginPath(); c.roundRect(-232, 8, 480, 32, 16); c.fill(); c.fillStyle = lin(c, 0, -16, 0, 16, [[0, '#f6d4a0'], [0.5, '#d39a58'], [1, '#8a5428']]); c.beginPath(); c.roundRect(-240, -14, 480, 28, 14); c.fill(); dot(c, 244, 0, 25, rad(c, 236, -8, 34, [[0, '#fff0d4'], [0.6, '#dca868'], [1, '#8a5428']])); c.fillStyle = '#e8303a'; c.fillRect(-240, -15, 74, 30); c.restore(); });
};
export const X0572DrumDust: React.FC = () => <Cv d={draw} />;
