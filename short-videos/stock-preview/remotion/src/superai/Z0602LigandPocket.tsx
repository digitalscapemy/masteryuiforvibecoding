import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** molekul bola-batang masuk poket enzim lalu keluar | dok dan lepas */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const PK = [-0.86, 0.1, 0.5], B = R(8, 430, (r) => { const u = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - u * u), R0 = 300 + (r() - 0.5) * 46; return {d: [Math.cos(a) * q, u, Math.sin(a) * q], R0, s: 34 + r() * 20, k: r()}; }).map((b) => { const dot = b.d.reduce((s, v, i) => s + v * PK[i], 0), m = ss(0.8, 0.96, dot); return {...b, R0: b.R0 * (1 - m * 0.62), m}; });
const LG = [[0, 0, 0], [46, 26, 6], [46, 78, 0], [0, 104, -6], [-46, 78, 0], [-46, 26, 6], [92, 0, 10], [-94, 104, 0], [0, 158, -4]], BD = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [4, 7], [3, 8]], LC = ['#ff8a2a', '#ff8a2a', '#ffb04a', '#ff8a2a', '#ffb04a', '#ff8a2a', '#ff4d5e', '#7de3ff', '#ff4d5e'];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#0f5560', '#07303c', '#031720'], [1260, 520, 1300]);
const dk = trap(t, 0.1, 0.42, 0.62, 0.95), bind = trap(t, 0.38, 0.5, 0.6, 0.68), cx = 1310, cy = 540, rot = wave(t, 1) * 0.07;
glc(c, cx, cy, 620, '#1fb6a8', 0.25);
const items: any[] = B.map((b) => { const x = b.d[0] * Math.cos(rot) + b.d[2] * Math.sin(rot), z = -b.d[0] * Math.sin(rot) + b.d[2] * Math.cos(rot), br = 1 + wave(t, 2, b.k) * 0.008; return {x: cx + x * b.R0 * 1.12 * br, y: cy - b.d[1] * b.R0 * br, z: z * b.R0, r: b.s, c: cm(cm('#0e7c86', '#35c9b6', b.k), '#ffd36a', b.m * (0.45 + bind * 0.55))}; });
const lx = mix(470, 1085, dk), ly = mix(360 + wave(t, 1) * 20, 500, dk), an = mix(-1.1, 0.35, dk), P = LG.map((p) => { const q = [p[0], p[1] - 62, p[2]], a = an, yy = (1 - dk) * 0.9; const x = q[0] * Math.cos(a) - q[1] * Math.sin(a), y = q[0] * Math.sin(a) + q[1] * Math.cos(a); return [lx + x * Math.cos(yy), ly - y, 150 + x * Math.sin(yy)]; });
items.sort((a, b) => a.z - b.z); let done = false;
const lig = () => { glc(c, lx, ly, 210, '#ffb04a', 0.3 + bind * 0.4); BD.forEach(([a, b]) => { ln(c, [P[a], P[b]], '#7d4a1a', 17); ln(c, [[P[a][0] - 3, P[a][1] - 4], [P[b][0] - 3, P[b][1] - 4]], '#ffd9a0', 6); }); P.forEach((p, i) => bal(c, p[0], p[1], i > 5 ? 27 : 23, LC[i])); done = true; };
for (const q of items) { if (!done && q.z > 215) lig(); bal(c, q.x, q.y, q.r, q.c); }
if (bind > 0) { glc(c, 1085, 500, 330, '#ffd36a', bind * 0.35); ln(c, N(61).map((i) => [1085 + Math.cos((i / 60) * TAU) * (120 + bind * 90), 500 + Math.sin((i / 60) * TAU) * (120 + bind * 90)]), al('#ffe7a8', bind * (1 - bind) * 2), 4); }
};

export const Z0602LigandPocket: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
