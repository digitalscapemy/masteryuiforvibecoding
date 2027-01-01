// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** garis masa dengan berlian kunci | kepala main bergerak, bentuk atas beranimasi | editor | depan | UI gelap | arang, ungu, limau | atas */
export const U0468KeyframeTrack: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const px = 420 + 1380 * t, TR = [['#c6f24e', [0, 0.25, 0.5, 0.75, 1]], ['#9a7bff', [0, 0.33, 0.66, 1]], ['#ff8a5c', [0, 0.5, 1]], ['#5cd6ff', [0, 0.2, 0.4, 0.6, 0.8, 1]]], es = (a, b, x) => { const k = cl((x - a) / (b - a)); return k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; };
  const stp = (K, V) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1]) i++; return mx(V[i], V[i + 1], es(K[i], K[i + 1], t)); };
  const r1 = stp(TR[0][1], [0, 90, 180, 270, 360]), sx = stp(TR[1][1], [-430, 0, 430, -430]), s2 = stp(TR[2][1], [0.7, 1.25, 0.7]), y3 = stp(TR[3][1], [0, -110, 0, -60, 0, 0]);
  return (
    <AbsoluteFill style={{background: '#17161c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#17161c" /><rect x={420} y={50} width={1380} height={560} rx={26} fill="#211f2a" />{A(12, (i) => <path key={i} d={`M${420 + i * 115 + 57} 50V610`} stroke="#fff" strokeWidth={1.5} opacity={0.04} />)}<path d="M420 490H1800" stroke="#3a3648" strokeWidth={4} />
        <g transform={`translate(${1110 + sx} ${330})`}><path d="M-430 0H430" stroke="none" /><g transform={`rotate(${r1}) scale(${s2})`}><rect x={-90} y={-90} width={180} height={180} rx={34} fill="#9a7bff" /><rect x={-50} y={-50} width={100} height={100} rx={22} fill="#c6f24e" /></g></g><path d={`M${1110 - 430} 330H${1110 + 430}`} stroke="#9a7bff" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" opacity={0.6} />{[-430, 0, 430].map((x) => <circle key={x} cx={1110 + x} cy={330} r={9} fill="#211f2a" stroke="#9a7bff" strokeWidth={5} />)}
        <circle cx={600} cy={440 + y3} r={50} fill="#5cd6ff" /><ellipse cx={600} cy={494} rx={50 + y3 * 0.2} ry={8} fill="#000" opacity={0.35} /><path d={`M1640 ${490}L${1700} ${490 - 130 * s2}L1760 490Z`} fill="#ff8a5c" />
        <g transform="translate(90 50)"><rect width={290} height={560} rx={26} fill="#211f2a" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(30 ${40 + i * 100})`}><circle cx={26} cy={26} r={24} fill={['#c6f24e', '#9a7bff', '#ff8a5c', '#5cd6ff', '#3a3648'][i]} opacity={0.9} /><rect x={70} y={10} width={130} height={13} rx={6} fill="#6d6880" /><rect x={70} y={34} width={160} height={8} rx={4} fill="#3a3648" /><rect x={70} y={34} width={160 * (0.5 + 0.45 * wave(t, 1 + (i % 2), i * 0.2))} height={8} rx={4} fill={['#c6f24e', '#9a7bff', '#ff8a5c', '#5cd6ff', '#6d6880'][i]} /></g>)}</g>
        <rect x={90} y={640} width={1710} height={390} rx={26} fill="#211f2a" />{A(70, (i) => <rect key={i} x={420 + i * 20} y={660} width={3} height={i % 5 ? 10 : 22} fill="#6d6880" />)}
        {TR.map(([c, K], j) => <g key={j}><rect x={110} y={706 + j * 78} width={270} height={60} rx={14} fill="#2b2836" /><circle cx={144} cy={736 + j * 78} r={12} fill={c} /><rect x={170} y={729 + j * 78} width={130 - j * 14} height={14} rx={7} fill="#8a84a0" /><rect x={420} y={706 + j * 78} width={1380} height={60} rx={14} fill="#2b2836" /><path d={`M420 ${736 + j * 78}H1800`} stroke={c} strokeWidth={5} opacity={0.4} />{K.map((k, i) => { const g = Math.max(pulse(t, k, 0.022)), x = 420 + 1380 * k; return <g key={i} transform={`translate(${Math.min(1784, Math.max(436, x))} ${736 + j * 78}) rotate(45) scale(${1 + 0.55 * g})`}><rect x={-13} y={-13} width={26} height={26} rx={4} fill={g > 0.2 ? '#fff' : c} /></g>; })}</g>)}
        <g opacity={Math.min(1, t * 22, (1 - t) * 22)}><path d={`M${px} 660V1020`} stroke="#fff" strokeWidth={5} /><path d={`M${px - 17} 648H${px + 17}V672L${px} 690L${px - 17} 672Z`} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
