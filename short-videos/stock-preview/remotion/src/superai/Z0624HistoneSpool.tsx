import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** benang genom berlilit pada gelendong histon | benang mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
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

const PD = 520, spl = (s: number) => { const n = Math.floor(s), f = s - n, x0 = n * PD; if (f < 0.6) { const k = f / 0.6, a = Math.PI + k * TAU * 2.5; return [x0 + Math.cos(a) * 142, 790 - 200 * k + Math.sin(a) * 34, Math.sin(a) + 1e-6]; } const k = (f - 0.6) / 0.4; return [x0 + mix(142, PD - 142, k), mix(590, 790, ss(0, 1, k)) + Math.sin(k * TAU) * -26, 1]; };
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fff1e6', '#ffd9d6', '#f4b6c6']); glc(c, 960, 300, 900, '#ffffff', 0.7);
c.fillStyle = al('#a8426b', 0.18); c.beginPath(); c.ellipse(960, 960, 1000, 60, 0, 0, TAU); c.fill();
const off = -PD * t * 2, pts = N(8 * 120).map((i) => { const s = -1 + i / 120, p = spl(s); return [p[0] + 200 + off, p[1], p[2], s]; });
const thr = (fr: boolean) => { for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; if (p[2] >= 0 !== fr || p[0] < -60 || p[0] > W + 60) continue; ln(c, [p, q], '#a81e63', 34); } for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; if (p[2] >= 0 !== fr || p[0] < -60 || p[0] > W + 60) continue; ln(c, [[p[0], p[1] - 3], [q[0], q[1] - 3]], '#e84a92', 24); ln(c, [[p[0], p[1] - 9], [q[0], q[1] - 9]], '#ffa9cd', 5); if (Math.floor(mod(i * 1 , 8)) === 0) { const m = (i / 8) % 2; bal(c, p[0], p[1] - 2, 7, m ? '#ffd35c' : '#6fd0e8'); } } };
thr(false);
for (let n = -1; n < 7; n++) { const x = n * PD + 200 + off; if (x < -260 || x > W + 260) continue; const g = c.createLinearGradient(x - 130, 0, x + 130, 0); g.addColorStop(0, '#f0b45c'); g.addColorStop(0.35, '#ffe0a0'); g.addColorStop(1, '#b9742c'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 118, 540, 236, 300, 40); c.fill(); [532, 850].forEach((y, j) => { c.fillStyle = '#c9853a'; c.beginPath(); c.ellipse(x, y + 14, 168, 46, 0, 0, TAU); c.fill(); c.fillStyle = j ? '#eab063' : '#ffd993'; c.beginPath(); c.ellipse(x, y, 168, 46, 0, 0, TAU); c.fill(); }); c.fillStyle = '#b9742c'; c.beginPath(); c.ellipse(x, 530, 40, 11, 0, 0, TAU); c.fill(); c.strokeStyle = al('#8a5217', 0.25); c.lineWidth = 3; N(3).forEach((i) => { c.beginPath(); c.ellipse(x, 531, 70 + i * 32, 19 + i * 9, 0, 0.4 + i, 2.4 + i); c.stroke(); }); }
thr(true);
};

export const Z0624HistoneSpool: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
