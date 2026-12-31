import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Neon: mentol dengan filamen berbentuk syiling; arus berlari pada tiub, cahaya terang, malap, hampir padam, kembali. */
const r = mulberry32(29), X = 640, Y = 440;
const BR = Array.from({length: 15}, (_, j) => Array.from({length: 14}, (_, i) => ({x: i * 150 - (j % 2) * 75, y: j * 74, v: r()}))).flat();
const Tube: React.FC<{d: string; c: string; k: number; w?: number}> = ({d, c, k, w = 13}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w + 5} opacity={0.45} transform="translate(9 14)" /><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.055 * k} /><path d={d} stroke={c} strokeWidth={w * 3.6} opacity={0.12 * k} /><path d={d} stroke={c} strokeWidth={w * 2} opacity={0.3 * k} /><path d={d} stroke={k > 0.12 ? c : '#4a4152'} strokeWidth={w} opacity={0.35 + 0.65 * k} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.12 + 0.85 * k} /></g>;

export const W155BulbCoinFilament: React.FC = () => {
  const t = useT(), fl = (c: number) => Math.exp(-(((t - c) / 0.007) ** 2)), pw = Math.max(0.03, Math.min(1, 0.5 + 0.5 * Math.cos(2 * Math.PI * t)) ** 0.6 * (1 - 0.75 * fl(0.2)) * (1 - 0.8 * fl(0.24)) + 0.7 * fl(0.52) + 0.5 * fl(0.57) - 0.6 * fl(0.8)), am = '#ffb02e', vi = '#a45cff', pk = '#ff4fa0', k2 = 0.62 + 0.38 * pw;
  const bulb = `M${X - 74} ${Y + 262}C${X - 80} ${Y + 180} ${X - 236} ${Y + 130} ${X - 236} ${Y - 30}A236 236 0 0 1 ${X + 236} ${Y - 30}C${X + 236} ${Y + 130} ${X + 80} ${Y + 180} ${X + 74} ${Y + 262}`;
  const star = Array.from({length: 10}, (_, i) => { const a = (i / 10) * 6.2832, k = i % 2 ? 22 : 50; return `${i ? 'L' : 'M'}${X + Math.sin(a) * k} ${Y - 40 - Math.cos(a) * k}`; }).join('') + 'Z', coin = `M${X - 24} ${Y + 64}A104 104 0 1 1 ${X + 24} ${Y + 64}`;
  return (
    <AbsoluteFill style={{background: '#150f1f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g1" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r={760}><stop offset="0" stopColor="#ffb648" stopOpacity=".95" /><stop offset=".35" stopColor="#c2621f" stopOpacity=".5" /><stop offset="1" stopColor="#5a1f6b" stopOpacity="0" /></radialGradient><radialGradient id="g2" gradientUnits="userSpaceOnUse" cx={1120} cy={1000} r={900}><stop offset="0" stopColor="#7a3cff" stopOpacity=".5" /><stop offset="1" stopColor="#3a1a8a" stopOpacity="0" /></radialGradient><radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={760} cy={500} r={1280}><stop offset=".45" stopColor="#07040c" stopOpacity="0" /><stop offset="1" stopColor="#07040c" stopOpacity=".85" /></radialGradient></defs>
        <rect width={W} height={H} fill="#140e1c" />{BR.map((b, i) => <g key={i}><rect x={b.x + 4} y={b.y + 4} width={142} height={66} rx={5} fill={['#33263c', '#3b2c44', '#2d2136', '#42314a'][Math.floor(b.v * 3.99)]} /><path d={`M${b.x + 8} ${b.y + 7}h134`} stroke="#6a5478" strokeWidth={3} opacity={0.35} /></g>)}
        <rect width={W} height={H} fill="url(#g1)" opacity={pw * 0.8} /><rect width={W} height={H} fill="url(#g2)" />
        {/* wayar + pendakap */}
        <path d={`M${X} -10V130`} stroke="#0a0710" strokeWidth={13} opacity={0} />{[[X - 236, Y - 30], [X + 236, Y - 30], [X, Y - 266]].map(([x, y], i) => <rect key={i} x={x - 13} y={y - 9} width={26} height={18} rx={6} fill="#0e0a14" stroke="#5b4a68" strokeWidth={3} />)}
        <Tube d={bulb} c={am} k={pw} w={15} /><Tube d={coin} c="#ffe04a" k={Math.min(1, pw * 1.1)} /><Tube d={star} c="#ffe04a" k={Math.min(1, pw * 1.1)} w={10} /><Tube d={`M${X - 24} ${Y + 64}L${X - 44} ${Y + 250}M${X + 24} ${Y + 64}L${X + 44} ${Y + 250}`} c={am} k={pw} w={9} />
        <path d={coin} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeDasharray="46 158" strokeDashoffset={-t * 204 * 6} opacity={pw * 0.9} />
        {[0, 1, 2].map((i) => <Tube key={i} d={`M${X - 82 + i * 9} ${Y + 300 + i * 42}H${X + 82 - i * 9}`} c={vi} k={k2} w={14} />)}<Tube d={`M${X - 32} ${Y + 424}Q${X} ${Y + 452} ${X + 32} ${Y + 424}`} c={vi} k={k2} w={14} />
        {Array.from({length: 9}, (_, i) => { const a = Math.PI + (i / 8) * Math.PI, on = Math.max(0, Math.min(1, pw * 1.4 - 0.12 - 0.18 * (0.5 + 0.5 * wave(t, 6, i / 9)))), c = Math.cos(a), s = Math.sin(a); return <Tube key={i} d={`M${X + c * 292} ${Y - 30 + s * 292}L${X + c * (i % 2 ? 340 : 368)} ${Y - 30 + s * (i % 2 ? 340 : 368)}`} c={pk} k={on} w={12} />; })}
        {/* kord menuju bawah kanan */}
        <path d={`M${X} ${Y + 450}C${X + 10} 1010 900 1000 1100 1010S1500 960 1940 990`} stroke="#0a0710" strokeWidth={22} fill="none" /><path d={`M${X} ${Y + 450}C${X + 10} 1010 900 1000 1100 1010S1500 960 1940 990`} stroke="#4c3a5c" strokeWidth={9} fill="none" /><path d={`M${X} ${Y + 450}C${X + 10} 1010 900 1000 1100 1010S1500 960 1940 990`} stroke={am} strokeWidth={9} fill="none" strokeDasharray="26 154" strokeDashoffset={t * 180 * 8} strokeLinecap="round" opacity={0.25 + 0.75 * pw} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
