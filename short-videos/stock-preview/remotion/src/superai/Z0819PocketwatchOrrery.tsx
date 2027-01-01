// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const CX = 700, CY = 580, R = 330;
const PL = [[92, 17, 4, '#ffd9a0', '#b56f35'], [140, 24, 3, '#9fd8d2', '#2c6f78'], [194, 22, 2, '#f0a08a', '#9a3b34'], [254, 34, 1, '#f6dca6', '#a8743a']];
const Gear = ({x, y, r, a, f, n}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={pl(rg(n * 4, (i) => pol(0, 0, r * ([0, 3].includes(i % 4) ? 0.9 : 1.06), i * TAU / n / 4)))} fill={f} stroke="#3d2310" strokeWidth={2} /><circle r={r * 0.7} fill="#2a1712" opacity={0.55} />{rg(5, (i) => <rect key={i} x={-r * 0.06} y={-r * 0.75} width={r * 0.12} height={r * 0.75} fill={f} transform={`rotate(${i * 72})`} />)}<circle r={r * 0.2} fill="#f3d28b" /></g>;
/** jam saku tanpa angka dengan planet beredar: penutup terbuka, planet beredar. */
export const Z0819PocketwatchOrrery: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), k = lp(0.42, 0.95, o);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[760, 480, 1300]} s={[[0, '#8f2239'], [0.5, '#5b1226'], [1, '#22060f']]} /><LG id="br" u={[CX - R, CY - R, CX + R, CY + R]} s={[[0, '#fff0b8'], [0.25, '#d69d45'], [0.5, '#8d5a1f'], [0.75, '#e6b65c'], [1, '#6d4215']]} /><RG id="fc" u={[CX, CY, R]} s={[[0, '#2b3560'], [0.7, '#141a38'], [1, '#080b1c']]} /><RG id="sun" s={[[0, '#fffbe0'], [0.35, '#ffd36b'], [1, '#ff9a3c', 0]]} />{PL.map((p, i) => <RG key={i} id={`p${i}`} c={[0.35, 0.35, 0.75]} s={[[0, '#fff'], [0.3, p[3]], [1, p[4]]]} />)}<LG id="lid" s={[[0, '#a87131'], [0.5, '#f3cf82'], [1, '#8d5a1f']]} /><filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(7, (i) => <path key={i} d={`M${-100 + i * 320} -20Q${120 + i * 300} 400 ${-60 + i * 350} 1100`} stroke={i % 2 ? '#a83a52' : '#1c040c'} strokeWidth={60} fill="none" opacity={0.16} />)}
        <circle cx={CX + 26} cy={CY + 36} r={R + 54} fill="#14020a" opacity={0.6} filter="url(#bl)" />
        {/* rantai */}{rg(15, (i) => { const u = i / 14, x = CX + 400 + u * 840, y = CY - 250 + 150 * Math.sin(u * 4.4) - u * 60, a = Math.atan2(150 * 4.4 * Math.cos(u * 4.4) - 60, 840) * 57.3; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + (i % 2 ? 4 : -4)})`}><ellipse cx={6} cy={10} rx={40} ry={18} fill="none" stroke="#14020a" strokeWidth={12} opacity={0.4} /><ellipse rx={40} ry={i % 2 ? 7 : 19} fill="none" stroke="#7a4d1c" strokeWidth={13} /><ellipse rx={40} ry={i % 2 ? 7 : 19} fill="none" stroke="#e8bd68" strokeWidth={6} /></g>; })}
        {/* penutup terbuka ke atas */}<g transform={`translate(${CX} ${CY - R - 30}) scale(1 ${k * 0.55})`}><ellipse cy={-R * 0.98} rx={R + 20} ry={R} fill="#5f3a12" /><ellipse cy={-R * 0.98 + 10} rx={R} ry={R - 26} fill="url(#lid)" />{rg(24, (i) => { const a = pol(0, -R * 0.98 + 10, R * 0.34, i * TAU / 24), b = pol(0, -R * 0.98 + 10, R * 0.78, i * TAU / 24); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#8a5a20" strokeWidth={i % 2 ? 5 : 11} strokeLinecap="round" />; })}<ellipse cy={-R * 0.98 + 10} rx={R * 0.25} ry={R * 0.25} fill="#8a5a20" /></g>
        <circle cx={CX + 250} cy={CY - 290} r={52} fill="url(#br)" /><circle cx={CX + 322} cy={CY - 346} r={40} fill="none" stroke="#c89242" strokeWidth={16} />
        <circle cx={CX} cy={CY} r={R + 50} fill="url(#br)" /><circle cx={CX} cy={CY} r={R + 50} fill="none" stroke="#4e2f0e" strokeWidth={4} /><circle cx={CX} cy={CY} r={R + 20} fill="#4e2f0e" /><circle cx={CX} cy={CY} r={R + 12} fill="url(#br)" /><circle cx={CX} cy={CY} r={R - 4} fill="url(#fc)" />
        <Gear x={CX - 205} y={CY + 130} r={92} a={t * 360} f="#a8743a" n={18} /><Gear x={CX - 88} y={CY + 236} r={62} a={-t * 540} f="#c89447" n={12} /><Gear x={CX + 200} y={CY - 160} r={84} a={-t * 360} f="#8d6233" n={16} />
        <circle cx={CX} cy={CY} r={R - 4} fill="#0b1028" opacity={0.42} />
        {rg(60, (i) => { const a = pol(CX, CY, R - 16, i * TAU / 60), b = pol(CX, CY, R - (i % 5 ? 28 : 46), i * TAU / 60); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#f0cf8a" strokeWidth={i % 5 ? 3 : 8} />; })}
        {PL.map((p, i) => <circle key={i} cx={CX} cy={CY} r={p[0]} fill="none" stroke="#e0b766" strokeWidth={3} opacity={0.75} />)}
        <circle cx={CX} cy={CY} r={130} fill="url(#sun)" opacity={0.6 + 0.15 * wave(t, 3)} />
        {PL.map((p, i) => { const a = t * TAU * p[2] + i * 1.4 - 0.6, q = pol(CX, CY, p[0], a); return <g key={i}><path d={`M${CX} ${CY}L${q[0]} ${q[1]}`} stroke="#d2a452" strokeWidth={7} /><circle cx={q[0] + 7} cy={q[1] + 9} r={p[1]} fill="#000" opacity={0.45} />{i === 3 && <ellipse cx={q[0]} cy={q[1]} rx={54} ry={15} fill="none" stroke="#f0d595" strokeWidth={7} transform={`rotate(-20 ${q[0]} ${q[1]})`} />}<circle cx={q[0]} cy={q[1]} r={p[1]} fill={`url(#p${i})`} />{i === 1 && (() => { const m = pol(q[0], q[1], 40, t * TAU * 8); return <circle cx={m[0]} cy={m[1]} r={7} fill="#f3e9d8" />; })()}</g>; })}
        <circle cx={CX} cy={CY} r={36} fill="#ffdf8a" /><circle cx={CX} cy={CY} r={36} fill="url(#sun)" />
        <path d={`M${CX - 250} ${CY - 120}A290 290 0 0 1 ${CX - 20} ${CY - 284}A380 380 0 0 0 ${CX - 250} ${CY - 120}Z`} fill="#fff" opacity={0.22} />
      </svg>
    </AbsoluteFill>
  );
};
