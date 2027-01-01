import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(776);
const V0 = (() => { const p = 1.618, o: number[][] = []; for (const a of [-1, 1]) for (const b of [-p, p]) { o.push([0, a, b], [a, b, 0], [b, 0, a]); } return o.map((v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }); })();
const FC = (() => { const o: number[][] = []; for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) { const d = (i: number, j: number) => Math.hypot(V0[i][0] - V0[j][0], V0[i][1] - V0[j][1], V0[i][2] - V0[j][2]); if (d(a, b) < 1.1 && d(b, c) < 1.1 && d(a, c) < 1.1) o.push([a, b, c]); } return o; })();
const mk = (x: number, y: number, R: number, z: number) => ({x, y, R, z, v: V0.map((p) => { const k = 0.72 + r() * 0.5; return p.map((q) => q * k); }), a: [r() * 6.28, r() * 6.28], s: [r() < 0.5 ? 1 : -1, Math.floor(r() * 3) - 1], p: r()});
const RO = YR.flatMap((d, n) => dig(d, [13, 14, 13, 18][n]).map(([x, y]) => mk(290 + n * 366 + x * 2.45, 300 + y * 3.35, 42 + r() * 12, 1)));
const BG = Array.from({length: 34}, () => mk(r() * W, r() * H, 8 + r() * 20, 0));
const SP = Array.from({length: 40}, () => ({k: Math.floor(r() * RO.length), a: r() * 6.28, d: 40 + r() * 90, p: r(), s: 3 + Math.floor(r() * 3)}));
/** Digit terbina daripada asteroid low-poly yang berguling, percikan lombong jingga. */
export const N0776AsteroidDigits: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#10131f'); g.addColorStop(0.55, '#1d1a26'); g.addColorStop(1, '#3a2018'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 150; i++) { c.fillStyle = `rgba(255,240,225,${0.35 + 0.3 * Math.sin(TAU * (t * 3 + i * 0.37))})`; c.fillRect((i * 569) % W, (i * 331) % H, 2 + (i % 3), 2 + (i % 3)); }
    const rock = (o: any, x: number, y: number) => { const A = o.a[0] + TAU * t * o.s[0], B = o.a[1] + TAU * t * o.s[1], ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B); const P = o.v.map(([X, Y, Z]: number[]) => { const u = X * ca + Z * sa, w = -X * sa + Z * ca; return [u, Y * cb - w * sb, Y * sb + w * cb]; }); FC.forEach((f) => { const [p, q, s] = f.map((i) => P[i]); let nx = (q[1] - p[1]) * (s[2] - p[2]) - (q[2] - p[2]) * (s[1] - p[1]), ny = (q[2] - p[2]) * (s[0] - p[0]) - (q[0] - p[0]) * (s[2] - p[2]), nz = (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0]); if (nx * (p[0] + q[0] + s[0]) + ny * (p[1] + q[1] + s[1]) + nz * (p[2] + q[2] + s[2]) < 0) { nx = -nx; ny = -ny; nz = -nz; } if (nz <= 0) return; const l = Math.hypot(nx, ny, nz), d = Math.max(0, (-nx * 0.5 - ny * 0.62 + nz * 0.6) / l), w = Math.max(0, (nx * 0.75 + ny * 0.5) / l), m = o.z ? 1 : 0.42; c.fillStyle = `rgb(${(50 + d * 175 + w * 130) * m | 0},${(52 + d * 168 + w * 52) * m | 0},${(66 + d * 165 + w * 8) * m | 0})`; c.strokeStyle = c.fillStyle; c.lineWidth = 1.2; c.beginPath(); [p, q, s].forEach((v, i) => (i ? c.lineTo : c.moveTo).call(c, x + v[0] * o.R, y + v[1] * o.R)); c.closePath(); c.fill(); c.stroke(); }); };
    BG.forEach((o) => rock(o, md(o.x + t * 2040, 2040) - 60, o.y)); RO.forEach((o) => rock(o, o.x + wave(t, 1, o.p) * 5, o.y + wave(t, 2, o.p * 2) * 5));
    SP.forEach((s) => { const o = RO[s.k], u = md(t * s.s + s.p), d = s.d * Math.sqrt(u), x = o.x + Math.cos(s.a) * (d + 30), y = o.y + Math.sin(s.a) * (d + 30) + u * u * 40; c.fillStyle = `rgba(255,${190 - u * 90 | 0},80,${(1 - u) * 0.95})`; c.beginPath(); c.arc(x, y, 7 * (1 - u) + 1.5, 0, TAU); c.fill(); c.fillStyle = `rgba(255,150,50,${(1 - u) * 0.25})`; c.beginPath(); c.arc(x, y, 20 * (1 - u), 0, TAU); c.fill(); }); };
  return (
    <AbsoluteFill style={{background: '#0c0d14'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
