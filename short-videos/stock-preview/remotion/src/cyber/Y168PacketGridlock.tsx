import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dari atas: persimpangan sesak dengan kiub paket merah; satu lorong prioriti hijau terus bergerak. */
const r0 = mulberry32(168);
const C = ['#e4483b', '#f07a5a', '#c93a34', '#f2a08a', '#e9e4da'];
const VX = 1230, HY = 560, LW = 84;
type Q = {c: string; s: number; j: number};
const mk = (n: number): Q[] => Array.from({length: n}, () => ({c: C[Math.floor(r0() * 5)], s: 60 + r0() * 12, j: (r0() - 0.5) * 10}));
const LV = [0, 1, 2, 3].map(() => mk(8));
const Cube: React.FC<{x: number; y: number; s: number; c: string; v?: boolean; brake: number}> = ({x, y, s, c, v, brake}) => <g transform={`translate(${x} ${y})`}><rect x={-s / 2 + 9} y={-s / 2 + 12} width={s} height={s} rx={11} fill="#14181d" opacity={0.4} /><rect x={-s / 2} y={-s / 2} width={s} height={s} rx={11} fill={c} /><rect x={-s / 2 + 7} y={-s / 2 + 7} width={s - 14} height={s - 14} rx={7} fill="#fff" opacity={0.17} />{v ? <path d={`M0 ${-s / 2}V${s / 2}`} stroke="#000" strokeWidth={8} opacity={0.16} /> : <path d={`M${-s / 2} 0H${s / 2}`} stroke="#000" strokeWidth={8} opacity={0.16} />}<g fill="#ffe08a" opacity={brake}>{v ? <><rect x={-s / 2 + 5} y={s / 2 - 8} width={13} height={7} rx={3} /><rect x={s / 2 - 18} y={s / 2 - 8} width={13} height={7} rx={3} /></> : <><rect x={-s / 2 + 1} y={-s / 2 + 5} width={7} height={13} rx={3} /><rect x={-s / 2 + 1} y={s / 2 - 18} width={7} height={13} rx={3} /></>}</g></g>;

