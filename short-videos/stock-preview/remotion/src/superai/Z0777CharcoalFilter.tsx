import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** air keruh turun lapisan penapis jadi jernih | titis, alir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const LY = [[330, 130, '#a8aab2', 22, 1], [460, 120, '#e0bd80', 7, 2], [580, 130, '#2a2c33', 13, 3], [710, 90, '#f0e4cf', 10, 4]] as [number, number, string, number, number][], GR = LY.map(([y, h, c, r, s]) => R(s, Math.round(440 * h / (r * r * 2.1)), (q) => ({x: 410 + q() * 440, y: y + 6 + q() * (h - 10), r: r * (0.65 + q() * 0.7), k: q()})).sort((a, b) => a.y - b.y));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#eaf6f4', '#d3e9ea', '#b5d6db']); glc(c, 1300, 300, 900, '#ffffff', 0.8); c.fillStyle = '#9fc2c9'; c.fillRect(0, 980, W, 110); c.save(); c.translate(640, 985); c.scale(1, 0.1); glc(c, 0, 0, 430, '#1f4a55', 0.7); c.restore(); const X0 = 400, X1 = 860, CL = (y: number) => { const q = ss(300, 800, y); return cm(cm('#7a5a2c', '#9a9a5a', ss(0, 0.45, q)), '#7fd0ee', ss(0.4, 0.95, q)); };
c.fillStyle = al('#ffffff', 0.55); c.beginPath(); c.roundRect(X0 - 16, 90, X1 - X0 + 32, 720, 34); c.fill(); c.save(); c.beginPath(); c.roundRect(X0, 90, X1 - X0, 712, 24); c.clip(); const wl = 190 + 6 * wave(t, 3); const g = c.createLinearGradient(0, wl, 0, 330); g.addColorStop(0, '#9a7440'); g.addColorStop(1, '#6a4c22'); c.fillStyle = g; c.beginPath(); c.moveTo(X0, 340); for (let x = X0; x <= X1; x += 12) c.lineTo(x, wl + 6 * Math.sin(x / 40 + TAU * t * 3)); c.lineTo(X1, 340); c.fill(); N(40).forEach((i) => { const u = mod(t * 2 + i / 40), x = X0 + 20 + mod(i * 0.618) * 420 + 8 * Math.sin(u * 8 + i), y = wl + 12 + u * 130; c.fillStyle = al(i % 3 ? '#3f2a10' : '#c9a468', 0.7 * Math.sin(Math.PI * u)); c.beginPath(); c.arc(x, y, 3 + (i % 4) * 1.6, 0, TAU); c.fill(); });
LY.forEach(([y, h, col], i) => { c.fillStyle = sh(col, -0.25); c.fillRect(X0, y, X1 - X0, h); GR[i].forEach((p) => bal(c, p.x, p.y, p.r, sh(col, (p.k - 0.5) * 0.3))); }); N(90).forEach((i) => { const u = mod(t * 2 + i / 90), y = 320 + u * 490, x = X0 + 20 + mod(i * 0.618) * 420 + 11 * Math.sin(y / 22 + i * 2); const k = CL(y); c.fillStyle = al(k, 0.9 * Math.min(1, u * 9, (1 - u) * 9)); c.beginPath(); c.ellipse(x, y, 4.6, 8.5, 0.3 * Math.sin(y / 22 + i), 0, TAU); c.fill(); c.fillStyle = al('#ffffff', 0.6 * Math.min(1, u * 9, (1 - u) * 9)); c.beginPath(); c.arc(x - 1.4, y - 2.6, 1.5, 0, TAU); c.fill(); }); c.restore();
c.strokeStyle = '#7fa9b5'; c.lineWidth = 9; c.beginPath(); c.roundRect(X0 - 16, 90, X1 - X0 + 32, 720, 34); c.stroke(); c.fillStyle = al('#ffffff', 0.6); c.beginPath(); c.roundRect(X0 + 14, 120, 20, 650, 10); c.fill(); c.fillStyle = '#4f7f8c'; c.beginPath(); c.roundRect(X0 - 40, 66, X1 - X0 + 80, 40, 14); c.fill(); c.beginPath(); c.moveTo(560, 806); c.lineTo(700, 806); c.lineTo(660, 842); c.lineTo(600, 842); c.fill(); [X0 - 30, X1 + 30].forEach((x) => { c.fillRect(x - 11, 100, 22, 890); });
ln(c, [[630, -20], [630, 60]], '#8a6836', 24); ln(c, [[630, 100], [630, wl]], '#8a6836', 20); N(7).forEach((i) => { const u = mod(t * 8 + i / 7); ln(c, [[626 + (i % 3) * 4, 100 + u * 80], [626 + (i % 3) * 4, 118 + u * 80]], al('#c9a468', 0.8), 4); });
c.fillStyle = al('#ffffff', 0.6); c.beginPath(); c.moveTo(500, 880); c.lineTo(524, 984); c.lineTo(736, 984); c.lineTo(760, 880); c.fill(); const lv = 912 + 3 * wave(t, 4); const gw = c.createLinearGradient(0, lv, 0, 984); gw.addColorStop(0, '#b5ecff'); gw.addColorStop(1, '#4fb5e0'); c.fillStyle = gw; c.beginPath(); c.moveTo(508, lv); c.quadraticCurveTo(570, lv - 6 * wave(t, 4, 0.2), 630, lv); c.quadraticCurveTo(690, lv + 6 * wave(t, 4, 0.2), 752, lv); c.lineTo(734, 978); c.lineTo(526, 978); c.fill(); c.strokeStyle = '#7fb5c4'; c.lineWidth = 7; c.beginPath(); c.moveTo(500, 880); c.lineTo(524, 984); c.lineTo(736, 984); c.lineTo(760, 880); c.stroke();
N(3).forEach((i) => { const u = mod(t * 8 + i / 3), y = 846 + u * u * 66; c.fillStyle = '#5fc4ec'; c.beginPath(); c.moveTo(630, y - 13); c.bezierCurveTo(641, y + 3, 640, y + 13, 630, y + 13); c.bezierCurveTo(620, y + 13, 619, y + 3, 630, y - 13); c.fill(); }); const rp = mod(t * 8); c.strokeStyle = al('#ffffff', 1 - rp); c.lineWidth = 4; c.beginPath(); c.ellipse(630, lv + 2, 14 + rp * 84, 2 + rp * 7, 0, 0, TAU); c.stroke(); glc(c, 630, 940, 150, '#bff2ff', 0.35 + 0.15 * wave(t, 2));
};

export const Z0777CharcoalFilter: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
