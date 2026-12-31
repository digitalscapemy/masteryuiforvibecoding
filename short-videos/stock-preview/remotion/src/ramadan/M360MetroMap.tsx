import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Peta metro bergaya infografik: satu laluan berbentuk bulan sabit, tren meluncur antara stesen dan mercu tanda. Kanan kosong. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LINES = [
  {c: '#e4572e', d: 'M-60 250H250L420 420V560L560 700H980L1120 840V1140', k: 2, n: 4, st: [[120, 250], [420, 480], [640, 700], [860, 700], [1120, 960]]},
  {c: '#2e86ab', d: 'M-60 870H300L520 650V430L700 250H900L1040 110V-60', k: 2, n: 4, st: [[160, 870], [520, 540], [760, 250], [1040, 40]]},
  {c: '#f2a541', d: 'M200 -60V380L330 510H1010L1240 740V1140', k: 3, n: 3, st: [[200, 120], [460, 510], [760, 510], [1240, 900]]},
  {c: '#6a4c93', d: 'M-60 560H150L380 790V1140', k: 1, n: 5, st: [[70, 560], [380, 900]]},
];
// laluan sabit: busur luar + dalam, pusat (690,520)
const CX = 700, CY = 520, moon = (() => { const s = 3.1, p = (x: number, y: number) => `${CX + x * s} ${CY + y * s}`; return `M${p(68.9, -72.5)}A${100 * s} ${100 * s} 0 1 0 ${p(68.9, 72.5)}A${80 * s} ${80 * s} 0 1 1 ${p(68.9, -72.5)}Z`; })();
const MST = N(7, (i) => { const a = 0.95 + (i / 6) * (TAU - 1.9); return [CX + Math.cos(a) * 310, CY + Math.sin(a) * 310]; });
const Icon: React.FC<{k: number; x: number; y: number; t: number; c: string}> = ({k, x, y, t, c}) => {
  const b = Math.max(0, wave(t, 2, k * 0.21)) * 9;
  return (
    <g transform={`translate(${x} ${y - b})`}><ellipse cy={46 + b} rx={44 - b} ry={7} fill="#1f2d3d" opacity={0.14} /><circle r={46} fill="#fff" stroke={c} strokeWidth={7} /><path d="M-10 42L0 58L10 42Z" fill={c} />
      {k === 0 && <g fill={c}><path d="M-26 22V0H-20C-22 -14 -6 -18 0 -30C6 -18 22 -14 20 0H26V22H7V10A7 7 0 0 0 -7 10V22Z" /></g>}
      {k === 1 && <g transform={`rotate(${wave(t, 2) * 9})`}><path d="M0 -30V-22M-9 -20H9L17 -2L9 18H-9L-17 -2Z" fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" /><circle cy={-1} r={6} fill={c} /></g>}
      {k === 2 && <g><path d="M-3 26C0 6 -2 -4 0 -10L6 -10C6 0 5 10 5 26Z" fill={c} />{[-160, -120, -60, -20, 20, 160].map((a, i) => <path key={i} transform={`translate(2 -10) rotate(${a + wave(t, 2, i * 0.1) * 5})`} d="M0 0Q14 -9 27 3Q13 0 0 4Z" fill={c} />)}</g>}
      {k === 3 && <g fill={c}><path d="M-28 0L0 -26L28 0H20V22H-20V0Z" /><rect x={-6} y={4} width={12} height={18} fill="#fff" /></g>}
      {k === 4 && <g><path d="M0 -26L26 0L0 26L-26 0Z" fill={c} /><path d="M-13 -13L13 13M0 -26L26 0M-26 0L0 26M13 -13L-13 13" stroke="#fff" strokeWidth={4} /></g>}
      {k === 5 && <g fill={c}><path d="M-24 -4H18A21 21 0 0 1 -24 -4Z" /><path d="M18 0H26Q28 10 12 12" stroke={c} strokeWidth={4} fill="none" /><rect x={-18} y={18} width={32} height={5} rx={2} />{[-10, 0, 10].map((q, i) => <path key={i} d={`M${q - 3} ${-10}q${5 * wave(t, 3, i * 0.2)} -7 0 -14`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>}
    </g>
  );
};
export const M360MetroMap: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f7f3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf8f1" /><stop offset="1" stopColor="#efe7d6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {N(24, (i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke="#e6dcc6" strokeWidth={2} />)}
        {/* blok bandar dan taman */}
        {N(64, (i) => { const x = (i % 16) * 80 + 10, y = Math.floor(i / 16) * 240 + ((i * 37) % 3) * 80 + 10; return <rect key={i} x={x} y={y} width={60 + ((i * 7) % 2) * 80} height={60} rx={10} fill="#ece2cd" />; })}
        <path d="M-40 1000C200 940 260 1010 440 960C700 890 760 960 900 900C1100 820 1260 1000 1480 900C1640 830 1760 880 1960 800V930C1760 1010 1660 950 1500 1020C1280 1110 1120 940 930 1020C780 1080 680 1010 470 1080H-40Z" fill="#bfe0e6" />
        {N(12, (i) => <path key={i} transform={`translate(${((i * 170 + t * 510) % 2040) - 60} ${1000 - (i % 3) * 14 - Math.sin(((i * 170 + t * 510) % 2040) / 2040 * 3.1) * 40})`} d="M0 0q10 -8 20 0t20 0" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.min(1, 8 * Math.sin((((i * 170 + t * 510) % 2040) / 2040) * Math.PI)) * 0.8} />)}
        <circle cx={940} cy={400} r={104} fill="#cfe3c0" />{N(7, (i) => <g key={i} transform={`translate(${940 + Math.cos(i * 0.9) * 66} ${400 + Math.sin(i * 0.9) * 62}) scale(${1 + 0.05 * wave(t, 2, i * 0.2)})`}><circle r={18} fill="#9cc48a" /><circle cx={-4} cy={-5} r={10} fill="#b7d8a5" /></g>)}
        {/* laluan sabit */}
        <path d={moon} fill="#1f9d8a" opacity={0.09} /><path d={moon} fill="none" stroke="#fff" strokeWidth={32} strokeLinejoin="round" /><path d={moon} fill="none" stroke="#1f9d8a" strokeWidth={20} strokeLinejoin="round" />
        {LINES.map((l, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={l.d} stroke="#fff" strokeWidth={28} /><path d={l.d} stroke={l.c} strokeWidth={17} /></g>)}
        {/* tren: segmen dash atas laluan */}
        {[{c: '#1f9d8a', d: moon, k: 1, n: 5}, ...LINES].map((l, i) => { const len = 0.052; return <g key={i} fill="none" strokeLinecap="round"><path d={l.d} pathLength={1} stroke="#1f2d3d" strokeWidth={30} strokeDasharray={`${len} ${1 / l.n - len}`} strokeDashoffset={-((t * l.k) / l.n) * (i % 2 ? 1 : -1)} /><path d={l.d} pathLength={1} stroke="#fff" strokeWidth={20} strokeDasharray={`${len} ${1 / l.n - len}`} strokeDashoffset={-((t * l.k) / l.n) * (i % 2 ? 1 : -1)} /><path d={l.d} pathLength={1} stroke={l.c} strokeWidth={9} strokeLinecap="butt" strokeDasharray={`${len / 7} ${len / 7} ${len / 7} ${len / 7} ${len / 7} ${1 / l.n - (len * 5) / 7}`} strokeDashoffset={-((t * l.k) / l.n) * (i % 2 ? 1 : -1) + len / 14 - len / 7} /></g>; })}
        {[...MST.map((s) => [...s, 0]), ...LINES.flatMap((l, i) => l.st.map((s) => [...s, i + 1]))].map(([x, y, q], i) => { const p = pulse(t, (i * 0.37) % 1, 0.05), c = q ? LINES[q - 1].c : '#1f9d8a', u = (t * 2 + i * 0.37) % 1; return <g key={i} transform={`translate(${x} ${y})`}><circle r={18 + u * 34} fill="none" stroke={c} strokeWidth={5 * (1 - u)} opacity={0.6 * (1 - u) * Math.min(1, u * 8)} /><circle r={17 + p * 4} fill="#fff" stroke="#1f2d3d" strokeWidth={7} /><circle r={6} fill={c} /></g>; })}
        <Icon k={0} x={392} y={300} t={t} c="#1f9d8a" /><Icon k={1} x={640} y={420} t={t} c="#2e86ab" /><Icon k={2} x={1130} y={410} t={t} c="#f2a541" /><Icon k={3} x={1010} y={620} t={t} c="#e4572e" /><Icon k={4} x={250} y={690} t={t} c="#6a4c93" /><Icon k={5} x={700} y={800} t={t} c="#e4572e" />
        {N(5, (i) => <path key={i} transform={`translate(${[1330, 1560, 1790, 1450, 1720][i]} ${[150, 90, 210, 330, 420][i]}) rotate(${t * 90}) scale(${0.8 + 0.2 * wave(t, 2, i * 0.2)})`} d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="#f2a541" opacity={0.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
