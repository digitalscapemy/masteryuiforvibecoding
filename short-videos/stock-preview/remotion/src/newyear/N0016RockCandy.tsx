import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Dig, Svg, word} from './kit0104';
/** Empat hirisan gula batang bergolek pergi balik, digit tegak waktu berhenti. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'round', cx: 0, y: -74, h: 148})), COL = ['#ef476f', '#118ab2', '#06b07c', '#f78c1f'];
export const N0016RockCandy: React.FC = () => {
  const t = useT(), R = 196;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#ffe7ef,#ffd0de 62%,#f7a8c0 62%,#ffbdd0)'}}>
      <Svg>
        <defs>{COL.map((c, i) => <radialGradient key={i} id={`rf${i}`} cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a0020" stopOpacity="0.28" /></radialGradient>)}</defs>
        {Array.from({length: 11}, (_, i) => { const x = 60 + i * 180, c = COL[i % 4], h = 330 + ((i * 97) % 190); return <g key={i} transform={`translate(${x} 672) rotate(${wave(t, 1, i * 0.17) * 1.6})`}><rect x={-34} y={-h} width={68} height={h} rx={16} fill="#fff" /><g>{Array.from({length: Math.ceil(h / 46)}, (_, j) => <path key={j} d={`M-34 ${-h + j * 46 + 26}L34 ${-h + j * 46 + 4}L34 ${-h + j * 46 + 24}L-34 ${-h + j * 46 + 46}Z`} fill={c} opacity={0.55} />)}</g><rect x={-26} y={-h + 8} width={10} height={h - 20} rx={5} fill="#fff" opacity={0.7} /></g>; })}
        <rect y={672} width={W} height={408} fill="#f59ab6" /><rect y={672} width={W} height={12} fill="#fff" opacity={0.5} />
        {D.map((g, i) => { const x = 285 + i * 450, dx = 54 * (wave(t, 1, -i * 0.05) + 0 * 1) + 54 * Math.sin(TAU * i * 0.05), a = (dx / R) * (180 / Math.PI), c = COL[i], y = 640; return (
          <g key={i}>
            <ellipse cx={x + dx + 46} cy={y + R + 6} rx={R * 1.1} ry={26} fill="#a8365c" opacity={0.35} />
            <g transform={`translate(${x + dx} ${y})`}>
              <circle cx={56} cy={-26} r={R} fill="#fff" /><circle cx={56} cy={-26} r={R} fill={c} opacity={0.55} />
              {Array.from({length: 14}, (_, k) => <circle key={k} cx={56 - k * 4} cy={-26 + k * 1.86} r={R} fill="none" stroke={k % 4 < 2 ? c : '#fff'} strokeWidth={5} opacity={0.75} />)}
              <g transform={`rotate(${a})`}>
                <circle r={R} fill={c} />{Array.from({length: 24}, (_, k) => <path key={k} d={`M${Math.cos((k / 24) * TAU) * (R - 30)} ${Math.sin((k / 24) * TAU) * (R - 30)}L${Math.cos((k / 24) * TAU) * R} ${Math.sin((k / 24) * TAU) * R}A${R} ${R} 0 0 1 ${Math.cos(((k + 0.5) / 24) * TAU) * R} ${Math.sin(((k + 0.5) / 24) * TAU) * R}L${Math.cos(((k + 0.5) / 24) * TAU) * (R - 30)} ${Math.sin(((k + 0.5) / 24) * TAU) * (R - 30)}Z`} fill="#fff" />)}
                <circle r={R - 30} fill={c} /><circle r={R - 42} fill="#fffaf5" /><Dig g={g} w={40} c={c} /><Dig g={g} w={9} c="#fff" dx={-6} dy={-7} opacity={0.35} />
              </g>
              <circle r={R} fill={`url(#rf${i})`} /><path d={`M${-R * 0.82} ${-R * 0.34}A${R * 0.89} ${R * 0.89} 0 0 1 ${-R * 0.2} ${-R * 0.865}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
            </g>
          </g>); })}
        {Array.from({length: 70}, (_, i) => <rect key={i} x={(i * 283) % 1920} y={872 + ((i * 131) % 190)} width={7} height={7} fill="#fff" transform={`rotate(${i * 40} ${(i * 283) % 1920} ${872 + ((i * 131) % 190)})`} opacity={0.35 + 0.65 * Math.max(0, wave(t, 2, i * 0.137))} />)}
      </Svg>
    </AbsoluteFill>
  );
};
