import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Neon: serangan dijejak balik nod demi nod dari sasaran ke punca; pautan menyala, punca dikunci. */
const r0 = mulberry32(37);
const N: [number, number][] = [];
for (let k = 0; N.length < 46 && k < 4000; k++) { const p: [number, number] = [430 + r0() * 1420, 90 + r0() * 900]; if (N.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 142)) N.push(p); }
const near = (i: number) => N.map((q, j) => ({j, d: Math.hypot(q[0] - N[i][0], q[1] - N[i][1])})).filter((q) => q.j !== i).sort((a, b) => a.d - b.d);
const E: [number, number][] = N.flatMap((_, i) => near(i).slice(0, 3).filter((q) => q.d < 330).map((q) => [Math.min(i, q.j), Math.max(i, q.j)] as [number, number])).filter((e, i, a) => a.findIndex((q) => q[0] === e[0] && q[1] === e[1]) === i);
// laluan dari nod paling kiri ke paling kanan-atas melalui graf (BFS)
const cl = (x: number, y: number) => N.reduce((m, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(N[m][0] - x, N[m][1] - y) ? i : m), 0), ends = [cl(520, 860), cl(1600, 330)];
const ROUTE = (() => { const prev = new Map<number, number>([[ends[0], -1]]), q = [ends[0]]; while (q.length) { const c = q.shift()!; for (const [a, b] of E) { const n = a === c ? b : b === c ? a : -1; if (n >= 0 && !prev.has(n)) { prev.set(n, c); q.push(n); } } } let e = prev.has(ends[1]) ? ends[1] : [...prev.keys()].reduce((m, i) => (N[i][0] > N[m][0] ? i : m), ends[0]); const o: number[] = []; while (e >= 0) { o.push(e); e = prev.get(e) ?? -1; } return o.reverse(); })();
export const Y433TracebackGraph: React.FC = () => {
  const t = (useT() + 0.62) % 1, M = ROUTE.length - 1, head = Math.min(1, t / 0.6) * M, fade = 1 - Math.max(0, Math.min(1, (t - 0.86) / 0.12)) - Math.max(0, 1 - t / 0.03), lock = Math.max(0, Math.min(1, (t - 0.6) / 0.07)) * fade, src = N[ROUTE[M]], hi = Math.min(M - 1, Math.floor(head)), hf = head - hi, hp = [N[ROUTE[hi]][0] + (N[ROUTE[hi + 1]][0] - N[ROUTE[hi]][0]) * hf, N[ROUTE[hi]][1] + (N[ROUTE[hi + 1]][1] - N[ROUTE[hi]][1]) * hf];
  const L = (d: string, c: string, w: number, o = 1) => <g opacity={o} fill="none" strokeLinecap="round"><path d={d} stroke={c} strokeWidth={w * 5} strokeOpacity={0.12} /><path d={d} stroke={c} strokeWidth={w * 2.6} strokeOpacity={0.28} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} strokeOpacity={0.85} /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0a0718'}}>
      <defs>
        <radialGradient id="bg" cx="0.65" cy="0.45" r="0.85"><stop offset="0" stopColor="#231245" /><stop offset="0.6" stopColor="#0f0924" /><stop offset="1" stopColor="#06040f" /></radialGradient>
        <radialGradient id="cy"><stop offset="0" stopColor="#3fe8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#3fe8ff" stopOpacity="0" /></radialGradient><radialGradient id="mg"><stop offset="0" stopColor="#ff3fa4" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3fa4" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 29}, (_, i) => Array.from({length: 17}, (_, k) => <circle key={i * 20 + k} cx={i * 69} cy={k * 68} r={1.6} fill="#8f7ad8" opacity={0.25} />))}
      {E.map(([a, b], i) => { const p = N[a], q = N[b], e = (t * (1 + (i % 2)) + i * 0.37) % 1; return <g key={i}><path d={`M${p}L${q}`} stroke="#3f8fd0" strokeWidth={2.4} opacity={0.5} /><circle cx={p[0] + (q[0] - p[0]) * e} cy={p[1] + (q[1] - p[1]) * e} r={3.6} fill="#8ff0ff" opacity={Math.sin(Math.PI * e) * 0.9} /></g>; })}
      {ROUTE.slice(1).map((n, i) => { const a = N[ROUTE[i]], b = N[n], f = Math.max(0, Math.min(1, head - i)); return f > 0 && <g key={i}>{L(`M${a}L${a[0] + (b[0] - a[0]) * f} ${a[1] + (b[1] - a[1]) * f}`, '#ff3fa4', 7, fade)}</g>; })}
      {N.map(([x, y], i) => { const on = ROUTE.indexOf(i), lit = on >= 0 && head >= on - 0.02 ? fade : 0, r = 15 + (i % 3) * 5; return <g key={i}><circle cx={x} cy={y} r={r * 3.6} fill={`url(#${lit > 0 ? 'mg' : 'cy'})`} opacity={lit > 0 ? lit : 0.4 + 0.3 * wave(t, 1 + (i % 3), i * 0.19)} /><circle cx={x} cy={y} r={r} fill="#0c0820" stroke="#5fdcf5" strokeWidth={4} opacity={1 - lit * 0.999} /><circle cx={x} cy={y} r={r * 0.36} fill="#b8f6ff" opacity={1 - lit} />{lit > 0 && <g opacity={lit}><circle cx={x} cy={y} r={r + 5} fill="#2a0a26" stroke="#ff6fbe" strokeWidth={6} /><circle cx={x} cy={y} r={r * 0.45} fill="#fff" /></g>}</g>; })}
      {t < 0.6 && <g><circle cx={hp[0]} cy={hp[1]} r={70} fill="url(#mg)" /><circle cx={hp[0]} cy={hp[1]} r={12} fill="#fff" /></g>}
      {/* sasaran mula: perisai retak ringkas */}
      <circle cx={N[ROUTE[0]][0]} cy={N[ROUTE[0]][1]} r={48 + 26 * ((t * 4) % 1)} stroke="#ff6fbe" strokeWidth={4} fill="none" opacity={1 - ((t * 4) % 1)} />
      {/* kunci punca */}
      {lock > 0 && <g transform={`translate(${src[0]} ${src[1]}) rotate(${90 * (1 - lock) + 360 * t}) scale(${1 + 1.4 * (1 - lock)})`} opacity={lock}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>{L('M-26 -86A90 90 0 0 1 26 -86', '#ffd34f', 7)}{L('M0 -112V-74', '#ffd34f', 5)}</g>)}</g>}
      {lock > 0 && [0, 1].map((i) => { const e = (t * 6 + i / 2) % 1; return <circle key={i} cx={src[0]} cy={src[1]} r={60 + 150 * e} stroke="#ffd34f" strokeWidth={4} fill="none" opacity={(1 - e) * lock * 0.8} />; })}
      {/* kapsyen ringkas tanpa teks */}
      <g transform="translate(110 150)" opacity={0.9}>{ROUTE.map((_, i) => { const on = head >= i - 0.02 ? fade : 0; return <g key={i} transform={`translate(0 ${i * 58})`}><rect width={34} height={34} rx={8} fill={on > 0 ? '#ff3fa4' : 'none'} fillOpacity={on} stroke={on > 0 ? '#ff6fbe' : '#3f8fd0'} strokeWidth={4} /><rect x={54} y={11} width={90 + ((i * 37) % 70)} height={12} rx={6} fill={on > 0 ? '#ff9fd2' : '#2c4f86'} /></g>; })}</g>
    </svg>
  );
};
