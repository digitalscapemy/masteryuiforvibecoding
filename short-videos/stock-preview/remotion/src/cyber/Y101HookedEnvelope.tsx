import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sampul e-mel dicangkuk mata kail gergasi di bawah laut, cahaya jatuh dari permukaan. */
const r0 = mulberry32(101);
const BUB = Array.from({length: 46}, () => ({x: r0() * W, k: 1 + Math.floor(r0() * 2), p: r0(), s: 3 + r0() * 13, w: 10 + r0() * 26}));
const DOTS = Array.from({length: 70}, () => ({x: r0() * W, y: r0() * H, s: 1 + r0() * 2.4, p: r0()}));
const WEED = Array.from({length: 26}, (_, i) => ({x: i < 15 ? r0() * 620 : 1450 + r0() * 470, h: 110 + r0() * 250, p: r0(), c: ['#0b3f55', '#0f5563', '#0a3149', '#17695f'][Math.floor(r0() * 4)]}));

const Fish: React.FC<{x: number; y: number; s: number; t: number; p: number; c: string}> = ({x, y, s, t, p, c}) => (
  <g transform={`translate(${x} ${y + wave(t, 1, p) * 12}) scale(${s})`}>
    <path d={`M-52 0L-92 ${-26 + wave(t, 8, p) * 12}L-82 0L-92 ${26 + wave(t, 8, p) * 12}Z`} fill={c} />
    <path d="M60 0C36 -34 -26 -32 -58 0C-26 32 36 34 60 0Z" fill={c} /><path d="M-6 -26C6 -46 -22 -50 -30 -40L-26 -20Z" fill={c} />
    <circle cx={36} cy={-6} r={5} fill="#bfeaf0" opacity={0.8} />
  </g>
);

