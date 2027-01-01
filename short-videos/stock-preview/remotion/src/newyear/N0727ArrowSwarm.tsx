import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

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
const GX = 40, GY = 40, NX = 48, NY = 27;
const PTS = YR.map((d, n) => dig(d, 60).map(([x, y]) => [285 + n * 365 + x * 2.55, 230 + y * 3.8]));
const AR = Array.from({length: NX * NY}, (_, k) => { const x = (k % NX) * GX + 20, y = Math.floor(k / NX) * GY + 20; let m = 1e9, a = 0; PTS.forEach((l) => l.forEach((p, i) => { const q = Math.hypot(p[0] - x, p[1] - y); if (q < m) { m = q; const b = l[Math.min(i + 1, l.length - 1)], c = l[Math.max(0, i - 1)]; a = Math.atan2(b[1] - c[1], b[0] - c[0]); } })); return {x, y, m, a}; });
/** Beribu anak panah kecil berpusing dan menunjuk untuk mendedahkan 2028. */
export const N0727ArrowSwarm: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { c.fillStyle = '#f4f7fb'; c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round';
    AR.forEach((o) => { const inn = o.m < 46 ? 1 : 0, ed = Math.max(0, 1 - Math.abs(o.m - 46) / 26) * (1 - inn), f = Math.sin(o.x / 260 + TAU * t) * 0.9 + Math.cos(o.y / 210 - TAU * t) * 0.9 + TAU * 0, sw = pulse(t * 2, (o.x + o.y * 0.5) / 2500, 0.08), a = inn ? o.a + sw * 3.1416 * 0 + Math.sin(TAU * t * 2 + o.x / 200) * 0.14 : f, s = inn ? 1.32 + sw * 0.5 : 0.62 + 0.14 * Math.sin(o.x / 130 + TAU * t * 2); c.save(); c.translate(o.x, o.y); c.rotate(a); c.scale(s, s); c.strokeStyle = inn ? (sw > 0.5 ? '#ff6a3c' : '#1f4fd8') : `rgba(110,140,190,${0.42 - ed * 0.25})`; c.lineWidth = inn ? 6.2 : 4; c.beginPath(); c.moveTo(-13, 0); c.lineTo(13, 0); c.moveTo(5, -8); c.lineTo(13, 0); c.lineTo(5, 8); c.stroke(); c.restore(); }); };
  return (
    <AbsoluteFill style={{background: '#f4f7fb'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
