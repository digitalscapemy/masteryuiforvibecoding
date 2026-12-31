import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(170), X0 = 960, X1 = 1580, FL = 760;
const PL = Array.from({length: 26}, (_, i) => ({x: X0 + 70 + (i % 9) * 60 + (Math.floor(i / 9) % 2) * 30, y: FL - 8 - Math.floor(i / 9) * 46, a: (r() - 0.5) * 60, c: Math.floor(r() * 4), k: r()})).filter((p) => p.x < X1 - 110 && p.x > X0 + 130);
const COL = [['#ffd02e', '#e09a12'], ['#ff6fa8', '#cf3a7a'], ['#4fd0ff', '#1f8fd0'], ['#7de07a', '#3da044']];
const Fold: React.FC<{c: number; s?: number}> = ({c, s = 1}) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-46 -38H-12L2 -24H46Q52 -24 52 -16V34Q52 40 46 40H-46Q-52 40 -52 34V-32Q-52 -38 -46 -38Z" fill={COL[c][1]} stroke="#1a1030" strokeWidth={6} /><rect x={-52} y={-12} width={104} height={52} rx={8} fill={COL[c][0]} stroke="#1a1030" strokeWidth={6} /><path d="M-38 0H10" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} /><circle cx={-14} cy={18} r={5} fill="#1a1030" /><circle cx={18} cy={18} r={5} fill="#1a1030" /></g>;
/** Mesin cakar arked: cakar turun mencengkam folder emas, mengangkat, membawa ke lubang dan melepaskan; lampu berlari. */
export const Y070ClawCrane: React.FC = () => {
  const t = useT(), u = (t + 0.28) % 1;
  const px = X1 - 230, dx = X0 + 76, mv = ss(0.0, 0.14, u) - ss(0.5, 0.7, u), cx = dx + (px - dx) * mv, down = ss(0.16, 0.32, u) - ss(0.37, 0.5, u), cy = 330 + 206 * down, gr = ss(0.31, 0.37, u) - ss(0.71, 0.75, u), sw = (wave(t, 3) * 5 * (1 - down)) + (u > 0.5 && u < 0.72 ? 6 * Math.sin((u - 0.5) * 60) : 0);
  const held = u >= 0.35 && u < 0.72, fall = u >= 0.72 ? (u - 0.72) / 0.09 : 0;
  const claw = (s: number) => <g transform={`scale(${s} 1) rotate(${-34 * (1 - gr) + 2} 10 0)`}><path d="M10 0C56 20 74 60 60 104L30 128" stroke="#1a1030" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 0C56 20 74 60 60 104L30 128" stroke="#dfe6f5" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#1a1030'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a1458" /><stop offset="0.6" stopColor="#5a1f7a" /><stop offset="1" stopColor="#1a1030" /></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff7ab4" /><stop offset="0.5" stopColor="#ff3f8a" /><stop offset="1" stopColor="#b01e62" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f6f86" /><stop offset="1" stopColor="#35c8c8" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff5aa8" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5aa8" stopOpacity="0" /></radialGradient><radialGradient id="yl"><stop offset="0" stopColor="#ffe27a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* mesin arked kabur di latar */}
        {[90, 330, 570].map((x, i) => <g key={x} opacity={0.5}><path d={`M${x} 930V420L${x + 30} 360H${x + 170}L${x + 200} 420V930Z`} fill={['#3a2480', '#7a2a7a', '#1f5a8a'][i]} /><rect x={x + 30} y={460} width={140} height={120} rx={10} fill={['#ff7ab4', '#4fd0ff', '#ffd02e'][i]} opacity={0.65 + 0.2 * wave(t, 5 + i, i * 0.3)} /><path d={`M${x + 10} 640h180l20 40h-220Z`} fill="#1a1030" /></g>)}
        {Array.from({length: 24}, (_, i) => <circle key={i} cx={(i * 151) % 860} cy={60 + ((i * 97) % 270)} r={6 + (i % 4) * 5} fill={COL[i % 4][0]} opacity={0.14 + 0.1 * wave(t, 2, i * 0.13)} />)}
        <rect y={930} width={W} height={150} fill="#140b26" /><path d="M0 930H1920" stroke="#ff5aa8" strokeWidth={5} opacity={0.6} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 170} 930L${960 + (i - 6) * 330} 1080`} stroke="#ff5aa8" strokeWidth={3} opacity={0.22} />)}
        <circle cx={1270} cy={540} r={760} fill="url(#gl)" />
        {/* badan */}
        <ellipse cx={1270} cy={1010} rx={420} ry={30} fill="#000" opacity={0.5} />
        <path d="M900 180Q900 150 930 150H1610Q1640 150 1640 180V1000H900Z" fill="url(#cb)" stroke="#1a1030" strokeWidth={14} strokeLinejoin="round" /><rect x={X0 - 10} y={216} width={X1 - X0 + 20} height={570} rx={18} fill="url(#in)" stroke="#1a1030" strokeWidth={12} />
        <path d="M880 170L920 50H1620L1660 170Z" fill="#ffd02e" stroke="#1a1030" strokeWidth={14} strokeLinejoin="round" />{Array.from({length: 16}, (_, i) => { const on = ((i + Math.floor(t * 40 + 0.08)) % 4) === 0; return <g key={i}>{on && <circle cx={950 + i * 43} cy={146} r={34} fill="url(#yl)" />}<circle cx={950 + i * 43} cy={146} r={12} fill={on ? '#fff' : '#e0708f'} stroke="#1a1030" strokeWidth={5} /></g>; })}<g transform="translate(1270 92)">{[-150, -50, 50, 150].map((x, i) => <g key={x} transform={`translate(${x} ${wave(t, 4, i * 0.2) * 5}) scale(0.7)`}><Fold c={(i + 1) % 4} /></g>)}</g>
        <g>
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${X0 + i * 100} 226V780`} stroke="#fff" strokeWidth={3} opacity={0.09} />)}
          <path d={`M${X0} 262H${X1}`} stroke="#1a1030" strokeWidth={26} /><path d={`M${X0} 260H${X1}`} stroke="#c6d0e8" strokeWidth={13} />
          <path d={`M${X0 - 4} 640H${X0 + 146}V782H${X0 - 4}Z`} fill="#0b3a4a" /><path d={`M${X0 + 146} 640V782`} stroke="#eafcff" strokeWidth={9} opacity={0.7} />
          {fall > 0 && fall < 1 && <g transform={`translate(${dx} ${490 + 330 * fall * fall}) rotate(${fall * 70})`}><Fold c={0} /></g>}
          {PL.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + 30 + (Math.abs(p.x - px) < 90 ? 4 * down * wave(t, 20, p.k) : 0)}) rotate(${p.a})`}><Fold c={1 + (p.c % 3)} /></g>)}
          {/* folder sasaran kembali muncul naik dari timbunan */}
          {!held && <g transform={`translate(${px} ${FL - 118 + 150 * (u >= 0.72 ? 1 - ss(0.86, 0.99, u) : 0)}) rotate(-6)`}><circle r={90} fill="url(#yl)" opacity={0.7} /><Fold c={0} s={1.04} /></g>}
          <rect x={cx - 44} y={246} width={88} height={34} rx={9} fill="#ffd02e" stroke="#1a1030" strokeWidth={9} />
          <g transform={`rotate(${sw} ${cx} 270)`}><path d={`M${cx} 280V${cy}`} stroke="#1a1030" strokeWidth={16} /><path d={`M${cx} 280V${cy}`} stroke="#c6d0e8" strokeWidth={7} strokeDasharray="12 7" />{held && <g transform={`translate(${cx} ${cy + 118}) rotate(${-6 * (1 - ss(0.37, 0.45, u))})`}><circle r={90} fill="url(#yl)" opacity={0.7} /><Fold c={0} s={1.04} /></g>}<g transform={`translate(${cx} ${cy + 18})`}>{claw(-1)}{claw(1)}<rect x={-38} y={-32} width={76} height={50} rx={16} fill="#ff4a5a" stroke="#1a1030" strokeWidth={10} /><circle cx={-14} cy={-8} r={7} fill="#fff" /><circle cx={14} cy={-8} r={7} fill="#fff" /></g></g>
        </g>
        <path d={`M${X0 + 30} 770L${X0 + 240} 226H${X0 + 330}L${X0 + 120} 770Z`} fill="#fff" opacity={0.1} /><path d={`M${X0 + 160} 770L${X0 + 370} 226H${X0 + 394}L${X0 + 184} 770Z`} fill="#fff" opacity={0.1} />
        {/* panel */}
        <path d="M884 800H1656L1690 890H850Z" fill="#4fd0ff" stroke="#1a1030" strokeWidth={13} strokeLinejoin="round" /><g transform={`translate(1130 850) rotate(${-18 * Math.sign(mv > 0.02 && mv < 0.98 ? (u < 0.3 ? -1 : 1) : 0)})`}><path d="M0 0V-70" stroke="#1a1030" strokeWidth={22} strokeLinecap="round" /><circle cy={-82} r={32} fill="#ff4a5a" stroke="#1a1030" strokeWidth={10} /><circle cx={-10} cy={-92} r={9} fill="#fff" /></g><ellipse cx={1130} cy={856} rx={46} ry={14} fill="#1a1030" />{[1320, 1430].map((x, i) => <g key={x}><ellipse cx={x} cy={850} rx={38} ry={24} fill="#1a1030" /><ellipse cx={x} cy={840 + (i === 0 && u > 0.13 && u < 0.2 ? 8 : 0)} rx={33} ry={20} fill={i ? '#7de07a' : '#ffd02e'} /></g>)}
        <rect x={940} y={908} width={190} height={92} rx={12} fill="#1a1030" /><path d={`M${952} ${992}V${920}H${1118}V${992}Z`} fill="#0b3a4a" />{fall >= 1 && u < 0.98 && <g transform={`translate(1035 ${972}) scale(0.62)`} opacity={1 - ss(0.92, 0.98, u)}><Fold c={0} /></g>}
        <rect width={0} height={0} strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
