import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const IN = '#1c1512', CR = '#f6e7c8', RD = '#d63a2a', TL = '#1f6f70', YL = '#f2b43c', CX = 1210, CY = 560;
/** Jam penggera tanpa angka dirantai: jarum berpusing laju, segmen merah mengecil, loceng bergetar bila tamat, rantai bergegar. */
export const Y078RansomClock: React.FC = () => {
  const t = useT(), u = (t + 0.2) % 1, ring = pulse(u, 0.93, 0.045), sh = wave(t, 60) * 9 * ring, tick = Math.floor(u * 24) / 24 + (1 / 24) * Math.min(1, ((u * 24) % 1) * 5) - 1 / 24, left = Math.max(0.0001, 1 - Math.min(1, u / 0.9)) * (u > 0.97 ? 1 : 1), a = left * TAU;
  const lf = u > 0.96 ? (u - 0.96) / 0.04 : 0, aa = lf ? lf * TAU * 0.9999 : Math.min(a, TAU * 0.9999), hand = (g: number, L: number, w: number, c: string) => <g transform={`rotate(${g} ${CX} ${CY})`}><path d={`M${CX - w} ${CY + 40}L${CX - w * 0.7} ${CY - L + 40}L${CX} ${CY - L}L${CX + w * 0.7} ${CY - L + 40}L${CX + w} ${CY + 40}Z`} fill={c} stroke={IN} strokeWidth={9} strokeLinejoin="round" /></g>;
  const chain = (x0: number, y0: number, x1: number, y1: number, sag: number, n: number, k: number) => Array.from({length: n}, (_, i) => { const q = (i + 0.5) / n, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q + sag * 4 * q * (1 - q) + wave(t, 6, q + k) * 3 * (1 + ring * 3), an = (Math.atan2(y1 - y0 + sag * 4 * (1 - 2 * q), x1 - x0) * 180) / Math.PI; return <g key={`${k}${i}`} transform={`translate(${x} ${y}) rotate(${an})`}>{i % 2 ? <rect x={-46} y={-12} width={92} height={24} rx={12} fill="#8fa3a8" stroke={IN} strokeWidth={8} /> : <><rect x={-44} y={-26} width={88} height={52} rx={26} fill="none" stroke={IN} strokeWidth={34} /><rect x={-44} y={-26} width={88} height={52} rx={26} fill="none" stroke="#c9d6d4" strokeWidth={18} /></>}</g>; });
  return (
    <AbsoluteFill style={{background: RD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3.2" fill={IN} /></pattern><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="m"><rect width={W} height={H} fill="url(#fd)" /></mask><clipPath id="fc"><circle cx={CX} cy={CY} r={300} /></clipPath></defs>
        <rect width={W} height={H} fill="#e04a34" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-500 + ((i * 260 + t * 520) % 2860)} 1080L${100 + ((i * 260 + t * 520) % 2860)} 0h130L${-370 + ((i * 260 + t * 520) % 2860)} 1080Z`} fill="#c93622" opacity={0.65} />)}
        <rect width={W} height={H} fill="url(#d)" mask="url(#m)" opacity={0.22} />
        <rect y={930} width={W} height={150} fill={TL} /><rect y={930} width={W} height={18} fill="#5fb0a8" /><ellipse cx={CX} cy={950} rx={390} ry={28} fill={IN} opacity={0.45} />
        <g transform={`translate(${sh} ${-Math.abs(sh) * 0.7})`} strokeLinejoin="round">
          {/* kaki, loceng */}
          {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 210} ${CY + 250}L${CX + s * 290} ${CY + 372}`} stroke={IN} strokeWidth={52} strokeLinecap="round" /><path d={`M${CX + s * 210} ${CY + 250}L${CX + s * 288} ${CY + 368}`} stroke={YL} strokeWidth={30} strokeLinecap="round" /><g transform={`rotate(${s * (34 + 5 * wave(t, 50) * ring)} ${CX} ${CY})`}><path d={`M${CX - 130} ${CY - 366}A130 120 0 0 1 ${CX + 130} ${CY - 366}Z`} fill={YL} stroke={IN} strokeWidth={14} /><path d={`M${CX - 86} ${CY - 384}A90 80 0 0 1 ${CX - 20} ${CY - 458}`} stroke="#fff3c9" strokeWidth={15} fill="none" strokeLinecap="round" /><rect x={CX - 22} y={CY - 368} width={44} height={36} fill="#8fa3a8" stroke={IN} strokeWidth={10} /><circle cx={CX} cy={CY - 492} r={17} fill={RD} stroke={IN} strokeWidth={9} /></g></g>)}
          <path d={`M${CX - 80} ${CY - 420}Q${CX} ${CY - 520} ${CX + 80} ${CY - 420}`} fill="none" stroke={IN} strokeWidth={34} /><path d={`M${CX - 80} ${CY - 420}Q${CX} ${CY - 520} ${CX + 80} ${CY - 420}`} fill="none" stroke="#c9d6d4" strokeWidth={14} />
          <g transform={`rotate(${wave(t, 50) * 20 * ring} ${CX} ${CY - 330})`}><path d={`M${CX} ${CY - 330}V${CY - 420}`} stroke={IN} strokeWidth={14} /><rect x={CX - 34} y={CY - 446} width={68} height={36} rx={14} fill="#c9d6d4" stroke={IN} strokeWidth={10} /></g>
          <circle cx={CX} cy={CY} r={344} fill={TL} stroke={IN} strokeWidth={16} /><path d={`M${CX - 306} ${CY - 60}A312 312 0 0 1 ${CX - 60} ${CY - 306}`} stroke="#8fd0c8" strokeWidth={20} fill="none" strokeLinecap="round" /><circle cx={CX} cy={CY} r={284} fill={CR} stroke={IN} strokeWidth={14} />
          {/* segmen masa */}
          <path d={`M${CX} ${CY}V${CY - 200}A200 200 0 ${aa > Math.PI ? 1 : 0} 1 ${CX + Math.sin(aa) * 200} ${CY - Math.cos(aa) * 200}Z`} fill={RD} /><path d={`M${CX} ${CY}V${CY - 200}A200 200 0 ${aa > Math.PI ? 1 : 0} 1 ${CX + Math.sin(aa) * 200} ${CY - Math.cos(aa) * 200}Z`} fill="url(#d)" opacity={0.18} />
          {Array.from({length: 60}, (_, i) => { const g = (i / 60) * TAU, b = i % 5 === 0; return <path key={i} d={`M${CX + Math.sin(g) * 262} ${CY - Math.cos(g) * 262}L${CX + Math.sin(g) * (b ? 222 : 246)} ${CY - Math.cos(g) * (b ? 222 : 246)}`} stroke={IN} strokeWidth={b ? 14 : 5} strokeLinecap="round" />; })}
          {hand(tick * 360 * 2 + 40, 150, 17, IN)}{hand(tick * 360 * 6, 218, 12, IN)}<g transform={`rotate(${t * 360 * 5} ${CX} ${CY})`}><path d={`M${CX} ${CY + 60}V${CY - 236}`} stroke={YL} strokeWidth={8} strokeLinecap="round" /></g><circle cx={CX} cy={CY} r={27} fill={YL} stroke={IN} strokeWidth={10} />
        </g>
        {/* rantai + mangga */}
        {[[540, 236], [540, 916], [1880, 870], [1880, 220]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={44} fill={YL} stroke={IN} strokeWidth={13} /><circle cx={x} cy={y} r={15} fill={IN} /><path d={`M${x - 26} ${y - 16}A30 30 0 0 1 ${x - 4} ${y - 30}`} stroke="#fff3c9" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
        {chain(560, 250, 1880, 860, 26, 17, 0.1)}{chain(560, 900, 1880, 230, 26, 17, 0.6)}
        <g transform={`translate(${CX} ${CY + 74}) rotate(${wave(t, 3) * 5 + sh * 0.6})`} strokeLinejoin="round"><path d="M-56 30V-28A56 56 0 0 1 56 -28V30" fill="none" stroke={IN} strokeWidth={54} /><path d="M-56 30V-28A56 56 0 0 1 56 -28V30" fill="none" stroke="#c9d6d4" strokeWidth={28} /><rect x={-112} y={16} width={224} height={184} rx={26} fill={YL} stroke={IN} strokeWidth={15} /><path d="M60 24H88Q104 24 104 40V176Q104 192 88 192H60Z" fill="#c98a1c" /><path d="M-90 46H-10" stroke="#fff3c9" strokeWidth={13} strokeLinecap="round" /><circle cy={88} r={26} fill={IN} /><path d="M-11 94L-18 154H18L11 94Z" fill={IN} stroke={IN} strokeWidth={7} /></g>
        {ring > 0.15 && [-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${CX + s * (370 + k * 50)} ${CY - 400 - k * 24}q${s * 46} 40 ${s * 40} ${104 + k * 20}`} stroke={CR} strokeWidth={17} fill="none" strokeLinecap="round" opacity={ring} />))}
        <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={CR} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
