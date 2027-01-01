// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** halaman penebat pencawang | denyut lari antara penebat seramik | pencawang | sisi | line art | putih, biru elektrik | atas */
export const U0567InsulatorYard: React.FC = () => {
  const t = useT();
  const GY = 900, WR = [['M-20 330Q160 400 330 360', 0], ['M330 360Q560 440 780 360', 0.12], ['M780 360Q1000 440 1230 360', 0.26], ['M1230 360Q1360 430 1440 520', 0.4], ['M-20 300Q150 356 300 330Q560 400 750 330Q1000 400 1200 330', 0.5]];
  const ins = (x, y, n, k) => <g key={k}>{A(n, (i) => <path key={i} d={`M${x - 22} ${y + i * 20 + 12}Q${x} ${y + i * 20 - 6} ${x + 22} ${y + i * 20 + 12}Z`} />)}<path d={`M${x} ${y - 10}V${y + n * 20 + 14}`} strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#071226'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.55" cy="0.7" r="0.8" c="#12305c,#0a1a38,#071226" /></defs><rect width={W} height={H} fill="url(#bg)" />
        <g fill="none" stroke="#eef6ff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M0 ${GY}H1920M0 ${GY + 40}H1920`} strokeWidth={4} /><path d={`M0 ${GY + 90}H1920`} strokeWidth={2.5} strokeDasharray="6 18" opacity={0.6} />
          {[330, 780, 1230].map((x, k) => <g key={x}><path d={`M${x - 60} ${GY}L${x - 24} 260H${x + 24}L${x + 60} ${GY}M${x - 120} 260H${x + 120}M${x - 24} 260L${x + 34} 420L${x - 46} 620L${x + 54} 800L${x - 60} ${GY}M${x + 24} 260L${x - 34} 420L${x + 46} 620L${x - 54} 800L${x + 60} ${GY}`} strokeWidth={4} /><path d={`M${x} 260V180M${x} 180l-14 20M${x} 180l14 20`} /><g fill="#12305c">{ins(x, 272, 3, 'a')}{ins(x - 100, 272, 3, 'b')}{ins(x + 100, 272, 3, 'c')}</g></g>)}
          {[520, 620, 950, 1050].map((x, i) => <g key={x} fill="#0a1a38"><rect x={x - 26} y={780} width={52} height={120} /><g>{ins(x, 610, 7, i)}</g><circle cx={x} cy={590} r={11} /><path d={`M${x} 579V${i % 2 ? 400 : 420}`} strokeWidth={3.5} /></g>)}<path d="M520 590H620M950 590H1050" />
          <g fill="#0a1a38"><path d="M1400 690H1720V880H1400Z" /><path d="M1440 690V650H1680V690" />{A(7, (i) => <rect key={i} x={1420 + i * 42} y={712} width={26} height={146} rx={6} />)}<path d="M1720 720H1790V880H1720M1740 720V880M1758 720V880M1776 720V880" />{[1470, 1560, 1650].map((x, i) => <g key={x}>{ins(x, 540, 5, i)}<circle cx={x} cy={524} r={11} /></g>)}<path d="M1380 880H1810V900H1380Z" /><path d="M1580 650V620H1760V650" /><rect x={1690} y={600} width={100} height={36} rx={18} /></g>
          {WR.map(([d], i) => <path key={i} d={d} strokeWidth={3.5} />)}<path d="M1440 520H1650" strokeWidth={3.5} />
        </g>
        <g fill="none" strokeLinecap="round">{WR.map(([d, o], i) => [[26, '#2f8fff', 0.22, 0], [12, '#4fb0ff', 0.8, 0], [5, '#ffffff', 1, 0]].map(([w, c, al], j) => <path key={`${i}${j}`} d={d} stroke={c} strokeWidth={w} opacity={al} pathLength={100} strokeDasharray="9 200" strokeDashoffset={10 - 420 * fr(t * 2 - o * 0.55)} />))}</g>
        {[330, 780, 1230].map((x, i) => { const q = pulse(fr(t * 2), fr(0.14 + i * 0.09), 0.05); return <g key={x}><circle cx={x} cy={362} r={60 * q + 4} fill="#2f8fff" opacity={0.25 * q} /><circle cx={x} cy={362} r={10} fill="#bfe2ff" opacity={q} /></g>; })}
        {[1470, 1560, 1650].map((x, i) => { const q = pulse(fr(t * 2), 0.5 + i * 0.05, 0.07); return <g key={x}><path d={`M${x} 510l${-14} -34l18 4l-10 -36l${26} 44l-18 -3l10 28`} stroke="#9fd6ff" strokeWidth={5} fill="none" opacity={q} strokeLinejoin="round" /><circle cx={x} cy={524} r={11} fill="#bfe2ff" opacity={q} /></g>; })}{A(7, (i) => <rect key={i} x={1420 + i * 42} y={712} width={26} height={146} rx={6} fill="#4fb0ff" opacity={0.1 + 0.6 * pulse(fr(t * 2), fr(0.62 + i * 0.03), 0.07)} />)}
      </svg>
    </AbsoluteFill>
  );
};
