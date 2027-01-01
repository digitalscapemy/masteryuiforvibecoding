// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';



/** Helang berpusar dalam lajur udara panas terkira; anak panah arus naik. */
export const Z0354ThermalHawk: React.FC = () => {
  const t = useT();
  const A = TAU * t, hx = 740 + Math.cos(A) * 250, hy = 400 + Math.sin(A) * 78 - 20, hd = -Math.sin(A), sc = 1 + 0.3 * Math.sin(A), bank = 26 * Math.cos(A), fx = Math.abs(hd) < 0.3 ? 0.3 * (hd < 0 ? -1 : 1) : hd;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123163" /><stop offset="0.7" stopColor="#2a5c9c" /><stop offset="1" stopColor="#5f96c8" /></linearGradient><linearGradient id="col" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffd34a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd34a" stopOpacity="0" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><g stroke="#9cc4ee" strokeWidth={1.6} opacity={0.2}>{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V1080`} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80}H1920`} />)}</g>
{[[300, 150, 1], [1250, 220, 1.3], [1650, 110, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#e6f1fc" opacity={0.85}><rect x={-120} y={-18} width={240} height={36} rx={18} /><rect x={-70} y={-44} width={130} height={40} rx={20} /></g>)}
<path d="M0 820L180 690L330 770L520 620L700 760L880 690L1080 790L1290 650L1480 770L1700 660L1920 790V1080H0Z" fill="#1d4680" /><path d="M0 930Q240 850 480 900T960 890T1440 910T1920 870V1080H0Z" fill="#173868" /><path d="M0 1010Q300 950 640 985T1240 980T1920 1000V1080H0Z" fill="#0f2850" />{Array.from({length: 30}, (_, i) => <path key={i} d={`M${(i * 1187) % 1920} ${1000 + (i % 3) * 20}l-13 0l13 -42l13 42z`} fill="#0a1d3c" />)}<ellipse cx={740} cy={972} rx={190} ry={22} fill="#ffd34a" opacity={0.75} /><ellipse cx={740} cy={972} rx={110} ry={12} fill="#fff1b8" />
<path d="M560 972C600 760 520 560 440 60H1040C960 560 880 760 920 972Z" fill="url(#col)" />{Array.from({length: 8}, (_, i) => { const u = (t * 2 + i / 8) % 1, y = 960 - u * 880, w = 185 - 40 * Math.sin(Math.PI * Math.min(1, u * 1.6)) + 130 * u * u; return <ellipse key={i} cx={740} cy={y} rx={w} ry={w * 0.22} fill="none" stroke="#ffd34a" strokeWidth={4} strokeDasharray="22 12" strokeDashoffset={-t * 34 * 12} opacity={Math.sin(Math.PI * u) * 0.75} />; })}
{Array.from({length: 18}, (_, i) => { const u = (t * 2 + i * 0.382) % 1, k = (i % 6) / 5 - 0.5, y = 940 - u * 860, x = 740 + k * (300 - 60 * Math.sin(Math.PI * u) + 260 * u * u); return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.sin(Math.PI * u) * 0.95} stroke="#fff1b8" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M0 34V-22M-12 -9L0 -24L12 -9" /></g>; })}
<ellipse cx={740} cy={380} rx={250} ry={78} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="4 14" strokeLinecap="round" opacity={0.7} />{Array.from({length: 14}, (_, i) => { const a = A - 0.1 - i * 0.07; return <circle key={i} cx={740 + Math.cos(a) * 250} cy={380 + Math.sin(a) * 78} r={6 - i * 0.35} fill="#ffd34a" opacity={1 - i / 14} />; })}
<g transform={`translate(${hx} ${hy}) scale(${sc * 1.3}) rotate(-6) scale(1 .62) rotate(${t * 360 + 90 + 12})`}>{[-1, 1].map((k) => <g key={k} transform={`scale(1 ${k * (1 + 0.05 * wave(t, 4))})`}><path d="M34 10C44 60 46 110 22 158L14 196L4 168L-4 200L-12 168L-24 192L-28 156L-44 172L-44 136C-54 96 -50 50 -40 12Z" fill="#6b3b1c" /><path d="M30 12C38 56 38 96 18 138C-4 110 -20 60 -22 12Z" fill="#a8683a" /><path d="M-8 20L-14 130M8 20L4 130M-24 20L-32 120" stroke="#4e2a12" strokeWidth={3.5} /></g>)}<path d="M-44 -12L-122 -40L-132 -14L-138 0L-132 14L-122 40L-44 12Z" fill="#c9784a" /><path d="M-116 -36L-124 36" stroke="#4e2a12" strokeWidth={8} /><ellipse cx={-4} rx={66} ry={25} fill="#8c5530" /><ellipse cx={60} rx={25} ry={19} fill="#fff3dc" /><path d="M78 -8L100 0L78 8Z" fill="#f5a623" /><circle cx={68} cy={-9} r={3.5} fill="#1a1a1a" /><circle cx={68} cy={9} r={3.5} fill="#1a1a1a" /></g>
<g stroke="#ffd34a" fill="none" strokeWidth={3} opacity={0.85}><path d={`M${hx + 70} ${hy - 60}L${hx + 150} ${hy - 120}H${hx + 250}`} /><circle cx={hx} cy={hy} r={92} strokeDasharray="14 10" strokeDashoffset={-t * 240} /><path d={`M${hx + 160} ${hy - 138}H${hx + 160 + 60 + 24 * wave(t, 2)}M${hx + 160} ${hy - 154}H${hx + 160 + 40 + 20 * wave(t, 3, 0.3)}`} strokeWidth={7} strokeLinecap="round" /></g>
    </svg></AbsoluteFill>
  );
};
