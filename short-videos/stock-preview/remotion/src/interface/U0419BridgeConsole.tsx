// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** konsol kapal dengan sonar bulat | sapuan sonar, ombak di tingkap | anjungan kapal | depan | garis tebal retro | hijau, navy | atas */
export const U0419BridgeConsole: React.FC = () => {
  const t = useT();
  const rl = wave(t, 1) * 2.2, sw = 360 * t * 2;
  const wv = (y, a, n, p) => 'M-100 ' + y + A(36, (i) => `L${-100 + i * 62} ${(y + a * Math.sin(TAU * (i / n + t * p))).toFixed(1)}`).join('') + 'V900H-100Z';
  return (
    <AbsoluteFill style={{background: '#0f2747'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#f2a65a,#f7cf8b,#fbe8bd" /><RG id="sn" c="#1e7d5c,#0e4a3c,#08302a" /><clipPath id="wn"><path d="M60 90H640V470H40ZM680 90H1240V470H680ZM1280 90H1860L1880 470H1280Z" /></clipPath><clipPath id="sc"><circle cx={960} cy={790} r={190} /></clipPath></defs>
        <rect width={W} height={H} fill="#16345c" /><g clipPath="url(#wn)"><rect width={W} height={500} fill="url(#sk)" /><g transform={`rotate(${rl} 960 360)`}><circle cx={1480} cy={250} r={64} fill="#fff6d8" />{A(3, (i) => <path key={i} d={`M${220 + i * 560 + 40 * wave(t, 1, i / 3)} ${180 + i * 22}h150a26 26 0 0 0 -30 -34a42 42 0 0 0 -78 4a30 30 0 0 0 -42 30Z`} fill="#fff6e0" stroke="#0b1c33" strokeWidth={6} />)}<path d={wv(330, 16, 9, 1)} fill="#3b86a8" stroke="#0b1c33" strokeWidth={7} /><path d={wv(376, 22, 12, -1)} fill="#256a91" stroke="#0b1c33" strokeWidth={7} /><path d={wv(426, 26, 7, 1)} fill="#184d75" stroke="#0b1c33" strokeWidth={7} /></g></g>
        <path d="M60 90H640V470H40ZM680 90H1240V470H680ZM1280 90H1860L1880 470H1280Z" fill="none" stroke="#0b1c33" strokeWidth={16} strokeLinejoin="round" /><path d="M110 130L300 130L150 430M1330 120L1450 120L1340 380" fill="none" stroke="#fff" strokeWidth={10} opacity={0.25} />
        <path d="M-10 560L180 510H1740L1930 560V1090H-10Z" fill="#d9e2dc" stroke="#0b1c33" strokeWidth={12} /><path d="M-10 640L170 590H1750L1930 640V1090H-10Z" fill="#9fb8b4" stroke="#0b1c33" strokeWidth={10} />
        <circle cx={960} cy={790} r={224} fill="#f0b23e" stroke="#0b1c33" strokeWidth={12} />{A(12, (i) => <circle key={i} cx={960 + 207 * Math.cos(i * TAU / 12)} cy={790 + 207 * Math.sin(i * TAU / 12)} r={7} fill="#0b1c33" />)}<circle cx={960} cy={790} r={190} fill="url(#sn)" stroke="#0b1c33" strokeWidth={10} />
        <g clipPath="url(#sc)" stroke="#59e0a3"><g fill="none" strokeWidth={4} opacity={0.6}>{[50, 100, 150].map((r) => <circle key={r} cx={960} cy={790} r={r} />)}<path d="M770 790H1150M960 600V980" /></g>{A(16, (i) => <path key={i} d="M960 790L960 590A200 200 0 0 1 978 590.8Z" fill="#59e0a3" stroke="none" opacity={0.55 * (1 - i / 16)} transform={`rotate(${sw - i * 5} 960 790)`} />)}
          {[[60, 95], [130, 140], [215, 70], [300, 150], [340, 110]].map(([a, r], i) => { const o = Math.exp(-3 * fr((sw - a) / 360)); return <g key={i} stroke="none"><circle cx={960 + r * Math.sin(a * TAU / 360)} cy={790 - r * Math.cos(a * TAU / 360)} r={11} fill="#eafff3" opacity={0.15 + 0.85 * o} /></g>; })}</g>
        {[[330, 800], [1590, 800]].map(([x, y], j) => <g key={j}><circle cx={x} cy={y} r={120} fill="#fff6e0" stroke="#0b1c33" strokeWidth={10} />{A(9, (i) => <path key={i} d={`M${x} ${y - 104}v22`} stroke="#0b1c33" strokeWidth={6} transform={`rotate(${-120 + i * 30} ${x} ${y})`} />)}<path d={`M${x} ${y - 84}L${x + 11} ${y}H${x - 11}Z`} fill="#e2533b" stroke="#0b1c33" strokeWidth={5} transform={`rotate(${60 * wave(t, j + 1, j * 0.3)} ${x} ${y})`} /><circle cx={x} cy={y} r={15} fill="#0b1c33" /></g>)}
        {[0, 1, 2].map((i) => <g key={i}>{[540, 1266].map((x0) => { const v = 0.5 + 0.4 * wave(t, 1 + (i % 2), i * 0.3 + x0 / 1000); return <g key={x0}><rect x={x0 + i * 50} y={690} width={16} height={200} rx={8} fill="#0b1c33" /><rect x={x0 - 12 + i * 50} y={690 + 170 * v} width={40} height={30} rx={8} fill={['#e2533b', '#f0b23e', '#3b86a8'][i]} stroke="#0b1c33" strokeWidth={6} /></g>; })}</g>)}
        {A(9, (i) => <circle key={i} cx={100 + i * 215} cy={1020} r={20} fill={wave(t, 2, i / 9) > 0 ? '#f0b23e' : '#e2533b'} stroke="#0b1c33" strokeWidth={6} />)}
      </svg>
    </AbsoluteFill>
  );
};
