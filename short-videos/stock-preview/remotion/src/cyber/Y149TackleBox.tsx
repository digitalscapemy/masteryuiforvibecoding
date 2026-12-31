import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Knolling dari atas: kotak umpan pancing, setiap gewang berbentuk ikon aplikasi. */
const Hook: React.FC<{x?: number; y?: number; s?: number; c?: string}> = ({x = 0, y = 0, s = 1, c = '#cfd8d2'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -26V26C0 54 -44 54 -44 26V16" stroke="#1d241c" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} transform="translate(5 7)" /><circle cy={-34} r={9} fill="none" stroke={c} strokeWidth={6} /><path d="M0 -26V26C0 54 -44 54 -44 26V16" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-56 24L-44 -4L-30 24Z" fill={c} /></g>;
const IC = [
  <path key={0} d="M-38 -26H38V22H-4L-24 42V22H-38Z" fill="#fff" />, <g key={1}><rect x={-40} y={-27} width={80} height={56} rx={8} fill="#fff" /><path d="M-36 -22L0 8L36 -22" stroke="#e2574c" strokeWidth={8} fill="none" /></g>, <path key={2} d="M0 38C-60 0 -40 -40 -14 -36Q0 -34 0 -20Q0 -34 14 -36C40 -40 60 0 0 38Z" fill="#fff" />, <g key={3}><path d="M-34 -14H34L26 36H-26Z" fill="#fff" /><path d="M-16 -14V-24A16 16 0 0 1 16 -24V-14" stroke="#fff" strokeWidth={8} fill="none" /></g>,
  <path key={4} d="M-20 -32L36 0L-20 32Z" fill="#fff" />, <path key={5} d="M0 -40L12 -12L42 -10L18 9L27 38L0 21L-27 38L-18 9L-42 -10L-12 -12Z" fill="#fff" />, <g key={6}><rect x={-38} y={-24} width={76} height={54} rx={10} fill="#fff" /><circle cy={3} r={15} fill="#4aa3a2" /></g>, <g key={7}><circle r={36} fill="#fff" /><path d="M0 -20V2L14 12" stroke="#8a6ad0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>,
];
const COL = ['#45b36b', '#e2574c', '#e86a94', '#f0a93a', '#d94a4a', '#e6b93a', '#4aa3a2', '#8a6ad0'];

export const Y149TackleBox: React.FC = () => {
  const t = useT();
  const cells = Array.from({length: 12}, (_, i) => ({x: 470 + (i % 4) * 246, y: 250 + Math.floor(i / 4) * 206, i}));
  return (
    <AbsoluteFill style={{background: '#c79a68'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9b07c" /><stop offset="1" stopColor="#a87644" /></linearGradient><linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f8358" /><stop offset="1" stopColor="#3f5233" /></linearGradient><linearGradient id="tr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2d3a26" /><stop offset="1" stopColor="#465a3a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#wd)" />{Array.from({length: 7}, (_, i) => <g key={i}><path d={`M0 ${i * 160 + 30}H${W}`} stroke="#8a5c30" strokeWidth={6} opacity={0.6} />{[0, 1, 2].map((k) => <path key={k} d={`M${(i * 311 + k * 640) % 1700} ${i * 160 + 80 + k * 24}c120 -22 260 22 400 0`} stroke="#8a5c30" strokeWidth={3} fill="none" opacity={0.35} />)}</g>)}
        {/* kotak */}
        <rect x={330} y={120} width={1040} height={690} rx={46} fill="#2a1a0c" opacity={0.42} transform="translate(26 36)" /><rect x={320} y={110} width={1040} height={690} rx={46} fill="url(#bx)" /><rect x={320} y={110} width={1040} height={690} rx={46} fill="none" stroke="#91a676" strokeWidth={5} /><rect x={344} y={134} width={992} height={642} rx={30} fill="#26311f" />
        <path d="M740 96H940V126H740Z" fill="#c9cfc4" /><path d="M740 96H940V108H740Z" fill="#fff" opacity={0.6} />
        {cells.map((c) => {
          const w = wave(t, 2, -(c.x + c.y) / 1600), gl = Math.max(0, wave(t, 1, -(c.x * 0.8 + c.y) / 1500)) ** 8, k = (c.i * 5 + 1) % 8;
          return <g key={c.i} transform={`translate(${c.x} ${c.y})`}><rect x={-112} y={-92} width={224} height={184} rx={18} fill="url(#tr)" /><path d="M-112 -74A18 18 0 0 1 -94 -92H94A18 18 0 0 1 112 -74V-66H-112Z" fill="#111a0d" opacity={0.6} />
            <g transform={`rotate(${-14 + (c.i % 3) * 13 + w * 5}) scale(${1 + gl * 0.07})`}>
              {c.i % 6 === 4 ? <g><Hook x={-34} s={1.15} /><Hook x={46} s={1.15} c="#e6c35a" /></g> : <g><Hook x={34} y={52} s={0.95} /><g transform="translate(9 14)" opacity={0.4}><rect x={-60} y={-60} width={120} height={120} rx={30} fill="#0c1209" /></g><rect x={-60} y={-60} width={120} height={120} rx={30} fill={COL[k]} /><path d="M-42 -52H34" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} />{IC[k]}<circle cx={-48} cy={-48} r={11} fill="none" stroke="#e8ede4" strokeWidth={5} />
                {[0, 1, 2].map((q) => <path key={q} d={`M${-58} ${6 + q * 14}C${-84} ${4 + q * 16} ${-92 + w * 7} ${24 + q * 14} ${-100 + w * 11} ${34 + q * 13}`} stroke={['#ff8d7a', '#ffe07a', '#8fe0d0'][q]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
              {gl > 0.05 && <path transform={`translate(38 -40) scale(${gl})`} d="M0 -34L7 -7L34 0L7 7L0 34L-7 7L-34 0L-7 -7Z" fill="#fff" />}
            </g></g>;
        })}
        {/* barang sekeliling */}
        <g transform="translate(170 280)"><circle cx={14} cy={20} r={118} fill="#2a1a0c" opacity={0.35} /><circle r={118} fill="#d8574a" /><circle r={96} fill="#e9e4d4" />{Array.from({length: 7}, (_, i) => <circle key={i} r={90 - i * 7} fill="none" stroke="#b9c9c4" strokeWidth={3} strokeDasharray="30 8" transform={`rotate(${t * 360 + i * 20})`} />)}<circle r={34} fill="#8f2f28" /><circle r={13} fill="#c79a68" /></g>
        <path d={`M80 340C40 480 ${120 + wave(t, 1) * 16} 600 150 700C170 780 90 860 ${130 + wave(t, 1, 0.2) * 14} 960`} stroke="#f4f0e2" strokeWidth={4} fill="none" />
        <g transform={`translate(150 640) rotate(${14 + wave(t, 1) * 4})`}><ellipse cx={12} cy={16} rx={44} ry={78} fill="#2a1a0c" opacity={0.35} /><path d="M-44 0A44 78 0 0 1 44 0Z" fill="#e2574c" /><path d="M-44 0H44A44 78 0 0 1 -44 0Z" fill="#fff8e8" /><rect x={-6} y={-112} width={12} height={40} fill="#2a1a0c" /><path d="M-26 -14A28 52 0 0 1 -8 -56" stroke="#ffc2ba" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        <g transform={`translate(1640 330) rotate(${24 + wave(t, 1, 0.3) * 2})`}><path d="M-22 -210L-8 -20L-60 190H-20L10 30L40 190H80L26 -20L22 -210Z" fill="#2a1a0c" opacity={0.35} transform="translate(16 22)" /><path d="M-20 -210H0V-10L-24 0Z" fill="#aab6ae" /><path d="M0 -210H20L26 0L0 -10Z" fill="#dfe6df" /><path d="M-24 0C-50 60 -70 130 -62 190H-24C-20 130 -6 70 6 20Z" fill="#e2574c" /><path d="M26 0C50 60 90 130 84 190H46C36 130 14 70 -4 20Z" fill="#c8463c" /><circle r={13} fill="#6d7a70" /></g>
        <g transform="translate(1640 690)"><rect x={-110} y={-70} width={220} height={150} rx={18} fill="#2a1a0c" opacity={0.35} transform="translate(14 20)" /><rect x={-110} y={-70} width={220} height={150} rx={18} fill="#4aa3a2" /><rect x={-92} y={-52} width={184} height={114} rx={10} fill="#2f7474" />{Array.from({length: 18}, (_, i) => <circle key={i} cx={-72 + (i % 6) * 29} cy={-30 + Math.floor(i / 6) * 34 + wave(t, 2, i * 0.11) * 3} r={12} fill={['#e6b93a', '#e2574c', '#f3efe2'][i % 3]} />)}</g>
        <g transform={`translate(1000 930) rotate(${-3 + wave(t, 1) * 1.2})`}>{[-420, -240, -60, 120, 300].map((x, i) => <g key={x} transform={`translate(${x} ${wave(t, 2, i * 0.15) * 5})`}><path d="M-60 0C-20 -44 50 -40 74 0C50 40 -20 44 -60 0Z" fill="#2a1a0c" opacity={0.35} transform="translate(10 15)" /><path d={`M-54 0L-86 ${-24 + wave(t, 4, i * 0.2) * 6}V${24 + wave(t, 4, i * 0.2) * 6}Z`} fill={COL[(i * 3) % 8]} /><path d="M-60 0C-20 -44 50 -40 74 0C50 40 -20 44 -60 0Z" fill={COL[(i * 3) % 8]} /><path d="M-60 0C-20 -44 50 -40 74 0Z" fill="#fff" opacity={0.25} /><circle cx={44} cy={-7} r={9} fill="#fff" /><circle cx={46} cy={-7} r={5} fill="#1d241c" /><Hook x={6} y={44} s={0.5} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
