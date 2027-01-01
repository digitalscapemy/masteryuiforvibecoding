import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Kereta kapsul meluncur dalam tiub vakum kaca di bawah laut. */
export const N0782VacuumTrain: React.FC = () => {
  const t = useT();
  const ph = md(t * 2 + 0.38), x = -1620 + cl(ph / 0.9) * 4500, sp = (x0: number) => Math.exp(-(((x0 - x - 520) / 420) ** 2));
  return (
    <AbsoluteFill style={{background: '#0a4a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fc4cc" /><stop offset="0.5" stopColor="#127f92" /><stop offset="1" stopColor="#04303f" /></linearGradient><linearGradient id="u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.7" stopColor="#bff6ff" stopOpacity="0.06" /><stop offset="1" stopColor="#e8feff" stopOpacity="0.4" /></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#e4eef2" /><stop offset="1" stopColor="#8fa9b4" /></linearGradient><linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7ff6ff" stopOpacity="0" /><stop offset="1" stopColor="#c9fdff" stopOpacity="0.75" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dff6fa" /><stop offset="0.5" stopColor="#6f97a4" /><stop offset="1" stopColor="#2c4c58" /></linearGradient><radialGradient id="h"><stop offset="0" stopColor="#e9feff" stopOpacity="0.95" /><stop offset="1" stopColor="#8ff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 400 + wave(t, 1, i * 0.2) * 50} -20h120L${i * 400 - 100 + wave(t, 1, i * 0.2) * 110} 1100h-300Z`} fill="#eaffff" opacity={0.07 + 0.03 * wave(t, 2, i * 0.3)} />)}
<path d="M0 820Q200 700 420 790T860 760T1300 800T1920 740V1080H0Z" fill="#0b5868" /><path d="M0 930Q300 850 620 920T1240 900T1920 930V1080H0Z" fill="#053745" />
{Array.from({length: 26}, (_, i) => { const u = md(t + i * 0.0385), f = i % 3; return <g key={i} transform={`translate(${2050 - u * 2200} ${150 + ((i * 67) % 190) + wave(t, 3, i * 0.2) * 8}) scale(${0.7 + f * 0.25})`}><path d={`M-30 0Q0 -17 30 0Q0 17 -30 0M26 0L46 ${-13 + 5 * wave(t, 12, i * 0.3)}V${13 + 5 * wave(t, 12, i * 0.3)}Z`} fill="#08586a" opacity={0.75} /></g>; })}
{[240, 960, 1680].map((q) => <g key={q}><path d={`M${q - 60} 700L${q - 100} 1000H${q + 100}L${q + 60} 700Z`} fill="url(#r)" /></g>)}
<rect y={410} width={W} height={310} fill="#04222c" opacity={0.42} /><path d="M0 672H1920" stroke="#9fe8f2" strokeWidth={12} opacity={0.75} /><path d="M0 672H1920" stroke="#fff" strokeWidth={5} strokeDasharray="40 80" strokeDashoffset={-t * 1200} />
<g transform={`translate(${x} 0)`}><rect x={-900} y={470} width={1000} height={180} fill="url(#t)" /><ellipse cx={1150} cy={560} rx={290} ry={170} fill="url(#h)" opacity={0.7} /><path d="M0 560Q20 462 150 456H820Q1040 462 1130 560Q1060 640 860 646H130Q16 640 0 560Z" fill="url(#b)" /><path d="M880 480Q1010 492 1076 548H880Z" fill="#0d3c4c" /><path d="M900 490Q960 494 1000 512L960 540H900Z" fill="#5fb9c9" opacity={0.6} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><rect x={120 + i * 102} y={492} width={80} height={56} rx={24} fill="#0d3c4c" /><rect x={120 + i * 102} y={492} width={80} height={56} rx={24} fill="#ffe7a8" opacity={0.85} /></g>)}<path d="M30 590H1096" stroke="#14b4c4" strokeWidth={15} /><path d="M150 470H820" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
<rect y={400} width={W} height={330} fill="url(#u)" /><path d="M0 402H1920M0 728H1920" stroke="#eaffff" strokeWidth={7} opacity={0.9} /><path d="M0 436H1920" stroke="#fff" strokeWidth={14} opacity={0.35} />{Array.from({length: 9}, (_, i) => { const q = i * 240, g = sp(q); return <g key={i}><rect x={q - 17} y={382} width={34} height={366} rx={13} fill="url(#r)" /><rect x={q - 6} y={400} width={12} height={330} rx={6} fill="#c9fdff" opacity={0.25 + 0.75 * g} /></g>; })}
{Array.from({length: 40}, (_, i) => { const u = md(t * (1 + (i % 2)) + i * 0.213); return <circle key={i} cx={(i * 283) % 1920} cy={1080 - u * 1060} r={4 + (i % 4) * 3} fill="none" stroke="#eaffff" strokeWidth={3} opacity={Math.sin(Math.PI * u) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
