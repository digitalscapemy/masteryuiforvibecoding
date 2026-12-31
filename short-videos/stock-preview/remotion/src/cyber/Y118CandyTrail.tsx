import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pandangan atas gaya papan permainan: jejak gula-gula membawa kursor masuk ke mulut perangkap. */
const PT = (u: number): [number, number] => [-120 + u * 1590, 640 + Math.sin(u * TAU * 1.12 + 0.5) * 250 * (1 - u * 0.62) + u * 20];
const ang = (u: number) => { const a = PT(u - 0.004), b = PT(u + 0.004); return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; };
const N = 17;

const Candy: React.FC<{k: number}> = ({k}) => {
  const c = [['#ff5d8f', '#ffc2d6'], ['#ffd23f', '#fff1b0'], ['#7b5cf0', '#cdbfff'], ['#ff8a3d', '#ffd0ab']][k % 4];
  return k % 3 === 0 ? (<g><circle r={33} fill={c[1]} /><path d="M0 0m0 -26a26 26 0 0 1 26 26a18 18 0 0 1 -36 0a11 11 0 0 1 20 -4" fill="none" stroke={c[0]} strokeWidth={9} strokeLinecap="round" /><circle r={33} fill="none" stroke={c[0]} strokeWidth={6} /></g>)
    : k % 3 === 1 ? (<g><path d="M-24 0L-62 -26L-54 0L-62 26ZM24 0L62 -26L54 0L62 26Z" fill={c[1]} stroke={c[0]} strokeWidth={5} strokeLinejoin="round" /><circle r={29} fill={c[0]} /><path d="M-14 -24Q-2 0 -14 24M10 -26Q22 0 10 26" stroke={c[1]} strokeWidth={8} fill="none" /></g>)
      : (<g><rect x={-32} y={-22} width={64} height={44} rx={22} fill={c[0]} /><path d="M0 -22H10A22 22 0 0 1 10 22H0Z" fill={c[1]} /><path d="M-20 -10H-6" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>);
};

export const Y118CandyTrail: React.FC = () => {
  const t = useT();
  const gulp = Math.max(0, wave(t, 5, 0.12)) ** 2;
  return (
    <AbsoluteFill style={{background: '#39b385'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".4" cy=".4" r=".8"><stop offset="0" stopColor="#5fd3a2" /><stop offset="1" stopColor="#239070" /></radialGradient><radialGradient id="pit"><stop offset="0" stopColor="#0c1f2b" /><stop offset=".8" stopColor="#1b3a47" /><stop offset="1" stopColor="#2a5663" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 12 * 7}, (_, i) => { const x = (i % 12) * 170 + (Math.floor(i / 12) % 2) * 85, y = Math.floor(i / 12) * 170 + 30; return i % 3 ? <circle key={i} cx={x} cy={y} r={9} fill="#fff" opacity={0.12} /> : <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.1) * 14})`} opacity={0.35}><path d="M0 0C-26 -8 -30 -34 -14 -44C2 -36 6 -14 0 0ZM0 0C26 -8 30 -34 14 -44C-2 -36 -6 -14 0 0Z" fill="#1d7f61" /></g>; })}
        {/* laluan */}
        {[[132, '#1c7d60', 10], [120, '#f6e3b8', 0], [92, '#fff3d3', 0]].map(([w, c, dy]) => <path key={String(w)} d={'M' + Array.from({length: 60}, (_, i) => PT(i / 59).map((q, j) => (q + (j ? +dy : 0)).toFixed(1)).join(' ')).join('L')} fill="none" stroke={String(c)} strokeWidth={+w} strokeLinejoin="round" />)}
        <path d={'M' + Array.from({length: 60}, (_, i) => PT(i / 59).map((q) => q.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#e7cf98" strokeWidth={6} strokeDasharray="4 30" strokeLinecap="round" />
        {/* badan perangkap */}
        <g transform="translate(1530 660)">
          <circle cx={14} cy={22} r={330} fill="#0f5a45" opacity={0.45} /><circle r={322} fill="#e8475f" /><circle r={322} fill="none" stroke="#b02a44" strokeWidth={16} /><circle r={276} fill="#ff7387" />
          {Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos((i / 12) * TAU) * 300} cy={Math.sin((i / 12) * TAU) * 300} r={13} fill="#ffd23f" stroke="#b02a44" strokeWidth={5} opacity={0.6 + 0.4 * wave(t, 5, i / 4)} />)}
          <circle r={222 + gulp * 8} fill="url(#pit)" />
        </g>
        {/* gula */}
        {Array.from({length: N}, (_, i) => { const u = 0.05 + (i / (N - 1)) * 0.82, [x, y] = PT(u); const near = Math.max(0, ...[0, 1, 2, 3, 4].map((k) => { const c = ((t * 1 + k / 5) % 1); return Math.exp(-(((u - c) / 0.026) ** 2)); })); return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 53 + wave(t, 1, i * 0.13) * 10}) scale(${1 - near * 0.82})`}><g transform={`rotate(${-i * 53}) translate(6 11) rotate(${i * 53})`} opacity={0.18}><circle r={33} fill="#5b3a10" /></g><Candy k={i} /></g>; })}
        {/* kursor berarak */}
        {[0, 1, 2, 3, 4].map((k) => {
          const u = (t + k / 5) % 1, [x, y] = PT(u), s = 1.35 * Math.min(1, Math.max(0, (0.985 - u) / 0.075)), hop = Math.abs(wave(t, 15, k * 0.2)) * 12;
          return <g key={k}><ellipse cx={x + 8} cy={y + 30} rx={44 * s} ry={15 * s} fill="#5b3a10" opacity={0.25} /><g transform={`translate(${x} ${y - hop}) rotate(${ang(u) + 100 + (u > 0.9 ? (u - 0.9) * 2600 : 0)}) scale(${s})`}><path d="M0 -58L42 44L14 34L10 70H-12L-14 34L-42 44Z" fill={k % 2 ? '#ffffff' : '#fff7e0'} stroke="#17323c" strokeWidth={9} strokeLinejoin="round" /></g></g>;
        })}
        {/* gigi atas */}
        <g transform="translate(1530 660)">
          {Array.from({length: 16}, (_, i) => { const a = (i / 16) * 360 + 11; const skip = Math.abs(((a + 180) % 360) - 0) < 0; return skip ? null : <path key={i} transform={`rotate(${a})`} d={`M${236} -40L${150 - gulp * 46} 0L236 40Z`} fill="#fff8e8" stroke="#b02a44" strokeWidth={6} strokeLinejoin="round" />; })}
          <circle r={236} fill="none" stroke="#c93450" strokeWidth={20} />
        </g>
        {[[300, 210, 0.2], [1180, 930, 0.6], [760, 250, 0.85]].map(([x, y, p], i) => <path key={i} transform={`translate(${x} ${y}) scale(${Math.max(0, wave(t, 2, p))})`} d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" fill="#fff8cf" />)}
      </svg>
    </AbsoluteFill>
  );
};
