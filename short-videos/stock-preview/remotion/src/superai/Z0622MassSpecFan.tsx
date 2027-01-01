import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** ion berlainan jisim dibengkokkan magnet jadi kipas | zarah melengkung */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const CO = ['#ff6b5e', '#ffb03b', '#ffe066', '#4fd69c', '#38b6ff'], P0 = [700, 860], path = (m: number, u: number) => { const L1 = 430, a = 1.9 - m * 0.27, Rr = 300 + m * 78, L2 = 420, tot = L1 + Rr * a + L2, s = u * tot; if (s < L1) return [P0[0] + s, P0[1]]; const k = Math.min(a, (s - L1) / Rr), x = P0[0] + L1 + Math.sin(k) * Rr, y = P0[1] - (1 - Math.cos(k)) * Rr; if (s < L1 + Rr * a) return [x, y]; const q = s - L1 - Rr * a; return [x + Math.cos(a) * q, y - Math.sin(a) * q]; }, TI = (p: number[], z = 0) => [p[0] + (p[1] - 540) * -0.22 - 40, 560 + (p[1] - 540) * 0.72 - z];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#f3f9fd', '#dcebf5', '#b9d3e4']); glc(c, 420, 260, 800, '#ffffff', 0.9);
const poly = (p: number[][], col: string) => { c.fillStyle = col; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill(); };
const slab = (p: number[][], z0: number, z1: number, col: string) => { poly(p.map((v) => TI(v, z0)).concat(p.map((v) => TI(v, z1)).reverse()), sh(col, -0.35)); for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; poly([TI(a, z0), TI(b, z0), TI(b, z1), TI(a, z1)], sh(col, a[1] > 540 && b[1] > 540 ? -0.22 : -0.4)); } poly(p.map((v) => TI(v, z1)), col); };
const pole = N(25).map((i) => { const a = -1.72 + (i / 24) * 1.9; return [1120 + Math.cos(a) * 560, 880 + Math.sin(a) * 620]; }).concat([[1090, 1010]]);
glc(c, 1180, 760, 640, '#2a4c68', 0.4);
slab(pole, 0, 46, '#8fb0c8');
CO.forEach((q, m) => { ln(c, N(81).map((i) => TI(path(m, i / 80), 74)), al(q, 0.28), 16); ln(c, N(81).map((i) => TI(path(m, i / 80), 74)), al(sh(q, 0.5), 0.9), 3); });
CO.forEach((q, m) => N(7).forEach((i) => { const u = mod(t * 2 + i / 7 + m * 0.05), p = TI(path(m, u), 74), f = Math.min(1, u * 9); if (u < 0.99) { glc(c, p[0], p[1], 34 + m * 4, q, 0.7 * f); bal(c, p[0], p[1], (9 + m * 3.4) * f, q); } }));
CO.forEach((q, m) => { const e = TI(path(m, 1), 74), hit = pulse(mod(t * 14 + m * 0.35), 0.0, 0.25); glc(c, e[0], e[1], 90, q, 0.25 + 0.6 * hit); c.fillStyle = '#35526b'; c.beginPath(); c.roundRect(e[0] - 40, e[1] - 50, 80, 84, 16); c.fill(); c.fillStyle = '#5b7d99'; c.beginPath(); c.roundRect(e[0] - 40, e[1] - 50, 80, 24, 12); c.fill(); c.fillStyle = cm(sh(q, -0.3), sh(q, 0.5), hit); c.beginPath(); c.roundRect(e[0] - 24, e[1] - 16, 48, 34, 10); c.fill(); });
const s0 = TI([640, 860], 74); c.fillStyle = al('#1d3a52', 0.25); c.beginPath(); c.ellipse(s0[0] - 60, s0[1] + 92, 170, 36, 0, 0, TAU); c.fill(); const g = c.createLinearGradient(0, s0[1] - 90, 0, s0[1] + 90); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#c5d9e8'); g.addColorStop(1, '#7597b0'); c.fillStyle = g; c.beginPath(); c.roundRect(s0[0] - 210, s0[1] - 84, 230, 168, 50); c.fill(); c.fillStyle = '#35526b'; c.beginPath(); c.ellipse(s0[0] + 14, s0[1], 24, 62, 0, 0, TAU); c.fill(); glc(c, s0[0] + 20, s0[1], 90, '#fff2b0', 0.8); N(3).forEach((i) => { c.fillStyle = cm('#9db7c9', CO[i], 0.5 + 0.5 * wave(t, 4, i / 3)); c.beginPath(); c.arc(s0[0] - 160 + i * 42, s0[1] - 40, 11, 0, TAU); c.fill(); });
};

export const Z0622MassSpecFan: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
