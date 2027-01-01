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
const r = mulberry32(754);
const P = YR.flatMap((d, n) => dig(d, 330).map(([x, y]) => { const q = r() ** 0.62, arm = Math.floor(r() * 3); return {x: 300 + n * 358 + x * 2.45 + (r() - 0.5) * 34, y: 230 + y * 3.5 + (r() - 0.5) * 34, R: 40 + q * 860, a: arm * (TAU / 3) + q * 5.2 + (r() - 0.5) * 0.75, s: 1.9 + r() ** 3 * 5.5, h: r(), p: r()}; }));
const BG = Array.from({length: 340}, () => [r() * W, r() * H, 0.7 + r() * 1.6, r()]);
/** Galaksi pilin berpusar dan memadat menjadi 2028 daripada bintang. */
export const N0754StarSwirl: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5);
  const draw = (c: CanvasRenderingContext2D) => { c.fillStyle = '#07061a'; c.fillRect(0, 0, W, H); const k0 = ss(0.12, 0.42, T) * (1 - ss(0.7, 0.96, T)); for (const [x, y, R, col] of [[960, 540, 900, '90,50,190'], [620, 420, 620, '40,80,200'], [1330, 680, 620, '190,50,150']] as any[]) { const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(${col},0.38)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H); } BG.forEach(([x, y, s, p]) => { c.fillStyle = `rgba(220,225,255,${0.35 + 0.3 * Math.sin(TAU * (t * 2 + p))})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); });
    const cg = c.createRadialGradient(960, 540, 0, 960, 540, 260); cg.addColorStop(0, `rgba(255,240,205,${0.85 * (1 - k0)})`); cg.addColorStop(0.3, `rgba(255,190,140,${0.4 * (1 - k0)})`); cg.addColorStop(1, 'rgba(255,160,160,0)'); c.fillStyle = cg; c.fillRect(600, 200, 720, 680);
    P.forEach((o) => { const d = o.h * 0.12, k = ss(0.1 + d, 0.34 + d, T) * (1 - ss(0.68 + d, 0.9 + d, T)), a = o.a + TAU * t + (1 - o.R / 900) * 0.8, gx = 960 + Math.cos(a) * o.R, gy = 540 + Math.sin(a) * o.R * 0.52, x = gx + (o.x - gx) * k, y = gy + (o.y - gy) * k, tw = 0.7 + 0.3 * Math.sin(TAU * (t * 5 + o.p)), hu = o.R < 260 ? 38 : 200 + o.h * 130; c.fillStyle = `hsla(${hu},90%,76%,${0.15 * tw})`; c.beginPath(); c.arc(x, y, o.s * 3.6, 0, TAU); c.fill(); c.fillStyle = `hsla(${hu},95%,${84 + 10 * tw}%,${0.65 + 0.35 * tw})`; c.beginPath(); c.arc(x, y, o.s, 0, TAU); c.fill(); }); };
  return (
    <AbsoluteFill style={{background: '#07061a'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
