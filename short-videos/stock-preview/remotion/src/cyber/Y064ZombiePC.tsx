import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(164);
const Z = [[420, 800, 0.72, 0.1], [1560, 806, 0.74, 0.24], [760, 860, 0.92, 0.34], [1270, 870, 0.95, 0.05], [1010, 960, 1.2, 0.18]];
const TOMB = [[180, 790, 0.8, 0], [620, 770, 0.6, 1], [1080, 772, 0.62, 2], [1400, 768, 0.6, 0], [1790, 800, 0.85, 1]];
/** Komputer zombi bangkit dari kubur: monitor retak bermata merah naik keluar tanah dengan kabel berjuntai, kabus mengalir. */
export const Y064ZombiePC: React.FC = () => {
  const t = useT();
  const pc = (x: number, y: number, s: number, p: number, i: number) => {
    const u = (((t + p + 0.4) % 1) + 1) % 1, up = ss(0.04, 0.3, u) - ss(0.76, 0.98, u), sw = wave(t, 2, p) * 7 * up, gl = up * (0.8 + 0.2 * wave(t, 7, p)), bl = Math.abs(((t * 3 + p * 5) % 1) - 0.5) < 0.04 ? 0.12 : 1;
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <clipPath id={`z${i}`}><path d="M-300 -520H300V-4C180 14 -180 14 -300 -4Z" /></clipPath>
        <circle cy={-160} r={330} fill="url(#rg)" opacity={0.65 * gl} />
        <g clipPath={`url(#z${i})`}><g transform={`translate(0 ${360 * (1 - up)}) rotate(${sw})`} strokeLinejoin="round">
          {[-1, 1].map((q) => { const w = wave(t, 3, p + q * 0.1) * 16; return <g key={q} fill="none" strokeLinecap="round"><path d={`M${q * 120} -110C${q * 200} -120 ${q * 190} ${-220 + w} ${q * 232} ${-236 + w}`} stroke="#150b26" strokeWidth={30} /><path d={`M${q * 120} -110C${q * 200} -120 ${q * 190} ${-220 + w} ${q * 232} ${-236 + w}`} stroke="#6f9a5a" strokeWidth={17} /><g transform={`translate(${q * 236} ${-242 + w}) rotate(${q * 30})`}><rect x={-20} y={-26} width={40} height={34} rx={7} fill="#8fbf6a" stroke="#150b26" strokeWidth={7} /><path d="M-9 -28V-46M9 -28V-46" stroke="#c9d6c0" strokeWidth={8} /></g></g>; })}
          <path d="M-46 -40H46L60 30H-60Z" fill="#5a7f4a" stroke="#150b26" strokeWidth={9} /><path d="M-150 -290Q-150 -312 -128 -312H128Q150 -312 150 -290V-66Q150 -44 128 -44H-128Q-150 -44 -150 -66Z" fill="#8fbf6a" stroke="#150b26" strokeWidth={10} /><path d="M100 -308H128Q148 -308 146 -286V-70Q146 -48 124 -48H100Z" fill="#5a7f4a" />
          <rect x={-120} y={-284} width={232} height={190} rx={16} fill="#1a0710" stroke="#150b26" strokeWidth={8} /><rect x={-114} y={-278} width={220} height={178} rx={12} fill="#ff2f45" opacity={0.2 + 0.25 * gl} />
          {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 48 - 4} -206) scale(1 ${bl})`}><path d={`M${-30} ${q * 10 - 14}L${30} ${-q * 10 - 14}L26 22Q0 34 -26 22Z`} fill="#ff4a5a" /><circle r={9} cx={wave(t, 1, p) * 9} cy={5} fill="#fff" /></g>)}
          <path d="M-70 -132L-50 -150L-30 -130L-10 -150L10 -130L30 -150L52 -130" stroke="#ff4a5a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M58 -284L40 -240L66 -220L44 -180" stroke="#e6ffe0" strokeWidth={5} fill="none" opacity={0.85} /><circle cx={-110} cy={-68} r={8} fill={wave(t, 6, p) > 0 ? '#ff4a5a' : '#3a4f30'} /><path d="M-80 -312C-90 -340 -60 -350 -50 -330C-40 -356 0 -346 -6 -312Z" fill="#5e3f2c" stroke="#150b26" strokeWidth={7} />
        </g></g>
        <path d="M-210 16C-190 -26 -130 -8 -110 -24C-70 -44 -30 -10 0 -22C40 -44 90 -10 120 -22C160 -34 200 -14 214 16C120 40 -120 40 -210 16Z" fill="#2c1c40" /><path d="M-170 -2C-140 -18 -118 -6 -104 -14M20 -16C50 -28 80 -8 116 -14" stroke="#5a3f7a" strokeWidth={8} fill="none" strokeLinecap="round" />
        {up > 0.02 && up < 0.98 && Array.from({length: 8}, (_, k) => { const v = (t * 12 + k / 8) % 1; return <circle key={k} cx={(k - 3.5) * 46 + (k - 3.5) * 20 * v} cy={-10 - 90 * v * (1 - v) * 4 * (0.5 + (k % 3) * 0.3)} r={13 * (1 - v)} fill="#3f2a58" />; })}
      </g>);
  };
  return (
    <AbsoluteFill style={{background: '#1d1038'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0d36" /><stop offset="0.5" stopColor="#4a2a78" /><stop offset="1" stopColor="#8a5a9a" /></linearGradient><radialGradient id="mn"><stop offset="0" stopColor="#d8ff9a" stopOpacity="0.55" /><stop offset="1" stopColor="#a8ff7a" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3f52" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3f52" stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2558" /><stop offset="1" stopColor="#120922" /></linearGradient><radialGradient id="fg"><stop offset="0" stopColor="#c9f5b0" stopOpacity="0.4" /><stop offset="1" stopColor="#c9f5b0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />{Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 281) % 1920} cy={(i * 83) % 430} r={1.5 + (i % 3)} fill="#efe6ff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <circle cx={1010} cy={250} r={480} fill="url(#mn)" /><circle cx={1010} cy={250} r={150} fill="#e9ffc0" />{[[960, 210, 26], [1060, 290, 34], [1040, 190, 16], [950, 310, 18]].map(([x, y, q]) => <circle key={x} cx={x} cy={y} r={q} fill="#c6e59a" opacity={0.7} />)}
        {[0, 1, 2, 3, 4].map((i) => { const x = -100 + ((t + i * 0.21) % 1) * 2120, y = 190 + i * 40 + wave(t, 3, i * 0.2) * 20, f = 12 + wave(t, 16, i * 0.3) * 16; return <path key={i} d={`M${x} ${y}Q${x - 20} ${y - f - 12} ${x - 52} ${y - f}Q${x - 34} ${y} ${x - 26} ${y + 8}Q${x - 12} ${y} ${x} ${y + 14}Q${x + 12} ${y} ${x + 26} ${y + 8}Q${x + 34} ${y} ${x + 52} ${y - f}Q${x + 20} ${y - f - 12} ${x} ${y}Z`} fill="#150b26" />; })}
        {[[60, 1], [1860, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} 820) scale(${s} 1)`} stroke="#150b26" fill="none" strokeLinecap="round"><path d="M0 60C20 -100 -10 -260 40 -460" strokeWidth={46} /><path d="M10 -160C80 -220 120 -240 170 -330M20 -280C-40 -330 -60 -380 -60 -440M36 -400C100 -440 120 -500 180 -520M120 -250C170 -250 210 -270 240 -300M90 -440C80 -500 100 -540 90 -580" strokeWidth={17} /></g>)}
        <path d="M0 760C300 690 640 740 960 720C1300 700 1640 740 1920 700V1080H0Z" fill="#33204f" />
        {TOMB.map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${(i % 2 ? 5 : -4)})`} strokeLinejoin="round">{k === 1 ? <path d="M-24 0V-150H-74V-196H-24V-250H24V-196H74V-150H24V0Z" fill="#6d5a90" stroke="#150b26" strokeWidth={8} opacity={0} /> : null}<path d={k === 2 ? 'M-80 0V-190L0 -250L80 -190V0Z' : 'M-80 0V-160A80 80 0 0 1 80 -160V0Z'} fill="#6d5a90" stroke="#150b26" strokeWidth={8} /><path d={k === 2 ? 'M44 0V-216L80 -190V0Z' : 'M40 0V-226A80 80 0 0 1 80 -160V0Z'} fill="#4d3d6e" /><rect x={-40} y={-150} width={66} height={11} rx={5} fill="#3b2558" /><rect x={-40} y={-124} width={50} height={11} rx={5} fill="#3b2558" /></g>)}
        <path d="M0 800C400 760 800 800 1100 790C1500 770 1700 800 1920 780V1080H0Z" fill="url(#gd)" />
        {Z.map(([x, y, s, p], i) => pc(x, y, s, p, i))}
        {Array.from({length: 9}, (_, i) => { const P = 2700, x = (((i * 300 + (i % 2 ? 1 : -1) * t * P) % P) + P) % P - 390; return <ellipse key={i} cx={x} cy={800 + (i % 4) * 80} rx={430} ry={62} fill="url(#fg)" />; })}
        {Array.from({length: 48}, (_, i) => { const x = i * 41 + r() * 0; return <path key={i} d={`M${x - 8} 1085Q${x + wave(t, 2, i * 0.07) * 10} ${1040} ${x + wave(t, 2, i * 0.07) * 18} ${1000 - ((i * 37) % 40)}Q${x + 10} 1040 ${x + 12} 1085Z`} fill="#120922" />; })}
      </svg>
    </AbsoluteFill>
  );
};
