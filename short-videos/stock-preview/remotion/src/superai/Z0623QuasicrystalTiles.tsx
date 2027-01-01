import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** jubin kuasihablur lima simetri tumbuh dari pusat | gelombang warna keluar */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const T: any[] = (() => { const o: any[] = [], e = N(5).map((i) => [Math.cos((i / 5) * TAU + 0.1), Math.sin((i / 5) * TAU + 0.1)]), g = [0.2, 0.2, 0.2, 0.2, 0.2], S = 62; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let a = -11; a <= 11; a++) for (let b = -11; b <= 11; b++) { const d = e[i][0] * e[j][1] - e[i][1] * e[j][0], p = a - g[i], q = b - g[j], x = (p * e[j][1] - q * e[i][1]) / d, y = (q * e[i][0] - p * e[j][0]) / d, K = e.map((v, k) => (k === i ? a : k === j ? b : Math.ceil(x * v[0] + y * v[1] + g[k] - 1e-9))), P = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([m, n]) => { let u = 0, w = 0; e.forEach((v, k) => { const z = K[k] + (k === i ? m : 0) + (k === j ? n : 0); u += z * v[0]; w += z * v[1]; }); return [960 + u * S, 540 + w * S]; }), cx = (P[0][0] + P[2][0]) / 2, cy = (P[0][1] + P[2][1]) / 2; if (cx > -80 && cx < 2000 && cy > -80 && cy < 1160) o.push({P, cx, cy, r: Math.hypot(cx - 960, cy - 540), fat: (j - i) % 5 === 1 || (j - i) % 5 === 4}); } return o; })();
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#0d2b66'; c.fillRect(0, 0, W, H);
for (const q of T) { const a = Math.atan2(q.cy - 540, q.cx - 960), w = 0.5 + 0.5 * Math.cos(TAU * (q.r / 420 - t * 3)), w2 = 0.5 + 0.5 * Math.cos(a * 5 + TAU * (t + q.r / 900)), s = 0.62 + 0.36 * w; const col = cm(q.fat ? '#1d4fa8' : '#0f3680', q.fat ? '#eaf4ff' : '#7cc0ff', w * (0.45 + 0.55 * w2)); c.fillStyle = al(col, 1); c.beginPath(); q.P.forEach((p: number[], i: number) => { const x = q.cx + (p[0] - q.cx) * s, y = q.cy + (p[1] - q.cy) * s; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); ln(c, q.P, al('#9fd0ff', 0.28), 1.6, true); if (w > 0.75) { c.fillStyle = al('#0d2b66', (w - 0.75) * 3); c.beginPath(); c.arc(q.cx, q.cy, 5, 0, TAU); c.fill(); } }
glc(c, 960, 540, 260, '#ffffff', 0.35 + 0.25 * wave(t, 3, 0.25));
};

export const Z0623QuasicrystalTiles: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
