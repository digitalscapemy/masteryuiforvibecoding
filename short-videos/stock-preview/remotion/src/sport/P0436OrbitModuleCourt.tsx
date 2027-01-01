import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, Shuttle, Racket, Svg, LG, RG} from './bm';

export const P0436OrbitModuleCourt: React.FC = () => {
  const t = useT(), T = t * TAU;
  const ring = (r: number, w: number) => `M${960 - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0ZM${960 - r + w} 540a${r - w} ${r - w} 0 1 1 ${2 * (r - w)} 0a${r - w} ${r - w} 0 1 1 ${-2 * (r - w)} 0Z`;
  return (
    <AbsoluteFill><Svg bg="#e9eff6">
      <defs><RG id="w" r={0.7} s={[[0, '#ffffff'], [0.55, '#dfe7f0'], [1, '#8fa0b6']]} /><RG id="e" cx={0.35} cy={0.3} r={0.85} s={[[0, '#a8ecff'], [0.35, '#2f8fe0'], [0.75, '#0f3f8f'], [1, '#04143a']]} /><RG id="at" s={[[0.86, '#7fd8ff', 0], [0.9, '#9be6ff', 0.6], [1, '#7fd8ff', 0]]} /><clipPath id="win"><circle cx={620} cy={520} r={350} /></clipPath><clipPath id="ea"><circle cx={760} cy={800} r={430} /></clipPath><LG id="p" s={[[0, '#f7fafd'], [1, '#c3cfdd']]} /><LG id="gl" x2={1} y2={1} s={[[0, '#fff', 0.35], [0.5, '#fff', 0], [1, '#fff', 0.12]]} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{arr(12, (i) => <path key={i} d={`M${620 + Math.cos((i / 12) * TAU) * 420} ${520 + Math.sin((i / 12) * TAU) * 420}L${620 + Math.cos((i / 12) * TAU) * 1700} ${520 + Math.sin((i / 12) * TAU) * 1700}`} stroke="#9fb0c4" strokeWidth={5} />)}{[520, 720, 980, 1260].map((r, i) => <circle key={r} cx={620} cy={520} r={r} fill="none" stroke="#b3c1d2" strokeWidth={i % 2 ? 4 : 22} opacity={0.6} />)}
      {arr(12, (i) => { const a = ((i + 0.5) / 12) * TAU, r = 620; return <g key={i} transform={`translate(${620 + Math.cos(a) * r} ${520 + Math.sin(a) * r}) rotate(${(a * 360) / TAU + 90})`}><rect x={-70} y={-34} width={140} height={68} rx={12} fill="url(#p)" stroke="#9fb0c4" strokeWidth={3} /><circle cx={-42} r={9} fill={wave(t, 2, i / 12) > 0 ? '#38d6a0' : '#8fb0a8'} /><rect x={-20} y={-6} width={70} height={12} rx={6} fill="#a9b8ca" /></g>; })}
      <circle cx={620} cy={520} r={398} fill="#7f90a8" /><circle cx={620} cy={520} r={380} fill="#f2f6fa" /><circle cx={620} cy={520} r={352} fill="#02061a" />
      <g clipPath="url(#win)">{arr(70, (i) => { const q = rnd(i + 3); return <circle key={i} cx={270 + mod(q() + t * 0) * 700} cy={170 + q() * 700} r={0.8 + q() * 2} fill="#fff" opacity={0.6 + 0.3 * wave(t, 1 + (i % 2), q())} />; })}<circle cx={760} cy={800} r={480} fill="url(#at)" /><circle cx={760} cy={800} r={430} fill="url(#e)" />
        <g clipPath="url(#ea)">{[0, 1].map((k) => <g key={k} transform={`translate(${(t - k) * 1100} 0)`} opacity={0.75}><path d="M420 560C520 520 600 570 580 640C560 700 640 720 600 780C540 820 480 740 440 700C380 670 360 600 420 560ZM780 620C900 560 1000 600 1040 680C1080 760 980 800 940 860C880 900 860 780 800 760C740 730 720 660 780 620ZM1160 520C1240 500 1300 560 1270 620C1230 660 1150 610 1160 520Z" fill="#3fbf8a" /><path d="M360 640q140 -40 260 10M700 540q160 40 300 -10M820 820q160 -50 300 10M1080 700q120 -30 240 10" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.75} /></g>)}</g><circle cx={620} cy={520} r={352} fill="url(#gl)" /></g>
      {arr(12, (i) => <circle key={i} cx={620 + Math.cos(((i + 0.5) / 12) * TAU) * 366} cy={520 + Math.sin(((i + 0.5) / 12) * TAU) * 366} r={8} fill="#9fb0c4" />)}
      <path d="M1180 900L1920 760V1080H1040Z" fill="#2f7fd6" /><path d="M1230 920L1920 790M1120 1010L1920 850M1400 868L1290 1080M1640 822L1580 1080" stroke="#fff" strokeWidth={9} /><path d={arr(12, (i) => `M${1090 + i * 76} ${1068 - i * 14}l40 -7`).join('')} stroke="#ffd257" strokeWidth={9} />
      {arr(6, (i) => <circle key={i} cx={1000 + i * 120 + 24 * wave(t, 1, i / 6)} cy={230 + (i % 3) * 130 + 20 * wave(t, 2, i / 5)} r={7 + (i % 3) * 5} fill="#8fd8ff" stroke="#fff" strokeWidth={3} opacity={0.85} />)}
      <Racket x={1120 + 16 * wave(t, 1)} y={470 + 20 * wave(t, 1, 0.3)} s={0.95} rot={t * 360 + 40} yaw={0.86} pal={{fr: '#ff6a3c', gr: '#21304a', gr2: '#3d5072', st: '#7f93ad', sh: '#33435c'}} />
      <Shuttle x={1560 + 30 * wave(t, 1, 0.5)} y={470 + 26 * wave(t, 1, 0.1)} s={2.7} rot={-t * 360 - 50} tilt={0.5} spin={T * 2} pal={{band: '#2f7fd6', v2: '#a5b7cc'}} />
    </Svg></AbsoluteFill>
  );
};
