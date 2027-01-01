import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(607);
const P = YR.flatMap((d, n) => dig(d, 190).map(([x, y]) => ({x: 330 + n * 350 + x * 2.1 + (r() - 0.5) * 40, y: 130 + y * 2.1 + (r() - 0.5) * 40, a: r() * TAU, q: 120 + r() * 420, s: 2 + r() * 4, p: r()})));
const DUST = Array.from({length: 260}, () => [r() * W, r() * H, 1 + r() * 2.4, r()]);
const EEL = Array.from({length: 26}, (_, i) => [40 + i * 74 + r() * 30, 170 + r() * 220, r(), i % 3]);
/** Belut taman berayun di dasar laut ketika plankton bercahaya berkumpul menjadi 2028. */
export const N0607PlanktonEels: React.FC = () => {
  const t = useT();
  const T = md(t + 0.45), k = ss(0.06, 0.34, T) * (1 - ss(0.72, 0.97, T));
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b4a66'); g.addColorStop(0.6, '#06283f'); g.addColorStop(1, '#03101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const h = c.createRadialGradient(960, 300, 50, 960, 300, 900); h.addColorStop(0, `rgba(60,220,200,${0.1 + 0.2 * k})`); h.addColorStop(1, 'rgba(60,220,200,0)'); c.fillStyle = h; c.fillRect(0, 0, W, H);
    DUST.forEach(([x, y, s, p]) => { c.fillStyle = `rgba(150,240,230,${0.25 + 0.25 * wave(t, 2, p)})`; c.beginPath(); c.arc(md(x + t * W * 0 + wave(t, 1, p) * 30, W), md(y - t * H, H), s, 0, TAU); c.fill(); });
    P.forEach((o) => { const a = o.a + t * TAU, q = o.q * (1 - k), x = o.x + Math.cos(a) * q + wave(t, 3, o.p) * 4, y = o.y + Math.sin(a) * q * 0.7 + wave(t, 2, o.p) * 4, b = 0.55 + 0.45 * wave(t, 6, o.p); c.fillStyle = `rgba(70,240,210,${0.16 * b + 0.05})`; c.beginPath(); c.arc(x, y, o.s * 4, 0, TAU); c.fill(); c.fillStyle = o.p > 0.7 ? '#fff6b8' : '#b8fff0'; c.globalAlpha = 0.5 + 0.5 * b; c.beginPath(); c.arc(x, y, o.s, 0, TAU); c.fill(); c.globalAlpha = 1; });
    c.fillStyle = '#0a2536'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) c.lineTo(x, 930 + Math.sin(x / 190) * 24 + Math.sin(x / 71) * 8); c.lineTo(W, H); c.fill();
    c.lineCap = 'round';
    EEL.forEach(([x, l, p, m]) => { const s = 0.9 + 0.1 * wave(t, 1, p), pts = Array.from({length: 15}, (_, i) => { const v = i / 14; return [x + Math.sin(v * 3.2 + TAU * (t * 2 + p)) * 34 * v + v * v * 40, 985 - l * s * v]; }); for (const [w, col] of [[26, '#04121e'], [20, ['#e9d8a8', '#d7e9e0', '#f2b489'][m]]] as [number, string][]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.lineTo(pts[14][0] + 24, pts[14][1] + 4); c.stroke(); }
      c.fillStyle = '#4a3326'; pts.slice(1, 14).forEach(([a, b], i) => { c.beginPath(); c.arc(a + (i % 2 ? 4 : -4), b, 3.6, 0, TAU); c.fill(); }); const e = pts[14]; c.fillStyle = '#fff'; c.beginPath(); c.arc(e[0] + 12, e[1] - 2, 7.5, 0, TAU); c.fill(); c.fillStyle = '#0b1620'; c.beginPath(); c.arc(e[0] + 14, e[1] - 2, 4, 0, TAU); c.fill(); });
    c.fillStyle = '#16394a'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 30) c.lineTo(x, 985 + Math.sin(x / 130 + 1) * 15); c.lineTo(W, H); c.fill();
    EEL.forEach(([x]) => { c.fillStyle = '#2b5a68'; c.beginPath(); c.ellipse(x, 992, 30, 9, 0, 0, TAU); c.fill(); });
  };
  return (
    <AbsoluteFill style={{background: '#041a2b'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
