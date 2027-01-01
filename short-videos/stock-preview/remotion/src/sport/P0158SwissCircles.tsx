import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Bulatan putih meluncur sel demi sel pada grid menuju lubang hitam; jejak bulatan mengecil; bendera dua bentuk. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const G = 180, PT: [number, number][] = [[1, 4.5], [3, 4.5], [3, 2.5], [6, 2.5], [6, 4.5], [8, 4.5]];
const at = (u: number): [number, number] => { const n = PT.length - 1, x = cl(u) * n, i = Math.min(n - 1, Math.floor(x)), f = ss(0.08, 0.92, x - i); return [lp(PT[i][0], PT[i + 1][0], f) * G + 60, lp(PT[i][1], PT[i + 1][1], f) * G]; };

export const P0158SwissCircles: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), v = u / 0.74, [bx, by] = at(v), r = 84 * ss(0, 0.05, u) * (1 - 0.35 * ss(0.94, 1, v)), dr = ss(0.74, 0.79, u), out = 1 - ss(0.9, 1, u);
  return (
    <AbsoluteFill style={{background: '#e02a1f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#e02a1f" />{A(11, (i) => <path key={i} d={`M${60 + i * G} 0V1080`} stroke="#fff" strokeWidth={2} opacity={0.28} />)}{A(7, (i) => <path key={i} d={`M0 ${i * G}H1920`} stroke="#fff" strokeWidth={2} opacity={0.28} />)}<circle cx={60 + 8 * G} cy={4.500 * G} r={266} fill="#c41f16" /><circle cx={60 + 8 * G} cy={4.500 * G} r={266 + 90 * dr} fill="none" stroke="#fff" strokeWidth={12 * (1 - dr)} opacity={dr > 0 ? 1 : 0} />
        {PT.map(([x, y], i) => i > 0 && i < 5 && <circle key={i} cx={x * G + 60} cy={y * G} r={16 + 14 * pulse(u, (i / 5) * 0.74, 0.04)} fill="#fff" />)}<path d={`M${PT.map(([x, y]) => `${x * G + 60} ${y * G}`).join('L')}`} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="2 24" strokeLinecap="round" opacity={0.55} />
        <circle cx={60 + 8 * G} cy={4.500 * G} r={104} fill="#14100f" /><g opacity={1}><rect x={60 + 8 * G - 9} y={1 * G} width={18} height={3.500 * G} fill="#fff" /><path d={`M${60 + 8 * G + 9} ${G}L${60 + 9.7 * G + 14 * wave(t, 2)} ${1.5 * G + 8 * wave(t, 2, 0.2)}L${60 + 8 * G + 9} ${2 * G}Z`} fill="#14100f" /></g>
        {v < 1.25 && A(7, (i) => { const q = v - (7 - i) * 0.026; const [x, y] = at(q); return q > 0 && q < 1 && <circle key={i} cx={x} cy={y} r={r * (0.35 + i * 0.08)} fill="#fff" opacity={(0.08 + i * 0.05) * (v < 1 ? 1 : 1 - cl((v - 1) / 0.2))} />; })}{dr < 1 && <g transform={`translate(${bx} ${by}) scale(${1 - dr})`}><circle r={r} fill="#fff" />{A(25, (i) => { const x = -56 + (i % 5) * 28, y = -56 + Math.floor(i / 5) * 28; return x * x + y * y < 4200 && <circle key={i} cx={(x * r) / 84} cy={(y * r) / 84} r={(8 * r) / 84} fill="#e02a1f" opacity={0.85} />; })}</g>}<rect x={60} y={6 * G - 90} width={G * 2} height={14} fill="#fff" /><rect x={60} y={6 * G - 58} width={G * 1.2 + 40 * wave(t, 1)} height={14} fill="#14100f" opacity={0.7 + 0.3 * out} />
      </svg>
    </AbsoluteFill>
  );
};
