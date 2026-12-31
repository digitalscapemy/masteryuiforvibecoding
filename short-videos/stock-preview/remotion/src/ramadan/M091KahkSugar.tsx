import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kahk Mesir: gula tepung turun dari ayak seperti salji ke atas timbunan biskut. */
const CX = 640;
const ROWS = [[5, 846, 1], [4, 770, 0.98], [3, 696, 0.95], [2, 624, 0.92], [1, 556, 0.9]];
const CK = ROWS.flatMap(([n, y, s], j) => Array.from({length: n}, (_, i) => ({x: CX + (i - (n - 1) / 2) * 164, y, s, r: ((i * 37 + j * 53) % 30) - 15, k: (i + j) % 3})));
const SN = (() => { const r = mulberry32(6); return Array.from({length: 260}, () => { const x = (r() - 0.5) * 380; const w = Math.abs(x); return {x, dx: x * (0.35 + r() * 0.7), ph: r(), k: 2 + Math.floor(r() * 3), s: 1.8 + r() * 5, e: 500 + w * 0.9 + r() * 260, wob: r() * 9}; }); })();
const PLATE = (() => { const r = mulberry32(16); return Array.from({length: 90}, () => ({x: (r() + r() - 1) * 440, y: r() * 22, s: 4 + r() * 13})); })();
const BK = (() => { const r = mulberry32(26); return Array.from({length: 20}, () => ({x: r() * W, y: r() * 760, r: 30 + r() * 110, ph: r()})); })();

