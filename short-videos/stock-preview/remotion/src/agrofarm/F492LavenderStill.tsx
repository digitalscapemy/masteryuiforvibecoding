import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art emas atas ungu tua: alembik kuprum menyuling minyak lavender, wap melalui gegelung dan menitis ke botol. */
const G = 'url(#au)', V = '#b48cf0', DP = '#1c0f38';
const Lav: React.FC<{x: number; y: number; s: number; a: number; t: number; p: number}> = ({x, y, s, a, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, p) + 1.2 * wave(t, 3, p)}) scale(${s})`} fill="none" strokeLinecap="round"><path d="M0 0C6 -120 -4 -230 0 -330" stroke={G} strokeWidth={4} /><path d="M2 -90C-30 -120 -46 -160 -44 -190M2 -130C34 -160 44 -196 40 -226" stroke={G} strokeWidth={3.4} />
    {Array.from({length: 8}, (_, i) => { const yy = -230 - i * 27, k = 1 - i * 0.075; return <g key={i}>{[-1, 1].map((d) => <path key={d} d={`M0 ${yy}C${d * 8} ${yy - 22 * k} ${d * 30 * k} ${yy - 24 * k} ${d * 30 * k} ${yy - 6}C${d * 24 * k} ${yy + 6} ${d * 8} ${yy + 6} 0 ${yy}Z`} stroke={i % 2 ? V : '#d9c0ff'} strokeWidth={3.6} fill={i % 2 ? '#5a34a0' : '#7a4fc4'} fillOpacity={0.55} />)}</g>; })}<path d={`M0 -444C-10 -458 -8 -476 0 -486C8 -476 10 -458 0 -444Z`} stroke="#d9c0ff" strokeWidth={3.6} fill="#7a4fc4" fillOpacity={0.6} /></g>
);
const Tr: React.FC<{d: string; t: number; k: number; w?: number; c?: string}> = ({d, t, k, w = 7, c = '#e9dcff'}) => <path d={d} pathLength={1200} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray="6 34 14 46" strokeDashoffset={-t * 100 * k} opacity={0.85} />;
const COIL = (() => { let d = ''; const n = 200; for (let i = 0; i <= n; i++) { const u = i / n, a = u * TAU * 5; d += `${i ? 'L' : 'M'}${(1100 + 104 * Math.sin(a)).toFixed(1)} ${(470 + u * 330 + 20 * Math.cos(a)).toFixed(1)}`; } return d; })();
const ST = (() => { const r = mulberry32(92); return Array.from({length: 70}, () => [r() * W, r() * H, 1 + r() * 2.2, r(), 1 + Math.floor(r() * 3)] as const); })();

export const F492LavenderStill: React.FC = () => {
  const t = useT();
  const pot = 'M430 830C360 760 350 640 420 580C450 552 480 540 500 520H680C700 540 730 552 760 580C830 640 820 760 750 830Z';
  return (
    <AbsoluteFill style={{background: DP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.5" r="0.85"><stop offset="0" stopColor="#4a2a80" /><stop offset="0.5" stopColor="#2a1654" /><stop offset="1" stopColor="#120826" /></radialGradient>
          <linearGradient id="au" gradientUnits="userSpaceOnUse" x1={300 + 240 * wave(t, 1)} y1="100" x2={1100 + 240 * wave(t, 1)} y2="1000"><stop offset="0" stopColor="#c98f3a" /><stop offset="0.3" stopColor="#ffe9ae" /><stop offset="0.5" stopColor="#d9a04a" /><stop offset="0.75" stopColor="#fff3c9" /><stop offset="1" stopColor="#b87a2c" /></linearGradient>
          <clipPath id="pt"><path d={pot} /></clipPath><clipPath id="bt"><path d="M1296 790V850C1296 862 1262 874 1262 906V976Q1262 992 1278 992H1374Q1390 992 1390 976V906C1390 874 1356 862 1356 850V790Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {ST.map(([x, y, r, p, k], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffe9ae" opacity={0.18 + 0.22 * wave(t, k, p)} />)}
        <circle cx={760} cy={560} r={440} stroke={G} strokeWidth={2} fill="none" opacity={0.35} strokeDasharray="3 14" transform={`rotate(${t * 360 / 1} 760 560)`} strokeLinecap="round" /><circle cx={760} cy={560} r={466} stroke={G} strokeWidth={1.6} fill="none" opacity={0.3} />
        <path d="M120 1000H1500" stroke={G} strokeWidth={5} strokeLinecap="round" /><path d="M180 1016H1430" stroke={G} strokeWidth={2.4} opacity={0.6} strokeLinecap="round" />
        {/* dapur api */}
        <g fill="none" stroke={G} strokeWidth={5} strokeLinejoin="round"><path d="M400 1000L420 846H760L780 1000Z" fill="#2a1654" /><path d="M500 1000V930Q500 880 590 880Q680 880 680 930V1000" />{[0, 1, 2].map((r) => <path key={r} d={`M${414 - r * 6} ${884 + r * 38}H${490}M${690} ${884 + r * 38}H${766 + r * 6}`} strokeWidth={3} opacity={0.7} />)}</g>
        {[[-46, 42, 0, 5], [0, 66, 0.3, 6], [46, 46, 0.6, 7]].map(([x, h, p, k], i) => { const a = 8 * wave(t, k, p), hh = h * (1 + 0.16 * wave(t, k + 3, p)); return <g key={i} fill="none"><path d={`M${590 + x - 20} 992C${590 + x - 30} ${992 - hh * 0.6} ${590 + x - 6 + a} ${992 - hh * 0.7} ${590 + x + a} ${992 - hh * 1.4}C${590 + x + 12 + a} ${992 - hh * 0.7} ${590 + x + 30} ${992 - hh * 0.6} ${590 + x + 20} 992Z`} fill="#ff9a4d" fillOpacity={0.35} stroke="#ffb56b" strokeWidth={4.4} /><path d={`M${590 + x - 8} 990C${590 + x - 12} ${990 - hh * 0.3} ${590 + x + a * 0.5} ${990 - hh * 0.4} ${590 + x + a * 0.5} ${990 - hh * 0.7}C${590 + x + 8} ${990 - hh * 0.4} ${590 + x + 14} ${990 - hh * 0.3} ${590 + x + 8} 990`} stroke="#fff0c0" strokeWidth={3} /></g>; })}
        {/* periuk */}
        <path d={pot} fill="#3a1f66" fillOpacity={0.9} /><g clipPath="url(#pt)">{Array.from({length: 9}, (_, i) => <path key={i} d={`M340 ${600 + i * 28}Q590 ${636 + i * 28} 840 ${600 + i * 28}`} stroke={G} strokeWidth={1.7} fill="none" opacity={0.32} />)}{Array.from({length: 14}, (_, i) => { const q = (i / 14 + t * 3) % 1; return <circle key={i} cx={410 + ((i * 97) % 360)} cy={828 - q * 210} r={4 + (i % 3) * 3} fill="none" stroke={V} strokeWidth={3} opacity={Math.sin(Math.PI * q)} />; })}
          {[0, 1].map((k) => <path key={k} d={'M' + Array.from({length: 31}, (_, i) => `${340 + i * 17} ${634 + k * 12 + 7 * wave(t, 2 + k, i / 10)}`).join('L')} stroke={k ? V : '#e9dcff'} strokeWidth={4} fill="none" />)}</g>
        <g fill="none" stroke={G} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d={pot} /><path d="M484 520H696V496H484Z" fill="#2a1654" /><path d="M500 496C470 440 480 360 590 330C700 360 710 440 680 496Z" fill="#3a1f66" /><path d="M524 470C510 420 536 380 572 366" strokeWidth={4} stroke="#fff3c9" /><path d="M398 660C376 700 380 760 410 796" strokeWidth={4} stroke="#fff3c9" />{[510, 550, 590, 630, 670].map((x) => <circle key={x} cx={x} cy={508} r={4} strokeWidth={3} />)}
          {/* leher angsa */}
          <path d="M556 340C556 250 600 176 720 176H960C1060 176 1092 230 1100 330V470" /><path d="M622 340C622 284 654 230 730 230H950C1010 230 1040 262 1046 330V450" opacity={0} /><path d="M614 338C616 276 650 222 724 222H950C1014 222 1052 262 1054 340V446" /></g>
        <Tr d="M586 480C580 340 584 200 722 200H956C1040 200 1074 246 1077 336V460" t={t} k={12} />{[0, 1, 2].map((i) => <Tr key={i} d={`M${540 + i * 50} 620C${520 + i * 50} 540 ${620 - i * 20} 500 ${560 + i * 26} 400`} t={t} k={6} w={5} c={V} />)}
        {/* tong penyejuk */}
        <path d="M940 440H1260L1236 850H964Z" fill="#24124a" fillOpacity={0.85} /><path d={`M944 ${486}${Array.from({length: 17}, (_, i) => `L${945 + i * 19.6} ${490 + 5 * wave(t, 2, i / 8)}`).join('')}L1238 842H966Z`} fill="#6fa8ff" fillOpacity={0.12} stroke="#8fc0ff" strokeWidth={3} />
        <path d={COIL} stroke={DP} strokeWidth={20} fill="none" /><path d={COIL} stroke={G} strokeWidth={13} fill="none" /><path d={COIL} stroke="#3a1f66" strokeWidth={6} fill="none" /><Tr d={COIL} t={t} k={12} w={5} />
        <g fill="none" stroke={G} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d="M940 440H1260L1236 850H964Z" /><path d="M948 540H1254M956 760H1244" strokeWidth={9} opacity={0.75} /><path d="M970 850V1000M1230 850V1000" /><path d="M1100 806V826H1326V846" strokeWidth={13} /><path d="M1100 806V826H1326V846" stroke="#3a1f66" strokeWidth={6} /></g>
        {/* titisan + botol */}
        {[0, 1, 2].map((i) => { const q = (t * 6 + i / 3) % 1; return i === 0 && <path key={i} transform={`translate(1326 ${852 + 90 * q * q}) scale(${Math.min(1, q * 5) * 0.9})`} d="M0 -16C7 -5 11 1 11 7A11 11 0 0 1 -11 7C-11 1 -7 -5 0 -16Z" fill="#ffe08a" opacity={q > 0.96 ? 0 : 1} />; })}
        <g clipPath="url(#bt)"><path d={`M1250 ${938 + 4 * wave(t, 2)}Q1290 ${932 - 5 * wave(t, 2)} 1326 938T1400 ${938 - 4 * wave(t, 2)}V1000H1250Z`} fill="#ffd66b" fillOpacity={0.75} /></g>{(() => { const q = (t * 6) % 1; return <ellipse cx={1326} cy={940} rx={8 + 46 * q} ry={2 + 7 * q} fill="none" stroke="#fff3c9" strokeWidth={3} opacity={1 - q} />; })()}
        <path d="M1296 856C1290 868 1262 878 1262 906V976Q1262 992 1278 992H1374Q1390 992 1390 976V906C1390 878 1362 868 1356 856M1286 852H1366" fill="none" stroke={G} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /><path d="M1280 916V966" stroke="#fff3c9" strokeWidth={4} strokeLinecap="round" />
        {/* wap keluar */}
        {[0, 1, 2].map((i) => { const q = (i / 3 + t * 2) % 1; return <path key={i} d={`M${1150 + i * 34} ${420 - q * 130}c24 -20 -20 -40 4 -62s20 -34 0 -54`} stroke={V} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * q)} />; })}
        <Lav x={250} y={1000} s={1.05} a={-9} t={t} p={0} /><Lav x={310} y={1000} s={0.86} a={5} t={t} p={0.2} /><Lav x={196} y={1000} s={0.74} a={-20} t={t} p={0.4} />
        <Lav x={1700} y={1090} s={1.25} a={8} t={t} p={0.5} /><Lav x={1790} y={1090} s={1.05} a={18} t={t} p={0.7} /><Lav x={1620} y={1090} s={0.92} a={-6} t={t} p={0.1} /><Lav x={1870} y={1090} s={0.85} a={24} t={t} p={0.3} />
      </svg>
    </AbsoluteFill>
  );
};
