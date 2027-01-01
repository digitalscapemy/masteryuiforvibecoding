import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** pasir warna jatuh membentuk mandala | tumbuh, putar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const G = R(7, 15000, (r) => { const q = Math.sqrt(0.004 + r() * 0.996) * 470, a = r() * TAU; return {q, a, k: r(), d: r()}; }), PL = ['#f2b43c', '#e0533a', '#2f9a94', '#f7ecd8', '#8a4fa8', '#e88aa0', '#2f5fae'];
const COL = (q: number, a: number) => { const u = q / 470, w = (n: number, p = 0) => Math.cos(n * a + p); if (u < 0.09) return 0; if (u < 0.2 + 0.05 * w(8)) return 1; if (u < 0.25 + 0.05 * w(8)) return 3; if (u < 0.36 + 0.06 * w(8, Math.PI)) return 2; if (u < 0.4 + 0.06 * w(8, Math.PI)) return 0; if (u < 0.52) return Math.abs(w(8)) > 0.72 ? 5 : 4; if (u < 0.55) return 3; if (u < 0.71 + 0.07 * w(16)) return w(16) > 0.2 && u > 0.6 && u < 0.69 ? 0 : 6; if (u < 0.77 + 0.06 * w(16)) return 3; if (u < 0.88) return Math.floor((a / TAU) * 32 + 64) % 2 ? 1 : 0; if (u < 0.92) return 3; return Math.sin(a * 64) > 0 ? 2 : 4; };
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.5) % 1;
bgc(c, ['#3a2c2a', '#241a1a', '#140e0f'], [960, 540, 1150]); N(13).forEach((i) => { ln(c, [[i * 160, 0], [i * 160, H]], al('#000000', 0.3), 3); ln(c, [[0, i * 160], [W, i * 160]], al('#000000', 0.3), 3); }); c.fillStyle = al('#000000', 0.35); c.beginPath(); c.arc(966, 552, 492, 0, TAU); c.fill(); c.fillStyle = '#1b2436'; c.beginPath(); c.arc(960, 540, 486, 0, TAU); c.fill(); c.strokeStyle = '#d9a95a'; c.lineWidth = 7; c.stroke(); c.strokeStyle = al('#d9a95a', 0.35); c.lineWidth = 2; [94, 180, 245, 330, 415].forEach((r) => { c.beginPath(); c.arc(960, 540, r, 0, TAU); c.stroke(); }); 
const ro = TAU * t / 8, gr = ss(0.0, 0.72, t) * 1.08, er = ss(0.84, 0.99, t) * 1.1, C = Math.cos(ro), S1 = Math.sin(ro);
for (const g of G) { const u = g.q / 470 * 0.92 + g.k * 0.08; if (u > gr || u < er) continue; const age = (gr - u), fl = Math.max(0, 1 - age / 0.035), a = g.a, col = PL[COL(g.q, a)], x0 = Math.cos(a) * g.q, y0 = Math.sin(a) * g.q, x = 960 + x0 * C - y0 * S1 + fl * (g.d - 0.5) * 90, y = 540 + x0 * S1 + y0 * C - fl * 110; c.fillStyle = sh(col, (g.k - 0.5) * 0.35); c.fillRect(x - 2.6, y - 2.6, 5.2 - g.d, 5.2 - g.k); }
if (gr < 1.02 && gr > 0.02) N(10).forEach((i) => { const a = ro + (i / 10) * TAU + t * 9, r = gr * 470, x = 960 + Math.cos(a) * r, y = 540 + Math.sin(a) * r; N(12).forEach((j) => { const u = mod(t * 30 + j / 12); c.fillStyle = al(PL[(i * 3) % 7], 0.9 * (1 - u * 0.4)); c.fillRect(x + (mod(j * 7.3) - 0.5) * 12 * u, y - 120 + u * 120, 4, 7); }); });
};

export const Z0723SandMandala: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
