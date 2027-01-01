// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], sq = (z) => { const m = Math.hypot(z[0], z[1]), a = Math.atan2(z[1], z[0]) / 2; return [Math.sqrt(m) * Math.cos(a), Math.sqrt(m) * Math.sin(a)]; };
const CS = (() => { const R = 1, r0 = R / (1 + 2 / Math.sqrt(3)), d = R - r0, O = {k: -1, z: [0, 0]}, T = [0, 1, 2].map((i) => ({k: 1 / r0, z: [d * Math.cos(-Math.PI / 2 + i * TAU / 3), d * Math.sin(-Math.PI / 2 + i * TAU / 3)], dp: 0, s: 1, c: i})), out = [...T];
  const rec = (a, b, c, pv, dp) => { const k = 2 * (a.k + b.k + c.k) - pv.k, A = [a, b, c].map((q) => [q.k * q.z[0], q.k * q.z[1]]), z = [(2 * (A[0][0] + A[1][0] + A[2][0]) - pv.k * pv.z[0]) / k, (2 * (A[0][1] + A[1][1] + A[2][1]) - pv.k * pv.z[1]) / k]; if (k > 74 || dp > 8) return; const n = {k, z, dp, s: dp % 2 ? -1 : 1, c: (a.c ?? 3) + (b.c ?? 3) * 2 + dp}; out.push(n); rec(a, b, n, c, dp + 1); rec(a, c, n, b, dp + 1); rec(b, c, n, a, dp + 1); };
  const k4 = T[0].k * 3 + 2 * Math.sqrt(3 * T[0].k ** 2), I = {k: k4, z: [0, 0], dp: 1, s: -1, c: 4}; out.push(I); rec(T[0], T[1], I, T[2], 2); rec(T[1], T[2], I, T[0], 2); rec(T[0], T[2], I, T[1], 2); const E = (a, b, c) => rec(a, b, O, c, 1); E(T[0], T[1], T[2]); E(T[1], T[2], T[0]); E(T[0], T[2], T[1]); return out; })();
const PAL = [['#ff8d9c', '#c2183c', '#5d0620'], ['#8ff0c4', '#12966a', '#04402f'], ['#9cc7ff', '#2157c9', '#0a1f5e'], ['#ffe29a', '#e59a1c', '#7a4405'], ['#e0b3ff', '#8434c9', '#37105f'], ['#ffc39c', '#e2602a', '#6f2007'], ['#a6f3f5', '#1795a8', '#053f4b']];
/** gasket Apollonius sebagai bola kaca bersentuhan: bulatan berputar seperti gear. */
export const Z0827ApollonianMarbles: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[900, 430, 1250]} s={[[0, '#efe6da'], [1, '#c9b49c']]} />{PAL.map((p, i) => <RG key={i} id={`m${i}`} c={[0.4, 0.36, 0.72]} s={[[0, p[0]], [0.5, p[1]], [1, p[2]]]} />)}<LG id="rim" u={[500, 100, 1400, 1000]} s={[[0, '#8a5a34'], [0.5, '#5b3519'], [1, '#a87346']]} /><RG id="fl" u={[960, 540, 480]} s={[[0, '#3b2a25'], [1, '#1d1311']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={990} cy={584} r={516} fill="#5d4631" opacity={0.3} /><circle cx={960} cy={540} r={512} fill="url(#rim)" /><circle cx={960} cy={540} r={480} fill="url(#fl)" />
        <g transform={`translate(960 540) rotate(${t * 360})`}>{CS.map((o, i) => { const R = 474 / o.k, x = o.z[0] * 474, y = o.z[1] * 474, c = PAL[Math.abs(Math.round(o.c)) % 7], m = `m${Math.abs(Math.round(o.c)) % 7}`, rot = -t * 360 + o.s * t * 360 * (o.dp > 2 ? 2 : 1); return <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><g transform={`rotate(${-t * 360})`}><circle r={R * 0.985} fill={`url(#${m})`} /></g>{R > 11 && <g transform={`rotate(${rot})`}>{[0, 1, 2].map((j) => <path key={j} d={`M0 0Q${R * 0.55} ${-R * 0.1} ${R * 0.62} ${R * 0.58}Q${R * 0.3} ${R * 0.3} 0 0`} fill="#fff" opacity={0.3} transform={`rotate(${j * 120})`} />)}{R > 40 && [0, 1, 2].map((j) => <path key={`b${j}`} d={`M0 0Q${R * 0.3} ${-R * 0.5} ${R * 0.8} ${-R * 0.2}Q${R * 0.4} ${-R * 0.18} 0 0`} fill={c[0]} opacity={0.55} transform={`rotate(${j * 120})`} />)}</g>}<g transform={`rotate(${-t * 360})`}><ellipse cx={-R * 0.34} cy={-R * 0.42} rx={R * 0.3} ry={R * 0.18} fill="#fff" opacity={0.75} transform={`rotate(-38 ${-R * 0.34} ${-R * 0.42})`} />{R > 14 && <path d={`M${R * 0.72} ${R * 0.38}A${R * 0.82} ${R * 0.82} 0 0 1 ${R * 0.1} ${R * 0.82}`} stroke="#fff" strokeWidth={R * 0.05} opacity={0.5} fill="none" strokeLinecap="round" />}</g></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
