import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, mix, RG, Svg} from './N0401Kit';

/** Art deco: matahari dan bulan mengorbit melalui gerbang simetri; langit dalam gerbang bertukar ikut siapa di puncak. */
const fan = (cx: number, cy: number, r1: number, r2: number, n: number, a0: number, a1: number) => Array.from({length: n}, (_, i) => { const a = a0 + ((a1 - a0) * (i + 0.5)) / n; return `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}`; }).join('');
export const N0430SunMoonGate: React.FC = () => {
  const t = useT(), a = TAU * t, d = 0.5 + 0.5 * Math.cos(a), CX = 960, CY = 640, R = 330, sx = CX + R * Math.sin(a) * 0.9, sy = CY - R * Math.cos(a), mx = CX - R * Math.sin(a) * 0.9, my = CY + R * Math.cos(a);
  return (
    <Svg bg="#0f2747">
      <defs><LG i="sk" s={[mix('#0a1230', '#1f6fa8', d), mix('#26306e', '#f4b56a', d)]} /><LG i="cu" s={['#f7cfa0', '#c9783c@0.5', '#8a4a20']} /><LG i="cu2" s={['#8a4a20', '#f0b47c@0.5', '#8a4a20']} v={[0, 0, 1, 0]} /><RG i="su" s={['#fff9dc', '#ffd873@0.6', '#f0a13c']} /><RG i="sg" s={['#ffe29a/0.8', '#ffe29a/0']} /><RG i="mg" s={['#cfe0ff/0.6', '#cfe0ff/0']} /><LG i="wa" s={['#173a63', '#0a1c38']} /><clipPath id="ar"><path d="M600 900V470A360 360 0 0 1 1320 470V900Z" /></clipPath><LG i="ma" s={['#e9e0d2', '#a99c8c']} /></defs>
      <rect width={1920} height={1080} fill="url(#wa)" />
      <path d={fan(960, 470, 470, 1500, 72, -Math.PI, 0)} stroke="#c9783c" strokeWidth={4} opacity={0.5} /><path d={fan(960, 470, 470, 820, 36, -Math.PI, 0)} stroke="#f0b47c" strokeWidth={9} opacity={0.6} />
      <g clipPath="url(#ar)"><rect x={590} y={100} width={740} height={810} fill="url(#sk)" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={620 + ((i * 151) % 680)} cy={130 + ((i * 83) % 460)} r={2.5 + (i % 3)} fill="#fff" opacity={(1 - d) * (0.6 + 0.4 * wave(t, 3, i * 0.13))} />)}
        {[200, 270, 340].map((r) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#f7cfa0" strokeWidth={3} opacity={0.3} />)}
        <circle cx={sx} cy={sy} r={280} fill="url(#sg)" /><g transform={`translate(${sx} ${sy}) rotate(${-90 * t * 4})`}>{Array.from({length: 16}, (_, i) => <path key={i} d="M-13 -112L0 -170L13 -112Z" fill="#ffd873" transform={`rotate(${i * 22.5})`} />)}</g><circle cx={sx} cy={sy} r={100} fill="url(#su)" />
        <circle cx={mx} cy={my} r={230} fill="url(#mg)" /><circle cx={mx} cy={my} r={92} fill="#e6edfb" /><path d={`M${mx - 20} ${my - 90}A92 92 0 1 0 ${mx - 20} ${my + 90}A118 118 0 0 1 ${mx - 20} ${my - 90}Z`} fill="#9fb2dc" />{[[30, -30, 15], [46, 24, 10], [6, 40, 13]].map(([x, y, r]) => <circle key={x} cx={mx + x} cy={my + y} r={r} fill="#bccaea" />)}
        <path d={`M600 780Q780 ${742 + 8 * wave(t, 2)} 960 780T1320 780V910H600Z`} fill={mix('#14265a', '#2f88a8', d)} /><path d={`M600 830Q780 ${800 + 8 * wave(t, 2, 0.4)} 960 830T1320 830V910H600Z`} fill={mix('#0d1a42', '#1f6a8c', d)} />{[0, 1, 2, 3].map((i) => <rect key={i} x={CX - 80 + i * 12} y={796 + i * 24} width={160 - i * 24} height={7} rx={4} fill={mix('#cfe0ff', '#fff0b8', d)} opacity={0.75} />)}</g>
      {/* gerbang bertingkat */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${600 - i * 46} 900V470A${360 + i * 46} ${360 + i * 46} 0 0 1 ${1320 + i * 46} 470V900`} fill="none" stroke={i === 1 ? '#0f2747' : 'url(#cu2)'} strokeWidth={i === 1 ? 22 : 34} />)}
      <path d="M900 60L960 0L1020 60L1000 150H920Z" fill="url(#cu)" /><path d="M930 70L960 38L990 70L980 130H940Z" fill="#0f2747" />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * 560} 0)`}><path d="M-74 900V300H74V900Z" fill="url(#cu2)" /><path d="M-50 880V330H-26V880ZM-12 880V330H12V880ZM26 880V330H50V880Z" fill="#0f2747" opacity={0.75} /><path d="M-96 300H96V262H-96ZM-74 262H74V232H-74ZM-46 232H46V200H-46ZM-20 200H20V150H-20Z" fill="url(#cu)" /><circle cy={130} r={26} fill={s < 0 ? '#ffd873' : '#e6edfb'} /></g>)}
      {[-1, 1].map((s) => [690, 790, 880].map((x, i) => <rect key={`${s}${x}`} x={960 + s * x - 30} y={420 + i * 130} width={60} height={600} fill={i % 2 ? '#1b4270' : '#14335a'} stroke="#c9783c" strokeWidth={4} />))}
      <path d="M0 900H1920V1080H0Z" fill="url(#ma)" /><path d="M0 900H1920V916H0Z" fill="url(#cu)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${960 + (i - 7) * 90} 916L${960 + (i - 7) * 290} 1080`} stroke="#8a4a20" strokeWidth={4} opacity={0.6} />)}<path d="M0 980H1920" stroke="#8a4a20" strokeWidth={4} opacity={0.5} /><path d="M640 916H1280L1480 1080H440Z" fill={mix('#9fb2dc', '#ffe29a', d)} opacity={0.35 + 0 * fr(t)} />
    </Svg>
  );
};
