import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const IN = '#14121f', CX = 700, CY = 610;
const fuse = (u: number): [number, number] => [CX + 214 + 600 * u, 334 - 150 * Math.sin(u * 5.2) * (0.5 + u * 0.5) - 30 * u];
/** Bom logik gaya komik pop art: api merangkak di sumbu, percikan, bom terkembang kempis; letupan bintang memulakan semula. */
export const Y056LogicBomb: React.FC = () => {
  const t = useT(), u = (t + 0.12) % 1, b = Math.min(1, u / 0.84), end = 1 - b, boom = u > 0.84 ? (u - 0.84) / 0.16 : 0, grow = u < 0.05 ? u / 0.05 : 1;
  const beat = wave(t, 12) * 0.012 * (0.4 + b), len = end * grow, [fx, fy] = fuse(len), pts = Array.from({length: 40}, (_, i) => fuse((i / 39) * len).map((v) => v.toFixed(1)).join(' '));
  const star = (n: number, a: number, c: number, r: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const g = (i / (n * 2)) * TAU + r, q = i % 2 ? c : a * (i % 4 ? 0.84 : 1); return `${Math.cos(g) * q} ${Math.sin(g) * q}`; }).join('L') + 'Z';
  const be = Math.sin(Math.PI * boom);
  return (
    <AbsoluteFill style={{background: '#2aa9e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="14" cy="14" r="7.5" fill="#1583ba" /></pattern><pattern id="y" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="5" fill="#ff9d1e" /></pattern><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="m"><rect width={W} height={H} fill="url(#f)" /></mask><clipPath id="c"><circle cx={0} cy={0} r={292} /></clipPath></defs>
        <rect width={W} height={H} fill="#38b8ef" />
        <g transform={`rotate(${t * 15} ${CX} ${CY})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${CX} ${CY}L${CX + 2200 * Math.cos((i / 24) * TAU)} ${CY + 2200 * Math.sin((i / 24) * TAU)}L${CX + 2200 * Math.cos(((i + 0.5) / 24) * TAU)} ${CY + 2200 * Math.sin(((i + 0.5) / 24) * TAU)}Z`} fill="#7fd6fa" opacity={0.55} />)}</g>
        <rect width={W} height={H} fill="url(#d)" mask="url(#m)" />
        <g transform={`translate(${CX} ${CY}) scale(${1 + 0.02 * wave(t, 4)})`}><path d={star(14, 520, 400, t * (TAU / 7))} fill="#ffd62e" stroke={IN} strokeWidth={13} strokeLinejoin="round" /><path d={star(14, 520, 400, t * (TAU / 7))} fill="url(#y)" opacity={0.5} /></g>
        {/* bom */}
        <ellipse cx={CX + 20} cy={940} rx={300} ry={36} fill={IN} opacity={0.35} />
        <g transform={`translate(${CX} ${CY}) scale(${1 + beat + 0.16 * be} ${1 - beat + 0.16 * be})`}>
          <g transform="rotate(38)"><path d="M-70 -352H70V-262H-70Z" fill="#4a4a66" stroke={IN} strokeWidth={13} strokeLinejoin="round" /><rect x={-84} y={-366} width={168} height={36} rx={12} fill="#7c7ca0" stroke={IN} strokeWidth={13} /></g>
          <circle r={298} fill="#2d2b45" /><g clipPath="url(#c)"><circle cx={-60} cy={-70} r={300} fill="#45426b" /><circle cx={-110} cy={-120} r={250} fill="#5d5990" opacity={0.6} /></g><circle r={298} fill="none" stroke={IN} strokeWidth={15} /><path d="M-214 -90A232 232 0 0 1 -80 -218" stroke="#fff" strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={-226} cy={-28} r={15} fill="#fff" />
          {/* litar pada bom */}
          <g fill="none" stroke="#ff4d5e" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-150 60H-90L-60 20M60 20L100 60H190M-40 130V190H40M40 130L100 190" /></g>{[[-150, 60], [190, 60], [40, 190], [100, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={wave(t, 6 + Math.floor(b * 1) * 0, i * 0.25) > 0 ? '#ffd62e' : '#ff4d5e'} stroke={IN} strokeWidth={8} />)}
          <rect x={-78} y={-40} width={156} height={156} rx={22} fill="#ff4d5e" stroke={IN} strokeWidth={13} />{[-44, 0, 44].map((q) => <path key={q} d={`M${q} -44v-26M${q} 120v26M-82 ${q + 38}h-26M82 ${q + 38}h26`} stroke={IN} strokeWidth={12} />)}
          <g transform={`translate(0 38) scale(${1 + 0.12 * Math.max(0, wave(t, 6))})`}><path d="M0 -46L46 34H-46Z" fill="#ffd62e" stroke={IN} strokeWidth={10} strokeLinejoin="round" /><path d="M6 -26L-14 8H-1L-6 28L16 -4H2Z" fill={IN} /></g>
        </g>
        {/* sumbu */}
        {len > 0.01 && <><path d={`M${pts.join('L')}`} fill="none" stroke={IN} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pts.join('L')}`} fill="none" stroke="#fff3d6" strokeWidth={17} strokeLinecap="round" /><path d={`M${pts.join('L')}`} fill="none" stroke="#d98a3a" strokeWidth={17} strokeDasharray="13 17" /></>}
        {boom === 0 && <g transform={`translate(${fx} ${fy})`}><path d={star(9, 92 + 14 * wave(t, 20), 40, t * TAU * 5)} fill="#ff4d5e" stroke={IN} strokeWidth={10} strokeLinejoin="round" /><path d={star(9, 58 + 10 * wave(t, 23), 26, -t * TAU * 4)} fill="#ffd62e" /><circle r={18} fill="#fff" />{Array.from({length: 10}, (_, i) => { const v = (t * 14 + i * 0.37) % 1, a = i * 2.4; return <circle key={i} cx={Math.cos(a) * (50 + 120 * v)} cy={Math.sin(a) * (50 + 120 * v) + 70 * v * v} r={11 * (1 - v)} fill={i % 2 ? '#ffd62e' : '#fff'} stroke={IN} strokeWidth={4 * (1 - v)} />; })}</g>}
        {boom > 0 && <g transform={`translate(${CX} ${CY})`}><path d={star(13, 980 * be, 600 * be, 0.2)} fill="#ff4d5e" stroke={IN} strokeWidth={16} strokeLinejoin="round" /><path d={star(12, 740 * be, 460 * be, 0.6)} fill="#ff9d1e" stroke={IN} strokeWidth={12} strokeLinejoin="round" /><path d={star(11, 520 * be, 320 * be, 0.1)} fill="#ffd62e" /><path d={star(9, 300 * be, 190 * be, 0.5)} fill="#fff" /></g>}
        <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={IN} strokeWidth={18} />
      </svg>
    </AbsoluteFill>
  );
};
