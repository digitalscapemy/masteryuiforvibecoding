import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Chiaroscuro cat minyak: lilin mendatar terbakar di kedua-dua hujung atas timbunan bil. */
const r = mulberry32(66);
const DAB = Array.from({length: 520}, () => { const x = r() * W, y = r() * 860, d = Math.min(Math.hypot(x - 760, y - 430), Math.hypot(x - 1480, y - 430)); return {x, y, a: r() * 180, l: 26 + r() * 74, w: 7 + r() * 16, k: Math.max(0, 1 - d / 760), v: r()}; });
const WOOD = Array.from({length: 90}, () => ({x: r() * W, y: 852 + r() * 230, l: 80 + r() * 260, w: 3 + r() * 9, v: r()}));
const PAPER = Array.from({length: 30}, (_, i) => ({x: 1120 + (r() - 0.5) * 760 * (1 - i / 70), y: 880 - i * 7.4, a: (r() - 0.5) * 16, w: 330 + r() * 150, c: r()}));
const flame = (t: number, p: number, h: number) => { const a = wave(t, 7, p) * 9 + wave(t, 11, p * 2) * 6, b = 1 + wave(t, 9, p) * 0.06 + wave(t, 5, p) * 0.05; const H1 = h * b; return {o: `M0 14C-40 10 -46 -44 -22 -${H1 * 0.5}C-10 -${H1 * 0.72} ${a * 0.6} -${H1 * 0.84} ${a} -${H1}C${a + 14} -${H1 * 0.78} 26 -${H1 * 0.62} 34 -${H1 * 0.42}C50 -26 34 12 0 14Z`, m: `M0 8C-26 6 -30 -34 -12 -${H1 * 0.42}C-4 -${H1 * 0.56} ${a * 0.5} -${H1 * 0.62} ${a * 0.7} -${H1 * 0.74}C${a * 0.7 + 12} -${H1 * 0.54} 18 -${H1 * 0.44} 22 -${H1 * 0.3}C32 -18 22 6 0 8Z`, b}; };

