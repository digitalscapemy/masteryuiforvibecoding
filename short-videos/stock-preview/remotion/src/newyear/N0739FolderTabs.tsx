import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const C = [['#e0a534', '#b67f1c'], ['#c9573c', '#983c26'], ['#3f8a80', '#2a645d'], ['#e8dcb8', '#c2b286']];
/** Laci kabinet dengan empat folder bertanda 2028 naik satu demi satu. */
export const N0739FolderTabs: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#6b7350'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b9468" /><stop offset="1" stopColor="#525a3a" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9cfae" /><stop offset="1" stopColor="#a89c76" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[[200, 200], [1700, 160], [260, 560], [1740, 620]].map(([x, y], i) => <path key={i} d={`M${x - 150} ${y}Q${x - 40} ${y - 70} ${x + 150} ${y - 20}Q${x + 60} ${y + 60} ${x - 150} ${y}Z`} fill="#fff" opacity={0.05} />)}
<path d="M210 760H1710V1100H210Z" fill="#2c301c" opacity={0.4} transform="translate(16 20)" /><path d="M250 560H1670L1730 790H190Z" fill="#3a3e26" />
{[3, 2, 1, 0].map((z) => { const n = 3 - z, d = YR[z], k = z; const v = md(t * 1 - z * 0.1 + 0.6), up = ss(0.02, 0.1, v) * (1 - ss(0.72, 0.82, v)), y = 560 + (3 - z) * 0 - 0 + (z === 0 ? 0 : 0), by = 640 - z * 34, s = 1 - z * 0.035, tx = -660 + z * 328, rise = up * 150 + wave(t, 2, z * 0.2) * 4 * up; return <g key={z} transform={`translate(960 ${by + 130}) scale(${s})`}>{[0, 1].map((q) => <path key={q} d={`M${-640 + q * 20} ${-170 - q * 12 - rise * 0.7}H${640 - q * 26}V200H${-640 + q * 20}Z`} fill={q ? '#fffaf0' : '#efe6cf'} opacity={0.98} />)}<path d={`M-690 ${-190 - rise}H${tx - 30}Q${tx - 6} ${-190 - rise} ${tx} ${-214 - rise}L${tx + 14} ${-400 - rise}Q${tx + 20} ${-430 - rise} ${tx + 50} ${-430 - rise}H${tx + 250}Q${tx + 280} ${-430 - rise} ${tx + 286} ${-400 - rise}L${tx + 300} ${-214 - rise}Q${tx + 306} ${-190 - rise} ${tx + 330} ${-190 - rise}H690V260H-690Z`} fill="#2c301c" opacity={0.3} transform="translate(8 -6)" /><path d={`M-690 ${-190 - rise}H${tx - 30}Q${tx - 6} ${-190 - rise} ${tx} ${-214 - rise}L${tx + 14} ${-400 - rise}Q${tx + 20} ${-430 - rise} ${tx + 50} ${-430 - rise}H${tx + 250}Q${tx + 280} ${-430 - rise} ${tx + 286} ${-400 - rise}L${tx + 300} ${-214 - rise}Q${tx + 306} ${-190 - rise} ${tx + 330} ${-190 - rise}H690V260H-690Z`} fill={C[k][0]} /><path d={`M-690 ${-150 - rise}H690`} stroke={C[k][1]} strokeWidth={6} opacity={0.5} /><rect x={tx + 44} y={-404 - rise} width={212} height={196} rx={16} fill={k === 3 ? '#fffaf0' : '#fff6e0'} /><g transform={`translate(${tx + 96} ${-390 - rise}) scale(1.08 1.06)`}><path d={BF[d]} fillRule="evenodd" fill={k === 3 ? '#983c26' : C[k][1]} /></g>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-640 + i * 150} ${-110 - rise + (i % 3) * 20}q40 -10 90 0`} stroke="#fff" strokeWidth={7} opacity={0.12} fill="none" />)}</g>; })}
<path d="M190 780H1730L1750 1100H170Z" fill="url(#c)" /><path d="M190 780H1730L1732 806H188Z" fill="#f0e7c9" /><path d="M250 850H1670V1090H250Z" fill="none" stroke="#8a7f5c" strokeWidth={7} /><rect x={800} y={880} width={320} height={84} rx={10} fill="#8a7f5c" /><rect x={814} y={894} width={292} height={56} fill="#fffaf0" /><rect x={840} y={912} width={180} height={18} rx={9} fill="#8a7f5c" opacity={0.6} /><path d="M830 1010Q830 1050 870 1050H1050Q1090 1050 1090 1010" stroke="#6b6240" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M830 1006Q830 1042 870 1042H1050Q1090 1042 1090 1006" stroke="#d9cfae" strokeWidth={8} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
