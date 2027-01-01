import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** fosil ammonit diimbas laser jadi dot 3D | garis imbas sapu */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const SR = R(5, 15000, (r) => { const a = TAU * 3.6 + Math.log(0.006 + r() * 0.994) / 0.227, v = (r() - 0.5) * 2, rr = 34 * Math.exp(0.1135 * a * 1.0), w = rr * 0.36, q = rr + v * w, rib = 0.5 + 0.5 * Math.cos(a * 11 + v * 1.2), sh0 = Math.sqrt(1 - v * v); return {x: Math.cos(a) * q, y: Math.sin(a) * q, l: 0.25 + 0.5 * sh0 * rib + 0.25 * (Math.cos(a + 2.3) * v * 0.5 + 0.5), v: Math.abs(v), k: r()}; }), BGS = R(2, 2600, (r) => [r() * W, r() * H, r() * 1.8 + 0.6, r()]);
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#ecd9b8', '#dcc196', '#c7a674']); BGS.forEach((b) => { c.fillStyle = b[3] > 0.5 ? al('#8d6a3c', 0.35) : al('#fff4da', 0.5); c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.fill(); });
const X = 680, Y = 540, s = 0.86, lx = 680 + 560 * wave(t, 1, -0.25), dir = Math.cos(TAU * (t - 0.25));
c.save(); c.translate(X + 20, Y + 40); glc(c, 0, 0, 560, '#5b3b17', 0.55); c.restore();
c.fillStyle = '#a5793f'; c.beginPath(); N(60).forEach((i) => { const a = (i / 60) * TAU + TAU * 2.6, r = 34 * Math.exp(0.1135 * a) * 1.36 * s; i ? c.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r) : c.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); }); c.closePath(); c.fill();
for (const p of SR) { const x = X + p.x * s, y = Y + p.y * s, d = x - lx, tr = Math.exp(-Math.abs(d) / 330) * Math.min(1, Math.max(0, 0.5 - 0.9 * dir * Math.sign(d))), hot = Math.exp(-((x - lx) ** 2) / 900); const j = tr * 7 * Math.sin(p.k * 90 + t * TAU * 2); c.fillStyle = cm(cm(cm('#4a2c10', '#f5dcaa', p.l), '#1fe0d8', Math.min(1, tr * 1.1)), '#ffffff', Math.min(1, hot + tr * p.l * 0.3)); const r = (1.1 + p.l * 2.3) * (1 + hot * 0.8); c.beginPath(); c.arc(x + j, y - tr * p.l * 16, r, 0, TAU); c.fill(); }
const g = c.createLinearGradient(lx - 70, 0, lx + 70, 0); g.addColorStop(0, al('#21f0e6', 0)); g.addColorStop(0.5, al('#21f0e6', 0.5)); g.addColorStop(1, al('#21f0e6', 0)); c.fillStyle = g; c.fillRect(lx - 70, 0, 140, H); ln(c, [[lx, 0], [lx, H]], '#eafffd', 4);
};

export const Z0642FossilScan: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
