// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const IC = ['M0 26C-40 -4 -20 -34 0 -14C20 -34 40 -4 0 26Z', 'M0 -30L8 -9L30 -9L13 5L19 27L0 14L-19 27L-13 5L-30 -9L-8 -9Z', 'M-28 -2L0 -28L28 -2V26H8V8H-8V26H-28Z', 'M-26 -18H26V16H-4L-16 28V16H-26Z', 'M0 -30A30 30 0 1 1 -0.1 -30ZM-4 -16V4L12 14L17 7L5 -1V-16Z', 'M-20 -4V-10A20 20 0 0 1 20 -10V-4H26V28H-26V-4ZM-10 -4H10V-10A10 10 0 0 0 -10 -10Z', 'M-28 22L-8 -14L4 6L12 -4L28 22ZM14 -14A7 7 0 1 1 14 -14.1Z', 'M-8 -28H8V-8H28V8H8V28H-8V8H-28V-8H-8Z'];
const CC = ['#d9513c', '#e39a2b', '#3d7f79', '#4a6fb5', '#8a5aa8', '#5d9a4e', '#c46a8f', '#55606e'];

/** kanta pembesar atas barisan ikon | kanta bergerak, ikon membesar | meja kertas | atas | skeumorf | tembaga, kertas | atas */
export const U0458LoupeIcons: React.FC = () => {
  const t = useT();
  const lx = 960 + 610 * Math.cos(TAU * t), ly = 640 + 190 * Math.sin(TAU * t * 2), R = 200;
  const ics = (s) => A(33, (i) => { const c = i % 11, r = Math.floor(i / 11), k = (i * 5 + r * 3) % 8; return <g key={i} transform={`translate(${210 + c * 150} ${430 + r * 210}) scale(${s})`}><rect x={-46} y={-46} width={92} height={92} rx={24} fill="#fffaf0" stroke="#d9c9a8" strokeWidth={3} /><path d={IC[k]} fill={CC[k]} fillRule="evenodd" /></g>; });
  return (
    <AbsoluteFill style={{background: '#efe6d4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.3" cy="0.2" r="1" c="#fbf5e8,#efe6d4,#d6c6a5" /><pattern id="pp" width="90" height="90" patternUnits="userSpaceOnUse">{A(16, (i) => <path key={i} d={`M${(i * 37) % 90} ${(i * 53) % 90}l5 ${i % 3}`} stroke="#8a7347" strokeWidth="1.2" opacity=".2" />)}</pattern><clipPath id="l"><circle cx={lx} cy={ly} r={R} /></clipPath><LG id="br" d c="#fff0b8,#c58a35,#7a4d16,#e6b866" /><LG id="hd" h c="#5a2f18,#a35f36,#3f1f0f" /><RG id="gl" cx="0.35" cy="0.3" r="0.8" c="#ffffff55,#ffffff08,#8fb5c833" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#pp)" />{ics(1)}
        <ellipse cx={lx + 30} cy={ly + 50} rx={R + 24} ry={R + 20} fill="#5a4217" opacity={0.28} />
        <g clipPath="url(#l)"><rect width={W} height={H} fill="#fbf5e8" /><g transform={`translate(${lx} ${ly}) scale(2) translate(${-lx} ${-ly})`}>{ics(1)}</g></g>
        <g transform={`translate(${lx} ${ly}) rotate(45)`}><rect x={-20} y={R + 10} width={40} height={60} fill="url(#br)" /><rect x={-28} y={R + 62} width={56} height={260} rx={26} fill="url(#hd)" /><rect x={-28} y={R + 62} width={56} height={22} rx={6} fill="url(#br)" /></g>
        <circle cx={lx} cy={ly} r={R} fill="url(#gl)" /><circle cx={lx} cy={ly} r={R + 11} fill="none" stroke="url(#br)" strokeWidth={26} /><path d={`M${lx - 150} ${ly - 60}A160 160 0 0 1 ${lx - 50} ${ly - 152}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
