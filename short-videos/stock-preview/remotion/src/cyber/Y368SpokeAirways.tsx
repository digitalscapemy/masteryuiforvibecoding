import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Grafik transit: rangkaian udara hab dan jejari; laluan padam satu demi satu jadi kelabu putus, kemudian pulih. */
const HB: [number, number] = [620, 560];
const N = Array.from({length: 16}, (_, i) => { const a = -1.45 + (i / 16) * TAU, r = [390, 470, 330, 440][i % 4]; return {i, x: HB[0] + Math.cos(a) * r * 1.08, y: HB[1] + Math.sin(a) * r * 0.98, a, r, c: ['#e63946', '#f4a261', '#2a9d8f', '#3a86ff', '#8338ec', '#ffbe0b', '#06a77d', '#ff5d8f'][i % 8]}; });
const FAR = [{x: 1330, y: 300, c: '#3a86ff', b: 2}, {x: 1560, y: 610, c: '#2a9d8f', b: 4}, {x: 1300, y: 850, c: '#e63946', b: 6}];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const cur = (a: [number, number], b: [number, number], k: number) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; return [mx - dy * k, my + dx * k] as [number, number]; };
const qp = (a: [number, number], c: [number, number], b: [number, number], u: number): [number, number, number] => { const x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1], dx = 2 * (1 - u) * (c[0] - a[0]) + 2 * u * (b[0] - c[0]), dy = 2 * (1 - u) * (c[1] - a[1]) + 2 * u * (b[1] - c[1]); return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI]; };
const PL = 'M26 0C26 -5 20 -6 14 -6H6L-8 -26H-15L-7 -6H-17L-23 -13H-29L-25 0L-29 13H-23L-17 6H-7L-15 26H-8L6 6H14C20 6 26 5 26 0Z';

export const Y368SpokeAirways: React.FC = () => {
  const t = useT(), off = (i: number) => ss(0.16 + i * 0.018, 0.2 + i * 0.018, t) * (1 - ss(0.62 + i * 0.014, 0.67 + i * 0.014, t)), hub = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.12) / 0.6)) * Math.PI));
  const line = (a: [number, number], b: [number, number], c: string, o: number, k: number, key: React.Key) => { const m = cur(a, b, k), d = `M${a.join(' ')}Q${m.join(' ')} ${b.join(' ')}`; return <g key={key} fill="none" strokeLinecap="round"><path d={d} stroke="#c9ced8" strokeWidth={10} strokeDasharray="3 24" /><path d={d} stroke={c} strokeWidth={13} pathLength={1} strokeDasharray={`${1 - o} 2`} opacity={o > 0.995 ? 0 : 1} />{[0, 0.5].map((q) => { const u = (t * 2 + q + (typeof key === 'number' ? key * 0.13 : 0)) % 1, [x, y, r] = qp(a, m, b, u), vis = Math.min(1, u * 8) * Math.min(1, (1 - u) * 8) * (1 - o); return <g key={q} transform={`translate(${x} ${y}) rotate(${r}) scale(${1.1 * vis})`}><path d={PL} fill="#fff" stroke="#1d2433" strokeWidth={5} strokeLinejoin="round" /></g>; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#fbfbf8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fafaf6" />{[180, 320, 460, 600, 760, 940, 1140].map((r) => <circle key={r} cx={HB[0]} cy={HB[1]} r={r} fill="none" stroke="#e2e4e6" strokeWidth={3} />)}{Array.from({length: 24}, (_, i) => <path key={i} d={`M${HB[0] + Math.cos((i / 24) * TAU) * 180} ${HB[1] + Math.sin((i / 24) * TAU) * 180}L${HB[0] + Math.cos((i / 24) * TAU) * 1500} ${HB[1] + Math.sin((i / 24) * TAU) * 1500}`} stroke="#e9eaea" strokeWidth={2.5} />)}
        {hub > 0.02 && [0, 1, 2].map((i) => { const k = (t * 5 + i / 3) % 1; return <circle key={i} cx={HB[0]} cy={HB[1]} r={90 + k * 480} fill="none" stroke="#e63946" strokeWidth={12 * (1 - k) + 1} opacity={(1 - k) * hub * 0.45} />; })}
        {FAR.map((f, i) => line([N[f.b].x, N[f.b].y], [f.x, f.y], f.c, off(f.b + 5), i === 1 ? 0.12 : -0.14, `f${i}`))}
        {N.map((n) => line(HB, [n.x, n.y], n.c, off(n.i), n.i % 2 ? 0.09 : -0.09, n.i))}
        {[...N.map((n) => ({x: n.x, y: n.y, c: n.c, o: off(n.i), s: 1, i: n.i})), ...FAR.map((f, i) => ({x: f.x, y: f.y, c: f.c, o: off(f.b + 5), s: 1.35, i: i + 20}))].map((n) => <g key={n.i} transform={`translate(${n.x} ${n.y}) scale(${n.s * (1 + 0.05 * wave(t, 3, n.i * 0.13))})`}><circle r={27} fill="#1d2433" opacity={0.12} cx={3} cy={5} /><circle r={27} fill="#fff" stroke={n.o > 0.5 ? '#aab1bd' : n.c} strokeWidth={10} />{n.o > 0.5 ? <path d="M-9 -9L9 9M9 -9L-9 9" stroke="#e63946" strokeWidth={7} strokeLinecap="round" /> : <circle r={9} fill={n.c} />}</g>)}
        {/* hab */}
        <g transform={`translate(${HB[0]} ${HB[1]})`}><circle r={98} fill="#1d2433" opacity={0.16} cx={6} cy={11} /><circle r={98} fill="#1d2433" /><circle r={82} fill="none" stroke={hub > 0.35 ? '#e63946' : '#2ed3a0'} strokeWidth={9} strokeDasharray="40 11.5" transform={`rotate(${t * 360})`} />{hub > 0.35 ? <g transform={`scale(${1 + 0.08 * wave(t, 8)})`}><path d="M0 -44L44 34H-44Z" fill="#e63946" stroke="#e63946" strokeWidth={9} strokeLinejoin="round" /><path d="M0 -17V9M0 21v1" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g> : <path d={PL} fill="#fff" transform="rotate(-45) scale(1.75)" />}</g>
      </svg>
    </AbsoluteFill>
  );
};
