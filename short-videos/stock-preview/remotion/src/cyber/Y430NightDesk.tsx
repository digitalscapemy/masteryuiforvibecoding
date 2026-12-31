import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas meja syif malam: laptop dengan papan pemuka hidup, kopi berwap, nota, fon kepala, lampu. */
const G = (() => { const r = mulberry32(41); return Array.from({length: 74}, (_, i) => ({y: (i / 74) * H + r() * 8, a: 3 + r() * 10, p: r() * 6.28, o: 0.12 + r() * 0.28, w: 1.5 + r() * 3})); })();
export const Y430NightDesk: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2c1b14'}}>
      <defs>
        <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a3724" /><stop offset="0.5" stopColor="#3f2619" /><stop offset="1" stopColor="#22130d" /></linearGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#ffd894" stopOpacity="0.62" /><stop offset="0.5" stopColor="#ffb95e" stopOpacity="0.2" /><stop offset="1" stopColor="#ffb95e" stopOpacity="0" /></radialGradient>
        <radialGradient id="blue"><stop offset="0" stopColor="#5fc8ff" stopOpacity="0.45" /><stop offset="1" stopColor="#5fc8ff" stopOpacity="0" /></radialGradient>
        <linearGradient id="al" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e8794" /><stop offset="1" stopColor="#4a525e" /></linearGradient>
        <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f3a58" /><stop offset="1" stopColor="#08202f" /></linearGradient>
        <radialGradient id="cof" cx="0.42" cy="0.4" r="0.65"><stop offset="0" stopColor="#8a5230" /><stop offset="0.75" stopColor="#4a2614" /><stop offset="1" stopColor="#2a130a" /></radialGradient>
        <radialGradient id="cup" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c4ccd6" /></radialGradient>
        <radialGradient id="vg" cx="0.42" cy="0.42" r="0.8"><stop offset="0.45" stopColor="#0c0608" stopOpacity="0" /><stop offset="1" stopColor="#0c0608" stopOpacity="0.72" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wd)" />{G.map((g, i) => <path key={i} d={`M0 ${g.y}C480 ${g.y + g.a * Math.sin(g.p)} 1100 ${g.y - g.a * Math.cos(g.p)} 1920 ${g.y + g.a}`} stroke={i % 4 ? '#1c0f09' : '#8a5a3a'} strokeWidth={g.w} fill="none" opacity={g.o} />)}
      {[356, 720].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#120906" strokeWidth={5} opacity={0.7} />)}
      <circle cx={300} cy={180} r={760} fill="url(#lamp)" opacity={0.94 + 0.05 * wave(t, 3)} />
      {/* laptop dari atas: skrin + papan kekunci */}
      <g transform="translate(790 450) rotate(-5)">
        <rect x={-430} y={-330} width={860} height={700} rx={26} fill="#000" opacity={0.45} transform="translate(26 32)" /><circle cy={-120} r={640} fill="url(#blue)" opacity={0.75 + 0.12 * wave(t, 2)} />
        <rect x={-430} y={-370} width={860} height={420} rx={24} fill="#15191f" /><rect x={-406} y={-348} width={812} height={376} rx={8} fill="url(#sc)" />
        <rect x={-386} y={-330} width={230} height={150} rx={8} fill="#123f5c" /><path d={'M' + Array.from({length: 27}, (_, k) => `${-376 + k * 8.1} ${-252 + 34 * wave(t, 2, -k / 13) + 14 * wave(t, 5, -k / 5)}`).join('L')} stroke="#7fe4ff" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <rect x={-386} y={-168} width={230} height={176} rx={8} fill="#123f5c" />{Array.from({length: 8}, (_, i) => { const h = 34 + 46 * (1 + wave(t, 1 + (i % 3), i * 0.19)); return <rect key={i} x={-372 + i * 26} y={-4 - h} width={17} height={h} rx={3} fill={i === 5 ? '#ff7a5e' : '#4fb4e6'} />; })}
        <rect x={-142} y={-330} width={330} height={338} rx={8} fill="#0d3047" /><g transform="translate(23 -161)">{[130, 96, 62].map((q, i) => <circle key={q} r={q} stroke="#2f87b8" strokeWidth={3} fill="none" opacity={0.7} strokeDasharray={i === 1 ? '10 10' : undefined} />)}<path d={`M0 0L${130 * Math.cos(TAU * 2 * t)} ${130 * Math.sin(TAU * 2 * t)}A130 130 0 0 0 ${130 * Math.cos(TAU * 2 * t - 0.9)} ${130 * Math.sin(TAU * 2 * t - 0.9)}Z`} fill="#7fe4ff" opacity={0.3} />{[[50, -60, 0.87], [-80, 30, 0.44], [30, 84, 0.19]].map(([x, y, p], i) => { const d = (((2 * t - p) % 1) + 1) % 1; return <circle key={i} cx={x} cy={y} r={10} fill="#ff7a5e" opacity={Math.max(0.12, 1 - d * 1.2)} />; })}<circle r={8} fill="#dff8ff" /></g>
        {Array.from({length: 9}, (_, i) => { const y = ((i / 9 + t * 2) % 1) * 324 - 326; return <rect key={i} x={204} y={y} width={[150, 110, 170, 90, 140, 180, 120, 160, 100][i]} height={13} rx={6} fill={i === 3 ? '#ff7a5e' : '#58b7e2'} opacity={0.9 * Math.min(1, (y + 330) / 40, (10 - y) / 40)} />; })}
        <path d="M-430 50H430L436 66H-436Z" fill="#0c0f13" /><rect x={-430} y={62} width={860} height={312} rx={24} fill="url(#al)" />
        {Array.from({length: 4}, (_, r) => Array.from({length: 13}, (_, k) => <rect key={`${r}${k}`} x={-390 + k * 60.4} y={84 + r * 40} width={54} height={34} rx={6} fill="#1c2027" stroke={((k * 7 + r * 5) % 13) / 13 < 0.5 + 0.5 * wave(t, 1, (k + r) / 13) ? '#3f8fbd' : '#262c35'} strokeWidth={2} />))}
        <rect x={-150} y={252} width={300} height={104} rx={12} fill="#5c6572" stroke="#8e98a6" strokeWidth={2} />
      </g>
      {/* kopi */}
      <g transform="translate(196 812)"><circle cx={20} cy={26} r={166} fill="#000" opacity={0.42} /><circle r={164} fill="url(#cup)" /><circle r={136} fill="none" stroke="#b4bdc8" strokeWidth={4} /><path d="M60 90C100 180 180 130 104 40" stroke="#eef2f6" strokeWidth={30} fill="none" strokeLinecap="round" /><circle r={106} fill="#eef2f6" /><circle r={92} fill="url(#cof)" />
        <g transform={`rotate(${360 * t})`}><path d="M-58 0C-50 -50 40 -58 52 -10C58 30 0 46 -18 16C-26 -8 8 -20 18 0" stroke="#d9a878" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} /></g><path d="M-66 -44A80 80 0 0 1 -20 -76" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => { const e = (t * 2 + i / 4) % 1; return <path key={i} d={`M${-40 + i * 26} ${10 - e * 210}c${34 * wave(t, 2, i * 0.2)} -40 ${-34 * wave(t, 2, i * 0.2)} -70 0 -110`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.17 * Math.sin(Math.PI * e)} />; })}</g>
      {/* buku nota */}
      <g transform="translate(1476 268) rotate(9)"><rect x={-190} y={-210} width={380} height={450} rx={12} fill="#000" opacity={0.42} transform="translate(20 24)" /><rect x={-190} y={-210} width={380} height={450} rx={12} fill="#20304a" /><rect x={-168} y={-200} width={348} height={430} rx={6} fill="#f3ead6" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M-130 ${-150 + i * 34}H160`} stroke="#b9c4d2" strokeWidth={3} />)}{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-128} y={-172 + i * 68} width={24} height={24} rx={4} fill="none" stroke="#c0522e" strokeWidth={5} />{i < 3 && <path d={`M-124 ${-160 + i * 68}l8 9l16 -20`} stroke="#c0522e" strokeWidth={6} fill="none" strokeLinecap="round" />}<path d={`M-88 ${-158 + i * 68}q30 -9 ${[150, 190, 120, 170, 140][i]} 0`} stroke="#2b3a55" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}{Array.from({length: 10}, (_, i) => <circle key={i} cx={-172} cy={-180 + i * 42} r={8} fill="#8e98a6" />)}
        <g transform="translate(214 40) rotate(12)"><rect x={-12} y={-190} width={24} height={330} rx={11} fill="#d9922f" /><path d="M-12 140H12L0 176Z" fill="#f3ead6" /><rect x={-12} y={-190} width={9} height={330} rx={4} fill="#ffc878" /></g></g>
      {/* fon kepala */}
      <g transform={`translate(1430 860) rotate(-16)`}><path d="M-170 20C-170 -190 170 -190 170 20" stroke="#000" strokeWidth={38} fill="none" opacity={0.4} transform="translate(18 24)" /><path d="M-170 20C-170 -190 170 -190 170 20" stroke="#20242c" strokeWidth={40} fill="none" /><path d="M-160 -20C-140 -150 140 -150 160 -20" stroke="#5c6572" strokeWidth={7} fill="none" />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 168} 50) rotate(${s * 8})`}><rect x={-46} y={-78} width={92} height={156} rx={42} fill="#15181e" /><rect x={-34} y={-64} width={68} height={128} rx={32} fill="#343b46" /><circle r={18} fill="#d9922f" opacity={0.7 + 0.3 * wave(t, 2)} /></g>)}</g>
      {/* telefon */}
      <g transform="translate(196 262) rotate(-12)"><rect x={-76} y={-150} width={152} height={300} rx={24} fill="#000" opacity={0.4} transform="translate(14 18)" /><rect x={-76} y={-150} width={152} height={300} rx={24} fill="#15181e" /><rect x={-66} y={-138} width={132} height={276} rx={16} fill="#1d3a52" />{[0, 1, 2].map((i) => <g key={i} opacity={i ? 0.75 : 0.55 + 0.45 * Math.max(0, wave(t, 3))}><rect x={-56} y={-96 + i * 62} width={112} height={50} rx={10} fill={i ? '#2f5f80' : '#ff7a5e'} /><circle cx={-36} cy={-71 + i * 62} r={10} fill="#fff" opacity={0.85} /><path d={`M-16 ${-78 + i * 62}H40M-16 ${-64 + i * 62}H20`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></g>)}</g>
      {/* tumbuhan */}
      <g transform="translate(1850 620)"><circle cx={14} cy={20} r={110} fill="#000" opacity={0.4} />{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36 + 4 * wave(t, 1, i * 0.1)})`} d="M0 0C-34 -50 -30 -120 0 -164C30 -120 34 -50 0 0Z" fill={i % 2 ? '#3f7a52' : '#2c5c42'} stroke="#1d3f2e" strokeWidth={3} />)}<circle r={24} fill="#5aa06c" /></g>
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
