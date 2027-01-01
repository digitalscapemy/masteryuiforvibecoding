import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** pai dibahagi sama rata, kepingan beredar | kepingan keluar masuk */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const CL = ['#e4432f', '#f5b81c', '#2f9a5f', '#f7efe0', '#e4432f', '#f5b81c', '#2f9a5f', '#1d2b45'], X = 960, Y = 540, k = trap(t, 0.06, 0.22, 0.4, 0.56), sp = ss(0.44, 0.98, t) * 360;
return <>
  <rect width={W} height={H} fill="#f3e8d2" />{N(5).map((j) => N(9).map((i) => { const c = (i + j) % 4, x = i * 240 - 0, y = j * 240 - 60, d = Math.hypot(x + 0 - 960, y + 0 - 540); return d > 470 ? <g key={`${i}${j}`} transform={`translate(${x} ${y}) rotate(${((i * 3 + j) % 4) * 90 + 90 * trap(mod(t + ((i + j) % 3) * 0.12 - 0.1), 0.1, 0.25, 0.5, 0.65)})`} opacity={0.9}>{c === 0 ? <path d="M-90 90A180 180 0 0 1 90 -90V90Z" fill="#e9d6b4" /> : c === 1 ? <circle r={62} fill="none" stroke="#e0c795" strokeWidth={24} /> : c === 2 ? <path d="M-90 -90H90L-90 90Z" fill="#ead9ba" /> : <path d="M-90 0A90 90 0 0 1 90 0Z" fill="#dfc491" />}</g> : null; }))}
  <circle cx={X} cy={Y} r={428} fill="#e6d3b0" /><circle cx={X} cy={Y} r={428} fill="none" stroke="#1d2b45" strokeWidth={6} strokeDasharray={`2 ${TAU * 428 / 48 - 2}`} strokeLinecap="round" />
  <g transform={`rotate(${sp} ${X} ${Y})`}>{CL.map((c, i) => { const a = i * TAU / 8 + TAU / 16, h = TAU / 16, q = trap(t, 0.06 + i * 0.012, 0.2 + i * 0.012, 0.4 + i * 0.012, 0.54 + i * 0.012), x = X + Math.cos(a) * 96 * q, y = Y + Math.sin(a) * 96 * q, r = 300, p = (b: number, e: number) => `${x + Math.cos(b) * e} ${y + Math.sin(b) * e}`; return <g key={i}><path d={`M${x} ${y}L${p(a - h, r)}A${r} ${r} 0 0 1 ${p(a + h, r)}Z`} fill="#1d2b45" opacity={0.22 * q} transform="translate(12 16)" /><path d={`M${x} ${y}L${p(a - h, r)}A${r} ${r} 0 0 1 ${p(a + h, r)}Z`} fill={c} /><path d={`M${p(a - h, 168)}A168 168 0 0 1 ${p(a + h, 168)}L${p(a + h, 196)}A196 196 0 0 0 ${p(a - h, 196)}Z`} fill={i % 4 === 3 ? '#f5b81c' : '#f3e8d2'} /><circle cx={x + Math.cos(a) * 246} cy={y + Math.sin(a) * 246} r={25} fill={i === 3 ? '#1d2b45' : '#f3e8d2'} /></g>; })}</g>
  <circle cx={X} cy={Y} r={62 * (1 - 0.15 * k)} fill="#1d2b45" /><circle cx={X} cy={Y} r={26 + 5 * wave(t, 4)} fill="#f5b81c" />
</>;
};

export const Z0787FairSlices: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
