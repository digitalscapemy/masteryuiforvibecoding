// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const SC = 0.865, TH = 7.5, N = 42, C = ['#17130f', '#f2e6cd', '#c8372b', '#f2e6cd'];
/** segi empat bersarang berpilin tanpa henti: zum berpusar masuk. */
export const Z0811SquareWhirl: React.FC = () => {
  const t = useT();
  const q = 4 * t;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="v" u={[960, 540, 1120]} s={[[0, '#fff2d0', 0.55], [0.14, '#fff2d0', 0], [0.6, '#000', 0], [1, '#000', 0.5]]} /></defs>
        <rect width={W} height={H} fill={C[0]} />
        <g transform="translate(960 540)">{rg(N, (n) => { const k = n - q, s = 2900 * SC ** k * (1 + 0.03 * wave(t, 1, n / 4)), f = C[((n % 4) + 4) % 4]; return <g key={n} transform={`rotate(${k * TH + 5 * wave(t, 1, k * 0.06 + q * 0.06 - q * 0.06)})`}><rect x={-s / 2} y={-s / 2} width={s} height={s} fill={f} /><path d={`M${-s / 2} ${-s / 2}H${s / 2}L${s * 0.43} ${-s * 0.43}H${-s * 0.43}L${-s * 0.43} ${s * 0.43}L${-s / 2} ${s / 2}Z`} fill="#fff" opacity={0.1} /><path d={`M${s / 2} ${s / 2}H${-s / 2}L${-s * 0.43} ${s * 0.43}H${s * 0.43}L${s * 0.43} ${-s * 0.43}L${s / 2} ${-s / 2}Z`} fill="#000" opacity={0.18} /></g>; })}</g>
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
