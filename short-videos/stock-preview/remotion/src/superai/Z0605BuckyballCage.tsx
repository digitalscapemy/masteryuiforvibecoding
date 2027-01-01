import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** sangkar karbon bola C60 berputar memerangkap atom bercahaya | putar, atom berdenyut */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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
/** Kamera 3D: putar Y, condong X, perspektif. Pulang [x, y, kedalaman, skala]. y ke atas. */
type Cam = {ry?: number; rx?: number; x?: number; y?: number; s?: number; d?: number};
const V3 = (p: number[], k: Cam) => { const a = k.ry ?? 0, b = k.rx ?? 0.4, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1] * Math.cos(b) - z0 * Math.sin(b), z = p[1] * Math.sin(b) + z0 * Math.cos(b), d = k.d ?? 1400, f = d / Math.max(80, d - z), s = (k.s ?? 1) * f; return [(k.x ?? W / 2) + x * s, (k.y ?? H / 2) - y * s, z, s]; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const F = (1 + Math.sqrt(5)) / 2, VV: number[][] = [];
[[0, 1, 3 * F], [1, 2 + F, 2 * F], [F, 2, 2 * F + 1]].forEach((b) => { for (const s1 of [1, -1]) for (const s2 of [1, -1]) for (const s3 of [1, -1]) { if (b[0] === 0 && s1 < 0) continue; const v = [b[0] * s1, b[1] * s2, b[2] * s3]; for (let k = 0; k < 3; k++) VV.push([v[k], v[(k + 1) % 3], v[(k + 2) % 3]]); } });
const ED: number[][] = []; VV.forEach((a, i) => VV.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 2.1) ED.push([i, j]); }));
const DU = R(3, 120, (r) => [r() * W, r() * H, 0.5 + r() * 2, r()]);
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#1a2a5c', '#0c1230', '#05060f'], [1260, 540, 1200]);
DU.forEach((d) => { c.fillStyle = al('#9fd8ff', 0.25 + 0.25 * wave(t, 2, d[3])); c.beginPath(); c.arc(d[0], d[1], d[2], 0, TAU); c.fill(); });
const k: Cam = {ry: TAU * t, rx: 0.35 + wave(t, 1) * 0.12, x: 1270, y: 540, s: 1, d: 1500}, P = VV.map((v) => V3(v.map((q) => q * 76), k)), it: any[] = [];
P.forEach((p, i) => it.push([p[2], 0, p, i])); ED.forEach(([a, b]) => it.push([(P[a][2] + P[b][2]) / 2, 1, P[a], P[b]])); it.push([0, 2]);
N(3).forEach((j) => N(26).forEach((i) => { const a = TAU * (t * 2 + j / 3) - i * 0.06, q = [Math.cos(a) * 190, Math.sin(a) * 190, 0], w = j * 1.05, p = V3([q[0], q[1] * Math.cos(w), q[1] * Math.sin(w)], {...k, ry: 0.4}); it.push([p[2], 3, p, i]); }));
it.sort((a, b) => a[0] - b[0]);
for (const q of it) {
  const f = ss(-420, 420, q[0]);
  if (q[1] === 1) { ln(c, [q[2], q[3]], cm('#1a2f66', '#2c86b8', f), 17 * q[2][3]); ln(c, [q[2], q[3]], cm('#2a4c8c', '#9beaff', f), 6 * q[2][3]); }
  else if (q[1] === 0) bal(c, q[2][0], q[2][1], 25 * q[2][3], cm('#1d3f86', '#36c6f0', f));
  else if (q[1] === 2) { const g = 1 + 0.12 * wave(t, 4); glc(c, 1270, 540, 330 * g, '#ff4fb0', 0.75); bal(c, 1270, 540, 74 * g, '#ff5cb8'); }
  else { c.fillStyle = al('#ffd0ec', 1 - q[3] / 26); c.beginPath(); c.arc(q[2][0], q[2][1], 8 * (1 - q[3] / 30), 0, TAU); c.fill(); }
}
};

export const Z0605BuckyballCage: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
