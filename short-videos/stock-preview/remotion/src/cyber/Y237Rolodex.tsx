import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mid-century: gelendong kad rekod berputar di meja; sebahagian kad tercabut dan melayang ke kanan. */
const N = 40, CX = 640, CY = 590, R0 = 96, R1 = 330;
const R = mulberry32(237);
const FLY = Array.from({length: 9}, (_, i) => ({p: i / 9, up: 120 + R() * 330, dx: 700 + R() * 460, v: R() > 0.5 ? 1 : -1, c: i % 4, q: R()}));
const TAB = ['#e8703a', '#f0b545', '#1f8a86', '#c94f4f'];
const Card: React.FC<{c: number}> = ({c}) => <g><path d="M-96 -62H60L74 -84H96V62H-96Z" fill="#fff6e0" stroke="#264653" strokeWidth={5} strokeLinejoin="round" /><path d="M60 -62L74 -84H96V-62Z" fill={TAB[c]} stroke="#264653" strokeWidth={5} strokeLinejoin="round" /><rect x={-76} y={-40} width={44} height={44} fill={TAB[(c + 1) % 4]} /><path d="M-16 -32H70M-16 -10H50" stroke="#264653" strokeWidth={8} /><path d="M-76 26H76M-76 44H40" stroke="#b8a98a" strokeWidth={6} /><circle cx={-20} cy={62} r={9} fill="#1f8a86" /><circle cx={20} cy={62} r={9} fill="#1f8a86" /></g>;

export const Y237Rolodex: React.FC = () => {
  const t = useT(), spin = t * TAU;
  const cards = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU + spin; return {i, a, x: Math.cos(a), y: Math.sin(a)}; });
  return (
    <AbsoluteFill style={{background: '#1f8a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#2a9d8f" />
        {/* bentuk atomik */}
        <path d="M-60 -40C300 -120 520 160 420 360C330 540 20 480 -60 380Z" fill="#39b3a4" /><path d="M1250 1080C1180 760 1420 520 1700 560C1860 584 1990 700 1990 900V1080Z" fill="#23867b" />
        {[[1500, 210, 1], [1210, 130, 0.55], [1760, 390, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${45 * wave(t, 1, i * 0.3) * 0.4})`}>{Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`}><path d="M0 0V-88" stroke="#f6e3b4" strokeWidth={6} /><circle cy={-94} r={k % 2 ? 9 : 14} fill={k % 2 ? '#e8703a' : '#f0b545'} /></g>)}<circle r={16} fill="#f6e3b4" /></g>)}
        <path d="M0 880H1920V1080H0Z" fill="#e8703a" /><path d="M0 880H1920V900H0Z" fill="#f28d54" />{[930, 985, 1040].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 12} 1100 ${y + 14} 1920 ${y - 4}`} stroke="#cc5a29" strokeWidth={5} fill="none" opacity={0.7 - i * 0.12} />)}
        <ellipse cx={CX + 20} cy={952} rx={430} ry={40} fill="#8f3513" opacity={0.55} />
        {/* rangka belakang */}
        <path d={`M${CX - 330} 940L${CX - 40} ${CY - 20}H${CX + 40}L${CX + 330} 940Z`} fill="#264653" /><path d={`M${CX - 220} 900L${CX - 14} ${CY + 60}H${CX + 14}L${CX + 220} 900Z`} fill="#1b3440" />
        {/* kad (pandangan sisi, dari tebal ke nipis) */}
        {cards.map((c) => { const lit = 0.5 + 0.5 * Math.cos(c.a + 2.2), th = 11, px = -c.y, py = c.x, w = (r: number) => th * (r / R1) + 2; const P = (r: number, s: number) => `${(CX + c.x * r + px * w(r) * s).toFixed(1)} ${(CY + c.y * r + py * w(r) * s).toFixed(1)}`; return <g key={c.i}><path d={`M${P(R0, -1)}L${P(R1, -1)}L${P(R1, 1)}L${P(R0, 1)}Z`} fill={`rgb(${255 - 50 * (1 - lit)},${246 - 62 * (1 - lit)},${224 - 78 * (1 - lit)})`} stroke="#264653" strokeWidth={3} strokeLinejoin="round" /><path d={`M${P(R1 - 34 - (c.i % 3) * 14, -1)}L${P(R1 + 14, -1)}L${P(R1 + 14, 1)}L${P(R1 - 34 - (c.i % 3) * 14, 1)}Z`} fill={TAB[c.i % 4]} stroke="#264653" strokeWidth={3} strokeLinejoin="round" /></g>; })}
        <circle cx={CX} cy={CY} r={R0 + 14} fill="#264653" /><circle cx={CX} cy={CY} r={R0 - 6} fill="#f0b545" />
        <g transform={`translate(${CX} ${CY}) rotate(${(spin * 180) / Math.PI})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -26L10 -74H-10Z" fill="#e8703a" />)}<path d="M-13 0H150" stroke="#fff6e0" strokeWidth={0} /></g><circle cx={CX} cy={CY} r={26} fill="#fff6e0" stroke="#264653" strokeWidth={8} />
        {/* rangka hadapan + tombol */}
        <path d={`M${CX - 360} 940H${CX + 360}L${CX + 330} 900H${CX - 330}Z`} fill="#35607a" /><path d={`M${CX - 360} 940H${CX + 360}V962H${CX - 360}Z`} fill="#1b3440" /><path d={`M${CX - 34} ${CY + 10}L${CX - 236} 902H${CX - 180}L${CX} ${CY + 60}L${CX + 180} 902H${CX + 236}L${CX + 34} ${CY + 10}Z`} fill="#35607a" stroke="#264653" strokeWidth={5} strokeLinejoin="round" />
        <g transform={`translate(${CX} ${CY}) rotate(${(spin * 180) / Math.PI})`}><circle r={52} fill="#e8703a" stroke="#264653" strokeWidth={7} />{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -48V-34" stroke="#264653" strokeWidth={7} />)}<circle r={18} fill="#fff6e0" /></g>
        {/* kad tercabut */}
        {FLY.map((f, i) => { const u = (f.p + t) % 1, e = 1 - (1 - u) ** 1.7, x = CX + 210 + f.dx * e, y = CY - 250 - f.up * Math.sin(Math.PI * Math.min(1, u * 0.92)) + 560 * u * u, s = 1.0 * Math.min(1, u * 9, (1 - u) * 8), flip = Math.cos(TAU * (2 * t + f.q)); return <g key={i} transform={`translate(${x} ${y}) rotate(${50 * f.v * u + 22 * wave(t, 2, f.q)}) scale(${s} ${s * (0.35 + 0.65 * Math.abs(flip))})`}><Card c={f.c} /></g>; })}
        {[[1180, 1000, -12], [1420, 960, 9], [1650, 1020, -4]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 0.46) rotate(${a})`}><rect x={-88} y={-44} width={196} height={124} fill="#8f3513" opacity={0.45} /><Card c={i} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
