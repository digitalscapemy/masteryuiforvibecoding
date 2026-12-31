import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan neon ayam jantan berkokok pada dinding bata: tiga bingkai kepala bergilir, gelang bunyi merebak, bulu ekor mengejar cahaya. */
const r = mulberry32(98);
const COLS = {red: '#ff3b4e', pink: '#ff7ab8', yel: '#ffd447', tur: '#2ff0dc', blu: '#4aa8ff', wht: '#fff3dc'};
const BR = Array.from({length: 24}, (_, y) => Array.from({length: 18}, (_, x) => ({x: x * 118 - (y % 2) * 59 - 40, y: y * 46, v: r(), n: Array.from({length: 5}, () => ({x: r() * 104, y: r() * 34, s: 1 + r() * 4}))}))).flat();
/** Tiub neon: cahaya berlapis tanpa blur. k = nyala 0..1. */
const Tube: React.FC<{d: string; c: string; k?: number; w?: number}> = ({d, c, k = 1, w = 11}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#05050c" strokeWidth={w} opacity={0.5} transform="translate(12 16)" />
    {[[92, 0.035], [66, 0.05], [44, 0.08], [28, 0.14], [19, 0.24]].map(([q, o]) => <path key={q} d={d} stroke={c} strokeWidth={w + q} opacity={o * k} />)}
    <path d={d} stroke="#3b3440" strokeWidth={w} opacity={1 - k * 0.9} /><path d={d} stroke={c} strokeWidth={w} opacity={0.12 + 0.88 * k} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.12 + 0.85 * k} />
  </g>
);
const TAIL = ['M480 560C400 500 330 400 340 280C346 220 400 190 440 220', 'M474 590C370 550 270 460 250 340C242 270 290 224 340 244', 'M470 620C360 610 230 540 180 430C156 366 196 310 250 326', 'M476 656C360 670 226 640 160 556C122 500 140 440 196 440'];
/** Tiga pose kepala: tunduk, separuh, kokok penuh. */
const HEAD = [
  {b: 'M836 430C850 370 900 340 950 356C990 370 1004 410 990 446C976 480 950 500 940 540', k: 'M992 404L1064 424L990 440', c: 'M872 350C862 300 884 280 902 300C908 262 940 262 944 300C966 276 992 296 976 340L964 360', w: 'M990 452C1012 470 1010 520 986 526C966 516 968 478 984 454', e: [946, 402]},
  {b: 'M820 416C832 344 884 312 934 324C976 336 994 374 984 412C972 456 942 490 934 540', k: 'M984 366L1056 356L1000 392M1000 392L1048 412L982 414', c: 'M850 330C834 282 854 258 876 278C878 238 912 234 920 270C940 244 968 260 956 306L946 328', w: 'M980 424C1004 438 1004 488 980 496C960 488 960 450 974 428', e: [932, 370]},
  {b: 'M800 420C800 340 842 292 896 292C942 292 970 326 966 368C962 420 934 470 930 540', k: 'M958 312L1022 260L984 336M984 336L1046 344L966 372', c: 'M822 318C798 276 812 248 838 262C832 222 864 210 880 244C894 214 924 224 918 270L912 294', w: 'M962 382C988 392 992 440 970 452C950 446 946 410 958 388', e: [906, 332]},
];
const FLOOR = Array.from({length: 40}, () => ({x: r() * W, w: 40 + r() * 200, y: 1000 + r() * 76, o: 0.1 + r() * 0.3}));

