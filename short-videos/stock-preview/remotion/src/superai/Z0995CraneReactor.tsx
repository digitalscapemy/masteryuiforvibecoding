// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

/** bangau origami mengelilingi teras reaktor: bangau beredar mengepak. */
export const Z0995CraneReactor: React.FC = () => {
  const t = useT();
  const R1 = (a) => [960 + 560 * Math.cos(a), 560 + 190 * Math.sin(a)], CR = rg(10, (i) => { const a = (i / 10 + t / 2) * TAU, p = R1(a); return [Math.sin(a), a, p[0], p[1] - 26 * wave(t, 2, i * 0.5), i]; }).sort((u, v) => u[0] - v[0]);
  const Cr = ({q: [z, a, x, y, i]}) => { const s = 1.12 + 0.4 * z, f = wave(t, 4, (i % 2) * 0.5), dx = Math.sin(a), fl = dx > 0 ? -1 : 1, ws = lp(1, 0.55, Math.abs(Math.cos(a))), sx = fl * Math.max(0.35, Math.abs(dx)), wy = -62 - 112 * f, k = i % 5 === 0 ? ['#ff6f5c', '#e0402f', '#b02a20', '#ff9a86'] : ['#ffffff', '#dce8f7', '#a8c0e0', '#f2f7ff']; void ws; return <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`scale(${sx} 1)`}><path d={`M-24 -6L14 ${wy * 0.9}L78 ${wy * 0.8 + 6}L56 -8Z`} fill={k[2]} /><path d={`M-24 -6L14 ${wy * 0.9}L30 -10Z`} fill={k[1]} /><path d="M-40 12L-158 -66L-8 -18Z" fill={k[1]} /><path d="M-40 12L-158 -66L-46 -2Z" fill={k[2]} /><path d="M26 20L128 -98L60 -12Z" fill={k[0]} /><path d="M26 20L128 -98L42 2Z" fill={k[2]} /><path d="M128 -98L172 -64L116 -82Z" fill={k[1]} /><path d="M-46 8L2 -24L62 -12L10 50Z" fill={k[1]} /><path d="M2 -24L62 -12L10 50Z" fill={k[2]} /><path d={`M-42 4L-84 ${wy + 10}L-22 ${wy}L50 -2L8 18Z`} fill={k[0]} /><path d={`M-22 ${wy}L50 -2L8 18Z`} fill={k[3]} /><path d={`M-42 4L-84 ${wy + 10}L-58 ${wy + 6}L-10 12Z`} fill={k[1]} /></g></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 560, 1150]} s={[[0, '#2f7fd8'], [0.4, '#173f8a'], [1, '#081736']]} /><RG id="g" s={[[0, '#eafcff', 1], [0.25, '#8fe4ff', 0.6], [1, '#4fb0ff', 0]]} /><LG id="cl" h s={[[0, '#4fb8ff', 0.5], [0.5, '#f4feff'], [1, '#4fb8ff', 0.5]]} /><LG id="mt" h s={[[0, '#1f3560'], [0.4, '#a8c4ec'], [1, '#1a2c50']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(12, (i) => <path key={i} d={pl([[960, 560], pol(960, 560, 1300, i * TAU / 12 + TAU * t / 12), pol(960, 560, 1300, i * TAU / 12 + 0.16 + TAU * t / 12)])} fill="#8fd4ff" opacity={0.06} />)}{rg(5, (i) => <ellipse key={i} cx={960} cy={900} rx={260 + i * 190} ry={(260 + i * 190) * 0.2} fill="none" stroke="#5fb4ff" strokeWidth={3} opacity={0.34 - i * 0.05 + 0.1 * wave(t, 2, -i * 0.15)} />)}
        {CR.filter((q) => q[0] < 0).map((q) => <Cr key={q[4]} q={q} />)}
        <circle cx={960} cy={540} r={430} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 2)} /><path d="M810 900L840 820H1080L1110 900Q960 940 810 900Z" fill="url(#mt)" /><path d="M810 180L840 260H1080L1110 180Q960 140 810 180Z" fill="url(#mt)" /><rect x={870} y={252} width={180} height={576} rx={20} fill="#bfeaff" opacity={0.22} stroke="#d8f6ff" strokeWidth={4} /><rect x={918} y={256} width={84} height={568} fill="url(#cl)" opacity={0.85 + 0.15 * wave(t, 4)} />{rg(8, (i) => { const k = fr(t * 2 + i / 8); return <ellipse key={i} cx={960} cy={lp(820, 260, k)} rx={74 + 18 * Math.sin(Math.PI * k)} ry={19} fill="none" stroke="#eafcff" strokeWidth={7} opacity={Math.sin(Math.PI * k)} />; })}<circle cx={960} cy={540} r={74 + 6 * wave(t, 4)} fill="#f4feff" /><circle cx={960} cy={540} r={108} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="30 26.5" transform={`rotate(${t * 180} 960 540)`} />{[330, 750].map((y) => <rect key={y} x={852} y={y} width={216} height={26} rx={9} fill="url(#mt)" />)}
        {CR.filter((q) => q[0] >= 0).map((q) => <Cr key={q[4]} q={q} />)}{rg(30, (i) => { const k = fr(t + hs(i, 1)), a = hs(i, 2) * TAU; return <path key={i} d="M0 -9L7 0L0 9L-7 0Z" fill="#dff6ff" opacity={0.7 * Math.sin(Math.PI * k)} transform={`translate(${960 + (200 + 700 * hs(i, 3)) * Math.cos(a)} ${980 - 800 * k}) rotate(${k * 360})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