export const W131CandleBothEnds: React.FC = () => {
  const t = useT(), f1 = flame(t, 0, 176), f2 = flame(t, 0.37, 168), g = (0.9 + 0.1 * wave(t, 7) + 0.05 * wave(t, 11));
  const A = {x: 790, y: 520}, B = {x: 1450, y: 468}, ang = (Math.atan2(B.y - A.y, B.x - A.x) * 360) / TAU, L = Math.hypot(B.x - A.x, B.y - A.y);
  const drip = (x: number, p: number, len: number) => { const u = (t * 2 + p) % 1; return <g key={x}><path d={`M${x - 11} 30C${x - 10} ${50 + len * 0.5} ${x - 13} ${40 + len} ${x} ${54 + len}C${x + 13} ${40 + len} ${x + 10} ${50 + len * 0.5} ${x + 11} 30Z`} fill="url(#wx)" /><path d={`M${x - 5} 40V${44 + len}`} stroke="#fff3cf" strokeWidth={4} opacity={0.6} strokeLinecap="round" /><ellipse cx={x} cy={50 + len + u * u * (290 - len)} rx={8} ry={8 + u * 5} fill="#f6d692" opacity={u < 0.94 ? 1 : 0} /></g>; };
  return (
    <AbsoluteFill style={{background: '#1a0e08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gA" gradientUnits="userSpaceOnUse" cx={A.x - 30} cy={A.y - 90} r={720}><stop offset="0" stopColor="#ffb648" stopOpacity=".85" /><stop offset=".25" stopColor="#c96a1e" stopOpacity=".5" /><stop offset="1" stopColor="#3a1a0a" stopOpacity="0" /></radialGradient>
          <radialGradient id="gB" gradientUnits="userSpaceOnUse" cx={B.x + 30} cy={B.y - 90} r={720}><stop offset="0" stopColor="#ffb648" stopOpacity=".85" /><stop offset=".25" stopColor="#c96a1e" stopOpacity=".5" /><stop offset="1" stopColor="#3a1a0a" stopOpacity="0" /></radialGradient>
          <linearGradient id="wx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeec2" /><stop offset=".4" stopColor="#ecc486" /><stop offset="1" stopColor="#8a5426" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset=".45" stopColor="#b9772a" /><stop offset="1" stopColor="#4a270c" /></linearGradient>
          <linearGradient id="fo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3f6fd0" stopOpacity=".55" /><stop offset=".18" stopColor="#ff8b1f" stopOpacity=".9" /><stop offset=".7" stopColor="#ffb52e" /><stop offset="1" stopColor="#ff7a14" stopOpacity=".75" /></linearGradient>
          <linearGradient id="fi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff3c0" stopOpacity=".4" /><stop offset=".3" stopColor="#fff8dc" /><stop offset="1" stopColor="#ffe07a" /></linearGradient>
          <radialGradient id="vg" cx=".58" cy=".5" r=".72"><stop offset=".45" stopColor="#0c0503" stopOpacity="0" /><stop offset="1" stopColor="#0c0503" stopOpacity=".85" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#24130b" />
        {DAB.map((d, i) => <path key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`} d={`M${-d.l} 0Q0 ${-d.w * 0.7} ${d.l} 0`} stroke={d.k > 0.55 ? (d.v > 0.5 ? '#8a4a1c' : '#a3602a') : d.k > 0.25 ? (d.v > 0.5 ? '#5a2e14' : '#6d3a18') : d.v > 0.5 ? '#2e190e' : '#3a2012'} strokeWidth={d.w} fill="none" strokeLinecap="round" opacity={0.5} />)}
        <rect width={W} height={H} fill="url(#gA)" opacity={g} /><rect width={W} height={H} fill="url(#gB)" opacity={1.8 - g > 1 ? 1 : 1.8 - g} />
        <path d="M0 850C600 836 1300 838 1920 852V1080H0Z" fill="#4a2611" />{WOOD.map((d, i) => <path key={i} d={`M${d.x} ${d.y}q${d.l / 2} ${(d.v - 0.5) * 14} ${d.l} 0`} stroke={d.v > 0.6 ? '#8f5326' : d.v > 0.3 ? '#2e160a' : '#6b3817'} strokeWidth={d.w} fill="none" strokeLinecap="round" opacity={0.55} />)}
        <ellipse cx={1130} cy={905} rx={560} ry={44} fill="#0c0503" opacity={0.6} />
        {PAPER.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><path d={`M${-p.w / 2} 8L${-p.w / 2 + 50} -16H${p.w / 2}L${p.w / 2 - 40} 10Z`} fill="#1a0b04" opacity={0.5} transform="translate(4 7)" /><path d={`M${-p.w / 2} 8L${-p.w / 2 + 50} -16H${p.w / 2}L${p.w / 2 - 40} 10Z`} fill={p.c > 0.8 ? '#c4532e' : p.c > 0.45 ? '#e8cb96' : '#cda56a'} /><path d={`M${-p.w / 2} 8L${p.w / 2 - 40} 10`} stroke="#7a4a20" strokeWidth={4} opacity={0.7} /><path d={`M${-p.w / 2 + 50} -16H${p.w / 2}`} stroke="#fff0c6" strokeWidth={3} opacity={0.6} />{i > 26 && <path d={`M${-p.w / 2 + 90} -6h110M${-p.w / 2 + 80} 1h70`} stroke="#7a4a20" strokeWidth={4} />}</g>)}
        {/* pemegang loyang */}
        <path d="M1090 664C1070 640 1080 560 1124 548C1168 560 1176 640 1156 664Z" fill="url(#br)" /><path d="M1010 684C1030 650 1216 650 1236 684C1220 704 1026 704 1010 684Z" fill="url(#br)" /><path d="M1030 676C1070 660 1160 660 1200 672" stroke="#fff0bd" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
        <g transform={`translate(${A.x} ${A.y}) rotate(${ang})`}>
          <path d={`M4 -36C-10 -20 -10 20 4 36H${L - 4}C${L + 10} 20 ${L + 10} -20 ${L - 4} -36Z`} fill="url(#wx)" /><path d={`M20 -22H${L - 20}`} stroke="#fff6da" strokeWidth={10} opacity={0.75} strokeLinecap="round" /><path d={`M30 26H${L - 30}`} stroke="#6b3d18" strokeWidth={12} opacity={0.45} strokeLinecap="round" />
          {[drip(26, 0, 70), drip(62, 0.4, 28), drip(L - 34, 0.6, 84), drip(L - 76, 0.15, 36), drip(116, 0.8, 14)]}
          <rect x={L / 2 - 52} y={-46} width={104} height={92} rx={14} fill="url(#br)" /><path d={`M${L / 2 - 40} -30H${L / 2 + 40}`} stroke="#fff0bd" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        </g>
        {[[A, f1, -1], [B, f2, 1]].map(([P, f, d], i) => { const p = P as typeof A, q = f as typeof f1, s = d as number; return <g key={i} transform={`translate(${p.x + s * 34} ${p.y - 24})`}><path d={`M${-s * 28} 24Q${-s * 6} 22 0 0`} stroke="#1a0b04" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cy={-60} r={150 * q.b} fill="#ffb648" opacity={0.13} /><circle cy={-60} r={96 * q.b} fill="#ffd27a" opacity={0.18} /><path d={q.o} fill="url(#fo)" /><path d={q.m} fill="url(#fi)" /></g>; })}
        {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i / 26) % 1, s = i % 2 ? B : A; return <circle key={i} cx={s.x + Math.sin(i * 5) * 40 + wave(t, 2, i * 0.17) * 26 * u + (i % 2 ? 34 : -34)} cy={s.y - 130 - u * 420} r={3.6 * (1 - u)} fill="#ffcf6b" opacity={Math.sin(Math.PI * u)} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