export const F098RoosterNeon: React.FC = () => {
  const t = useT(), beat = (t * 5 + 0.1) % 1;
  // urutan setiap 2 s: tunduk → separuh → kokok → separuh
  const f = beat < 0.36 ? 0 : beat < 0.44 ? 1 : beat < 0.86 ? 2 : 1;
  const hum = 0.94 + 0.05 * wave(t, 40), flick = (c: number) => { const d = (t - c) * 600; return d > 0 && d < 14 && (Math.floor(d / 3) % 2 === 0) ? 0.25 : 1; }, on = hum * flick(0.22) * flick(0.71), crow = f === 2 ? 1 : 0;
  const lit = 0.7 + 0.3 * crow;
  return (
    <AbsoluteFill style={{background: '#120d18'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g1" gradientUnits="userSpaceOnUse" cx="640" cy="560" r="820"><stop offset="0" stopColor="#ff4a5e" stopOpacity="0.62" /><stop offset="0.45" stopColor="#b02a6a" stopOpacity="0.25" /><stop offset="1" stopColor="#b02a6a" stopOpacity="0" /></radialGradient>
          <radialGradient id="g2" gradientUnits="userSpaceOnUse" cx="1180" cy="330" r="620"><stop offset="0" stopColor="#ffd447" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd447" stopOpacity="0" /></radialGradient>
          <radialGradient id="g3" gradientUnits="userSpaceOnUse" cx="260" cy="420" r="560"><stop offset="0" stopColor="#2ff0dc" stopOpacity="0.45" /><stop offset="1" stopColor="#2ff0dc" stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0.5" stopColor="#0a0710" stopOpacity="0" /><stop offset="1" stopColor="#0a0710" stopOpacity="0.72" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1220" /><stop offset="1" stopColor="#08060c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1a1220" />
        {BR.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y})`}><rect width={112} height={40} rx={4} fill={['#4a2a34', '#3f2430', '#56323a', '#35202c'][Math.floor(b.v * 4)]} /><path d="M3 38H109" stroke="#120a14" strokeWidth={4} opacity={0.6} /><path d="M3 3H109" stroke="#8a5a60" strokeWidth={2} opacity={0.35} />{b.n.map((n, k) => <circle key={k} cx={n.x + 4} cy={n.y + 3} r={n.s} fill={k % 2 ? '#1d1018' : '#7a4a50'} opacity={0.4} />)}</g>)}
        <g style={{mixBlendMode: 'screen'}}><rect width={W} height={H} fill="url(#g1)" opacity={on * lit} /><rect width={W} height={H} fill="url(#g3)" opacity={on * (0.75 + 0.25 * wave(t, 5))} /><rect width={W} height={H} fill="url(#g2)" opacity={crow * on} /></g>
        <rect width={W} height={H} fill="url(#dk)" />
        <rect y={986} width={W} height={100} fill="url(#fl)" /><rect y={980} width={W} height={8} fill="#5a3a44" opacity={0.6} />{FLOOR.map((q, i) => <path key={i} d={`M${q.x} ${q.y}h${q.w}`} stroke={q.x < 1000 ? COLS.red : COLS.yel} strokeWidth={5} opacity={q.o * on * (q.x < 1000 ? lit : 0.25 + 0.6 * crow)} strokeLinecap="round" />)}
        {/* wayar + pengapit */}
        <path d="M640 -10C640 60 560 90 560 150M900 -10C880 40 900 80 884 200" stroke="#07050b" strokeWidth={9} fill="none" />
        <g transform="translate(70 40)">
          {/* ekor mengejar */}
          {TAIL.map((d, i) => { const k = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * wave(t, 5, -i * 0.22 + 0.2), 2); return <Tube key={i} d={d} c={[COLS.tur, COLS.blu, COLS.pink, COLS.tur][i]} k={k * on} />; })}
          {/* badan */}
          <Tube d="M480 556C540 520 600 540 660 520C740 490 790 470 812 420" c={COLS.red} k={on} /><Tube d="M476 664C510 760 600 810 700 800C840 784 930 690 936 548" c={COLS.red} k={on} />
          <Tube d="M560 600C620 570 720 580 780 610C740 690 640 720 560 690" c={COLS.yel} k={on} w={10} /><Tube d="M600 646C650 630 690 632 720 642" c={COLS.yel} k={on} w={8} />
          {[0, 1, 2].map((k) => <Tube key={k} d={`M${840 + k * 6} ${540 + k * 46}q26 24 56 4`} c={COLS.pink} k={on * (0.4 + 0.6 * Math.max(0, wave(t, 5, -k * 0.2)))} w={8} />)}
          {/* kaki */}
          <Tube d="M640 806L620 890L570 910M620 890L640 916M620 890L672 906" c={COLS.yel} k={on} w={10} /><Tube d="M740 796L752 890L704 912M752 890L770 918M752 890L806 904" c={COLS.yel} k={on} w={10} />
          {/* tiga kepala: semua tiub kelihatan pudar, satu menyala */}
          {HEAD.map((h, i) => <g key={i} opacity={f === i ? 1 : 0.16}><Tube d={h.b} c={COLS.wht} k={f === i ? on : 0} /><Tube d={h.c} c={COLS.red} k={f === i ? on : 0} /><Tube d={h.k} c={COLS.yel} k={f === i ? on : 0} /><Tube d={h.w} c={COLS.red} k={f === i ? on : 0} w={9} /><circle cx={h.e[0]} cy={h.e[1]} r={f === i ? 24 : 9} fill={COLS.tur} opacity={f === i ? 0.22 * on : 0} /><circle cx={h.e[0]} cy={h.e[1]} r={8} fill={f === i ? '#fff' : '#3b3440'} /></g>)}
          {/* gelang bunyi */}
          {[0, 1, 2].map((k) => { const s = beat - 0.46 - k * 0.075, q = s > 0 && beat < 0.9 ? Math.min(1, s / 0.03) * Math.min(1, (0.9 - beat) / 0.04) : 0, R = 90 + k * 74; const p = (a: number) => `${1010 + Math.cos(a) * R} ${300 + Math.sin(a) * R}`; return <Tube key={k} d={`M${p(-1.05)}A${R} ${R} 0 0 1 ${p(0.32)}`} c={[COLS.yel, COLS.pink, COLS.tur][k]} k={q * on} />; })}
        </g>
        {/* debu berkilau */}
        {Array.from({length: 34}, (_, i) => { const p = (t * (1 + (i % 2)) + i / 34) % 1; return <circle key={i} cx={(i * 337) % 1920 + Math.sin(TAU * (p + i * 0.13)) * 24} cy={1020 - p * 980} r={1.4 + (i % 3)} fill={i % 3 ? '#ff9aa8' : '#9ff8ee'} opacity={Math.sin(p * Math.PI) * 0.4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
