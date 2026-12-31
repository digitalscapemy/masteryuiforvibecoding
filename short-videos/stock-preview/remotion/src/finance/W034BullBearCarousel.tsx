import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Karnival malam: karusel dengan lembu jantan dan beruang bergilir naik turun sambil berputar. */
const CX = 1230, r = mulberry32(6), RX = 430, RY = 74;
const ST = Array.from({length: 80}, () => ({x: r() * W, y: r() * 700, s: 1 + r() * 2.6, p: r()}));
const Bull: React.FC = () => <g><path d="M-92 -20Q-126 -14 -120 34" stroke="#6b2a16" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-70 26L-86 74L-62 98M-40 34L-44 104M46 34L62 78L92 74M70 20L104 48L124 34" stroke="#a5522a" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M-100 0Q-96 -52 -30 -50Q20 -84 70 -58Q104 -36 92 10Q60 48 0 40Q-84 52 -100 0Z" fill="#c46a34" /><path d="M60 -56Q100 -92 134 -66L160 -28Q156 -6 128 -8Q98 0 82 -14Z" fill="#c46a34" /><path d="M128 -10Q156 -4 162 -30L144 -44Q124 -30 128 -10Z" fill="#f0c8a0" /><path d="M98 -76Q84 -118 116 -128Q104 -100 120 -80ZM128 -72Q138 -112 168 -108Q146 -92 146 -66Z" fill="#fff3d9" /><circle cx={126} cy={-50} r={6} fill="#2b120a" /></g>;
const Bear: React.FC = () => <g><path d="M-72 26L-88 80L-60 92M-38 34L-40 104M44 34L56 84L88 82M72 14L108 40L126 24" stroke="#4e3a56" strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M-104 4Q-102 -62 -30 -62Q30 -74 74 -46Q106 -22 88 22Q50 52 -10 44Q-96 52 -104 4Z" fill="#6f5478" /><circle cx={104} cy={-104} r={16} fill="#6f5478" /><circle cx={142} cy={-98} r={15} fill="#6f5478" /><circle cx={118} cy={-64} r={45} fill="#6f5478" /><ellipse cx={148} cy={-52} rx={26} ry={19} fill="#d9bfcb" /><circle cx={165} cy={-59} r={7} fill="#2a1a30" /><circle cx={126} cy={-76} r={6} fill="#2a1a30" /></g>;
export const W034BullBearCarousel: React.FC = () => {
  const t = useT(), N = 8;
  const M = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU + t * TAU, z = Math.cos(a), x = Math.sin(a); return {i, z, x, bob: 34 * wave(t, 4, i / 4 + 0.12 * (i % 2))}; }).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1c1640 0%, #3a2461 45%, #7c3a6b 80%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w34g"><stop offset="0" stopColor="#ffd98a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          <radialGradient id="w34b"><stop offset="0" stopColor="#fffbe2" /><stop offset=".35" stopColor="#ffdc84" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
          <linearGradient id="w34p" x1="0" x2="1"><stop offset="0" stopColor="#b57a22" /><stop offset=".4" stopColor="#ffe9a6" /><stop offset="1" stopColor="#a86d1b" /></linearGradient>
          <linearGradient id="w34d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1640" stopOpacity="0" /><stop offset="1" stopColor="#1c1640" stopOpacity=".55" /></linearGradient>
        </defs>
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#ffeecb" opacity={0.45 + 0.35 * wave(t, 2, s.p)} />)}
        <path d="M0 900Q200 800 420 880T900 860T1920 870V1080H0Z" fill="#2a1c4a" />
        {[[110, 800, 120, '#c8465a'], [330, 830, 95, '#e2a33c'], [1770, 820, 110, '#c8465a']].map(([x, y, s, c]: any, i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.85}><path d={`M${-s} 0L0 ${-s * 0.9}L${s} 0Z`} fill={c} /><path d={`M${-s * 0.35} 0L0 ${-s * 0.9}L${s * 0.35} 0Z`} fill="#fbe8c8" /><rect x={-s * 0.86} width={s * 1.72} height={130} fill={c} opacity={0.8} /><path d={`M0 ${-s * 0.9}v-34`} stroke="#fbe8c8" strokeWidth={4} /><path d={`M0 ${-s * 0.9 - 34}q20 ${6 + 5 * wave(t, 5, i * 0.3)} 40 8q-20 8 -40 14Z`} fill="#ffd66b" /></g>)}
        <path d="M-10 330Q300 470 700 300" fill="none" stroke="#120d2a" strokeWidth={5} />{Array.from({length: 11}, (_, i) => { const u = (i + 0.5) / 11, x = -10 * (1 - u) ** 2 + 600 * u * (1 - u) + 700 * u * u, y = 330 * (1 - u) ** 2 + 940 * u * (1 - u) + 300 * u * u, b = 0.5 + 0.5 * wave(t, 5, -i / 5); return <g key={i} transform={`translate(${x} ${y + 12})`}><circle r={34} fill="url(#w34b)" opacity={b} /><circle r={9} fill={['#ffd66b', '#ff8d7a', '#9be3d0'][i % 3]} /></g>; })}
        <circle cx={CX} cy={600} r={760} fill="url(#w34g)" opacity={0.8 + 0.1 * wave(t, 2)} />
        <ellipse cx={CX} cy={975} rx={590} ry={92} fill="#140f2c" opacity={0.6} /><path d={`M${CX - 540} 890V936A540 84 0 0 0 ${CX + 540} 936V890Z`} fill="#8e2436" /><ellipse cx={CX} cy={890} rx={540} ry={84} fill="#f4d9a8" /><ellipse cx={CX} cy={890} rx={500} ry={74} fill="#d9a866" />
        {Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU + t * TAU, z = Math.cos(a); return z > 0 ? <circle key={i} cx={CX + 541 * Math.sin(a)} cy={914 + 84 * z} r={11} fill="#ffd66b" opacity={0.6 + 0.4 * wave(t, 6, i / 2)} /> : null; })}
        <rect x={CX - 100} y={330} width={200} height={560} fill="#7b2b4a" />{Array.from({length: 7}, (_, i) => { const u = ((i / 7 + t * 2) % 1), x = CX - 100 * Math.cos(u * Math.PI), w = 34 * Math.sin(u * Math.PI); return <path key={i} d={`M${x} 370L${x + w / 2} 620L${x} 870L${x - w / 2} 620Z`} fill="#ffd66b" />; })}
        {M.map((m) => { const s = 0.78 + 0.24 * m.z, x = CX + RX * m.x, y = 700 + RY * m.z + m.bob * s, dir = m.z > 0 ? 1 : -1, sq = Math.max(0.3, Math.abs(m.z)) * dir; return <g key={m.i}>
          <rect x={x - 8 * s} y={318 + 60 * m.z} width={16 * s} height={572 + (RY - 60) * m.z + 6} fill="url(#w34p)" /><g transform={`translate(${x} ${y}) scale(${s * 1.12 * sq} ${s * 1.12})`}>{m.i % 2 ? <Bear /> : <Bull />}<path d="M-34 -60Q0 -44 34 -62L26 -6Q0 8 -30 -4Z" fill={m.i % 4 < 2 ? '#e2475a' : '#2f9c95'} stroke="#ffd66b" strokeWidth={6} /></g></g>; })}
        <path d={`M${CX - 590} 350A590 96 0 0 0 ${CX + 590} 350L${CX + 560} 296H${CX - 560}Z`} fill="#8e2436" />
        {Array.from({length: 20}, (_, i) => { const a0 = (i / 20) * TAU + t * TAU, a1 = ((i + 1) / 20) * TAU + t * TAU, z = Math.cos((a0 + a1) / 2); if (z < -0.12) return null; const p = (a: number) => [CX + 590 * Math.sin(a), 300 + 92 * Math.cos(a)], [A, B] = [p(a0), p(a1)], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 84]; return <g key={i}><path d={`M${CX} 62L${A[0]} ${A[1]}L${B[0]} ${B[1]}Z`} fill={i % 2 ? '#fbe8c8' : '#d93a4c'} stroke={i % 2 ? '#fbe8c8' : '#d93a4c'} strokeWidth={2} /><path d={`M${A[0]} ${A[1]}V${A[1] + 34}Q${m[0]} ${m[1]} ${B[0]} ${B[1] + 34}V${B[1]}Z`} fill={i % 2 ? '#e2a33c' : '#fff3d9'} /><circle cx={A[0]} cy={A[1] + 4} r={26} fill="url(#w34b)" opacity={0.55 + 0.45 * wave(t, 5, i / 2)} /></g>; })}
        <circle cx={CX} cy={56} r={22} fill="url(#w34p)" /><path d={`M${CX} 40V-10`} stroke="#ffd66b" strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
