import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** aliran angin antara blok bangunan | garis aliran */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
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
/** Laluan zarah dalam medan mantap f(x,y) -> [u,v]. */
const trj = (n: number, seed: number, b: number[], st: number, dt: number, f: (x: number, y: number) => number[]) => R(seed, n, (r) => { let x = b[0] + r() * b[2], y = b[1] + r() * b[3]; const p = [[x, y]]; for (let i = 0; i < st; i++) { const a = f(x, y), q = f(x + a[0] * dt * 0.5, y + a[1] * dt * 0.5); x += q[0] * dt; y += q[1] * dt; p.push([x, y]); } return {p, ph: r(), k: r()}; });
/** Lukis ekor laluan: umur 0..1, panjang len langkah. */
const dtr = (c: CanvasRenderingContext2D, p: number[][], age: number, len: number, w: number) => { const e = age * (p.length - 1), s = Math.max(0, e - len), i0 = Math.ceil(s), i1 = Math.floor(e), L = (k: number) => { const i = Math.min(p.length - 2, Math.floor(k)), q = k - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * q, p[i][1] + (p[i + 1][1] - p[i][1]) * q]; }; c.lineWidth = w; c.beginPath(); const a = L(s); c.moveTo(a[0], a[1]); for (let i = i0; i <= i1; i++) c.lineTo(p[i][0], p[i][1]); const z = L(e); c.lineTo(z[0], z[1]); c.stroke(); return z; };

const BK = (() => { const o: number[][] = [], r = mulberry32(19); for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const w = 150 + r() * 70, h = 120 + r() * 70; if (i === 3 && j === 1) continue; o.push([60 + i * 300 + (j % 2) * 110 - 60, 130 + j * 272, w / 2, h / 2, r()]); } return o; })();
const sd = (x: number, y: number) => { let m = 1e9, nx = 0, ny = 0; for (const b of BK) { const dx = Math.abs(x - b[0]) - b[2] + 26, dy = Math.abs(y - b[1]) - b[3] + 26, d = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 26; if (d < m) { m = d; const L = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) || 1; nx = (dx > 0 ? dx / L : dx > dy ? 1 : 0) * Math.sign(x - b[0]); ny = (dy > 0 ? dy / L : dy >= dx ? 1 : 0) * Math.sign(y - b[1]); } } return [m, nx, ny]; };
const P = trj(1500, 3, [-420, 0, 2300, 1080], 90, 0.03, (x, y) => { const [d, nx, ny] = sd(x, y), u = 300, v = 46 * Math.sin(x / 260) + 30 * Math.sin(y / 120 + x / 400), k = Math.exp(-Math.max(0, d) / 42), dn = u * nx + v * ny, tx = -ny, ty = nx, s = Math.sign(u * tx + v * ty) || 1; let a = u - k * Math.min(0, dn) * nx * 1.0, b = v - k * Math.min(0, dn) * ny; a += k * tx * s * 150 * (dn < 0 ? 1 : 0.1); b += k * ty * s * 150 * (dn < 0 ? 1 : 0.1); if (d < 6) { a += nx * 160; b += ny * 160; } return [a, b]; });
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#12487c', '#0e3a68', '#0a2c52']);
for (const p of P) { const a = mod(t * 2 + p.ph), f = Math.sin(Math.PI * a); c.strokeStyle = al(cm('#ffffff', '#6fd6ff', p.k), f * 0.8); dtr(c, p.p, a, 9, 1.4 + p.k * 2.2); }
for (const b of BK) { const h = 14 + b[4] * 26; c.fillStyle = al('#03162c', 0.45); c.beginPath(); c.roundRect(b[0] - b[2] + h, b[1] - b[3] + h, b[2] * 2, b[3] * 2, 16); c.fill(); c.fillStyle = '#c3d8ea'; c.beginPath(); c.roundRect(b[0] - b[2], b[1] - b[3], b[2] * 2, b[3] * 2, 14); c.fill(); c.fillStyle = cm('#eef6fc', '#ffffff', b[4]); c.beginPath(); c.roundRect(b[0] - b[2] + 9, b[1] - b[3] + 9, b[2] * 2 - 18, b[3] * 2 - 18, 9); c.fill(); if (b[4] > 0.66) { c.fillStyle = '#7fc79a'; c.beginPath(); c.roundRect(b[0] - b[2] + 24, b[1] - b[3] + 24, b[2] * 1.1, b[3] * 2 - 48, 8); c.fill(); } else if (b[4] > 0.33) { c.save(); c.translate(b[0], b[1]); c.fillStyle = '#9db9cf'; c.beginPath(); c.arc(0, 0, 32, 0, TAU); c.fill(); c.rotate(TAU * t * 5); c.fillStyle = '#35597a'; N(4).forEach((i) => { c.rotate(TAU / 4); c.beginPath(); c.ellipse(15, 0, 15, 5, 0.3, 0, TAU); c.fill(); }); c.restore(); } else N(6).forEach((i) => { c.fillStyle = '#3f78a8'; c.fillRect(b[0] - 58 + (i % 3) * 40, b[1] - 34 + Math.floor(i / 3) * 36, 34, 28); }); }
};

export const Z0671StreetBreeze: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
