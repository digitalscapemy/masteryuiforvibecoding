import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0387CactusCrown: React.FC = () => {
  const t = useT(), O = '#23302c';
  const k = 0.5 - 0.5 * Math.cos(TAU * t), rx = 300 + k * 34, ry = 268 + k * 16;
  const Fw = ({x, y, a, s, o}: {x: number; y: number; a: number; s: number; o: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{[-64, -42, 42, 64, -22, 22, 0].map((b, i) => <path key={b} d={leaf(104, 24)} transform={`rotate(${b * (0.18 + 0.82 * o)})`} fill={i < 4 ? '#e0407f' : '#ff7aa8'} stroke={O} strokeWidth={6} strokeLinejoin="round" />)}{o > 0.45 ? <g opacity={ss(0.45, 0.7, o)}>{[-14, 0, 14].map((b) => <path key={b} d="M0 -30V-64" transform={`rotate(${b})`} stroke="#ffd24a" strokeWidth={8} strokeLinecap="round" />)}</g> : null}<path d="M-20 4C-16 -22 16 -22 20 4Z" fill="#8fbf5a" stroke={O} strokeWidth={6} /></g>;
  return (
    <Svg bg="#f6dfb6">
      <circle cx={1500} cy={330} r={170} fill="#f9b45c" />{R(16).map((i) => <path key={i} d="M0 -200V-250" transform={`translate(1500 330) rotate(${i * 22.5 + t * 22.5})`} stroke="#f9b45c" strokeWidth={15} strokeLinecap="round" />)}
      <path d="M0 690L240 520L420 640L640 470L900 660L1130 560L1400 690L1660 590L1920 700V1080H0Z" fill="#e9b88a" /><path d="M0 760H1920V1080H0Z" fill="#edc894" />{R(20).map((i) => <path key={i} d={`M${(i * 311) % 1900} ${800 + (i * 67) % 260}q30 -12 60 0t60 0`} stroke="#d3a468" strokeWidth={7} strokeLinecap="round" fill="none" />)}
      {[[1180, 800, 0.7], [1420, 790, 0.5], [1690, 805, 0.62], [90, 800, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.2) * 1.2}) scale(${s})`} stroke={O} strokeWidth={9} strokeLinejoin="round"><path d="M-44 0V-290C-44 -350 44 -350 44 -290V0Z" fill="#6fae6a" /><path d="M-44 -120H-90C-120 -120 -124 -140 -124 -170V-220C-124 -250 -80 -250 -80 -220V-176H-44ZM44 -80H92C120 -80 126 -100 126 -130V-190C126 -220 82 -220 82 -190V-136H44Z" fill="#6fae6a" /><path d="M-14 -310V-10M16 -310V-10" stroke="#3f7a4c" strokeWidth={6} /><path d="M-76 -20H76L58 110H-58Z" fill="#d9794a" /></g>)}
      <ellipse cx={560} cy={1010} rx={330} ry={30} fill="#c99a5c" /><path d="M300 800H820L770 1012H350Z" fill="#d9693f" stroke={O} strokeWidth={10} strokeLinejoin="round" /><path d="M700 812L664 1000H760L806 812Z" fill="#b84f2c" /><path d="M350 900H770" stroke="#f2a07a" strokeWidth={14} strokeDasharray="34 24" strokeLinecap="round" />
      <g transform="translate(560 620)"><ellipse rx={rx} ry={ry} fill="#4f9a5c" stroke={O} strokeWidth={11} />{[0.94, 0.78, 0.58, 0.35, 0.12].map((q, i) => <g key={q}>{i % 1 === 0 ? <ellipse rx={rx * q} ry={ry} fill={i % 2 ? '#4f9a5c' : '#6fbf6a'} stroke={O} strokeWidth={6} /> : null}</g>)}{[-0.94, -0.78, -0.58, -0.35, -0.12, 0.12, 0.35, 0.58, 0.78, 0.94].map((q) => R(7).map((j) => { const v = (j - 3) * 0.28, y = Math.sin(v * 1.5) * ry, x = Math.cos(v * 1.5) * rx * q; return <g key={`${q}${j}`} transform={`translate(${x} ${y})`} stroke="#fff3c9" strokeWidth={5} strokeLinecap="round"><path d={`M0 0L${-17 + q * 8} -12M0 0L${17 + q * 8} -12M0 0L${q * 18} 17`} /><circle r={5} fill="#fff3c9" stroke="none" /></g>; }))}<path d={`M${-rx * 0.8} ${-ry * 0.35}C${-rx * 0.7} ${-ry * 0.6} ${-rx * 0.56} ${-ry * 0.72} ${-rx * 0.44} ${-ry * 0.8}`} stroke="#c9f0a8" strokeWidth={13} strokeLinecap="round" fill="none" />
        {[-2, 2, -1, 1, 0].map((i) => <Fw key={`b${i}`} x={i * 62} y={-ry * 0.92 + Math.abs(i) * 9} a={i * 15} s={0.94} o={ss(0.12 + Math.abs(i) * 0.1, 0.62 + Math.abs(i) * 0.1, k)} />)}{[-3, 3, -2, 2, -1, 1, 0].map((i) => <Fw key={`f${i}`} x={i * 64} y={-ry * 0.82 + i * i * 7} a={i * 20} s={1.02} o={ss(0.08 + Math.abs(i) * 0.09, 0.56 + Math.abs(i) * 0.1, k)} />)}</g>
      {[[0, 0], [0.5, 1]].map(([p, m], i) => { const a = TAU * (t + p), x = 580 + Math.cos(a) * 470, y = 300 + Math.sin(a * 2) * 90; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.sin(a) > 0 ? -1 : 1} 1)`} stroke={O} strokeWidth={5}><ellipse cx={-4} cy={-20} rx={12} ry={24} transform={`rotate(${-20 + wave(t, 60, m * 0.2) * 20})`} fill="#fff" /><ellipse rx={27} ry={18} fill="#ffc93c" /><path d="M-9 -16V16M5 -17V17" strokeWidth={8} /></g>; })}
    </Svg>
  );
};
