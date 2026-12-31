import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Corak art deco: rangkaian rantai tembaga membentuk grid belah ketupat, kad dan mangga di setiap petak; menganjak satu kala pepenjuru. */
const CP = '#d98d4f', CL = '#f8cf9a', CD = '#8a4a1f', G0 = '#0c3b2e', G1 = '#124e3d', G2 = '#1a6650', DX = 384, DY = 360;

const Chain: React.FC<{x0: number; y0: number; x1: number; y1: number; n: number; o: number}> = ({x0, y0, x1, y1, n, o}) => { const a = (Math.atan2(y1 - y0, x1 - x0) * 360) / TAU, l = Math.hypot(x1 - x0, y1 - y0) / n; return <g transform={`translate(${x0} ${y0}) rotate(${a})`}>{[0, 1].map((k) => Array.from({length: n}, (_, i) => i % 2 === k ? <g key={i} transform={`translate(${(i + 0.5) * l} 0)`}>{k ? <><rect x={-l * 0.86} y={-5} width={l * 1.72} height={10} rx={5} fill={CD} /><rect x={-l * 0.82} y={-4} width={l * 1.64} height={5} rx={2.5} fill={CL} /></> : <><rect x={-l * 0.74} y={-11.5} width={l * 1.48} height={23} rx={11.5} fill="none" stroke={CD} strokeWidth={9} /><rect x={-l * 0.74} y={-11.5} width={l * 1.48} height={23} rx={11.5} fill="none" stroke={CP} strokeWidth={5.5} /></>}</g> : null))}<rect width={o * 0} height={0} /></g>; };

export const W149ChainCardPattern: React.FC = () => {
  const t = useT(), ox = -t * DX, oy = -t * DY;
  const cells: {x: number; y: number; k: number; i: number; j: number}[] = [];
  for (let j = -1; j < 9; j++) for (let i = -1; i < 8; i++) cells.push({x: i * DX + (j % 2 ? DX / 2 : 0), y: (j * DY) / 2, k: ((j % 2) + 2) % 2, i, j});
  return (
    <AbsoluteFill style={{background: G0}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="cm" cx=".5" cy=".5" r=".62"><stop offset="0" stopColor={G0} stopOpacity=".5" /><stop offset=".5" stopColor={G0} stopOpacity=".16" /><stop offset="1" stopColor="#041a13" stopOpacity=".6" /></radialGradient><linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={CL} /><stop offset=".5" stopColor={CP} /><stop offset="1" stopColor={CD} /></linearGradient>
          <g id="fan">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-150 + i * 30} 0A${150 - i * 30} ${150 - i * 30} 0 0 1 ${150 - i * 30} 0`} fill={i % 2 ? G1 : G2} stroke={CD} strokeWidth={2.5} />)}</g>
          <g id="lock"><path d="M-26 -8V-34A26 26 0 0 1 26 -34V-8" stroke={CD} strokeWidth={17} fill="none" /><path d="M-26 -8V-34A26 26 0 0 1 26 -34V-8" stroke={CL} strokeWidth={10} fill="none" /><path d="M-46 -12H46V44L0 66L-46 44Z" fill="url(#cd)" stroke={CD} strokeWidth={5} /><path d="M-34 -2H34V38L0 54L-34 38Z" fill="none" stroke={G0} strokeWidth={3.5} /><circle cy={14} r={9} fill={G0} /><path d="M-4 16L-8 38H8L4 16Z" fill={G0} /></g>
          <g id="card"><rect x={-84} y={-54} width={168} height={108} rx={12} fill={G0} stroke={CP} strokeWidth={6} /><rect x={-73} y={-43} width={146} height={86} rx={6} fill="none" stroke={CD} strokeWidth={2.5} /><rect x={-84} y={-32} width={168} height={19} fill={CP} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M73 43L${-6 + i * 18} ${43}A${79 - i * 18} ${40 - i * 8} 0 0 1 73 ${3 + i * 8}Z`} fill={i % 2 ? G0 : CP} opacity={0.85} />)}<path d="M-60 4H-30V26H-60Z" fill={CL} /></g></defs>
        <rect width={W} height={H} fill={G0} />
        <g transform={`translate(${ox} ${oy})`}>
          {cells.map((c, i) => <use key={i} href="#fan" x={c.x} y={c.y + 90} />)}{cells.map((c, i) => <use key={`b${i}`} href="#fan" transform={`translate(${c.x} ${c.y + 90}) scale(.0 .0)`} />)}
          {cells.map((c, i) => <path key={i} d={`M${c.x} ${c.y - DY / 2 + 22}L${c.x + DX / 2 - 22} ${c.y}L${c.x} ${c.y + DY / 2 - 22}L${c.x - DX / 2 + 22} ${c.y}Z`} fill={c.k ? G1 : G0} stroke={CD} strokeWidth={3} opacity={0.93} />)}
          {cells.map((c, i) => { const ph = wave(t, 2, (((c.i % 5) * 2 + c.j) % 10) * 0.1), tw = wave(t, 1, c.j * 0.0 + (c.k ? 0.25 : 0)); return c.k ? <g key={i}>{Array.from({length: 16}, (_, q) => <path key={q} d={`M${c.x} ${c.y}m0 -92V0`} stroke="none" />)}<use href="#lock" transform={`translate(${c.x} ${c.y}) rotate(${tw * 9}) scale(1.16)`} /></g> : <g key={i}><use href="#card" transform={`translate(${c.x} ${c.y}) scale(${(0.35 + 0.65 * Math.abs(Math.cos(Math.PI * (t + (c.k ? 0.5 : 0))))).toFixed(4)} 1)`} />{void ph}</g>; })}
          {cells.map((c, i) => <g key={i}><Chain x0={c.x} y0={c.y - DY / 2} x1={c.x + DX / 2} y1={c.y} n={9} o={0} /><Chain x0={c.x} y0={c.y - DY / 2} x1={c.x - DX / 2} y1={c.y} n={9} o={0} /></g>)}
          {cells.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y - DY / 2}) rotate(${t * 90})`}><path d="M0 -29L29 0L0 29L-29 0Z" fill={CD} /><path d="M0 -23L23 0L0 23L-23 0Z" fill="url(#cd)" /><circle r={7} fill={G0} /></g>)}
        </g>
        <path d={`M${-700 + t * 3300} -20h260l-600 1120h-260Z`} fill="#fff" opacity={0.055} /><rect width={W} height={H} fill="url(#cm)" />
      </svg>
    </AbsoluteFill>
  );
};
