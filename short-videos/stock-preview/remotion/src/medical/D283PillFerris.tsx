import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Geometri: roda ferris berkabin kapsul berputar di taman tema waktu senja, lampu mengejar pada rim, belon udara tablet. */
const N = 12, CX = 1200, CY = 500, R = 372;
const CO = [['#e63f35', '#fff1d6'], ['#1f3f7a', '#fff1d6'], ['#f2a922', '#e63f35'], ['#2a8f8a', '#fff1d6']];
const r = mulberry32(283), ST = Array.from({length: 46}, () => ({x: r() * W, y: r() * 440, p: r(), s: 2 + r() * 4}));
export const D283PillFerris: React.FC = () => {
  const t = useT(), a0 = (t * TAU) / 3; // 4 kabin (satu kitaran warna) setiap loop
  return (
    <AbsoluteFill style={{background: '#f7b267'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="s"><rect width={W} height={860} /></clipPath></defs>
        {['#2b2f6b', '#5b3c82', '#a24e84', '#e0686f', '#f59562', '#fcc177'].map((c, i) => <rect key={c} y={i * 145} width={W} height={W} fill={c} />)}
        {ST.map((s, i) => <path key={i} d="M0 -1L0.3 -0.3L1 0L0.3 0.3L0 1L-0.3 0.3L-1 0L-0.3 -0.3Z" transform={`translate(${s.x} ${s.y}) scale(${s.s * (1.2 + 0.8 * wave(t, 2, s.p))})`} fill="#fff1d6" opacity={1 - s.y / 480} />)}
        <g clipPath="url(#s)"><circle cx={430} cy={850} r={250} fill="#ffe2a0" /><path d="M430 600A250 250 0 0 1 430 1100Z" fill="#ffd070" /></g>
        {/* bukit & khemah */}
        <path d="M0 860L240 700L520 860ZM380 860L720 660L1060 860Z" fill="#8a3f72" /><path d="M720 660L1060 860H720Z" fill="#74346a" /><path d="M1360 860L1640 690L1920 830V860Z" fill="#8a3f72" />
        <rect y={856} width={W} height={224} fill="#2b2f6b" /><rect y={856} width={W} height={14} fill="#f2a922" />
        {[[170, 1, 0], [430, 0.8, 1], [1720, 1.05, 2]].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 860) scale(${s})`}>{Array.from({length: 6}, (_, k) => <path key={k} d={`M${-120 + k * 40} 0L${-108 + k * 36} -110H${-72 + k * 36}L${-80 + k * 40} 0Z`} fill={k % 2 ? '#fff1d6' : CO[c][0]} />)}{Array.from({length: 6}, (_, k) => <path key={k} d={`M0 -220L${-124 + k * 41.3} -106H${-82.7 + k * 41.3}Z`} fill={k % 2 ? CO[c][0] : '#fff1d6'} />)}{Array.from({length: 6}, (_, k) => <path key={k} d={`M${-124 + k * 41.3} -106a20.6 20.6 0 0 0 41.3 0Z`} fill={k % 2 ? CO[c][0] : '#fff1d6'} />)}<path d="M-26 0V-70A26 26 0 0 1 26 -70V0Z" fill="#2b2f6b" /><path d={`M0 -218V-280L${46 + wave(t, 3, i * 0.3) * 5} -264L0 -246`} fill="#f2a922" stroke="#f2a922" strokeWidth={6} /></g>)}
        {/* bunting lampu */}
        <path d="M60 640Q300 760 560 600T900 640" stroke="#fff1d6" strokeWidth={4} fill="none" />{Array.from({length: 15}, (_, i) => {const u = i / 14, x = 60 + u * 840, y = u < 0.6 ? (() => {const v = u / 0.595; return (1 - v) ** 2 * 640 + 2 * v * (1 - v) * 760 + v * v * 600;})() : (() => {const v = (u - 0.595) / 0.405; return (1 - v) ** 2 * 600 + 2 * v * (1 - v) * 440 + v * v * 640;})(); return <circle key={i} cx={x} cy={y + 9} r={10} fill={Math.floor(t * 24 + i) % 3 ? '#f2a922' : '#fff'} />;})}
        {/* kaki roda */}
        <path d={`M${CX} ${CY}L${CX - 230} 900M${CX} ${CY}L${CX + 230} 900`} stroke="#141a4a" strokeWidth={34} strokeLinecap="round" /><path d={`M${CX - 130} 720H${CX + 130}`} stroke="#141a4a" strokeWidth={20} /><rect x={CX - 300} y={890} width={600} height={34} fill="#e63f35" /><rect x={CX - 260} y={924} width={520} height={26} fill="#fff1d6" />
        {/* roda */}
        <g transform={`translate(${CX} ${CY}) rotate(${(a0 * 180) / Math.PI})`}>
          <circle r={R} fill="none" stroke="#fff1d6" strokeWidth={18} /><circle r={R - 46} fill="none" stroke="#f2a922" strokeWidth={9} /><circle r={R * 0.46} fill="none" stroke="#fff1d6" strokeWidth={9} />
          {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 0H${R}`} stroke="#fff1d6" strokeWidth={9} /><path d={`M${R - 46} 0L${Math.cos(TAU / N) * R} ${Math.sin(TAU / N) * R}M${R * 0.46} 0L${Math.cos(TAU / 24) * (R - 46)} ${Math.sin(TAU / 24) * (R - 46)}L${Math.cos(TAU / N) * R * 0.46} ${Math.sin(TAU / N) * R * 0.46}`} stroke="#f2a922" strokeWidth={5} fill="none" /></g>)}
          {Array.from({length: N}, (_, i) => {const f = i % 4; return <path key={i} d={`M0 0L${Math.cos(-0.262) * R * 0.3} ${Math.sin(-0.262) * R * 0.3}A${R * 0.3} ${R * 0.3} 0 0 1 ${Math.cos(0.262) * R * 0.3} ${Math.sin(0.262) * R * 0.3}Z`} transform={`rotate(${i * 30})`} fill={CO[f][0]} />;})}<circle r={R * 0.14} fill="#fff1d6" />
          {Array.from({length: 48}, (_, i) => {const on = (i - Math.floor(t * 96 + 1e-6)) % 4; return <circle key={i} cx={Math.cos((i / 48) * TAU) * R} cy={Math.sin((i / 48) * TAU) * R} r={on === 0 ? 11 : 7} fill={on === 0 ? '#ffffff' : '#ffd070'} />;})}
        </g>
        <g transform={`translate(${CX} ${CY})`}><path d="M-12 -34H12V-12H34V12H12V34H-12V12H-34V-12H-12Z" fill="#2a8f8a" /></g>
        {/* kabin kapsul sentiasa tegak */}
        {Array.from({length: N}, (_, i) => {const a = a0 + (i / N) * TAU, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R, [c1, c2] = CO[i % 4], sw = wave(t, 3, (i % 4) * 0.25) * 7; return <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}><path d="M0 0L-30 34M0 0L30 34" stroke="#141a4a" strokeWidth={7} /><circle r={11} fill="#141a4a" /><path d="M-40 74V68A40 40 0 0 1 40 68V74Z" fill={c1} /><path d="M-40 74H40V88A40 40 0 0 1 -40 88Z" fill={c2} /><path d="M0 28A40 40 0 0 1 40 68V88A40 40 0 0 1 0 128Z" fill="#000" opacity={0.13} /><rect x={-25} y={52} width={50} height={16} rx={8} fill="#ffe2a0" /><path d="M0 52V68" stroke={c1} strokeWidth={5} /></g>;})}
        {/* belon udara tablet */}
        {[[330, 330, 1, 0.1, 0], [700, 220, 0.66, 0.6, 3]].map(([x, y, s, p, c], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 26} ${y + wave(t, 1, p + 0.25) * 22}) scale(${s})`}><circle r={110} fill={CO[c][0]} /><path d="M0 -110A110 110 0 0 1 0 110Z" fill="#000" opacity={0.12} /><circle r={84} fill="none" stroke="#fff1d6" strokeWidth={8} /><path d="M-60 0H60" stroke="#fff1d6" strokeWidth={13} strokeLinecap="round" /><path d="M-60 92L-26 150M60 92L26 150" stroke="#fff1d6" strokeWidth={5} /><rect x={-30} y={148} width={60} height={42} rx={8} fill="#f2a922" /></g>)}
        {Array.from({length: 24}, (_, i) => <rect key={i} x={i * 84 - 10} y={1010 + (i % 2) * 24} width={56} height={9} fill="#5b3c82" />)}
      </svg>
    </AbsoluteFill>
  );
};
