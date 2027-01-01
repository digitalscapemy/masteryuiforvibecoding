// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const gear = (r, n, d = 10, hole = 0) => { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, w = TAU / n; [[-0.3, r], [-0.17, r + d], [0.17, r + d], [0.3, r]].forEach(([q, R], j) => { s += `${i || j ? 'L' : 'M'}${(Math.cos(a + q * w) * R).toFixed(1)} ${(Math.sin(a + q * w) * R).toFixed(1)}`; }); } return s + 'Z' + (hole ? `M${hole} 0A${hole} ${hole} 0 1 0 ${-hole} 0A${hole} ${hole} 0 1 0 ${hole} 0Z` : ''); };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const SH = [[150, 200, '#ff5a2a', '#ffb25e', 10], [214, 264, '#e8365a', '#ff8a8a', 14], [278, 328, '#a8369a', '#e48ae0', 18], [342, 392, '#5a46c8', '#a79bff', 22], [406, 456, '#2a6fd0', '#8ad0ff', 26]];
const sec = (r0, r1, a0, a1) => { const p = (R, a) => `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`, L = a1 - a0 > Math.PI ? 1 : 0; return `M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 ${L} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 ${L} 0 ${p(r0, a0)}Z`; };
/** Bola cangkerang bersarang mengira haba bintang, dipotong suku; setiap lapisan berputar berlawanan. */
export const Z0308NestedShells: React.FC = () => {
  const t = useT();
  const CX = 1180, CY = 540, pu = 1 + 0.03 * wave(t, 4), A0 = -0.08, A1 = Math.PI * 1.5 + 0.08;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.62" cy="0.5" r="0.85"><stop offset="0" stopColor="#3a1230" /><stop offset="0.5" stopColor="#160a28" /><stop offset="1" stopColor="#06040f" /></radialGradient><radialGradient id="st"><stop offset="0" stopColor="#fffef0" /><stop offset="0.55" stopColor="#ffe58a" /><stop offset="1" stopColor="#ff9a2a" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffb04a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff5a2a" stopOpacity="0" /></radialGradient><clipPath id="cut"><path d={`M0 0L600 0L600 620L-620 620L-620 -620L0 -620Z`} /></clipPath><clipPath id="win"><path d="M0 0H700V-700H0Z" /></clipPath></defs>
<rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 233) % 1080} r={1 + (i % 3) * 0.8} fill="#ffe6f0" opacity={0.25 + 0.5 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.17))} />)}
<g transform={`translate(${CX} ${CY})`}><circle r={620} fill="url(#gw)" opacity={0.3} />
<g clipPath="url(#win)">{[...SH].reverse().map(([a, b, c, d, n], i) => <g key={i}><circle r={b} fill={c} opacity={0.24} /><circle r={a} fill="#0c0618" opacity={0.55} /></g>)}<circle r={460} fill="url(#gw)" opacity={0.75} />{SH.map(([a, b, c, d, n], i) => <g key={i} transform={`rotate(${(i % 2 ? -1 : 1) * t * 360 * (i < 2 ? 2 : 1)})`}>{Array.from({length: n}, (_, k) => <circle key={k} cx={Math.cos((k / n) * TAU) * (b + 6)} cy={Math.sin((k / n) * TAU) * (b + 6)} r={6} fill={d} />)}<circle r={b + 6} fill="none" stroke={d} strokeWidth={2} opacity={0.5} /></g>)}</g>
<g clipPath="url(#cut)">{[...SH].reverse().map(([a, b, c, d, n], ii) => { const i = 4 - ii, rot = (i % 2 ? -1 : 1) * t * 360 * (i < 2 ? 2 : 1); return <g key={i}><circle r={b} fill={c} /><circle r={b} fill="none" stroke={d} strokeWidth={5} /><circle r={a} fill="#0c0618" /><g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, k) => { const q = TAU / n, g = pulse(t * 4 % 1, ((k / n) * 2 + i * 0.16) % 1, 0.13); return <g key={k}><path d={sec(a + 8, b - 9, k * q + 0.03, k * q + q - 0.05)} fill={g > 0.5 ? d : '#000'} opacity={g > 0.5 ? 0.95 : 0.22} /><path d={`M${Math.cos(k * q + q * 0.5) * (a + 16)} ${Math.sin(k * q + q * 0.5) * (a + 16)}L${Math.cos(k * q + q * 0.5) * (b - 16)} ${Math.sin(k * q + q * 0.5) * (b - 16)}`} stroke={d} strokeWidth={4} opacity={0.7} /></g>; })}</g></g>; })}</g>
{SH.map(([a, b, c, d], i) => <g key={i}><path d={`M${a} 0H${b}M0 ${-a}V${-b}`} stroke="#fff" strokeWidth={7} opacity={0.9} /><rect x={a} y={-11} width={b - a} height={22} rx={5} fill={d} /><rect x={-11} y={-b} width={22} height={b - a} rx={5} fill={d} /></g>)}
{Array.from({length: 18}, (_, i) => { const u = (t * 4 + i / 18) % 1, a = -0.1 - (i % 9) * 0.172, q = 130 + u * 430; return <path key={i} d={`M${Math.cos(a) * q} ${Math.sin(a) * q}L${Math.cos(a) * (q + 42)} ${Math.sin(a) * (q + 42)}`} stroke={u < 0.3 ? '#fff0a8' : u < 0.6 ? '#ff9ac0' : '#9ad4ff'} strokeWidth={6} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
<circle r={230 * pu} fill="url(#gw)" /><circle r={112 * pu} fill="url(#st)" /><g transform={`rotate(${t * 120})`}>{[0, 120, 240].map((a) => <path key={a} d="M-70 -20Q-20 -46 30 -24Q0 -8 -30 6T-70 -20Z" fill="#fff" opacity={0.35} transform={`rotate(${a})`} />)}</g></g>
    </svg></AbsoluteFill>
  );
};
