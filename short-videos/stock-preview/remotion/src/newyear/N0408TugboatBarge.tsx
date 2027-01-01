import React from 'react';
import {useT, W, wave} from '../lib';
import {dig, ez, fr, Svg} from './N0401Kit';

/** Riso dua dakwat: bot tunda menolak tongkang 7 keluar dan membawa tongkang 8 masuk. */
const RED = '#f0503f', BLU = '#1d3f9e', PAP = '#f6efdf';
const sea = (y: number, a: number, l: number) => { let d = `M${-l * 2} 1100V${y}`; for (let x = -l * 2; x < W + l * 2; x += l) d += `q${l / 4} ${-a} ${l / 2} 0t${l / 2} 0`; return d + 'V1100Z'; };
export const N0408TugboatBarge: React.FC = () => {
  const t = fr(useT() + 0.45);
  const x7 = 620 * ez(t, 0.1, 0.28) - 620 * ez(t, 0.99, 1), x8 = 900 * (1 - ez(t, 0.26, 0.46)) + 900 * ez(t, 0.8, 0.94), x7b = 900 * (1 - ez(t, 0.9, 1));
  const barge = (c: string, x: number, p: number, k: string) => { const b = 7 * wave(t, 3, p), r = 1.2 * wave(t, 3, p + 0.2); return <g key={k} transform={`translate(${x} ${700 + b}) rotate(${r})`}>
    <path d={dig('O', c, -84, -336, 168, 290)} fill="none" stroke={BLU} strokeWidth={62} transform="translate(13 10)" /><path d={dig('O', c, -84, -336, 168, 290)} fill="none" stroke={RED} strokeWidth={60} /><path d={dig('O', c, -84, -336, 168, 290)} fill="none" stroke="url(#dt)" strokeWidth={60} />
    <path d="M-150 -18H150L128 60H-128Z" fill={BLU} /><path d="M-150 -18H150L146 2H-146Z" fill={RED} /><path d="M-132 22H132" stroke={PAP} strokeWidth={5} strokeDasharray="14 12" /></g>; };
  const tug = (x: number, f: number, k: string) => <g key={k} transform={`translate(${x} ${716 + 9 * wave(t, 3, 0.4)}) rotate(${1.6 * wave(t, 3, 0.1)}) scale(${f} 1)`}>
    {[0, 1, 2, 3].map((i) => { const u = fr(t * 6 + i / 4); return <circle key={i} cx={42 + 130 * u} cy={-262 - 130 * u} r={16 + 44 * u} fill={BLU} opacity={0.5 * (1 - u)} />; })}
    <rect x={20} y={-250} width={46} height={110} fill={RED} /><rect x={20} y={-228} width={46} height={22} fill={BLU} /><path d="M-84 -150H96V-50H-84Z" fill={PAP} stroke={BLU} strokeWidth={9} /><path d="M-100 -166H112V-146H-100Z" fill={BLU} />{[-58, -6, 46].map((w) => <rect key={w} x={w} y={-126} width={36} height={38} fill={BLU} />)}
    <path d="M-206 -64Q-190 50 -150 62H150Q176 20 182 -50H-60L-120 -72Z" fill={RED} /><path d="M-206 -64Q-190 50 -150 62H150Q176 20 182 -50H-60L-120 -72Z" fill="url(#dt)" /><path d="M-196 -30H178" stroke={PAP} strokeWidth={9} />{[-120, -40, 40, 120].map((w) => <circle key={w} cx={w} cy={12} r={23} fill="none" stroke={BLU} strokeWidth={12} />)}</g>;
  return (
    <Svg bg={PAP}>
      <defs>
        <pattern id="dt" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={2.6} fill={BLU} opacity={0.55} /></pattern><pattern id="dr" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx={9} cy={9} r={5} fill={RED} opacity={0.75} /></pattern>
        <pattern id="gr" width={37} height={41} patternUnits="userSpaceOnUse"><circle cx={6} cy={9} r={1.3} fill={PAP} /><circle cx={25} cy={30} r={1.7} fill={PAP} /><circle cx={31} cy={6} r={1} fill={PAP} /></pattern>
      </defs>
      <circle cx={1440} cy={430} r={270} fill="url(#dr)" /><circle cx={1440} cy={430} r={190} fill={RED} opacity={0.85} />
      {[150, 176, 202].map((y, i) => <path key={y} d={`M${-400 + 200 * i} ${y}h900`} stroke={BLU} strokeWidth={6} strokeDasharray="220 60 90 50" strokeDashoffset={-420 * 2 * t} opacity={0.6} />)}
      <path d="M0 640V560H90V470H150V560H210V510H270V420H290V380H300V420H330V590H420V540H500V600H640V570H700V640Z" fill={BLU} opacity={0.32} /><path d="M1220 640L1260 560H1330V500H1350V560H1480V590H1600V520H1680V600H1920V640Z" fill={BLU} opacity={0.32} />
      <g transform="translate(360 640)"><path d="M0 0V-210M0 -210L190 -150M0 -210L-70 -160V-120M0 -180L150 -150" stroke={BLU} strokeWidth={9} fill="none" opacity={0.5} /></g>
      <path d={sea(640, 16, 160)} fill={BLU} opacity={0.55} transform={`translate(${160 * 2 * t} 0)`} />
      {barge('2', 380, 0, 'a')}{barge('0', 700, 0.3, 'b')}{barge('2', 1020, 0.6, 'c')}
      {t < 0.3 && barge('7', 1340 + x7 * 1.4, 0.8, 'd')}{t < 0.3 && tug(1700 + x7 * 1.4, -1, 't7')}
      {t > 0.24 && t < 0.96 && barge('8', 1340 + x8, 0.8, 'e')}{t > 0.24 && t < 0.96 && tug(1700 + x8, 1, 't8')}
      {t > 0.88 && barge('7', 1340 + x7b, 0.8, 'f')}{t > 0.88 && tug(1700 + x7b, -1, 't9')}
      <path d={sea(742, 24, 240)} fill={BLU} transform={`translate(${-240 * 2 * t} 0)`} opacity={0.92} /><path d={sea(842, 26, 320)} fill={RED} opacity={0.75} transform={`translate(${320 * t} 0)`} /><path d={sea(860, 26, 320)} fill={BLU} transform={`translate(${320 * t} 0)`} /><path d={sea(960, 30, 384)} fill="#14307d" transform={`translate(${-384 * t} 0)`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-384 + i * 560} ${930 + (i % 2) * 70}q40 -18 80 0t80 0`} stroke={PAP} strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(${160 * wave(t, 1, i * 0.25) + 200} 0)`} />)}
      <rect width={1920} height={1080} fill="url(#gr)" opacity={0.6} />
    </Svg>
  );
};
