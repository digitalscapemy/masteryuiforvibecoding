import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ayam belanda art deco: ekor kipas membuka dan menutup sehelai demi sehelai di atas pentas geometri emas. */
const G = '#e3b85c', G2 = '#f8e2a4', DK = '#0c2b27';
const CX = 960, CY = 800;
const ease = (u: number) => u * u * (3 - 2 * u);
const FE = 'M0 -60C-30 -200 -58 -360 -54 -440C-50 -500 50 -500 54 -440C58 -360 30 -200 0 -60Z';
const Feather: React.FC<{k: number; g: number}> = ({k, g}) => (
  <g>
    <path d={FE} fill="#06130f" opacity={0.35} transform="translate(7 5)" />
    <path d={FE} fill="url(#fe)" stroke={G} strokeWidth={3} />
    <g clipPath="url(#fc)"><circle cy={-446} r={50} fill={k % 2 ? '#b8402e' : '#d9743a'} /><circle cy={-446} r={50} fill="none" stroke={G2} strokeWidth={5} /><circle cy={-446} r={28} fill={DK} stroke={G} strokeWidth={4} /><circle cy={-446} r={10} fill={G2} />
      {[-380, -346, -312, -278].map((y, i) => <path key={y} d={`M-60 ${y - 14}L0 ${y + 14}L60 ${y - 14}`} stroke={i % 2 ? '#c9603a' : G} strokeWidth={7} fill="none" />)}
      <rect x={-60} y={-520 + g * 560} width={120} height={70} fill="#fff6d2" opacity={0.28} transform="skewY(-14)" /></g>
    <path d="M0 -90V-392" stroke={G2} strokeWidth={4} />
  </g>
);

