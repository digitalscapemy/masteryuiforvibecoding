import React from 'react';
import {mulberry32, useT, W} from '../lib';
import {Box, clamp, ease, fr, G, iso, pl, seq, Sv} from './P0601StartCorral';

const p = iso(900, 250, 62), r = mulberry32(161), N = 9, JIT = seq(60, () => (r() - 0.5) * 0.06);
/** Pagar besi menyambung sendiri, gerak stop-motion 12 langkah sesaat. */
export const P0634BarrierAssembly: React.FC = () => {
  const f = Math.floor(useT() * 120), t = fr(f / 120 + 0.5);
  const Fence = ({x, y, z, c, j}: {x: number; y: number; z: number; c: string; j: number}) => { const q = JIT[(j * 7 + f) % 60] * (z > 0.02 ? 1 : 0.15), Q = (u: number, v: number) => p(x + u, y + q, z + v); return (
    <g>
      <path d={pl([p(x, y + 0.05), p(x + 1.9, y + 0.05), p(x + 1.9, y + 0.5), p(x, y + 0.5)])} fill="#43505e" opacity={0.18 / (1 + z)} />
      {[0.25, 1.65].map((u) => <path key={u} d={pl([p(x + u, y - 0.4, z), p(x + u, y + 0.4, z)], false)} stroke="#6b7886" strokeWidth={9} strokeLinecap="round" />)}
      <path d={pl([Q(0, 0.1), Q(0, 1.15), Q(1.9, 1.15), Q(1.9, 0.1)])} fill="none" stroke={c} strokeWidth={10} strokeLinejoin="round" />
      {seq(9, (i) => <path key={i} d={pl([Q(0.19 * (i + 1), 0.12), Q(0.19 * (i + 1), 1.13)], false)} stroke="#eef2f5" strokeWidth={5} />)}<path d={pl([Q(0.45, 0.5), Q(1.45, 0.5), Q(1.45, 0.92), Q(0.45, 0.92)])} fill={c} />
      <path d={pl([Q(0.02, 1.17), Q(1.88, 1.17)], false)} stroke="#fff" strokeWidth={3} opacity={0.6} />
    </g>); };
  const items = [0, 1].flatMap((s) => seq(N, (i) => { const a = 0.05 + i * 0.038 + s * 0.02, b = 0.62 + i * 0.03 + s * 0.02, k = ease((t - a) / 0.07), o = ease((t - b) / 0.07), x = -7 + i * 2, y = s ? 4.4 : -0.6, dx = (1 - k) * 11 + o * -14, z = 2.2 * Math.sin(Math.PI * clamp((t - a) / 0.07)) + 2 * Math.sin(Math.PI * clamp((t - b) / 0.07)); return {x: x + dx, y, z, v: k > 0 && o < 1, c: i % 3 === 0 ? '#f0a51e' : i % 3 === 1 ? '#e2563c' : '#2d86a8', j: i + s * 11}; })).filter((q) => q.v).sort((a, b) => a.y * 3 + a.x - b.y * 3 - b.x);
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#ffe08a'], [1, '#f7b84a']]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" />
      <path d={pl([p(-22, -2.4), p(24, -2.4), p(24, 6.2), p(-22, 6.2)])} fill="#c9ccd1" /><path d={pl([p(-22, 6.2), p(24, 6.2), p(24, 6.2, -0.5), p(-22, 6.2, -0.5)])} fill="#9a9ea6" />
      <path d={pl([p(-22, -0.1), p(24, -0.1), p(24, 3.9), p(-22, 3.9)])} fill="#59606b" />{seq(16, (i) => <path key={i} d={pl([p(-20 + i * 2.8, 1.83), p(-18.6 + i * 2.8, 1.83), p(-18.6 + i * 2.8, 2), p(-20 + i * 2.8, 2)])} fill="#fff" opacity={0.85} />)}
      {seq(3, (i) => <path key={i} d={pl([p(-3.2 + i * 1.5, 0.9), p(-2.4 + i * 1.5, 1.9), p(-3.2 + i * 1.5, 2.9), p(-3.6 + i * 1.5, 2.9), p(-2.8 + i * 1.5, 1.9), p(-3.6 + i * 1.5, 0.9)])} fill="#f7c948" opacity={0.9} />)}
      {[-12, -6, 0, 6, 12].map((x, i) => <g key={i}><Box p={p} a={[x - 0.45, -2.1, 0]} s={[0.9, 0.9, 0.4]} c={['#b9855a', '#875a38', '#a06e48']} />{(() => { const q = p(x, -1.65, 0.4), w = JIT[(f + i * 9) % 60] * 40; return <g><path d={`M${q[0]} ${q[1]}v-36`} stroke="#77502f" strokeWidth={9} /><circle cx={q[0] + w} cy={q[1] - 62} r={38} fill="#3f9a6c" /><circle cx={q[0] - 10 + w} cy={q[1] - 74} r={21} fill="#65b886" /></g>; })()}</g>)}
      {items.map((q) => <Fence key={q.j} {...q} />)}
      {[[-8.5, 3.2], [-8.5, 0.6], [11.6, 3.2], [11.6, 0.6]].map(([x, y], i) => { const q = p(x, y); return <g key={i}><ellipse cx={q[0]} cy={q[1]} rx={23} ry={12} fill="#2b3038" /><path d={`M${q[0] - 15} ${q[1] - 2}L${q[0] - 3} ${q[1] - 46}h6L${q[0] + 15} ${q[1] - 2}Z`} fill="#f26a2e" /><path d={`M${q[0] - 10.5} ${q[1] - 18}L${q[0] - 7} ${q[1] - 31}h14L${q[0] + 10.5} ${q[1] - 18}Z`} fill="#fff" /></g>; })}
    </Sv>
  );
};
