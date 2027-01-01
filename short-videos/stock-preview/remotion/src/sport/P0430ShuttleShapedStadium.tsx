import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, mix, rnd, arr, F, shuttleGeo, Svg, LG, RG} from './bm';

export const P0430ShuttleShapedStadium: React.FC = () => {
  const t = useT(), g = shuttleGeo(0.5, t * TAU / 16), CX = 1230, CY = 640, sc = 6.2;
  const car = (i: number) => { const d = i % 2 ? 1 : -1, x = mod(i / 7 + t * (1 + (i % 2)) * d) * 2200 - 140; return <g key={i} transform={`translate(${F(x)} ${d > 0 ? 808 : 786}) scale(${d} 1)`}><path d="M-34 0V-14L-20 -18L-10 -30H14L26 -16L36 -12V0Z" fill={['#e8b64a', '#6c7fc4', '#d8dcf0', '#c05a6a'][i % 4]} /><circle cx={-19} r={7} fill="#0a0f26" /><circle cx={21} r={7} fill="#0a0f26" /><path d="M36 -8L150 -22V12Z" fill="#fff0b8" opacity={0.22} /></g>; };
  const body = (
    <g transform={`translate(${CX} ${CY}) rotate(90) scale(${sc})`}>
      {g.fe.map((f) => <g key={f.i}><path d={f.d} fill={mix(mix('#2b3f8f', '#ffce73', 0.15 + 0.85 * (0.5 + 0.5 * wave(t, 2, (f.i + t) / 16)) * (0.35 + 0.65 * f.lum)), '#101a4a', f.z < 0 ? 0.55 : 0)} stroke="#0c1440" strokeWidth={0.5} /><path d={`M${F(f.sh[0])} ${F(f.sh[1])}L${F(f.sh[2])} ${F(f.sh[3])}`} stroke={f.z < 0 ? '#3a4a90' : '#ffe9b8'} strokeWidth={0.9} /></g>)}
      <path d={g.r1.front + g.r2.front} stroke="#ffe9b8" strokeWidth={1.4} fill="none" />
      <path d={g.cork} fill="#e7e2f2" /><path d={g.band} fill="#ffc24a" /><path d={`M4 -13V13M8 -13V13M12 -13V13M16 -12V12`} stroke="#8f8ab8" strokeWidth={0.6} />
      {arr(9, (i) => <rect key={i} x={14} y={-11 + i * 2.5} width={4} height={1.4} fill="#ffd98a" />)}
    </g>);
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#070b26'], [0.55, '#1c2766'], [1, '#5a4f9a']]} /><LG id="w" s={[[0, '#2a3478'], [1, '#090e2c']]} /><RG id="h" s={[[0, '#ffd27a', 0.4], [1, '#ffd27a', 0]]} /><clipPath id="up"><rect width={W} height={760} /></clipPath><clipPath id="wa"><rect y={830} width={W} height={250} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#s)" />{arr(80, (i) => { const q = rnd(i + 9); return <circle key={i} cx={q() * W} cy={q() * 620} r={0.8 + q() * 1.9} fill="#fff" opacity={0.5 + 0.35 * wave(t, 1 + (i % 3), q())} />; })}
      <path d={'M0 760' + arr(33, (i) => { const q = rnd(i + 50), h = 60 + q() * 190; return `V${F(760 - h)}H${(i + 1) * 60}`; }).join('') + 'V760Z'} fill="#141c4e" />{arr(150, (i) => { const q = rnd(i + 200), k = Math.floor(q() * 32), h = 60 + rnd(k + 50)() * 190; return <rect key={i} x={k * 60 + 10 + Math.floor(q() * 4) * 11} y={748 - Math.floor(q() * (h - 24) / 16) * 16} width={6} height={8} fill="#ffd98a" opacity={0.35 + 0.35 * (q() > 0.8 ? wave(t, 1, q()) : 0.4)} />; })}
      <circle cx={CX} cy={430} r={760} fill="url(#h)" /><g clipPath="url(#up)">{body}</g>
      <path d="M980 760Q1230 700 1480 760Z" fill="#2c3880" /><path d={arr(13, (i) => `M${1010 + i * 36} 760v-${18 + Math.round(Math.sin((i / 12) * Math.PI) * 12)}`).join('')} stroke="#ffd98a" strokeWidth={6} />
      <rect y={758} width={W} height={74} fill="#1b2358" /><path d={`M0 797H${W}`} stroke="#ffe9b8" strokeWidth={3} strokeDasharray="36 44" opacity={0.6} />{arr(7, car)}<rect y={826} width={W} height={10} fill="#3a4690" />
      <rect y={836} width={W} height={244} fill="url(#w)" /><g clipPath="url(#wa)" opacity={0.34}><g transform="translate(0 1560) scale(1 -1)">{body}</g></g>
      {arr(26, (i) => { const q = rnd(i + 400), y = 850 + i * 9, l = 120 + q() * 380; return <path key={i} d={`M${F(q() * 2000 - 200 + 40 * wave(t, 1, q()))} ${y}h${F(l)}`} stroke={i % 3 ? '#0d1338' : '#ffd27a'} strokeWidth={2 + i * 0.16} opacity={i % 3 ? 0.55 : 0.3} strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
