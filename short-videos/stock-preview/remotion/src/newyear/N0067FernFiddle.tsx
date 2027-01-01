import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Dig, Svg, sm, word} from './kit0104';
/** Seni garis: pelepah paku-pakis ikut lengkung 2028, anak daun membuka bergilir. */
const G = word({y: 240, h: 560, font: 'script', gap: 20}), P = G.map((g) => g.pts(15));
const coil = (k: number) => Array.from({length: 46}, (_, i) => { const a = i * 0.3, r = (46 - i) * 0.95 * k; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('');
export const N0067FernFiddle: React.FC = () => {
  const t = useT(), I = '#17402a';
  return (
    <AbsoluteFill style={{background: '#f6f0e1'}}>
      <Svg>
        {Array.from({length: 8}, (_, i) => { const x = [70, 330, 1610, 1850, 90, 1830, 700, 1240][i], y = [1000, 1060, 1060, 1000, 60, 80, 1050, 1050][i], s = i < 4 ? 1.5 : 1.05; return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${(i % 2 ? 1 : -1) * 8 + 5 * wave(t, 1, i * 0.13)})`} opacity={0.5}><path d="M0 60Q-6 0 0 -44" stroke="#8fae86" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={coil(0.9)} transform={`translate(-41 -44) rotate(${14 * wave(t, 1, i * 0.13)} 41 0)`} stroke="#8fae86" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
        {P.map((p, gi) => p.map((q, i) => { const k = 0.34 + 0.66 * sm(-0.75, 0.5, wave(t, 1, 0.22 - q.u * 0.35 - gi * 0.07)), L = (34 + 20 * Math.sin(q.u * Math.PI)) * k, sw = 5 * wave(t, 2, q.u * 1.3 + gi * 0.2); return i > 0 && i < p.length - 1 && [-1, 1].map((s) => <g key={`${gi}-${i}-${s}`} transform={`translate(${q.x} ${q.y}) rotate(${(q.a * 180) / Math.PI + s * (62 + (1 - k) * 46) + sw})`}><path d={`M0 0C${L * 0.25} ${-L * 0.3} ${L * 0.8} ${-L * 0.26} ${L} 0C${L * 0.8} ${L * 0.22} ${L * 0.25} ${L * 0.24} 0 0Z`} fill={i % 2 ? '#5f9a5b' : '#f6f0e1'} stroke={I} strokeWidth={3.2} /><path d={`M4 0H${L * 0.8}`} stroke={i % 2 ? '#dcebc8' : I} strokeWidth={1.8} /></g>); }))}
        <Dig g={G} w={12} c={I} /><Dig g={G} w={5} c="#a9cf8e" />
        {P.map((p, gi) => { if (G[gi].ch !== '2') return null; const a = p[0]; return <g key={gi} transform={`translate(${a.x} ${a.y}) rotate(${(a.a * 180) / Math.PI})`}><g transform={`rotate(${12 * wave(t, 1, gi * 0.1)})`}><path d={coil(0.72)} transform="translate(-8 34) rotate(-88)" stroke={I} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={coil(0.72)} transform="translate(-8 34) rotate(-88)" stroke="#a9cf8e" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g></g>; })}
      </Svg>
    </AbsoluteFill>
  );
};
