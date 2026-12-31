import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gelang simit bijan berputar seperti gear, grafik rata. 12 lilitan setiap gelang; putaran 60 darjah = 2 lilitan. */
const SEG = 12, S = 360 / SEG;
const SES = (() => { const r = mulberry32(6); return Array.from({length: 15}, () => ({a: r() * S, d: 128 + r() * 84, r: r() * 180, k: r() > 0.25})); })();
const DOT = (() => { const r = mulberry32(77); return Array.from({length: 40}, () => ({x: r() * W, y: r() * H, a: r() * 180, s: 0.8 + r() * 1.2, ph: r()})); })();
const pt = (d: number, a: number) => `${(Math.cos(a * TAU / 360) * d).toFixed(1)} ${(Math.sin(a * TAU / 360) * d).toFixed(1)}`;

const Simit: React.FC<{x: number; y: number; s: number; rot: number; sh: number}> = ({x, y, s, rot, sh}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(${sh} ${sh})`} opacity={0.28}><circle r={170} fill="none" stroke="#062b30" strokeWidth={110} /></g>
    <circle r={170} fill="none" stroke="#7a3410" strokeWidth={112} />
    <g transform={`rotate(${rot})`}>
      {Array.from({length: SEG}, (_, i) => (
        <g key={i} transform={`rotate(${i * S})`}>
          <path d={`M${pt(114, -8)}C${pt(128, 6)} ${pt(196, 8)} ${pt(224, 26)}C${pt(236, 34)} ${pt(226, 46)} ${pt(208, 42)}C${pt(176, 36)} ${pt(140, 30)} ${pt(114, 22)}Z`} fill={i % 2 ? '#c96f24' : '#b85d1a'} />
          <path d={`M${pt(122, 2)}C${pt(142, 12)} ${pt(190, 14)} ${pt(218, 30)}`} stroke="#f0a450" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d={`M${pt(114, 22)}C${pt(140, 30)} ${pt(176, 36)} ${pt(212, 42)}`} stroke="#7a3410" strokeWidth={6} fill="none" strokeLinecap="round" />
          {SES.map((q, k) => <ellipse key={k} rx={7.4} ry={3.8} transform={`rotate(${q.a}) translate(${q.d} 0) rotate(${q.r})`} fill={q.k ? '#ffeec4' : '#e9c98a'} />)}
        </g>
      ))}
    </g>
    <path d={`M${pt(206, 200)}A206 206 0 0 1 ${pt(206, 275)}`} stroke="#fff4d6" strokeWidth={12} opacity={0.45} fill="none" strokeLinecap="round" />
  </g>
);

export const M053SimitOrbit: React.FC = () => {
  const t = useT();
  const g = 60 * t;
  return (
    <AbsoluteFill style={{background: '#0f6d74'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <path d="M0 0H760L460 1080H0Z" fill="#15838a" /><path d="M1180 0H1920V1080H900Z" fill="#0b5c64" />
        <circle cx={1290} cy={540} r={620} fill="#f2b84b" opacity={0.14} /><circle cx={1290} cy={540} r={430} fill="#f2b84b" opacity={0.12} />
        {DOT.map((d, i) => <ellipse key={i} rx={8} ry={4} transform={`translate(${d.x} ${d.y + wave(t, 1, d.ph) * 14}) rotate(${d.a + 180 * t * (i % 2 ? 1 : -1)}) scale(${d.s})`} fill="#ffeec4" opacity={0.4} />)}
        <Simit x={1690} y={150} s={0.94} rot={g + 15} sh={26} />
        <Simit x={1690} y={930} s={0.94} rot={g + 15} sh={26} />
        <Simit x={840} y={990} s={0.66} rot={g} sh={26} />
        <Simit x={870} y={95} s={0.66} rot={g} sh={26} />
        <Simit x={1270} y={540} s={1.62} rot={-g} sh={20} />
      </svg>
    </AbsoluteFill>
  );
};
