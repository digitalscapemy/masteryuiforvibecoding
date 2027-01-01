// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const D0 = 118, D1 = 196, D2 = 274, N3 = [90, -30, 210].map((a) => a * Math.PI / 180), C = [1260, 650];
const IX = (i, a, j, b) => { const p = [Math.cos(N3[i]), Math.sin(N3[i])], q = [Math.cos(N3[j]), Math.sin(N3[j])], d = p[0] * q[1] - p[1] * q[0]; return [(a * q[1] - b * p[1]) / d, (p[0] * b - q[0] * a) / d]; };
const ROT = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const V6 = IX(2, D2, 0, D1), V2 = IX(0, D2, 1, D1), LEN6 = (D2 - D1) / Math.sin(Math.PI / 3), V1 = [V6[0] + LEN6 / 2, V6[1] + D2 - D1];
const L = [V1, V2, IX(1, D1, 2, D0), IX(1, D0, 2, D0), IX(1, D0, 0, D1), V6], COL = [['#e9b777', '#d39a57'], ['#b9773c', '#a5642e'], ['#7d4722', '#6c3a1a']];
const dm = (D1 + D2) / 2, TC = [IX(2, dm, 0, dm), IX(0, dm, 1, dm), IX(1, dm, 2, dm)];
/** segitiga mustahil kayu dengan guli: guli mengelilingi rasuk. */
export const Z0807ImpossibleTriangle: React.FC = () => {
  const t = useT();
  const at = (u) => { const k = fr(u) * 3, i = Math.floor(k), e = k - i, A = TC[i], B = TC[(i + 1) % 3]; return [A[0] + (B[0] - A[0]) * (0.13 + e * 0.74), A[1] + (B[1] - A[1]) * (0.13 + e * 0.74)]; };
  const pos = (u) => { const k = fr(u) * 3, i = Math.floor(k), e = k - i; if (e > 0.06 && e < 0.94) return at(u); const w = 0.06, j = e >= 0.94 ? i : i - 1, s = e >= 0.94 ? (e - 0.94) / 0.12 : (e + 0.06) / 0.12, a = at((j + 0.94) / 3), b = at((j + 1.06) / 3), c = TC[((j + 1) % 3 + 3) % 3], m = [lp((a[0] + b[0]) / 2, c[0], 0.35), lp((a[1] + b[1]) / 2, c[1], 0.35)]; return [(1 - s) ** 2 * a[0] + 2 * s * (1 - s) * m[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * s * (1 - s) * m[1] + s * s * b[1]]; };
  const m = pos(t * 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1180, 420, 1300]} s={[[0, '#2f9a76'], [0.5, '#14674f'], [1, '#073528']]} />{COL.map((c, i) => <LG key={i} id={`c${i}`} u={[-200, -200, 260, 260]} s={[[0, c[0]], [1, c[1]]]} />)}<RG id="g" s={[[0, '#fff3b8', 0.9], [0.3, '#ffcf5a', 0.45], [1, '#ffcf5a', 0]]} /><RG id="o" c={[0.35, 0.32, 0.75]} s={[[0, '#fff'], [0.4, '#ffe58a'], [1, '#e8892b']]} /><filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={12} /></filter><clipPath id="cl0"><path d={pl(L)} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(9, (i) => <path key={i} d={`M0 ${i * 135}H1920`} stroke="#000" opacity={0.08} strokeWidth={3} />)}
        <g transform={`translate(${C[0]} ${C[1]}) scale(1.14)`}>
          <g transform="translate(34 46)" opacity={0.45} filter="url(#bl)">{[0, 1, 2].map((k) => <path key={k} d={pl(L)} transform={`rotate(${k * -120})`} fill="#01140e" />)}</g>
          {[0, 1, 2].map((k) => <g key={k} transform={`rotate(${k * -120})`}><path d={pl(L)} fill={`url(#c${k})`} stroke="#4a2710" strokeWidth={2.5} strokeLinejoin="round" /><g clipPath="url(#cl0)" fill="none" stroke={k === 2 ? '#4b2710' : '#8a5426'} opacity={0.4} strokeWidth={2}>{rg(6, (i) => <path key={i} d={`M-420 ${D1 + 8 + i * 12}q120 ${i % 2 ? 7 : -6} 260 0t420 0`} />)}{rg(5, (i) => { const d = D0 + 10 + i * 14, n = [Math.cos(N3[1]), Math.sin(N3[1])]; return <path key={`v${i}`} d={`M${n[0] * d - n[1] * 300} ${n[1] * d + n[0] * 300}L${n[0] * d + n[1] * 156} ${n[1] * d - n[0] * 156}`} />; })}</g></g>)}
          <ellipse cx={m[0] + 9} cy={m[1] + 13} rx={26} ry={22} fill="#2a1204" opacity={0.5} /><circle cx={m[0]} cy={m[1]} r={110} fill="url(#g)" />{rg(7, (i) => { const p = pos(t * 2 - (i + 1) * 0.011); return <circle key={i} cx={p[0]} cy={p[1]} r={20 - i * 2.4} fill="#ffe58a" opacity={0.3 - i * 0.04} />; })}<circle cx={m[0]} cy={m[1]} r={26} fill="url(#o)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
