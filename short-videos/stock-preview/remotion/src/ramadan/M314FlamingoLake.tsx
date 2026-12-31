import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Flamingo di tasik garam merah jambu, kepala mencelup bergilir, pantulan beriak. */
const WL = 790;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Bird: React.FC<{t: number; ph: number; c: [string, string, string]; id: string}> = ({t, ph, c, id}) => {
  const q = 0.5 - 0.5 * Math.cos(TAU * (t + ph)), k = Math.min(1, Math.max(0, (q - 0.15) / 0.7)), d = k * k * (3 - 2 * k), nib = d > 0.98 ? 0 : 0;
  const hx = mix(188, 206, d), hy = mix(-560, -46, d) + wave(t, 6, ph) * 5 * d + nib, ha = mix(8, 74, d);
  const c1x = mix(230, 250, d), c1y = mix(-340, -430, d), c2x = mix(40, 240, d), c2y = mix(-560, -230, d);
  return (
    <g>
      {/* kaki */}
      <path d="M6 -250L14 -128L-2 10" stroke={c[2]} strokeWidth={11} fill="none" strokeLinejoin="round" /><circle cx={14} cy={-128} r={11} fill={c[2]} />
      <path d={`M-34 -250L-48 -150L${-30 + wave(t, 1, ph) * 3} 10`} stroke={c[2]} strokeWidth={11} fill="none" opacity={0.8} strokeLinejoin="round" /><circle cx={-48} cy={-150} r={10} fill={c[2]} />
      {/* leher */}
      <path d={`M88 -318C${c1x} ${c1y} ${c2x} ${c2y} ${hx} ${hy}`} stroke={`url(#n${id})`} strokeWidth={33} fill="none" strokeLinecap="round" /><path d={`M96 -326C${c1x + 6} ${c1y} ${c2x + 6} ${c2y} ${hx} ${hy - 6}`} stroke="#ffe3e2" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* badan */}
      <path d="M-190 -236C-150 -262 -120 -350 0 -378C76 -394 130 -350 120 -300C108 -236 40 -210 -40 -216C-90 -220 -140 -224 -190 -236Z" fill={`url(#b${id})`} />
      <path d={`M-176 -236C-120 -300 -60 -352 10 -350C60 -346 78 -312 50 -282C10 -242 -90 -232 -176 -236Z`} fill={c[1]} transform={`rotate(${wave(t, 2, ph) * 1.6} 40 -310)`} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-150 + i * 30} ${-244 - i * 6}Q${-90 + i * 26} ${-280 - i * 9} ${-40 + i * 22} ${-300 - i * 6}`} stroke={i % 2 ? c[2] : '#ffd9d9'} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
      <path d="M-190 -236L-226 -214L-170 -222L-206 -196L-140 -220Z" fill="#3f2340" />
      {/* kepala */}
      <g transform={`translate(${hx} ${hy}) rotate(${ha})`}><path d="M-18 -22C2 -36 34 -28 42 -6C44 14 20 24 -2 20C-20 16 -28 -8 -18 -22Z" fill={c[0]} /><path d="M36 -16C60 -14 78 4 72 34C70 50 58 58 52 50C54 34 48 24 30 18Z" fill="#ffeae0" /><path d="M74 20C76 42 64 62 50 56C54 42 54 32 48 26Z" fill="#2c1a30" /><circle cx={14} cy={-8} r={6} fill="#fff3c4" /><circle cx={15} cy={-8} r={3.4} fill="#2c1a30" /></g>
    </g>
  );
};
export const M314FlamingoLake: React.FC = () => {
  const t = useT();
  const birds: {x: number; y: number; s: number; ph: number; f?: boolean; c: [string, string, string]}[] = [
    {x: 690, y: 800, s: 0.62, ph: 0.65, c: ['#f7a6a8', '#f38f9a', '#cf6780'], f: true}, {x: 1690, y: 810, s: 0.7, ph: 0.35, f: true, c: ['#f7a6a8', '#f38f9a', '#cf6780']}, {x: 1210, y: 880, s: 1.16, ph: 0, c: ['#ff8f93', '#ff6f80', '#c94a68']}];
  const All: React.FC<{p: string}> = ({p}) => <>{birds.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.f ? -b.s : b.s} ${b.s})`}><Bird t={t} ph={b.ph} c={b.c} id={`${i % 3 === 2 ? 1 : 0}`} /></g>)}</>;
  return (
    <AbsoluteFill style={{background: '#ffd9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9dc" /><stop offset="0.6" stopColor="#ffcfc4" /><stop offset="1" stopColor="#ffb9b8" /></linearGradient>
          <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffbfc0" /><stop offset="0.4" stopColor="#f597ac" /><stop offset="1" stopColor="#cf6a93" /></linearGradient>
          {[['0', '#ffc3bf', '#f3909c'], ['1', '#ffb3b0', '#f2607a']].map(([i, a, b]) => <React.Fragment key={i}><radialGradient id={`b${i}`} cx="0.6" cy="0.2" r="0.9"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient><linearGradient id={`n${i}`} gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="240" y2="0"><stop offset="0" stopColor={b} /><stop offset="1" stopColor={a} /></linearGradient></React.Fragment>)}
          <clipPath id="wc"><rect y={WL - 8} width={W} height={400} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        <circle cx={430} cy={330} r={150} fill="#fff6ea" />
        {/* gunung + garam */}
        <path d="M0 690L190 600L330 650L520 560L700 660L900 610L1090 670L1330 580L1500 640L1690 570L1920 660V760H0Z" fill="#f2a9ae" /><path d="M520 560L560 640L700 660ZM1330 580L1370 650L1500 640ZM1690 570L1740 650L1920 660ZM190 600L220 650L330 650Z" fill="#dd8b9c" opacity={0.6} />
        <path d="M0 728Q500 706 1000 726T1920 720V800H0Z" fill="#fff3ec" />
        <rect y={742} width={W} height={H - 742} fill="url(#w)" />
        <ellipse cx={430} cy={905} rx={150} ry={130} fill="#fff6ea" opacity={0.35} />
        {/* pantulan */}
        {Array.from({length: 24}, (_, i) => { const y = 780 + i * 13; return <clipPath key={i} id={`r${i}`}><rect y={y} width={W} height={13.5} /></clipPath>; })}
        <defs><g id="ref">{birds.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.f ? -b.s : b.s} ${-b.s * 0.62})`}><Bird t={t} ph={b.ph} c={b.c} id={i === 2 ? '1' : '0'} /></g>)}</g></defs>
        <g opacity={0.42}>{Array.from({length: 24}, (_, i) => <g key={i} clipPath={`url(#r${i})`}><use href="#ref" x={wave(t, 2, -i * 0.13) * (3 + i * 0.7)} /></g>)}</g>
        {Array.from({length: 38}, (_, i) => { const y = 765 + (i * 37) % 310, x = (i * 271) % W, l = 60 + ((i * 53) % 150), o = 0.35 + 0.3 * wave(t, 2, i * 0.29); return <path key={i} d={`M${x + wave(t, 1, i * 0.17) * 24} ${y}q${l / 2} -7 ${l} 0q-${l / 2} 6 -${l} 0Z`} fill="#fff" opacity={o} />; })}
        <All p="m" />
        {/* riak kaki + paruh */}
        {birds.map((b, i) => [-10, 206 * (b.f ? -1 : 1)].map((dx, j) => [0, 0.5].map((h) => { const u = (2 * t + h + i * 0.2) % 1, q = 0.5 - 0.5 * Math.cos(TAU * (t + b.ph)), o = j ? Math.max(0, (q - 0.8) * 5) : 1; return <ellipse key={`${i}${j}${h}`} cx={b.x + dx * b.s} cy={b.y + 6} rx={(30 + u * 100) * b.s} ry={(8 + u * 22) * b.s} fill="none" stroke="#fff5f0" strokeWidth={4} opacity={(1 - u) * o * 0.9} />; })))}
        {[[80, 1020, 90], [330, 1060, 60], [1840, 1030, 110], [1560, 1065, 60]].map(([x, y, s], i) => <g key={i}><path d={`M${x - s} ${y + 10}L${x - s * 0.5} ${y - s * 0.3}L${x} ${y - s * 0.42}L${x + s * 0.7} ${y - s * 0.2}L${x + s} ${y + 10}Z`} fill="#fff3ec" /><path d={`M${x} ${y - s * 0.42}L${x + s * 0.7} ${y - s * 0.2}L${x + s} ${y + 10}H${x + s * 0.2}Z`} fill="#f3c4c9" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
