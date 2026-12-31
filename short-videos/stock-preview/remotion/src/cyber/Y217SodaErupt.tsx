import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pop art: tin minuman digoncang meletuskan buih dan piksel data. */
const R = mulberry32(217);
const PX = Array.from({length: 96}, () => ({p: R(), k: 2 + Math.floor(R() * 2), a: (R() - 0.5) * 1.5, v: 0.6 + R() * 0.55, s: 18 + R() * 40, c: Math.floor(R() * 4), r: Math.floor(R() * 4) * 90}));
const FO = Array.from({length: 46}, () => ({p: R(), k: 3, a: (R() - 0.5) * 0.9, v: 0.3 + R() * 0.6, r: 26 + R() * 44}));
const COL = ['#ffffff', '#00b4e6', '#ffd400', '#ff2e4d'];
const BX = 1270, BY = 1010;
const burst = (n: number, r1: number, r2: number, ph: number) => Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU, r = (i % 2 ? r2 : r1) * (1 + 0.12 * Math.sin(i * 3.7) + 0.04 * Math.sin(TAU * ph + i)); return `${(Math.cos(a) * r * 1.25).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}`; }).join('L');

export const Y217SodaErupt: React.FC = () => {
  const t = useT(), sh = wave(t, 10) * 3.4, bx = wave(t, 20) * 5;
  const pos = (a: number, v: number, u: number) => [a * 900 * u * (0.5 + v), -900 * v * (u * 2.1 - u * u * 1.5)];
  return (
    <AbsoluteFill style={{background: '#ffd400'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="15" cy="15" r="8.6" fill="#ff9d00" /></pattern>
          <pattern id="e" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="10" cy="10" r="5.6" fill="#007fb0" /></pattern>
          
          <clipPath id="can"><path d="M-150 -400H150V20H-150Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#ffd400" />
        <g transform={`translate(${BX} 520) rotate(${(360 / 16) * t})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0L-150 -1700H150Z" fill="#ffe45c" />)}</g>
        <path d="M0 300L620 1080H0Z" fill="url(#d)" /><path d="M1920 0V330L1480 0Z" fill="url(#d)" />
        <g transform={`translate(${BX} 400) scale(${1 + 0.035 * wave(t, 4)})`}><path d={`M${burst(17, 430, 610, t * 2)}Z`} fill="#111" transform="translate(16 18)" /><path d={`M${burst(17, 430, 610, t * 2)}Z`} fill="#ff2e4d" stroke="#111" strokeWidth={14} strokeLinejoin="round" /><path d={`M${burst(15, 300, 440, t * 3)}Z`} fill="#fff" stroke="#111" strokeWidth={10} strokeLinejoin="round" /></g>
        {/* pancutan utama */}
        <g transform={`translate(${BX + bx} ${BY - 425})`}>
          <path d={`M-46 20C-70 -140 ${-150 + 14 * wave(t, 5)} -300 ${-190 + 16 * wave(t, 4)} -480C-120 -430 -90 -470 -70 ${-590 + 20 * wave(t, 6)}C-30 -520 20 -540 50 ${-640 + 24 * wave(t, 5, 0.3)}C70 -520 120 -470 ${190 + 16 * wave(t, 4, 0.5)} -500C150 -320 70 -140 46 20Z`} fill="#00b4e6" stroke="#111" strokeWidth={13} strokeLinejoin="round" />
          <path d="M8 10C20 -140 60 -260 140 -420C110 -270 60 -120 40 10Z" fill="url(#e)" /><path d={`M-24 0C-40 -140 -70 -240 ${-108 + 8 * wave(t, 5)} -380M0 -10C-6 -160 -10 -300 ${-4 + 10 * wave(t, 6)} -470`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
          {FO.map((f, i) => { const u = (f.p + t * f.k) % 1, [x, y] = pos(f.a * 0.6, f.v * 0.9, u), r = f.r * Math.sin(Math.PI * Math.min(1, u * 1.05)) * 1.05; return r > 1 ? <g key={i}><circle cx={x} cy={y} r={r} fill="#fff" stroke="#111" strokeWidth={8} /><path d={`M${x + r * 0.5} ${y - r * 0.4}A${r * 0.65} ${r * 0.65} 0 0 1 ${x + r * 0.1} ${y + r * 0.62}`} stroke="#00b4e6" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null; })}
          {PX.map((p, i) => { const u = (p.p + t * p.k) % 1, [x, y] = pos(p.a, p.v, u), s = p.s * Math.min(1, u * 5) * Math.min(1, (1 - u) * 5); return s > 1 ? <g key={i} transform={`translate(${x} ${y}) rotate(${p.r + 180 * u * (p.a > 0 ? 1 : -1)})`}><rect x={-s / 2} y={-s / 2} width={s} height={s} fill={COL[p.c]} stroke="#111" strokeWidth={7} /></g> : null; })}
        </g>
        <path d="M0 1000H1920V1080H0Z" fill="#111" /><path d="M0 1012H1920V1080H0Z" fill="#ff2e4d" />
        {/* tin */}
        <g transform={`translate(${BX + bx} ${BY}) rotate(${sh})`}>
          <path d="M-162 -380Q-162 -404 -128 -424H128Q162 -404 162 -380V-14Q162 10 124 26H-124Q-162 10 -162 -14Z" fill="#111" transform="translate(18 6)" />
          <path d="M-150 -376L-120 -412H120L150 -376V-18L120 14H-120L-150 -18Z" fill="#dfe6ea" stroke="#111" strokeWidth={14} strokeLinejoin="round" />
          <g clipPath="url(#can)"><rect x={-150} y={-372} width={300} height={352} fill="#00b4e6" /><rect x={50} y={-372} width={100} height={352} fill="url(#e)" /><path d={`M-160 -210C-90 -270 0 -150 160 -230V-100C10 -30 -70 -150 -160 -80Z`} fill="#fff" stroke="#111" strokeWidth={9} />
            {/* ikon awan + anak panah pada label */}
            <path d="M-78 -142C-98 -142 -98 -176 -74 -176C-68 -206 -22 -208 -14 -180C10 -188 24 -150 -2 -142Z" fill="#ff2e4d" stroke="#111" strokeWidth={8} strokeLinejoin="round" /><rect x={-134} y={-352} width={26} height={320} fill="#fff" opacity={0.85} /></g>
          <path d="M-150 -372H150M-150 -22H150" stroke="#111" strokeWidth={10} /><ellipse cy={-412} rx={120} ry={20} fill="#aeb9c0" stroke="#111" strokeWidth={11} /><ellipse cy={-412} rx={58} ry={9} fill="#111" />
        </g>
        {/* garis goncang */}
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${BX + s * (212 + i * 40)} ${770 - i * 8}q${s * 26} 70 0 ${130 + i * 10}`} stroke="#111" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 5, i * 0.2))} />))}
        {[[1010, 1022, 100], [1530, 1030, 130], [1660, 1046, 54], [900, 1048, 46]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r + 5 * wave(t, 3, i * 0.2)} ry={r * 0.16} fill="#00b4e6" stroke="#111" strokeWidth={8} /><path d={`M${x - r * 0.5} ${y - 3}h${r * 0.5}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
