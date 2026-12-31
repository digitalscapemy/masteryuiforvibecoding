import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan gabus iklan kerja: paku tekan tercabut, nota jatuh satu demi satu, kemudian nota baharu dilekatkan semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(322);
const CORK = Array.from({length: 760}, () => ({x: r() * W, y: r() * H, a: 3 + r() * 13, b: 2 + r() * 6, q: r() * 180, c: ['#8f5e30', '#e0b47c', '#a87542', '#6f4522', '#eccb98', '#b98a55'][Math.floor(r() * 6)], o: 0.25 + r() * 0.5}));
const NC = [['#fff3a3', '#f2dc6a'], ['#ffd3d8', '#f2aab4'], ['#c9ecd8', '#98d3b2'], ['#d3e5fb', '#a5c6ee'], ['#fffaf0', '#e6dcc8'], ['#ffdcb0', '#f3b878']];
const NOTE = Array.from({length: 12}, (_, i) => ({x: 860 + (i % 4) * 262 + (r() - 0.5) * 40, y: 170 + Math.floor(i / 4) * 330 + (r() - 0.5) * 40, a: (r() - 0.5) * 14, c: NC[(i * 5 + Math.floor(i / 4)) % 6], p: ['#e0392e', '#2f73c8', '#2f9b5c', '#f0a92a'][(i * 3) % 4], h: i % 3 === 1 ? 250 : 210, o: (i * 7) % 12, k: i % 4}));
const Pin: React.FC<{c: string}> = ({c}) => <g><ellipse cx={13} cy={17} rx={17} ry={11} fill="#2a1406" opacity={0.4} /><circle r={19} fill={c} /><circle r={19} fill="url(#p322)" /><circle cx={-2} cy={-3} r={10} fill={c} /><circle cx={-6} cy={-8} r={4.5} fill="#fff" opacity={0.85} /></g>;
export const W322CorkBoard: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#c4935c'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b322" cx=".3" cy=".25" r="1"><stop offset="0" stopColor="#dcae76" /><stop offset=".6" stopColor="#c08d55" /><stop offset="1" stopColor="#8d5d30" /></radialGradient><radialGradient id="p322" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient><linearGradient id="f322" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5530" /><stop offset=".5" stopColor="#6b3d1f" /><stop offset="1" stopColor="#47260f" /></linearGradient><linearGradient id="l322" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff8dc" stopOpacity=".35" /><stop offset=".5" stopColor="#fff8dc" stopOpacity="0" /><stop offset="1" stopColor="#1c0d02" stopOpacity=".35" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b322)" />{CORK.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.a} ry={c.b} fill={c.c} opacity={c.o} transform={`rotate(${c.q} ${c.x} ${c.y})`} />)}
      {/* lubang paku lama */}
      {NOTE.map((n, i) => <g key={i}><circle cx={n.x} cy={n.y} r={5} fill="#3b1f0b" /><path d={`M${n.x - 90} ${n.y - 10}H${n.x + 90}V${n.y + n.h - 24}H${n.x - 90}Z`} fill="#fff1d2" opacity={0.09} transform={`rotate(${n.a} ${n.x} ${n.y})`} /></g>)}
      {NOTE.map((n, i) => {
        const keep = n.o === 11, st = 0.05 + n.o * 0.045, q = keep ? 0 : (t - st) / 0.16, bk = 0.7 + n.o * 0.018, b = (t - bk) / 0.09, fallen = q > 0 && b <= 0, f = Math.max(0, Math.min(1.4, q));
        const pre = q <= 0 || b >= 1, sway = 1.6 * wave(t, 2, i * 0.17), e = b > 0 && b < 1 ? ss(b) : 1;
        if (fallen && f > 1.35) return null;
        const y = n.y + (fallen ? f * f * 1250 + f * 60 : 0), x = n.x + (fallen ? Math.sin(f * 6 + i) * 60 * f : 0), a = n.a + (fallen ? f * (i % 2 ? 90 : -110) : pre ? sway : 0), s = b > 0 && b < 1 ? 1.5 - 0.5 * e : 1, op = b > 0 && b < 1 ? Math.min(1, b * 4) : 1;
        return <g key={i} opacity={op}><g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
          <path d={`M-104 -22H104V${n.h - 14}Q60 ${n.h - 30} 0 ${n.h - 20}T-104 ${n.h - 14}Z`} fill="#241103" opacity={0.34} transform={`translate(${10 + (fallen ? f * 34 : 0)} ${14 + (fallen ? f * 40 : 0)})`} /><path d={`M-104 -26H104V${n.h - 26}Q${70} ${n.h - 18 + sway * 3} 0 ${n.h - 26}T-104 ${n.h - 22}Z`} fill={n.c[0]} /><path d={`M-104 ${n.h - 70}H104V${n.h - 26}Q70 ${n.h - 18 + sway * 3} 0 ${n.h - 26}T-104 ${n.h - 22}Z`} fill={n.c[1]} opacity={0.55} />
          <g stroke="#5a4a42" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round">{[46, 72, 98].map((v, k) => <path key={v} d={`M-78 ${v}H${[70, 44, 62][(k + n.k) % 3]}`} />)}</g>
          {n.k === 0 ? <path d="M-78 126H-22V166H-78ZM-62 126V114H-38V126" fill="none" stroke="#5a4a42" strokeOpacity={0.7} strokeWidth={7} strokeLinejoin="round" /> : n.k === 1 ? <g fill="none" stroke="#5a4a42" strokeOpacity={0.7} strokeWidth={7}><circle cx={-54} cy={146} r={16} /><path d="M-54 120V130M-54 162V172M-80 146H-70M-38 146H-28" /></g> : n.k === 2 ? <path d="M-80 168V140L-50 118L-20 140V168Z" fill="none" stroke="#5a4a42" strokeOpacity={0.7} strokeWidth={7} strokeLinejoin="round" /> : <path d="M-78 166L-34 122M-46 114L-26 134" stroke="#5a4a42" strokeOpacity={0.7} strokeWidth={9} strokeLinecap="round" />}
          {(pre || b > 0) && <Pin c={n.p} />}</g>{fallen && <g transform={`translate(${n.x + f * 120} ${n.y - 60 * Math.sin(Math.min(1, f) * Math.PI) + f * f * 1300}) rotate(${f * 300})`}><Pin c={n.p} /></g>}</g>;
      })}
      <rect width={W} height={H} fill="url(#l322)" /><path d={`M${-500 + 60 * Math.sin(TAU * t)} 0h420l700 1080h-420Z`} fill="#fff6d2" opacity={0.09} /><g fill="url(#f322)"><rect width={W} height={40} /><rect y={1040} width={W} height={40} /></g><rect width={40} height={H} fill="#7a4725" /><rect x={1880} width={40} height={H} fill="#4c2a12" /><path d="M40 40H1880V48H40Z" fill="#1b0b02" opacity={0.35} />
    </svg></AbsoluteFill>
  );
};
