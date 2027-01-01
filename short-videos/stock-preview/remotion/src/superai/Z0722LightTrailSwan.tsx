import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** jejak cahaya melukis angsa satu garis | garis mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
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

const PT = [[330, 700], [470, 690], [600, 640], [700, 560], [790, 520], [900, 530], [1010, 590], [1120, 620], [1190, 570], [1200, 480], [1150, 400], [1120, 320], [1160, 250], [1230, 230], [1280, 262], [1340, 292], [1280, 300], [1236, 306], [1220, 350], [1262, 430], [1290, 520], [1270, 620], [1190, 690], [1060, 716], [900, 720], [760, 700], [680, 640], [720, 600], [840, 620], [950, 670], [1060, 690], [1220, 716], [1420, 704], [1600, 716]];
const CV2 = (() => { const o: number[][] = []; for (let i = 0; i < PT.length - 1; i++) for (let j = 0; j < 18; j++) { const g = (k: number) => PT[Math.max(0, Math.min(PT.length - 1, k))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), u = j / 18; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3))); } return o; })();
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.33) % 1;
bgc(c, ['#050a1e', '#0a1838', '#123052', '#0a1a34', '#040a18']); R(4, 160, (r) => [r() * W, r() * 640, r() * 1.8 + 0.4, r()]).forEach((s) => { c.fillStyle = al('#dbe9ff', 0.3 + 0.4 * wave(t, 2, s[3])); c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); }); c.fillStyle = '#050c1c'; c.beginPath(); c.moveTo(0, 740); for (let x = 0; x <= W; x += 20) c.lineTo(x, 716 - 42 * Math.abs(Math.sin(x / 210)) - 22 * Math.sin(x / 90)); c.lineTo(W, 740); c.fill();
c.fillStyle = '#071328'; c.fillRect(0, 738, W, 350); const n = CV2.length, hd = mod(t * 2) * (n + 260), M = (i: number) => { const d = hd - i, a = d < 0 ? d + n + 260 : d; return Math.max(0.16, Math.exp(-a / 190)); };
for (const rf of [1, 0]) for (const [w, a, col] of [[46, 0.07, '#3f9bff'], [22, 0.16, '#5fb4ff'], [8, 0.9, '#a9dcff'], [3, 1, '#ffffff']] as [number, number, string][]) for (let i = 0; i < n - 1; i++) { const m = M(i), p = CV2[i], q = CV2[i + 1], R2 = (v: number[]) => rf ? [v[0] + 9 * Math.sin(v[1] / 13 + TAU * t * 4), 742 + (735 - v[1]) * 0.62] : v; if (rf && w < 5) continue; ln(c, [R2(p), R2(q)], al(col, a * m * (rf ? 0.4 : 1)), w * (0.7 + 0.5 * m)); }
if (hd < n - 1) { const p = CV2[Math.floor(hd)], fe = Math.min(1, hd / 50, (n - 1 - hd) / 50); glc(c, p[0], p[1], 130 * fe + 1, '#dff1ff', 0.95 * fe); N(9).forEach((i) => { const a = i * 2.4 + t * 60, r = 20 + mod(i * 0.37 + t * 12) * 60; c.fillStyle = al('#ffffff', fe * (1 - r / 82)); c.beginPath(); c.arc(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, 2.6, 0, TAU); c.fill(); }); glc(c, p[0], 742 + (735 - p[1]) * 0.62, 90, '#9fd0ff', 0.4 * fe); }
N(26).forEach((i) => { const y = 752 + i * 13, x = mod(i * 331 + 60 * wave(t, 1, i * 0.13), W); ln(c, [[x, y], [x + 90 + (i % 5) * 40, y]], al('#8fc4ff', 0.14 + 0.1 * wave(t, 2, i * 0.2)), 3); });
};

export const Z0722LightTrailSwan: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
