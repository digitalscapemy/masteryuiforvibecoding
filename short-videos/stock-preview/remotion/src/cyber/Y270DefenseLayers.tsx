import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: teras data di tengah, lapisan cakera pertahanan (tembok, kunci, tapis, radar) terpisah sepanjang paksi condong. */
const E = 0.42; // nisbah elips
const arc = (r: number, a0: number, a1: number) => { const p = (a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * E).toFixed(1)}`; return `M${p(a0)}A${r} ${r * E} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`; };
const seg = (r0: number, r1: number, a0: number, a1: number) => { const p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * E).toFixed(1)}`; return `M${p(r0, a0)}A${r0} ${r0 * E} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(r0, a1)}L${p(r1, a1)}A${r1} ${r1 * E} 0 ${a1 - a0 > Math.PI ? 1 : 0} 0 ${p(r1, a0)}Z`; };
const Ring: React.FC<{r0: number; r1: number; h: number; n: number; rot: number; gap: number; c: [string, string, string]; hl?: number}> = ({r0, r1, h, n, rot, gap, c, hl = 0}) => {
  const S = Array.from({length: n}, (_, i) => ({a: ((((i / n) * TAU + rot) % TAU) + TAU) % TAU, i})).sort((x, y) => Math.sin(x.a + Math.PI / n) - Math.sin(y.a + Math.PI / n));
  return <g>{S.map(({a, i}) => { const a1 = a + TAU / n - gap, m = 20, side: string[] = [], inn: string[] = []; for (let k = 0; k < m; k++) { const u = a + ((a1 - a) * k) / m, v = a + ((a1 - a) * (k + 1)) / m, md = (u + v) / 2; const Q = (r: number, z: number) => `${(Math.cos(z) * r).toFixed(1)} ${(Math.sin(z) * r * E).toFixed(1)}`; const q = (r: number) => `M${Q(r, u)}L${Q(r, v)}l0 ${h}L${(Math.cos(u) * r).toFixed(1)} ${(Math.sin(u) * r * E + h).toFixed(1)}Z`; if (Math.sin(md) > 0) side.push(q(r1)); else inn.push(q(r0)); } const ends = [a, a1].map((z) => `M${(Math.cos(z) * r0).toFixed(1)} ${(Math.sin(z) * r0 * E).toFixed(1)}L${(Math.cos(z) * r1).toFixed(1)} ${(Math.sin(z) * r1 * E).toFixed(1)}l0 ${h}L${(Math.cos(z) * r0).toFixed(1)} ${(Math.sin(z) * r0 * E + h).toFixed(1)}Z`); return <g key={i}><path d={inn.join('')} fill={c[2]} stroke={c[2]} />{gap ? <path d={ends.join('')} fill={c[2]} /> : null}<path d={side.join('')} fill={c[1]} stroke={c[1]} /><path d={seg(r0, r1, a, a1)} fill={c[0]} /><path d={arc(r1 - 3, a + 0.02, a1 - 0.02)} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />{hl ? <path d={seg(r0, r1, a, a1)} fill="#fff" opacity={hl * Math.max(0, Math.sin(TAU * (i / n)))} /> : null}</g>; })}</g>;
};

