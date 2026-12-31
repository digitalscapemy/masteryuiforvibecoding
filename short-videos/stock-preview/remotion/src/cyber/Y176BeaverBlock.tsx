import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Storybook: memerang menyusun empangan daripada kabel rangkaian; sungai paket terhenti di belakangnya. */
const r0 = mulberry32(176);
const LOG = Array.from({length: 30}, (_, i) => ({x: 1010 + (r0() - 0.5) * 250, y: 900 - (i / 30) * 330 + r0() * 20, a: -28 + r0() * 56, L: 240 - (i / 30) * 90 + r0() * 60, c: ['#e07a3c', '#3f8fc4', '#6b4a30', '#f0b84a', '#8a5f3c', '#4aa37c'][i % 6], k: i % 6 === 2 || i % 6 === 4}));
const PK = Array.from({length: 44}, (_, i) => ({x: 60 + ((i * 0.618) % 1) * 830, y: 700 + r0() * 230, s: 17 + r0() * 14, p: r0(), c: ['#ffd36b', '#ff9a76', '#fff3d6'][i % 3]})).sort((a, b) => a.y - b.y);

export const Y176BeaverBlock: React.FC = () => {
  const t = useT();
  const ch = Math.max(0, wave(t, 8)) * (0.55 + 0.45 * wave(t, 1)), slap = Math.max(0, wave(t, 2, 0.3)) ** 6 * 26, hd = wave(t, 2) * 3;
  return (
    <AbsoluteFill style={{background: '#f6e2b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c98a" /><stop offset="1" stopColor="#fdf0cf" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4d4" /><stop offset="1" stopColor="#2f7a9c" /></linearGradient><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0dc" /><stop offset="1" stopColor="#4a94ac" /></linearGradient><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b57a48" /><stop offset="1" stopColor="#6d4123" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={210} r={82} fill="#fff6dc" />
        <path d="M0 520C240 400 460 480 700 430C980 370 1200 470 1460 400C1680 350 1820 410 1920 390V760H0Z" fill="#c4c98a" /><path d="M0 600C300 520 600 580 900 540C1200 500 1560 580 1920 520V1080H0Z" fill="#96ad6c" />
        {Array.from({length: 13}, (_, i) => { const x = i * 156 + 20, s = 0.7 + (i % 4) * 0.16; return <g key={i} transform={`translate(${x} ${590 - (i % 3) * 18}) scale(${s}) rotate(${wave(t, 1, i * 0.13) * 1.3})`}><path d="M-9 0L-5 -90H5L9 0Z" fill="#6b4a30" /><path d="M0 -300C-26 -230 -70 -160 -76 -90C-50 -66 50 -66 76 -90C70 -160 26 -230 0 -300Z" fill={i % 2 ? '#5f8a56' : '#74a062'} /><path d="M0 -290C-20 -220 -54 -160 -58 -96C-36 -90 -26 -160 0 -290Z" fill="#a4c47e" opacity={0.6} /></g>; })}
        {/* sungai tinggi (kiri), rendah (kanan) */}
        <path d={`M-20 ${660 + wave(t, 2) * 4}C240 ${650 + wave(t, 1) * 6} 600 ${668 - wave(t, 1) * 5} 1010 ${662 + wave(t, 2) * 4}V1080H-20Z`} fill="url(#wt)" />
        {Array.from({length: 13}, (_, i) => { const u = (t + i * 0.137) % 1; return <path key={i} d={`M${-80 + u * 940} ${700 + (i * 61) % 300}q34 -13 70 0q34 13 70 0`} stroke="#d6f2f4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.65 * Math.sin(Math.PI * u)} />; })}
        {PK.map((p, i) => { const push = (p.x / 890) ** 2, x = p.x + wave(t, 2, p.p) * 9 * (1.2 - push) + wave(t, 6, p.p) * 3 * push; return <g key={i} transform={`translate(${x} ${p.y + wave(t, 2, p.p + 0.2) * 7}) rotate(${wave(t, 1, p.p) * 14 + i * 17})`}><rect x={-p.s} y={-p.s} width={p.s * 2} height={p.s * 2} rx={6} fill={p.c} stroke="#6b4a30" strokeWidth={4} /><path d={`M${-p.s} ${-p.s * 0.2}H${p.s}M0 ${-p.s}V${p.s}`} stroke="#6b4a30" strokeWidth={3} opacity={0.4} /></g>; })}
        <path d="M1060 850C1300 836 1600 862 1940 846V1080H1040Z" fill="url(#wl)" />{Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; return <path key={i} d={`M${1110 + u * 760} ${890 + (i * 43) % 130}q30 -9 60 0q30 9 60 0`} stroke="#e6f8f8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        {/* empangan kabel */}
        <path d="M820 1080C850 860 910 660 1010 560C1110 660 1190 860 1240 1080Z" fill="#4a3220" />
        {LOG.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + (i > 25 ? wave(t, 8) * 1.4 : 0)})`}>{l.k ? <g><rect x={-l.L / 2} y={-15} width={l.L} height={30} rx={13} fill={l.c} stroke="#38230f" strokeWidth={4} /><path d={`M${-l.L * 0.36} -5H${l.L * 0.2}M${-l.L * 0.1} 6H${l.L * 0.36}`} stroke="#38230f" strokeWidth={3} opacity={0.5} /><ellipse cx={l.L / 2 - 5} rx={8} ry={14} fill="#e0b27a" stroke="#38230f" strokeWidth={4} /></g> : <g><path d={`M${-l.L / 2} 0Q0 ${(i % 2 ? -1 : 1) * 24} ${l.L / 2} 0`} stroke="#38230f" strokeWidth={27} fill="none" strokeLinecap="round" /><path d={`M${-l.L / 2} 0Q0 ${(i % 2 ? -1 : 1) * 24} ${l.L / 2} 0`} stroke={l.c} strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M${-l.L / 2} -5Q0 ${(i % 2 ? -1 : 1) * 24 - 5} ${l.L / 2} -5`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />{i % 3 === 0 && <g transform={`translate(${l.L / 2 + 8} 0) rotate(${i % 2 ? 26 : -26})`}><rect x={-4} y={-19} width={48} height={38} rx={6} fill="#eef3ee" stroke="#38230f" strokeWidth={4} /><path d="M26 -19V-6M34 -19V-6M42 -19V-6" stroke="#c9973a" strokeWidth={4} /></g>}</g>}</g>)}
        {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <path key={i} d={`M${1132 + i * 22} ${780 + i * 30}q${20 + u * 14} ${20 + u * 60} ${26 + u * 20} ${40 + u * 90}`} stroke="#d6f2f4" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
        {/* tebing kanan */}
        <path d="M1220 1080C1240 900 1330 800 1500 790C1700 780 1840 790 1940 770V1080Z" fill="#86a05c" /><path d="M1240 1080C1270 940 1360 850 1520 838C1700 826 1840 840 1940 824V1080Z" fill="#6f8b4c" />
        {/* memerang */}
        <g transform="translate(1440 690)">
          <ellipse cx={30} cy={186} rx={230} ry={26} fill="#33451f" opacity={0.45} />
          <g transform={`rotate(${-slap} 150 140)`}><path d="M130 110C220 90 330 120 366 170C340 214 220 206 130 170Z" fill="#5a3a24" stroke="#38230f" strokeWidth={5} /><path d="M170 118L330 194M210 112L352 172M160 150L280 200M180 176L270 116M230 190L320 134" stroke="#38230f" strokeWidth={3.5} opacity={0.6} /></g>
          <path d="M-120 150C-150 30 -70 -90 40 -90C160 -90 210 20 180 130C170 184 -90 196 -120 150Z" fill="url(#fr)" stroke="#38230f" strokeWidth={6} /><path d="M-90 146C-100 60 -50 -10 0 -10C54 0 60 100 40 158C0 172 -70 170 -90 146Z" fill="#dba66e" opacity={0.85} />
          {[[-60, 176], [90, 176]].map(([x, y]) => <path key={x} d={`M${x - 50} ${y}C${x - 50} ${y - 34} ${x + 40} ${y - 34} ${x + 50} ${y}C${x + 40} ${y + 16} ${x - 44} ${y + 16} ${x - 50} ${y}Z`} fill="#5a3a24" stroke="#38230f" strokeWidth={5} />)}
          <g transform={`translate(-52 -110) rotate(${-8 + hd}) translate(0 ${ch * 6})`}>
            <circle cx={64} cy={-62} r={26} fill="#8a5632" stroke="#38230f" strokeWidth={5} /><circle cx={64} cy={-60} r={12} fill="#dba66e" />
            <path d="M-120 30C-140 -40 -60 -100 20 -92C100 -84 124 -10 100 50C70 104 -60 110 -120 30Z" fill="url(#fr)" stroke="#38230f" strokeWidth={6} /><path d="M-128 22C-150 -20 -96 -40 -56 -26C-20 -10 -20 50 -58 66C-96 76 -122 54 -128 22Z" fill="#dba66e" stroke="#38230f" strokeWidth={5} /><path d="M-146 -8C-150 -34 -110 -40 -98 -20C-100 2 -138 8 -146 -8Z" fill="#38230f" /><circle cx={-22} cy={-34} r={11} fill="#22140a" /><circle cx={-26} cy={-38} r={4} fill="#fff" />
            <g transform={`rotate(${ch * -9} -40 50)`}><path d="M-120 60C-96 96 -50 92 -36 66L-60 48Z" fill="#8a5632" stroke="#38230f" strokeWidth={5} /></g><path d="M-116 44H-88V80H-114Z" fill="#fff8e6" stroke="#38230f" strokeWidth={4} /><path d="M-102 44V80" stroke="#38230f" strokeWidth={3} />
            <path d="M-60 22L-150 8M-60 32L-150 38" stroke="#38230f" strokeWidth={3} opacity={0.5} />
          </g>
          {/* kabel digigit */}
          <path d={`M-330 ${-10 + wave(t, 8) * 5}C-250 -60 -200 -40 -150 ${-26 + ch * 8}C-90 -10 -60 50 -10 60C40 70 80 40 100 70`} stroke="#38230f" strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M-330 ${-10 + wave(t, 8) * 5}C-250 -60 -200 -40 -150 ${-26 + ch * 8}C-90 -10 -60 50 -10 60C40 70 80 40 100 70`} stroke="#3f8fc4" strokeWidth={19} fill="none" strokeLinecap="round" />
          <path d="M-70 20C-110 30 -120 60 -96 74C-70 84 -30 70 -20 44Z" fill="#8a5632" stroke="#38230f" strokeWidth={5} /><path d="M20 34C-10 50 -14 80 10 90C40 96 70 76 72 50Z" fill="#8a5632" stroke="#38230f" strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) => { const u = (t * 8 + i / 5) % 1, a = -2.5 + i * 0.42; return <path key={i} d={`M${-168 + Math.cos(a) * u * 90} ${-30 + Math.sin(a) * u * 90 + u * u * 40}l${Math.cos(a) * 16} ${Math.sin(a) * 16}`} stroke={i % 2 ? '#ffd36b' : '#fff'} strokeWidth={7} strokeLinecap="round" opacity={(1 - u) * Math.min(1, ch * 2)} />; })}
        </g>
        {Array.from({length: 34}, (_, i) => { const x = i < 16 ? i * 34 - 10 : 1300 + (i - 16) * 38, h = 80 + ((i * 37) % 5) * 30, s = wave(t, 2, i * 0.06) * 12; return <g key={i}><path d={`M${x - 6} 1090Q${x} ${1080 - h * 0.6} ${x + s} ${1070 - h}Q${x + 9} ${1080 - h * 0.5} ${x + 8} 1090Z`} fill={i % 2 ? '#4f6b34' : '#66854a'} />{i % 4 === 1 && <path d={`M${x + s - 8} ${1076 - h}V${1036 - h}q8 -14 16 0V${1076 - h}q-8 12 -16 0Z`} fill="#7a4d2a" />}</g>; })}
        {[0, 1].map((i) => { const u = TAU * (t * 2 + i / 2), x = 700 + Math.cos(u) * 160 + i * 380, y = 420 + Math.sin(u * 2) * 50 - i * 60; return <g key={i} transform={`translate(${x} ${y})`}>{[-1, 1].map((s) => <ellipse key={s} cx={s * 4} cy={-16} rx={6} ry={24} fill="#fff" opacity={0.7} transform={`rotate(${s * (50 + wave(t, 40) * 14)})`} />)}<path d="M-26 0H22" stroke="#2f7a9c" strokeWidth={8} strokeLinecap="round" /><circle cx={26} r={7} fill="#1d4d66" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
