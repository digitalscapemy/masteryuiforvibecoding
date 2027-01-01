// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** cetakan rak bertindih warna | lapisan warna beralih, lampu bertukar | poster | depan | riso | merah jambu, biru | tepi */
export const U0542RisoRacks: React.FC = () => {
  const t = useT();
  const dx = 26 * wave(t, 1), dy = 14 * wave(t, 1, 0.25), M1 = '#ff4f86', B2 = '#2b4fd0';
  const rk = (x, y, w, h, c, k, ly) => <g key={`${x}${k}`} transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={14} fill={c} /><rect x={16} y={18} width={w - 32} height={h} fill="#f7f0e2" />{A(Math.ceil(h / 66), (i) => { const r = mulberry32(k * 30 + i); const ty = Math.floor(r() * 3); return <g key={i} transform={`translate(24 ${28 + i * 66})`}><rect width={w - 48} height={54} rx={7} fill={c} opacity={ty === 1 ? 0.45 : 0.92} />{ty !== 1 ? A(Math.floor((w - 150) / 18), (j) => <rect key={j} x={14 + j * 18} y={12} width={9} height={30} rx={3} fill="#f7f0e2" />) : <rect x={14} y={20} width={(w - 150) * (0.5 + 0.4 * r())} height={14} rx={7} fill="#f7f0e2" />}{[0, 1, 2].map((j) => <circle key={j} cx={w - 118 + j * 24} cy={27} r={8} fill={wave(t, 2 + ((i + j + k) % 4), i * 0.29 + j * 0.4 + k * 0.17) > 0 ? '#f7f0e2' : 'none'} stroke="#f7f0e2" strokeWidth={3} />)}</g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#f7f0e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="h1" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="7.5" cy="7.5" r="3.4" fill={M1} /></pattern><pattern id="h2" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><circle cx="6.5" cy="6.5" r="2.6" fill={B2} /></pattern><pattern id="gr" width="80" height="80" patternUnits="userSpaceOnUse">{A(40, (i) => <circle key={i} cx={(i * 31) % 80} cy={(i * 47) % 80} r={1 + (i % 3) * 0.5} fill="#fff" opacity=".55" />)}</pattern></defs>
        <rect width={W} height={H} fill="#f7f0e2" /><circle cx={960 + dx * 2} cy={470 - dy} r={430} fill="url(#h1)" /><circle cx={960 - dx * 2} cy={600 + dy} r={430} fill="url(#h2)" opacity={0.8} />
        <g transform={`translate(${dx} ${dy})`} opacity={0.88}>{rk(70, 220, 330, 1000, M1, 1)}{rk(620, 90, 330, 1100, M1, 2)}{rk(1180, 300, 330, 1000, M1, 3)}{rk(1700, 150, 330, 1000, M1, 4)}</g>
        <g transform={`translate(${-dx} ${-dy})`} opacity={0.78}>{rk(330, 380, 330, 1000, B2, 5)}{rk(900, 240, 330, 1000, B2, 6)}{rk(1440, 470, 330, 1000, B2, 7)}{rk(-130, 560, 330, 1000, B2, 8)}</g><rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
