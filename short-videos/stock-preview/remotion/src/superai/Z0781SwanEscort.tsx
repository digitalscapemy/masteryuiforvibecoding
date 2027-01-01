import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** ibu angsa mengiringi anak angsa dan orb kecil | berenang, riak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const IK = '#2f4f74', rp = (x: number, y: number, s: number, i: number) => <g key={i}>{N(3).map((j) => { const u = mod(t * 2 + j / 3 + i * 0.13); return <ellipse key={j} cx={x - 20 * s * u} cy={y} rx={(60 + u * 110) * s} ry={(9 + u * 16) * s} fill="none" stroke="#8fb5d6" strokeWidth={4} opacity={0.8 * (1 - u)} />; })}</g>, sw = (x: number, y: number, s: number, c: string, i: number) => { const b = 5 * wave(t, 3, i * 0.17), nk = 4 * wave(t, 3, i * 0.17 + 0.2); return <g key={i} transform={`translate(${x} ${y + b}) scale(${s})`} stroke={IK} strokeWidth={7 / s ** 0.5} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -50C-240 -90 -230 -130 -196 -116C-150 -150 -40 -150 30 -96C70 -70 80 -40 60 -10C30 36 -130 36 -170 0C-188 -16 -192 -34 -190 -50Z" fill={c} /><path d={`M28 -50C60 -90 ${44 + nk} -150 ${52 + nk} -200C${60 + nk} -260 ${126 + nk} -280 ${146 + nk} -240C${156 + nk} -216 ${140 + nk} -200 ${118 + nk} -204C${98 + nk} -208 ${96 + nk} -180 104 -140C112 -90 100 -40 60 -10`} fill={c} /><path d={`M${146 + nk} -240L${196 + nk} -222Q${186 + nk} -206 ${140 + nk} -208Z`} fill="#f2903a" /><circle cx={116 + nk} cy={-240} r={6} fill={IK} /><path d="M-170 -70C-120 -130 -20 -120 20 -60C-20 -14 -110 -10 -170 -70Z" fill="#fff" /><path d="M-140 -68C-90 -100 -30 -92 -6 -60M-120 -50C-80 -72 -40 -68 -20 -50" fill="none" /></g>; }, cy = (x: number, y: number, s: number, i: number) => { const b = 5 * wave(t, 4, i * 0.27); return <g key={i} transform={`translate(${x} ${y + b}) scale(${s})`} stroke={IK} strokeWidth={6} strokeLinejoin="round"><path d="M-70 -20C-84 -50 -60 -52 -50 -44C-20 -62 20 -50 34 -24C30 10 -50 14 -70 -20Z" fill="#dfe8f2" /><path d="M10 -34C18 -60 10 -80 34 -88C60 -92 66 -60 46 -52C42 -40 44 -30 34 -20" fill="#dfe8f2" /><path d="M58 -78L82 -70L56 -62Z" fill="#8a97a8" /><circle cx={42} cy={-74} r={3.5} fill={IK} /><path d="M-46 -26Q-20 -44 6 -24" fill="none" /></g>; };
return <>
  <Bg c={['#f7fbff', '#e6f1fa', '#d3e6f4']} /><circle cx={560} cy={250} r={120} fill="#fff6e0" stroke="#c9d9e8" strokeWidth={5} /><path d="M-20 500Q200 400 420 470T860 450T1300 470T1940 430V560H-20Z" fill="#dbe9f3" stroke="#a9c2d6" strokeWidth={5} /><path d="M-20 560H1940V1100H-20Z" fill="#cfe3f2" /><path d="M-20 560H1940" stroke={IK} strokeWidth={5} />
  {N(40).map((i) => { const x = mod(i * 211 - 1980 * t, 1980) - 50, y = 590 + (i * 53) % 470; return <path key={i} d={`M${x} ${y}q16 -8 32 0t32 0`} stroke={i % 3 ? '#9fc0da' : '#fff'} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
  {[[120, 1], [230, 0.7], [1840, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1090) scale(${s})`} stroke={IK} strokeWidth={6} fill="none" strokeLinecap="round">{N(4).map((j) => { const q = 12 * wave(t, 2, j * 0.14 + i * 0.3); return <g key={j}><path d={`M${j * 26 - 40} 0Q${j * 26 - 36 + q * 0.4} -130 ${j * 30 - 30 + q} -250`} /><rect x={j * 30 - 40 + q} y={-300} width={20} height={62} rx={10} fill="#b98a5c" /></g>; })}</g>)}
  {rp(1400, 760, 1.5, 0)}{rp(1060, 800, 0.75, 1)}{rp(880, 870, 0.7, 2)}{rp(1240, 900, 0.7, 3)}{rp(1030, 940, 0.75, 4)}
  {sw(1410, 770, 1.45, '#ffffff', 0)}{cy(1060, 806, 1.05, 1)}{cy(870, 876, 1, 2)}{cy(1250, 906, 1.05, 3)}
  {(() => { const b = 7 * wave(t, 4, 0.4), y = 896 + b; return <g><Gl x={1030} y={y} r={170} c="#7fd8ff" o={0.8} /><circle cx={1030} cy={y} r={50} fill="#bfefff" stroke={IK} strokeWidth={6} /><path d={`M${998} ${y - 14}Q${1006} ${y - 36} ${1028} ${y - 38}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={1042} cy={y - 4} r={5} fill={IK} /><circle cx={1066} cy={y - 4} r={5} fill={IK} /><path d={`M${1046} ${y + 12}q9 8 18 0`} stroke={IK} strokeWidth={5} fill="none" strokeLinecap="round" /><path d={`M${970} ${944}Q1030 ${958} 1090 ${944}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })()}
</>;
};

export const Z0781SwanEscort: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