export const Y270DefenseLayers: React.FC = () => {
  const t = (useT() + 0.4) % 1, e = 0.5 - 0.5 * Math.cos(TAU * t), k = 0.3 + 0.7 * (e * e * (3 - 2 * e)), X = 690, Y = 560;
  const L = [-370, -215, 0, 190, 345].map((z) => z * k);
  return (
    <AbsoluteFill style={{background: '#eef4fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset="0.6" stopColor="#e2ecf7" /><stop offset="1" stopColor="#bdd1e8" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#28466e" stopOpacity="0.4" /><stop offset="1" stopColor="#28466e" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffb35c" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={X} cy={Y + 420} r={120 + i * 74} fill="none" stroke="#9db8d6" strokeWidth={1.6} opacity={0.2} transform={`translate(0 ${(Y + 420) * (1 - E)}) scale(1 ${E})`} />)}
        <ellipse cx={X} cy={Y + 430} rx={470} ry={84} fill="url(#sh)" />
        <path d={`M${X} ${Y + L[4] + 40}V${Y + L[0] - 60}`} stroke="#f28a35" strokeWidth={4} strokeDasharray="13 10" strokeDashoffset={-t * 23 * 8} />
        {/* 5: tapak radar */}
        <g transform={`translate(${X} ${Y + L[4]})`}><Ring r0={30} r1={330} h={26} n={1} rot={0} gap={0} c={['#dbe7f4', '#a9bfd8', '#8aa3c0']} /><path d={seg(34, 322, TAU * t * 1 - 0.9, TAU * t)} fill="#3f86d6" opacity={0.35} />{[110, 190, 270].map((r) => <path key={r} d={arc(r, 0, TAU - 0.001)} stroke="#6b93c2" strokeWidth={3} fill="none" />)}<path d={`M${Math.cos(TAU * t) * 34} ${Math.sin(TAU * t) * 34 * E}L${Math.cos(TAU * t) * 322} ${Math.sin(TAU * t) * 322 * E}`} stroke="#2560a8" strokeWidth={5} />{[[0.8, 230], [2.6, 150], [4.3, 280]].map(([a, r], i) => { const d = (((TAU * t - a) % TAU) + TAU) % TAU; return <ellipse key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * E} rx={13} ry={7} fill="#f28a35" opacity={Math.exp(-d * 0.8)} />; })}</g>
        {/* 4: penapis berlubang */}
        <g transform={`translate(${X} ${Y + L[3]})`}><Ring r0={96} r1={286} h={20} n={6} rot={-TAU * t / 6} gap={0.06} c={['#7fb8f0', '#3f86d6', '#2560a8']} />{[136, 190, 244].map((r, j) => Array.from({length: 12 + j * 6}, (_, i) => { const a = (i / (12 + j * 6)) * TAU - (TAU * t) / 6; return <ellipse key={`${j}${i}`} cx={Math.cos(a) * r} cy={Math.sin(a) * r * E} rx={8} ry={4.4} fill="#1d4b86" />; }))}</g>
        {/* teras */}
        <g transform={`translate(${X} ${Y + L[2]})`}><circle cy={10} r={210} fill="url(#gl)" opacity={0.75 + 0.2 * wave(t, 3)} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${60 - i * 52})`}><path d={`M-92 0V34A92 ${92 * E} 0 0 0 92 34V0Z`} fill={i % 2 ? '#e07f28' : '#cc6a16'} /><ellipse rx={92} ry={92 * E} fill="#ffb45c" /><ellipse rx={74} ry={74 * E} fill="#f58f32" /><circle cx={-50} cy={42} r={6} fill="#fff" opacity={0.6 + 0.4 * wave(t, 3, i * 0.3)} /><path d="M-26 50Q10 54 44 46" stroke="#ffd9a8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}</g>
        {/* 2: gelang kunci berputar */}
        <g transform={`translate(${X} ${Y + L[1]})`}><Ring r0={150} r1={272} h={34} n={8} rot={TAU * t / 8 * 2} gap={0.12} c={['#ffffff', '#c3d3e4', '#93a9c1']} />{Array.from({length: 8}, (_, i) => { const a = ((i + 0.47) / 8) * TAU + (TAU * t) / 4; return <g key={i} transform={`translate(${Math.cos(a) * 211} ${Math.sin(a) * 211 * E}) scale(1 0.6)`}><circle r={18} fill="#3f86d6" /><path d="M-7 0L-2 6L8 -6" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}</g>
        {/* 1: perisai atas */}
        <g transform={`translate(${X} ${Y + L[0]})`}><Ring r0={40} r1={330} h={28} n={5} rot={-TAU * t / 5} gap={0.05} c={['#5b9bea', '#2f6fc0', '#1f5096']} /><g transform={`scale(1 ${E})`}><circle r={190} fill="#eaf3ff" /><circle r={190} fill="none" stroke="#1f5096" strokeWidth={9} /><path d="M0 -130C44 -106 84 -102 116 -106C122 -10 90 76 0 126C-90 76 -122 -10 -116 -106C-84 -102 -44 -106 0 -130Z" fill="#f58f32" stroke="#cc6a16" strokeWidth={9} strokeLinejoin="round" /><path d="M-46 -4L-12 34L54 -46" stroke="#fff" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
        {/* penunjuk */}
        {L.map((z, i) => { const r = [330, 272, 96, 286, 330][i], y = Y + z + [10, 14, 20, 8, 12][i]; return <g key={i} opacity={0.25 + 0.75 * e}><path d={`M${X + r + 14} ${y}H${X + 420}`} stroke="#5b7ea6" strokeWidth={3.5} /><circle cx={X + r + 14} cy={y} r={7} fill="#f28a35" /><rect x={X + 430} y={y - 22} width={44} height={44} rx={12} fill="#2f6fc0" /><path d={['M-10 -8H10V2Q8 10 0 13Q-8 10 -10 2Z', 'M-10 -2H10V12H-10ZM-6 -2V-7A6 6 0 0 1 6 -7V-2', 'M-10 -8H10M-10 0H10M-10 8H10', 'M-12 -9H12L3 2V12L-3 8V2Z', 'M-11 8A11 11 0 0 1 11 8M-5 8A5 5 0 0 1 5 8'][i]} transform={`translate(${X + 452} ${y})`} stroke="#fff" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
