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
const r = mulberry32(787), R = 31;
const PP = YR.map((d, n) => dig(d, 60).map(([x, y]) => [300 + n * 370 + x * 2.5, 220 + y * 4]));
const CP = Array.from({length: 22}, (_, j) => Array.from({length: 33}, (_, i) => { const x = i * R * 1.94 + (j % 2) * R * 0.97, y = j * R * 1.68 - 4; let m = 1e9; PP.forEach((l) => l.forEach((p) => { m = Math.min(m, Math.hypot(p[0] - x, p[1] - y)); })); return {x, y, on: m < 46, p: r(), R: R * (0.93 + r() * 0.1), d: Array.from({length: 15}, () => [r() * 6.283, Math.sqrt(r()), r()])}; })).flat();
/** Mikrokapsul dakwat elektronik membalikkan pigmen hitam putih memaparkan 2028, makro. */
export const N0787InkCapsules: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#c9cac4'); g.addColorStop(1, '#9fa09a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    CP.forEach((o) => { const T = md(t + 0.62 - (o.x / W) * 0.12 - o.p * 0.05), k = ss(0.08, 0.2, T) * (1 - ss(0.82, 0.94, T)), f = o.on ? k : 0.5 - 0.5 * Math.cos(Math.PI * 2 * ss(0.84, 1, T)) * 1 > 0.5 ? 0.0 : 0; const x = o.x, y = o.y, q = o.R; const b = c.createRadialGradient(x - q * 0.3, y - q * 0.4, q * 0.1, x, y, q); b.addColorStop(0, '#fbfbf7'); b.addColorStop(0.8, '#dcdcd4'); b.addColorStop(1, '#aeafa8'); c.fillStyle = b; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); const bl = f;
      o.d.forEach(([a, d, p], i) => { const a2 = a + TAU * t * (i % 2 ? 1 : -1), dr = q * 0.76 * d; const X = x + Math.cos(a2) * dr * (0.55 + bl * 0.45), Y = y + Math.sin(a2) * dr * (0.35 + bl * 0.65) + (1 - bl) * q * 0.46, s = q * (0.1 + bl * 0.27); if ((X - x) ** 2 + (Y - y) ** 2 > (q - s) ** 2) return; const m = (26 + p * 34) | 0; c.fillStyle = `rgba(${m},${m},${m + 8},${0.3 + bl * 0.68})`; c.beginPath(); c.arc(X, Y, s, 0, TAU); c.fill(); if (i % 3 === 0) { c.fillStyle = `rgba(255,255,255,${bl * 0.22})`; c.beginPath(); c.arc(X - s * 0.3, Y - s * 0.35, s * 0.3, 0, TAU); c.fill(); } });
      c.strokeStyle = 'rgba(70,72,70,0.4)'; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y, q - 1, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3.2; c.beginPath(); c.arc(x, y, q * 0.78, -2.5, -1.6); c.stroke(); });
    const sx = md(t) * 3200 - 640, s = c.createLinearGradient(sx - 300, 0, sx + 300, 200); s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(0.5, 'rgba(255,255,255,0.2)'); s.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = s; c.fillRect(0, 0, W, H); };
  return (
    <AbsoluteFill style={{background: '#b9bab4'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