const Kahk: React.FC<{k: number}> = ({k}) => (<g>
  <path d="M-92 26C-104 -22 -62 -58 0 -58C62 -58 104 -22 92 26C70 48 -70 48 -92 26Z" fill="#c98a4e" /><path d="M-92 22C-102 -22 -62 -58 0 -58C62 -58 102 -22 92 22C60 38 -60 38 -92 22Z" fill="#edc083" />
  {k === 0 ? [-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 25} 28Q${i * 21} -16 ${i * 9} -48`} stroke="#c58646" strokeWidth={7} fill="none" strokeLinecap="round" />) : k === 1 ? [[-56, -6], [-28, -24], [0, -32], [28, -24], [56, -6], [-32, 10], [0, 2], [32, 10]].map((q, i) => <path key={i} transform={`translate(${q[0]} ${q[1]})`} d="M-11 4Q0 -13 11 4" stroke="#c58646" strokeWidth={7} fill="none" strokeLinecap="round" />) : <><path d="M-76 6Q0 -26 76 6M-66 -18Q0 -46 66 -18M-80 26Q0 0 80 26" stroke="#c58646" strokeWidth={7} fill="none" strokeLinecap="round" /></>}
  {/* gula */}
  <path d="M-84 -8C-80 -40 -44 -60 0 -61C44 -60 80 -40 84 -8C74 -16 66 -2 54 -10C44 -20 36 0 22 -6C10 -14 2 6 -12 -2C-24 -12 -32 4 -46 -6C-58 -14 -70 0 -84 -8Z" fill="#fffafc" /><path d="M-62 -34C-46 -50 -20 -56 4 -56" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M30 -52C56 -46 76 -30 82 -10C74 -16 66 -2 54 -10Q58 -36 30 -52Z" fill="#dccbe4" opacity={0.7} /></g>);

export const M091KahkSugar: React.FC = () => {
  const t = useT(), sh = wave(t, 8) * 17, sr = wave(t, 8, 0.2) * 2;
  return (
    <AbsoluteFill style={{background: '#d9c6ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9dcf6" /><stop offset="0.6" stopColor="#cdb4e2" /><stop offset="1" stopColor="#b294d0" /></linearGradient>
          <radialGradient id="hz"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="gd" x1="0" x2="1"><stop offset="0" stopColor="#a8783a" /><stop offset="0.3" stopColor="#ffe6a8" /><stop offset="0.6" stopColor="#d9a850" /><stop offset="1" stopColor="#8a5c26" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{BK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + wave(t, 1, b.ph) * 14} r={b.r} fill="#fff" opacity={0.08} />)}
        <path d="M0 960C500 940 1300 975 1920 950V1080H0Z" fill="#a585c6" /><path d="M0 960C500 940 1300 975 1920 950" stroke="#e3d2f2" strokeWidth={6} fill="none" />
        <ellipse cx={CX} cy={560} rx={420} ry={440} fill="url(#hz)" opacity={0.75} />
        {/* pinggan berkaki */}
        <ellipse cx={CX + 20} cy={1034} rx={300} ry={24} fill="#5f4488" opacity={0.45} /><path d={`M${CX - 60} 900C${CX - 50} 960 ${CX - 40} 980 ${CX - 160} 1026H${CX + 160}C${CX + 40} 980 ${CX + 50} 960 ${CX + 60} 900Z`} fill="url(#gd)" /><ellipse cx={CX} cy={1026} rx={160} ry={16} fill="#8a5c26" />
        <path d={`M${CX - 520} 884C${CX - 500} 930 ${CX - 200} 944 ${CX} 944C${CX + 200} 944 ${CX + 500} 930 ${CX + 520} 884Z`} fill="url(#gd)" /><ellipse cx={CX} cy={884} rx={520} ry={34} fill="#fff4dc" /><ellipse cx={CX} cy={886} rx={490} ry={26} fill="#efd9f4" />
        {PLATE.map((p, i) => <ellipse key={i} cx={CX + p.x} cy={872 + p.y} rx={p.s} ry={p.s * 0.4} fill="#fff" opacity={0.85} />)}
        {CK.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r * 0.4}) scale(${c.s})`}><ellipse cx={5} cy={36} rx={84} ry={12} fill="#6f3f1c" opacity={0.35} /><Kahk k={c.k} /></g>)}
        {/* gula turun */}
        {SN.map((s, i) => { const p = (t * s.k + s.ph) % 1, y = 286 + p * (s.e - 286); return <circle key={i} cx={CX + sh * (1 - p) + s.x + s.dx * p * 0.5 + Math.sin(p * 7 + s.wob) * 10} cy={y} r={s.s * Math.min(1, p * 10) * Math.min(1, (1 - p) * 6)} fill="#fff" opacity={0.92} />; })}
        {[0, 1, 2, 3, 4, 5].map((i) => { const p = (2 * t + i / 6) % 1; return <ellipse key={i} cx={CX - 160 + i * 64} cy={330 + p * 330} rx={90 + p * 80} ry={70 + p * 50} fill="url(#hz)" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
        {/* ayak, pemegang keluar bingkai */}
        <g transform={`translate(${CX + sh} 236) rotate(${sr})`}>
          <path d="M-900 -46H-196V-22H-900Z" fill="url(#gd)" /><path d="M-900 -46H-196V-40H-900Z" fill="#fff0c4" /><path d="M-1200 -56H-560Q-540 -34 -560 -12H-1200Z" fill="#7a5aa8" /><path d="M-1200 -50H-570" stroke="#c9b0e6" strokeWidth={6} />
          <path d="M-206 -30C-190 50 -90 74 0 74C90 74 190 50 206 -30Z" fill="#e6eaf2" opacity={0.75} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-196 + i * 28} ${-26}Q${-160 + i * 23} ${54 - Math.abs(i - 7) * 5} ${-60 + i * 9} ${72 - Math.abs(i - 7)}`} stroke="#9aa6b8" strokeWidth={2.4} fill="none" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-194 + i * 22} ${-4 + i * 21}Q0 ${26 + i * 17} ${194 - i * 22} ${-4 + i * 21}`} stroke="#9aa6b8" strokeWidth={2.4} fill="none" />)}
          <path d="M-184 -30C-130 -82 -60 -104 10 -96C80 -100 140 -70 184 -30Z" fill="#fffafc" /><path d="M-130 -56C-80 -86 -30 -92 20 -88" stroke="#e6d6ee" strokeWidth={6} fill="none" strokeLinecap="round" /><rect x={-216} y={-44} width={432} height={24} rx={12} fill="url(#gd)" /><path d="M206 -34H262" stroke="#d9a850" strokeWidth={14} strokeLinecap="round" /></g>
        <circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
