import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Kraf kapas dan kertas: basikal tayar gemuk melalui laluan perlumbaan bersalji. */
const puff = (r: () => number, x: number, y: number, s: number, c: string, k: React.Key) => <g key={k}>{arr(6, (j) => <circle key={j} cx={x + (j - 2.5) * s * 0.55} cy={y - (j % 2) * s * 0.3 - r() * s * 0.2} r={s * (0.5 + r() * 0.3)} fill={c} />)}</g>;
export const P0897FatBikeSnow: React.FC = () => {
  const t = useT(), P = 2400, sp = '#ff7a3d', K = P * 3 / (116 * 1.34 * TAU);
  return <S bg="#bfe0f2">
    <defs><G id="s" s={[[0, '#7fb9e0'], [0.7, '#dcf0f9'], [1, '#ffffff']]} /><G id="h" s={[[0, '#ffffff'], [1, '#cfe3f0']]} /><G id="sh" s={[[0, '#9dc3dc', 0.5], [1, '#9dc3dc', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={1480} cy={230} r={92} fill="#fff6d8" /><circle cx={1480} cy={230} r={130} fill="#fff6d8" opacity={0.35} />
    {rnd(4, 5, (r, i) => puff(r, mod(i / 5 + t) * 2600 - 340, 130 + (i % 3) * 90, 74, '#ffffff', i))}
    <g transform={`translate(${-mod(t) * P} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * P} 0)`}>{arr(8, (i) => <g key={i}><path d={`M${i * 300} 690L${i * 300 + 170} ${360 + (i % 3) * 50}L${i * 300 + 350} 690Z`} fill={i % 2 ? '#8fb7d3' : '#a6c9e0'} /><path d={`M${i * 300 + 170} ${360 + (i % 3) * 50}L${i * 300 + 226} ${462 + (i % 3) * 42}l-34 -10l-22 26l-26 -26l-32 14z`} fill="#fff" /></g>)}</g>)}</g>
    <g transform={`translate(${-mod(t * 2) * P} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * P} 0)`}><path d="M0 700C400 640 800 720 1200 690S2000 640 2400 700V900H0Z" fill="url(#h)" />{rnd(6, 13, (r, i) => { const x = i * 184 + r() * 60, h = 150 + r() * 110; return <g key={i}><rect x={x - 8} y={690} width={16} height={34} fill="#8a6a52" />{arr(3, (k) => <g key={k}><path d={`M${x} ${690 - h + k * h * 0.26}l${34 + k * 18} ${h * 0.42}h${-68 - k * 36}z`} fill={['#4f8f86', '#3f7d78', '#35706d'][k]} /><path d={`M${x - 30 - k * 16} ${690 - h + k * h * 0.26 + h * 0.4}q${14 + k * 8} -26 ${30 + k * 16} 0t${30 + k * 16} 0q-10 16 -${30 + k * 16} 10t-${30 + k * 16} -10z`} fill="#fff" /></g>)}</g>; })}</g>)}</g>
    <g transform={`translate(${-mod(t * 3) * P} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * P} 0)`}><path d="M0 838C500 800 900 860 1200 836S2000 806 2400 838V1100H0Z" fill="#f7fcff" />
      {arr(6, (i) => <g key={i} transform={`translate(${200 + i * 400} 842)`}><rect x={-7} y={-250} width={14} height={256} fill="#8a6a52" /><path d={`M7 -246q${40} ${-12 + 10 * wave(t, 6, i * 0.2)} 92 ${6 * wave(t, 6, i * 0.2 + 0.2)}v58q-50 ${12 - 8 * wave(t, 6, i * 0.2)} -92 2z`} fill={i % 2 ? '#2f6ea5' : sp} /><path d="M-30 6Q0 -18 30 6Z" fill="#fff" /></g>)}</g>)}</g>
    <path d="M-20 880H1940V960H-20Z" fill="#dcebf5" /><g transform={`translate(${-mod(t * 3) * P} 0)`}>{arr(100, (i) => <path key={i} d={`M${i * 48} 890l20 22l-20 22`} stroke="#b4cfe1" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
    <ellipse cx={900} cy={910} rx={340} ry={18} fill="#8fb3cb" opacity={0.6} /><Bike x={900} y={906 + 3 * wave(t, 9)} s={1.34} kind="mtb" a={t * 360 * Math.round(K)} k={t * 360 * 4} n={14} rot={0.8 * wave(t, 3)} deep={16} c={{f: sp, f2: '#2b3a4a', tire: '#33414f', rim: '#ffffff', sp: '#7f93a5', seat: '#2b3a4a', bar: '#2b3a4a', metal: '#9fb0be'}} kids={<>{[[-126, 0], [196, 0]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={104} fill="none" stroke="#33414f" strokeWidth={30} /><g transform={`rotate(${t * 360 * Math.round(K)} ${x} ${y})`}>{arr(24, (j) => <rect key={j} x={x - 6} y={y - 123} width={12} height={12} rx={3} fill="#4d5e6e" transform={`rotate(${j * 15} ${x} ${y})`} />)}</g></g>)}</>} />
    {rnd(9, 24, (r, i) => { const q = mod(t * (9 + (i % 4)) + r()); return <circle key={i} cx={640 - q * 320} cy={880 - Math.sin(Math.PI * q) * (40 + r() * 130)} r={(8 + r() * 16) * (1 - q * 0.6)} fill="#fff" opacity={1 - q} />; })}
    <path d={C(arr(20, (i) => [i * 104 - 20, 1000 + 12 * Math.sin(i * 1.4)] as P2)) + 'V1100H-20Z'} fill="#ffffff" /><path d={C(arr(20, (i) => [i * 104 - 20, 1000 + 12 * Math.sin(i * 1.4)] as P2)) + 'V1040H-20Z'} fill="url(#sh)" opacity={0.5} />
    {rnd(33, 110, (r, i) => { const q = mod(r() + t * (1 + (i % 3))), s = 4 + r() * 9; return <circle key={i} cx={mod(r() - t * (1 + (i % 2))) * 2000 - 40} cy={q * 1120 - 20} r={s} fill="#fff" opacity={0.9} />; })}
  </S>;
};
