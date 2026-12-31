import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Prisma memecahkan satu sinar identiti kepada tujuh; setiap sinar berakhir pada token geometri unik. */
const COL = ['#ff4d5e', '#ff9440', '#ffd84a', '#5fe07a', '#3fd0e8', '#5a7dff', '#b768ff'], PX = 700, PY = 560;
const TOK = [<path key="0" d="M0 -34L32 20H-32Z" />, <rect key="1" x={-26} y={-26} width={52} height={52} rx={8} />, <circle key="2" r={29} />, <path key="3" d="M0 -34L32 -10L20 28H-20L-32 -10Z" />, <path key="4" d="M-30 -10H-10V-30H10V-10H30V10H10V30H-10V10H-30Z" />, <path key="5" d="M0 -36L30 0L0 36L-30 0Z" />, <path key="6" d="M0 -34L29 -17V17L0 34L-29 17V-17Z" />];
export const Y457IdentityPrism: React.FC = () => {
  const t = useT(), ex = PX + 92, ey = PY - 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#07080c'}}>
      <defs>
        <radialGradient id="bg" cx="0.4" cy="0.5" r="0.85"><stop offset="0" stopColor="#4a5fb0" /><stop offset="0.5" stopColor="#27346f" /><stop offset="1" stopColor="#121a40" /></radialGradient>
        <linearGradient id="wh" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={PX} y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" /></linearGradient>
        {COL.map((c, i) => <linearGradient key={i} id={`r${i}`} gradientUnits="userSpaceOnUse" x1={ex} y1="0" x2="1640" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.12" stopColor={c} stopOpacity="0.9" /><stop offset="1" stopColor={c} stopOpacity="0.5" /></linearGradient>)}
        {COL.map((c, i) => <radialGradient key={i} id={`g${i}`}><stop offset="0" stopColor={c} stopOpacity="0.6" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
        <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.45" stopColor="#9fb4e0" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.32" /></linearGradient>
        <linearGradient id="p2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#4f5f8f" stopOpacity="0.35" /></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c3a7c" /><stop offset="1" stopColor="#10173a" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect y={852} width={W} height={228} fill="url(#fl)" /><path d="M0 852H1920" stroke="#9fb0ee" strokeWidth={2} opacity={0.6} />
      {/* sinar masuk + token putih mengalir */}
      <path d={`M-20 ${PY + 190}L${PX - 78} ${PY + 28}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={62} /><path d={`M-20 ${PY + 190}L${PX - 78} ${PY + 28}`} stroke="url(#wh)" strokeWidth={22} />
      {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1, x = -20 + (PX - 58) * u, y = PY + 190 - 162 * u; return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(1, u * 6, (1 - u) * 8)}><circle r={36} fill="#1f2b62" stroke="#fff" strokeWidth={6} /><circle r={11} fill="#fff" /><path d="M-20 0A20 20 0 0 1 20 0M-20 6A20 20 0 0 0 20 6" stroke="#fff" strokeWidth={5} fill="none" /></g>; })}
      {/* spektrum */}
      {COL.map((c, i) => { const a = -0.42 + i * 0.128 + 0.012 * wave(t, 1, i * 0.12), L = 880, tx = ex + L * Math.cos(a), ty = ey + L * Math.sin(a), nx = -Math.sin(a), ny = Math.cos(a), w = 24; return <g key={i}><path d={`M${ex} ${ey}L${tx + nx * w * 2.1} ${ty + ny * w * 2.1}L${tx - nx * w * 2.1} ${ty - ny * w * 2.1}Z`} fill={c} opacity={0.13} /><path d={`M${ex} ${ey}L${tx + nx * w} ${ty + ny * w}L${tx - nx * w} ${ty - ny * w}Z`} fill={`url(#r${i})`} />
        {[0, 1, 2].map((k) => { const u = (t * 2 + i / 7 + k / 3) % 1; return <circle key={k} cx={ex + (tx - ex) * u} cy={ey + (ty - ey) * u} r={3 + 8 * u} fill="#fff" opacity={Math.sin(Math.PI * u) * 0.95} />; })}
        <circle cx={tx} cy={ty} r={130} fill={`url(#g${i})`} opacity={0.75 + 0.25 * wave(t, 2, i / 7)} /><g transform={`translate(${tx} ${ty}) rotate(${(i % 2 ? -1 : 1) * 360 * t * (i === 2 ? 0 : 1)}) scale(${1.12 + 0.12 * wave(t, 2, i / 7)})`}><g fill="#151d47" stroke={c} strokeWidth={8} strokeLinejoin="round">{TOK[i]}</g><circle r={8} fill="#fff" /></g></g>; })}
      {/* prisma */}
      <ellipse cx={PX + 10} cy={870} rx={300} ry={26} fill="#000" opacity={0.7} />{COL.map((c, i) => <path key={i} d={`M${PX + 150 + i * 34} 872l${240 + i * 60} ${26 + i * 9}`} stroke={c} strokeWidth={9} opacity={0.2 + 0.06 * wave(t, 2, i / 7)} strokeLinecap="round" />)}
      <path d={`M${PX - 78} ${PY + 28}L${ex} ${ey}`} stroke="#fff" strokeWidth={16} opacity={0.6} />
      <path d={`M${PX} ${PY - 330}L${PX + 70} ${PY - 356}L${PX + 350} ${PY + 254}L${PX + 270} ${PY + 296}Z`} fill="url(#p2)" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${PX} ${PY - 330}L${PX + 270} ${PY + 296}H${PX - 270}Z`} fill="url(#p1)" stroke="#fff" strokeOpacity={0.9} strokeWidth={5} strokeLinejoin="round" /><path d={`M${PX - 6} ${PY - 266}L${PX - 206} ${PY + 228}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.42} /><path d={`M${PX - 190} ${PY + 262}H${PX + 170}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.28} />
      <circle cx={ex} cy={ey} r={70 + 8 * wave(t, 4)} fill="#fff" opacity={0.14} /><circle cx={PX - 78} cy={PY + 28} r={46 + 6 * wave(t, 4)} fill="#fff" opacity={0.16} />
      {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 149) % 840} r={1.4 + (i % 3) * 0.7} fill="#cfd8ff" opacity={0.2 + 0.2 * wave(t, 1 + (i % 3), i * 0.17)} />)}
    </svg>
  );
};
