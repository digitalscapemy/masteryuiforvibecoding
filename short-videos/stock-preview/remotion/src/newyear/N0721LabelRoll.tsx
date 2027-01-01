import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const C = ['#e8553a', '#2a6fb0', '#e8553a', '#2a6fb0'];
/** Gulungan label pelekat berputar mengeluarkan pelekat bertanda 2028, riso. */
export const N0721LabelRoll: React.FC = () => {
  const t = useT();
  const off = 800 + 1600 * ss(0.3, 0.9, t), R = 250;
  return (
    <AbsoluteFill style={{background: '#f3e3c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={7} cy={7} r={3.6} fill="#e8553a" /></pattern><pattern id="k" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><circle cx={6} cy={6} r={3.2} fill="#2a6fb0" /></pattern></defs>
<rect width={W} height={H} fill="#f3e3c6" /><rect y={790} width={W} height={290} fill="#2a6fb0" /><rect y={790} width={W} height={290} fill="url(#h)" opacity={0.25} /><circle cx={1500} cy={280} r={230} fill="url(#h)" opacity={0.5} />{[[1180, 200], [1740, 560], [960, 130]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 30})`}><path d="M0 -46L13 -13L46 0L13 13L0 46L-13 13L-46 0L-13 -13Z" fill={i % 2 ? '#e8553a' : '#2a6fb0'} /></g>)}
<g transform="translate(-50 70) scale(0.91)"><path d={`M2200 820H330A${R + 30} ${R + 30} 0 0 1 90 560`} fill="none" stroke="#173f68" strokeWidth={10} opacity={0.5} transform="translate(8 12)" />
<g transform="translate(330 560)"><circle r={R + 6} fill="#173f68" opacity={0.5} cx={14} cy={14} /><circle r={R} fill="#fff8ea" /><g transform={`rotate(${(-off / (TAU * R)) * 360 * (TAU * R / 1600) * 1})`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} r={R - 14 - i * 17} fill="none" stroke="#c9b48c" strokeWidth={4} strokeDasharray={`${90 + i * 20} ${26 + i * 6}`} />)}<path d={`M0 ${-R}V${-R + 110}`} stroke="#e8553a" strokeWidth={11} /><circle r={R} fill="url(#k)" opacity={0.18} /></g><circle r={112} fill="#d9a860" /><circle r={112} fill="url(#h)" opacity={0.5} /><circle r={76} fill="#f3e3c6" /><g transform={`rotate(${-t * 360})`}><path d="M-76 0H76M0 -76V76" stroke="#2a6fb0" strokeWidth={17} /></g><circle r={30} fill="#2a6fb0" /></g>
<g transform="translate(0 0)"><clipPath id="c"><rect x={330} y={300} width={1900} height={530} /></clipPath><path d={`M330 ${560 + R}H2200V840H330Z`} fill="#fff8ea" /><path d={`M330 840H2200`} stroke="#173f68" strokeWidth={7} /></g>
{Array.from({length: 8}, (_, k) => { const x = md(k * 400 + 90 + off, 3200) - 440, n = k % 4, ap = cl((x - 300) / 180); return x > 250 && x < 2000 && <g key={k} transform={`translate(${x} 812) scale(1 ${0.2 + 0.8 * ss(0, 1, ap)}) skewX(${(1 - ap) * -20})`}><path d="M-8 0H352L340 16H4Z" fill="#173f68" opacity={0.35} /><rect x={8} y={-420} width={330} height={420} rx={46} fill="#173f68" opacity={0.35} transform="translate(12 6)" /><rect x={8} y={-424} width={330} height={424} rx={46} fill={C[n]} /><rect x={8} y={-424} width={330} height={424} rx={46} fill={n % 2 ? 'url(#h)' : 'url(#k)'} opacity={0.3} /><rect x={32} y={-400} width={282} height={376} rx={32} fill="none" stroke="#fff8ea" strokeWidth={8} strokeDasharray="20 12" /><g transform="translate(85 -350) scale(1.76 1.72)"><path d={BF[YR[n]]} fillRule="evenodd" fill="#fff8ea" /></g></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
