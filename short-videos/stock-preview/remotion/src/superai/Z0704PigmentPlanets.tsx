import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** palet pelukis, titisan cat mengorbit seperti planet | orbit */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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

const PS = [['#ffd23f', 150, 3, 34], ['#ff6b57', 235, 2, 46], ['#3fb8e8', 330, -2, 58], ['#7ed37a', 425, 1, 50], ['#a672ee', 505, -1, 66], ['#ff8fc0', 575, 1, 40]] as [string, number, number, number][];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#3b2b68', '#231a48', '#120d2c'], [1230, 540, 1250]); R(4, 170, (r) => [r() * W, r() * H, r() * 2.4 + 0.5, r()]).forEach((s) => { c.fillStyle = al('#fff3d8', 0.35 + 0.35 * wave(t, 2, s[3])); c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); });
const X = 1230, Y = 560, TL = 0.5, pal = (o: number, col: string) => { c.fillStyle = col; c.beginPath(); N(73).forEach((i) => { const a = (i / 72) * TAU, r = 620 * (1 + 0.05 * Math.sin(a * 2 + 0.6) + 0.03 * Math.cos(a * 3)) - 150 * Math.exp(-((mod(a - 0.35 + Math.PI, TAU) - Math.PI) ** 2) / 0.05), x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r * TL + o; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); };
c.save(); c.translate(X, Y + 90); c.scale(1, 0.5); glc(c, 0, 0, 780, '#000000', 0.6); c.restore(); pal(40, '#8a5526'); c.fill(); pal(0, '#e0a862'); c.fill(); c.save(); pal(0, '#e0a862'); c.clip(); N(26).forEach((i) => { c.strokeStyle = al('#b97f3e', 0.4); c.lineWidth = 4; c.beginPath(); c.moveTo(X - 700, Y - 330 + i * 27); c.bezierCurveTo(X - 200, Y - 360 + i * 27 + 24 * Math.sin(i), X + 200, Y - 290 + i * 27, X + 700, Y - 330 + i * 27); c.stroke(); }); c.restore();
c.fillStyle = '#2a1f4e'; c.beginPath(); c.ellipse(X - 400, Y + 130, 62, 32, 0, 0, TAU); c.fill(); c.strokeStyle = '#8a5526'; c.lineWidth = 9; c.beginPath(); c.ellipse(X - 400, Y + 132, 62, 32, 0, Math.PI, TAU); c.stroke();
PS.forEach(([col, r]) => { c.strokeStyle = al(col, 0.55); c.lineWidth = 11; c.setLineDash([2, 24]); c.beginPath(); c.ellipse(X, Y - 6, r, r * TL, 0, 0, TAU); c.stroke(); c.setLineDash([]); });
const it = PS.map(([col, r, n, s], i) => { const a = TAU * (t * n + i * 0.37); return {y: Math.sin(a), f: () => { const x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r * TL, h = 46 + 12 * wave(t, 2, i * 0.2), d = n > 0 ? 1 : -1; c.fillStyle = al('#3a1d08', 0.4); c.beginPath(); c.ellipse(x, y, s, s * 0.42, 0, 0, TAU); c.fill(); N(9).forEach((j) => { const b = a - d * (j + 1) * 0.055 * (200 / r + 0.5); bal(c, X + Math.cos(b) * r, Y + Math.sin(b) * r * TL - h * (1 - j / 9) * 0.5, s * 0.34 * (1 - j / 9), col); }); bal(c, x, y - h, s, col); c.strokeStyle = al(sh(col, -0.35), 0.35); c.lineWidth = 3; N(4).forEach((j) => { c.beginPath(); c.arc(x + s * 0.2, y - h + s * 0.2, s * (0.25 + j * 0.15), 0.2 + j * 0.2, 1.7 + j * 0.1); c.stroke(); }); if (i === 4) { c.strokeStyle = '#ffd98a'; c.lineWidth = 12; c.beginPath(); c.ellipse(x, y - h, s * 1.6, s * 0.42, -0.25, -0.35, Math.PI + 0.35); c.stroke(); } }}; }); it.push({y: 0, f: () => { glc(c, X, Y - 60, 260, '#ffb54a', 0.7); bal(c, X, Y - 56, 88 + 3 * wave(t, 4), '#ff9f2e'); N(12).forEach((i) => { const a = (i / 12) * TAU + TAU * t / 2 * 1; bal(c, X + Math.cos(a) * 112, Y - 56 + Math.sin(a) * 112, 14, '#ffc95a'); }); }});
it.sort((a, b) => a.y - b.y).forEach((q) => q.f());
};

export const Z0704PigmentPlanets: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
