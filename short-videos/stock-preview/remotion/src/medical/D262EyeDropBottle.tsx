import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Minimal: botol titis mata terbalik melepaskan satu titis; titis memantul lembut dan membentuk gelang riak atas air biru. */
export const D262EyeDropBottle: React.FC = () => {
  const t = useT(), CX = 1240, WY = 800;
  const c = (t * 3 + 0.4) % 1, form = Math.min(1, c / 0.4), fall = Math.max(0, (c - 0.4) / 0.24), sq = Math.exp(-(((c - 0.3) / 0.14) ** 2)), tip = 432, dy = tip + form * 26 + Math.min(1, fall) ** 2 * (WY - tip - 30), re = (c - 0.64) / 0.3;
  return (
    <AbsoluteFill style={{background: '#e3f4fd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6fcff" /><stop offset="1" stopColor="#bfe3f7" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f2" /><stop offset="1" stopColor="#2a86c4" /></linearGradient>
          <linearGradient id="bo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dbe8ef" /><stop offset="0.22" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f3f9fc" /><stop offset="1" stopColor="#b9cfdc" /></linearGradient>
          <linearGradient id="ca" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b6fb0" /><stop offset="0.28" stopColor="#5db8ec" /><stop offset="1" stopColor="#135a94" /></linearGradient>
          <radialGradient id="dr" cx="0.36" cy="0.42" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#a9e0fb" /><stop offset="1" stopColor="#2f97d8" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={430} r={520} fill="url(#gl)" />
        {[0, 1, 2].map((i) => <circle key={i} cx={CX} cy={430} r={300 + i * 90 + wave(t, 1, -i * 0.12) * 10} fill="none" stroke="#9fd3ef" strokeWidth={2.5} strokeDasharray={i === 1 ? '3 16' : undefined} strokeLinecap="round" opacity={0.6} />)}
        <path d={`M0 ${WY - 40}H1920V1080H0Z`} fill="url(#wa)" /><path d={`M0 ${WY - 40}H1920`} stroke="#d9f1fc" strokeWidth={5} />
        {[840, 900, 975].map((y, i) => <path key={y} d={`M${-160 + ((t * (i % 2 ? -1 : 1) * 320) % 320)} ${y}` + Array.from({length: 14}, () => 'q80 -9 160 0t160 0').join('')} stroke="#c9ebfb" strokeWidth={4 + i} fill="none" opacity={0.35} />)}
        {/* pantulan botol */}
        <g opacity={0.2}><path d={`M${CX - 90} ${WY + 40}L${CX - 60} ${WY + 230}H${CX + 60}L${CX + 90} ${WY + 40}Z`} fill="#fff" /></g>
        {[0, 1, 2, 3].map((i) => {const u = ((t * 3 + 0.4 - 0.64 - i * 0.12) % 1 + 1) % 1, k = u * 1.35; return k < 1 ? <ellipse key={i} cx={CX} cy={WY} rx={16 + k * 520} ry={(16 + k * 520) * 0.14} fill="none" stroke="#fff" strokeWidth={11 * (1 - k)} opacity={(1 - k) * Math.min(1, k * 12)} /> : null;})}
        {re > 0 && re < 1 && <g><path d={`M${CX - 30} ${WY + 4}Q${CX - 6} ${WY - 10} ${CX - 6} ${WY - Math.sin(re * Math.PI) * 96}Q${CX} ${WY - Math.sin(re * Math.PI) * 112} ${CX + 6} ${WY - Math.sin(re * Math.PI) * 96}Q${CX + 6} ${WY - 10} ${CX + 30} ${WY + 4}Z`} fill="#8fd0f2" /><circle cx={CX} cy={WY - Math.sin(re * Math.PI) * 150} r={12 * Math.sin(re * Math.PI)} fill="url(#dr)" />{[-1, 1].map((s) => <circle key={s} cx={CX + s * re * 110} cy={WY - Math.sin(re * Math.PI) * 74} r={8 * (1 - re)} fill="#a9e0fb" />)}</g>}
        {fall < 1 && <g transform={`translate(${CX} ${dy})`}><path d="M0 -62C14 -26 32 -6 32 18A32 32 0 0 1 -32 18C-32 -6 -14 -26 0 -62Z" transform={`scale(${0.15 + form * 0.85} ${(0.15 + form * 0.85) * (1 + Math.min(1, fall) * 0.12)})`} fill="url(#dr)" stroke="#5db8ec" strokeWidth={2} /><ellipse cx={-10 * form} cy={10} rx={7 * form} ry={13 * form} fill="#fff" /></g>}
        {/* botol terbalik */}
        <g transform={`rotate(${wave(t, 1) * 1.5} ${CX} 0)`}>
          <path d={`M${CX - 122 + sq * 13} -60C${CX - 122 + sq * 20} 40 ${CX - 122 + sq * 13} 130 ${CX - 118} 196C${CX - 114} 250 ${CX - 74} 262 ${CX - 62} 288H${CX + 62}C${CX + 74} 262 ${CX + 114} 250 ${CX + 118} 196C${CX + 122 - sq * 13} 130 ${CX + 122 - sq * 20} 40 ${CX + 122 - sq * 13} -60Z`} fill="url(#bo)" stroke="#a7c2d2" strokeWidth={3} />
          <path d={`M${CX - 119 + sq * 14} ${40 + sq * 24}Q${CX} ${50 + sq * 24} ${CX + 119 - sq * 14} ${40 + sq * 24}L${CX + 116} 196C${CX + 110} 246 ${CX + 74} 256 ${CX + 60} 286H${CX - 60}C${CX - 74} 256 ${CX - 110} 246 ${CX - 116} 196Z`} fill="#8fd0f2" opacity={0.3} />
          <path d={`M${CX - 118 + sq * 15} 20H${CX + 118 - sq * 15}V176H${CX - 118 + sq * 10}Z`} fill="#2f97d8" /><path d={`M${CX - 62} 98Q${CX} 40 ${CX + 62} 98Q${CX} 156 ${CX - 62} 98Z`} fill="#fff" /><circle cx={CX} cy={98} r={27} fill="#135a94" /><circle cx={CX - 9} cy={89} r={8} fill="#fff" />
          <path d={`M${CX - 92 + sq * 12} -40V250`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} />
          <rect x={CX - 66} y={286} width={132} height={54} rx={9} fill="url(#ca)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${CX - 55 + i * 11} 293V333`} stroke="#0f4c80" strokeWidth={3} opacity={0.5} />)}
          <path d={`M${CX - 38} 340H${CX + 38}L${CX + 13} 424Q${CX} 436 ${CX - 13} 424Z`} fill="url(#bo)" stroke="#a7c2d2" strokeWidth={3} /><path d={`M${CX - 22} 350L${CX - 8} 414`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
