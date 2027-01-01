import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** gasing kayu Jepun berputar: gasing berputar dan condong, tali. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0854KomaTopSpin: React.FC = () => {
  const t = useT();
const pr = 4 * wave(t, 2), spin = t * 20 * 40;
  return (
    <AbsoluteFill style={{background: '#e7d6b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#d9bd8c #b98f57" /></defs><rect {...R(W, H)} fill="#e7d6b8" />{rep(30, (i) => <path key={i} d={`M0 ${i * 26}H1920`} stroke="#cdb78f" strokeWidth={1.4} opacity={0.5} />)}
<circle cx={1450} cy={330} r={190} fill="#c8402c" opacity={0.9} />{[[1130, 300], [1560, 450]].map(([x, y], i) => <path key={i} d={`M${x + 30 * wave(t, 1, i * 0.4)} ${y}h260q40 0 40 -20t-40 -20h-60q-10 -36 -56 -30t-50 30h-94q-40 0 -40 20t40 20z`} fill="#f5ecd9" stroke="#8d7a55" strokeWidth={3} />)}
<path d="M0 690H1920V1080H0Z" fill="url(#w)" />{rep(7, (i) => <g key={i}><path d={`M0 ${690 + i * i * 9 + i * 6}H1920`} stroke="#6b4a26" strokeWidth={3 + i * 0.6} /><path d={`M0 ${706 + i * i * 9 + i * 8}q480 ${10 + i} 960 0t960 0`} stroke="#9c7440" strokeWidth={2.5} fill="none" /></g>)}{[200, 620, 1050, 1500, 1830].map((x, i) => <path key={i} d={`M${x} 690L${960 + (x - 960) * 1.5} 1080`} stroke="#6b4a26" strokeWidth={4} opacity={0.5} />)}
<path d={`M1130 930C1260 860 1500 880 1560 960S1380 1040 1420 980S1620 900 1740 960`} stroke="#f5ecd9" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M1130 930C1260 860 1500 880 1560 960S1380 1040 1420 980S1620 900 1740 960`} stroke="#c8402c" strokeWidth={15} fill="none" strokeDasharray="14 22" />
<Sh x={700} y={956} rx={330} ry={40} o={0.55} c="#3a2208" /><g transform={`translate(700 950) rotate(${pr})`} stroke="#2a1a10" strokeWidth={7} strokeLinejoin="round">
<path d="M-12 -40L0 6L12 -40Z" fill="#8d9499" /><path d="M-300 -260C-280 -120 -110 -50 0 -40C110 -50 280 -120 300 -260Z" fill="#c8402c" /><path d="M-262 -190C-200 -106 -90 -64 0 -58C90 -64 200 -106 262 -190C180 -140 90 -116 0 -114C-90 -116 -180 -140 -262 -190Z" fill="#f2c14e" /><path d="M-190 -122C-130 -84 -60 -66 0 -62C60 -66 130 -84 190 -122C120 -96 60 -86 0 -84C-60 -86 -120 -96 -190 -122Z" fill="#1f5a4a" />
<ellipse cy={-260} rx={300} ry={74} fill="#f5ecd9" /><g>{[[272, 67, '#1f5a4a'], [226, 56, '#f5ecd9'], [188, 46, '#c8402c'], [132, 32, '#f2c14e'], [92, 23, '#1f5a4a'], [52, 13, '#f5ecd9']].map(([a, b, c], i) => <ellipse key={i} cy={-260} rx={a as number} ry={b as number} fill={c as string} strokeWidth={3.5} />)}</g>
<g strokeWidth={5} fill="none" stroke="#2a1a10" opacity={0.5}>{[250, 205, 160].map((r, i) => <ellipse key={r} cy={-260} rx={r} ry={r * 0.246} strokeDasharray={`${r * 0.9} ${r * 0.5} ${r * 0.3} ${r * 0.9}`} strokeDashoffset={-((spin * (i + 2)) / 800) * r * 2.6 * 4} pathLength={r * 2.6} />)}</g>
<path d="M-16 -268V-420Q0 -436 16 -420V-268Q0 -260 -16 -268Z" fill="#c99a5f" /><path d="M-16 -360Q0 -352 16 -360M-16 -330Q0 -322 16 -330" /></g>
{[0, 1, 2].map((i) => <path key={i} d={`M${330 - i * 44} ${720 + i * 26}q${-26} 60 30 120`} stroke="#2a1a10" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.2 + 0.6 * pulse(t * 6, i / 3, 0.2)} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${1070 + i * 44} ${720 + i * 26}q26 60 -30 120`} stroke="#2a1a10" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.2 + 0.6 * pulse(t * 6, i / 3 + 0.5, 0.2)} />)}
      </svg>
    </AbsoluteFill>
  );
};
