import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** molekul dicetak 3D lapis demi lapis atas pelantar | muncung mengimbas */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const BL = [[0, 0, 0, 120], [0, 190, 20, 92], [-165, 265, 0, 74], [165, 265, 30, 74], [0, 335, -60, 66]].map(([x, y, z, r]) => ({x, y: y + 120, z, r})), CX = 640, GY = 880, LY = N(52).map((i) => i * 10.4);
const ring = (b: any, y: number) => { const q = b.r * b.r - (y - b.y) ** 2; return q > 0 ? Math.sqrt(q) : 0; };
const S0: React.FC = () => {
  const t = (useT() + 0.45) % 1;
const k = t < 0.72 ? ss(0, 0.72, t) * 0.3 + (t / 0.72) * 0.7 : 1, top = k * 545, bot = ss(0.84, 1, t) * 545, n = Math.min(51, Math.floor(top / 10.4)), cur = BL.filter((b) => ring(b, LY[n]) > 0), hb = cur[Math.floor(t * 60) % Math.max(1, cur.length)] ?? BL[4], a = TAU * t * 40, active = t < 0.74, nx = active ? hb.x + Math.cos(a) * ring(hb, LY[n]) * 0.9 : 0, ny = GY - top - 14, up = ss(0.72, 0.8, t) * 40 * (1 - ss(0.92, 1, t)), nY = t > 0.84 ? mix(GY - 545 - 54, GY - 14, ss(0.84, 1, t)) : ny - up;
return <>
  <rect width={W} height={H} fill="#12448c" /><path d={N(49).map((i) => `M${i * 40} 0V${H}`).join('') + N(28).map((i) => `M0 ${i * 40}H${W}`).join('')} stroke="#ffffff" strokeWidth={1} opacity={0.12} /><path d={N(13).map((i) => `M${i * 160} 0V${H}`).join('') + N(7).map((i) => `M0 ${i * 160}H${W}`).join('')} stroke="#fff" strokeWidth={2} opacity={0.16} />
  <g fill="none" stroke="#dcecff" strokeWidth={4}><path d="M250 960V130H1030V960M290 960V170H990V960M210 960H1070V1000H210Z" /><path d={`M250 ${nY - 130}H1030M250 ${nY - 96}H1030`} /><ellipse cx={CX} cy={GY + 8} rx={300} ry={54} /><path d={`M340 ${GY + 8}v26a300 54 0 0 0 600 0v-26`} /></g>
  <g fill="none" stroke="#8fc2ff" strokeWidth={2} strokeDasharray="3 9">{BL.map((b, i) => <circle key={i} cx={CX + b.x} cy={GY - b.y - b.z * 0.18} r={b.r} />)}</g>
  {LY.map((y, i) => y <= top && y >= bot ? BL.map((b, j) => { const r = ring(b, y); return r > 4 ? <ellipse key={`${i}-${j}`} cx={CX + b.x} cy={GY - y - b.z * 0.18} rx={r} ry={r * 0.18} fill="#12448c" fillOpacity={0.5} stroke={i === n ? '#ffe27a' : ['#ffffff', '#9fd2ff', '#ffb7a0', '#ffb7a0', '#9fd2ff'][j]} strokeWidth={i === n ? 5 : 2.6} /> : null; }) : null)}
  <g transform={`translate(${CX + nx} ${nY})`}><path d="M-34 -150H34V-60L9 -8H-9L-34 -60Z" fill="#12448c" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d="M-34 -110H34M-34 -84H34" stroke="#fff" strokeWidth={3} />{active && <><Gl x={0} y={2} r={54} c="#ffe27a" /><circle r={7} cy={2} fill="#fff6c9" /></>}</g>
  <g stroke="#9fd2ff" strokeWidth={2.5} fill="none"><path d={`M1100 ${GY}V${GY - 545}M1086 ${GY}h28M1086 ${GY - 545}h28`} /><path d={`M1078 ${GY - top}h44`} stroke="#ffe27a" strokeWidth={6} /><path d="M340 1036H940M340 1022v28M940 1022v28" /></g>
</>;
};

export const Z0618MoleculeForge: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
