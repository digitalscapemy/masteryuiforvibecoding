// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X0 = 620, X1 = 1800;
/** lima tali dengan gelombang pegun berbeza harmonik: tali bergetar. */
export const Z0929StandingStrings: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#5a3520'], [0.5, '#3f2314'], [1, '#24130a']]} /><LG id="br" h s={[[0, '#fff0b8'], [0.4, '#d9a441'], [1, '#7a5016']]} /><RG id="lt" u={[1200, 420, 1000]} s={[[0, '#ffcf8a', 0.3], [1, '#ffcf8a', 0]]} /><RG id="pg" c={[0.36, 0.32, 0.8]} s={[[0, '#fff6d0'], [0.45, '#dba53f'], [1, '#6b4410']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(34, (i) => { const y = i * 33 + 8, a = 10 + 14 * hs(i, 1); return <path key={i} d={`M-10 ${y}C400 ${y - a} 620 ${y + a * 1.6} 1000 ${y}S1600 ${y - a} 1940 ${y + a * 0.5}`} stroke={i % 3 ? '#2a160b' : '#7d4d2e'} strokeWidth={2 + 5 * hs(i, 2)} fill="none" opacity={0.4} />; })}<rect width={W} height={H} fill="url(#lt)" />
        <rect x={X0 - 20} y={90} width={40} height={900} rx={10} fill="#150a05" opacity={0.6} transform="translate(8 12)" /><rect x={X0 - 20} y={90} width={40} height={900} rx={10} fill="url(#br)" /><rect x={X1 - 20} y={90} width={40} height={900} rx={10} fill="#150a05" opacity={0.6} transform="translate(8 12)" /><rect x={X1 - 20} y={90} width={40} height={900} rx={10} fill="url(#br)" />
        {rg(5, (k) => { const n = k + 1, y = 200 + k * 170, am = [64, 56, 48, 42, 36][k], f = [3, 4, 5, 6, 7][k], w = 9 - k * 1.3, P = (q) => pl(rg(121, (i) => { const u = i / 120; return [lp(X0, X1, u), y + q * am * Math.sin(Math.PI * n * u)]; }), 0), c = Math.sin(TAU * f * t + 0.9 + k * 1.3); return <g key={k}><path d={`${P(1)}${P(-1).replace('M', 'M')}`} fill="none" stroke="#ffd98a" strokeWidth={2} opacity={0.3} /><path d={pl([...rg(121, (i) => [lp(X0, X1, i / 120), y + am * Math.sin(Math.PI * n * i / 120)]), ...rg(121, (i) => [lp(X1, X0, i / 120), y - am * Math.sin(Math.PI * n * (1 - i / 120))])])} fill="#ffd98a" opacity={0.07} />{[0.75, 0.5, 0.25, -0.25, -0.5, -0.75].map((q) => <path key={q} d={P(q)} fill="none" stroke="#ffd98a" strokeWidth={1.6} opacity={0.14} />)}
          <path d={P(c)} fill="none" stroke="#0e0603" strokeWidth={w} opacity={0.5} transform="translate(5 16)" /><path d={P(c)} fill="none" stroke="#a86f1e" strokeWidth={w + 2} /><path d={P(c)} fill="none" stroke="#ffe7a8" strokeWidth={w * 0.5} transform="translate(0 -1.5)" />
          {rg(n + 1, (i) => <circle key={i} cx={lp(X0, X1, i / n)} cy={y} r={i === 0 || i === n ? 12 : 8} fill="#ffe7a8" opacity={i === 0 || i === n ? 1 : 0.9} />)}<path d={`M470 ${y}H${X0}`} stroke="#a86f1e" strokeWidth={w} /><g transform={`rotate(${20 * k} 460 ${y})`}><circle cx={466} cy={y + 8} r={31} fill="#0e0603" opacity={0.5} /><circle cx={460} cy={y} r={30} fill="url(#pg)" /><rect x={452} y={y - 24} width={16} height={48} rx={6} fill="#8d5f1e" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
