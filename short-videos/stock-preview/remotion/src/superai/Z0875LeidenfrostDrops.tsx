// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const P = 120, Y = 760, DR = [[0, 92, 1], [0.3, 56, 1], [0.52, 74, 1], [0.79, 44, 1]];
/** titisan meluncur di plat bergerigi panas: titis berlumba, wap. */
export const Z0875LeidenfrostDrops: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#22344c'], [0.7, '#53708a'], [1, '#8a98a4']]} /><LG id="cu" s={[[0, '#ffc79a'], [0.12, '#d9804a'], [0.5, '#9a4a26'], [1, '#4a2012']]} /><RG id="dr" c={[0.42, 0.36, 0.7]} s={[[0, '#f4fcff', 0.55], [0.5, '#9fd4ee', 0.55], [0.85, '#3f86b0', 0.8], [1, '#1d4f75', 0.9]]} /><LG id="ht" s={[[0, '#ffb06b', 0], [1, '#ff8a3c', 0.5]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(7, (i) => <circle key={i} cx={150 + i * 290} cy={260 + (i % 3) * 90} r={90 + (i % 4) * 30} fill="#cfe4f2" opacity={0.06 + 0.02 * wave(t, 1, i * 0.2)} />)}
        <rect y={Y - 190} width={W} height={190} fill="url(#ht)" opacity={0.6 + 0.2 * wave(t, 3)} />
        {rg(26, (i) => { const k = fr(t * 2 + hs(i, 1)), x = hs(i, 2) * W; return <path key={i} d={`M${x} ${Y - 40 - k * 260}q${20 * wave(t, 2, hs(i, 3))}-40 0-80t0-70`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.13 * Math.sin(Math.PI * k)} />; })}
        <path d={`M-10 1090V${Y}${rg(17, (i) => `L${i * P - 10} ${Y}L${i * P - 10 + P * 0.999} ${Y - 46}L${(i + 1) * P - 10} ${Y}`).join('')}V1090Z`} fill="url(#cu)" />{rg(17, (i) => <g key={i}><path d={`M${i * P - 10} ${Y}L${(i + 1) * P - 10} ${Y - 46}`} stroke="#ffe0c0" strokeWidth={6} /><path d={`M${(i + 1) * P - 10} ${Y - 46}V${Y + 8}`} stroke="#5d2a14" strokeWidth={5} /><path d={`M${i * P + 10} ${Y + 50}h${P - 40}`} stroke="#ffb98a" strokeWidth={3} opacity={0.25} /></g>)}
        <rect y={Y + 130} width={W} height={10} fill="#3a180d" opacity={0.6} />{rg(7, (i) => <g key={i}><circle cx={150 + i * 275} cy={Y + 225} r={24} fill="#3a180d" /><circle cx={150 + i * 275} cy={Y + 222} r={20} fill="#b0623a" /><path d={`M${138 + i * 275} ${Y + 222}h24`} stroke="#3a180d" strokeWidth={5} /></g>)}
        {DR.map(([p, R, k], n) => { const u = fr(t + p), x = -180 + u * 2280, sr = ((x + 10) % P + P) % P / P, hop = 10 + 12 * Math.abs(Math.sin(Math.PI * sr)), sq = 1 + 0.07 * Math.sin(TAU * sr) + 0.03 * wave(t, 9, p), y = Y - 42 - R * 0.86 / sq - hop, rx = R * sq * 1.06, ry = R * 0.88 / sq; return <g key={n}>
          <ellipse cx={x + 6} cy={Y - 26} rx={rx * 0.85} ry={9} fill="#2a0f06" opacity={0.4} />{rg(7, (j) => { const q = fr(t * 9 + j / 7 + p); return <ellipse key={j} cx={x - rx * 0.5 - q * 130 + 10} cy={Y - 46 - q * 30 + (j % 3) * 8} rx={12 + 26 * q} ry={7 + 14 * q} fill="#fff" opacity={0.35 * (1 - q)} />; })}
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#dr)" stroke="#dff4ff" strokeWidth={3} /><path d={`M${x - rx * 0.8} ${y + ry * 0.4}Q${x} ${y + ry * 1.06} ${x + rx * 0.8} ${y + ry * 0.4}Q${x} ${y + ry * 0.7} ${x - rx * 0.8} ${y + ry * 0.4}Z`} fill="#ffb583" opacity={0.75} /><ellipse cx={x - rx * 0.34} cy={y - ry * 0.45} rx={rx * 0.28} ry={ry * 0.16} fill="#fff" opacity={0.95} transform={`rotate(-24 ${x - rx * 0.34} ${y - ry * 0.45})`} /><circle cx={x + rx * 0.45} cy={y - ry * 0.3} r={R * 0.06} fill="#fff" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
