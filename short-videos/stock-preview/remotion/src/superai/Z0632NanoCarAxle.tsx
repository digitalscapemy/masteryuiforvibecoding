import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kereta nano roda bola karbon meluncur atas emas atom | roda berpusing */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const DW = (() => { const g = (1 + Math.sqrt(5)) / 2, o: number[][] = []; for (const a of [1, -1]) for (const b of [1, -1]) { for (const d of [1, -1]) o.push([a, b, d]); o.push([0, a / g, b * g], [a / g, b * g, 0], [b * g, 0, a / g]); } return o.map((v) => v.map((q) => (q / Math.sqrt(3)))); })(), GS = 92;
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#1d1a24', '#3a2c20', '#0d0a10']); glc(c, 960, 380, 820, '#c98a2e', 0.35);
const k: Cam = {ry: -0.5, rx: 0.33, x: 960, y: 690, s: 1, d: 1500}, off = t * GS * 8, it: any[] = [];
for (let i = -15; i <= 15; i++) for (let j = -11; j <= 8; j++) { const x = i * GS + (((j % 2) + 2) % 2) * GS / 2 - mod(off, GS), z = j * GS * 0.87, p = V3([x, -46, z], k); if (p[0] > -80 && p[0] < W + 80 && p[1] < H + 90) it.push([p[2] - 400, p[0], p[1], 51 * p[3], cm('#1a1310', '#e9ab35', ss(-1000, 260, p[2]))]); }
const WR = 76, rot = -off / WR * 0 - TAU * t * 2, bob = wave(t, 4) * 3, wh = [[-210, -170], [210, -170], [-210, 170], [210, 170]];
wh.forEach(([x, z], n) => { const C = V3([x, WR + 8, z], k); it.push([C[2], C[0], C[1], 58 * C[3], '#2a3342']); DW.forEach((v) => { const a = rot + n, q = [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]], p = V3([x + q[0] * WR, WR + 8 + q[1] * WR, z + q[2] * WR * 0.9], k); it.push([p[2], p[0], p[1], 21 * p[3], '#7f93ad']); }); });
const rod = (a: number[], b: number[], n: number, r: number, col: string, c2: string) => N(n + 1).forEach((i) => { const u = i / n, p = V3([mix(a[0], b[0], u), mix(a[1], b[1], u) + bob, mix(a[2], b[2], u)], k); it.push([p[2], p[0], p[1], r * p[3], i % 2 ? col : c2]); });
rod([-210, WR + 8, -96], [-210, WR + 8, 96], 6, 24, '#38c9d6', '#1e8fa0'); rod([210, WR + 8, -96], [210, WR + 8, 96], 6, 24, '#38c9d6', '#1e8fa0'); rod([-210, 120, 0], [210, 120, 0], 12, 30, '#ff7b4a', '#ffb35c'); rod([-90, 150, -70], [90, 150, -70], 5, 24, '#ff7b4a', '#ffd08a'); rod([-90, 150, 70], [90, 150, 70], 5, 24, '#ff7b4a', '#ffd08a'); rod([0, 150, 0], [0, 270, 0], 4, 20, '#f2f6fb', '#c8d4e4');
const sd = V3([0, 0, 0], k); it.sort((a, b) => a[0] - b[0]); let done = 0;
for (const q of it) { if (!done && q[0] > -260) { done = 1; c.save(); c.translate(sd[0], sd[1]); c.scale(1, 0.34); glc(c, 0, 0, 470, '#000000', 0.7); c.restore(); } bal(c, q[1], q[2], q[3], q[4]); }
const tp = V3([0, 300 + bob, 0], k); glc(c, tp[0], tp[1], 120 + 30 * wave(t, 5), '#7cf7ff', 0.9); bal(c, tp[0], tp[1], 24, '#7cf7ff');
};

export const Z0632NanoCarAxle: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
