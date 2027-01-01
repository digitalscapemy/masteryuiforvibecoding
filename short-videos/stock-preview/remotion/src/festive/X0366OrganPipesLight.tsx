import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** paip organ gereja | gelombang cahaya naik ikut nada | galeri organ | depan | grafik berirama | emas, burgundi | atas */
export const X0366OrganPipesLight: React.FC = () => {
  const t = useT();
  const pipes = N(41).map((i) => { const u = (i - 20) / 20, a = Math.abs(u), tw = [0, 0.48, 0.95].map((c) => Math.exp(-(((a - c) / 0.12) ** 2))), h = 300 + 210 * tw[0] + 130 * tw[1] + 250 * tw[2] - 40 * a; return {x: 960 + (i - 20) * 46, h, w: 40, i, a}; });
  return <Sv bg="#2a0a16"><defs><R id="b" x={0.5} y={0.65} r={0.8} s="0 #7a1f36, .5 #451020, 1 #1c060e" /><G id="p" s="0 #6b430f, .2 #e9bd5a, .36 #fff3c4, .55 #d9a53f, .85 #8a5a17, 1 #4a2c08" /><G id="go" v s="0 #ffe9a8, .5 #c98f2e, 1 #7a4e12" /><G id="wd" v s="0 #6b2030, 1 #3a0e1a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(13).map((i) => <path key={i} d={`M${i * 160} 0V1080`} stroke="#1c060e" strokeWidth={3} opacity={0.4} />)}
    <path d="M0 850H1920V1080H0Z" fill="url(#wd)" />
    {pipes.map(({x, h, w, i, a}) => { const y1 = 850, yb = y1 - h, mo = yb + h - 110; return <g key={i}><path d={`M${x - w / 2} ${yb}H${x + w / 2}V${y1 - 76}L${x + 7} ${y1}H${x - 7}L${x - w / 2} ${y1 - 76}Z`} fill="url(#p)" /><ellipse cx={x} cy={yb} rx={w / 2} ry={7} fill="#3a2006" stroke="#ffe9a8" strokeWidth={3} /><path d={`M${x - 15} ${mo}Q${x} ${mo - 26} ${x + 15} ${mo}Z`} fill="#3a2006" /><path d={`M${x - 16} ${mo + 3}H${x + 16}`} stroke="#fff3c4" strokeWidth={4} />{N(9).map((k) => { const u = (k + 0.5) / 9, lv = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - a * 1.5 - u * 1)), g = cl((lv - 0.35) * 1.6) * (1 - 0.35 * u); return <rect key={k} x={x - w / 2 + 5} y={y1 - 130 - (k + 1) * ((h - 140) / 9)} width={w - 10} height={(h - 140) / 9 - 6} rx={5} fill="#fff6d0" opacity={0.75 * g} />; })}<circle cx={x} cy={yb - 22 - 46 * fr(t * 2 + i * 0.37)} r={3.5} fill="#ffe9a8" opacity={Math.sin(fr(t * 2 + i * 0.37) * Math.PI) * 0.9} /></g>; })}
    {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>{[[230, 560, 90], [690, 560, 90]].map(([x, y, w], k) => <path key={k} d={`M${x - w} ${y - 26}Q${x} ${y + 40} ${x + w} ${y - 26}L${x + w} ${y - 6}Q${x} ${y + 64} ${x - w} ${y - 6}Z`} fill="none" />)}<path d="M942 860V300Q942 230 970 200V860Z" fill="url(#go)" /></g>)}
    <path d="M0 842H1920V874H0Z" fill="url(#go)" /><path d="M0 1030H1920V1050H0Z" fill="url(#go)" />{N(12).map((i) => <g key={i} transform={`translate(${80 + i * 160} 950)`}><rect x={-66} y={-58} width={132} height={116} fill="#54182a" stroke="url(#go)" strokeWidth={6} /><path d="M0 40Q-50 20 -40 -16Q-20 -40 0 -14Q20 -40 40 -16Q50 20 0 40ZM0 -14V-44M-20 20Q0 0 20 20" stroke="url(#go)" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
  </Sv>;
};
