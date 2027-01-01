import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** panda di bawah peluncur layang | terbang membelok, awan dan ladang lalu | langit petang | sisi | poster retro udara | krem, merah, biru | kiri atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;


export const C0338PandaGlider: React.FC = () => {
  const t = useT();
const a = wave(t, 1) * 9, x = 1220 + wave(t, 1, 0.2) * 70, y = 360 + wave(t, 2, 0.1) * 26, sg = wave(t, 2, 0.2) * 9;
  const fld = (y0: number, n: number, P: number, c: string[], k: number) => { const o = md(t * k) * P; return <g>{Array.from({length: n * 2 + 2}, (_, i) => { const w = P / n, x0 = i * w - o - w; const X = (v: number, d: number) => 960 + (v - 960) * (1 + d * 1.1); return <path key={i} d={pl([[X(x0, 0), y0], [X(x0 + w, 0), y0], [X(x0 + w, 1), y0 + 200], [X(x0, 1), y0 + 200]])} fill={c[i % n % c.length]} />; })}</g>; };
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#f3c98a" /><rect width={W} height={500} fill="#f6d9a0" /><rect width={W} height={330} fill="#a8cfc8" /><rect width={W} height={170} fill="#7fb8ba" /><circle cx={420} cy={460} r={150} fill="#fff3d0" /><circle cx={420} cy={460} r={200} fill="#fff3d0" opacity={0.35} />
    {[[240, 210, 1, 0], [860, 130, 0.8, 1], [1500, 560, 1.1, 2], [500, 640, 0.7, 3]].map((c, i) => { const X = md(c[0] / 2400 - t * (i % 2 ? 1 : 1)) * 2400 - 240; return <g key={i} transform={`translate(${X} ${c[1]}) scale(${c[2]})`}><rect x={-170} y={-16} width={340} height={32} rx={16} fill="#fff8e8" /><rect x={-100} y={-44} width={200} height={34} rx={17} fill="#fff8e8" /><rect x={-60} y={14} width={250} height={26} rx={13} fill="#fff8e8" opacity={0.8} /></g>; })}
    <path d="M0 760L200 690L420 750L700 660L980 748L1260 680L1560 752L1780 690L1920 740V800H0Z" fill="#6a9a8a" />{fld(770, 6, 1200, ['#8ab05a', '#d9b04a', '#a8c46a', '#6f9a4a', '#e0c46a', '#7fa850'], 1)}<g transform="translate(0 0)">{fld(930, 6, 1200, ['#5f8a44', '#c9983a', '#7fa850', '#4f7a3a', '#a8b84a', '#6f9a4a'], 2)}</g><path d="M0 926H1920V936H0Z" fill="#3f6a3a" />
    <g transform={`translate(${x - 280} ${980}) scale(1 0.24)`} opacity={0.28}><path d="M0 -140L330 60L160 40L0 90L-160 40L-330 60Z" fill="#1a2a14" /></g>
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={`M-30 -60L-440 ${120 + sg}Q-300 ${60 + sg} -180 ${110 + sg * 0.5}Q-90 64 0 120Q90 64 180 ${110 - sg * 0.5}Q300 ${60 - sg} 440 ${120 - sg}L30 -60Q0 -80 -30 -60Z`} fill="#d9483a" /><path d={`M-22 -66L-250 ${36 + sg * 0.5}L-180 ${110 + sg * 0.5}Q-90 64 0 120Q90 64 180 ${110 - sg * 0.5}L250 ${36 - sg * 0.5}L22 -66Z`} fill="#fff3d8" /><path d={`M-10 -72L-110 -24L-90 80Q-44 76 0 120Q44 76 90 80L110 -24L10 -72Z`} fill="#2f7a8a" /><path d={`M0 -74V120M-20 -66L-440 ${120 + sg}M20 -66L440 ${120 - sg}`} stroke="#7a2a20" strokeWidth={6} />
      <path d={`M0 60L-150 330H150Z`} fill="none" stroke="#5a4a3a" strokeWidth={9} strokeLinejoin="round" /><path d={`M-150 330L-330 ${84 + sg}M150 330L330 ${84 - sg}`} stroke="#5a4a3a" strokeWidth={3} /><path d="M0 60V210" stroke="#3a3a3a" strokeWidth={7} />
      <g transform={`translate(0 ${262 + wave(t, 2) * 5})`}><path d={`M40 -10C130 -30 220 -20 300 ${10 + wave(t, 3) * 9}L296 ${46 + wave(t, 3) * 9}C220 50 120 60 40 50Z`} fill="#e0a52e" /><path d={`M110 -24V54M180 -22V52`} stroke="#b8801c" strokeWidth={7} /><ellipse cx={310} cy={22 + wave(t, 3) * 10} rx={22} ry={28} fill="#2a2a30" /><path d="M30 -30C-20 -40 -60 -20 -60 20C-50 60 10 66 50 54Z" fill="#fff8ee" /><path d="M-20 20Q-90 40 -96 72M40 20Q70 50 84 74" stroke="#2a2a30" strokeWidth={34} strokeLinecap="round" fill="none" />
        <g transform={`translate(-60 -26) rotate(${-a * 0.6})`}><circle cx={-52} cy={-58} r={25} fill="#2a2a30" /><circle cx={40} cy={-66} r={25} fill="#2a2a30" /><ellipse rx={80} ry={70} fill="#fff8ee" /><ellipse cx={-34} cy={0} rx={21} ry={26} fill="#2a2a30" transform="rotate(24 -34 0)" /><ellipse cx={26} cy={-2} rx={21} ry={26} fill="#2a2a30" transform="rotate(-24 26 -2)" /><circle cx={-31} cy={-2} r={8} fill="#fff" /><circle cx={23} cy={-4} r={8} fill="#fff" /><circle cx={-32} cy={-1} r={4} fill="#1a1a20" /><circle cx={22} cy={-3} r={4} fill="#1a1a20" /><ellipse cx={-5} cy={22} rx={11} ry={8} fill="#2a2a30" /><path d="M-22 34Q-5 48 12 34" stroke="#2a2a30" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-78 -26Q-10 -52 76 -34L70 -56Q0 -90 -66 -50Z" fill="#8a5a34" /><path d={`M70 -44Q130 ${-60 + wave(t, 5) * 12} 176 ${-36 + wave(t, 5, 0.2) * 18}L170 ${-12 + wave(t, 5, 0.2) * 18}Q124 ${-34 + wave(t, 5) * 12} 70 -26Z`} fill="#d9483a" /></g></g></g>
    {[[640, 330, 0], [560, 380, 0.15], [730, 372, 0.3]].map((b, i) => { const f = wave(t, 6, b[2]) * 13, X = b[0] + wave(t, 1, b[2]) * 60; return <path key={i} d={`M${X - 26} ${b[1] - f}Q${X - 10} ${b[1] - 10} ${X} ${b[1]}Q${X + 10} ${b[1] - 10} ${X + 26} ${b[1] - f}`} stroke="#3a5a5a" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
    <rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#fff8e8" strokeWidth={18} />
  </Svg></AbsoluteFill>;
};
