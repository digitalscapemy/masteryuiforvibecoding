import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran lama (engraving): kepompong terapung dalam besen tembaga, benangnya naik melalui gelang ke gelendong besar yang berputar. */
const I = '#3b2413', PA = '#f1e2c2', RX = 1370, RY = 430, RR = 268, BX = 760, BY = 838;
const COC = (() => { const r = mulberry32(5); return Array.from({length: 17}, (_, i) => ({x: i > 8 ? BX - 176 + (i - 9) * 50 + r() * 14 : BX - 258 + i * 63 + r() * 18, y: BY - 46 + (i > 8 ? 26 : 0) + r() * 10, p: r(), a: r() * 180, k: 1 + Math.floor(r() * 2), i})); })();
const hatch = (x0: number, x1: number, y0: number, y1: number, n: number, bend = 0) => Array.from({length: n}, (_, i) => { const y = y0 + ((y1 - y0) * i) / (n - 1); return `M${x0} ${y}Q${(x0 + x1) / 2} ${y + bend} ${x1} ${y}`; }).join('');
const Cocoon: React.FC<{a: number}> = ({a}) => <g transform={`rotate(${a})`}><path d="M-40 0C-40 -22 -18 -25 0 -20C18 -25 40 -22 40 0C40 22 18 25 0 20C-18 25 -40 22 -40 0Z" fill="#fff8e6" stroke={I} strokeWidth={3} /><path d="M-32 9C-18 17 18 17 32 9M-36 3C-20 13 20 13 36 3M-26 15C-14 20 14 20 26 15M-22 -14C-8 -9 8 -9 22 -14M-14 -8C-4 -5 6 -5 16 -8" stroke={I} strokeWidth={1.6} fill="none" /></g>;

