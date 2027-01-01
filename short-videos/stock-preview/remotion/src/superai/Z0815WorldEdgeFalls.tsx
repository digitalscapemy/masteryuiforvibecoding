// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const CX = 960, CY = 590, RX = 660, RY = 190, r = mulberry32(12), ST = rg(130, () => [r() * W, r() * H, 1 + r() * 3, r()]), FL = rg(58, (i) => ({a: Math.PI * (0.015 + 0.97 * (i + 0.5) / 58), w: 18 + r() * 20, l: 250 + r() * 190, p: r(), c: r()}));
/** laut mengalir jatuh di pinggir dunia ke bintang: air terjun, bot mainan terapung. */
export const Z0815WorldEdgeFalls: React.FC = () => {
  const t = useT();
  const ba = TAU * t, bx = CX + 395 * Math.cos(ba), by = CY + 10 + 108 * Math.sin(ba), dir = -Math.sin(ba);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#1a1f57'], [0.55, '#2b3a86'], [1, '#0c1036']]} /><RG id="se" c={[0.45, 0.35, 0.75]} s={[[0, '#7fe0e8'], [0.5, '#2f9fc8'], [1, '#1a5f9f']]} /><LG id="wf" s={[[0, '#c9f6ff', 0.95], [0.4, '#5fc3e2', 0.75], [1, '#3c7fd0', 0]]} /><LG id="wf2" s={[[0, '#ffffff', 0.95], [0.5, '#a9ecff', 0.55], [1, '#a9ecff', 0]]} /><LG id="rk" s={[[0, '#5a4a7c'], [1, '#2a2458']]} /><RG id="gl" s={[[0, '#ffe9a8', 0.9], [0.3, '#ffd06b', 0.35], [1, '#ffd06b', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={s[3] > 0.7 ? '#ffdf9a' : '#fff'} opacity={0.45 + 0.45 * wave(t, 1 + (i % 4), s[3])} />)}
        <path d={`M${CX - 480} ${CY + 130}Q${CX - 300} ${CY + 330} ${CX - 90} ${CY + 400}Q${CX} ${CY + 490} ${CX + 70} ${CY + 400}Q${CX + 300} ${CY + 320} ${CX + 480} ${CY + 130}Z`} fill="url(#rk)" /><path d={`M${CX - 200} ${CY + 190}L${CX - 120} ${CY + 370}L${CX - 60} ${CY + 200}M${CX + 90} ${CY + 200}L${CX + 60} ${CY + 380}L${CX + 230} ${CY + 190}`} stroke="#8a78b0" strokeWidth={9} fill="none" opacity={0.5} />
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="url(#se)" />
        {rg(6, (i) => { const k = fr(t + i / 6), s = 0.25 + 0.75 * k; return <ellipse key={i} cx={CX} cy={CY} rx={RX * s} ry={RY * s} fill="none" stroke="#fff" strokeWidth={4} opacity={0.3 * Math.sin(Math.PI * k)} strokeDasharray="70 46 26 60" />; })}
        {/* pulau */}<ellipse cx={CX} cy={CY + 4} rx={190} ry={48} fill="#f2d79b" /><path d={`M${CX - 160} ${CY}Q${CX - 90} ${CY - 110} ${CX} ${CY - 92}T${CX + 160} ${CY}Q${CX} ${CY + 42} ${CX - 160} ${CY}Z`} fill="#4fae7b" /><path d={`M${CX - 160} ${CY}Q${CX - 90} ${CY - 110} ${CX} ${CY - 92}Q${CX - 60} ${CY - 20} ${CX - 40} ${CY + 24}Q${CX - 110} ${CY + 22} ${CX - 160} ${CY}Z`} fill="#3a8d68" />
        <circle cx={CX + 20} cy={CY - 300} r={190} fill="url(#gl)" opacity={0.8 + 0.2 * wave(t, 3)} /><path d={`M${CX - 14} ${CY - 84}L${CX} ${CY - 262}H${CX + 40}L${CX + 54} ${CY - 84}Z`} fill="#fff3dd" /><path d={`M${CX - 9} ${CY - 140}H${CX + 50}L${CX + 47} ${CY - 180}H${CX - 6}ZM${CX - 2} ${CY - 222}H${CX + 42}L${CX + 40} ${CY - 250}H${CX}Z`} fill="#e4574d" /><rect x={CX - 6} y={CY - 306} width={52} height={44} rx={6} fill="#ffe08a" /><path d={`M${CX - 14} ${CY - 304}L${CX + 20} ${CY - 346}L${CX + 54} ${CY - 304}Z`} fill="#e4574d" />
        {[[-100, -44, 1], [-62, -74, 1.25], [106, -40, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${CX + x} ${CY + y}) scale(${s}) rotate(${4 * wave(t, 2, i * 0.3)})`}><rect x={-5} y={-36} width={10} height={40} fill="#6b452c" /><circle cy={-54} r={28} fill="#7dcf8a" /><circle cx={-16} cy={-38} r={20} fill="#63ba78" /><circle cx={16} cy={-38} r={19} fill="#96dd98" /></g>)}
        {/* bot */}<g transform={`translate(${bx} ${by + 4 * wave(t, 6)}) scale(${(0.82 + 0.28 * (by - CY + 100) / 200) * (dir < 0 ? -1 : 1) * cl(Math.abs(dir) * 5, 0.12)} ${0.82 + 0.28 * (by - CY + 100) / 200}) rotate(${4 * wave(t, 5)})`}><ellipse cy={22} rx={74} ry={9} fill="#fff" opacity={0.45} /><path d="M-62-6H62Q48 24 30 24H-32Q-52 22-62-6Z" fill="#c75b3b" /><path d="M-62-6H62l-3 8H-59Z" fill="#ffb37a" /><rect x={-3} y={-118} width={6} height={114} fill="#6b452c" /><path d="M6-114Q66-70 54-22L6-26Z" fill="#fff6e4" /><path d="M-6-96Q-44-60-38-26L-6-28Z" fill="#ffd58a" /><rect x={-50} y={-38} width={30} height={30} rx={7} fill="#cfd9e6" /><rect x={-54} y={-64} width={38} height={26} rx={9} fill="#e6edf5" /><circle cx={-42} cy={-51} r={4.5} fill="#1d5fa8" /><circle cx={-28} cy={-51} r={4.5} fill="#1d5fa8" /><path d="M-35-64v-12" stroke="#cfd9e6" strokeWidth={3} /><circle cx={-35} cy={-78} r={4} fill="#ff7b5e" /></g>
        {/* air terjun di tepi hadapan */}{FL.map((f, i) => { const x = CX + RX * Math.cos(f.a), y = CY + RY * Math.sin(f.a), sx = Math.cos(f.a) * 40; return <g key={i}><path d={`M${x - f.w} ${y - 4}Q${x} ${y + 8} ${x + f.w} ${y - 4}Q${x + f.w + sx * 0.6} ${y + 40} ${x + f.w * 0.7 + sx} ${y + f.l}H${x - f.w * 0.7 + sx}Q${x - f.w + sx * 0.6} ${y + 40} ${x - f.w} ${y - 4}Z`} fill={f.c > 0.5 ? 'url(#wf)' : 'url(#wf2)'} opacity={0.75} />{rg(3, (j) => { const k = fr(t * 3 + f.p + j / 3), yy = y + k * k * f.l; return <path key={j} d={`M${x + sx * Math.sqrt(k) + (f.p - 0.5) * 22} ${yy}v${26 + 30 * k}`} stroke="#fff" strokeWidth={5 - 3 * k} strokeLinecap="round" opacity={0.9 * Math.sin(Math.PI * Math.min(1, k * 1.02))} />; })}</g>; })}
        <path d={`M${CX - RX} ${CY}A${RX} ${RY} 0 0 0 ${CX + RX} ${CY}`} fill="none" stroke="#fff" strokeWidth={10} opacity={0.75} strokeDasharray="60 14 28 10" strokeDashoffset={-t * 224} />
      </svg>
    </AbsoluteFill>
  );
};
