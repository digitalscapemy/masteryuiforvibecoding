// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const CEL = (() => { const L = []; for (let j = -1; j < 4; j++) for (let i = -1; i < 5; i++) L.push([i * 480 + (j & 1 ? 240 : 0), j * 360 + 180, (i + j + 10) % 2]); return L; })();
/** bunga batik dengan urat litar: bunga berputar, titik lilin muncul. */
export const Z0988BatikCircuit: React.FC = () => {
  const t = useT();
  const Fl = ({k}) => { const a = (k ? -1 : 1) * t * 45, C = k ? ['#1f3a6b', '#3f6fa8', '#e9cf9a'] : ['#6b3212', '#b8692a', '#f0dcae']; return <g><g transform={`rotate(${a})`}>{rg(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -40C-46 -76 -46 -138 0 -176C46 -138 46 -76 0 -40Z" fill={C[1]} stroke={C[2]} strokeWidth={6} /><path d="M0 -60C-24 -84 -24 -124 0 -148C24 -124 24 -84 0 -60Z" fill={C[0]} /><path d="M0 -58V-112M0 -84L-11 -98M0 -96L11 -110" stroke={C[2]} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cy={-120} r={6} fill={C[2]} /></g>)}</g><g transform={`rotate(${-a * 2 + 22.5})`}>{rg(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -22C-20 -40 -18 -66 0 -82C18 -66 20 -40 0 -22Z" fill={C[2]} /><path d="M0 -34V-64" stroke={C[0]} strokeWidth={5} strokeLinecap="round" /></g>)}</g><circle r={30} fill={C[0]} stroke={C[2]} strokeWidth={6} />{rg(6, (i) => <circle key={i} cx={15 * Math.cos(i * TAU / 6)} cy={15 * Math.sin(i * TAU / 6)} r={4} fill={C[2]} />)}<circle r={4.5} fill={C[2]} />{rg(32, (i) => { const p = pol(0, 0, 196, i * TAU / 32); return <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={4.5 + 2.6 * wave(t, 2, i / 8)} fill={C[2]} />; })}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#2f170c" />{rg(90, (i) => <path key={i} d={`M${hs(i, 1) * W} ${hs(i, 2) * H}l${60 * (hs(i, 3) - 0.5)} ${60 * hs(i, 4)}l${70 * (hs(i, 5) - 0.5)} ${50 * hs(i, 6)}l${60 * (hs(i, 7) - 0.5)} ${50 * hs(i, 8)}`} stroke="#8a4a1c" strokeWidth={2} fill="none" opacity={0.6} />)}
        {CEL.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[[1, 1], [-1, 1]].map(([s, d]) => <g key={s} transform={`scale(${s} ${d})`}>{[['M150 110H186L210 134V180', 210, 180], ['M110 150V190L150 230H190', 190, 230], ['M176 76L214 76L240 102', 240, 102]].map(([dd, a, b], j) => <g key={j}><path d={dd} stroke="#d9a860" strokeWidth={6} fill="none" /><path d={dd} stroke="#fff3d0" strokeWidth={4} fill="none" strokeDasharray="12 48" strokeDashoffset={-t * 180} strokeLinecap="round" /><circle cx={a} cy={b} r={11} fill="#2f170c" stroke="#d9a860" strokeWidth={5} /><circle cx={a} cy={b} r={3.5 + 2 * wave(t, 2, j / 3)} fill="#fff3d0" /></g>)}</g>)}</g>)}
        {CEL.map(([x, y], i) => <g key={i} transform={`translate(${x + 240} ${y})`}>{rg(4, (j) => <path key={j} d="M0 -8C-15 -24 -15 -44 0 -58C15 -44 15 -24 0 -8Z" fill={j % 2 ? '#3f6fa8' : '#b8692a'} stroke="#f0dcae" strokeWidth={4} transform={`rotate(${j * 90 + 12 * wave(t, 1)})`} />)}<circle r={9} fill="#f0dcae" />{rg(8, (j) => { const p = pol(0, 0, 72, j * TAU / 8 + 0.39); return <circle key={`q${j}`} cx={p[0] * 0.72} cy={p[1] * 0.72} r={4.5 + 1.8 * wave(t, 2, j / 4)} fill="#f0dcae" />; })}</g>)}
        {CEL.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.86)`}><circle r={206} fill="#2f170c" /><Fl k={Math.round(y / 360 + 2) % 2} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
