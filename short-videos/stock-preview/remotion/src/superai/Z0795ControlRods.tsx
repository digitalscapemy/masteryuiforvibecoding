import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** rod kawalan naik turun dalam teras bercahaya | rod berombak, cahaya malap */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
const k = 0.5 + 0.5 * wave(t, 1), pw = mix(0.35, 1, k), G1 = cm('#3f8f7a', '#8dffb0', pw); bgc(c, ['#3a2460', '#25163f', '#120a22'], [960, 680, 1250]); for (let i = 0; i < 24; i++) { c.fillStyle = al('#8a6ac0', 0.08); c.fillRect(i * 84, 0, 4, H); } for (let j = 0; j < 14; j++) { c.fillStyle = al('#8a6ac0', 0.08); c.fillRect(0, j * 84, W, 4); }
const X0 = 480, X1 = 1440, Y0 = 430, Y1 = 1000; c.fillStyle = '#6a5a86'; c.beginPath(); c.roundRect(X0 - 70, Y0 - 30, X1 - X0 + 140, Y1 - Y0 + 120, 60); c.fill(); c.fillStyle = '#8f7fae'; c.beginPath(); c.roundRect(X0 - 70, Y0 - 30, 26, Y1 - Y0 + 100, 13); c.fill(); c.fillStyle = '#4a3a68'; c.beginPath(); c.roundRect(X0 - 34, Y0 - 30, X1 - X0 + 68, Y1 - Y0 + 80, 40); c.fill();
const g = c.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, cm('#1f4a5a', '#3fae9a', pw)); g.addColorStop(1, cm('#123044', '#1f7a7a', pw)); c.fillStyle = g; c.beginPath(); c.moveTo(X0, Y0 + 20); for (let x = X0; x <= X1; x += 16) c.lineTo(x, Y0 + 20 + 6 * Math.sin(x / 50 + TAU * t * 3)); c.lineTo(X1, Y1); c.lineTo(X0, Y1); c.fill(); glc(c, 960, 800, 640, G1, 0.75 * pw);
N(9).forEach((i) => { const x = X0 + 70 + i * 102.5; const fg = c.createLinearGradient(x - 24, 0, x + 24, 0); fg.addColorStop(0, sh(G1, -0.25)); fg.addColorStop(0.4, cm(G1, '#ffffff', 0.25 + 0.5 * pw)); fg.addColorStop(1, sh(G1, -0.3)); c.fillStyle = fg; c.beginPath(); c.roundRect(x - 24, 620, 48, 350, 10); c.fill(); glc(c, x, 800, 150, G1, 0.35 * pw); for (let j = 0; j < 9; j++) { c.fillStyle = al('#0d2a30', 0.35); c.fillRect(x - 24, 655 + j * 36, 48, 4); } });
N(8).forEach((i) => { const d = mix(880, 560, 0.5 + 0.5 * wave(t, 1, -0.02 * Math.abs(i - 3.5))), x = X0 + 121 + i * 102.5, top = d - 560; ln(c, [[x, -20], [x, Math.max(335, top + 20)]], '#c9b8e8', 13); ln(c, [[x - 3, -20], [x - 3, Math.max(335, top + 20)]], '#fff', 3.5); const rg = c.createLinearGradient(x - 19, 0, x + 19, 0); rg.addColorStop(0, '#2a2038'); rg.addColorStop(0.35, '#a898c8'); rg.addColorStop(1, '#3a2c50'); c.fillStyle = rg; c.beginPath(); c.roundRect(x - 19, Math.max(330, top), 38, d - Math.max(330, top), 10); c.fill(); c.fillStyle = '#ffb04a'; c.fillRect(x - 19, d - 34, 38, 13); });
c.fillStyle = '#8f7fae'; c.beginPath(); c.roundRect(X0 - 90, 330, X1 - X0 + 180, 66, 18); c.fill(); c.fillStyle = '#b8a8d8'; c.fillRect(X0 - 74, 340, X1 - X0 + 148, 11); N(8).forEach((i) => { const x = X0 + 121 + i * 102.5; c.fillStyle = '#5a4a78'; c.beginPath(); c.roundRect(x - 32, 306, 64, 44, 9); c.fill(); const q = pulse(mod(t * 4 + i / 8), 0.5, 0.2); c.fillStyle = cm('#3f8f7a', '#c9ffd8', q); c.beginPath(); c.arc(x, 328, 9, 0, TAU); c.fill(); });
N(70).forEach((i) => { const sp = 2 + (i % 2), u = mod(t * sp + i * 0.618), x = X0 + 30 + mod(i * 0.377) * 900 + 9 * Math.sin(u * 12 + i), y = 980 - u * 510, r = 3 + (i % 4) * 2.4; c.strokeStyle = al('#e6fff2', 0.7 * Math.sin(Math.PI * u) * (0.4 + 0.6 * pw)); c.lineWidth = 2.6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); });
N(24).forEach((i) => { const u = mod(t * 6 + i / 24), a = i * 2.4, x = X0 + 70 + (i % 9) * 102.5, r = u * 130; glc(c, x + Math.cos(a) * r, 800 + Math.sin(a) * r, 13, '#f2fff0', pw * Math.sin(Math.PI * u)); });
};

export const Z0795ControlRods: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
