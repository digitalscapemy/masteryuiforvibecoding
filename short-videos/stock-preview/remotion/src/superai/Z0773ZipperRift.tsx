import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** zip menutup rekahan bercahaya | zip naik turun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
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
bgc(c, ['#24427c', '#2f5596', '#1f3a6e']); for (let i = 0; i < 260; i++) ln(c, [[i * 15 - 1100, 0], [i * 15, H]], al(i % 2 ? '#6f95d0' : '#142a54', 0.16), 3.2); N(700).forEach((i) => { const x = mod(i * 617.33, W), y = mod(i * 353.7, H); ln(c, [[x, y], [x + 7, y + 7]], al('#b9d0f2', 0.14), 2); });
const X = 1290, k = 0.5 + 0.5 * wave(t, 1), sy = mix(230, 930, k), op = (y: number) => y < sy ? 6 : 6 + 330 * ss(0, 1, (y - sy) / (1000)) ** 0.8 * 1.25, wob = (y: number) => 10 * Math.sin(y / 90 + TAU * t * 2) * ss(sy, sy + 300, y), E = (s: number, o = 0) => N(58).map((i) => { const y = -20 + i * 20; return [X + s * (op(y) + o + wob(y) * (y > sy ? 1 : 0)), y]; });
const P = [...E(-1), ...E(1).reverse()]; c.save(); c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.clip(); bgc(c, ['#fff7d0', '#ffc94a', '#f0762a'], [X, 1080, 900]); N(44).forEach((i) => { const u = mod(t * 3 + i / 44), x = X + (mod(i * 0.618) - 0.5) * 620, y = 1130 - u * 900; glc(c, x + 26 * Math.sin(u * 8 + i), y, 15 + (i % 4) * 8, '#ffffff', 0.9 * Math.sin(Math.PI * u)); }); c.restore();
[-1, 1].forEach((s) => { const a = E(s), b = E(s, 62); c.fillStyle = '#16294f'; c.beginPath(); a.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); b.slice().reverse().forEach((p) => c.lineTo(p[0], p[1])); c.fill(); for (let i = 0; i < 57; i += 1) ln(c, [a[i], [b[i][0], b[i][1]]], al('#3f62a3', 0.5), 2); c.setLineDash([24, 15]); ln(c, E(s, 84), '#e8a94a', 6); ln(c, E(s, 106), '#e8a94a', 6); c.setLineDash([]); ln(c, a, al('#ffdf8a', 0.9), y2(k)); });
function y2(q: number) { return 3 + q * 2; }
for (let i = 0; i < 49; i++) for (const s of [-1, 1]) { const y = -10 + i * 23 + (s > 0 ? 11.5 : 0), cl = y < sy - 30, o = op(y) + (y > sy ? wob(y) : 0), x = cl ? X + s * 5 : X + s * (o - 4), an = cl ? 0 : s * -Math.min(0.5, (y - sy) / 900); c.save(); c.translate(x, y); c.rotate(an); const g = c.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, '#fff0b8'); g.addColorStop(0.5, '#e0a63a'); g.addColorStop(1, '#8a5c12'); c.fillStyle = g; c.beginPath(); c.roundRect(s > 0 ? -15 : -25, -8, 40, 16, 6); c.fill(); c.restore(); }
c.save(); c.translate(X, sy); c.fillStyle = al('#0a1530', 0.45); c.beginPath(); c.roundRect(-50, -60, 120, 130, 30); c.fill(); const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#fff3c2'); g.addColorStop(0.45, '#e6ad40'); g.addColorStop(1, '#8a5c12'); c.fillStyle = g; c.beginPath(); c.moveTo(-36, -66); c.lineTo(36, -66); c.quadraticCurveTo(66, -40, 60, 20); c.lineTo(26, 62); c.lineTo(0, 34); c.lineTo(-26, 62); c.lineTo(-60, 20); c.quadraticCurveTo(-66, -40, -36, -66); c.fill(); c.fillStyle = '#8a5c12'; c.beginPath(); c.roundRect(-13, -42, 26, 46, 9); c.fill(); c.rotate(0.16 * wave(t, 4) + 0.3 * Math.cos(TAU * t)); c.fillStyle = g; c.beginPath(); c.roundRect(-22, -14, 44, 170, 20); c.fill(); c.fillStyle = '#2f5596'; c.beginPath(); c.roundRect(-9, 90, 18, 48, 9); c.fill(); c.restore(); glc(c, X, sy + 120, 200, '#ffe9a8', 0.4);
};

export const Z0773ZipperRift: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
