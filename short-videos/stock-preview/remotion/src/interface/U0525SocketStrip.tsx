// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };

/** jalur kuasa rak dengan palam | denyut tenaga naik, palam menyala | belakang rak | depan dekat | ilustrasi garis tebal | kuning, arang | kanan */
export const U0525SocketStrip: React.FC = () => {
  const t = useT();
  const N = 5, yy = (i) => 850 - i * 190, g = (i) => pulse(fr(t * 2), fr(0.14 + i * 0.16), 0.08), K2 = '#22252b';
  return (
    <AbsoluteFill style={{background: '#ffc62b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="st" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="30" height="60" fill="#f7b50f" /></pattern></defs>
        <rect width={W} height={H} fill="#ffc62b" /><rect width={W} height={H} fill="url(#st)" opacity={0.45} />
        <g stroke={K2} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"><path d="M640 -20H900V1100H640Z" fill="#4b515c" /><path d="M640 -20H690V1100H640Z" fill="#6a7280" stroke="none" /><path d="M640 -20H900V1100H640Z" fill="none" />
        <path d="M770 1100V-20" stroke={K2} strokeWidth={34} /><path d="M770 1100V-20" stroke="#2f343c" strokeWidth={14} />{A(4, (k) => <path key={k} d="M770 1100V-20" stroke="#ffe27a" strokeWidth={14} strokeDasharray="130 2400" strokeDashoffset={132 - 1400 * fr(t * 2) + k * 12} opacity={k ? 0.25 : 1} />)}
        {A(N, (i) => { const y = yy(i), q = g(i), sw = 5 * wave(t, 1, i * 0.2); return <g key={i}><rect x={676} y={y - 72} width={188} height={144} rx={30} fill={col('#f3f4f6', '#fff3b8', q)} />{i !== 2 ? <><path d={`M1130 ${y}C1240 ${y} 1260 ${y + 60 + sw} 1370 ${y + 60 + sw}S1560 ${y + 20} 1960 ${y + 50 + sw}`} stroke={K2} strokeWidth={46} fill="none" /><path d={`M1130 ${y}C1240 ${y} 1260 ${y + 60 + sw} 1370 ${y + 60 + sw}S1560 ${y + 20} 1960 ${y + 50 + sw}`} stroke={['#e8503f', '#3f8fe0', '', '#37b07c', '#e8503f'][i]} strokeWidth={26} fill="none" /><path d={`M1130 ${y}C1240 ${y} 1260 ${y + 60 + sw} 1370 ${y + 60 + sw}S1560 ${y + 20} 1960 ${y + 50 + sw}`} stroke="#fff6c8" strokeWidth={12} fill="none" pathLength={100} strokeDasharray="12 200" strokeDashoffset={14 - 128 * fr(t * 2 - 0.14 - i * 0.16)} />
            <path d={`M780 ${y - 62}H960Q1010 ${y - 62} 1030 ${y - 34}L1130 ${y - 24}V${y + 24}L1030 ${y + 34}Q1010 ${y + 62} 960 ${y + 62}H780Z`} fill={K2} /><path d={`M800 ${y - 44}H956Q990 ${y - 44} 1004 ${y - 26}`} stroke="#6a7280" strokeWidth={9} fill="none" />{[0, 1, 2].map((j) => <path key={j} d={`M${1048 + j * 24} ${y - 20}v40`} stroke="#6a7280" strokeWidth={7} />)}<path d={`M884 ${y - 30}l-30 36h22l-10 30l34 -40h-22Z`} fill={col('#6a7280', '#ffd93d', q)} stroke="none" /></> : <><path d={`M716 ${y - 34}v68M824 ${y - 34}v68`} strokeWidth={20} /><path d={`M756 ${y + 24}h28`} strokeWidth={20} /></>}
            <circle cx={664} cy={y} r={0} />{i !== 2 && [0, 1, 2].map((j) => <path key={j} d={`M${640 - 24 - 34 * q} ${y - 40 + j * 40}h${-36 * q}`} stroke="#fff" strokeWidth={12} opacity={q} />)}</g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
