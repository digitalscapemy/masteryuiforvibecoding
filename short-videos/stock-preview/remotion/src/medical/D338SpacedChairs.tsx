import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Top-down: kerusi ruang menunggu pada lantai terazo, cincin jarak mengembang bertemu di tengah tanpa bertindih; bayang bergerak. */
const r = mulberry32(338);
const CH = [[820, 200], [1200, 200], [1580, 200], [1010, 540], [1390, 540], [1770, 540], [820, 880], [1200, 880], [1580, 880]].map(([x, y], i) => ({x, y, a: [180, 180, 180, 90, 0, -90, 0, 0, 0][i], c: ['#c8553d', '#e8a04c', '#2f6f6b'][i % 3], d: ['#8f3727', '#b06f22', '#1c4a47'][i % 3], l: ['#e27a60', '#f7c27c', '#4c9a94'][i % 3], p: i / 9}));
const TZ = Array.from({length: 620}, () => { const n = 4 + Math.floor(r() * 3), s = 4 + r() * 15; return {x: r() * W, y: r() * H, a: r() * 360, c: ['#d98b6a', '#b9a58d', '#8fa79a', '#e3b873', '#a9655a', '#7f8b8f'][Math.floor(r() * 6)], d: 'M' + Array.from({length: n}, (_, k) => { const b = (k / n) * TAU, q = s * (0.6 + r() * 0.5); return `${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`; }).join('L') + 'Z'}; });

export const D338SpacedChairs: React.FC = () => {
  const t = useT(), sx = 34 + 26 * wave(t, 1), sy = 46 + 10 * wave(t, 1, 0.25);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="lt" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#c9a98a" stopOpacity="0.25" /></linearGradient></defs>
      <rect width={W} height={H} fill="#f3e9da" />{TZ.map((q, i) => <path key={i} d={q.d} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} fill={q.c} opacity={0.5} />)}
      <rect width={W} height={H} fill="url(#lt)" />
      {/* cahaya tingkap bergerak perlahan */}
      <g transform={`translate(${70 * wave(t, 1)} 0)`} fill="#fff" opacity={0.3}>{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 280} -20H${150 + i * 280}L${420 + i * 280} 1100H${210 + i * 280}Z`} />)}</g>
      {CH.map((c, i) => <g key={i}>{[0, 1, 2].map((k) => { const q = (t * 2 + k / 3 + c.p * 0) % 1; return <circle key={k} cx={c.x} cy={c.y} r={96 + 94 * q} fill="none" stroke={c.c} strokeWidth={9 * (1 - q) + 1.5} opacity={Math.min(1, q * 6) * (1 - q * 0.65)} />; })}<circle cx={c.x} cy={c.y} r={190} fill={c.c} opacity={0.07} /><circle cx={c.x} cy={c.y} r={190} fill="none" stroke={c.c} strokeWidth={5} strokeDasharray="20 19.8" strokeDashoffset={-t * 39.8 * 6} strokeLinecap="round" /></g>)}
      {/* tanda + di titik antara cincin */}
      {[[1010, 200], [1390, 200], [1200, 540], [1580, 540], [1010, 880], [1390, 880]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.18 * wave(t, 2, i * 0.16)})`}><circle r={24} fill="#fff" /><path d="M-11 0H11M0 -11V11" stroke="#2f6f6b" strokeWidth={8} strokeLinecap="round" /></g>)}
      {CH.map((c, i) => <g key={i}>
        <g transform={`translate(${c.x + sx} ${c.y + sy}) rotate(${c.a})`} opacity={0.3}><rect x={-64} y={-72} width={128} height={140} rx={34} fill="#4a2f22" /></g>
        <g transform={`translate(${c.x} ${c.y}) rotate(${c.a})`}>
          {[[-50, -52], [50, -52], [-50, 56], [50, 56]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={11} fill="#d8c3a4" stroke="#8a6b4a" strokeWidth={3} />)}
          <rect x={-60} y={-58} width={120} height={118} rx={30} fill={c.d} /><rect x={-58} y={-58} width={114} height={112} rx={28} fill={c.c} /><rect x={-42} y={-42} width={84} height={80} rx={22} fill={c.l} opacity={0.75} />
          <path d="M-62 34Q-62 74 -24 78Q0 82 24 78Q62 74 62 34L48 40Q46 58 22 60Q0 62 -22 60Q-46 58 -48 40Z" fill={c.d} /><path d="M-54 46Q-50 66 -22 69Q0 71 22 69" stroke={c.l} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g></g>)}
      {/* pasu tumbuhan sudut */}
      {[[380, 170, 1.05], [470, 930, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g transform={`translate(${sx * 1.4} ${sy * 1.4})`} opacity={0.24}>{Array.from({length: 9}, (_, k) => <path key={k} d="M0 0C-34 -50 -30 -120 0 -160C30 -120 34 -50 0 0Z" transform={`rotate(${k * 40})`} fill="#4a2f22" />)}</g><circle r={66} fill="#c8553d" /><circle r={54} fill="#5a3a2a" />{Array.from({length: 9}, (_, k) => <g key={k} transform={`rotate(${k * 40 + 5 * wave(t, 1, k * 0.11)})`}><path d="M0 0C-34 -50 -30 -120 0 -160C30 -120 34 -50 0 0Z" fill={k % 2 ? '#3f8f7f' : '#2f6f6b'} /><path d="M0 -12V-140" stroke="#8fd0be" strokeWidth={4} opacity={0.6} /></g>)}</g>)}
    </svg>
  );
};
