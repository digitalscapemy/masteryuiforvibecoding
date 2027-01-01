// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 960, Y = 520, GR = (n, r0, r1, h) => `${pl(rg(n * 4, (i) => pol(0, 0, [0, 3].includes(i % 4) ? r0 : r1, (i + 0.5) * TAU / n / 4)))}M${h} 0A${h} ${h} 0 1 0 ${-h} 0A${h} ${h} 0 1 0 ${h} 0Z`;
/** matahari dengan gear di dalam: sinar berputar, gear berkait. */
export const Z0953SunEngine: React.FC = () => {
  const t = useT();
  const Gr = ({x, y, n, r0, a, sp}) => <g transform={`translate(${X + x} ${Y + y}) rotate(${a})`}><path d={GR(n, r0, r0 + 17, r0 * 0.62)} fillRule="evenodd" fill="#1c140c" />{rg(sp, (i) => <path key={i} d={`M-9 0L-6 ${-r0 * 0.68}H6L9 0Z`} fill="#1c140c" transform={`rotate(${i * 360 / sp})`} />)}{rg(n, (i) => <path key={`h${i}`} d={`M-3 ${-r0 * 0.7}L0 ${-r0 * 0.95}L3 ${-r0 * 0.7}Z`} fill="#e3a53c" transform={`rotate(${(i + 0.5) * 360 / n})`} />)}<circle r={r0 * 0.24} fill="#1c140c" /><circle r={r0 * 0.1} fill="#e3a53c" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, Y, 1150]} s={[[0, '#f6dfa8'], [0.6, '#efcd85'], [1, '#dba951']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(64, (i) => { const a = i / 64 * TAU, p = pol(X, Y, 560 + 40 * hs(i, 1), a), q = pol(X, Y, 1180, a); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0] - 4 * Math.sin(a)} ${q[1] + 4 * Math.cos(a)}L${q[0] + 4 * Math.sin(a)} ${q[1] - 4 * Math.cos(a)}Z`} fill="#1c140c" opacity={0.55} />; })}
        <g transform={`translate(${X} ${Y})`}><g transform={`rotate(${t * 45})`}>{rg(16, (i) => <g key={i} transform={`rotate(${i * 22.5})`}>{i % 2 ? <g><path d="M-34 -300L0 -478L34 -300Z" fill="#1c140c" /><path d="M-20 -306L0 -430L2 -306ZM8 -306L4 -410L22 -306Z" fill="#e3a53c" /></g> : <g><path d={`M-38 -296C-64 -360 ${10 + 12 * wave(t, 4, i * 0.5)} -390 ${-22 + 14 * wave(t, 4, i * 0.5)} -500C40 -450 62 -380 38 -296Z`} fill="#1c140c" /><path d={`M-22 -304C-36 -356 ${18 + 10 * wave(t, 4, i * 0.5)} -390 ${0 + 12 * wave(t, 4, i * 0.5)} -446C34 -410 38 -360 22 -304Z`} fill="#c5532a" /><path d="M-8 -308C-12 -344 8 -360 10 -392C20 -364 16 -336 8 -308Z" fill="#f6dfa8" /></g>}</g>)}</g>
          <circle r={306} fill="#1c140c" /><circle r={290} fill="#e3a53c" />{rg(90, (i) => <path key={i} d={`M-2.6 -288L0 ${-248 + 12 * hs(i, 4)}L2.6 -288Z`} fill="#1c140c" transform={`rotate(${i * 4})`} />)}<circle r={240} fill="none" stroke="#1c140c" strokeWidth={7} /></g>
        <Gr x={-92} y={-58} n={16} r0={104} a={t * 360} sp={5} /><Gr x={88} y={-104} n={12} r0={76} a={-t * 480 + 6} sp={6} /><Gr x={66} y={84} n={16} r0={104} a={t * 360 + 11} sp={6} /><Gr x={-104} y={128} n={10} r0={62} a={-t * 576 + 4} sp={5} />
        {/* awan ukiran */}{[[160, 900, 1.15, 1], [1740, 930, 1.25, -1], [620, 1010, 0.95, -1], [1290, 1030, 1, 1]].map(([x, y, s, d], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.25)} ${y}) scale(${s * d} ${s})`}><path d="M-300 130C-330 60 -260 20 -206 44C-196 -36 -96 -60 -46 -4C-6 -76 110 -70 130 6C190 -24 270 10 262 70C310 76 326 120 300 130Z" fill="#1c140c" /><path d="M-280 124C-304 70 -250 38 -200 62C-188 -18 -100 -38 -48 20C-6 -54 98 -48 116 26C180 0 250 26 244 80C288 88 300 112 286 124Z" fill="#f6dfa8" />{rg(5, (k) => <path key={k} d={`M${-180 + k * 90} 116C${-206 + k * 92} 70 ${-150 + k * 92} 40 ${-118 + k * 92} 66C${-96 + k * 92} 88 ${-120 + k * 92} 112 ${-142 + k * 92} 100`} fill="none" stroke="#1c140c" strokeWidth={6} strokeLinecap="round" />)}</g>)}
        {[[140, 130], [1780, 130], [330, 300], [1590, 320]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${0.85 + 0.2 * wave(t, 2, i * 0.25)})`}><path d="M0 -44L9 -9L44 0L9 9L0 44L-9 9L-44 0L-9 -9Z" fill="#1c140c" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
