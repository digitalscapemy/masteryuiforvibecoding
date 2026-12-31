import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam loceng sahur gaya tanah liat: tukul menggegar dua loceng, badan melompat, kemudian rehat; tingkap fajar di belakang. */
const CX = 1240, GY = 868;
const rn = mulberry32(93);
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const dent = (n: number, rx: number, ry: number) => Array.from({length: n}, () => { const a = rn() * TAU, r = Math.sqrt(rn()); return [r * rx * Math.cos(a), r * ry * Math.sin(a), 10 + rn() * 26, rn() * 180]; });
const D1 = dent(34, 210, 210), D2 = dent(10, 70, 30), D3 = dent(40, 940, 90), D4 = dent(16, 60, 90);
const Dents: React.FC<{d: number[][]; c?: string}> = ({d, c = '#000'}) => <>{d.map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M${-s} 0Q0 ${-s * 0.4} ${s} 0`} stroke={c} strokeWidth={3} fill="none" opacity={0.08} strokeLinecap="round" /><path d={`M${-s} 4Q0 ${-s * 0.4 + 4} ${s} 4`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.13} strokeLinecap="round" /></g>)}</>;

export const M291AlarmClockSuhoor: React.FC = () => {
  const t = useT();
  const ring = (c: number) => ss((t - c) / 0.03) * (1 - ss((t - c - 0.27) / 0.05)), e = Math.min(1, ring(0.08) + ring(0.56));
  const sh = Math.sin(TAU * 44 * t) * e, hop = Math.abs(Math.sin(TAU * 11 * t)) * e, sq = 1 + 0.02 * Math.sin(TAU * 22 * t) * e;
  const ham = Math.sin(TAU * 44 * t) * 17 * e;
  const Bell = ({s}: {s: number}) => <g transform={`translate(${s * 128} -262) rotate(${s * 34 + sh * 2.2})`}><path d="M-10 40H10V84H-10Z" fill="#b3492f" /><path d="M-86 44C-90 -30 -50 -72 0 -74C50 -72 90 -30 86 44C40 60 -40 60 -86 44Z" fill="url(#be)" /><path d="M-90 38C-40 58 40 58 90 38L92 52C40 74 -40 74 -92 52Z" fill="#c4562f" /><ellipse cx={-34} cy={-26} rx={16} ry={28} transform="rotate(24 -34 -26)" fill="#fff" opacity={0.4} /><circle cy={-78} r={13} fill="#c4562f" /><Dents d={D2} /></g>;
  return (
    <AbsoluteFill style={{background: '#25356e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#32498f" /><stop offset="1" stopColor="#1c2a5c" /></linearGradient>
          <linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2f7a" /><stop offset="0.55" stopColor="#8a5fb0" /><stop offset="1" stopColor="#ffab8a" /></linearGradient>
          <radialGradient id="bd" cx="0.36" cy="0.3" r="0.82"><stop offset="0" stopColor="#ffdf86" /><stop offset="0.5" stopColor="#f0b032" /><stop offset="1" stopColor="#a8650f" /></radialGradient>
          <radialGradient id="be" cx="0.34" cy="0.24" r="0.9"><stop offset="0" stopColor="#ff9d78" /><stop offset="0.5" stopColor="#e8613c" /><stop offset="1" stopColor="#96301a" /></radialGradient>
          <radialGradient id="fc" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e6d3b4" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d98a5c" /><stop offset="1" stopColor="#8a4a30" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3a1608" stopOpacity="0.65" /><stop offset="1" stopColor="#3a1608" stopOpacity="0" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9f6ff" stopOpacity="0.8" /><stop offset="0.3" stopColor="#8fd0ea" stopOpacity="0.55" /><stop offset="1" stopColor="#5fa6cc" stopOpacity="0.75" /></linearGradient>
          <radialGradient id="dt" cx="0.35" cy="0.25" r="0.85"><stop offset="0" stopColor="#b8683c" /><stop offset="0.5" stopColor="#7a3417" /><stop offset="1" stopColor="#3a1408" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 40}, (_, i) => { const x = (i % 10) * 210 + ((i / 10 | 0) % 2) * 105, y = Math.floor(i / 10) * 190 + 60; return <path key={i} transform={`translate(${x} ${y})`} d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill="#4560ab" opacity={0.45} />; })}
        {/* tingkap */}
        <g transform="translate(330 90)"><path d="M-14 660V250C-14 90 150 70 210 -24C270 70 434 90 434 250V660Z" fill="#e9dcc8" /><path d="M20 630V256C20 120 160 100 210 24C260 100 400 120 400 256V630Z" fill="url(#dw)" /><path d="M20 630V540C80 500 120 530 170 520V486C170 458 200 450 210 424C220 450 250 458 250 486V524C310 500 350 540 400 520V630Z" fill="#3a2a6b" />{[[110, 250], [170, 190], [320, 230], [270, 320], [90, 370], [350, 360]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 + 2.5 * wave(t, 2, i * 0.3)} fill="#fff1c4" />)}<g transform={`rotate(${wave(t, 1) * 4} 214 260)`}><path d="M232 206A56 56 0 1 0 232 306A44 44 0 1 1 232 206Z" fill="#ffe9ae" /></g><path d="M210 24V630M20 330H400" stroke="#e9dcc8" strokeWidth={15} /><path d="M-36 660H456V694H-36Z" fill="#f7ecd9" /><path d="M-36 686H456V694H-36Z" fill="#bfae98" /></g>
        {/* meja tanah liat */}
        <path d="M0 812C500 796 1400 800 1920 816V1080H0Z" fill="url(#tb)" /><path d="M0 812C500 796 1400 800 1920 816V832C1400 816 500 812 0 828Z" fill="#f0ab7c" opacity={0.7} /><g transform="translate(960 950)"><Dents d={D3} /></g>
        {/* gelas air */}
        <g transform="translate(820 900)"><ellipse cx={14} cy={4} rx={110} ry={22} fill="url(#sh)" /><path d="M-66 -216L-52 -10C-40 6 40 6 52 -10L66 -216Z" fill="#cfefff" opacity={0.28} /><path d={`M-59 ${-150 + sh * 1.4}Q0 ${-150 - sh * 4 + wave(t, 2) * 3} 59 ${-150 - sh * 1.4}L51 -12C38 2 -38 2 -51 -12Z`} fill="url(#gs)" /><ellipse cy={-216} rx={66} ry={13} fill="none" stroke="#e6faff" strokeWidth={8} /><path d="M-50 -190L-40 -40" stroke="#fff" strokeWidth={9} opacity={0.6} strokeLinecap="round" /></g>
        {/* kurma */}
        <g transform="translate(1650 916)"><ellipse cy={8} rx={170} ry={26} fill="url(#sh)" /><path d="M-150 -26C-120 26 120 26 150 -26Z" fill="#4fb0a4" /><ellipse cy={-26} rx={150} ry={24} fill="#3a8f86" /><path d="M-150 -26A150 24 0 0 0 150 -26" fill="none" stroke="#a5e3d6" strokeWidth={8} />{[[-84, -40, 14], [-22, -46, -8], [44, -44, 12], [100, -38, -16], [-54, -76, -14], [12, -82, 10], [70, -74, 22], [-14, -112, -6]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y - hop * 5 * ((i % 3) * 0.5)}) rotate(${a})`}><ellipse rx={42} ry={25} fill="url(#dt)" /><path d="M-24 -8Q0 -19 26 -7" stroke="#e8a06c" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}</g>
        {/* jam */}
        <ellipse cx={CX} cy={GY + 34} rx={270 - hop * 22} ry={38} fill="url(#sh)" />
        <g transform={`translate(${CX + sh * 5} ${GY - 300 - hop * 26}) rotate(${sh * 2.6}) scale(${2 - sq} ${sq})`}>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 134} 196) rotate(${-s * 26})`}><path d="M-24 -20H24L20 96C14 118 -14 118 -20 96Z" fill="#c4562f" /><path d="M-14 -10L-12 84" stroke="#ff9d78" strokeWidth={8} opacity={0.6} strokeLinecap="round" /></g>)}
          <path d="M-60 -226C-70 -360 70 -360 60 -226" fill="none" stroke="#c4562f" strokeWidth={22} strokeLinecap="round" /><Bell s={-1} /><Bell s={1} />
          <g transform={`rotate(${ham} 0 -210)`}><path d="M-6 -210V-300H6V-210Z" fill="#6b4a34" /><rect x={-30} y={-326} width={60} height={34} rx={15} fill="#4fb0a4" /></g>
          <circle r={236} fill="url(#bd)" /><Dents d={D1} /><circle r={190} fill="#c97f1a" /><circle cx={2} cy={4} r={182} fill="url(#fc)" />
          {Array.from({length: 12}, (_, i) => <ellipse key={i} transform={`rotate(${i * 30}) translate(0 -150)`} rx={i % 3 ? 8 : 12} ry={i % 3 ? 13 : 21} fill={i % 3 ? '#4fb0a4' : '#e8613c'} />)}
          {/* ikon muka: sabit kecil */}
          <path transform="translate(0 74)" d="M9 -28A30 30 0 1 0 9 28A24 24 0 1 1 9 -28Z" fill="#f0b032" />
          <g transform="rotate(128)"><rect x={-11} y={-92} width={22} height={106} rx={11} fill="#25356e" /></g><g transform={`rotate(${t * 360})`}><rect x={-7} y={-132} width={14} height={150} rx={7} fill="#25356e" /></g><circle r={18} fill="#e8613c" /><circle cx={-5} cy={-6} r={6} fill="#ffb9a0" />
          <path d="M-196 -76A210 210 0 0 1 -76 -196" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.4} />
        </g>
        {/* gelombang bunyi tanah liat */}
        {[-1, 1].map((s) => [0, 1, 2].map((i) => { const o = e * (0.5 + 0.5 * Math.sin(TAU * (12 * t - i * 0.25))); return <path key={`${s}${i}`} d={`M${CX + s * (300 + i * 44)} ${GY - 610 - i * 26}q${s * (46 + i * 10)} ${50 + i * 16} ${s * (16 + i * 4)} ${120 + i * 36}`} stroke={['#ffd873', '#ff9d78', '#8fe0d6'][i]} strokeWidth={17} fill="none" strokeLinecap="round" opacity={o} />; }))}
      </svg>
    </AbsoluteFill>
  );
};
void D4;
