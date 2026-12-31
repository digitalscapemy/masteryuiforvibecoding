import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Exploded view: granul baja lepas perlahan terpisah kepada cangkerang biru, salutan kuning dan teras hablur, kemudian bercantum. */
const ss = (u: number) => u * u * u * (u * (u * 6 - 15) + 10);
const E = 0.27; // nisbah elips bukaan
const CY = 540;
/** separuh sfera; d=-1 bukaan menghadap kanan (cangkerang kiri), d=1 bukaan menghadap kiri */
const Shell: React.FC<{x: number; r: number; w: number; d: number; id: string; edge: string; inn: string}> = ({x, r, w, d, id, edge, inn}) => (
  <g transform={`translate(${x} ${CY}) scale(${-d} 1)`}>
    {/* dari sudut sedikit serong: bukaan kelihatan pada cangkerang kiri sahaja */}
    <path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${r * E} ${r} 0 0 ${d < 0 ? 0 : 1} 0 ${-r}Z`} fill={`url(#${id})`} />
    {d < 0 && <><ellipse rx={r * E} ry={r} fill={edge} /><ellipse rx={(r - w) * E} ry={r - w} fill={inn} /><path d={`M0 ${-(r - w)}A${(r - w) * E} ${r - w} 0 0 1 0 ${r - w}A${(r - w) * 0.62} ${r - w} 0 0 0 0 ${-(r - w)}Z`} fill="#fff" opacity={0.16} /></>}
    <path d={`M${-r * 0.52} ${-r * 0.62}A${r * 0.82} ${r * 0.82} 0 0 0 ${-r * 0.8} ${-r * 0.06}`} stroke="#fff" strokeWidth={r * 0.075} strokeLinecap="round" fill="none" opacity={0.7} />
  </g>
);
const r0 = mulberry32(393);
const CRY = Array.from({length: 74}, () => { const a = r0() * TAU, d = Math.sqrt(r0()) * 100, s = 16 + r0() * 20; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s, r: r0() * 60, c: Math.floor(r0() * 4), z: r0()}; }).sort((a, b) => a.z - b.z);
const CC = [['#fff7e2', '#f1dcae', '#cfae72'], ['#ffe6d0', '#f6b98c', '#cd8252'], ['#e3f6d6', '#a9d98a', '#6faa55'], ['#ffffff', '#e4e6ea', '#b3b9c4']];
const PT = Array.from({length: 46}, (_, i) => ({a: r0() * TAU, p: r0(), k: 1 + (i % 2), c: ['#2f7de1', '#ffb52e', '#58b34c'][i % 3], s: 6 + r0() * 9, d: 180 + r0() * 330}));

export const F393NutrientCapsule: React.FC = () => {
  const t = useT(), raw = 0.5 - 0.5 * Math.cos(TAU * t), o = ss(raw), CX = 960, fl = wave(t, 1, 0.25) * 10;
  const xs = [-560, -300, 0, 300, 560].map((v) => v * o);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.46" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f7f1e4" /><stop offset="1" stopColor="#e5d8bf" /></radialGradient>
        <radialGradient id="bl" cx="0.3" cy="0.3" r="0.95"><stop offset="0" stopColor="#8fc4ff" /><stop offset="0.4" stopColor="#2f7de1" /><stop offset="1" stopColor="#123f8c" /></radialGradient>
        <radialGradient id="ye" cx="0.3" cy="0.3" r="0.95"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.4" stopColor="#ffbe32" /><stop offset="1" stopColor="#c27410" /></radialGradient>
        <radialGradient id="co" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#6b4a1c" stopOpacity="0.5" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#6b5a3c" stopOpacity="0.42" /><stop offset="1" stopColor="#6b5a3c" stopOpacity="0" /></radialGradient>
        <radialGradient id="gw"><stop offset="0" stopColor="#ffe48f" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe48f" stopOpacity="0" /></radialGradient>
        <clipPath id="cc"><circle r={128} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <circle cx={CX} cy={CY} r={460} fill="none" stroke="#d9c9a4" strokeWidth={2.5} strokeDasharray="5 15" transform={`rotate(${t * 40} ${CX} ${CY})`} opacity={0.4} />
      {xs.map((x, i) => <ellipse key={i} cx={CX + x} cy={880} rx={(i === 2 ? 130 : 170) * (0.86 + 0.14 * o)} ry={24} fill="url(#sh)" opacity={i === 2 ? 1 : 0.25 + 0.75 * o} />)}
      {/* paksi letupan */}
      <path d={`M${CX - 560 * o - 220} ${CY}H${CX + 560 * o + 220}`} stroke="#8f7f5c" strokeWidth={3} strokeDasharray="18 9 4 9" opacity={0.6 * o} />
      <g transform={`translate(0 ${fl})`}>
        <circle cx={CX} cy={CY} r={330} fill="url(#gw)" opacity={o} />
        <Shell x={CX + xs[0]} r={226} w={24} d={-1} id="bl" edge="#5fa4f5" inn="#17499c" />
        <Shell x={CX + xs[1]} r={188} w={42} d={-1} id="ye" edge="#ffdf7d" inn="#b46d12" />
        {/* teras hablur */}
        <g transform={`translate(${CX + xs[2]} ${CY}) rotate(${wave(t, 1) * 8})`}><circle r={132} fill="#b98f4e" /><g clipPath="url(#cc)">{CRY.map((c, i) => { const [a, b, d] = CC[c.c], s = c.s; return <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}><path d={`M0 ${-s}L${s} ${-s * 0.4}L0 ${s * 0.2}L${-s} ${-s * 0.4}Z`} fill={a} /><path d={`M${-s} ${-s * 0.4}L0 ${s * 0.2}V${s * 1.15}L${-s} ${s * 0.55}Z`} fill={b} /><path d={`M${s} ${-s * 0.4}L0 ${s * 0.2}V${s * 1.15}L${s} ${s * 0.55}Z`} fill={d} /></g>; })}</g><circle r={130} fill="url(#co)" /></g>
        {/* nutrien dibebaskan */}
        {PT.map((p, i) => { const u = (t * p.k + p.p) % 1, q = 120 + u * p.d, k = Math.sin(Math.PI * u) * o; return <g key={i} transform={`translate(${CX + Math.cos(p.a + u * 0.5) * q * 0.62} ${CY + Math.sin(p.a + u * 0.5) * q}) scale(${k})`}><circle r={p.s} fill={p.c} /><circle cx={-p.s * 0.3} cy={-p.s * 0.35} r={p.s * 0.3} fill="#fff" opacity={0.8} /></g>; })}
        <Shell x={CX + xs[3]} r={188} w={42} d={1} id="ye" edge="#ffdf7d" inn="#b46d12" />
        <Shell x={CX + xs[4]} r={226} w={24} d={1} id="bl" edge="#5fa4f5" inn="#17499c" />
      </g>
    </svg>
  );
};
