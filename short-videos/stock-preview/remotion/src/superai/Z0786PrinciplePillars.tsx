import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** tiang menyokong bumbung, tiang dipasang satu demi satu | tiang naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const g = (i: number) => trap(t, 0.06 + i * 0.07, 0.16 + i * 0.07, 0.72 + i * 0.03, 0.86 + i * 0.02), rf = trap(t, 0.5, 0.6, 0.7, 0.78), by = 850, ty = 430, M = ['#fff6ee', '#f0d8cb', '#d3b3ab', '#b08f92'];
return <>
  <Bg c={['#f7b9a0', '#fbd3b4', '#fdebd2']} /><Gl x={960} y={520} r={760} c="#fff3dc" o={0.9} /><circle cx={960} cy={500} r={150} fill="#fff8ea" />
  {R(5, 11, (r) => [r(), r()]).map((q, i) => { const x = i * 200 - 60, h = 160 + q[0] * 190; return <g key={i}><path d={`M${x - 170} 800L${x} ${800 - h}L${x + 20} 800Z`} fill="#e3a79c" /><path d={`M${x} ${800 - h}L${x + 190} 800H${x + 20}Z`} fill="#cf8d8d" /><path d={`M${x} ${800 - h}L${x - 40} ${800 - h * 0.72}L${x + 8} ${800 - h * 0.64}L${x + 50} ${800 - h * 0.74}Z`} fill="#fbe4d6" /></g>; })}
  {N(3).map((i) => { const x = mod(i * 760 + 2280 * t, 2280) - 180; return <g key={i} transform={`translate(${x} ${130 + (i % 2) * 90})`}><path d="M-120 20L-70 -20L-10 -34L50 -22L110 20Z" fill="#fff3e6" /><path d="M-120 20L-10 -34L-20 20Z" fill="#fde2d0" /></g>; })}
  <path d="M-20 800L300 770L620 810L960 780L1320 812L1640 772L1940 800V1100H-20Z" fill="#b98f86" />{N(20).map((i) => <path key={i} d={`M${i * 100 - 20} 1090L${i * 100 + 40} ${830 + (i % 3) * 50}L${i * 100 + 110} 1090Z`} fill={i % 2 ? '#a87d7a' : '#9a7072'} />)}
  <path d="M380 1000L470 900H1450L1540 1000Z" fill={M[1]} /><path d="M380 1000H1540V1040H380Z" fill={M[3]} /><path d="M440 940L500 870H1420L1480 940Z" fill={M[0]} /><path d="M440 940H1480V968H440Z" fill={M[2]} /><path d="M500 870L530 846H1390L1420 870Z" fill="#fffaf4" />
  {N(6).map((i) => { const x = 585 + i * 150, k = g(i), h = (by - ty) * k, y = by - h; return <g key={i}><ellipse cx={x} cy={by} rx={56} ry={11} fill="#8f6c6e" opacity={0.5} />{k > 0.01 && <g><path d={pl([[x - 34, y + 20 * k], [x - 12, y + 20 * k], [x - 13, by], [x - 40, by]])} fill={M[0]} /><path d={pl([[x - 12, y + 20 * k], [x + 12, y + 20 * k], [x + 13, by], [x - 13, by]])} fill={M[1]} /><path d={pl([[x + 12, y + 20 * k], [x + 34, y + 20 * k], [x + 40, by], [x + 13, by]])} fill={M[2]} /><path d={pl([[x - 54, y], [x + 54, y], [x + 36, y + 26 * k], [x - 36, y + 26 * k]])} fill={M[0]} /><path d={pl([[x + 10, y], [x + 54, y], [x + 36, y + 26 * k], [x + 8, y + 26 * k]])} fill={M[2]} /><path d={`M${x - 54} ${by}L${x - 44} ${by - 20 * k}H${x + 44}L${x + 54} ${by}Z`} fill={M[1]} /></g>}{k > 0.02 && k < 0.98 && N(6).map((j) => { const a = mod(t * 12 + j / 6); return <path key={j} d={pl([[x - 60 + j * 24, by - a * 50], [x - 50 + j * 24, by - 14 - a * 50], [x - 38 + j * 24, by - a * 50]])} fill="#fff3e6" opacity={(1 - a) * Math.sin(Math.PI * k)} />; })}</g>; })}
  {(() => { const y = mix(-420, ty, rf) - 12 * Math.sin(Math.PI * rf) + (1 - rf) * 6 * wave(t, 3); return <g><path d={`M500 ${y}H1420V${y - 44}H500Z`} fill={M[1]} /><path d={`M480 ${y - 44}H1440V${y - 62}H480Z`} fill="#fffaf4" /><path d={`M480 ${y - 62}L960 ${y - 220}L960 ${y - 62}Z`} fill={M[0]} /><path d={`M1440 ${y - 62}L960 ${y - 220}L960 ${y - 62}Z`} fill={M[2]} /><path d={`M640 ${y - 78}L960 ${y - 184}L1280 ${y - 78}Z`} fill={M[3]} /><path d={`M960 ${y - 166}L994 ${y - 122}L960 ${y - 84}L926 ${y - 122}Z`} fill="#ffd27a" /><path d={`M960 ${y - 166}L994 ${y - 122}L960 ${y - 84}Z`} fill="#f0a850" /><Gl x={960} y={y - 124} r={120} c="#ffe2a0" o={0.7 * rf} />{N(13).map((i) => <path key={i} d={`M${524 + i * 70} ${y - 10}h24v-24h-24Z`} fill={M[2]} />)}</g>; })()}
</>;
};

export const Z0786PrinciplePillars: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
