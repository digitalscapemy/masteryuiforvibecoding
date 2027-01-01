// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1260, Y = 560;
/** kelopak kaca membuka mengelilingi teras: kelopak buka dan tutup. */
export const Z0882GlassPetals: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * (t + 0.15)), PT = (L, w) => `M0 0C${w} ${-L * 0.28} ${w * 1.05} ${-L * 0.72} 0 ${-L}C${-w * 1.05} ${-L * 0.72} ${-w} ${-L * 0.28} 0 0Z`, LAY = [[12, 430, 104, 0.0], [10, 340, 96, 0.18], [8, 246, 84, 0.36], [6, 160, 64, 0.5]];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, Y, 1300]} s={[[0, '#12604e'], [0.45, '#0a3a33'], [1, '#04181a']]} /><RG id="g" s={[[0, '#fffbe0', 1], [0.2, '#ffe08a', 0.7], [0.5, '#ffcf5a', 0.2], [1, '#ffcf5a', 0]]} />{[['#8ff5d0', '#2fbf9a'], ['#b8ffe6', '#4fd8b4'], ['#ffe9a8', '#8ff0cc'], ['#fff3c9', '#ffcf6b']].map((c, i) => <LG key={i} id={`p${i}`} u={[0, 0, 0, -430 + i * 90]} s={[[0, c[1], 0.42], [0.6, c[0], 0.12], [1, c[0], 0.34]]} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(40, (i) => <circle key={i} cx={hs(i, 1) * W} cy={fr(hs(i, 2) - t * (1 + (i % 2)) * 1) * H} r={1.5 + 3 * hs(i, 3)} fill="#b8ffe6" opacity={0.3 * Math.sin(Math.PI * fr(hs(i, 2) - t * (1 + (i % 2))))} />)}
        {rg(4, (i) => <circle key={i} cx={X} cy={Y} r={470 + i * 70} fill="none" stroke="#8ff5d0" strokeWidth={2} strokeDasharray="2 20" strokeLinecap="round" opacity={0.3 - i * 0.05} transform={`rotate(${(i % 2 ? -1 : 1) * t * 30 * (360 / 30) * 0.5 * 2} ${X} ${Y})`} />)}
        <circle cx={X} cy={Y} r={lp(260, 460, o)} fill="url(#g)" opacity={0.6} />
        <g transform={`translate(${X} ${Y})`}>{LAY.map(([n, L, w, d], k) => { const e = ss(d * 0.5, 0.62 + d * 0.5, o), l = L * lp(0.5, 1, e), ww = w * lp(0.34, 1, e), tw = (k % 2 ? -1 : 1) * 24 * (1 - e) + t * 0; return <g key={k}>{rg(n, (i) => { const a = i * 360 / n + (k % 2) * 180 / n + tw; return <g key={i} transform={`rotate(${a})`}><path d={PT(l, ww)} fill={`url(#p${k})`} stroke={['#8ff5d0', '#a9ffe2', '#ffe9a8', '#fff3c9'][k]} strokeWidth={3.4} /><path d={PT(l * 0.8, ww * 0.6)} fill="none" stroke="#e9fff6" strokeWidth={1.4} opacity={0.5} /><path d={`M0 0V${-l * 0.9}`} stroke="#e9fff6" strokeWidth={1.6} opacity={0.6} />{[0.35, 0.5, 0.65].map((q) => <path key={q} d={`M0 ${-l * q}q${ww * 0.3} ${-l * 0.06} ${ww * 0.5} ${-l * 0.14}M0 ${-l * q}q${-ww * 0.3} ${-l * 0.06} ${-ww * 0.5} ${-l * 0.14}`} stroke="#e9fff6" strokeWidth={1.2} fill="none" opacity={0.4} />)}<circle cy={-l} r={5} fill="#fffbe0" opacity={0.4 + 0.6 * e} /></g>; })}</g>; })}</g>
        <circle cx={X} cy={Y} r={150 + 16 * wave(t, 3)} fill="url(#g)" /><circle cx={X} cy={Y} r={30} fill="#fffdf0" />{rg(12, (i) => { const k = fr(t * 2 + i / 12), p = pol(X, Y, 40 + 420 * k, i * 2.4); return <circle key={i} cx={p[0]} cy={p[1]} r={6 * Math.sin(Math.PI * k)} fill="#ffe9a8" />; })}
      </svg>
    </AbsoluteFill>
  );
};
