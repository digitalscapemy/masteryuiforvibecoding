import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** molekul kafein sebagai mobil gantung | ayun imbang */
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const pc = (d: string, f: string, i: number | string) => <g key={i}><path d={d} fill="#7a4a35" opacity={0.2} transform="translate(8 12)" /><path d={d} fill={f} /></g>, ci = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const hang = (x: number, y: number, L: number, ph: number, k: number, el: React.ReactNode) => { const a = 5.5 * wave(t, k, ph), s = Math.cos(TAU * (t * k + ph)) * 0.16 + 0.9; return <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 0V${L}`} stroke="#8a6a58" strokeWidth={4} /><g transform={`translate(0 ${L}) scale(${s} 1)`}>{el}</g></g>; };
const hex = (r: number, rot = 0) => pl(N(6).map((i) => [Math.cos(i * TAU / 6 + rot) * r, Math.sin(i * TAU / 6 + rot) * r]));
const A = 2.2 * wave(t, 1), B = 3.4 * wave(t, 1, 0.3), C = 3.4 * wave(t, 1, 0.55);
return <>
  <Bg c={['#ffe9dc', '#ffd6c2']} /><circle cx={960} cy={420} r={430} fill="#fff3ea" />{N(3).map((i) => <g key={i}>{pc(`M-20 ${960 + i * 46}Q480 ${900 + i * 50} 960 ${960 + i * 40}T1940 ${940 + i * 46}V1100H-20Z`, ['#bfe3dc', '#8fccc4', '#5fb0aa'][i], i)}</g>)}
  <path d="M960 -10V70" stroke="#8a6a58" strokeWidth={6} /><g transform={`translate(960 70) rotate(${A})`}>
    {pc('M-520 -12Q0 -64 520 -12V12Q0 -34 -520 12Z', '#c98a5c', 'bar')}<circle cy={-26} r={15} fill="#8a5a3a" />
    {hang(0, -18, 176, 0.1, 1, <>{pc(hex(108, TAU / 12), '#2f9c95', 'h')}{pc(hex(66, TAU / 12), '#fff3ea', 'h2')}{N(6).map((i) => pc(ci(Math.cos(i * TAU / 6 + TAU / 12) * 108, Math.sin(i * TAU / 6 + TAU / 12) * 108, 27), ['#f2795c', '#2f6f8a', '#f2795c', '#2f6f8a', '#f9b65a', '#f2795c'][i], i))}<path d="M0 108V176" stroke="#8a6a58" strokeWidth={5} />{pc(ci(0, 206, 38), '#e4503f', 'o')}</>)}
    <g transform="translate(-480 4)"><path d="M0 0V86" stroke="#8a6a58" strokeWidth={4} /><g transform={`translate(0 86) rotate(${B})`}>{pc('M-200 -8Q0 -40 200 -8V10Q0 -18 -200 10Z', '#dfa577', 'b')}{hang(-170, 0, 150, 0.2, 2, pc(ci(0, 40, 52), '#f9b65a', 'a'))}{hang(0, -14, 250, 0.6, 1, <>{pc(ci(0, 58, 66), '#2f6f8a', 'a')}{pc(ci(0, 58, 32), '#8fccc4', 'b')}</>)}{hang(170, 0, 130, 0.9, 2, pc(ci(0, 34, 42), '#f2795c', 'a'))}</g></g>
    <g transform="translate(480 4)"><path d="M0 0V130" stroke="#8a6a58" strokeWidth={4} /><g transform={`translate(0 130) rotate(${C})`}>{pc('M-200 -8Q0 -40 200 -8V10Q0 -18 -200 10Z', '#dfa577', 'b')}{hang(-170, 0, 120, 0.4, 2, pc(ci(0, 36, 44), '#2f9c95', 'a'))}{hang(0, -14, 220, 0.8, 1, <>{pc(pl(N(5).map((i) => [Math.sin(i * TAU / 5) * 76, 60 - Math.cos(i * TAU / 5) * 76])), '#f2795c', 'a')}{pc(pl(N(5).map((i) => [Math.sin(i * TAU / 5) * 40, 60 - Math.cos(i * TAU / 5) * 40])), '#fff3ea', 'b')}{N(5).map((i) => pc(ci(Math.sin(i * TAU / 5) * 76, 60 - Math.cos(i * TAU / 5) * 76, 20), i % 2 ? '#2f6f8a' : '#f9b65a', i))}</>)}{hang(170, 0, 170, 0.1, 2, pc(ci(0, 42, 50), '#2f6f8a', 'a'))}</g></g>
  </g><Gr c="#7a4a35" o={0.1} n={600} />
</>;
};

export const Z0640MoleculeMobile: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
