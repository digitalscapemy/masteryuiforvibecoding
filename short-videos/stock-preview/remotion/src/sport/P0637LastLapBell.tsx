import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, seq, Sv} from './P0601StartCorral';

const pulseAt = (x: number, c: number) => Math.exp(-(((x - c) / 0.14) ** 2));
const r = mulberry32(191), BK = seq(34, () => ({x: r() * W, y: 80 + r() * 560, s: 24 + r() * 60, c: ['#ff8a4a', '#ffd08a', '#c93b3b', '#8f5bd0'][Math.floor(r() * 4)], p: r()}));
/** Loceng tembaga pusingan akhir berayun, pemukul kena dua kali sekitaran. */
export const P0637LastLapBell: React.FC = () => {
  const t = useT(), a = 17 * wave(t, 4), c = 27 * wave(t, 4, -0.11), hit = Math.max(pulseAt(fr(t * 8 + 0.0), 0.55)), lx = 1290;
  return (
    <Sv bg="#1a0c14">
      <defs>
        <G id="b" a={[0, 0, 1, 1]} s={[[0, '#2b1020'], [0.6, '#5a1f2a'], [1, '#1a0a12']]} />
        <G id="br" a={[0, 0, 1, 0]} s={[[0, '#5f3510'], [0.14, '#c98a2e'], [0.3, '#ffe9a6'], [0.42, '#e3ab45'], [0.66, '#a4661d'], [0.86, '#6b3b10'], [0.95, '#d79a45'], [1, '#5f3510']]} />
        <G id="lip" a={[0, 0, 1, 0]} s={[[0, '#6b3b10'], [0.25, '#fff2c0'], [0.6, '#c98a2e'], [1, '#54300f']]} /><G id="wd" s={[[0, '#9a5a34'], [0.5, '#6f3a20'], [1, '#3c1c12']]} /><G id="st" a={[0, 0, 1, 0]} s={[[0, '#6d7480'], [0.35, '#e8edf2'], [1, '#4a505b']]} /><G id="v" a={[0, 0, 1, 0]} s={[[0, '#12060c', 0.75], [0.5, '#12060c', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#b)" />
      {BK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={b.c} opacity={0.1 + 0.08 * (1 + wave(t, 1 + (i % 3), b.p))} />)}
      <path d="M0 800C600 740 1300 740 1920 800V1080H0Z" fill="#8c3322" />{seq(5, (i) => <path key={i} d={`M0 ${846 + i * 52}C600 ${776 + i * 60} 1300 ${776 + i * 60} 1920 ${846 + i * 52}`} stroke="#f2d9c8" strokeWidth={4 + i * 2} fill="none" opacity={0.45} />)}
      {/* gelombang bunyi */}
      {seq(4, (i) => { const q = fr(t * 8 + i / 4 - 0.55), R = 250 + q * 430; return <g key={i} fill="none" stroke="#ffdf9a" strokeWidth={6 * (1 - q)} opacity={(1 - q) * 0.5 * Math.min(1, q * 5)}><path d={`M${lx + Math.cos(2.5) * R} ${560 + Math.sin(2.5) * R * 0.9}A${R} ${R * 0.9} 0 0 1 ${lx + Math.cos(3.8) * R} ${560 + Math.sin(3.8) * R * 0.9}`} /><path d={`M${lx + Math.cos(-0.65) * R} ${560 + Math.sin(-0.65) * R * 0.9}A${R} ${R * 0.9} 0 0 1 ${lx + Math.cos(0.65) * R} ${560 + Math.sin(0.65) * R * 0.9}`} /></g>; })}
      {/* rangka */}
      <rect x={960} y={130} width={40} height={960} fill="url(#st)" /><rect x={1580} y={130} width={40} height={960} fill="url(#st)" /><rect x={910} y={110} width={760} height={66} rx={16} fill="url(#wd)" />{seq(5, (i) => <path key={i} d={`M930 ${122 + i * 11}C1100 ${116 + i * 12} 1400 ${128 + i * 10} 1650 ${121 + i * 11}`} stroke="#2e140c" strokeWidth={2} fill="none" opacity={0.5} />)}
      <ellipse cx={lx} cy={1010} rx={300} ry={26} fill="#1a0509" opacity={0.5} />
      {/* pemukul di belakang bibir */}
      <g transform={`rotate(${a} ${lx} 190)`}>
        <rect x={lx - 17} y={150} width={34} height={96} rx={10} fill="url(#st)" /><path d={`M${lx - 46} 250Q${lx - 46} 206 ${lx} 206T${lx + 46} 250Z`} fill="url(#br)" />
        <path d={`M${lx - 210} 690Q${lx} 748 ${lx + 210} 690Q${lx} 640 ${lx - 210} 690Z`} fill="#2a1306" />
        <g transform={`rotate(${c - a} ${lx} 330)`}><path d={`M${lx} 330V742`} stroke="#c9ced6" strokeWidth={13} /><circle cx={lx} cy={756} r={38} fill="#7d8591" /><circle cx={lx - 11} cy={744} r={13} fill="#f4f7fa" /></g>
        <path d={`M${lx - 96} 300Q${lx - 92} 236 ${lx} 232Q${lx + 92} 236 ${lx + 96} 300C${lx + 112} 470 ${lx + 136} 590 ${lx + 226} 668Q${lx} 738 ${lx - 226} 668C${lx - 136} 590 ${lx - 112} 470 ${lx - 96} 300Z`} fill="url(#br)" />
        {[[330, 102], [352, 105], [560, 145], [580, 152]].map(([y, w], i) => <path key={i} d={`M${lx - w} ${y}Q${lx} ${y + w * 0.3} ${lx + w} ${y}`} stroke={i % 2 ? '#fff0bd' : '#5f3510'} strokeWidth={5} fill="none" opacity={0.75} />)}
        {seq(9, (i) => { const u = (i - 4) / 4.4, x = lx + u * 124, y = 440 + 26 * (1 - u * u); return <path key={i} d={`M${x} ${y - 24}l${7 * Math.sqrt(1 - u * u)} 24l${-7 * Math.sqrt(1 - u * u)} 24l${-7 * Math.sqrt(1 - u * u)} -24Z`} fill="#6b3b10" opacity={0.7} />; })}
        <path d={`M${lx - 230} 664Q${lx} 738 ${lx + 230} 664L${lx + 234} 690Q${lx} 768 ${lx - 234} 690Z`} fill="url(#lip)" />
        <path d={`M${lx - 66} 290C${lx - 72} 420 ${lx - 92} 540 ${lx - 142} 630`} stroke="#fffbe2" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.55 + 0.35 * hit} />
      </g>
      {/* tali */}
      <path d={`M${lx + 54 - a * 1.4} 200Q${1480 - a * 2} 420 ${1470 - a * 4} 700T${1490 - a * 5} 940`} stroke="#d9b27c" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="16 3" /><circle cx={1490 - a * 5} cy={950} r={19} fill="#c93b3b" />
      {seq(5, (i) => { const q = TAU * (i / 5), R = 60 + 130 * fr(t * 8 + 0.45), o = hit; return <path key={i} d={`M${lx - 250 + Math.cos(q) * R * 0.4} ${690 + Math.sin(q) * R * 0.4}l${Math.cos(q) * 30} ${Math.sin(q) * 30}`} stroke="#fff2c0" strokeWidth={6} strokeLinecap="round" opacity={o} />; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
