import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const r = mulberry32(769);
const PTS = YR.map((d, n) => dig(d, 70).map(([x, y]) => [290 + n * 365 + x * 2.5, 220 + y * 3.9]));
const FI = Array.from({length: 4200}, (_, k) => { const inn = k < 2900; let x, y; if (inn) { const n = k % 4, p = PTS[n][Math.floor(r() * 70)], a = r() * TAU, q = Math.sqrt(r()) * 50; x = p[0] + Math.cos(a) * q; y = p[1] + Math.sin(a) * q; } else { x = r() * W; y = r() * H; } let m = 1e9, an = 0; PTS.forEach((l) => l.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; const b = l[Math.min(69, i + 1)], c = l[Math.max(0, i - 1)]; an = Math.atan2(b[1] - c[1], b[0] - c[0]); } })); return {x, y, m, an, inn: m < 52, l: 7 + r() * 11, p: r(), w: 2 + r() * 2.4, h: [r() * W, r() * H]}; });
/** Serbuk besi berpusing mengikut garis medan lalu membentuk 2028. */
export const N0769IronFilings: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbfaf6'); g.addColorStop(1, '#dedad0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round'; const mx = 960 + Math.cos(TAU * t) * 820, my = 540 + Math.sin(TAU * t * 2) * 300;
    FI.forEach((o) => { const dx = o.x - mx, dy = o.y - my, d = Math.hypot(dx, dy), k = Math.exp(-((d / 300) ** 2)), fa = Math.atan2(dy, dx) * 2 + 1.2, b0 = o.inn ? o.an + (o.p - 0.5) * 0.7 : o.p * 6.283 + Math.sin(TAU * t + o.p * 6) * 0.3, df = Math.atan2(Math.sin(fa - b0), Math.cos(fa - b0)), a = b0 + df * k, L = o.l * (o.inn ? 1 : 0.75) * (1 + k * 0.7), X = o.x + (dx / (d || 1)) * k * -14, Y = o.y + (dy / (d || 1)) * k * -14; c.strokeStyle = o.inn ? `rgba(${28 + o.p * 34},${32 + o.p * 34},${42 + o.p * 34},0.92)` : 'rgba(110,112,122,0.5)'; c.lineWidth = o.w; c.beginPath(); c.moveTo(X - Math.cos(a) * L, Y - Math.sin(a) * L); c.lineTo(X + Math.cos(a) * L, Y + Math.sin(a) * L); c.stroke(); });
    c.save(); c.translate(mx, my); c.rotate(Math.cos(TAU * t) * 0.5); c.globalAlpha = 0.16; c.fillStyle = '#d8323c'; c.fillRect(-110, -36, 110, 72); c.fillStyle = '#2f6fd0'; c.fillRect(0, -36, 110, 72); c.restore(); };
  return (
    <AbsoluteFill style={{background: '#f3f1ec'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
