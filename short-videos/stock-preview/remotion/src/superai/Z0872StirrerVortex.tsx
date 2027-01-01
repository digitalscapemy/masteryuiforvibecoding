// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 660, T0 = 300, BT = 800, HW = 230;
/** bikar dengan vorteks pengacau magnet: bar berputar, pusaran cecair. */
export const Z0872StirrerVortex: React.FC = () => {
  const t = useT();
  const a = t * 360 * 8, prof = (q) => 130 * Math.exp(-q * 7) + 0, V = rg(25, (i) => { const u = i / 24 * 2 - 1, d = Math.abs(u); return [X + u * (HW - 10), 430 + 300 * Math.exp(-((d / 0.28) ** 1.25)) - 24 * d + 3 * wave(t, 8, u)]; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#16264a'], [1, '#0c1630']]} /><LG id="lq" s={[[0, '#a8f5b8'], [0.5, '#3ed68a'], [1, '#128a62']]} /><LG id="bk" s={[[0, '#2fa870'], [1, '#0d5a48']]} /><RG id="g" u={[X, 620, 640]} s={[[0, '#52f0a0', 0.4], [1, '#52f0a0', 0]]} /><clipPath id="c"><path d={`M${X - HW + 10} 300V${BT - 50}Q${X - HW + 10} ${BT - 8} ${X - HW + 54} ${BT - 8}H${X + HW - 54}Q${X + HW - 10} ${BT - 8} ${X + HW - 10} ${BT - 50}V300Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g)" />
        {rg(7, (i) => <path key={i} d={`M${1180 + i * 105} 1080V${300 + (i % 3) * 60}`} stroke="#1f3564" strokeWidth={3} opacity={0.5} />)}<rect x={0} y={960} width={W} height={120} fill="#0a1228" /><rect y={960} width={W} height={6} fill="#2c4680" />
        {/* plat pengacau */}<path d={`M${X - 330} 826H${X + 330}L${X + 370} 960H${X - 370}Z`} fill="#dfe7f2" /><path d={`M${X - 330} 826H${X + 330}L${X + 336} 846H${X - 336}Z`} fill="#fff" /><ellipse cx={X} cy={826} rx={290} ry={20} fill="#9fb0c9" /><circle cx={X - 200} cy={905} r={30} fill="#8193b0" /><path d={`M${X - 200} 905v-24`} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${40 + 20 * wave(t, 1)} ${X - 200} 905)`} /><circle cx={X + 200} cy={905} r={30} fill="#8193b0" /><path d={`M${X + 200} 905v-24`} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(110 ${X + 200} 905)`} />{rg(5, (i) => <rect key={i} x={X - 74 + i * 32} y={896} width={20} height={20} rx={5} fill={fr(t * 4 + i / 5) < 0.6 ? '#3ed68a' : '#5b6d8c'} />)}
        {/* cecair */}<g clipPath="url(#c)"><path d={`${pl(V, 0)}L${X + HW} ${BT}H${X - HW}Z`} fill="url(#lq)" /><path d={`M${X - HW + 10} 406A${HW - 10} 46 0 0 1 ${X + HW - 10} 406${V.slice().reverse().map((p) => `L${p[0]} ${p[1]}`).join('')}Z`} fill="url(#bk)" />
          {rg(7, (i) => { const k = fr(t * 4 + i / 7), y = lp(412, 712, Math.pow(k, 1.2)), w = (HW - 20) * Math.pow(1 - k, 1.9) + 8; return <g key={i}><path d={`M${X - w} ${y}A${w} ${w * 0.2} 0 0 0 ${X + w} ${y}`} fill="none" stroke="#c9ffdc" strokeWidth={5 * (1 - k) + 2} opacity={0.75 * Math.sin(Math.PI * k)} strokeLinecap="round" strokeDasharray={`${w * 0.9} ${w * 0.4}`} strokeDashoffset={-t * w * 1.3 * 8} /></g>; })}
          {rg(6, (i) => { const k = fr(i / 6 + t * 2), y = 560 + i * 36, q = 2 * k - 1; return <path key={`s${i}`} d={`M${X + q * 200 - 50} ${y}q50 ${14} 100 0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.35 * Math.sin(Math.PI * k)} />; })}
          {rg(22, (i) => { const k = fr(t * (2 + (i % 2)) + hs(i, 1)), an = TAU * (t * 6 + hs(i, 2)), q = lp(190, 40, k), y = lp(560, 750, k) - 150 * hs(i, 3) * (1 - k); return <circle key={`b${i}`} cx={X + q * Math.cos(an)} cy={y + 12 * Math.sin(an)} r={4 + 7 * hs(i, 4)} fill="#eafff2" opacity={(0.35 + 0.35 * Math.sin(an)) * Math.sin(Math.PI * k)} />; })}
          <ellipse cx={X} cy={776} rx={90} ry={11} fill="#0a5240" opacity={0.5} /><g transform={`translate(${X} 764)`}>{(() => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return <g><path d={`M${-82 * c} ${-9 * s}L${82 * c} ${9 * s}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" /><path d={`M${-10 * c} ${-1 * s}L${10 * c} ${1 * s}`} stroke="#c9d6e6" strokeWidth={28} /></g>; })()}</g></g>
        {/* kaca */}<path d={`M${X - HW - 22} ${T0 - 26}Q${X - HW} ${T0 - 20} ${X - HW} ${T0 + 10}V${BT - 50}Q${X - HW} ${BT + 4} ${X - HW + 54} ${BT + 4}H${X + HW - 54}Q${X + HW} ${BT + 4} ${X + HW} ${BT - 50}V${T0 - 26}`} fill="#cfe6ff" fillOpacity={0.07} stroke="#dcefff" strokeWidth={9} strokeLinecap="round" /><path d={`M${X - HW - 22} ${T0 - 26}H${X + HW}`} stroke="#dcefff" strokeWidth={9} strokeLinecap="round" />{rg(7, (i) => <path key={i} d={`M${X + HW - 24} ${400 + i * 50}h-${i % 2 ? 34 : 60}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}<path d={`M${X - HW + 32} 340V${BT - 90}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
