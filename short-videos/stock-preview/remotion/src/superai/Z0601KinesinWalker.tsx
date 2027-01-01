import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** protein motor kinesin berjalan atas mikrotubul sambil tarik vesikel | langkah bergilir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const STEP = 192, n = 6, BOK = R(4, 16, (r) => ({x: r() * W, y: r() * H, r: 40 + r() * 120, c: r() > 0.5 ? '#7a3cc8' : '#c8407f', p: r()}));
const foot = (t: number, o: number) => { const k = mod(t * n + o), m = ss(0.5, 1, k); return [STEP * (m - k) , -Math.sin(Math.PI * Math.max(0, (k - 0.5) * 2)) * 62]; };
const tube = (c: CanvasRenderingContext2D, t: number, y0: number, r: number, sp: number, cols: string[], rows: number, sc: number, x0 = 0) => { for (let j = rows - 1; j >= 0; j--) for (let i = -3; i < W / sp + 4; i++) { const x = i * sp + (j % 2) * sp * 0.25 - mod(t * sc, sp * 2) + x0; bal(c, x, y0 + Math.sin(x / 700) * 14 + j * r * 1.15, r, cols[(((i % 2) + 2) % 2) + (j > 1 ? 2 : 0)]); } };
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#1b0b3f', '#3a1463', '#6b1f6e']);
BOK.forEach((b) => glc(c, b.x, b.y + wave(t, 1, b.p) * 18, b.r, b.c, 0.35));
c.globalAlpha = 0.35; tube(c, t, 560, 15, 30, ['#6a4bd0', '#9a55c8', '#54389f', '#7a3c9c'], 2, 300); c.globalAlpha = 1;
const X = 1060, Y = 836 + Math.sin(X / 700) * 14;
tube(c, t, 870, 30, 48, ['#ff8a5c', '#ffc46b', '#c9506a', '#d97b55'], 4, STEP * n);
const a = foot(t, 0), b = foot(t, 0.5), bob = Math.abs(wave(t, n)) * 10, hip = [X - 8, Y - 178 - bob], V = [X - 30 + wave(t, 2) * 14, 330 + wave(t, 3, 0.2) * 10];
const leg = (f: number[], off: number, col: string) => { const fx = X + off + f[0], fy = Y - 14 + f[1], kx = (fx + hip[0]) / 2 + 26, ky = (fy + hip[1]) / 2; ln(c, [[fx, fy - 20], [kx, ky], hip], sh(col, -0.35), 24); ln(c, [[fx - 3, fy - 22], [kx - 4, ky], hip], sh(col, 0.25), 9); bal(c, fx + 14, fy - 4, 27, sh(col, -0.15)); bal(c, fx - 14, fy - 12, 34, col); };
leg(b, 48, '#1fa8a0'); leg(a, 48, '#3fe0c8');
for (let i = 0; i <= 22; i++) { const k = i / 22, y = mix(hip[1], V[1] + 150, k), x = mix(hip[0], V[0], k), s = Math.sin(k * 15 + t * TAU * 2); bal(c, x + s * 9, y, 9, s > 0 ? '#8df5e2' : '#2bb5ab'); bal(c, x - s * 9, y, 8, s > 0 ? '#2bb5ab' : '#8df5e2'); }
glc(c, V[0], V[1], 300, '#ffd27a', 0.5); bal(c, V[0], V[1], 150, '#f2a93c');
c.globalAlpha = 0.9; N(26).forEach((i) => { const u = i * 2.4, r = 118 * Math.sqrt((i + 0.5) / 26); bal(c, V[0] + Math.cos(u + t * TAU) * r, V[1] + Math.sin(u + t * TAU) * r, 15, i % 3 ? '#ffe3a1' : '#ff7d6e'); });
c.globalAlpha = 0.25; c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(V[0] - 48, V[1] - 72, 62, 34, -0.6, 0, TAU); c.fill(); c.globalAlpha = 1;
};

export const Z0601KinesinWalker: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