export const Y101HookedEnvelope: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1) * 3.2 + wave(t, 2, 0.2) * 0.7;
  return (
    <AbsoluteFill style={{background: '#06304a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fc3cf" /><stop offset=".28" stopColor="#1b8aa8" /><stop offset=".65" stopColor="#0b4d72" /><stop offset="1" stopColor="#04213a" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9fff4" stopOpacity=".42" /><stop offset="1" stopColor="#d9fff4" stopOpacity="0" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5c7382" /><stop offset=".35" stopColor="#f3fbff" /><stop offset=".6" stopColor="#93abb8" /><stop offset="1" stopColor="#32495a" /></linearGradient>
          <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0cfa2" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f3d6ad" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".5" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
          <radialGradient id="bb" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".3" stopColor="#bff" stopOpacity=".2" /><stop offset="1" stopColor="#dff" stopOpacity=".6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sea)" />
        {Array.from({length: 9}, (_, i) => {
          const x = 180 + i * 215 + wave(t, 1, i * 0.23) * 46;
          return <path key={i} d={`M${x} -20H${x + 60 + (i % 3) * 34}L${x - 210 + (i % 2) * 60} 960H${x - 430}Z`} fill="url(#ray)" opacity={0.4 + 0.3 * wave(t, 1 + (i % 2), i * 0.37)} />;
        })}
        {Array.from({length: 7}, (_, i) => <path key={i} d={'M' + Array.from({length: 33}, (_, k) => `${k * 60} ${8 + i * 15 + Math.sin(TAU * (k / 8 + i * 0.3 + t * (i % 2 ? 1 : -1))) * (9 - i)}`).join('L')} fill="none" stroke="#eafff8" strokeWidth={7 - i} opacity={0.5 - i * 0.06} />)}
        <g opacity={0.5}><Fish x={300} y={690} s={0.7} t={t} p={0.1} c="#0a4562" /><Fish x={430} y={745} s={0.5} t={t} p={0.5} c="#0a4562" /><Fish x={205} y={770} s={0.55} t={t} p={0.8} c="#0a4562" /></g>
        <path d="M0 960C220 880 420 930 640 962C900 1000 1160 940 1400 930C1620 920 1780 870 1920 900V1080H0Z" fill="#072a43" />
        {WEED.map((w, i) => {
          const a = wave(t, 1, w.p) * 34, b = wave(t, 1, w.p - 0.15) * 58;
          return <path key={i} d={`M${w.x - 11} 1060C${w.x - 18 + a * 0.4} ${1060 - w.h * 0.4} ${w.x + a} ${1060 - w.h * 0.7} ${w.x + b} ${1060 - w.h}C${w.x + a + 16} ${1060 - w.h * 0.66} ${w.x + 14 + a * 0.4} ${1060 - w.h * 0.35} ${w.x + 11} 1060Z`} fill={w.c} />;
        })}
        <path d="M0 1010C300 970 560 1010 860 1024C1200 1040 1560 990 1920 1006V1080H0Z" fill="#041a2e" />
        <circle cx={1230} cy={620} r={560} fill="url(#gl)" />
        <g transform={`rotate(${sw} 1370 -500)`}>
          <path d="M1370 -500V170" stroke="#eafcff" strokeWidth={5} opacity={0.85} />
          <circle cx={1370} cy={196} r={30} fill="none" stroke="url(#st)" strokeWidth={17} />
          <path d="M1370 226V640C1370 880 1058 880 1058 640V520" fill="none" stroke="#1f3646" strokeWidth={47} />
          <path d="M1370 226V640C1370 880 1058 880 1058 640V520" fill="none" stroke="#a9c0cb" strokeWidth={39} />
          <path d="M1362 226V640C1362 868 1066 868 1050 640V520" fill="none" stroke="#f4fcff" strokeWidth={11} opacity={0.9} />
          <g transform={`rotate(${-9 + wave(t, 2, 0.1) * 1.8} 1150 760)`}>
            <path d="M856 566H1444V950H856Z" fill="#04182a" opacity={0.28} transform="translate(22 26)" />
            <rect x={850} y={560} width={590} height={384} rx={18} fill="url(#pp)" />
            <path d="M858 936L1096 744M1432 936L1194 744" stroke="#cfa36b" strokeWidth={6} />
            <path d="M852 568L1118 790C1138 806 1152 806 1172 790L1438 568C1434 562 1428 560 1420 560H870C862 560 856 562 852 568Z" fill="url(#fl)" stroke="#d3a871" strokeWidth={5} />
            <circle cx={1145} cy={792} r={52} fill="#e8542f" /><circle cx={1145} cy={792} r={38} fill="none" stroke="#b93a1c" strokeWidth={5} />
            <path d="M1145 768V800" stroke="#fff2dd" strokeWidth={12} strokeLinecap="round" /><circle cx={1145} cy={817} r={7} fill="#fff2dd" />
            <ellipse cx={1060} cy={640} rx={42} ry={17} fill="#5b3d22" opacity={0.75} />
          </g>
          <path d="M1058 648V500" fill="none" stroke="#1f3646" strokeWidth={47} /><path d="M1058 650V500" fill="none" stroke="#a9c0cb" strokeWidth={39} />
          <path d="M1034 510L1066 384L1084 520L1140 566L1080 590H1036Z" fill="#a9c0cb" stroke="#1f3646" strokeWidth={5} strokeLinejoin="round" />
          <path d="M1050 648V500L1064 410" fill="none" stroke="#f4fcff" strokeWidth={10} opacity={0.9} />
        </g>
        {DOTS.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 20} cy={d.y + wave(t, 1, d.p + 0.3) * 16} r={d.s} fill="#d8fff6" opacity={0.3 + 0.2 * wave(t, 2, d.p)} />)}
        {BUB.map((b, i) => {
          const u = (t * b.k + b.p) % 1;
          return <circle key={i} cx={b.x + Math.sin(TAU * (u * 3 + b.p)) * b.w} cy={1090 - u * 1110} r={b.s * Math.min(1, u * 8, (1 - u) * 8)} fill="url(#bb)" opacity={0.75} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
