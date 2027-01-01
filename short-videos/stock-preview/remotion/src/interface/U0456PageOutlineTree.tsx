// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

const ND = [[1000, 160, -1, 0], [760, 400, 0, 1], [1240, 400, 0, 1], [1640, 400, 0, 1], [640, 660, 1, 2], [880, 660, 1, 2], [1120, 660, 2, 2], [1360, 660, 2, 2], [1640, 660, 3, 2], [760, 900, 5, 3], [1000, 900, 5, 3], [1360, 900, 7, 3]], OR = [0, 1, 4, 5, 9, 10, 2, 6, 7, 11, 3, 8];

/** struktur halaman sebagai pokok hierarki | dahan tumbuh, nod dibaca berurutan | latar krim | depan | flat vektor | biru kobalt, krim | kiri */
export const U0456PageOutlineTree: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const gr = (i) => { const a = 0.02 + ND[i][3] * 0.07; return hump(t, a, a + 0.08, 0.9 - ND[i][3] * 0.02, 0.97 - ND[i][3] * 0.02); }, q = (t - 0.34) / 0.5 * 12, cu = (i) => { const o = OR.indexOf(i); return cl(1.2 - Math.abs(q - o - 0.5) * 1.5); }, dn = (i) => cl((q - OR.indexOf(i)) * 2);
  return (
    <AbsoluteFill style={{background: '#fbf4e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#fbf4e4" />{A(13, (i) => A(8, (j) => <circle key={`${i}${j}`} cx={60 + i * 150} cy={60 + j * 140} r={4} fill="#e6d9bb" />))}
        {ND.map(([x, y, p], i) => { if (p < 0) return null; const [a, b] = ND[p], k = gr(i), m = (b + y) / 2; return <path key={i} d={`M${a} ${b + 40}V${m - 20}Q${a} ${m} ${a + Math.sign(x - a) * Math.min(20, Math.abs(x - a))} ${m}H${x - Math.sign(x - a) * Math.min(20, Math.abs(x - a))}Q${x} ${m} ${x} ${m + 20}V${y - 40}`} fill="none" stroke={dn(i) > 0.5 ? '#ff7a4d' : '#2346c8'} strokeWidth={8} pathLength={100} strokeDasharray={`${100 * k} 200`} opacity={k > 0.01 ? 1 : 0} />; })}
        {ND.map(([x, y, , l], i) => { const k = gr(i), c = cu(i), w = [150, 116, 96, 80][l], h = [50, 42, 36, 32][l]; return <g key={i} transform={`translate(${x} ${y}) scale(${k * (1 + 0.12 * c)})`}><rect x={-w - 12} y={-h - 12} width={w * 2 + 24} height={h * 2 + 24} rx={26} fill="none" stroke="#ff7a4d" strokeWidth={9} opacity={c} /><rect x={-w} y={-h} width={w * 2} height={h * 2} rx={18} fill={l === 0 ? '#2346c8' : l === 1 ? '#5f82f2' : '#fff'} stroke="#2346c8" strokeWidth={l > 1 ? 6 : 0} /><rect x={-w + 24} y={-9 - (l < 2 ? 4 : 0)} width={w * 1.1} height={l < 2 ? 22 : 16} rx={8} fill={l > 1 ? '#2346c8' : '#fff'} /><circle cx={w - 30} r={13} fill={dn(i) > 0.5 ? '#ff7a4d' : l > 1 ? '#c9d5fb' : '#9db4fa'} /></g>; })}
        <g transform="translate(270 560)"><rect x={-130} y={-210} width={260} height={420} rx={24} fill="#2346c8" opacity={0.12} transform="translate(14 16)" /><rect x={-130} y={-210} width={260} height={420} rx={24} fill="#fff" stroke="#2346c8" strokeWidth={6} />{OR.map((n, i) => <rect key={i} x={-104 + ND[n][3] * 24} y={-180 + i * 31} width={200 - ND[n][3] * 46} height={[20, 16, 12, 10][ND[n][3]]} rx={6} fill={cu(n) > 0.3 ? '#ff7a4d' : ['#2346c8', '#5f82f2', '#9db4fa', '#c9d5fb'][ND[n][3]]} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
