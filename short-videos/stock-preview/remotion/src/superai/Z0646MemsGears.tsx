import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gear mikro cip MEMS berputar di sebelah debunga | gear bertaut */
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const GE = [[1180, 560, 24, 245, 1], [1612, 330, 16, 163, -1], [1560, 860, 20, 204, -1], [1850, 590, 12, 122, 1]], SPN = (() => { const o: number[][] = []; for (let i = 0; i < 150; i++) { const y = 1 - (i / 149) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; o.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return o; })();
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#6a7078', '#3c4249', '#1b1f24'], [1300, 420, 1500]); N(60).forEach((i) => ln(c, [[-20, i * 19 - 20], [W + 20, i * 19 + 10]], al(i % 2 ? '#ffffff' : '#000000', 0.03), 5));
const M = 41;
GE.forEach(([x, y, n, r, d], gi) => { const a = d * (TAU / n) * (t * 12) + [0, 0.16, 0.09, 0.2][gi], pt = (k: number) => { c.beginPath(); for (let i = 0; i < n; i++) for (const [u, q] of [[0, 0], [0.14, 1], [0.36, 1], [0.5, 0]]) { const th = a + ((i + u) / n) * TAU, R0 = r + q * 34; c.lineTo(x + Math.cos(th) * R0 * 0.98, y + Math.sin(th) * R0 * 0.9 + k); } c.closePath(); };
  c.save(); c.translate(x + 20, y + 60); c.scale(1, 0.92); glc(c, 0, 0, r * 1.5, '#000000', 0.75); c.restore();
  for (let k = 40; k >= 1; k -= 4) { pt(k); c.fillStyle = cm('#2b3036', '#59616a', 1 - k / 40); c.fill(); }
  pt(0); const g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#d9dfe4'); g.addColorStop(0.5, '#98a1aa'); g.addColorStop(1, '#6b747d'); c.fillStyle = g; c.fill(); c.strokeStyle = '#eef3f6'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = al('#3d454d', 0.45); c.lineWidth = 9; c.beginPath(); c.ellipse(x, y, r * 0.82, r * 0.755, 0, 0, TAU); c.stroke();
  const sp = Math.max(4, Math.round(n / 4)); N(sp).forEach((i) => { const th = a + ((i + 0.25) / sp) * TAU, px = x + Math.cos(th) * r * 0.54, py = y + Math.sin(th) * r * 0.5, h = r * (1.0 / sp + 0.02); c.fillStyle = '#262b31'; c.beginPath(); c.ellipse(px, py, h, h * 0.92, 0, 0, TAU); c.fill(); c.strokeStyle = al('#ffffff', 0.5); c.lineWidth = 3; c.beginPath(); c.ellipse(px, py, h, h * 0.92, 0, 0.4, 2.6); c.stroke(); });
  bal(c, x, y - 5, r * 0.19, '#b9c2ca'); c.fillStyle = '#2c3238'; c.beginPath(); c.ellipse(x, y - 5, r * 0.075, r * 0.07, 0, 0, TAU); c.fill(); });
const px = 640, py = 800, Q = 150; c.save(); c.translate(px + 30, py + 130); c.scale(1, 0.35); glc(c, 0, 0, 270, '#000000', 0.8); c.restore();
const k = {ry: 0.5 * wave(t, 1), rx: 0.4, x: px, y: py, s: 1, d: 1400}, S = SPN.map((v) => ({b: V3(v.map((q) => q * Q * 0.94), k), e: V3(v.map((q) => q * (Q + 34)), k)})).sort((a, b) => a.b[2] - b.b[2]); let dn = 0;
S.forEach((s) => { if (!dn && s.b[2] > 0) { dn = 1; bal(c, px, py, Q, '#e0922c'); } const f = ss(-150, 150, s.b[2]); ln(c, [s.b, s.e], cm('#7a4210', '#f7bd5c', f), 15); ln(c, [s.b, [mix(s.b[0], s.e[0], 1.1), mix(s.b[1], s.e[1], 1.1)]], cm('#9a5a18', '#ffe0a0', f), 6); });
const v = c.createRadialGradient(1180, 560, 500, 1000, 540, 1250); v.addColorStop(0, al('#000000', 0)); v.addColorStop(1, al('#000000', 0.6)); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0646MemsGears: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
