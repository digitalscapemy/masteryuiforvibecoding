import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const A = (r0: number, r1: number, a: number, b: number) => { const p = (r: number, q: number) => `${(Math.sin(q * TAU) * r).toFixed(1)} ${(-Math.cos(q * TAU) * r).toFixed(1)}`, l = b - a > 0.5 ? 1 : 0; return `M${p(r1, a)}A${r1} ${r1} 0 ${l} 1 ${p(r1, b)}L${p(r0, b)}A${r0} ${r0} 0 ${l} 0 ${p(r0, a)}Z`; };
const C = ['#ff7a62', '#19a89d', '#ffc24a', '#33456b', '#8fd6c8'];
/** Infografik: gelang donut sebagai sifar dan dua carta pai sebagai lapan dalam 2028. */
export const N0709DonutPie: React.FC = () => {
  const t = useT();
  const mix = 0.06 * wave(t, 1), S1 = [0, 0.3 + mix, 0.52 - mix * 0.6, 0.78 + mix * 0.5, 1], S2 = [0, 0.42 - mix, 0.7 + mix, 1], S3 = [0, 0.26 + mix, 0.6 - mix, 0.84, 1];
  const Ring = ({x, y, r0, r1, s, c, rot, ex}: any) => <g transform={`translate(${x} ${y})`}><circle r={r1 + 2} fill="#c98a62" opacity={0.2} cx={9} cy={14} /><g transform={`rotate(${rot})`}>{s.slice(0, -1).map((a: number, i: number) => { const b = s[i + 1], m = (a + b) / 2, k = pulse(t * 2, md(i / (s.length - 1) + ex), 0.1) * 15; return <path key={i} d={A(r0, r1, a + 0.004, b - 0.004)} fill={C[(i + c) % 5]} transform={`translate(${Math.sin(m * TAU) * k} ${-Math.cos(m * TAU) * k})`} />; })}</g></g>;
  const Two = ({x}: any) => <g transform={`translate(${x} 250) scale(2.8 3.35)`}><path d={BF[2]} fill="#c98a62" opacity={0.2} transform="translate(3.4 4.6)" /><clipPath id={'t' + x}><path d={BF[2]} /></clipPath><g clipPath={`url(#t${x})`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} y={i * 20} width={100} height={18.4} fill="#cbd6e0" />)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} y={i * 20} width={100 * (0.66 + 0.34 * wave(t, 1, i * 0.12 + x * 0.001))} height={18.4} fill={C[(i + (x > 800 ? 1 : 0)) % 4]} />)}</g></g>;
  return (
    <AbsoluteFill style={{background: '#fff7ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#fff7ef" />{Array.from({length: 33}, (_, i) => Array.from({length: 18}, (_, j) => <circle key={i + '-' + j} cx={i * 60 + 10} cy={j * 62 + 12} r={2.6} fill="#f0dccb" />))}
<Two x={210} /><Ring x={750} y={518} r0={116} r1={220} s={S1} c={0} rot={t * 90 * 0 + wave(t, 1, 0.2) * 20} ex={0} /><Two x={1040} /><Ring x={1560} y={370} r0={0} r1={134} s={S2} c={1} rot={wave(t, 1) * 24} ex={0.3} /><Ring x={1560} y={648} r0={0} r1={158} s={S3} c={2} rot={-wave(t, 1, 0.3) * 24} ex={0.6} /><circle cx={1560} cy={370} r={46} fill="#fff7ef" /><circle cx={1560} cy={648} r={58} fill="#fff7ef" />
{[210, 530, 1040, 1420].map((x, i) => <g key={x} transform={`translate(${x} 890)`}><rect width={280} height={14} rx={7} fill="#f0dccb" /><rect width={280 * (0.5 + 0.4 * wave(t, 1, i * 0.23))} height={14} rx={7} fill={C[i % 4]} /><rect y={34} width={190} height={11} rx={5} fill="#e6cfbc" /><rect y={60} width={130} height={11} rx={5} fill="#e6cfbc" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
