import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, S} from './kit1720';

/** Retro 70an: lima jalur tebal melengkung mengalir dari langit, membelit roda dan jadi jalan. */
const CO = ['#5a2a1a', '#a63d1e', '#e0632a', '#f2a23a', '#f7d488'];
export const P0959SeventiesStripes: React.FC = () => {
  const t = useT(), w = 46;
  return <S bg="#fbeed2">
    <circle cx={1500} cy={330} r={205} fill="#f2a23a" /><circle cx={1500} cy={330} r={160} fill="#f7d488" /><circle cx={1500} cy={330} r={113} fill="#e0632a" /><circle cx={1500} cy={330} r={62 + 7 * wave(t, 2)} fill="#a63d1e" />
    {/* pelangi jalur */}{arr(5, (i) => { const r = 560 - i * w; return <path key={i} d={`M-40 ${430 + i * w}H520A${r} ${r} 0 0 1 ${520 + r} ${430 + 560}`} stroke={CO[i]} strokeWidth={w + 1} fill="none" />; })}
    {arr(5, (i) => { const r = 560 - i * w; return <path key={'f' + i} d={`M-40 ${430 + i * w}H520A${r} ${r} 0 0 1 ${520 + r} ${430 + 560}`} stroke="#fff6e2" strokeWidth={7} strokeDasharray="90 150" strokeDashoffset={-t * 240 * (3 + i)} fill="none" opacity={0.6} strokeLinecap="round" />; })}
    {arr(5, (i) => <rect key={'r' + i} y={918 + i * 34} width={1920} height={35} fill={CO[i]} />)}{arr(5, (i) => <path key={'d' + i} d={`M-240 ${935 + i * 34}H2000`} stroke="#fff6e2" strokeWidth={5} strokeDasharray="110 210" strokeDashoffset={t * 320 * (3 + i)} opacity={0.6} strokeLinecap="round" />)}
    <Bike x={1130} y={918 + 2 * wave(t, 6)} s={2.15} kind="road" noWheel k={t * 360 * 3} c={{f: '#2b1a14', tire: '#2b1a14', rim: '#fbeed2', sp: '#2b1a14', seat: '#a63d1e', bar: '#2b1a14', metal: '#7a4a34'}} back={<g>{[-119, 127].map((x) => <g key={x} transform={`translate(${x} 0)`}><circle r={100} fill="#2b1a14" />{arr(5, (i) => <circle key={i} r={93 - i * 15} fill={CO[4 - i]} />)}<circle r={20} fill="#fbeed2" /><g transform={`rotate(${t * 360 * 4})`}>{arr(6, (i) => <path key={i} d="M0 -22V-91" stroke="#2b1a14" strokeWidth={4} transform={`rotate(${i * 60})`} />)}</g><circle r={8} fill="#2b1a14" /></g>)}</g>} />
    {[[250, 210], [470, 130], [120, 340]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 360 * (i % 2 ? -1 : 1)}) scale(${1 - i * 0.16})`}>{arr(8, (k) => <ellipse key={k} cy={-48} rx={21} ry={36} fill={CO[1 + i]} transform={`rotate(${k * 45})`} />)}<circle r={24} fill={CO[(i + 3) % 5]} /></g>)}
  </S>;
};
