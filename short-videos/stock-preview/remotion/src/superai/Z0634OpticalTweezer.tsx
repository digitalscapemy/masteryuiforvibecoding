import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** dua pancaran cahaya memerangkap manik lutsinar | manik dipindah */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const X = 960 + 330 * wave(t, 1), Y = 640 + 30 * wave(t, 3), p = 1 + 0.05 * wave(t, 6);
return <>
  <rect width={W} height={H} fill="#ffe14a" />
  {N(23).flatMap((j) => N(40).map((i) => { const x = i * 50 + (j % 2) * 25, y = j * 48 + 12, d = Math.hypot(x - X, y - Y), r = Math.max(0, 17 - d * 0.019) * (0.85 + 0.15 * Math.cos(d / 60 - TAU * t * 5)); return r > 1.2 ? <circle key={`${i}-${j}`} cx={x} cy={y} r={r} fill="#ffb300" /> : null; }))}
  {N(16).map((i) => <path key={i} d={`M0 ${-250 - 26 * wave(t, 5, i * 0.5)}L22 ${-178}H-22Z`} fill="#fff" stroke="#151515" strokeWidth={7} strokeLinejoin="round" transform={`translate(${X} ${Y}) rotate(${i * 22.5 + 11})`} opacity={i % 8 === 3 || i % 8 === 4 || i % 8 === 7 || i % 8 === 0 ? 1 : 0.9} />)}
  {[-1, 1].map((d) => <g key={d}><path d={`M${d < 0 ? 30 : 1890} ${Y - 150}L${X} ${Y - 9}V${Y + 9}L${d < 0 ? 30 : 1890} ${Y + 150}Z`} fill={d < 0 ? '#ff3b4e' : '#19b5d8'} stroke="#151515" strokeWidth={8} strokeLinejoin="round" />{N(8).map((i) => { const u = mod(t * 4 + i / 8), x = mix(d < 0 ? 60 : 1860, X, u), h = 142 * (1 - u) + 8; return <path key={i} d={`M${x} ${Y - h}Q${x + d * -26 * (1 - u)} ${Y} ${x} ${Y + h}`} stroke="#fff" strokeWidth={9} fill="none" opacity={Math.min(1, u * 6, (1 - u) * 4)} strokeLinecap="round" />; })}
    <rect x={d < 0 ? -40 : 1800} y={Y - 190} width={160} height={380} rx={24} fill={d < 0 ? '#ff8a95' : '#8fe3f5'} stroke="#151515" strokeWidth={9} /><rect x={d < 0 ? 92 : 1786} y={Y - 168} width={42} height={336} rx={20} fill="#fff" stroke="#151515" strokeWidth={9} /></g>)}
  <circle cx={X + 12} cy={Y + 14} r={104 * p} fill="#151515" opacity={0.25} /><circle cx={X} cy={Y} r={104 * p} fill="#e9fbff" stroke="#151515" strokeWidth={10} /><path d={`M${X} ${Y - 88}A88 88 0 0 1 ${X} ${Y + 88}A120 120 0 0 0 ${X} ${Y - 88}Z`} fill="#8fe3f5" /><path d={`M${X} ${Y + 88}A88 88 0 0 1 ${X - 74} ${Y + 46}Q${X - 30} ${Y + 62} ${X} ${Y + 88}Z`} fill="#ff9aa4" /><path d={`M${X - 58} ${Y - 34}Q${X - 44} ${Y - 66} ${X - 10} ${Y - 70}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" /><circle cx={X - 62} cy={Y - 6} r={9} fill="#fff" />
</>;
};

export const Z0634OpticalTweezer: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
