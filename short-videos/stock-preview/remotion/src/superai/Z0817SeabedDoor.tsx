// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const DX = 1180, DY = 300, DW = 300, DH = 560, r = mulberry32(9), BB = rg(36, () => [r(), r(), r(), 6 + r() * 20]), FS = rg(9, (i) => [i * 0.11, 260 + r() * 330, 0.7 + r() * 0.7, r()]);
/** pintu rumah tegak di dasar laut: pintu buka, cahaya dan buih keluar. */
export const Z0817SeabedDoor: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), th = o * 1.9, lx = DW * Math.cos(th), sk = 70 * Math.sin(th), g = 0.25 + 0.75 * o;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#2f93b0'], [0.45, '#155f88'], [1, '#0a2d55']]} /><LG id="in" s={[[0, '#fff8dc'], [0.6, '#ffd980'], [1, '#ffb457']]} /><RG id="gl" u={[DX + 150, 600, 900]} s={[[0, '#ffe2a0', 0.75], [0.35, '#ffc86a', 0.28], [1, '#ffc86a', 0]]} /><LG id="ray" s={[[0, '#bff3ff', 0.3], [1, '#bff3ff', 0]]} /><LG id="fl" u={[0, 860, 0, 1080]} s={[[0, '#ffe7a8', 0.85], [1, '#ffe7a8', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(6, (i) => <path key={i} d={`M${100 + i * 300 + 40 * wave(t, 1, i * 0.2)} -20h${90 + (i % 3) * 40}l-210 960h-220Z`} fill="url(#ray)" opacity={0.6 + 0.4 * wave(t, 2, i * 0.3)} />)}
        <path d="M0 790Q260 690 520 770T1060 760T1920 720V1080H0Z" fill="#0e4468" /><path d="M0 720l80-90 70 60 60-120 90 150 40-20 60 100H0ZM1620 760l60-150 70 90 50-60 120 160v40h-320Z" fill="#0f4a70" />
        <path d="M0 880Q480 820 960 856T1920 846V1080H0Z" fill="#c8a877" /><path d="M0 880Q480 820 960 856T1920 846V880Q1400 850 960 890T0 912Z" fill="#e6cb98" opacity={0.6} />
        {rg(7, (i) => <path key={i} d={`M${60 + i * 270} ${930 + (i % 3) * 40}q60-18 120 0t120 0`} stroke="#9a7c52" strokeWidth={6} fill="none" opacity={0.45} />)}
        <rect width={W} height={H} fill="url(#gl)" opacity={g} />
        <path d={`M${DX} 862H${DX + DW}L${DX + DW + 160} 1080H${DX - 340}Z`} fill="url(#fl)" opacity={o} />
        <ellipse cx={DX + 150} cy={872} rx={260} ry={22} fill="#3b2a24" opacity={0.35} />
        <rect x={DX - 34} y={DY - 36} width={DW + 68} height={DH + 44} rx={6} fill="#f3ead6" /><path d={`M${DX - 34} ${DY - 36}h${DW + 68}l-34 36H${DX}Z`} fill="#fff" opacity={0.5} /><rect x={DX - 50} y={DY - 62} width={DW + 100} height={30} rx={5} fill="#e2d3b4" /><rect x={DX} y={DY} width={DW} height={DH} fill="url(#in)" />
        {rg(12, (i) => { const p = [DX + 20 + ((i * 83) % 260), DY + 40 + ((i * 131) % 460)]; return <path key={i} d={`M${p[0]} ${p[1] - 9}l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z`} fill="#fff" opacity={0.5 + 0.5 * wave(t, 3, i * 0.21)} />; })}
        {(() => { const P = (u, v) => [DX + u * lx, DY + v * DH + (v - 0.5) * 2 * u * sk * (lx >= 0 ? 1 : 1) + u * sk * 0.3], q = (a, b, c, d) => pl([P(a, b), P(c, b), P(c, d), P(a, d)]); return <g><path d={q(0, 0, 1, 1)} fill={lx > 0 ? '#c43a35' : '#9c2b2c'} />{[[0.13, 0.07, 0.46, 0.44], [0.54, 0.07, 0.87, 0.44], [0.13, 0.54, 0.46, 0.93], [0.54, 0.54, 0.87, 0.93]].map((b, i) => <g key={i}><path d={q(...b)} fill="#8f2226" /><path d={q(b[0] + 0.05, b[1] + 0.03, b[2] - 0.02, b[3] - 0.015)} fill="#d8544a" /></g>)}<circle cx={P(0.92, 0.5)[0]} cy={P(0.92, 0.5)[1]} r={13} fill="#ffd36e" /><path d={`M${P(1, 0)[0]} ${P(1, 0)[1]}L${P(1, 1)[0]} ${P(1, 1)[1]}`} stroke="#6b171b" strokeWidth={9 * Math.sin(th) + 1} /><path d={q(0, 0, 1, 1)} fill="#000" opacity={0.25 * o} /></g>; })()}
        {[[930, 870, 1], [1610, 862, 1.2], [360, 890, 1.35], [120, 905, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{rg(6, (j) => <path key={j} d={`M${(j - 2.5) * 16} 6Q${(j - 2.5) * 26 + 10 * wave(t, 2, j * 0.15 + i * 0.3)} -60 ${(j - 2.5) * 34 + 22 * wave(t, 1, j * 0.1 + i * 0.3)} ${-110 - (j % 3) * 36}`} stroke={[['#e8736d', '#f19a7e'], ['#8f5bb0', '#b07fd0'], ['#2f9a7a', '#49b892'], ['#e8a34e', '#f4c06f']][i][j % 2]} strokeWidth={15} strokeLinecap="round" fill="none" />)}</g>)}
        {FS.map(([p, y, s, q], i) => { const k = fr(t + p), x = -120 + k * 2160; return <g key={i} transform={`translate(${x} ${y + 24 * wave(t, 2, q)}) scale(${s})`}><path d="M-40 0Q0-34 46 0Q0 34-40 0Z" fill={q > 0.5 ? '#ffc35c' : '#ff8b6b'} /><path d={`M-34 0L-70 ${-22 + 8 * wave(t, 10, q)}L-60 0L-70 ${22 + 8 * wave(t, 10, q)}Z`} fill={q > 0.5 ? '#f39a3a' : '#e2654f'} /><circle cx={26} cy={-5} r={4} fill="#14304d" /></g>; })}
        {BB.map(([p, q, s, z], i) => { const k = fr(t * 2 + p), x = DX + 40 + q * 220 + (s - 0.6) * 380 * k + 16 * Math.sin(TAU * (k * 2 + q)); return <g key={i} opacity={Math.sin(Math.PI * k) * (0.35 + 0.65 * o)}><circle cx={x} cy={840 - k * 800} r={z * (0.5 + k * 0.7)} fill="#fff" fillOpacity={0.16} stroke="#eafaff" strokeWidth={2.5} /><circle cx={x - z * 0.3} cy={840 - k * 800 - z * 0.3} r={z * 0.2} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