export const M180SilkReeling: React.FC = () => {
  const t = useT(), rot = t * 360 * 2;
  const Leaf: React.FC<{x: number; y: number; r: number; s: number; p: number}> = ({x, y, r, s, p}) => <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 4}) scale(${s})`}><path d="M0 0C-60 -20 -78 -80 -50 -120C-40 -150 -14 -160 0 -190C14 -160 40 -150 50 -120C78 -80 60 -20 0 0Z" fill="#d9c794" stroke={I} strokeWidth={3} /><path d="M0 0V-172M0 -40L-44 -72M0 -40L44 -72M0 -80L-42 -112M0 -80L42 -112M0 -118L-24 -140M0 -118L24 -140" stroke={I} strokeWidth={2.4} fill="none" /><path d="M8 -20L48 -46M8 -32L56 -62M8 -58L58 -88M8 -70L54 -98M8 -96L44 -118M8 -106L36 -124" stroke={I} strokeWidth={1.3} /></g>;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.45" cy="0.42" r="0.8"><stop offset="0" stopColor="#fbf0d6" /><stop offset="0.7" stopColor="#ecd9b2" /><stop offset="1" stopColor="#c9a877" /></radialGradient>
          <pattern id="h1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 4.5H9" stroke={I} strokeWidth="1.7" /></pattern>
          <pattern id="h2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 4H8" stroke={I} strokeWidth="1.7" /></pattern>
          <pattern id="h3" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><path d="M0 3.5H7" stroke={I} strokeWidth="1.8" /></pattern>
          <clipPath id="bs"><path d={`M${BX - 330} ${BY - 40}A330 62 0 0 1 ${BX + 330} ${BY - 40}V${BY + 26}A330 62 0 0 1 ${BX - 330} ${BY + 26}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={I} strokeWidth={5} /><rect x={50} y={50} width={W - 100} height={H - 100} fill="none" stroke={I} strokeWidth={2} />
        {/* lantai */}
        <path d={hatch(60, 1860, 986, 1024, 6)} stroke={I} strokeWidth={1.8} opacity={0.65} fill="none" /><path d="M60 980H1860" stroke={I} strokeWidth={4} />
        <path d="M1130 984L1200 1016H1700L1620 984Z" fill="url(#h2)" /><path d="M420 984L380 1020H1130L1080 984Z" fill="url(#h2)" />
        {/* rangka gelendong */}
        {[[-1, 0], [1, 0]].map(([s]) => <g key={s}><path d={`M${RX - 12} ${RY}L${RX + s * 210 - 16} 980H${RX + s * 210 + 20}L${RX + 14} ${RY}Z`} fill="#dcc08c" stroke={I} strokeWidth={3.5} /><path d={`M${RX + 2} ${RY + 60}L${RX + s * 210 + 2} 980H${RX + s * 210 + 20}L${RX + 14} ${RY}Z`} fill="url(#h1)" /></g>)}
        <path d={`M${RX - 170} 826H${RX + 170}V852H${RX - 170}Z`} fill="#dcc08c" stroke={I} strokeWidth={3.5} /><path d={`M${RX - 170} 840H${RX + 170}V852H${RX - 170}Z`} fill="url(#h2)" />
        {/* gelendong heksagon: 8 bilah */}
        <g transform={`translate(${RX} ${RY}) rotate(${rot})`}>
          {Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M-11 0L-9 ${-RR + 12}H9L11 0Z`} fill="#e6cf9f" stroke={I} strokeWidth={3} /><path d={`M2 0L2 ${-RR + 12}H9L11 0Z`} fill="url(#h1)" /><rect x={-32} y={-RR - 12} width={64} height={26} rx={5} fill="#c9a468" stroke={I} strokeWidth={3} /></g>)}
          {/* sutera terkumpul */}
          {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${Array.from({length: 8}, (_, i) => { const a = (i * TAU) / 8, r = RR + 14 + k * 5; return [a - 0.12, a + 0.12].map((q) => `${(Math.sin(q) * r).toFixed(1)} ${(-Math.cos(q) * r).toFixed(1)}`).join('L'); }).join('L')}Z`} fill="none" stroke={k % 2 ? I : '#fffaf0'} strokeWidth={k % 2 ? 1.8 : 5} />)}
          <circle r={44} fill="#dcc08c" stroke={I} strokeWidth={4} /><path d="M0 -44A44 44 0 0 1 0 44Z" fill="url(#h3)" /><circle r={16} fill={I} />
        </g>
        {/* besen + tungku */}
        <path d={`M${BX - 240} ${BY + 50}H${BX + 240}L${BX + 210} 980H${BX - 210}Z`} fill="#d9b988" stroke={I} strokeWidth={3.5} /><path d={`M${BX + 40} ${BY + 50}H${BX + 240}L${BX + 210} 980H${BX + 40}Z`} fill="url(#h1)" /><path d={`M${BX - 90} 980V930C${BX - 90} 896 ${BX - 40} 880 ${BX} 880S${BX + 90} 896 ${BX + 90} 930V980Z`} fill={I} />
        {[-50, -22, 6, 34, 58].map((x, i) => <path key={x} d={`M${BX + x - 15} 978C${BX + x - 20} 955 ${BX + x + wave(t, 3, i * 0.2) * 8} 945 ${BX + x + wave(t, 2, i * 0.3) * 8} ${912 + wave(t, 4, i * 0.27) * 10}C${BX + x + 10} 945 ${BX + x + 22} 955 ${BX + x + 15} 978Z`} fill="#f1e2c2" />)}
        <path d={`M${BX - 350} ${BY - 40}C${BX - 330} ${BY + 60} ${BX - 210} ${BY + 90} ${BX} ${BY + 90}S${BX + 330} ${BY + 60} ${BX + 350} ${BY - 40}Z`} fill="#cfa468" stroke={I} strokeWidth={4} /><path d={`M${BX + 20} ${BY + 90}C${BX + 210} ${BY + 88} ${BX + 330} ${BY + 60} ${BX + 350} ${BY - 40}H${BX + 100}C${BX + 130} ${BY + 20} ${BX + 90} ${BY + 60} ${BX + 20} ${BY + 90}Z`} fill="url(#h2)" /><path d={`M${BX - 300} ${BY + 14}C${BX - 240} ${BY + 60} ${BX - 160} ${BY + 74} ${BX - 60} ${BY + 78}`} stroke="#fff6de" strokeWidth={7} fill="none" strokeLinecap="round" />
        <ellipse cx={BX} cy={BY - 40} rx={352} ry={68} fill="#b98a50" stroke={I} strokeWidth={4} /><ellipse cx={BX} cy={BY - 36} rx={330} ry={56} fill="#efe6cf" stroke={I} strokeWidth={2.5} />
        <g clipPath="url(#bs)">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${BX - 320} ${BY - 76 + i * 11}q40 ${6 * wave(t, 2, i * 0.13)} 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0`} stroke={I} strokeWidth={1.5} opacity={0.55} fill="none" />)}</g>
        {/* benang dari kepompong → gelang → gelendong */}
        {COC.filter((c) => c.i % 2 === 0).map((c) => { const y = c.y + wave(t, c.k, c.p) * 7; return <path key={c.i} d={`M${c.x} ${y - 14}Q${(c.x + 1010) / 2 + 30} ${(y + 560) / 2 + 30} 1010 548`} stroke={I} strokeWidth={1.7} fill="none" />; })}
        <path d="M1010 548L1158 268" stroke="#fffaf0" strokeWidth={7} /><path d="M1010 548L1158 268" stroke={I} strokeWidth={2} strokeDasharray="14 6" strokeDashoffset={-t * 400} /><path d="M1006 546L1154 266" stroke={I} strokeWidth={1.5} />
        <path d="M1002 980V566H1018V980Z" fill="#dcc08c" stroke={I} strokeWidth={3} /><circle cx={1010} cy={548} r={20} fill="none" stroke={I} strokeWidth={9} /><circle cx={1010} cy={548} r={20} fill="none" stroke="#dcc08c" strokeWidth={4} />
        {COC.map((c) => <g key={c.i} transform={`translate(${c.x} ${c.y + wave(t, c.k, c.p) * 7})`}><path d="M-46 12Q0 26 46 12" stroke={I} strokeWidth={1.8} fill="none" /><Cocoon a={wave(t, 1, c.p) * 26 + (c.a > 90 ? 14 : -14) + (c.i % 2 ? 0 : t * 360 * (c.i % 4 ? 1 : -1))} /></g>)}
        <path d={`M${BX - 330} ${BY - 36}A330 56 0 0 0 ${BX + 330} ${BY - 36}L${BX + 352} ${BY - 40}A352 68 0 0 1 ${BX - 352} ${BY - 40}Z`} fill="#dbb477" stroke={I} strokeWidth={3} />
        {/* wap */}
        {Array.from({length: 6}, (_, i) => { const p = (t + i / 6) % 1, x = BX - 220 + i * 76; return <path key={i} d={`M${x} ${BY - 90 - p * 150}c-24 -30 24 -50 0 -80s20 -44 4 -70`} stroke={I} strokeWidth={2} fill="none" opacity={0.55 * Math.sin(Math.PI * p)} />; })}
        {/* dahan mulberi kiri */}
        <path d="M52 700C130 690 200 720 300 800" stroke={I} strokeWidth={11} fill="none" /><Leaf x={140} y={700} r={-40} s={0.9} p={0} /><Leaf x={220} y={730} r={28} s={0.85} p={0.3} /><Leaf x={150} y={712} r={150} s={0.9} p={0.5} /><Leaf x={270} y={776} r={112} s={0.7} p={0.7} /><g transform="translate(300 812) rotate(40)"><Cocoon a={wave(t, 1) * 8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
