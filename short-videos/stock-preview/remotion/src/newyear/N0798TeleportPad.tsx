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
const r = mulberry32(798);
const PT = Array.from({length: 2600}, (_, i) => { const n = i % 4, P = dig(YR[n], 90), p = P[Math.floor(r() * 90)], a = r() * 6.28, q = Math.sqrt(r()) * 27; return {x: 410 + n * 300 + p[0] * 2 + Math.cos(a) * q, y: 190 + p[1] * 3.2 + Math.sin(a) * q, sx: 960 + Math.cos(r() * 6.28) * 560 * Math.sqrt(r()), p: r(), s: 2.4 + r() * 3.6, a: r() * 6.28, z: r() * 2 - 1}; });
/** Zarah naik dari pad teleport dan menjelmakan digit 2028. */
export const N0798TeleportPad: React.FC = () => {
  const t = useT();
  const T = md(t + 0.62);
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createRadialGradient(960, 620, 60, 960, 560, 1150); g.addColorStop(0, '#0e5a62'); g.addColorStop(0.55, '#07303a'); g.addColorStop(1, '#021014'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(90,240,230,0.13)'; c.lineWidth = 3; for (let i = -14; i <= 14; i++) { c.beginPath(); c.moveTo(960 + i * 60, 820); c.lineTo(960 + i * 330, 1090); c.stroke(); } for (let i = 0; i < 7; i++) { const y = 820 + 270 * ((i + 1) / 7) ** 1.8; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const on = ss(0.02, 0.12, T) * (1 - ss(0.86, 0.98, T)); const el = (rx: number, ry: number, y: number, f: string) => { c.fillStyle = f; c.beginPath(); c.ellipse(960, y, rx, ry, 0, 0, TAU); c.fill(); }; el(790, 118, 944, '#02161a'); c.fillStyle = '#0c3a42'; c.fillRect(190, 894, 1540, 40); el(770, 106, 934, '#0c3a42'); el(770, 106, 894, '#1f6a72'); el(730, 96, 892, '#0b2f36'); el(640, 82, 890, `rgba(90,255,236,${0.3 + on * 0.4})`); el(560, 68, 890, '#0f4a52'); for (let i = 0; i < 36; i++) { const a = TAU * (i / 36 + t / 6), k = 0.4 + 0.6 * Math.max(0, Math.sin(TAU * (t * 3 - i / 12))); c.fillStyle = `rgba(190,255,248,${k})`; c.beginPath(); c.ellipse(960 + Math.cos(a) * 686, 891 + Math.sin(a) * 89, 13, 6, 0, 0, TAU); c.fill(); }
    const b = c.createLinearGradient(0, 890, 0, 60); b.addColorStop(0, `rgba(90,255,236,${0.1 + 0.34 * on})`); b.addColorStop(1, 'rgba(90,255,236,0)'); c.fillStyle = b; c.beginPath(); c.moveTo(400, 890); c.lineTo(290, 40); c.lineTo(1630, 40); c.lineTo(1520, 890); c.ellipse(960, 890, 560, 68, 0, 0, Math.PI); c.fill();
    for (let i = 0; i < 6; i++) { const u = (t * 3 + i / 6) % 1, y = 890 - u * 800; c.strokeStyle = `rgba(170,255,246,${Math.sin(Math.PI * u) * (0.12 + 0.45 * on)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(960, y, 560 + u * 100, 68 - u * 10, 0, 0, TAU); c.stroke(); }
    PT.forEach((o) => { const lag = (700 - o.y) / 560 * -0.1 + 0.12 + o.p * 0.08, k = ss(0.02 + lag, 0.22 + lag, T), d = ss(0.72 + lag * 0.5, 0.86 + lag * 0.5, T); if (k <= 0 || d >= 1) return; const e = 1 - k, sp = Math.sin(o.a + TAU * t * 3) * 90 * e, x = o.x + (o.sx - o.x) * e + sp + Math.sin(o.a) * d * 60, y = o.y + (890 - o.y) * e - d * 260 * (0.4 + o.p), w = Math.sin(TAU * (t * 2 + o.p)) * 1.6; const al = Math.min(1, k * 5) * (1 - d), h = 0.5 + 0.5 * Math.sin(TAU * (t * 4 + o.p * 3)); c.fillStyle = `rgba(70,240,226,${al * 0.16})`; c.beginPath(); c.arc(x, y, o.s * 3, 0, TAU); c.fill(); c.fillStyle = `rgba(${130 + h * 125 | 0},255,${240},${al})`; c.fillRect(x - o.s + w, y - o.s, o.s * 2, o.s * 2); });
    for (let i = 0; i < 90; i++) { const u = (t * (1 + (i % 3)) + i * 0.137) % 1; c.fillStyle = `rgba(180,255,248,${Math.sin(Math.PI * u) * 0.75})`; c.fillRect(420 + ((i * 197) % 1080), 890 - u * 820, 4, 4 + (i % 4) * 9); } };
  return (
    <AbsoluteFill style={{background: '#041a20'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
