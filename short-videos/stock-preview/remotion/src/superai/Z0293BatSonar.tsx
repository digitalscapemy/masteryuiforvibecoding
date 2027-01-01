// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';


const INK = '#140f24', YE = '#f6c52e', PU = '#6a4bb8', r = mulberry32(293), SL = Array.from({length: 24}, (_, i) => [i * 84 - 20 + r() * 30, 90 + r() * 230, 30 + r() * 30]), CU = Array.from({length: 90}, () => [r() * W, r() * H, 20 + r() * 70]);
/** Kelawar robot tergantung di gua memancarkan gelung sonar, cetakan lino. */
export const Z0293BatSonar: React.FC = () => {
  const t = useT();
  const o = 0.5 + 0.5 * wave(t, 2), e = o * o * (3 - 2 * o), sw = 2.6 * wave(t, 2, 0.2), BX = 960, BY = 250, mo = Math.pow(0.5 + 0.5 * wave(t, 4), 2), ear = 5 * wave(t, 8);
  const Wg = ({s}) => { const X = (v) => s * v, k = 0.34 + 0.66 * e, a = [70, 40], j1 = [70 + 250 * k, -50 + 150 * (1 - e)], j2 = [90 + 560 * k, 60 + 210 * (1 - e)], f1 = [80 + 420 * k, 330 + 50 * (1 - e)], f2 = [70 + 260 * k, 410 + 20 * (1 - e)], f3 = [60 + 110 * k, 420]; const p = (q) => `${X(q[0])} ${q[1]}`, md = (a0, b0, d) => `${X((a0[0] + b0[0]) / 2 - d * 0.3)} ${(a0[1] + b0[1]) / 2 - d}`; return <g strokeLinejoin="round"><path d={`M${p(a)}L${p(j1)}L${p(j2)}Q${md(j2, f1, 40)} ${p(f1)}Q${md(f1, f2, 46)} ${p(f2)}Q${md(f2, f3, 46)} ${p(f3)}L${X(50)} 300Z`} fill={PU} stroke={INK} strokeWidth={13} /><path d={`M${p(j1)}L${p(f1)}M${p(j1)}L${p(f2)}M${p(j1)}L${p(f3)}`} stroke={INK} strokeWidth={11} fill="none" />{[0.3, 0.5, 0.7, 0.86].map((u) => [f1, f2].map((f, i) => <path key={u + '-' + i} d={`M${X(j1[0] + (f[0] - j1[0]) * u + 16)} ${j1[1] + (f[1] - j1[1]) * u}l${s * 60 * k} ${-14}`} stroke={YE} strokeWidth={7} opacity={0.9} />))}{[a, j1, j2].map((q, i) => <circle key={i} cx={X(q[0])} cy={q[1]} r={18} fill={YE} stroke={INK} strokeWidth={8} />)}</g>; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill={YE} /><circle cx={960} cy={700} r={700} fill="#fbdc74" />
{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 4 + i / 6) % 1, R = 90 + u * 1050; return <circle key={i} cx={BX} cy={BY + 300} r={R} fill="none" stroke={PU} strokeWidth={34 * (1 - u) + 5} strokeDasharray={`${R * 0.34} ${R * 0.05}`} opacity={(1 - u) * 0.85} transform={`rotate(${i * 20} ${BX} ${BY + 300})`} />; })}
{CU.map(([x, y, l], i) => <path key={i} d={`M${x} ${y}q${l / 2} -7 ${l} 0q-${l / 2} 3 -${l} 0`} fill={INK} opacity={0.3} />)}
<path d={`M0 0H1920V90H0Z`} fill={INK} />{SL.map(([x, h, w], i) => <g key={i}><path d={`M${x - w} 80L${x} ${h + 60}L${x + w} 80Z`} fill={INK} /><path d={`M${x - w * 0.3} 90L${x - 4} ${h + 10}`} stroke={YE} strokeWidth={5} opacity={0.8} /></g>)}<path d="M0 1080V700L90 620L150 760L230 690L330 900L470 1000L640 1040H1280L1440 1000L1590 880L1680 700L1770 780L1850 610L1920 690V1080Z" fill={INK} />{[[90, 680], [240, 760], [350, 940], [1600, 920], [1690, 770], [1850, 680]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l-14 90M${x + 24} ${y + 40}l-8 90`} stroke={YE} strokeWidth={7} opacity={0.8} />)}
<g transform={`translate(${BX} ${BY}) rotate(${sw} 0 -170)`}><path d="M-34 -170V-20M34 -170V-20" stroke={INK} strokeWidth={24} /><path d="M-60 -176q26 -30 52 0M8 -176q26 -30 52 0" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><Wg s={-1} /><Wg s={1} />
<path d="M-80 0Q-104 150 -66 250H66Q104 150 80 0Q0 -50 -80 0Z" fill={PU} stroke={INK} strokeWidth={13} strokeLinejoin="round" />{[30, 66, 102, 138].map((y) => <path key={y} d={`M-46 ${y}Q0 ${y + 18} 46 ${y}`} stroke={YE} strokeWidth={9} fill="none" />)}
<g transform="translate(0 290)"><path d={`M-84 40L${-130 - ear} 176L-26 96ZM84 40L${130 + ear} 176L26 96Z`} fill={PU} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d={`M-86 76L${-112 - ear} 144L-54 98ZM86 76L${112 + ear} 144L54 98Z`} fill={YE} /><path d="M-104 0Q-106 -80 0 -84Q106 -80 104 0Q100 92 0 96Q-100 92 -104 0Z" fill={PU} stroke={INK} strokeWidth={13} />{[-42, 42].map((x) => <g key={x}><circle cx={x} cy={18} r={29} fill={YE} stroke={INK} strokeWidth={10} /><circle cx={x} cy={12} r={11} fill={INK} /></g>)}<path d={`M-36 -28Q0 ${-44 - mo * 34} 36 -28Q0 ${-20 + mo * 10} -36 -28Z`} fill={INK} stroke={INK} strokeWidth={9} /><path d="M-22 -30l7 -15l7 14ZM8 -31l7 -14l7 15Z" fill="#fff" /></g></g>
    </svg></AbsoluteFill>
  );
};
