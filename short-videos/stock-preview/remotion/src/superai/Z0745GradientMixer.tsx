import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** dua penggelek cat bercampur jadi gradien | penggelek putar */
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
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fff6ef', '#ffe9e4', '#f2dcec']); glc(c, 960, 200, 900, '#ffffff', 0.8); const PK = '#ff5f93', BU = '#3f7ff0', MD = '#a86fd8', X0 = 330, X1 = 1590;
c.fillStyle = '#5a4f78'; [[200, 90], [1610, 90]].forEach(([x, y]) => { c.beginPath(); c.roundRect(x, y, 110, 720, 34); c.fill(); }); c.fillStyle = '#7f739f'; [[200, 90], [1610, 90]].forEach(([x, y]) => { c.beginPath(); c.roundRect(x, y, 34, 720, 20); c.fill(); });
const col = (u: number) => u < 0.5 ? cm(PK, MD, u * 2) : cm(MD, BU, u * 2 - 1); c.fillStyle = al('#6a3a5a', 0.25); c.fillRect(X0 + 50, 640, X1 - X0 - 70, 460);
for (let x = 0; x < 120; x++) { const u = x / 119, xa = X0 + 30 + u * (X1 - X0 - 60), w = (X1 - X0 - 60) / 119 + 1, g = c.createLinearGradient(0, 560, 0, H); N(9).forEach((q) => { const v = q / 8, m = 0.5 + 0.5 * Math.sin(u * 5.2 + 1.3 * Math.sin(v * 4 - TAU * t * 2 + u * 3) - v * 3 + TAU * t); g.addColorStop(v, sh(col(mix(u, m, 0.5 * v + 0.25)), 0.16 * Math.sin(v * 9 - TAU * t * 2 + u * 2))); }); c.fillStyle = g; c.fillRect(xa, 560, w, H - 560); }
N(34).forEach((i) => { const u = mod(i / 34 + t * 2), x = X0 + 70 + mod(i * 0.618) * (X1 - X0 - 140), y = 600 + u * 460, L = 60 + 70 * mod(i * 0.37); c.strokeStyle = al(i % 3 ? '#ffffff' : '#5a2a7a', 0.2 * Math.sin(Math.PI * u)); c.lineWidth = 14; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 26, y + L * 0.3, x - 26, y + L * 0.6, x + 8, y + L); c.stroke(); });
const roll = (y: number, r: number, k: string, d: number) => { c.fillStyle = al('#6a3a5a', 0.22); c.beginPath(); c.roundRect(X0 + 16, y - r + 30, X1 - X0, r * 2, 50); c.fill(); c.fillStyle = '#c9c2de'; c.beginPath(); c.roundRect(240, y - 36, 1440, 72, 20); c.fill(); const g = c.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, sh(k, 0.1)); g.addColorStop(0.28, sh(k, 0.5)); g.addColorStop(0.6, k); g.addColorStop(1, sh(k, -0.4)); c.fillStyle = g; c.beginPath(); c.roundRect(X0, y - r, X1 - X0, r * 2, 54); c.fill(); c.save(); c.clip(); N(54).forEach((i) => { const a = mod(i / 54 + d * t * 2) * TAU, z = Math.cos(a); if (z < 0) return; const yy = y + Math.sin(a) * r, x = X0 + 30 + mod(i * 0.618) * (X1 - X0 - 200), w = 90 + 120 * mod(i * 0.37); c.fillStyle = al(i % 3 ? sh(k, 0.4) : sh(k, -0.25), 0.5 * z); c.beginPath(); c.ellipse(x + w / 2, yy, w / 2, 13 * z + 1, 0, 0, TAU); c.fill(); }); c.restore(); };
roll(250, 150, PK, 1); roll(520, 130, BU, -1); N(25).forEach((i) => bal(c, X0 + 50 + i * 48.5, 394 + 5 * wave(t, 6, i * 0.17), 24 + 8 * wave(t, 6, i * 0.23), cm(PK, BU, 0.3 + 0.4 * mod(i * 0.37 + 0.2))));
[[255, 250], [1665, 250], [255, 520], [1665, 520]].forEach(([x, y], i) => { bal(c, x, y, 46, '#ffc94a'); N(3).forEach((j) => { const a = (i < 2 ? 1 : -1) * TAU * t * 2 + j * TAU / 3; c.fillStyle = '#a8741a'; c.beginPath(); c.arc(x + Math.cos(a) * 24, y + Math.sin(a) * 24, 7, 0, TAU); c.fill(); }); });
};

export const Z0745GradientMixer: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
