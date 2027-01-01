import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(791), R = 27, DX = R * 1.732, DY = R * 1.5;
const PP = YR.map((d, n) => dig(d, 60).map(([x, y]) => [300 + n * 370 + x * 2.5, 220 + y * 4]));
const HX = Array.from({length: 29}, (_, j) => Array.from({length: 43}, (_, i) => { const x = i * DX + (j % 2) * DX / 2 - 20, y = j * DY - 10; let m = 1e9; PP.forEach((l) => l.forEach((p) => { m = Math.min(m, Math.hypot(p[0] - x, p[1] - y)); })); return {x, y, on: m < 36, p: r(), q: r(), a: r() * 6.28}; })).flat();
const C = [[54, 224, 255], [90, 240, 170], [70, 150, 255], [170, 255, 120]];
/** Nanobot heksagon berlabuh membentuk 2028 kemudian berpisah, mozek heksagon. */
export const N0791NanoHexes: React.FC = () => {
  const t = useT();
  const T = md(t + 0.6);
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createRadialGradient(960, 540, 60, 960, 540, 1150); g.addColorStop(0, '#0e4a63'); g.addColorStop(1, '#03131f'); c.fillStyle = g; c.fillRect(0, 0, W, H); const hx = (x: number, y: number, q: number, a = 0) => { c.beginPath(); for (let i = 0; i < 6; i++) { const b = a + (i + 0.5) * TAU / 6; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(b) * q, y + Math.sin(b) * q); } c.closePath(); };
    HX.forEach((o) => { if (o.on) return; const v = 0.5 + 0.5 * Math.sin(TAU * (t * 2 + (o.x - o.y * 0.6) / 900 + o.p * 0.12)); c.fillStyle = `rgba(40,120,160,${0.1 + v * 0.2})`; hx(o.x, o.y, R * 0.9); c.fill(); });
    HX.forEach((o) => { if (!o.on) { return; } const s = o.q * 0.12 + (o.x / W) * 0.12, k = ss(0.02 + s, 0.2 + s, T) * (1 - ss(0.74 + s * 0.5, 0.94 + s * 0.3, T)), e = 1 - k; const w = TAU * (t * (o.p > 0.5 ? 1 : -1)) + o.a, x = o.x + e * (Math.cos(o.a) * 260 + Math.cos(w) * 70), y = o.y + e * (Math.sin(o.a) * 260 + Math.sin(w) * 70), a = e * 2.4 * (o.p > 0.5 ? 1 : -1), q = C[Math.floor(o.p * 4)], R2 = R * (0.62 + 0.33 * k); c.fillStyle = `rgba(${q.join(',')},${0.1 + 0.1 * k})`; hx(x, y, R2 * 1.5, a); c.fill(); c.fillStyle = `rgb(${q.map((v) => v * (0.62 + 0.2 * k) | 0).join(',')})`; hx(x, y, R2, a); c.fill(); c.fillStyle = `rgb(${q.map((v) => Math.min(255, v * 1.02 + 20) | 0).join(',')})`; hx(x, y, R2 * 0.72, a); c.fill(); c.fillStyle = '#05263a'; hx(x, y, R2 * 0.34, a); c.fill(); c.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(TAU * (t * 5 + o.q))})`; c.beginPath(); c.arc(x, y, R2 * 0.15, 0, TAU); c.fill(); if (e > 0.05) { c.strokeStyle = `rgba(${q.join(',')},${0.75 * Math.min(1, e * 3)})`; c.lineWidth = 3.4; for (let i = 0; i < 6; i++) { const b = a + i * TAU / 6, z = b + Math.sin(TAU * (t * 12 + i * 0.3 + o.p)) * 0.25; c.beginPath(); c.moveTo(x + Math.cos(b) * R2 * 0.87, y + Math.sin(b) * R2 * 0.87); c.lineTo(x + Math.cos(z) * R2 * 1.5, y + Math.sin(z) * R2 * 1.5); c.stroke(); } } }); };
  return (
    <AbsoluteFill style={{background: '#06243a'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
