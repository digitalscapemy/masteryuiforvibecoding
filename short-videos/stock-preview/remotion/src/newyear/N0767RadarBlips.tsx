import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const r = mulberry32(767);
const B = YR.flatMap((d, n) => dig(d, [22, 24, 22, 32][n]).map(([x, y]) => { const X = 275 + n * 372 + x * 2.5, Y = 250 + y * 3.6; return {x: X, y: Y, a: Math.atan2(Y - 540, X - 960), p: r()}; }));
const NS = Array.from({length: 46}, () => { const x = r() * W, y = r() * H; return {x, y, a: Math.atan2(y - 540, x - 960), q: 2 + r() * 5}; });
/** Sapuan radar menyalakan titik-titik membentuk 2028. */
export const N0767RadarBlips: React.FC = () => {
  const t = useT();
  const th = TAU * t * 3;
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createRadialGradient(960, 540, 60, 960, 540, 1150); g.addColorStop(0, '#0c4a38'); g.addColorStop(1, '#020d0a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(90,255,200,0.24)'; c.lineWidth = 3; for (let i = 1; i < 9; i++) { c.beginPath(); c.arc(960, 540, i * 138, 0, TAU); c.stroke(); } for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(960, 540); c.lineTo(960 + Math.cos((i * TAU) / 12) * 1200, 540 + Math.sin((i * TAU) / 12) * 1200); c.stroke(); } for (let i = 0; i < 120; i++) { const a = (i * TAU) / 120, q = i % 10 ? 14 : 30; c.beginPath(); c.moveTo(960 + Math.cos(a) * 1018, 540 + Math.sin(a) * 1018); c.lineTo(960 + Math.cos(a) * (1018 + q), 540 + Math.sin(a) * (1018 + q)); c.stroke(); }
    for (let i = 0; i < 70; i++) { const a = th - i * 0.018; c.fillStyle = `rgba(70,255,190,${0.26 * (1 - i / 70) ** 1.6})`; c.beginPath(); c.moveTo(960, 540); c.arc(960, 540, 1200, a - 0.02, a); c.fill(); } c.strokeStyle = 'rgba(200,255,235,0.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(960, 540); c.lineTo(960 + Math.cos(th) * 1200, 540 + Math.sin(th) * 1200); c.stroke();
    NS.forEach((o) => { const d = md((th - o.a) / TAU), k = Math.exp(-d * 5); c.fillStyle = `rgba(120,255,200,${0.5 * k})`; c.beginPath(); c.arc(o.x, o.y, o.q, 0, TAU); c.fill(); });
    B.forEach((o) => { const d = md((th - o.a) / TAU), k = 0.36 + 0.64 * Math.exp(-d * 3.4), f = Math.exp(-d * 24); c.fillStyle = `rgba(80,255,180,${0.2 * k})`; c.beginPath(); c.arc(o.x, o.y, 32 + f * 16, 0, TAU); c.fill(); c.fillStyle = `rgba(${Math.round(130 + 110 * f)},255,${Math.round(190 + 50 * f)},${k})`; c.beginPath(); c.arc(o.x, o.y, 15 + f * 5, 0, TAU); c.fill(); if (d < 0.14) { c.strokeStyle = `rgba(190,255,230,${0.8 * (1 - d / 0.14)})`; c.lineWidth = 3; c.beginPath(); c.arc(o.x, o.y, 18 + d * 260, 0, TAU); c.stroke(); } }); c.fillStyle = '#dffff2'; c.beginPath(); c.arc(960, 540, 10, 0, TAU); c.fill(); };
  return (
    <AbsoluteFill style={{background: '#03140f'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
