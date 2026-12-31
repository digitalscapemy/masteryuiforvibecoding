import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(68), CR = '#fbe9c6', OR = '#f2793a', TL = '#1f7a7c', DK = '#0f2f3d', UX = 640;
const ST = Array.from({length: 90}, () => [r() * W, r() * 620, 1.6 + r() * 3.4, r()]);
const FO = Array.from({length: 9}, (_, i) => ({p: i / 9, x: (r() - 0.5) * 1.3, a: r() * 360, c: i % 3, s: 0.8 + r() * 0.4, d: r() > 0.5 ? 1 : -1}));
const SV = [[1050, 806, 0.62], [1230, 792, 0.54], [1395, 800, 0.58], [1570, 786, 0.5], [1730, 798, 0.56], [90, 800, 0.56], [250, 788, 0.5]];
/** Poskad sci-fi retro: piring terbang melayang atas ladang pelayan dan menarik folder naik dalam sinar cahaya. */
export const Y068UfoAbduct: React.FC = () => {
  const t = useT(), ux = UX + 26 * wave(t, 1), uy = 262 + 16 * wave(t, 2, 0.2), tilt = 3.5 * wave(t, 1, 0.25), GY = 930;
  return (
    <AbsoluteFill style={{background: DK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c2636" /><stop offset="0.55" stopColor="#1b5f68" /><stop offset="0.8" stopColor="#e58a4e" /></linearGradient><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0.28" /></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc07a" /><stop offset="0.5" stopColor={OR} /><stop offset="1" stopColor="#a83c22" /></linearGradient><linearGradient id="dm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6fff2" /><stop offset="1" stopColor="#3fa7a0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k)" />
        {ST.map(([x, y, s, p], i) => i % 9 ? <circle key={i} cx={x} cy={y} r={s} fill={CR} opacity={0.55 + 0.4 * wave(t, 3, p)} /> : <path key={i} d="M0 -17L3 -3L17 0L3 3L0 17L-3 3L-17 0L-3 -3Z" fill={CR} transform={`translate(${x} ${y}) scale(${0.8 + 0.4 * wave(t, 2, p)})`} />)}
        {/* planet bergelang */}
        <g transform="translate(1560 250) rotate(-18)"><path d="M-220 0A220 52 0 0 1 220 0" stroke={CR} strokeWidth={13} fill="none" opacity={0.75} /><circle r={118} fill={OR} /><path d="M-114 -30Q0 6 114 -30M-116 20Q0 58 116 20" stroke="#c9512c" strokeWidth={17} fill="none" /><path d="M20 -116A118 118 0 0 1 20 116A150 150 0 0 0 20 -116Z" fill="#a83c22" opacity={0.6} /><path d="M-220 0A220 52 0 0 0 220 0" stroke={CR} strokeWidth={13} fill="none" /><g transform={`rotate(18)`}><circle cx={200 * Math.cos(TAU * t)} cy={-150 + 26 * Math.sin(TAU * t)} r={17} fill={CR} /></g></g>
        <path d={`M0 760L190 660L330 730L520 620L760 750L960 670L1180 760L1400 650L1620 740L1780 680L${W} 740V${H}H0Z`} fill={TL} /><path d={`M0 850Q480 770 960 845T${W} 840V${H}H0Z`} fill="#175a5e" />
        {/* ladang pelayan */}
        {SV.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-62} y={-150} width={124} height={250} rx={12} fill={DK} stroke={CR} strokeWidth={8} />{[0, 1, 2, 3].map((j) => <g key={j}><rect x={-44} y={-130 + j * 54} width={88} height={36} rx={6} fill="#23636b" /><circle cx={-28} cy={-112 + j * 54} r={8} fill={wave(t, 4 + ((i + j) % 3), i * 0.3 + j * 0.2) > 0 ? '#ffd35a' : OR} /><path d={`M-8 ${-112 + j * 54}H32`} stroke={CR} strokeWidth={6} strokeLinecap="round" /></g>)}</g>)}
        <path d={`M0 905Q500 850 1000 900T${W} 890V${H}H0Z`} fill="#0f434a" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 70} 890L${960 + (i - 6) * 330} ${H}`} stroke="#1f7a7c" strokeWidth={7} opacity={0.6} />)}
        {/* sinar */}
        <path d={`M${ux - 100} ${uy + 60}L${UX - 330} ${GY}A330 56 0 0 0 ${UX + 330} ${GY}L${ux + 100} ${uy + 60}Z`} fill="url(#bm)" /><ellipse cx={UX} cy={GY} rx={330} ry={56} fill="#ffe9a0" opacity={0.6 + 0.15 * wave(t, 4)} />
        {[0, 1, 2, 3, 4].map((i) => { const v = (t * 5 + i / 5) % 1, y = GY - v * (GY - uy - 70), q = 330 - 228 * v, x = UX + (ux - UX) * v; return <path key={i} d={`M${x - q} ${y}A${q} ${q * 0.17} 0 0 0 ${x + q} ${y}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.65 * Math.sin(Math.PI * v)} />; })}
        {FO.map((f, i) => { const v = (t + f.p) % 1, e = v ** 1.25, y = GY - 16 - e * (GY - uy - 80), q = 300 - 215 * e, x = UX + (ux - UX) * e + f.x * q * 0.75 * Math.cos(TAU * (v * 2 + f.p)), s = f.s * Math.min(1, v * 9) * (v > 0.86 ? Math.max(0, (1 - v) / 0.14) : 1) * (1 - 0.35 * e); return <g key={i} transform={`translate(${x} ${y}) rotate(${(v < 0.08 ? 0 : (v - 0.08) * 420 * f.d)}) scale(${s})`}><path d="M-62 -46H-18L-4 -30H62V46H-62Z" fill={['#c9512c', TL, '#c98a1f'][f.c]} stroke={DK} strokeWidth={7} strokeLinejoin="round" /><rect x={-46} y={-26} width={90} height={50} fill={CR} stroke={DK} strokeWidth={5} /><path d="M-62 -10H62V46H-62Z" fill={[OR, '#3fa7a0', '#ffd35a'][f.c]} stroke={DK} strokeWidth={7} strokeLinejoin="round" /><path d="M-40 14H10" stroke={DK} strokeWidth={6} strokeLinecap="round" /></g>; })}
        {/* piring terbang */}
        <g transform={`translate(${ux} ${uy}) rotate(${tilt})`} stroke={DK} strokeWidth={8} strokeLinejoin="round"><path d="M-128 -36C-128 -176 128 -176 128 -36Z" fill="url(#dm)" />
          <g transform="translate(0 -72)"><path d="M-14 -34L-30 -58M14 -34L30 -58M-30 -4L-56 -14M30 -4L56 -14M-30 18L-54 26M30 18L54 26" fill="none" strokeWidth={6} strokeLinecap="round" /><ellipse cy={6} rx={34} ry={40} fill="#c9302c" strokeWidth={6} /><path d="M-32 -8H32M0 -8V44" fill="none" strokeWidth={5} /><circle cx={-12} cy={-19} r={6} fill={CR} stroke="none" /><circle cx={12} cy={-19} r={6} fill={CR} stroke="none" /></g>
          <path d="M-96 -70C-84 -112 -52 -132 -22 -138" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-290 14C-220 -52 220 -52 290 14C220 78 -220 78 -290 14Z" fill="url(#hl)" /><path d="M-118 54C-90 84 90 84 118 54" fill={CR} /><path d="M-226 -4C-140 -36 140 -36 226 -4" fill="none" stroke="#ffe0b0" strokeWidth={7} strokeLinecap="round" />
          {Array.from({length: 9}, (_, i) => { const x = (i - 4) * 58, on = Math.max(0, wave(t, 5, -i / 9)); return <circle key={i} cx={x} cy={26 - (x * x) / 6400} r={14} fill={on > 0.3 ? '#fff3b8' : '#ffb04a'} strokeWidth={5} />; })}</g>
        <rect x={16} y={16} width={W - 32} height={H - 32} rx={26} fill="none" stroke={CR} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
