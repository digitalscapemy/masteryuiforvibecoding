import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kapsul tren meluncur dalam tiub lut sinar | laju, jalur cahaya */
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
const dn = (y: number, a: number, L: number, k: number, c1: string, c2: string, id: string) => { let d = `M-10 1100V${y}`; for (let x = -10; x <= W + 20; x += 20) { const q = (x + L * k * t) / L * TAU; d += `L${x} ${(y - a * (0.6 * Math.sin(q) + 0.3 * Math.sin(q * 2 + 1) + 0.16 * Math.sin(q * 3 + 2))).toFixed(1)}`; } return <><defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor={c1} /><stop offset={1} stopColor={c2} /></linearGradient></defs><path d={d + `L${W + 20} 1100Z`} fill={`url(#${id})`} /></>; };
const TY = 660, RR = 118, off = 480 * 6 * t;
return <>
  <Bg c={['#4a2a78', '#b8467f', '#ff8a5a', '#ffd08a']} /><Gl x={1340} y={560} r={460} c="#fff0b0" /><circle cx={1340} cy={560} r={96} fill="#fff4cf" />
  {N(5).map((i) => <ellipse key={i} cx={mod(i * 470 + 200 - 1920 * t * 0 + wave(t, 1, i / 5) * 40, 2200) - 100} cy={130 + i * 52} rx={260 - i * 20} ry={9} fill="#ffd9c9" opacity={0.25} />)}
  {dn(700, 60, 1920, 1, '#c55a7c', '#8a3a72', 'd1')}{dn(790, 70, 1280, 2, '#9c3f68', '#5e2560', 'd2')}
  {N(6).map((i) => { const x = i * 480 - mod(off, 480); return <g key={i}><path d={`M${x - 26} ${TY + 100}L${x - 46} 1090H${x + 46}L${x + 26} ${TY + 100}Z`} fill="#3c1f52" /><path d={`M${x - 26} ${TY + 100}L${x - 46} 1090H${x - 20}L${x - 4} ${TY + 100}Z`} fill="#6a3a78" /></g>; })}
  {dn(960, 50, 960, 4, '#6b2a5c', '#2f1440', 'd3')}
  <defs><linearGradient id="tb" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#ffffff" stopOpacity={0.55} /><stop offset={0.16} stopColor="#ffe3d0" stopOpacity={0.16} /><stop offset={0.7} stopColor="#8a4a9a" stopOpacity={0.2} /><stop offset={1} stopColor="#2a1040" stopOpacity={0.6} /></linearGradient><linearGradient id="cp" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#ffffff" /><stop offset={0.45} stopColor="#e8e4f4" /><stop offset={1} stopColor="#8d7fb4" /></linearGradient></defs>
  <rect y={TY - RR} width={W} height={RR * 2} fill="url(#tb)" /><rect y={TY + 74} width={W} height={12} fill="#43265c" />
  {N(26).map((i) => { const L = 90 + (i * 37) % 160, x = mod(i * 197 - 1 * (W + 400) * (2 + i % 3) * t, W + 400) - 250; return <path key={i} d={`M${x} ${TY - 92 + (i * 53) % 176}h${L}`} stroke={i % 2 ? '#9ff3ff' : '#fff'} strokeWidth={3} strokeLinecap="round" opacity={0.5} />; })}
  <g transform={`translate(${900 + 26 * wave(t, 1)} ${TY + 2 + 3 * wave(t, 4)})`}><Gl x={-470} y={6} r={190} c="#6ff0ff" o={0.7 + 0.2 * wave(t, 8)} /><ellipse cx={20} cy={74} rx={440} ry={10} fill="#6ff0ff" opacity={0.55} /><path d="M-430 -40Q-430 -72 -390 -74H190C330 -74 430 -28 470 22C480 40 470 58 440 60H-390Q-430 58 -430 30Z" fill="url(#cp)" /><path d="M200 -60C300 -56 380 -24 420 8H240Q206 6 200 -20Z" fill="#2a2150" /><path d="M222 -48C290 -44 340 -26 372 -8" stroke="#8fd8ff" strokeWidth={6} fill="none" strokeLinecap="round" />{N(8).map((i) => <rect key={i} x={-376 + i * 68} y={-40} width={48} height={34} rx={14} fill="#ffcf7a" />)}<path d="M-428 22H452" stroke="#ff7a59" strokeWidth={8} /><circle cx={450} cy={34} r={8} fill="#fff" /></g>
  {N(7).map((i) => { const x = i * 320 - mod(off * 1, 320) ; return <g key={i}><rect x={x - 13} y={TY - RR - 10} width={26} height={RR * 2 + 20} rx={9} fill="#5a3672" /><rect x={x - 13} y={TY - RR - 10} width={9} height={RR * 2 + 20} rx={4} fill="#b28ac8" /></g>; })}
  <path d={`M0 ${TY - RR + 22}H${W}`} stroke="#fff" strokeWidth={9} opacity={0.5} /><path d={`M0 ${TY - RR}H${W}M0 ${TY + RR}H${W}`} stroke="#d9b8e8" strokeWidth={5} />
</>;
};

export const Z0652VacuumTrain: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
