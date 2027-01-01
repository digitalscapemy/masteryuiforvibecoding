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
const r = mulberry32(785);
const CR = YR.flatMap((d, n) => dig(d, [22, 26, 22, 34][n]).flatMap(([x, y], k) => [0, 1].map((q) => { const cx = [50, 50, 50, 50][n], cy = d === 8 ? (y < 76 ? 37 : 117) : 80; let a = Math.atan2((y - cy) * 1.3, x - cx) + (r() - 0.5) * 1.5; if (q) a += Math.PI * (0.7 + r() * 0.6); return {x: 282 + n * 370 + x * 2.46, y: 236 + y * 3.5, a, l: (q ? 46 : 62) + r() * 30, w: 15 + r() * 9, p: r(), n, u: (n + k / 34) / 4}; }))).sort((a, b) => a.y - b.y);
const C = [[168, 92, 255], [44, 214, 205]];
/** Hablur ametis dan teal tumbuh dari batu membentuk 2028 di bawah cahaya. */
export const N0785CrystalGrowth: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55), g = (u: number) => ss(0.04 + u * 0.3, 0.24 + u * 0.3, T) * (1 - ss(0.84, 0.99, T));
  const draw = (c: CanvasRenderingContext2D) => { const b = c.createRadialGradient(960, 420, 40, 960, 520, 1200); b.addColorStop(0, '#4a2f7a'); b.addColorStop(0.5, '#1f1440'); b.addColorStop(1, '#0a0716'); c.fillStyle = b; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const x = 300 + i * 330 + Math.sin(TAU * (t + i * 0.2)) * 60; const l = c.createLinearGradient(0, 0, 0, 1000); l.addColorStop(0, 'rgba(210,190,255,0.16)'); l.addColorStop(1, 'rgba(210,190,255,0)'); c.fillStyle = l; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 90, -10); c.lineTo(x + 260, 1000); c.lineTo(x - 130, 1000); c.fill(); }
    c.fillStyle = '#2a2138'; c.beginPath(); c.moveTo(0, 1080); for (let i = 0; i <= 32; i++) c.lineTo(i * 60, 880 + 46 * Math.sin(i * 1.7) * Math.sin(i * 0.6)); c.lineTo(1920, 1080); c.fill(); for (let i = 0; i < 32; i++) { const y0 = 880 + 46 * Math.sin(i * 1.7) * Math.sin(i * 0.6), y1 = 880 + 46 * Math.sin((i + 1) * 1.7) * Math.sin((i + 1) * 0.6); c.fillStyle = i % 2 ? '#3b3050' : '#332945'; c.beginPath(); c.moveTo(i * 60, y0); c.lineTo(i * 60 + 60, y1); c.lineTo(i * 60 + 20, y1 + 90 + (i % 3) * 30); c.fill(); }
    const cr = (o: any, k: number) => { if (k < 0.01) return; const L = o.l * k, w = o.w * (0.4 + 0.6 * k), ca = Math.cos(o.a), sa = Math.sin(o.a), P = (u: number, v: number) => [o.x + ca * u - sa * v, o.y + sa * u + ca * v]; const q = C[o.n % 2], f = (m: number, pl = 0) => `rgb(${q.map((v) => Math.min(255, v * m + pl) | 0).join(',')})`; const lit = Math.max(0, -sa) * 0.3; const gl = Math.max(0, Math.sin(TAU * (t * 2 + o.p))) ** 8; const pl = (ps: number[][], col: string) => { c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); ps.forEach((z, i) => (i ? c.lineTo : c.moveTo).call(c, z[0], z[1])); c.closePath(); c.fill(); c.stroke(); }; const a = P(-14, -w), b2 = P(L * 0.7, -w), tip = P(L, 0), d = P(L * 0.7, w), e = P(-14, w), m1 = P(-14, -w * 0.25), m2 = P(L * 0.62, -w * 0.25); pl([a, b2, m2, m1], f(1.05 + lit, 30)); pl([m1, m2, d, e], f(0.52 + lit)); pl([b2, tip, m2], f(1.15 + lit, 90 + gl * 100)); pl([m2, tip, d], f(0.8 + lit, 20 + gl * 60)); };
    for (let i = 0; i < 40; i++) cr({x: (i * 173) % 1960 - 20, y: 930 + ((i * 47) % 110), a: -1.57 + ((i * 0.618) % 1 - 0.5) * 1.3, l: 50 + ((i * 29) % 70), w: 13 + (i % 5) * 3, p: i * 0.17, n: i % 2}, 1); CR.forEach((o) => cr(o, g(o.u)));
    for (let i = 0; i < 60; i++) { const u = (t + i * 0.137) % 1, x = (i * 307) % 1920 + Math.sin(TAU * (u + i * 0.3)) * 20, y = 1000 - u * 900, al = Math.sin(Math.PI * u) * 0.8; c.fillStyle = i % 2 ? `rgba(214,180,255,${al})` : `rgba(150,255,246,${al})`; c.beginPath(); c.arc(x, y, 2 + (i % 4), 0, TAU); c.fill(); } };
  return (
    <AbsoluteFill style={{background: '#120c22'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
