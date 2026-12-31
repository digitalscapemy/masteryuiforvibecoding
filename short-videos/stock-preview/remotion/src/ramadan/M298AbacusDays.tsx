import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Abakus isometrik tiga batang × sepuluh manik: tiga puluh manik menggelongsor satu demi satu, kemudian kembali serentak. */
const C30 = Math.cos(Math.PI / 6), S30 = 0.5, OX = 900, OY = 560;
const P = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * C30, OY + (x + y) * S30 - z];
const pl = (v: [number, number][]) => 'M' + v.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => <g><path d={pl([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} /><path d={pl([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} /><path d={pl([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} /></g>;
const WD: [string, string, string] = ['#ffdcaa', '#d99c5e', '#b8763c'];
const CL = [['#ffe1ea', '#ff8fae', '#b83a66'], ['#dcfff0', '#6fd6b0', '#23806a'], ['#fff6cc', '#ffcf5a', '#b87a14']];
const LEN = 820, BR = 33, N = 10;

export const M298AbacusDays: React.FC = () => {
  const t = useT();
  const q = (t / 0.82) * 31, back = ss((t - 0.88) / 0.11);
  const bead = (r: number, i: number) => { const id = r * N + i, m = ss((q - id) / 1.5) * (1 - back), a = -LEN / 2 + 44 + i * (BR * 2 - 5), b = LEN / 2 - 44 - (N - 1 - i) * (BR * 2 - 5); return {x: a + (b - a) * m, m, roll: ((b - a) * m) / BR}; };
  // manik kanan dahulu bergerak supaya tidak bertembung: indeks terbalik
  const rows = [0, 1, 2].map((r) => Array.from({length: N}, (_, i) => { const b = bead(r, N - 1 - i), a = -LEN / 2 + 44 + (N - 1 - i) * (BR * 2 - 5), e = LEN / 2 - 44 - i * (BR * 2 - 5); void b; const id = r * N + i, m = ss((q - id) / 1.5) * (1 - back); return {x: a + (e - a) * m, m, roll: ((e - a) * m) / BR}; }));
  const bob = wave(t, 1) * 6;
  return (
    <AbsoluteFill style={{background: '#d9c8f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efe4ff" /><stop offset="1" stopColor="#b8a0e6" /></linearGradient>
          {CL.map((c, i) => <radialGradient key={i} id={`b${i}`} cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor={c[0]} /><stop offset="0.45" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}
          <radialGradient id="mn" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#f2b845" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lantai berjubin isometrik */}
        {Array.from({length: 90}, (_, i) => { const a = (i % 10) - 5, b = Math.floor(i / 10) - 4, x = a * 220, y = b * 220; return <path key={i} d={pl([P(x + 6, y + 6, -60), P(x + 214, y + 6, -60), P(x + 214, y + 214, -60), P(x + 6, y + 214, -60)])} fill={(a + b) % 2 ? '#cbb6f0' : '#d8c7f7'} opacity={0.75} />; })}
        {/* bayang */}
        <path d={pl([P(-LEN / 2 - 10, -190, -60), P(LEN / 2 + 120, -190, -60), P(LEN / 2 + 120, 330, -60), P(-LEN / 2 - 10, 330, -60)])} fill="#5a3f94" opacity={0.28} />
        {/* tapak */}
        <Box x={-LEN / 2 - 56} y={-190} z={-60} w={LEN + 112} d={380} h={42} c={['#8fe0c8', '#4fb09a', '#358a78']} /><path d={pl([P(-LEN / 2 - 30, -164, -18), P(LEN / 2 + 30, -164, -18), P(LEN / 2 + 30, 164, -18), P(-LEN / 2 - 30, 164, -18)])} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
        {Array.from({length: 11}, (_, i) => { const [x, y] = P(-LEN / 2 + 10 + i * 80, 178, -17); return <path key={i} d={`M${x} ${y - 7}L${x + 13} ${y}L${x} ${y + 7}L${x - 13} ${y}Z`} fill="#fff" opacity={0.75} />; })}
        {/* bingkai kiri, kemudian batang dari belakang ke depan */}
        <Box x={-LEN / 2 - 40} y={-160} z={-18} w={38} d={320} h={150} c={WD} />
        {[0, 1, 2].map((r) => { const y = -105 + r * 105, z = 70, a = P(-LEN / 2, y, z), b = P(LEN / 2, y, z), s0 = P(-LEN / 2, y, -18), s1 = P(LEN / 2, y, -18); return <g key={r}>
          <path d={`M${s0[0]} ${s0[1]}L${s1[0]} ${s1[1]}`} stroke="#2f7a6a" strokeWidth={12} opacity={0.35} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#7a6a9c" strokeWidth={13} /><path d={`M${a[0]} ${a[1] - 3}L${b[0]} ${b[1] - 3}`} stroke="#f4efff" strokeWidth={5} />
          {[...rows[r]].reverse().map((k, i) => { const hop = Math.sin(Math.PI * k.m) * (k.m < 1 && back === 0 ? 9 : 0), [x, y2] = P(k.x, y, z + hop), [sx, sy] = P(k.x + 10, y, -18); return <g key={i}><ellipse cx={sx} cy={sy} rx={31} ry={16} fill="#1f5a4e" opacity={0.3} /><g transform={`translate(${x} ${y2})`}><circle r={BR + 3} fill={`url(#b${r})`} /><g transform={`rotate(30) scale(0.52 1)`}><circle r={BR + 1} fill="none" stroke={CL[r][2]} strokeWidth={3} opacity={0.35} /></g><g clipPath={`circle(${BR + 2}px)`}><path transform={`translate(${((k.roll / 3.1) % 1) * 0} ${Math.sin(k.roll) * 14}) scale(${0.35 + 0.3 * Math.abs(Math.cos(k.roll))})`} d="M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z" fill="#fff" opacity={0.55 + 0.4 * k.m} /></g><ellipse cx={-12} cy={-17} rx={10} ry={6} transform="rotate(-35 -12 -17)" fill="#fff" opacity={0.9} /></g></g>; })}
        </g>; })}
        <Box x={LEN / 2 + 2} y={-160} z={-18} w={38} d={320} h={150} c={WD} />
        {[-105, 0, 105].map((y) => { const [x, yy] = P(LEN / 2 + 40, y, 70); return <ellipse key={y} cx={x} cy={yy} rx={11} ry={15} fill="#8a5426" />; })}
        {/* sabit terapung sebagai pengira kemajuan */}
        <g transform={`translate(1500 ${250 + bob})`}><ellipse cx={-10} cy={470 - bob} rx={90} ry={34} fill="#5a3f94" opacity={0.16} /><path d="M46 -118A124 124 0 1 0 46 118A98 98 0 1 1 46 -118Z" fill="#c98a1e" transform="translate(-13 9)" /><path d="M46 -118A124 124 0 1 0 46 118A98 98 0 1 1 46 -118Z" fill="url(#mn)" /><g transform={`translate(78 0) rotate(${t * 90})`}>{[0, 45].map((a) => <rect key={a} x={-27} y={-27} width={54} height={54} rx={7} fill={a ? '#ff8fae' : '#ffb3c8'} transform={`rotate(${a})`} />)}<circle r={13} fill="#fff" /></g></g>
        {/* kiub isometrik dan guli hiasan */}
        <Box x={-560} y={330} z={-60} w={110} d={110} h={110} c={['#ffc2d2', '#ff8fae', '#d9658a']} /><Box x={-420} y={420} z={-60} w={80} d={80} h={80} c={['#fff0b8', '#ffcf5a', '#d9a02e']} />
        {[[-640, 520, 34, 1], [-300, 470, 26, 0]].map(([x, y, r, c], i) => { const [a, b] = P(x, y, -60 + r); return <g key={i}><ellipse cx={a + 8} cy={b + r * 0.8} rx={r * 1.1} ry={r * 0.5} fill="#5a3f94" opacity={0.3} /><circle cx={a} cy={b} r={r} fill={`url(#b${c})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
