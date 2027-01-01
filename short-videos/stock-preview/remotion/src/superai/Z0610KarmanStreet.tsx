import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** pusaran Karman di belakang silinder | pusaran hanyut */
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
/** Laluan zarah dalam medan mantap f(x,y) -> [u,v]. */
const trj = (n: number, seed: number, b: number[], st: number, dt: number, f: (x: number, y: number) => number[]) => R(seed, n, (r) => { let x = b[0] + r() * b[2], y = b[1] + r() * b[3]; const p = [[x, y]]; for (let i = 0; i < st; i++) { const a = f(x, y), q = f(x + a[0] * dt * 0.5, y + a[1] * dt * 0.5); x += q[0] * dt; y += q[1] * dt; p.push([x, y]); } return {p, ph: r(), k: r()}; });
/** Lukis ekor laluan: umur 0..1, panjang len langkah. */
const dtr = (c: CanvasRenderingContext2D, p: number[][], age: number, len: number, w: number) => { const e = age * (p.length - 1), s = Math.max(0, e - len), i0 = Math.ceil(s), i1 = Math.floor(e), L = (k: number) => { const i = Math.min(p.length - 2, Math.floor(k)), q = k - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * q, p[i][1] + (p[i + 1][1] - p[i][1]) * q]; }; c.lineWidth = w; c.beginPath(); const a = L(s); c.moveTo(a[0], a[1]); for (let i = i0; i <= i1; i++) c.lineTo(p[i][0], p[i][1]); const z = L(e); c.lineTo(z[0], z[1]); c.stroke(); return z; };

const LX = 600, M = 4, U = 150, hY = 82, vor = (x: number, y: number) => { let u = 0, v = 0; for (let s = 0; s < 2; s++) { const dx = ((x - s * LX / 2) / LX) * TAU, dy = ((y - (s ? 540 + hY : 540 - hY)) / LX) * TAU, q = Math.cosh(dy) - Math.cos(dx) + 0.16, g = s ? -1 : 1; u += (g * -Math.sinh(dy)) / q; v += (g * Math.sin(dx)) / q; } return [u * U, v * U]; };
const P = trj(1500, 7, [0, 130, LX * M, 820], 60, 0.03, vor), cyl = 300;
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#0a1a3c', '#0e2450', '#0a1736']);
for (const p of P) { const a = mod(t * 2 + p.ph), off = LX * M * t; const f = Math.sin(Math.PI * a), x0 = mod(p.p[0][0] + off, LX * M) - 260, far = Math.abs(p.p[0][1] - 540) / 410; if (x0 < -300) continue; c.save(); c.translate(x0 - p.p[0][0], 0); const g = ss(cyl - 40, cyl + 260, x0); c.strokeStyle = al(cm('#ffd36a', p.k > 0.6 ? '#ff8f4a' : '#fff3c4', p.k), f * (1 - far * 0.65) * (0.08 + g * 0.8)); const e = dtr(c, p.p, a, 11, 1.4 + p.k * 2.4); if (p.k > 0.8) { c.fillStyle = al('#fff6d8', f * g); c.beginPath(); c.arc(e[0], e[1], 3.4, 0, TAU); c.fill(); } c.restore(); }
c.strokeStyle = al('#7fa4e8', 0.5); N(13).forEach((i) => { const y = 150 + i * 65, d = y - 540, s = Math.exp(-((d / 200) ** 2)) * 84 * (d >= 0 ? 1 : -1); c.lineWidth = 2; c.setLineDash([46, 34]); c.lineDashOffset = -t * 80 * 12; c.beginPath(); c.moveTo(-20, y); c.bezierCurveTo(100, y, 170, y + s, 300, y + s); c.stroke(); }); c.setLineDash([]);
glc(c, cyl, 540, 260, '#4f7be0', 0.35); bal(c, cyl, 540, 92, '#c9d6f2'); c.strokeStyle = '#eaf1ff'; c.lineWidth = 4; c.beginPath(); c.arc(cyl, 540, 92, 0, TAU); c.stroke();
};

export const Z0610KarmanStreet: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
