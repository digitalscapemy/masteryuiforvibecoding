import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];

/** Atom neon dengan elektron berlari mengelilingi digit 2028 di dinding bata. */
export const N0797NeonAtom: React.FC = () => {
  const t = useT();
  const fl = Math.floor(md(t) * 120) % 47 === 9 ? 0.45 : 1, th = [0, 60, 120];
  const N = ({d, c, w = 15, o = 1}: any) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w * 4.6} opacity={0.07} /><path d={d} stroke={c} strokeWidth={w * 2.9} opacity={0.13} /><path d={d} stroke={c} strokeWidth={w * 1.7} opacity={0.32} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.92} /></g>;
  const el = 'M-800 0A800 210 0 1 1 800 0A800 210 0 1 1 -800 0';
  return (
    <AbsoluteFill style={{background: '#120c18'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="b" width="132" height="92" patternUnits="userSpaceOnUse"><rect width="132" height="92" fill="#1a1120" /><rect x={3} y={3} width={126} height={40} rx={4} fill="#33202f" /><rect x={-63} y={49} width={126} height={40} rx={4} fill="#2c1b2a" /><rect x={69} y={49} width={126} height={40} rx={4} fill="#382433" /></pattern><radialGradient id="v" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#2fd8ff" stopOpacity="0.28" /><stop offset="0.45" stopColor="#ff7a2c" stopOpacity="0.1" /><stop offset="1" stopColor="#07040c" stopOpacity="0.86" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#v)" />
<g transform="translate(960 540) scale(0.98)">{th.map((a, i) => <g key={i} transform={`rotate(${a - 60 + 60}) scale(${i ? 0.66 : 1.12} 1)`}><N d={el} c="#25d4ff" w={11} o={0.85 + 0.15 * wave(t, 3, i * 0.3)} /></g>)}</g>
<rect x={392} y={388} width={1136} height={304} rx={60} fill="#140c18" opacity={0.72} /><g transform="translate(452 420)" opacity={fl}>{YR.map((d, n) => <g key={n} transform={`translate(${n * 272} 0) scale(1.95 1.5)`}><N d={DP[d]} c="#ff8a2c" w={11} /></g>)}</g>
<g transform="translate(960 540) scale(0.98)">{th.map((a, i) => [0, 0.5].map((o) => { const sx = i ? 0.66 : 1.12; return <g key={i + '-' + o} transform={`rotate(${a})`}>{Array.from({length: 16}, (_, k) => { const q = TAU * (t * (i === 1 ? -3 : 3) + o + i * 0.17) - (i === 1 ? -1 : 1) * k * 0.035, x = Math.cos(q) * 800 * sx, y = Math.sin(q) * 210; return <circle key={k} cx={x} cy={y} r={k ? 19 - k : 20} fill={k ? '#aef3ff' : '#fff'} opacity={k ? 0.5 * (1 - k / 16) : 1} />; })}<circle cx={Math.cos(TAU * (t * (i === 1 ? -3 : 3) + o + i * 0.17)) * 800 * sx} cy={Math.sin(TAU * (t * (i === 1 ? -3 : 3) + o + i * 0.17)) * 210} r={48} fill="#5fe4ff" opacity={0.3} /></g>; }))}</g>
<path d="M960 0V60M420 0V180M1500 0V180" stroke="#0a0610" strokeWidth={9} />
      </svg>
    </AbsoluteFill>
  );
};
