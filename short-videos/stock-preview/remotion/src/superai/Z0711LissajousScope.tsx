import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** osiloskop melukis lengkung Lissajous berubah | garis fosfor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#2a2c30', '#1b1d20', '#0f1012']); N(60).forEach((i) => ln(c, [[0, i * 19], [W, i * 19 + 4]], al('#ffffff', 0.018), 7)); const X = 660, Y = 540, RR = 400;
c.fillStyle = al('#000000', 0.5); c.beginPath(); c.arc(X + 14, Y + 20, RR + 62, 0, TAU); c.fill(); const g = c.createLinearGradient(X - 400, Y - 400, X + 400, Y + 400); g.addColorStop(0, '#9aa0a6'); g.addColorStop(0.5, '#44484d'); g.addColorStop(1, '#24272a'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, RR + 58, 0, TAU); c.fill(); c.fillStyle = '#0b0d0c'; c.beginPath(); c.arc(X, Y, RR + 26, 0, TAU); c.fill();
c.save(); c.beginPath(); c.arc(X, Y, RR, 0, TAU); c.clip(); bgc(c, ['#0f3a24', '#08210f', '#041007'], [X - 60, Y - 80, 520]); N(11).forEach((i) => { const q = (i - 5) * 80; ln(c, [[X + q, Y - RR], [X + q, Y + RR]], al('#5affa0', i === 5 ? 0.35 : 0.14), 2); ln(c, [[X - RR, Y + q], [X + RR, Y + q]], al('#5affa0', i === 5 ? 0.35 : 0.14), 2); }); N(50).forEach((i) => { const q = (i - 25) * 16; ln(c, [[X + q, Y - 6], [X + q, Y + 6]], al('#5affa0', 0.3), 1.5); ln(c, [[X - 6, Y + q], [X + 6, Y + q]], al('#5affa0', 0.3), 1.5); });
const P = [[3, 2], [5, 4], [3, 4], [2, 3]], q = t * 4, i = Math.floor(q), u = ss(0.25, 0.95, q - i), A = P[i], B = P[(i + 1) % 4], ph = TAU * t * 2, f = (s: number) => { const th = s * TAU, p = (k: number[]) => [Math.sin(k[0] * th + ph), Math.sin(k[1] * th)], a = p(A), b = p(B), w = 1 + 0.05 * Math.sin(th * 9 + ph * 3); return [X + mix(a[0], b[0], u) * 285 * w, Y - mix(a[1], b[1], u) * 285 * w]; }, C = N(601).map((j) => f(j / 600));
ln(c, C, al('#39ff88', 0.1), 34); ln(c, C, al('#39ff88', 0.25), 15); ln(c, C, '#63ffa4', 6); ln(c, C, '#eafff2', 2.2); N(60).forEach((j) => { const p = f(mod(t * 4 - j * 0.0016)); glc(c, p[0], p[1], 34 * (1 - j / 60) + 4, '#d6ffe6', 0.5 * (1 - j / 60)); });
for (let y = -RR; y < RR; y += 7) { c.fillStyle = al('#000000', 0.16); c.fillRect(X - RR, Y + y, RR * 2, 2.5); } c.fillStyle = al('#ffffff', 0.08); c.beginPath(); c.ellipse(X - 130, Y - 210, 210, 110, -0.5, 0, TAU); c.fill(); c.restore();
[[1240, 300], [1240, 540], [1240, 780]].forEach(([x, y], j) => { c.fillStyle = al('#000000', 0.5); c.beginPath(); c.arc(x + 6, y + 9, 62, 0, TAU); c.fill(); N(11).forEach((m) => { const a = 2.4 + (m / 10) * 4.6; ln(c, [[x + Math.cos(a) * 72, y + Math.sin(a) * 72], [x + Math.cos(a) * 84, y + Math.sin(a) * 84]], '#8a9096', 4); }); const h = c.createRadialGradient(x - 20, y - 24, 5, x, y, 62); h.addColorStop(0, '#f2e9d6'); h.addColorStop(1, '#a3947a'); c.fillStyle = h; c.beginPath(); c.arc(x, y, 58, 0, TAU); c.fill(); const a = 4.7 + 1.5 * wave(t, [1, 2, 1][j], j * 0.3); ln(c, [[x + Math.cos(a) * 18, y + Math.sin(a) * 18], [x + Math.cos(a) * 50, y + Math.sin(a) * 50]], '#c8402e', 9); }); glc(c, 1240, 920, 50, '#ff5a3c', 0.5 + 0.4 * wave(t, 4)); bal(c, 1240, 920, 14, '#ff6a4a');
};

export const Z0711LissajousScope: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
