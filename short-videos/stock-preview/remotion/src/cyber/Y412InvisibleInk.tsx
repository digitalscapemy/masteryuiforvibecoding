import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: berus basah menyapu surat kosong, rajah tersembunyi muncul di belakang berus lalu pudar. */
const L = 2620, r0 = mulberry32(19);
const NODE = [[980, 300], [1190, 210], [1420, 330], [1640, 220], [1080, 520], [1310, 540], [1560, 480], [1750, 560], [960, 760], [1200, 800], [1450, 730], [1680, 800], [1330, 930], [1040, 960]];
const EDGE = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [2, 6], [6, 3], [6, 7], [4, 8], [8, 9], [9, 5], [9, 10], [10, 6], [10, 11], [11, 7], [9, 12], [12, 10], [8, 13], [13, 12]];
const BLOT = Array.from({length: 34}, (_, i) => ({x: NODE[i % 14][0] + (r0() - 0.5) * 150, y: NODE[i % 14][1] + (r0() - 0.5) * 130, r: 50 + r0() * 95, c: ['b1', 'b2', 'b3'][Math.floor(r0() * 3)], p: r0()}));
const wob = (x: number, y: number, r: number, s: number) => { const k = mulberry32(s), o = Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU, q = r * (0.86 + k() * 0.3); return [x + q * Math.cos(a), y + q * Math.sin(a)]; }); let d = ''; o.forEach((p, i) => { const n = o[(i + 1) % 12], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; d += i ? `Q${p[0]} ${p[1]} ${m[0]} ${m[1]}` : `M${m[0]} ${m[1]}`; }); const p = o[0], n = o[1]; return d + `Q${p[0]} ${p[1]} ${(p[0] + n[0]) / 2} ${(p[1] + n[1]) / 2}Z`; };
const FIB = Array.from({length: 120}, () => ({x: r0() * W, y: r0() * H, l: 10 + r0() * 34, a: r0() * 180}));
export const Y412InvisibleInk: React.FC = () => {
  const t = (useT() + 0.72) % 1, bx = -300 + L * t, by = 560 + 250 * wave(t, 5), ang = 26 + 16 * wave(t, 5, 0.2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f6f0e2'}}>
      <defs>
        <linearGradient id="rv" gradientUnits="userSpaceOnUse" x1={bx - L} y1="0" x2={bx} y2="60" spreadMethod="repeat"><stop offset="0" stopColor="#000" /><stop offset="0.12" stopColor="#000" /><stop offset="0.5" stopColor="#ddd" /><stop offset="0.72" stopColor="#fff" /><stop offset="0.985" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#rv)" /></mask>
        <linearGradient id="wet" gradientUnits="userSpaceOnUse" x1={bx - 620} y1="0" x2={bx} y2="0"><stop offset="0" stopColor="#7fa79a" stopOpacity="0" /><stop offset="0.8" stopColor="#7fa79a" stopOpacity="0.26" /><stop offset="0.98" stopColor="#4d7f8c" stopOpacity="0.36" /><stop offset="1" stopColor="#4d7f8c" stopOpacity="0" /></linearGradient>
        {[['b1', '#3d4fa8'], ['b2', '#6f9c86'], ['b3', '#8b5aa8']].map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity="0.1" /><stop offset="0.7" stopColor={c} stopOpacity="0.24" /><stop offset="0.93" stopColor={c} stopOpacity="0.42" /><stop offset="1" stopColor={c} stopOpacity="0.1" /></radialGradient>)}
        <radialGradient id="pp" cx="0.4" cy="0.4" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.7" stopColor="#f3ead6" /><stop offset="1" stopColor="#dccdb0" /></radialGradient>
        <linearGradient id="hn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0a35c" /><stop offset="0.45" stopColor="#c86a2c" /><stop offset="1" stopColor="#7c3a16" /></linearGradient>
        <linearGradient id="fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f4f0e6" /><stop offset="0.5" stopColor="#b8b3a6" /><stop offset="1" stopColor="#77736a" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#pp)" />
      {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} ${f.l / 4} ${f.l} 0`} stroke="#c8b792" strokeWidth={1.6} opacity={0.4} fill="none" transform={`rotate(${f.a} ${f.x} ${f.y})`} />)}
      <path d="M640 -10C648 300 632 700 642 1090M0 540C500 548 1300 532 1920 542M1280 -10C1272 300 1288 760 1280 1090" stroke="#cbb994" strokeWidth={5} opacity={0.4} fill="none" /><path d="M646 -10C654 300 638 700 648 1090M0 546C500 554 1300 538 1920 548M1286 -10C1278 300 1294 760 1286 1090" stroke="#fff" strokeWidth={4} opacity={0.7} fill="none" />
      {/* tulisan biasa sebagai garis pudar */}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M120 ${170 + i * 58}q60 -9 ${[150, 170, 130, 190][i % 4]} 0t${[190, 120, 210, 90][i % 4]} -3`} stroke="#a79a86" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.26} />)}
      <rect width={W} height={H} fill="url(#wet)" />
      <g mask="url(#m)">
        {BLOT.map((b, i) => <path key={i} d={wob(b.x, b.y, b.r, i + 3)} fill={`url(#${b.c})`} />)}
        {EDGE.map(([a, b], i) => { const p = NODE[a], q = NODE[b], m = [(p[0] + q[0]) / 2, p[1]]; return <g key={i} fill="none" strokeLinejoin="round"><path d={`M${p[0]} ${p[1]}L${m[0]} ${m[1]}L${m[0]} ${q[1]}L${q[0]} ${q[1]}`} stroke="#27357e" strokeWidth={9} opacity={0.75} strokeLinecap="round" /><path d={`M${p[0]} ${p[1] - 2}L${m[0]} ${m[1] - 2}L${m[0]} ${q[1]}`} stroke="#8f9ce0" strokeWidth={2.5} opacity={0.6} /><circle cx={m[0]} cy={q[1]} r={8} fill="#27357e" opacity={0.7} /></g>; })}
        {NODE.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 3, i * 0.17)})`}><path d={wob(0, 0, 44, i + 60)} fill="#fbf5e6" /><path d={wob(0, 0, 40, i + 60)} fill={['#5a6cc4', '#7fb09a', '#a176c0'][i % 3]} opacity={0.62} stroke="#27357e" strokeWidth={5} />
          {i % 4 === 0 && <path d="M-14 -12H14V12H-14ZM-14 0H14" stroke="#fffaf0" strokeWidth={6} fill="none" />}{i % 4 === 1 && <circle r={13} stroke="#fffaf0" strokeWidth={7} fill="none" />}{i % 4 === 2 && <path d="M4 -20L-12 4H0L-4 20L13 -5H1Z" fill="#fffaf0" />}{i % 4 === 3 && <path d="M0 -17L16 13H-16Z" stroke="#fffaf0" strokeWidth={6} fill="none" strokeLinejoin="round" />}</g>)}
      </g>
      {/* titisan */}
      {[0, 1, 2, 3, 4, 5].map((i) => { const x = bx - 60 - i * 90, y = 560 + 250 * wave(t, 5, -i * 0.17) + 60; return <ellipse key={i} cx={x} cy={y} rx={16 - i * 1.6} ry={13 - i * 1.4} fill="#4d7f8c" opacity={0.34 - i * 0.05} />; })}
      <g transform={`translate(${bx} ${by}) rotate(${ang})`}>
        <path d="M-34 -120C-46 -60 -34 -18 4 26C34 -24 44 -66 32 -120Z" fill="#5b4a3c" opacity={0.22} transform="translate(26 26)" /><rect x={-19} y={-640} width={38} height={470} rx={19} fill="#5b4a3c" opacity={0.16} transform="translate(34 40)" />
        <path d="M-34 -120C-46 -60 -34 -18 4 26C34 -24 44 -66 32 -120Z" fill="#4a5f8a" /><path d="M-24 -118C-30 -64 -22 -30 0 6M-6 -118C-8 -70 -4 -40 4 4M16 -118C18 -76 14 -44 8 -4" stroke="#8fa6cf" strokeWidth={4} fill="none" opacity={0.7} />
        <path d="M-37 -196L-34 -116H33L36 -196Z" fill="url(#fr)" /><path d="M-36 -176H35M-35 -136H34" stroke="#5f5b52" strokeWidth={4} /><path d="M-36 -194C-30 -330 -20 -520 -9 -700C-4 -720 8 -720 12 -700C22 -520 32 -330 36 -194Z" fill="url(#hn)" /><path d="M-18 -220C-14 -360 -8 -520 -2 -670" stroke="#ffd7a6" strokeWidth={6} fill="none" opacity={0.7} />
      </g>
    </svg>
  );
};
