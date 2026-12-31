import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const [RD, YL, BL, CR, BK] = ['#d8362a', '#f2b81f', '#1f4fa3', '#f3e9d2', '#1b1a1c'];
/** Dua separuh kunci Bauhaus meluncur bertemu, bercantum, berpusing sekali, kemudian berpisah semula. */
export const Y033TwoHalves: React.FC = () => {
  const t = (useT() + 0.36) % 1;
  const j = ss(0.1, 0.32, t) - ss(0.74, 0.94, t), rot = 360 * ss(0.4, 0.66, t), d = 1 - j, hit = pulse(t, 0.31, 0.018);
  const half = (up: boolean, c: string) => <path d={up ? 'M-330 0A150 150 0 0 1 -30 0H-120A60 60 0 0 0 -240 0ZM-40 0V-40H330V0Z' : 'M-330 0A150 150 0 0 0 -30 0H-120A60 60 0 0 1 -240 0ZM-40 0V40H150V130H206V40H250V104H306V40H330V0Z'} fill={c} />;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="n" width="9" height="9" patternUnits="userSpaceOnUse"><rect x="2" y="3" width="1.4" height="1.4" fill="#8a7a5a" opacity="0.3" /><rect x="6" y="7" width="1.2" height="1.2" fill="#fff" opacity="0.5" /></pattern></defs>
        <rect width={W} height={H} fill={CR} />
        {/* susunan geometri */}
        <rect x={0} y={860} width={620} height={220} fill={BK} /><rect x={0} y={860} width={620 * (0.5 + 0.5 * wave(t, 1, 0.1) * 0.6)} height={56} fill={RD} />
        <path d="M0 0H330V330A330 330 0 0 1 0 330Z" fill={BL} opacity={0} />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={70 + i * 46} y={650} width={22} height={170} fill={i % 3 ? BK : RD} transform={`translate(0 ${wave(t, 2, i * 0.09) * 18})`} />)}
        <g transform={`translate(1700 860) rotate(${t * 360})`}><circle r={190} fill={BL} /><path d="M0 -190A190 190 0 0 1 0 190Z" fill={YL} /><circle r={70} fill={CR} /><circle r={26} fill={BK} /></g>
        <g transform={`translate(1770 170) rotate(${-t * 360})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0H130A130 130 0 0 1 0 130Z" fill={[RD, BK, YL, BL][i]} transform={`rotate(${i * 90})`} opacity={i === 1 ? 0.92 : 1} />)}</g>
        <circle cx={1150} cy={500} r={430} fill={YL} /><circle cx={1150} cy={500} r={430 + 26 * hit} fill="none" stroke={BK} strokeWidth={9} />
        <path d={`M1150 70A430 430 0 0 1 1150 930Z`} fill="#e8a50f" opacity={0.55} transform={`rotate(${t * 360} 1150 500)`} />
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU + (t * TAU) / 8; return <path key={i} d={`M${1150 + Math.cos(a) * 456} ${500 + Math.sin(a) * 456}L${1150 + Math.cos(a) * (i % 3 ? 474 : 500)} ${500 + Math.sin(a) * (i % 3 ? 474 : 500)}`} stroke={BK} strokeWidth={i % 3 ? 5 : 11} />; })}
        <path d="M0 500H700M1600 500H1920" stroke={BK} strokeWidth={6} /><path d={`M${-200 + ((t * 2) % 1) * 1100} 500h120`} stroke={RD} strokeWidth={14} />
        {/* kunci */}
        <g transform={`translate(1150 500) rotate(${rot}) scale(${1.02 + 0.05 * hit})`}>
          <g transform={`translate(${-620 * d} ${-190 * d}) rotate(${-70 * d})`}><g transform="translate(12 14)" opacity={0.25}>{half(true, BK)}</g>{half(true, RD)}<rect x={60} y={-28} width={200} height={9} fill={CR} opacity={0.75} /></g>
          <g transform={`translate(${560 * d} ${260 * d}) rotate(${80 * d})`}><g transform="translate(12 14)" opacity={0.25}>{half(false, BK)}</g>{half(false, BL)}<rect x={-20} y={18} width={140} height={9} fill={CR} opacity={0.75} /></g>
          {hit > 0.02 && Array.from({length: 12}, (_, i) => <path key={i} d={`M${120 + 60 * (1 - hit)} 0h${70 * hit}`} stroke={CR} strokeWidth={12} transform={`rotate(${i * 30})`} opacity={hit} />)}
        </g>
        <rect width={W} height={H} fill="url(#n)" />
      </svg>
    </AbsoluteFill>
  );
};
