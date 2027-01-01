// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1290, TB = [[-170, 330, '#8fe0cf'], [-113, 420, '#ffc2a0'], [-57, 500, '#a6e8f0'], [0, 560, '#7fd8b8'], [57, 480, '#ffb0a0'], [113, 400, '#9fdcf0'], [170, 320, '#b8f0c8']];
/** loceng angin tiub kaca memantul cahaya: tiub berayun, percik cahaya. */
export const Z0895GlassChimes: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fdf0dc'], [0.6, '#e6f2dc'], [1, '#bfe0c4']]} /><LG id="wd" s={[[0, '#b87f52'], [1, '#7d4e2e']]} />{TB.map((b, i) => <LG key={i} id={`t${i}`} h s={[[0, '#fff', 0.75], [0.25, b[2], 0.55], [0.7, b[2], 0.7], [1, '#fff', 0.55]]} />)}<RG id="gl" s={[[0, '#fff', 1], [0.3, '#fff6d8', 0.6], [1, '#fff6d8', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={520} cy={300} r={210} fill="#fff7dc" opacity={0.9} /><circle cx={520} cy={300} r={330} fill="#fff7dc" opacity={0.4} />
        {rg(18, (i) => <ellipse key={i} cx={hs(i, 1) * W} cy={720 + hs(i, 2) * 180} rx={130 + 130 * hs(i, 3)} ry={110 + 80 * hs(i, 4)} fill={['#a9d6a6', '#8cc596', '#c4e3b0', '#79b488'][i % 4]} opacity={0.75} />)}{rg(26, (i) => <circle key={i} cx={hs(i, 5) * W} cy={690 + hs(i, 6) * 220} r={10 + 12 * hs(i, 7)} fill={['#ffb3a0', '#fff', '#ffd98a'][i % 3]} opacity={0.75} />)}
        <rect y={930} width={W} height={150} fill="url(#wd)" /><rect y={930} width={W} height={12} fill="#dba777" />{rg(3, (i) => <path key={i} d={`M0 ${972 + i * 38}H${W}`} stroke="#5d3820" strokeWidth={4} opacity={0.5} />)}<rect x={90} width={74} height={930} fill="url(#wd)" /><rect x={90} width={16} height={930} fill="#dba777" /><rect y={-10} width={W} height={92} fill="url(#wd)" /><rect y={74} width={W} height={10} fill="#5d3820" opacity={0.5} />
        {rg(5, (i) => <path key={i} d={`M${164 + i * 44} 770H${164 + i * 44 + 20}V930H${164 + i * 44}Z`} fill="#8f5d3a" />)}<rect x={164} y={752} width={260} height={22} fill="#b87f52" />
        <g transform={`rotate(${1.6 * wave(t, 1)} ${X} 82)`}><path d={`M${X} 82V150M${X} 150L${X - 190} 214M${X} 150L${X + 190} 214`} stroke="#8a6a4a" strokeWidth={4} /><circle cx={X} cy={150} r={11} fill="#dba777" /><path d={`M${X - 205} 212Q${X} 250 ${X + 205} 212V240Q${X} 282 ${X - 205} 240Z`} fill="url(#wd)" /><path d={`M${X - 205} 212Q${X} 250 ${X + 205} 212v8Q${X} 258 ${X - 205} 220Z`} fill="#e6b98a" />
          {TB.map(([x, L, c], i) => { const a = 5.5 * wave(t, 2, i * 0.13) + 2.2 * wave(t, 3, i * 0.29), y0 = 262 - Math.abs(x) * 0.12; return <g key={i} transform={`rotate(${a} ${X + x} ${y0})`}><path d={`M${X + x} ${y0 - 14}v64`} stroke="#8a6a4a" strokeWidth={3} /><rect x={X + x - 19} y={y0 + 44} width={38} height={L} rx={19} fill={`url(#t${i})`} stroke="#fff" strokeWidth={3} /><path d={`M${X + x - 9} ${y0 + 72}v${L - 60}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} /><path d={`M${X + x + 12} ${y0 + 120}v${L - 150}`} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.6} /><rect x={X + x - 19} y={y0 + 58} width={38} height={12} fill={c} /><rect x={X + x - 19} y={y0 + L - 2} width={38} height={12} fill={c} />
            {(() => { const k = Math.pow(Math.max(0, wave(t, 2, i * 0.13 + 0.25)), 14), y = y0 + 90 + L * 0.5 * hs(i, 3); return <g opacity={k}><circle cx={X + x} cy={y} r={60} fill="url(#gl)" /><path d={`M${X + x} ${y - 46}L${X + x + 6} ${y - 6}L${X + x + 46} ${y}L${X + x + 6} ${y + 6}L${X + x} ${y + 46}L${X + x - 6} ${y + 6}L${X + x - 46} ${y}L${X + x - 6} ${y - 6}Z`} fill="#fff" /></g>; })()}</g>; })}
          <g transform={`rotate(${4 * wave(t, 2, 0.5)} ${X} 262)`}><path d={`M${X} 262V470M${X} 500V880`} stroke="#8a6a4a" strokeWidth={3} /><ellipse cx={X} cy={486} rx={46} ry={17} fill="#dba777" /><path d={`M${X} 846q40 40 0 84q-40-44 0-84Z`} fill="#7fd8b8" stroke="#fff" strokeWidth={3} /></g></g>
        {rg(12, (i) => { const k = fr(t + hs(i, 41)), x = -60 + k * 2040, y = 200 + hs(i, 42) * 600 + 50 * wave(t, 2, hs(i, 43)); return <path key={i} d="M0 0Q12-16 30-8Q20 10 0 0Z" fill={i % 2 ? '#8cc596' : '#ffb3a0'} transform={`translate(${x} ${y}) rotate(${k * 720})`} opacity={Math.min(1, k * 8, (1 - k) * 8)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
