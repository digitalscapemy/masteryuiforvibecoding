import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** musang robot melihat pantulan sebagai musang hidup | ekor, riak */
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
const K = '#1d1033', tl = 7 * wave(t, 2), hd = 3 * wave(t, 1), er = pulse(mod(t * 2), 0.6, 0.03) * 14, FX = (rb: boolean) => <g><path d={`M-150 -34C-250 -20 -330 -60 ${-360} ${-140 - tl}C-310 ${-120 - tl} -260 -130 -210 -130C-170 -130 -140 -90 -130 -60Z`} fill={rb ? K : '#e8703a'} /><path d={`M-360 ${-140 - tl}C-330 ${-126 - tl} -304 ${-122 - tl} -280 ${-128 - tl * 0.7}C-290 -100 -310 -90 -326 ${-96 - tl}Z`} fill={rb ? '#5fe0ff' : '#fff0e0'} /><path d="M-170 0V-70C-180 -150 -100 -190 -20 -180C40 -176 70 -190 100 -210L130 -120C120 -70 110 -40 112 0H76L70 -70C20 -60 -50 -62 -92 -66L-120 0Z" fill={rb ? K : '#e8703a'} /><path d="M-170 0h50v-14h-46ZM76 0h36v-14h-36Z" fill={rb ? '#5fe0ff' : '#3a1c2c'} /><path d="M64 -70C90 -90 110 -120 118 -150L130 -120C122 -90 114 -70 112 -50Z" fill={rb ? '#3a2860' : '#fff0e0'} /><g transform={`rotate(${hd} 100 -190)`}><path d={`M70 -210C60 -250 80 -280 100 -290L${92 - er * 0.5} -346L132 -302C150 -304 160 -302 172 -298L${196 + er * 0.3} -340L200 -280C216 -262 240 -240 268 -226C262 -206 220 -196 180 -192C150 -170 90 -170 70 -210Z`} fill={rb ? K : '#e8703a'} /><path d="M268 -226C262 -206 220 -196 180 -192C160 -180 130 -178 108 -184C150 -200 200 -214 268 -226Z" fill={rb ? '#3a2860' : '#fff0e0'} /><circle cx={266} cy={-222} r={8} fill={rb ? '#5fe0ff' : '#2a1420'} /><circle cx={186} cy={-250} r={rb ? 10 : 8} fill={rb ? '#5fe0ff' : '#2a1420'} />{rb && <circle cx={186} cy={-250} r={19} fill="none" stroke="#5fe0ff" strokeWidth={4} opacity={0.6} />}</g>{rb && <g stroke="#5fe0ff" strokeWidth={4} fill="none" opacity={0.85}><path d="M-130 -120H-60L-40 -100H40M-10 -160V-130L20 -110" /><circle cx={46} cy={-100} r={7} fill="#5fe0ff" /><circle cx={-136} cy={-120} r={7} fill="#5fe0ff" /><circle cx={-146} cy={-60} r={15} /><circle cx={92} cy={-60} r={13} /></g>}{!rb && <path d="M-120 -130Q-60 -160 10 -146M-100 -106Q-50 -124 0 -116" stroke="#ffb07a" strokeWidth={6} fill="none" strokeLinecap="round" />}</g>, Y = 640;
return <>
  <Bg c={['#4a2a7a', '#a8407a', '#f2784a', '#ffc46a']} /><circle cx={1300} cy={560} r={150} fill="#ffe9b0" /><Gl x={1300} y={560} r={520} c="#ffd27a" o={0.7} />{N(5).map((i) => <path key={i} d={`M${mod(i * 420 + 2100 * t * 1, 2100) - 140} ${150 + (i * 73) % 220}h${150 + (i % 3) * 70}`} stroke="#ffc9a0" strokeWidth={13} strokeLinecap="round" opacity={0.35} />)}
  <path d={`M-20 ${Y}L140 500L300 590L520 430L760 ${Y - 20}L1000 560L1180 ${Y - 30}L1480 480L1700 580L1940 460V${Y}Z`} fill="#7a3470" opacity={0.75} />{N(30).map((i) => { const x = i * 66 - 10, h = 50 + (i * 47) % 70; return <path key={i} d={`M${x - 24} ${Y}L${x} ${Y - h}L${x + 24} ${Y}Z`} fill="#4a2058" />; })}
  <rect y={Y} width={W} height={450} fill="#a8406a" /><defs><linearGradient id="wt" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#ffb065" /><stop offset={0.35} stopColor="#d9567a" /><stop offset={1} stopColor="#3a2068" /></linearGradient></defs><rect y={Y} width={W} height={450} fill="url(#wt)" /><Gl x={1300} y={Y + 110} r={300} ry={200} c="#ffe9b0" o={0.7} />
  <path d={`M-20 ${Y - 6}H900Q1000 ${Y} 1010 ${Y + 14}Q900 ${Y + 34} -20 ${Y + 40}Z`} fill={K} /><g transform={`translate(640 ${Y + 2})`}>{FX(true)}</g>
  <g>{N(20).map((i) => { const y = i * 22, d = 2 + i * 0.35; return <g key={i}><clipPath id={`r${i}`}><rect x={0} y={Y + 40 + y} width={W} height={22.5} /></clipPath><g clipPath={`url(#r${i})`}><g transform={`translate(${640 + d * wave(t, 3, i * 0.14)} ${Y + 42}) scale(1 -1.02)`} opacity={0.92}>{FX(false)}</g></g></g>; })}</g>
  {N(34).map((i) => { const y = Y + 30 + (i * 61) % 400, x = mod(i * 263 + 40 * wave(t, 2, i * 0.17), 1900); return <path key={i} d={`M${x} ${y}h${50 + (i * 31) % 120}`} stroke={i % 3 ? '#ffc98a' : '#5a2c78'} strokeWidth={4 + (y - Y) * 0.01} strokeLinecap="round" opacity={0.3 + 0.2 * wave(t, 2, i * 0.3)} />; })}{N(2).map((j) => { const u = mod(t * 2 + j / 2); return <ellipse key={j} cx={740} cy={Y + 46} rx={60 + u * 300} ry={4 + u * 26} fill="none" stroke="#ffe0b0" strokeWidth={4} opacity={0.6 * (1 - u) * Math.min(1, u * 8)} />; })}
  {N(22).map((i) => { const x = i < 11 ? i * 26 - 10 : 1640 + (i - 11) * 28, s = 9 * wave(t, 2, i * 0.11), h = 200 + (i * 67) % 170; return <g key={i}><path d={`M${x} 1100Q${x + s * 0.4} ${1100 - h * 0.6} ${x + s} ${1100 - h}`} stroke={K} strokeWidth={9} fill="none" />{i % 3 === 0 && <rect x={x + s - 11} y={1100 - h - 50} width={22} height={74} rx={11} fill={K} />}</g>; })}{N(9).map((i) => { const u = mod(t + i * 0.137); return <circle key={i} cx={200 + i * 190 + 40 * Math.sin(u * TAU * 2)} cy={560 - 120 * Math.sin(u * TAU + i)} r={5} fill="#fff0b0" opacity={0.4 + 0.5 * wave(t, 4, i * 0.3)} />; })}
</>;
};

export const Z0792MirrorFox: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
