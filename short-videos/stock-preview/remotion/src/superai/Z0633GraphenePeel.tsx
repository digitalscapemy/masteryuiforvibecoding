import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** lembaran grafin dikupas dari grafit | lembaran melengkung */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
/** Kamera 3D: putar Y, condong X, perspektif. Pulang [x, y, kedalaman, skala]. y ke atas. */
type Cam = {ry?: number; rx?: number; x?: number; y?: number; s?: number; d?: number};
const V3 = (p: number[], k: Cam) => { const a = k.ry ?? 0, b = k.rx ?? 0.4, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1] * Math.cos(b) - z0 * Math.sin(b), z = p[1] * Math.sin(b) + z0 * Math.cos(b), d = k.d ?? 1400, f = d / Math.max(80, d - z), s = (k.s ?? 1) * f; return [(k.x ?? W / 2) + x * s, (k.y ?? H / 2) - y * s, z, s]; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const A = 34, HX: number[][][] = []; for (let i = -18; i < 19; i++) for (let j = -7; j < 8; j++) { const x = i * A * 1.5, z = (j + (((i % 2) + 2) % 2) * 0.5) * A * 1.732; HX.push(N(6).map((q) => [x + Math.cos(q * TAU / 6) * A, z + Math.sin(q * TAU / 6) * A])); }
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#2b3138', '#171b20', '#0b0d10']); glc(c, 1180, 420, 800, '#8fbf3a', 0.22);
const k: Cam = {ry: -0.42 + 0.05 * wave(t, 1), rx: 0.55, x: 960, y: 690, s: 1.08, d: 1700}, x0 = 60 - 330 * wave(t, 1), Rr = 190, up = (x: number) => { const d = x - x0; if (d <= 0) return [x, 0]; const a = Math.min(d / Rr, 2.5), r = d - a * Rr; return [x0 + Math.sin(a) * Rr + Math.cos(a) * r, (1 - Math.cos(a)) * Rr + Math.sin(a) * r]; };
for (let L = 3; L >= 1; L--) for (const h of HX) { const p = h.map((v) => V3([v[0] + (L % 2) * A, -L * 46, v[1]], k)); ln(c, p, al(cm('#7c8794', '#3f4852', L / 4), 0.5), 2, true); }
const F = HX.map((h) => { const q = h.map((v) => { const u = up(v[0]); return V3([u[0], u[1] + 4, v[1]], k); }); return {q, z: q.reduce((s, v) => s + v[2], 0) / 6, l: h[0][0] > x0 ? 1 : 0, m: Math.max(0, 1 - Math.abs(h[0][0] - x0 - 120) / 260)}; }).sort((a, b) => a.z - b.z);
for (const f of F) { c.fillStyle = al(f.l ? '#a9e04a' : '#4b5a34', f.l ? 0.16 : 0.1); c.beginPath(); f.q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); ln(c, f.q, cm(f.l ? '#b6ee55' : '#87a850', '#ffffff', f.m * 0.7), 3.4, true); if (f.m > 0.3) f.q.slice(0, 2).forEach((v) => bal(c, v[0], v[1], 7 * v[3], '#d8ff8a')); }
};

export const Z0633GraphenePeel: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
