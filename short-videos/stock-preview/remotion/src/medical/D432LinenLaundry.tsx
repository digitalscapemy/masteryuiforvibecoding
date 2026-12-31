import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dobi hospital: dinding mesin basuh berdram besar, kain linen bergolek dalam air berbuih. Grafik rata, corak penuh; ruang teks jalur bawah. */
const M = [[300, '#ff7a45', '#ffd3bd', 3, 0], [740, '#ffffff', '#bfe9d2', 2, 0.3], [1180, '#ffc53d', '#fff0c2', 3, 0.6], [1620, '#ffffff', '#ffd3bd', 2, 0.15]] as const;
const Cloth: React.FC<{c: string; d: string}> = ({c, d}) => <g><path d="M-70 -10C-60 -56 -10 -66 20 -44C60 -60 90 -20 70 16C80 56 20 70 -6 46C-46 70 -90 40 -70 -10Z" fill={c} /><path d="M-50 -8C-20 -24 10 -4 50 -20M-40 26C-10 10 16 32 48 20" stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
export const D432LinenLaundry: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0d8f68'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{M.map((m, i) => <clipPath key={i} id={`d${i}`}><circle cx={m[0]} cy={470} r={148} /></clipPath>)}</defs>
      {Array.from({length: 13}, (_, i) => Array.from({length: 4}, (_, j) => <rect key={`${i}${j}`} x={i * 160 - 60 + (j % 2) * 80} y={j * 60} width={150} height={50} rx={6} fill="#0b7f5c" />))}
      <rect y={846} width={W} height={234} fill="#ffe3cf" /><rect y={846} width={W} height={18} fill="#fff" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 160 - 900} 1080L${i * 100 - 100} 864`} stroke="#f7cdb2" strokeWidth={5} />)}
      <rect x={40} y={826} width={1840} height={28} rx={14} fill="#075c42" />
      {M.map(([x, c, w, k, p], i) => { const sh = wave(t, 20 + k, p) * 1.8, an = t * 360 * k, lv = wave(t, 4, p) * 9; return <g key={i} transform={`translate(${sh} 0)`}>
        <rect x={x - 200} y={132} width={400} height={700} rx={30} fill="#f7fbf8" /><rect x={x + 150} y={132} width={50} height={700} rx={0} fill="#dbe8e1" /><rect x={x - 200} y={132} width={400} height={108} rx={30} fill="#17324a" /><rect x={x - 200} y={200} width={400} height={44} fill="#17324a" />
        <circle cx={x - 138} cy={188} r={32} fill="#f7fbf8" /><g transform={`rotate(${an * 0.5} ${x - 138} 188)`}><rect x={x - 143} y={160} width={10} height={28} rx={5} fill="#ff7a45" /></g>{[0, 1, 2, 3].map((b) => <circle key={b} cx={x - 60 + b * 34} cy={188} r={10} fill={(Math.floor(t * 12) + i) % 4 === b ? '#ffc53d' : '#39597a'} />)}<rect x={x + 88} y={166} width={84} height={44} rx={10} fill="#0d8f68" /><path d={`M${x + 100} 190q10 -16 20 0t20 0t20 0`} stroke="#bff5da" strokeWidth={5} fill="none" strokeDasharray="12 8" strokeDashoffset={-t * 20 * 8} />
        <circle cx={x + 8} cy={480} r={186} fill="#c9d9d1" /><circle cx={x} cy={470} r={186} fill="#fff" /><circle cx={x} cy={470} r={164} fill="#17324a" />
        <g clipPath={`url(#d${i})`}><circle cx={x} cy={470} r={150} fill="#7fcbe6" /><g transform={`rotate(${an} ${x} 470)`}>{Array.from({length: 30}, (_, q) => { const r = mulberry32(q); return <circle key={q} cx={x + (r() - 0.5) * 290} cy={470 + (r() - 0.5) * 290} r={6} fill="#5cb0d0" />; })}{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a} ${x} 470)`} d={`M${x - 12} 322H${x + 12}L${x + 6} 372H${x - 6}Z`} fill="#4794b4" />)}</g>
          {[0, 1, 2].map((q) => { const a = TAU * (t * k + q / 3 + p), r = 70 + 14 * wave(t, k * 2, q / 3); return <g key={q} transform={`translate(${x + Math.cos(a) * r} ${470 + Math.sin(a) * r}) rotate(${an * 1 + q * 100}) scale(${1.05 - q * 0.08})`}><Cloth c={q === 0 ? c : q === 1 ? w : '#fff'} d={q === 0 ? '#17324a22' : '#c5d8e2'} /></g>; })}
          <path d={`M${x - 170} ${530 + lv}Q${x - 80} ${500 - lv * 2} ${x} ${530 + lv}T${x + 170} ${520 - lv}V640H${x - 170}Z`} fill="#bdeafa" opacity={0.55} />{Array.from({length: 16}, (_, q) => { const r = mulberry32(q + i * 20), u = (r() + t * 3) % 1; return <circle key={q} cx={x - 130 + r() * 260 + wave(t, 3, r()) * 10} cy={600 - u * 110} r={6 + r() * 15} fill="#fff" opacity={0.9 * Math.min(1, u * 5, (1 - u) * 5)} />; })}</g>
        <path d={`M${x - 112} 420A124 124 0 0 1 ${x - 40} 352`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.75} /><rect x={x + 150} y={440} width={30} height={62} rx={13} fill="#17324a" />
        <rect x={x - 150} y={704} width={300} height={84} rx={16} fill="#e3eee8" /><rect x={x - 50} y={724} width={100} height={14} rx={7} fill="#17324a" /><path transform={`translate(${x} 764)`} d="M0 14C-18 -2 -10 -14 0 -6C10 -14 18 -2 0 14Z" fill="#ff7a45" /></g>; })}
      {/* troli linen */}
      <g transform={`translate(${960 + wave(t, 1) * 130} 0)`}>{[-150, 150].map((x) => <g key={x} transform={`translate(${x} 1012) rotate(${(wave(t, 1) * 130 / 26) * 57.3})`}><circle r={26} fill="#17324a" /><path d="M-16 0H16M0 -16V16" stroke="#fff" strokeWidth={6} /></g>)}<path d="M-190 800H190L164 990H-164Z" fill="#ff7a45" /><path d="M110 800H190L164 990H100Z" fill="#e35f2c" /><path d="M-204 786H204V812H-204Z" fill="#17324a" />{[[-120, '#fff'], [-50, '#ffc53d'], [30, '#fff'], [104, '#bfe9d2']].map(([x, c], i) => <path key={i} d={`M${(x as number) - 58} 788C${(x as number) - 60} ${726 - (i % 2) * 24} ${(x as number) + 54} ${716 - (i % 2) * 20} ${(x as number) + 60} 788Z`} fill={c as string} stroke="#17324a" strokeOpacity={0.12} strokeWidth={5} />)}<path transform="translate(-10 890) scale(1.5)" d="M-9 -28H9V-9H28V9H9V28H-9V9H-28V-9H-9Z" fill="#fff" /></g>
    </svg></AbsoluteFill>
  );
};
