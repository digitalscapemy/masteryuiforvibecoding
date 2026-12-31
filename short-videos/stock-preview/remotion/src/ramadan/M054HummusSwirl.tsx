import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pinggan hummus berputar, minyak zaitun mengalir dalam alur pilin. */
const CX = 690, CY = 540;
const spiral = (a0: number, turns: number, r0: number, r1: number) => { let d = ''; const n = 150; for (let i = 0; i <= n; i++) { const f = i / n, a = a0 + f * turns * TAU, r = r0 + (r1 - r0) * f; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; } return d; };
const RIDGE = spiral(0.4, 3.2, 50, 372), GROOVE = spiral(0.4 + Math.PI, 3.2, 40, 352);
const TOP = (() => { const r = mulberry32(14); return {
  pap: Array.from({length: 260}, () => { const a = 0.6 + r() * 1.5, d = 90 + r() * 250; return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 1.4 + r() * 3.4}; }),
  chick: Array.from({length: 13}, (_, i) => { const a = i * 2.4, d = i ? 22 + Math.sqrt(i) * 19 : 0; return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: r() * 360}; }),
  par: Array.from({length: 34}, () => { const a = 3.3 + r() * 2, d = 110 + r() * 230; return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: r() * 360, s: 0.6 + r() * 0.8}; }),
}; })();
const TILE = 120;
const Tile: React.FC<{k: number}> = ({k}) => (<>
  <rect x={2} y={2} width={TILE - 4} height={TILE - 4} rx={5} fill={k ? '#1b8a94' : '#e9f2ec'} />
  <path d="M60 10L74 46L110 60L74 74L60 110L46 74L10 60L46 46Z" fill={k ? '#e9f2ec' : '#1b8a94'} /><rect x={42} y={42} width={36} height={36} fill={k ? '#e0a24a' : '#0f5d70'} transform="rotate(45 60 60)" /><circle cx={60} cy={60} r={9} fill="#fff" />
</>);

export const M054HummusSwirl: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c4d5b'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <g id="t0"><Tile k={0} /></g><g id="t1"><Tile k={1} /></g>
          <radialGradient id="cer" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#d98a5c" /><stop offset="0.8" stopColor="#b45c36" /><stop offset="1" stopColor="#7d3719" /></radialGradient>
          <radialGradient id="hum" cx="0.42" cy="0.38" r="0.65"><stop offset="0" stopColor="#f7e2b8" /><stop offset="0.7" stopColor="#e6c78e" /><stop offset="1" stopColor="#c39c5e" /></radialGradient>
          <radialGradient id="oil"><stop offset="0" stopColor="#d9b120" /><stop offset="0.8" stopColor="#c08f10" /><stop offset="1" stopColor="#8f6a08" /></radialGradient>
          <radialGradient id="ck" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe6ae" /><stop offset="1" stopColor="#c58c3e" /></radialGradient>
          <radialGradient id="ds"><stop offset="0.72" stopColor="#02232c" stopOpacity="0.7" /><stop offset="1" stopColor="#02232c" stopOpacity="0" /></radialGradient>
          <linearGradient id="fade" x1="0" x2="1"><stop offset="0.52" stopColor="#0c4d5b" stopOpacity="0" /><stop offset="0.75" stopColor="#0c4d5b" stopOpacity="0.88" /><stop offset="1" stopColor="#0c4d5b" stopOpacity="0.96" /></linearGradient>
          <linearGradient id="lite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.38" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1a00" stopOpacity="0.35" /></linearGradient>
        </defs>
        {Array.from({length: 9}, (_, y) => Array.from({length: 16}, (_, x) => <use key={`${x}-${y}`} href={(x + y) % 2 ? '#t1' : '#t0'} x={x * TILE} y={y * TILE} />))}
        <rect width={W} height={H} fill="url(#fade)" />
        <circle cx={CX + 30} cy={CY + 40} r={560} fill="url(#ds)" />
        <circle cx={CX} cy={CY} r={478} fill="url(#cer)" />
        <g transform={`translate(${CX} ${CY}) rotate(${-360 * t})`}>
          {Array.from({length: 36}, (_, i) => <g key={i} transform={`rotate(${i * 10})`}><path d="M424 -20L458 0L424 20L440 0Z" fill="#ffe3b8" /><circle cx={464} r={5} fill="#1b8a94" /></g>)}
          <circle r={412} fill="#7d3719" /><circle r={402} fill="url(#hum)" />
          <path d={RIDGE} transform="translate(6 8)" stroke="#9c7437" strokeWidth={60} fill="none" opacity={0.35} strokeLinecap="round" />
          <path d={RIDGE} stroke="#efd4a0" strokeWidth={54} fill="none" strokeLinecap="round" />
          <path d={RIDGE} stroke="#fff2d2" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.75} />
          <path d={GROOVE} stroke="#a87a1c" strokeWidth={36} fill="none" strokeLinecap="round" opacity={0.55} />
          <path d={GROOVE} stroke="#cf9f14" strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d={GROOVE} pathLength={12} stroke="#ffe676" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="0.62 0.88" strokeDashoffset={-t * 6} opacity={0.75} />
          <circle r={104} fill="url(#oil)" />
          {TOP.pap.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 3 ? '#c23a17' : '#8f220b'} opacity={0.85} />)}
          {TOP.par.map((p, i) => <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`} d="M0 14C-3 4 -16 6 -18 -6C-10 -6 -10 -18 0 -20C10 -18 10 -6 18 -6C16 6 3 4 0 14Z" fill={i % 2 ? '#4d8a2b' : '#326b1d'} />)}
          {TOP.chick.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${360 * t})`}><ellipse cx={5} cy={8} rx={25} ry={24} fill="#5c3d06" opacity={0.5} /><circle r={24} fill="url(#ck)" /><path d="M-4 -20Q4 -10 -2 4" stroke="#a86f28" strokeWidth={3} fill="none" /><ellipse cx={-9} cy={-10} rx={6} ry={4} fill="#fff" opacity={0.8} /></g>)}
        </g>
        <circle cx={CX} cy={CY} r={478} fill="url(#lite)" />
        <path d={`M${CX - 340} ${CY - 320}A466 466 0 0 1 ${CX - 40} ${CY - 464}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