export const Y168PacketGridlock: React.FC = () => {
  const t = useT();
  // gerakan tersekat-sekat: beberapa anjakan kecil setiap gelung, jumlah tepat satu jarak
  const creep = (p: number) => { const n = 4, q = (((t + p) % 1) + 1) % 1 * n, i = Math.floor(q), f = q - i, e = f < 0.45 ? 0 : (f - 0.45) / 0.55; return (i + e * e * (3 - 2 * e)) / n; };
  const still = (p: number) => { const f = ((((t + p) % 1) + 1) % 1 * 4) % 1; return f < 0.45 ? 1 : 0.25; };
  const lanes = [-1.5, -0.5, 0.5, 1.5];
  return (
    <AbsoluteFill style={{background: '#a9bf9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#b3c7a4" />
        {Array.from({length: 46}, (_, i) => { const x = (i * 283) % W, y = (i * 167) % H; if (Math.abs(y - HY) < 270 || Math.abs(x - VX) < 270) return null; return <g key={i} transform={`translate(${x} ${y})`}><circle cx={8} cy={11} r={34 + (i % 3) * 8} fill="#4f6b4a" opacity={0.35} /><circle r={34 + (i % 3) * 8 + wave(t, 2, i * 0.13) * 1.5} fill={i % 2 ? '#6f9a68' : '#7fab73'} /><circle cx={-8} cy={-9} r={17 + (i % 3) * 4} fill="#9cc58c" opacity={0.7} /></g>; })}
        {[[180, 150, 210, 150], [760, 140, 260, 130], [1690, 160, 220, 170], [220, 950, 250, 130], [760, 960, 230, 140], [1690, 950, 210, 150]].map(([x, y, w, h], i) => <g key={i}><rect x={x - w / 2 + 18} y={y - h / 2 + 24} width={w} height={h} rx={8} fill="#3d4f3a" opacity={0.4} /><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={['#e8e2d4', '#d5d9dc', '#efe6d3'][i % 3]} /><rect x={x - w / 2 + 12} y={y - h / 2 + 12} width={w - 24} height={h - 24} rx={5} fill="none" stroke="#fff" strokeWidth={5} /><rect x={x - 40} y={y - 26} width={44} height={36} rx={4} fill="#aab4ba" /><g transform={`translate(${x + 50} ${y + 6}) rotate(${t * 720})`}><circle r={24} fill="#7f8b93" />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C9 -7 9 -17 0 -21C-7 -15 -6 -6 0 0Z" fill="#dfe5e8" />)}</g></g>)}
        {/* jalan */}
        <rect y={HY - 232} width={W} height={464} fill="#dcd6c8" /><rect x={VX - 232} width={464} height={H} fill="#dcd6c8" /><rect y={HY - 214} width={W} height={428} fill="#5a626b" /><rect x={VX - 214} width={428} height={H} fill="#5a626b" />
        {lanes.slice(0, 3).map((l) => <g key={l} stroke={l === -0.5 ? '#ffcf4a' : '#e9ecee'} strokeWidth={l === -0.5 ? 8 : 6} strokeDasharray={l === -0.5 ? undefined : '46 38'}><path d={`M0 ${HY + (l + 0.5) * LW}H${VX - 250}M${VX + 250} ${HY + (l + 0.5) * LW}H${W}`} /><path d={`M${VX + (l + 0.5) * LW} 0V${HY - 250}M${VX + (l + 0.5) * LW} ${HY + 250}V${H}`} /></g>)}
        <path d={`M0 ${HY + LW * 2 + 21}H${W}`} stroke="#36b37e" strokeWidth={42} opacity={0.0} />
        {[[VX - 246, HY - 170, 0], [VX + 222, HY - 170, 0]].map(([x], k) => Array.from({length: 9}, (_, i) => <rect key={`${k}${i}`} x={x} y={HY - 168 + i * 38} width={26} height={22} fill="#fff" opacity={0.85} />))}{[HY - 246, HY + 222].map((y, k) => Array.from({length: 9}, (_, i) => <rect key={`v${k}${i}`} x={VX - 168 + i * 38} y={y} width={22} height={26} fill="#fff" opacity={0.85} />))}
        {/* lorong prioriti hijau di bahagian bawah jalan mendatar */}
        <rect y={HY + 168} width={W} height={46} fill="#2f9e6e" /><g>{Array.from({length: 15}, (_, i) => { const x = (((i * 140 + t * 1120) % 2100) + 2100) % 2100 - 80; return <path key={i} d={`M${x} ${HY + 178}l18 13l-18 13`} stroke="#bff5d8" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}</g>
        {/* kiub mendatar */}
        {lanes.map((ln, l) => { const dir = l < 2 ? -1 : 1, p = l * 0.13, y = HY + ln * 78 - 14, G = 84, n = 26, L = n * G; return Array.from({length: n}, (_, i) => { const x = (((i * G + creep(p) * G * 2) % L) + L) % L, X = dir > 0 ? x - 100 : W + 100 - x; return <g key={`${l}-${i}`} transform={dir < 0 ? `translate(${2 * X} 0) scale(-1 1)` : undefined}><Cube x={X} y={y} s={64} c={C[(l * 2 + (i % 2) * 3) % 5]} brake={still(p)} /></g>; }); })}
        {/* kiub menegak: berhenti sepenuhnya di belakang garisan */}
        {lanes.map((ln, l) => { const dir = l < 2 ? 1 : -1, x = VX + ln * LW; return Array.from({length: 14}, (_, i) => { const Y = i * 84 - 20 + (l % 2) * 26; if (Math.abs(Y - HY) < 292) return null; const w = wave(t, 4, i * 0.09 + l * 0.21) * 2.4; return <g key={`${l}-${i}`} transform={dir > 0 ? `translate(0 ${2 * Y}) scale(1 -1)` : undefined}><Cube x={x} y={Y + w} s={64} c={LV[l][i % 8].c} v brake={0.55 + 0.45 * wave(t, 3, i * 0.23 + l * 0.4)} /></g>; }); })}
        {/* paket prioriti */}
        {[0, 1, 2].map((i) => { const x = (((i * 760 + t * 2280) % 2280) + 2280) % 2280 - 160; return <g key={i} transform={`translate(${x} ${HY + 190})`}><rect x={-44} y={-12} width={104} height={46} rx={14} fill="#14181d" opacity={0.35} /><rect x={-52} y={-24} width={104} height={46} rx={14} fill="#fff" /><rect x={-52} y={-6} width={104} height={11} fill="#36b37e" /><rect x={12} y={-17} width={24} height={32} rx={6} fill="#2b3a44" /><circle cx={-18} r={9} fill={wave(t, 20, i * 0.3) > 0 ? '#3f8cff' : '#bcd6ff'} /></g>; })}
        {/* lampu isyarat */}
        {[[VX - 268, HY - 262], [VX + 268, HY + 262], [VX + 268, HY - 262], [VX - 268, HY + 262]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={56 + 10 * wave(t, 4)} fill="#ff3b30" opacity={0.22} /><rect x={x - 27} y={y - 27} width={54} height={54} rx={14} fill="#22282e" /><circle cx={x} cy={y} r={16} fill="#ff3b30" /><circle cx={x - 5} cy={y - 5} r={5} fill="#fff" opacity={0.7} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
