import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Svg} from './kit0104';
/** Gelang azimat emas ros: bintang, bulan, semanggi, hati, kunci dan loceng berayun. */
const Q = (u: number) => { const x = 170 + 1580 * u, y = 210 + 300 * Math.sin(u * Math.PI); return {x, y, a: Math.atan2(300 * Math.PI * Math.cos(u * Math.PI), 1580)}; };
export const N0136CharmBracelet: React.FC = () => {
  const t = useT(), F = 'url(#rg)', E = '#9c5340', Hh = '#ffe9dc';
  const CH = [<g key="star"><path d="M0 -60L17 -22L58 -18L27 10L36 52L0 30L-36 52L-27 10L-58 -18L-17 -22Z" fill={F} stroke={E} strokeWidth={5} strokeLinejoin="round" /><circle r={12} cy={2} fill="#fff" /><circle r={8} cy={2} fill="#c5e6ff" /></g>,
    <g key="moon"><path d="M22 -60A62 62 0 1 0 54 22A50 50 0 1 1 22 -60Z" fill={F} stroke={E} strokeWidth={5} /><path d="M-40 -14A48 48 0 0 0 -28 34" stroke={Hh} strokeWidth={7} strokeLinecap="round" fill="none" /></g>,
    <g key="clover">{[45, 135, 225, 315].map((a) => <path key={a} d="M0 0C-36 -14 -32 -58 0 -42C32 -58 36 -14 0 0Z" fill="#7fcf9a" stroke="#2f7a4f" strokeWidth={5} transform={`rotate(${a})`} />)}<path d="M0 0Q6 34 22 58" stroke="#2f7a4f" strokeWidth={8} fill="none" strokeLinecap="round" /></g>,
    <g key="heart"><path d="M0 52C-78 4 -60 -62 -20 -54Q-4 -52 0 -34Q4 -52 20 -54C60 -62 78 4 0 52Z" fill="#f4728c" stroke="#a82c4a" strokeWidth={5} /><path d="M-40 -22Q-36 -40 -20 -38" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /></g>,
    <g key="key"><circle cy={-30} r={30} fill="none" stroke={E} strokeWidth={22} /><circle cy={-30} r={30} fill="none" stroke="#f0b59c" strokeWidth={13} /><path d="M0 2V66M0 40H24M0 60H30" stroke={E} strokeWidth={20} strokeLinecap="round" /><path d="M0 2V66M0 40H24M0 60H30" stroke="#f0b59c" strokeWidth={11} strokeLinecap="round" /></g>,
    <g key="bell"><path d="M-46 36C-34 20 -38 -50 0 -54C38 -50 34 20 46 36Z" fill={F} stroke={E} strokeWidth={5} strokeLinejoin="round" /><circle cy={44} r={12} fill={E} /><path d="M-20 -24Q-22 0 -26 22" stroke={Hh} strokeWidth={8} strokeLinecap="round" fill="none" /></g>,
    <g key="gem"><path d="M-44 -26L-22 -52H22L44 -26L0 50Z" fill="#9fd4ff" stroke="#3b78b0" strokeWidth={5} strokeLinejoin="round" /><path d="M-44 -26H44M-22 -52L-14 -26L0 50L14 -26L22 -52" stroke="#3b78b0" strokeWidth={3.5} fill="none" /><path d="M-22 -50L-14 -28H-40Z" fill="#fff" opacity={0.8} /></g>];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(150deg,#fff3ea,#fbdfd6 60%,#f5ccc8)'}}>
      <Svg>
        <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0e4" /><stop offset="0.35" stopColor="#f5bda3" /><stop offset="0.7" stopColor="#d98a72" /><stop offset="1" stopColor="#f7cdb8" /></linearGradient></defs>
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * i * 31 + i * 173) % 1920} cy={(i * i * 17 + i * 89) % 1080} r={30 + (i % 5) * 26} fill="#fff" opacity={0.1 + 0.07 * wave(t, 1, i * 0.13)} />)}
        {Array.from({length: 59}, (_, i) => { const p = Q(i / 58), d = 7 * wave(t, 1, i / 58 * 0.5); return <g key={i} transform={`translate(${p.x} ${p.y + d}) rotate(${(p.a * 180) / Math.PI})`}>{i % 2 ? <rect x={-20} y={-5} width={40} height={10} rx={5} fill={E} /> : null}{i % 2 ? <rect x={-18} y={-3.6} width={36} height={5} rx={2.5} fill="#ffdcc8" /> : <><ellipse rx={17} ry={11} fill="none" stroke={E} strokeWidth={9} /><ellipse rx={17} ry={11} fill="none" stroke="#f2b9a0" strokeWidth={5.5} /></>}</g>; })}
        {CH.map((ch, i) => { const u = 0.1 + i * 0.1333, p = Q(u), d = 7 * wave(t, 1, u * 0.5), a = 15 * wave(t, 2, i * 0.11) + 4 * wave(t, 3, i * 0.2); return <g key={i} transform={`translate(${p.x} ${p.y + d})`}><g transform={`translate(26 34) rotate(${a})`} opacity={0.16}><g transform="translate(0 150) scale(1.35)"><circle r={54} fill="#7a2c2c" /></g></g><g transform={`rotate(${a})`}><circle cy={20} r={13} fill="none" stroke={E} strokeWidth={8} /><circle cy={20} r={13} fill="none" stroke="#ffdcc8" strokeWidth={4} /><ellipse cy={48} rx={8} ry={17} fill="none" stroke={E} strokeWidth={7} /><ellipse cy={48} rx={8} ry={17} fill="none" stroke="#f2b9a0" strokeWidth={3.5} /><g transform="translate(0 144) scale(1.45)">{ch}</g><path d="M0 -24L3.4 -3.4L24 0L3.4 3.4L0 24L-3.4 3.4L-24 0L-3.4 -3.4Z" fill="#fff" transform={`translate(${-34 + i * 6} 104) scale(${1.5 * Math.max(0, wave(t, 2, i * 0.19)) ** 3})`} /></g></g>; })}
        {[[140, 1], [1780, -1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${196 + 7 * wave(t, 1, i * 0.5)})`}><circle r={30} fill="none" stroke={E} strokeWidth={15} /><circle r={30} fill="none" stroke="#f5c4ac" strokeWidth={9} /><path d={`M${-s * 30} 0H${-s * 200}`} stroke={E} strokeWidth={13} /><path d={`M${-s * 30} -1H${-s * 200}`} stroke="#ffdcc8" strokeWidth={6} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
