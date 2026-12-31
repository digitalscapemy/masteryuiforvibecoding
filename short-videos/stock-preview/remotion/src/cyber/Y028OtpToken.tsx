import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const SH = ['M0 -40L38 30H-38Z', 'M-34 -34H34V34H-34Z', 'M0 -42L42 0L0 42L-42 0Z', 'M-36 0A36 36 0 1 1 36 0A36 36 0 1 1 -36 0Z', 'M-13 -38H13V-13H38V13H13V38H-13V13H-38V-13H-13Z', 'M0 -40L35 -20V20L0 40L-35 20V-20Z', 'M0 40L-38 -30H38Z', 'M-38 12A38 38 0 0 1 38 12V26H-38Z'];
const COL = ['#4f7cff', '#23b7a4', '#ff8a5c', '#8a63f0'];
const SEQ = [[0, 3, 4, 1], [5, 2, 7, 6], [3, 6, 1, 4]];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Token kod sekali guna gaya neumorphism: cincin masa menyusut tiga kali, jubin bentuk berpusing menukar kod. */
export const Y028OtpToken: React.FC = () => {
  const t = (useT() + 0.05) % 1, m = t * 3, n = Math.floor(m) % 3, u = m - Math.floor(m), fill = u < 0.1 ? ss(0, 0.1, u) : 1 - (u - 0.1) / 0.9, CX = 700, CY = 540, R = 372, a = fill * TAU * 0.9999;
  const warn = ss(0.7, 0.9, u) * (1 - ss(0.985, 1, u) * 0), c = `rgb(${Math.round(79 + 176 * warn)},${Math.round(124 - 10 * warn)},${Math.round(255 - 145 * warn)})`;
  const arc = (q: number) => { const e = -Math.PI / 2 + a; return `M${CX} ${CY - q}A${q} ${q} 0 ${a > Math.PI ? 1 : 0} 1 ${CX + Math.cos(e) * q} ${CY + Math.sin(e) * q}`; };
  return (
    <AbsoluteFill style={{background: '#e6ebf3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f6fb" /><stop offset="1" stopColor="#d5dce8" /></linearGradient>
          <radialGradient id="dk"><stop offset="0.72" stopColor="#8e9bb3" stopOpacity="0.55" /><stop offset="1" stopColor="#8e9bb3" stopOpacity="0" /></radialGradient>
          <radialGradient id="lt"><stop offset="0.72" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfcff" /><stop offset="1" stopColor="#d9e0eb" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3ccdb" /><stop offset="1" stopColor="#f7f9fd" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1420, 220, 120], [1700, 460, 74], [1480, 860, 90], [1780, 860, 150]].map(([x, y, q], i) => { const z = wave(t, 1, i * 0.27) * 10; return <g key={i} transform={`translate(${x} ${y + z})`}><circle cx={q * 0.2} cy={q * 0.2} r={q * 1.3} fill="url(#dk)" opacity={0.6} /><circle cx={-q * 0.16} cy={-q * 0.16} r={q * 1.25} fill="url(#lt)" /><circle r={q} fill="url(#pl)" />{i % 2 === 0 && <circle r={q * 0.6} fill="url(#in)" />}</g>; })}
        <circle cx={CX + 44} cy={CY + 48} r={560} fill="url(#dk)" /><circle cx={CX - 36} cy={CY - 36} r={545} fill="url(#lt)" />
        <circle cx={CX} cy={CY} r={452} fill="url(#pl)" /><circle cx={CX} cy={CY} r={402} fill="url(#in)" /><circle cx={CX} cy={CY} r={342} fill="url(#pl)" />
        {Array.from({length: 60}, (_, i) => { const q = (i / 60) * TAU; return <circle key={i} cx={CX + Math.cos(q) * 427} cy={CY + Math.sin(q) * 427} r={i % 5 ? 3 : 6} fill={i % 5 ? '#b3bed0' : '#8593ac'} />; })}
        <path d={arc(R)} fill="none" stroke={c} strokeWidth={40} strokeLinecap="round" /><path d={arc(R + 9)} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
        <circle cx={CX + Math.cos(-Math.PI / 2 + a) * R} cy={CY + Math.sin(-Math.PI / 2 + a) * R} r={27} fill="#fff" /><circle cx={CX + Math.cos(-Math.PI / 2 + a) * R} cy={CY + Math.sin(-Math.PI / 2 + a) * R} r={13} fill={c} />
        {[0, 1, 2, 3].map((i) => {
          const k = ss(i * 0.03, 0.09 + i * 0.03, u), prev = SEQ[(n + 2) % 3][i], cur = SEQ[n][i], first = k < 0.5, sx = Math.abs(Math.cos(Math.PI * k)), x = CX - 112 + (i % 2) * 224, y = CY - 112 + Math.floor(i / 2) * 224;
          return <g key={i} transform={`translate(${x} ${y})`}><rect x={-84} y={-80} width={196} height={196} rx={48} fill="#8e9bb3" opacity={0.28} /><rect x={-108} y={-108} width={196} height={196} rx={48} fill="#fff" opacity={0.75} /><rect x={-97} y={-97} width={194} height={194} rx={44} fill="url(#pl)" /><g transform={`scale(${Math.max(0.02, sx)} 1)`}><rect x={-66} y={-66} width={132} height={132} rx={34} fill={COL[(i + (first ? n + 2 : n)) % 4]} opacity={0.13} /><path d={SH[first ? prev : cur]} fill={COL[(i + (first ? n + 2 : n)) % 4]} stroke={COL[(i + (first ? n + 2 : n)) % 4]} strokeWidth={9} strokeLinejoin="round" transform="scale(1.1)" /></g></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
