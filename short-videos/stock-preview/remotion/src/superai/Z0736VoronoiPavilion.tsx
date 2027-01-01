import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** pavilion parametrik tumbuh jalur demi jalur | tumbuh, bayang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
/** Kamera 3D: putar Y, condong X, perspektif. Pulang [x, y, kedalaman, skala]. y ke atas. */
type Cam = {ry?: number; rx?: number; x?: number; y?: number; s?: number; d?: number};
const V3 = (p: number[], k: Cam) => { const a = k.ry ?? 0, b = k.rx ?? 0.4, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1] * Math.cos(b) - z0 * Math.sin(b), z = p[1] * Math.sin(b) + z0 * Math.cos(b), d = k.d ?? 1400, f = d / Math.max(80, d - z), s = (k.s ?? 1) * f; return [(k.x ?? W / 2) + x * s, (k.y ?? H / 2) - y * s, z, s]; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.35) % 1;
bgc(c, ['#eef8ef', '#dcf0df', '#b9dfc0']); glc(c, 420, 250, 760, '#ffffff', 0.9); const k: Cam = {ry: 0.5 + 0.28 * wave(t, 1), rx: 0.34, x: 1240, y: 800, s: 1.06, d: 2200}, g = trap(t, 0.03, 0.5, 0.78, 0.97);
c.save(); c.translate(1240, 812); c.scale(1, 0.36); c.fillStyle = '#a5d6ae'; c.beginPath(); c.arc(0, 0, 640, 0, TAU); c.fill(); c.strokeStyle = '#5f9f72'; c.lineWidth = 4; c.stroke(); glc(c, 20, 20, 520, '#3f7a55', 0.5 * g); c.restore();
const f = (u: number, v: number) => { const a = (u - 0.5) * Math.PI, w = 430 + 70 * Math.sin(v * Math.PI), h = 300 + 130 * Math.sin(v * Math.PI) + 26 * Math.sin(v * TAU * 1.5); return [Math.sin(a) * w, Math.cos(a) * h, (v - 0.5) * 620]; }, NU = 16, NV = 11, cells: any[] = [];
for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const H1 = (a: number, b: number) => mod(Math.sin(a * 12.9 + b * 78.2) * 43758.5) - 0.5, pt = (a: number, b: number) => { const e = a <= 0 || a >= NU || b <= 0 || b >= NV, o = (b % 2) * 0.5; return f(Math.min(1, Math.max(0, (a + (e && (a <= 0 || a >= NU) ? 0 : o * 0.9 - 0.2) + (e ? 0 : H1(a, b) * 0.5)) / NU)), Math.min(1, Math.max(0, (b + (e ? 0 : H1(b + 9, a) * 0.5)) / NV))); }; const P = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], m = P.reduce((a, v) => a.map((q, z) => q + v[z] / 4), [0, 0, 0]), ord = (j + Math.abs(i - NU / 2) / NU * -1.5 + 1) / (NV + 1), e = ss(ord * 0.82, ord * 0.82 + 0.18, g); if (e > 0.01) cells.push({P, m, e, z: V3(m, k)[2], i, j}); }
cells.sort((a, b) => a.z - b.z); for (const q of cells) { const S0 = (s: number, up: number) => q.P.map((v: number[]) => V3(v.map((z, i) => q.m[i] + (z - q.m[i]) * s + (i === 1 ? up : 0)), k)), up = (1 - q.e) * 260, O = S0(q.e, up), I0 = S0(q.e * 0.66, up); c.fillStyle = al(cm('#ffffff', '#f2fbf2', 0.5), 0.94 * q.e); c.beginPath(); O.forEach((v: number[], i: number) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); I0.slice().reverse().forEach((v: number[], i: number) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill(); ln(c, O, al('#23593a', q.e), 3.4, true); const mi = (i: number) => [(I0[i][0] + I0[(i + 1) % 4][0]) / 2, (I0[i][1] + I0[(i + 1) % 4][1]) / 2]; c.beginPath(); const s0 = mi(3); c.moveTo(s0[0], s0[1]); N(4).forEach((i) => { const b = mi(i); c.quadraticCurveTo(I0[i][0], I0[i][1], b[0], b[1]); }); c.closePath(); c.fillStyle = al(['#8fd3a0', '#c6ead0', '#6fbf88'][(q.i * 2 + q.j) % 3], 0.5 * q.e); c.fill(); c.strokeStyle = al('#23593a', q.e); c.lineWidth = 2.4; c.stroke(); }
[[700, 850, 1.1], [1800, 880, 1.2], [1690, 730, 0.7]].forEach(([x, y, s], i) => { const w = 7 * wave(t, 2, i * 0.3); c.strokeStyle = '#23593a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.4, y - 90 * s); c.stroke(); c.fillStyle = '#7cc78e'; c.beginPath(); c.ellipse(x + w, y - 150 * s, 56 * s, 78 * s, 0, 0, TAU); c.fill(); c.stroke(); c.lineWidth = 3; N(3).forEach((j) => { c.beginPath(); c.moveTo(x + w * 0.5, y - (100 + j * 26) * s); c.lineTo(x + w + (j % 2 ? 1 : -1) * 28 * s, y - (126 + j * 26) * s); c.stroke(); }); });
};

export const Z0736VoronoiPavilion: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
