import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const YR = [2, 0, 2, 8];
const SG: Record<number, number[][]> = {2: [[0, 90], [0, 40], [40, 0], [180, 0], [220, 40], [220, 200], [180, 240], [60, 330], [0, 400], [0, 520], [220, 520]], 0: [[40, 0], [180, 0], [220, 40], [220, 480], [180, 520], [40, 520], [0, 480], [0, 40], [40, 0]], 8: [[110, 250], [40, 250], [0, 210], [0, 40], [40, 0], [180, 0], [220, 40], [220, 210], [180, 250], [40, 250], [0, 290], [0, 480], [40, 520], [180, 520], [220, 480], [220, 290], [180, 250]]};
const r = mulberry32(757);
const TR = Array.from({length: 54}, (_, i) => { let x = Math.floor(r() * 48) * 40, y = Math.floor(r() * 27) * 40; const p = [[x, y]]; let a = Math.floor(r() * 4) * 2; for (let k = 0; k < 4; k++) { const l = (2 + Math.floor(r() * 5)) * 40, d = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][a % 8]; x += d[0] * l; y += d[1] * l; p.push([x, y]); a += r() > 0.5 ? 1 : 7; } return p; });
/** Laluan papan litar membentuk 2028 dengan nadi elektrik mengalir. */
export const N0757CircuitPulse: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c3a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#17614a" /><stop offset="1" stopColor="#08281e" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{TR.map((p, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={`M${pt(p)}`} stroke="#2f8a68" strokeWidth={6} opacity={0.75} /><path d={`M${pt(p)}`} stroke="#9dffcf" strokeWidth={6} pathLength={100} strokeDasharray="7 93" strokeDashoffset={-t * 100 * (1 + (i % 2)) - i * 17} strokeLinecap="round" opacity={0.8} />{[p[0], p[4]].map((q, k) => <circle key={k} cx={q[0]} cy={q[1]} r={9} fill="#0c3a2c" stroke="#2f8a68" strokeWidth={6} />)}</g>)}
{YR.map((d, n) => { const X = 225 + n * 400, D = `M${pt(SG[d])}`, e = d === 2 ? [SG[2][0], SG[2][10]] : []; return <g key={n} transform={`translate(${X} 250)`} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={D} stroke="#08281e" strokeWidth={118} opacity={0.85} />{[-26, 0, 26].map((o) => <g key={o} transform={`translate(110 260) scale(${1 + o / 155} ${1 + o / 330}) translate(-110 -260)`}><path d={D} stroke="#8a6a1e" strokeWidth={17} transform="translate(3 4)" /><path d={D} stroke="#f2c64a" strokeWidth={15} /><path d={D} stroke="#fff3b8" strokeWidth={4} opacity={0.6} /><path d={D} stroke="#fffbe0" strokeWidth={15} pathLength={100} strokeDasharray="5 45" strokeDashoffset={-t * 100 * (o ? 1 : 2) - o * 0.7 - n * 12} /><path d={D} stroke="#7dffc4" strokeWidth={34} pathLength={100} strokeDasharray="5 45" strokeDashoffset={-t * 100 * (o ? 1 : 2) - o * 0.7 - n * 12} opacity={0.28} />{e.map((q, k) => <circle key={k} cx={q[0]} cy={q[1]} r={15} fill="#0c3a2c" stroke="#f2c64a" strokeWidth={9} />)}</g>)}</g>; })}
{[[90, 120, 130, 90], [1780, 960, 150, 100], [960, 1000, 120, 70], [110, 950, 100, 100]].map(([x, y, w, h], i) => <g key={i} transform={`translate(${x} ${y})`}>{Array.from({length: 6}, (_, k) => <path key={k} d={`M${-w / 2 + 12 + k * (w - 24) / 5} ${-h / 2 - 16}V${h / 2 + 16}`} stroke="#c9d3cf" strokeWidth={7} />)}<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#131a18" /><circle cx={-w / 2 + 18} cy={-h / 2 + 18} r={6} fill="#4a5a54" /><circle cx={w / 2 - 20} cy={h / 2 - 18} r={8} fill="#ff5a4a" opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, i * 0.3))} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
