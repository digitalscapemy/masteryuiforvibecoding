import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const C = ['#1d4fd8', '#8a1230', '#2f8fe8', '#c22347', '#123a9c', '#e8a92c', '#4a1a8a', '#36b6d8'];
/** Tingkap ros kaca warna bertema kosmik: planet dan komet berputar. */
export const N0792CosmicRoseGlass: React.FC = () => {
  const t = useT();
  const gl = (i: number, k = 1) => 0.78 + 0.22 * wave(t, 1, i * 0.137 * k);
  const sec = (n: number, r0: number, r1: number, i: number, g = 0) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU; const p = (q: number, r: number) => `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; return `M${p(a, r0)}L${p(a, r1)}A${r1} ${r1} 0 0 1 ${p(b, r1)}L${p(b, r0)}A${r0} ${r0} 0 0 0 ${p(a, r0)}Z`; };
  const petal = (r0: number, r1: number, w: number) => `M0 ${-r0}Q${w} ${-(r0 + r1) * 0.5} 0 ${-r1}Q${-w} ${-(r0 + r1) * 0.5} 0 ${-r0}Z`;
  return (
    <AbsoluteFill style={{background: '#0a0a18'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="h"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="p" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></radialGradient></defs><rect width={W} height={H} fill="#14122a" />
<g stroke="#0b0912" strokeWidth={9} strokeLinejoin="round"><g transform="translate(960 540)">{Array.from({length: 32}, (_, i) => <path key={i} d={sec(32, 760, 1180, i)} fill={C[(i * 3) % 8]} opacity={gl(i) * 0.72} />)}{Array.from({length: 48}, (_, i) => <path key={i} d={sec(48, 640, 760, i)} fill={i % 2 ? '#8a1230' : '#1d3fae'} opacity={gl(i, 2)} />)}
<g transform={`rotate(${t * 60})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 -330Q84 -470 74 -500Q96 -600 0 -640Q-96 -600 -74 -500Q-84 -470 0 -330Z`} fill={i % 2 ? '#2f8fe8' : '#c22347'} opacity={gl(i % 2)} /><path d="M0 -344L24 -470L0 -500L-24 -470Z" fill="#e8a92c" opacity={gl(i % 2 + 3)} /></g>)}</g>
<g transform={`rotate(${-t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={sec(24, 268, 330, i)} fill={i % 2 ? '#e8a92c' : '#4a1a8a'} opacity={gl(i % 2, 3)} />)}</g>{Array.from({length: 16}, (_, i) => <path key={i} d={petal(70, 268, 92)} fill={i % 2 ? '#123a9c' : '#1d6fe0'} opacity={gl(i % 2)} transform={`rotate(${i * 22.5 + t * 45})`} />)}
{Array.from({length: 16}, (_, i) => <path key={i} d={`M0 ${-64}L22 -106L0 -150L-22 -106Z`} fill={i % 2 ? '#ffd34a' : '#ff9a2c'} transform={`rotate(${i * 22.5 - t * 90})`} />)}<circle r={70} fill="#ffe07a" /></g>
{[[0, 78, '#d8763a', 0], [0.25, 62, '#36b6d8', 1], [0.5, 84, '#c9a24a', 2], [0.75, 56, '#b04ad0', 0]].map(([o, R, c, k]: any, i) => { const a = TAU * (t + o), x = 960 + Math.cos(a) * 800, y = 540 + Math.sin(a) * 430; return <g key={i} transform={`translate(${x} ${y})`}>{k === 2 && <ellipse rx={R * 1.75} ry={R * 0.46} fill="none" stroke="#0b0912" strokeWidth={34} transform="rotate(-20)" />}{k === 2 && <ellipse rx={R * 1.75} ry={R * 0.46} fill="none" stroke="#ffe29a" strokeWidth={18} transform="rotate(-20)" />}<circle r={R} fill={c} />{[-0.45, 0.05, 0.5].map((q, j) => { const w = Math.sqrt(1 - q * q) * R; return <path key={j} d={`M${-w} ${q * R}Q0 ${q * R + 26} ${w} ${q * R}`} fill="none" strokeWidth={7} />; })}<circle r={R} fill="url(#p)" stroke="none" />{k === 2 && <path d={`M${-R * 1.68} ${R * 0.42}Q0 ${R * 0.72} ${R * 1.6} ${-R * 0.7}`} fill="none" stroke="#ffe29a" strokeWidth={15} />}</g>; })}
<g transform={`translate(960 540) rotate(${-t * 360 - 40})`}><g transform="translate(560 0)"><path d="M0 -46L-26 120L-60 260L0 200L60 260L26 120Z" fill="#9fe4ff" /><path d="M0 -30L-10 110L0 200L10 110Z" fill="#fff" /><circle cy={-20} r={46} fill="#fff6d0" /><path d="M0 -66V26M-46 -20H46" strokeWidth={6} /></g></g></g>
<ellipse cx={960 + 500 * wave(t, 1)} cy={480} rx={620} ry={520} fill="url(#h)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
