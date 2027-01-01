// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 960, Y = 690, R = 175;
/** orb separuh tenggelam di laut tenang: riak keluar, pantulan beralun. */
export const Z0869TideOrb: React.FC = () => {
  const t = useT();
  const by = 7 * wave(t, 1), br = 0.5 + 0.5 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="sk" s={[[0, '#6f7fc4'], [0.45, '#c9a3c8'], [0.8, '#ffc9ae'], [1, '#ffe3c4']]} /><LG id="se" s={[[0, '#ffd6bb'], [0.16, '#d5a3bd'], [0.55, '#6b6fae'], [1, '#2c376f']]} /><RG id="o" c={[0.42, 0.36, 0.7]} s={[[0, '#ffffff'], [0.45, '#fff2d8'], [0.8, '#ffcfa0'], [1, '#f2a07e']]} /><RG id="g" s={[[0, '#fff3da', 0.9], [0.35, '#ffd9b0', 0.35], [1, '#ffd9b0', 0]]} /><clipPath id="u"><rect width={W} height={Y} /></clipPath><clipPath id="d"><rect y={Y} width={W} height={H - Y} /></clipPath><LG id="rf" u={[0, Y, 0, Y + 330]} s={[[0, '#fff1d8', 0.95], [1, '#ffcfa0', 0]]} /></defs>
        <rect width={W} height={Y - 90} fill="url(#sk)" /><rect y={Y - 90} width={W} height={H} fill="url(#se)" />
        {rg(6, (i) => <ellipse key={i} cx={fr(i / 6 + t) * 2700 - 380} cy={150 + i * 62} rx={340 - i * 26} ry={11} fill="#fff" opacity={0.2} />)}<path d={`M0 ${Y - 90}Q160 ${Y - 140} 330 ${Y - 102}T620 ${Y - 90}ZM1380 ${Y - 90}Q1530 ${Y - 160} 1690 ${Y - 112}T1920 ${Y - 90}Z`} fill="#a98bb8" opacity={0.75} />
        <circle cx={X} cy={Y - 20} r={620} fill="url(#g)" opacity={0.65 + 0.2 * br} />
        {rg(9, (i) => { const k = fr(t * 2 + i / 9), rx = R + 1050 * k, ry = rx * 0.19; return <ellipse key={i} cx={X} cy={Y + 6 + 20 * k} rx={rx} ry={ry} fill="none" stroke={i % 2 ? '#fff6e6' : '#4a4f94'} strokeWidth={9 * (1 - k) + 1.5} opacity={0.6 * (1 - k) * Math.min(1, k * 10)} />; })}
        <g clipPath="url(#d)">{rg(30, (i) => { const y = Y + 6 + i * i * 0.36 + i * 5, k = i / 29, w = (R * 2 * Math.sqrt(Math.max(0.05, 1 - (k * 0.9) ** 2))) * (0.86 + 0.16 * wave(t, 3, i * 0.17)), x = X + (4 + i * 0.9) * wave(t, 2, i * 0.13); return <rect key={i} x={x - w / 2} y={y} width={w} height={4 + i * 0.36} rx={4} fill="url(#rf)" />; })}</g>
        <g clipPath="url(#u)"><circle cx={X} cy={Y + by} r={R} fill="url(#o)" /><ellipse cx={X - 62} cy={Y + by - 92} rx={44} ry={24} fill="#fff" opacity={0.9} transform={`rotate(-34 ${X - 62} ${Y + by - 92})`} /><path d={`M${X + 20} ${Y + by - R + 16}A${R - 16} ${R - 16} 0 0 1 ${X + R - 16} ${Y}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} /></g>
        <ellipse cx={X} cy={Y} rx={R + 7 + 4 * wave(t, 2, 0.25)} ry={19} fill="#fff6e6" opacity={0.85} /><ellipse cx={X} cy={Y - 3} rx={R - 3} ry={13} fill="url(#o)" />
        {rg(26, (i) => <rect key={i} x={fr(hs(i, 1) + t * (i % 2 ? 1 : -1) * 0 + 0.02 * wave(t, 1, hs(i, 5))) * W} y={Y + 20 + hs(i, 2) * 350} width={50 + 110 * hs(i, 3)} height={3} rx={1.5} fill="#fff" opacity={0.1 + 0.25 * (0.5 + 0.5 * wave(t, 2, hs(i, 4)))} />)}
        {rg(16, (i) => { const k = fr(t + hs(i, 7)); return <circle key={i} cx={X + (hs(i, 8) - 0.5) * 620} cy={Y - 30 - 430 * k} r={2 + 4 * hs(i, 9)} fill="#fff" opacity={Math.sin(Math.PI * k) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
