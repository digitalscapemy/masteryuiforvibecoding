// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** litar air sejuk bangunan | air sejuk dan hangat mengalir, pam berputar | rajah loji | depan | infografik | biru, merah | tengah */
export const U0558ChilledLoop: React.FC = () => {
  const t = useT();
  const CO = '#2f86e8', WA = '#f0563f', fl = (d, c, s = 1) => <g fill="none" strokeLinejoin="round"><path d={d} stroke="#c9d6e3" strokeWidth={52} /><path d={d} stroke={c} strokeWidth={36} /><path d={d} stroke="#fff" strokeWidth={9} strokeDasharray="26 64" strokeDashoffset={-90 * 9 * t * s} strokeLinecap="round" opacity={0.85} /></g>;
  const fan = (x, y, r, sp) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#22384f" /><g transform={`rotate(${360 * t * sp})`}>{A(6, (i) => <path key={i} d={`M0 0Q${r * 0.55} ${-r * 0.2} ${r * 0.6} ${-r * 0.72}Q${r * 0.1} ${-r * 0.9} 0 0Z`} fill="#a9c3dc" transform={`rotate(${i * 60})`} />)}</g><circle r={r * 0.2} fill="#fff" /></g>;
  return (
    <AbsoluteFill style={{background: '#f2f6fa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f2f6fa" />{A(20, (i) => A(11, (j) => <circle key={`${i}${j}`} cx={i * 100 + 10} cy={j * 100 + 40} r={3.5} fill="#d3dee9" />))}
        {fl('M520 300H1400V420', CO)}{fl('M1400 760V880H960', WA)}{fl('M820 880H400V720', WA)}
        <g><rect x={210} y={200} width={330} height={530} rx={34} fill="#22384f" opacity={0.15} transform="translate(14 18)" /><rect x={210} y={200} width={330} height={530} rx={34} fill="#fff" stroke="#22384f" strokeWidth={9} />{fan(300, 290, 62, 5)}{fan(450, 290, 62, -5)}<rect x={240} y={380} width={270} height={320} rx={18} fill="#e3edf7" /><path d="M400 700V650H270V600H480V550H270V500H480V450H440V396" fill="none" stroke="#22384f" strokeWidth={30} strokeLinejoin="round" /><path d="M400 700V650H270V600H480V550H270V500H480V450H440V396" fill="none" stroke="url(#gr)" strokeWidth={18} strokeLinejoin="round" /><path d="M400 700V650H270V600H480V550H270V500H480V450H440V396" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 36" strokeDashoffset={-50 * 12 * t} /></g>
        <defs><linearGradient id="gr" gradientUnits="userSpaceOnUse" x1="0" y1="700" x2="0" y2="396"><stop offset="0" stopColor={WA} /><stop offset="1" stopColor={CO} /></linearGradient><linearGradient id="g2" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="760"><stop offset="0" stopColor={CO} /><stop offset="1" stopColor={WA} /></linearGradient></defs>
        <g transform="translate(890 880)"><circle r={98} fill="#22384f" opacity={0.15} transform="translate(10 14)" /><circle r={96} fill="#fff" stroke="#22384f" strokeWidth={9} /><g transform={`rotate(${-360 * t * 4})`}>{A(6, (i) => <path key={i} d="M0 0Q44 -14 52 -58Q14 -72 0 0Z" fill={i % 2 ? WA : '#ff8f7a'} transform={`rotate(${i * 60})`} />)}</g><circle r={17} fill="#22384f" /></g>
        <g><rect x={1190} y={410} width={470} height={360} rx={34} fill="#22384f" opacity={0.15} transform="translate(14 18)" /><rect x={1190} y={410} width={470} height={360} rx={34} fill="#fff" stroke="#22384f" strokeWidth={9} /><path d="M1400 414V460H1230V726H1400V766" fill="none" stroke="#22384f" strokeWidth={28} strokeLinejoin="round" /><path d="M1400 414V460H1230V726H1400V766" fill="none" stroke="url(#g2)" strokeWidth={17} strokeLinejoin="round" /><path d="M1400 414V460H1230V726H1400V766" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 36" strokeDashoffset={-50 * 12 * t} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={1276 + i * 92} y={490} width={76} height={206} rx={10} fill="#22384f" />{A(6, (j) => <g key={j}><rect x={1284 + i * 92} y={500 + j * 32} width={60} height={24} rx={4} fill="#3b5878" /><circle cx={1330 + i * 92} cy={512 + j * 32} r={4.5} fill={wave(t, 3 + ((i + j) % 4), i * 0.3 + j * 0.2) > 0 ? '#6ff0b0' : '#5f7fa0'} /></g>)}</g>)}</g>
        {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={'M' + A(9, (k) => `${1330 + i * 100 + 9 * Math.sin(k * 0.8 + u * 6)} ${480 - u * 0 - k * 0}`).join('L')} stroke={WA} strokeWidth={0} />; })}
        <g transform="translate(900 300)"><circle r={54} fill="#fff" stroke={CO} strokeWidth={9} /><path d="M0 -30V30M-26 -15L26 15M-26 15L26 -15" stroke={CO} strokeWidth={8} strokeLinecap="round" transform={`rotate(${60 * t})`} /></g><g transform="translate(590 880)"><circle r={54} fill="#fff" stroke={WA} strokeWidth={9} /><path d="M0 -34Q24 -4 18 16A19 19 0 0 1 -18 16Q-22 -2 0 -34Z" fill={WA} transform={`scale(${1 + 0.08 * wave(t, 4)})`} /></g>
      </svg>
    </AbsoluteFill>
  );
};
