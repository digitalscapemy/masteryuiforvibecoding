// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1290, Y = 430, R = 168;
/** orb inti dipegang tiga cakar seramik di alas muzium: gelang berputar, cahaya bernafas. */
export const Z0860OrbPedestal: React.FC = () => {
  const t = useT();
  const br = 0.5 + 0.5 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" h s={[[0, '#f7f7f5'], [0.6, '#e9ebea'], [1, '#cfd5d5']]} /><LG id="fl" s={[[0, '#dfe3e2'], [1, '#c2cac9']]} /><RG id="o" c={[0.4, 0.34, 0.7]} s={[[0, '#f2fffd'], [0.25, '#8cf0e2'], [0.6, '#1fa99c'], [1, '#0a4c50']]} /><RG id="g" s={[[0, '#5be8d6', 0.65], [0.4, '#5be8d6', 0.2], [1, '#5be8d6', 0]]} /><LG id="p" h s={[[0, '#ffffff'], [0.55, '#f0f2f1'], [1, '#c4cccb']]} /><LG id="cl" h s={[[0, '#ffffff'], [0.5, '#f4f5f4'], [1, '#aeb9b8']]} /><LG id="sp" s={[[0, '#fff', 0.7], [1, '#fff', 0]]} /><clipPath id="c"><circle cx={X} cy={Y} r={R} /></clipPath><filter id="bl" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={880} width={W} height={200} fill="url(#fl)" /><path d={`M0 880H${W}`} stroke="#fff" strokeWidth={4} /><path d={`M${X - 90} -20h180L${X + 470} 940H${X - 470}Z`} fill="url(#sp)" opacity={0.55} />
        <rect x={150} y={150} width={9} height={730} fill="#dfe3e2" /><rect x={640} y={150} width={9} height={730} fill="#dfe3e2" />
        <path d={`M${X - 190} 960H${X + 250}L${X + 420} 1020H${X - 60}Z`} fill="#6d7d7c" opacity={0.4} filter="url(#bl)" />
        <path d={`M${X - 180} 690H${X + 180}V980H${X - 180}Z`} fill="url(#p)" /><path d={`M${X - 180} 690L${X - 130} 656H${X + 130}L${X + 180} 690Z`} fill="#fff" /><path d={`M${X - 180} 690H${X + 180}v9H${X - 180}Z`} fill="#b8c2c1" opacity={0.5} /><ellipse cx={X} cy={674} rx={150} ry={12} fill="#2fc0b0" opacity={0.25 + 0.3 * br} />
        <circle cx={X} cy={Y} r={430} fill="url(#g)" opacity={0.55 + 0.45 * br} />
        {/* cakar belakang */}<path d={`M${X - 15} 668Q${X - 24} ${Y + 230} ${X - 9} ${Y + 120}H${X + 9}Q${X + 24} ${Y + 230} ${X + 15} 668Z`} fill="#b3bdbc" />
        {[0, 1, 2].map((i) => { const a = i * 60 + t * 360 * (i % 2 ? -1 : 1), rx = 262 - i * 14, ry = 66 + 22 * wave(t, 1, i / 3); return <path key={i} d={`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`} fill="none" stroke={['#c8a45a', '#9fb0af', '#2fb5a6'][i]} strokeWidth={6} transform={`translate(${X} ${Y}) rotate(${a})`} />; })}
        <circle cx={X} cy={Y} r={R} fill="url(#o)" /><g clipPath="url(#c)">{rg(9, (i) => { const k = fr(i / 9 + t), x = -Math.cos(Math.PI * k) * R; return <ellipse key={i} cx={X} cy={Y} rx={Math.abs(x)} ry={R} fill="none" stroke="#d9fffa" strokeWidth={2.5} opacity={0.4 * Math.sin(Math.PI * k)} />; })}{rg(5, (i) => <ellipse key={i} cx={X} cy={Y + (i - 2) * 58} rx={Math.sqrt(R * R - ((i - 2) * 58) ** 2)} ry={18} fill="none" stroke="#d9fffa" strokeWidth={2} opacity={0.35} />)}{rg(24, (i) => { const k = fr(hs(i, 1) + t * (1 + (i % 2))), y = (hs(i, 2) - 0.5) * 260, q = Math.sqrt(R * R - y * y); return <circle key={i} cx={X + Math.cos(Math.PI * k) * q} cy={Y + y + 12 * Math.sin(Math.PI * k)} r={3 + 4 * hs(i, 5)} fill="#fff" opacity={Math.sin(Math.PI * k) * 0.9} />; })}<circle cx={X} cy={Y} r={54 + 12 * br} fill="#eafffb" opacity={0.45 + 0.3 * br} /></g>
        <ellipse cx={X - 62} cy={Y - 84} rx={50} ry={26} fill="#fff" opacity={0.8} transform={`rotate(-36 ${X - 62} ${Y - 84})`} />
        {[0, 1, 2].map((i) => { const a = i * 60 + t * 360 * (i % 2 ? -1 : 1), rx = 262 - i * 14, ry = 66 + 22 * wave(t, 1, i / 3); return <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`}><path d={`M${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0`} fill="none" stroke={['#e6c67c', '#c9d6d5', '#4fd8c8'][i]} strokeWidth={7} /><circle cx={rx * Math.cos(1.2 + i)} cy={ry * Math.sin(1.2 + i)} r={11} fill={['#e6c67c', '#fff', '#4fd8c8'][i]} /></g>; })}
        {[-1, 1].map((s) => <path key={s} transform={`translate(${X} 0) scale(${s} 1)`} d={`M30 672Q150 650 186 560Q204 500 172 ${Y + 66}Q166 ${Y + 52} 154 ${Y + 62}Q170 510 146 556Q112 620 18 640Z`} fill="url(#cl)" stroke="#a9b5b4" strokeWidth={2} />)}<path d={`M${X - 70} 690Q${X - 56} 636 ${X} 636T${X + 70} 690Z`} fill="url(#cl)" stroke="#a9b5b4" strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
