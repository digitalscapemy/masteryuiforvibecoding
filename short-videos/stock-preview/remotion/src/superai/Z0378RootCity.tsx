// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const HS = [[250, 560, 1, 0], [520, 760, 1.15, 1], [300, 930, 0.95, 2], [800, 900, 1, 0], [1130, 870, 1.1, 2], [1420, 720, 1.2, 1], [1700, 880, 1, 0], [1660, 560, 0.95, 2], [700, 590, 0.85, 2], [1240, 580, 0.85, 0]];
/** Akar membina bandar bawah tanah; lampu rumah menyala di bawah pokok, papercut. */
export const Z0378RootCity: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><filter id="d" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx={0} dy={9} stdDeviation={7} floodColor="#170b06" floodOpacity={0.5} /></filter><radialGradient id="g"><stop offset="0" stopColor="#ffd76a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb83a" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="#bfe0ee" /><path d="M0 250Q300 180 620 240T1260 220T1920 250V400H0Z" fill="#8fc4b0" />{[[300, 90, 1], [1480, 110, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="#fff" filter="url(#d)"><rect x={-100} y={-18} width={200} height={38} rx={19} /><circle cx={-24} cy={-20} r={36} /><circle cx={30} cy={-14} r={28} /></g>)}
<g filter="url(#d)"><path d="M0 330Q480 300 960 316T1920 322V1080H0Z" fill="#7a4a2c" /></g><g filter="url(#d)"><path d="M0 440Q300 410 620 450T1240 430T1920 450V1080H0Z" fill="#623822" /></g><g filter="url(#d)"><path d="M0 660Q400 620 820 670T1500 640T1920 670V1080H0Z" fill="#4c2a1a" /></g><g filter="url(#d)"><path d="M0 850Q420 820 900 870T1920 840V1080H0Z" fill="#381d12" /></g>
<g filter="url(#d)"><path d="M0 330Q480 300 960 316T1920 322V350Q1440 346 960 342T0 358Z" fill="#6aa84a" /></g>
<g stroke="#c98f58" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#d)">{HS.map(([x, y, s], i) => <path key={i} d={`M${960 + (x - 960) * 0.07} 330C${960 + (x - 960) * 0.16} ${400 + (y - 330) * 0.3} ${960 + (x - 960) * 0.62} ${y - 190} ${x} ${y - 70}`} strokeWidth={24 - (i % 3) * 4} />)}{[[960, 340, 940, 620, 980, 1080], [960, 340, 1010, 560, 1000, 760]].map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`} strokeWidth={30 - i * 12} />)}{HS.map(([x, y, s], i) => <path key={i} d={`M${x + (i % 2 ? 90 : -90)} ${y - 88}q${(i % 2 ? 1 : -1) * (60 + 8 * wave(t, 1, i * 0.1))} 30 ${(i % 2 ? 1 : -1) * 84} ${100 + 12 * wave(t, 1, i * 0.13)}`} strokeWidth={9} />)}</g>
<g stroke="#ffe08a" fill="none" strokeLinecap="round">{HS.map(([x, y], i) => <path key={i} d={`M${960 + (x - 960) * 0.07} 330C${960 + (x - 960) * 0.16} ${400 + (y - 330) * 0.3} ${960 + (x - 960) * 0.62} ${y - 190} ${x} ${y - 70}`} strokeWidth={8} pathLength={100} strokeDasharray="4 46" strokeDashoffset={-t * 200 - i * 17} />)}</g>
<g filter="url(#d)"><path d="M905 336Q930 240 900 130H1020Q990 240 1015 336Z" fill="#9a6238" />{[[-150, 96, 118], [150, 90, 122], [0, 20, 150], [-84, 24, 110], [92, 20, 112], [0, 110, 130]].map(([x, y, q], i) => <circle key={i} cx={960 + x + 6 * wave(t, 1, i * 0.15)} cy={y} r={q} fill={['#4f8f3a', '#5fa046', '#6cb050', '#5fa046', '#4f8f3a', '#7cc05c'][i]} />)}</g>
{HS.map(([x, y, s, k], i) => { const on = (j) => 0.55 + 0.45 * Math.max(0, Math.sin(TAU * (t * (1 + (j % 2)) + i * 0.17 + j * 0.31))); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle r={170} fill="url(#g)" opacity={0.42 + 0.14 * wave(t, 1, i * 0.1)} /><g filter="url(#d)"><path d="M-104 70V-20A104 92 0 0 1 104 -20V70Z" fill="#241009" /></g><g filter="url(#d)">{k === 0 ? <g><path d="M-62 64V-14L0 -66L62 -14V64Z" fill="#f0d9a8" /><path d="M-76 -6L0 -74L76 -6L64 8L0 -48L-64 8Z" fill="#c8553a" /></g> : k === 1 ? <g><path d="M-74 64V-20H-20V64ZM-14 64V-56H30V64ZM36 64V-6H78V64Z" fill="#8fb8c8" /><path d="M-20 -56L8 -78L36 -56Z" fill="#2f6a80" /><path d="M-78 -20H-16V-30H-78ZM32 -6H82V-16H32Z" fill="#2f6a80" /></g> : <g><path d="M-58 64V-6A58 58 0 0 1 58 -6V64Z" fill="#e8b85a" /><path d="M-66 -4A66 64 0 0 1 66 -4Z" fill="#4f8a7a" /></g>}</g>{(k === 1 ? [[-62, 0], [-40, 0], [-62, 28], [-40, 28], [-4, -34], [14, -34], [-4, -6], [14, -6], [-4, 24], [14, 24], [44, 12], [60, 12], [44, 36], [60, 36]] : [[-40, 4], [16, 4], [-40, 36]]).map(([a, b], j) => <rect key={j} x={a} y={b} width={k === 1 ? 13 : 25} height={k === 1 ? 17 : 21} rx={3} fill="#fff0b0" opacity={on(j)} />)}{k !== 1 && <path d="M10 64V34A12 12 0 0 1 34 34V64Z" fill="#5a2c18" />}</g>; })}
    </svg></AbsoluteFill>
  );
};