export const F057TurkeyFan: React.FC = () => {
  const t = useT(), open = ease(0.5 - 0.5 * Math.cos(TAU * t)), N = 17;
  const breath = 1 + wave(t, 3) * 0.012, head = wave(t, 2, 0.1) * 5;
  const fan = Array.from({length: N}, (_, i) => { const u = (i - (N - 1) / 2) / ((N - 1) / 2); return {i, u, a: u * (12 + 86 * open) + wave(t, 3, i * 0.06) * 0.8}; }).sort((a, b) => Math.abs(b.u) - Math.abs(a.u));
  return (
    <AbsoluteFill style={{background: DK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#1f6a5c" /><stop offset="0.5" stopColor="#11433b" /><stop offset="1" stopColor="#081d1a" /></radialGradient>
          <linearGradient id="fe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c2a22" /><stop offset="0.45" stopColor="#4b1b1f" /><stop offset="1" stopColor="#1c1013" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbeab5" /><stop offset="0.5" stopColor="#d8a649" /><stop offset="1" stopColor="#8e5f20" /></linearGradient>
          <radialGradient id="bo" cx="0.42" cy="0.3" r="0.8"><stop offset="0" stopColor="#7b3a2c" /><stop offset="0.6" stopColor="#3d1b1c" /><stop offset="1" stopColor="#170c0e" /></radialGradient>
          <clipPath id="fc"><path d={FE} /></clipPath><clipPath id="bc"><path d="M960 520C1090 520 1150 640 1146 740C1140 850 1060 900 960 900C860 900 780 850 774 740C770 640 830 520 960 520Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${-90 + (i - 23.5) * 3.9} ${CX} ${CY}) translate(${CX} ${CY})`} d={`M${520} 0H${1400}`} stroke={G} strokeWidth={i % 4 ? 2 : 6} opacity={0.12 + 0.2 * Math.max(0, wave(t, 2, -Math.abs(i - 23.5) / 24))} />)}
        {[560, 590, 604].map((q, i) => <path key={q} d={`M${CX - q} ${CY}A${q} ${q} 0 0 1 ${CX + q} ${CY}`} stroke="url(#gd)" strokeWidth={[8, 3, 3][i]} fill="none" />)}
        {/* tiang bertangga kiri kanan */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX} 0) scale(${s} 1)`}>{[0, 1, 2, 3].map((k) => <g key={k}><rect x={860 - k * 46} y={300 + k * 130} width={120} height={H} fill={['#0a2421', '#0e312c', '#134039', '#1a5348'][k]} stroke="url(#gd)" strokeWidth={4} /><path d={`M${876 - k * 46} ${330 + k * 130}V${H}M${888 - k * 46} ${350 + k * 130}V${H}`} stroke={G} strokeWidth={2.5} opacity={0.7} /></g>)}</g>)}
        {fan.map((f) => <g key={f.i} transform={`translate(${CX} ${CY}) rotate(${f.a}) scale(${1.02 - 0.07 * Math.abs(f.u)})`}><Feather k={f.i} g={(t * 2 + 1 + f.u * 0.18) % 1} /></g>)}
        {/* kipas dalam */}
        {Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6; return <g key={i} transform={`translate(${CX} ${CY - 20}) rotate(${u * (14 + 74 * open)})`}><path d="M0 -60C-24 -150 -40 -230 -34 -262C-26 -296 26 -296 34 -262C40 -230 24 -150 0 -60Z" fill={i % 2 ? '#17564b' : '#1f7060'} stroke={G} strokeWidth={3} /><path d="M-26 -262Q0 -238 26 -262" stroke={G2} strokeWidth={5} fill="none" /></g>; })}
        {/* sayap */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX} 0) scale(${s} 1) rotate(${-10 - open * 12} 130 640)`}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${120 + k * 8} ${610 + k * 10}C${220 + k * 6} ${640 + k * 16} ${236 - k * 6} ${780 + k * 12} ${170 - k * 12} ${880 + k * 4}C${130 - k * 6} ${800} ${100} ${700} ${120 + k * 8} ${610 + k * 10}Z`} fill={k % 2 ? '#b8402e' : '#2b1315'} stroke={G} strokeWidth={3} />)}</g>)}
        {/* badan bersisik deco */}
        <g transform={`translate(${CX} 900) scale(${breath}) translate(${-CX} -900)`}>
          <path d="M960 520C1090 520 1150 640 1146 740C1140 850 1060 900 960 900C860 900 780 850 774 740C770 640 830 520 960 520Z" fill="url(#bo)" stroke="url(#gd)" strokeWidth={6} />
          <g clipPath="url(#bc)">{Array.from({length: 9}, (_, y) => Array.from({length: 9}, (_, x) => { const px = 760 + x * 50 + (y % 2) * 25, py = 560 + y * 40, g = Math.max(0, wave(t, 2, -(y / 9) + x * 0.03)); return <g key={`${x}${y}`}><path d={`M${px - 27} ${py}A27 34 0 0 0 ${px + 27} ${py}`} fill="none" stroke={G} strokeWidth={3} opacity={0.55} /><path d={`M${px - 16} ${py + 2}A16 20 0 0 0 ${px + 16} ${py + 2}`} fill={y % 3 === 1 ? '#c9603a' : '#e3b85c'} opacity={0.16 + g * 0.5} /></g>; }))}</g>
        </g>
        {/* kepala + leher */}
        <g transform={`rotate(${head} 960 640)`}>
          <path d="M920 660C930 570 926 500 922 452C920 404 940 376 968 376C1000 376 1016 404 1010 446C1002 500 1000 580 1006 660C990 690 936 690 920 660Z" fill="#4d8f96" stroke={G} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M926 ${500 + k * 32}Q964 ${522 + k * 32} 1004 ${500 + k * 32}`} stroke="#bfe0dc" strokeWidth={5} fill="none" opacity={0.6} />)}
          <path d="M930 560C916 600 918 660 962 676C1006 664 1010 600 998 560C988 600 976 584 964 590C950 584 940 600 930 560Z" fill="#d8402f" stroke="#ffb38a" strokeWidth={4} />
          <circle cx={946} cy={424} r={11} fill="#140a0a" stroke={G2} strokeWidth={5} /><circle cx={988} cy={424} r={11} fill="#140a0a" stroke={G2} strokeWidth={5} />
          <path d="M950 446L984 446L967 488Z" fill="url(#gd)" stroke="#6b4417" strokeWidth={3} />
          <path d={`M960 436C${946} 460 ${938 + wave(t, 4) * 9} 500 ${944 + wave(t, 4) * 14} 540C${956 + wave(t, 4) * 14} 552 ${966 + wave(t, 4) * 10} 510 974 440Z`} fill="#e8533d" stroke="#ffb38a" strokeWidth={3} />
        </g>
        {/* kaki + pentas */}
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * 50} 886V934M${CX + s * 50} 934L${CX + s * 50 - 40} 950M${CX + s * 50} 934L${CX + s * 50 + 40} 950M${CX + s * 50} 934V956`} stroke="url(#gd)" strokeWidth={13} strokeLinecap="round" fill="none" />)}
        <path d={`M600 956H1320L1370 1000H550Z`} fill="#134039" stroke="url(#gd)" strokeWidth={5} /><path d="M500 1000H1420L1490 1080H430Z" fill="#0c2b27" stroke="url(#gd)" strokeWidth={5} />
        {Array.from({length: 19}, (_, i) => <path key={i} d={`M${600 + i * 40} 960l${(i - 9) * 3} 36`} stroke={G} strokeWidth={3} opacity={0.4 + 0.5 * Math.max(0, wave(t, 2, -i / 19))} />)}
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke="url(#gd)" strokeWidth={5} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={G} strokeWidth={1.8} />
      </svg>
    </AbsoluteFill>
  );
};
