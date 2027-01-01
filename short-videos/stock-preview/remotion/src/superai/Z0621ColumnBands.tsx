import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** turus kromatografi, jalur warna berasingan turun | jalur turun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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

const CX = 1290, HW = 210, GB = R(6, 900, (r) => ({x: CX - HW + 14 + r() * (HW * 2 - 28), y: r() * 1120 - 20, r: 9 + r() * 9, k: r()})).sort((a, b) => a.y - b.y), CO = ['#ff4f6d', '#ff9a3c', '#ffd84a', '#4fd08a', '#3fa9f5', '#8f5cf0'];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#ffffff', '#eef1f6', '#d4dbe6']); glc(c, 500, 300, 900, '#ffffff', 1);
{ const g = c.createLinearGradient(CX, 0, CX + 480, 0); g.addColorStop(0, al('#5d6f8c', 0.45)); g.addColorStop(1, al('#5d6f8c', 0)); c.fillStyle = g; c.fillRect(CX, 0, 480, H); }
const tint = (x: number, y: number) => { let col = '#f4f1ea'; CO.forEach((q, i) => { const u = mod(t + i / 6), cy = -140 + u * 1360, w = 44 + u * 34, d = (y - cy - ((x - CX) / HW) ** 2 * -26 - 10 * Math.sin(x / 40 + i)) / w; const a = Math.exp(-d * d) * 0.95; if (a > 0.02) col = cm(col, q, a); }); return col; };
c.save(); c.beginPath(); c.rect(CX - HW, 0, HW * 2, H); c.clip();
for (let y = 0; y < H; y += 6) { c.fillStyle = sh(tint(CX, y), -0.22); c.fillRect(CX - HW, y, HW * 2, 7); }
GB.forEach((b) => { const col = tint(b.x, b.y), e = Math.abs(b.x - CX) / HW; bal(c, b.x, b.y, b.r, sh(col, -0.18 * e * e)); });
N(26).forEach((i) => { const u = mod(t * 2 + i / 26), x = CX - 180 + ((i * 97) % 360); c.fillStyle = al('#ffffff', 0.5 * Math.sin(Math.PI * u)); c.beginPath(); c.ellipse(x, u * 1100, 4, 12, 0, 0, TAU); c.fill(); });
const g = c.createLinearGradient(CX - HW, 0, CX + HW, 0); [[0, '#2f4568', 0.55], [0.1, '#ffffff', 0.35], [0.2, '#ffffff', 0], [0.72, '#ffffff', 0], [0.86, '#ffffff', 0.4], [1, '#2f4568', 0.6]].forEach(([o, k, a]) => g.addColorStop(+o, al(k as string, +a))); c.fillStyle = g; c.fillRect(CX - HW, 0, HW * 2, H); c.restore();
c.fillStyle = al('#ffffff', 0.75); c.fillRect(CX - 146, 0, 26, H); c.fillStyle = al('#ffffff', 0.35); c.fillRect(CX - 108, 0, 9, H);
c.fillStyle = al('#9fb3cc', 0.55); c.fillRect(CX - HW - 18, 0, 20, H); c.fillRect(CX + HW - 2, 0, 20, H); N(12).forEach((i) => ln(c, [[CX + HW + 18, 40 + i * 92], [CX + HW + (i % 2 ? 46 : 74), 40 + i * 92]], '#5d6f8c', 5));
};

export const Z0621ColumnBands: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
