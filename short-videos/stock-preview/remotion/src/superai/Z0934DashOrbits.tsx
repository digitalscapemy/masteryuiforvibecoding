// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const X = 690, Y = 540, RN = [[96, 20, 6, 0.6, 1, 1], [140, 34, 10, 0.5, -1, 0], [190, 16, 24, 0.5, 1, 0], [232, 30, 5, 0.72, -1, 1], [284, 42, 36, 0.4, 1, 0], [332, 12, 60, 0.5, -1, 0], [374, 36, 14, 0.62, 1, 1], [424, 30, 90, 0.3, -1, 0], [470, 20, 3, 0.8, 1, 0], [508, 10, 120, 0.5, -1, 1]];
/** gelang putus-putus sepusat berputar: gelang pelbagai kelajuan. */
export const Z0934DashOrbits: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f6f3ea" /><path d={`M1320 0V${H}`} stroke="#15140f" strokeWidth={3} opacity={0.15} />
        {RN.map(([R, w, n, f, d, y], i) => { const C = TAU * R, p = C / n; return <circle key={i} cx={X} cy={Y} r={R} fill="none" stroke={y ? '#f5b800' : '#15140f'} strokeWidth={w} strokeDasharray={`${p * f} ${p * (1 - f)}`} transform={`rotate(${(d * 360 * t * (n < 12 ? 1 : n < 40 ? 1 : 0.5) + d * 24 * wave(t, 2, i * 0.11) + i * 23).toFixed(3)} ${X} ${Y})`} />; })}
        <circle cx={X} cy={Y} r={54 + 7 * wave(t, 4)} fill="#15140f" /><circle cx={X} cy={Y} r={18} fill="#f5b800" /><g transform={`rotate(${t * 360} ${X} ${Y})`}><path d={`M${X} ${Y - 66}V${Y - 508}`} stroke="#e8402a" strokeWidth={7} /><circle cx={X} cy={Y - 508} r={17} fill="#e8402a" /></g>
        {rg(6, (i) => <rect key={i} x={1400} y={790 + i * 34} width={60 + 280 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.17))} height={14} fill={i === 2 ? '#e8402a' : i % 3 ? '#15140f' : '#f5b800'} />)}
      </svg>
    </AbsoluteFill>
  );
};
