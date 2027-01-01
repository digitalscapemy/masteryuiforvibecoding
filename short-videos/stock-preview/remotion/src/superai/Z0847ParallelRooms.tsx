// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const RW = 480, V = [{w: '#f4c9a8', s: '#d9654a', l: '#3f7d78', c: 0, p: 1, f: '#8a4b2c'}, {w: '#bfdccf', s: '#e8a63c', l: '#c44f3a', c: 1, p: 0.6, f: '#7a4a30'}, {w: '#f3dd9c', s: '#3f7d78', l: '#7d4f8a', c: 2, p: 1.35, f: '#8a4b2c'}, {w: '#cfc6e2', s: '#7d4f8a', l: '#e08a2c', c: 3, p: 0.85, f: '#7a4a30'}];
const Cat = () => <g fill="#2b2430"><path d="M-36 0Q-44-44-8-48Q30-50 34 0Z" /><circle cx={-22} cy={-56} r={19} /><path d="M-40-62l2-22 14 12ZM-4-62l-2-22-14 12Z" /></g>;
const Room = ({k, t}) => { const v = V[k]; return <g>
  <rect width={RW} height={520} fill={v.w} />{rg(8, (i) => <path key={i} d={`M${30 + i * 60} 0V470`} stroke="#fff" strokeWidth={4} opacity={0.3} />)}<rect y={470} width={RW} height={50} fill={v.f} /><rect y={462} width={RW} height={12} fill="#fff6e6" />
  <rect x={54} y={90} width={150} height={170} rx={6} fill="#fff6e6" /><rect x={66} y={102} width={126} height={146} fill={['#8fc7e8', '#f2a07a', '#2a2f66', '#a8d4b8'][k]} />{k === 2 ? <circle cx={150} cy={140} r={18} fill="#fff3cd" /> : <circle cx={k === 1 ? 128 : 108} cy={k === 1 ? 210 : 144} r={22} fill="#fff3cd" />}<path d="M66 224q34-34 64-8t62-14v46H66Z" fill={['#5a9a72', '#8a4b5c', '#1b1f4a', '#3f7d58'][k]} /><path d="M129 102V248M66 175H192" stroke="#fff6e6" strokeWidth={7} />
  <rect x={286} y={76} width={110} height={84} fill="#5b3a2a" /><rect x={296} y={86} width={90} height={64} fill="#fff6e6" />{k % 2 ? <circle cx={341} cy={118} r={22} fill={v.s} /> : <path d="M312 142l29-46 29 46Z" fill={v.s} />}
  <path d={`M${k === 3 ? 372 : 410} 470V250`} stroke="#3a2a24" strokeWidth={8} /><path d={`M${(k === 3 ? 372 : 410) - 46} 256l18-64h56l18 64Z`} fill={v.l} /><path d={`M${(k === 3 ? 372 : 410) - 46} 256h92l60 206h-212Z`} fill="#fff3c0" opacity={0.22 + 0.06 * wave(t, 3, k / 4)} />
  <g transform={`translate(${k === 3 ? 236 : 262} 462)`}><rect x={-104} y={-116} width={208} height={80} rx={26} fill={v.s} /><rect x={-126} y={-74} width={44} height={60} rx={18} fill={v.s} /><rect x={82} y={-74} width={44} height={60} rx={18} fill={v.s} /><rect x={-92} y={-58} width={184} height={36} rx={12} fill="#fff" opacity={0.28} /><path d="M-96-14l-8 18M96-14l8 18" stroke="#3a2a24" strokeWidth={9} /></g>
  <g transform={`translate(${k === 2 ? 74 : 62} 470) scale(${v.p})`}>{rg(5, (i) => <path key={i} d={`M0-46Q${(i - 2) * 22}-120 ${(i - 2) * 34 + 5 * wave(t, 2, i * 0.1)} ${-136 + Math.abs(i - 2) * 26}Q${(i - 2) * 8}-80 0-46`} fill={i % 2 ? '#3f7d58' : '#58a272'} />)}<path d="M-26-50h52l-8 50h-36Z" fill="#d0713e" /></g>
  <g transform={`translate(${[262, 180, 330, 205][k]} ${[404, 462, 346, 404][k]}) scale(${k === 1 ? -1 : 1} 1)`}><path d={`M30-8q${30 + 8 * wave(t, 2, k / 4)}-6 ${26 + 10 * wave(t, 2, k / 4)}-44`} stroke="#2b2430" strokeWidth={9} fill="none" strokeLinecap="round" /><Cat /></g>
  <rect x={-13} width={26} height={520} fill="#fff6e6" /><rect x={RW - 13} width={26} height={520} fill="#fff6e6" /></g>; };
/** bilik selari hampir serupa dengan beza kecil: kamera menyusur sisi. */
export const Z0847ParallelRooms: React.FC = () => {
  const t = useT();
  const o = t * 4 * RW;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f2b88c'], [0.6, '#f9dcb4'], [1, '#f9dcb4']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1480} cy={190} r={92} fill="#fff0cf" />{rg(4, (i) => <rect key={i} x={fr(i / 4 + hs(i, 1) * 0.2 + t) * 2400 - 300} y={90 + i * 42} width={240} height={34} rx={17} fill="#fff0cf" opacity={0.6} />)}
        <g transform="translate(0 420)"><rect y={-46} width={W} height={60} fill="#6b3a2a" /><rect y={-46} width={W} height={12} fill="#8d5040" />
          {rg(8, (i) => { const x = ((i * RW * 0.5 + 60 - o) % (4 * RW) + 4 * RW) % (4 * RW) - 60; return <g key={i} transform={`translate(${x} -46)`}>{i % 2 ? <g><rect x={-5} y={-110} width={6} height={110} fill="#6b3a2a" /><path d="M-40-100h76M-28-84h52M-18-68h32" stroke="#6b3a2a" strokeWidth={6} /></g> : <g><rect x={-26} y={-70} width={52} height={70} fill="#a8553c" /><rect x={-32} y={-80} width={64} height={14} fill="#6b3a2a" />{rg(3, (q) => { const k = fr(t * 2 + q / 3 + i / 8); return <circle key={q} cx={24 * k} cy={-90 - 84 * k} r={10 + 20 * k} fill="#fff" opacity={0.6 * Math.sin(Math.PI * k)} />; })}</g>}</g>; })}
          {rg(6, (i) => { const x = i * RW - (o % (4 * RW)) + 0, k = i % 4; return [0, 4 * RW].map((d) => { const X = x + d; return X > -RW - 20 && X < W + 20 && i < 4 ? <g key={`${i}-${d}`} transform={`translate(${X} 12)`}><Room k={k} t={t} /></g> : null; }); })}
          <rect y={532} width={W} height={130} fill="#4a5b46" /><rect y={532} width={W} height={12} fill="#6b7f5f" /></g>
      </svg>
    </AbsoluteFill>
  );
};
