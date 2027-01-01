import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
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
const IN = (x: number, y: number) => { let m = 9; [2, 0, 2, 8].forEach((d, n) => { const X = x - (310 + n * 350), Y = y - 265; if (X < -70 || X > 320 || Y < -70 || Y > 620) return; for (const p of PTS[n]) { const q = Math.hypot(X - p[0], Y - p[1]); if (q < m * 50) m = Math.min(m, q / 50); } }); return m; };
const PTS = YR.map((d) => dig(d, 46).map(([x, y]) => [x * 2.5, y * 3.3]));
const XS = Array.from({length: 161}, (_, i) => i * 12);
const ROWS = Array.from({length: 62}, (_, j) => XS.map((x) => { const y = j * 20 - 70, m = IN(x, y + 10); return m < 9 ? Math.max(0, Math.min(1, (1.0 - m) / 0.24 + 0.5)) : 0; }));
/** Jalur kuda belang beralun dan membengkok mendedahkan 2028, gaya op art. */
export const N0643ZebraStripes: React.FC = () => {
  const t = useT();
  const Y = (x: number, j: number) => j * 20 - 70 + Math.sin(x / 210 + TAU * t + j * 0.05) * 22 + Math.sin(x / 90 - TAU * t * 2) * 5;
  const line = (j: number) => { const top: number[][] = [], bot: number[][] = []; XS.forEach((x, i) => { const k = ROWS[j][i], y = Y(x, j), w = 2.4 + 6 * k * 1.15 + (1 - k) * 0.9 * wave(t, 2, x / 1900), dy = 0; top.push([x, y - w + dy]); bot.push([x, y + w + dy]); }); return `M${pt(top)}L${pt(bot.reverse())}Z`; };
  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#fff" /><path d={ROWS.map((_, j) => line(j)).join('')} fill="#0c0c10" />
      </svg>
    </AbsoluteFill>
  );
};
