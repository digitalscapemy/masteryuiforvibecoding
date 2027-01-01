// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const C = ['#ff6f61', '#ffb02e', '#ffd84d', '#3fc1b0', '#2f8fe0', '#5b5fd6', '#b65fd0', '#ff6f9f', '#ff6f61'], CL = ['#ffa59a', '#ffd07a', '#ffec9a', '#8fe6da', '#86c4f7', '#9ea1f2', '#dba4ec', '#ffabc8', '#ffa59a'];
/** rak tabung uji beraras cecair berirama: aras naik turun seperti muzik. */
export const Z0885TestTubeTides: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="t"><path d="M-50 -10V470a50 50 0 0 0 100 0V-10Z" /></clipPath></defs>
        <rect width={W} height={H} fill="#fdf1e3" /><circle cx={960} cy={600} r={560} fill="#fbe3cb" />{[[180, 210], [1760, 170], [1690, 880], [230, 860]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 12 * wave(t, 1, i * 0.25)}) rotate(${t * 60 * (i % 2 ? 6 : -6)})`}>{rg(6, (j) => <g key={j}><path d={`M0 0L${44 * Math.cos(j * TAU / 6)} ${44 * Math.sin(j * TAU / 6)}`} stroke="#e8b893" strokeWidth={7} /><circle cx={50 * Math.cos(j * TAU / 6)} cy={50 * Math.sin(j * TAU / 6)} r={12} fill="#e8b893" /></g>)}<circle r={16} fill="#e8b893" /></g>)}
        <rect y={930} width={W} height={150} fill="#2b3a5c" /><rect y={930} width={W} height={10} fill="#45587f" />
        <rect x={230} y={830} width={1460} height={74} rx={14} fill="#a8683c" /><rect x={230} y={830} width={1460} height={14} rx={7} fill="#d08d58" /><path d="M260 904H330V934H250ZM1590 904H1660L1670 934H1590Z" fill="#8a5230" /><rect x={250} y={330} width={34} height={510} fill="#b87545" /><rect x={1636} y={330} width={34} height={510} fill="#b87545" />
        {C.map((c, i) => { const x = 380 + i * 145, f = 0.5 + 0.28 * wave(t, 2, -i * 0.11) + 0.13 * wave(t, 3, i * 0.23), ly = lp(470, 20, f), sl = 9 * Math.cos(TAU * (2 * t - i * 0.11)); return <g key={i} transform={`translate(${x} 318)`}><path d="M-50 -10V470a50 50 0 0 0 100 0V-10Z" fill="#fff" opacity={0.75} /><g clipPath="url(#t)"><path d={`M-60 ${ly + sl}Q-20 ${ly - 10} 0 ${ly}T60 ${ly - sl}V540H-60Z`} fill={c} /><path d={`M-60 ${ly + sl}Q-20 ${ly - 10} 0 ${ly}T60 ${ly - sl}v16Q20 ${ly + 26} 0 ${ly + 15}T-60 ${ly + sl + 16}Z`} fill={CL[i]} />{rg(5, (j) => { const k = fr(t * 2 + hs(i, j)), y = lp(505, ly + 14, k); return <circle key={j} cx={-28 + hs(j, i) * 56} cy={y} r={4 + 7 * hs(i, j + 3)} fill={CL[i]} opacity={Math.min(1, k * 6, (1 - k) * 8)} />; })}<path d="M22-10H50V520H10Z" fill="#000" opacity={0.07} /></g><path d="M-50 -10V470a50 50 0 0 0 100 0V-10" fill="none" stroke="#2b3a5c" strokeWidth={8} /><rect x={-62} y={-26} width={124} height={22} rx={11} fill="#2b3a5c" /><path d="M-30 30V420" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.65} />{rg(4, (j) => <path key={j} d={`M46 ${120 + j * 90}h-${j % 2 ? 16 : 26}`} stroke="#2b3a5c" strokeWidth={5} strokeLinecap="round" opacity={0.55} />)}</g>; })}
        <rect x={230} y={430} width={1460} height={54} rx={12} fill="#c98250" /><rect x={230} y={430} width={1460} height={12} rx={6} fill="#e5a877" />{C.map((c, i) => <ellipse key={i} cx={380 + i * 145} cy={457} rx={10} ry={10} fill="#8a5230" />)}
      </svg>
    </AbsoluteFill>
  );
};
