import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** medan aliran sapuan berus seperti lukisan minyak | sapuan mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };
/** Laluan zarah dalam medan mantap f(x,y) -> [u,v]. */
const trj = (n: number, seed: number, b: number[], st: number, dt: number, f: (x: number, y: number) => number[]) => R(seed, n, (r) => { let x = b[0] + r() * b[2], y = b[1] + r() * b[3]; const p = [[x, y]]; for (let i = 0; i < st; i++) { const a = f(x, y), q = f(x + a[0] * dt * 0.5, y + a[1] * dt * 0.5); x += q[0] * dt; y += q[1] * dt; p.push([x, y]); } return {p, ph: r(), k: r()}; });

const FL = (x: number, y: number) => { let u = 120, v = 0; for (const [a, b, s, r] of [[520, 380, 1, 260], [1330, 330, -1, 300], [960, 800, 1, 280], [1720, 820, -1, 240], [160, 860, -1, 230]]) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) + 1, g = 330 * Math.exp(-((d / r) ** 2)) * Math.min(1, d / 60); u += (-dy / d) * g * s; v += (dx / d) * g * s; } return [u, v]; };
const P = trj(2100, 21, [-120, -60, 2160, 1200], 34, 0.035, FL).map((p, i) => ({...p, w: 13 + p.k * 19, c: ['#12307a', '#1f55b0', '#2f86d0', '#7cc4ea', '#f2c14e', '#ffe6a3', '#e88a3a', '#f7f2e4'][Math.floor(mod(p.p[0][1] / 1080 * 3.2 + p.k * 2.4 + Math.sin(p.p[0][0] / 300)) * 8)], i}));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#1a3f8f', '#2f6fb8', '#c9a24a']);
const S1 = P.map((p) => ({p, a: mod(t + p.ph)})).sort((x, y) => x.p.i - y.p.i);
for (const {p, a} of S1) { const f = Math.min(1, a * 7, (1 - a) * 7), L = 9, e = a * 33, s = Math.max(0, e - L), G1: number[][] = []; for (let k = s; k <= e; k += 1.5) { const i = Math.min(32, Math.floor(k)), q = k - i; G1.push([mix(p.p[i][0], p.p[i + 1][0], q), mix(p.p[i][1], p.p[i + 1][1], q)]); } if (G1.length < 2) continue; const w = p.w * f; ln(c, G1.map((v) => [v[0] + 2, v[1] + 4]), al('#0a1a3a', 0.22 * f), w); ln(c, G1, p.c, w); ln(c, G1.map((v) => [v[0], v[1] - w * 0.22]), sh(p.c, 0.3), w * 0.16); ln(c, G1.map((v) => [v[0], v[1] + w * 0.24]), sh(p.c, -0.22), w * 0.13); }
};

export const Z0725CurrentStrokes: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
