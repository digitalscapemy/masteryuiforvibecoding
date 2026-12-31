import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kartun kanak-kanak: kapal selam kapsul merah kuning belayar dalam salur darah, sel darah melintas, lampu sorot dan kipas berputar. */
const r = mulberry32(284);
const CEL = Array.from({length: 30}, (_, i) => ({y: 240 + r() * 620, p: (i * 0.618) % 1, s: 0.45 + r() * 0.9, a: r() * 360, k: r() > 0.86 ? 1 : 0, w: r()})).sort((a, b) => a.s - b.s);
const PLT = Array.from({length: 26}, () => ({y: 220 + r() * 640, p: r(), s: 6 + r() * 9}));
export const D284CapsuleSubmarine: React.FC = () => {
  const t = useT(), SX = 930 + wave(t, 1) * 60, SY = 560 + wave(t, 2) * 22, ro = wave(t, 2, 0.2) * 3;
  const wall = (y: number, dir: number, sp: number, amp: number, L: number) => {let d = `M-60 ${dir < 0 ? -60 : 1140}V${y}`; for (let i = 0; i <= 50; i++) {const x = -60 + i * 42; d += `L${x} ${(y + dir * Math.abs(Math.sin(((x / L) + t * sp) * Math.PI)) * -amp + Math.sin(TAU * (x / 1920 - t)) * 8).toFixed(1)}`;} return d + `V${dir < 0 ? -60 : 1140}Z`;};
  const cell = (c: (typeof CEL)[0], i: number) => {const x = 2060 - ((c.p + t * (c.s > 1 ? 2 : 1)) % 1) * 2220, y = c.y + wave(t, 2, c.w) * 18; return c.k ? <g key={i} transform={`translate(${x} ${y}) scale(${c.s}) rotate(${wave(t, 1, c.w) * 20})`}>{Array.from({length: 12}, (_, k) => <circle key={k} cx={Math.cos((k / 12) * TAU) * 66} cy={Math.sin((k / 12) * TAU) * 66} r={20} fill="#fff" />)}<circle r={72} fill="#f3f0ff" /><path d="M-30 -18C-10 -44 34 -34 36 -4C38 24 0 38 -14 20C-24 6 -44 6 -30 -18Z" fill="#a58be0" /></g> : <g key={i} transform={`translate(${x} ${y}) rotate(${c.a + wave(t, 1, c.w) * 40}) scale(${c.s} ${c.s * 0.74})`}><circle r={62} fill="#a81e35" /><circle r={58} cy={-4} fill="#f0525c" /><circle r={30} fill="#c42e42" /><path d="M-40 -26A48 48 0 0 1 4 -48" stroke="#ffb0a8" strokeWidth={10} fill="none" strokeLinecap="round" /></g>;};
  return (
    <AbsoluteFill style={{background: '#ff9a8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9465a" /><stop offset="0.5" stopColor="#ff9d8d" /><stop offset="1" stopColor="#d9465a" /></linearGradient>
          <linearGradient id="be" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6c4" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6c4" stopOpacity="0" /></linearGradient>
          <linearGradient id="re" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6b6b" /><stop offset="1" stopColor="#c21f3c" /></linearGradient><linearGradient id="ye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe071" /><stop offset="1" stopColor="#f0a01c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M-100 ${240 + i * 76}C300 ${220 + i * 76} 900 ${270 + i * 76} 2020 ${236 + i * 76}`} stroke="#fff" strokeWidth={7} strokeDasharray="120 200 40 160" strokeDashoffset={t * 520 * (1 + (i % 2))} opacity={0.17} fill="none" strokeLinecap="round" />)}
        {CEL.filter((c) => c.s < 0.85).map(cell)}
        {PLT.map((p, i) => {const x = 2000 - ((p.p + t * 2) % 1) * 2100; return <circle key={i} cx={x} cy={p.y + wave(t, 2, p.p) * 14} r={p.s} fill="#ffe3b8" opacity={0.8} />;})}
        {/* kapal selam */}
        <g transform={`translate(${SX} ${SY}) rotate(${ro})`}>
          <path d="M300 -30L980 -210V230L300 50Z" fill="url(#be)" opacity={0.75 + 0.15 * wave(t, 5)} />
          {/* buih ekor */}
          {Array.from({length: 16}, (_, i) => {const u = (t * 5 + i / 16) % 1; return <circle key={i} cx={-330 - u * 330} cy={wave(t, 3, i * 0.37) * 40 * u + (i % 3 - 1) * 22} r={(8 + (i % 4) * 6) * Math.sin(u * Math.PI)} fill="#fff" opacity={0.75} />;})}
          {/* kipas */}
          <rect x={-330} y={-15} width={70} height={30} rx={8} fill="#5b3a8c" />{[0, 1, 2].map((k) => {const a = t * TAU * 8 + k * 2.094, h = Math.sin(a) * 96; return <path key={k} d={`M-326 0C-346 ${h * 0.4} -344 ${h} -322 ${h}C-304 ${h} -306 ${h * 0.4} -318 0Z`} fill={Math.cos(a) > 0 ? '#ffd23f' : '#d99a10'} stroke="#5b3a8c" strokeWidth={6} />;})}<circle cx={-324} r={16} fill="#5b3a8c" />
          {/* sirip */}
          <path d="M-250 -96L-300 -190H-210L-150 -120Z" fill="#c21f3c" stroke="#5b3a8c" strokeWidth={9} strokeLinejoin="round" /><path d={`M-90 118L-160 ${206 + wave(t, 3) * 8}H-20L40 122Z`} fill="#f0a01c" stroke="#5b3a8c" strokeWidth={9} strokeLinejoin="round" />
          {/* menara & periskop */}
          <path d="M-70 -126L-50 -214H60L84 -126Z" fill="#ff6b6b" stroke="#5b3a8c" strokeWidth={9} strokeLinejoin="round" /><g transform={`rotate(${wave(t, 2) * 4} 0 -210)`}><path d="M6 -210V-300H52" stroke="#5b3a8c" strokeWidth={30} fill="none" strokeLinejoin="round" /><path d="M6 -210V-300H52" stroke="#ffd23f" strokeWidth={15} fill="none" strokeLinejoin="round" /><circle cx={58} cy={-300} r={20} fill="#8fe3ff" stroke="#5b3a8c" strokeWidth={8} /></g>
          {/* badan kapsul */}
          <path d="M0 -140H-150A140 140 0 0 0 -150 140H0Z" fill="url(#re)" stroke="#5b3a8c" strokeWidth={11} /><path d="M0 -140H170A140 140 0 0 1 170 140H0Z" fill="url(#ye)" stroke="#5b3a8c" strokeWidth={11} /><rect x={-14} y={-146} width={28} height={292} rx={10} fill="#fff" stroke="#5b3a8c" strokeWidth={9} />
          <path d="M-190 -88C-110 -112 -60 -110 -36 -110M44 -110H160" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} />
          {[-166, -70].map((x, i) => <g key={x}><circle cx={x} cy={4} r={42} fill="#fff" stroke="#5b3a8c" strokeWidth={9} /><circle cx={x} cy={4} r={28} fill="#7fdcff" /><path d={`M${x - 15} ${-2}A20 20 0 0 1 ${x + 2} -17`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x + Math.cos(k * 1.571 + 0.785) * 35} cy={4 + Math.sin(k * 1.571 + 0.785) * 35} r={4} fill="#5b3a8c" opacity={i ? 1 : 1} />)}</g>)}
          <path d="M86 -58H190A74 74 0 0 1 254 6H86Z" fill="#fff" stroke="#5b3a8c" strokeWidth={9} strokeLinejoin="round" /><path d="M100 -46H188A62 62 0 0 1 238 -6H100Z" fill="#7fdcff" /><path d="M116 -34H170" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          <path d="M104 44h26v26h26v26h-26v26h-26v-26h-26v-26h26Z" fill="#2fb98a" stroke="#5b3a8c" strokeWidth={7} strokeLinejoin="round" transform="translate(20 -26) scale(0.86)" /><circle cx={296} cy={30} r={22} fill="#fff6c4" stroke="#5b3a8c" strokeWidth={9} />
        </g>
        {CEL.filter((c) => c.s >= 0.85).map(cell)}
        {/* dinding */}
        {[[214, -1, 1, 46, 320, '#b32c49'], [170, -1, 2, 40, 320, '#ec6a72'], [900, 1, 1, 46, 320, '#b32c49'], [946, 1, 2, 40, 320, '#ec6a72']].map(([y, d, sp, am, L, c], i) => <path key={i} d={wall(y as number, d as number, (sp as number) * 6, am as number, L as number)} fill={c as string} />)}
        {Array.from({length: 26}, (_, i) => {const x = 2000 - ((i / 26 + t) % 1) * 2100; return <g key={i}><ellipse cx={x} cy={64 + (i % 3) * 26} rx={28} ry={12} fill="#ff9d9a" opacity={0.7} /><ellipse cx={x + 40} cy={1010 + (i % 3) * 22} rx={28} ry={12} fill="#ff9d9a" opacity={0.7} /></g>;})}
      </svg>
    </AbsoluteFill>
  );
};
