import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** nyalaan sfera biru dalam graviti sifar | nafas, titisan bahan api */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const EM = R(14, 130, (r) => ({a: r() * TAU, u: r() * 2 - 1, p: r(), s: 1.5 + r() * 4, c: r()}));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#15203f', '#0a1026', '#04060f'], [1260, 540, 1200]);
const X = 1260, Y = 540, b = 1 + 0.07 * wave(t, 2), F = 305 * b;
glc(c, X, Y, 720, '#2f6bff', 0.42); glc(c, X, Y, F * 1.5, '#5a8cff', 0.5);
for (let i = 0; i < 5; i++) { const r = F * (1.02 - i * 0.03), g = c.createRadialGradient(X, Y, r * 0.55, X, Y, r); g.addColorStop(0, al('#3c7bff', 0)); g.addColorStop(0.72, al('#4b86ff', 0.1)); g.addColorStop(0.92, al('#9fd0ff', 0.42)); g.addColorStop(1, al('#4b86ff', 0)); c.fillStyle = g; c.beginPath(); N(121).forEach((j) => { const a = (j / 120) * TAU, q = r * (1 + 0.018 * Math.sin(a * 3 + TAU * t * 2 + i) + 0.012 * Math.sin(a * 5 - TAU * t * 3 + i * 2)); j ? c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q) : c.moveTo(X + q, Y); }); c.fill(); }
glc(c, X, Y, 250 * (1.05 - 0.05 * wave(t, 2)), '#ff9a3c', 0.95); glc(c, X, Y, 150, '#ffe9a8', 0.95);
EM.forEach((e) => { const u = mod(t * 2 + e.p), r = 60 + u * 420, q = Math.sqrt(1 - e.u * e.u), x = X + Math.cos(e.a + u * 0.8) * q * r, y = Y - e.u * r, f = Math.sin(Math.PI * u); glc(c, x, y, e.s * 5, e.c > 0.5 ? '#ffb45a' : '#8fbcff', 0.7 * f); c.fillStyle = al('#ffffff', f * 0.9); c.beginPath(); c.arc(x, y, e.s * 0.7 * f, 0, TAU); c.fill(); });
bal(c, X, Y, 44 * (1.06 - 0.06 * wave(t, 2)), '#ffb648'); c.fillStyle = al('#ffffff', 0.8); c.beginPath(); c.ellipse(X - 14, Y - 17, 12, 8, -0.6, 0, TAU); c.fill();
[-1, 1].forEach((d) => { const x = X + d * 560, g = c.createLinearGradient(0, Y - 40, 0, Y + 40); g.addColorStop(0, '#9fb4d8'); g.addColorStop(0.5, '#47587c'); g.addColorStop(1, '#1b2440'); c.fillStyle = g; c.beginPath(); c.roundRect(d > 0 ? x - 40 : x - 120, Y - 34, 160, 68, 20); c.fill(); c.fillStyle = '#6fa6ff'; c.beginPath(); c.arc(x - d * 34, Y, 13, 0, TAU); c.fill(); ln(c, [[x - d * 40, Y], [X + d * 46, Y]], al('#c8d8f8', 0.5), 2.5); });
};

export const Z0627SphericalFlame: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
