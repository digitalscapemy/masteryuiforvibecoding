import React from 'react';
import {f1, H, Rg, Svg, times, useT, Vig, W} from './K401CounterchangeCamels';

/** Moire: dua set garis chevron (puncak khemah) dengan jarak sedikit berbeza saling bergeser. */
const chev = (p: number, off: number, a: number, w: number) => {
  let d = '';
  for (let i = -30; i < H / p + 30; i++) {
    const y = i * p + off, pts: string[] = [];
    for (let k = 0; k <= 10; k++) pts.push(`${k * w - w} ${f1(y + (k % 2 ? 0 : a))}`);
    d += 'M' + pts.join('L');
  }
  return d;
};
export const K402ChevronTentMoire: React.FC = () => {
  const t = useT(), P = 22, Q = 20;
  return (
    <Svg bg="#f6f2ea">
      <defs>
        <clipPath id="tents">{[[960, 470, 380], [1330, 330, 520], [1720, 440, 420]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y}Q${x + w * 0.16} ${y + 270} ${x + w / 2} ${H}H${x - w / 2}Q${x - w * 0.16} ${y + 270} ${x} ${y}Z`} />)}</clipPath>
        <Rg id="red" s={[[0, '#ef4a35'], [0.86, '#d92d20'], [1, '#c02419']]} />
      </defs>
      <circle cx={1330} cy={330} r={226} fill="url(#red)" />
      <g stroke="#15130f" fill="none">
        <path d={chev(P, t * P * 4, 150, 240)} strokeWidth={7} />
      </g>
      <rect width={760} height={H} fill="#f6f2ea" />
      <path d={`M760 0V${H}`} stroke="#15130f" strokeWidth={7} />
      <circle cx={1330} cy={330} r={196} fill="url(#red)" />
      <g clipPath="url(#tents)">
        <rect width={W} height={H} fill="#f6f2ea" />
        <g fill="none" stroke="#15130f"><path d={chev(Q, -t * Q * 6, 210, 240)} strokeWidth={9} /></g>
        <g fill="none" stroke="#f6f2ea"><path d={chev(P, t * P * 5, -190, 240)} strokeWidth={6} /></g>
      </g>
      {[[960, 470, 380], [1330, 330, 520], [1720, 440, 420]].map(([x, y, w], i) => (
        <g key={i} fill="none" stroke="#15130f" strokeWidth={9} strokeLinejoin="round">
          <path d={`M${x} ${y}Q${x + w * 0.16} ${y + 270} ${x + w / 2} ${H}M${x} ${y}Q${x - w * 0.16} ${y + 270} ${x - w / 2} ${H}`} />
          <path d={`M${x} ${y}V${y - 66}`} /><path d={`M${x} ${y - 66}q${22} ${8 + 8 * Math.sin(6.2832 * (3 * t + i * 0.3))} 58 6q-30 ${14} -58 22z`} fill="#d92d20" stroke="none" />
        </g>
      ))}
      <g fill="#15130f">{times(3, (i) => <path key={i} transform={`translate(${140 + i * 74} 930)`} d="M0 40L26 -20L52 40Z" fill={i === 1 ? '#d92d20' : '#15130f'} />)}</g>
      <Vig o={0.1} />
    </Svg>
  );
};
