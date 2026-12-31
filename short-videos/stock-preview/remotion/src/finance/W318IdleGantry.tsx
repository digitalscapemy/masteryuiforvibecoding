import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat sumi: kren gantri pelabuhan tidak bergerak di dalam kabus, camar melintas, lampu merah kecil berkelip. */
const r = mulberry32(318);
const FIB = Array.from({length: 160}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 70, a: r() * 180, o: 0.03 + r() * 0.05}));
const WAT = Array.from({length: 42}, () => ({x: r() * W, y: 850 + r() * 210, w: 90 + r() * 330, h: 2 + r() * 7, p: r(), o: 0.15 + r() * 0.35}));
const Gantry: React.FC<{x: number; s: number; o: number; up: number}> = ({x, s, o, up}) => <g transform={`translate(${x} 860) scale(${s})`} opacity={o} stroke="#1c2024" fill="none" strokeLinecap="round" strokeLinejoin="round">
  <path d="M-120 0L-104 -470M110 0L96 -470" strokeWidth={24} /><path d="M-116 -4L-98 -466M106 -4L100 -466" strokeWidth={8} stroke="#4d5459" /><path d="M-112 -200H102M-106 -340H98" strokeWidth={15} /><path d="M-112 -200L98 -340M102 -200L-106 -340" strokeWidth={5} opacity={0.6} /><path d="M-150 0H-86M80 0H146" strokeWidth={20} />
  <path d="M-330 -474H130" strokeWidth={27} /><path d="M-310 -462H110" strokeWidth={6} stroke="#596066" /><path d="M-104 -480L-14 -690L100 -480M-14 -690L-316 -480" strokeWidth={9} /><path d="M-14 -690V-480" strokeWidth={12} />
  <g transform={`rotate(${up} 130 -474)`}><path d="M130 -474H600" strokeWidth={22} /><path d="M130 -474L200 -510L270 -474L340 -510L410 -474L480 -508L590 -474" strokeWidth={5} /></g>
  <path d={`M-14 -690L${130 + Math.cos((up * TAU) / 360) * 330} ${-474 + Math.sin((up * TAU) / 360) * 330}`} strokeWidth={5} /><rect x={-300} y={-450} width={90} height={56} fill="#1c2024" strokeWidth={8} /></g>;
const Fog: React.FC<{y: number; h: number; k: number; p: number; t: number; o: number}> = ({y, h, k, p, t, o}) => { const x = -(((t * k + p) % 1) * W); return <g opacity={o} transform={`translate(${x} 0)`}>{[0, 1].map((j) => [[260, 520], [900, 700], [1560, 560]].map(([cx, rx], i) => <ellipse key={`${j}${i}`} cx={cx + j * W} cy={y + (i % 2) * 34} rx={rx} ry={h} fill="url(#f318)" />))}</g>; };
export const W318IdleGantry: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9e6df'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p318" cx=".4" cy=".4" r=".85"><stop offset="0" stopColor="#f6f3ec" /><stop offset=".7" stopColor="#dedbd3" /><stop offset="1" stopColor="#b9b9b5" /></radialGradient><radialGradient id="f318"><stop offset="0" stopColor="#f2efe8" stopOpacity=".95" /><stop offset=".5" stopColor="#f2efe8" stopOpacity=".55" /><stop offset="1" stopColor="#f2efe8" stopOpacity="0" /></radialGradient><radialGradient id="r318"><stop offset="0" stopColor="#d42a1e" stopOpacity=".8" /><stop offset="1" stopColor="#d42a1e" stopOpacity="0" /></radialGradient><linearGradient id="w318" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d9395" stopOpacity=".15" /><stop offset="1" stopColor="#4a5055" stopOpacity=".75" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#p318)" />{FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} 6 ${f.l} 0`} stroke="#57544c" strokeWidth={1.6} opacity={f.o} fill="none" transform={`rotate(${f.a} ${f.x} ${f.y})`} />)}
      <circle cx={1560} cy={270} r={84} fill="#c8372b" opacity={0.82} /><circle cx={1548} cy={262} r={84} fill="none" stroke="#a82a20" strokeWidth={5} opacity={0.4} />
      <Gantry x={1080} s={0.52} o={0.22} up={-52} /><Gantry x={860} s={0.68} o={0.36} up={-58} /><Fog y={690} h={130} k={1} p={0.2} t={t} o={0.95} />
      <Gantry x={420} s={1.06} o={0.93} up={-66 + 0.7 * wave(t, 1)} />
      <circle cx={405} cy={118} r={50} fill="url(#r318)" opacity={0.5 + 0.5 * wave(t, 4)} /><circle cx={405} cy={118} r={9} fill="#d42a1e" />
      {/* dermaga + tambat */}
      <path d="M-20 858C200 846 640 850 830 858C850 880 836 902 820 908C520 920 200 914 -20 916Z" fill="#23272b" /><path d="M-20 880C300 870 560 890 800 880" stroke="#646b70" strokeWidth={7} fill="none" opacity={0.6} />{[120, 330, 560, 760].map((x) => <path key={x} d={`M${x - 14} 860C${x - 18} 836 ${x + 18} 836 ${x + 14} 860Z`} fill="#15181b" />)}
      <rect y={870} width={W} height={210} fill="url(#w318)" />{WAT.map((w, i) => <path key={i} d={`M${w.x - w.w / 2 + 46 * wave(t, 1, w.p)} ${w.y}q${w.w / 4} ${-7 - w.h} ${w.w / 2} 0t${w.w / 2} 0`} stroke="#20252a" strokeWidth={w.h} strokeLinecap="round" fill="none" opacity={w.o * (0.75 + 0.25 * wave(t, 2, w.p))} />)}
      <Fog y={880} h={95} k={1} p={0.65} t={t} o={0.8} /><Fog y={560} h={90} k={2} p={0.4} t={t} o={0.5} />
      {[[0, 330, 1], [0.12, 390, 0.8], [0.2, 300, 0.7], [0.55, 440, 0.9]].map(([p, y, s], i) => { const q = (t + p) % 1, x = W + 120 - q * (W + 240), f = wave(t, 10, i * 0.3) * 16; return <path key={i} transform={`translate(${x} ${y + 26 * Math.sin(q * TAU * 2)}) scale(${s})`} d={`M-46 ${-f}Q-24 ${-22 - f * 0.4} 0 0Q24 ${-22 - f * 0.4} 46 ${-f}`} stroke="#1c2024" strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
