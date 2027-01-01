// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Wh = ({x, y, R, a, n, k}) => { const C = k ? ['#8f998c', '#6f7a70', '#c2cabb'] : ['#a3a797', '#7f8478', '#d2d5c4']; return <g transform={`translate(${x} ${y})`}><g transform={`translate(14 20) rotate(${a})`} fill="#0f1a14" opacity={0.5}><circle r={R} />{rg(n, (i) => <rect key={i} x={-R * 0.07} y={-R - 24} width={R * 0.14} height={40} rx={6} transform={`rotate(${i * 360 / n})`} />)}</g><g transform={`rotate(${a})`}>{rg(n, (i) => <rect key={i} x={-R * 0.075} y={-R - 24} width={R * 0.15} height={44} rx={7} fill={C[i % 2]} transform={`rotate(${i * 360 / n})`} />)}<circle r={R} fill={C[0]} /><circle r={R * 0.9} fill="none" stroke={C[1]} strokeWidth={9} /><circle r={R * 0.9 + 5} fill="none" stroke={C[2]} strokeWidth={3} opacity={0.6} />
  {rg(n, (i) => <g key={`g${i}`} transform={`rotate(${(i + 0.5) * 360 / n}) translate(0 ${-R * 0.77})`}>{i % 4 === 0 ? <g><rect x={-R * 0.075} y={-R * 0.075} width={R * 0.15} height={R * 0.15} rx={6} fill={C[1]} /><circle r={R * 0.035} fill={C[2]} /></g> : i % 4 === 1 ? <path d={`M${-R * 0.08} ${R * 0.06}H${R * 0.08}V${-R * 0.03}H${R * 0.03}V${-R * 0.08}H${-R * 0.03}V${-R * 0.03}H${-R * 0.08}Z`} fill={C[1]} /> : i % 4 === 2 ? <g fill="none" stroke={C[1]} strokeWidth={R * 0.026}><circle r={R * 0.065} /><circle r={R * 0.02} /></g> : <path d={`M${-R * 0.07} ${-R * 0.06}L0 ${R * 0.06}L${R * 0.07} ${-R * 0.06}M${-R * 0.07} 0L0 ${R * 0.1}`} fill="none" stroke={C[1]} strokeWidth={R * 0.03} />}</g>)}
  <circle r={R * 0.63} fill={C[1]} /><circle r={R * 0.6} fill={C[0]} />{rg(8, (i) => <path key={`r${i}`} d={`M${-R * 0.1} ${-R * 0.36}L0 ${-R * 0.57}L${R * 0.1} ${-R * 0.36}Z`} fill={i % 2 ? '#3f9a78' : C[1]} transform={`rotate(${i * 45})`} />)}<circle r={R * 0.34} fill={C[1]} /><circle r={R * 0.31} fill={C[0]} />{rg(12, (i) => <circle key={`d${i}`} cx={0} cy={-R * 0.24} r={R * 0.024} fill={C[1]} transform={`rotate(${i * 30})`} />)}</g><circle r={R * 0.16} fill="#2f7f64" /><circle r={R * 0.16} fill="none" stroke={C[2]} strokeWidth={5} /><path d={`M${-R * 0.9} ${-R * 0.2}A${R * 0.92} ${R * 0.92} 0 0 1 ${-R * 0.2} ${-R * 0.9}`} stroke="#fff" strokeWidth={R * 0.05} opacity={0.14} fill="none" /></g>; };
/** roda batu berukir berlapis berputar: gelang batu berkait. */
export const Z0969StoneWheels: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#3d5a48'], [0.5, '#26392f'], [1, '#131f19']]} /><RG id="j" s={[[0, '#9fffd8', 0.9], [0.4, '#4fe0a8', 0.3], [1, '#4fe0a8', 0]]} /><LG id="ry" s={[[0, '#eaffcf', 0.32], [1, '#eaffcf', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(7, (j) => rg(8, (i) => <g key={`${i}${j}`}><rect x={i * 270 - (j % 2) * 135 + 4} y={j * 160 + 4} width={262} height={152} rx={12} fill={['#4b6052', '#435749', '#54695a'][Math.floor(hs(i, j) * 3)]} /><path d={`M${i * 270 - (j % 2) * 135 + 14} ${j * 160 + 12}h236`} stroke="#7f9482" strokeWidth={4} opacity={0.45} /></g>))}
        <circle cx={1210} cy={540} r={410} fill="#16221b" /><circle cx={1700} cy={250} r={230} fill="#16221b" /><circle cx={1690} cy={850} r={210} fill="#16221b" />
        <Wh x={1210} y={540} R={352} a={t * 360 / 24 * 24} n={24} k={0} /><Wh x={1210 + 502 * Math.cos(-0.56)} y={540 + 528 * Math.sin(-0.56)} R={186 - 12} a={-t * 720 + 15} n={12} k={1} /><Wh x={1210 + 502 * Math.cos(0.6)} y={540 + 528 * Math.sin(0.6)} R={186 - 12} a={-t * 720 + 9} n={12} k={1} />
        {[[1210, 540, 150], [1210 + 502 * Math.cos(-0.56), 540 + 528 * Math.sin(-0.56), 90], [1210 + 502 * Math.cos(0.6), 540 + 528 * Math.sin(0.6), 90]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="url(#j)" opacity={0.6 + 0.4 * wave(t, 2, i * 0.25)} />)}
        {[200, 520, 840].map((x, i) => <path key={x} d={`M${x} -20h130l-300 1120h-230Z`} fill="url(#ry)" opacity={0.6 + 0.3 * wave(t, 1, i * 0.33)} />)}
        {/* sulur */}{rg(9, (i) => { const x = [40, 150, 310, 690, 830, 1000, 1440, 1860, 1540][i], L = [620, 420, 300, 260, 180, 130, 150, 420, 240][i], sw = 10 * wave(t, 1, i * 0.13); return <g key={i}><path d={`M${x} -10Q${x + 20} ${L * 0.5} ${x + sw} ${L}`} stroke="#2f6b3c" strokeWidth={9} fill="none" strokeLinecap="round" />{rg(Math.floor(L / 46), (j) => { const k = (j + 0.7) / Math.floor(L / 46 + 0.3), px = x + 40 * k * (1 - k) + sw * k * k, d = j % 2 ? 1 : -1; return <path key={j} d="M0 0C10 -26 44 -30 58 -6C44 18 12 20 0 0Z" fill={j % 3 ? '#4f9f4c' : '#77c05c'} transform={`translate(${px} ${L * k}) scale(${d} 1) rotate(${24 + 7 * wave(t, 2, hs(i, j))})`} />; })}</g>; })}
        {rg(12, (i) => { const x = -40 + i * 76 + (i > 7 ? 760 : 0), q = hs(i, 9); return <g key={i} transform={`translate(${x} 1100) rotate(${-24 + 48 * q + 2.5 * wave(t, 1, q)})`}><path d={`M0 0C-70 -90 -50 -210 0 ${-270 - 60 * q}C50 -210 70 -90 0 0Z`} fill={['#2f6b3c', '#3f8a48', '#245432'][i % 3]} /><path d={`M0 0V${-250 - 60 * q}`} stroke="#8fd07a" strokeWidth={4} opacity={0.5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
