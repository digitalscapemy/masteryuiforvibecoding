import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** glob cuaca dengan garis angin siklon diramal | pusaran berputar */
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
/** Laluan zarah dalam medan mantap f(x,y) -> [u,v]. */
const trj = (n: number, seed: number, b: number[], st: number, dt: number, f: (x: number, y: number) => number[]) => R(seed, n, (r) => { let x = b[0] + r() * b[2], y = b[1] + r() * b[3]; const p = [[x, y]]; for (let i = 0; i < st; i++) { const a = f(x, y), q = f(x + a[0] * dt * 0.5, y + a[1] * dt * 0.5); x += q[0] * dt; y += q[1] * dt; p.push([x, y]); } return {p, ph: r(), k: r()}; });
/** Lukis ekor laluan: umur 0..1, panjang len langkah. */
const dtr = (c: CanvasRenderingContext2D, p: number[][], age: number, len: number, w: number) => { const e = age * (p.length - 1), s = Math.max(0, e - len), i0 = Math.ceil(s), i1 = Math.floor(e), L = (k: number) => { const i = Math.min(p.length - 2, Math.floor(k)), q = k - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * q, p[i][1] + (p[i + 1][1] - p[i][1]) * q]; }; c.lineWidth = w; c.beginPath(); const a = L(s); c.moveTo(a[0], a[1]); for (let i = i0; i <= i1; i++) c.lineTo(p[i][0], p[i][1]); const z = L(e); c.lineTo(z[0], z[1]); c.stroke(); return z; };

const CX = 690, CY = 540, RR = 430, CYC = [[-0.28, 0.3, 1], [0.62, -0.36, -1], [0.3, 0.72, 0.7]], F = (x: number, y: number) => { let u = 0.34 * Math.cos(y * 4.2), v = 0.05 * Math.sin(x * 3); for (const [a, b, s] of CYC) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) + 0.02, g = 0.9 * Math.exp(-((d / 0.34) ** 2)) * Math.min(1, d / 0.07); u += (-dy / d) * g * s - (dx / d) * g * 0.28; v += (dx / d) * g * s - (dy / d) * g * 0.28; } return [u, v]; };
const P = trj(1700, 17, [-1.5, -1.4, 3, 2.8], 46, 0.03, F), pr = (a: number, b: number) => { const x = Math.sin(a) * Math.cos(b), y = Math.sin(b), z = Math.cos(a) * Math.cos(b), k = 0.3; return [CX + x * RR, CY - (y * Math.cos(k) - z * Math.sin(k) * 0.4) * RR, z]; };
const LAND = R(21, 7, (r, i) => N(26).map((j) => { const a = (j / 26) * TAU, q = 0.2 + r() * 0.1; return [-0.9 + i * 0.32 + Math.cos(a) * q, Math.sin(i * 2.3) * 0.75 + Math.sin(a) * q * 1.1]; }));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#0d4a5c', '#062a3a', '#02131f'], [CX, CY, 1200]); glc(c, CX, CY, 620, '#3fd0d6', 0.5);
bal(c, CX, CY, RR, '#0f6f86'); c.save(); c.beginPath(); c.arc(CX, CY, RR, 0, TAU); c.clip();
LAND.forEach((L) => { c.fillStyle = al('#4fc79a', 0.35); c.beginPath(); L.forEach((q, i) => { const p = pr(q[0], q[1]); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); });
for (const p of P) { const a = mod(t * 2 + p.ph), q = p.p.map((v) => pr(v[0], v[1])), e = Math.min(44, Math.floor(a * 45)), z = q[e][2]; if (z < 0.02) continue; c.strokeStyle = al(cm('#ffffff', '#8ff5ea', p.k), Math.sin(Math.PI * a) * (0.2 + 0.75 * z)); dtr(c, q, a, 7, 1.4 + p.k * 2); }
CYC.forEach(([a, b]) => { const p = pr(a, b); c.fillStyle = '#05303c'; c.beginPath(); c.arc(p[0], p[1], 9, 0, TAU); c.fill(); N(2).forEach((i) => { const k = mod(t * 2 + i / 2); ln(c, N(41).map((j) => [p[0] + Math.cos((j / 40) * TAU) * (30 + k * 120), p[1] + Math.sin((j / 40) * TAU) * (30 + k * 120)]), al('#ffcf5a', Math.sin(Math.PI * k) * 0.8), 3); }); });
c.restore(); c.strokeStyle = al('#b9fbff', 0.8); c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, RR, 0, TAU); c.stroke();
N(72).forEach((i) => { const a = (i / 72) * TAU + (TAU / 72) * t * 6, r = RR + 34; ln(c, [[CX + Math.cos(a) * r, CY + Math.sin(a) * r], [CX + Math.cos(a) * (r + (i % 6 ? 10 : 26)), CY + Math.sin(a) * (r + (i % 6 ? 10 : 26))]], al('#7de8ee', 0.5), 3); });
};

export const Z0619CycloneTwin: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
